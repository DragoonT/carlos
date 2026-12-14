import{a as Mr,b as we}from"./chunk-J7GCHAYK.js";import{a as G}from"./chunk-K2RMCXVZ.js";import{A as js,B as M,a as me,b as Be,c as di,d as yr,e as xr,f as wr,g as $r,h as yi,i as xi,j as wi,k as Ps,l as As,m as rt,n as Ye,o as Ge,p as kr,q as se,r as at,s as Rs,t as _r,u as Sr,v as $i,w as Tr,x as ki,y as Cr,z as Ds}from"./chunk-SXSTKHCW.js";import{j as gr,k as br,l as vr}from"./chunk-YUEW6EZO.js";import"./chunk-E6TYPEML.js";import{$ as Kn,A as On,Aa as mi,Ca as Se,D as _s,E as J,F as zn,Fa as or,G as li,H as Ve,I as We,Ia as ot,Ja as At,Ka as gi,La as ar,Na as lr,Oa as bi,Pa as vi,Qa as cr,Ra as dr,a as vn,b as _e,c as yn,d as Ue,da as Yn,e as xn,ea as Gn,f as wn,fa as Xn,fb as pr,ga as Ke,gb as ur,h as $n,ha as ue,i as Ce,ib as nt,j as Gt,ja as ci,jb as F,k as kn,ka as Qn,l as _n,la as Cs,m as Sn,ma as Ms,n as Tn,na as Jn,o as ei,p as ti,q as $s,qa as Zn,r as Le,ra as er,s as En,sa as tr,t as In,ta as ir,u as Pn,v as An,w as Rn,wa as Es,x as Dn,xa as sr,y as ks,ya as pi,z as jn,za as ui}from"./chunk-B3H2BUL3.js";import{a as Xt,b as Qt,c as ze,i as Me,j as ws,k as Jt,l as Zt,m as Cn,n as Mn}from"./chunk-HWQGQL4F.js";import{c as nr,d as rr,e as Pt,g as hi,h as fi,k as st,m as mr,o as Is,p as hr,q as fr}from"./chunk-IZOZ67JJ.js";import{e as xs}from"./chunk-OFOOFRPD.js";import{c as l,d as de,e as fn,f as gn,m as D,p as a,r as bn,u as te,v as C,w as re}from"./chunk-RKI2ZN2M.js";import{a as ce}from"./chunk-HYY52EYC.js";import{$ as Fe,Aa as it,Ba as qn,Ca as Un,Da as ri,Ea as Hn,Fa as He,Ga as ai,Ha as It,Ia as ae,K as Et,Ka as Wn,L as Vn,P as Ss,ea as ii,f as Ln,ja as si,la as xe,o as et,r as Fn,ta as tt,va as oi,wa as Bn,xa as Nn,ya as ni,za as Ts}from"./chunk-CTXXWZSU.js";import"./chunk-LVRRAJ5F.js";var Os=class{values={};string(t){let i=this.values[t];return typeof i=="string"?i:void 0}flag(t){return this.values[t]===!0}list(t){let i=this.values[t];return Array.isArray(i)?i.filter(s=>typeof s=="string"):[]}},zs=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Os;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let i=t.locales??[];if(this.locales=i.length>0?[...i]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=xs(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let s={};s.main={};let o=t.stores??{};for(let r of Object.keys(o))s[r]=o[r]??{};this.stores=s,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let n=t.profiles??{};for(let r of Object.keys(n))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=n,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},Er=e=>new zs(e);var Ne=(e,t,i)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,i),()=>e.removeEventListener?.(t,i);if(typeof e.on=="function"){let s=e.on(t,i);return typeof s=="function"?s:()=>{}}throw new TypeError("port has no addEventListener or on")};var Zd=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},s=JSON.parse(JSON.stringify(e)??"{}");if(typeof s=="object"&&s!==null&&!Array.isArray(s)){let o=s;for(let n of Object.keys(o))t[n]=o[n]}return t},ep=e=>{let t=new Error(e.message);t.name=e.name;for(let i of Object.keys(e))i!=="name"&&i!=="message"&&Reflect.set(t,i,e[i]);return t},_i=e=>e.data,Ir=(e,t)=>({dispose:Ne(e,"message",s=>{let o=_i(s);if(typeof o!="object"||o===null)return;let n=o;if(n.kind!=="request"||typeof n.id!="string"||typeof n.name!="string")return;let r=n.id,c=n.name,d=n.payload,h=g=>e.postMessage(g),m=t[c];if(typeof m!="function"){h({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let x={progress:g=>e.postMessage({kind:"progress",id:r,value:g})};Promise.resolve().then(()=>m(d,x)).then(g=>h({kind:"response",id:r,ok:!0,value:g}),g=>h({kind:"response",id:r,ok:!1,error:Zd(g)}))})}),Si=(e,t={})=>{let i=t.timeoutMs??5e3,s=t.idPrefix??"",o=0,n=!1,r=new Map,c=E=>{let I=r.get(E);if(I)return r.delete(E),I.timer!==null&&clearTimeout(I.timer),I},d=Ne(e,"message",E=>{let I=_i(E);if(typeof I!="object"||I===null)return;let p=I;if(typeof p.id!="string")return;if(p.kind==="progress"){let f=r.get(p.id);f&&f.onProgress?.(p.value);return}if(p.kind!=="response")return;let u=c(p.id);u&&(p.ok?u.resolve(p.value):u.reject(ep(p.error??{name:"Error",message:"the request failed"})))}),h=()=>{if(n)return;n=!0;let E=[...r.values()];r.clear();for(let I of E)I.timer!==null&&clearTimeout(I.timer),I.reject(new Error(`rpc: closed with request "${I.name}" in flight`));d()},m=Ne(e,"error",h),x=Ne(e,"messageerror",h),g=(E,I,p={})=>{if(n)return Promise.reject(new Error(`rpc: request "${E}" sent after close`));let u=`${s}${o++}`,f=p.timeoutMs??i;return new Promise((y,w)=>{let v={name:E,resolve:y,reject:w,timer:null,onProgress:p.onProgress};f>0&&(v.timer=setTimeout(()=>{let b=c(u);b&&b.reject(new Error(`rpc: request "${E}" timed out after ${f}ms`))},f)),r.set(u,v);try{e.postMessage({kind:"request",id:u,name:E,payload:I},p.transfer)}catch(b){let S=c(u);S&&S.reject(b instanceof Error?b:new Error(String(b)))}})},k=(E,I,p={})=>{e.postMessage({kind:"request",id:`${s}${o++}`,name:E,payload:I},p.transfer)},A=()=>{m(),x()};return{request:g,post:k,close:()=>{h(),A()}}},lt=(e,t)=>{let i=[],s=new Map,o=!1,n=0;for(let c of Object.keys(t)){let d=t[c];d!==void 0&&(s.set(c,d),i.push(d.on(h=>{o||e.postMessage({kind:"event",event:c,value:h})})))}let r=Ne(e,"message",c=>{let d=_i(c);if(typeof d!="object"||d===null)return;let h=d;if(h.kind!=="event"||typeof h.event!="string")return;let m=s.get(h.event);if(!m){n++;return}o=!0;try{m.emit(h.value)}finally{o=!1}});return{dispose:()=>{r();for(let c of i)c()},ignored:()=>n}},Rt=(e,t,i,s)=>{let o=s.owner,n=[],r=!0;o&&n.push(i.subscribe(d=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:d})}));let c=Ne(e,"message",d=>{let h=_i(d);if(typeof h!="object"||h===null)return;let m=h;if(m.signal===t){if(o&&m.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:i.peek()});return}!o&&m.kind==="mirror"&&(i.value=m.value)}});return n.push(c),o||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let d of n)d()}}};var tp=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","messages.onSend","stores.event","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var Pr=new WeakMap,Ar=null,Ti=(e=3e3)=>new Promise(t=>{let i=Date.now(),s=()=>{let o=globalThis.carlos;if(o!==void 0){let n=Pr.get(o);if(n!==void 0){Ar=n,t(n.carlos);return}let r=Si(o.port),c={};for(let g of tp)c[g]=ce();lt(o.port,c);let d=null,m={present:!0,ready:r.request("app.info",[]).then(g=>(g!==null&&typeof g=="object"&&(d=g),g)),can:g=>d!==null&&Array.isArray(d.capabilities)&&d.capabilities.includes(g),request:(g,k)=>r.request(g,k===void 0?[]:k),on:(g,k)=>c[g]?.on(k)??(()=>{}),port:o.port},x={port:o.port,carlos:m};Pr.set(o,x),Ar=x,t(m)}else Date.now()-i>e?t(null):setTimeout(s,20)};s()});var Ci=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},ip=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),Mi=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(i=>i+i).join(""):null},dt=(e,t,i)=>{let[s,o]=[Ci(e),Ci(t)];return ip(s.map((n,r)=>n*i+o[r]*(1-i)))},pt=e=>{let t=n=>{let r=n/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[i,s,o]=Ci(e);return .2126*t(i)+.7152*t(s)+.0722*t(o)},ct=(e,t)=>{let[i,s]=[pt(e),pt(t)].sort((o,n)=>n-o);return(i+.05)/(s+.05)};var Ls=(e,t,i)=>{for(let s=.5;s<=1;s+=.02){let o=dt(e,t,s);if(ct(o,t)>=i)return o}return e},Rr=(e,t)=>{let[i,s,o]=Ci(e);return`rgba(${i}, ${s}, ${o}, ${t})`},sp=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),op=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Fs=(e,t="calm")=>{let i=e.roles??{},s=i.ground??e.ground??"";if(t==="bold"){let o=i.text??e.ink??"",n=pt(s)<.03?i.accent??e.accent??o:o;return{layer:n,layerText:s,layerText2:Ls(s,n,4.5),layerQuiet:dt(s,n,.1),layerPrimary:s,onLayerPrimary:n}}return e.scheme==="light"||pt(s)>.4?op:sp},Dr=(e,t,i="calm")=>{let{ground:s,ink:o,accent:n,scheme:r}=e,c=m=>dt(o,s,m),d=ct(s,n)>=4.5?s:["#ffffff","#000000"].sort((m,x)=>ct(x,n)-ct(m,n))[0],h={ground:s,bar:c(.025),pane:c(.04),surface:c(.06),chrome:c(.09),raised:c(.11),field:dt("#000000",s,r==="dark"?.12:.05),hover:c(.14),scrim:Rr(dt("#000000",s,.7),.6),text:o,text2:Ls(o,s,4.5),text3:Ls(o,s,3),accent:n,onAccent:d,accentSoft:Rr(n,.2),accentText:ct(n,s)>=4.5?n:o,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...h,...Fs({...e,roles:h},i)}};var Dt=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),jr="cobalt";var Or=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var np=(e,t="calm")=>{let i=Dt[e.scheme==="dark"?"night":"day"].roles;return Dr(e,{secure:i.secure,warning:i.warning,danger:i.danger,shadow1:i.shadow1,shadow2:i.shadow2,shadow3:i.shadow3,shadow4:i.shadow4},t)},Ei=(e,t={})=>{let i=(typeof e=="string"?Dt[e]:void 0)??Dt[jr],s=t.layers==="bold"?"bold":"calm",o=Mi(t.ground),n=Mi(t.ink),r=Mi(t.accent);if(o===null&&n===null&&r===null)return{...i,roles:{...i.roles,...Fs(i,s)}};let c={scheme:o===null?i.scheme:pt(o)>.35?"light":"dark",ground:o??i.ground,ink:n??i.ink,accent:r??n??i.accent};return{...i,...c,roles:np(c,s)}};var Ii=e=>{let t=e.roles,i=o=>t[o]??"",s=Object.fromEntries(Object.entries(Or).map(([o,n])=>["app-"+o,e.apps[n]??n]));return{name:"carlos-"+e.id,canvas:{background:i("ground"),backdrop:i("scrim")},text:{color:i("text"),secondary:i("text2"),muted:i("text3"),accent:i("accentText")},color:{primary:i("accent"),"on-primary":i("onAccent"),"primary-soft":i("accentSoft"),bar:i("bar"),pane:i("pane"),surface:i("surface"),chrome:i("chrome"),raised:i("raised"),field:i("field"),hover:i("hover"),layer:i("layer"),"layer-text":i("layerText"),"layer-text-secondary":i("layerText2"),"layer-quiet":i("layerQuiet"),"layer-primary":i("layerPrimary"),"on-layer-primary":i("onLayerPrimary"),success:i("secure"),warning:i("warning"),danger:i("danger"),...e.apps,...s},border:{color:i("hover"),width:"1px"},shadow:{1:i("shadow1"),2:i("shadow2"),3:i("shadow3"),4:i("shadow4"),field:"none",box:i("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":i("hover"),"checked-track-background":i("accent"),"thumb-background":i("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":i("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:i("text2"),"hover-color":i("text"),"hover-background":i("hover"),"selected-background":i("accent"),"selected-color":i("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":i("text3"),shadow:"none","focus-shadow":"none","focus-background":i("field"),transition:"none"},search:{background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","icon-color":i("text3"),placeholder:i("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:i("hover"),color:i("text"),"default-hover-background":i("chrome"),"primary-background":i("accent"),"primary-border-color":i("accent"),"primary-color":i("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":i("text"),"track-background":i("hover")},"empty-state":{gap:"0",padding:"16px",color:i("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:i("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":i("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":i("text3"),"hover-background":i("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:i("raised"),"border-width":"0","text-gap":"2px","label-color":i("text"),"description-color":i("text2"),"control-gap":"12px"}}}};var of=new Map(Object.entries(Dt.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var rp=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState"],ap=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],lp=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],cp={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},zr=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,i=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,s=e<600?"phone":"desktop",o=e<600?"compact":e<1200?"medium":"expanded";return{mode:s,size:o,width:e,height:t,input:{touch:i,keyboard:!i,pointer:!i}}},dp={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},pp=Ei("night"),up={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},mp=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],hp={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},fp={present:!0,level:76,charging:"no"},gp=e=>{let t=e,i=new Set;return{get value(){return t},set value(s){if(!Object.is(t,s)){t=s;for(let o of[...i])o(t)}},peek:()=>t,subscribe:s=>(i.add(s),s(t),()=>i.delete(s))}},bp=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Lr=({id:e,name:t,kind:i=bp(e),answers:s={}})=>{let o=globalThis;if(o.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof o.__carlosDev=="object"&&o.__carlosDev!==null?o.__carlosDev:{},c="carlos:game:"+e+":save",d="carlos:game:"+e+":progress",h=new Map,m=T=>{try{let z=globalThis.localStorage?.getItem(T);if(z!==void 0)return z}catch{}return h.get(T)??null},x=(T,z)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(T,z);return}}catch{}h.set(T,z)},g={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},k={...dp},A={layout:"lines",marks:"square"},E={top:44,bottom:62},I={name:"Alan"},p={messages:"names",task:"title",weather:!0,music:!0,live:!0},u=mp.map(T=>({...T})),f=JSON.parse(JSON.stringify(up)),y=JSON.parse(JSON.stringify(hp)),w={...fp},v={online:!0,wifi:!0,cell:!0},b={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},S=b,O=T=>b.playing?b.position+(T-b.at)/1e3:b.position,$=()=>S===null?null:{...b},P=()=>({theme:{...k},options:{...A},insets:{...E},person:{...I},now:Date.now()}),R={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},j=()=>({...R,figures:R.figures.map(T=>({...T}))}),L=(T,z)=>{let H=Array.isArray(T)?T:[T];return String(H[z])},q=T=>(T==="pause"?R.state="paused":T==="resume"&&(R.state="recording"),j()),U=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],N=40,B=()=>U.map(T=>T.action===null?{...T}:{...T,action:{...T.action}}),K=(T,z)=>{let H=U[0];return H!==void 0&&H.action!==null&&T==="fitness"&&z==="count"&&(N+=20,H.text="6,240 steps \xB7 "+String(N)+" push-ups"),B()},Y=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],oe=T=>({...T,tags:[...T.tags]}),ne=T=>({...oe(T),paths:[T.name],missing:!1}),ie=[],ye=T=>{let z=Array.isArray(T)?T[0]:T;return typeof z=="object"&&z!==null&&!Array.isArray(z)?z:{}},Oe=new Map,kt=T=>{if(typeof T!="string")throw new Error("nothing to write");let z=atob(T),H=new Uint8Array(z.length);for(let ee=0;ee<z.length;ee+=1)H[ee]=z.charCodeAt(ee);return H},_t=T=>{let z="";for(let H of T)z+=String.fromCharCode(H);return btoa(z)};Oe.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Oe.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let Yd={"app.info":()=>({...g}),"system.battery":()=>({...w}),"system.network":()=>({...v}),notify:()=>null,"lock.info":()=>({theme:{...k},privacy:{...p},pinRequired:!1,now:Date.now()}),"lock.lines":()=>u,"lock.glance":()=>f,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>$(),"lock.music.toggle":()=>{let T=Date.now();return Object.assign(b,{position:O(T),at:T,playing:!b.playing}),$()},"lock.music.next":()=>$(),"lock.music.previous":()=>$(),"lock.workout":()=>j(),"lock.workout.control":T=>q(L(T,0)),"lock.live":()=>B(),"lock.live.action":T=>K(L(T,0),L(T,1)),"home.info":()=>P(),"home.lines":()=>u,"home.apps":()=>y,"home.music":()=>$(),"home.music.toggle":()=>{let T=Date.now();return Object.assign(b,{position:O(T),at:T,playing:!b.playing}),$()},"home.music.next":()=>$(),"home.music.previous":()=>$(),"home.workout":()=>j(),"home.workout.control":T=>q(L(T,0)),"home.live":()=>B(),"home.live.action":T=>K(L(T,0),L(T,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":T=>(typeof document<"u"&&(document.title=String(T)),null),"games.save":T=>(x(c,JSON.stringify(T)),!0),"games.load":()=>{let T=m(c);if(T===null)return null;try{return{data:JSON.parse(T),intact:!0}}catch{return null}},"games.progress":T=>(x(d,JSON.stringify(T)),!0),"games.progressRead":()=>{let T=m(d);if(T===null)return null;try{return{progress:JSON.parse(T),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":T=>{let z={tap:10,drop:30,win:80},H=globalThis.navigator;return typeof H?.vibrate=="function"&&H.vibrate(z[String(T)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":T=>{let z=ye(T),H=String(z.path??""),ee=Oe.get(H);if(ee===void 0)throw new Error("no such file");return z.as==="bytes"?{data:_t(ee)}:{text:new TextDecoder().decode(ee)}},"files.write":T=>{let z=ye(T),H=String(z.path??""),ee=typeof z.text=="string"?new TextEncoder().encode(z.text):kt(z.data);return Oe.set(H,ee),!0},"files.stat":T=>{let z=String(ye(T).path??""),H=Oe.get(z);return H===void 0?z.length===0||z.endsWith("/Projects")||z.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:H.length,mtime:Date.now()}},"media.pick":()=>({items:Y.slice(0,2).map(oe)}),"library.list":()=>({items:Y.map(oe),total:Y.length}),"library.search":T=>{let z=String(ye(T).query??"").toLowerCase();return Y.filter(H=>H.title.toLowerCase().includes(z)||H.name.toLowerCase().includes(z)).map(oe)},"library.get":T=>{let z=ye(T),H=typeof z.path=="string"?z.path.split("/").pop()??"":"",ee=H.length>0?Y.find(Pe=>Pe.name===H):Y.find(Pe=>Pe.hash===String(z.hash??""));return ee===void 0?null:ne(ee)},"library.thumbs":()=>({thumbs:[]}),"library.update":T=>{let z=ye(T),H=Y.find(ee=>ee.hash===String(z.hash??""));if(H===void 0)throw new Error("no such asset");return typeof z.title=="string"&&(H.title=z.title),Array.isArray(z.tags)&&(H.tags=z.tags.map(String)),typeof z.notes=="string"&&(H.notes=z.notes),ne(H)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":T=>{let z=String(ye(T).hash??""),H=Y.find(ee=>ee.hash===z);return H!==void 0&&H.hasTranscript?{text:"A field recording."}:null},"library.transcribe":T=>{let z=String(ye(T).hash??"");if(Y.find(Jd=>Jd.hash===z)===void 0)throw new Error("no such asset");let ee="dev-transcribe-"+String(ie.length+1),Pe={id:ee,hash:z,state:"done",pct:100};return ie.push(Pe),setTimeout(()=>Tt["library.transcribe"].emit({...Pe}),0),{id:ee}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:ie.map(T=>({...T}))})},pn=i==="home"?lp:i==="lockscreen"?ap:["system.battery","system.theme","system.window"],St={},Gd={"lock.theme":k,"lock.lines":u,"lock.music":$(),"lock.workout":j(),"lock.live":B(),"lock.glance":f,"home.info":P(),"home.lines":u,"home.apps":y,"home.music":$(),"home.workout":j(),"home.live":B(),"system.battery":w,"system.theme":pp,"system.window":zr()};for(let T of pn){let z=s[T];St[T]=gp(z===void 0?Gd[T]:z())}let un={};for(let T of rp){let z=s[T]??Yd[T];un[T]=(...H)=>{console.info("carlos (dev):",T);let ee=z===void 0?null:z(...H),Pe=St[cp[T]??T];return Pe!==void 0&&(Pe.value=ee),ee}}let Tt={"lock.pin":ce(),"lock.wake":ce(),"app.paused":ce(),"app.resumed":ce(),"library.changed":ce(),"library.transcribe":ce()},mn=new MessageChannel,Ct=mn.port1,Yt=mn.port2,Mt=[Ir(Ct,un)];for(let T of pn){let z=St[T];z!==void 0&&Mt.push(Rt(Ct,T,z,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let T=()=>{let z=St["system.window"];z!==void 0&&(z.value=zr())};globalThis.addEventListener("resize",T),Mt.push({dispose:()=>globalThis.removeEventListener("resize",T)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let T=()=>Tt[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",T),Mt.push({dispose:()=>document.removeEventListener("visibilitychange",T)})}Mt.push(lt(Ct,Tt));let ys=Si(Yt,{idPrefix:"dev:"}),Xd=ys.request("app.info",[]);o.carlos={present:!0,ready:Xd,can:()=>!0,request:(T,z)=>ys.request(T,z===void 0?[]:z),on:(T,z)=>Tt[T]?.on(z)??(()=>{}),port:Yt};let hn=(T,z)=>{let H=St[T];H!==void 0?H.value=z:Tt[T]?.emit(z),T==="lock.theme"&&Object.assign(k,z)},Qd=()=>{for(let T of Mt)try{T.dispose()}catch{}ys.close(),typeof Ct.close=="function"&&Ct.close(),typeof Yt.close=="function"&&Yt.close(),Reflect.get(globalThis,"carlos")===o.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:hn}),{emit:hn,close:Qd}};var vp=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},yp=e=>Ii(e),Fr=e=>{let t=de(null),i=()=>{let n=t.value;if(!vp(n))return;yn(yp(n)),xn(n.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=n.scheme,r.dataset.colors=n.id)},s=gn(i);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",i,{once:!0});let o=Rt(e.port,"system.theme",t,{owner:!1});return()=>{s.dispose(),o.dispose()}};var Vs=e=>e.replace(/\/+$/,""),Vr={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},Br=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",jt=class{entries=new Map;async read(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?i:await i.text()}async readBlob(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?new Blob([i]):i}async write(t,i){this.entries.set(t,i)}async delete(t){let i=`${Vs(t)}/`;for(let s of[...this.entries.keys()])(s===t||s.startsWith(i))&&this.entries.delete(s)}async list(t){let i=Vs(t),s=i===""?"":`${i}/`,o=new Set;for(let r of this.entries.keys()){if(!r.startsWith(s))continue;let c=r.slice(s.length),d=c.indexOf("/");o.add(d<0?c:c.slice(0,d))}let n=[];for(let r of[...o].sort()){let c=`${i}/${r}`,d=this.entries.get(c);n.push({path:c,name:r,kind:d===void 0?"dir":"file",size:typeof d=="string"?d.length:d?.size??0,modified:0})}return n}async exists(t){if(this.entries.has(t))return!0;let i=`${Vs(t)}/`;for(let s of this.entries.keys())if(s.startsWith(i))return!0;return!1}};var Nr=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",xp=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(i=>i.toString(16).padStart(2,"0")).join("").slice(0,24)},Pi=class{constructor(t,i){this.files=t,this.root=i}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let i=Nr(t.name??""),s=await xp(await t.arrayBuffer()),o=`${this.prefix(s)}.${i}`;return await this.files.exists(o)||await this.files.write(o,t),await this.files.write(`${this.prefix(s)}.md`,JSON.stringify({type:"asset",hash:s,ext:i,kind:Br(i),mimeType:t.type||Vr[i]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${s}.${i}`}libraryHashFromUri(t){let i=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return i?i[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),i=[];for(let s of t){if(s.kind!=="file"||/\.(md|json)$/i.test(s.name))continue;let[o]=s.name.split("."),n=Nr(s.name);i.push({uri:`file:///media/_library/${s.name}`,hash:o,name:s.name,title:s.name,kind:Br(n),ext:n,size:s.size,mimeType:Vr[n]||"application/octet-stream"})}return i}async readTranscript(t){let i=this.newHashSource(t),s=await this.files.read(`${this.prefix(i)}.transcript.json`);if(s===null)return null;try{return JSON.parse(s)}catch{return null}}async removeFromLibrary(t){let i=this.newHashSource(t);if(i==="")return 0;let s=`${i}.`,o=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),n=0;for(let r of o)r.name.startsWith(s)&&(await this.files.delete(r.path),n+=1);return n}importerFor(t){return null}async runImporter(){return null}};var he=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},pe=e=>typeof e=="string"?e:"",Ot=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",wp=e=>{let t="";for(let i of e)t+=String.fromCharCode(i);return btoa(t)},Bs=e=>{let t=atob(e),i=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)i[s]=t.charCodeAt(s);return i},qr=async e=>{try{let i=he(await e.ready).served;return typeof i=="number"?i:0}catch{return 0}},Ns=(e,t)=>{try{return e.can(t)}catch{return!1}},Ur=e=>({async read(t){try{let i=he(await e.request("files.read",[{path:t,as:"text"}]));return typeof i.text=="string"?i.text:null}catch{return null}},async readBlob(t){try{let i=he(await e.request("files.read",[{path:t,as:"bytes"}])),s=pe(i.data);if(s==="")return null;let o=Bs(s);return new Blob([o.buffer],{type:ot(Ot(t))})}catch{return null}},async write(t,i){typeof i=="string"?await e.request("files.write",[{path:t,text:i}]):await e.request("files.write",[{path:t,data:wp(new Uint8Array(await i.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let i=he(await e.request("files.list",[t]));return(Array.isArray(i.entries)?i.entries:[]).map(o=>{let n=he(o),r=pe(n.name),c=n.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:c?"dir":"file",size:typeof n.size=="number"?n.size:0,modified:typeof n.modified=="number"?n.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var $p=["project.json","timeline.json","assets/photo.png"],kp=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},_p=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},Hr=async(e,t,i="demo")=>{let s=new URL(`../seed/${i}/`,import.meta.url);for(let o of $p){let n=new URL(o,s).href;await e.write(`${t}/Projects/${i}/${o}`,o.endsWith(".png")?await _p(n):await kp(n))}};var ut="Videos",Wr="Projects",Kr=6,Ee=null,X={open:de(!1),audio:de("none"),state:de(null),error:de(""),unavailable:de(""),busy:de(!1)},Ae=null,Gr=ce();Gr.on(e=>{X.state.value=e===null?null:he(e)});var Xr=e=>e instanceof Error?e.message:String(e),Yr=(e,t,i)=>{let s=new Pi(i,ut),o=new Map,n=m=>{let x=o.get(m);if(x!==void 0)return x;let g=s.libraryHashFromUri(m);if(g!==null)return g;let k=/\/library\/([a-f0-9]+)\b/i.exec(m)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(m);return k?k[1]:null},r=async()=>{if(e===null||!t)return[];try{let m=he(await e.request("library.list",[{limit:200}]));return(Array.isArray(m.items)?m.items:[]).map(g=>{let k=he(g),A=pe(k.hash),E=pe(k.url),I=pe(k.name)||pe(k.title)||A,p=Ot(I);return o.set(E,A),{uri:E,hash:A,name:I,title:pe(k.title)||I,kind:pe(k.kind)||At(p),ext:p,size:typeof k.size=="number"?k.size:0,mimeType:pe(k.mime)||ot(p),...typeof k.width=="number"?{width:k.width}:{},...typeof k.height=="number"?{height:k.height}:{},...typeof k.duration=="number"?{duration:k.duration}:{}}})}catch{return[]}},c=async m=>{let x=pe(m.url),g=pe(m.name)||pe(m.title)||"asset";if(x==="")return null;try{let A=await(await fetch(x)).blob(),E=Ot(g),I=new File([A],g.includes(".")?g:`${g}.${E}`,{type:A.type||ot(E)});return{uri:await s.importToLibrary(I),kind:At(E),ext:E,name:g}}catch{return null}};return{library:{importToLibrary:m=>s.importToLibrary(m),removeFromLibrary:m=>s.removeFromLibrary(m),async mediaItems(){let[m,x]=await Promise.all([r(),s.mediaItems()]);return[...m,...x]},libraryHashFromUri:n,async readTranscript(m){let x=n(m)??m;if(e!==null&&t&&Ns(e,"library:all"))try{let g=await e.request("library.transcript",[{hash:x}]);if(g!==null&&typeof g=="object")return g}catch{}return await s.readTranscript(m)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let m=he(await e.request("media.pick",[{kinds:["image","video","audio"]}])),x=Array.isArray(m.items)?m.items:[],g=[];for(let k of x){let A=await c(he(k));A!==null&&g.push(A)}return g}catch{return[]}}}},qs=async()=>{if(Ae!==null)try{let e=await Ae.request("capture.state",[]);X.state.value=e===null?null:he(e)}catch{}},Sp=()=>{X.error.value="",X.state.value=null,X.open.value=!0,X.unavailable.value===""&&qs()},Us=()=>{X.open.value=!1},Qr=async()=>{if(!(Ae===null||X.unavailable.value!==""||X.busy.value)){X.error.value="",X.busy.value=!0;try{await Ae.request("capture.start",[{audio:X.audio.value}]),await qs()}catch(e){X.error.value=Xr(e)}finally{X.busy.value=!1}}},Tp=async(e,t)=>{if(e===""||Ae===null)throw new Error("the recording was not written");let i=he(await Ae.request("files.read",[{path:e,as:"bytes"}])),s=pe(i.data);if(s==="")throw new Error("the recording came back empty");let o=Bs(s),n=Ot(e),r=new Blob([o.buffer],{type:ot(n)});await M.addRecording({blob:r,durationMs:Math.max(1,Math.round(t*1e3)),ext:n})},Jr=async()=>{if(!(Ae===null||X.busy.value)){X.error.value="",X.busy.value=!0;try{let e=he(await Ae.request("capture.stop",[])),t=pe(e.path),i=typeof e.seconds=="number"?e.seconds:Number(e.seconds)||0;await Tp(t,i),X.state.value=null,X.open.value=!1}catch(e){X.error.value=Xr(e)}finally{X.busy.value=!1}}},Cp=async()=>{let e=new jt,t=Yr(null,!1,e);ks({files:e,root:ut,media:Wr,config:{title:"Video",folders:[ut]},library:t.library}),await Hr(e,ut);let i=await Ti();if(zn({openScreenRecorder:Sp}),i===null){X.unavailable.value="Screen recording needs carlOS.";return}let s=await qr(i);if(s<Kr?X.unavailable.value="Screen recording needs carlOS API level 6.":(X.unavailable.value="",Ae=i,lt(i.port,{"capture.state":Gr}),qs()),s<Kr||!Ns(i,"files:videos"))return;let o=Ur(i),n=Yr(i,!0,o);ks({files:o,root:ut,media:Wr,config:{title:"Video",folders:[ut]},library:n.library}),Ee!==null&&(Ee.pick=n.pick)},Hs=()=>(Ee!==null||(Ee={ready:Promise.resolve(),pick:null},Ee.ready=Cp()),Ee.ready),Zr=async()=>(await Hs(),Ee?.pick===null||Ee===null?[]:await Ee.pick());var ea=typeof window>"u"?null:Lr({id:"video",name:"Video"});ea!==null&&Reflect.set(window,"__dev",ea);typeof window<"u"&&await Hs();if(typeof window<"u"){let e=await Ti();e!==null&&Fr(e)}var ta=Er({name:"video",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:Ii(Ei("night"))});var Mp=e=>{let t=Object.entries(e);if(!t.some(([,s])=>s.sync))return e;let i=Object.fromEntries(t.map(([s,o])=>[s,o.sync?{...o,attribute:!1}:o]));return!i.dataPending&&t.some(([,s])=>s.sync&&s.query)&&(i.dataPending=l.boolean({defaultValue:!1})),i},ia={name:"syncProps",props:Mp,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let i=e;e.$own(Object.entries(t.properties||{}).filter(([,s])=>s.sync).map(([s,o])=>wn({store:e.$state,key:s,prop:o,host:i}).unbind))}}};te.use(ia);var Ep=e=>typeof e=="function"&&e.prototype instanceof te,V=(e,t)=>{if(Ep(t)){te.register(e,t);return}te.define(t)};var sa=C({tag:"lc-badge",props:{variant:"default",size:"md",outline:l.boolean(),soft:l.boolean(),dot:l.boolean(),corner:l.boolean(),place:l.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:l.boolean(),secondary:l.boolean(),success:l.boolean(),danger:l.boolean(),warning:l.boolean(),info:l.boolean()},style:!0});var oa=C({tag:"lc-container",style:!0,props:{padding:l.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:l.string({enum:["visible","hidden","auto","scroll"]}),variant:l.string({enum:["default","filled","outlined","elevated"]})}});var Ai=({handle:e,enabled:t,capture:i=!0,touchFallback:s=!1,mouse:o=!0,multiple:n=!1}={})=>re({props:{_drag:l.object({reactive:!1,defaultValue:null}),_dragRaf:l.number({reactive:!1,defaultValue:0})},connected(){let r=this,c=v=>{if(!e)return!0;let b=v.composedPath(),S=b.indexOf(this);for(let O of S===-1?b:b.slice(0,S+1))if(O instanceof Element&&O.matches(e))return!0;return!1},d=new Map,h=new Set,m=()=>{let v=d.values().next();this._drag=v.done?null:v.value,v.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},x=v=>{if(!h.delete(v))return;let b=d.get(v);if(!b)return;let S={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:v,time:b.time};r.onDragMove?.(S)},g=()=>{this._dragRaf=0;for(let v of h){let b=d.get(v);if(!b)continue;let S={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:v,time:b.time};r.onDragMove?.(S)}h.clear()},k=(v,b,S,O)=>{let $={pointerId:v,startX:b,startY:S,x:b,y:S,dx:0,dy:0,time:O.timeStamp};d.set(v,$),m();let P={x:b,y:S,event:O,pointerId:v,time:O.timeStamp};r.onDragStart?.(P)},A=(v,b,S,O)=>{let $=d.get(v);$&&($.x=b,$.y=S,$.dx=b-$.startX,$.dy=S-$.startY,$.time=O,h.add(v),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(g)))},E=(v,b,S,O,$)=>{let P=d.get(v);if(!P)return;x(v),d.delete(v),h.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let R=S??P.x,j=O??P.y,L=$??P.time;m();let q={dx:R-P.startX,dy:j-P.startY,x:R,y:j,cancelled:b,pointerId:v,time:L};r.onDragEnd?.(q)},I=null,p=()=>{I?.(),I=null},u=(v,b,S)=>{let O=d.get(v);return!!(O&&r.dragYields?.({dx:b-O.startX,dy:S-O.startY}))},f=(v=>{let b=v;if(d.has(b.pointerId)){if(u(b.pointerId,b.clientX,b.clientY)){E(b.pointerId,!0),d.size===0&&p();return}A(b.pointerId,b.clientX,b.clientY,b.timeStamp)}}),y=(v=>{let b=v;d.has(b.pointerId)&&(i&&this.hasPointerCapture(b.pointerId)&&this.releasePointerCapture(b.pointerId),E(b.pointerId,v.type==="pointercancel",b.clientX,b.clientY,b.timeStamp),d.size===0&&p())}),w=(v=>{let b=v;!n&&d.size>0||d.has(b.pointerId)||t&&!this[t]||s&&b.pointerType==="touch"||b.pointerType==="mouse"&&(!o||b.button!==0)||c(v)&&(v.preventDefault(),i?this.setPointerCapture(b.pointerId):I||(document.addEventListener("pointermove",f),document.addEventListener("pointerup",y),document.addEventListener("pointercancel",y),I=()=>{document.removeEventListener("pointermove",f),document.removeEventListener("pointerup",y),document.removeEventListener("pointercancel",y)}),k(b.pointerId,b.clientX,b.clientY,v))});if(this.addEventListener("pointerdown",w),this.$own(()=>this.removeEventListener("pointerdown",w)),i&&(this.addEventListener("pointermove",f),this.addEventListener("pointerup",y),this.addEventListener("pointercancel",y),this.$own(()=>{this.removeEventListener("pointermove",f),this.removeEventListener("pointerup",y),this.removeEventListener("pointercancel",y)})),s){let b=($=>{let P=$;d.size||P.touches.length!==1||t&&!this[t]||c($)&&k(-1,P.touches[0].clientX,P.touches[0].clientY,$)}),S=($=>{let P=$;if(!d.has(-1))return;let{clientX:R,clientY:j}=P.touches[0];if(u(-1,R,j)){E(-1,!0);return}P.preventDefault(),A(-1,R,j,$.timeStamp)}),O=($=>{let P=$;if(!d.has(-1))return;let R=P.changedTouches[0];R&&A(-1,R.clientX,R.clientY,$.timeStamp),E(-1,$.type==="touchcancel")});this.addEventListener("touchstart",b,{passive:!0}),this.addEventListener("touchmove",S,{passive:!1}),this.addEventListener("touchend",O),this.addEventListener("touchcancel",O),this.$own(()=>{this.removeEventListener("touchstart",b),this.removeEventListener("touchmove",S),this.removeEventListener("touchend",O),this.removeEventListener("touchcancel",O)})}this.$own(()=>{p(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,d.clear(),h.clear(),this._drag=null})}});var na=C({mixins:[Ai({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:l.string(),vertical:l.boolean(),resizable:!1,key:l.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:l.number({sync:"local",scope:"key"}),nextSize:l.number({sync:"local",scope:"key"}),_prevElem:l.object({reactive:!1,defaultValue:null}),_nextElem:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,i){let s=Math.max(e,t||0);return i?Math.min(s,i):s},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i||!this._prevElem||!this._nextElem)return;let s=this.vertical?e:t,o=(this.vertical?i.prevW:i.prevH)+(this.vertical?i.nextW:i.nextH),n=this._clamp((this.vertical?i.prevW:i.prevH)+s,this.minPrev,this.maxPrev),r=o-n;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),n=o-r),!(n<=0||r<=0)&&(this._prevElem.style.flexBasis=`${n}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var ra=C({tag:"lc-draggable",style:!0,props:{"dragged-id":l.string(),handle:"",target:l.string(),onDragged:l.function(),_lastDownTarget:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(i=>this.handleDragStart(i)),t=(i=>this.handleDragEnd(i));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let i=(s=>{this._lastDownTarget=s.target});this.addEventListener("mousedown",i,!0),this.$own(()=>this.removeEventListener("mousedown",i,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var aa=C({tag:"lc-droparea",style:!0,props:{_dropIndex:l.number({reactive:!1,defaultValue:-1}),onDropped:l.function(),"droparea-id":l.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),i=this.handleDragEnter.bind(this),s=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",i),this.addEventListener("dragleave",s),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",i),this.removeEventListener("dragleave",s)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),i=this["droparea-id"],s={draggedId:t,targetId:i,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(s),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),i=this.direction==="horizontal",s=t.length;for(let c=0;c<t.length;c++){let d=t[c].getBoundingClientRect();if(i){let h=d.left+d.width/2;if(e<h){s=c;break}}else{let h=d.top+d.height/2;if(e<h){s=c;break}}}this._dropIndex=s;let o=this.getBoundingClientRect(),n;if(t.length===0)n=4;else if(s<t.length){let c=t[s].getBoundingClientRect();n=i?c.left-o.left:c.top-o.top}else{let d=t[t.length-1].getBoundingClientRect();n=i?d.right-o.left:d.bottom-o.top}let r=i?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${n}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var la=C({tag:"lc-flex",style:!0,props:{direction:l.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:l.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:l.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:l.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:l.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var Ws=/^[a-z][a-z0-9-]*$/,Ip=/stroke-width="[\d.]+"/g;var Pp=({body:e,width:t,height:i},{solid:s=!1,bold:o=!1}={})=>{let n=e.replaceAll("currentColor","#000"),r=s?n.replaceAll('fill="none"','fill="#000"'):n,c=o?r.replace(Ip,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${i}">${c}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},Ap=({body:e})=>e.includes('fill="none"'),Rp=({body:e})=>/stroke-width="[\d.]+"/.test(e),ca=(e,t,{solid:i=!1,bold:s=!1}={})=>{if(!Ws.test(e)||i&&!Ap(t)||s&&!Rp(t))return"";let o=`:where(.lc-icon,lc-icon)[name="${e}"]${i?"[solid]":""}${s?"[bold]":""}`,n=Pp(t,{solid:i,bold:s});return i||s?`${o}{--lc-icon-mask:url("${n}")}`:`${o}{--lc-icon-mask:url("${n}");--lc-icon-paint:currentColor}`};var da=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Ks=e=>typeof e=="string"&&Ws.test(e),pa=new Map,Gs=new Set,ua=new Set,zt=null,Ri="",ma=()=>{let e=globalThis.document;return zt||!e||typeof CSSStyleSheet>"u"||(zt=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,zt]),zt};var Dp=e=>{if(ua.has(e))return;let t=ma();t&&(ua.add(e),Ri+=`${da(e)}
`,t.replaceSync(Ri))},jp=e=>{let t=pa.get(e);return t||pa.set(e,t=tt.load?tt.load(e):Promise.resolve(null)),t},Ys=new Set,Op=(e,t)=>{let i=globalThis.document;if(Ys.has(t)||!i||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let s=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Ys.has(t)||tt.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Ys.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});i.readyState==="complete"?s():globalThis.addEventListener("load",s,{once:!0})},ha=(e,t)=>t?`${e}[${t}]`:e,fa=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],zp=async(e,t,i)=>{let s=await jp(e),o=ma();if(!s||!o)return;let n="";for(let r of fa(t,i)){let c=ha(e,r);if(Gs.has(c))continue;Gs.add(c);let d=ca(e,s,{solid:r==="solid",bold:r==="bold"});d&&(n+=`${d}
`)}n&&(Ri+=n,o.replaceSync(Ri))},ga=C({tag:"lc-icon",style:!0,props:{name:l.string(),solid:l.boolean(),bold:l.boolean(),size:l.string(),color:l.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,i=!1){if(Ks(e)&&!tt.load&&Op(this,e),!(!Ks(e)||!tt.load||fa(t,i).every(s=>Gs.has(ha(e,s)))))return bn(zp(e,t,i),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},s=>console.error(`Error drawing icon: ${e}`,s))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&Dp(this.size)},render(){return this.name&&!Ks(this.name)?this.name:null}});var ba=C({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:l.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:l.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:l.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:l.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:l.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:l.string(),heading:l.string(),ariaLabel:l.string()},_click(e){if(!this.href)return;let t=e.composedPath(),i=this.querySelector(":scope > a[part~=lc-card-link]"),s=i?t.indexOf(i):-1;if(t.slice(0,s===-1?t.length:s).some(n=>n instanceof Element&&n.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();_e.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${_e.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var Lp=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,fe=e=>{let t=String(e??"").trim().match(Lp);if(!t)return{hex:"",alpha:null};let i=t[1].toLowerCase();i.length<=4&&(i=[...i].map(o=>o+o).join(""));let s=i.length===8?Math.round(parseInt(i.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${i.slice(0,6)}`,alpha:s}},mt=(e,t,i)=>{let{hex:s}=fe(e);if(!s)return"";if(!i||t===null||t>=1)return s;let o=Math.max(0,Math.min(1,t));return`${s}${Math.round(o*255).toString(16).padStart(2,"0")}`},va=(e,t)=>{let i=fe(e),s=fe(t);return i.hex!==""&&i.hex===s.hex&&(i.alpha??1)===(s.alpha??1)};var ya=C({mixins:[we],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:l.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=fe(this.value);this._commit(mt(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=fe(this._draft);if(!t.hex)return;let{alpha:i}=fe(this.value);this._commit(mt(t.hex,t.alpha??i,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=fe(this._draft);if(t.hex){let{alpha:i}=fe(this.value);this._commit(mt(t.hex,t.alpha??i,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=fe(this.value),i=Number(e.target.value);this._commit(mt(t||"#000000",i/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=fe(e);this._commit(mt(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=fe(this.value),i=Math.round((t??1)*100),s=this._draft||this.value,o=this._locked();return a`
      <div class="lc-color-picker-row">
        <span class="lc-color-picker-swatch" style="--lc-color-picker-value: ${e||"transparent"}; --lc-color-picker-opacity: ${t??1}">
          <input
            type="color"
            class="lc-color-picker-native"
            .value=${e||"#000000"}
            ?disabled=${o}
            aria-label=${G("lc-color-picker","pick")}
            @input=${this._onPicker}
            @change=${this._onPicker}
          />
        </span>
        <input
          type="text"
          class="lc-color-picker-hex"
          id=${this.getInputId()}
          name=${this.name||D}
          .value=${s}
          placeholder=${this.placeholder||"#000000"}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          spellcheck="false"
          autocomplete="off"
          @input=${this._onHexInput}
          @blur=${this._onHexDone}
          @keydown=${this._onHexDone}
        />
        ${this.alpha?a`
            <input
              type="range"
              class="lc-color-picker-alpha"
              min="0"
              max="100"
              step="1"
              .value=${String(i)}
              ?disabled=${o}
              aria-label=${G("lc-color-picker","opacity")}
              @input=${this._onAlpha}
              @change=${this._onAlpha}
            />
            <span class="lc-color-picker-percent">${i}%</span>
          `:D}
        ${this.allowClear&&this.value?a`<button type="button" class="lc-color-picker-clear" aria-label=${G("lc-color-picker","clear")} ?disabled=${o} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:D}
      </div>
      ${this.swatches.length?a`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${G("lc-color-picker","swatches")}>
            ${this.swatches.map(n=>a`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${va(n,this.value)?"true":"false"}
                aria-label=${n}
                style="--lc-color-picker-value: ${fe(n).hex||"transparent"}; --lc-color-picker-opacity: ${fe(n).alpha??1}"
                ?disabled=${o}
                @click=${()=>this._pickSwatch(n)}
              ></button>
            `)}
          </div>
        `:D}
    `}});var Di=({events:e="click",capture:t=!0,defer:i=!0}={})=>re({connected(){let s=Array.isArray(e)?e:[e],o=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},n=()=>{if(!(typeof document>"u"))for(let r of s)document.addEventListener(r,o,{capture:t}),this.$own(()=>document.removeEventListener(r,o,{capture:t}))};if(i){let r=setTimeout(n,0);this.$own(()=>clearTimeout(r))}else n()}});var Fp=0,xa=!1,Vp=e=>{if(e.key!=="Escape")return;let t=ge.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},wa=()=>{document.body.style.overflow=ge.stack.value.some(e=>e.lockScroll)?"hidden":""},ge={stack:de([]),open(e,{dismiss:t,dismissible:i=!0,lockScroll:s=!1,restoreFocus:o=!0}={}){xa||(document.addEventListener("keydown",Vp,!0),xa=!0);let n=document.activeElement,r=o&&n instanceof HTMLElement?n:null,c=`ov${Fp+=1}`;return ge.stack.value=[...ge.stack.value,{id:c,host:e,dismiss:t,dismissible:i,lockScroll:s,opener:r}],wa(),c},close(e){let t=ge.stack.value.find(i=>i.id===e);t&&(ge.stack.value=ge.stack.value.filter(i=>i.id!==e),wa(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&ge.stack.value.at(-1)?.id===e},closeTop(){ge.close(ge.stack.value.at(-1)?.id??null)}};var ji=({prop:e="open",lockScroll:t=!1,restoreFocus:i=!0,dismissible:s}={})=>re({props:{_overlayId:l.string({attribute:!1,defaultValue:null})},updated({changedProps:o}){if(!o.has(e))return;let n=this;this[e]&&!this._overlayId?this._overlayId=ge.open(this,{lockScroll:t,restoreFocus:i,dismissible:s??typeof n.onEscape=="function",dismiss:()=>n.onEscape?.()}):!this[e]&&this._overlayId&&(ge.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(ge.close(this._overlayId),this._overlayId=null)}});var Bp=["top","bottom","left","right"],Oi=(e,t="center")=>{let[i,s]=String(e??"").split("-"),o=Bp.includes(i)?i:"bottom";return{side:o,align:s==="left"||s==="top"||s==="start"?"start":s==="right"||s==="bottom"||s==="end"?"end":o==="left"||o==="right"?"center":t}},$a=(e,t,i,s)=>{let o=e+t>i?i-t-s:e;return o<s?s:o},zi=({trigger:e,floating:t,side:i,align:s,offset:o=0,viewport:n,gutter:r=8})=>{let c=(m,x,g)=>s==="center"?m+x/2-g/2:s==="end"?m+x-g:m,d=0,h=0;return i==="top"||i==="bottom"?(d=i==="bottom"?e.bottom+o:e.top-t.height-o,h=c(e.left,e.width,t.width)):(h=i==="right"?e.right+o:e.left-t.width-o,d=c(e.top,e.height,t.height)),{left:$a(h,t.width,n.width,r),top:$a(d,t.height,n.height,r)}};var Li=re({mixins:[Di(),ji()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:l.object({reactive:!1,defaultValue:null}),_reposition:l.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:i}=Oi(this.position,"start"),{top:s,left:o}=zi({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:i,offset:this.offset,viewport:{width:Ue.width,height:Ue.height}});this.style.top=`${s}px`,this.style.left=`${o}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=Ue.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var ht=(e,t,i,{wrap:s=!1,orientation:o="vertical",homeEnd:n=!1}={})=>{if(i<=0)return null;if(n&&e==="Home")return t===0?null:0;if(n&&e==="End")return t===i-1?null:i-1;let r=o!=="horizontal",c=o!=="vertical",d=r&&e==="ArrowDown"||c&&e==="ArrowRight";if(!d&&!(r&&e==="ArrowUp"||c&&e==="ArrowLeft"))return null;if(t<0)return d?0:s?i-1:0;let m=d?1:-1,x=s?(t+m+i)%i:Math.min(i-1,Math.max(0,t+m));return x===t?null:x};var ka=C({mixins:[Li],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:l.array(),content:l.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(o=>this._handleMenuClick(o)),t=(o=>this._handleKeydown(o)),i=()=>document.addEventListener("keydown",t,!0),s=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",i),this.addEventListener("popover-close",s),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",i),this.removeEventListener("popover-close",s),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let i=document.activeElement,s=i instanceof HTMLElement?t.indexOf(i):-1,o=ht(e.key,s,t.length,{wrap:!0});o!==null&&t[o].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let i=e.target.closest("a, button");i&&!i.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
      ${this.items.map(t=>t.divider?a`<hr />`:t.header!=null?a`<div class="dropdown-header">${t.header}</div>`:a`
          <button type="button"
            class="lc-dropdown-item ${t.danger?"is-danger":""}"
            role="menuitem"
            ?disabled=${t.disabled}
            @click=${i=>this._pickItem(t,i)}
          >
            ${e?a`<span class="lc-dropdown-check">${t.checked?a`<lc-icon name="check" size="12"></lc-icon>`:""}</span>`:""}
            ${t.icon?a`<lc-icon name=${t.icon} size="13"></lc-icon>`:""}
            <span class="lc-dropdown-label">${t.label}</span>
          </button>
        `)}
    `}});var _a={sm:22,md:30,lg:40},Sa=C({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:l.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${_a[this.size]||_a.md}></lc-icon></div>`:D}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var Ta=C({tag:"lc-join",props:{orientation:l.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var Ca=C({tag:"lc-label",props:{for:l.string(),text:l.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var Fi=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Xs=(e,t)=>{let i=e;for(let s of Fi(t)){if(i==null||typeof i!="object")return;i=i[s]}return i},Ma=(e,t,i)=>{let s=Fi(t);if(!s.length)return e;let o=e;for(let n=0;n<s.length-1;n++){let r=s[n],c=o[r];(c==null||typeof c!="object")&&(o[r]=typeof s[n+1]=="number"?[]:{}),o=o[r]}return o[s[s.length-1]]=i,e};var Bi=e=>Fi(e).join("."),ft=new Map,Ea={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},Z=(e,t)=>{ft.set(e,t)},Ia=e=>ft.get(e);var Pa=e=>{let t=new Set,i=s=>{let o=s.cmsType||s.type,n=Ea[o]??(ft.has(o)?[]:Ea.text);for(let r of n)t.add(r);if(s.type==="object")for(let r of s.fields||[])i(r);if(s.type==="array"){s.itemField&&i(s.itemField);for(let r of s.itemFields||[])i(r)}};for(let s of e)i(s);return t},Vi=(e,t,i=()=>{},s=a)=>(ft.get(e.cmsType||e.type)||ft.get("text"))(e,t,i,s),$e=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let i=e.target;return i?.type==="checkbox"?!!i.checked:i?.value},Js=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Np=(e,t="")=>((i,s,o,n)=>n`
    <lc-input
      @input=${r=>o($e(r))}
      @change=${r=>o($e(r))}
      type=${e}
      name=${i.name}
      label=${i.label}
      value=${s??""}
      ?required=${i.required}
      ?disabled=${i.disabled}
      ?readonly=${i.readonly}
      placeholder=${i.placeholder||t}
      prefix=${i.prefix||""}
      inputmode=${i.inputmode||D}
      autocomplete=${i.autocomplete||D}
      autocapitalize=${i.autocapitalize||D}
      .min=${i.min??null}
      .max=${i.max??null}
      .step=${i.step??(e==="number"?"any":null)}
    ></lc-input>
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])Z(e,Np(e,t));Z("color",(e,t,i,s)=>s`
  <lc-color-picker
    @input=${o=>i($e(o))}
    @change=${o=>i($e(o))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Js(e.options).map(o=>String(o.value))}
  ></lc-color-picker>
`);Z("week-hours",(e,t,i,s)=>s`
  <lc-week-hours
    @change=${o=>i($e(o))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);Z("textarea",(e,t,i,s)=>s`
  <lc-textarea
    @input=${o=>i($e(o))}
    @change=${o=>i($e(o))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);Z("select",(e,t,i,s)=>s`
  <lc-select
    @change=${o=>i($e(o))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${Js(e.options)}
  ></lc-select>
`);Z("multi-select",(e,t,i,s)=>s`
  <lc-select
    @change=${o=>i($e(o))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Js(e.options)}
  ></lc-select>
`);var Aa=((e,t,i,s)=>s`
  <lc-checkbox
    @change=${o=>i($e(o))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);Z("checkbox",Aa);Z("switch",Aa);Z("file",(e,t,i,s)=>s`
  <lc-file-upload
    @change=${o=>i(o.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);Z("files",(e,t,i,s)=>s`
  <lc-file-upload
    @change=${o=>i(o.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    multiple
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${Array.isArray(t)?t:t==null?[]:[t]}
  ></lc-file-upload>
`);Z("json",(e,t,i,s)=>s`
  <lc-textarea
    @input=${o=>i($e(o))}
    @change=${o=>i($e(o))}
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
`);var Qs=(e,t,i,s,o)=>{let n=e.errors??{},r=n[Bi(t.name)],c={...t,errors:n};return r?o`
    <div class="form-field has-error">
      ${Vi(c,i,s,o)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:Vi(c,i,s,o)};Z("object",(e,t,i,s)=>{let o=(e.fields||[]).map(n=>Qs(e,{...n,name:`${e.name}.${n.name}`},Xs(t,n.name),r=>i({...t&&typeof t=="object"?t:{},[n.name]:r}),s));return e.collapsible?s`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${o}</div>
      </lc-accordion>
    `:s`
    <fieldset class="lc-form-group">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${o}
    </fieldset>
  `});Z("array",(e,t,i,s)=>{let o=Array.isArray(t)?t:[],n=e.itemFields||[],r=!n.length&&e.itemField?e.itemField:null,c=()=>r?r.defaultValue??null:Object.fromEntries(n.map(g=>[g.name,g.defaultValue??null])),d=(g,k)=>i(o.map((A,E)=>E===g?k:A)),h=(g,k)=>{let A=g+k;if(A<0||A>=o.length)return;let E=[...o];[E[g],E[A]]=[E[A],E[g]],i(E)},m=e.max!=null&&o.length>=Number(e.max),x=e.emptyLabel??G("lc-field","nothingYet");return s`
    <fieldset class="lc-form-list">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${o.length===0&&x?s`<p class="lc-form-list-empty">${x}</p>`:""}
      ${o.map((g,k)=>s`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?Qs(e,{...r,name:`${e.name}[${k}]`,label:r.label||""},g,A=>i(o.map((E,I)=>I===k?A:E)),s):n.map(A=>Qs(e,{...A,name:`${e.name}[${k}].${A.name}`},Xs(g,A.name),E=>d(k,{...g&&typeof g=="object"?g:{},[A.name]:E}),s))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${k===0}
              @click=${()=>h(k,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${k===o.length-1}
              @click=${()=>h(k,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>i(o.filter((A,E)=>E!==k))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${m||e.disabled}
          @click=${()=>i([...o,c()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(g=>s`
          <lc-button size="sm" ghost icon=${g.icon||D} title=${g.title||g.label}
            ?disabled=${e.disabled}
            @click=${()=>g.onClick?.(o)}>${g.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var qp=new Set(ft.keys()),Ra=e=>qp.has(e.cmsType||e.type);var ja=null,Oa=e=>{ja=e},Da=new Map,za=e=>{let t=ja,i=globalThis.customElements;if(t===null||i===void 0)return null;let s=e.filter(o=>i.get(o)===void 0);return s.length===0?null:Promise.all(s.map(o=>{let n=Da.get(o);if(n!==void 0)return n;let r=t(o);return Da.set(o,r),r})).then(()=>{})};var Zs="lc-form",La="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",Lt=(e,t,i)=>{t.includes(".")||t.includes("[")?Ma(e,t,i):e[t]=i},Ni=e=>String(e).padStart(2,"0"),Up=/^\d{4}-\d{2}-\d{2}$/,Hp=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,Fa=(e,t=!1)=>{if(typeof e=="string"){if(Up.test(e))return t?`${e}T00:00`:e;if(Hp.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let i=new Date(e);if(Number.isNaN(i.getTime()))return e;let s=`${i.getFullYear()}-${Ni(i.getMonth()+1)}-${Ni(i.getDate())}`;return t?`${s}T${Ni(i.getHours())}:${Ni(i.getMinutes())}`:s},Va=C({tag:"lc-form",style:!0,props:{fields:l.array({defaultValue:[]}),data:l.object({defaultValue:{}}),loading:!1,typeHandlers:l.object({attribute:!1,defaultValue:{}}),errors:l.object({defaultValue:{}}),layout:l.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:l.object({attribute:!1,defaultValue:()=>({})}),_loads:l.object({reactive:!1,defaultValue:()=>new Map}),_refusing:l.boolean({reactive:!1,defaultValue:!1}),_pendingControls:l.boolean({reactive:!1,defaultValue:!1}),_controlLoad:l.number({reactive:!1,defaultValue:0})},events:{"field-change":l.object({name:l.string(),value:l.any(),values:l.object()}),"form-invalid":l.object({errors:l.object()}),"form-submit":l.object()},connected(){for(let i of this.fields||[])i.loadOptions&&this.loadFieldOptions(i);let e=i=>this._onControlEdit(i),t=i=>this._onControlInvalid(i);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=za([...Pa(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;if(!i)return;let s=this.getFieldConfig(i);s.name&&(this.errors={...this.errors,[i]:t.validationMessage||G(Zs,"required",{label:s.label||i})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let i of this.visibleFields()){if(!i.required)continue;let s=e[i.name];(s==null||s===""||Array.isArray(s)&&s.length===0)&&(t[i.name]=G(Zs,"required",{label:i.label||i.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${La}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:i}=e;if(!i)return!0;let s=t??this.data;return typeof i=="function"?!!i(s):!!s[i]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let i=t.dependsOn;!i||!(Array.isArray(i)?i:[i]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let i=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:i,error:""}};try{let s=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:s||[],error:""}}}catch(s){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:s instanceof Error?s.message:G(Zs,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let i=this._options[e.name],s=i?.options??[],o=Array.isArray(t)?t:t===""||t==null?[]:[t],n=new Set(s.map(c=>typeof c=="object"?c.value:c)),r=o.filter(c=>!n.has(c)).map(c=>({value:c,label:String(c)}));return{...e,options:[...s,...r],disabled:e.disabled||!!i?.loading,...i?.error?{help:i.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},i=new Set(this.visibleFields().map(s=>s.name));for(let s of this.fields||[])i.has(s.name)&&(s.cmsType||s.type==="object"||s.type==="array"||this.typeHandlers[s.type]?.render)&&this.data[s.name]!==void 0&&(t[s.name]=this.data[s.name]);return e.forEach(s=>{let o=s.closest(La);if(o&&o!==s)return;let n=s.getAttribute("name")||s.name;if(!n||!i.has(n))return;let r=s.tagName.toLowerCase(),c=this.getFieldConfig(n);if(r==="lc-checkbox"||r==="lc-switch"||s.type==="checkbox"){Lt(t,n,s.checked===!0);return}if(s.type==="number"||s.getAttribute("type")==="number"){let m=s.value;Lt(t,n,m!==""&&m!==null&&m!==void 0?parseFloat(String(m)):null);return}if(r==="lc-file-upload"){Lt(t,n,s.value??(c.type==="files"?[]:null));return}if(s.multiple||s.hasAttribute("multiple")||c.type==="multi-select"){let m=s.value;Lt(t,n,Array.isArray(m)?m:m&&m!==""?[m]:[]);return}let h=s.value;Lt(t,n,h===""||h===void 0?null:h)}),t},serialize(e){let t={...e};for(let i of this.fields||[]){let s=t[i.name];if(s!=null&&!(i.type==="file"||i.type==="files")){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].serialize?.(s,i)??s;continue}switch(i.type){case"json":if(typeof s=="string")try{t[i.name]=JSON.parse(s)}catch{}break;case"textarea":if(i.name.includes("json")||typeof i.defaultValue=="object")try{t[i.name]=JSON.parse(s)}catch{}break;case"number":typeof s=="string"&&(t[i.name]=s===""?null:parseFloat(s)||0);break;case"switch":case"checkbox":typeof s=="string"&&(t[i.name]=s==="true"||s==="1");break}}}return t},deserialize(e){let t={...e};for(let i of this.fields||[]){let s=t[i.name];if(s!==void 0){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].deserialize?.(s,i)??s;continue}switch(i.type){case"json":typeof s!="string"&&(t[i.name]=JSON.stringify(s,null,2));break;case"textarea":(Array.isArray(s)||typeof s=="object"&&s!==null)&&(t[i.name]=JSON.stringify(s,null,2));break;case"date":s&&(t[i.name]=Fa(s));break;case"datetime-local":s&&(t[i.name]=Fa(s,!0));break}}}return t},_onControlEdit(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;!i||!this.getFieldConfig(i).name||queueMicrotask(()=>this._announceEdit(i))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let i=this.collectFormData(),s=this.serialize(i);this.$emit("form-submit",s)},renderField(e,t){let i=this.typeHandlers[e.type]?.render;if(i)return i(e,t,n=>this._fieldChanged(e,n));let o=e.type==="object"||e.type==="array"||!!(e.cmsType&&Ia(e.cmsType))?n=>this._fieldChanged(e,n):()=>queueMicrotask(()=>this._announceEdit(e.name));return Vi(e,t,o,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([i,s])=>[Bi(i),String(s)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(i=>{let s=e[i.name],o={...this._withOptions(i,s),errors:t},n=t[Bi(o.name)],r=o.help||o.description;return a`
            <div class="form-field ${o.class||""} ${n?"has-error":""}">
              ${o.label&&!Ra(o)?a`<lc-label text=${o.label} ?required=${o.required}></lc-label>`:""}
              ${this.renderField(o,s)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${n?a`<span class="form-error" role="alert">${n}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var Ba=C({mixins:[we],tag:"lc-input",props:{type:l.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:l.string(),min:l.any({defaultValue:null}),max:l.any({defaultValue:null}),step:l.any({defaultValue:null}),prefix:"",ariaLabel:l.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
        id=${e}
        name=${this.name||this.id||D}
        class="input"
        type=${this.type}
        aria-label=${this.label?D:this.ariaLabel||D}
        inputmode=${this.inputmode||D}
        autocomplete=${this.autocomplete||D}
        autocapitalize=${this.autocapitalize||D}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        min=${this.min??D}
        max=${this.max??D}
        step=${this.step??D}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      />`;return a`
      ${this.label?a`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      ${this.prefix?a`<span class="input-affixed" style=${`--lc-input-prefix-chars:${[...this.prefix].length}`}><span class="input-prefix" aria-hidden="true">${this.prefix}</span>${t}</span>`:t}
    `}});var Na=C({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:l.boolean(),static:!1},events:{select:l.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&_e.click(e),this.$emit("select",{href:this.href})},render(){let e=a`
      <slot name="leading">
        ${this.icon?a`<span part="lc-list-row-badge"><lc-icon name=${this.icon} size=${this.iconSize}></lc-icon></span>`:""}
      </slot>
      <span part="lc-list-row-text">
        <slot name="label"><span part="lc-list-row-label">${this.label}</span></slot>
        ${this.hint?a`<span part="lc-list-row-hint">${this.hint}</span>`:""}
        ${this.wrap&&this.meta?a`<span part="lc-list-row-meta">${this.meta}</span>`:""}
      </span>
      <slot name="trailing">
        ${!this.wrap&&this.meta?a`<span part="lc-list-row-meta">${this.meta}</span>`:""}
        ${this.unread?a`<lc-badge part="lc-list-row-dot" dot></lc-badge>`:""}
        ${this.chevron?a`<lc-icon part="lc-list-row-chevron" name="chevron-right" size="17"></lc-icon>`:""}
      </slot>`;return this.static?a`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?a`<a part="lc-list-row-row" href=${_e.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:a`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var qa=C({tag:"lc-media-card",style:!0,props:{src:l.string(),alt:l.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:l.boolean({attribute:!1})},events:{close:l.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(i=>i.nodeType===Node.ELEMENT_NODE||(i.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
      <div part="lc-media-card-media" class="media" style="aspect-ratio:${this.aspect}">
        ${this.src?a`<img part="lc-media-card-image" src=${this.src} alt=${this.alt||""} loading="lazy" />`:D}
        ${this.scrim?a`<div part="lc-media-card-scrim" class="scrim"></div>`:D}
        <div part="lc-media-card-top" class="top"><slot name="top"></slot></div>
        ${this.closable?a`<button
              type="button"
              part="lc-media-card-close"
              class="close"
              aria-label=${G("lc-media-card","close",{label:this.alt})}
              @click=${this._close}
            ><lc-icon name="x" size="xs"></lc-icon></button>`:D}
        <div part="lc-media-card-bottom" class="bottom"><slot name="bottom"></slot></div>
      </div>
      <div part="lc-media-card-body" class="body" ?hidden=${!this._hasBody}><slot @slotchange=${e=>this._onBodyChange(e)}></slot></div>
    `}});var Ua=C({mixins:[ji({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:l.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:l.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:l.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let i=e.getBoundingClientRect();i.top<=t.clientY&&t.clientY<=i.top+i.height&&i.left<=t.clientX&&t.clientX<=i.left+i.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
      <slot name="trigger" @click=${this.showModal.bind(this)}></slot>
      <dialog part="lc-modal-dialog">
        <div part="lc-modal-header" class="modal-header">
          <slot name="header"></slot>
          <button type="button"
            part="lc-modal-close-button"
            class="modal-close-button"
            @click=${()=>this.close()}
            aria-label=${G("lc-modal","close")}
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
        ${this.caption?a`<div part="lc-modal-caption">${this.caption}</div>`:""}
      </dialog>
    `}});var Wp=350,Kp=45,Ha=C({mixins:[we],tag:"lc-number-input",props:{_holdTimer:l.object({reactive:!1,defaultValue:null}),value:l.number({defaultValue:null}),min:l.number({defaultValue:null}),max:l.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,i=()=>{t+=1;let s=t<8?1:t<16?4:10;this.nudge(e*this.step*s),this._holdTimer=setTimeout(i,Math.max(Kp,200-t*12))};this._holdTimer=setTimeout(i,Wp)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let i=t;this.min!==null&&(i=Math.max(this.min,i)),this.max!==null&&(i=Math.min(this.max,i)),i=Number(i.toFixed(10)),i!==this.value&&(this.value=i,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,i=this.max!==null&&e>=this.max;return a`
      <div class="stepper-row">
        ${this.label?a`<span class="stepper-label">${this.label}</span>`:""}
        <div class="stepper-controls">
          <button
            type="button"
            class="stepper-button"
            aria-label=${G("lc-number-input","lower",{label:this.label})}
            ?disabled=${this.disabled||this.readonly||t}
            @click=${this.decrement}
            @pointerdown=${()=>this._holdStart(-1)}
            @pointerup=${()=>this._holdStop()}
            @pointerleave=${()=>this._holdStop()}
            @pointercancel=${()=>this._holdStop()}
          >
            <lc-icon name="minus" size="18"></lc-icon>
          </button>
          <span class="stepper-value" role="status">
            ${this.editing?a`<input
                  class="stepper-edit"
                  type="number"
                  inputmode="decimal"
                  style="width:5ch;font:inherit;color:inherit;text-align:center;background:transparent;border:none;outline:none;padding:0"
                  .value=${this.value==null?"":String(this.value)}
                  step=${this.step}
                  min=${this.min===null?D:this.min}
                  max=${this.max===null?D:this.max}
                  @keydown=${s=>{s.key==="Enter"&&s.target.blur()}}
                  @change=${s=>this._commitEdit(s.target.value)}
                  @blur=${s=>this._commitEdit(s.target.value)}
                />`:this.display?this.display:a`<button
                    type="button"
                    class="stepper-read"
                    style="font:inherit;color:inherit;background:transparent;border:none;padding:0;cursor:text"
                    aria-label=${G("lc-number-input","edit",{label:this.label})}
                    ?disabled=${this.disabled||this.readonly}
                    @click=${()=>this._startEdit()}
                  >${this.value}${this.unit?a`<span class="stepper-unit">${this.unit}</span>`:""}</button>`}
          </span>
          <button
            type="button"
            class="stepper-button"
            aria-label=${G("lc-number-input","raise",{label:this.label})}
            ?disabled=${this.disabled||this.readonly||i}
            @click=${this.increment}
            @pointerdown=${()=>this._holdStart(1)}
            @pointerup=${()=>this._holdStop()}
            @pointerleave=${()=>this._holdStop()}
            @pointercancel=${()=>this._holdStop()}
          >
            <lc-icon name="plus" size="18"></lc-icon>
          </button>
        </div>
      </div>
    `},render(){let e=this.name?a`<input type="hidden" name=${this.name} .value=${this.value==null?"":String(this.value)} />`:D;return this.stepper?a`${this._renderStepper()}${e}`:a`
      <div class="number-input-wrapper">
        <input
          type="number"
          class="number-input"
          .value=${this.value==null?"":String(this.value)}
          placeholder=${this.placeholder}
          step=${this.step}
          min=${this.min===null?D:this.min}
          max=${this.max===null?D:this.max}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          @input=${this.handleInput.bind(this)}
          @change=${this.handleChange.bind(this)}
        />
        ${this.showButtons?a`
              <div class="number-input-buttons">
                <button
                  type="button"
                  class="number-input-button increment"
                  ?disabled=${this.disabled||this.readonly}
                  @click=${this.increment}
                  tabindex="-1"
                >
                  <lc-icon name="chevron-up"></lc-icon>
                </button>
                <button
                  type="button"
                  class="number-input-button decrement"
                  ?disabled=${this.disabled||this.readonly}
                  @click=${this.decrement}
                  tabindex="-1"
                >
                  <lc-icon name="chevron-down"></lc-icon>
                </button>
              </div>
            `:""}
        ${e}
      </div>
    `}});var Wa=C({mixins:[Li],tag:"lc-popover",style:!0,props:{arrow:!0}});var Ka=C({tag:"lc-progress-bar",props:{value:0,max:100,variant:l.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
            ${this.showLabel?a`<span part="lc-progress-bar-label" class="progress-label"
                  >${Math.round(e)}%</span
                >`:""}
          </div>
        </div>
      </div>
    `}});var Ya=C({tag:"lc-segmented",props:{options:l.array({defaultValue:[]}),value:"",values:l.array({defaultValue:[]}),multiple:!1,disabled:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:l.object({value:l.string(),values:l.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let i=this._options().map(o=>o.value),s=[...i.filter(o=>t.has(o)),...[...t].filter(o=>!i.includes(o))];this.values=s,this.$emit("change",{value:e,values:s})},render(){let e=this._options(),t=this.multiple;return a`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||D} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(i=>{let s=this._isOn(i.value);return a`
          <button
            type="button"
            role=${t?D:"radio"}
            aria-checked=${t?D:s?"true":"false"}
            aria-pressed=${t?s?"true":"false":D}
            class="segmented-option${s?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(i.value)}
            aria-label=${i.icon?String(i.label??i.value):D}
            title=${i.icon?String(i.label??i.value):D}
          >${i.icon?a`<lc-icon name=${i.icon} size="14"></lc-icon>`:i.label??i.value}${i.count?a`<span class="segmented-count">${i.count}</span>`:D}</button>`})}
      </div>`}});var Ga=C({tag:"lc-sidebar-section",style:!0,props:{label:"",count:l.number({defaultValue:null}),collapsed:!1,fill:!1,static:l.boolean(),icon:"",size:l.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:l.object({collapsed:l.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
      ${this.icon?a`<lc-icon name=${this.icon} size=${e}></lc-icon>`:""}
      <span part="lc-sidebar-section-label">${this.label}</span>
      ${this.count!=null?a`<lc-badge size="xs">${this.count}</lc-badge>`:""}
    `;return a`
      <div part="lc-sidebar-section-header">
        ${this.static?a`<div part="lc-sidebar-section-heading">${t}</div>`:a`<button type="button" part="lc-sidebar-section-toggle"
                @click=${()=>this.$emit("toggle",{collapsed:!this.collapsed})}>
                <lc-icon name=${this.collapsed?"chevron-right":"chevron-down"} size=${this.size==="md"?"14":"10"} part="lc-sidebar-section-chevron"></lc-icon>
                ${t}
              </button>`}
        <div part="lc-sidebar-section-actions" @click=${i=>i.stopPropagation()}>
          <slot name="actions"></slot>
        </div>
      </div>
      <div part="lc-sidebar-section-body" ?hidden=${this.collapsed&&!this.static}>
        <slot></slot>
      </div>
    `}});var Xa=C({mixins:[we],tag:"lc-slider",props:{_dragging:l.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),i=this.value.toString();t&&t.value!==i&&(t.value=i)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,i=this.value+e*this.step,s=Math.min(this.max,Math.max(this.min,Number(i.toFixed(t))));s!==this.value&&(this.value=s,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,i){let s=e<0?this.value<=this.min:this.value>=this.max;return a`
      <button
        type="button"
        class="slider-step"
        aria-label=${t}
        ?disabled=${this.disabled||s}
        @click=${()=>this._nudge(e)}
      >${i}</button>`},render(){let e=a`
      <input
        type="range"
        class="slider${this.nofill?" slider-nofill":""}"
        id=${this.getInputId()}
        min=${this.min}
        max=${this.max}
        step=${this.step}
        ?disabled=${this.disabled}
        ?required=${this.required}
        name=${this.name}
        aria-label=${this.label||this.name||G("lc-slider","label")}
        @pointerdown=${()=>this._dragging=!0}
        @pointerup=${()=>this._endDrag()}
        @pointercancel=${()=>this._endDrag()}
        @blur=${()=>this._endDrag()}
        @input=${t=>this._commit(t,"input")}
        @change=${t=>this._commit(t,"change")}
      />`;return this.steppers?a`
      <div class="slider-row">
        ${this._stepper(-1,"Decrease","\u2212")}
        ${e}
        ${this._stepper(1,"Increase","+")}
      </div>`:e}});var Qa=C({mixins:[Ai({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:l.string(),maxSize:l.string(),minSecondary:"50px",primarySize:l.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:l.string(),resizable:!1,_primaryPanel:l.object({reactive:!1,defaultValue:null}),_secondaryPanel:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let i=this._parseSize(e);return i?i.unit==="px"?i.value:i.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i)return;let s=this.direction==="horizontal"?e:t,o=i.primaryPx+s,n=this._toPixels(this.minSize,i.containerSize),r=this._toPixels(this.maxSize,i.containerSize);n!==null&&(o=Math.max(n,o)),r!==null&&(o=Math.min(r,o)),o=Math.min(o,i.containerSize-(this._toPixels(this.minSecondary,i.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${o}px`,this._secondaryPanel.style.flexBasis=`${i.containerSize-o}px`),this.primarySize=`${o}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var Ja=["aria-label","aria-labelledby","aria-describedby"],Za=C({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:l.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:Ja}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of Ja){let i=this.getAttribute(t);i===null?e.removeAttribute(t):e.setAttribute(t,i)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
        ${this.label?a`<span class="switch-label">${this.label}</span>`:""}
      </label>
    `}});var Yp="lc-tabs",el=C({tag:"lc-tabs",props:{_tabsBaseId:l.string({reactive:!1,defaultValue:""}),_raf:l.number({reactive:!1,defaultValue:0}),_suppressClick:l.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:l.array({attribute:!1,defaultValue:[],itemType:{id:l.string(),label:l.string(),icon:l.string(),badge:l.string(),closable:l.boolean(),disabled:l.boolean()}}),variant:l.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:l.boolean(),responsive:l.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":l.number(),"tab-close":l.object(),"tab-reorder":l.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let i=this._tabEls();if(!i.length)return;let o=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),n=t.composedPath(),r=i.find(h=>n.includes(h));if(o||!r)return;let c=i.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(c);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let h=this._reorderStep(t.key);if(h===0)return;let m=c+h;if(m<0||m>=i.length)return;t.preventDefault(),this._emitReorder(c,m);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let d=ht(t.key,this.activeTab,i.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});d!==null&&(this.activeTab=d,this.updateActivePanels(),i[d].focus(),this.$emit("tab-change",d))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let i=e.closest("[data-lc-tab], [slot=tab]");return i instanceof HTMLElement?i:null},_indexFromPath(e,t){for(let i of e){let s=this._tabFromNode(i);if(s&&t.includes(s))return t.indexOf(s)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let i=this._tabEls();!i[e]||!i[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(i[e],e),toId:this._tabId(i[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(i=>{let s=i.getBoundingClientRect().width;s>t&&(t=s)}),!(t<=0)&&e.forEach(i=>{i.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],i=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||Mr("lc-tabs-"));let s=this._tabsBaseId;i.forEach((o,n)=>{let r=`${s}-tab-${n}`,c=`${s}-panel-${n}`;if(!o.hasAttribute("data-lc-tab")&&!o.dataset.lcId){let d=o.getAttribute("value")??o.getAttribute("data-id");d&&(o.dataset.lcId=d)}o.setAttribute("role","tab"),o.setAttribute("id",r),o.setAttribute("aria-selected",n===this.activeTab?"true":"false"),o.setAttribute("tabindex",n===this.activeTab?"0":"-1"),t[n]&&o.setAttribute("aria-controls",c),n===this.activeTab?o.setAttribute("active",""):o.removeAttribute("active")}),t.forEach((o,n)=>{let r=`${s}-panel-${n}`,c=`${s}-tab-${n}`;o.setAttribute("role","tabpanel"),o.setAttribute("id",r),i[n]&&o.setAttribute("aria-labelledby",c),t.length>1&&(n===this.activeTab?o.removeAttribute("hide"):o.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);if(i===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let s=t[i];s.hasAttribute("disabled")||s.disabled||i!==this.activeTab&&(this.activeTab=i,this.updateActivePanels(),this.$emit("tab-change",i))},_onTabListClick(e){let t=e.composedPath().find(i=>i instanceof Element&&i.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let i=this._tabEls(),s=t instanceof Element?this._tabFromNode(t):null,o=s?i.indexOf(s):-1;o!==-1&&this._emitClose(o);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);i===-1||!this._isClosable(t[i])||(e.preventDefault(),this._emitClose(i))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(g=>g instanceof Element&&g.matches?.("[part~=lc-tabs-close]")))return;let i=this._tabEls(),s=this._indexFromPath(t,i);if(s===-1)return;let o=i[s],n=o.closest("[part~=lc-tabs-item]")??o,r=e.clientX,c=e.clientY,d=null,h=!1,m=g=>{let k=g.clientX-r,A=g.clientY-c;if(!h&&Math.hypot(k,A)<6)return;h||(h=!0,n.setAttribute("dragging","")),n.style.transform=this.vertical?`translateY(${A}px)`:`translateX(${k}px)`;let E=document.elementFromPoint(g.clientX,g.clientY),I=this._tabFromNode(E),p=I&&i.includes(I)?I:null;d&&d!==p&&d.removeAttribute("drag-over"),p&&p!==o&&p.setAttribute("drag-over",""),d=p===o?null:p},x=()=>{if(window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",x),n.removeAttribute("dragging"),n.style.transform="",d?.removeAttribute("drag-over"),!h||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!d||d===o))return;let g=i.indexOf(d);g!==-1&&g!==s&&this._emitReorder(s,g)};window.addEventListener("pointermove",m),window.addEventListener("pointerup",x),window.addEventListener("pointercancel",x)},_renderDataTab(e){return a`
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
          aria-disabled=${e.disabled?"true":D}
        >
          ${e.icon?a`<lc-icon name=${e.icon} size="sm"></lc-icon>`:D}
          <span class="label">${e.label}</span>
          ${e.badge?a`<span part="lc-tabs-badge" class="badge">${e.badge}</span>`:D}
        </div>
        ${e.closable?a`
            <button
              type="button"
              tabindex="-1"
              part="lc-tabs-close"
              class="close"
              aria-label=${G(Yp,"close",{label:e.label})}
            >
              <lc-icon name="x" size="xs"></lc-icon>
            </button>
          `:D}
      </div>
    `},render(){return a`
        <div
          part="lc-tabs-tab-list"
          role="tablist"
          aria-orientation=${this.vertical?"vertical":"horizontal"}
          @click=${this._onTabListClick}
          @auxclick=${this._onAuxClick}
          @pointerdown=${this._onPointerDown}
        >
          ${this.tabs.length?this.tabs.map(e=>this._renderDataTab(e)):a`<slot name="tab" part="lc-tabs-tab"></slot>`}
        </div>
        <slot name="panel" part="lc-tabs-panel"></slot>

    `}});var tl=C({tag:"lc-tag",props:{variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:l.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
        ${this.count!=null?a`<span part="lc-tag-count" class="tag-count">${this.count}</span>`:""}
        ${this.closable?a`
              <button type="button"
                part="lc-tag-close"
                class="tag-close"
                @click=${this.handleClose}
                ?disabled=${this.disabled}
                aria-label=${G("lc-tag","remove")}
              >
                <lc-icon name="x" size="xs"></lc-icon>
              </button>
            `:""}
      </span>
    `}});var il=C({mixins:[we,Di()],tag:"lc-select",style:!0,props:{options:l.array({defaultValue:[]}),multiple:l.boolean(),searchable:l.boolean(),max:0,open:l.boolean({attribute:!1}),search:l.string({attribute:!1,defaultValue:""}),highlightIndex:l.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(i=>{let s=this._optionOf(i);return s?this._getLabel(s):i}).join(", ");if(!this.value)return"";let e=this.options.find(i=>this._getValue(i)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],i=[];for(let s of this.options){let o=this._getLabel(s).toLowerCase();o.startsWith(e)||o.split(/[\s(/-]+/).some(n=>n.startsWith(e))?t.push(s):o.includes(e)&&i.push(s)}return[...t,...i]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let i=ht(e.key,this.highlightIndex,t.length);i!==null&&(this.highlightIndex=i)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let i=this.selected;if(!i.includes(t)&&this._full())return;this._commit(i.includes(t)?i.filter(s=>s!==t):[...i,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(i=>i.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:i,label:s}=this,o=this.selectId,n=this.selected,r=this._full(),c=this._getFilteredOptions();return a`
      ${s?a`<div class="select-label-row"><lc-label for=${o} text=${s} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:n.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${d=>{d.target===d.currentTarget&&(d.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${n.map(d=>{let h=this._optionOf(d),m=this._getLeading(h);return a`<lc-tag closable size="sm" class="select-tag" data-value=${d} ?disabled=${e}
            @close=${x=>{x.stopPropagation(),this._remove(d)}}>${m?a`<span slot="icon" class="select-leading">${m}</span>`:""}${h?this._getLabel(h):d}</lc-tag>`})}
        ${r?"":a`<input
          type="text"
          id=${o}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${i||G("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${d=>d.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!r?a`
          <div class="select-dropdown" role="listbox">
            ${c.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:c.map((d,h)=>{let m=this._getLeading(d);return a`<div
                  role="option"
                  data-value=${String(this._getValue(d))}
                  aria-selected=${this.isSelected(this._getValue(d))?"true":"false"}
                  class="select-option ${h===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(d))?"selected":""}"
                  @mousedown=${x=>{x.preventDefault(),this._selectOption(d)}}
                  @mouseenter=${()=>{this.highlightIndex=h}}
                >${m?a`<span class="select-leading">${m}</span>`:""}<span class="select-option-label">${this._getLabel(d)}</span>${this.isSelected(this._getValue(d))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:D}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:i,label:s}=this,o=this.selectId,n=this._getFilteredOptions(),r=this.open?this.search:this._getSelectedLabel();return a`
      ${s?a`<lc-label for=${o} text=${s} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${o}
          .value=${r}
          ?disabled=${e}
          placeholder=${i||G("lc-select","search")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${c=>c.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input"
        />
        <lc-icon name="chevron-down" class="select-arrow select-arrow-toggle"
          @mousedown=${this._toggleDropdown}></lc-icon>
        ${this.open?a`
          <div class="select-dropdown">
            ${n.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:n.map((c,d)=>a`
                <div
                  class="select-option ${d===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(c))?"selected":""}"
                  @mousedown=${h=>{h.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=d}}
                >
                  ${this._getLeading(c)?a`<span class="select-leading">${this._getLeading(c)}</span>`:""}${this._getLabel(c)}
                </div>
              `)}
          </div>
        `:D}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:i,placeholder:s,name:o,label:n,options:r}=this,c=this.selectId;return a`
        ${n?a`<lc-label for=${c} text=${n} ?required=${i}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${c}
            name=${o||D}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${i}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${s&&!this.multiple&&!e&&!r.some(d=>String(this._getValue(d))==="")?a`<option value="" disabled selected hidden>
                  ${s}
                </option>`:""}
            ${r.map(d=>a`
                <option
                  value=${d.value??d}
                  ?selected=${this.isSelected(d.value??d)}
                >
                  ${d.label??d}
                </option>
              `)}
          </select>
          <lc-icon name="chevron-down" class="select-arrow"></lc-icon>
        </div>
    `}});var sl=C({mixins:[we],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:l.number({defaultValue:null}),minlength:l.number({defaultValue:null}),resize:l.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
      ${this.label?a`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      <textarea
        id=${e}
        class="textarea"
        name=${this.name}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        rows=${this.rows}
        maxlength=${this.maxlength??D}
        minlength=${this.minlength??D}
        autocomplete=${this.autocomplete||D}
        autocapitalize=${this.autocapitalize||D}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      ></textarea>
    `}});var Gp=["1/1","9/16","16/9","4/5","auto"],ol=C({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:l.string({defaultValue:"1/1",enum:Gp}),size:l.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:l.object({}),close:l.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:D;return a`
      <div part="lc-tile-media" class="media" style="--lc-tile-aspect: ${this.aspect==="auto"?"auto":this.aspect.replace("/"," / ")}">
        <slot name="media">${e}</slot>
        <slot name="badge">${this.badge&&!this.loading?a`<span part="lc-tile-badge" class="badge">${this.badge}</span>`:D}</slot>
        <div part="lc-tile-actions" class="actions">
          ${this.closable?a`<button
                type="button"
                part="lc-tile-close"
                class="close"
                aria-label=${G("lc-tile","close",{label:this.label||this.alt})}
                @click=${this._close}
              ><lc-icon name="x" size="xs"></lc-icon></button>`:D}
          <slot name="actions"></slot>
        </div>
      </div>
      <slot name="footer">
        ${this.label||this.meta?a`<div part="lc-tile-footer" class="footer">${this.label?a`<span part="lc-tile-label" class="label">${this.label}</span>`:D}${this.meta?a`<span part="lc-tile-meta" class="meta">${this.meta}</span>`:D}</div>`:D}
      </slot>
    `}});var nl=C({tag:"lc-toolbar",style:!0,props:{size:l.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:l.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:l.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var Xp=6,rl=C({tag:"lc-tooltip",style:!0,props:{_parent:l.object({reactive:!1,defaultValue:null}),_showTimer:l.object({reactive:!1,defaultValue:null}),position:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:i}=Oi(this.position),{top:s,left:o}=zi({trigger:e,floating:this.getBoundingClientRect(),side:t,align:i,offset:Xp,viewport:{width:Ue.width,height:Ue.height}});this.style.top=`${s}px`,this.style.left=`${o}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),i=()=>this.hide();for(let s of["mouseenter","focusin"])e.addEventListener(s,t);for(let s of["mouseleave","focusout"])e.addEventListener(s,i);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let s of["mouseenter","focusin"])e.removeEventListener(s,t);for(let s of["mouseleave","focusout"])e.removeEventListener(s,i);this._parent=null})}});var al=(e,t,i=!1)=>t?i||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var ll=C({tag:"lc-link",style:!0,props:{content:l.object(),external:l.boolean(),skipRoute:l.boolean(),hideLabel:l.boolean(),disabled:l.boolean(),name:l.string(),alt:l.string(),label:l.string(),type:l.string(),href:l.string(),rel:l.string(),related:l.string(),ref:l.string(),icon:l.string(),iconSize:"md",tooltip:l.string(),tooltipPosition:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:l.boolean(),activeMatch:l.string(),exact:l.boolean(),confirmation:l.string(),popovertarget:l.string(),popovertargetaction:l.string(),tabindex:l.string(),ariaLabel:l.string(),ariaPressed:l.string()},_isActive(){return al(_e.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(vn.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(_e.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let i=this,s=this.popovertargetaction||"toggle";return s==="toggle"?t.toggle(i):s==="show"?t._open(i):s==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&_e.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=_e.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
      ${this.icon?a`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?a`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,i=this.tabindex!=null?"-1":D,s=this.ariaLabel||this.alt||this.label||D;if(t)return a`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${s}
          aria-pressed=${this.ariaPressed||D}
          aria-current=${this.active?"true":D}
          aria-disabled=${this.disabled?"true":"false"}
          ?disabled=${this.disabled}
          type=${this.type==="submit"||this.type==="reset"?this.type:"button"}
          tabindex=${i}
        >
          ${e}
        </button>
      `;let o=this._getHref();return a`
      <a
        part="lc-link-anchor"
        href=${this.disabled?D:o||"#"}
        target=${this.external?"_blank":D}
        rel=${this.rel||(this.external?"noopener":D)}
        related=${this.related}
        name=${this.name||this.label||this.alt}
        alt=${this.alt||this.label||this.name}
        aria-label=${s}
        aria-pressed=${this.ariaPressed||D}
        aria-current=${this.active?"page":D}
        aria-disabled=${this.disabled?"true":"false"}
        ?disabled=${this.disabled}
        tabindex=${i}
      >
        ${e}
      </a>
    `}});var cl=C({tag:"lc-button",props:{variant:l.string(),primary:l.boolean(),secondary:l.boolean(),danger:l.boolean(),success:l.boolean(),ghost:l.boolean(),outline:l.boolean(),border:l.boolean(),flat:l.boolean(),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var dl=C({tag:"lc-editable",props:{isEditing:!1,value:l.string(),editingValue:l.string(),onSave:l.function(),size:l.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
                <lc-join>
                    <lc-input
                        class=${this._textClass()}
                        .value=${this.editingValue}
                        @input=${e=>this.editingValue=e.detail.value}
                        @keydown=${e=>e.key==="Enter"&&this.save()}
                        @blur=${()=>this.cancelEditing()}
                    ></lc-input>
                    <lc-button
                        icon="check"
                        class="is-success"
                        @click=${e=>{e.stopPropagation(),this.save()}}
                    ></lc-button>
                    <lc-button
                        icon="x"
                        class="is-danger"
                        @click=${e=>{e.stopPropagation(),this.cancelEditing()}}
                    ></lc-button>
                </lc-join>
            `:a`
                <span
                    class="cursor-text ${this._textClass()} p-1 -m-1 rounded hover:bg-hover cursor-pointer"
                    @click=${this.startEditing.bind(this)}
                >
                    ${this.value}
                </span>
            `}});var eo=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),Qp=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},pl=C({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(Qp)},_keydown(e){let t=this._items(),i=t.findIndex(n=>n===e.target);if(i===-1)return;let s=t[i],o=null;if(e.key==="ArrowDown")o=t[i+1]??null;else if(e.key==="ArrowUp")o=t[i-1]??null;else if(e.key==="Home")o=t[0];else if(e.key==="End")o=t[t.length-1];else if(e.key==="ArrowRight")s._hasChildren()&&!s.expanded?eo(s)?.click():o=t[i+1]??null;else if(e.key==="ArrowLeft")s._hasChildren()&&s.expanded?eo(s)?.click():o=s.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")eo(s)?.click();else return;e.preventDefault(),o&&(s.setAttribute("tabindex","-1"),o.setAttribute("tabindex","0"),o.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var Jp=e=>/[^\x00-\x7F]/.test(e),ul=C({tag:"lc-tree-item",props:{label:"",icon:"",expanded:l.boolean(),active:!1,modified:!1},events:{toggle:l.object(),select:l.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?Jp(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var qi=(e,t=2)=>String(e).padStart(t,"0"),Ui=(e,t)=>{let i=Math.floor(e/36e5),s=Math.floor(e%36e5/6e4),o=Math.floor(e%6e4/1e3);return`${qi(i)}:${qi(s)}:${qi(o)}${t}${qi(Math.floor(e%1e3),3)}`},hl=e=>(e.words||[]).map(t=>t.text).join(" "),fl=(e,t=0)=>(e||[]).map((i,s)=>`${s+1}
${Ui(t+i.start,",")} --> ${Ui(t+i.end,",")}
${hl(i)}`).join(`

`)+`
`,gl=(e,t=0)=>`WEBVTT

`+(e||[]).map(i=>`${Ui(t+i.start,".")} --> ${Ui(t+i.end,".")}
${hl(i)}`).join(`

`)+`
`,Zp=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,ml=(e,t,i,s)=>Number(e)*36e5+Number(t)*6e4+Number(i)*1e3+Number(String(s).padEnd(3,"0")),bl=e=>{let t=[],i=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let s of i){let o=s.split(`
`).map(c=>c.trim()).filter(Boolean);if(!o.length)continue;/^\d+$/.test(o[0])&&o.shift();let n=o[0]&&Zp.exec(o[0]);if(!n)continue;let r=o.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:ml(n[1],n[2],n[3],n[4]),endMs:ml(n[5],n[6],n[7],n[8]),text:r})}return t.sort((s,o)=>s.startMs-o.startMs)};var eu=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],tu=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],to=e=>{let t=Math.floor(e/6e4),i=Math.floor(e%6e4/1e3),s=Math.floor(e%1e3/100);return`${t}:${String(i).padStart(2,"0")}.${s}`},vl=e=>(e.words||[]).map(t=>t.text).join(" "),yl=C({tag:"studio-captions-panel",style:!0,props:{clip:l.object(),slug:"",playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:l.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&M.setCaptionPages(t.id,e)},_patchPage(e,t){let i=this._pages().map((s,o)=>o===e?{...s,...t}:s);this._patchPages(i)},_patchWord(e,t,i){let s=this._pages()[e];if(!s)return;let o=s.words.map((c,d)=>{if(d!==t)return c;let h={...c,...i};return i.emph===null&&delete h.emph,h}),n=Math.min(...o.map(c=>c.start)),r=Math.max(...o.map(c=>c.end));this._patchPage(e,{words:o,start:Math.min(s.start,n),end:Math.max(s.end,r)})},_seekTo(e){M.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],i=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!i.length)return;let s=i.length===t.words.length?t.words.map((o,n)=>({...o,text:i[n]})):js(i,t.start,t.end);this._patchPage(e,{words:s})},_splitPage(e,t){let i=this._pages()[e];if(!i||t<=0||t>=i.words.length)return;let s=i.words.slice(0,t),o=i.words.slice(t),n=o[0].start,r=[...this._pages()];r.splice(e,1,{...i,words:s,end:n},{...i,words:o,start:n}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],i=this._localT();if(!t)return;let s=t.words.findIndex(o=>o.start>=i);this._splitPage(e,s)},_mergeWithNext(e){let t=this._pages(),i=t[e],s=t[e+1];if(!i||!s)return;let o={...i,words:[...i.words,...s.words],end:s.end},n=[...t];n.splice(e,2,o),this._patchPages(n)},_deletePage(e){this._patchPages(this._pages().filter((t,i)=>i!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;M.downloadBlob(new Blob([fl(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;M.downloadBlob(new Blob([gl(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let i=this.clip,s=bl(await t.text()),o=i?.start||0,n=s.map(r=>({start:r.startMs-o,end:r.endMs-o,text:r.text})).filter(r=>r.end>0).map(r=>{let c=Math.max(0,r.start);return{start:c,end:r.end,words:js(r.text.split(/\s+/).filter(Boolean),c,r.end)}});if(!n.length)return void J.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(n),J.notify({title:"Captions imported",body:`${n.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,i){let s=(o,n)=>this._patchWord(e,i,{[o]:Math.max(0,(t[o]||0)+n)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>s("start",-100)}>−.1</button>
          <span class="cp-we-time">${to(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>s("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,i,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>s("end",-100)}>−.1</button>
          <span class="cp-we-time">${to(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>s("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${eu.map(o=>a`
            <button class="cp-emph-swatch ${t.emph?.color===o?"is-on":""}" style="background:${o}"
              @click=${()=>this._patchWord(e,i,{emph:{...t.emph||{},color:o}})}></button>
          `)}
          ${tu.map(o=>a`
            <button class="cp-we-btn ${t.emph?.scale===o.value?"is-on":""}"
              @click=${()=>this._patchWord(e,i,{emph:{...t.emph||{},scale:o.value}})}>${o.label}</button>
          `)}
          ${t.emph?a`
            <button class="cp-we-btn" title="Clear emphasis" @click=${()=>this._patchWord(e,i,{emph:null})}>
              <lc-icon name="x" size="10"></lc-icon>
            </button>
          `:""}
        </div>
      </div>
    `},_renderExpanded(e,t){let i=this._localT(),s=this.selWordIdx;return a`
      <div class="cp-expanded">
        <div class="cp-words">
          ${e.words.map((o,n)=>a`
            <button class="cp-word ${i>=o.start&&i<o.end?"is-live":""} ${s===n?"is-sel":""} ${o.emph?"has-emph":""}"
              style=${o.emph?.color?`border-bottom-color:${o.emph.color}`:""}
              @click=${()=>{this.selWordIdx=s===n?-1:n}}>${o.text}</button>
          `)}
        </div>
        ${s>=0&&e.words[s]?this._renderWordEditor(t,e.words[s],s):""}
        <div class="cp-page-actions">
          ${s>0?a`
            <button class="cp-action" @click=${()=>this._splitPage(t,s)}>
              <lc-icon name="split" size="11"></lc-icon> Split before word
            </button>
          `:""}
          <button class="cp-action" @click=${()=>this._splitAtPlayhead(t)}>
            <lc-icon name="split" size="11"></lc-icon> Split at playhead
          </button>
          ${t<this._pages().length-1?a`
            <button class="cp-action" @click=${()=>this._mergeWithNext(t)}>
              <lc-icon name="merge" size="11"></lc-icon> Merge next
            </button>
          `:""}
          <button class="cp-action cp-action-danger" @click=${()=>this._deletePage(t)}>
            <lc-icon name="trash-2" size="11"></lc-icon> Delete
          </button>
        </div>
      </div>
    `},render(){let e=this.clip;if(!e)return a``;let t=this._pages(),i=this._activeIdx();return a`
      <div class="cp-root">
        <div class="cp-toolbar">
          <button class="cp-action" @click=${()=>this._addPageAtPlayhead()} title="Add a caption page at the playhead">
            <lc-icon name="plus" size="11"></lc-icon> Add
          </button>
          ${e.source?.hash?a`
            <button class="cp-action" @click=${()=>M.regenerateCaptions(this.clip)} title="Rebuild all pages from the source transcript">
              <lc-icon name="refresh-cw" size="11"></lc-icon> Regenerate
            </button>
          `:""}
          <span class="cp-spacer"></span>
          <button class="cp-action" @click=${()=>this._importSrt()} title="Import SRT">
            <lc-icon name="upload" size="11"></lc-icon> SRT
          </button>
          <button class="cp-action" @click=${()=>this._exportSrt()} title="Export SRT">
            <lc-icon name="download" size="11"></lc-icon> SRT
          </button>
          <button class="cp-action" @click=${()=>this._exportVtt()} title="Export VTT">
            <lc-icon name="download" size="11"></lc-icon> VTT
          </button>
        </div>
        ${t.length?"":a`
          <div class="cp-empty">No caption pages yet. Generate from a transcript, import an SRT, or add a page at the playhead.</div>
        `}
        <div class="cp-list">
          ${t.map((s,o)=>a`
            <div class="cp-row ${o===i?"is-active":""}" data-page-idx=${o}>
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(s.start)}>${to(e.start+s.start)}</button>
              ${this.editingIdx===o?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${n=>this.draftText=n.target.value}
                  @keydown=${n=>{n.key==="Enter"&&this._commitText(o),n.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(o)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=o,this.draftText=vl(s),this.expandedIdx=o,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${vl(s)}
                </button>
              `}
              <button class="cp-chev" title=${this.expandedIdx===o?"Collapse":"Words & timing"}
                @click=${()=>{this.expandedIdx=this.expandedIdx===o?-1:o,this.selWordIdx=-1}}>
                <lc-icon name=${this.expandedIdx===o?"chevron-up":"chevron-down"} size="12"></lc-icon>
              </button>
            </div>
            ${this.expandedIdx===o?this._renderExpanded(s,o):""}
          `)}
        </div>
      </div>
    `}});var iu=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},xl=C({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:l.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=me(),i=!1,s={...this.thumbs};for(let o=0;o<e.length;o++){let n=`${o}:${iu(e[o])}`;if(s[`p${o}`]?.key!==n)try{let r=await st(e[o],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(s[`p${o}`]={key:n,url:URL.createObjectURL(r)},i=!0)}catch{}}for(let o of Object.keys(s))Number(o.slice(1))>=e.length&&(delete s[o],i=!0);i&&(this.thumbs=s)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let i=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(i<0||i===t)&&this._emit("move",{from:i,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
      <div class="cf-root">
        <div class="cf-strip">
          ${e.map((t,i)=>{let s=this.thumbs[`p${i}`],o=i===this.activePage;return a`
              <div class="cf-slide ${o?"is-active":""} ${this.dragOver===i?"is-dragover":""}"
                draggable="true"
                @click=${()=>this._emit("select",{idx:i})}
                @dragstart=${n=>this._onDragStart(n,i)}
                @dragover=${n=>this._onDragOver(n,i)}
                @drop=${n=>this._onDrop(n,i)}
                @dragend=${()=>this._onDragEnd()}>
                <div class="cf-thumb" style=${s?.url?`background-image:url(${s.url})`:""}></div>
                <span class="cf-index">${i===0?"Cover":i+1}</span>
                <div class="cf-slide-actions">
                  <button class="cf-mini" title="Design" @click=${n=>{n.stopPropagation(),this._emit("design",{idx:i})}}>
                    <lc-icon name="palette" size="11"></lc-icon>
                  </button>
                  <button class="cf-mini" title="Duplicate" @click=${n=>{n.stopPropagation(),this._emit("duplicate",{idx:i})}}>
                    <lc-icon name="copy" size="11"></lc-icon>
                  </button>
                  ${e.length>1?a`
                    <button class="cf-mini cf-danger" title="Remove" @click=${n=>{n.stopPropagation(),this._emit("remove",{idx:i})}}>
                      <lc-icon name="trash-2" size="11"></lc-icon>
                    </button>
                  `:""}
                </div>
              </div>
            `})}
          <button class="cf-add" title="Add slide" @click=${()=>this._emit("add",{})}>
            <lc-icon name="plus" size="18"></lc-icon>
            <span>Slide</span>
          </button>
        </div>
        <div class="cf-count">${e.length} slide${e.length===1?"":"s"}</div>
      </div>
    `}});var io=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var be=e=>e.id||e.key||"",Ft=e=>e.defaultValue!==void 0?e.defaultValue:e.default,so=(e=[])=>{let t={};for(let i of e){let s=be(i);s&&(t[s]=Ft(i))}return t},ou=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",nu=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),wl=(e,t)=>{let i=be(e),s={name:i,label:e.label||io(i),type:ou(e),required:!!e.required};if(e.placeholder&&(s.placeholder=e.placeholder),e.help&&(s.help=e.help),e.options&&(s.options=nu(e.options)),Ft(e)!==void 0&&(s.defaultValue=Ft(e)),e.min!==void 0&&(s.min=e.min),e.step!==void 0&&(s.step=e.step),e.media&&(s.accept=e.media),e.type!=="list")return e.max!==void 0&&(s.max=e.max),s;s.itemFields=(e.itemSchema??[]).filter(r=>be(r)).map(r=>wl(r,t)),s.addLabel=t.addLabel??"Add",s.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let o=e.dataImporter,n=t.onImportClick;return o!==void 0&&o.length>0&&n!==void 0&&(s.actions=[{label:"Import",icon:"import",title:`Import data from ${o}`,onClick:()=>n(o)}]),s},Hi=(e=[],t={})=>e.filter(i=>be(i)).map(i=>wl(i,t));Z("media-uri",(e,t,i,s)=>s`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${o=>i(o.detail?.value)}
  ></library-uri-field>
`);var Vt=e=>so(e),le=(e,t,i,s={})=>a`
  <lc-form
    layout="stacked"
    .fields=${Hi(e,s)}
    .data=${t||{}}
    @field-change=${o=>i(o.detail.name,o.detail.value)}
  ></lc-form>
`;var $l=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),kl=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},_l=(e,t)=>{let i=e?.layers??[],s=null;for(let h of i)h.type==="text"&&!$l(h)&&(!s||(h.fontSize||0)>(s.fontSize||0))&&(s=h);let o=i.filter(h=>(h.type==="image"||h.type==="gif")&&h.src),r=i.find(h=>h.type==="shape"&&h.shape==="rect"&&kl(h)>0&&kl(h)<.013&&h.color&&h.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:s?.text||"Follow for more \u{1F30D}",accent:r,photoUri:o[0]?.src||""};let c={title:s?.text||"",accent:r,photoUri:o[0]?.src||"",photos:o.map(h=>h.src)};if(t!=="item")return c;let d=i.find(h=>h.type==="text"&&$l(h));return{...c,n:d?Number(d.text):1,detail:""}};var qe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),oo=e=>qe(e)&&typeof e.over=="string";var ao=e=>li(e)?.path.split("||").map(t=>t.trim())??[],no=e=>qe(e)?Object.values(e).flatMap(t=>Ve(t)):[],ro=e=>qe(e)?Object.values(e).flatMap(t=>ao(typeof t=="string"?t:qe(t)&&typeof t.path=="string"?t.path:"")):[],Sl=e=>Array.isArray(e)?e.flatMap(t=>qe(t)?[...We(t.if),...no(t.set)]:[]):[],ru=e=>Array.isArray(e)?e.flatMap(t=>qe(t)?[...typeof t.match=="string"?ao(t.match):[],...We(t.if),...no(t.style),...no(t.set)]:[]):[],au=e=>[...ro(e.bind),...Sl(e.when),...e.type==="text"?[...Ve(e.text),...(e.spans??[]).flatMap(t=>Ve(t.text)),...ru(e.highlight)]:[]];var Tl=e=>{let t=new Set,i=(s,o)=>{for(let n of s.split("||")){let r=n.trim().split(".")[0];!r||r.startsWith("$")||t.add(o?.get(r)??r)}};for(let s of Object.values(e.outputs??{}))for(let o of s.pages??[]){if(We(o.showIf).forEach(r=>i(r)),qe(o.repeat)&&typeof o.repeat.over=="string"&&i(o.repeat.over),ro(o.meta?.bind).forEach(r=>i(r)),Sl(o.meta?.when).forEach(r=>i(r)),qe(o.template)&&!(o.layers??[]).length){let r=o.template;Ve(r.id).forEach(c=>i(c)),typeof r.inputs=="string"?ao(r.inputs).forEach(c=>i(c)):ro(r.inputs).forEach(c=>i(c))}let n=new Map((o.layers??[]).map(r=>[r.id,r]));for(let r of o.layers??[]){let c=oo(r.repeat)?r:r.parentId?n.get(r.parentId):null,d=c&&oo(c.repeat)?c.repeat:null,h=d?new Map([[d.as||"item",d.over.split("||")[0].trim().split(".")[0]]]):void 0;oo(r.repeat)&&r.repeat.over.split("||").forEach(m=>i(m)),We(r.showIf).forEach(m=>i(m,h)),au(r).forEach(m=>i(m,h))}}return t};var Wi=({build:e,delay:t=200})=>re({props:{previews:l.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:l.number({reactive:!1,defaultValue:0}),_previewKey:l.string({reactive:!1,defaultValue:""}),_previewSeq:l.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let i=await this[e]();if(!i||i.key===this._previewKey)return;let s=++this._previewSeq;this._previewKey=i.key,this.previewsPending=!0;let o={};for(let n of i.items)try{let r=await st(n.scene,n.options);r&&(o[n.id]=URL.createObjectURL(r))}catch{}if(s!==this._previewSeq){for(let n of Object.values(o))URL.revokeObjectURL(n);return}this.revokePreviews(),this.previews=o,this.previewsPending=!1},revokePreviews(){for(let i of Object.values(this.previews||{}))try{URL.revokeObjectURL(i)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var lo=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),lu=(e,t)=>{let i={...e};for(let s of t)i[s]=(Array.isArray(e[s])?e[s]:[]).map(o=>typeof o=="string"?{uri:o}:o);return i},Cl=(e,t)=>{let i={...e};for(let s of t)i[s]=(Array.isArray(e[s])?e[s]:[]).map(o=>o&&typeof o=="object"?o.uri:o).filter(Boolean);return i},Ml=C({tag:"studio-design-swap-modal",style:!0,mixins:[Wi({build:"_previewJob"})],props:{open:!1,slug:"",page:l.object({defaultValue:null}),pageIdx:0,values:l.object({defaultValue:{}}),selectedId:"",kindId:"",entries:l.array({defaultValue:[]}),_docsSeq:l.number({reactive:!1,defaultValue:0}),_docs:l.object({reactive:!1,defaultValue:null}),_loadSeq:l.number({reactive:!1,defaultValue:0})},events:{apply:l.object({idx:l.number(),templateId:l.string(),inputs:l.object()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=F.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,i=this._pageKind(),s=F.templateKind(i),o=await F.templateEntries({kind:i}),n=await Promise.all(o.map(async d=>[d.id,await F.loadTemplate(d.id).catch(()=>null)]));if(e!==this._loadSeq||!s)return;this._docs=new Map(n.filter(([,d])=>d)),this.kindId=i,this.entries=o;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:o[0]?.id||"";let c=i.slice(6);this.values=lu({..._l(t,c),...t.template?.inputs||{}},lo(s)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?F.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let i=Tl(t);for(let s of e.computed??[])if(i.has(String(s.key))&&Array.isArray(s.from))for(let o of s.from)i.add(String(o));return e.variables.filter(s=>i.has(String(s.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=Cl(this.values,lo(e)),i=Qn(e,t),s=[];for(let o of this.entries){let n=this._docs.get(o.id),r=n?Kn(n,i,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&s.push({id:o.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:me(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:s}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:Cl(this.values,lo(e))}),this._close())},async _edit(){let e=await F.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await ue(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await J.confirm(`Reset "${e.name}"?

Your changes to the design go; undo brings them back.`)&&(await F.resetTemplate(e.id),await this._load())},render(){if(!this.open||!this.page)return a``;let e=this.entries.find(t=>t.id===this.selectedId)??null;return a`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="palette" size="16"></lc-icon>
          Slide design · ${this.pageIdx===0?"Cover":`Slide ${this.pageIdx+1}`}
          ${this.previewsPending?a`<span class="ds-rendering">rendering…</span>`:""}
        </div>
        <div class="ds-grid">
          <div class="cr-thumb-grid">
            ${this.entries.map(t=>a`
              <button class="cr-thumb-card ${t.id===this.selectedId?"is-selected":""}" data-design=${t.id}
                @click=${()=>{this.selectedId=t.id}}>
                <div class="cr-thumb">
                  ${this.previews[t.id]?a`<img src=${this.previews[t.id]} alt=${t.name} />`:a`<div class="ds-thumb-empty"><lc-icon name="image" size="18"></lc-icon></div>`}
                </div>
                <span class="cr-thumb-name">${t.name}${t.edited?a` <lc-tag size="xs">Edited</lc-tag>`:""}</span>
              </button>
            `)}
          </div>
          <div class="ds-form">
            ${e?.description?a`<div class="ds-desc">${e.description}</div>`:""}
            ${le(this._fields(),this.values,(t,i)=>this._onChange(t,i))}
          </div>
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" icon="pencil" ?disabled=${!e} data-design-edit @click=${()=>this._edit()}>Edit design</lc-button>
          ${e?.edited&&e.builtin?a`<lc-button size="sm" variant="ghost" icon="rotate-ccw" data-design-reset @click=${()=>this._reset()}>Reset</lc-button>`:""}
          <div class="flex-1"></div>
          <lc-button size="sm" variant="ghost" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" data-design-apply @click=${()=>this._apply()}>
            <lc-icon name="check" size="13"></lc-icon> Apply design
          </lc-button>
        </div>
      </lc-modal>
    `}});var Ki=e=>re({connected(){let t=i=>this[e](i);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var El=e=>{let t=new Map;for(let i of qn)t.set(i.id,{label:i.label,items:[]});for(let i of ni()){if(i.appliesTo!=="any"&&e&&!i.appliesTo.includes(e))continue;let s=t.get(i.category);s&&s.items.push(i)}return[...t.values()].filter(i=>i.items.length>0)},Il=C({tag:"studio-filter-strip",mixins:[Ki("_onKey")],style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":l.object({id:l.string()}),"filter-replace":l.object({id:l.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let i=this._allFilterIds();if(!i.length)return;let s=this._activeFilterId(),o=s?i.indexOf(s):-1,n=e.key==="ArrowRight"?(o+1)%i.length:(o-1+i.length)%i.length;this._pick(i[n])},_allFilterIds(){return El(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=El(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
      <div class="fs-root" @mouseenter=${()=>this.focused=!0} @mouseleave=${()=>this.focused=!1}>
        <div class="fs-modes">
          <button class="fs-mode ${this.mode==="add"?"is-active":""}"
            title="Click a filter to add it to the stack"
            @click=${()=>this.mode="add"}>
            <lc-icon name="plus" size="10"></lc-icon> Add
          </button>
          <button class="fs-mode ${this.mode==="cycle"?"is-active":""}"
            title="Click a filter to replace the last in stack. Arrow keys cycle."
            @click=${()=>this.mode="cycle"}>
            <lc-icon name="repeat" size="10"></lc-icon> Cycle
          </button>
          ${this.mode==="cycle"?a`
            <span class="fs-hint">← → to cycle</span>
          `:""}
        </div>
        ${e.map(i=>a`
          <div class="fs-group">
            <div class="fs-cat-label">${i.label}</div>
            <div class="fs-chips">
              ${i.items.map(s=>a`
                <button class="fs-chip ${t===s.id?"is-active":""}"
                  title=${s.name}
                  @click=${()=>this._pick(s.id)}>
                  <lc-icon name=${s.icon||"circle"} size="11"></lc-icon>
                  <span>${s.name}</span>
                </button>
              `)}
            </div>
          </div>
        `)}
      </div>
    `}});var co=(e,t,i)=>{let s=t??e.default,o=`${Number(s).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${o}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(s)}
        @input=${n=>i(Number(n.target.value))} />
    </label>
  `},Bt=({icon:e,name:t,unknown:i,onRemove:s,body:o})=>i?a`
    <div class="anim-item anim-unknown">
      ${i}
      <button class="anim-remove" @click=${s}><lc-icon name="x" size="11"></lc-icon></button>
    </div>
  `:a`
    <div class="anim-item">
      <div class="anim-item-header">
        <lc-icon name=${e||"circle"} size="12" class="text-primary"></lc-icon>
        <span class="anim-name">${t}</span>
        <button class="anim-remove" title="Remove" @click=${s}>
          <lc-icon name="x" size="11"></lc-icon>
        </button>
      </div>
      ${o??D}
    </div>
  `,Pl=C({tag:"studio-filter-stack",style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":l.object({filters:l.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:it(e)}])},_replaceLast(e){let t=[...this.filters||[]],i={id:e,params:it(e)};t.length===0?t.push(i):t[t.length-1]=i,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((i,s)=>s===e?{...i,params:{...i.params||{},...t}}:i))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,i)=>{let s=Ts(t.id);return Bt({icon:s?.icon,name:s?.name,unknown:s?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(i),body:s?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(s.params||[]).map(o=>co(o,t.params?.[o.key],n=>this._patchParams(i,{[o.key]:n})))}
                    </div>
                  `:null})})}
            </div>
          `}
        <studio-filter-strip
          .filters=${e}
          .clipType=${this.clipType}
          @filter-add=${t=>this._add(t.detail.id)}
          @filter-replace=${t=>this._replaceLast(t.detail.id)}>
        </studio-filter-strip>
      </div>
    `}});var cu=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],Al=C({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:l.object({family:l.string(),value:l.string()})},async connected(){this.fonts=await nr(),this.value&&Pt(this.value),this._loadBrand(),this.$own(Se(sr,()=>this._loadBrand()))},async _loadBrand(){let e=await F.getBrandKit();this.brandFonts=hi(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)Pt(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(i=>i.family.toLowerCase().includes(t))}return e},_pick(e,t){Pt(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){Pt(e)},render(){return a`
      <div class="fp-wrap">
        <button class="fp-trigger" @click=${()=>this.open=!this.open}>
          <span class="fp-value" style="font-family:'${this.value||"system-ui"}', system-ui, sans-serif;">
            ${this.value||"Pick a font"}
          </span>
          <lc-icon name=${this.open?"chevron-up":"chevron-down"} size="12"></lc-icon>
        </button>
        ${this.open?a`
          <div class="fp-pop">
            <input type="text" class="fp-search" placeholder="Search fonts…"
              .value=${this.search}
              @input=${e=>this.search=e.target.value} />
            <div class="fp-chips">
              ${cu.map(e=>a`
                <button class="fp-chip ${this.category===e.id?"is-active":""}"
                  @click=${()=>this.category=e.id}>${e.label}</button>
              `)}
            </div>
            <div class="fp-list">
              ${this.brandFonts.length&&!this.search?a`
                <div class="fp-group-label">Brand / Theme</div>
                ${this.brandFonts.map(e=>a`
                  <button class="fp-item ${this.value===e.family?"is-active":""}"
                    @mouseenter=${()=>this._onItemHover(e.family)}
                    @click=${()=>this._pick(e.family,e.role)}>
                    <span class="fp-sample" style="font-family:'${e.family}', system-ui, sans-serif;">${e.family}</span>
                    <span class="fp-cat">${e.role||"brand"}</span>
                  </button>
                `)}
                <div class="fp-group-label">All fonts</div>
              `:""}
              ${this._filtered().map(e=>a`
                <button class="fp-item ${this.value===e.family?"is-active":""}"
                  @mouseenter=${()=>this._onItemHover(e.family)}
                  @click=${()=>this._pick(e.family)}>
                  <span class="fp-sample" style="font-family:'${e.family}', system-ui, sans-serif;">${e.family}</span>
                  <span class="fp-cat">${e.category}</span>
                </button>
              `)}
              ${this._filtered().length===0?a`<div class="fp-empty">No fonts match.</div>`:""}
            </div>
          </div>
        `:""}
      </div>
    `}});var po=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],Rl=C({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:l.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:l.any(),export:l.object({props:{format:l.string(),quality:l.number(),transparent:l.boolean(),scale:l.number()}})},_formatDef(){return po.find(e=>e.id===this.format)||po[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,i=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${po.map(s=>a`
                <button class="iexp-format ${this.format===s.id?"is-active":""}"
                  @click=${()=>this.format=s.id}>${s.label}</button>
              `)}
            </div>
          </div>

          <div class="iexp-row">
            <div class="iexp-label">Size</div>
            <div class="iexp-format-row">
              ${[.5,1,2].map(s=>a`
                <button class="iexp-format ${this.scale===s?"is-active":""}"
                  @click=${()=>this.scale=s}>${s}×</button>
              `)}
            </div>
          </div>

          ${e.supportsQuality?a`
            <div class="iexp-row">
              <div class="iexp-label">Quality · ${Math.round(this.quality*100)}%</div>
              <input type="range" class="iexp-slider"
                min="0.5" max="1" step="0.01"
                .value=${String(this.quality)}
                @input=${s=>this.quality=Number(s.target.value)} />
            </div>
          `:""}

          ${e.supportsAlpha?a`
            <label class="iexp-toggle">
              <input type="checkbox" .checked=${this.transparent}
                @change=${s=>this.transparent=s.target.checked} />
              Transparent background
            </label>
          `:""}

          <div class="iexp-info">
            <lc-icon name="image" size="11"></lc-icon> ${Math.round(Number(t)*(this.scale||1))}×${Math.round(Number(i)*(this.scale||1))} · ${e.label}
          </div>
        </div>

        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button ghost size="sm" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button primary size="sm" @click=${()=>this._submit()}>
            <lc-icon name="download" size="13"></lc-icon> Export
          </lc-button>
        </div>
      </lc-modal>
    `}});var du=ce(),Dl=de([]),Rw=fn(()=>Ce.value),Yi=de(0),pu=ce(),Ol=de([]),zl=ce(),uo=(e,t)=>{let i=e.peek();return e.subscribe(s=>{s!==i&&(i=s,t(s))})};var jl=!1;Dn.subscribe(e=>{jl||e===null||(jl=!0,pu.emit({newMode:null}))});uo(Rn.changed,()=>{Dl.value=Dl.peek().slice(),du.emit({})});uo(jn,()=>{Yi.value=Yi.peek()+1});uo(On,()=>{Yi.value=Yi.peek()+1});var Gi=(e,t,{loading:i,empty:s,error:o,ensure:n=!0}={})=>()=>{n&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return s&&Array.isArray(r)&&r.length===0?s():t(r);let c=e.error.value;return c?o?o(c):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,i?i():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var uu=320,mo=new Map,ho=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),fo=async(e,t)=>{try{let i=await st(e,{format:"webp",quality:.82,scale:uu/e.meta.width,t});return i?URL.createObjectURL(i):""}catch{return""}},go=async(e,t)=>{if(mo.has(e))return mo.get(e);let i=await t();return mo.set(e,i),i},Ll=e=>go(`fx:${e}`,()=>{let t=ho();return t.effects=[{id:e,params:Hn(e)}],fo(t,0)}),Fl=e=>go(`flt:${e}`,()=>{let t=ho();return t.filters=[{id:e,params:it(e)}],fo(t,0)}),Vl=e=>go(`an:${e}`,()=>{let t=ho(),i=Nn(e)||{},s=i.duration||400,o=t.layers.find(n=>n.id==="txt");return o&&(o.animations=[{presetId:e,range:"in",params:i}]),fo(t,Math.round(s*.45))});var mu=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],hu=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return mu.some(i=>t===i||t.endsWith(`.${i}`))}catch{return!1}},gt=e=>/^https?:\/\//i.test(String(e||"").trim()),Bl=e=>{let t=String(e||"").trim();return t?gt(t)?{kind:hu(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var bt=e=>{let t=Array.isArray(e)?e:[e];return re({props:{_thumbObserver:l.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(i=>{for(let s of i){if(!s.isIntersecting)continue;let o=s.target,n=t.find(r=>o.matches(r.selector));n&&this[n.load](o.dataset[n.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let i of t)for(let s of this.querySelectorAll(i.selector))this._thumbObserver.observe(s)}}})},Nl=e=>re({connected(){let t=new IntersectionObserver(i=>{i.some(s=>s.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var fu={"project.json":"clapperboard"},gu={json:"braces",md:"file-text"},bu=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return fu[e]||gu[t]||gi(At(t))},bo=Ln,ql=e=>e.replace(bo,"").replace(/\/+$/,""),Nt=e=>ue(et(ql(e))),vu=e=>{if(e.endsWith("/project.json"))return Nt(e.replace(/project\.json$/,""))},yu=e=>e.replace(/\/+$/,"").split("/").pop()||"",vo=(e,t)=>{let i=t.tree[e];if(!i)return"";let s=yu(e),o=!!t.expanded[e];if(i.type==="file")return a`
      <lc-tree-item label=${s} icon=${bu(s)}
        @click=${d=>{d.stopPropagation(),vu(e)}}>
      </lc-tree-item>
    `;let n=i.project,r=n&&n.name||s,c=n?n.kind==="image"?"image":"clapperboard":o?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${c} ?expanded=${o}
      @click=${d=>{d.stopPropagation(),t.on.toggle(e)}}>
      ${n?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${d=>{d.stopPropagation(),Nt(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${o?(i.children||[]).map(d=>vo(d,t)):""}
    </lc-tree-item>
  `},xu=(e,t)=>{let i=t.tree[e],s=i?.project;if(!s)return"";let o=s.kind==="image"?"image":s.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>Nt(e)}>
        <lc-icon name=${o} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${s.name||ql(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${n=>t.on.showProjectMenu(n,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(i.children||[]).map(n=>vo(n,t))}</lc-tree>
      </div>
    `:""}
  `},wu=e=>{let i=(e.tree[bo]?.children||[]).filter(n=>!n.replace(bo,"").split("/")[0].startsWith("_"));if(!i.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let s=i.filter(n=>e.tree[n]?.project),o=i.filter(n=>!e.tree[n]?.project);return a`
    <div class="px-1 py-1">
      ${s.map(n=>xu(n,e))}
      ${o.length?a`<lc-tree>${o.map(n=>vo(n,e))}</lc-tree>`:""}
    </div>
  `},Ul=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${Gi(e.projects,()=>wu(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var yo=null,$u=()=>{if(yo?.isConnected)return yo;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),yo=e,e},Re=(e,{items:t,target:i,point:s,anchor:o,position:n="bottom-left"})=>{let r=s??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),c=$u(),d=o??(e?.currentTarget instanceof Element?e.currentTarget:null);d?c.openFor(d,{items:t,target:i,position:n}):c.openAt(r.x,r.y,{items:t,target:i})};var Hl={renders:"render",needs:"project"},ku=e=>Hl[e]?{source:Hl[e]}:{kind:e},_u=async e=>{if(!e)return{items:[],thumbs:{}};let t=await tr();return{items:t,thumbs:await dr(t)}},Su=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:gi(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),Wl=C({tag:"studio-insert-browser",style:!0,mixins:[bt({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:l.string({defaultValue:"insert",sync:"local"}),insertTab:l.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:l.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:l.array({defaultValue:[],sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:l.array({defaultValue:[]}),thumbs:l.object({defaultValue:{}}),itemThumbs:l.object({defaultValue:{}}),tree:l.object({defaultValue:{}}),expanded:l.object({defaultValue:{}}),projectCount:0,_media:l.object({reactive:!1,defaultValue:null}),_projects:l.object({reactive:!1,defaultValue:null})},async connected(){this._media=Es(()=>_u(me()),{name:"studio:insert-media",invalidateOn:zl}),this._projects=Es(()=>{let e=me();return e?Fn({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),Ol.subscribe(()=>this._media.invalidate()),Se(pi,()=>{this._media.invalidate(),this._projects.invalidate()}),Se(mi,()=>this._media.invalidate()),or.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return wr(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return cr(this.library,ku(t)).filter(i=>!i.disabled&&i.uri&&(this.insertTab!=="media"||i.kind!=="audio")).map(Su)},_selectionItems(){let e=this._category();return e==="filters"?ni().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?ri.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?oi(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),i=$r(e,{kind:this._kind(),snippets:Xn()});return e==="media"||e==="audio"?xi([...yi(i,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?xi([...yi(i,t),...this._selectionItems()],this.query):xi(yi(i,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,i]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],s="";try{if(t==="snippet"){let o=Ke(i);o&&o.build&&(s=await F.snippetPreview(o,Vt(o.inputs||[])))}else if(t==="filter")s=await Fl(i);else if(t==="effect")s=await Ll(i);else if(t==="preset")s=await Vl(i);else return}catch{s=""}this.itemThumbs={...this.itemThumbs,[e]:s}},async _onSearchKey(e){if(e.key!=="Enter"||!gt(this.query)||this.importing)return;let t=Bl(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let i=await F.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});J.notify({title:"Added to the library",body:i.name,kind:"success"}),this.query=""}catch(i){J.notify({title:"Import failed",body:i instanceof Error?i.message:String(i),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||lr(e.dataTransfer,t.asset)},_onContextMenu(e,t){let i=[{label:"Insert",icon:"plus",action:()=>M.insertItem(t)}];if(t.kind==="asset"&&t.asset&&i.push({label:"Remove from library",icon:"trash-2",action:()=>{er(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let s=t.snippetId;i.push({label:"Delete snippet",icon:"trash-2",action:()=>Gn(s)})}e.preventDefault(),Re(null,{items:i,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${i=>this._onDragStart(i,e)}
        @select=${()=>M.insertItem(e)}
        @contextmenu=${i=>this._onContextMenu(i,e)}></lc-tile>
    `},_renderInsert(){let e=M,t=this._kind(),i=this._category(),s=gt(this.query)?[]:this._items(),o=this.recentInserts.map(r=>s.find(c=>c.id===r)).filter(r=>!!r).slice(0,4),n=this.insertTab==="effects"&&i!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":gt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${yr.map(r=>a`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${xr(this.insertTab,t).map(r=>a`
            <lc-tag size="sm" clickable ?selected=${i===r.id} @click=${()=>{e.insertCategory=r.id}}>${r.label}</lc-tag>
          `)}
        </div>
      </div>
      <div class="ib-body">
        ${n?a`<div class="ib-hint">Select a clip to apply these to it.</div>`:""}
        ${o.length&&!this.query?a`
          <section>
            <div class="ib-section-title">Recent</div>
            <div class="ib-grid">${o.map(r=>this._renderTile(r))}</div>
          </section>
        `:""}
        <section>
          ${o.length&&!this.query?a`<div class="ib-section-title">All</div>`:""}
          ${this.insertTab==="media"||this.insertTab==="audio"?Gi(this._media,()=>this._renderGrid(s),{loading:()=>a`<div class="ib-hint">Loading…</div>`}):this._renderGrid(s)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:gt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return Ul({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>ue("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),Re(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>Nt(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var Kl=({event:e,stripCol:t,rowsEl:i,msPerPx:s=wi})=>{if(!t||!i||!e)return null;let o=t.getBoundingClientRect(),n=i.getBoundingClientRect(),r=Math.max(0,e.clientX-o.left),c=Math.max(0,e.clientY-n.top),d=Math.max(0,$i(r*s)),h=Math.max(0,Math.floor(c/Ge));return{ms:d,displayIdx:h}},Xi=(e,t)=>{let i=new Set;if(!e)return i;if(i.add(e),(t||[]).find(o=>o.id===e)?.type==="group")for(let o of t)o.parentId===e&&i.add(o.id);return i},qt=({rows:e,displayIdx:t,allLayers:i,sourceSet:s})=>{let o=(i||[]).filter(r=>!s.has(r.id)),n=null;for(let r=t;r<(e||[]).length;r++){let c=e[r];if(c.depth===0&&!s.has(c.layer.id)){n=c.layer;break}}return n?o.findIndex(r=>r.id===n.id)+1:0},Yl=({rows:e,displayIdx:t,allLayers:i})=>qt({rows:e,displayIdx:t,allLayers:i,sourceSet:new Set});var Tu={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},Gl=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${i=>i.stopPropagation()}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,Cu=(e,t)=>{let{selectedClipIds:i,renamingId:s,timeline:o,dragPrefix:n,on:r}=t,c=i?.includes(e.id),d=!!e.hidden,h=(o?.layers||[]).filter(k=>k.parentId===e.id).length,m=e.name||"Group",x=s===e.id,g=!!e.locked;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${c?"is-selected":""} ${d?"is-off":""} ${g?"is-locked":""}"
        title="${m} · ${h} child${h===1?"":"ren"}"
        @click=${k=>r.rowClick(k,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show group":"Hide group"}
          @click=${k=>r.toggleVisibility(k,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock group":"Lock group"}
          @click=${k=>r.toggleLock(k,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <button class="cr-row-caret"
          title=${e.collapsed?"Expand":"Collapse"}
          @click=${k=>{k.stopPropagation(),r.toggleGroupCollapse(e)}}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="12" class="lp-type cr-group-icon"></lc-icon>
        ${x?Gl(e,r):a`
          <span class="lp-name"
            @dblclick=${k=>{k.stopPropagation(),r.startRename(e)}}>${m}</span>
        `}
        <span class="lp-group-count">${h}</span>
        <button class="cr-row-kebab"
          title="More"
          @click=${k=>r.openMenu(k,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Mu=(e,t,i)=>{let{selectedClipIds:s,renamingId:o,dragPrefix:n,on:r}=i,c=s?.includes(e.id),d=e.hidden,h=Tu[e.type]||"circle",m=ae[e.type],x=Fe(e),g=xe(i.timeline.layers||[],e),k=`${m?.label||e.type}${d?" \xB7 hidden":""}${g?" \xB7 locked":""}`,A=o===e.id;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${c?"is-selected":""} ${d?"is-off":""} ${g?"is-locked":""}"
        title=${k}
        style=${t?`padding-left:${t*16}px;`:""}
        @click=${E=>r.rowClick(E,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show":"Hide"}
          @click=${E=>r.toggleVisibility(E,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock":"Lock"}
          @click=${E=>r.toggleLock(E,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${h} size="12" class="lp-type"></lc-icon>
        ${A?Gl(e,r):a`
          <span class="lp-name"
            @dblclick=${E=>{E.stopPropagation(),r.startRename(e)}}>${x}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${E=>r.openMenu(E,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Xl=(e,t)=>e.isGroup?Cu(e.layer,t):Mu(e.layer,e.depth,t);var Eu=new Map;var vt=(e,t)=>{let i=Eu.get(e);if(i!==void 0)return i.run(t)};var xo=(e,t)=>{M.selectClip(e.id,"set"),setTimeout(()=>vt(t),0)},Iu=(e,{onRename:t}={})=>{let i=M;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>i.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>i.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>i.deleteGroupCascade(e.id)}];let s=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>i.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>i.splitLayers([e.id])}];return e.parentId&&s.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>i.removeFromGroup(e.id)}),s.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>i.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>i.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>i.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>i.layerBack(e.id)}),e.type==="image"&&s.push({label:"Replace image",icon:"image",group:"4",action:()=>xo(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>xo(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>xo(e,"studio.image.erase")}),s.push({label:"Delete",icon:"trash-2",group:"9",action:()=>i.deleteClip(e.id)}),s},Xe=(e,t,i)=>{Re(null,{items:Iu(e,i),target:e,point:t})};var wo="studio-layer:",Ql=C({tag:"studio-layer-panel",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),renamingId:""},_displayRows(){return si(this.timeline?.layers||[])},_toggleGroupCollapse(e){M.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),M.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),M.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let i=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";M.selectClip(t.id,i)},_openRowMenu(e,t){e.stopPropagation(),M.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();Xe(t,{x:i.left,y:i.bottom+4},{onRename:s=>this._startRename(s)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&M.updateClip(e.id,{name:i||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:wo,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=M;if(!e?.draggedId?.startsWith?.(wo))return;let i=e.draggedId.slice(wo.length),s=this.timeline?.layers||[];if(!s.find(r=>r.id===i))return;let o=Xi(i,s),n=qt({rows:this._displayRows(),displayIdx:e.index??0,allLayers:s,sourceSet:o});o.size>1?t.moveLayers([...o],n):t.moveLayer(i,n)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
      <div class="lp-root">
        <div class="lp-header">
          <lc-icon name="layers" size="13" class="text-primary"></lc-icon>
          <strong class="lp-title">Layers</strong>
          <span class="lp-count">${e.length}</span>
        </div>
        ${e.length===0?a`
          <div class="lp-empty">No layers yet.</div>
        `:a`
          <lc-droparea class="lp-list" orderable direction="vertical"
            .onDropped=${i=>this._onLayerDrop(i)}>
            ${e.map(i=>Xl(i,t))}
          </lc-droparea>
        `}
      </div>
    `}});var Pu=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],Jl=(e,t="en",i=Date.now())=>{let s=Date.parse(e||"");if(Number.isNaN(s))return"";let o=s-i;try{let n=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[r,c]of Pu)if(Math.abs(o)>=c)return n.format(Math.round(o/c),r);return n.format(0,"second")}catch{return""}};var Au=30*864e5,Ru=9,Du=[{value:"",label:"All"},{value:"video",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],ju={video:"clapperboard",image:"image",carousel:"layers",story:"smartphone"},Ou={video:"Reel",image:"Image",carousel:"Carousel",story:"Story"},Zl=e=>Ce.value.includes(e),$o=e=>{let t=e.kind||"video",i=Number(e.width)||0,s=Number(e.height)||0;return t==="image"&&i&&s/i>1.7?"story":t},zu=()=>document.documentElement.lang||navigator.language||"en",ec=C({tag:"studio-projects-view",style:!0,mixins:[bt([{selector:"[data-cover]",key:"cover",load:"_ensureCover"},{selector:"[data-template]",key:"template",load:"_ensureTemplateThumb"}])],props:{uri:l.string(),projects:l.array({defaultValue:[]}),rendered:l.object({attribute:!1,defaultValue:{}}),covers:l.object({attribute:!1,defaultValue:{}}),templates:l.array({defaultValue:[]}),templateTotal:0,templateThumbs:l.object({attribute:!1,defaultValue:{}}),kind:"",kinds:l.array({defaultValue:[]}),show:"progress",loaded:!1,unavailable:""},async connected(){let e=await nt();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}let t=()=>(this.covers={},this._loadProjects());return this.$own([Se(pi,t),Se(mi,t),Se(ui,()=>this._loadTemplates())]),Promise.all([this._loadProjects(),this._loadTemplates()])},async _loadProjects(){let e=Array.isArray(this.kinds)&&this.kinds.length?this.kinds:void 0,t=await F.listProjects({kinds:e}).catch(()=>[]),i=await Promise.all(t.map(s=>F.listRenders(s.slug).then(o=>o.length).catch(()=>0)));this.rendered=Object.fromEntries(t.map((s,o)=>[s.slug,i[o]])),this.projects=t,this.loaded=!0},async _loadTemplates(){let t=(await F.templateEntries().catch(()=>[])).filter(i=>F.templateKind(i.kind)?.creates);this.templateTotal=t.length,this.templates=t.slice(0,4)},async _ensureCover(e){if(!e||this.covers[e]!==void 0)return;let t=this.projects.find(s=>s.slug===e);if(!t)return;this.covers={...this.covers,[e]:""};let i=await F.projectCover(t);this.covers={...this.covers,[e]:i||""}},async _ensureTemplateThumb(e){if(!e||this.templateThumbs[e]!==void 0)return;this.templateThumbs={...this.templateThumbs,[e]:""};let t=await F.templatePreview(e,{width:160}).catch(()=>null);this.templateThumbs={...this.templateThumbs,[e]:t||""}},_fromIdea(){if(Zl("planning"))return ue("planning://ideas");vt("studio.newMedia",{kind:this.kind==="story"?"image":this.kind})},async _use(e){let t=F.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);await F.createFromTemplate({templateId:e.id,name:e.name,inputs:ci(t,{}),open:!0})}},_status(e){return this.rendered[e.slug]?{label:"Rendered",variant:"success"}:e.updatedAt&&e.updatedAt!==e.createdAt?{label:"Editing",variant:"warning"}:{label:"Draft",variant:"default"}},_kindLine(e){let t=$o(e),i=[Ou[t]||t];t==="video"&&e.durationMs&&i.push(`${Math.round(Number(e.durationMs)/1e3)}s`);let s=e.updatedAt?Jl(e.updatedAt,zu()):"";return s&&i.push(s),i.join(", ")},_visible(){let e=this.kind?this.projects.filter(s=>$o(s)===this.kind):this.projects;if(this.show==="all")return e;let t=Date.now()-Au,i=e.filter(s=>(Date.parse(s.updatedAt||"")||0)>=t);return(i.length?i:e).slice(0,Ru)},_renderProject(e){let t=this._status(e),i=this.covers[e.slug],s=()=>ue(et(e.slug));return a`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${i||""} alt=${e.name}
        data-cover=${e.slug} data-project=${e.slug}
        @click=${s} @keydown=${o=>{o.key==="Enter"&&s()}}>
        <lc-badge slot="top" soft dot size="sm" variant=${t.variant}>${t.label}</lc-badge>
        ${i?"":a`<lc-icon slot="bottom" class="pv-kind-icon" name=${ju[$o(e)]||"clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${e.name}</span>
        <span class="pv-meta">${this._kindLine(e)}</span>
      </lc-media-card>
    `},_renderGrid(){let e=this._visible();return a`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{value:"progress",label:"In progress"},{value:"all",label:`All ${this.projects.length} projects`}]} value=${this.show}
            @change=${t=>{this.show=t.detail.value}}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${Du} value=${this.kind}
            @change=${t=>{this.kind=t.detail.value}}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${e.map(t=>this._renderProject(t))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${()=>this._fromIdea()} @keydown=${t=>{t.key==="Enter"&&this._fromIdea()}}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${Zl("planning")?"Turn a scripted idea into a project.":"Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded&&!e.length?a`<p class="pv-none">No projects of this kind yet.</p>`:""}
      </section>
    `},_renderTemplates(){return this.templates.length?a`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${()=>ue("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
        ${this.templates.map(e=>{let t=F.templateKind(e.kind),i=this.templateThumbs[e.id];return a`
            <lc-list-row flat class="pv-template" data-template-row=${e.id} label=${e.name} hint=${e.description||t?.description||""}
              @select=${()=>this._use(e)}>
              <lc-tile slot="leading" size="sm" aspect="4/5" data-template=${e.id} src=${i||""} icon=${i?"":t?.icon||"layout-template"}></lc-tile>
              <lc-button slot="trailing" size="sm" @click=${s=>{s.stopPropagation(),this._use(e)}}>Use</lc-button>
            </lc-list-row>
          `})}
      </lc-card>
    `:""},render(){return this.unavailable?a`
        <div class="pv-root">
          <div class="pv-inner">
            <lc-empty-state icon="folder" title="Studio is unavailable" description=${this.unavailable}></lc-empty-state>
          </div>
        </div>
      `:a`
      <div class="pv-root">
        <div class="pv-inner">
          ${this._renderGrid()}
          ${this._renderTemplates()}
        </div>
      </div>
    `}});var Lu=e=>typeof e=="string"&&e.startsWith("token:color."),Fu=e=>typeof e=="string"&&e.startsWith("token:font."),Vu=e=>String(e).replace(/^token:color\./,"").split("|")[0],Bu=e=>String(e).replace(/^token:font\./,"").split("|")[0],ko=e=>e.brandKit??null,Nu=[300,400,500,600,700,800],qu=(e,t,i)=>{let s=e.brandColors||[];return s.length?i`
    <div class="brand-swatches">
      ${s.map(o=>i`
        <button class="brand-swatch" title=${`${o.name||o.value}${o.role?` (${o.role}, brand-linked)`:""}`}
          style="background:${o.value}"
          @click=${()=>t(o.role?`token:color.${o.role}|${o.value}`:o.value)}></button>
      `)}
    </div>
  `:""},tc=(e,t,i)=>i`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;Z("clip-color",(e,t,i,s)=>{let o=Lu(t),n=o?fi(t,ko(e))||"#000000":t||"#000000";return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${n} @input=${r=>i(r.target.value)} />
      ${o?tc(Vu(t),()=>i(n),s):s`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>i(r.target.value)} />`}
    </div>
    ${qu(e,i,s)}
  `});Z("clip-gradient",(e,t,i,s)=>{let o=t||{};return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${o.from||"#000000"}
        @input=${n=>i({...o,from:n.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${o.to||"#000000"}
        @input=${n=>i({...o,to:n.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(o.angle??180)}
        @input=${n=>i({...o,angle:Number(n.target.value)})} />
    </div>
  `});Z("clip-pan",(e,t,i,s)=>{let o=t||{scale:1,x:0,y:0};return s`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(o.scale??1)}
        @input=${n=>i({...o,scale:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(o.x??0)}
        @input=${n=>i({...o,x:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(o.y??0)}
        @input=${n=>i({...o,y:Number(n.target.value)})} />
    </div>
  `});Z("clip-font",(e,t,i,s)=>{let o=Fu(t),n=o?fi(t,ko(e))||"":t||"";return s`
    ${o?s`<div class="mb-1">${tc(Bu(t),()=>i(n),s)}</div>`:""}
    <studio-font-picker .value=${n}
      @pick=${r=>i(r.detail.value??r.detail.family)}></studio-font-picker>
  `});Z("clip-weight",(e,t,i,s)=>{let o=fi(e.fontFamily,ko(e)),n=(o?rr(o)?.variants:null)||Nu,r=Number(t)||400;return s`
    <div class="weight-row">
      ${n.map(c=>s`
        <button class="weight-chip ${r===c?"is-active":""}"
          @click=${()=>i(c)}>${c}</button>
      `)}
    </div>
  `});Z("clip-icon",(e,t,i,s)=>s`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${o=>i(o.target.value)} />
  </div>
`);Z("clip-markup",(e,t,i,s)=>{let o=e.spans,n=Array.isArray(o)&&o.length>0&&!ki(o),r=!n&&ki(o)?Cr(o):t??"";return s`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${n}
      @input=${c=>i(c.target.value)}></textarea>
    ${n?s`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!n&&ki(o)?s`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});Z("clip-file",(e,t,i,s)=>{let o=typeof t=="string"?t:"",{thumbUrl:n,onUpload:r,onReplace:c,onRemoveBg:d,onErase:h}=e,m=(e.accept||"image/*").includes("image");return s`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${n?`background-image:url(${n});`:""}>
        ${n?"":s`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${o}
          @input=${x=>i(x.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${e.accept||"image/*"}
              @change=${x=>{let g=x.target.files?.[0];g&&r(g),x.target.value=""}} />
          </label>
          ${o?s`<button class="file-clear-button" @click=${()=>i("")}>Clear</button>`:""}
          ${o&&m?s`
            ${c?s`<button class="file-clear-button" @click=${c}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${d?s`<button class="file-clear-button" @click=${()=>d(o)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${h?s`<button class="file-clear-button" @click=${()=>h(o)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var ic=new Set(["box.x","box.y","rotation","opacity"]),Uu=new Set(["color","gradient","pan","font","weight","icon"]),Hu=(e,t)=>{let i={name:e.key,label:e.label,type:"text"};return e.help&&(i.help=e.help),e.options&&(i.options=e.options),e.min!=null&&(i.min=e.min),e.max!=null&&(i.max=e.max),e.step!=null&&(i.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...i,cmsType:"clip-markup"}:{...i,type:"textarea",rows:3}:e.type==="boolean"?{...i,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...i,cmsType:"clip-file",accept:e.accept||"image/*"}:Uu.has(e.type)?{...i,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...i,type:e.type}:i},Qi=(e,t)=>e.filter(i=>!ic.has(i.key)).map(i=>Hu(i,t)),Ji=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,sc=(e,t)=>{if(!e.length)return[];let[i,...s]=e.map(o=>t(o));return i.filter(o=>!ic.has(o.key)&&o.type!=="file"&&s.every(n=>n.some(r=>r.key===o.key&&r.type===o.type)))},oc=(e,t)=>{let i={};for(let s of t){let o=e.map(n=>n[s.key]);o.every(n=>n===o[0])&&(i[s.key]=o[0])}return i};var Wu=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],Ku=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],nc=({clip:e,on:t})=>{let i=M;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${s=>i.updateClip(e.id,{filters:s.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},rc=({clip:e,layers:t,on:i})=>{let s=M;if(e.type==="audio"||e.type==="color-bg")return"";let o=e.effects||[],n=e.blend||"normal",r=e.mask||null,c=(t||[]).filter(d=>d.id&&d.id!==e.id&&d.type!=="group"&&d.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${d=>s.updateClip(e.id,{blend:d.target.value})}>
            ${Wu.map(d=>a`<option value=${d.value} ?selected=${d.value===n}>${d.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${d=>{let h=d.target.value;s.updateClip(e.id,{mask:h?{type:r?.type||"alpha",source:h,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${c.map(d=>a`<option value=${d.id} ?selected=${r?.source===d.id}>${d.name||d.type} (${d.id})</option>`)}
          </select>
          ${r?.source?a`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${d=>s.updateClip(e.id,{mask:{...r,type:d.target.value}})}>
                ${Ku.map(d=>a`<option value=${d.value} ?selected=${(r.type||"alpha")===d.value}>${d.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${d=>s.updateClip(e.id,{mask:{...r,invert:d.target.checked}})} /> Invert
              </label>
            </div>`:D}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${o.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${o.map((d,h)=>{let m=Un(d.id);return Bt({icon:m?.icon||"sparkles",name:m?.label,unknown:m?"":`Unknown effect: ${d.id}`,onRemove:()=>s.removeFromClipList(e.id,"effects",h),body:m?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(m.params||[]).map(x=>co(x,d.params?.[x.key],g=>s.patchClipListParams(e.id,"effects",h,{[x.key]:g})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>i.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${ri.map(d=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${d.label} @click=${()=>s.addEffect(e.id,d.id)}>
                <lc-icon name=${d.icon||"sparkles"} size="11"></lc-icon> ${d.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var Yu=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],Gu=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],ac=({clip:e})=>{let t=M;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.keyframes||[],s=new Set(i.map(n=>n.prop)),o=Ds.filter(n=>!s.has(n.value)&&(n.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${i.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:D}
        ${i.map((n,r)=>{let c=Ds.find(d=>d.value===n.prop);return a`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${c?.label||n.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${()=>t.removeKeyframeChannel(e.id,r)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${n.channel.map((d,h)=>a`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.t??0)} step="50" title="Time (ms)"
                      @change=${m=>t.patchKeyframe(e.id,r,h,{t:Number(m.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.value??0)} step=${c?.step||.05} title="Value"
                      @change=${m=>t.patchKeyframe(e.id,r,h,{value:Number(m.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${m=>t.patchKeyframe(e.id,r,h,{easing:m.target.value})}>
                      ${Gu.map(m=>a`<option value=${m} ?selected=${(d.easing||"linear")===m}>${m}</option>`)}
                    </select>
                    <button class="anim-remove" title="Remove key" @click=${()=>t.removeKeyframe(e.id,r,h)}><lc-icon name="x" size="10"></lc-icon></button>
                  </div>`)}
                <button class="text-xs px-2 py-1 rounded border border-default self-start flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframe(e.id,r)}>
                  <lc-icon name="plus" size="11"></lc-icon> Add key
                </button>
              </div>
            </div>`})}
        ${o.length?a`
          <div class="flex flex-col gap-1">
            <span class="filter-param-label">Animate a property</span>
            <div class="flex flex-wrap gap-1">
              ${o.map(n=>a`
                <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframeChannel(e.id,n.value)}>
                  <lc-icon name="plus" size="11"></lc-icon> ${n.label}
                </button>`)}
            </div>
          </div>`:D}
      </div>
    `},lc=({clip:e,addAnimOpen:t,on:i})=>{let s=M;if(e.type==="audio")return"";let o=e.animations||[];return a`
      <div class="anim-section">

        ${o.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${o.map((n,r)=>{let c=Bn(n.presetId),d=n.params?.duration??c?.defaultParams.duration??400;return Bt({icon:c?.icon,name:c?.label,unknown:c?"":`Unknown preset: ${n.presetId}`,onRemove:()=>s.removeFromClipList(e.id,"animations",r),body:c?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${n.range||"in"}
                        @change=${h=>s.patchClipListItem(e.id,"animations",r,{range:h.target.value})}>
                        ${Yu.map(h=>a`<option value=${h.value}>${h.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(d)}
                        @input=${h=>s.patchClipListParams(e.id,"animations",r,{duration:Number(h.target.value)})} />
                    </div>
                  `:null})})}
            </div>
          `}

        <div class="anim-add-wrap flex items-center gap-1">
          <button class="anim-add-trigger" @click=${()=>i.toggleAddAnimation()}>
            <lc-icon name="plus" size="11"></lc-icon> Add animation
          </button>
          <button class="anim-add-trigger" @click=${()=>i.openGallery("presets")}>
            <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
          </button>
          ${t?a`
            <div class="anim-add-menu">
              ${["in","out","ambient"].map(n=>{let r=oi(e.type,n);return r.length?a`
                  <div class="anim-cat-label">${n}</div>
                  ${r.map(c=>a`
                    <button class="anim-cat-item" @click=${()=>{s.addAnimation(e.id,c.id,n),i.toggleAddAnimation()}}>
                      <lc-icon name=${c.icon||"circle"} size="11" class="text-primary"></lc-icon> ${c.label}
                    </button>
                  `)}
                `:""})}
            </div>
          `:""}
        </div>
      </div>
    `};var _o=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),Xu=new Set(["shape","gif","lottie","scene"]),Qu=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],cc=({clip:e})=>{let t=M;if(!_o.has(e.type))return"";let i=e.box||{},s=i.x??.5,o=i.y??.5,n=e.rotation||0,r=e.opacity!=null?e.opacity:1,c=Xu.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${Qu.map(d=>a`
              <button class="align-button" title=${d.title}
                @click=${()=>t.setClipField(e.id,`box.${d.axis}`,d.value)}>
                <lc-icon name=${d.icon} size="13"></lc-icon>
              </button>
            `)}
          </div>
        </div>

        <div class="layout-subgroup">
          <div class="layout-sublabel">Position</div>
          <div class="grid grid-cols-2 gap-1.5">
            <label class="xy-input">
              <span>X</span>
              <input type="number" step="0.01" class="field-input" .value=${String(s)}
                @input=${d=>t.setClipField(e.id,"box.x",d.target.value===""?null:Number(d.target.value))} />
            </label>
            <label class="xy-input">
              <span>Y</span>
              <input type="number" step="0.01" class="field-input" .value=${String(o)}
                @input=${d=>t.setClipField(e.id,"box.y",d.target.value===""?null:Number(d.target.value))} />
            </label>
          </div>
        </div>

        ${c?a`
          <div class="layout-subgroup">
            <div class="layout-sublabel">Dimensions (0–1)</div>
            <div class="grid grid-cols-2 gap-1.5">
              <label class="xy-input">
                <span>W</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(i.w??"")}
                  @input=${d=>t.setClipField(e.id,"box.w",d.target.value===""?null:Number(d.target.value))} />
              </label>
              <label class="xy-input">
                <span>H</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(i.h??"")}
                  @input=${d=>t.setClipField(e.id,"box.h",d.target.value===""?null:Number(d.target.value))} />
              </label>
            </div>
          </div>
        `:""}

        <div class="layout-subgroup">
          <div class="layout-sublabel">Rotation</div>
          <div class="rot-row">
            <input type="number" step="1" class="field-input flex-1" .value=${String(n)}
              @input=${d=>t.setClipField(e.id,"rotation",d.target.value===""?0:Number(d.target.value))} />
            <button class="icon-btn" title="Reset rotation" @click=${()=>t.setClipField(e.id,"rotation",0)}>
              <lc-icon name="rotate-ccw" size="12"></lc-icon>
            </button>
          </div>
        </div>

        <div class="layout-subgroup">
          <div class="layout-sublabel">Opacity · ${Math.round(r*100)}%</div>
          <input type="range" min="0" max="1" step="0.01" class="opacity-slider"
            .value=${String(r)}
            @input=${d=>t.setClipField(e.id,"opacity",Number(d.target.value))} />
        </div>
      </div>
    `};var Ju=()=>M.takePendingTextFocus(),Zu=e=>hi(e).colors.filter(t=>t.value),em={effects:"effects",filters:"filters",presets:"animations"},dc=e=>ir.items.value.find(t=>t.id===e)??null,tm=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),pc=C({tag:"studio-props-editor",style:!0,props:{clip:l.object(),fields:l.array({defaultValue:[]}),slug:"",thumbs:l.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:l.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=Ju();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(o=>o.type==="file");if(t.length===0)return;let i={...this.thumbs},s=!1;for(let o of t){let n=this.clip[o.key],r=`${o.key}:${n}`;if(!n||i[r])continue;let c=await ar(Et(this.slug,n));c&&(i[r]=c,s=!0)}s&&(this.thumbs=i)},async _onUpload(e,t){if(!t||!this.slug)return;let i=await Zn(t);M.updateClip(this.clip.id,{[e]:i})},async _runGenerate(e,t,i){if(!i||!this.slug)return;let s=await e.run(tm(Et(this.slug,i)));typeof s=="string"&&s&&M.updateClip(this.clip.id,{[t]:s})},_formFields(){let e=this.clip,t=o=>Ce.value.includes(o),i=dc("bg-removal"),s=dc("inpaint");return Qi(this.fields||[],e).map(o=>o.cmsType==="clip-file"?{...o,thumbUrl:this.thumbs[`${o.name}:${this.clip?.[o.name]}`],onUpload:n=>this._onUpload(o.name,n),...t("library")?{onReplace:()=>vt("studio.image.replace")}:{},...i?{onRemoveBg:n=>this._runGenerate(i,o.name,n)}:{},...s?{onErase:n=>this._runGenerate(s,o.name,n)}:{}}:o.cmsType==="clip-markup"?{...o,spans:e?.type==="text"?e.spans:null}:o.cmsType?.startsWith("clip-")?{...o,brandKit:this.brandKit,brandColors:Zu(this.brandKit),fontFamily:this.clip?.fontFamily}:o)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:i=>M.openInsertBrowser("effects",em[i]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${cc(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${nc(e)}${rc(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${lc(e)}${ac(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${i=>M.setClipField(this.clip.id,i.detail.name,Ji(t.find(s=>s.name===i.detail.name),i.detail.value))}>
        </lc-form>
      </div>
    `}});var uc=C({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:l.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:l.object({id:l.string()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(i=>i.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await Yn({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");J.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
      <lc-modal size="sm" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="bookmark-plus" size="16"></lc-icon> Save as snippet
        </div>
        <div class="flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <label class="text-xs font-medium text-muted">Name</label>
            <lc-input type="text" size="sm" fullWidth placeholder="My snippet"
              .value=${this.name}
              @input=${e=>this.name=e.detail.value}></lc-input>
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs font-medium text-muted">Description (optional)</label>
            <lc-input type="text" size="sm" fullWidth placeholder="Short note about this snippet"
              .value=${this.description}
              @input=${e=>this.description=e.detail.value}></lc-input>
          </div>
          <div class="text-[11px] text-muted">
            Saves to your workspace snippets folder. You'll be able to insert it into any project from the Snippets browser.
          </div>
          ${this.error?a`<div class="text-xs text-danger">${this.error}</div>`:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" ?disabled=${this.saving||!this.name.trim()}
            @click=${()=>this._save()}>
            <lc-icon name="check" size="13"></lc-icon> ${this.saving?"Saving\u2026":"Save snippet"}
          </lc-button>
        </div>
      </lc-modal>
    `:a``}});var im=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],sm=()=>{if(typeof MediaRecorder>"u")return null;for(let e of im)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},om=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},mc=C({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:l.array({reactive:!1,defaultValue:[]}),_startAt:l.number({reactive:!1,defaultValue:0}),_tick:l.number({reactive:!1,defaultValue:0}),_recorder:l.object({reactive:!1,defaultValue:null}),_stream:l.object({reactive:!1,defaultValue:null}),_mime:l.string({reactive:!1,defaultValue:""}),_ext:l.string({reactive:!1,defaultValue:""})},events:{close:l.any(),recorded:l.object({blob:l.any(),durationMs:l.number(),ext:l.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=sm();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(o){o instanceof Error&&o.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${o instanceof Error?o.message:o}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let i=this._previewEl();i&&(i.srcObject=t,i.muted=!0,await i.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let s=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);s.ondataavailable=o=>{o.data?.size&&this._chunks.push(o.data)},s.onstop=()=>this._onStopped(),s.start(250),this._recorder=s,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(i=>i.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
      <lc-modal size="md" ?open=${this.open}
        .closeOnBackdropClick=${!this.recording}
        .closeOnEscape=${!this.recording}
        @modal-close=${()=>{this.recording||this._cancel()}}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Screen recording
        </div>

        <div class="flex flex-col gap-3">
          ${this.error?a`
            <div class="alert-error">${this.error}</div>
          `:""}

          <div class="preview-frame">
            ${this.recording?a`<video class="preview" autoplay muted playsinline></video>`:a`
                <div class="preview-placeholder">
                  <lc-icon name="monitor" size="36"></lc-icon>
                  <div class="mt-2">Click <strong class="text-primary">Start recording</strong> and pick a screen, window, or browser tab.</div>
                  <div class="mt-1 text-xs text-muted">When you stop, the recording is added to the timeline at the playhead.</div>
                </div>
              `}
          </div>

          <label class="flex items-center gap-2 text-xs ${this.recording?"opacity-40":""}">
            <input type="checkbox" .checked=${this.audio} ?disabled=${this.recording}
              @change=${e=>this.audio=e.target.checked} />
            Capture system / tab audio (when offered by the picker)
          </label>

          <div class="flex items-center gap-2">
            <div class="flex-1 font-mono text-sm">
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${om(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
            </div>
          </div>
        </div>

        <div slot="footer" class="flex items-center justify-end gap-2">
          ${this.recording?a`
              <lc-button danger size="sm" @click=${()=>this._stop()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop &amp; add to timeline
              </lc-button>
            `:a`
              <lc-button ghost size="sm" @click=${()=>this._cancel()}>Cancel</lc-button>
              <lc-button primary size="sm" @click=${()=>this._start()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start recording
              </lc-button>
            `}
        </div>
      </lc-modal>
    `:a``}});var nm=150,hc=C({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:l.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:l.number({reactive:!1,defaultValue:0})},events:{insert:l.object({snippetId:l.string(),inputs:l.any()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=Ke(this.snippetId);this.values=Vt(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=Ke(this.snippetId);this.values=Vt(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),nm)},async _renderPreview(){let e=Ke(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await F.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=Ke(this.snippetId);return e?a`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?a`<div class="sf-desc">${e.description}</div>`:""}
            ${le(e.inputs||[],this.values,(t,i)=>this._onChange(t,i))}
          </div>
          <div class="sf-preview-wrap">
            <div class="sf-preview-label">
              Preview ${this.rendering?a`<span class="sf-rendering">rendering…</span>`:""}
            </div>
            <div class="sf-preview-frame">
              ${this.previewUrl?a`<img src=${this.previewUrl} alt="Snippet preview" />`:a`<div class="sf-preview-empty">Preparing preview…</div>`}
            </div>
          </div>
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" @click=${()=>this._insert()}>
            <lc-icon name="check" size="13"></lc-icon> Insert
          </lc-button>
        </div>
      </lc-modal>
    `:a``}});var fc=C({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:l.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:l.array({defaultValue:[]}),_warnings:l.array({defaultValue:[]}),_pending:!1,_seq:l.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},i=await F.loadTemplate(this.templateId).catch(()=>null),s=i?F.templateKind(i.manifest.kind):null,o=s?await F.fillTemplate({templateId:this.templateId,inputs:Jn(s,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let n=o?.outputs[this.output]?.pages??[];this._warnings=o?.warnings??[];let r=await Promise.all(n.map((c,d)=>F.templatePreview(this.templateId,{output:this.output,page:d,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,i)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${i+1}`} title=${`Page ${i+1}`}>`:a`<div class="tfs-page tfs-empty">${i+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var Zi=({id:e,icon:t,title:i,badge:s=null,actions:o="",collapsed:n,onToggle:r,onClose:c=null,body:d})=>a`
  <section class="insp-panel ${n?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${n?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${i}</span>
      ${s!=null&&s>0?a`<span class="insp-panel-badge">${s}</span>`:""}
      <div class="insp-panel-actions" @click=${h=>h.stopPropagation()}>${o}</div>
      ${c?a`
        <button class="insp-panel-close" title="Close panel" @click=${h=>{h.stopPropagation(),c()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${n?"":a`<div class="insp-panel-body">${d}</div>`}
  </section>
`,gc=({context:e="",items:t})=>a`
  <div class="insp-topbar">
    <span class="insp-topbar-title">Inspector</span>
    ${e?a`<span class="insp-topbar-context">${e}</span>`:""}
    <div class="insp-topbar-spacer"></div>
    <button class="insp-topbar-btn" title="Panels"
      @click=${i=>i.currentTarget.nextElementSibling?.toggle(i.currentTarget)}>
      <lc-icon name="sliders-horizontal" size="14"></lc-icon>
    </button>
    <lc-dropdown position="bottom-right" .items=${t}></lc-dropdown>
  </div>
`;var bc=(e,{timeline:t})=>{let i=M,s=(t?.layers||[]).filter(o=>o.parentId===e.id).length;return a`
    <div class="flex flex-col gap-2">
      <label class="text-[10px] uppercase tracking-wider text-muted font-semibold">Group name</label>
      <lc-input type="text" size="sm" fullWidth placeholder="Group"
        .value=${e.name||""}
        @input=${o=>i.updateClip(e.id,{name:(o.detail.value||"").trim()||null})}></lc-input>
      <div class="text-[11px] text-muted">${s} child${s===1?"":"ren"} · click an item in the layer list (or double-click on canvas) to edit individually.</div>
      <label class="flex items-center gap-1.5 mt-2 text-xs text-muted cursor-pointer">
        <input type="checkbox" .checked=${!!e.hidden}
          @change=${o=>i.updateClip(e.id,{hidden:o.target.checked})} />
        Hide group (cascades to all children)
      </label>
    </div>
  `},vc=(e,{clip:t,slug:i,timeline:s})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${i}></studio-captions-panel>`;let o=t?.type?ae[t.type]:null,n=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${o?.fields||[]} .layers=${s?.layers||[]} .slug=${i} section=${n}></studio-props-editor>`};var rm=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,am=({w:e,h:t})=>{let i=e>=t?34:Math.round(34*e/t),s=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${i}px;height:${s}px;"></div>`},yc=({project:e,meta:t,timeline:i})=>{let s=M;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let o=e?.kind||"video",n=o==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let c=String(r.detail.value||"").trim();c&&c!==e?.name&&s.renameProject(c)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${mr(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>s.patchMeta({width:r.w,height:r.h})}>
          ${am(r)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" .value=${t.width}
        @change=${r=>{let c=Math.max(16,Math.round(Number(r.detail.value)||0));c&&s.patchMeta({width:c})}}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" unit="px" .value=${t.height}
        @change=${r=>{let c=Math.max(16,Math.round(Number(r.detail.value)||0));c&&s.patchMeta({height:c})}}></lc-number-input>
    </div>
    ${n?a`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${!1} min="1" max="60" step="1" .value=${t.fps}
          @change=${r=>{let c=Math.min(60,Math.max(1,Math.round(Number(r.detail.value)||0)));c&&s.patchMeta({fps:c})}}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${!1} min="1" step="0.1" unit="s" .value=${Math.round(t.duration/100)/10}
          @change=${r=>{let c=Number(r.detail.value);Number.isFinite(c)&&c>=1&&s.patchMeta({duration:Math.round(c*1e3)})}}></lc-number-input>
        <lc-button ghost size="sm" icon="fold-horizontal" tooltip="Trim duration to the end of the last media clip" @click=${()=>s.fitToContent()}>Fit</lc-button>
      </div>
    `:""}
    <div class="insp-row">
      <span class="insp-row-label">Background</span>
      <lc-color-picker .value=${t.background||"#0a0a0a"}
        @change=${r=>s.patchMeta({background:r.detail.value})}></lc-color-picker>
    </div>
    ${n?a`
      <div class="insp-row">
        <span class="insp-row-label">Cover</span>
        <span class="text-xs ${e?.coverMs!=null?"text-default":"text-muted"} flex-1">
          ${e?.coverMs!=null?`at ${rm(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>s.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${o==="carousel"?a`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${gr(i)?a`
          <lc-button border size="xs" @click=${()=>s.togglePlay()}>
            <lc-icon name=${s.playing?"pause":"play"} size="12"></lc-icon> ${s.playing?"Pause":"Play"}
          </lc-button>
          ${br(i)?"":a`<lc-button border size="xs" @click=${()=>s.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:vr(i)?a`
          <lc-button border size="xs" @click=${()=>s.addSlideMotion()}><lc-icon name="scan-search" size="12"></lc-icon> Add motion</lc-button>
        `:a`<span class="text-xs text-muted">Add a photo to animate the slide.</span>`}
      </div>
      <div class="insp-row" style="align-items:flex-start">
        <span class="insp-row-label">Recurring</span>
        <div class="flex flex-1 flex-col gap-2">
          <label class="flex items-center justify-between gap-2 text-xs text-default">Title reminder
            <lc-switch ?checked=${e?.elementToggles?.["title-reminder"]!==!1}
              @change=${r=>s.toggleElement("title-reminder",!!r.target.checked)}></lc-switch></label>
          <label class="flex items-center justify-between gap-2 text-xs text-default">Branding (@handle)
            <lc-switch ?checked=${e?.elementToggles?.branding!==!1}
              @change=${r=>s.toggleElement("branding",!!r.target.checked)}></lc-switch></label>
        </div>
      </div>
    `:""}
  `},xc=({project:e})=>{let t=M,i=ur(e?.objective),s=t.objectiveChecklist();return a`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!i} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${pr.map(o=>a`
        <lc-tag size="sm" clickable ?selected=${i?.id===o.id} title=${o.description} @click=${()=>t.setObjective(o.id)}>
          <lc-icon name=${o.icon} size="12"></lc-icon> ${o.label}
        </lc-tag>
      `)}
    </div>
    ${i?a`
      <div class="obj-desc">${i.description}</div>
      <ul class="obj-tips">
        ${i.tips.map(o=>a`<li>${o}</li>`)}
      </ul>
      <div class="obj-checklist">
        ${s.map(o=>a`
          <div class="obj-check ${o.done?"is-done":""}">
            <lc-icon name=${o.done?"circle-check":"circle"} size="14"></lc-icon>
            <span>${o.label}</span>
          </div>
        `)}
      </div>
    `:a`<div class="text-xs text-muted">Pick what this content is optimized for.</div>`}
  `},wc=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>M.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,$c=({caption:e,perSlideCaptions:t,slideCaptions:i,activePage:s,pageCount:o})=>{let n=M,r=t?i[s]||"":e;return a`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${t?`Slide ${s+1} of ${o}`:"Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${t}
          @change=${c=>n.togglePerSlideCaptions(!!c.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${()=>n.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${t?`Caption for slide ${s+1}\u2026`:"One caption for the whole post\u2026"}
      .value=${r}
      @input=${c=>n.setActiveCaption(c.detail.value)}></lc-textarea>
    ${t?a`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>`:""}
  `};var lm=["opacity","box.x","box.y","rotation"],cm=["$n","$page","$pages","$rest","$total"],To=e=>e.label||be(e),es=e=>e.variables.filter(t=>t.type==="list"),Co=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",Mo=e=>{let t=String(e??"").split("&").map(i=>i.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},dm=e=>navigator.clipboard?.writeText(e).catch(()=>{}),So=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>dm(`{${e}}`)}>{${e}}</lc-tag>`,pm=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>So(be(t)))}
    ${cm.map(So)}
  </div>
  ${es(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${be(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(i=>So(be(i)))}</div>
    </div>
  `)}
`,kc=(e,{template:t,timeline:i})=>{let s=t?F.templateKind(t.kind):null;if(!s)return[];let o=Cs(s),r=((e.parentId?i?.layers.find(m=>m.id===e.parentId):null)??e).repeat,c=r?.over?{as:r.as||"item",list:o.get(r.over.split(".")[0])??null}:null,d=Object.values(e.bind??{}).flatMap(m=>li(typeof m=="string"?m:m.path??"")?.path.split("||").map(x=>x.trim())??[]),h=e.type==="text"?[...Ve(e.text),...(e.spans??[]).flatMap(m=>Ve(m.text))]:[];return[...new Set([...We(e.showIf),...d,...h])].filter(m=>!Ms(o,m,c))},_c=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",Sc=({template:e})=>{if(!e)return"";let t=M,i=es(e),s=e.outputs.find(o=>o.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${s?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${o=>t.setTemplatePreview(o.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${i.length?le(i.map(o=>({key:be(o),label:`${To(o)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(o,n)=>t.setTemplateLength(o,Number(n))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${pm(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},Tc=({template:e,timeline:t})=>{if(!e||!t)return"";let i=M,s=t,o={over:s.repeat?.over??"",per:s.repeat?.per??1,balance:s.repeat?.balance!==!1,showIf:Co(s.showIf)},n=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...es(e).map(r=>({label:To(r),value:be(r)}))]},...o.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return le(n,o,(r,c)=>{if(r==="showIf")return i.patchPageTemplate({showIf:Mo(c)});let d={...o,[r]:c};i.patchPageTemplate({repeat:d.over?{over:d.over,per:Math.max(1,Math.floor(Number(d.per)||1)),balance:!!d.balance}:null})})},um=e=>{let t=ae[e.type]?.fields??[];return[...t.map(s=>s.key),...lm].filter((s,o,n)=>n.indexOf(s)===o&&s!=="start"&&s!=="duration").map(s=>({label:t.find(o=>o.key===s)?.label??s,value:s}))},Cc=e=>{let{clip:t}=e;if(!e.template||!t)return"";let i=M,s=t.bind??{},o=Object.entries(s).map(([r,c])=>({prop:r,from:typeof c=="string"?c:c.path??""})),n=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:um(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${le(n,{showIf:Co(t.showIf),bind:o},(r,c)=>{if(r==="showIf")return i.updateClip(t.id,{showIf:Mo(c)??void 0});let d=Object.fromEntries((c??[]).filter(h=>h.prop&&h.from).map(h=>{let m=s[h.prop];return[h.prop,m&&typeof m=="object"?{...m,path:h.from}:h.from]}));i.updateClip(t.id,{bind:Object.keys(d).length?d:void 0})},{addLabel:"Add a bind"})}
    ${_c(kc(t,e))}
  `},Mc=(e,t)=>{if(!t.template)return"";let i=M,s=e.repeat,o=s?.place?.step??{},n={over:s?.over??"",as:s?.as??"",max:s?.max??"",columns:s?.place?.columns??"",stepX:o.x??0,stepY:o.y??0,showIf:Co(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...es(t.template).map(c=>({label:To(c),value:be(c)}))]},...n.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${le(r,n,async(c,d)=>{if(c==="showIf")return i.updateClip(e.id,{showIf:Mo(d)??void 0});if(c==="keep")return i.updateClip(e.id,{keep:d?!0:void 0});let h={...n,[c]:d},m=g=>g===""||g==null?void 0:Math.max(0,Math.floor(Number(g)||0)),x=h.over?{over:String(h.over),...h.as?{as:String(h.as)}:{},...m(h.max)!==void 0?{max:m(h.max)}:{},place:{step:{x:Number(h.stepX)||0,y:Number(h.stepY)||0},...m(h.columns)?{columns:m(h.columns)}:{}}}:void 0;await i.updateClip(e.id,{repeat:x}),x&&!s&&await i.fitRepeatStep(e.id)})}
    ${s?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>i.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${_c(kc(e,t))}
  `},Ec=({project:e})=>{if(!e?.templateId)return"";let t=M,i=e.templateKind?F.templateKind(e.templateKind):null;return i?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${i.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var ts=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&_o.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],mm=(e,t)=>e==="template"?Sc(t):e==="instance"?Ec(t):e==="page"?Tc(t):e==="data"?Cc(t):e==="repeat"?t.selectedClip?Mc(t.selectedClip,t):"":e==="project"?yc(t):e==="objective"?xc(t):e==="scene-filters"?wc(t):e==="caption"?$c(t):vc(e,t),is=(e,t)=>{let i=M;return ts.filter(s=>s.scope===e&&!i.isPanelClosed(s.id)&&(!s.applies||s.applies(t))).map(s=>{let o=i.isPanelCollapsed(s);return Zi({id:s.id,icon:s.icon,title:s.title,badge:s.badge?s.badge(t):null,collapsed:o,onToggle:()=>i.togglePanel(s),onClose:()=>i.togglePanelClosed(s.id),body:o?"":mm(s.id,t)})})},Ic=e=>{let t=M,i=o=>({label:o.title,icon:o.icon,checked:!t.isPanelClosed(o.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(o.id)}),s=[];return e.selectedClips.length>1?s.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?s.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...ts.filter(o=>o.scope==="group"&&(!o.applies||o.applies(e))).map(i)):e.clip&&s.push({header:"Selection"},...ts.filter(o=>o.scope==="element"&&(!o.applies||o.applies(e))).map(i)),s.push({header:"Project"},...ts.filter(o=>o.scope==="project"&&(!o.applies||o.applies(e))).map(i)),s},Pc=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?ae[e.clip.type]?.label||e.clip.type:e.project?.name||""},hm=e=>{let t=M,i=e.selectedClips.filter(r=>r.type!=="group"),s=sc(i,r=>ae[r.type]?.fields||[]);if(!s.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let o=Qi(s,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),n=i.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${o} .data=${oc(i,s)}
        @field-change=${r=>t.updateClips(n,{[r.detail.name]:Ji(o.find(c=>c.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},Ac=e=>{let t=M,i=e.selectedClip;if(i?.type==="group")return a`${Zi({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(i.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(i.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:bc(i,e)})}${is("group",e)}`;if(e.selectedClips.length>1)return Zi({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:hm(e)});let s=e.clip;if(!s)return"";let o=ae[s.type],n=(s.type==="video"||s.type==="audio")&&!!s.src;return a`
    <div class="insp-selection-strip">
      <lc-icon name=${o?.icon||"circle"} size="13" class="text-primary"></lc-icon>
      <span class="insp-selection-type">${o?.label||s.type}</span>
      <div class="insp-selection-actions">
        ${n?a`
          <button class="icon-button" title="Generate captions from the transcript" ?disabled=${e.captionsBusy}
            @click=${()=>t.generateCaptions(s)}>
            <lc-icon name=${e.captionsBusy?"loader":"captions"} size="12"></lc-icon>
          </button>
        `:""}
        ${s.type==="video"&&s.src?a`
          <button class="icon-button" title="Detach audio (extract to library + aligned track)" ?disabled=${e.detachingAudio}
            @click=${()=>t.detachAudio(s)}>
            <lc-icon name=${e.detachingAudio?"loader":"audio-lines"} size="12"></lc-icon>
          </button>
        `:""}
        ${s.parentId?a`
          <button class="icon-button" title="Remove from group" @click=${()=>t.removeFromGroup(s.id)}>
            <lc-icon name="folder-minus" size="12"></lc-icon>
          </button>
        `:""}
        <button class="icon-button danger" title="Delete clip" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      </div>
    </div>
    ${is("element",e)}
  `};var fm=80,Rc=C({tag:"studio-inspector",style:!0,props:{activeSlug:l.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:l.object({defaultValue:null,sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),selectedClips:l.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:l.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:l.boolean({defaultValue:!1,sync:"studioDoc"}),caption:l.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:l.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:l.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:l.array({defaultValue:[],sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:l.object({defaultValue:{},sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:l.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},fm)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:M.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${gc({context:Pc(t),items:Ic(t)})}
            ${Ac(t)}
            ${is("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var Dc=C({tag:"studio-template-swap-modal",style:!0,mixins:[Wi({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:l.object({attribute:!1,defaultValue:null}),selectedId:"",values:l.object({attribute:!1,defaultValue:{}}),entries:l.array({defaultValue:[]}),applying:!1},events:{close:l.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await F.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?F.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],i=await F.templateData(e.id,this.values),s=await F.brandKit(),o=[];for(let n of this.entries){let c=(await F.fillTemplate({templateId:n.id,data:i,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];c&&o.push({id:n.id,scene:c,options:{format:"webp",quality:.8,scale:240/c.meta.width,fs:me(),brand:s}})}return{key:JSON.stringify([t,this.values,this.entries.map(n=>`${n.id}:${n.updatedAt??""}`)]),items:o}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await J.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await F.changeTemplate(this.slug,this.selectedId):await F.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return a``;let t=this.project.templateId;return a`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="layout-template" size="16"></lc-icon>
          ${e.name} template
          ${this.previewsPending?a`<span class="ts-rendering">drawing…</span>`:""}
        </div>
        <div class="ts-grid ${e.manage?.change?"is-managed":""}">
          <div class="ts-cards">
            ${this.entries.map(i=>a`
              <lc-tile size="fill" aspect="4/5" interactive data-template-card=${i.id}
                ?selected=${i.id===this.selectedId} src=${this.previews[i.id]||""} icon=${this.previews[i.id]?"":"layout-template"}
                label=${i.name} meta=${i.id===t?"Current":i.edited?"Edited":""}
                @select=${()=>{this.selectedId=i.id}}></lc-tile>
            `)}
          </div>
          ${e.manage?.change?"":a`
            <div class="ts-form">
              ${le(e.variables,this.values,(i,s)=>this._onChange(i,s))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var ss=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],gm={video:"Reel",carousel:"Carousel",image:"Image"},bm=["coverTitle","title","headline","heading","placeName","hook","quote"],jc=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",vm=e=>Ce.value.includes(e),zc=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},Eo=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),ym=e=>zc(e)?"Story":gm[e.creates||""]||"Building block",xm=e=>{let t=bm.map(i=>e.sample?.[i]).find(i=>typeof i=="string"&&i.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},Oc=(e,t,i)=>e==="reels"?i.creates==="video":e==="carousels"?i.creates==="carousel":e==="stories"?zc(i):e==="series"?Eo(i):e==="yours"?t.source==="workspace":!0,Lc=C({tag:"studio-templates-view",style:!0,mixins:[bt({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:l.array({defaultValue:[]}),defaults:l.object({attribute:!1,defaultValue:{}}),thumbs:l.object({attribute:!1,defaultValue:{}}),filter:"",tab:l.string({defaultValue:"all",enum:ss.map(e=>e.id)}),creates:l.array({defaultValue:[]}),myLook:!0,usage:l.object({attribute:!1,defaultValue:{}}),using:l.object({attribute:!1,defaultValue:null}),creating:l.object({attribute:!1,defaultValue:null}),busy:!1,_pending:l.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await nt()).ready)return;this.filter=jc(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(Se(ui,e)),this.$own(Ce.subscribe(e));let t=F.social();if(t){let i=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",i)),this.$own(t.$state.subscribe("scope",i)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=jc(this.uri))},async _load(){this.entries=await F.templateEntries();let e={};for(let t of F.templateKinds())e[t.id]=await F.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=F.social();if(!e)return;let t=e.scopedPosts(),i=e.kpis(t).avgViews,s=e.buildCuts(t),o={};for(let n of s.byTemplate)o[String(n.key)]={n:n.n,ratio:i&&n.avgViews?Math.round(n.avgViews/i*10)/10:null};this.usage=o},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,i=await F.templatePreview(e,{width:360,brand:t});i&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:i})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return ue(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=F.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:ci(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await F.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await F.customizeTemplate(e.id);t.outputs[0]&&await ue(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let i=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>F.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let s=await J.prompt("Rename template",{value:t.name});s?.trim()&&await F.renameTemplate(t.id,s.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>F.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await J.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await F.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await J.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await F.deleteTemplate(t.id)}}];Re(e,{items:i,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=F.templateKinds(),t=this.filter&&e.some(i=>i.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await F.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await ue(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=F.templateKind(e.kind);return!!t&&Eo(t)&&vm("series")},_usageLine(e,t){let i=this.usage[e.id];return[ym(t),i?.n?`used ${i.n} ${i.n===1?"time":"times"}`:"",i?.ratio?`${i.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let i=xm(t),s=this.thumbs[e.id]||"",o=this.defaults[t.id]===e.id;return a`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${s} alt=${e.name} .scrim=${!!i}
          @click=${()=>this._use(e)}>
          ${s?"":a`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${Eo(t)?a`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
          ${o?a`<lc-tag slot="top" size="sm" variant="primary">Default</lc-tag>`:""}
          ${i?a`<strong slot="bottom" class="tv-card-sample">${i}</strong>`:""}
          <div class="tv-card-body">
            <div class="tv-card-text">
              <span class="tv-card-name">${e.name}</span>
              <span class="tv-card-meta">${e.name===t.name?this._usageLine(e,t):`${t.name}. ${this._usageLine(e,t)}`}</span>
            </div>
            <div class="tv-card-actions">
              ${this._canStartSeries(e)?a`<lc-button size="xs" iconOnly icon="repeat" tooltip="Start a series" data-template-series=${e.id}
                @click=${n=>{n.stopPropagation(),this._startSeries(e)}}></lc-button>`:""}
              <lc-button size="xs" iconOnly icon="pencil" tooltip="Edit" data-template-edit=${e.id}
                @click=${n=>{n.stopPropagation(),this._edit(e)}}></lc-button>
              <lc-button size="xs" iconOnly icon="ellipsis-vertical" tooltip="More" data-template-menu=${e.id}
                @click=${n=>this._menu(n,e)}></lc-button>
            </div>
          </div>
        </lc-media-card>
      </div>
    `},_pairs(){let e=new Map(F.templateKinds().map(i=>[i.id,i])),t=Array.isArray(this.creates)&&this.creates.length?this.creates:null;return this.entries.filter(i=>!this.filter||i.kind===this.filter).map(i=>({entry:i,kind:e.get(i.kind)})).filter(i=>{if(!i.kind)return!1;if(!t)return!0;let s=i.kind.creates;return!!s&&t.includes(s)}).map(i=>i)},_renderUse(){let e=this.using;if(!e)return"";let t=F.templateKind(e.entry.kind);if(!t)return"";let i=t.variables.filter(n=>!n.advanced),s=t.variables.filter(n=>n.advanced),o=(n,r)=>{this.using={...e,values:{...e.values,[n]:r}}};return a`
      <lc-modal size="lg" open @modal-close=${()=>{this.using=null}}>
        <div slot="header" class="text-sm font-semibold">New from ${e.entry.name}</div>
        <div class="tv-use">
          ${le([{key:"name",label:"Project name",type:"text",required:!0}],{name:e.name},(n,r)=>{this.using={...e,name:String(r??"")}})}
          ${le(i,e.values,o)}
          ${s.length?a`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${le(s,e.values,o)}
            </details>
          `:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.using=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy||!e.name.trim()} @click=${()=>this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `},_renderNew(){let e=this.creating;if(!e)return"";let i=[{key:"kind",label:"Kind",type:"select",options:F.templateKinds().map(s=>({label:s.name,value:s.id}))},{key:"name",label:"Name",type:"text",required:!0}];return a`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${le(i,e,(s,o)=>{this.creating={...e,[s]:String(o??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=F.templateKinds(),t=this._pairs(),i=t.filter(({entry:r,kind:c})=>Oc(this.tab,r,c)),s=this.filter?e.find(r=>r.id===this.filter):null,o=Math.max(0,ss.findIndex(r=>r.id===this.tab)),n=!(Array.isArray(this.creates)&&this.creates.length===1);return a`
      <div class="tv-root">
        <header class="tv-head">
          ${n?a`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${o}
              @tab-change=${r=>{this.tab=ss[r.detail]?.id??"all"}}>
              ${ss.map(r=>a`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:c,kind:d})=>Oc(r.id,c,d)).length}</span></button>`)}
              <div slot="panel"></div>
            </lc-tabs>
          `:a`<span class="tv-note">${this.creates[0]==="video"?"Reels":this.creates[0]==="carousel"?"Carousels":"Templates"}</span>`}
          <div class="tv-head-actions">
            <lc-switch size="sm" label="My look" ?checked=${this.myLook} data-my-look
              @change=${r=>this._setMyLook(r.detail.checked)}></lc-switch>
            <lc-button size="sm" primary icon="plus" ?disabled=${!e.length} @click=${()=>this._startNew()}>New template</lc-button>
          </div>
        </header>
        ${s?a`
          <div class="tv-filter">
            <lc-tag clickable selected data-kind-filter @click=${()=>{this.filter=""}}>${s.name} <lc-icon name="x" size="12"></lc-icon></lc-tag>
            ${s.description?a`<span class="tv-note">${s.description}</span>`:""}
          </div>
        `:""}
        ${n&&this.tab==="series"?a`<p class="tv-note">Series templates take a list or a data source and fill themselves.</p>`:""}
        ${e.length?i.length?a`<div class="tv-cards">${i.map(({entry:r,kind:c})=>this._renderCard(r,c))}</div>`:a`<lc-empty-state icon="layout-template" description=${this.tab==="yours"?"Templates you make or edit show here.":"No templates here yet."}></lc-empty-state>`:a`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `}});var Fc=e=>re({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var Io=(e,t=12)=>{let i=Math.max(0,Number(e)||0),s=Math.max(1,Math.floor(t));return Array.from({length:s},(o,n)=>Math.round((n+.5)*i/s))},Vc=(e,t,i=12)=>{let s=Math.max(1,Number(t)||0),o=Math.max(1,Math.floor(i)),n=Math.max(0,Number(e)||0);return Math.min(o-1,Math.max(0,Math.floor(n/s*o)))};var wm=12,$m=4,Bc=1500,Qe=new Map,Po=0,Nc=[],km=()=>new Promise(e=>{let t=()=>{Po++,e(void 0)};Po<$m?t():Nc.push(t)}),_m=()=>{Po--,Nc.shift()?.()},qc=(e,t)=>Promise.race([e,new Promise((i,s)=>setTimeout(()=>s(new Error("filmstrip: first frame over budget")),t))]),Ao=(e,t,i)=>{let s=36/Math.max(1,i),o=document.createElement("canvas");return o.width=Math.max(1,Math.round(t*s)),o.height=36,o.getContext("2d")?.drawImage(e,0,0,o.width,o.height),o},Sm=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-2BHHYBE6.js"),i=await t(e);if(!i)return null;try{let s=Math.round(i.duration*1e3),o=Io(s),n=await qc(i.frameAt("filmstrip",o[0]),Bc);if(!n)return null;let r=i.width||n.width,c=i.height||n.height,d=[Ao(n,r,c)];for(let h of o.slice(1)){let m=await i.frameAt("filmstrip",h);d.push(Ao(m||n,r,c))}return{frames:d,durationMs:s,width:d[0].width,height:36}}finally{i.dispose()}},Tm=async e=>{let{createVideoSource:t,awaitFrameAt:i,disposeVideoSource:s}=await import("./video-sources-O6MP3EPP.js"),o=await qc(t(e),Bc);try{let n=Math.round((o.duration||0)*1e3),r=[];for(let c of Io(n))await i(o,c),r.push(Ao(o.videoEl,o.width,o.height));return{frames:r,durationMs:n,width:r[0]?.width||0,height:36}}finally{s(o)}},Cm=async(e,t,i)=>{let s=await e?.readFileAsBlob?.(Et(t,i));if(!s)return null;await km();try{return await Sm(s)??await Tm(s)}catch(o){return console.warn("[studio] filmstrip unavailable:",o instanceof Error?o.message:o),null}finally{_m()}},Uc=(e,t,i)=>{let s=`${t}:${i}`,o=Qe.get(s);if(o)return Qe.delete(s),Qe.set(s,o),o;let n=Cm(e,t,i);for(Qe.set(s,n);Qe.size>wm;){let r=Qe.keys().next().value;if(r===void 0)break;Qe.delete(r)}return n};var Hc=C({tag:"studio-tl-filmstrip",mixins:[Fc("_draw"),Nl("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:l.boolean({reactive:!1,defaultValue:!1}),_strip:l.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=me();if(!e)return;this._strip||(this._strip=await Uc(e,this.slug,this.src));let t=this._strip,i=this.querySelector("canvas");if(!t||!t.frames.length||!i||!i.clientWidth)return;let s=i.clientWidth,o=i.clientHeight||t.height;i.width=s,i.height=o;let n=i.getContext("2d");if(!n)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*o)),c=this.spanMs||t.durationMs||1;for(let d=0;d<s;d+=r){let h=(this.inMs||0)+(d+r/2)/s*c,m=t.frames[Vc(h,t.durationMs,t.frames.length)];m&&n.drawImage(m,d,0,r,o)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var Ro=[{id:"text",label:"Text",icon:ae.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:ae.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:ae.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:ae["color-bg"]?.icon||"square",types:["color-bg"]}],Mm=e=>Ro.find(t=>t.types.includes(e))?.id||"overlay",Em=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,Im=e=>{let t=[...e].sort((s,o)=>s.startMs-o.startMs),i=[];for(let s of t){let o=i.findIndex(n=>n<=s.startMs);o===-1&&(o=i.length,i.push(0)),s.subRow=o,i[o]=s.startMs+s.durationMs}return{items:t,subRowCount:Math.max(1,i.length)}},Wc=e=>{let t=e?.layers||[],i=Object.fromEntries(Ro.map(o=>[o.id,[]]));for(let o of t){if(o.parentId)continue;if(o.type==="group"){let r=ii(e,o.id);i.scenes.push({clip:o,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let n=Mm(o.type);i[n].push({clip:o,startMs:Number(o.start)||0,durationMs:Em(o),subRow:0})}let s=[];for(let o of Ro){let n=i[o.id];if(!n.length)continue;let r=Im(n);s.push({id:o.id,label:o.label,icon:o.icon,items:r.items,subRowCount:r.subRowCount})}return s},Kc=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),Yc=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var Ut=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],Pm=2e3,ns=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let i=Math.floor(t/6e4),s=Math.round(t%6e4/1e3);return`${i}:${String(s).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},Gc=({durationMs:e,msPerPx:t,minLabelPx:i=56})=>{let s=Math.max(Number(t)||0,.001),o=Math.max(0,Number(e)||0),n=Ut.findIndex(h=>h.major/s>=i);for(n<0&&(n=Ut.length-1);n<Ut.length-1&&o/Ut[n].minor>Pm;)n++;let r=Ut[n],c=[],d=[];for(let h=0;h<=o;h+=r.minor){let m=h/s;h%r.major===0?c.push({ms:h,px:m,label:ns(h)}):d.push({ms:h,px:m})}return{step:r.major,minorStep:r.minor,major:c,minor:d}};var Xc=({getTimeline:e,getRows:t,getSelectedIds:i,getRowsEl:s,getMode:o,getMsPerPx:n,$requestUpdate:r,setCursor:c,getPlayheadMs:d,onSnapGuide:h})=>{let m=()=>o?.()==="tracks",x=()=>n?.()??wi,g=null,k=null,A=null,E=$=>{$!==A&&(A=$,h?.($))},I=$=>{let P=e(),R=new Set([0]);P?.meta?.duration&&R.add(P.meta.duration);let j=d?.();typeof j=="number"&&Number.isFinite(j)&&R.add(j);for(let L of P?.layers||[]){if(!L||$.has(L.id)||L.type==="group"||L.hidden)continue;let q=L.start||0,U=L.type==="audio"?Math.max(0,(L.out??0)-(L.in??0)):L.duration||0;R.add(q),U&&R.add(q+U)}return[...R]},p=$=>{if(!g?.snapEdges)return null;let P=null;for(let R of $)for(let j of g.snapEdges){let L=Math.abs(j-R);L<=10*x()&&(!P||L<P.dist)&&(P={dist:L,edge:j,shift:j-R})}return P};return{beginDrag:($,P,R)=>{if($.button!==0)return;if($.preventDefault(),$.stopPropagation(),xe(e()?.layers||[],P)){M.selectClip(P.id,$.shiftKey||$.metaKey||$.ctrlKey?"toggle":"set");return}let j=R;if(j==="pending"&&P.type!=="group"){let N=$.currentTarget.getBoundingClientRect(),B=$.clientX-N.left;B<at?j="resize-left":B>N.width-at&&(j="resize-right")}let q=t().findIndex(N=>N.layer.id===P.id);if(g={type:j,clipId:P.id,clipType:P.type,startX:$.clientX,startY:$.clientY,origStart:P.start,origDuration:P.duration,sourceDisplayIdx:q,targetDisplayIdx:q,moved:!1,modKey:$.shiftKey||$.metaKey||$.ctrlKey,batchOpen:!1},P.type==="group"){let B=(e()?.layers||[]).filter(K=>K.parentId===P.id);g.origChildStarts=Object.fromEntries(B.map(K=>[K.id,Number(K.start)||0]))}let U=new Set([P.id]);if(g.origChildStarts)for(let N of Object.keys(g.origChildStarts))U.add(N);g.snapEdges=I(U),j==="vertical-locked"&&(c("grabbing"),M.beginUndoBatch("Reorder layer"),g.batchOpen=!0,r())},beginMarquee:$=>{if($.button!==0)return;let R=$.target?.classList;if(!R?.contains?.("tl-strip-col")&&!R?.contains?.("tl-rows"))return;let j=s();if(!j)return;let L=j.getBoundingClientRect();$.preventDefault(),k={startX:$.clientX-L.left,startY:$.clientY-L.top,endX:$.clientX-L.left,endY:$.clientY-L.top,modKey:$.shiftKey||$.metaKey||$.ctrlKey,moved:!1},r()},onMove:$=>{let P=M;if(k){let U=s();if(!U)return;let N=U.getBoundingClientRect();k={...k,endX:$.clientX-N.left,endY:$.clientY-N.top,moved:!0},r();return}if(!g)return;let R=$.clientX-g.startX,j=$.clientY-g.startY;if(!g.moved){if(Math.abs(R)<Rs&&Math.abs(j)<Rs)return;if(g.moved=!0,g.type==="pending"){m()||Math.abs(R)>=Math.abs(j)?g.type="horizontal":(g.type="vertical",c("grabbing"));let U=g.type==="horizontal"?"Time-shift clip":"Reorder layer";P.beginUndoBatch(U),g.batchOpen=!0,r()}else!g.batchOpen&&(g.type==="resize-left"||g.type==="resize-right")&&(P.beginUndoBatch("Resize clip"),g.batchOpen=!0)}let L=R*x(),q=$i(L);if(g.type==="horizontal"){if(g.clipType==="group"&&g.origChildStarts){let W=Math.min(...Object.values(g.origChildStarts)),Y=Math.max(q,-W);P.timeShiftGroupSet(g.clipId,Y,g.origChildStarts);return}let U=g.origStart+L,N=g.origDuration||0,B=p([U,U+N]),K=Math.max(0,B?U+B.shift:g.origStart+q);E(B?B.edge:null),P.updateClip(g.clipId,{start:K});return}if(g.type==="resize-right"){let U=g.origStart+g.origDuration+L,N=p([U]),B=N?N.edge:g.origStart+g.origDuration+q;E(N?N.edge:null),P.updateClip(g.clipId,{duration:Math.max(100,B-g.origStart)});return}if(g.type==="resize-left"){let U=g.origStart+L,N=p([U]),B=Math.max(0,N?N.edge:g.origStart+q);E(N?N.edge:null);let K=B-g.origStart,W=Math.max(100,g.origDuration-K);P.updateClip(g.clipId,{start:B,duration:W});return}if(g.type==="vertical"||g.type==="vertical-locked"){let U=s();if(!U)return;let N=U.getBoundingClientRect(),B=t(),K=$.clientY-N.top,W=Math.max(0,Math.min(B.length,Math.round(K/Ge)));W!==g.targetDisplayIdx&&(g.targetDisplayIdx=W,r())}},onUp:()=>{let $=M;if(k){let R=k;if(k=null,!R.moved){R.modKey||$.selectClips([],"set"),r();return}let j=Tr(R,t(),x());$.selectClips(j,R.modKey?"append":"set"),r();return}if(!g)return;let P=g;if(g=null,E(null),c(""),!P.moved){P.batchOpen&&$.commitUndoBatch(),$.selectClip(P.clipId,P.modKey?"toggle":"set"),r();return}if(P.type==="vertical"||P.type==="vertical-locked"){let R=e()?.layers||[],j=t(),L=i(),q=L.includes(P.clipId)&&L.length>1?L.slice():[P.clipId],U=Xi(P.clipId,R);for(let B of q)U.add(B);let N=qt({rows:j,displayIdx:P.targetDisplayIdx,allLayers:R,sourceSet:U});U.size>1?$.moveLayers([...U],N):$.moveLayer(P.clipId,N)}P.batchOpen&&$.commitUndoBatch(),r()},cancel:()=>{g=null,k=null,E(null),c("")},dragInfo:()=>g,marqueeState:()=>k,marqueeRect:()=>{if(!k?.moved)return null;let $=Math.min(k.startX,k.endX),P=Math.min(k.startY,k.endY),R=Math.abs(k.endX-k.startX),j=Math.abs(k.endY-k.startY);return{x:$,y:P,w:R,h:j}}}};var Am={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},Qc={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},Jc=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,Zc=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,Do=(e,{width:t,style:i,classes:s,tooltip:o,resizable:n,locked:r,filmstrip:c,fs:d,on:h})=>{let m=Am[e.type]||"other",x=Qc[e.type]||"circle",g=e.type==="audio",k=!!c&&e.type==="video"&&!!e.src&&t>40,A=e.type==="group"?e.name||"Group":Fe(e),E=e.animations||[],I=E.some(u=>u.range==="in"),p=E.some(u=>u.range==="out");return a`
    <div class="tl-clip tl-clip-${m} ${s} ${r?"is-locked":""} ${k?"has-strip":""}" style=${i} title=${r?`${o} \xB7 locked`:o} data-clip=${e.id}
      @mousedown=${u=>h.clipDown(u,e)}
      @contextmenu=${u=>h.clipContextMenu(u,e)}>
      ${k?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${c.slug} .inMs=${e.in||0} .spanMs=${Jc(e)}></studio-tl-filmstrip>
      `:""}
      ${g&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${d} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-left" style="width:${at}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${x} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${A}</span>`:""}
      ${I?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${p?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-right" style="width:${at}px;"></div>`:""}
    </div>
  `},Rm=(e,t)=>{let{msPerPx:i,timelineWidth:s,selectedClipIds:o,renamingId:n,isVerticalDrag:r,dragInfo:c,timeline:d,on:h}=t,m=o?.includes(e.id),x=!!e.hidden,g=ii(d,e.id),k=Math.max(0,g.end-g.start),A=g.start/Math.max(i,.001),E=Math.max(4,k/Math.max(i,.001)),I=(d?.layers||[]).filter(w=>w.parentId===e.id).length,p=e.name||"Group",u=n===e.id,f=r&&c?.clipId===e.id,y=!!e.locked;return a`
    <div class="tl-row tl-group-row ${f?"is-dragging":""}"
      style="height:${rt}px;margin-bottom:${Ye}px;">
      <div class="tl-label" style="width:${se}px;flex:0 0 ${se}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${w=>h.gripDown(w,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${x?"is-off":""}"
          title=${x?"Show group":"Hide group"}
          @click=${w=>h.toggleVisibility(w,e)}>
          <lc-icon name=${x?"eye-off":"eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${y?"is-on":""}" data-lock
          title=${y?"Unlock group":"Lock group"}
          @click=${w=>h.toggleLock(w,e)}>
          <lc-icon name=${y?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${e.collapsed?"Expand":"Collapse"}
          @click=${()=>h.toggleGroupCollapse(e)}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${u?Zc(e,h):a`
          <span class="tl-name" title=${p}
            @dblclick=${()=>h.startRename(e)}>${p}</span>
        `}
        <span class="tl-group-count">${I}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${w=>h.openMenu(w,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${I>0?Do(e,{width:E,style:`left:${A}px;width:${E}px;`,classes:`${m?"is-selected":""} ${x?"is-off":""}`,tooltip:`${p} \xB7 ${I} child${I===1?"":"ren"}`,resizable:!1,locked:y,filmstrip:null,fs:t.fs,on:h}):""}
      </div>
    </div>
  `},Dm=(e,t,i)=>{let{msPerPx:s,timelineWidth:o,selectedClipIds:n,renamingId:r,isVerticalDrag:c,dragInfo:d,on:h}=i,m=n?.includes(e.id),x=Qc[e.type]||"circle",g=ae[e.type],k=e.type==="audio",A=k?e.muted:e.hidden,E=k?A?"volume-x":"volume-2":A?"eye-off":"eye",I=Fe(e),p=e.start/Math.max(s,.001),u=Math.max(4,Jc(e)/Math.max(s,.001)),f=e.animations||[],y=`${g?.label||e.type}${f.length?" \xB7 "+f.map(S=>S.presetId).join(", "):""}${A?k?" \xB7 muted":" \xB7 hidden":""}`,w=r===e.id,v=xe(i.timeline.layers||[],e),b=c&&d&&(d.clipId===e.id||n.length>1&&n.includes(d.clipId)&&n.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${b?"is-dragging":""}"
      style="height:${rt}px;margin-bottom:${Ye}px;">
      <div class="tl-label" style="width:${se}px;flex:0 0 ${se}px;padding-left:${t*_r}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${S=>h.gripDown(S,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${A?"is-off":""}"
          title=${k?A?"Unmute":"Mute":A?"Show":"Hide"}
          @click=${S=>h.toggleVisibility(S,e)}>
          <lc-icon name=${E} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${v?"is-on":""}" data-lock
          title=${v?"Unlock":"Lock"}
          @click=${S=>h.toggleLock(S,e)}>
          <lc-icon name=${v?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${x} size="11" class="tl-row-type"></lc-icon>
        ${w?Zc(e,h):a`
          <span class="tl-name" title=${I}
            @dblclick=${()=>h.startRename(e)}>${I}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${S=>h.openMenu(S,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${o}px;flex:0 0 ${o}px;">
        ${Do(e,{width:u,style:`left:${p}px;width:${u}px;`,classes:`${m?"is-selected":""} ${A?"is-off":""}`,tooltip:y,resizable:!0,locked:v,filmstrip:i.filmstrips?{slug:i.slug}:null,fs:i.fs,on:h})}
      </div>
    </div>
  `},ed=(e,t)=>e.isGroup?Rm(e.layer,t):Dm(e.layer,e.depth,t),jm=(e,t)=>{let{msPerPx:i,selectedClipIds:s,on:o,timeline:n}=t,r=e.clip,c=s?.includes(r.id),d=e.startMs/Math.max(i,.001),h=Math.max(6,e.durationMs/Math.max(i,.001)),m=e.subRow*(rt+2),x=r.type==="audio",g=e.isGroup?!!r.hidden:x?r.muted:r.hidden,k=e.isGroup?(n?.layers||[]).filter(I=>I.parentId===r.id).length:0,A=e.isGroup?r.name||"Group":Fe(r),E=xe(n.layers||[],r);return Do(r,{width:h,style:`left:${d}px;width:${h}px;top:${m}px;height:${rt}px;`,classes:`tl-lane-clip ${c?"is-selected":""} ${g?"is-off":""}`,tooltip:e.isGroup?`${A} \xB7 ${k} child${k===1?"":"ren"}`:A,resizable:!e.isGroup,locked:E,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:o})},td=(e,t)=>{let{timelineWidth:i,on:s}=t,o=e.subRowCount*(rt+2)+Ye,n=Kc(e),r=e.id==="audio",c=r?n?"volume-x":"volume-2":n?"eye-off":"eye",d=r?n?"Unmute lane":"Mute lane":n?"Show lane":"Hide lane",h=Yc(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${o}px;">
      <div class="tl-lane-label" style="width:${se}px;flex:0 0 ${se}px;">
        <button class="cr-row-eye ${n?"is-off":""}" data-lane-toggle title=${d}
          @click=${m=>s.toggleLane(m,e)}>
          <lc-icon name=${c} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${h?"is-on":""}" data-lane-lock title=${h?"Unlock lane":"Lock lane"}
          @click=${m=>s.toggleLaneLock(m,e)}>
          <lc-icon name=${h?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${e.icon} size="12"></lc-icon>
        <span class="tl-lane-name">${e.label}</span>
        <span class="tl-lane-count">${e.items.length}</span>
      </div>
      <div class="tl-strip-col" style="width:${i}px;flex:0 0 ${i}px;">
        ${e.items.map(m=>jm(m,t))}
      </div>
    </div>
  `};var Om=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],id=({timelineStyle:e,zoom:t,hasSelection:i,canSplit:s,filmstrips:o,on:n})=>{let r=M;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${Om} value=${e} data-timeline-mode
        @change=${c=>{r.timelineStyle=c.detail.value}}></lc-segmented>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="scissors" tooltip="Split at playhead (Ctrl+B)" data-split ?disabled=${!s}
        @click=${()=>r.splitAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="flag" tooltip="Add marker (M)" data-marker-add
        @click=${()=>r.addMarkerAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="trash-2" tooltip="Delete selection" ?disabled=${!i}
        @click=${()=>r.deleteSelection()}></lc-button>
      <div class="tl-toolbar-spacer"></div>
      <lc-button ghost size="sm" iconOnly icon="film" tooltip=${o?"Hide filmstrips":"Show filmstrips"} data-filmstrips
        aria-pressed=${o?"true":"false"} @click=${()=>{r.timelineFilmstrips=!o}}></lc-button>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=Ps}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(Ps)} max=${Math.log2(As)} step="0.05" .value=${Math.log2(t)}
        @input=${c=>r.setTimelineZoom(2**c.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=As}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>n.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var zm=16,sd=C({tag:"studio-timeline-view",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:l.object(),timelineStyle:l.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:l.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:l.boolean({defaultValue:!0,sync:"studioDoc"}),slug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:l.object({reactive:!1,defaultValue:null}),_scrubRect:l.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=Xc({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:i=>{document.body.style.cursor=i},getPlayheadMs:()=>this.playheadMs,onSnapGuide:i=>{this.snapGuideMs=i??-1}});let e=i=>{this._scrubRect?this._scrubTo(i.clientX):this._dragCtl.onMove(i)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return Sr(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return si(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-se-zm;M.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),M.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let i=M;this.selectedClipIds.includes(t.id)||i.selectClip(t.id,"set"),Xe(t,{x:e.clientX,y:e.clientY},{onRename:s=>this._startRename(s)})},_openRowMenu(e,t){e.stopPropagation(),M.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();Xe(t,{x:i.left,y:i.bottom+4},{onRename:s=>this._startRename(s)})},_dropContext(e){return Kl({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!bi(t))return;e.preventDefault(),t.dropEffect="copy";let i=this._dropContext(e);i&&(this.dropPreview=i)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=vi(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let i=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let s=Yl({rows:this._displayRows(),displayIdx:i.displayIdx,allLayers:this.timeline?.layers||[]});M.addClipsAt(t,i.ms,s)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),Re(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>M.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let i=this.timeline?.meta?.duration||0,s=Math.max(0,Math.min(i,Math.round((e-t.left)*this._msPerPx())));M.scrub(s)},_toggleVisibility(e,t){let i=M;e.stopPropagation(),e.preventDefault(),t.type==="audio"?i.updateClip(t.id,{muted:!t.muted}):i.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),M.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),M.setLaneLocked(t.items.map(i=>i.clip.id),!t.items.every(i=>i.clip.locked))},_toggleLane(e,t){let i=M;e.stopPropagation();let s=t.items.map(o=>o.clip.id);t.id==="audio"?i.setLaneMuted(s,!t.items.every(o=>o.clip.muted)):i.setLaneVisibility(s,t.items.every(o=>o.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&M.updateClip(e.id,{name:i||null})},_toggleGroupCollapse(e){e.type==="group"&&M.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:me(),on:{gripDown:(t,i)=>this._onGripDown(t,i),clipDown:(t,i)=>this._onClipDown(t,i),clipContextMenu:(t,i)=>this._onClipContextMenu(t,i),toggleVisibility:(t,i)=>this._toggleVisibility(t,i),toggleLock:(t,i)=>this._toggleLock(t,i),openMenu:(t,i)=>this._openRowMenu(t,i),startRename:t=>this._startRename(t),commitRename:(t,i)=>this._commitRename(t,i),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s}){return a`
      <div class="tl-scale-row" style="height:${kr}px;">
        <div class="tl-label-gutter" style="width:${se}px;flex:0 0 ${se}px;"></div>
        <div class="tl-scale" data-ruler style="width:${i}px;flex:0 0 ${i}px;"
          @mousedown=${o=>this._onScaleDown(o)}>
          ${e.minor.map(o=>a`<div class="tl-tick is-minor" style="left:${o.px}px;"></div>`)}
          ${e.major.map(o=>a`
            <div class="tl-tick" style="left:${o.px}px;"></div>
            <span class="tl-tick-label" style="left:${o.px+3}px;">${o.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(o=>a`
            <button class="tl-marker" data-marker=${o.id} style="left:${o.ms/t}px;"
              title=${o.label?`${o.label} \xB7 ${ns(o.ms)}`:ns(o.ms)}
              @mousedown=${n=>n.stopPropagation()}
              @click=${()=>M.scrub(o.ms)}
              @contextmenu=${n=>this._onMarkerContextMenu(n,o)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:i}){let s=this.playheadMs/t,o=se+i,n=Wc(this.timeline),r={msPerPx:t,timelineWidth:i,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:me(),timeline:this.timeline,on:{clipDown:(c,d)=>this._onClipDown(c,d),clipContextMenu:(c,d)=>this._onClipContextMenu(c,d),toggleLane:(c,d)=>this._toggleLane(c,d),toggleLaneLock:(c,d)=>this._toggleLaneLock(c,d)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${o}px;"
        @dragover=${c=>this._onAssetDragOver(c)}
        @dragleave=${c=>this._onAssetDragLeave(c)}
        @drop=${c=>this._onAssetDrop(c)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s})}
        <div class="tl-rows tl-lanes" style="min-width:${o}px;">
          ${n.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${n.map(c=>td(c,r))}
          <div class="tl-row-playhead" style="left:${se+s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${se+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:i}){let s=this._displayRows(),o=this.playheadMs/t,n=se+i,r=this._dragCtl?.dragInfo?.(),c=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),d=c?r:null,h=c?r.targetDisplayIdx*Ge-Math.floor(Ye/2)-1:null,m=this.dropPreview,x=m?se+m.ms/t:null,g=m?m.displayIdx*Ge-Math.floor(Ye/2)-1:0,k=this._rowCtx({msPerPx:t,timelineWidth:i,isVerticalDrag:c,dragInfo:d}),A=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${n}px;"
        @dragover=${E=>this._onAssetDragOver(E)}
        @dragleave=${E=>this._onAssetDragLeave(E)}
        @drop=${E=>this._onAssetDrop(E)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:o})}
        <div class="tl-rows" style="min-width:${n}px;" @mousedown=${E=>this._onRowsDown(E)}>
          ${s.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${s.map(E=>ed(E,k))}
          ${h!=null?a`<div class="tl-drop-indicator" style="top:${h}px;"></div>`:""}
          ${A?a`<div class="tl-marquee" style="left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${se+o}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${se+this.snapGuideMs/t}px;"></div>`:""}
          ${x!=null?a`
            <div class="tl-drop-time" style="left:${x}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,g??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),i=this._timelineWidth(),o={ticks:Gc({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:i};return a`
      ${id({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(n=>M.canSplitLayer(n,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${n=>this._onWheel(n)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(o):this._renderLayers(o)}
      </div>
    `}});var od=({timeline:e,tool:t,safeGuide:i,selectedClipIds:s,drillInId:o,playheadMs:n,canvas:r,assets:c,marquee:d,guides:h,on:m})=>{let x=()=>{let I=e?.meta;if(!i||!I?.width||!I?.height)return"";let p=I.height/I.width,u,f;if(p>=.99&&p<=1.4){let y=(1-I.width/I.height)/2*100;u={top:y,bottom:y,left:6,right:6},f="square-safe"}else if(p>1.6)u={top:7,bottom:20,left:5,right:12},f="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${u.top}%;bottom:${u.bottom}%;left:${u.left}%;right:${u.right}%;">
        <span class="safe-label">${f}</span>
      </div>
    `},g=()=>{let I=d;if(!I||!e)return"";let p=e.meta,u=Math.min(I.startX,I.endX),f=Math.min(I.startY,I.endY),y=Math.abs(I.endX-I.startX),w=Math.abs(I.endY-I.startY);return a`
      <div class="marquee" style="left:${u/p.width*100}%;top:${f/p.height*100}%;width:${y/p.width*100}%;height:${w/p.height*100}%;"></div>
    `},k=()=>{if(!h?.length||!e)return"";let I=e.meta;return a`
      <div class="sel-overlay">
        ${h.map(p=>p.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${p.pos/I.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${p.pos/I.height*100}%;"></div>`)}
      </div>
    `},A=()=>{if(t!=="select"||!e)return"";let I=e.meta,p=r?.getContext?.("2d"),u=new Set(s||[]),f=[];for(let y of e.layers||[]){if(!y||y.hidden||u.has(y.id)||y.type==="audio"||y.type==="color-bg"||y.type==="group"||n<(y.start||0)||n>=(y.start||0)+(y.duration||0))continue;let w=He(y,I,p||null,c);if(!w)continue;(w.x+w.w<0||w.x>I.width||w.y+w.h<0||w.y>I.height)&&f.push({...w,id:y.id})}return f.length?a`
      <div class="sel-overlay">
        ${f.map(y=>a`
          <div class="offcanvas-box"
            style="left:${y.x/I.width*100}%;top:${y.y/I.height*100}%;width:${y.w/I.width*100}%;height:${y.h/I.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${w=>m.bodyDown(w,y.id)}></div>
        `)}
      </div>
    `:""},E=()=>{if(!s.length||!e)return"";let I=e.meta,p=r?.getContext?.("2d"),u=s.find(w=>Ss(e,w)?.type==="group");if(u&&!o){let v=(e.layers||[]).filter(R=>R.parentId===u).filter(R=>n>=(R.start||0)&&n<(R.start||0)+(R.duration||0)),b=It(v,I,p||null,c);if(!b)return"";let S=`${b.x/I.width*100}%`,O=`${b.y/I.height*100}%`,$=`${b.w/I.width*100}%`,P=`${b.h/I.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${S};top:${O};width:${$};height:${P};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${v.length}</div>
          </div>
        </div>
      `}let f=[];for(let w of s){let v=Ss(e,w);if(!v||v.type==="audio"||v.type==="color-bg"||v.type==="group"||n<v.start||n>=v.start+v.duration)continue;let b=He(v,I,p,c);b&&f.push({...b,id:w,locked:xe(e.layers||[],v)})}if(!f.length)return"";let y=f.length===1;return a`
      <div class="sel-overlay">
        ${f.map(w=>{let v=`${w.x/I.width*100}%`,b=`${w.y/I.height*100}%`,S=`${w.w/I.width*100}%`,O=`${w.h/I.height*100}%`,$=w.rotation?`transform:rotate(${w.rotation}deg);`:"";return a`
            <div class="sel-box ${w.locked?"is-locked":""}" style="left:${v};top:${b};width:${S};height:${O};${$}"
              @mousedown=${P=>m.bodyDown(P,w.id)}>
              <div class="sel-badge">${Math.round(w.w)}×${Math.round(w.h)}${w.locked?" \xB7 Locked":""}</div>
              ${y&&!w.locked?a`
                <div class="sel-handle sel-handle-tl" @mousedown=${P=>m.handleDown(P,"tl",w.id)}></div>
                <div class="sel-handle sel-handle-tr" @mousedown=${P=>m.handleDown(P,"tr",w.id)}></div>
                <div class="sel-handle sel-handle-bl" @mousedown=${P=>m.handleDown(P,"bl",w.id)}></div>
                <div class="sel-handle sel-handle-br" @mousedown=${P=>m.handleDown(P,"br",w.id)}></div>
                <div class="sel-rot" @mousedown=${P=>m.handleDown(P,"rotate",w.id)}>
                  <lc-icon name="rotate-cw" size="10"></lc-icon>
                </div>
              `:""}
            </div>
          `})}
      </div>
    `};return[x(),E(),A(),g(),k()]};var Lm=new Set(["done","error","cancelled"]),nd=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",rd=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),ad=e=>!!e&&!Lm.has(e.stage);var Fm=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],jo=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,yt=(e,t,i)=>a`
  <button class="export-action" @click=${i}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,Oo=e=>e.map(t=>({value:t.id,label:t.label})),Vm=({meta:e,renderProgress:t,renderScaleId:i,renderFps:s,renderSpeed:o,renderNoAudio:n})=>{let r=M,c=rd(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${Oo(Is(e||void 0))} .value=${i}
        @change=${d=>{r.renderScaleId=String(d.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${Oo(hr(e||void 0))} .value=${s}
        @change=${d=>{r.renderFps=String(d.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${Fm} .value=${o}
        @change=${d=>{r.renderSpeed=String(d.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${n}
        @change=${d=>{r.renderNoAudio=!!d.detail.checked}}></lc-switch>
    </div>
    ${ad(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${nd(t)}</div>
    ${c!=null?a`<lc-progress-bar size="sm" value=${c} max="100"></lc-progress-bar>`:""}
  `},Bm=({project:e,pages:t,exportScaleId:i})=>{let s=M,o=e?.kind||"video";return o==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${Oo(Is(t[0]?.meta))} .value=${i}
          @change=${n=>{s.exportScaleId=String(n.detail.value)}}></lc-select>
      </div>
      ${yt("download","Download slides",()=>s.downloadEachCarousel())}
      ${yt("file-archive","Download .zip",()=>s.downloadCarousel())}
    `:o==="image"?yt("image-down","Export image\u2026",()=>s.openModal("image-export")):a`
    ${yt("image-down","Export frame (PNG)",()=>s.exportPng())}
    ${yt("file-output","Export .otio",()=>s.exportOtio())}
    ${yt("monitor-dot","Record screen\u2026",()=>s.openModal("recorder"))}
  `},Nm=({slug:e,renders:t,renderThumbs:i})=>{let s=M;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
    <div class="flex flex-col gap-1.5">
      ${t.map(o=>a`
        <div class="render-row">
          <div class="render-thumb ${o.kind==="png"?"is-png":"is-mp4"}"
            style=${i[o.id]?`background-image:url(${i[o.id]});background-size:cover;background-position:center;`:""}>
            ${i[o.id]?"":a`<lc-icon name=${o.kind==="png"?"image":"film"} size="16"></lc-icon>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold">${o.kind==="png"?"PNG":"MP4"} · ${o.width}×${o.height}</div>
            <div class="text-muted font-mono text-2xs truncate">${o.id}</div>
          </div>
          <div class="flex-none text-right">
            <div class="text-2xs text-muted">${Math.round((o.size||0)/1024)} KB</div>
            <div class="flex gap-0.5 mt-0.5">
              <button class="row-action" title="Create post from this render" @click=${()=>s.createPostFromRender(o)}>
                <lc-icon name="send" size="11"></lc-icon>
              </button>
              <button class="row-action" title="Download" @click=${()=>s.downloadRender(o)}>
                <lc-icon name="download" size="11"></lc-icon>
              </button>
              ${o.hasCover?a`
                <button class="row-action" title="Download cover.jpg (upload as the IG cover)"
                  @click=${()=>s.downloadUri(Vn(e,o.id,"cover.jpg"),`${e}-${o.id}-cover.jpg`)}>
                  <lc-icon name="camera" size="11"></lc-icon>
                </button>
              `:""}
              <button class="row-action" title="Delete render" @click=${()=>s.deleteRender(o.id)}>
                <lc-icon name="trash-2" size="11"></lc-icon>
              </button>
            </div>
          </div>
        </div>
      `)}
    </div>
  `},ld=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?jo("Render",Vm(e)):""}
        ${jo(t==="video"?"More":"Export",Bm(e))}
        ${jo(e.renders.length?`History \xB7 ${e.renders.length}`:"History",Nm(e))}
      </div>
    </lc-popover>
  `};var cd=({canUndo:e,canRedo:t,undoLabel:i,redoLabel:s})=>{let o=M;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${i}`:"Undo"} tooltipPosition="bottom" @click=${()=>o.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${s}`:"Redo"} tooltipPosition="bottom" @click=${()=>o.redo()}></lc-button>
  `},qm=e=>{let t=M,{template:i,saveLabel:s}=e;return a`
    <header class="project-header is-template" data-template-header>
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>t.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${i.name} .onSave=${o=>t.renameTemplateDoc(o)}></lc-editable>
      </div>
      <lc-tag size="xs" variant="primary">${i.kindName} template</lc-tag>
      <div class="save-state" data-save-state>${s?a`<span class="save-dot ${s.startsWith("Saved")?"is-saved":""}"></span>${s}`:""}</div>
      <div class="flex-1 min-w-0"></div>
      ${i.outputs.length>1?a`
        <lc-segmented size="sm" data-template-outputs .options=${i.outputs.map(o=>({value:o.name,label:o.label}))} value=${i.output}
          @change=${o=>t.openTemplateOutput(o.detail.value)}></lc-segmented>
      `:""}
      <lc-switch size="sm" label="Sample" data-template-preview ?checked=${e.templatePreviewOn}
        @change=${o=>t.setTemplatePreview(o.detail.checked)}></lc-switch>
      <div class="header-divider"></div>
      ${cd(e)}
    </header>
  `},dd=e=>{let{project:t,slug:i,template:s,saveLabel:o,canUndo:n,canRedo:r,undoLabel:c,redoLabel:d,exporting:h,exportIndex:m,exportTotal:x,exportPct:g,exportPanel:k,on:A}=e;if(s)return qm({...e,template:s});let E=M,I=[{label:"Rename",icon:"pencil",onClick:()=>A.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>E.duplicateProject()},...F.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>E.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>E.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>E.deleteProject()}],p=h?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${m}/${x}${g?` \xB7 ${g}%`:""}</div>`:a`<div class="save-state" data-save-state>${o?a`<span class="save-dot ${o.startsWith("Saved")?"is-saved":""}"></span>${o}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>E.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||i} .onSave=${u=>E.commitRename(u)}></lc-editable>
      </div>
      ${p}
      <div class="flex-1 min-w-0"></div>
      ${cd({canUndo:n,canRedo:r,undoLabel:c,redoLabel:d})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>E.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${u=>A.query("#pv-export-panel")?.toggle(u.currentTarget)}>Export</lc-button>
        ${ld(k)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${u=>A.query("#pv-overflow-menu")?.toggle(u.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${I}></lc-dropdown>
      </div>
    </header>
  `};var pd=({tool:e,browserCollapsed:t,selectionLabel:i})=>{let s=M;return a`
    <div class="toolbar">
      <button class="tool-button" data-browser-toggle
        title=${t?"Show browser":"Hide browser"}
        @click=${()=>{s.browserCollapsed=!t}}>
        <lc-icon name=${t?"panel-left-open":"panel-left-close"} size="15"></lc-icon>
      </button>
      <div class="toolbar-divider"></div>
      <button class="tool-button ${e==="select"?"is-active":""}" title="Select" @click=${()=>{s.tool="select"}}>
        <lc-icon name="mouse-pointer-2" size="15"></lc-icon>
      </button>
      <button class="tool-button" title="Insert" data-insert-open @click=${()=>s.openInsertBrowser(s.insertTab)}>
        <lc-icon name="plus" size="15"></lc-icon>
      </button>
      <div class="toolbar-spacer"></div>
      ${i?a`<span class="toolbar-selection">${i}</span>`:""}
    </div>
  `};var ud=({meta:e,project:t,playing:i,loop:s,playheadMs:o,editingDuration:n,zoomLabel:r,safeGuide:c,on:d})=>{let h=M,m=(t?.kind||"video")==="video";return a`
    <div class="transport">
      ${m?a`
        <button class="play-button ${i?"is-playing":""}"
          title=${i?"Pause (Space)":"Play (Space)"}
          @click=${()=>h.togglePlay()}>
          <lc-icon name=${i?"pause":"play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${s?"is-on":""}"
          title=${s?"Loop on":"Loop off"}
          @click=${()=>h.loop=!s}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        <span class="timecode">
          <span class="text-primary">${di(o)}</span><span class="text-muted"> / </span>${n?a`
            <input type="number" min="1" step="0.1"
              class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
              .value=${(e.duration/1e3).toFixed(1)}
              @keydown=${x=>{x.key==="Enter"&&h.commitDuration(x.target.value),x.key==="Escape"&&(h.editingDuration=!1)}}
              @blur=${x=>h.commitDuration(x.target.value)} />
          `:a`
            <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
              @click=${()=>h.editingDuration=!0}>${di(e.duration)}</span>
          `}
        </span>
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>h.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${t?.coverMs!=null?"is-on":""}"
          title=${t?.coverMs!=null?`Cover frame: ${di(t.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>h.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      `:""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${()=>d.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${()=>d.zoomFit()}>
          <span class="zoom-label">${r}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>d.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${c?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{h.safeGuide=!c}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var md=({saving:e,dirty:t,savedAt:i,now:s=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!i)return"";let o=Math.max(0,s-i);return o<1e4?"Saved just now":o<6e4?`Saved ${Math.floor(o/1e3)} s ago`:o<36e5?`Saved ${Math.floor(o/6e4)} min ago`:o<864e5?`Saved ${Math.floor(o/36e5)} h ago`:"Saved earlier"};var hd=({getTimeline:e,getAssets:t,getPlayheadMs:i,getSelectedIds:s,getTool:o,getDrillInId:n,getCanvas:r,$requestUpdate:c})=>{let d=null,h=null,m=[],x=()=>h,g=()=>m,k=(v,b,S,O,$,P)=>{let R=S.width,j=S.height,L=[v.x,v.x+v.w/2,v.x+v.w],q=[v.y,v.y+v.h/2,v.y+v.h],U=[0,R/2,R],N=[0,j/2,j],B=i();for(let ne of b.layers||[]){if(!ne||$.has(ne.id)||ne.hidden||ne.type==="color-bg"||ne.type==="audio"||ne.type==="group"||B<(ne.start||0)||B>=(ne.start||0)+(ne.duration||0))continue;let ie=He(ne,S,O,t());ie&&(U.push(ie.x,ie.x+ie.w/2,ie.x+ie.w),N.push(ie.y,ie.y+ie.h/2,ie.y+ie.h))}let K=(ne,ie)=>{let ye=null;for(let Oe of ne)for(let kt of ie){let _t=Math.abs(Oe-kt);_t<=P&&(!ye||_t<ye.d)&&(ye={d:_t,delta:kt-Oe,pos:kt})}return ye},W=K(L,U),Y=K(q,N),oe=[];return W&&oe.push({axis:"x",pos:W.pos}),Y&&oe.push({axis:"y",pos:Y.pos}),{dx:W?W.delta:0,dy:Y?Y.delta:0,guides:oe}},A=v=>{let b=M,S=e();if(o()!=="select"||!S)return;let O=r();if(!O)return;let $=O.getBoundingClientRect();if($.width===0||$.height===0)return;let P=S.meta,R={x:(v.clientX-$.left)*(P.width/$.width),y:(v.clientY-$.top)*(P.height/$.height)},j=O.getContext("2d"),L=i(),q=ai(S,j,t(),R,L),U=v.shiftKey||v.metaKey||v.ctrlKey,N=s(),B=U?null:N.find(K=>Be(S,K)?.type==="group"&&E(S,K,R,j));if(B){I(v,B,q?.parentId===B?q.id:"");return}if(q){if(U){b.selectClip(q.id,"toggle");return}let K=q.parentId&&N.includes(q.parentId);if(q.parentId&&!K){b.selectClip(q.parentId),I(v,q.parentId,"");return}b.setDrillInId(""),b.selectClip(q.id),I(v,q.id,"");return}h={startX:R.x,startY:R.y,endX:R.x,endY:R.y,modKey:v.shiftKey||v.metaKey||v.ctrlKey},c()},E=(v,b,S,O)=>{let $=i(),P=(v.layers||[]).filter(j=>j.parentId===b&&!j.hidden&&$>=(j.start||0)&&$<(j.start||0)+(j.duration||0)),R=It(P,v.meta,O,t());return!!R&&S.x>=R.x&&S.x<=R.x+R.w&&S.y>=R.y&&S.y<=R.y+R.h},I=(v,b,S)=>{let O=M,$=e();if(o()!=="select"||!$)return;v.preventDefault(),v.stopPropagation();let P=$.layers||[],R=s().slice();R.includes(b)||(O.selectClip(b),R=[b]),R=O.expandedSelectionIds(R,P).filter(L=>!xe(P,Be($,L)));let j=R.map(L=>{let q=Be($,L);return q?.box?{id:L,box:{...q.box}}:null}).filter(Boolean);!j.length&&!S||(O.beginUndoBatch("Move on canvas"),d={type:"body",startX:v.clientX,startY:v.clientY,snapshot:j,drillTo:S,moved:!1})};return{onCanvasDown:A,onBodyDown:(v,b)=>I(v,b,""),onHandleDown:(v,b,S)=>{let O=e();if(O&&xe(O.layers||[],Be(O,S))||!O)return;v.preventDefault(),v.stopPropagation();let $=Be(O,S);if(!$)return;let R=r()?.getContext?.("2d"),j=He($,O.meta,R,t());j&&(M.beginUndoBatch(b==="rotate"?"Rotate on canvas":"Resize on canvas"),d={type:b==="rotate"?"rotate":"scale",handle:b,clipId:S,startX:v.clientX,startY:v.clientY,centerX:j.x+j.w/2,centerY:j.y+j.h/2,origRotation:$.rotation||0,origScale:typeof $.scale=="number"?$.scale:1,origBox:{...$.box||{}},origFontSize:Number($.fontSize)||64,origDiag:Math.max(20,Math.hypot(j.w,j.h))})},onMove:v=>{let b=M,S=e();if(!S)return;let O=r();if(!O)return;let $=O.getBoundingClientRect();if($.width===0)return;let P=S.meta,R=P.width/$.width,j=P.height/$.height;if(h){h={...h,endX:(v.clientX-$.left)*R,endY:(v.clientY-$.top)*j},c();return}if(d){if(d.type==="body"){if(!d.moved&&Math.hypot(v.clientX-d.startX,v.clientY-d.startY)<3)return;d.moved=!0;let L=(v.clientX-d.startX)*R,q=(v.clientY-d.startY)*j,U=0,N=0;if(m=[],d.snapshot.length&&!v.altKey){let B=O.getContext("2d"),K=d.snapshot.flatMap(Y=>{let oe=Be(S,Y.id);if(!oe?.box)return[];let ne=Y.box.x,ie=Y.box.y;return[{...oe,box:{...Y.box,x:(ne??.5)+L/P.width,y:(ie??.5)+q/P.height}}]}),W=It(K,P,B,t());if(W){let Y=k(W,S,P,B,new Set(d.snapshot.map(oe=>oe.id)),6*R);U=Y.dx,N=Y.dy,m=Y.guides}}for(let B of d.snapshot){let K=B.box.x,W=B.box.y,Y=(K??.5)+(L+U)/P.width,oe=(W??.5)+(q+N)/P.height;b.updateClip(B.id,{box:{...B.box,x:Y,y:oe}})}c();return}if(d.type==="scale"){let L=(v.clientX-$.left)*R,q=(v.clientY-$.top)*j,U=Math.hypot(L-d.centerX,q-d.centerY)*2,N=Math.max(.05,U/d.origDiag),B=Be(S,d.clipId);if(!B)return;if(B.type==="shape"){let K=d.origBox.w,W=d.origBox.h,Y=Math.max(10/P.width,(K??.2)*N),oe=Math.max(10/P.height,(W??.2)*N);b.updateClip(B.id,{box:{...d.origBox,w:Y,h:oe}})}else if(B.type==="image"||B.type==="video"){let K=Math.max(.1,d.origScale*N);b.updateClip(B.id,{scale:K})}else if(B.type==="text"||B.type==="captions"){let K=Math.max(8,Math.round(d.origFontSize*N));b.updateClip(B.id,{fontSize:K})}else{let K=Math.max(.1,d.origScale*N);b.updateClip(B.id,{scale:K})}c();return}if(d.type==="rotate"){let L=(v.clientX-$.left)*R,q=(v.clientY-$.top)*j,U=(d.startX-$.left)*R,N=(d.startY-$.top)*j,B=Math.atan2(N-d.centerY,U-d.centerX),K=Math.atan2(q-d.centerY,L-d.centerX),W=d.origRotation+(K-B)*180/Math.PI;v.shiftKey&&(W=Math.round(W/15)*15),W=W%360,W>180&&(W-=360),W<-180&&(W+=360),b.updateClip(d.clipId,{rotation:Math.round(W)}),c()}}},onUp:()=>{let v=M;if(d){let b=d.type==="body"&&!d.moved?d.drillTo:"";d=null,m=[],v.scheduleSave(),v.commitUndoBatch(),b&&(v.setDrillInId(b),v.selectClip(b)),c();return}if(h){let b=h;h=null;let S=Math.min(b.startX,b.endX),O=Math.min(b.startY,b.endY),$=Math.max(b.startX,b.endX),P=Math.max(b.startY,b.endY),R=$-S,j=P-O;if(R<4&&j<4){b.modKey||v.selectClip(""),c();return}let L=e(),U=r()?.getContext?.("2d"),N=L.meta,B=i(),K=[];for(let W of L.layers||[]){if(W.hidden||xe(L.layers||[],W)||W.type==="color-bg"||W.type==="audio"||W.type==="group"||B<W.start||B>=W.start+W.duration)continue;let Y=He(W,N,U,t());Y&&Y.x<$&&Y.x+Y.w>S&&Y.y<P&&Y.y+Y.h>O&&K.push(W.id)}v.selectClips(K,b.modKey?"append":"set"),c()}},cancel:()=>{d=null,h=null,m=[]},marqueeState:x,alignGuides:g}};var fd=C({tag:"studio-project-view",mixins:[Ki("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:l.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:l.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),assetsReady:l.boolean({defaultValue:!1,sync:"studioDoc"}),assets:l.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:l.array({defaultValue:[],sync:"studioDoc"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),playing:l.boolean({defaultValue:!1,sync:"studioDoc"}),loop:l.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:l.string({defaultValue:"",sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),exporting:l.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:l.number({defaultValue:0,sync:"studioDoc"}),exportTotal:l.number({defaultValue:0,sync:"studioDoc"}),exportPct:l.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:l.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:l.number({defaultValue:0,sync:"studioDoc"}),renderProgress:l.object({defaultValue:null,sync:"studioDoc"}),renders:l.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:l.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:l.string({defaultValue:"project",sync:"studioDoc"}),renderFps:l.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:l.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:l.boolean({defaultValue:!1,sync:"studioDoc"}),modal:l.string({defaultValue:"",sync:"studioDoc"}),modalPayload:l.object({defaultValue:{},sync:"studioDoc"}),tool:l.string({defaultValue:"select",sync:"studioDoc"}),zoom:l.number({defaultValue:0,sync:"studioDoc"}),safeGuide:l.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:l.boolean({defaultValue:!1,sync:"studioDoc"}),saving:l.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:l.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),canUndo:l.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:l.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:l.string({defaultValue:"",sync:"studioDoc"}),redoLabel:l.string({defaultValue:"",sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),now:0,_clock:l.number({reactive:!1,defaultValue:0}),_canvasCtl:l.object({reactive:!1,defaultValue:null}),_io:l.object({reactive:!1,defaultValue:null})},async connected(){let e=M;this._canvasCtl=hd({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=s=>this._canvasCtl.onMove(s),i=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",i),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",i)]),this._io=new IntersectionObserver(s=>{s[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview())]),!!(await nt()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?et(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let i=e.currentTarget.closest(".project-view-root");if(i===null)return;let s=`phone-${t}`,o=i.classList.contains(s);i.classList.toggle(s,!o)},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return M.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await M.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel()},_drawPreview(){let e=M;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),i=e.resolvedTimeline();!t||!i||(t.width=i.meta.width,t.height=i.meta.height,Wn(t.getContext("2d"),i,e.playheadNow(),e.assets))},_onAssetDragOver(e){bi(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=vi(e.dataTransfer);t&&(e.preventDefault(),M.dropAssets(t))},_onRecorded(e){return M.addRecording(e.detail||{})},_onImageExport(e){return M.exportImage(e.detail||{})},_onKey(e){let t=M,i=e.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let s=e.metaKey||e.ctrlKey;if(s&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(s&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!s&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let i=48,s=Math.max(0,e.clientWidth-i),o=Math.max(0,e.clientHeight-i);return s===0||o===0?1:Math.min(s/t.width,o/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,i){this._canvasCtl.onHandleDown(e,t,i)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=M,i=this.timeline,s=this.querySelector("canvas");if(!i||!s)return;let o=s.getBoundingClientRect();if(!o.width||!o.height)return;let n=i.meta,r={x:(e.clientX-o.left)*(n.width/o.width),y:(e.clientY-o.top)*(n.height/o.height)},c=ai(i,s.getContext("2d"),t.assets,r,t.playheadNow());c&&(e.preventDefault(),t.selectClip(c.id),Xe(c,{x:e.clientX,y:e.clientY},{onRename:async d=>{let h=await J.prompt("Rename layer",{value:d.name||""});h!=null&&t.updateClip(d.id,{name:h.trim()||null})}}))},render(){let e=M;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:i}=t,s=fr(i.width,i.height),o=this.project?.kind||"video",n=o==="carousel",r=o==="image",c=r||n,d=this.zoom>0,h=d?`width:${i.width*this.zoom}px;height:${i.height*this.zoom}px;`:`aspect-ratio:${i.width}/${i.height};`;return a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${dd({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:md({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:i,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:m=>this.querySelector(m)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${pd({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?Fe(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${d?"is-zoomed":""}"
                @mousedown=${m=>this._onCanvasDown(m)}
                @contextmenu=${m=>this._onCanvasContextMenu(m)}
                @dragover=${m=>this._onAssetDragOver(m)}
                @drop=${m=>this._onAssetDrop(m)}>
                <div class="canvas-frame" style=${h}>
                  <canvas style="background:${i.background||"#000"};"></canvas>
                  ${od({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(m,x)=>this._onBodyDown(m,x),handleDown:(m,x,g)=>this._onHandleDown(m,x,g)}})}
                  <div class="canvas-badge">
                    <span class="text-primary">●</span> ${i.width}×${i.height} · ${s} · ${this._zoomLabel()}
                  </div>
                </div>
              </div>
              ${n?a`
                <studio-carousel-filmstrip
                  .pages=${this.pages}
                  .activePage=${this.activePage}
                  .slug=${this._slug()}
                  @select=${m=>e.selectPage(m.detail.idx)}
                  @add=${()=>e.carouselPageOp({type:"add"})}
                  @duplicate=${m=>e.carouselPageOp({type:"duplicate",idx:m.detail.idx})}
                  @remove=${m=>e.carouselPageOp({type:"remove",idx:m.detail.idx})}
                  @move=${m=>e.carouselPageOp({type:"move",from:m.detail.from,to:m.detail.to})}
                  @design=${m=>e.openDesignSwap(m.detail.idx)}>
                </studio-carousel-filmstrip>
              `:""}
              ${ud({meta:i,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
            </div>
            <studio-inspector class="editor-inspector"></studio-inspector>
          </div>
          <div slot="secondary" class="editor-bottom">
            ${c?a`
              <studio-layer-panel
                .timeline=${this.timeline}
                .selectedClipIds=${this.selectedClipIds}
                class="layer-panel">
              </studio-layer-panel>
            `:a`
              <studio-timeline-view
                .timeline=${this.timeline}
                .selectedClipIds=${this.selectedClipIds}
                .playheadMs=${this.playheadMs}
                class="timeline-panel">
              </studio-timeline-view>
            `}
          </div>
        </lc-split-pane>

        ${r?"":a`
          <studio-screen-recorder
            ?open=${this.modal==="recorder"}
            @recorded=${m=>this._onRecorded(m)}
            @close=${()=>e.closeModal()}>
          </studio-screen-recorder>
        `}

        ${r?a`
          <studio-image-export-modal
            ?open=${this.modal==="image-export"}
            .meta=${i}
            @export=${m=>this._onImageExport(m)}
            @close=${()=>e.closeModal()}>
          </studio-image-export-modal>
        `:""}

        <studio-snippet-fill-modal
          ?open=${this.modal==="snippet-fill"}
          .snippetId=${String(this.modalPayload.snippetId||"")}
          @insert=${m=>{e.applySnippet(m.detail.snippetId,void 0,m.detail.inputs)}}
          @close=${()=>e.closeModal()}>
        </studio-snippet-fill-modal>

        <studio-save-snippet-modal
          ?open=${this.modal==="save-snippet"}
          .groupId=${String(this.modalPayload.groupId||"")}
          .timeline=${this.timeline}
          .slug=${this._slug()}
          @close=${()=>e.closeModal()}>
        </studio-save-snippet-modal>

        ${this.project?.templateKind?a`
          <studio-template-swap-modal
            ?open=${this.modal==="template-swap"}
            .slug=${this._slug()}
            .project=${this.project}
            @close=${()=>e.closeModal()}>
          </studio-template-swap-modal>
        `:""}

        ${n?a`
          <studio-design-swap-modal
            ?open=${this.modal==="design-swap"}
            .slug=${this._slug()}
            .page=${this.pages[Number(this.modalPayload.idx)||0]||null}
            .pageIdx=${Number(this.modalPayload.idx)||0}
            @apply=${m=>e.applyPageDesign(m.detail.idx,m.detail.templateId,m.detail.inputs)}
            @close=${()=>e.closeModal()}>
          </studio-design-swap-modal>
        `:""}
      </div>
    `}});V("lc-badge",sa);V("lc-container",oa);V("lc-divider",na);V("lc-draggable",ra);V("lc-droparea",aa);V("lc-flex",la);V("lc-icon",ga);V("lc-card",ba);V("lc-color-picker",ya);V("lc-dropdown",ka);V("lc-empty-state",Sa);V("lc-join",Ta);V("lc-label",Ca);V("lc-form",Va);V("lc-input",Ba);V("lc-list-row",Na);V("lc-media-card",qa);V("lc-modal",Ua);V("lc-number-input",Ha);V("lc-popover",Wa);V("lc-progress-bar",Ka);V("lc-segmented",Ya);V("lc-sidebar-section",Ga);V("lc-slider",Xa);V("lc-split-pane",Qa);V("lc-switch",Za);V("lc-tabs",el);V("lc-tag",tl);V("lc-select",il);V("lc-textarea",sl);V("lc-tile",ol);V("lc-toolbar",nl);V("lc-tooltip",rl);V("lc-link",ll);V("lc-button",cl);V("lc-editable",dl);V("lc-tree",pl);V("lc-tree-item",ul);V("studio-captions-panel",yl);V("studio-carousel-filmstrip",xl);V("studio-design-swap-modal",Ml);V("studio-filter-strip",Il);V("studio-filter-stack",Pl);V("studio-font-picker",Al);V("studio-image-export-modal",Rl);V("studio-insert-browser",Wl);V("studio-layer-panel",Ql);V("studio-projects-view",ec);V("studio-props-editor",pc);V("studio-save-snippet-modal",uc);V("studio-screen-recorder",mc);V("studio-snippet-fill-modal",hc);V("studio-template-fill-strip",fc);V("studio-inspector",Rc);V("studio-template-swap-modal",Dc);V("studio-templates-view",Lc);V("studio-tl-filmstrip",Hc);V("studio-timeline-view",sd);V("studio-project-view",fd);Oa(e=>e==="lc-accordion"?import("./accordion-QKU6HPIU.js").then(t=>V("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-CNUXU6ZH.js").then(t=>V("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-FKIVEI3J.js").then(t=>V("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-DEP6WLMB.js").then(t=>V("lc-week-hours",t.default)):Promise.resolve());var gd={"/":{name:"video-projects",title:"Video",view:"video-projects-page"},"/project/:slug":{name:"video-project",title:"Video",view:"video-project-page"},"/templates":{name:"video-templates",title:"Video",view:"video-templates-page"}};var Um=()=>{let e=document.getElementById("video-dialogs");return e===null&&(e=document.createElement("div"),e.id="video-dialogs",document.body.append(e)),e},bd=()=>{let e=_s.value,t=Um();if(e===null){t.replaceChildren();return}let i=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${i?"Confirm":"Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${i?"":'<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${i&&e.danger?"danger":"primary"}">${i?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let s=t.querySelector(".video-dialog-text");s!==null&&(s.textContent=e.text);let o=t.querySelector(".video-dialog-input");o!==null&&e.kind==="prompt"&&(o.value=e.value,o.placeholder=e.placeholder);let n=t.querySelector("lc-modal");n!==null&&(n.open=!0);let r=()=>{i?J.settle(!0):J.settle(o===null?e.value:o.value)},c=()=>J.settle(i?!1:null);t.querySelector(".video-dialog-cancel")?.addEventListener("click",c),t.querySelector(".video-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",c),o!==null&&o.addEventListener("keydown",d=>{d.key==="Enter"&&r()}),o?.focus()},vd=!1,yd=()=>{vd||(vd=!0,_s.subscribe(bd),bd())};yd();var zo=class extends te{render(){let t=$n.value,i=t?.name==="video-project",s=t?.name==="video-templates";return a`
      <main class="video-app ${i?"editing":"browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${()=>Gt("/")}>Video</button>
          <span class="video-spacer"></span>
          ${i?a`<button class="video-link" @click=${()=>this._pick()}>Pick media</button>`:""}
          <button class="video-link ${s?"on":""}" @click=${()=>Gt("/templates")}>Templates</button>
          <button class="video-link ${Hm(t)?"on":""}" @click=${()=>Gt("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
        <video-screen-recorder></video-screen-recorder>
      </main>
    `}async _pick(){let t=await Zr();if(t.length===0){J.message("No media picked.",{kind:"info"});return}for(let i of t)await M.insertItem({id:`asset:${i.uri}`,kind:"asset",label:i.name,icon:"image",category:i.kind,asset:{uri:i.uri,kind:i.kind,ext:i.ext}})}};function Hm(e){return e?.name==="video-projects"}te.register("app-root",zo);var Lo=class extends te.props({slug:l.string({defaultValue:""})}){render(){return a`<div class="video-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};te.register("video-project-page",Lo);var Fo=class extends te{render(){return a`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`}};te.register("video-projects-page",Fo);var Wm=[{value:"none",label:"No sound"},{value:"mic",label:"Microphone"},{value:"system",label:"System"}],Km=e=>{let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Vo=class extends te{render(){if(!X.open.value)return a``;let t=X.state.value,i=t?.state==="recording",s=X.unavailable.value,o=X.error.value,n=X.busy.value,r=t?.seconds??0;return a`
      <lc-modal size="md" ?open=${!0}
        .closeOnBackdropClick=${!i}
        .closeOnEscape=${!i}
        @modal-close=${()=>{i||Us()}}>
        <div slot="header" class="video-recorder-title">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Record screen
        </div>

        <div class="video-recorder-body">
          ${s!==""?a`<p class="video-recorder-note">${s}</p>`:a`
              <lc-segmented size="sm" .options=${Wm} .value=${X.audio.value} ?disabled=${i||n}
                @change=${c=>{X.audio.value=c.detail.value}}></lc-segmented>
              <p class="video-recorder-elapsed">${i?`Recording \xB7 ${Km(r)}`:"Ready"}</p>
            `}
          ${o!==""?a`<p class="video-recorder-error">${o}</p>`:""}
        </div>

        <div slot="footer" class="video-recorder-actions">
          ${i?a`
              <lc-button class="video-recorder-stop" danger size="sm" ?disabled=${n}
                @click=${()=>Jr()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop
              </lc-button>
            `:a`
              <lc-button class="video-recorder-cancel" ghost size="sm" @click=${()=>Us()}>Cancel</lc-button>
              <lc-button class="video-recorder-start" primary size="sm" ?disabled=${s!==""||n}
                @click=${()=>Qr()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start
              </lc-button>
            `}
        </div>
      </lc-modal>
    `}};te.register("video-screen-recorder",Vo);var Bo=class extends te{render(){return a`<div class="video-page"><studio-templates-view></studio-templates-view></div>`}};te.register("video-templates-page",Bo);var Ym={app:ta,models:[],seeds:[],controllers:[{name:"studio",controller:F},{name:"studioDoc",controller:M}],routes:gd,views:["app-root","dialogs","project-page","projects-page","screen-recorder","templates-page"]},xd=Ym;var Gm=(e,t,i,s)=>import("./indexeddb-GSOPJFP3.js").then(async o=>{Sn("indexeddb")||kn("indexeddb",o.default);let n=_n("indexeddb",{name:e,appStore:t,version:1,models:i,isDefaultAdapter:s});return await n.init(),n}),rs=class extends En{name="indexeddb";open(t,i,s,o,n){return Gm(s.length>0?s:n?t.name:t.name+":"+i,i,o,n)}};var No="MODEL:GET",qo="MODEL:QUERY",Uo="MODEL:COUNT",Ho="MODEL:EXISTS",Wo="MODEL:FACETS",Ko="MODEL:ADD",Yo="MODEL:ADD_MANY",Go="MODEL:EDIT",Xo="MODEL:REMOVE",Qo="MODEL:REMOVE_MANY";var Xm="abcdefghijklmnopqrstuvwxyz0123456789",wd=()=>{let e="";for(let t=0;t<15;t++)e+=Xm[Math.floor(Math.random()*36)];return e},$d=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},Qm=$d,kd=wd,Jo=(e={})=>{Qm=e.request??$d,kd=e.makeId??wd};var Zo=()=>kd();var ve=e=>{let t={};for(let[i,s]of e)t[i]=s;return t},as=(e,t)=>{let i=new Map;return Zt(e,(s,o)=>{o.relationship&&i.set(s,o)}),i.size===0?t:ve(Object.entries(t).flatMap(([s,o])=>{let n=i.get(s);return n===void 0?[[s,o]]:n.belongs?o===void 0?[[s,o]]:[[s,n.relationship==="belongs_many"&&Array.isArray(o)?o.map(Le):Le(o)]]:[]}))},Jm=(e,t)=>{let i=[];return Zt(e,(s,o)=>{if(t[s]!==void 0||o.defaultValue===void 0||o.relationship&&!o.belongs)return;let n=o.defaultValue;i.push([s,typeof n=="function"?n():n&&typeof n=="object"?structuredClone(n):n])}),i.length===0?t:ve([...Object.entries(t),...i])},_d=(e,t)=>{let i=new Set;return Zt(e,(s,o)=>{o.immutable&&s!=="id"&&i.add(s)}),i.size===0?t:ve(Object.entries(t).filter(([s])=>!i.has(s)))},Zm=e=>(e?Jt(e,"id"):void 0)?.$type==="number",Sd=(e,t,i=null)=>t.id!==void 0&&t.id!==null?t:i!==null?ve([...Object.entries(t),["id",i()]]):Zm(e)?t:ve([...Object.entries(t),["id",Zo()]]),Td=(e,t,i)=>{let s=t in e?e[t]:void 0,o=Jm(s,as(s,i)),{valid:n,errors:r}=ti(e,t,o,{operation:"add"});if(!n)throw new ei(t,r);return o},Cd=(e,t,i,s,o)=>{let n=t in e?e[t]:void 0,r=as(n,ve([...Object.entries(i),...Object.entries(s),["id",o]])),{valid:c,errors:d}=ti(e,t,r,{operation:"edit"});if(!c)throw new ei(t,d);return r};var Md=null;var eh=e=>typeof e=="string"&&e.startsWith("data:"),th=e=>{let[t="",i=""]=e.split(","),s=t.match(/:(.*?);/)?.[1]||"application/octet-stream",o=atob(i),n=new Uint8Array(o.length);for(let r=0;r<o.length;r++)n[r]=o.charCodeAt(r);return new Blob([n],{type:s})},Ed=async(e,t,i)=>{let s=eh(t)?th(t):t;return s instanceof Blob?(await e.upload(s,i)).url:t},ih=(e,t,i)=>new Promise((s,o)=>{let n=[...t],r=t.length;r===0&&s(n),t.forEach((c,d)=>{Ed(e,c,i).then(h=>{n[d]=h,r-=1,r===0&&s(n)},o)})}),en=async(e,t,i)=>{if(!Md||!e)return i;let s=Md,o=[];for(let n of Object.keys(e)){if(n.startsWith("$"))continue;let r=Jt(e,n).fieldType,c=i[n];r==="file"?o.push([n,await Ed(s,c,{field:n,model:t})]):r==="files"&&Array.isArray(c)&&o.push([n,await ih(s,c,{field:n,model:t})])}return ve([...Object.entries(i),...o])};async function tn(e,t,i,s,o){if(o.length===0)return s;let n=Me(t,i);if(!n)return ze.emit({type:"model_not_found",model:i}),s;let r=[];for(let c of o){let d=ws(n,c);if(!d){ze.emit({type:"relationship_not_found",model:i,relationship:c});continue}if(!d.relationship){ze.emit({type:"not_a_relationship",model:i,field:c});continue}try{r.push([c,await oh(e,t,i,s,c,d)])}catch(h){Qt.emit({type:"relationship_load_failed",model:i,relationship:c,error:h}),r.push([c,d.many?[]:null])}}return ve([...Object.entries(s),...r])}async function Id(e,t,i,s,o){if(!o||o.length===0||!s||s.length===0)return s;let n=Me(t,i);if(!n)return s;let r=[],c=[];for(let h of o){let m=ws(n,h);m?.polymorphic&&m?.relationship==="belongs"?r.push(h):c.push(h)}let d=s.map(h=>ve(Object.entries(h)));if(c.length>0){let h=[];for(let m of d)h.push(tn(e,t,i,m,c));d=await Promise.all(h)}for(let h of r){let m=`${h}Type`,x=[];for(let k=0;k<d.length;k++)x.push(null);let g=new Map;for(let k=0;k<d.length;k++){let A=d[k],E=A[m],I=Le(A[h]);if(!E||!I||!Me(t,E))continue;let p=g.get(E);p===void 0&&(p=new Map,g.set(E,p));let u=String(I),f=p.get(u);f===void 0?p.set(u,[k]):f.push(k)}await Promise.all([...g.entries()].map(async([k,A])=>{let E=await e.getAll(k,{where:{id:{in:[...A.keys()]}}});for(let I of E)for(let p of A.get(String(I.id))??[])x[p]=I})),d=d.map((k,A)=>{let E=[h,x[A]];return ve([...Object.entries(k),E])})}return d}async function oh(e,t,i,s,o,n){let{relationship:r,targetModel:c,many:d,polymorphic:h}=n;if(r==="belongs"&&h){let g=Le(s[o]);if(!g)return null;let k=`${o}Type`,A=s[k];return A?Me(t,A)?e.get(A,g):(ze.emit({type:"polymorphic_model_not_found",model:i,field:o,targetModel:A}),null):(ze.emit({type:"polymorphic_type_missing",model:i,field:o,typeField:k}),null)}let m=c;if(r==="belongs"){let g=Le(s[o]);return g?e.get(m,g):null}if(r==="belongs_many"){let g=s[o];return!Array.isArray(g)||g.length===0?[]:e.getAll(m,{where:{id:{in:g.map(Le)}}})}return r==="many"?e.getAll(m,{where:$s(i,s,n)}):r==="one"?(await e.getAll(m,{where:$s(i,s,n),limit:1}))[0]??null:(ze.emit({type:"unknown_relationship_type",relationship:n.relationship}),d?[]:null)}var ls=e=>e===void 0?{}:e,cs=e=>e,Pd=e=>({[No]:async({model:t,id:i,opts:s})=>{let o=ls(s);return await e().get(t,i??o.where??null,o)},[qo]:async({model:t,opts:i})=>await e().query(t,ls(i)),[Uo]:async({model:t,opts:i})=>await e().count(t,ls(i)),[Ho]:async({model:t,where:i})=>await e().exists(t,i),[Wo]:async({model:t,fields:i,opts:s})=>await e().facets(t,i,ls(s)),[Ko]:async({model:t,row:i,opts:s})=>await e().add(t,i,cs(s)),[Yo]:async({model:t,rows:i,opts:s})=>await e().addMany(t,i,cs(s)),[Go]:async({model:t,id:i,patch:s,opts:o})=>await e().edit(t,i,s,cs(o)),[Xo]:async({model:t,id:i,opts:s})=>await e().remove(t,i,cs(s)),[Qo]:async({model:t,where:i})=>await e().removeAll(t,i)}),sn=e=>{let t=Pd(()=>e);return(i,s,o={})=>t[i]({model:s,...o})};var nh=e=>typeof e=="string"||typeof e=="number",Ad=e=>Object.fromEntries(Object.entries(e)),on=(e,t,i,s)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(i,s)},Rd=(e,t)=>{let i=e instanceof Error?e:new Error(String(e));return Reflect.set(i,"index",t),i},Dd=(e,t)=>Object.fromEntries(Object.entries(e).filter(([i])=>i!==t)),ds=e=>e===void 0?{}:e,ps=e=>e===void 0?{}:e,rh=(...e)=>ve(e.flatMap(t=>Object.entries(t)));function jd({models:e,databases:t={},defaultAdapter:i="indexeddb",changed:s=o=>Xt.emit(o)}){let o=s??(()=>{}),n=new Map,r=new Map,c=()=>{r.clear();for(let[f,y]of Object.entries(e)){if(f.startsWith("$"))continue;let w=y.$extension?`ext:${y.$extension}`:y.$store||i,v=Me(t,w);v||console.warn(`[store] no "${w}" database for model "${f}"; using "${i}"`),n.set(f,v?w:i)}},d=f=>{let y=n.get(f),w=y?Me(t,y):void 0;if(!w)throw new Error(`Model "${f}" is not mapped to any database. Registered models: ${[...n.keys()].join(", ")}`);return w},h=f=>{let y=x(f)?.$shadow;return y?Me(t,y)??null:null},m=f=>{let y=r.get(f);if(y)return y;let w=x(f),v=d(f);for(let b of Tn(w))v=b(v,{model:f,schema:w,store:u,shadow:h(f),changed:o});return r.set(f,v),v},x=f=>Me(e,f),g=(f,y)=>x(f)?.$hooks?.[y],k=(f,y,w)=>{o({model:f,action:y,row:w})},A=(f,y,w={})=>({model:f,store:u,operation:y,...w}),E=async(f,y,w,v)=>{let b=g(f,y);if(!b)return w;let S=await on(y,b,w,v);return S??w},I=async(f,y,w,v)=>{let b=g(f,y);b&&await on(y,b,w,v)},p=async(f,y,w)=>{let v=x(f),b=await E(f,"beforeAdd",Ad(y),A(f,"add",{importing:!!w.importing})),S=m(f),O=S.nextId,$=Sd(v,b,typeof O=="function"?()=>O.call(S,f,b):null);return en(v,f,Td(e,f,$))},u={models:e,databases:t,defaultAdapter:i,adapterFor:m,baseAdapterFor:d,shadowFor:h,addDatabase(f,y){t[f]=y,c()},addModels(f){for(let y of Object.keys(f))y in e||(e[y]=f[y]);c()},supportsOperator(f,y){let w=m(f),v=w.supportsOperator;return typeof v=="function"?v.call(w,y):!1},async get(f,y,w){let v=w===void 0?{}:w,b=m(f),S=null,O=v.locale?{locale:v.locale}:{};if(nh(y))S=await b.get(f,y,O);else if(y&&typeof y=="object"){let P={where:y,order:v.order,limit:1,total:!1};v.locale&&(P.locale=v.locale);let{rows:R}=await b.query(f,P),j=R[0]??null;S=j;let L=x(f)?.$heavy??[];j&&L.some(q=>!(q in j))&&(S=await b.get(f,j.id,O)??j)}if(!S)return null;let $=v.includes??[];return $.length&&(S=await tn(u,e,f,S,$)),v.fields?.length?Mn([S],[...v.fields,...$])[0]:S},async query(f,y){let w=ds(y);Cn(w);let{includes:v}=w,b=Dd(w,"includes"),{rows:S,total:O}=await m(f).query(f,b);return{rows:v?.length?await Id(u,e,f,S,v):S,total:O}},async getAll(f,y){let w=Ad(ds(y));return w.total=!1,(await u.query(f,w)).rows},async count(f,y){let w=ds(y);return w.locale===void 0?m(f).count(f,w.where):m(f).count(f,w.where,{locale:w.locale})},async exists(f,y){let w=m(f),v=w.exists;return typeof v=="function"?v.call(w,f,y):await w.count(f,y)>0},async facets(f,y,w){let v=m(f),b=v.facets;return typeof b=="function"?b.call(v,f,y,ds(w)):{}},async add(f,y,w){let v=ps(w),b=await p(f,y,v),S=await m(f).insert(f,b,v);return k(f,"add",S),await I(f,"afterAdd",S,A(f,"add",{importing:!!v.importing})),S},async addMany(f,y,w){let v=ps(w),b=m(f),S=[];for(let[R,j]of y.entries())try{S.push(await p(f,j,v))}catch(L){throw Rd(L,R)}let O=[],$=b.insertMany;if(typeof $=="function")O=await $.call(b,f,S,v);else for(let[R,j]of S.entries())try{O.push(await b.insert(f,j,v))}catch(L){throw Rd(L,R)}let P=A(f,"add",{importing:!!v.importing});for(let R of O)k(f,"add",R);for(let R of O)await I(f,"afterAdd",R,P);return O},async edit(f,y,w,v){let b=ps(v),S=x(f),O=m(f),$=A(f,"edit",{id:y}),P=await E(f,"beforeEdit",rh(as(S,_d(S,w)),{id:y}),$),R=await O.get(f,y);if(!R)throw new Error(`Record ${y} not found in model "${f}"`);let j=await en(S,f,Cd(e,f,R,P,y)),L=Dd(P,"id"),q;b.importing!==void 0?q=b.direct!==void 0?{importing:b.importing,direct:b.direct,patch:L}:{importing:b.importing,patch:L}:q=b.direct!==void 0?{direct:b.direct,patch:L}:{patch:L};let U=await O.update(f,j,q);return k(f,"edit",U),await I(f,"afterEdit",U,$),U},async remove(f,y,w){let v=ps(w),b=m(f),S=A(f,"remove",{id:y}),O=g(f,"beforeRemove"),$=O||g(f,"afterRemove")?await b.get(f,y):null;return O&&await on("beforeRemove",O,$,S)===!1?!1:(await b.delete(f,y,v),k(f,"remove",$??{id:y}),await I(f,"afterRemove",$,S),!0)},async removeAll(f,y){let w=await u.getAll(f,{where:y,fields:["id"]}),v=0;for(let b of w)await u.remove(f,b.id)&&(v+=1);return v},async truncate(f){let y=m(f),w=y.truncate;typeof w=="function"&&await w.call(y,f)},async runAfterAdd(f,y){await I(f,"afterAdd",y,A(f,"add"))},async exportData(){let f={};for(let y of n.keys())f[y]=(await d(y).query(y,{})).rows;return f},async importData(f){for(let[y,w]of Object.entries(f)){if(!n.has(y)){console.warn(`[store] import skips "${y}": no such model`);continue}Array.isArray(w)&&w.length&&await u.addMany(y,w,{importing:!0})}},async close(){for(let f of Object.values(t))await f.close()}};return c(),u}var Od=async(e,t,i=!1)=>{let s=In(e),o={};for(let r of Pn(e,t,i))o[r.store]=await r.type.open(e.app,r.store,r.at,s,r.store==="main");let n=jd({models:s,databases:o,defaultAdapter:"main"});return Jo({request:sn(n)}),n};var us=class{open(t,i,s){return Od(t,i,s)}};var zd=(e,t)=>{let i=[],s=0,o=0;for(let n=0;n<e.length;n++){let r=e[n];r==="["||r==="("?s++:r==="]"||r===")"?s--:r===t&&s===0&&(i.push(e.slice(o,n)),o=n+1)}return i.push(e.slice(o)),i},nn=e=>{if(typeof e!="string"||!e)return null;let t=zd(e,":"),i=[];for(let m of t){let x=i[i.length-1];x!==void 0&&x.includes("[")&&!ah(x)?i[i.length-1]=`${x}:${m}`:i.push(m)}let s=i.pop(),o=i;if(s===void 0||s==="")return null;let n=!1;s.startsWith("!")?(n=!0,s=s.slice(1)):s.endsWith("!")&&(n=!0,s=s.slice(0,-1));let r=!1;s.startsWith("-")&&s.length>1&&!s.startsWith("-[")&&(r=!0,s=s.slice(1));let c=s,d=null,h=zd(s,"/");if(h.length>1){let m=h[h.length-1];(/^\d+(?:\.\d+)?$/.test(m)||/^\[.*\]$/.test(m))&&(d=m.startsWith("[")?m.slice(1,-1):m,c=h.slice(0,-1).join("/"))}return{raw:e,variants:o,important:n,negative:r,base:s,stem:c,modifier:d}},ah=e=>{let t=0;for(let i of e)i==="["?t++:i==="]"&&t--;return t<=0},xt=e=>{let t="",i=0;for(let s=0;s<e.length;s++){let o=e[s];e.slice(s,s+4).toLowerCase()==="url("&&i++,i>0&&o===")"&&i--,o==="\\"&&e[s+1]==="_"?(t+="_",s++):o==="_"&&i===0?t+=" ":t+=o}return lh(t)},lh=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,Q=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let i=/^([a-z-]+):(.+)$/.exec(t);return i&&!i[1].startsWith("--")&&ch.has(i[1])?{type:i[1],value:xt(i[2])}:{type:null,value:xt(t)}},ch=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var Vd=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,dh=new Set(["transparent","currentColor","inherit"]),ph=e=>Vd.test(e)||dh.has(e),uh=e=>Vd.test(e),wt=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",mh=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},hh=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let i=Number(t[1])/Number(t[2])*100;return`${Number(i.toFixed(6))}%`};function De(e,t={},i={}){let{keywords:s={},fractions:o=!0,arbitraryTypes:n=["length","size","percentage"]}=i;if(s[e]!==void 0)return s[e];if(t[e]!==void 0)return t[e];let r=mh(e);if(r!==null)return r;if(o){let d=hh(e);if(d!==null)return d}let c=Q(e);return c&&(c.type===null||n.includes(c.type))?c.type===null&&uh(c.value)&&!c.value.startsWith("var(")?null:c.value:null}var Ht=(e,t,i)=>{let s=t===void 0?{}:t;if(s[e]!==void 0)return s[e];let o=Q(e);return o?i!==null?i(o.value,o.type):o.value:null},Ld=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},Fd=(e,t)=>{if(e[t]!==void 0)return Ld(e[t]);let i=t.split("-");for(let s=i.length-1;s>0;s--){let o=i.slice(0,s).join("-"),n=i.slice(s).join("-"),r=e[o];if(r&&typeof r=="object"&&r[n]!==void 0)return Ld(r[n])}return null},rn=(e,t)=>{if(t==null)return e;let i=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${i}, transparent)`},ms=(e,t,i,s={})=>{let o=Fd(s,e),n=o!==null?o:Fd(i,e);if(n!==null)return rn(n,t);let r=Q(e);return r&&(r.type==="color"||r.type===null&&ph(r.value))?rn(r.value,t):null},$t=(e,t={})=>{let i=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let o=Number(e);if(o<=i*2)return String(o/100)}let s=Q(e);return s&&(s.type===null||s.type==="number"||s.type==="percentage")?s.value:null};function ke(e,t={}){let i=t.keywords===void 0?{}:t.keywords;if(i[e]!==void 0)return i[e];if(/^\d+$/.test(e))return e;let s=Q(e);return s&&(s.type===null||s.type==="number")?s.value:null}var Ie=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,fh={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},gh=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),hs=e=>Array.isArray(e)?e.join(","):e,Je=(e,t)=>{let i=hs(t);return e.map(s=>`${s}:${i}`)},Ze=" > :not([hidden]) ~ :not([hidden])",bh={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},vh={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},an=class{constructor(t,i){this.prefix=t,this.fn=i,this.order=0}},_=(e,t)=>new an(e,t),Bd=e=>{let t=(p,u)=>f=>{if(f.negative&&!u.negative)return null;let y=De(f.restBase,e.spacing,u);return y===null?null:Je(p,f.negative?Ie(y):y)},i=(p,u)=>f=>{if(f.negative)return null;let y=ms(f.restStem,f.modifier,e.colors,u);return y===null?null:Je(p,y)},s=(p,u,f,y)=>w=>{if(w.negative&&!f.negative)return null;let v=w.restBase===""?"DEFAULT":w.restBase,b=Ht(v,u,y);return b===null?null:w.negative?typeof b=="string"?Je(p,Ie(b)):null:Je(p,b)},o=(p,u,f)=>[_(p,t([u],f)),_(`${p}x`,t([`${u}-left`,`${u}-right`],f)),_(`${p}y`,t([`${u}-top`,`${u}-bottom`],f)),_(`${p}t`,t([`${u}-top`],f)),_(`${p}r`,t([`${u}-right`],f)),_(`${p}b`,t([`${u}-bottom`],f)),_(`${p}l`,t([`${u}-left`],f))],n=p=>u=>{if(u.negative)return null;if(u.restBase==="")return Je(p,"1px");if(/^\d+(?:\.\d+)?$/.test(u.restBase))return Je(p,`${u.restBase}px`);let f=Q(u.restBase);return f&&(f.type==="length"||f.type==="line-width"||f.type===null&&wt(f.value))?Je(p,f.value):null},r=(p,u,f)=>y=>{if(y.negative)return null;let w=f?$t(y.restBase):ke(y.restBase);return w===null?null:[`${p}:${u}(${w})`]},c=(p,u)=>f=>{let y=null;if(/^\d+(?:\.\d+)?$/.test(f.restBase))y=`${f.restBase}deg`;else{let w=Q(f.restBase);w&&(w.type===null||w.type==="angle")&&(y=w.value)}return y===null?null:(f.negative&&(y=Ie(y)),u?[`${p}:${u}(${y})`]:[`${p}:${y}`])},d=p=>{let u=e.fontSize[p.restStem];if(u!==void 0){let y=Array.isArray(u)?u[0]:u,w=Array.isArray(u)?u[1]??null:null,b=(p.modifier!==null?De(p.modifier,e.spacing):null)??w;return b?[`font-size:${y}`,`line-height:${b}`]:[`font-size:${y}`]}let f=Q(p.restBase);return f&&(f.type==="length"||f.type==="absolute-size"||f.type==="relative-size"||f.type===null&&wt(f.value))?[`font-size:${f.value}`]:null},h=p=>u=>{if(u.negative)return null;let f=ms(u.restStem,u.modifier,e.colors);return f===null?null:p==="from"?[`--tw-gradient-from:${f}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:p==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${f}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${f}`]},m=[_("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("z",p=>{let u=ke(p.restBase,{keywords:{auto:"auto",...e.zIndex}});return u===null?null:[`z-index:${p.negative?Ie(u):u}`]}),_("order",p=>{let u=ke(p.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return u===null?null:[`order:${p.negative?Ie(u):u}`]}),_("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),_("flex",p=>{let u=Q(p.restBase);return u?[`flex:${u.value}`]:null}),_("grow",p=>{let u=ke(p.restBase);return u===null?null:[`flex-grow:${u}`]}),_("shrink",p=>{let u=ke(p.restBase);return u===null?null:[`flex-shrink:${u}`]}),_("grid-cols",p=>{if(p.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(p.restBase))return[`grid-template-columns:repeat(${p.restBase}, minmax(0, 1fr))`];let u=Q(p.restBase);return u?[`grid-template-columns:${u.value}`]:null}),_("grid-rows",p=>{if(p.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(p.restBase))return[`grid-template-rows:repeat(${p.restBase}, minmax(0, 1fr))`];let u=Q(p.restBase);return u?[`grid-template-rows:${u.value}`]:null}),_("col-span",p=>p.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(p.restBase)?[`grid-column:span ${p.restBase} / span ${p.restBase}`]:null),_("col-start",p=>{let u=ke(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-column-start:${u}`]}),_("col-end",p=>{let u=ke(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-column-end:${u}`]}),_("col",p=>{if(p.restBase==="auto")return["grid-column:auto"];let u=Q(p.restBase);return u?[`grid-column:${u.value}`]:null}),_("row-span",p=>p.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(p.restBase)?[`grid-row:span ${p.restBase} / span ${p.restBase}`]:null),_("row-start",p=>{let u=ke(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-row-start:${u}`]}),_("row-end",p=>{let u=ke(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-row-end:${u}`]}),_("row",p=>{if(p.restBase==="auto")return["grid-row:auto"];let u=Q(p.restBase);return u?[`grid-row:${u.value}`]:null}),_("gap",t(["gap"],{})),_("gap-x",t(["column-gap"],{})),_("gap-y",t(["row-gap"],{})),_("space-x",p=>{let u=De(p.restBase,e.spacing);return u===null?null:{decls:[`margin-left:${p.negative?Ie(u):u}`],childSelector:Ze,keyframes:null}}),_("space-y",p=>{let u=De(p.restBase,e.spacing);return u===null?null:{decls:[`margin-top:${p.negative?Ie(u):u}`],childSelector:Ze,keyframes:null}}),_("divide-x",p=>p.restBase===""?{decls:["border-left-width:1px"],childSelector:Ze,keyframes:null}:/^\d+$/.test(p.restBase)?{decls:[`border-left-width:${p.restBase}px`],childSelector:Ze,keyframes:null}:null),_("divide-y",p=>p.restBase===""?{decls:["border-top-width:1px"],childSelector:Ze,keyframes:null}:/^\d+$/.test(p.restBase)?{decls:[`border-top-width:${p.restBase}px`],childSelector:Ze,keyframes:null}:null),_("divide",p=>{let u=ms(p.restStem,p.modifier,e.colors,e.borderColor);return u===null?null:{decls:[`border-color:${u}`],childSelector:Ze,keyframes:null}}),_("columns",p=>{let u=ke(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`columns:${u}`]})],x=[];for(let p of m)x.push(p);for(let p of o("p","padding",{}))x.push(p);for(let p of o("m","margin",{negative:!0,keywords:{auto:"auto"}}))x.push(p);let g=[_("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),_("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),_("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),_("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("max-w",p=>{if(p.negative)return null;let u=/^screen-(.+)$/.exec(p.restBase);if(u&&e.screens[u[1]])return[`max-width:${e.screens[u[1]]}`];let f=e.maxWidth[p.restBase];if(f!==void 0)return[`max-width:${f}`];let y=De(p.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return y===null?null:[`max-width:${y}`]}),_("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("text",d),_("text",i(["color"],e.textColor)),_("font",s(["font-weight"],e.fontWeight,{},(p,u)=>u==="number"||u===null&&/^\d+$/.test(p)?p:null)),_("font",s(["font-family"],e.fontFamily,{},(p,u)=>u==="family-name"||u==="generic-name"||u===null?p:null)),_("leading",p=>{let u=e.lineHeight[p.restBase];if(u!==void 0)return[`line-height:${u}`];let f=De(p.restBase,e.spacing,{fractions:!1});return f===null?null:[`line-height:${f}`]}),_("tracking",s(["letter-spacing"],e.letterSpacing,{negative:!0},null)),_("line-clamp",p=>{let u=ke(p.restBase);return u===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${u}`]}),_("indent",t(["text-indent"],{negative:!0})),_("decoration",i(["text-decoration-color"],{})),_("decoration",p=>{if(p.restBase==="auto")return["text-decoration-thickness:auto"];if(p.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(p.restBase))return[`text-decoration-thickness:${p.restBase}px`];let u=Q(p.restBase);return u&&(u.type==="length"||u.type===null&&wt(u.value))?[`text-decoration-thickness:${u.value}`]:null}),_("underline-offset",p=>{if(/^\d+$/.test(p.restBase))return[`text-underline-offset:${p.restBase}px`];let u=Q(p.restBase);return u?[`text-underline-offset:${u.value}`]:null}),_("bg",i(["background-color"],e.backgroundColor)),_("bg",p=>{let u=Q(p.restBase);return u?u.type==="url"||u.type==="image"||/^url\(/.test(u.value)?[`background-image:${u.value}`]:u.type==="length"||u.type==="size"?[`background-size:${u.value}`]:u.type==="position"?[`background-position:${u.value}`]:null:null}),_("from",h("from")),_("via",h("via")),_("to",h("to")),_("border",n(["border-width"])),_("border",i(["border-color"],e.borderColor)),_("border-x",n(["border-left-width","border-right-width"])),_("border-x",i(["border-left-color","border-right-color"],e.borderColor)),_("border-y",n(["border-top-width","border-bottom-width"])),_("border-y",i(["border-top-color","border-bottom-color"],e.borderColor)),_("border-t",n(["border-top-width"])),_("border-t",i(["border-top-color"],e.borderColor)),_("border-r",n(["border-right-width"])),_("border-r",i(["border-right-color"],e.borderColor)),_("border-b",n(["border-bottom-width"])),_("border-b",i(["border-bottom-color"],e.borderColor)),_("border-l",n(["border-left-width"])),_("border-l",i(["border-left-color"],e.borderColor)),_("border-spacing",t(["border-spacing"],{})),_("rounded",s(["border-radius"],e.borderRadius,{},null)),_("rounded-t",s(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),_("rounded-r",s(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),_("rounded-b",s(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),_("rounded-l",s(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),_("rounded-tl",s(["border-top-left-radius"],e.borderRadius,{},null)),_("rounded-tr",s(["border-top-right-radius"],e.borderRadius,{},null)),_("rounded-br",s(["border-bottom-right-radius"],e.borderRadius,{},null)),_("rounded-bl",s(["border-bottom-left-radius"],e.borderRadius,{},null)),_("outline",p=>{if(/^\d+$/.test(p.restBase))return[`outline-width:${p.restBase}px`];let u=Q(p.restBase);return u&&(u.type==="length"||u.type===null&&wt(u.value))?[`outline-width:${u.value}`]:null}),_("outline",i(["outline-color"],{})),_("outline-offset",p=>{let u=null;if(/^\d+$/.test(p.restBase))u=`${p.restBase}px`;else{let f=Q(p.restBase);f&&(u=f.value)}return u===null?null:[`outline-offset:${p.negative?Ie(u):u}`]}),_("shadow",s(["box-shadow"],e.boxShadow,{},(p,u)=>u===null||u==="shadow"?p:null)),_("ring",p=>{let u=null;return p.restBase===""?u="3px":/^\d+$/.test(p.restBase)&&(u=`${p.restBase}px`),u===null?null:[`box-shadow:0 0 0 ${u} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),_("ring",i(["--tw-ring-color"],{})),_("opacity",p=>{let u=$t(p.restBase);return u===null?null:[`opacity:${u}`]}),_("blur",p=>{let u=Ht(p.restBase===""?"DEFAULT":p.restBase,e.blur,null);return u===null?null:[`filter:blur(${hs(u)})`]}),_("brightness",r("filter","brightness",!0)),_("contrast",r("filter","contrast",!0)),_("saturate",r("filter","saturate",!0)),_("hue-rotate",c("filter","hue-rotate")),_("drop-shadow",p=>{let u=Ht(p.restBase===""?"DEFAULT":p.restBase,e.dropShadow,null);return u===null?null:[`filter:drop-shadow(${hs(u)})`]}),_("backdrop-blur",p=>{let u=Ht(p.restBase===""?"DEFAULT":p.restBase,e.blur,null);return u===null?null:[`backdrop-filter:blur(${hs(u)})`]}),_("backdrop-brightness",r("backdrop-filter","brightness",!0)),_("backdrop-contrast",r("backdrop-filter","contrast",!0)),_("backdrop-saturate",r("backdrop-filter","saturate",!0)),_("backdrop-opacity",r("backdrop-filter","opacity",!0)),_("transition",p=>{let u=vh[p.restBase===""?"DEFAULT":p.restBase];if(u===void 0){let f=Q(p.restBase);return f?[`transition-property:${f.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${u}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),_("duration",p=>{if(/^\d+$/.test(p.restBase))return[`transition-duration:${p.restBase}ms`];let u=Q(p.restBase);return u?[`transition-duration:${u.value}`]:null}),_("delay",p=>{if(/^\d+$/.test(p.restBase))return[`transition-delay:${p.restBase}ms`];let u=Q(p.restBase);return u?[`transition-delay:${u.value}`]:null}),_("ease",s(["transition-timing-function"],e.transitionTimingFunction,{},null)),_("animate",p=>{if(p.restBase==="none")return["animation:none"];let u=bh[p.restBase];if(u)return{decls:[`animation:${u[0]}`],childSelector:null,keyframes:u[1]};let f=Q(p.restBase);return f?[`animation:${f.value}`]:null}),_("translate-x",p=>{let u=De(p.restBase,e.spacing,{keywords:{full:"100%"}});return u===null?null:[`--tw-translate-x:${p.negative?Ie(u):u}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),_("translate-y",p=>{let u=De(p.restBase,e.spacing,{keywords:{full:"100%"}});return u===null?null:[`--tw-translate-y:${p.negative?Ie(u):u}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),_("rotate",c("rotate",null)),_("scale",p=>{let u=$t(p.restBase);return u===null?null:[`scale:${u}`]}),_("scale-x",p=>{let u=$t(p.restBase);return u===null?null:[`scale:${u} 1`]}),_("scale-y",p=>{let u=$t(p.restBase);return u===null?null:[`scale:1 ${u}`]}),_("skew-x",c("transform","skewX")),_("skew-y",c("transform","skewY")),_("cursor",p=>{if(gh.has(p.restBase))return[`cursor:${p.restBase}`];let u=Q(p.restBase);return u?[`cursor:${u.value}`]:null}),_("will-change",p=>{let u=Q(p.restBase);return u?[`will-change:${u.value}`]:null}),_("caret",i(["caret-color"],{})),_("accent",i(["accent-color"],{})),_("placeholder",i(["color"],{})),_("fill",i(["fill"],{})),_("stroke",i(["stroke"],{})),_("stroke",p=>{if(/^\d+$/.test(p.restBase))return[`stroke-width:${p.restBase}`];let u=Q(p.restBase);return u&&(u.type==="length"||u.type==="number"||u.type===null&&wt(u.value))?[`stroke-width:${u.value}`]:null}),_("aspect",p=>{let u=Q(p.restBase);return u?[`aspect-ratio:${u.value}`]:null}),_("object",p=>{let u=Q(p.restBase);return u?[`object-position:${u.value}`]:null}),_("content",p=>{let u=Q(p.restBase);return u?[`content:${u.value}`]:null}),_("align",p=>{let u=Q(p.restBase);return u?[`vertical-align:${u.value}`]:null}),_("list",p=>{let u=Q(p.restBase);return u?[`list-style-type:${u.value}`]:null})];for(let p of g)x.push(p);let k=new Map,A=0;for(let[p,u]of Object.entries(fh))k.set(p,{decls:u.split(";"),childSelector:null,keyframes:null,order:A++});for(let p of x)p.order=A++;let E=p=>{let u=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(p);return u?{decls:[`${u[1]}:${u[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:A}:null};return{match:p=>{if(!p.negative&&!p.modifier){let u=k.get(p.base);if(u)return u}for(let u of x){let f=null;if(p.base===u.prefix?f="":p.base.startsWith(`${u.prefix}-`)&&(f=p.base.slice(u.prefix.length+1)),f===null)continue;let y=p.stem===u.prefix?"":p.stem.startsWith(`${u.prefix}-`)?p.stem.slice(u.prefix.length+1):f,w=u.fn({raw:p.raw,variants:p.variants,important:p.important,negative:p.negative,base:p.base,stem:p.stem,modifier:p.modifier,restBase:f,restStem:y});if(w!==null)return Array.isArray(w)?{decls:w,childSelector:null,keyframes:null,order:u.order}:{decls:w.decls,childSelector:w.childSelector,keyframes:w.keyframes,order:u.order}}return p.base.startsWith("[")?E(p.base):null}}};var ln=e=>{let t="";for(let i=0;i<e.length;i++){let s=e[i];i===0&&/\d/.test(s)?t+=`\\3${s} `:/[a-zA-Z0-9_-]/.test(s)?t+=s:t+=`\\${s}`}return t},fs={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},Nd={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},qd={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},Ud=e=>{let t=i=>parseInt(e[i]??"",10)||0;return(i,s)=>{let o=[],n="",r=[],c=0;for(let m of i){if(fs[m]!==void 0){n+=fs[m];continue}if(Nd[m]!==void 0){n+=Nd[m];continue}if(e[m]!==void 0){r.push(`(min-width: ${e[m]})`),c=Math.max(c,t(m));continue}if(m.startsWith("max-")&&e[m.slice(4)]!==void 0){let x=m.slice(4);r.push(`(max-width: ${parseInt(e[x]??"",10)-.02}px)`),c=Math.max(c,1e5+(1e5-t(x)));continue}if(qd[m]!==void 0){let[x,g]=qd[m];r.push(x),c=Math.max(c,g);continue}if(m==="dark"){o.push(":root.dark");continue}if(m==="ltr"||m==="rtl"){o.push(`[dir="${m}"]`);continue}if(m.startsWith("group-")){let x=fs[m.slice(6)];if(x===void 0)return null;o.push(`.group${x}`);continue}if(m.startsWith("peer-")){let x=fs[m.slice(5)];if(x===void 0)return null;o.push(`.peer${x} ~`);continue}if(m.startsWith("aria-")){let x=m.slice(5);x.startsWith("[")&&x.endsWith("]")?n+=`[aria-${xt(x.slice(1,-1))}]`:n+=`[aria-${x}="true"]`;continue}if(m.startsWith("data-")){let x=m.slice(5);x.startsWith("[")&&x.endsWith("]")?n+=`[data-${xt(x.slice(1,-1))}]`:n+=`[data-${x}]`;continue}if(m.startsWith("[")&&m.endsWith("]")){let x=xt(m.slice(1,-1));if(!x.includes("&"))return null;let g=`.${ln(s)}${n}`,k=x.replaceAll("&",g);return{selector:o.length?`${o.join(" ")} ${k}`:k,medias:r,weight:c}}return null}let d=`.${ln(s)}${n}`;return{selector:o.length?`${o.join(" ")} ${d}`:d,medias:r,weight:c}}};var gs=e=>{let t=new Map,i=new Set;for(let n of e){n.keyframes&&i.add(n.keyframes);let r=n.medias.join(" and "),c=t.get(r);c||t.set(r,c={weight:n.weight,rules:[]}),c.weight=Math.max(c.weight,n.weight),c.rules.push(n)}let s=Array.from(t.entries()).sort((n,r)=>n[0]===""?-1:r[0]===""?1:n[1].weight-r[1].weight||(n[0]<r[0]?-1:1)),o=[...Array.from(i).sort()];for(let[n,r]of s){r.rules.sort((d,h)=>d.order-h.order||(d.cls<h.cls?-1:d.cls>h.cls?1:0));let c=r.rules.map(d=>{let h=d.important?d.decls.map(m=>`${m} !important`).join(";"):d.decls.join(";");return`${d.selector}{${h}}`});n===""?o.push(...c):o.push(`@media ${n}{${c.join("")}}`)}return o.join(`
`)};var yh=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,bs=e=>typeof e=="string"&&yh.test(e.trim()),cn=(e={})=>{let t={};for(let[i,s]of Object.entries(e?.color??{}))bs(s)&&(t[i]=`var(--color-${i})`);for(let[i,s]of Object.entries(e?.text??{}))i==="color"||t[i]||!bs(s)||(t[i]=`var(--text-${i})`);return t},xh=e=>{let t={};for(let[i,s]of Object.entries(e??{}))typeof s=="string"&&/^[\d.]+(?:rem|px|em)$/.test(s.trim())&&(t[i]=`var(--text-${i})`);return t},je=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),Hd={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:je("surface"),accent:je("accent"),inverse:je("inverse"),primary:je("primary"),secondary:je("secondary"),success:je("success"),danger:je("danger"),warning:je("warning"),info:je("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},wh={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},Te={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...wh,...Hd},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},Wt=(e,t,i=()=>!0)=>{let s={};for(let[o,n]of Object.entries(e??{}))typeof n=="string"&&i(o,n)&&(s[o]=`var(--${t}-${o})`);return s},$h=e=>{let t={};for(let[i,s]of Object.entries(e))typeof s=="string"&&!i.startsWith("on-")&&!e[`on-${i}`]&&(t[`on-${i}`]=`var(--color-on-${i})`);return t},kh=e=>{let t={};for(let[i,s]of Object.entries(e??{}))typeof s=="string"?t[i]=s:typeof s=="number"&&(t[i]=String(s));return t},Kt=(e={},t={})=>{let i=t.palette===void 0?null:t.palette,s=cn(e),o=cn({color:e?.color}),n=i!==null?{...i,...Te.colors}:{...Te.colors};for(let[r,c]of Object.entries({...s,...$h(o)})){let d=n[r];n[r]=d&&typeof d=="object"?{...d,DEFAULT:c}:c}return{...Te,screens:{...Te.screens,...kh(e?.screens)},colors:n,spacing:{...Te.spacing,...Wt(e?.spacing,"spacing")},borderRadius:{...Te.borderRadius,...Wt(e?.radius,"radius")},boxShadow:{...Te.boxShadow,...Wt(e?.shadow,"shadow")},lineHeight:{...Te.lineHeight,...Wt(e?.leading,"leading")},fontSize:{...Te.fontSize,...xh(e?.text)},fontFamily:{...Te.fontFamily,...Wt(e?.font,"font",(r,c)=>r!=="google"&&r!=="size"&&!/^\d/.test(c)&&!bs(c))}}};var dn=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var Wd=(e={})=>{let t=e.theme===void 0?Kt():e.theme,i=e.safelist===void 0?[]:e.safelist,s=Bd(t),o=Ud(t.screens),n=new Map,r=h=>{if(n.has(h))return n.get(h)??null;let m=c(h);return n.set(h,m),m},c=h=>{let m=nn(h);if(!m)return null;let x=s.match(m);if(!x)return null;let g=o(m.variants,h);return g?{cls:h,selector:x.childSelector!==null?g.selector+x.childSelector:g.selector,medias:g.medias,weight:g.weight,decls:x.decls,order:x.order,important:m.important,keyframes:x.keyframes===null?void 0:x.keyframes}:null};return{compile:r,generate:(h=[])=>{let m=[],x=[],g=[],k=new Set;for(let A of[...i,...h]){if(k.has(A))continue;k.add(A);let E=r(A);E?(m.push(A),g.push(E)):x.push(A)}return{css:gs(g),matched:m,unknown:x}},stringify:gs,theme:t}};var Kd=(e,t={})=>{let i=t.doc??globalThis.document,s=t.raf??(b=>requestAnimationFrame(b)),o=t.preflight??!0,n=new Set,r=[],c=null,d=!1,h=null,m=()=>c||(c=i.querySelector("style[data-tw-runtime]"),c||(c=i.createElement("style"),c.setAttribute("data-tw-runtime",""),i.head.appendChild(c)),c),x=()=>{d=!1;let b=e.stringify(r),S=o?`${dn}
${b}`:b;m().textContent=S},g=()=>{d||(d=!0,s(x))},k=b=>{if(n.has(b))return;n.add(b);let S=e.compile(b);S?(r.push(S),g()):/[:[/]/.test(b)&&/[a-z]/i.test(b)&&!/^[a-z]+\/[a-z.+-]+$/.test(b)&&console.warn(`[tw] unknown class: ${b}`)},A=b=>{for(let S of b)k(S)},E=b=>{if(b.classList)for(let S of b.classList)k(S)},I=b=>{if(E(b),b.querySelectorAll)for(let S of b.querySelectorAll("[class]"))E(S)},p=b=>{for(let S of b)if(S.type==="attributes")E(S.target);else for(let O of S.addedNodes)O.nodeType===1&&I(O)},u={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},f=typeof WeakSet<"u"?new WeakSet:null,y=b=>{!b||f?.has(b)||(f?.add(b),I(b),h?.observe(b,u))};return{start:()=>{typeof MutationObserver<"u"&&(h=new MutationObserver(p)),y(i.documentElement),g()},stop:()=>{h?.disconnect(),h=null},addClasses:A,flush:x,seen:n,unknown:()=>[...n].filter(b=>!e.compile(b))}};var vs=class{runtime=null;start(t){if(this.runtime!==null)return;let i=Wd({theme:Kt(t)}),s=Kd(i);s.start(),this.runtime=s}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await An(xd,{adapters:[new rs],stores:new us,utilities:new vs});
