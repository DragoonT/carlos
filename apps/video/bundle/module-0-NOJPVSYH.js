import{a as qa,b as Me}from"./chunk-VN7HKSGO.js";import{a as G}from"./chunk-R54NYNV6.js";import{A as Ae,B as pt,C as st,D as Fa,E as Ve,F as yi,G as Va,H as vi,I as Ys,J as Jt,K as nt,L as Gs,M as Ne,N as wi,O as xi,P as $i,Q as ki,R as _i,S as Xs,T as Na,U as Si,V as Mi,W as R,a as be,b as tt,c as Os,d as Ia,e as Aa,f as Pa,g as Ra,h as Us,i as Hs,j as Ws,k as hi,l as gi,m as St,n as dt,o as ut,p as ja,q as le,r as Mt,s as bi,t as Oa,u as Da,v as Ks,w as La,x as za,y as Fe,z as _e}from"./chunk-MXSITSOW.js";import{j as Ta,k as Ca,l as Ea}from"./chunk-LGAX5KHE.js";import"./chunk-E6TYPEML.js";import{$ as di,Aa as kt,Ba as Qt,Ca as Ns,Da as ba,Fa as ya,Ga as qs,Ha as Bs,Ia as va,Ja as wa,S as sa,W as na,X as ia,Y as oa,Ya as xa,Z as ct,Za as $a,_ as ge,_a as ka,a as _r,aa as js,ab as _t,b as Ee,ba as ra,bb as q,c as Sr,ca as ui,d as De,da as pi,e as Mr,ea as aa,f as Tr,g as Cr,h as Er,ha as la,i as Le,ia as ca,j as ws,ja as da,k as Ir,ka as ua,l as Ar,m as Pr,ma as pa,n as Rr,o as Ss,oa as mi,p as Ms,pa as ma,q as oi,qa as Ds,r as Je,ra as Ls,s as Dr,sa as zs,t as Lr,u as zr,ua as Ie,v as Fr,w as Hr,x as Rs,xa as fa,y as et,z as lt}from"./chunk-USQ22T4R.js";import{a as xs,b as $s,c as Qe,i as ze,j as ii,k as ks,l as _s,m as jr,n as Or}from"./chunk-HWQGQL4F.js";import{c as ha,d as ga,e as Xt,g as Fs,h as Vs,k as $t,m as _a,o as fi,p as Sa,q as Ma}from"./chunk-Q6HAU2TW.js";import{e as ni,h as Vr,j as Nr,o as ri,p as qr,q as Br,s as Ur,t as ai,u as se}from"./chunk-POGLCZHN.js";import{a as wr,d as l,j as D,m as a,o as kr,r as oe,s as P,t as de}from"./chunk-RU6LJ6EQ.js";import{c as ae,d as xr,e as $r}from"./chunk-W3AUBLU2.js";import{a as re}from"./chunk-HYY52EYC.js";import{Aa as ci,Ba as xt,Ca as Jr,Da as Zr,Ea as As,Fa as ea,Ga as at,Ha as Ps,Ia as Gt,Ja as ue,L as Yt,La as ta,M as Gr,Q as li,aa as Ze,f as Wr,fa as Ts,ka as Cs,ma as ke,n as Kr,o as vt,r as Yr,ua as wt,wa as Es,xa as Xr,ya as Qr,za as Is}from"./chunk-37ZY6SUA.js";import"./chunk-LVRRAJ5F.js";import"./chunk-SQE76S5B.js";var Ti=class{values={};string(t){let s=this.values[t];return typeof s=="string"?s:void 0}flag(t){return this.values[t]===!0}list(t){let s=this.values[t];return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}},Ci=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Ti;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let s=t.locales??[];if(this.locales=s.length>0?[...s]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=ni(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let n={};n.main={};let i=t.stores??{};for(let r of Object.keys(i))n[r]=i[r]??{};this.stores=n,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let o=t.profiles??{};for(let r of Object.keys(o))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=o,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},Ba=e=>new Ci(e);var it=(e,t,s)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,s),()=>e.removeEventListener?.(t,s);if(typeof e.on=="function"){let n=e.on(t,s);return typeof n=="function"?n:()=>{}}throw new TypeError("port has no addEventListener or on")};var Vp=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},n=JSON.parse(JSON.stringify(e)??"{}");if(typeof n=="object"&&n!==null&&!Array.isArray(n)){let i=n;for(let o of Object.keys(i))t[o]=i[o]}return t},Np=e=>{let t=new Error(e.message);t.name=e.name;for(let s of Object.keys(e))s!=="name"&&s!=="message"&&Reflect.set(t,s,e[s]);return t},Qs=e=>e.data,Ua=(e,t)=>({dispose:it(e,"message",n=>{let i=Qs(n);if(typeof i!="object"||i===null)return;let o=i;if(o.kind!=="request"||typeof o.id!="string"||typeof o.name!="string")return;let r=o.id,c=o.name,d=o.payload,f=g=>e.postMessage(g),m=t[c];if(typeof m!="function"){f({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let v={progress:g=>e.postMessage({kind:"progress",id:r,value:g})};Promise.resolve().then(()=>m(d,v)).then(g=>f({kind:"response",id:r,ok:!0,value:g}),g=>f({kind:"response",id:r,ok:!1,error:Vp(g)}))})}),Js=(e,t={})=>{let s=t.timeoutMs??5e3,n=t.idPrefix??"",i=0,o=!1,r=new Map,c=S=>{let M=r.get(S);if(M)return r.delete(S),M.timer!==null&&clearTimeout(M.timer),M},d=it(e,"message",S=>{let M=Qs(S);if(typeof M!="object"||M===null)return;let p=M;if(typeof p.id!="string")return;if(p.kind==="progress"){let h=r.get(p.id);h&&h.onProgress?.(p.value);return}if(p.kind!=="response")return;let u=c(p.id);u&&(p.ok?u.resolve(p.value):u.reject(Np(p.error??{name:"Error",message:"the request failed"})))}),f=()=>{if(o)return;o=!0;let S=[...r.values()];r.clear();for(let M of S)M.timer!==null&&clearTimeout(M.timer),M.reject(new Error(`rpc: closed with request "${M.name}" in flight`));d()},m=it(e,"error",f),v=it(e,"messageerror",f),g=(S,M,p={})=>{if(o)return Promise.reject(new Error(`rpc: request "${S}" sent after close`));let u=`${n}${i++}`,h=p.timeoutMs??s;return new Promise((y,x)=>{let w={name:S,resolve:y,reject:x,timer:null,onProgress:p.onProgress};h>0&&(w.timer=setTimeout(()=>{let b=c(u);b&&b.reject(new Error(`rpc: request "${S}" timed out after ${h}ms`))},h)),r.set(u,w);try{e.postMessage({kind:"request",id:u,name:S,payload:M},p.transfer)}catch(b){let _=c(u);_&&_.reject(b instanceof Error?b:new Error(String(b)))}})},$=(S,M,p={})=>{e.postMessage({kind:"request",id:`${n}${i++}`,name:S,payload:M},p.transfer)},T=()=>{m(),v()};return{request:g,post:$,close:()=>{f(),T()}}},Tt=(e,t)=>{let s=[],n=new Map,i=!1,o=0;for(let c of Object.keys(t)){let d=t[c];d!==void 0&&(n.set(c,d),s.push(d.on(f=>{i||e.postMessage({kind:"event",event:c,value:f})})))}let r=it(e,"message",c=>{let d=Qs(c);if(typeof d!="object"||d===null)return;let f=d;if(f.kind!=="event"||typeof f.event!="string")return;let m=n.get(f.event);if(!m){o++;return}i=!0;try{m.emit(f.value)}finally{i=!1}});return{dispose:()=>{r();for(let c of s)c()},ignored:()=>o}},Zt=(e,t,s,n)=>{let i=n.owner,o=[],r=!0;i&&o.push(s.subscribe(d=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:d})}));let c=it(e,"message",d=>{let f=Qs(d);if(typeof f!="object"||f===null)return;let m=f;if(m.signal===t){if(i&&m.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:s.peek()});return}!i&&m.kind==="mirror"&&(s.value=m.value)}});return o.push(c),i||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let d of o)d()}}};var qp=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","assistant.acting","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var Ha=new WeakMap,Wa=null,Zs=(e=3e3)=>new Promise(t=>{let s=Date.now(),n=()=>{let i=globalThis.carlos;if(i!==void 0){let o=Ha.get(i);if(o!==void 0){Wa=o,t(o.carlos);return}let r=Js(i.port),c={};for(let g of qp)c[g]=re();Tt(i.port,c);let d=null,m={present:!0,ready:r.request("app.info",[]).then(g=>(g!==null&&typeof g=="object"&&(d=g),g)),can:g=>d!==null&&Array.isArray(d.capabilities)&&d.capabilities.includes(g),request:(g,$)=>r.request(g,$===void 0?[]:$),on:(g,$)=>c[g]?.on($)??(()=>{}),port:i.port},v={port:i.port,carlos:m};Ha.set(i,v),Wa=v,t(m)}else Date.now()-s>e?t(null):setTimeout(n,20)};n()});var en=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Bp=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),tn=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(s=>s+s).join(""):null},Et=(e,t,s)=>{let[n,i]=[en(e),en(t)];return Bp(n.map((o,r)=>o*s+i[r]*(1-s)))},It=e=>{let t=o=>{let r=o/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[s,n,i]=en(e);return .2126*t(s)+.7152*t(n)+.0722*t(i)},Ct=(e,t)=>{let[s,n]=[It(e),It(t)].sort((i,o)=>o-i);return(s+.05)/(n+.05)};var Ei=(e,t,s)=>{for(let n=.5;n<=1;n+=.02){let i=Et(e,t,n);if(Ct(i,t)>=s)return i}return e},Ka=(e,t)=>{let[s,n,i]=en(e);return`rgba(${s}, ${n}, ${i}, ${t})`},Up=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),Hp=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Ii=(e,t="calm")=>{let s=e.roles??{},n=s.ground??e.ground??"";if(t==="bold"){let i=s.text??e.ink??"",o=It(n)<.03?s.accent??e.accent??i:i;return{layer:o,layerText:n,layerText2:Ei(n,o,4.5),layerQuiet:Et(n,o,.1),layerPrimary:n,onLayerPrimary:o}}return e.scheme==="light"||It(n)>.4?Hp:Up},Ya=(e,t,s="calm")=>{let{ground:n,ink:i,accent:o,scheme:r}=e,c=m=>Et(i,n,m),d=Ct(n,o)>=4.5?n:["#ffffff","#000000"].sort((m,v)=>Ct(v,o)-Ct(m,o))[0],f={ground:n,bar:c(.025),pane:c(.04),surface:c(.06),chrome:c(.09),raised:c(.11),field:Et("#000000",n,r==="dark"?.12:.05),hover:c(.14),scrim:Ka(Et("#000000",n,.7),.6),text:i,text2:Ei(i,n,4.5),text3:Ei(i,n,3),accent:o,onAccent:d,accentSoft:Ka(o,.2),accentText:Ct(o,n)>=4.5?o:i,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...f,...Ii({...e,roles:f},s)}};var es=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Ga="cobalt";var Xa=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Wp=(e,t="calm")=>{let s=es[e.scheme==="dark"?"night":"day"].roles;return Ya(e,{secure:s.secure,warning:s.warning,danger:s.danger,shadow1:s.shadow1,shadow2:s.shadow2,shadow3:s.shadow3,shadow4:s.shadow4},t)},sn=(e,t={})=>{let s=(typeof e=="string"?es[e]:void 0)??es[Ga],n=t.layers==="bold"?"bold":"calm",i=tn(t.ground),o=tn(t.ink),r=tn(t.accent);if(i===null&&o===null&&r===null)return{...s,roles:{...s.roles,...Ii(s,n)}};let c={scheme:i===null?s.scheme:It(i)>.35?"light":"dark",ground:i??s.ground,ink:o??s.ink,accent:r??o??s.accent};return{...s,...c,roles:Wp(c,n)}};var nn=e=>{let t=e.roles,s=i=>t[i]??"",n=Object.fromEntries(Object.entries(Xa).map(([i,o])=>["app-"+i,e.apps[o]??o]));return{name:"carlos-"+e.id,canvas:{background:s("ground"),backdrop:s("scrim")},text:{color:s("text"),secondary:s("text2"),muted:s("text3"),accent:s("accentText")},color:{primary:s("accent"),"on-primary":s("onAccent"),"primary-soft":s("accentSoft"),bar:s("bar"),pane:s("pane"),surface:s("surface"),chrome:s("chrome"),raised:s("raised"),field:s("field"),hover:s("hover"),layer:s("layer"),"layer-text":s("layerText"),"layer-text-secondary":s("layerText2"),"layer-quiet":s("layerQuiet"),"layer-primary":s("layerPrimary"),"on-layer-primary":s("onLayerPrimary"),success:s("secure"),warning:s("warning"),danger:s("danger"),...e.apps,...n},border:{color:s("hover"),width:"1px"},shadow:{1:s("shadow1"),2:s("shadow2"),3:s("shadow3"),4:s("shadow4"),field:"none",box:s("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":s("hover"),"checked-track-background":s("accent"),"thumb-background":s("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":s("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:s("text2"),"hover-color":s("text"),"hover-background":s("hover"),"selected-background":s("accent"),"selected-color":s("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":s("text3"),shadow:"none","focus-shadow":"none","focus-background":s("field"),transition:"none"},search:{background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","icon-color":s("text3"),placeholder:s("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:s("hover"),color:s("text"),"default-hover-background":s("chrome"),"primary-background":s("accent"),"primary-border-color":s("accent"),"primary-color":s("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":s("text"),"track-background":s("hover")},"empty-state":{gap:"0",padding:"16px",color:s("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:s("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":s("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":s("text3"),"hover-background":s("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:s("raised"),"border-width":"0","text-gap":"2px","label-color":s("text"),"description-color":s("text2"),"control-gap":"12px"}}}};var Tb=new Map(Object.entries(es.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Kp=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],Yp=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Gp=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Xp={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},Qa=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,n=e<600?"phone":"desktop",i=e<600?"compact":e<1200?"medium":"expanded";return{mode:n,size:i,width:e,height:t,input:{touch:s,keyboard:!s,pointer:!s}}},Qp={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},Jp=sn("night"),Zp={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},em=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],tm={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},sm={present:!0,level:76,charging:"no"},nm=e=>{let t=e,s=new Set;return{get value(){return t},set value(n){if(!Object.is(t,n)){t=n;for(let i of[...s])i(t)}},peek:()=>t,subscribe:n=>(s.add(n),n(t),()=>s.delete(n))}},im=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Ja=({id:e,name:t,kind:s=im(e),answers:n={}})=>{let i=globalThis;if(i.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof i.__carlosDev=="object"&&i.__carlosDev!==null?i.__carlosDev:{},c="carlos:game:"+e+":save",d="carlos:game:"+e+":progress",f=new Map,m=A=>{try{let V=globalThis.localStorage?.getItem(A);if(V!==void 0)return V}catch{}return f.get(A)??null},v=(A,V)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(A,V);return}}catch{}f.set(A,V)},g={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},$={...Qp},T={layout:"lines",marks:"square"},S={top:44,bottom:62},M={name:"Alan"},p={messages:"names",task:"title",weather:!0,music:!0,live:!0},u=em.map(A=>({...A})),h=JSON.parse(JSON.stringify(Zp)),y=JSON.parse(JSON.stringify(tm)),x={...sm},w={online:!0,wifi:!0,cell:!0},b={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},_=b,O=A=>b.playing?b.position+(A-b.at)/1e3:b.position,k=()=>_===null?null:{...b},I=()=>({theme:{...$},options:{...T},insets:{...S},person:{...M},now:Date.now()}),j={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},L=()=>({...j,figures:j.figures.map(A=>({...A}))}),N=(A,V)=>{let K=Array.isArray(A)?A:[A];return String(K[V])},B=A=>(A==="pause"?j.state="paused":A==="resume"&&(j.state="recording"),L()),W=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],H=40,C=()=>W.map(A=>A.action===null?{...A}:{...A,action:{...A.action}}),z=(A,V)=>{let K=W[0];return K!==void 0&&K.action!==null&&A==="fitness"&&V==="count"&&(H+=20,K.text="6,240 steps \xB7 "+String(H)+" push-ups"),C()},F=[],J=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],ie=A=>({...A,tags:[...A.tags]}),ce=A=>({...ie(A),paths:[A.name],missing:!1}),Xe=[],$e=A=>{let V=Array.isArray(A)?A[0]:A;return typeof V=="object"&&V!==null&&!Array.isArray(V)?V:{}},He=new Map,Ut=A=>{if(typeof A!="string")throw new Error("nothing to write");let V=atob(A),K=new Uint8Array(V.length);for(let Z=0;Z<V.length;Z+=1)K[Z]=V.charCodeAt(Z);return K},jp=A=>{let V="";for(let K of A)V+=String.fromCharCode(K);return btoa(V)};He.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),He.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let Op={"app.info":()=>({...g}),"system.battery":()=>({...x}),"system.network":()=>({...w}),notify:()=>null,"lock.info":()=>({theme:{...$},privacy:{...p},pinRequired:!1,now:Date.now()}),"lock.lines":()=>u,"lock.glance":()=>h,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>k(),"lock.music.toggle":()=>{let A=Date.now();return Object.assign(b,{position:O(A),at:A,playing:!b.playing}),k()},"lock.music.next":()=>k(),"lock.music.previous":()=>k(),"lock.workout":()=>L(),"lock.workout.control":A=>B(N(A,0)),"lock.live":()=>C(),"lock.live.action":A=>z(N(A,0),N(A,1)),"home.info":()=>I(),"home.lines":()=>u,"home.apps":()=>y,"home.music":()=>k(),"home.music.toggle":()=>{let A=Date.now();return Object.assign(b,{position:O(A),at:A,playing:!b.playing}),k()},"home.music.next":()=>k(),"home.music.previous":()=>k(),"home.workout":()=>L(),"home.workout.control":A=>B(N(A,0)),"home.live":()=>C(),"home.live.action":A=>z(N(A,0),N(A,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":A=>(typeof document<"u"&&(document.title=String(A)),null),"games.save":A=>(v(c,JSON.stringify(A)),!0),"games.load":()=>{let A=m(c);if(A===null)return null;try{return{data:JSON.parse(A),intact:!0}}catch{return null}},"games.progress":A=>(v(d,JSON.stringify(A)),!0),"games.progressRead":()=>{let A=m(d);if(A===null)return null;try{return{progress:JSON.parse(A),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":A=>{let V={tap:10,drop:30,win:80},K=globalThis.navigator;return typeof K?.vibrate=="function"&&K.vibrate(V[String(A)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":A=>{let V=$e(A),K=String(V.path??""),Z=He.get(K);if(Z===void 0)throw new Error("no such file");return V.as==="bytes"?{data:jp(Z)}:{text:new TextDecoder().decode(Z)}},"files.write":A=>{let V=$e(A),K=String(V.path??""),Z=typeof V.text=="string"?new TextEncoder().encode(V.text):Ut(V.data);return He.set(K,Z),!0},"files.stat":A=>{let V=String($e(A).path??""),K=He.get(V);return K===void 0?V.length===0||V.endsWith("/Projects")||V.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:K.length,mtime:Date.now()}},"media.pick":()=>({items:J.slice(0,2).map(ie)}),"media.transcode":A=>{let V=$e(A),K=String(V.path??""),Z=typeof V.to=="string"?V.to:K.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>yt["media.transcode"].emit({input:K,output:Z,pct:100,state:"done"}),0),{path:Z}},"library.list":()=>({items:J.map(ie),total:J.length}),"library.search":A=>{let V=String($e(A).query??"").toLowerCase();return J.filter(K=>K.title.toLowerCase().includes(V)||K.name.toLowerCase().includes(V)).map(ie)},"library.get":A=>{let V=$e(A),K=typeof V.path=="string"?V.path.split("/").pop()??"":"",Z=K.length>0?J.find(We=>We.name===K):J.find(We=>We.hash===String(V.hash??""));return Z===void 0?null:ce(Z)},"library.thumbs":()=>({thumbs:[]}),"library.update":A=>{let V=$e(A),K=J.find(Z=>Z.hash===String(V.hash??""));if(K===void 0)throw new Error("no such asset");return typeof V.title=="string"&&(K.title=V.title),Array.isArray(V.tags)&&(K.tags=V.tags.map(String)),typeof V.notes=="string"&&(K.notes=V.notes),ce(K)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":A=>{let V=String($e(A).hash??""),K=J.find(Z=>Z.hash===V);return K!==void 0&&K.hasTranscript?{text:"A field recording."}:null},"library.transcribe":A=>{let V=String($e(A).hash??"");if(J.find(Fp=>Fp.hash===V)===void 0)throw new Error("no such asset");let Z="dev-transcribe-"+String(Xe.length+1),We={id:Z,hash:V,state:"done",pct:100};return Xe.push(We),setTimeout(()=>yt["library.transcribe"].emit({...We}),0),{id:Z}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:Xe.map(A=>({...A}))}),"tasks.contribute":A=>{let V=$e(A).tasks;return F=Array.isArray(V)?V.filter(K=>typeof K=="object"&&K!==null).map(K=>({...K})):[],!0},"tasks.contributed":()=>({tasks:F.map(A=>({...A}))})},gr=s==="home"?Gp:s==="lockscreen"?Yp:["system.battery","system.theme","system.window"],Ht={},Dp={"lock.theme":$,"lock.lines":u,"lock.music":k(),"lock.workout":L(),"lock.live":C(),"lock.glance":h,"home.info":I(),"home.lines":u,"home.apps":y,"home.music":k(),"home.workout":L(),"home.live":C(),"system.battery":x,"system.theme":Jp,"system.window":Qa()};for(let A of gr){let V=n[A];Ht[A]=nm(V===void 0?Dp[A]:V())}let br={};for(let A of Kp){let V=n[A]??Op[A];br[A]=(...K)=>{console.info("carlos (dev):",A);let Z=V===void 0?null:V(...K),We=Ht[Xp[A]??A];return We!==void 0&&(We.value=Z),Z}}let yt={"lock.pin":re(),"lock.wake":re(),"app.paused":re(),"app.resumed":re(),"library.changed":re(),"library.transcribe":re(),"media.transcode":re(),"tasks.done":re(),"assistant.acting":re()},yr=new MessageChannel,Wt=yr.port1,vs=yr.port2,Kt=[Ua(Wt,br)];for(let A of gr){let V=Ht[A];V!==void 0&&Kt.push(Zt(Wt,A,V,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let A=()=>{let V=Ht["system.window"];V!==void 0&&(V.value=Qa())};globalThis.addEventListener("resize",A),Kt.push({dispose:()=>globalThis.removeEventListener("resize",A)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let A=()=>yt[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",A),Kt.push({dispose:()=>document.removeEventListener("visibilitychange",A)})}Kt.push(Tt(Wt,yt));let si=Js(vs,{idPrefix:"dev:"}),Lp=si.request("app.info",[]);i.carlos={present:!0,ready:Lp,can:()=>!0,request:(A,V)=>si.request(A,V===void 0?[]:V),on:(A,V)=>yt[A]?.on(V)??(()=>{}),port:vs};let vr=(A,V)=>{let K=Ht[A];K!==void 0?K.value=V:yt[A]?.emit(V),A==="lock.theme"&&Object.assign($,V)},zp=()=>{for(let A of Kt)try{A.dispose()}catch{}si.close(),typeof Wt.close=="function"&&Wt.close(),typeof vs.close=="function"&&vs.close(),Reflect.get(globalThis,"carlos")===i.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:vr}),{emit:vr,close:zp}};var om=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},rm=e=>nn(e),Za=e=>{let t=ae(null),s=()=>{let o=t.value;if(!om(o))return;Sr(rm(o)),Mr(o.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=o.scheme,r.dataset.colors=o.id)},n=$r(s);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",s,{once:!0});let i=Zt(e.port,"system.theme",t,{owner:!1});return()=>{n.dispose(),i.dispose()}};var Ai=e=>e.replace(/\/+$/,""),el={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},tl=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",ts=class{entries=new Map;async read(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){this.entries.set(t,s)}async delete(t){let s=`${Ai(t)}/`;for(let n of[...this.entries.keys()])(n===t||n.startsWith(s))&&this.entries.delete(n)}async list(t){let s=Ai(t),n=s===""?"":`${s}/`,i=new Set;for(let r of this.entries.keys()){if(!r.startsWith(n))continue;let c=r.slice(n.length),d=c.indexOf("/");i.add(d<0?c:c.slice(0,d))}let o=[];for(let r of[...i].sort()){let c=`${s}/${r}`,d=this.entries.get(c);o.push({path:c,name:r,kind:d===void 0?"dir":"file",size:typeof d=="string"?d.length:d?.size??0,modified:0})}return o}async exists(t){if(this.entries.has(t))return!0;let s=`${Ai(t)}/`;for(let n of this.entries.keys())if(n.startsWith(s))return!0;return!1}};var sl=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",am=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("").slice(0,24)},on=class{constructor(t,s){this.files=t,this.root=s}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let s=sl(t.name??""),n=await am(await t.arrayBuffer()),i=`${this.prefix(n)}.${s}`;return await this.files.exists(i)||await this.files.write(i,t),await this.files.write(`${this.prefix(n)}.md`,JSON.stringify({type:"asset",hash:n,ext:s,kind:tl(s),mimeType:t.type||el[s]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${n}.${s}`}libraryHashFromUri(t){let s=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return s?s[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),s=[];for(let n of t){if(n.kind!=="file"||/\.(md|json)$/i.test(n.name))continue;let[i]=n.name.split("."),o=sl(n.name);s.push({uri:`file:///media/_library/${n.name}`,hash:i,name:n.name,title:n.name,kind:tl(o),ext:o,size:n.size,mimeType:el[o]||"application/octet-stream"})}return s}async readTranscript(t){let s=this.newHashSource(t),n=await this.files.read(`${this.prefix(s)}.transcript.json`);if(n===null)return null;try{return JSON.parse(n)}catch{return null}}async removeFromLibrary(t){let s=this.newHashSource(t);if(s==="")return 0;let n=`${s}.`,i=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),o=0;for(let r of i)r.name.startsWith(n)&&(await this.files.delete(r.path),o+=1);return o}importerFor(t){return null}async runImporter(){return null}};var me=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},pe=e=>typeof e=="string"?e:"",ss=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",lm=e=>{let t="";for(let s of e)t+=String.fromCharCode(s);return btoa(t)},Pi=e=>{let t=atob(e),s=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)s[n]=t.charCodeAt(n);return s},nl=async e=>{try{let s=me(await e.ready).served;return typeof s=="number"?s:0}catch{return 0}},rn=(e,t)=>{try{return e.can(t)}catch{return!1}},il=e=>({async read(t){try{let s=me(await e.request("files.read",[{path:t,as:"text"}]));return typeof s.text=="string"?s.text:null}catch{return null}},async readBlob(t){try{let s=me(await e.request("files.read",[{path:t,as:"bytes"}])),n=pe(s.data);if(n==="")return null;let i=Pi(n);return new Blob([i.buffer],{type:kt(ss(t))})}catch{return null}},async write(t,s){typeof s=="string"?await e.request("files.write",[{path:t,text:s}]):await e.request("files.write",[{path:t,data:lm(new Uint8Array(await s.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let s=me(await e.request("files.list",[t]));return(Array.isArray(s.entries)?s.entries:[]).map(i=>{let o=me(i),r=pe(o.name),c=o.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:c?"dir":"file",size:typeof o.size=="number"?o.size:0,modified:typeof o.modified=="number"?o.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var cm=["project.json","timeline.json","assets/photo.png"],dm=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},um=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},pm=async e=>{let t=typeof location>"u"?null:new URL(`/seed/${e}/`,location.href);if(t!==null)try{if((await fetch(new URL("project.json",t),{method:"HEAD"})).ok)return t}catch{}return new URL(`../../public/seed/${e}/`,import.meta.url)},ol=async(e,t,s="demo")=>{let n=await pm(s);for(let i of cm){let o=new URL(i,n).href;await e.write(`${t}/Projects/${s}/${i}`,i.endsWith(".png")?await um(o):await dm(o))}};var mm=4e3,an=ae(null),ns=null,rl=(e,t=mm)=>{if(ns!==null&&clearTimeout(ns),ns=null,an.value=e,e===null)return;let s=setTimeout(()=>{ns=null,an.value=null},t);typeof s=="object"&&s!==null&&"unref"in s&&typeof s.unref=="function"&&s.unref(),ns=s};var al=(e,t,s)=>{let n=st(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i+s*n,e.out==null&&(t.out=Number(t.in)+pt(t)*n)):(e.type==="video"||e.in!=null||e.out!=null)&&(t.in=i+s*n)},ll=(e,t,s)=>{let n=st(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i,t.out=i+s*n):e.out!=null&&(t.out=i+s*n)},fm=(e,t,s,n,i)=>{let o=Number(e.start)||0,r=pt(e),c=o+r,d=o<t?o:o<s?t:o-n,f=c<=t?c:c<=s?t:c-n;if(f<=d)return[];let m=Array.isArray(e.pages)?e.pages:[],v=[];for(let $ of m){let T=[];for(let S of $.words||[]){let M=o+S.start,p=o+S.end;if(p>t&&M<s)continue;let u=M>=s?M-n:M,h=p>=s?p-n:p;T.push({...S,start:u-d,end:h-d})}T.length&&v.push({...$,start:T[0].start,end:T[T.length-1].end,words:T})}if(!v.length)return[];let g=Ne(e);return g.id=e.id||yi(i,"captions"),g.start=d,g.duration=f-d,g.pages=v,g.source&&(g.source={...g.source,windowMs:f-d}),[g]},hm=(e,t,s)=>{let n=s-t,i=structuredClone(e),o=Va(i),r=[];for(let c of Fa(i)){let d=String(c.type||"");if(d==="group"){r.push(c);continue}let f=Number(c.start)||0,m=pt(c),v=f+m;if(v<=t){r.push(c);continue}if(f>=s){r.push({...c,start:f-n});continue}if(!(f>=t&&v<=s)){if(d==="captions"){r.push(...fm(c,t,s,n,o));continue}if(f<t&&v>s){let g=t-f,$=v-s,T=Ne(c),S=Ne(c);S.duration=g,ll(T,S,g);let M=Ne(c);M.id=yi(o,String(c.id||"clip")),M.start=t,M.duration=$,al(T,M,s-f),r.push(S,M);continue}if(f<t&&v<=s){let g=t-f;if(g<=0)continue;let $=Ne(c);$.duration=g,ll(c,$,g),r.push($);continue}if(f>=t&&f<s&&v>s){let g=v-s;if(g<=0)continue;let $=Ne(c);$.start=t,$.duration=g,al(c,$,s-f),r.push($);continue}r.push(c)}}return r},ln=(e,t)=>{let s=Fe(e,"cutRange");if(!t||typeof t!="object")throw new Error("cutRange: range must have startMs and endMs");let n=nt("cutRange",t.startMs,"startMs"),i=Jt("cutRange",t.endMs,"endMs");if(i<=n)throw new Error("cutRange: endMs must be greater than startMs");let o=Ae(s);if(o<=0)throw new Error("cutRange: the timeline has no duration to cut");if(n>=o)throw new Error(`cutRange: startMs (${n}) must be before the timeline's end (${o})`);let r=Math.min(i,o),c=r-n;if(c<=0)throw new Error("cutRange: the range is empty inside the timeline");let d=structuredClone(s);d.layers=hm(d,n,r);let f=Math.max(0,o-c);return d.meta={...d.meta,duration:f},Array.isArray(d.markers)&&(d.markers=d.markers.filter(m=>!(m.ms>=n&&m.ms<r)).map(m=>m.ms>=r?{...m,ms:m.ms-c}:m)),{timeline:d,summary:{removedMs:c,before:o,after:f}}},gm=(e,t,s)=>{let n=Number(t.start)||0;if(!za(n))throw new Error("wordsToRanges: clip must have a numeric start");let i=Number(t.in)||0,o=st(t),r=[...new Set(s.filter(f=>Number.isInteger(f)&&f>=0&&f<e.words.length))].sort((f,m)=>f-m),c=[],d=-2;for(let f of r){let m=e.words[f],v=n+(m.start*1e3-i)/o,g=n+(m.end*1e3-i)/o;if(g<=0||(v=Math.round(Math.max(0,v)),g=Math.round(g),g<=v))continue;let $=c[c.length-1];$&&(f===d+1||v<=$.endMs)?$.endMs=Math.max($.endMs,g):c.push({startMs:v,endMs:g,index:f}),d=f}return c.map(({startMs:f,endMs:m})=>({startMs:f,endMs:m}))},mt=(e,t,s)=>{let n=_e(e,"wordsToRanges");if(!t||typeof t!="object")throw new Error("wordsToRanges: clip must be an object with a start");if(!s||typeof s!="object")throw new Error("wordsToRanges: range must have from and to");let i=n.words.length;if(!Number.isInteger(s.from)||!Number.isInteger(s.to))throw new Error("wordsToRanges: from and to must be integer word indexes");if(s.from<0||s.to<0||s.from>=i||s.to>=i)throw new Error(`wordsToRanges: word indexes must be between 0 and ${Math.max(0,i-1)}`);if(s.from>s.to)throw new Error("wordsToRanges: from must not be after to");let o=t,r=[];for(let c=s.from;c<=s.to;c+=1)r.push(c);return gm(n,o,r)},is=(e,t)=>{let s=Ae(e),n=Gs(t),i=e,o=0;for(let r=n.length-1;r>=0;r-=1){let c=ln(i,n[r]);i=c.timeline,o+=c.summary.removedMs}return{timeline:i,summary:{removedMs:o,before:s,after:Ae(i)}}},Ri=(e,t)=>{let s=Fe(e,"cutWords");if(!t||typeof t!="object")throw new Error("cutWords: options must include clipId, transcript, from and to");let n=Ve(s,t.clipId,"cutWords"),i=_e(t.transcript,"cutWords"),o=mt(i,n,{from:t.from,to:t.to});if(!o.length)throw new Error("cutWords: no transcript words in that range fall inside the clip");let r=is(s,o),c=i.words.slice(t.from,t.to+1).map(d=>d.text);return{timeline:r.timeline,summary:{...r.summary,words:c}}};var bm=new Set(["um","uh","erm","hmm"]),ym=new Set(["h\xE3","ahn","\xE9","n\xE9","tipo"]),vm=e=>e.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,""),wm=(e,t)=>{let s=e==null?"en":String(e).toLocaleLowerCase();if(s.startsWith("pt"))return"pt";if(s.startsWith("en"))return"en";throw new Error(`${t}: language "${String(e)}" is not supported (use "en" or "pt")`)},xm=(e,t)=>t==="pt"?ym.has(e):bm.has(e),cl=(e,t={})=>{let s=_e(e,"findFillers");if(!t||typeof t!="object")throw new Error("findFillers: options must include language");let n=wm(t.language,"findFillers"),i=[],o=s.words.map(r=>vm(r.text));for(let r=0;r<o.length;r+=1){if(xm(o[r],n)){i.push(r);continue}n==="en"&&o[r]==="you"&&o[r+1]==="know"&&(i.push(r,r+1),r+=1)}return i},ji=(e,t)=>{let s=Fe(e,"removeFillers");if(!t||typeof t!="object")throw new Error("removeFillers: options must include clipId, transcript and language");let n=Ve(s,t.clipId,"removeFillers"),i=_e(t.transcript,"removeFillers"),o=cl(i,{language:t.language}),r=Ae(s);if(!o.length)return{timeline:structuredClone(s),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let c=[],d=o[0],f=o[0],m=(T,S)=>{let M=mt(i,n,{from:T,to:S});c.push(...M)};for(let T=1;T<o.length;T+=1){let S=o[T];if(S===f+1){f=S;continue}m(d,f),d=S,f=S}m(d,f);let v=Gs(c);if(!v.length)return{timeline:structuredClone(s),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let g=is(s,v),$=o.map(T=>i.words[T].text);return{timeline:g.timeline,summary:{...g.summary,words:$,removed:$,indexes:o}}};var dl=(e,t)=>{let s=_e(e,"findPauses");if(!t||typeof t!="object")throw new Error("findPauses: options must include longerThanMs");let n=nt("findPauses",t.longerThanMs,"longerThanMs"),i=[];for(let o=0;o<s.words.length-1;o+=1){let r=s.words[o],c=s.words[o+1],d=Math.round(r.end*1e3),f=Math.round(c.start*1e3),m=f-d;m<=n||i.push({startMs:d,endMs:f,gapMs:m,beforeIndex:o,afterIndex:o+1,before:r.text,after:c.text,atMs:d})}return i},Oi=(e,t)=>{let s=Fe(e,"tightenPauses");if(!t||typeof t!="object")throw new Error("tightenPauses: options must include clipId, transcript, longerThanMs and keepMs");let n=Ve(s,t.clipId,"tightenPauses"),i=_e(t.transcript,"tightenPauses"),o=nt("tightenPauses",t.longerThanMs,"longerThanMs"),r=nt("tightenPauses",t.keepMs,"keepMs");if(r>o)throw new Error("tightenPauses: keepMs must not be longer than longerThanMs");let c=Ae(s),d=Number(n.start)||0,f=Number(n.in)||0,m=st(n),v=dl(i,{longerThanMs:o}),g=[],$=[];for(let S of v){let M=d+(S.startMs-f)/m,p=d+(S.endMs-f)/m;if(p<=0)continue;let u=Math.max(0,M),h=p-u;if(h<=o)continue;let y=Math.round(u+r/2),x=Math.round(p-r/2);if(x<=y)continue;let w=Math.round(u);g.push({startMs:y,endMs:x,at:w,beforeMs:Math.round(h),afterMs:r,beforeWord:S.before,afterWord:S.after}),$.push({at:w,beforeMs:Math.round(h),afterMs:r,before:S.before,after:S.after,beforeWord:S.before,afterWord:S.after,words:{before:S.before,after:S.after}})}if(!g.length)return{timeline:structuredClone(s),summary:{removedMs:0,before:c,after:c,pauses:[]}};let T=is(s,g);return{timeline:T.timeline,summary:{...T.summary,pauses:$}}};var ul=e=>10**(e/20),Di=(e,t)=>{let s=Fe(e,"duckUnderVoice");if(!t||typeof t!="object")throw new Error("duckUnderVoice: options must include musicClipId, voiceClipId, transcript and db");let n=Ve(s,t.musicClipId,"duckUnderVoice"),i=Ve(s,t.voiceClipId,"duckUnderVoice"),o=_e(t.transcript,"duckUnderVoice"),r=Jt("duckUnderVoice",t.db,"db"),c=nt("duckUnderVoice",t.rampMs===void 0?150:t.rampMs,"rampMs"),d=Ae(s),f=Number(i.start)||0,m=Number(i.in)||0,v=st(i),g=[];for(let b of o.words){let _=f+(b.start*1e3-m)/v,O=f+(b.end*1e3-m)/v;if(O<=0)continue;let k=Math.max(0,_);O>k&&g.push({startMs:k,endMs:O})}g.sort((b,_)=>b.startMs-_.startMs);let $=[];for(let b of g){let _=$[$.length-1];_&&b.startMs-_.endMs<400?_.endMs=Math.max(_.endMs,b.endMs):$.push({...b})}let T=Number(n.start)||0,S=pt(n),M=ul(-Math.abs(r)),p=1,u=new Map;S>0&&(u.set(0,p),u.set(Math.round(S),p));let h=[];for(let b of $){let _=Math.max(b.startMs,T),O=Math.min(b.endMs,T+S);if(O<=_)continue;let k=_-T,I=O-T;h.push({startMs:Math.round(k+T),endMs:Math.round(I+T)}),k<=0?u.set(0,M):(u.set(Math.round(Math.max(0,k-c)),p),u.set(Math.round(k),M)),I>=S?u.set(Math.round(S),M):(u.set(Math.round(I),M),u.set(Math.round(Math.min(S,I+c)),p))}let y=[...u.entries()].sort((b,_)=>b[0]-_[0]).map(([b,_])=>({t:b,value:_})),x=structuredClone(s),w=x.layers.findIndex(b=>b.id===n.id);if(w>=0){let b=Ne(n);b.keyframes=vi(b,"volume",y),x.layers=x.layers.map((_,O)=>O===w?b:_)}return{timeline:x,summary:{before:d,after:Ae(x),spans:h,db:r,gain:M,keyframes:y.length}}},Li=(e,t)=>{let s=Fe(e,"setVolume");if(!t||typeof t!="object")throw new Error("setVolume: options must include clipId and db");let n=Ve(s,t.clipId,"setVolume"),i=Jt("setVolume",t.db,"db"),o=ul(i),r=pt(n),c=r>0?[{t:0,value:o},{t:Math.round(r),value:o}]:[{t:0,value:o}],d=structuredClone(s),f=Ne(n);f.keyframes=vi(f,"volume",c),f.type==="audio"&&(f.gain=o),d.layers=d.layers.map(v=>v.id===n.id?f:v);let m=Number(n.gain??n.volume??1);return{timeline:d,summary:{clipId:String(n.id||t.clipId),db:i,gain:o,before:m,after:o}}};var pl=e=>/[.!?]["')\]]?$/.test(e.trim()),$m=e=>{if(typeof e=="string")return e.split(/\s+/).map(Ys).filter(Boolean);if(Array.isArray(e))return e.flatMap(t=>typeof t=="string"?t.split(/\s+/):[]).map(Ys).filter(Boolean);throw new Error("findMoments: words must be a string or an array of strings")},zi=(e,t)=>{let s=_e(e,"findMoments"),n=$m(t);if(!n.length)throw new Error("findMoments: words must not be empty");let i=s.words.map(r=>Ys(r.text)),o=[];for(let r=0;r<=i.length-n.length;r+=1){let c=!0;for(let $=0;$<n.length;$+=1)if(i[r+$]!==n[$]){c=!1;break}if(!c)continue;let d=r+n.length-1,f=r;for(;f>0&&!pl(s.words[f-1].text);)f-=1;let m=d;for(;m<s.words.length-1&&!pl(s.words[m].text);)m+=1;let v=Math.round(s.words[r].start*1e3),g=Math.round(s.words[d].end*1e3);o.push({startMs:v,endMs:g,atMs:v,ms:v,startIndex:r,endIndex:d,text:s.words.slice(r,d+1).map($=>$.text).join(" "),sentence:s.words.slice(f,m+1).map($=>$.text).join(" ")}),r=d}return o};var hl=null,gl=e=>{hl=e==null||e===""?null:String(e)},ee=e=>e!==null&&typeof e=="object"?e:{},Se=(e,t)=>{let s=e[t];return typeof s=="string"?s:""},te=(e,t)=>{let s=Se(e,t).trim();if(s.length===0)throw new Error(`${t} is required`);return s},Pe=(e,t)=>{let s=e[t];if(typeof s!="number"||!Number.isFinite(s))throw new Error(`${t} must be a number`);return s},cn=(e,t)=>{let s=e[t];if(s!=null){if(typeof s!="number"||!Number.isFinite(s))throw new Error(`${t} must be a number`);return s}},qe=e=>Math.round(e*1e3),ml=e=>{let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},fl=e=>{let t=e?.meta?.duration;return typeof t=="number"&&Number.isFinite(t)?t:0},km=e=>(e?.layers??[]).map(t=>({id:t.id,type:t.type,start:t.start??0,duration:t.duration??0,...typeof t.text=="string"?{text:t.text}:{}})),_m=e=>({slug:e.slug,name:e.name,kind:e.kind||"video",updatedAt:e.updatedAt??null}),os=(e,t)=>(e.layers??[]).find(s=>s&&s.id===t),Sm=120,Fi=e=>{if(!e)return[];let t=Number(e.start)||0,s=e.type==="audio"&&e.out!=null?Number(e.out)-(Number(e.in)||0):Number(e.duration)||0;return s>0?[{startMs:t,endMs:t+s}]:[]},Mm=(e,t,s)=>{let n=ee(t);if(e==="tighten_pauses")return(Array.isArray(n.pauses)?n.pauses:[]).flatMap(o=>{let r=Number(ee(o).at);return Number.isFinite(r)?[{startMs:r,endMs:r+Sm}]:[]});if(e==="split_at")return(Array.isArray(n.clips)?n.clips:[]).flatMap(o=>{let r=ee(o);return[r.clipId,r.newClipId].filter(d=>typeof d=="string").flatMap(d=>Fi(os(s,String(d))))});if(e==="trim_clip"||e==="move_clip"||e==="set_volume"||e==="add_text"){let i=typeof n.clipId=="string"?n.clipId:"";return i?Fi(os(s,i)):[]}return[]},Tm=(e,t,s)=>{let n=Array.isArray(s)?s.filter(c=>Number.isInteger(c)):[],i=[...new Set(n)].sort((c,d)=>c-d),o=[];for(let c=0;c<i.length;){let d=c;for(;d+1<i.length&&i[d+1]===i[d]+1;)d+=1;o.push(...mt(e,t,{from:i[c],to:i[d]})),c=d+1}o.sort((c,d)=>c.startMs-d.startMs);let r=[];for(let c of o){let d=r[r.length-1];d&&c.startMs<=d.endMs?d.endMs=Math.max(d.endMs,c.endMs):r.push({...c})}return r},bl=(e,t={})=>{let s=t.history??Ur,n=t.library??xa,i=t.projectFile??Kr,o=t.reverted??di,r=t.toPath??(t.projectFile===void 0?pa:p=>p),c=new Map,d=new Set,f=async p=>{let u=c.get(p);if(u!==void 0)return u;for(let h of await e.listProjects({kinds:["video"]})){let y=await e.renderStatus(h.slug);if(y.rendering===p||(y.renders??[]).some(x=>x.id===p))return h.slug}return null},m=async p=>{if(!d.has(p)){d.add(p);try{await s.loadHistory(r(i(p,"history.json")))}catch{}}},v=p=>i(p,"timeline.json"),g=p=>r(i(p,"history.json")),$=async p=>{let u=await e.readProject({slug:p});if(!u.timeline)throw new Error(`project "${p}" has no timeline`);return u.timeline},T=async p=>{let u=typeof p.src=="string"?p.src:"",h=u.length>0?n.libraryHashFromUri(u):null;if(!h)return{words:[]};let y=await n.readTranscript(h);return y&&Array.isArray(y.words)?{words:y.words.map(x=>({text:String(x.text),start:Number(x.start),end:Number(x.end)}))}:{words:[]}},S=async(p,u)=>{if(u.length>0){let h=os(p,u);if(!h)throw new Error(`no clip with id "${u}"`);return{layer:h,transcript:await T(h)}}for(let h of p.layers??[]){if(!h||h.type!=="video"&&h.type!=="audio")continue;let y=await T(h);if(y.words.length>0)return{layer:h,transcript:y}}throw new Error("no clip with a transcript in this project")},M=async(p,u,h)=>{await m(p);let y=await $(p),x=fl(y),w=await h(y),b=fl(w.timeline),_=hl,O=_!==null?"carlos":"tool",k=v(p);await s.snapshot([r(k)],u,()=>e.writeTimeline({slug:p,timeline:w.timeline}),{author:O,task:_,summary:w.summary}),await s.saveHistory(g(p)),o.emit({uri:k});let I=w.ranges??Mm(u,w.summary,w.timeline);rl({ranges:I,label:u,by:O});let j=s.steps().at(-1),L=j===void 0?{}:{undo:{tool:"undo_changes",input:{slug:p,since:j.id}}};return{changed:u,before:ml(x),after:ml(b),summary:w.summary,...L}};return[{name:"list_projects",title:"List video projects",description:"List the person's video projects, newest first.",input:{},annotations:{readOnly:!0},execute:async()=>({projects:(await e.listProjects({kinds:["video"]})).map(_m)})},{name:"describe_project",title:"Describe a video project",description:"Read a video project's layers, duration and canvas size by its slug.",input:{slug:l.string({required:!0})},annotations:{readOnly:!0},execute:async p=>{let u=te(ee(p),"slug");await m(u);let h=await e.readProject({slug:u}),y=h.timeline?.meta;return{slug:h.slug,name:h.project.name,kind:h.project.kind||"video",duration:y?.duration??0,size:{width:y?.width??0,height:y?.height??0},layers:km(h.timeline)}}},{name:"make_project",title:"Make a video project",description:"Create a video project, blank or from a template, and answer its slug.",input:{name:l.string({required:!0}),template:l.string(),format:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=Se(u,"template").trim(),y=Se(u,"format").trim(),x=await e.createProject({name:Se(u,"name").trim(),kind:"video",...h.length>0?{templateId:h}:{},...y.length>0?{format:y}:{}});return{slug:x.slug,kind:x.kind||"video",ok:x.ok!==!1}}},{name:"render",title:"Render a video",description:"Start rendering a video project in the app; it runs in the background and takes time. Answer its render id and poll render_status for completion.",input:{slug:l.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=te(ee(p),"slug");await m(u);let h=e.startProjectRender({slug:u});return c.set(h.id,u),{id:h.id,slug:u,started:h.started!==!1}}},{name:"render_status",title:"Render status",description:"Report whether a render has finished, and its entry once it has, by the id a render call answered.",input:{id:l.string({required:!0})},annotations:{readOnly:!0},execute:async p=>{let u=Se(ee(p),"id").trim(),h=await f(u);if(h===null)return{id:u,slug:null,rendering:!1,render:null};await m(h);let y=await e.renderStatus(h);return{id:u,slug:h,rendering:y.rendering===u,render:(y.renders??[]).find(x=>x.id===u)??null}}},{name:"read_transcript",title:"Read a video's transcript",description:"Read the words of a clip's transcript, with their indexes and times in seconds.",input:{slug:l.string({required:!0}),clip:l.string()},annotations:{readOnly:!0},execute:async p=>{let u=ee(p),h=te(u,"slug");await m(h);let y=await $(h),{layer:x,transcript:w}=await S(y,Se(u,"clip").trim());return{slug:h,clip:x.id,words:w.words.map((b,_)=>({index:_,text:b.text,start:b.start,end:b.end}))}}},{name:"find_moments",title:"Find moments in a video",description:"Find where a word or phrase is said in the project's transcript, with each match's time and sentence.",input:{slug:l.string({required:!0}),words:l.string({required:!0})},annotations:{readOnly:!0},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=u.words,x=Array.isArray(y)?y.filter(k=>typeof k=="string"):typeof y=="string"?y:"";if(Array.isArray(x)&&x.length===0||typeof x=="string"&&x.trim().length===0)throw new Error("words is required");await m(h);let w=await $(h),{layer:b,transcript:_}=await S(w,""),O=zi(_,x);return{slug:h,clip:b.id,moments:O.map(k=>({start:k.startMs/1e3,end:k.endMs/1e3,at:k.atMs/1e3,startIndex:k.startIndex,endIndex:k.endIndex,text:k.text,sentence:k.sentence}))}}},{name:"list_changes",title:"List a video's changes",description:"Read a project's history: each change, its id, label, who made it, its task, time and summary.",input:{slug:l.string({required:!0})},annotations:{readOnly:!0},execute:async p=>{let u=te(ee(p),"slug");return await m(u),{slug:u,changes:s.steps().map(h=>({id:h.id,label:h.label,author:h.author,task:h.task,time:h.time,summary:h.summary}))}}},{name:"remove_fillers",title:"Remove filler words",description:"Cut the filler words (um, uh, tipo, n\xE9\u2026) from the clip's transcript and the same spans from the timeline.",input:{slug:l.string({required:!0}),language:l.string(),clip:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=Se(u,"language").trim(),x=Se(u,"clip").trim();return M(h,"remove_fillers",async w=>{let b=await S(w,x),_=ji(w,{clipId:String(b.layer.id),transcript:b.transcript,...y.length>0?{language:y}:{}});return{..._,ranges:Tm(b.transcript,b.layer,ee(_.summary).indexes)}})}},{name:"tighten_pauses",title:"Tighten long pauses",description:"Shorten every pause longer than a length to a kept length, in seconds.",input:{slug:l.string({required:!0}),longer_than:l.number({required:!0}),keep:l.number({required:!0}),clip:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=qe(Pe(u,"longer_than")),x=qe(Pe(u,"keep")),w=Se(u,"clip").trim();return M(h,"tighten_pauses",async b=>{let _=await S(b,w);return Oi(b,{clipId:String(_.layer.id),transcript:_.transcript,longerThanMs:y,keepMs:x})})}},{name:"cut_words",title:"Cut words",description:"Cut the transcript words from one word index to another and their video; captions follow.",input:{slug:l.string({required:!0}),from:l.number({required:!0}),to:l.number({required:!0}),clip:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=Pe(u,"from"),x=Pe(u,"to");if(!Number.isInteger(y)||!Number.isInteger(x))throw new Error("from and to must be whole word indexes");let w=Se(u,"clip").trim();return M(h,"cut_words",async b=>{let _=await S(b,w);return{...Ri(b,{clipId:String(_.layer.id),transcript:_.transcript,from:y,to:x}),ranges:mt(_.transcript,_.layer,{from:y,to:x})}})}},{name:"cut_range",title:"Cut a span of time",description:"Cut a span of time from every layer and ripple what follows left.",input:{slug:l.string({required:!0}),start:l.number({required:!0}),end:l.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=qe(Pe(u,"start")),x=qe(Pe(u,"end"));return M(h,"cut_range",w=>{let b=ln(w,{startMs:y,endMs:x});return{...b,ranges:[{startMs:y,endMs:Math.min(x,b.summary.before)}]}})}},{name:"duck_music",title:"Duck music under the voice",description:"Lower the music bed under the voice's words by decibels, ramping down before and up after each span.",input:{slug:l.string({required:!0}),db:l.number(),music:l.string(),clip:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=cn(u,"db")??12,x=Se(u,"music").trim(),w=Se(u,"clip").trim();return M(h,"duck_music",async b=>{let _=await S(b,w),O=String(_.layer.id),k;if(x.length>0){if(!os(b,x))throw new Error(`no clip with id "${x}"`);k=[x]}else if(k=(b.layers??[]).filter(B=>B&&B.type==="audio"&&String(B.id)!==O).map(B=>String(B.id)),k.length===0)throw new Error("no music layer in this project; give music");let I=b,j=[],L=0,N=0;for(let B of k){let W=Di(I,{musicClipId:B,voiceClipId:O,transcript:_.transcript,db:y});I=W.timeline;let H=W.summary??{};j.push(...H.spans??[]),L+=H.keyframes??0,(H.keyframes??0)>0&&(N+=1)}return{timeline:I,summary:{db:y,spans:j.sort((B,W)=>B.startMs-W.startMs),keyframes:L,musicClips:k.length,duckedClips:N,note:N<k.length?`${k.length-N} music clip(s) have no speech under them and stay as they were.`:""},ranges:k.flatMap(B=>Fi(os(I,B)))}})}},{name:"split_at",title:"Split at a time",description:"Split every clip crossing a time in two, keeping both halves on the same source frames.",input:{slug:l.string({required:!0}),time:l.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=qe(Pe(u,"time"));return M(h,"split_at",x=>wi(x,{atMs:y}))}},{name:"trim_clip",title:"Trim a clip",description:"Move a clip's start and/or end to new timeline times in seconds.",input:{slug:l.string({required:!0}),clip:l.string({required:!0}),start:l.number(),end:l.number()},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=te(u,"clip"),x=cn(u,"start"),w=cn(u,"end");if(x===void 0&&w===void 0)throw new Error("give start, end, or both");let b={clipId:y,...x!==void 0?{startMs:qe(x)}:{},...w!==void 0?{endMs:qe(w)}:{}};return M(h,"trim_clip",_=>xi(_,b))}},{name:"move_clip",title:"Move a clip",description:"Move a clip to a new start time in seconds.",input:{slug:l.string({required:!0}),clip:l.string({required:!0}),to:l.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=te(u,"clip"),x=qe(Pe(u,"to"));return M(h,"move_clip",w=>$i(w,{clipId:y,toMs:x}))}},{name:"set_volume",title:"Set a clip's volume",description:"Set a clip's volume in decibels.",input:{slug:l.string({required:!0}),clip:l.string({required:!0}),db:l.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=te(u,"clip"),x=Pe(u,"db");return M(h,"set_volume",w=>Li(w,{clipId:y,db:x}))}},{name:"add_text",title:"Add a text layer",description:"Add a title or caption of its own at a time in seconds for a length in seconds.",input:{slug:l.string({required:!0}),text:l.string({required:!0}),at:l.number({required:!0}),length:l.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=te(u,"text"),x=qe(Pe(u,"at")),w=qe(Pe(u,"length"));return M(h,"add_text",b=>ki(b,{text:y,atMs:x,lengthMs:w}))}},{name:"reframe",title:"Reframe the stage",description:"Change the video's format: 9:16, 1:1 or 16:9.",input:{slug:l.string({required:!0}),format:l.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=te(u,"format");return M(h,"reframe",x=>_i(x,{format:y}))}},{name:"undo",title:"Undo a video change",description:"Undo the project's last change and answer what was undone.",input:{slug:l.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=te(ee(p),"slug");await m(u);let h=s.steps(),y=await s.undo(),x=y?h[h.length-1]??null:null;return y&&(await s.saveHistory(g(u)),o.emit({uri:v(u)})),{slug:u,undone:x?x.label:null}}},{name:"redo",title:"Redo a video change",description:"Redo the last undone change of the project and answer what was redone.",input:{slug:l.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=te(ee(p),"slug");await m(u);let h=await s.redo(),y=h?s.steps():[],x=h?y[y.length-1]??null:null;return h&&(await s.saveHistory(g(u)),o.emit({uri:v(u)})),{slug:u,redone:x?x.label:null}}},{name:"undo_changes",title:"Undo several video changes",description:"Undo every change since a step id, or every change of Carlos's task, and answer how many were undone.",input:{slug:l.string({required:!0}),since:l.number(),task:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async p=>{let u=ee(p),h=te(u,"slug"),y=cn(u,"since"),x=Se(u,"task").trim();if(y===void 0&&x.length===0)throw new Error("undo_changes: give since or task");if(y!==void 0&&x.length>0)throw new Error("undo_changes: give since or task, not both");await m(h);let w=y!==void 0?await s.undoSince(y):await s.undoTask(x);return w>0&&(await s.saveHistory(g(h)),o.emit({uri:v(h)})),{slug:h,undone:w}}},{name:"delete_project",title:"Delete a video project",description:"Delete a video project and its files. This asks the person first.",input:{slug:l.string({required:!0})},annotations:{readOnly:!1,consequential:!0},execute:async p=>{let u=te(ee(p),"slug");return await m(u),await e.deleteProject(u),{slug:u,deleted:!0}}}]};var ot="Videos",dn="Projects",yl=6,Be=null,X={open:ae(!1),audio:ae("none"),state:ae(null),error:ae(""),unavailable:ae(""),busy:ae(!1)},Ke=null,wl=re();wl.on(e=>{X.state.value=e===null?null:me(e)});var rs=null,xl=re();xl.on(e=>{if(rs===null)return;let t=me(e);if(pe(t.output)!==rs.output)return;let s=typeof t.pct=="number"?t.pct:0;rs.onProgress(Math.max(0,Math.min(1,s/100)))});var $l=re();$l.on(e=>{let t=me(e),s=pe(t.task),n=t.acting===!0;gl(n?s:null)});var kl=e=>e instanceof Error?e.message:String(e),vl=(e,t,s)=>{let n=new on(s,ot),i=new Map,o=m=>{let v=i.get(m);if(v!==void 0)return v;let g=n.libraryHashFromUri(m);if(g!==null)return g;let $=/\/library\/([a-f0-9]+)\b/i.exec(m)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(m);return $?$[1]:null},r=async()=>{if(e===null||!t)return[];try{let m=me(await e.request("library.list",[{limit:200}]));return(Array.isArray(m.items)?m.items:[]).map(g=>{let $=me(g),T=pe($.hash),S=pe($.url),M=pe($.name)||pe($.title)||T,p=ss(M);return i.set(S,T),{uri:S,hash:T,name:M,title:pe($.title)||M,kind:pe($.kind)||Qt(p),ext:p,size:typeof $.size=="number"?$.size:0,mimeType:pe($.mime)||kt(p),...typeof $.width=="number"?{width:$.width}:{},...typeof $.height=="number"?{height:$.height}:{},...typeof $.duration=="number"?{duration:$.duration}:{}}})}catch{return[]}},c=async m=>{let v=pe(m.url),g=pe(m.name)||pe(m.title)||"asset";if(v==="")return null;try{let T=await(await fetch(v)).blob(),S=ss(g),M=new File([T],g.includes(".")?g:`${g}.${S}`,{type:T.type||kt(S)});return{uri:await n.importToLibrary(M),kind:Qt(S),ext:S,name:g}}catch{return null}};return{library:{importToLibrary:m=>n.importToLibrary(m),removeFromLibrary:m=>n.removeFromLibrary(m),async mediaItems(){let[m,v]=await Promise.all([r(),n.mediaItems()]);return[...m,...v]},libraryHashFromUri:o,async readTranscript(m){let v=o(m)??m;if(e!==null&&t&&rn(e,"library:read"))try{let g=await e.request("library.transcript",[{hash:v}]);if(g!==null&&typeof g=="object")return g}catch{}return await n.readTranscript(m)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let m=me(await e.request("media.pick",[{kinds:["image","video","audio"]}])),v=Array.isArray(m.items)?m.items:[],g=[];for(let $ of v){let T=await c(me($));T!==null&&g.push(T)}return g}catch{return[]}}}},Vi=async()=>{if(Ke!==null)try{let e=await Ke.request("capture.state",[]);X.state.value=e===null?null:me(e)}catch{}},Cm=()=>{X.error.value="",X.state.value=null,X.open.value=!0,X.unavailable.value===""&&Vi()},Ni=()=>{X.open.value=!1},_l=async()=>{if(!(Ke===null||X.unavailable.value!==""||X.busy.value)){X.error.value="",X.busy.value=!0;try{await Ke.request("capture.start",[{audio:X.audio.value}]),await Vi()}catch(e){X.error.value=kl(e)}finally{X.busy.value=!1}}},Em=async(e,t)=>{if(e===""||Ke===null)throw new Error("the recording was not written");let s=me(await Ke.request("files.read",[{path:e,as:"bytes"}])),n=pe(s.data);if(n==="")throw new Error("the recording came back empty");let i=Pi(n),o=ss(e),r=new Blob([i.buffer],{type:kt(o)});await R.addRecording({blob:r,durationMs:Math.max(1,Math.round(t*1e3)),ext:o})},Sl=async()=>{if(!(Ke===null||X.busy.value)){X.error.value="",X.busy.value=!0;try{let e=me(await Ke.request("capture.stop",[])),t=pe(e.path),s=typeof e.seconds=="number"?e.seconds:Number(e.seconds)||0;await Em(t,s),X.state.value=null,X.open.value=!1}catch(e){X.error.value=kl(e)}finally{X.busy.value=!1}}},Im=(e,t)=>async(s,n)=>{let i="transcode-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),o=`${ot}/${dn}/${i}.mp4`,r=`${ot}/${dn}/${i}-aac.mp4`;rs=n===void 0?null:{output:r,onProgress:n};try{await t.write(o,s),await e.request("media.transcode",[{path:o,to:r}]);let c=await t.readBlob(r);if(c===null)throw new Error("the transcoded file came back empty");return c}finally{rs=null;try{await t.delete(o)}catch{}try{await t.delete(r)}catch{}}},Am=async()=>{let e=new ts,t=vl(null,!1,e);ri({files:e,root:ot,media:dn,config:{title:"Video",folders:[ot]},library:t.library});try{await ol(e,ot)}catch(r){console.warn("video: the demo project could not be loaded",r)}let s=await Zs();if(Hr({openScreenRecorder:Cm}),s===null){X.unavailable.value="Screen recording needs carlOS.";return}let n=await nl(s);if(n<yl?X.unavailable.value="Screen recording needs carlOS API level 6.":(X.unavailable.value="",Ke=s,Tt(s.port,{"capture.state":wl,"media.transcode":xl,...n>=7?{"assistant.acting":$l}:{}}),rn(s,"screen")&&Vi()),n<yl||!rn(s,"files:videos"))return;let i=il(s),o=vl(s,!0,i);ri({files:i,root:ot,media:dn,config:{title:"Video",folders:[ot]},library:o.library,transcode:Im(s,i)}),Be!==null&&(Be.pick=o.pick)},qi=()=>(Be!==null||(Be={ready:Promise.resolve(),pick:null},Be.ready=Am()),Be.ready),Ml=async()=>(await qi(),Be?.pick===null||Be===null?[]:await Be.pick());var Tl=typeof window>"u"?null:Ja({id:"video",name:"Video"});Tl!==null&&Reflect.set(window,"__dev",Tl);typeof window<"u"&&await qi();if(typeof window<"u"){let e=await Zs();e!==null&&Za(e)}var Cl=Ba({name:"video",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:nn(sn("night"))});var Pm=e=>{let t=Object.entries(e);if(!t.some(([,n])=>n.sync))return e;let s=Object.fromEntries(t.map(([n,i])=>[n,i.sync?{...i,attribute:!1}:i]));return!s.dataPending&&t.some(([,n])=>n.sync&&n.query)&&(s.dataPending=l.boolean({defaultValue:!1})),s},El={name:"syncProps",props:Pm,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let s=e;e.$own(Object.entries(t.properties||{}).filter(([,n])=>n.sync).map(([n,i])=>Tr({store:e.$state,key:n,prop:i,host:s}).unbind))}}};oe.use(El);var Rm=e=>typeof e=="function"&&e.prototype instanceof oe,U=(e,t)=>{if(Rm(t)){oe.register(e,t);return}oe.define(t)};var Il=P({tag:"carlos-sheet",style:!0,props:{open:!1,title:"",caption:"",grip:!1,closable:!1,closeLabel:"Close"},events:{close:l.object({})},connected(){let e=null,t=i=>{!(i.target instanceof Element)||i.target.closest("[part~=carlos-sheet-grip]")===null||(e={id:i.pointerId,y:i.clientY})},s=i=>{if(e===null||i.pointerId!==e.id)return;let o=i.clientY-e.y;e=null,o>24&&this._close()},n=i=>{i.key!=="Escape"||!this.open||(i.preventDefault(),this._close())};this.addEventListener("pointerdown",t),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),document.addEventListener("keydown",n),this.$own(()=>{this.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),document.removeEventListener("keydown",n)})},_close(){this.open&&(this.open=!1,this.$emit("close",{}))},render(){return this.open?a`
      <div part="carlos-sheet-overlay">
        <div part="carlos-sheet-scrim" @click=${()=>this._close()}></div>
        <div class="on-layer" part="carlos-sheet-panel">
          ${this.grip===!0?a`<div part="carlos-sheet-grip"></div>`:D}
          ${this.closable===!0?a`<button type="button" part="carlos-sheet-close" aria-label=${this.closeLabel} @click=${()=>this._close()}><lc-icon name="os-x"></lc-icon></button>`:D}
          ${this.title?a`<div part="carlos-sheet-title">${this.title.split(/(?=”)/).map(e=>e)}</div>`:D}
          ${this.caption?a`<div part="carlos-sheet-caption">${this.caption}</div>`:D}
          <slot part="carlos-sheet-body"></slot>
          <slot name="actions" part="carlos-sheet-actions"></slot>
        </div>
      </div>
    `:D}});var Al=P({tag:"lc-badge",props:{variant:"default",size:"md",outline:l.boolean(),soft:l.boolean(),dot:l.boolean(),corner:l.boolean(),place:l.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:l.boolean(),secondary:l.boolean(),success:l.boolean(),danger:l.boolean(),warning:l.boolean(),info:l.boolean()},style:!0});var Pl=P({tag:"lc-container",style:!0,props:{padding:l.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:l.string({enum:["visible","hidden","auto","scroll"]}),variant:l.string({enum:["default","filled","outlined","elevated"]})}});var un=({handle:e,enabled:t,capture:s=!0,touchFallback:n=!1,mouse:i=!0,multiple:o=!1}={})=>de({props:{_drag:l.object({reactive:!1,defaultValue:null}),_dragRaf:l.number({reactive:!1,defaultValue:0})},connected(){let r=this,c=w=>{if(!e)return!0;let b=w.composedPath(),_=b.indexOf(this);for(let O of _===-1?b:b.slice(0,_+1))if(O instanceof Element&&O.matches(e))return!0;return!1},d=new Map,f=new Set,m=()=>{let w=d.values().next();this._drag=w.done?null:w.value,w.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},v=w=>{if(!f.delete(w))return;let b=d.get(w);if(!b)return;let _={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:w,time:b.time};r.onDragMove?.(_)},g=()=>{this._dragRaf=0;for(let w of f){let b=d.get(w);if(!b)continue;let _={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:w,time:b.time};r.onDragMove?.(_)}f.clear()},$=(w,b,_,O)=>{let k={pointerId:w,startX:b,startY:_,x:b,y:_,dx:0,dy:0,time:O.timeStamp};d.set(w,k),m();let I={x:b,y:_,event:O,pointerId:w,time:O.timeStamp};r.onDragStart?.(I)},T=(w,b,_,O)=>{let k=d.get(w);k&&(k.x=b,k.y=_,k.dx=b-k.startX,k.dy=_-k.startY,k.time=O,f.add(w),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(g)))},S=(w,b,_,O,k)=>{let I=d.get(w);if(!I)return;v(w),d.delete(w),f.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let j=_??I.x,L=O??I.y,N=k??I.time;m();let B={dx:j-I.startX,dy:L-I.startY,x:j,y:L,cancelled:b,pointerId:w,time:N};r.onDragEnd?.(B)},M=null,p=()=>{M?.(),M=null},u=(w,b,_)=>{let O=d.get(w);return!!(O&&r.dragYields?.({dx:b-O.startX,dy:_-O.startY}))},h=(w=>{let b=w;if(d.has(b.pointerId)){if(u(b.pointerId,b.clientX,b.clientY)){S(b.pointerId,!0),d.size===0&&p();return}T(b.pointerId,b.clientX,b.clientY,b.timeStamp)}}),y=(w=>{let b=w;d.has(b.pointerId)&&(s&&this.hasPointerCapture(b.pointerId)&&this.releasePointerCapture(b.pointerId),S(b.pointerId,w.type==="pointercancel",b.clientX,b.clientY,b.timeStamp),d.size===0&&p())}),x=(w=>{let b=w;!o&&d.size>0||d.has(b.pointerId)||t&&!this[t]||n&&b.pointerType==="touch"||b.pointerType==="mouse"&&(!i||b.button!==0)||c(w)&&(w.preventDefault(),s?this.setPointerCapture(b.pointerId):M||(document.addEventListener("pointermove",h),document.addEventListener("pointerup",y),document.addEventListener("pointercancel",y),M=()=>{document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",y),document.removeEventListener("pointercancel",y)}),$(b.pointerId,b.clientX,b.clientY,w))});if(this.addEventListener("pointerdown",x),this.$own(()=>this.removeEventListener("pointerdown",x)),s&&(this.addEventListener("pointermove",h),this.addEventListener("pointerup",y),this.addEventListener("pointercancel",y),this.$own(()=>{this.removeEventListener("pointermove",h),this.removeEventListener("pointerup",y),this.removeEventListener("pointercancel",y)})),n){let b=(k=>{let I=k;d.size||I.touches.length!==1||t&&!this[t]||c(k)&&$(-1,I.touches[0].clientX,I.touches[0].clientY,k)}),_=(k=>{let I=k;if(!d.has(-1))return;let{clientX:j,clientY:L}=I.touches[0];if(u(-1,j,L)){S(-1,!0);return}I.preventDefault(),T(-1,j,L,k.timeStamp)}),O=(k=>{let I=k;if(!d.has(-1))return;let j=I.changedTouches[0];j&&T(-1,j.clientX,j.clientY,k.timeStamp),S(-1,k.type==="touchcancel")});this.addEventListener("touchstart",b,{passive:!0}),this.addEventListener("touchmove",_,{passive:!1}),this.addEventListener("touchend",O),this.addEventListener("touchcancel",O),this.$own(()=>{this.removeEventListener("touchstart",b),this.removeEventListener("touchmove",_),this.removeEventListener("touchend",O),this.removeEventListener("touchcancel",O)})}this.$own(()=>{p(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,d.clear(),f.clear(),this._drag=null})}});var Rl=P({mixins:[un({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:l.string(),vertical:l.boolean(),resizable:!1,key:l.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:l.number({sync:"local",scope:"key"}),nextSize:l.number({sync:"local",scope:"key"}),_prevElem:l.object({reactive:!1,defaultValue:null}),_nextElem:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,s){let n=Math.max(e,t||0);return s?Math.min(n,s):n},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let s=this._start;if(!s||!this._prevElem||!this._nextElem)return;let n=this.vertical?e:t,i=(this.vertical?s.prevW:s.prevH)+(this.vertical?s.nextW:s.nextH),o=this._clamp((this.vertical?s.prevW:s.prevH)+n,this.minPrev,this.maxPrev),r=i-o;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),o=i-r),!(o<=0||r<=0)&&(this._prevElem.style.flexBasis=`${o}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var jl=P({tag:"lc-draggable",style:!0,props:{"dragged-id":l.string(),handle:"",target:l.string(),onDragged:l.function(),_lastDownTarget:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(s=>this.handleDragStart(s)),t=(s=>this.handleDragEnd(s));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let s=(n=>{this._lastDownTarget=n.target});this.addEventListener("mousedown",s,!0),this.$own(()=>this.removeEventListener("mousedown",s,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Ol=P({tag:"lc-droparea",style:!0,props:{_dropIndex:l.number({reactive:!1,defaultValue:-1}),onDropped:l.function(),"droparea-id":l.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),s=this.handleDragEnter.bind(this),n=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",s),this.addEventListener("dragleave",n),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",s),this.removeEventListener("dragleave",n)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),s=this["droparea-id"],n={draggedId:t,targetId:s,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(n),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),s=this.direction==="horizontal",n=t.length;for(let c=0;c<t.length;c++){let d=t[c].getBoundingClientRect();if(s){let f=d.left+d.width/2;if(e<f){n=c;break}}else{let f=d.top+d.height/2;if(e<f){n=c;break}}}this._dropIndex=n;let i=this.getBoundingClientRect(),o;if(t.length===0)o=4;else if(n<t.length){let c=t[n].getBoundingClientRect();o=s?c.left-i.left:c.top-i.top}else{let d=t[t.length-1].getBoundingClientRect();o=s?d.right-i.left:d.bottom-i.top}let r=s?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${o}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Dl=P({tag:"lc-flex",style:!0,props:{direction:l.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:l.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:l.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:l.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:l.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var Bi=/^[a-z][a-z0-9-]*$/,jm=/stroke-width="[\d.]+"/g;var Om=({body:e,width:t,height:s},{solid:n=!1,bold:i=!1}={})=>{let o=e.replaceAll("currentColor","#000"),r=n?o.replaceAll('fill="none"','fill="#000"'):o,c=i?r.replace(jm,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${s}">${c}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},Dm=({body:e})=>e.includes('fill="none"'),Lm=({body:e})=>/stroke-width="[\d.]+"/.test(e),Ll=(e,t,{solid:s=!1,bold:n=!1}={})=>{if(!Bi.test(e)||s&&!Dm(t)||n&&!Lm(t))return"";let i=`:where(.lc-icon,lc-icon)[name="${e}"]${s?"[solid]":""}${n?"[bold]":""}`,o=Om(t,{solid:s,bold:n});return s||n?`${i}{--lc-icon-mask:url("${o}")}`:`${i}{--lc-icon-mask:url("${o}");--lc-icon-paint:currentColor}`};var zl=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Ui=e=>typeof e=="string"&&Bi.test(e),Fl=new Map,Wi=new Set,Vl=new Set,as=null,pn="",Nl=e=>`@layer light-components {
${e}
}`,ql=()=>{let e=globalThis.document;return as||!e||typeof CSSStyleSheet>"u"||(as=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,as]),as};var zm=e=>{if(Vl.has(e))return;let t=ql();t&&(Vl.add(e),pn+=`${zl(e)}
`,t.replaceSync(Nl(pn)))},Fm=e=>{let t=Fl.get(e);return t||Fl.set(e,t=wt.load?wt.load(e):Promise.resolve(null)),t},Hi=new Set,Vm=(e,t)=>{let s=globalThis.document;if(Hi.has(t)||!s||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let n=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Hi.has(t)||wt.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Hi.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});s.readyState==="complete"?n():globalThis.addEventListener("load",n,{once:!0})},Bl=(e,t)=>t?`${e}[${t}]`:e,Ul=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],Nm=async(e,t,s)=>{let n=await Fm(e),i=ql();if(!n||!i)return;let o="";for(let r of Ul(t,s)){let c=Bl(e,r);if(Wi.has(c))continue;Wi.add(c);let d=Ll(e,n,{solid:r==="solid",bold:r==="bold"});d&&(o+=`${d}
`)}o&&(pn+=o,i.replaceSync(Nl(pn)))},Hl=P({tag:"lc-icon",style:!0,props:{name:l.string(),solid:l.boolean(),bold:l.boolean(),size:l.string(),color:l.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,s=!1){if(Ui(e)&&!wt.load&&Vm(this,e),!(!Ui(e)||!wt.load||Ul(t,s).every(n=>Wi.has(Bl(e,n)))))return kr(Nm(e,t,s),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},n=>console.error(`Error drawing icon: ${e}`,n))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&zm(this.size)},render(){return this.name&&!Ui(this.name)?this.name:null}});var Wl=P({tag:"carlos-command-bar",style:!0,props:{items:l.array({defaultValue:[]}),notice:l.string({defaultValue:""}),variant:l.string({defaultValue:"bar",enum:["bar","band"]})},events:{command:l.object({id:l.string()})},_pick(e){e.disabled!==!0&&this.$emit("command",{id:e.id})},render(){let e=this.items.filter(s=>s.hidden!==!0),t=this.notice;return a`
      <div part="carlos-command-bar-bar" class=${t.length>0?"with-notice":""} role="toolbar">
        ${t.length>0?a`<div part="carlos-command-bar-notice">${t}</div>`:D}
        ${e.map(s=>a`
          <button
            type="button"
            part="carlos-command-bar-item"
            class=${s.primary===!0?"primary":s.active===!0?"active":""}
            aria-label=${s.long}
            aria-pressed=${s.active===!0?"true":D}
            ?disabled=${s.disabled===!0}
            @click=${()=>this._pick(s)}
          >
            <span part="carlos-command-bar-ring"><lc-icon name=${s.icon}></lc-icon></span>
            <span part="carlos-command-bar-label" class="short">${s.short}</span>
            <span part="carlos-command-bar-label" class="long">${s.long}</span>
          </button>
        `)}
      </div>
    `}});var Kl=P({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:l.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:l.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:l.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:l.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:l.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:l.string(),heading:l.string(),ariaLabel:l.string()},_click(e){if(!this.href)return;let t=e.composedPath(),s=this.querySelector(":scope > a[part~=lc-card-link]"),n=s?t.indexOf(s):-1;if(t.slice(0,n===-1?t.length:n).some(o=>o instanceof Element&&o.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();Ee.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${Ee.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var qm=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,ye=e=>{let t=String(e??"").trim().match(qm);if(!t)return{hex:"",alpha:null};let s=t[1].toLowerCase();s.length<=4&&(s=[...s].map(i=>i+i).join(""));let n=s.length===8?Math.round(parseInt(s.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${s.slice(0,6)}`,alpha:n}},At=(e,t,s)=>{let{hex:n}=ye(e);if(!n)return"";if(!s||t===null||t>=1)return n;let i=Math.max(0,Math.min(1,t));return`${n}${Math.round(i*255).toString(16).padStart(2,"0")}`},Yl=(e,t)=>{let s=ye(e),n=ye(t);return s.hex!==""&&s.hex===n.hex&&(s.alpha??1)===(n.alpha??1)};var Gl=P({mixins:[Me],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:l.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=ye(this.value);this._commit(At(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=ye(this._draft);if(!t.hex)return;let{alpha:s}=ye(this.value);this._commit(At(t.hex,t.alpha??s,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=ye(this._draft);if(t.hex){let{alpha:s}=ye(this.value);this._commit(At(t.hex,t.alpha??s,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=ye(this.value),s=Number(e.target.value);this._commit(At(t||"#000000",s/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=ye(e);this._commit(At(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=ye(this.value),s=Math.round((t??1)*100),n=this._draft||this.value,i=this._locked();return a`
      <div class="lc-color-picker-row">
        <span class="lc-color-picker-swatch" style="--lc-color-picker-value: ${e||"transparent"}; --lc-color-picker-opacity: ${t??1}">
          <input
            type="color"
            class="lc-color-picker-native"
            .value=${e||"#000000"}
            ?disabled=${i}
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
          .value=${n}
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
              .value=${String(s)}
              ?disabled=${i}
              aria-label=${G("lc-color-picker","opacity")}
              @input=${this._onAlpha}
              @change=${this._onAlpha}
            />
            <span class="lc-color-picker-percent">${s}%</span>
          `:D}
        ${this.allowClear&&this.value?a`<button type="button" class="lc-color-picker-clear" aria-label=${G("lc-color-picker","clear")} ?disabled=${i} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:D}
      </div>
      ${this.swatches.length?a`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${G("lc-color-picker","swatches")}>
            ${this.swatches.map(o=>a`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${Yl(o,this.value)?"true":"false"}
                aria-label=${o}
                style="--lc-color-picker-value: ${ye(o).hex||"transparent"}; --lc-color-picker-opacity: ${ye(o).alpha??1}"
                ?disabled=${i}
                @click=${()=>this._pickSwatch(o)}
              ></button>
            `)}
          </div>
        `:D}
    `}});var mn=({events:e="click",capture:t=!0,defer:s=!0}={})=>de({connected(){let n=Array.isArray(e)?e:[e],i=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},o=()=>{if(!(typeof document>"u"))for(let r of n)document.addEventListener(r,i,{capture:t}),this.$own(()=>document.removeEventListener(r,i,{capture:t}))};if(s){let r=setTimeout(o,0);this.$own(()=>clearTimeout(r))}else o()}});var Bm=0,Xl=!1,Um=e=>{if(e.key!=="Escape")return;let t=ve.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},Ql=()=>{document.body.style.overflow=ve.stack.value.some(e=>e.lockScroll)?"hidden":""},ve={stack:ae([]),open(e,{dismiss:t,dismissible:s=!0,lockScroll:n=!1,restoreFocus:i=!0}={}){Xl||(document.addEventListener("keydown",Um,!0),Xl=!0);let o=document.activeElement,r=i&&o instanceof HTMLElement?o:null,c=`ov${Bm+=1}`;return ve.stack.value=[...ve.stack.value,{id:c,host:e,dismiss:t,dismissible:s,lockScroll:n,opener:r}],Ql(),c},close(e){let t=ve.stack.value.find(s=>s.id===e);t&&(ve.stack.value=ve.stack.value.filter(s=>s.id!==e),Ql(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&ve.stack.value.at(-1)?.id===e},closeTop(){ve.close(ve.stack.value.at(-1)?.id??null)}};var fn=({prop:e="open",lockScroll:t=!1,restoreFocus:s=!0,dismissible:n}={})=>de({props:{_overlayId:l.string({attribute:!1,defaultValue:null})},updated({changedProps:i}){if(!i.has(e))return;let o=this;this[e]&&!this._overlayId?this._overlayId=ve.open(this,{lockScroll:t,restoreFocus:s,dismissible:n??typeof o.onEscape=="function",dismiss:()=>o.onEscape?.()}):!this[e]&&this._overlayId&&(ve.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(ve.close(this._overlayId),this._overlayId=null)}});var Hm=["top","bottom","left","right"],hn=(e,t="center")=>{let[s,n]=String(e??"").split("-"),i=Hm.includes(s)?s:"bottom";return{side:i,align:n==="left"||n==="top"||n==="start"?"start":n==="right"||n==="bottom"||n==="end"?"end":i==="left"||i==="right"?"center":t}},Jl=(e,t,s,n)=>{let i=e+t>s?s-t-n:e;return i<n?n:i},gn=({trigger:e,floating:t,side:s,align:n,offset:i=0,viewport:o,gutter:r=8})=>{let c=(m,v,g)=>n==="center"?m+v/2-g/2:n==="end"?m+v-g:m,d=0,f=0;return s==="top"||s==="bottom"?(d=s==="bottom"?e.bottom+i:e.top-t.height-i,f=c(e.left,e.width,t.width)):(f=s==="right"?e.right+i:e.left-t.width-i,d=c(e.top,e.height,t.height)),{left:Jl(f,t.width,o.width,r),top:Jl(d,t.height,o.height,r)}};var bn=de({mixins:[mn(),fn()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:l.object({reactive:!1,defaultValue:null}),_reposition:l.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:s}=hn(this.position,"start"),{top:n,left:i}=gn({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:s,offset:this.offset,viewport:{width:De.width,height:De.height}});this.style.top=`${n}px`,this.style.left=`${i}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=De.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var Pt=(e,t,s,{wrap:n=!1,orientation:i="vertical",homeEnd:o=!1}={})=>{if(s<=0)return null;if(o&&e==="Home")return t===0?null:0;if(o&&e==="End")return t===s-1?null:s-1;let r=i!=="horizontal",c=i!=="vertical",d=r&&e==="ArrowDown"||c&&e==="ArrowRight";if(!d&&!(r&&e==="ArrowUp"||c&&e==="ArrowLeft"))return null;if(t<0)return d?0:n?s-1:0;let m=d?1:-1,v=n?(t+m+s)%s:Math.min(s-1,Math.max(0,t+m));return v===t?null:v};var Zl=P({mixins:[bn],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:l.array(),content:l.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(i=>this._handleMenuClick(i)),t=(i=>this._handleKeydown(i)),s=()=>document.addEventListener("keydown",t,!0),n=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",s),this.addEventListener("popover-close",n),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",s),this.removeEventListener("popover-close",n),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let s=document.activeElement,n=s instanceof HTMLElement?t.indexOf(s):-1,i=Pt(e.key,n,t.length,{wrap:!0});i!==null&&t[i].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let s=e.target.closest("a, button");s&&!s.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
      ${this.items.map(t=>t.divider?a`<hr />`:t.header!=null?a`<div class="dropdown-header">${t.header}</div>`:a`
          <button type="button"
            class="lc-dropdown-item ${t.danger?"is-danger":""}"
            role="menuitem"
            ?disabled=${t.disabled}
            @click=${s=>this._pickItem(t,s)}
          >
            ${e?a`<span class="lc-dropdown-check">${t.checked?a`<lc-icon name="check" size="12"></lc-icon>`:""}</span>`:""}
            ${t.icon?a`<lc-icon name=${t.icon} size="13"></lc-icon>`:""}
            <span class="lc-dropdown-label">${t.label}</span>
          </button>
        `)}
    `}});var ec={sm:22,md:30,lg:40},tc=P({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:l.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${ec[this.size]||ec.md}></lc-icon></div>`:D}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var sc=P({tag:"lc-join",props:{orientation:l.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var nc=P({tag:"lc-label",props:{for:l.string(),text:l.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var yn=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Ki=(e,t)=>{let s=e;for(let n of yn(t)){if(s==null||typeof s!="object")return;s=s[n]}return s},ic=(e,t,s)=>{let n=yn(t);if(!n.length)return e;let i=e;for(let o=0;o<n.length-1;o++){let r=n[o],c=i[r];(c==null||typeof c!="object")&&(i[r]=typeof n[o+1]=="number"?[]:{}),i=i[r]}return i[n[n.length-1]]=s,e};var wn=e=>yn(e).join("."),Rt=new Map,oc={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},ne=(e,t)=>{Rt.set(e,t)},rc=e=>Rt.get(e);var ac=e=>{let t=new Set,s=n=>{let i=n.cmsType||n.type,o=oc[i]??(Rt.has(i)?[]:oc.text);for(let r of o)t.add(r);if(n.type==="object")for(let r of n.fields||[])s(r);if(n.type==="array"){n.itemField&&s(n.itemField);for(let r of n.itemFields||[])s(r)}};for(let n of e)s(n);return t},vn=(e,t,s=()=>{},n=a)=>(Rt.get(e.cmsType||e.type)||Rt.get("text"))(e,t,s,n),Te=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let s=e.target;return s?.type==="checkbox"?!!s.checked:s?.value},Gi=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Wm=(e,t="")=>((s,n,i,o)=>o`
    <lc-input
      @input=${r=>i(Te(r))}
      @change=${r=>i(Te(r))}
      type=${e}
      name=${s.name}
      label=${s.label}
      value=${n??""}
      ?required=${s.required}
      ?disabled=${s.disabled}
      ?readonly=${s.readonly}
      placeholder=${s.placeholder||t}
      prefix=${s.prefix||""}
      inputmode=${s.inputmode||D}
      autocomplete=${s.autocomplete||D}
      autocapitalize=${s.autocapitalize||D}
      .min=${s.min??null}
      .max=${s.max??null}
      .step=${s.step??(e==="number"?"any":null)}
    ></lc-input>
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])ne(e,Wm(e,t));ne("color",(e,t,s,n)=>n`
  <lc-color-picker
    @input=${i=>s(Te(i))}
    @change=${i=>s(Te(i))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Gi(e.options).map(i=>String(i.value))}
  ></lc-color-picker>
`);ne("week-hours",(e,t,s,n)=>n`
  <lc-week-hours
    @change=${i=>s(Te(i))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);ne("textarea",(e,t,s,n)=>n`
  <lc-textarea
    @input=${i=>s(Te(i))}
    @change=${i=>s(Te(i))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);ne("select",(e,t,s,n)=>n`
  <lc-select
    @change=${i=>s(Te(i))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${Gi(e.options)}
  ></lc-select>
`);ne("multi-select",(e,t,s,n)=>n`
  <lc-select
    @change=${i=>s(Te(i))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Gi(e.options)}
  ></lc-select>
`);var lc=((e,t,s,n)=>n`
  <lc-checkbox
    @change=${i=>s(Te(i))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);ne("checkbox",lc);ne("switch",lc);ne("file",(e,t,s,n)=>n`
  <lc-file-upload
    @change=${i=>s(i.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);ne("files",(e,t,s,n)=>n`
  <lc-file-upload
    @change=${i=>s(i.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    multiple
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${Array.isArray(t)?t:t==null?[]:[t]}
  ></lc-file-upload>
`);ne("json",(e,t,s,n)=>n`
  <lc-textarea
    @input=${i=>s(Te(i))}
    @change=${i=>s(Te(i))}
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
`);var Yi=(e,t,s,n,i)=>{let o=e.errors??{},r=o[wn(t.name)],c={...t,errors:o};return r?i`
    <div class="form-field has-error">
      ${vn(c,s,n,i)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:vn(c,s,n,i)};ne("object",(e,t,s,n)=>{let i=(e.fields||[]).map(o=>Yi(e,{...o,name:`${e.name}.${o.name}`},Ki(t,o.name),r=>s({...t&&typeof t=="object"?t:{},[o.name]:r}),n));return e.collapsible?n`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${i}</div>
      </lc-accordion>
    `:n`
    <fieldset class="lc-form-group">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${i}
    </fieldset>
  `});ne("array",(e,t,s,n)=>{let i=Array.isArray(t)?t:[],o=e.itemFields||[],r=!o.length&&e.itemField?e.itemField:null,c=()=>r?r.defaultValue??null:Object.fromEntries(o.map(g=>[g.name,g.defaultValue??null])),d=(g,$)=>s(i.map((T,S)=>S===g?$:T)),f=(g,$)=>{let T=g+$;if(T<0||T>=i.length)return;let S=[...i];[S[g],S[T]]=[S[T],S[g]],s(S)},m=e.max!=null&&i.length>=Number(e.max),v=e.emptyLabel??G("lc-field","nothingYet");return n`
    <fieldset class="lc-form-list">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${i.length===0&&v?n`<p class="lc-form-list-empty">${v}</p>`:""}
      ${i.map((g,$)=>n`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?Yi(e,{...r,name:`${e.name}[${$}]`,label:r.label||""},g,T=>s(i.map((S,M)=>M===$?T:S)),n):o.map(T=>Yi(e,{...T,name:`${e.name}[${$}].${T.name}`},Ki(g,T.name),S=>d($,{...g&&typeof g=="object"?g:{},[T.name]:S}),n))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${$===0}
              @click=${()=>f($,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${$===i.length-1}
              @click=${()=>f($,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>s(i.filter((T,S)=>S!==$))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${m||e.disabled}
          @click=${()=>s([...i,c()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(g=>n`
          <lc-button size="sm" ghost icon=${g.icon||D} title=${g.title||g.label}
            ?disabled=${e.disabled}
            @click=${()=>g.onClick?.(i)}>${g.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var Km=new Set(Rt.keys()),cc=e=>Km.has(e.cmsType||e.type);var uc=null,pc=e=>{uc=e},dc=new Map,mc=e=>{let t=uc,s=globalThis.customElements;if(t===null||s===void 0)return null;let n=e.filter(i=>s.get(i)===void 0);return n.length===0?null:Promise.all(n.map(i=>{let o=dc.get(i);if(o!==void 0)return o;let r=t(i);return dc.set(i,r),r})).then(()=>{})};var Xi="lc-form",fc="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",ls=(e,t,s)=>{t.includes(".")||t.includes("[")?ic(e,t,s):e[t]=s},xn=e=>String(e).padStart(2,"0"),Ym=/^\d{4}-\d{2}-\d{2}$/,Gm=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,hc=(e,t=!1)=>{if(typeof e=="string"){if(Ym.test(e))return t?`${e}T00:00`:e;if(Gm.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let s=new Date(e);if(Number.isNaN(s.getTime()))return e;let n=`${s.getFullYear()}-${xn(s.getMonth()+1)}-${xn(s.getDate())}`;return t?`${n}T${xn(s.getHours())}:${xn(s.getMinutes())}`:n},gc=P({tag:"lc-form",style:!0,props:{fields:l.array({defaultValue:[]}),data:l.object({defaultValue:{}}),loading:!1,typeHandlers:l.object({attribute:!1,defaultValue:{}}),errors:l.object({defaultValue:{}}),layout:l.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:l.object({attribute:!1,defaultValue:()=>({})}),_loads:l.object({reactive:!1,defaultValue:()=>new Map}),_refusing:l.boolean({reactive:!1,defaultValue:!1}),_pendingControls:l.boolean({reactive:!1,defaultValue:!1}),_controlLoad:l.number({reactive:!1,defaultValue:0})},events:{"field-change":l.object({name:l.string(),value:l.any(),values:l.object()}),"form-invalid":l.object({errors:l.object()}),"form-submit":l.object()},connected(){for(let s of this.fields||[])s.loadOptions&&this.loadFieldOptions(s);let e=s=>this._onControlEdit(s),t=s=>this._onControlInvalid(s);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=mc([...ac(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;if(!s)return;let n=this.getFieldConfig(s);n.name&&(this.errors={...this.errors,[s]:t.validationMessage||G(Xi,"required",{label:n.label||s})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let s of this.visibleFields()){if(!s.required)continue;let n=e[s.name];(n==null||n===""||Array.isArray(n)&&n.length===0)&&(t[s.name]=G(Xi,"required",{label:s.label||s.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${fc}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:s}=e;if(!s)return!0;let n=t??this.data;return typeof s=="function"?!!s(n):!!n[s]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let s=t.dependsOn;!s||!(Array.isArray(s)?s:[s]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let s=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:s,error:""}};try{let n=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:n||[],error:""}}}catch(n){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:n instanceof Error?n.message:G(Xi,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let s=this._options[e.name],n=s?.options??[],i=Array.isArray(t)?t:t===""||t==null?[]:[t],o=new Set(n.map(c=>typeof c=="object"?c.value:c)),r=i.filter(c=>!o.has(c)).map(c=>({value:c,label:String(c)}));return{...e,options:[...n,...r],disabled:e.disabled||!!s?.loading,...s?.error?{help:s.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},s=new Set(this.visibleFields().map(n=>n.name));for(let n of this.fields||[])s.has(n.name)&&(n.cmsType||n.type==="object"||n.type==="array"||this.typeHandlers[n.type]?.render)&&this.data[n.name]!==void 0&&(t[n.name]=this.data[n.name]);return e.forEach(n=>{let i=n.closest(fc);if(i&&i!==n)return;let o=n.getAttribute("name")||n.name;if(!o||!s.has(o))return;let r=n.tagName.toLowerCase(),c=this.getFieldConfig(o);if(r==="lc-checkbox"||r==="lc-switch"||n.type==="checkbox"){ls(t,o,n.checked===!0);return}if(n.type==="number"||n.getAttribute("type")==="number"){let m=n.value;ls(t,o,m!==""&&m!==null&&m!==void 0?parseFloat(String(m)):null);return}if(r==="lc-file-upload"){ls(t,o,n.value??(c.type==="files"?[]:null));return}if(n.multiple||n.hasAttribute("multiple")||c.type==="multi-select"){let m=n.value;ls(t,o,Array.isArray(m)?m:m&&m!==""?[m]:[]);return}let f=n.value;ls(t,o,f===""||f===void 0?null:f)}),t},serialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!=null&&!(s.type==="file"||s.type==="files")){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].serialize?.(n,s)??n;continue}switch(s.type){case"json":if(typeof n=="string")try{t[s.name]=JSON.parse(n)}catch{}break;case"textarea":if(s.name.includes("json")||typeof s.defaultValue=="object")try{t[s.name]=JSON.parse(n)}catch{}break;case"number":typeof n=="string"&&(t[s.name]=n===""?null:parseFloat(n)||0);break;case"switch":case"checkbox":typeof n=="string"&&(t[s.name]=n==="true"||n==="1");break}}}return t},deserialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!==void 0){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].deserialize?.(n,s)??n;continue}switch(s.type){case"json":typeof n!="string"&&(t[s.name]=JSON.stringify(n,null,2));break;case"textarea":(Array.isArray(n)||typeof n=="object"&&n!==null)&&(t[s.name]=JSON.stringify(n,null,2));break;case"date":n&&(t[s.name]=hc(n));break;case"datetime-local":n&&(t[s.name]=hc(n,!0));break}}}return t},_onControlEdit(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;!s||!this.getFieldConfig(s).name||queueMicrotask(()=>this._announceEdit(s))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let s=this.collectFormData(),n=this.serialize(s);this.$emit("form-submit",n)},renderField(e,t){let s=this.typeHandlers[e.type]?.render;if(s)return s(e,t,o=>this._fieldChanged(e,o));let i=e.type==="object"||e.type==="array"||!!(e.cmsType&&rc(e.cmsType))?o=>this._fieldChanged(e,o):()=>queueMicrotask(()=>this._announceEdit(e.name));return vn(e,t,i,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([s,n])=>[wn(s),String(n)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(s=>{let n=e[s.name],i={...this._withOptions(s,n),errors:t},o=t[wn(i.name)],r=i.help||i.description;return a`
            <div class="form-field ${i.class||""} ${o?"has-error":""}">
              ${i.label&&!cc(i)?a`<lc-label text=${i.label} ?required=${i.required}></lc-label>`:""}
              ${this.renderField(i,n)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${o?a`<span class="form-error" role="alert">${o}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var bc=P({mixins:[Me],tag:"lc-input",props:{type:l.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:l.string(),min:l.any({defaultValue:null}),max:l.any({defaultValue:null}),step:l.any({defaultValue:null}),prefix:"",ariaLabel:l.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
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
    `}});var yc=P({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:l.boolean(),static:!1},events:{select:l.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&Ee.click(e),this.$emit("select",{href:this.href})},render(){let e=a`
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
      </slot>`;return this.static?a`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?a`<a part="lc-list-row-row" href=${Ee.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:a`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var vc=P({tag:"lc-media-card",style:!0,props:{src:l.string(),alt:l.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:l.boolean({attribute:!1})},events:{close:l.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(s=>s.nodeType===Node.ELEMENT_NODE||(s.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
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
    `}});var wc=P({mixins:[fn({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:l.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:l.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:l.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let s=e.getBoundingClientRect();s.top<=t.clientY&&t.clientY<=s.top+s.height&&s.left<=t.clientX&&t.clientX<=s.left+s.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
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
    `}});var Xm=350,Qm=45,xc=P({mixins:[Me],tag:"lc-number-input",props:{_holdTimer:l.object({reactive:!1,defaultValue:null}),value:l.number({defaultValue:null}),min:l.number({defaultValue:null}),max:l.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,s=()=>{t+=1;let n=t<8?1:t<16?4:10;this.nudge(e*this.step*n),this._holdTimer=setTimeout(s,Math.max(Qm,200-t*12))};this._holdTimer=setTimeout(s,Xm)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let s=t;this.min!==null&&(s=Math.max(this.min,s)),this.max!==null&&(s=Math.min(this.max,s)),s=Number(s.toFixed(10)),s!==this.value&&(this.value=s,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,s=this.max!==null&&e>=this.max;return a`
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
                  @keydown=${n=>{n.key==="Enter"&&n.target.blur()}}
                  @change=${n=>this._commitEdit(n.target.value)}
                  @blur=${n=>this._commitEdit(n.target.value)}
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
            ?disabled=${this.disabled||this.readonly||s}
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
    `}});var $c=P({mixins:[bn],tag:"lc-popover",style:!0,props:{arrow:!0}});var kc=P({tag:"lc-progress-bar",props:{value:0,max:100,variant:l.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
    `}});var _c=P({tag:"lc-segmented",props:{options:l.array({defaultValue:[]}),value:"",values:l.array({defaultValue:[]}),multiple:!1,disabled:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:l.object({value:l.string(),values:l.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let s=this._options().map(i=>i.value),n=[...s.filter(i=>t.has(i)),...[...t].filter(i=>!s.includes(i))];this.values=n,this.$emit("change",{value:e,values:n})},render(){let e=this._options(),t=this.multiple;return a`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||D} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(s=>{let n=this._isOn(s.value);return a`
          <button
            type="button"
            role=${t?D:"radio"}
            aria-checked=${t?D:n?"true":"false"}
            aria-pressed=${t?n?"true":"false":D}
            class="segmented-option${n?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(s.value)}
            aria-label=${s.icon?String(s.label??s.value):D}
            title=${s.icon?String(s.label??s.value):D}
          >${s.icon?a`<lc-icon name=${s.icon} size="14"></lc-icon>`:s.label??s.value}${s.count?a`<span class="segmented-count">${s.count}</span>`:D}</button>`})}
      </div>`}});var Sc=P({tag:"lc-sidebar-section",style:!0,props:{label:"",count:l.number({defaultValue:null}),collapsed:!1,fill:!1,static:l.boolean(),icon:"",size:l.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:l.object({collapsed:l.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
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
        <div part="lc-sidebar-section-actions" @click=${s=>s.stopPropagation()}>
          <slot name="actions"></slot>
        </div>
      </div>
      <div part="lc-sidebar-section-body" ?hidden=${this.collapsed&&!this.static}>
        <slot></slot>
      </div>
    `}});var Mc=P({mixins:[Me],tag:"lc-slider",props:{_dragging:l.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),s=this.value.toString();t&&t.value!==s&&(t.value=s)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,s=this.value+e*this.step,n=Math.min(this.max,Math.max(this.min,Number(s.toFixed(t))));n!==this.value&&(this.value=n,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,s){let n=e<0?this.value<=this.min:this.value>=this.max;return a`
      <button
        type="button"
        class="slider-step"
        aria-label=${t}
        ?disabled=${this.disabled||n}
        @click=${()=>this._nudge(e)}
      >${s}</button>`},render(){let e=a`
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
      </div>`:e}});var Tc=P({mixins:[un({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:l.string(),maxSize:l.string(),minSecondary:"50px",primarySize:l.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:l.string(),resizable:!1,_primaryPanel:l.object({reactive:!1,defaultValue:null}),_secondaryPanel:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let s=this._parseSize(e);return s?s.unit==="px"?s.value:s.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let s=this._start;if(!s)return;let n=this.direction==="horizontal"?e:t,i=s.primaryPx+n,o=this._toPixels(this.minSize,s.containerSize),r=this._toPixels(this.maxSize,s.containerSize);o!==null&&(i=Math.max(o,i)),r!==null&&(i=Math.min(r,i)),i=Math.min(i,s.containerSize-(this._toPixels(this.minSecondary,s.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${i}px`,this._secondaryPanel.style.flexBasis=`${s.containerSize-i}px`),this.primarySize=`${i}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var Cc=["aria-label","aria-labelledby","aria-describedby"],Ec=P({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:l.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:Cc}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of Cc){let s=this.getAttribute(t);s===null?e.removeAttribute(t):e.setAttribute(t,s)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
    `}});var Jm="lc-tabs",Ic=P({tag:"lc-tabs",props:{_tabsBaseId:l.string({reactive:!1,defaultValue:""}),_raf:l.number({reactive:!1,defaultValue:0}),_suppressClick:l.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:l.array({attribute:!1,defaultValue:[],itemType:{id:l.string(),label:l.string(),icon:l.string(),badge:l.string(),closable:l.boolean(),disabled:l.boolean()}}),variant:l.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:l.boolean(),responsive:l.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":l.number(),"tab-close":l.object(),"tab-reorder":l.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let s=this._tabEls();if(!s.length)return;let i=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),o=t.composedPath(),r=s.find(f=>o.includes(f));if(i||!r)return;let c=s.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(c);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let f=this._reorderStep(t.key);if(f===0)return;let m=c+f;if(m<0||m>=s.length)return;t.preventDefault(),this._emitReorder(c,m);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let d=Pt(t.key,this.activeTab,s.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});d!==null&&(this.activeTab=d,this.updateActivePanels(),s[d].focus(),this.$emit("tab-change",d))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let s=e.closest("[data-lc-tab], [slot=tab]");return s instanceof HTMLElement?s:null},_indexFromPath(e,t){for(let s of e){let n=this._tabFromNode(s);if(n&&t.includes(n))return t.indexOf(n)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let s=this._tabEls();!s[e]||!s[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(s[e],e),toId:this._tabId(s[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(s=>{let n=s.getBoundingClientRect().width;n>t&&(t=n)}),!(t<=0)&&e.forEach(s=>{s.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],s=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||qa("lc-tabs-"));let n=this._tabsBaseId;s.forEach((i,o)=>{let r=`${n}-tab-${o}`,c=`${n}-panel-${o}`;if(!i.hasAttribute("data-lc-tab")&&!i.dataset.lcId){let d=i.getAttribute("value")??i.getAttribute("data-id");d&&(i.dataset.lcId=d)}i.setAttribute("role","tab"),i.setAttribute("id",r),i.setAttribute("aria-selected",o===this.activeTab?"true":"false"),i.setAttribute("tabindex",o===this.activeTab?"0":"-1"),t[o]&&i.setAttribute("aria-controls",c),o===this.activeTab?i.setAttribute("active",""):i.removeAttribute("active")}),t.forEach((i,o)=>{let r=`${n}-panel-${o}`,c=`${n}-tab-${o}`;i.setAttribute("role","tabpanel"),i.setAttribute("id",r),s[o]&&i.setAttribute("aria-labelledby",c),t.length>1&&(o===this.activeTab?i.removeAttribute("hide"):i.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);if(s===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let n=t[s];n.hasAttribute("disabled")||n.disabled||s!==this.activeTab&&(this.activeTab=s,this.updateActivePanels(),this.$emit("tab-change",s))},_onTabListClick(e){let t=e.composedPath().find(s=>s instanceof Element&&s.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let s=this._tabEls(),n=t instanceof Element?this._tabFromNode(t):null,i=n?s.indexOf(n):-1;i!==-1&&this._emitClose(i);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);s===-1||!this._isClosable(t[s])||(e.preventDefault(),this._emitClose(s))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(g=>g instanceof Element&&g.matches?.("[part~=lc-tabs-close]")))return;let s=this._tabEls(),n=this._indexFromPath(t,s);if(n===-1)return;let i=s[n],o=i.closest("[part~=lc-tabs-item]")??i,r=e.clientX,c=e.clientY,d=null,f=!1,m=g=>{let $=g.clientX-r,T=g.clientY-c;if(!f&&Math.hypot($,T)<6)return;f||(f=!0,o.setAttribute("dragging","")),o.style.transform=this.vertical?`translateY(${T}px)`:`translateX(${$}px)`;let S=document.elementFromPoint(g.clientX,g.clientY),M=this._tabFromNode(S),p=M&&s.includes(M)?M:null;d&&d!==p&&d.removeAttribute("drag-over"),p&&p!==i&&p.setAttribute("drag-over",""),d=p===i?null:p},v=()=>{if(window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),o.removeAttribute("dragging"),o.style.transform="",d?.removeAttribute("drag-over"),!f||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!d||d===i))return;let g=s.indexOf(d);g!==-1&&g!==n&&this._emitReorder(n,g)};window.addEventListener("pointermove",m),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v)},_renderDataTab(e){return a`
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
              aria-label=${G(Jm,"close",{label:e.label})}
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

    `}});var Ac=P({tag:"lc-tag",props:{variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:l.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
    `}});var Pc=P({mixins:[Me,mn()],tag:"lc-select",style:!0,props:{options:l.array({defaultValue:[]}),multiple:l.boolean(),searchable:l.boolean(),max:0,open:l.boolean({attribute:!1}),search:l.string({attribute:!1,defaultValue:""}),highlightIndex:l.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(s=>{let n=this._optionOf(s);return n?this._getLabel(n):s}).join(", ");if(!this.value)return"";let e=this.options.find(s=>this._getValue(s)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],s=[];for(let n of this.options){let i=this._getLabel(n).toLowerCase();i.startsWith(e)||i.split(/[\s(/-]+/).some(o=>o.startsWith(e))?t.push(n):i.includes(e)&&s.push(n)}return[...t,...s]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let s=Pt(e.key,this.highlightIndex,t.length);s!==null&&(this.highlightIndex=s)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let s=this.selected;if(!s.includes(t)&&this._full())return;this._commit(s.includes(t)?s.filter(n=>n!==t):[...s,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(s=>s.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:s,label:n}=this,i=this.selectId,o=this.selected,r=this._full(),c=this._getFilteredOptions();return a`
      ${n?a`<div class="select-label-row"><lc-label for=${i} text=${n} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:o.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${d=>{d.target===d.currentTarget&&(d.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${o.map(d=>{let f=this._optionOf(d),m=this._getLeading(f);return a`<lc-tag closable size="sm" class="select-tag" data-value=${d} ?disabled=${e}
            @close=${v=>{v.stopPropagation(),this._remove(d)}}>${m?a`<span slot="icon" class="select-leading">${m}</span>`:""}${f?this._getLabel(f):d}</lc-tag>`})}
        ${r?"":a`<input
          type="text"
          id=${i}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${s||G("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${d=>d.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!r?a`
          <div class="select-dropdown" role="listbox">
            ${c.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:c.map((d,f)=>{let m=this._getLeading(d);return a`<div
                  role="option"
                  data-value=${String(this._getValue(d))}
                  aria-selected=${this.isSelected(this._getValue(d))?"true":"false"}
                  class="select-option ${f===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(d))?"selected":""}"
                  @mousedown=${v=>{v.preventDefault(),this._selectOption(d)}}
                  @mouseenter=${()=>{this.highlightIndex=f}}
                >${m?a`<span class="select-leading">${m}</span>`:""}<span class="select-option-label">${this._getLabel(d)}</span>${this.isSelected(this._getValue(d))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:D}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:s,label:n}=this,i=this.selectId,o=this._getFilteredOptions(),r=this.open?this.search:this._getSelectedLabel();return a`
      ${n?a`<lc-label for=${i} text=${n} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${i}
          .value=${r}
          ?disabled=${e}
          placeholder=${s||G("lc-select","search")}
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
            ${o.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:o.map((c,d)=>a`
                <div
                  class="select-option ${d===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(c))?"selected":""}"
                  @mousedown=${f=>{f.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=d}}
                >
                  ${this._getLeading(c)?a`<span class="select-leading">${this._getLeading(c)}</span>`:""}${this._getLabel(c)}
                </div>
              `)}
          </div>
        `:D}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:s,placeholder:n,name:i,label:o,options:r}=this,c=this.selectId;return a`
        ${o?a`<lc-label for=${c} text=${o} ?required=${s}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${c}
            name=${i||D}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${s}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${n&&!this.multiple&&!e&&!r.some(d=>String(this._getValue(d))==="")?a`<option value="" disabled selected hidden>
                  ${n}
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
    `}});var Rc=P({mixins:[Me],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:l.number({defaultValue:null}),minlength:l.number({defaultValue:null}),resize:l.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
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
    `}});var Zm=["1/1","9/16","16/9","4/5","auto"],jc=P({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:l.string({defaultValue:"1/1",enum:Zm}),size:l.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:l.object({}),close:l.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:D;return a`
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
    `}});var Oc=P({tag:"lc-toolbar",style:!0,props:{size:l.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:l.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:l.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var ef=6,Dc=P({tag:"lc-tooltip",style:!0,props:{_parent:l.object({reactive:!1,defaultValue:null}),_showTimer:l.object({reactive:!1,defaultValue:null}),position:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:s}=hn(this.position),{top:n,left:i}=gn({trigger:e,floating:this.getBoundingClientRect(),side:t,align:s,offset:ef,viewport:{width:De.width,height:De.height}});this.style.top=`${n}px`,this.style.left=`${i}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),s=()=>this.hide();for(let n of["mouseenter","focusin"])e.addEventListener(n,t);for(let n of["mouseleave","focusout"])e.addEventListener(n,s);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let n of["mouseenter","focusin"])e.removeEventListener(n,t);for(let n of["mouseleave","focusout"])e.removeEventListener(n,s);this._parent=null})}});var Lc=(e,t,s=!1)=>t?s||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var zc=P({tag:"lc-link",style:!0,props:{content:l.object(),external:l.boolean(),skipRoute:l.boolean(),hideLabel:l.boolean(),disabled:l.boolean(),name:l.string(),alt:l.string(),label:l.string(),type:l.string(),href:l.string(),rel:l.string(),related:l.string(),ref:l.string(),icon:l.string(),iconSize:"md",tooltip:l.string(),tooltipPosition:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:l.boolean(),activeMatch:l.string(),exact:l.boolean(),confirmation:l.string(),popovertarget:l.string(),popovertargetaction:l.string(),tabindex:l.string(),ariaLabel:l.string(),ariaPressed:l.string()},_isActive(){return Lc(Ee.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(_r.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(Ee.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let s=this,n=this.popovertargetaction||"toggle";return n==="toggle"?t.toggle(s):n==="show"?t._open(s):n==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&Ee.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=Ee.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
      ${this.icon?a`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?a`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,s=this.tabindex!=null?"-1":D,n=this.ariaLabel||this.alt||this.label||D;if(t)return a`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${n}
          aria-pressed=${this.ariaPressed||D}
          aria-current=${this.active?"true":D}
          aria-disabled=${this.disabled?"true":"false"}
          ?disabled=${this.disabled}
          type=${this.type==="submit"||this.type==="reset"?this.type:"button"}
          tabindex=${s}
        >
          ${e}
        </button>
      `;let i=this._getHref();return a`
      <a
        part="lc-link-anchor"
        href=${this.disabled?D:i||"#"}
        target=${this.external?"_blank":D}
        rel=${this.rel||(this.external?"noopener":D)}
        related=${this.related}
        name=${this.name||this.label||this.alt}
        alt=${this.alt||this.label||this.name}
        aria-label=${n}
        aria-pressed=${this.ariaPressed||D}
        aria-current=${this.active?"page":D}
        aria-disabled=${this.disabled?"true":"false"}
        ?disabled=${this.disabled}
        tabindex=${s}
      >
        ${e}
      </a>
    `}});var Fc=P({tag:"lc-button",props:{variant:l.string(),primary:l.boolean(),secondary:l.boolean(),danger:l.boolean(),success:l.boolean(),ghost:l.boolean(),outline:l.boolean(),border:l.boolean(),flat:l.boolean(),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Vc=P({tag:"lc-editable",props:{isEditing:!1,value:l.string(),editingValue:l.string(),onSave:l.function(),size:l.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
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
            `}});var Qi=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),tf=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},Nc=P({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(tf)},_keydown(e){let t=this._items(),s=t.findIndex(o=>o===e.target);if(s===-1)return;let n=t[s],i=null;if(e.key==="ArrowDown")i=t[s+1]??null;else if(e.key==="ArrowUp")i=t[s-1]??null;else if(e.key==="Home")i=t[0];else if(e.key==="End")i=t[t.length-1];else if(e.key==="ArrowRight")n._hasChildren()&&!n.expanded?Qi(n)?.click():i=t[s+1]??null;else if(e.key==="ArrowLeft")n._hasChildren()&&n.expanded?Qi(n)?.click():i=n.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")Qi(n)?.click();else return;e.preventDefault(),i&&(n.setAttribute("tabindex","-1"),i.setAttribute("tabindex","0"),i.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var sf=e=>/[^\x00-\x7F]/.test(e),qc=P({tag:"lc-tree-item",props:{label:"",icon:"",expanded:l.boolean(),active:!1,modified:!1},events:{toggle:l.object(),select:l.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?sf(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var $n=(e,t=2)=>String(e).padStart(t,"0"),kn=(e,t)=>{let s=Math.floor(e/36e5),n=Math.floor(e%36e5/6e4),i=Math.floor(e%6e4/1e3);return`${$n(s)}:${$n(n)}:${$n(i)}${t}${$n(Math.floor(e%1e3),3)}`},Uc=e=>(e.words||[]).map(t=>t.text).join(" "),Hc=(e,t=0)=>(e||[]).map((s,n)=>`${n+1}
${kn(t+s.start,",")} --> ${kn(t+s.end,",")}
${Uc(s)}`).join(`

`)+`
`,Wc=(e,t=0)=>`WEBVTT

`+(e||[]).map(s=>`${kn(t+s.start,".")} --> ${kn(t+s.end,".")}
${Uc(s)}`).join(`

`)+`
`,nf=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,Bc=(e,t,s,n)=>Number(e)*36e5+Number(t)*6e4+Number(s)*1e3+Number(String(n).padEnd(3,"0")),Kc=e=>{let t=[],s=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let n of s){let i=n.split(`
`).map(c=>c.trim()).filter(Boolean);if(!i.length)continue;/^\d+$/.test(i[0])&&i.shift();let o=i[0]&&nf.exec(i[0]);if(!o)continue;let r=i.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:Bc(o[1],o[2],o[3],o[4]),endMs:Bc(o[5],o[6],o[7],o[8]),text:r})}return t.sort((n,i)=>n.startMs-i.startMs)};var of=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],rf=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],Ji=e=>{let t=Math.floor(e/6e4),s=Math.floor(e%6e4/1e3),n=Math.floor(e%1e3/100);return`${t}:${String(s).padStart(2,"0")}.${n}`},Yc=e=>(e.words||[]).map(t=>t.text).join(" "),Gc=P({tag:"studio-captions-panel",style:!0,props:{clip:l.object(),slug:"",playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:l.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&R.setCaptionPages(t.id,e)},_patchPage(e,t){let s=this._pages().map((n,i)=>i===e?{...n,...t}:n);this._patchPages(s)},_patchWord(e,t,s){let n=this._pages()[e];if(!n)return;let i=n.words.map((c,d)=>{if(d!==t)return c;let f={...c,...s};return s.emph===null&&delete f.emph,f}),o=Math.min(...i.map(c=>c.start)),r=Math.max(...i.map(c=>c.end));this._patchPage(e,{words:i,start:Math.min(n.start,o),end:Math.max(n.end,r)})},_seekTo(e){R.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],s=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!s.length)return;let n=s.length===t.words.length?t.words.map((i,o)=>({...i,text:s[o]})):Mi(s,t.start,t.end);this._patchPage(e,{words:n})},_splitPage(e,t){let s=this._pages()[e];if(!s||t<=0||t>=s.words.length)return;let n=s.words.slice(0,t),i=s.words.slice(t),o=i[0].start,r=[...this._pages()];r.splice(e,1,{...s,words:n,end:o},{...s,words:i,start:o}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],s=this._localT();if(!t)return;let n=t.words.findIndex(i=>i.start>=s);this._splitPage(e,n)},_mergeWithNext(e){let t=this._pages(),s=t[e],n=t[e+1];if(!s||!n)return;let i={...s,words:[...s.words,...n.words],end:n.end},o=[...t];o.splice(e,2,i),this._patchPages(o)},_deletePage(e){this._patchPages(this._pages().filter((t,s)=>s!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;R.downloadBlob(new Blob([Hc(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;R.downloadBlob(new Blob([Wc(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let s=this.clip,n=Kc(await t.text()),i=s?.start||0,o=n.map(r=>({start:r.startMs-i,end:r.endMs-i,text:r.text})).filter(r=>r.end>0).map(r=>{let c=Math.max(0,r.start);return{start:c,end:r.end,words:Mi(r.text.split(/\s+/).filter(Boolean),c,r.end)}});if(!o.length)return void se.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(o),se.notify({title:"Captions imported",body:`${o.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,s){let n=(i,o)=>this._patchWord(e,s,{[i]:Math.max(0,(t[i]||0)+o)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>n("start",-100)}>−.1</button>
          <span class="cp-we-time">${Ji(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>n("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,s,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>n("end",-100)}>−.1</button>
          <span class="cp-we-time">${Ji(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>n("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${of.map(i=>a`
            <button class="cp-emph-swatch ${t.emph?.color===i?"is-on":""}" style="background:${i}"
              @click=${()=>this._patchWord(e,s,{emph:{...t.emph||{},color:i}})}></button>
          `)}
          ${rf.map(i=>a`
            <button class="cp-we-btn ${t.emph?.scale===i.value?"is-on":""}"
              @click=${()=>this._patchWord(e,s,{emph:{...t.emph||{},scale:i.value}})}>${i.label}</button>
          `)}
          ${t.emph?a`
            <button class="cp-we-btn" title="Clear emphasis" @click=${()=>this._patchWord(e,s,{emph:null})}>
              <lc-icon name="x" size="10"></lc-icon>
            </button>
          `:""}
        </div>
      </div>
    `},_renderExpanded(e,t){let s=this._localT(),n=this.selWordIdx;return a`
      <div class="cp-expanded">
        <div class="cp-words">
          ${e.words.map((i,o)=>a`
            <button class="cp-word ${s>=i.start&&s<i.end?"is-live":""} ${n===o?"is-sel":""} ${i.emph?"has-emph":""}"
              style=${i.emph?.color?`border-bottom-color:${i.emph.color}`:""}
              @click=${()=>{this.selWordIdx=n===o?-1:o}}>${i.text}</button>
          `)}
        </div>
        ${n>=0&&e.words[n]?this._renderWordEditor(t,e.words[n],n):""}
        <div class="cp-page-actions">
          ${n>0?a`
            <button class="cp-action" @click=${()=>this._splitPage(t,n)}>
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
    `},render(){let e=this.clip;if(!e)return a``;let t=this._pages(),s=this._activeIdx();return a`
      <div class="cp-root">
        <div class="cp-toolbar">
          <button class="cp-action" @click=${()=>this._addPageAtPlayhead()} title="Add a caption page at the playhead">
            <lc-icon name="plus" size="11"></lc-icon> Add
          </button>
          ${e.source?.hash?a`
            <button class="cp-action" @click=${()=>R.regenerateCaptions(this.clip)} title="Rebuild all pages from the source transcript">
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
          ${t.map((n,i)=>a`
            <div class="cp-row ${i===s?"is-active":""}" data-page-idx=${i}>
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(n.start)}>${Ji(e.start+n.start)}</button>
              ${this.editingIdx===i?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${o=>this.draftText=o.target.value}
                  @keydown=${o=>{o.key==="Enter"&&this._commitText(i),o.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(i)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=i,this.draftText=Yc(n),this.expandedIdx=i,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${Yc(n)}
                </button>
              `}
              <button class="cp-chev" title=${this.expandedIdx===i?"Collapse":"Words & timing"}
                @click=${()=>{this.expandedIdx=this.expandedIdx===i?-1:i,this.selWordIdx=-1}}>
                <lc-icon name=${this.expandedIdx===i?"chevron-up":"chevron-down"} size="12"></lc-icon>
              </button>
            </div>
            ${this.expandedIdx===i?this._renderExpanded(n,i):""}
          `)}
        </div>
      </div>
    `}});var af=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},Xc=P({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:l.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=be(),s=!1,n={...this.thumbs};for(let i=0;i<e.length;i++){let o=`${i}:${af(e[i])}`;if(n[`p${i}`]?.key!==o)try{let r=await $t(e[i],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(n[`p${i}`]={key:o,url:URL.createObjectURL(r)},s=!0)}catch{}}for(let i of Object.keys(n))Number(i.slice(1))>=e.length&&(delete n[i],s=!0);s&&(this.thumbs=n)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let s=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(s<0||s===t)&&this._emit("move",{from:s,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
      <div class="cf-root">
        <div class="cf-strip">
          ${e.map((t,s)=>{let n=this.thumbs[`p${s}`],i=s===this.activePage;return a`
              <div class="cf-slide ${i?"is-active":""} ${this.dragOver===s?"is-dragover":""}"
                draggable="true"
                @click=${()=>this._emit("select",{idx:s})}
                @dragstart=${o=>this._onDragStart(o,s)}
                @dragover=${o=>this._onDragOver(o,s)}
                @drop=${o=>this._onDrop(o,s)}
                @dragend=${()=>this._onDragEnd()}>
                <div class="cf-thumb" style=${n?.url?`background-image:url(${n.url})`:""}></div>
                <span class="cf-index">${s===0?"Cover":s+1}</span>
                <div class="cf-slide-actions">
                  <button class="cf-mini" title="Design" @click=${o=>{o.stopPropagation(),this._emit("design",{idx:s})}}>
                    <lc-icon name="palette" size="11"></lc-icon>
                  </button>
                  <button class="cf-mini" title="Duplicate" @click=${o=>{o.stopPropagation(),this._emit("duplicate",{idx:s})}}>
                    <lc-icon name="copy" size="11"></lc-icon>
                  </button>
                  ${e.length>1?a`
                    <button class="cf-mini cf-danger" title="Remove" @click=${o=>{o.stopPropagation(),this._emit("remove",{idx:s})}}>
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
    `}});var Zi=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var we=e=>e.id||e.key||"",cs=e=>e.defaultValue!==void 0?e.defaultValue:e.default,eo=(e=[])=>{let t={};for(let s of e){let n=we(s);n&&(t[n]=cs(s))}return t},cf=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",df=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),Qc=(e,t)=>{let s=we(e),n={name:s,label:e.label||Zi(s),type:cf(e),required:!!e.required};if(e.placeholder&&(n.placeholder=e.placeholder),e.help&&(n.help=e.help),e.options&&(n.options=df(e.options)),cs(e)!==void 0&&(n.defaultValue=cs(e)),e.min!==void 0&&(n.min=e.min),e.step!==void 0&&(n.step=e.step),e.media&&(n.accept=e.media),e.type!=="list")return e.max!==void 0&&(n.max=e.max),n;n.itemFields=(e.itemSchema??[]).filter(r=>we(r)).map(r=>Qc(r,t)),n.addLabel=t.addLabel??"Add",n.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let i=e.dataImporter,o=t.onImportClick;return i!==void 0&&i.length>0&&o!==void 0&&(n.actions=[{label:"Import",icon:"import",title:`Import data from ${i}`,onClick:()=>o(i)}]),n},_n=(e=[],t={})=>e.filter(s=>we(s)).map(s=>Qc(s,t));ne("media-uri",(e,t,s,n)=>n`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${i=>s(i.detail?.value)}
  ></library-uri-field>
`);var ds=e=>eo(e),fe=(e,t,s,n={})=>a`
  <lc-form
    layout="stacked"
    .fields=${_n(e,n)}
    .data=${t||{}}
    @field-change=${i=>s(i.detail.name,i.detail.value)}
  ></lc-form>
`;var Jc=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),Zc=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},ed=(e,t)=>{let s=e?.layers??[],n=null;for(let f of s)f.type==="text"&&!Jc(f)&&(!n||(f.fontSize||0)>(n.fontSize||0))&&(n=f);let i=s.filter(f=>(f.type==="image"||f.type==="gif")&&f.src),r=s.find(f=>f.type==="shape"&&f.shape==="rect"&&Zc(f)>0&&Zc(f)<.013&&f.color&&f.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:n?.text||"Follow for more \u{1F30D}",accent:r,photoUri:i[0]?.src||""};let c={title:n?.text||"",accent:r,photoUri:i[0]?.src||"",photos:i.map(f=>f.src)};if(t!=="item")return c;let d=s.find(f=>f.type==="text"&&Jc(f));return{...c,n:d?Number(d.text):1,detail:""}};var rt=e=>!!e&&typeof e=="object"&&!Array.isArray(e),to=e=>rt(e)&&typeof e.over=="string";var io=e=>Rs(e)?.path.split("||").map(t=>t.trim())??[],so=e=>rt(e)?Object.values(e).flatMap(t=>et(t)):[],no=e=>rt(e)?Object.values(e).flatMap(t=>io(typeof t=="string"?t:rt(t)&&typeof t.path=="string"?t.path:"")):[],td=e=>Array.isArray(e)?e.flatMap(t=>rt(t)?[...lt(t.if),...so(t.set)]:[]):[],uf=e=>Array.isArray(e)?e.flatMap(t=>rt(t)?[...typeof t.match=="string"?io(t.match):[],...lt(t.if),...so(t.style),...so(t.set)]:[]):[],pf=e=>[...no(e.bind),...td(e.when),...e.type==="text"?[...et(e.text),...(e.spans??[]).flatMap(t=>et(t.text)),...uf(e.highlight)]:[]];var sd=e=>{let t=new Set,s=(n,i)=>{for(let o of n.split("||")){let r=o.trim().split(".")[0];!r||r.startsWith("$")||t.add(i?.get(r)??r)}};for(let n of Object.values(e.outputs??{}))for(let i of n.pages??[]){if(lt(i.showIf).forEach(r=>s(r)),rt(i.repeat)&&typeof i.repeat.over=="string"&&s(i.repeat.over),no(i.meta?.bind).forEach(r=>s(r)),td(i.meta?.when).forEach(r=>s(r)),rt(i.template)&&!(i.layers??[]).length){let r=i.template;et(r.id).forEach(c=>s(c)),typeof r.inputs=="string"?io(r.inputs).forEach(c=>s(c)):no(r.inputs).forEach(c=>s(c))}let o=new Map((i.layers??[]).map(r=>[r.id,r]));for(let r of i.layers??[]){let c=to(r.repeat)?r:r.parentId?o.get(r.parentId):null,d=c&&to(c.repeat)?c.repeat:null,f=d?new Map([[d.as||"item",d.over.split("||")[0].trim().split(".")[0]]]):void 0;to(r.repeat)&&r.repeat.over.split("||").forEach(m=>s(m)),lt(r.showIf).forEach(m=>s(m,f)),pf(r).forEach(m=>s(m,f))}}return t};var Sn=({build:e,delay:t=200})=>de({props:{previews:l.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:l.number({reactive:!1,defaultValue:0}),_previewKey:l.string({reactive:!1,defaultValue:""}),_previewSeq:l.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let s=await this[e]();if(!s||s.key===this._previewKey)return;let n=++this._previewSeq;this._previewKey=s.key,this.previewsPending=!0;let i={};for(let o of s.items)try{let r=await $t(o.scene,o.options);r&&(i[o.id]=URL.createObjectURL(r))}catch{}if(n!==this._previewSeq){for(let o of Object.values(i))URL.revokeObjectURL(o);return}this.revokePreviews(),this.previews=i,this.previewsPending=!1},revokePreviews(){for(let s of Object.values(this.previews||{}))try{URL.revokeObjectURL(s)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var oo=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),mf=(e,t)=>{let s={...e};for(let n of t)s[n]=(Array.isArray(e[n])?e[n]:[]).map(i=>typeof i=="string"?{uri:i}:i);return s},nd=(e,t)=>{let s={...e};for(let n of t)s[n]=(Array.isArray(e[n])?e[n]:[]).map(i=>i&&typeof i=="object"?i.uri:i).filter(Boolean);return s},id=P({tag:"studio-design-swap-modal",style:!0,mixins:[Sn({build:"_previewJob"})],props:{open:!1,slug:"",page:l.object({defaultValue:null}),pageIdx:0,values:l.object({defaultValue:{}}),selectedId:"",kindId:"",entries:l.array({defaultValue:[]}),_docsSeq:l.number({reactive:!1,defaultValue:0}),_docs:l.object({reactive:!1,defaultValue:null}),_loadSeq:l.number({reactive:!1,defaultValue:0})},events:{apply:l.object({idx:l.number(),templateId:l.string(),inputs:l.object()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=q.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,s=this._pageKind(),n=q.templateKind(s),i=await q.templateEntries({kind:s}),o=await Promise.all(i.map(async d=>[d.id,await q.loadTemplate(d.id).catch(()=>null)]));if(e!==this._loadSeq||!n)return;this._docs=new Map(o.filter(([,d])=>d)),this.kindId=s,this.entries=i;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:i[0]?.id||"";let c=s.slice(6);this.values=mf({...ed(t,c),...t.template?.inputs||{}},oo(n)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?q.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let s=sd(t);for(let n of e.computed??[])if(s.has(String(n.key))&&Array.isArray(n.from))for(let i of n.from)s.add(String(i));return e.variables.filter(n=>s.has(String(n.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=nd(this.values,oo(e)),s=ra(e,t),n=[];for(let i of this.entries){let o=this._docs.get(i.id),r=o?sa(o,s,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&n.push({id:i.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:be(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:n}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:nd(this.values,oo(e))}),this._close())},async _edit(){let e=await q.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await ge(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await se.confirm(`Reset "${e.name}"?

Your changes to the design go; undo brings them back.`)&&(await q.resetTemplate(e.id),await this._load())},render(){if(!this.open||!this.page)return a``;let e=this.entries.find(t=>t.id===this.selectedId)??null;return a`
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
            ${fe(this._fields(),this.values,(t,s)=>this._onChange(t,s))}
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
    `}});var Mn=e=>de({connected(){let t=s=>this[e](s);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var od=e=>{let t=new Map;for(let s of Jr)t.set(s.id,{label:s.label,items:[]});for(let s of Is()){if(s.appliesTo!=="any"&&e&&!s.appliesTo.includes(e))continue;let n=t.get(s.category);n&&n.items.push(s)}return[...t.values()].filter(s=>s.items.length>0)},rd=P({tag:"studio-filter-strip",mixins:[Mn("_onKey")],style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":l.object({id:l.string()}),"filter-replace":l.object({id:l.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let s=this._allFilterIds();if(!s.length)return;let n=this._activeFilterId(),i=n?s.indexOf(n):-1,o=e.key==="ArrowRight"?(i+1)%s.length:(i-1+s.length)%s.length;this._pick(s[o])},_allFilterIds(){return od(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=od(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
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
        ${e.map(s=>a`
          <div class="fs-group">
            <div class="fs-cat-label">${s.label}</div>
            <div class="fs-chips">
              ${s.items.map(n=>a`
                <button class="fs-chip ${t===n.id?"is-active":""}"
                  title=${n.name}
                  @click=${()=>this._pick(n.id)}>
                  <lc-icon name=${n.icon||"circle"} size="11"></lc-icon>
                  <span>${n.name}</span>
                </button>
              `)}
            </div>
          </div>
        `)}
      </div>
    `}});var ro=(e,t,s)=>{let n=t??e.default,i=`${Number(n).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${i}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(n)}
        @input=${o=>s(Number(o.target.value))} />
    </label>
  `},us=({icon:e,name:t,unknown:s,onRemove:n,body:i})=>s?a`
    <div class="anim-item anim-unknown">
      ${s}
      <button class="anim-remove" @click=${n}><lc-icon name="x" size="11"></lc-icon></button>
    </div>
  `:a`
    <div class="anim-item">
      <div class="anim-item-header">
        <lc-icon name=${e||"circle"} size="12" class="text-primary"></lc-icon>
        <span class="anim-name">${t}</span>
        <button class="anim-remove" title="Remove" @click=${n}>
          <lc-icon name="x" size="11"></lc-icon>
        </button>
      </div>
      ${i??D}
    </div>
  `,ad=P({tag:"studio-filter-stack",style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":l.object({filters:l.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:xt(e)}])},_replaceLast(e){let t=[...this.filters||[]],s={id:e,params:xt(e)};t.length===0?t.push(s):t[t.length-1]=s,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((s,n)=>n===e?{...s,params:{...s.params||{},...t}}:s))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,s)=>{let n=ci(t.id);return us({icon:n?.icon,name:n?.name,unknown:n?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(s),body:n?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(n.params||[]).map(i=>ro(i,t.params?.[i.key],o=>this._patchParams(s,{[i.key]:o})))}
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
    `}});var ff=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],ld=P({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:l.object({family:l.string(),value:l.string()})},async connected(){this.fonts=await ha(),this.value&&Xt(this.value),this._loadBrand(),this.$own(Ie(ma,()=>this._loadBrand()))},async _loadBrand(){let e=await q.getBrandKit();this.brandFonts=Fs(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)Xt(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(s=>s.family.toLowerCase().includes(t))}return e},_pick(e,t){Xt(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){Xt(e)},render(){return a`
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
              ${ff.map(e=>a`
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
    `}});var ao=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],cd=P({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:l.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:l.any(),export:l.object({props:{format:l.string(),quality:l.number(),transparent:l.boolean(),scale:l.number()}})},_formatDef(){return ao.find(e=>e.id===this.format)||ao[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,s=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${ao.map(n=>a`
                <button class="iexp-format ${this.format===n.id?"is-active":""}"
                  @click=${()=>this.format=n.id}>${n.label}</button>
              `)}
            </div>
          </div>

          <div class="iexp-row">
            <div class="iexp-label">Size</div>
            <div class="iexp-format-row">
              ${[.5,1,2].map(n=>a`
                <button class="iexp-format ${this.scale===n?"is-active":""}"
                  @click=${()=>this.scale=n}>${n}×</button>
              `)}
            </div>
          </div>

          ${e.supportsQuality?a`
            <div class="iexp-row">
              <div class="iexp-label">Quality · ${Math.round(this.quality*100)}%</div>
              <input type="range" class="iexp-slider"
                min="0.5" max="1" step="0.01"
                .value=${String(this.quality)}
                @input=${n=>this.quality=Number(n.target.value)} />
            </div>
          `:""}

          ${e.supportsAlpha?a`
            <label class="iexp-toggle">
              <input type="checkbox" .checked=${this.transparent}
                @change=${n=>this.transparent=n.target.checked} />
              Transparent background
            </label>
          `:""}

          <div class="iexp-info">
            <lc-icon name="image" size="11"></lc-icon> ${Math.round(Number(t)*(this.scale||1))}×${Math.round(Number(s)*(this.scale||1))} · ${e.label}
          </div>
        </div>

        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button ghost size="sm" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button primary size="sm" @click=${()=>this._submit()}>
            <lc-icon name="download" size="13"></lc-icon> Export
          </lc-button>
        </div>
      </lc-modal>
    `}});var hf=re(),dd=ae([]),Nk=xr(()=>Le.value),Tn=ae(0),gf=re(),pd=ae([]),md=re(),lo=(e,t)=>{let s=e.peek();return e.subscribe(n=>{n!==s&&(s=n,t(n))})};var ud=!1;Nr.subscribe(e=>{ud||e===null||(ud=!0,gf.emit({newMode:null}))});lo(Vr.changed,()=>{dd.value=dd.peek().slice(),hf.emit({})});lo(qr,()=>{Tn.value=Tn.peek()+1});lo(Br,()=>{Tn.value=Tn.peek()+1});var Cn=(e,t,{loading:s,empty:n,error:i,ensure:o=!0}={})=>()=>{o&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return n&&Array.isArray(r)&&r.length===0?n():t(r);let c=e.error.value;return c?i?i(c):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,s?s():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var bf=320,co=new Map,uo=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),po=async(e,t)=>{try{let s=await $t(e,{format:"webp",quality:.82,scale:bf/e.meta.width,t});return s?URL.createObjectURL(s):""}catch{return""}},mo=async(e,t)=>{if(co.has(e))return co.get(e);let s=await t();return co.set(e,s),s},fd=e=>mo(`fx:${e}`,()=>{let t=uo();return t.effects=[{id:e,params:ea(e)}],po(t,0)}),hd=e=>mo(`flt:${e}`,()=>{let t=uo();return t.filters=[{id:e,params:xt(e)}],po(t,0)}),gd=e=>mo(`an:${e}`,()=>{let t=uo(),s=Qr(e)||{},n=s.duration||400,i=t.layers.find(o=>o.id==="txt");return i&&(i.animations=[{presetId:e,range:"in",params:s}]),po(t,Math.round(n*.45))});var yf=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],vf=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return yf.some(s=>t===s||t.endsWith(`.${s}`))}catch{return!1}},jt=e=>/^https?:\/\//i.test(String(e||"").trim()),bd=e=>{let t=String(e||"").trim();return t?jt(t)?{kind:vf(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var Ot=e=>{let t=Array.isArray(e)?e:[e];return de({props:{_thumbObserver:l.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(s=>{for(let n of s){if(!n.isIntersecting)continue;let i=n.target,o=t.find(r=>i.matches(r.selector));o&&this[o.load](i.dataset[o.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let s of t)for(let n of this.querySelectorAll(s.selector))this._thumbObserver.observe(n)}}})},yd=e=>de({connected(){let t=new IntersectionObserver(s=>{s.some(n=>n.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var wf={"project.json":"clapperboard"},xf={json:"braces",md:"file-text"},$f=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return wf[e]||xf[t]||Ns(Qt(t))},fo=Wr,vd=e=>e.replace(fo,"").replace(/\/+$/,""),ps=e=>ge(vt(vd(e))),kf=e=>{if(e.endsWith("/project.json"))return ps(e.replace(/project\.json$/,""))},_f=e=>e.replace(/\/+$/,"").split("/").pop()||"",ho=(e,t)=>{let s=t.tree[e];if(!s)return"";let n=_f(e),i=!!t.expanded[e];if(s.type==="file")return a`
      <lc-tree-item label=${n} icon=${$f(n)}
        @click=${d=>{d.stopPropagation(),kf(e)}}>
      </lc-tree-item>
    `;let o=s.project,r=o&&o.name||n,c=o?o.kind==="image"?"image":"clapperboard":i?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${c} ?expanded=${i}
      @click=${d=>{d.stopPropagation(),t.on.toggle(e)}}>
      ${o?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${d=>{d.stopPropagation(),ps(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${i?(s.children||[]).map(d=>ho(d,t)):""}
    </lc-tree-item>
  `},Sf=(e,t)=>{let s=t.tree[e],n=s?.project;if(!n)return"";let i=n.kind==="image"?"image":n.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>ps(e)}>
        <lc-icon name=${i} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${n.name||vd(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${o=>t.on.showProjectMenu(o,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(s.children||[]).map(o=>ho(o,t))}</lc-tree>
      </div>
    `:""}
  `},Mf=e=>{let s=(e.tree[fo]?.children||[]).filter(o=>!o.replace(fo,"").split("/")[0].startsWith("_"));if(!s.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let n=s.filter(o=>e.tree[o]?.project),i=s.filter(o=>!e.tree[o]?.project);return a`
    <div class="px-1 py-1">
      ${n.map(o=>Sf(o,e))}
      ${i.length?a`<lc-tree>${i.map(o=>ho(o,e))}</lc-tree>`:""}
    </div>
  `},wd=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${Cn(e.projects,()=>Mf(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var go=null,Tf=()=>{if(go?.isConnected)return go;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),go=e,e},Re=(e,{items:t,target:s,point:n,anchor:i,position:o="bottom-left"})=>{let r=n??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),c=Tf(),d=i??(e?.currentTarget instanceof Element?e.currentTarget:null);d?c.openFor(d,{items:t,target:s,position:o}):c.openAt(r.x,r.y,{items:t,target:s})};var xd={renders:"render",needs:"project"},Cf=e=>xd[e]?{source:xd[e]}:{kind:e},Ef=async e=>{if(!e)return{items:[],thumbs:{}};let t=await da();return{items:t,thumbs:await wa(t)}},If=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:Ns(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),$d=P({tag:"studio-insert-browser",style:!0,mixins:[Ot({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:l.string({defaultValue:"insert",sync:"local"}),insertTab:l.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:l.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:l.array({defaultValue:[],sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:l.array({defaultValue:[]}),thumbs:l.object({defaultValue:{}}),itemThumbs:l.object({defaultValue:{}}),tree:l.object({defaultValue:{}}),expanded:l.object({defaultValue:{}}),projectCount:0,_media:l.object({reactive:!1,defaultValue:null}),_projects:l.object({reactive:!1,defaultValue:null})},async connected(){this._media=mi(()=>Ef(be()),{name:"studio:insert-media",invalidateOn:md}),this._projects=mi(()=>{let e=be();return e?Yr({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),pd.subscribe(()=>this._media.invalidate()),Ie(Ds,()=>{this._media.invalidate(),this._projects.invalidate()}),Ie(zs,()=>this._media.invalidate()),fa.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return Pa(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return va(this.library,Cf(t)).filter(s=>!s.disabled&&s.uri&&(this.insertTab!=="media"||s.kind!=="audio")).map(If)},_selectionItems(){let e=this._category();return e==="filters"?Is().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?As.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?Es(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),s=Ra(e,{kind:this._kind(),snippets:oa()});return e==="media"||e==="audio"?Hs([...Us(s,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?Hs([...Us(s,t),...this._selectionItems()],this.query):Hs(Us(s,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,s]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],n="";try{if(t==="snippet"){let i=ct(s);i&&i.build&&(n=await q.snippetPreview(i,ds(i.inputs||[])))}else if(t==="filter")n=await hd(s);else if(t==="effect")n=await fd(s);else if(t==="preset")n=await gd(s);else return}catch{n=""}this.itemThumbs={...this.itemThumbs,[e]:n}},async _onSearchKey(e){if(e.key!=="Enter"||!jt(this.query)||this.importing)return;let t=bd(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let s=await q.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});se.notify({title:"Added to the library",body:s.name,kind:"success"}),this.query=""}catch(s){se.notify({title:"Import failed",body:s instanceof Error?s.message:String(s),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||ya(e.dataTransfer,t.asset)},_onContextMenu(e,t){let s=[{label:"Insert",icon:"plus",action:()=>R.insertItem(t)}];if(t.kind==="asset"&&t.asset&&s.push({label:"Remove from library",icon:"trash-2",action:()=>{ca(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let n=t.snippetId;s.push({label:"Delete snippet",icon:"trash-2",action:()=>ia(n)})}e.preventDefault(),Re(null,{items:s,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${s=>this._onDragStart(s,e)}
        @select=${()=>R.insertItem(e)}
        @contextmenu=${s=>this._onContextMenu(s,e)}></lc-tile>
    `},_renderInsert(){let e=R,t=this._kind(),s=this._category(),n=jt(this.query)?[]:this._items(),i=this.recentInserts.map(r=>n.find(c=>c.id===r)).filter(r=>!!r).slice(0,4),o=this.insertTab==="effects"&&s!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":jt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${Ia.map(r=>a`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${Aa(this.insertTab,t).map(r=>a`
            <lc-tag size="sm" clickable ?selected=${s===r.id} @click=${()=>{e.insertCategory=r.id}}>${r.label}</lc-tag>
          `)}
        </div>
      </div>
      <div class="ib-body">
        ${o?a`<div class="ib-hint">Select a clip to apply these to it.</div>`:""}
        ${i.length&&!this.query?a`
          <section>
            <div class="ib-section-title">Recent</div>
            <div class="ib-grid">${i.map(r=>this._renderTile(r))}</div>
          </section>
        `:""}
        <section>
          ${i.length&&!this.query?a`<div class="ib-section-title">All</div>`:""}
          ${this.insertTab==="media"||this.insertTab==="audio"?Cn(this._media,()=>this._renderGrid(n),{loading:()=>a`<div class="ib-hint">Loading…</div>`}):this._renderGrid(n)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:jt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return wd({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>ge("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),Re(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>ps(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var kd=({event:e,stripCol:t,rowsEl:s,msPerPx:n=Ws})=>{if(!t||!s||!e)return null;let i=t.getBoundingClientRect(),o=s.getBoundingClientRect(),r=Math.max(0,e.clientX-i.left),c=Math.max(0,e.clientY-o.top),d=Math.max(0,Ks(r*n)),f=Math.max(0,Math.floor(c/ut));return{ms:d,displayIdx:f}},En=(e,t)=>{let s=new Set;if(!e)return s;if(s.add(e),(t||[]).find(i=>i.id===e)?.type==="group")for(let i of t)i.parentId===e&&s.add(i.id);return s},ms=({rows:e,displayIdx:t,allLayers:s,sourceSet:n})=>{let i=(s||[]).filter(r=>!n.has(r.id)),o=null;for(let r=t;r<(e||[]).length;r++){let c=e[r];if(c.depth===0&&!n.has(c.layer.id)){o=c.layer;break}}return o?i.findIndex(r=>r.id===o.id)+1:0},_d=({rows:e,displayIdx:t,allLayers:s})=>ms({rows:e,displayIdx:t,allLayers:s,sourceSet:new Set});var Af={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},Sd=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${s=>s.stopPropagation()}
    @blur=${s=>t.commitRename(e,s.target.value)}
    @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(t.cancelRename(),s.target.blur())}} />
`,Pf=(e,t)=>{let{selectedClipIds:s,renamingId:n,timeline:i,dragPrefix:o,on:r}=t,c=s?.includes(e.id),d=!!e.hidden,f=(i?.layers||[]).filter($=>$.parentId===e.id).length,m=e.name||"Group",v=n===e.id,g=!!e.locked;return a`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${c?"is-selected":""} ${d?"is-off":""} ${g?"is-locked":""}"
        title="${m} · ${f} child${f===1?"":"ren"}"
        @click=${$=>r.rowClick($,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show group":"Hide group"}
          @click=${$=>r.toggleVisibility($,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock group":"Lock group"}
          @click=${$=>r.toggleLock($,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <button class="cr-row-caret"
          title=${e.collapsed?"Expand":"Collapse"}
          @click=${$=>{$.stopPropagation(),r.toggleGroupCollapse(e)}}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="12" class="lp-type cr-group-icon"></lc-icon>
        ${v?Sd(e,r):a`
          <span class="lp-name"
            @dblclick=${$=>{$.stopPropagation(),r.startRename(e)}}>${m}</span>
        `}
        <span class="lp-group-count">${f}</span>
        <button class="cr-row-kebab"
          title="More"
          @click=${$=>r.openMenu($,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Rf=(e,t,s)=>{let{selectedClipIds:n,renamingId:i,dragPrefix:o,on:r}=s,c=n?.includes(e.id),d=e.hidden,f=Af[e.type]||"circle",m=ue[e.type],v=Ze(e),g=ke(s.timeline.layers||[],e),$=`${m?.label||e.type}${d?" \xB7 hidden":""}${g?" \xB7 locked":""}`,T=i===e.id;return a`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${c?"is-selected":""} ${d?"is-off":""} ${g?"is-locked":""}"
        title=${$}
        style=${t?`padding-left:${t*16}px;`:""}
        @click=${S=>r.rowClick(S,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show":"Hide"}
          @click=${S=>r.toggleVisibility(S,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock":"Lock"}
          @click=${S=>r.toggleLock(S,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${f} size="12" class="lp-type"></lc-icon>
        ${T?Sd(e,r):a`
          <span class="lp-name"
            @dblclick=${S=>{S.stopPropagation(),r.startRename(e)}}>${v}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${S=>r.openMenu(S,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Md=(e,t)=>e.isGroup?Pf(e.layer,t):Rf(e.layer,e.depth,t);var jf=new Map;var Dt=(e,t)=>{let s=jf.get(e);if(s!==void 0)return s.run(t)};var bo=(e,t)=>{R.selectClip(e.id,"set"),setTimeout(()=>Dt(t),0)},Of=(e,{onRename:t}={})=>{let s=R;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>s.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>s.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>s.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>s.deleteGroupCascade(e.id)}];let n=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>s.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>s.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>s.splitLayers([e.id])}];return e.parentId&&n.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>s.removeFromGroup(e.id)}),n.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>s.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>s.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>s.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>s.layerBack(e.id)}),e.type==="image"&&n.push({label:"Replace image",icon:"image",group:"4",action:()=>bo(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>bo(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>bo(e,"studio.image.erase")}),n.push({label:"Delete",icon:"trash-2",group:"9",action:()=>s.deleteClip(e.id)}),n},ft=(e,t,s)=>{Re(null,{items:Of(e,s),target:e,point:t})};var yo="studio-layer:",Td=P({tag:"studio-layer-panel",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),renamingId:""},_displayRows(){return Cs(this.timeline?.layers||[])},_toggleGroupCollapse(e){R.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),R.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let s=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";R.selectClip(t.id,s)},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let s=e.currentTarget.getBoundingClientRect();ft(t,{x:s.left,y:s.bottom+4},{onRename:n=>this._startRename(n)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let s=(t||"").trim();s!==(e.name||"")&&R.updateClip(e.id,{name:s||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:yo,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=R;if(!e?.draggedId?.startsWith?.(yo))return;let s=e.draggedId.slice(yo.length),n=this.timeline?.layers||[];if(!n.find(r=>r.id===s))return;let i=En(s,n),o=ms({rows:this._displayRows(),displayIdx:e.index??0,allLayers:n,sourceSet:i});i.size>1?t.moveLayers([...i],o):t.moveLayer(s,o)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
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
            .onDropped=${s=>this._onLayerDrop(s)}>
            ${e.map(s=>Md(s,t))}
          </lc-droparea>
        `}
      </div>
    `}});var Df=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],Cd=(e,t="en",s=Date.now())=>{let n=Date.parse(e||"");if(Number.isNaN(n))return"";let i=n-s;try{let o=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[r,c]of Df)if(Math.abs(i)>=c)return o.format(Math.round(i/c),r);return o.format(0,"second")}catch{return""}};var Lf=30*864e5,zf=9,Ff=[{value:"",label:"All"},{value:"video",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],Vf={video:"clapperboard",image:"image",carousel:"layers",story:"smartphone"},Nf={video:"Reel",image:"Image",carousel:"Carousel",story:"Story"},Ed=e=>Le.value.includes(e),vo=e=>{let t=e.kind||"video",s=Number(e.width)||0,n=Number(e.height)||0;return t==="image"&&s&&n/s>1.7?"story":t},qf=()=>document.documentElement.lang||navigator.language||"en",Id=P({tag:"studio-projects-view",style:!0,mixins:[Ot([{selector:"[data-cover]",key:"cover",load:"_ensureCover"},{selector:"[data-template]",key:"template",load:"_ensureTemplateThumb"}])],props:{uri:l.string(),projects:l.array({defaultValue:[]}),rendered:l.object({attribute:!1,defaultValue:{}}),covers:l.object({attribute:!1,defaultValue:{}}),templates:l.array({defaultValue:[]}),templateTotal:0,templateThumbs:l.object({attribute:!1,defaultValue:{}}),kind:"",kinds:l.array({defaultValue:[]}),show:"progress",loaded:!1,unavailable:""},async connected(){let e=await _t();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}let t=()=>(this.covers={},this._loadProjects());return this.$own([Ie(Ds,t),Ie(zs,t),Ie(Ls,()=>this._loadTemplates())]),Promise.all([this._loadProjects(),this._loadTemplates()])},async _loadProjects(){let e=Array.isArray(this.kinds)&&this.kinds.length?this.kinds:void 0,t=await q.listProjects({kinds:e}).catch(()=>[]),s=await Promise.all(t.map(n=>q.listRenders(n.slug).then(i=>i.length).catch(()=>0)));this.rendered=Object.fromEntries(t.map((n,i)=>[n.slug,s[i]])),this.projects=t,this.loaded=!0},async _loadTemplates(){let t=(await q.templateEntries().catch(()=>[])).filter(s=>q.templateKind(s.kind)?.creates);this.templateTotal=t.length,this.templates=t.slice(0,4)},async _ensureCover(e){if(!e||this.covers[e]!==void 0)return;let t=this.projects.find(n=>n.slug===e);if(!t)return;this.covers={...this.covers,[e]:""};let s=await q.projectCover(t);this.covers={...this.covers,[e]:s||""}},async _ensureTemplateThumb(e){if(!e||this.templateThumbs[e]!==void 0)return;this.templateThumbs={...this.templateThumbs,[e]:""};let t=await q.templatePreview(e,{width:160}).catch(()=>null);this.templateThumbs={...this.templateThumbs,[e]:t||""}},_fromIdea(){if(Ed("planning"))return ge("planning://ideas");Dt("studio.newMedia",{kind:this.kind==="story"?"image":this.kind})},async _use(e){let t=q.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);await q.createFromTemplate({templateId:e.id,name:e.name,inputs:js(t,{}),open:!0})}},_status(e){return this.rendered[e.slug]?{label:"Rendered",variant:"success"}:e.updatedAt&&e.updatedAt!==e.createdAt?{label:"Editing",variant:"warning"}:{label:"Draft",variant:"default"}},_kindLine(e){let t=vo(e),s=[Nf[t]||t];t==="video"&&e.durationMs&&s.push(`${Math.round(Number(e.durationMs)/1e3)}s`);let n=e.updatedAt?Cd(e.updatedAt,qf()):"";return n&&s.push(n),s.join(", ")},_visible(){let e=this.kind?this.projects.filter(n=>vo(n)===this.kind):this.projects;if(this.show==="all")return e;let t=Date.now()-Lf,s=e.filter(n=>(Date.parse(n.updatedAt||"")||0)>=t);return(s.length?s:e).slice(0,zf)},_renderProject(e){let t=this._status(e),s=this.covers[e.slug],n=()=>ge(vt(e.slug));return a`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${s||""} alt=${e.name}
        data-cover=${e.slug} data-project=${e.slug}
        @click=${n} @keydown=${i=>{i.key==="Enter"&&n()}}>
        <lc-badge slot="top" soft dot size="sm" variant=${t.variant}>${t.label}</lc-badge>
        ${s?"":a`<lc-icon slot="bottom" class="pv-kind-icon" name=${Vf[vo(e)]||"clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${e.name}</span>
        <span class="pv-meta">${this._kindLine(e)}</span>
      </lc-media-card>
    `},_renderGrid(){let e=this._visible();return a`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{value:"progress",label:"In progress"},{value:"all",label:`All ${this.projects.length} projects`}]} value=${this.show}
            @change=${t=>{this.show=t.detail.value}}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${Ff} value=${this.kind}
            @change=${t=>{this.kind=t.detail.value}}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${e.map(t=>this._renderProject(t))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${()=>this._fromIdea()} @keydown=${t=>{t.key==="Enter"&&this._fromIdea()}}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${Ed("planning")?"Turn a scripted idea into a project.":"Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded&&!e.length?a`<p class="pv-none">No projects of this kind yet.</p>`:""}
      </section>
    `},_renderTemplates(){return this.templates.length?a`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${()=>ge("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
        ${this.templates.map(e=>{let t=q.templateKind(e.kind),s=this.templateThumbs[e.id];return a`
            <lc-list-row flat class="pv-template" data-template-row=${e.id} label=${e.name} hint=${e.description||t?.description||""}
              @select=${()=>this._use(e)}>
              <lc-tile slot="leading" size="sm" aspect="4/5" data-template=${e.id} src=${s||""} icon=${s?"":t?.icon||"layout-template"}></lc-tile>
              <lc-button slot="trailing" size="sm" @click=${n=>{n.stopPropagation(),this._use(e)}}>Use</lc-button>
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
    `}});var Bf=e=>typeof e=="string"&&e.startsWith("token:color."),Uf=e=>typeof e=="string"&&e.startsWith("token:font."),Hf=e=>String(e).replace(/^token:color\./,"").split("|")[0],Wf=e=>String(e).replace(/^token:font\./,"").split("|")[0],wo=e=>e.brandKit??null,Kf=[300,400,500,600,700,800],Yf=(e,t,s)=>{let n=e.brandColors||[];return n.length?s`
    <div class="brand-swatches">
      ${n.map(i=>s`
        <button class="brand-swatch" title=${`${i.name||i.value}${i.role?` (${i.role}, brand-linked)`:""}`}
          style="background:${i.value}"
          @click=${()=>t(i.role?`token:color.${i.role}|${i.value}`:i.value)}></button>
      `)}
    </div>
  `:""},Ad=(e,t,s)=>s`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;ne("clip-color",(e,t,s,n)=>{let i=Bf(t),o=i?Vs(t,wo(e))||"#000000":t||"#000000";return n`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${o} @input=${r=>s(r.target.value)} />
      ${i?Ad(Hf(t),()=>s(o),n):n`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>s(r.target.value)} />`}
    </div>
    ${Yf(e,s,n)}
  `});ne("clip-gradient",(e,t,s,n)=>{let i=t||{};return n`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${i.from||"#000000"}
        @input=${o=>s({...i,from:o.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${i.to||"#000000"}
        @input=${o=>s({...i,to:o.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(i.angle??180)}
        @input=${o=>s({...i,angle:Number(o.target.value)})} />
    </div>
  `});ne("clip-pan",(e,t,s,n)=>{let i=t||{scale:1,x:0,y:0};return n`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(i.scale??1)}
        @input=${o=>s({...i,scale:Number(o.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(i.x??0)}
        @input=${o=>s({...i,x:Number(o.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(i.y??0)}
        @input=${o=>s({...i,y:Number(o.target.value)})} />
    </div>
  `});ne("clip-font",(e,t,s,n)=>{let i=Uf(t),o=i?Vs(t,wo(e))||"":t||"";return n`
    ${i?n`<div class="mb-1">${Ad(Wf(t),()=>s(o),n)}</div>`:""}
    <studio-font-picker .value=${o}
      @pick=${r=>s(r.detail.value??r.detail.family)}></studio-font-picker>
  `});ne("clip-weight",(e,t,s,n)=>{let i=Vs(e.fontFamily,wo(e)),o=(i?ga(i)?.variants:null)||Kf,r=Number(t)||400;return n`
    <div class="weight-row">
      ${o.map(c=>n`
        <button class="weight-chip ${r===c?"is-active":""}"
          @click=${()=>s(c)}>${c}</button>
      `)}
    </div>
  `});ne("clip-icon",(e,t,s,n)=>n`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${i=>s(i.target.value)} />
  </div>
`);ne("clip-markup",(e,t,s,n)=>{let i=e.spans,o=Array.isArray(i)&&i.length>0&&!Xs(i),r=!o&&Xs(i)?Na(i):t??"";return n`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${o}
      @input=${c=>s(c.target.value)}></textarea>
    ${o?n`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!o&&Xs(i)?n`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});ne("clip-file",(e,t,s,n)=>{let i=typeof t=="string"?t:"",{thumbUrl:o,onUpload:r,onReplace:c,onRemoveBg:d,onErase:f}=e,m=(e.accept||"image/*").includes("image");return n`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${o?`background-image:url(${o});`:""}>
        ${o?"":n`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${i}
          @input=${v=>s(v.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${e.accept||"image/*"}
              @change=${v=>{let g=v.target.files?.[0];g&&r(g),v.target.value=""}} />
          </label>
          ${i?n`<button class="file-clear-button" @click=${()=>s("")}>Clear</button>`:""}
          ${i&&m?n`
            ${c?n`<button class="file-clear-button" @click=${c}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${d?n`<button class="file-clear-button" @click=${()=>d(i)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${f?n`<button class="file-clear-button" @click=${()=>f(i)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var Pd=new Set(["box.x","box.y","rotation","opacity"]),Gf=new Set(["color","gradient","pan","font","weight","icon"]),Xf=(e,t)=>{let s={name:e.key,label:e.label,type:"text"};return e.help&&(s.help=e.help),e.options&&(s.options=e.options),e.min!=null&&(s.min=e.min),e.max!=null&&(s.max=e.max),e.step!=null&&(s.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...s,cmsType:"clip-markup"}:{...s,type:"textarea",rows:3}:e.type==="boolean"?{...s,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...s,cmsType:"clip-file",accept:e.accept||"image/*"}:Gf.has(e.type)?{...s,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...s,type:e.type}:s},In=(e,t)=>e.filter(s=>!Pd.has(s.key)).map(s=>Xf(s,t)),An=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,Rd=(e,t)=>{if(!e.length)return[];let[s,...n]=e.map(i=>t(i));return s.filter(i=>!Pd.has(i.key)&&i.type!=="file"&&n.every(o=>o.some(r=>r.key===i.key&&r.type===i.type)))},jd=(e,t)=>{let s={};for(let n of t){let i=e.map(o=>o[n.key]);i.every(o=>o===i[0])&&(s[n.key]=i[0])}return s};var Qf=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],Jf=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],Od=({clip:e,on:t})=>{let s=R;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${n=>s.updateClip(e.id,{filters:n.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},Dd=({clip:e,layers:t,on:s})=>{let n=R;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.effects||[],o=e.blend||"normal",r=e.mask||null,c=(t||[]).filter(d=>d.id&&d.id!==e.id&&d.type!=="group"&&d.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${d=>n.updateClip(e.id,{blend:d.target.value})}>
            ${Qf.map(d=>a`<option value=${d.value} ?selected=${d.value===o}>${d.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${d=>{let f=d.target.value;n.updateClip(e.id,{mask:f?{type:r?.type||"alpha",source:f,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${c.map(d=>a`<option value=${d.id} ?selected=${r?.source===d.id}>${d.name||d.type} (${d.id})</option>`)}
          </select>
          ${r?.source?a`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${d=>n.updateClip(e.id,{mask:{...r,type:d.target.value}})}>
                ${Jf.map(d=>a`<option value=${d.value} ?selected=${(r.type||"alpha")===d.value}>${d.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${d=>n.updateClip(e.id,{mask:{...r,invert:d.target.checked}})} /> Invert
              </label>
            </div>`:D}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${i.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${i.map((d,f)=>{let m=Zr(d.id);return us({icon:m?.icon||"sparkles",name:m?.label,unknown:m?"":`Unknown effect: ${d.id}`,onRemove:()=>n.removeFromClipList(e.id,"effects",f),body:m?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(m.params||[]).map(v=>ro(v,d.params?.[v.key],g=>n.patchClipListParams(e.id,"effects",f,{[v.key]:g})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>s.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${As.map(d=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${d.label} @click=${()=>n.addEffect(e.id,d.id)}>
                <lc-icon name=${d.icon||"sparkles"} size="11"></lc-icon> ${d.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var Zf=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],eh=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],Ld=({clip:e})=>{let t=R;if(e.type==="audio"||e.type==="color-bg")return"";let s=e.keyframes||[],n=new Set(s.map(o=>o.prop)),i=Si.filter(o=>!n.has(o.value)&&(o.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${s.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:D}
        ${s.map((o,r)=>{let c=Si.find(d=>d.value===o.prop);return a`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${c?.label||o.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${()=>t.removeKeyframeChannel(e.id,r)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${o.channel.map((d,f)=>a`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.t??0)} step="50" title="Time (ms)"
                      @change=${m=>t.patchKeyframe(e.id,r,f,{t:Number(m.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.value??0)} step=${c?.step||.05} title="Value"
                      @change=${m=>t.patchKeyframe(e.id,r,f,{value:Number(m.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${m=>t.patchKeyframe(e.id,r,f,{easing:m.target.value})}>
                      ${eh.map(m=>a`<option value=${m} ?selected=${(d.easing||"linear")===m}>${m}</option>`)}
                    </select>
                    <button class="anim-remove" title="Remove key" @click=${()=>t.removeKeyframe(e.id,r,f)}><lc-icon name="x" size="10"></lc-icon></button>
                  </div>`)}
                <button class="text-xs px-2 py-1 rounded border border-default self-start flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframe(e.id,r)}>
                  <lc-icon name="plus" size="11"></lc-icon> Add key
                </button>
              </div>
            </div>`})}
        ${i.length?a`
          <div class="flex flex-col gap-1">
            <span class="filter-param-label">Animate a property</span>
            <div class="flex flex-wrap gap-1">
              ${i.map(o=>a`
                <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframeChannel(e.id,o.value)}>
                  <lc-icon name="plus" size="11"></lc-icon> ${o.label}
                </button>`)}
            </div>
          </div>`:D}
      </div>
    `},zd=({clip:e,addAnimOpen:t,on:s})=>{let n=R;if(e.type==="audio")return"";let i=e.animations||[];return a`
      <div class="anim-section">

        ${i.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${i.map((o,r)=>{let c=Xr(o.presetId),d=o.params?.duration??c?.defaultParams.duration??400;return us({icon:c?.icon,name:c?.label,unknown:c?"":`Unknown preset: ${o.presetId}`,onRemove:()=>n.removeFromClipList(e.id,"animations",r),body:c?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${o.range||"in"}
                        @change=${f=>n.patchClipListItem(e.id,"animations",r,{range:f.target.value})}>
                        ${Zf.map(f=>a`<option value=${f.value}>${f.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(d)}
                        @input=${f=>n.patchClipListParams(e.id,"animations",r,{duration:Number(f.target.value)})} />
                    </div>
                  `:null})})}
            </div>
          `}

        <div class="anim-add-wrap flex items-center gap-1">
          <button class="anim-add-trigger" @click=${()=>s.toggleAddAnimation()}>
            <lc-icon name="plus" size="11"></lc-icon> Add animation
          </button>
          <button class="anim-add-trigger" @click=${()=>s.openGallery("presets")}>
            <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
          </button>
          ${t?a`
            <div class="anim-add-menu">
              ${["in","out","ambient"].map(o=>{let r=Es(e.type,o);return r.length?a`
                  <div class="anim-cat-label">${o}</div>
                  ${r.map(c=>a`
                    <button class="anim-cat-item" @click=${()=>{n.addAnimation(e.id,c.id,o),s.toggleAddAnimation()}}>
                      <lc-icon name=${c.icon||"circle"} size="11" class="text-primary"></lc-icon> ${c.label}
                    </button>
                  `)}
                `:""})}
            </div>
          `:""}
        </div>
      </div>
    `};var xo=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),th=new Set(["shape","gif","lottie","scene"]),sh=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],Fd=({clip:e})=>{let t=R;if(!xo.has(e.type))return"";let s=e.box||{},n=s.x??.5,i=s.y??.5,o=e.rotation||0,r=e.opacity!=null?e.opacity:1,c=th.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${sh.map(d=>a`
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
              <input type="number" step="0.01" class="field-input" .value=${String(n)}
                @input=${d=>t.setClipField(e.id,"box.x",d.target.value===""?null:Number(d.target.value))} />
            </label>
            <label class="xy-input">
              <span>Y</span>
              <input type="number" step="0.01" class="field-input" .value=${String(i)}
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
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(s.w??"")}
                  @input=${d=>t.setClipField(e.id,"box.w",d.target.value===""?null:Number(d.target.value))} />
              </label>
              <label class="xy-input">
                <span>H</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(s.h??"")}
                  @input=${d=>t.setClipField(e.id,"box.h",d.target.value===""?null:Number(d.target.value))} />
              </label>
            </div>
          </div>
        `:""}

        <div class="layout-subgroup">
          <div class="layout-sublabel">Rotation</div>
          <div class="rot-row">
            <input type="number" step="1" class="field-input flex-1" .value=${String(o)}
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
    `};var nh=()=>R.takePendingTextFocus(),ih=e=>Fs(e).colors.filter(t=>t.value),oh={effects:"effects",filters:"filters",presets:"animations"},Vd=e=>ua.items.value.find(t=>t.id===e)??null,rh=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),Nd=P({tag:"studio-props-editor",style:!0,props:{clip:l.object(),fields:l.array({defaultValue:[]}),slug:"",thumbs:l.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:l.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=nh();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(i=>i.type==="file");if(t.length===0)return;let s={...this.thumbs},n=!1;for(let i of t){let o=this.clip[i.key],r=`${i.key}:${o}`;if(!o||s[r])continue;let c=await ba(Yt(this.slug,o));c&&(s[r]=c,n=!0)}n&&(this.thumbs=s)},async _onUpload(e,t){if(!t||!this.slug)return;let s=await la(t);R.updateClip(this.clip.id,{[e]:s})},async _runGenerate(e,t,s){if(!s||!this.slug)return;let n=await e.run(rh(Yt(this.slug,s)));typeof n=="string"&&n&&R.updateClip(this.clip.id,{[t]:n})},_formFields(){let e=this.clip,t=i=>Le.value.includes(i),s=Vd("bg-removal"),n=Vd("inpaint");return In(this.fields||[],e).map(i=>i.cmsType==="clip-file"?{...i,thumbUrl:this.thumbs[`${i.name}:${this.clip?.[i.name]}`],onUpload:o=>this._onUpload(i.name,o),...t("library")?{onReplace:()=>Dt("studio.image.replace")}:{},...s?{onRemoveBg:o=>this._runGenerate(s,i.name,o)}:{},...n?{onErase:o=>this._runGenerate(n,i.name,o)}:{}}:i.cmsType==="clip-markup"?{...i,spans:e?.type==="text"?e.spans:null}:i.cmsType?.startsWith("clip-")?{...i,brandKit:this.brandKit,brandColors:ih(this.brandKit),fontFamily:this.clip?.fontFamily}:i)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:s=>R.openInsertBrowser("effects",oh[s]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${Fd(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${Od(e)}${Dd(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${zd(e)}${Ld(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${s=>R.setClipField(this.clip.id,s.detail.name,An(t.find(n=>n.name===s.detail.name),s.detail.value))}>
        </lc-form>
      </div>
    `}});var qd=P({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:l.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:l.object({id:l.string()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(s=>s.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await na({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");se.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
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
    `:a``}});var ah=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],lh=()=>{if(typeof MediaRecorder>"u")return null;for(let e of ah)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},ch=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Bd=P({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:l.array({reactive:!1,defaultValue:[]}),_startAt:l.number({reactive:!1,defaultValue:0}),_tick:l.number({reactive:!1,defaultValue:0}),_recorder:l.object({reactive:!1,defaultValue:null}),_stream:l.object({reactive:!1,defaultValue:null}),_mime:l.string({reactive:!1,defaultValue:""}),_ext:l.string({reactive:!1,defaultValue:""})},events:{close:l.any(),recorded:l.object({blob:l.any(),durationMs:l.number(),ext:l.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=lh();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(i){i instanceof Error&&i.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${i instanceof Error?i.message:i}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let s=this._previewEl();s&&(s.srcObject=t,s.muted=!0,await s.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let n=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);n.ondataavailable=i=>{i.data?.size&&this._chunks.push(i.data)},n.onstop=()=>this._onStopped(),n.start(250),this._recorder=n,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(s=>s.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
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
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${ch(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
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
    `:a``}});var dh=150,Ud=P({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:l.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:l.number({reactive:!1,defaultValue:0})},events:{insert:l.object({snippetId:l.string(),inputs:l.any()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=ct(this.snippetId);this.values=ds(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=ct(this.snippetId);this.values=ds(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),dh)},async _renderPreview(){let e=ct(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await q.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=ct(this.snippetId);return e?a`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?a`<div class="sf-desc">${e.description}</div>`:""}
            ${fe(e.inputs||[],this.values,(t,s)=>this._onChange(t,s))}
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
    `:a``}});var Hd=P({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:l.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:l.array({defaultValue:[]}),_warnings:l.array({defaultValue:[]}),_pending:!1,_seq:l.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},s=await q.loadTemplate(this.templateId).catch(()=>null),n=s?q.templateKind(s.manifest.kind):null,i=n?await q.fillTemplate({templateId:this.templateId,inputs:aa(n,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let o=i?.outputs[this.output]?.pages??[];this._warnings=i?.warnings??[];let r=await Promise.all(o.map((c,d)=>q.templatePreview(this.templateId,{output:this.output,page:d,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,s)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${s+1}`} title=${`Page ${s+1}`}>`:a`<div class="tfs-page tfs-empty">${s+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var Pn=({id:e,icon:t,title:s,badge:n=null,actions:i="",collapsed:o,onToggle:r,onClose:c=null,body:d})=>a`
  <section class="insp-panel ${o?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${o?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${s}</span>
      ${n!=null&&n>0?a`<span class="insp-panel-badge">${n}</span>`:""}
      <div class="insp-panel-actions" @click=${f=>f.stopPropagation()}>${i}</div>
      ${c?a`
        <button class="insp-panel-close" title="Close panel" @click=${f=>{f.stopPropagation(),c()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${o?"":a`<div class="insp-panel-body">${d}</div>`}
  </section>
`,Wd=({context:e="",items:t})=>a`
  <div class="insp-topbar">
    <span class="insp-topbar-title">Inspector</span>
    ${e?a`<span class="insp-topbar-context">${e}</span>`:""}
    <div class="insp-topbar-spacer"></div>
    <button class="insp-topbar-btn" title="Panels"
      @click=${s=>s.currentTarget.nextElementSibling?.toggle(s.currentTarget)}>
      <lc-icon name="sliders-horizontal" size="14"></lc-icon>
    </button>
    <lc-dropdown position="bottom-right" .items=${t}></lc-dropdown>
  </div>
`;var Kd=(e,{timeline:t})=>{let s=R,n=(t?.layers||[]).filter(i=>i.parentId===e.id).length;return a`
    <div class="flex flex-col gap-2">
      <label class="text-[10px] uppercase tracking-wider text-muted font-semibold">Group name</label>
      <lc-input type="text" size="sm" fullWidth placeholder="Group"
        .value=${e.name||""}
        @input=${i=>s.updateClip(e.id,{name:(i.detail.value||"").trim()||null})}></lc-input>
      <div class="text-[11px] text-muted">${n} child${n===1?"":"ren"} · click an item in the layer list (or double-click on canvas) to edit individually.</div>
      <label class="flex items-center gap-1.5 mt-2 text-xs text-muted cursor-pointer">
        <input type="checkbox" .checked=${!!e.hidden}
          @change=${i=>s.updateClip(e.id,{hidden:i.target.checked})} />
        Hide group (cascades to all children)
      </label>
    </div>
  `},Yd=(e,{clip:t,slug:s,timeline:n})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${s}></studio-captions-panel>`;let i=t?.type?ue[t.type]:null,o=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${i?.fields||[]} .layers=${n?.layers||[]} .slug=${s} section=${o}></studio-props-editor>`};var uh=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,ph=({w:e,h:t})=>{let s=e>=t?34:Math.round(34*e/t),n=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${s}px;height:${n}px;"></div>`},Gd=({project:e,meta:t,timeline:s})=>{let n=R;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let i=e?.kind||"video",o=i==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let c=String(r.detail.value||"").trim();c&&c!==e?.name&&n.renameProject(c)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${_a(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>n.patchMeta({width:r.w,height:r.h})}>
          ${ph(r)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" .value=${t.width}
        @change=${r=>{let c=Math.max(16,Math.round(Number(r.detail.value)||0));c&&n.patchMeta({width:c})}}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" unit="px" .value=${t.height}
        @change=${r=>{let c=Math.max(16,Math.round(Number(r.detail.value)||0));c&&n.patchMeta({height:c})}}></lc-number-input>
    </div>
    ${o?a`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${!1} min="1" max="60" step="1" .value=${t.fps}
          @change=${r=>{let c=Math.min(60,Math.max(1,Math.round(Number(r.detail.value)||0)));c&&n.patchMeta({fps:c})}}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${!1} min="1" step="0.1" unit="s" .value=${Math.round(t.duration/100)/10}
          @change=${r=>{let c=Number(r.detail.value);Number.isFinite(c)&&c>=1&&n.patchMeta({duration:Math.round(c*1e3)})}}></lc-number-input>
        <lc-button ghost size="sm" icon="fold-horizontal" tooltip="Trim duration to the end of the last media clip" @click=${()=>n.fitToContent()}>Fit</lc-button>
      </div>
    `:""}
    <div class="insp-row">
      <span class="insp-row-label">Background</span>
      <lc-color-picker .value=${t.background||"#0a0a0a"}
        @change=${r=>n.patchMeta({background:r.detail.value})}></lc-color-picker>
    </div>
    ${o?a`
      <div class="insp-row">
        <span class="insp-row-label">Cover</span>
        <span class="text-xs ${e?.coverMs!=null?"text-default":"text-muted"} flex-1">
          ${e?.coverMs!=null?`at ${uh(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>n.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${i==="carousel"?a`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${Ta(s)?a`
          <lc-button border size="xs" @click=${()=>n.togglePlay()}>
            <lc-icon name=${n.playing?"pause":"play"} size="12"></lc-icon> ${n.playing?"Pause":"Play"}
          </lc-button>
          ${Ca(s)?"":a`<lc-button border size="xs" @click=${()=>n.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:Ea(s)?a`
          <lc-button border size="xs" @click=${()=>n.addSlideMotion()}><lc-icon name="scan-search" size="12"></lc-icon> Add motion</lc-button>
        `:a`<span class="text-xs text-muted">Add a photo to animate the slide.</span>`}
      </div>
      <div class="insp-row" style="align-items:flex-start">
        <span class="insp-row-label">Recurring</span>
        <div class="flex flex-1 flex-col gap-2">
          <label class="flex items-center justify-between gap-2 text-xs text-default">Title reminder
            <lc-switch ?checked=${e?.elementToggles?.["title-reminder"]!==!1}
              @change=${r=>n.toggleElement("title-reminder",!!r.target.checked)}></lc-switch></label>
          <label class="flex items-center justify-between gap-2 text-xs text-default">Branding (@handle)
            <lc-switch ?checked=${e?.elementToggles?.branding!==!1}
              @change=${r=>n.toggleElement("branding",!!r.target.checked)}></lc-switch></label>
        </div>
      </div>
    `:""}
  `},Xd=({project:e})=>{let t=R,s=ka(e?.objective),n=t.objectiveChecklist();return a`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!s} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${$a.map(i=>a`
        <lc-tag size="sm" clickable ?selected=${s?.id===i.id} title=${i.description} @click=${()=>t.setObjective(i.id)}>
          <lc-icon name=${i.icon} size="12"></lc-icon> ${i.label}
        </lc-tag>
      `)}
    </div>
    ${s?a`
      <div class="obj-desc">${s.description}</div>
      <ul class="obj-tips">
        ${s.tips.map(i=>a`<li>${i}</li>`)}
      </ul>
      <div class="obj-checklist">
        ${n.map(i=>a`
          <div class="obj-check ${i.done?"is-done":""}">
            <lc-icon name=${i.done?"circle-check":"circle"} size="14"></lc-icon>
            <span>${i.label}</span>
          </div>
        `)}
      </div>
    `:a`<div class="text-xs text-muted">Pick what this content is optimized for.</div>`}
  `},Qd=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>R.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,Jd=({caption:e,perSlideCaptions:t,slideCaptions:s,activePage:n,pageCount:i})=>{let o=R,r=t?s[n]||"":e;return a`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${t?`Slide ${n+1} of ${i}`:"Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${t}
          @change=${c=>o.togglePerSlideCaptions(!!c.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${()=>o.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${t?`Caption for slide ${n+1}\u2026`:"One caption for the whole post\u2026"}
      .value=${r}
      @input=${c=>o.setActiveCaption(c.detail.value)}></lc-textarea>
    ${t?a`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>`:""}
  `};var mh=["opacity","box.x","box.y","rotation"],fh=["$n","$page","$pages","$rest","$total"],ko=e=>e.label||we(e),Rn=e=>e.variables.filter(t=>t.type==="list"),_o=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",So=e=>{let t=String(e??"").split("&").map(s=>s.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},hh=e=>navigator.clipboard?.writeText(e).catch(()=>{}),$o=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>hh(`{${e}}`)}>{${e}}</lc-tag>`,gh=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>$o(we(t)))}
    ${fh.map($o)}
  </div>
  ${Rn(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${we(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(s=>$o(we(s)))}</div>
    </div>
  `)}
`,Zd=(e,{template:t,timeline:s})=>{let n=t?q.templateKind(t.kind):null;if(!n)return[];let i=ui(n),r=((e.parentId?s?.layers.find(m=>m.id===e.parentId):null)??e).repeat,c=r?.over?{as:r.as||"item",list:i.get(r.over.split(".")[0])??null}:null,d=Object.values(e.bind??{}).flatMap(m=>Rs(typeof m=="string"?m:m.path??"")?.path.split("||").map(v=>v.trim())??[]),f=e.type==="text"?[...et(e.text),...(e.spans??[]).flatMap(m=>et(m.text))]:[];return[...new Set([...lt(e.showIf),...d,...f])].filter(m=>!pi(i,m,c))},eu=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",tu=({template:e})=>{if(!e)return"";let t=R,s=Rn(e),n=e.outputs.find(i=>i.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${n?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${i=>t.setTemplatePreview(i.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${s.length?fe(s.map(i=>({key:we(i),label:`${ko(i)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(i,o)=>t.setTemplateLength(i,Number(o))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${gh(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},su=({template:e,timeline:t})=>{if(!e||!t)return"";let s=R,n=t,i={over:n.repeat?.over??"",per:n.repeat?.per??1,balance:n.repeat?.balance!==!1,showIf:_o(n.showIf)},o=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...Rn(e).map(r=>({label:ko(r),value:we(r)}))]},...i.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return fe(o,i,(r,c)=>{if(r==="showIf")return s.patchPageTemplate({showIf:So(c)});let d={...i,[r]:c};s.patchPageTemplate({repeat:d.over?{over:d.over,per:Math.max(1,Math.floor(Number(d.per)||1)),balance:!!d.balance}:null})})},bh=e=>{let t=ue[e.type]?.fields??[];return[...t.map(n=>n.key),...mh].filter((n,i,o)=>o.indexOf(n)===i&&n!=="start"&&n!=="duration").map(n=>({label:t.find(i=>i.key===n)?.label??n,value:n}))},nu=e=>{let{clip:t}=e;if(!e.template||!t)return"";let s=R,n=t.bind??{},i=Object.entries(n).map(([r,c])=>({prop:r,from:typeof c=="string"?c:c.path??""})),o=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:bh(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${fe(o,{showIf:_o(t.showIf),bind:i},(r,c)=>{if(r==="showIf")return s.updateClip(t.id,{showIf:So(c)??void 0});let d=Object.fromEntries((c??[]).filter(f=>f.prop&&f.from).map(f=>{let m=n[f.prop];return[f.prop,m&&typeof m=="object"?{...m,path:f.from}:f.from]}));s.updateClip(t.id,{bind:Object.keys(d).length?d:void 0})},{addLabel:"Add a bind"})}
    ${eu(Zd(t,e))}
  `},iu=(e,t)=>{if(!t.template)return"";let s=R,n=e.repeat,i=n?.place?.step??{},o={over:n?.over??"",as:n?.as??"",max:n?.max??"",columns:n?.place?.columns??"",stepX:i.x??0,stepY:i.y??0,showIf:_o(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...Rn(t.template).map(c=>({label:ko(c),value:we(c)}))]},...o.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${fe(r,o,async(c,d)=>{if(c==="showIf")return s.updateClip(e.id,{showIf:So(d)??void 0});if(c==="keep")return s.updateClip(e.id,{keep:d?!0:void 0});let f={...o,[c]:d},m=g=>g===""||g==null?void 0:Math.max(0,Math.floor(Number(g)||0)),v=f.over?{over:String(f.over),...f.as?{as:String(f.as)}:{},...m(f.max)!==void 0?{max:m(f.max)}:{},place:{step:{x:Number(f.stepX)||0,y:Number(f.stepY)||0},...m(f.columns)?{columns:m(f.columns)}:{}}}:void 0;await s.updateClip(e.id,{repeat:v}),v&&!n&&await s.fitRepeatStep(e.id)})}
    ${n?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>s.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${eu(Zd(e,t))}
  `},ou=({project:e})=>{if(!e?.templateId)return"";let t=R,s=e.templateKind?q.templateKind(e.templateKind):null;return s?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${s.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var jn=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&xo.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],yh=(e,t)=>e==="template"?tu(t):e==="instance"?ou(t):e==="page"?su(t):e==="data"?nu(t):e==="repeat"?t.selectedClip?iu(t.selectedClip,t):"":e==="project"?Gd(t):e==="objective"?Xd(t):e==="scene-filters"?Qd(t):e==="caption"?Jd(t):Yd(e,t),On=(e,t)=>{let s=R;return jn.filter(n=>n.scope===e&&!s.isPanelClosed(n.id)&&(!n.applies||n.applies(t))).map(n=>{let i=s.isPanelCollapsed(n);return Pn({id:n.id,icon:n.icon,title:n.title,badge:n.badge?n.badge(t):null,collapsed:i,onToggle:()=>s.togglePanel(n),onClose:()=>s.togglePanelClosed(n.id),body:i?"":yh(n.id,t)})})},ru=e=>{let t=R,s=i=>({label:i.title,icon:i.icon,checked:!t.isPanelClosed(i.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(i.id)}),n=[];return e.selectedClips.length>1?n.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?n.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...jn.filter(i=>i.scope==="group"&&(!i.applies||i.applies(e))).map(s)):e.clip&&n.push({header:"Selection"},...jn.filter(i=>i.scope==="element"&&(!i.applies||i.applies(e))).map(s)),n.push({header:"Project"},...jn.filter(i=>i.scope==="project"&&(!i.applies||i.applies(e))).map(s)),n},au=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?ue[e.clip.type]?.label||e.clip.type:e.project?.name||""},vh=e=>{let t=R,s=e.selectedClips.filter(r=>r.type!=="group"),n=Rd(s,r=>ue[r.type]?.fields||[]);if(!n.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let i=In(n,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),o=s.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${i} .data=${jd(s,n)}
        @field-change=${r=>t.updateClips(o,{[r.detail.name]:An(i.find(c=>c.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},lu=e=>{let t=R,s=e.selectedClip;if(s?.type==="group")return a`${Pn({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(s.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(s.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Kd(s,e)})}${On("group",e)}`;if(e.selectedClips.length>1)return Pn({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:vh(e)});let n=e.clip;if(!n)return"";let i=ue[n.type],o=(n.type==="video"||n.type==="audio")&&!!n.src;return a`
    <div class="insp-selection-strip">
      <lc-icon name=${i?.icon||"circle"} size="13" class="text-primary"></lc-icon>
      <span class="insp-selection-type">${i?.label||n.type}</span>
      <div class="insp-selection-actions">
        ${o?a`
          <button class="icon-button" title="Generate captions from the transcript" ?disabled=${e.captionsBusy}
            @click=${()=>t.generateCaptions(n)}>
            <lc-icon name=${e.captionsBusy?"loader":"captions"} size="12"></lc-icon>
          </button>
        `:""}
        ${n.type==="video"&&n.src?a`
          <button class="icon-button" title="Detach audio (extract to library + aligned track)" ?disabled=${e.detachingAudio}
            @click=${()=>t.detachAudio(n)}>
            <lc-icon name=${e.detachingAudio?"loader":"audio-lines"} size="12"></lc-icon>
          </button>
        `:""}
        ${n.parentId?a`
          <button class="icon-button" title="Remove from group" @click=${()=>t.removeFromGroup(n.id)}>
            <lc-icon name="folder-minus" size="12"></lc-icon>
          </button>
        `:""}
        <button class="icon-button danger" title="Delete clip" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      </div>
    </div>
    ${On("element",e)}
  `};var wh=80,cu=P({tag:"studio-inspector",style:!0,props:{activeSlug:l.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:l.object({defaultValue:null,sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),selectedClips:l.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:l.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:l.boolean({defaultValue:!1,sync:"studioDoc"}),caption:l.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:l.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:l.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:l.array({defaultValue:[],sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:l.object({defaultValue:{},sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:l.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},wh)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:R.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${Wd({context:au(t),items:ru(t)})}
            ${lu(t)}
            ${On("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var du=P({tag:"studio-template-swap-modal",style:!0,mixins:[Sn({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:l.object({attribute:!1,defaultValue:null}),selectedId:"",values:l.object({attribute:!1,defaultValue:{}}),entries:l.array({defaultValue:[]}),applying:!1},events:{close:l.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await q.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?q.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],s=await q.templateData(e.id,this.values),n=await q.brandKit(),i=[];for(let o of this.entries){let c=(await q.fillTemplate({templateId:o.id,data:s,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];c&&i.push({id:o.id,scene:c,options:{format:"webp",quality:.8,scale:240/c.meta.width,fs:be(),brand:n}})}return{key:JSON.stringify([t,this.values,this.entries.map(o=>`${o.id}:${o.updatedAt??""}`)]),items:i}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await se.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await q.changeTemplate(this.slug,this.selectedId):await q.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return a``;let t=this.project.templateId;return a`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="layout-template" size="16"></lc-icon>
          ${e.name} template
          ${this.previewsPending?a`<span class="ts-rendering">drawing…</span>`:""}
        </div>
        <div class="ts-grid ${e.manage?.change?"is-managed":""}">
          <div class="ts-cards">
            ${this.entries.map(s=>a`
              <lc-tile size="fill" aspect="4/5" interactive data-template-card=${s.id}
                ?selected=${s.id===this.selectedId} src=${this.previews[s.id]||""} icon=${this.previews[s.id]?"":"layout-template"}
                label=${s.name} meta=${s.id===t?"Current":s.edited?"Edited":""}
                @select=${()=>{this.selectedId=s.id}}></lc-tile>
            `)}
          </div>
          ${e.manage?.change?"":a`
            <div class="ts-form">
              ${fe(e.variables,this.values,(s,n)=>this._onChange(s,n))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var Dn=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],xh={video:"Reel",carousel:"Carousel",image:"Image"},$h=["coverTitle","title","headline","heading","placeName","hook","quote"],uu=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",kh=e=>Le.value.includes(e),mu=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},Mo=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),_h=e=>mu(e)?"Story":xh[e.creates||""]||"Building block",Sh=e=>{let t=$h.map(s=>e.sample?.[s]).find(s=>typeof s=="string"&&s.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},pu=(e,t,s)=>e==="reels"?s.creates==="video":e==="carousels"?s.creates==="carousel":e==="stories"?mu(s):e==="series"?Mo(s):e==="yours"?t.source==="workspace":!0,fu=P({tag:"studio-templates-view",style:!0,mixins:[Ot({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:l.array({defaultValue:[]}),defaults:l.object({attribute:!1,defaultValue:{}}),thumbs:l.object({attribute:!1,defaultValue:{}}),filter:"",tab:l.string({defaultValue:"all",enum:Dn.map(e=>e.id)}),creates:l.array({defaultValue:[]}),myLook:!0,usage:l.object({attribute:!1,defaultValue:{}}),using:l.object({attribute:!1,defaultValue:null}),creating:l.object({attribute:!1,defaultValue:null}),busy:!1,_pending:l.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await _t()).ready)return;this.filter=uu(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(Ie(Ls,e)),this.$own(Le.subscribe(e));let t=q.social();if(t){let s=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",s)),this.$own(t.$state.subscribe("scope",s)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=uu(this.uri))},async _load(){this.entries=await q.templateEntries();let e={};for(let t of q.templateKinds())e[t.id]=await q.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=q.social();if(!e)return;let t=e.scopedPosts(),s=e.kpis(t).avgViews,n=e.buildCuts(t),i={};for(let o of n.byTemplate)i[String(o.key)]={n:o.n,ratio:s&&o.avgViews?Math.round(o.avgViews/s*10)/10:null};this.usage=i},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,s=await q.templatePreview(e,{width:360,brand:t});s&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:s})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return ge(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=q.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:js(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await q.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await q.customizeTemplate(e.id);t.outputs[0]&&await ge(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let s=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>q.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let n=await se.prompt("Rename template",{value:t.name});n?.trim()&&await q.renameTemplate(t.id,n.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>q.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await se.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await q.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await se.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await q.deleteTemplate(t.id)}}];Re(e,{items:s,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=q.templateKinds(),t=this.filter&&e.some(s=>s.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await q.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await ge(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=q.templateKind(e.kind);return!!t&&Mo(t)&&kh("series")},_usageLine(e,t){let s=this.usage[e.id];return[_h(t),s?.n?`used ${s.n} ${s.n===1?"time":"times"}`:"",s?.ratio?`${s.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let s=Sh(t),n=this.thumbs[e.id]||"",i=this.defaults[t.id]===e.id;return a`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${n} alt=${e.name} .scrim=${!!s}
          @click=${()=>this._use(e)}>
          ${n?"":a`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${Mo(t)?a`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
          ${i?a`<lc-tag slot="top" size="sm" variant="primary">Default</lc-tag>`:""}
          ${s?a`<strong slot="bottom" class="tv-card-sample">${s}</strong>`:""}
          <div class="tv-card-body">
            <div class="tv-card-text">
              <span class="tv-card-name">${e.name}</span>
              <span class="tv-card-meta">${e.name===t.name?this._usageLine(e,t):`${t.name}. ${this._usageLine(e,t)}`}</span>
            </div>
            <div class="tv-card-actions">
              ${this._canStartSeries(e)?a`<lc-button size="xs" iconOnly icon="repeat" tooltip="Start a series" data-template-series=${e.id}
                @click=${o=>{o.stopPropagation(),this._startSeries(e)}}></lc-button>`:""}
              <lc-button size="xs" iconOnly icon="pencil" tooltip="Edit" data-template-edit=${e.id}
                @click=${o=>{o.stopPropagation(),this._edit(e)}}></lc-button>
              <lc-button size="xs" iconOnly icon="ellipsis-vertical" tooltip="More" data-template-menu=${e.id}
                @click=${o=>this._menu(o,e)}></lc-button>
            </div>
          </div>
        </lc-media-card>
      </div>
    `},_pairs(){let e=new Map(q.templateKinds().map(s=>[s.id,s])),t=Array.isArray(this.creates)&&this.creates.length?this.creates:null;return this.entries.filter(s=>!this.filter||s.kind===this.filter).map(s=>({entry:s,kind:e.get(s.kind)})).filter(s=>{if(!s.kind)return!1;if(!t)return!0;let n=s.kind.creates;return!!n&&t.includes(n)}).map(s=>s)},_renderUse(){let e=this.using;if(!e)return"";let t=q.templateKind(e.entry.kind);if(!t)return"";let s=t.variables.filter(o=>!o.advanced),n=t.variables.filter(o=>o.advanced),i=(o,r)=>{this.using={...e,values:{...e.values,[o]:r}}};return a`
      <lc-modal size="lg" open @modal-close=${()=>{this.using=null}}>
        <div slot="header" class="text-sm font-semibold">New from ${e.entry.name}</div>
        <div class="tv-use">
          ${fe([{key:"name",label:"Project name",type:"text",required:!0}],{name:e.name},(o,r)=>{this.using={...e,name:String(r??"")}})}
          ${fe(s,e.values,i)}
          ${n.length?a`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${fe(n,e.values,i)}
            </details>
          `:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.using=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy||!e.name.trim()} @click=${()=>this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `},_renderNew(){let e=this.creating;if(!e)return"";let s=[{key:"kind",label:"Kind",type:"select",options:q.templateKinds().map(n=>({label:n.name,value:n.id}))},{key:"name",label:"Name",type:"text",required:!0}];return a`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${fe(s,e,(n,i)=>{this.creating={...e,[n]:String(i??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=q.templateKinds(),t=this._pairs(),s=t.filter(({entry:r,kind:c})=>pu(this.tab,r,c)),n=this.filter?e.find(r=>r.id===this.filter):null,i=Math.max(0,Dn.findIndex(r=>r.id===this.tab)),o=!(Array.isArray(this.creates)&&this.creates.length===1);return a`
      <div class="tv-root">
        <header class="tv-head">
          ${o?a`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${i}
              @tab-change=${r=>{this.tab=Dn[r.detail]?.id??"all"}}>
              ${Dn.map(r=>a`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:c,kind:d})=>pu(r.id,c,d)).length}</span></button>`)}
              <div slot="panel"></div>
            </lc-tabs>
          `:a`<span class="tv-note">${this.creates[0]==="video"?"Reels":this.creates[0]==="carousel"?"Carousels":"Templates"}</span>`}
          <div class="tv-head-actions">
            <lc-switch size="sm" label="My look" ?checked=${this.myLook} data-my-look
              @change=${r=>this._setMyLook(r.detail.checked)}></lc-switch>
            <lc-button size="sm" primary icon="plus" ?disabled=${!e.length} @click=${()=>this._startNew()}>New template</lc-button>
          </div>
        </header>
        ${n?a`
          <div class="tv-filter">
            <lc-tag clickable selected data-kind-filter @click=${()=>{this.filter=""}}>${n.name} <lc-icon name="x" size="12"></lc-icon></lc-tag>
            ${n.description?a`<span class="tv-note">${n.description}</span>`:""}
          </div>
        `:""}
        ${o&&this.tab==="series"?a`<p class="tv-note">Series templates take a list or a data source and fill themselves.</p>`:""}
        ${e.length?s.length?a`<div class="tv-cards">${s.map(({entry:r,kind:c})=>this._renderCard(r,c))}</div>`:a`<lc-empty-state icon="layout-template" description=${this.tab==="yours"?"Templates you make or edit show here.":"No templates here yet."}></lc-empty-state>`:a`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `}});var hu=e=>de({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var To=(e,t=12)=>{let s=Math.max(0,Number(e)||0),n=Math.max(1,Math.floor(t));return Array.from({length:n},(i,o)=>Math.round((o+.5)*s/n))},gu=(e,t,s=12)=>{let n=Math.max(1,Number(t)||0),i=Math.max(1,Math.floor(s)),o=Math.max(0,Number(e)||0);return Math.min(i-1,Math.max(0,Math.floor(o/n*i)))};var Mh=12,Th=4,bu=1500,ht=new Map,Co=0,yu=[],Ch=()=>new Promise(e=>{let t=()=>{Co++,e(void 0)};Co<Th?t():yu.push(t)}),Eh=()=>{Co--,yu.shift()?.()},vu=(e,t)=>Promise.race([e,new Promise((s,n)=>setTimeout(()=>n(new Error("filmstrip: first frame over budget")),t))]),Eo=(e,t,s)=>{let n=36/Math.max(1,s),i=document.createElement("canvas");return i.width=Math.max(1,Math.round(t*n)),i.height=36,i.getContext("2d")?.drawImage(e,0,0,i.width,i.height),i},Ih=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-W4D7XG5N.js"),s=await t(e);if(!s)return null;try{let n=Math.round(s.duration*1e3),i=To(n),o=await vu(s.frameAt("filmstrip",i[0]),bu);if(!o)return null;let r=s.width||o.width,c=s.height||o.height,d=[Eo(o,r,c)];for(let f of i.slice(1)){let m=await s.frameAt("filmstrip",f);d.push(Eo(m||o,r,c))}return{frames:d,durationMs:n,width:d[0].width,height:36}}finally{s.dispose()}},Ah=async e=>{let{createVideoSource:t,awaitFrameAt:s,disposeVideoSource:n}=await import("./video-sources-L4V2FL3K.js"),i=await vu(t(e),bu);try{let o=Math.round((i.duration||0)*1e3),r=[];for(let c of To(o))await s(i,c),r.push(Eo(i.videoEl,i.width,i.height));return{frames:r,durationMs:o,width:r[0]?.width||0,height:36}}finally{n(i)}},Ph=async(e,t,s)=>{let n=await e?.readFileAsBlob?.(Yt(t,s));if(!n)return null;await Ch();try{return await Ih(n)??await Ah(n)}catch(i){return console.warn("[studio] filmstrip unavailable:",i instanceof Error?i.message:i),null}finally{Eh()}},wu=(e,t,s)=>{let n=`${t}:${s}`,i=ht.get(n);if(i)return ht.delete(n),ht.set(n,i),i;let o=Ph(e,t,s);for(ht.set(n,o);ht.size>Mh;){let r=ht.keys().next().value;if(r===void 0)break;ht.delete(r)}return o};var xu=P({tag:"studio-tl-filmstrip",mixins:[hu("_draw"),yd("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:l.boolean({reactive:!1,defaultValue:!1}),_strip:l.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=be();if(!e)return;this._strip||(this._strip=await wu(e,this.slug,this.src));let t=this._strip,s=this.querySelector("canvas");if(!t||!t.frames.length||!s||!s.clientWidth)return;let n=s.clientWidth,i=s.clientHeight||t.height;s.width=n,s.height=i;let o=s.getContext("2d");if(!o)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*i)),c=this.spanMs||t.durationMs||1;for(let d=0;d<n;d+=r){let f=(this.inMs||0)+(d+r/2)/n*c,m=t.frames[gu(f,t.durationMs,t.frames.length)];m&&o.drawImage(m,d,0,r,i)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var Io=[{id:"text",label:"Text",icon:ue.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:ue.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:ue.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:ue["color-bg"]?.icon||"square",types:["color-bg"]}],Rh=e=>Io.find(t=>t.types.includes(e))?.id||"overlay",jh=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,Oh=e=>{let t=[...e].sort((n,i)=>n.startMs-i.startMs),s=[];for(let n of t){let i=s.findIndex(o=>o<=n.startMs);i===-1&&(i=s.length,s.push(0)),n.subRow=i,s[i]=n.startMs+n.durationMs}return{items:t,subRowCount:Math.max(1,s.length)}},$u=e=>{let t=e?.layers||[],s=Object.fromEntries(Io.map(i=>[i.id,[]]));for(let i of t){if(i.parentId)continue;if(i.type==="group"){let r=Ts(e,i.id);s.scenes.push({clip:i,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let o=Rh(i.type);s[o].push({clip:i,startMs:Number(i.start)||0,durationMs:jh(i),subRow:0})}let n=[];for(let i of Io){let o=s[i.id];if(!o.length)continue;let r=Oh(o);n.push({id:i.id,label:i.label,icon:i.icon,items:r.items,subRowCount:r.subRowCount})}return n},ku=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),_u=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var fs=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],Dh=2e3,zn=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let s=Math.floor(t/6e4),n=Math.round(t%6e4/1e3);return`${s}:${String(n).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},Su=({durationMs:e,msPerPx:t,minLabelPx:s=56})=>{let n=Math.max(Number(t)||0,.001),i=Math.max(0,Number(e)||0),o=fs.findIndex(f=>f.major/n>=s);for(o<0&&(o=fs.length-1);o<fs.length-1&&i/fs[o].minor>Dh;)o++;let r=fs[o],c=[],d=[];for(let f=0;f<=i;f+=r.minor){let m=f/n;f%r.major===0?c.push({ms:f,px:m,label:zn(f)}):d.push({ms:f,px:m})}return{step:r.major,minorStep:r.minor,major:c,minor:d}};var Mu=({getTimeline:e,getRows:t,getSelectedIds:s,getRowsEl:n,getMode:i,getMsPerPx:o,$requestUpdate:r,setCursor:c,getPlayheadMs:d,onSnapGuide:f})=>{let m=()=>i?.()==="tracks",v=()=>o?.()??Ws,g=null,$=null,T=null,S=k=>{k!==T&&(T=k,f?.(k))},M=k=>{let I=e(),j=new Set([0]);I?.meta?.duration&&j.add(I.meta.duration);let L=d?.();typeof L=="number"&&Number.isFinite(L)&&j.add(L);for(let N of I?.layers||[]){if(!N||k.has(N.id)||N.type==="group"||N.hidden)continue;let B=N.start||0,W=N.type==="audio"?Math.max(0,(N.out??0)-(N.in??0)):N.duration||0;j.add(B),W&&j.add(B+W)}return[...j]},p=k=>{if(!g?.snapEdges)return null;let I=null;for(let j of k)for(let L of g.snapEdges){let N=Math.abs(L-j);N<=10*v()&&(!I||N<I.dist)&&(I={dist:N,edge:L,shift:L-j})}return I};return{beginDrag:(k,I,j)=>{if(k.button!==0)return;if(k.preventDefault(),k.stopPropagation(),ke(e()?.layers||[],I)){R.selectClip(I.id,k.shiftKey||k.metaKey||k.ctrlKey?"toggle":"set");return}let L=j;if(L==="pending"&&I.type!=="group"){let H=k.currentTarget.getBoundingClientRect(),C=k.clientX-H.left;C<Mt?L="resize-left":C>H.width-Mt&&(L="resize-right")}let B=t().findIndex(H=>H.layer.id===I.id);if(g={type:L,clipId:I.id,clipType:I.type,startX:k.clientX,startY:k.clientY,origStart:I.start,origDuration:I.duration,sourceDisplayIdx:B,targetDisplayIdx:B,moved:!1,modKey:k.shiftKey||k.metaKey||k.ctrlKey,batchOpen:!1},I.type==="group"){let C=(e()?.layers||[]).filter(z=>z.parentId===I.id);g.origChildStarts=Object.fromEntries(C.map(z=>[z.id,Number(z.start)||0]))}let W=new Set([I.id]);if(g.origChildStarts)for(let H of Object.keys(g.origChildStarts))W.add(H);g.snapEdges=M(W),L==="vertical-locked"&&(c("grabbing"),R.beginUndoBatch("Reorder layer"),g.batchOpen=!0,r())},beginMarquee:k=>{if(k.button!==0)return;let j=k.target?.classList;if(!j?.contains?.("tl-strip-col")&&!j?.contains?.("tl-rows"))return;let L=n();if(!L)return;let N=L.getBoundingClientRect();k.preventDefault(),$={startX:k.clientX-N.left,startY:k.clientY-N.top,endX:k.clientX-N.left,endY:k.clientY-N.top,modKey:k.shiftKey||k.metaKey||k.ctrlKey,moved:!1},r()},onMove:k=>{let I=R;if($){let W=n();if(!W)return;let H=W.getBoundingClientRect();$={...$,endX:k.clientX-H.left,endY:k.clientY-H.top,moved:!0},r();return}if(!g)return;let j=k.clientX-g.startX,L=k.clientY-g.startY;if(!g.moved){if(Math.abs(j)<bi&&Math.abs(L)<bi)return;if(g.moved=!0,g.type==="pending"){m()||Math.abs(j)>=Math.abs(L)?g.type="horizontal":(g.type="vertical",c("grabbing"));let W=g.type==="horizontal"?"Time-shift clip":"Reorder layer";I.beginUndoBatch(W),g.batchOpen=!0,r()}else!g.batchOpen&&(g.type==="resize-left"||g.type==="resize-right")&&(I.beginUndoBatch("Resize clip"),g.batchOpen=!0)}let N=j*v(),B=Ks(N);if(g.type==="horizontal"){if(g.clipType==="group"&&g.origChildStarts){let F=Math.min(...Object.values(g.origChildStarts)),Y=Math.max(B,-F);I.timeShiftGroupSet(g.clipId,Y,g.origChildStarts);return}let W=g.origStart+N,H=g.origDuration||0,C=p([W,W+H]),z=Math.max(0,C?W+C.shift:g.origStart+B);S(C?C.edge:null),I.updateClip(g.clipId,{start:z});return}if(g.type==="resize-right"){let W=g.origStart+g.origDuration+N,H=p([W]),C=H?H.edge:g.origStart+g.origDuration+B;S(H?H.edge:null),I.updateClip(g.clipId,{duration:Math.max(100,C-g.origStart)});return}if(g.type==="resize-left"){let W=g.origStart+N,H=p([W]),C=Math.max(0,H?H.edge:g.origStart+B);S(H?H.edge:null);let z=C-g.origStart,F=Math.max(100,g.origDuration-z);I.updateClip(g.clipId,{start:C,duration:F});return}if(g.type==="vertical"||g.type==="vertical-locked"){let W=n();if(!W)return;let H=W.getBoundingClientRect(),C=t(),z=k.clientY-H.top,F=Math.max(0,Math.min(C.length,Math.round(z/ut)));F!==g.targetDisplayIdx&&(g.targetDisplayIdx=F,r())}},onUp:()=>{let k=R;if($){let j=$;if($=null,!j.moved){j.modKey||k.selectClips([],"set"),r();return}let L=La(j,t(),v());k.selectClips(L,j.modKey?"append":"set"),r();return}if(!g)return;let I=g;if(g=null,S(null),c(""),!I.moved){I.batchOpen&&k.commitUndoBatch(),k.selectClip(I.clipId,I.modKey?"toggle":"set"),r();return}if(I.type==="vertical"||I.type==="vertical-locked"){let j=e()?.layers||[],L=t(),N=s(),B=N.includes(I.clipId)&&N.length>1?N.slice():[I.clipId],W=En(I.clipId,j);for(let C of B)W.add(C);let H=ms({rows:L,displayIdx:I.targetDisplayIdx,allLayers:j,sourceSet:W});W.size>1?k.moveLayers([...W],H):k.moveLayer(I.clipId,H)}I.batchOpen&&k.commitUndoBatch(),r()},cancel:()=>{g=null,$=null,S(null),c("")},dragInfo:()=>g,marqueeState:()=>$,marqueeRect:()=>{if(!$?.moved)return null;let k=Math.min($.startX,$.endX),I=Math.min($.startY,$.endY),j=Math.abs($.endX-$.startX),L=Math.abs($.endY-$.startY);return{x:k,y:I,w:j,h:L}}}};var Lh={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},Tu={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},Cu=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,Eu=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${s=>t.commitRename(e,s.target.value)}
    @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(t.cancelRename(),s.target.blur())}} />
`,Ao=(e,{width:t,style:s,classes:n,tooltip:i,resizable:o,locked:r,filmstrip:c,fs:d,on:f})=>{let m=Lh[e.type]||"other",v=Tu[e.type]||"circle",g=e.type==="audio",$=!!c&&e.type==="video"&&!!e.src&&t>40,T=e.type==="group"?e.name||"Group":Ze(e),S=e.animations||[],M=S.some(u=>u.range==="in"),p=S.some(u=>u.range==="out");return a`
    <div class="tl-clip tl-clip-${m} ${n} ${r?"is-locked":""} ${$?"has-strip":""}" style=${s} title=${r?`${i} \xB7 locked`:i} data-clip=${e.id}
      @mousedown=${u=>f.clipDown(u,e)}
      @contextmenu=${u=>f.clipContextMenu(u,e)}>
      ${$?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${c.slug} .inMs=${e.in||0} .spanMs=${Cu(e)}></studio-tl-filmstrip>
      `:""}
      ${g&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${d} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${o&&!r?a`<div class="tl-resize tl-resize-left" style="width:${Mt}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${v} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${T}</span>`:""}
      ${M?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${p?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${o&&!r?a`<div class="tl-resize tl-resize-right" style="width:${Mt}px;"></div>`:""}
    </div>
  `},zh=(e,t)=>{let{msPerPx:s,timelineWidth:n,selectedClipIds:i,renamingId:o,isVerticalDrag:r,dragInfo:c,timeline:d,on:f}=t,m=i?.includes(e.id),v=!!e.hidden,g=Ts(d,e.id),$=Math.max(0,g.end-g.start),T=g.start/Math.max(s,.001),S=Math.max(4,$/Math.max(s,.001)),M=(d?.layers||[]).filter(x=>x.parentId===e.id).length,p=e.name||"Group",u=o===e.id,h=r&&c?.clipId===e.id,y=!!e.locked;return a`
    <div class="tl-row tl-group-row ${h?"is-dragging":""}"
      style="height:${St}px;margin-bottom:${dt}px;">
      <div class="tl-label" style="width:${le}px;flex:0 0 ${le}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${x=>f.gripDown(x,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${v?"is-off":""}"
          title=${v?"Show group":"Hide group"}
          @click=${x=>f.toggleVisibility(x,e)}>
          <lc-icon name=${v?"eye-off":"eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${y?"is-on":""}" data-lock
          title=${y?"Unlock group":"Lock group"}
          @click=${x=>f.toggleLock(x,e)}>
          <lc-icon name=${y?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${e.collapsed?"Expand":"Collapse"}
          @click=${()=>f.toggleGroupCollapse(e)}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${u?Eu(e,f):a`
          <span class="tl-name" title=${p}
            @dblclick=${()=>f.startRename(e)}>${p}</span>
        `}
        <span class="tl-group-count">${M}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${x=>f.openMenu(x,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${n}px;flex:0 0 ${n}px;">
        ${M>0?Ao(e,{width:S,style:`left:${T}px;width:${S}px;`,classes:`${m?"is-selected":""} ${v?"is-off":""}`,tooltip:`${p} \xB7 ${M} child${M===1?"":"ren"}`,resizable:!1,locked:y,filmstrip:null,fs:t.fs,on:f}):""}
      </div>
    </div>
  `},Fh=(e,t,s)=>{let{msPerPx:n,timelineWidth:i,selectedClipIds:o,renamingId:r,isVerticalDrag:c,dragInfo:d,on:f}=s,m=o?.includes(e.id),v=Tu[e.type]||"circle",g=ue[e.type],$=e.type==="audio",T=$?e.muted:e.hidden,S=$?T?"volume-x":"volume-2":T?"eye-off":"eye",M=Ze(e),p=e.start/Math.max(n,.001),u=Math.max(4,Cu(e)/Math.max(n,.001)),h=e.animations||[],y=`${g?.label||e.type}${h.length?" \xB7 "+h.map(_=>_.presetId).join(", "):""}${T?$?" \xB7 muted":" \xB7 hidden":""}`,x=r===e.id,w=ke(s.timeline.layers||[],e),b=c&&d&&(d.clipId===e.id||o.length>1&&o.includes(d.clipId)&&o.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${b?"is-dragging":""}"
      style="height:${St}px;margin-bottom:${dt}px;">
      <div class="tl-label" style="width:${le}px;flex:0 0 ${le}px;padding-left:${t*Oa}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${_=>f.gripDown(_,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${T?"is-off":""}"
          title=${$?T?"Unmute":"Mute":T?"Show":"Hide"}
          @click=${_=>f.toggleVisibility(_,e)}>
          <lc-icon name=${S} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${w?"is-on":""}" data-lock
          title=${w?"Unlock":"Lock"}
          @click=${_=>f.toggleLock(_,e)}>
          <lc-icon name=${w?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${v} size="11" class="tl-row-type"></lc-icon>
        ${x?Eu(e,f):a`
          <span class="tl-name" title=${M}
            @dblclick=${()=>f.startRename(e)}>${M}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${_=>f.openMenu(_,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${i}px;flex:0 0 ${i}px;">
        ${Ao(e,{width:u,style:`left:${p}px;width:${u}px;`,classes:`${m?"is-selected":""} ${T?"is-off":""}`,tooltip:y,resizable:!0,locked:w,filmstrip:s.filmstrips?{slug:s.slug}:null,fs:s.fs,on:f})}
      </div>
    </div>
  `},Iu=(e,t)=>e.isGroup?zh(e.layer,t):Fh(e.layer,e.depth,t),Vh=(e,t)=>{let{msPerPx:s,selectedClipIds:n,on:i,timeline:o}=t,r=e.clip,c=n?.includes(r.id),d=e.startMs/Math.max(s,.001),f=Math.max(6,e.durationMs/Math.max(s,.001)),m=e.subRow*(St+2),v=r.type==="audio",g=e.isGroup?!!r.hidden:v?r.muted:r.hidden,$=e.isGroup?(o?.layers||[]).filter(M=>M.parentId===r.id).length:0,T=e.isGroup?r.name||"Group":Ze(r),S=ke(o.layers||[],r);return Ao(r,{width:f,style:`left:${d}px;width:${f}px;top:${m}px;height:${St}px;`,classes:`tl-lane-clip ${c?"is-selected":""} ${g?"is-off":""}`,tooltip:e.isGroup?`${T} \xB7 ${$} child${$===1?"":"ren"}`:T,resizable:!e.isGroup,locked:S,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:i})},Au=(e,t)=>{let{timelineWidth:s,on:n}=t,i=e.subRowCount*(St+2)+dt,o=ku(e),r=e.id==="audio",c=r?o?"volume-x":"volume-2":o?"eye-off":"eye",d=r?o?"Unmute lane":"Mute lane":o?"Show lane":"Hide lane",f=_u(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${i}px;">
      <div class="tl-lane-label" style="width:${le}px;flex:0 0 ${le}px;">
        <button class="cr-row-eye ${o?"is-off":""}" data-lane-toggle title=${d}
          @click=${m=>n.toggleLane(m,e)}>
          <lc-icon name=${c} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${f?"is-on":""}" data-lane-lock title=${f?"Unlock lane":"Lock lane"}
          @click=${m=>n.toggleLaneLock(m,e)}>
          <lc-icon name=${f?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${e.icon} size="12"></lc-icon>
        <span class="tl-lane-name">${e.label}</span>
        <span class="tl-lane-count">${e.items.length}</span>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${e.items.map(m=>Vh(m,t))}
      </div>
    </div>
  `};var Nh=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],Pu=({timelineStyle:e,zoom:t,hasSelection:s,canSplit:n,filmstrips:i,on:o})=>{let r=R;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${Nh} value=${e} data-timeline-mode
        @change=${c=>{r.timelineStyle=c.detail.value}}></lc-segmented>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="scissors" tooltip="Split at playhead (Ctrl+B)" data-split ?disabled=${!n}
        @click=${()=>r.splitAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="flag" tooltip="Add marker (M)" data-marker-add
        @click=${()=>r.addMarkerAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="trash-2" tooltip="Delete selection" ?disabled=${!s}
        @click=${()=>r.deleteSelection()}></lc-button>
      <div class="tl-toolbar-spacer"></div>
      <lc-button ghost size="sm" iconOnly icon="film" tooltip=${i?"Hide filmstrips":"Show filmstrips"} data-filmstrips
        aria-pressed=${i?"true":"false"} @click=${()=>{r.timelineFilmstrips=!i}}></lc-button>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=hi}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(hi)} max=${Math.log2(gi)} step="0.05" .value=${Math.log2(t)}
        @input=${c=>r.setTimelineZoom(2**c.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=gi}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>o.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var qh=16,Po=(e,t)=>e/Math.max(t,.001),Ru=P({tag:"studio-timeline-view",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:l.object(),timelineStyle:l.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:l.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:l.boolean({defaultValue:!0,sync:"studioDoc"}),slug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:l.object({reactive:!1,defaultValue:null}),_scrubRect:l.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=Mu({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:s=>{document.body.style.cursor=s},getPlayheadMs:()=>this.playheadMs,onSnapGuide:s=>{this.snapGuideMs=s??-1}});let e=s=>{this._scrubRect?this._scrubTo(s.clientX):this._dragCtl.onMove(s)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return Da(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return Cs(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-le-qh;R.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),R.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let s=R;this.selectedClipIds.includes(t.id)||s.selectClip(t.id,"set"),ft(t,{x:e.clientX,y:e.clientY},{onRename:n=>this._startRename(n)})},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let s=e.currentTarget.getBoundingClientRect();ft(t,{x:s.left,y:s.bottom+4},{onRename:n=>this._startRename(n)})},_dropContext(e){return kd({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!qs(t))return;e.preventDefault(),t.dropEffect="copy";let s=this._dropContext(e);s&&(this.dropPreview=s)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=Bs(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let s=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let n=_d({rows:this._displayRows(),displayIdx:s.displayIdx,allLayers:this.timeline?.layers||[]});R.addClipsAt(t,s.ms,n)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),Re(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>R.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let s=this.timeline?.meta?.duration||0,n=Math.max(0,Math.min(s,Math.round((e-t.left)*this._msPerPx())));R.scrub(n)},_toggleVisibility(e,t){let s=R;e.stopPropagation(),e.preventDefault(),t.type==="audio"?s.updateClip(t.id,{muted:!t.muted}):s.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),R.setLaneLocked(t.items.map(s=>s.clip.id),!t.items.every(s=>s.clip.locked))},_toggleLane(e,t){let s=R;e.stopPropagation();let n=t.items.map(i=>i.clip.id);t.id==="audio"?s.setLaneMuted(n,!t.items.every(i=>i.clip.muted)):s.setLaneVisibility(n,t.items.every(i=>i.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let s=(t||"").trim();s!==(e.name||"")&&R.updateClip(e.id,{name:s||null})},_toggleGroupCollapse(e){e.type==="group"&&R.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:be(),on:{gripDown:(t,s)=>this._onGripDown(t,s),clipDown:(t,s)=>this._onClipDown(t,s),clipContextMenu:(t,s)=>this._onClipContextMenu(t,s),toggleVisibility:(t,s)=>this._toggleVisibility(t,s),toggleLock:(t,s)=>this._toggleLock(t,s),openMenu:(t,s)=>this._openRowMenu(t,s),startRename:t=>this._startRename(t),commitRename:(t,s)=>this._commitRename(t,s),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:s,playPx:n}){return a`
      <div class="tl-scale-row" style="height:${ja}px;">
        <div class="tl-label-gutter" style="width:${le}px;flex:0 0 ${le}px;"></div>
        <div class="tl-scale" data-ruler style="width:${s}px;flex:0 0 ${s}px;"
          @mousedown=${i=>this._onScaleDown(i)}>
          ${e.minor.map(i=>a`<div class="tl-tick is-minor" style="left:${i.px}px;"></div>`)}
          ${e.major.map(i=>a`
            <div class="tl-tick" style="left:${i.px}px;"></div>
            <span class="tl-tick-label" style="left:${i.px+3}px;">${i.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(i=>a`
            <button class="tl-marker" data-marker=${i.id} style="left:${i.ms/t}px;"
              title=${i.label?`${i.label} \xB7 ${zn(i.ms)}`:zn(i.ms)}
              @mousedown=${o=>o.stopPropagation()}
              @click=${()=>R.scrub(i.ms)}
              @contextmenu=${o=>this._onMarkerContextMenu(o,i)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${n}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderEditMarks(e){let t=an.value;if(!t||!Array.isArray(t.ranges)||t.ranges.length===0)return"";let s=Po(t.ranges[0].startMs,e);return a`
      <div class="tl-edit-marks" style="left:${le}px;">
        ${t.ranges.map(n=>{let i=Po(n.startMs,e),o=Math.max(2,Po(n.endMs-n.startMs,e));return a`<div class="tl-edit-mark" style="transform:translateX(${i}px);width:${o}px;"></div>`})}
        ${t.by==="carlos"?a`<span class="tl-edit-mark-tag" style="transform:translateX(${s}px) translateY(-100%);">Carlos</span>`:""}
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:s}){let n=this.playheadMs/t,i=le+s,o=$u(this.timeline),r={msPerPx:t,timelineWidth:s,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:be(),timeline:this.timeline,on:{clipDown:(c,d)=>this._onClipDown(c,d),clipContextMenu:(c,d)=>this._onClipContextMenu(c,d),toggleLane:(c,d)=>this._toggleLane(c,d),toggleLaneLock:(c,d)=>this._toggleLaneLock(c,d)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${i}px;"
        @dragover=${c=>this._onAssetDragOver(c)}
        @dragleave=${c=>this._onAssetDragLeave(c)}
        @drop=${c=>this._onAssetDrop(c)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:s,playPx:n})}
        <div class="tl-rows tl-lanes" style="min-width:${i}px;">
          ${o.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${o.map(c=>Au(c,r))}
          ${this._renderEditMarks(t)}
          <div class="tl-row-playhead" style="left:${le+n}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${le+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:s}){let n=this._displayRows(),i=this.playheadMs/t,o=le+s,r=this._dragCtl?.dragInfo?.(),c=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),d=c?r:null,f=c?r.targetDisplayIdx*ut-Math.floor(dt/2)-1:null,m=this.dropPreview,v=m?le+m.ms/t:null,g=m?m.displayIdx*ut-Math.floor(dt/2)-1:0,$=this._rowCtx({msPerPx:t,timelineWidth:s,isVerticalDrag:c,dragInfo:d}),T=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${o}px;"
        @dragover=${S=>this._onAssetDragOver(S)}
        @dragleave=${S=>this._onAssetDragLeave(S)}
        @drop=${S=>this._onAssetDrop(S)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:s,playPx:i})}
        <div class="tl-rows" style="min-width:${o}px;" @mousedown=${S=>this._onRowsDown(S)}>
          ${n.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${n.map(S=>Iu(S,$))}
          ${this._renderEditMarks(t)}
          ${f!=null?a`<div class="tl-drop-indicator" style="top:${f}px;"></div>`:""}
          ${T?a`<div class="tl-marquee" style="left:${T.x}px;top:${T.y}px;width:${T.w}px;height:${T.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${le+i}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${le+this.snapGuideMs/t}px;"></div>`:""}
          ${v!=null?a`
            <div class="tl-drop-time" style="left:${v}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,g??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),s=this._timelineWidth(),i={ticks:Su({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:s};return a`
      ${Pu({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(o=>R.canSplitLayer(o,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${o=>this._onWheel(o)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(i):this._renderLayers(i)}
      </div>
    `}});var Ro=({timeline:e,tool:t,safeGuide:s,selectedClipIds:n,drillInId:i,playheadMs:o,canvas:r,assets:c,marquee:d,guides:f,on:m})=>{let v=()=>{let M=e?.meta;if(!s||!M?.width||!M?.height)return"";let p=M.height/M.width,u,h;if(p>=.99&&p<=1.4){let y=(1-M.width/M.height)/2*100;u={top:y,bottom:y,left:6,right:6},h="square-safe"}else if(p>1.6)u={top:7,bottom:20,left:5,right:12},h="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${u.top}%;bottom:${u.bottom}%;left:${u.left}%;right:${u.right}%;">
        <span class="safe-label">${h}</span>
      </div>
    `},g=()=>{let M=d;if(!M||!e)return"";let p=e.meta,u=Math.min(M.startX,M.endX),h=Math.min(M.startY,M.endY),y=Math.abs(M.endX-M.startX),x=Math.abs(M.endY-M.startY);return a`
      <div class="marquee" style="left:${u/p.width*100}%;top:${h/p.height*100}%;width:${y/p.width*100}%;height:${x/p.height*100}%;"></div>
    `},$=()=>{if(!f?.length||!e)return"";let M=e.meta;return a`
      <div class="sel-overlay">
        ${f.map(p=>p.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${p.pos/M.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${p.pos/M.height*100}%;"></div>`)}
      </div>
    `},T=()=>{if(t!=="select"||!e)return"";let M=e.meta,p=r?.getContext?.("2d"),u=new Set(n||[]),h=[];for(let y of e.layers||[]){if(!y||y.hidden||u.has(y.id)||y.type==="audio"||y.type==="color-bg"||y.type==="group"||o<(y.start||0)||o>=(y.start||0)+(y.duration||0))continue;let x=at(y,M,p||null,c);if(!x)continue;(x.x+x.w<0||x.x>M.width||x.y+x.h<0||x.y>M.height)&&h.push({...x,id:y.id})}return h.length?a`
      <div class="sel-overlay">
        ${h.map(y=>a`
          <div class="offcanvas-box"
            style="left:${y.x/M.width*100}%;top:${y.y/M.height*100}%;width:${y.w/M.width*100}%;height:${y.h/M.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${x=>m.bodyDown(x,y.id)}></div>
        `)}
      </div>
    `:""},S=()=>{if(!n.length||!e)return"";let M=e.meta,p=r?.getContext?.("2d"),u=n.find(x=>li(e,x)?.type==="group");if(u&&!i){let w=(e.layers||[]).filter(j=>j.parentId===u).filter(j=>o>=(j.start||0)&&o<(j.start||0)+(j.duration||0)),b=Gt(w,M,p||null,c);if(!b)return"";let _=`${b.x/M.width*100}%`,O=`${b.y/M.height*100}%`,k=`${b.w/M.width*100}%`,I=`${b.h/M.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${_};top:${O};width:${k};height:${I};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${w.length}</div>
          </div>
        </div>
      `}let h=[];for(let x of n){let w=li(e,x);if(!w||w.type==="audio"||w.type==="color-bg"||w.type==="group"||o<w.start||o>=w.start+w.duration)continue;let b=at(w,M,p,c);b&&h.push({...b,id:x,locked:ke(e.layers||[],w)})}if(!h.length)return"";let y=h.length===1;return a`
      <div class="sel-overlay">
        ${h.map(x=>{let w=`${x.x/M.width*100}%`,b=`${x.y/M.height*100}%`,_=`${x.w/M.width*100}%`,O=`${x.h/M.height*100}%`,k=x.rotation?`transform:rotate(${x.rotation}deg);`:"";return a`
            <div class="sel-box ${x.locked?"is-locked":""}" style="left:${w};top:${b};width:${_};height:${O};${k}"
              @mousedown=${I=>m.bodyDown(I,x.id)}>
              <div class="sel-badge">${Math.round(x.w)}×${Math.round(x.h)}${x.locked?" \xB7 Locked":""}</div>
              ${y&&!x.locked?a`
                <div class="sel-handle sel-handle-tl" @mousedown=${I=>m.handleDown(I,"tl",x.id)}></div>
                <div class="sel-handle sel-handle-tr" @mousedown=${I=>m.handleDown(I,"tr",x.id)}></div>
                <div class="sel-handle sel-handle-bl" @mousedown=${I=>m.handleDown(I,"bl",x.id)}></div>
                <div class="sel-handle sel-handle-br" @mousedown=${I=>m.handleDown(I,"br",x.id)}></div>
                <div class="sel-rot" @mousedown=${I=>m.handleDown(I,"rotate",x.id)}>
                  <lc-icon name="rotate-cw" size="10"></lc-icon>
                </div>
              `:""}
            </div>
          `})}
      </div>
    `};return[v(),S(),T(),g(),$()]};var Bh=new Set(["done","error","cancelled"]),ju=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",Ou=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),Du=e=>!!e&&!Bh.has(e.stage);var Uh=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],jo=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,Lt=(e,t,s)=>a`
  <button class="export-action" @click=${s}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,Oo=e=>e.map(t=>({value:t.id,label:t.label})),Hh=({meta:e,renderProgress:t,renderScaleId:s,renderFps:n,renderSpeed:i,renderNoAudio:o})=>{let r=R,c=Ou(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${Oo(fi(e||void 0))} .value=${s}
        @change=${d=>{r.renderScaleId=String(d.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${Oo(Sa(e||void 0))} .value=${n}
        @change=${d=>{r.renderFps=String(d.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${Uh} .value=${i}
        @change=${d=>{r.renderSpeed=String(d.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${o}
        @change=${d=>{r.renderNoAudio=!!d.detail.checked}}></lc-switch>
    </div>
    ${Du(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${ju(t)}</div>
    ${c!=null?a`<lc-progress-bar size="sm" value=${c} max="100"></lc-progress-bar>`:""}
  `},Wh=({project:e,pages:t,exportScaleId:s})=>{let n=R,i=e?.kind||"video";return i==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${Oo(fi(t[0]?.meta))} .value=${s}
          @change=${o=>{n.exportScaleId=String(o.detail.value)}}></lc-select>
      </div>
      ${Lt("download","Download slides",()=>n.downloadEachCarousel())}
      ${Lt("file-archive","Download .zip",()=>n.downloadCarousel())}
    `:i==="image"?Lt("image-down","Export image\u2026",()=>n.openModal("image-export")):a`
    ${Lt("image-down","Export frame (PNG)",()=>n.exportPng())}
    ${Lt("file-output","Export .otio",()=>n.exportOtio())}
    ${Lt("monitor-dot","Record screen\u2026",()=>n.openModal("recorder"))}
  `},Kh=({slug:e,renders:t,renderThumbs:s})=>{let n=R;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
    <div class="flex flex-col gap-1.5">
      ${t.map(i=>a`
        <div class="render-row">
          <div class="render-thumb ${i.kind==="png"?"is-png":"is-mp4"}"
            style=${s[i.id]?`background-image:url(${s[i.id]});background-size:cover;background-position:center;`:""}>
            ${s[i.id]?"":a`<lc-icon name=${i.kind==="png"?"image":"film"} size="16"></lc-icon>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold">${i.kind==="png"?"PNG":"MP4"} · ${i.width}×${i.height}</div>
            <div class="text-muted font-mono text-2xs truncate">${i.id}</div>
          </div>
          <div class="flex-none text-right">
            <div class="text-2xs text-muted">${Math.round((i.size||0)/1024)} KB</div>
            <div class="flex gap-0.5 mt-0.5">
              <button class="row-action" title="Create post from this render" @click=${()=>n.createPostFromRender(i)}>
                <lc-icon name="send" size="11"></lc-icon>
              </button>
              <button class="row-action" title="Download" @click=${()=>n.downloadRender(i)}>
                <lc-icon name="download" size="11"></lc-icon>
              </button>
              ${i.hasCover?a`
                <button class="row-action" title="Download cover.jpg (upload as the IG cover)"
                  @click=${()=>n.downloadUri(Gr(e,i.id,"cover.jpg"),`${e}-${i.id}-cover.jpg`)}>
                  <lc-icon name="camera" size="11"></lc-icon>
                </button>
              `:""}
              <button class="row-action" title="Delete render" @click=${()=>n.deleteRender(i.id)}>
                <lc-icon name="trash-2" size="11"></lc-icon>
              </button>
            </div>
          </div>
        </div>
      `)}
    </div>
  `},Lu=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?jo("Render",Hh(e)):""}
        ${jo(t==="video"?"More":"Export",Wh(e))}
        ${jo(e.renders.length?`History \xB7 ${e.renders.length}`:"History",Kh(e))}
      </div>
    </lc-popover>
  `};var zu=({canUndo:e,canRedo:t,undoLabel:s,redoLabel:n})=>{let i=R;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${s}`:"Undo"} tooltipPosition="bottom" @click=${()=>i.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${n}`:"Redo"} tooltipPosition="bottom" @click=${()=>i.redo()}></lc-button>
  `},Yh=e=>{let t=R,{template:s,saveLabel:n}=e;return a`
    <header class="project-header is-template" data-template-header>
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>t.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${s.name} .onSave=${i=>t.renameTemplateDoc(i)}></lc-editable>
      </div>
      <lc-tag size="xs" variant="primary">${s.kindName} template</lc-tag>
      <div class="save-state" data-save-state>${n?a`<span class="save-dot ${n.startsWith("Saved")?"is-saved":""}"></span>${n}`:""}</div>
      <div class="flex-1 min-w-0"></div>
      ${s.outputs.length>1?a`
        <lc-segmented size="sm" data-template-outputs .options=${s.outputs.map(i=>({value:i.name,label:i.label}))} value=${s.output}
          @change=${i=>t.openTemplateOutput(i.detail.value)}></lc-segmented>
      `:""}
      <lc-switch size="sm" label="Sample" data-template-preview ?checked=${e.templatePreviewOn}
        @change=${i=>t.setTemplatePreview(i.detail.checked)}></lc-switch>
      <div class="header-divider"></div>
      ${zu(e)}
    </header>
  `},Do=e=>{let{project:t,slug:s,template:n,saveLabel:i,canUndo:o,canRedo:r,undoLabel:c,redoLabel:d,exporting:f,exportIndex:m,exportTotal:v,exportPct:g,exportPanel:$,on:T}=e;if(n)return Yh({...e,template:n});let S=R,M=[{label:"Rename",icon:"pencil",onClick:()=>T.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>S.duplicateProject()},...q.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>S.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>S.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>S.deleteProject()}],p=f?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${m}/${v}${g?` \xB7 ${g}%`:""}</div>`:a`<div class="save-state" data-save-state>${i?a`<span class="save-dot ${i.startsWith("Saved")?"is-saved":""}"></span>${i}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>S.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||s} .onSave=${u=>S.commitRename(u)}></lc-editable>
      </div>
      ${p}
      <div class="flex-1 min-w-0"></div>
      ${zu({canUndo:o,canRedo:r,undoLabel:c,redoLabel:d})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>S.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${u=>T.query("#pv-export-panel")?.toggle(u.currentTarget)}>Export</lc-button>
        ${Lu($)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${u=>T.query("#pv-overflow-menu")?.toggle(u.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${M}></lc-dropdown>
      </div>
    </header>
  `};var Fu=({tool:e,browserCollapsed:t,selectionLabel:s})=>{let n=R;return a`
    <div class="toolbar">
      <button class="tool-button" data-browser-toggle
        title=${t?"Show browser":"Hide browser"}
        @click=${()=>{n.browserCollapsed=!t}}>
        <lc-icon name=${t?"panel-left-open":"panel-left-close"} size="15"></lc-icon>
      </button>
      <div class="toolbar-divider"></div>
      <button class="tool-button ${e==="select"?"is-active":""}" title="Select" @click=${()=>{n.tool="select"}}>
        <lc-icon name="mouse-pointer-2" size="15"></lc-icon>
      </button>
      <button class="tool-button" title="Insert" data-insert-open @click=${()=>n.openInsertBrowser(n.insertTab)}>
        <lc-icon name="plus" size="15"></lc-icon>
      </button>
      <div class="toolbar-spacer"></div>
      ${s?a`<span class="toolbar-selection">${s}</span>`:""}
    </div>
  `};var Lo=e=>{let{meta:t,project:s,playing:n,loop:i,playheadMs:o,editingDuration:r,zoomLabel:c,safeGuide:d,phone:f=!1,canUndo:m=!1,canRedo:v=!1,on:g}=e,$=R,T=(s?.kind||"video")==="video",S=a`
    <span class="timecode">
      <span class="text-primary">${Os(o)}</span><span class="text-muted"> / </span>${r?a`
        <input type="number" min="1" step="0.1"
          class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
          .value=${(t.duration/1e3).toFixed(1)}
          @keydown=${M=>{M.key==="Enter"&&$.commitDuration(M.target.value),M.key==="Escape"&&($.editingDuration=!1)}}
          @blur=${M=>$.commitDuration(M.target.value)} />
      `:a`
        <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
          @click=${()=>$.editingDuration=!0}>${Os(t.duration)}</span>
      `}
    </span>`;if(f){let M=[...T?[{label:i?"Loop off":"Loop on",icon:"repeat",onClick:()=>{$.loop=!i}},{label:"Fit duration to content",icon:"fold-horizontal",onClick:()=>$.fitToContent()},{label:s?.coverMs!=null?"Cover frame set":"Set cover frame",icon:"camera",onClick:()=>$.setCover()},{divider:!0}]:[],{label:"Zoom out",icon:"minus",onClick:()=>g.zoomOut()},{label:`Fit (${c})`,onClick:()=>g.zoomFit()},{label:"Zoom in",icon:"plus",onClick:()=>g.zoomIn()},{label:d?"Hide safe-zone guide":"Show safe-zone guide",icon:"scan",checked:d,onClick:()=>{$.safeGuide=!d}}];return a`
      <div class="transport is-phone" data-phone-transport>
        ${T?a`
          <button class="play-button ${n?"is-playing":""}"
            title=${n?"Pause (Space)":"Play (Space)"}
            @click=${()=>$.togglePlay()}>
            <lc-icon name=${n?"pause":"play"} size="16"></lc-icon>
          </button>
          ${S}
        `:""}
        <div class="transport-spacer"></div>
        <button class="loop-button compact-undo" title="Undo" aria-label="Undo" data-transport-undo
          ?disabled=${!m} @click=${()=>$.undo()}>
          <lc-icon name="undo-2" size="16"></lc-icon>
        </button>
        <button class="loop-button compact-redo" title="Redo" aria-label="Redo" data-transport-redo
          ?disabled=${!v} @click=${()=>$.redo()}>
          <lc-icon name="redo-2" size="16"></lc-icon>
        </button>
        <button class="loop-button" title="More" data-transport-more
          @click=${p=>p.currentTarget?.parentElement?.querySelector("#pv-transport-more")?.toggle(p.currentTarget)}>
          <lc-icon name="ellipsis-vertical" size="16"></lc-icon>
        </button>
        <lc-dropdown id="pv-transport-more" position="top-right" .items=${M}></lc-dropdown>
      </div>
    `}return a`
    <div class="transport">
      ${T?a`
        <button class="play-button ${n?"is-playing":""}"
          title=${n?"Pause (Space)":"Play (Space)"}
          @click=${()=>$.togglePlay()}>
          <lc-icon name=${n?"pause":"play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${i?"is-on":""}"
          title=${i?"Loop on":"Loop off"}
          @click=${()=>$.loop=!i}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        ${S}
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>$.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${s?.coverMs!=null?"is-on":""}"
          title=${s?.coverMs!=null?`Cover frame: ${Os(s.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>$.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      `:""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${()=>g.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${()=>g.zoomFit()}>
          <span class="zoom-label">${c}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>g.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${d?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{$.safeGuide=!d}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var Vu="(max-width: 599px)",zt=()=>typeof globalThis.matchMedia=="function"&&globalThis.matchMedia(Vu).matches?!0:De.width<600,zo=ae(zt()),Nu=e=>{let t=()=>{let i=zt();zo.value!==i&&(zo.value=i),e()},s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia(Vu):null,n=De.subscribe(t);return s?.addEventListener?.("change",t),zo.value=zt(),()=>{n(),s?.removeEventListener?.("change",t)}};var Fo=({saving:e,dirty:t,savedAt:s,now:n=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!s)return"";let i=Math.max(0,n-s);return i<1e4?"Saved just now":i<6e4?`Saved ${Math.floor(i/1e3)} s ago`:i<36e5?`Saved ${Math.floor(i/6e4)} min ago`:i<864e5?`Saved ${Math.floor(i/36e5)} h ago`:"Saved earlier"};var qu=({getTimeline:e,getAssets:t,getPlayheadMs:s,getSelectedIds:n,getTool:i,getDrillInId:o,getCanvas:r,$requestUpdate:c})=>{let d=null,f=null,m=[],v=()=>f,g=()=>m,$=(w,b,_,O,k,I)=>{let j=_.width,L=_.height,N=[w.x,w.x+w.w/2,w.x+w.w],B=[w.y,w.y+w.h/2,w.y+w.h],W=[0,j/2,j],H=[0,L/2,L],C=s();for(let ie of b.layers||[]){if(!ie||k.has(ie.id)||ie.hidden||ie.type==="color-bg"||ie.type==="audio"||ie.type==="group"||C<(ie.start||0)||C>=(ie.start||0)+(ie.duration||0))continue;let ce=at(ie,_,O,t());ce&&(W.push(ce.x,ce.x+ce.w/2,ce.x+ce.w),H.push(ce.y,ce.y+ce.h/2,ce.y+ce.h))}let z=(ie,ce)=>{let Xe=null;for(let $e of ie)for(let He of ce){let Ut=Math.abs($e-He);Ut<=I&&(!Xe||Ut<Xe.d)&&(Xe={d:Ut,delta:He-$e,pos:He})}return Xe},F=z(N,W),Y=z(B,H),J=[];return F&&J.push({axis:"x",pos:F.pos}),Y&&J.push({axis:"y",pos:Y.pos}),{dx:F?F.delta:0,dy:Y?Y.delta:0,guides:J}},T=w=>{let b=R,_=e();if(i()!=="select"||!_)return;let O=r();if(!O)return;let k=O.getBoundingClientRect();if(k.width===0||k.height===0)return;let I=_.meta,j={x:(w.clientX-k.left)*(I.width/k.width),y:(w.clientY-k.top)*(I.height/k.height)},L=O.getContext("2d"),N=s(),B=Ps(_,L,t(),j,N),W=w.shiftKey||w.metaKey||w.ctrlKey,H=n(),C=W?null:H.find(z=>tt(_,z)?.type==="group"&&S(_,z,j,L));if(C){M(w,C,B?.parentId===C?B.id:"");return}if(B){if(W){b.selectClip(B.id,"toggle");return}let z=B.parentId&&H.includes(B.parentId);if(B.parentId&&!z){b.selectClip(B.parentId),M(w,B.parentId,"");return}b.setDrillInId(""),b.selectClip(B.id),M(w,B.id,"");return}f={startX:j.x,startY:j.y,endX:j.x,endY:j.y,modKey:w.shiftKey||w.metaKey||w.ctrlKey},c()},S=(w,b,_,O)=>{let k=s(),I=(w.layers||[]).filter(L=>L.parentId===b&&!L.hidden&&k>=(L.start||0)&&k<(L.start||0)+(L.duration||0)),j=Gt(I,w.meta,O,t());return!!j&&_.x>=j.x&&_.x<=j.x+j.w&&_.y>=j.y&&_.y<=j.y+j.h},M=(w,b,_)=>{let O=R,k=e();if(i()!=="select"||!k)return;w.preventDefault(),w.stopPropagation();let I=k.layers||[],j=n().slice();j.includes(b)||(O.selectClip(b),j=[b]),j=O.expandedSelectionIds(j,I).filter(N=>!ke(I,tt(k,N)));let L=j.map(N=>{let B=tt(k,N);return B?.box?{id:N,box:{...B.box}}:null}).filter(Boolean);!L.length&&!_||(O.beginUndoBatch("Move on canvas"),d={type:"body",startX:w.clientX,startY:w.clientY,snapshot:L,drillTo:_,moved:!1})};return{onCanvasDown:T,onBodyDown:(w,b)=>M(w,b,""),onHandleDown:(w,b,_)=>{let O=e();if(O&&ke(O.layers||[],tt(O,_))||!O)return;w.preventDefault(),w.stopPropagation();let k=tt(O,_);if(!k)return;let j=r()?.getContext?.("2d"),L=at(k,O.meta,j,t());L&&(R.beginUndoBatch(b==="rotate"?"Rotate on canvas":"Resize on canvas"),d={type:b==="rotate"?"rotate":"scale",handle:b,clipId:_,startX:w.clientX,startY:w.clientY,centerX:L.x+L.w/2,centerY:L.y+L.h/2,origRotation:k.rotation||0,origScale:typeof k.scale=="number"?k.scale:1,origBox:{...k.box||{}},origFontSize:Number(k.fontSize)||64,origDiag:Math.max(20,Math.hypot(L.w,L.h))})},onMove:w=>{let b=R,_=e();if(!_)return;let O=r();if(!O)return;let k=O.getBoundingClientRect();if(k.width===0)return;let I=_.meta,j=I.width/k.width,L=I.height/k.height;if(f){f={...f,endX:(w.clientX-k.left)*j,endY:(w.clientY-k.top)*L},c();return}if(d){if(d.type==="body"){if(!d.moved&&Math.hypot(w.clientX-d.startX,w.clientY-d.startY)<3)return;d.moved=!0;let N=(w.clientX-d.startX)*j,B=(w.clientY-d.startY)*L,W=0,H=0;if(m=[],d.snapshot.length&&!w.altKey){let C=O.getContext("2d"),z=d.snapshot.flatMap(Y=>{let J=tt(_,Y.id);if(!J?.box)return[];let ie=Y.box.x,ce=Y.box.y;return[{...J,box:{...Y.box,x:(ie??.5)+N/I.width,y:(ce??.5)+B/I.height}}]}),F=Gt(z,I,C,t());if(F){let Y=$(F,_,I,C,new Set(d.snapshot.map(J=>J.id)),6*j);W=Y.dx,H=Y.dy,m=Y.guides}}for(let C of d.snapshot){let z=C.box.x,F=C.box.y,Y=(z??.5)+(N+W)/I.width,J=(F??.5)+(B+H)/I.height;b.updateClip(C.id,{box:{...C.box,x:Y,y:J}})}c();return}if(d.type==="scale"){let N=(w.clientX-k.left)*j,B=(w.clientY-k.top)*L,W=Math.hypot(N-d.centerX,B-d.centerY)*2,H=Math.max(.05,W/d.origDiag),C=tt(_,d.clipId);if(!C)return;if(C.type==="shape"){let z=d.origBox.w,F=d.origBox.h,Y=Math.max(10/I.width,(z??.2)*H),J=Math.max(10/I.height,(F??.2)*H);b.updateClip(C.id,{box:{...d.origBox,w:Y,h:J}})}else if(C.type==="image"||C.type==="video"){let z=Math.max(.1,d.origScale*H);b.updateClip(C.id,{scale:z})}else if(C.type==="text"||C.type==="captions"){let z=Math.max(8,Math.round(d.origFontSize*H));b.updateClip(C.id,{fontSize:z})}else{let z=Math.max(.1,d.origScale*H);b.updateClip(C.id,{scale:z})}c();return}if(d.type==="rotate"){let N=(w.clientX-k.left)*j,B=(w.clientY-k.top)*L,W=(d.startX-k.left)*j,H=(d.startY-k.top)*L,C=Math.atan2(H-d.centerY,W-d.centerX),z=Math.atan2(B-d.centerY,N-d.centerX),F=d.origRotation+(z-C)*180/Math.PI;w.shiftKey&&(F=Math.round(F/15)*15),F=F%360,F>180&&(F-=360),F<-180&&(F+=360),b.updateClip(d.clipId,{rotation:Math.round(F)}),c()}}},onUp:()=>{let w=R;if(d){let b=d.type==="body"&&!d.moved?d.drillTo:"";d=null,m=[],w.scheduleSave(),w.commitUndoBatch(),b&&(w.setDrillInId(b),w.selectClip(b)),c();return}if(f){let b=f;f=null;let _=Math.min(b.startX,b.endX),O=Math.min(b.startY,b.endY),k=Math.max(b.startX,b.endX),I=Math.max(b.startY,b.endY),j=k-_,L=I-O;if(j<4&&L<4){b.modKey||w.selectClip(""),c();return}let N=e(),W=r()?.getContext?.("2d"),H=N.meta,C=s(),z=[];for(let F of N.layers||[]){if(F.hidden||ke(N.layers||[],F)||F.type==="color-bg"||F.type==="audio"||F.type==="group"||C<F.start||C>=F.start+F.duration)continue;let Y=at(F,H,W,t());Y&&Y.x<k&&Y.x+Y.w>_&&Y.y<I&&Y.y+Y.h>O&&z.push(F.id)}w.selectClips(z,b.modKey?"append":"set"),c()}},cancel:()=>{d=null,f=null,m=[]},marqueeState:v,alignGuides:g}};var Bu=P({tag:"studio-project-view",mixins:[Mn("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:l.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:l.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),assetsReady:l.boolean({defaultValue:!1,sync:"studioDoc"}),assets:l.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:l.array({defaultValue:[],sync:"studioDoc"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),playing:l.boolean({defaultValue:!1,sync:"studioDoc"}),loop:l.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:l.string({defaultValue:"",sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),exporting:l.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:l.number({defaultValue:0,sync:"studioDoc"}),exportTotal:l.number({defaultValue:0,sync:"studioDoc"}),exportPct:l.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:l.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:l.number({defaultValue:0,sync:"studioDoc"}),renderProgress:l.object({defaultValue:null,sync:"studioDoc"}),renders:l.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:l.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:l.string({defaultValue:"project",sync:"studioDoc"}),renderFps:l.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:l.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:l.boolean({defaultValue:!1,sync:"studioDoc"}),modal:l.string({defaultValue:"",sync:"studioDoc"}),modalPayload:l.object({defaultValue:{},sync:"studioDoc"}),tool:l.string({defaultValue:"select",sync:"studioDoc"}),zoom:l.number({defaultValue:0,sync:"studioDoc"}),safeGuide:l.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:l.boolean({defaultValue:!1,sync:"studioDoc"}),saving:l.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:l.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),canUndo:l.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:l.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:l.string({defaultValue:"",sync:"studioDoc"}),redoLabel:l.string({defaultValue:"",sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),phone:l.boolean({defaultValue:!1}),compact:l.boolean({defaultValue:!1}),compactPivot:l.string({defaultValue:"words"}),compactMediaOpen:l.boolean({defaultValue:!1}),now:0,_clock:l.number({reactive:!1,defaultValue:0}),_canvasCtl:l.object({reactive:!1,defaultValue:null}),_io:l.object({reactive:!1,defaultValue:null})},async connected(){let e=R;this._canvasCtl=qu({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=n=>this._canvasCtl.onMove(n),s=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",s),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",s)]),this._io=new IntersectionObserver(n=>{n[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.compact=zt(),this.phone=this.compact,this._syncSizeClass(),this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview()),Nu(()=>{this.compact=zt(),this.phone=this.compact,this._syncSizeClass()})]),!!(await _t()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?vt(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let s=e.currentTarget.closest(".project-view-root");if(s===null)return;let n=`phone-${t}`,i=s.classList.contains(n);s.classList.toggle(n,!i)},_syncSizeClass(){if(typeof document>"u")return;let e=this.compact?"compact":"expanded";document.documentElement.dataset.size!==e&&(document.documentElement.dataset.size=e)},_setCompactPivot(e){this.compactPivot=e},_onCompactCommand(e){let t=e.detail?.id;if(t==="split")R.splitAtPlayhead();else if(t==="trim"){let s=e.currentTarget instanceof Element?e.currentTarget:this.querySelector(".compact-command-bar");Re(null,{anchor:s,items:[{label:"Trim start to playhead",icon:"arrow-right",action:()=>R.trimSelectionToPlayhead("start")},{label:"Trim end to playhead",icon:"arrow-left",action:()=>R.trimSelectionToPlayhead("end")}]})}else t==="move"?R.moveSelectionToPlayhead():t==="delete"&&R.deleteSelection()},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return R.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await R.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel(),this._syncSizeClass()},_drawPreview(){let e=R;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),s=e.resolvedTimeline();!t||!s||(t.width=s.meta.width,t.height=s.meta.height,ta(t.getContext("2d"),s,e.playheadNow(),e.assets))},_onAssetDragOver(e){qs(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=Bs(e.dataTransfer);t&&(e.preventDefault(),R.dropAssets(t))},_onRecorded(e){return R.addRecording(e.detail||{})},_onImageExport(e){return R.exportImage(e.detail||{})},_onKey(e){let t=R,s=e.target;if(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let n=e.metaKey||e.ctrlKey;if(n&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(n&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!n&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let s=48,n=Math.max(0,e.clientWidth-s),i=Math.max(0,e.clientHeight-s);return n===0||i===0?1:Math.min(n/t.width,i/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,s){this._canvasCtl.onHandleDown(e,t,s)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=R,s=this.timeline,n=this.querySelector("canvas");if(!s||!n)return;let i=n.getBoundingClientRect();if(!i.width||!i.height)return;let o=s.meta,r={x:(e.clientX-i.left)*(o.width/i.width),y:(e.clientY-i.top)*(o.height/i.height)},c=Ps(s,n.getContext("2d"),t.assets,r,t.playheadNow());c&&(e.preventDefault(),t.selectClip(c.id),ft(c,{x:e.clientX,y:e.clientY},{onRename:async d=>{let f=await se.prompt("Rename layer",{value:d.name||""});f!=null&&t.updateClip(d.id,{name:f.trim()||null})}}))},_compactCaptionsClip(e){return e.layers.find(s=>s.type==="captions")||{id:"",type:"captions",start:0,duration:0,pages:[]}},_renderCompact(e,t,s){let n=R,i=this.project?.kind||"video",o=i==="carousel",r=i==="image",c=["words","timeline","layers"],d=c.includes(this.compactPivot)?this.compactPivot:"words",f=this.selectedClipIds.length>0,m=[{id:"split",icon:"split",short:"Split",long:"Split"},{id:"trim",icon:"scissors",short:"Trim",long:"Trim"},{id:"move",icon:"move",short:"Move",long:"Move"},{id:"delete",icon:"trash-2",short:"Delete",long:"Delete"}];return a`
      <div class="project-view-root is-compact flex flex-col h-full text-default" data-compact-editor>
        ${Do({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:Fo({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:t,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:v=>this.querySelector(v)}})}
        <div class="canvas-stage compact-stage"
          @mousedown=${v=>this._onCanvasDown(v)}
          @contextmenu=${v=>this._onCanvasContextMenu(v)}
          @dragover=${v=>this._onAssetDragOver(v)}
          @drop=${v=>this._onAssetDrop(v)}>
          <div class="canvas-frame" style=${`aspect-ratio:${t.width}/${t.height};`}>
            <canvas style="background:${t.background||"#000"};max-width:100%;"></canvas>
            ${Ro({timeline:e,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:n.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(v,g)=>this._onBodyDown(v,g),handleDown:(v,g,$)=>this._onHandleDown(v,g,$)}})}
            <div class="canvas-badge">
              <span class="text-primary">●</span> ${t.width}×${t.height} · ${s} · ${this._zoomLabel()}
            </div>
          </div>
        </div>
        ${Lo({meta:t,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:!0,canUndo:this.canUndo,canRedo:this.canRedo,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
        <div class="compact-pivots" role="tablist">
          ${c.map(v=>a`
            <button type="button" role="tab" class="compact-pivot ${d===v?"is-active":""}"
              aria-selected=${d===v?"true":"false"} data-compact-pivot=${v}
              @click=${()=>this._setCompactPivot(v)}>${v}</button>
          `)}
        </div>
        <div class="compact-pivot-panel ${f?"has-selection":""}" data-compact-panel=${d}>
          ${d==="words"?a`
            <studio-captions-panel class="compact-words" .clip=${this._compactCaptionsClip(e)} .slug=${this._slug()}></studio-captions-panel>
          `:d==="timeline"?a`
            <studio-timeline-view
              .timeline=${e}
              .selectedClipIds=${this.selectedClipIds}
              .playheadMs=${this.playheadMs}
              class="timeline-panel compact-timeline">
            </studio-timeline-view>
          `:a`
            <div class="compact-layers">
              <studio-layer-panel
                .timeline=${e}
                .selectedClipIds=${this.selectedClipIds}
                class="layer-panel compact-layer-panel">
              </studio-layer-panel>
              <studio-inspector class="compact-inspector"></studio-inspector>
              <div class="compact-layers-foot">
                <button type="button" class="compact-add-media" data-add-media @click=${()=>{this.compactMediaOpen=!0}}>
                  <lc-icon name="plus" size="14"></lc-icon><span>Add media</span>
                </button>
              </div>
            </div>
          `}
        </div>
        ${f?a`
          <carlos-command-bar class="compact-command-bar" .items=${m} @command=${v=>this._onCompactCommand(v)}></carlos-command-bar>
        `:""}
        <carlos-sheet class="compact-media-sheet" ?open=${this.compactMediaOpen} ?grip=${!0} title="Add media"
          @close=${()=>{this.compactMediaOpen=!1}}>
          <studio-insert-browser class="compact-insert-browser"></studio-insert-browser>
        </carlos-sheet>

        ${r?"":a`
          <studio-screen-recorder
            ?open=${this.modal==="recorder"}
            @recorded=${v=>this._onRecorded(v)}
            @close=${()=>n.closeModal()}>
          </studio-screen-recorder>
        `}
        ${r?a`
          <studio-image-export-modal
            ?open=${this.modal==="image-export"}
            .meta=${t}
            @export=${v=>this._onImageExport(v)}
            @close=${()=>n.closeModal()}>
          </studio-image-export-modal>
        `:""}
        <studio-snippet-fill-modal
          ?open=${this.modal==="snippet-fill"}
          .snippetId=${String(this.modalPayload.snippetId||"")}
          @insert=${v=>{n.applySnippet(v.detail.snippetId,void 0,v.detail.inputs)}}
          @close=${()=>n.closeModal()}>
        </studio-snippet-fill-modal>
        <studio-save-snippet-modal
          ?open=${this.modal==="save-snippet"}
          .groupId=${String(this.modalPayload.groupId||"")}
          .timeline=${this.timeline}
          .slug=${this._slug()}
          @close=${()=>n.closeModal()}>
        </studio-save-snippet-modal>
        ${this.project?.templateKind?a`
          <studio-template-swap-modal
            ?open=${this.modal==="template-swap"}
            .slug=${this._slug()}
            .project=${this.project}
            @close=${()=>n.closeModal()}>
          </studio-template-swap-modal>
        `:""}
        ${o?a`
          <studio-design-swap-modal
            ?open=${this.modal==="design-swap"}
            .slug=${this._slug()}
            .page=${this.pages[Number(this.modalPayload.idx)||0]||null}
            .pageIdx=${Number(this.modalPayload.idx)||0}
            @apply=${v=>n.applyPageDesign(v.detail.idx,v.detail.templateId,v.detail.inputs)}
            @close=${()=>n.closeModal()}>
          </studio-design-swap-modal>
        `:""}
      </div>
    `},render(){let e=R;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:s}=t,n=Ma(s.width,s.height),i=this.project?.kind||"video",o=i==="carousel",r=i==="image",c=r||o,d=this.zoom>0,f=d?`width:${s.width*this.zoom}px;height:${s.height*this.zoom}px;`:`aspect-ratio:${s.width}/${s.height};`;return this.compact?this._renderCompact(t,s,n):a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${Do({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:Fo({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:s,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:m=>this.querySelector(m)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${Fu({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?Ze(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${d?"is-zoomed":""}"
                @mousedown=${m=>this._onCanvasDown(m)}
                @contextmenu=${m=>this._onCanvasContextMenu(m)}
                @dragover=${m=>this._onAssetDragOver(m)}
                @drop=${m=>this._onAssetDrop(m)}>
                <div class="canvas-frame" style=${f}>
                  <canvas style="background:${s.background||"#000"};"></canvas>
                  ${Ro({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(m,v)=>this._onBodyDown(m,v),handleDown:(m,v,g)=>this._onHandleDown(m,v,g)}})}
                  <div class="canvas-badge">
                    <span class="text-primary">●</span> ${s.width}×${s.height} · ${n} · ${this._zoomLabel()}
                  </div>
                </div>
              </div>
              ${o?a`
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
              ${Lo({meta:s,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:this.phone,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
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
            .meta=${s}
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

        ${o?a`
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
    `}});U("carlos-sheet",Il);U("lc-badge",Al);U("lc-container",Pl);U("lc-divider",Rl);U("lc-draggable",jl);U("lc-droparea",Ol);U("lc-flex",Dl);U("lc-icon",Hl);U("carlos-command-bar",Wl);U("lc-card",Kl);U("lc-color-picker",Gl);U("lc-dropdown",Zl);U("lc-empty-state",tc);U("lc-join",sc);U("lc-label",nc);U("lc-form",gc);U("lc-input",bc);U("lc-list-row",yc);U("lc-media-card",vc);U("lc-modal",wc);U("lc-number-input",xc);U("lc-popover",$c);U("lc-progress-bar",kc);U("lc-segmented",_c);U("lc-sidebar-section",Sc);U("lc-slider",Mc);U("lc-split-pane",Tc);U("lc-switch",Ec);U("lc-tabs",Ic);U("lc-tag",Ac);U("lc-select",Pc);U("lc-textarea",Rc);U("lc-tile",jc);U("lc-toolbar",Oc);U("lc-tooltip",Dc);U("lc-link",zc);U("lc-button",Fc);U("lc-editable",Vc);U("lc-tree",Nc);U("lc-tree-item",qc);U("studio-captions-panel",Gc);U("studio-carousel-filmstrip",Xc);U("studio-design-swap-modal",id);U("studio-filter-strip",rd);U("studio-filter-stack",ad);U("studio-font-picker",ld);U("studio-image-export-modal",cd);U("studio-insert-browser",$d);U("studio-layer-panel",Td);U("studio-projects-view",Id);U("studio-props-editor",Nd);U("studio-save-snippet-modal",qd);U("studio-screen-recorder",Bd);U("studio-snippet-fill-modal",Ud);U("studio-template-fill-strip",Hd);U("studio-inspector",cu);U("studio-template-swap-modal",du);U("studio-templates-view",fu);U("studio-tl-filmstrip",xu);U("studio-timeline-view",Ru);U("studio-project-view",Bu);pc(e=>e==="lc-accordion"?import("./accordion-2O5RTPQ7.js").then(t=>U("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-2AZBYBKP.js").then(t=>U("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-D7BRJKWJ.js").then(t=>U("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-JV7DL42M.js").then(t=>U("lc-week-hours",t.default)):Promise.resolve());var Hu=Symbol("light.jsonSchema"),Gh=new Set(["string","number","integer","boolean","array","object","null"]),Xh=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),Qh=new Set([...Xh,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),je=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Fn=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Jh=(e,t)=>{switch(t){case"null":return e===null;case"object":return je(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},Vn=(e,t)=>e?`${e}.${t}`:t,Zh=(e,t)=>`${e}[${t}]`,he=(e,t,s)=>({code:t,message:e?`${e}: ${s}`:s}),Nn=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((o,r)=>Nn(o,t[r]));let s=e,n=t,i=Object.keys(s);return i.length!==Object.keys(n).length?!1:i.every(o=>Fn(n,o)&&Nn(s[o],n[o]))},Uu=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},eg=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},tg=e=>{switch(e){case"string":return l.string();case"number":case"integer":return l.number();case"boolean":return l.boolean();case"array":return l.array();case"object":return l.object();default:return l.any()}},hs=(e,t)=>{if(!je(e))return{problem:`schema must be an object at ${t}`};let s=e;for(let C of Object.keys(s))if(!Qh.has(C))return{problem:`unsupported keyword ${C} at ${t}`};for(let C of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let z=s[C];if(z!==void 0&&!(typeof z=="number"&&Number.isFinite(z)))return{problem:`malformed ${C} at ${t}`}}if(typeof s.multipleOf=="number"&&s.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let C of["minLength","maxLength","minItems","maxItems"]){let z=s[C];if(z!==void 0&&!(typeof z=="number"&&Number.isInteger(z)&&z>=0))return{problem:`malformed ${C} at ${t}`}}let n=null;if(s.pattern!==void 0){if(typeof s.pattern!="string")return{problem:`malformed pattern at ${t}`};try{n=new RegExp(s.pattern)}catch(C){let z=C instanceof Error?C.message:String(C);return{problem:`pattern at ${t} does not compile: ${z}`}}}let i=null;if(s.type!==void 0){if(typeof s.type=="string")i=[s.type];else if(Array.isArray(s.type)){let C=s.type;if(!C.every(z=>typeof z=="string"))return{problem:`malformed type at ${t}`};i=C}else return{problem:`malformed type at ${t}`};if(i.length===0)return{problem:`malformed type at ${t}`};for(let C of i)if(!Gh.has(C))return{problem:`unsupported type "${C}" at ${t}`}}let o=!1;if(s.nullable!==void 0){if(typeof s.nullable!="boolean")return{problem:`malformed nullable at ${t}`};o=s.nullable}let r=o||i!==null&&i.includes("null"),c=null,d;if(s.properties!==void 0){if(!je(s.properties))return{problem:`malformed properties at ${t}`};c=[],d={};for(let[C,z]of Object.entries(s.properties)){let F=hs(z,`${t}.properties.${C}`);if("problem"in F)return F;c.push([C,F]),d[C]=F.descriptor}}let f=null;if(s.required!==void 0){if(!Array.isArray(s.required))return{problem:`malformed required at ${t}`};let C=s.required;if(!C.every(z=>typeof z=="string"))return{problem:`malformed required at ${t}`};f=C}let m=null;if(s.enum!==void 0){if(!Array.isArray(s.enum))return{problem:`malformed enum at ${t}`};m=s.enum}let v=Fn(s,"const"),g=s.const,$=null;if(s.items!==void 0){if(Array.isArray(s.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!je(s.items))return{problem:`malformed items at ${t}`};let C=hs(s.items,`${t}.items`);if("problem"in C)return C;$=C}let T=null;if(s.additionalProperties!==void 0)if(typeof s.additionalProperties=="boolean")T=s.additionalProperties;else if(je(s.additionalProperties)){let C=hs(s.additionalProperties,`${t}.additionalProperties`);if("problem"in C)return C;T=C}else return{problem:`malformed additionalProperties at ${t}`};let S=C=>{let z=s[C];if(z===void 0)return{nodes:null,problem:null};if(!Array.isArray(z))return{nodes:null,problem:`malformed ${C} at ${t}`};let F=z,Y=[];for(let J=0;J<F.length;J+=1){let ie=hs(F[J],`${t}.${C}[${J}]`);if("problem"in ie)return{nodes:null,problem:ie.problem};Y.push(ie)}return{nodes:Y,problem:null}},M=S("anyOf");if(M.problem)return{problem:M.problem};let p=S("oneOf");if(p.problem)return{problem:p.problem};let u=S("allOf");if(u.problem)return{problem:u.problem};let h=s.minimum,y=s.maximum,x=s.exclusiveMinimum,w=s.exclusiveMaximum,b=s.multipleOf,_=s.minLength,O=s.maxLength,k=s.minItems,I=s.maxItems,j=new Set(c?c.map(([C])=>C):[]),L=(C,z)=>{if(i!==null&&!i.some(F=>Jh(C,F))&&!(o&&C===null))return he(z,"type",`must be ${eg(i)}`);if(v&&!Nn(C,g))return he(z,"const",`must equal ${Uu(g)}`);if(m!==null&&!m.some(F=>Nn(C,F)))return he(z,"enum",`must be one of ${Uu(m)}`);if(typeof C=="string"){let F=[...C].length;if(_!==void 0&&F<_)return he(z,"minLength",`must be at least ${_} characters`);if(O!==void 0&&F>O)return he(z,"maxLength",`must be at most ${O} characters`);if(n!==null&&!n.test(C))return he(z,"pattern",`must match ${n}`)}if(typeof C=="number"&&Number.isFinite(C)){if(h!==void 0&&C<h)return he(z,"minimum",`must be at least ${h}`);if(y!==void 0&&C>y)return he(z,"maximum",`must be at most ${y}`);if(x!==void 0&&C<=x)return he(z,"exclusiveMinimum",`must be greater than ${x}`);if(w!==void 0&&C>=w)return he(z,"exclusiveMaximum",`must be less than ${w}`);if(b!==void 0){let F=C/b;if(Math.abs(F-Math.round(F))>1e-9)return he(z,"multipleOf",`must be a multiple of ${b}`)}}if(Array.isArray(C)){if(k!==void 0&&C.length<k)return he(z,"minItems",`must have at least ${k} items`);if(I!==void 0&&C.length>I)return he(z,"maxItems",`must have at most ${I} items`);if($!==null)for(let F=0;F<C.length;F+=1){let Y=$.check(C[F],Zh(z,F));if(Y)return Y}}if(je(C)){if(f!==null){for(let F of f)if(!Fn(C,F))return he(Vn(z,F),"required","required")}if(c!==null){for(let[F,Y]of c)if(Fn(C,F)){let J=Y.check(C[F],Vn(z,F));if(J)return J}}if(T!==null&&T!==!0){for(let F of Object.keys(C))if(!j.has(F)){if(T===!1)return{code:"additionalProperties",message:z?`${z}: extra key: ${F}`:`extra key: ${F}`};let Y=T.check(C[F],Vn(z,F));if(Y)return Y}}}if(M.nodes!==null&&!M.nodes.some(Y=>Y.check(C,z)===null))return he(z,"anyOf","must match at least one schema in anyOf");if(p.nodes!==null){let F=p.nodes.filter(Y=>Y.check(C,z)===null).length;if(F!==1)return he(z,"oneOf",`must match exactly one schema in oneOf (matched ${F})`)}if(u.nodes!==null)for(let F of u.nodes){let Y=F.check(C,z);if(Y)return Y}return null},B={nullable:r,customValidator:C=>{let z=L(C,"");return z?[z.code,z.message]:[null,C]}},W=i===null?null:i.filter(C=>C!=="null"),H;if(W===null||W.length===0)H=l.any(B);else if(W.length===1){let C=W[0];switch(C){case"string":H=l.string(B);break;case"number":case"integer":H=l.number({...B,...h!==void 0?{min:h}:{},...y!==void 0?{max:y}:{},...C==="integer"?{integer:!0}:{}});break;case"boolean":H=l.boolean(B);break;case"array":H=l.array({...B,...$!==null?{itemType:$.descriptor}:{}});break;case"object":H=l.object({...B,...d!==void 0?{props:d}:{}});break;default:H=l.any(B)}}else H=l.union({...B,types:W.map(C=>tg(C))});return{descriptor:sg(H,s),check:L}},sg=(e,t)=>{let s=t;try{s=structuredClone(t)}catch{s=t}return Object.defineProperty(e,Hu,{value:s,enumerable:!0,configurable:!0}),e},Vo=e=>{let t=hs(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},Wu=(e,t)=>{let s=Vo(e);if("problem"in s)return{ok:!1,problem:s.problem};let n=s.type.validate(t);return n.valid?{ok:!0,value:n.value}:{ok:!1,problem:typeof n.details=="string"?n.details:n.error??"invalid"}},No=e=>je(e)&&"$type"in e,Ft=e=>je(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,ng=e=>{try{return structuredClone(e)}catch{return e}},ig=(e,t)=>{let s={...e};return typeof t.title=="string"&&(s.title=t.title),typeof t.description=="string"&&(s.description=t.description),s},og=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,qo=(e,t)=>{let s={},n=[];for(let[i,o]of Object.entries(e)){let r=wr(o),c=qn(r,Vn(t,i));if(Ft(c))return{problem:c.problem};s[i]=c,r.required===!0&&n.push(i)}return{properties:s,required:n}},rg=(e,t)=>{if(No(e))return qn(e,t);if(je(e)){let s=qo(e,t);return Ft(s)?s:{type:"object",properties:s.properties,...s.required.length>0?{required:s.required}:{}}}return{problem:`malformed itemType at ${t}`}},qn=(e,t)=>{if(!No(e))return{problem:`descriptor must be an object at ${t}`};let s=e,n=s[Hu];if(n!==void 0)return ng(n);if(s.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(s.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(s.fieldType==="file"||s.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof s.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let i;switch(s.$type){case"any":i={};break;case"string":i={type:"string"},Array.isArray(s.enum)&&(i.enum=[...s.enum]);break;case"number":i={type:s.integer===!0?"integer":"number"},typeof s.min=="number"&&(i.minimum=s.min),typeof s.max=="number"&&(i.maximum=s.max);break;case"boolean":i={type:"boolean"};break;case"array":{if(i={type:"array"},s.itemType!==void 0){let r=rg(s.itemType,`${t}.items`);if(Ft(r))return r;i.items=r}typeof s.minItems=="number"&&(i.minItems=s.minItems),typeof s.maxItems=="number"&&(i.maxItems=s.maxItems);break}case"object":{if(i={type:"object"},s.props!==void 0){if(!je(s.props))return{problem:`malformed props at ${t}`};let r=qo(s.props,`${t}.properties`);if(Ft(r))return r;i.properties=r.properties,r.required.length>0&&(i.required=r.required)}break}case"union":{let r=Array.isArray(s.types)?s.types:[],c=[];for(let d=0;d<r.length;d+=1){let f=qn(r[d],`${t}.anyOf[${d}]`);if(Ft(f))return f;c.push(f)}i={anyOf:c};break}default:return{problem:`unsupported type "${String(s.$type)}" at ${t}`}}let o=ig(i,s);return s.nullable===!0?og(o):o},Ku=e=>{if(No(e))return qn(e,"$");if(je(e)){let t=qo(e,"$.properties");return Ft(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var ag=/^[A-Za-z0-9_.-]{1,128}$/,lg=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),Qu=globalThis,Vt=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Yu=e=>Vt(e)&&typeof e.$type=="string",Ju=e=>Vt(e)&&typeof e.registerTool=="function",Zu=e=>Vt(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,cg=()=>{let e=Qu.document;if(!Vt(e))return null;let t=e.modelContext;return Ju(t)?t:null},dg=()=>{let e=Qu.window;if(!Vt(e))return null;let t=e.toolManager;return Ju(t)?t:null},ug=()=>{let e=dg();if(e!==null)return{kind:"v2",registerTool:(s,n)=>e.registerTool(s,n)};let t=cg();return t!==null?{kind:"v1",registerTool:(s,n)=>t.registerTool(s,n)}:null};var Gu=(e,t,s)=>{let n=Ku(e);if(Zu(n))throw new Error(`webmcp: tool "${t}" has ${s} JSON Schema cannot express: ${n.problem}`);return n},Xu=(e,t,s)=>{if(Vt(e)&&!Yu(e)){let n=Object.keys(e),i=Object.values(e);if(!(i.some(Yu)||i.length>0&&!n.some(r=>lg.has(r)))){let r=Vo(e);if(Zu(r))throw new Error(`webmcp: tool "${t}" has ${s} schema that cannot be checked: ${r.problem}`);return Gu(r.type,t,s)}}return Gu(e,t,s)},pg=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},mg=e=>{if(typeof e.name!="string"||!ag.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=Xu(e.input,e.name,"an input"),s=e.output===void 0?void 0:Xu(e.output,e.name,"an output"),n=pg(e.annotations),i=async(c,d)=>{let f=Wu(t,c);if(!f.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${f.problem}`);return await e.execute(c,{signal:d?.signal??new AbortController().signal})},o={name:e.name,description:e.description,inputSchema:t,execute:i};e.title!==void 0&&(o.title=e.title),s!==void 0&&(o.outputSchema=s),n!==void 0&&(o.annotations=n);let r={description:e.description,inputSchema:t,outputSchema:s??{}};return e.title!==void 0&&(r.title=e.title),n!==void 0&&(r.annotations=n),{v1:o,v2:{name:e.name,naturalLanguageProperties:r,execute:i}}},ep=(e,t={})=>{let s=ug();if(s===null)return()=>{};let n=e.map(r=>mg(r)),i=n.map(()=>new AbortController),o=()=>{for(let r of i)r.abort()};t.signal?.aborted?o():t.signal?.addEventListener("abort",o,{once:!0});for(let r=0;r<n.length;r+=1){let c=i[r],d=s.kind==="v2"?n[r].v2:n[r].v1;c.signal.aborted||s.registerTool(d,{signal:c.signal})}return o};var tp=Cr({name:"tools",connected(){this.$own(ep(bl(q)))}});var sp={"/":{name:"video-projects",title:"Video",view:"video-projects-page"},"/project/:slug":{name:"video-project",title:"Video",view:"video-project-page"},"/templates":{name:"video-templates",title:"Video",view:"video-templates-page"}};var fg=()=>{let e=document.getElementById("video-dialogs");return e===null&&(e=document.createElement("div"),e.id="video-dialogs",document.body.append(e)),e},np=()=>{let e=ai.value,t=fg();if(e===null){t.replaceChildren();return}let s=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${s?"Confirm":"Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${s?"":'<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${s&&e.danger?"danger":"primary"}">${s?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let n=t.querySelector(".video-dialog-text");n!==null&&(n.textContent=e.text);let i=t.querySelector(".video-dialog-input");i!==null&&e.kind==="prompt"&&(i.value=e.value,i.placeholder=e.placeholder);let o=t.querySelector("lc-modal");o!==null&&(o.open=!0);let r=()=>{s?se.settle(!0):se.settle(i===null?e.value:i.value)},c=()=>se.settle(s?!1:null);t.querySelector(".video-dialog-cancel")?.addEventListener("click",c),t.querySelector(".video-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",c),i!==null&&i.addEventListener("keydown",d=>{d.key==="Enter"&&r()}),i?.focus()},ip=!1,op=()=>{ip||(ip=!0,ai.subscribe(np),np())};op();var Bo=class extends oe{render(){let t=Er.value,s=t?.name==="video-project",n=t?.name==="video-templates";return a`
      <main class="video-app ${s?"editing":"browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${()=>ws("/")}>Video</button>
          <span class="video-spacer"></span>
          ${s?a`<button class="video-link" @click=${()=>this._pick()}>Pick media</button>`:""}
          <button class="video-link ${n?"on":""}" @click=${()=>ws("/templates")}>Templates</button>
          <button class="video-link ${hg(t)?"on":""}" @click=${()=>ws("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
        <video-screen-recorder></video-screen-recorder>
      </main>
    `}async _pick(){let t=await Ml();if(t.length===0){se.message("No media picked.",{kind:"info"});return}for(let s of t)await R.insertItem({id:`asset:${s.uri}`,kind:"asset",label:s.name,icon:"image",category:s.kind,asset:{uri:s.uri,kind:s.kind,ext:s.ext}})}};function hg(e){return e?.name==="video-projects"}oe.register("app-root",Bo);var Uo=class extends oe.props({slug:l.string({defaultValue:""})}){render(){return a`<div class="video-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};oe.register("video-project-page",Uo);var Ho=class extends oe{render(){return a`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`}};oe.register("video-projects-page",Ho);var gg=[{value:"none",label:"No sound"},{value:"mic",label:"Microphone"},{value:"system",label:"System"}],bg=e=>{let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Wo=class extends oe{render(){if(!X.open.value)return a``;let t=X.state.value,s=t?.state==="recording",n=X.unavailable.value,i=X.error.value,o=X.busy.value,r=t?.seconds??0;return a`
      <lc-modal size="md" ?open=${!0}
        .closeOnBackdropClick=${!s}
        .closeOnEscape=${!s}
        @modal-close=${()=>{s||Ni()}}>
        <div slot="header" class="video-recorder-title">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Record screen
        </div>

        <div class="video-recorder-body">
          ${n!==""?a`<p class="video-recorder-note">${n}</p>`:a`
              <lc-segmented size="sm" .options=${gg} .value=${X.audio.value} ?disabled=${s||o}
                @change=${c=>{X.audio.value=c.detail.value}}></lc-segmented>
              <p class="video-recorder-elapsed">${s?`Recording \xB7 ${bg(r)}`:"Ready"}</p>
            `}
          ${i!==""?a`<p class="video-recorder-error">${i}</p>`:""}
        </div>

        <div slot="footer" class="video-recorder-actions">
          ${s?a`
              <lc-button class="video-recorder-stop" danger size="sm" ?disabled=${o}
                @click=${()=>Sl()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop
              </lc-button>
            `:a`
              <lc-button class="video-recorder-cancel" ghost size="sm" @click=${()=>Ni()}>Cancel</lc-button>
              <lc-button class="video-recorder-start" primary size="sm" ?disabled=${n!==""||o}
                @click=${()=>_l()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start
              </lc-button>
            `}
        </div>
      </lc-modal>
    `}};oe.register("video-screen-recorder",Wo);var Ko=class extends oe{render(){return a`<div class="video-page"><studio-templates-view></studio-templates-view></div>`}};oe.register("video-templates-page",Ko);var yg={app:Cl,models:[],seeds:[],controllers:[{name:"studio-doc",controller:R},{name:"studio",controller:q},{name:"tools",controller:tp}],routes:sp,views:["app-root","dialogs","project-page","projects-page","screen-recorder","templates-page"]},rp=yg;var vg=(e,t,s,n)=>import("./indexeddb-PI6QLI5X.js").then(async i=>{Pr("indexeddb")||Ir("indexeddb",i.default);let o=Ar("indexeddb",{name:e,appStore:t,version:1,models:s,isDefaultAdapter:n});return await o.init(),o}),Bn=class extends Dr{name="indexeddb";open(t,s,n,i,o){return vg(n.length>0?n:o?t.name:t.name+":"+s,s,i,o)}};var Yo="MODEL:GET",Go="MODEL:QUERY",Xo="MODEL:COUNT",Qo="MODEL:EXISTS",Jo="MODEL:FACETS",Zo="MODEL:ADD",er="MODEL:ADD_MANY",tr="MODEL:EDIT",sr="MODEL:REMOVE",nr="MODEL:REMOVE_MANY";var wg="abcdefghijklmnopqrstuvwxyz0123456789",ap=()=>{let e="";for(let t=0;t<15;t++)e+=wg[Math.floor(Math.random()*36)];return e},lp=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},xg=lp,cp=ap,ir=(e={})=>{xg=e.request??lp,cp=e.makeId??ap};var or=()=>cp();var xe=e=>{let t={};for(let[s,n]of e)t[s]=n;return t},Un=(e,t)=>{let s=new Map;return _s(e,(n,i)=>{i.relationship&&s.set(n,i)}),s.size===0?t:xe(Object.entries(t).flatMap(([n,i])=>{let o=s.get(n);return o===void 0?[[n,i]]:o.belongs?i===void 0?[[n,i]]:[[n,o.relationship==="belongs_many"&&Array.isArray(i)?i.map(Je):Je(i)]]:[]}))},$g=(e,t)=>{let s=[];return _s(e,(n,i)=>{if(t[n]!==void 0||i.defaultValue===void 0||i.relationship&&!i.belongs)return;let o=i.defaultValue;s.push([n,typeof o=="function"?o():o&&typeof o=="object"?structuredClone(o):o])}),s.length===0?t:xe([...Object.entries(t),...s])},dp=(e,t)=>{let s=new Set;return _s(e,(n,i)=>{i.immutable&&n!=="id"&&s.add(n)}),s.size===0?t:xe(Object.entries(t).filter(([n])=>!s.has(n)))},kg=e=>(e?ks(e,"id"):void 0)?.$type==="number",up=(e,t,s=null)=>t.id!==void 0&&t.id!==null?t:s!==null?xe([...Object.entries(t),["id",s()]]):kg(e)?t:xe([...Object.entries(t),["id",or()]]),pp=(e,t,s)=>{let n=t in e?e[t]:void 0,i=$g(n,Un(n,s)),{valid:o,errors:r}=Ms(e,t,i,{operation:"add"});if(!o)throw new Ss(t,r);return i},mp=(e,t,s,n,i)=>{let o=t in e?e[t]:void 0,r=Un(o,xe([...Object.entries(s),...Object.entries(n),["id",i]])),{valid:c,errors:d}=Ms(e,t,r,{operation:"edit"});if(!c)throw new Ss(t,d);return r};var fp=null;var _g=e=>typeof e=="string"&&e.startsWith("data:"),Sg=e=>{let[t="",s=""]=e.split(","),n=t.match(/:(.*?);/)?.[1]||"application/octet-stream",i=atob(s),o=new Uint8Array(i.length);for(let r=0;r<i.length;r++)o[r]=i.charCodeAt(r);return new Blob([o],{type:n})},hp=async(e,t,s)=>{let n=_g(t)?Sg(t):t;return n instanceof Blob?(await e.upload(n,s)).url:t},Mg=(e,t,s)=>new Promise((n,i)=>{let o=[...t],r=t.length;r===0&&n(o),t.forEach((c,d)=>{hp(e,c,s).then(f=>{o[d]=f,r-=1,r===0&&n(o)},i)})}),rr=async(e,t,s)=>{if(!fp||!e)return s;let n=fp,i=[];for(let o of Object.keys(e)){if(o.startsWith("$"))continue;let r=ks(e,o).fieldType,c=s[o];r==="file"?i.push([o,await hp(n,c,{field:o,model:t})]):r==="files"&&Array.isArray(c)&&i.push([o,await Mg(n,c,{field:o,model:t})])}return xe([...Object.entries(s),...i])};async function ar(e,t,s,n,i){if(i.length===0)return n;let o=ze(t,s);if(!o)return Qe.emit({type:"model_not_found",model:s}),n;let r=[];for(let c of i){let d=ii(o,c);if(!d){Qe.emit({type:"relationship_not_found",model:s,relationship:c});continue}if(!d.relationship){Qe.emit({type:"not_a_relationship",model:s,field:c});continue}try{r.push([c,await Cg(e,t,s,n,c,d)])}catch(f){$s.emit({type:"relationship_load_failed",model:s,relationship:c,error:f}),r.push([c,d.many?[]:null])}}return xe([...Object.entries(n),...r])}async function gp(e,t,s,n,i){if(!i||i.length===0||!n||n.length===0)return n;let o=ze(t,s);if(!o)return n;let r=[],c=[];for(let f of i){let m=ii(o,f);m?.polymorphic&&m?.relationship==="belongs"?r.push(f):c.push(f)}let d=n.map(f=>xe(Object.entries(f)));if(c.length>0){let f=[];for(let m of d)f.push(ar(e,t,s,m,c));d=await Promise.all(f)}for(let f of r){let m=`${f}Type`,v=[];for(let $=0;$<d.length;$++)v.push(null);let g=new Map;for(let $=0;$<d.length;$++){let T=d[$],S=T[m],M=Je(T[f]);if(!S||!M||!ze(t,S))continue;let p=g.get(S);p===void 0&&(p=new Map,g.set(S,p));let u=String(M),h=p.get(u);h===void 0?p.set(u,[$]):h.push($)}await Promise.all([...g.entries()].map(async([$,T])=>{let S=await e.getAll($,{where:{id:{in:[...T.keys()]}}});for(let M of S)for(let p of T.get(String(M.id))??[])v[p]=M})),d=d.map(($,T)=>{let S=[f,v[T]];return xe([...Object.entries($),S])})}return d}async function Cg(e,t,s,n,i,o){let{relationship:r,targetModel:c,many:d,polymorphic:f}=o;if(r==="belongs"&&f){let g=Je(n[i]);if(!g)return null;let $=`${i}Type`,T=n[$];return T?ze(t,T)?e.get(T,g):(Qe.emit({type:"polymorphic_model_not_found",model:s,field:i,targetModel:T}),null):(Qe.emit({type:"polymorphic_type_missing",model:s,field:i,typeField:$}),null)}let m=c;if(r==="belongs"){let g=Je(n[i]);return g?e.get(m,g):null}if(r==="belongs_many"){let g=n[i];return!Array.isArray(g)||g.length===0?[]:e.getAll(m,{where:{id:{in:g.map(Je)}}})}return r==="many"?e.getAll(m,{where:oi(s,n,o)}):r==="one"?(await e.getAll(m,{where:oi(s,n,o),limit:1}))[0]??null:(Qe.emit({type:"unknown_relationship_type",relationship:o.relationship}),d?[]:null)}var Hn=e=>e===void 0?{}:e,Wn=e=>e,bp=e=>({[Yo]:async({model:t,id:s,opts:n})=>{let i=Hn(n);return await e().get(t,s??i.where??null,i)},[Go]:async({model:t,opts:s})=>await e().query(t,Hn(s)),[Xo]:async({model:t,opts:s})=>await e().count(t,Hn(s)),[Qo]:async({model:t,where:s})=>await e().exists(t,s),[Jo]:async({model:t,fields:s,opts:n})=>await e().facets(t,s,Hn(n)),[Zo]:async({model:t,row:s,opts:n})=>await e().add(t,s,Wn(n)),[er]:async({model:t,rows:s,opts:n})=>await e().addMany(t,s,Wn(n)),[tr]:async({model:t,id:s,patch:n,opts:i})=>await e().edit(t,s,n,Wn(i)),[sr]:async({model:t,id:s,opts:n})=>await e().remove(t,s,Wn(n)),[nr]:async({model:t,where:s})=>await e().removeAll(t,s)}),lr=e=>{let t=bp(()=>e);return(s,n,i={})=>t[s]({model:n,...i})};var Eg=e=>typeof e=="string"||typeof e=="number",yp=e=>Object.fromEntries(Object.entries(e)),cr=(e,t,s,n)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(s,n)},vp=(e,t)=>{let s=e instanceof Error?e:new Error(String(e));return Reflect.set(s,"index",t),s},wp=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),Kn=e=>e===void 0?{}:e,Yn=e=>e===void 0?{}:e,Ig=(...e)=>xe(e.flatMap(t=>Object.entries(t)));function xp({models:e,databases:t={},defaultAdapter:s="indexeddb",changed:n=i=>xs.emit(i)}){let i=n??(()=>{}),o=new Map,r=new Map,c=()=>{r.clear();for(let[h,y]of Object.entries(e)){if(h.startsWith("$"))continue;let x=y.$extension?`ext:${y.$extension}`:y.$store||s,w=ze(t,x);w||console.warn(`[store] no "${x}" database for model "${h}"; using "${s}"`),o.set(h,w?x:s)}},d=h=>{let y=o.get(h),x=y?ze(t,y):void 0;if(!x)throw new Error(`Model "${h}" is not mapped to any database. Registered models: ${[...o.keys()].join(", ")}`);return x},f=h=>{let y=v(h)?.$shadow;return y?ze(t,y)??null:null},m=h=>{let y=r.get(h);if(y)return y;let x=v(h),w=d(h);for(let b of Rr(x))w=b(w,{model:h,schema:x,store:u,shadow:f(h),changed:i});return r.set(h,w),w},v=h=>ze(e,h),g=(h,y)=>v(h)?.$hooks?.[y],$=(h,y,x)=>{i({model:h,action:y,row:x})},T=(h,y,x={})=>({model:h,store:u,operation:y,...x}),S=async(h,y,x,w)=>{let b=g(h,y);if(!b)return x;let _=await cr(y,b,x,w);return _??x},M=async(h,y,x,w)=>{let b=g(h,y);b&&await cr(y,b,x,w)},p=async(h,y,x)=>{let w=v(h),b=await S(h,"beforeAdd",yp(y),T(h,"add",{importing:!!x.importing})),_=m(h),O=_.nextId,k=up(w,b,typeof O=="function"?()=>O.call(_,h,b):null);return rr(w,h,pp(e,h,k))},u={models:e,databases:t,defaultAdapter:s,adapterFor:m,baseAdapterFor:d,shadowFor:f,addDatabase(h,y){t[h]=y,c()},addModels(h){for(let y of Object.keys(h))y in e||(e[y]=h[y]);c()},supportsOperator(h,y){let x=m(h),w=x.supportsOperator;return typeof w=="function"?w.call(x,y):!1},async get(h,y,x){let w=x===void 0?{}:x,b=m(h),_=null,O=w.locale?{locale:w.locale}:{};if(Eg(y))_=await b.get(h,y,O);else if(y&&typeof y=="object"){let I={where:y,order:w.order,limit:1,total:!1};w.locale&&(I.locale=w.locale);let{rows:j}=await b.query(h,I),L=j[0]??null;_=L;let N=v(h)?.$heavy??[];L&&N.some(B=>!(B in L))&&(_=await b.get(h,L.id,O)??L)}if(!_)return null;let k=w.includes??[];return k.length&&(_=await ar(u,e,h,_,k)),w.fields?.length?Or([_],[...w.fields,...k])[0]:_},async query(h,y){let x=Kn(y);jr(x);let{includes:w}=x,b=wp(x,"includes"),{rows:_,total:O}=await m(h).query(h,b);return{rows:w?.length?await gp(u,e,h,_,w):_,total:O}},async getAll(h,y){let x=yp(Kn(y));return x.total=!1,(await u.query(h,x)).rows},async count(h,y){let x=Kn(y);return x.locale===void 0?m(h).count(h,x.where):m(h).count(h,x.where,{locale:x.locale})},async exists(h,y){let x=m(h),w=x.exists;return typeof w=="function"?w.call(x,h,y):await x.count(h,y)>0},async facets(h,y,x){let w=m(h),b=w.facets;return typeof b=="function"?b.call(w,h,y,Kn(x)):{}},async add(h,y,x){let w=Yn(x),b=await p(h,y,w),_=await m(h).insert(h,b,w);return $(h,"add",_),await M(h,"afterAdd",_,T(h,"add",{importing:!!w.importing})),_},async addMany(h,y,x){let w=Yn(x),b=m(h),_=[];for(let[j,L]of y.entries())try{_.push(await p(h,L,w))}catch(N){throw vp(N,j)}let O=[],k=b.insertMany;if(typeof k=="function")O=await k.call(b,h,_,w);else for(let[j,L]of _.entries())try{O.push(await b.insert(h,L,w))}catch(N){throw vp(N,j)}let I=T(h,"add",{importing:!!w.importing});for(let j of O)$(h,"add",j);for(let j of O)await M(h,"afterAdd",j,I);return O},async edit(h,y,x,w){let b=Yn(w),_=v(h),O=m(h),k=T(h,"edit",{id:y}),I=await S(h,"beforeEdit",Ig(Un(_,dp(_,x)),{id:y}),k),j=await O.get(h,y);if(!j)throw new Error(`Record ${y} not found in model "${h}"`);let L=await rr(_,h,mp(e,h,j,I,y)),N=wp(I,"id"),B;b.importing!==void 0?B=b.direct!==void 0?{importing:b.importing,direct:b.direct,patch:N}:{importing:b.importing,patch:N}:B=b.direct!==void 0?{direct:b.direct,patch:N}:{patch:N};let W=await O.update(h,L,B);return $(h,"edit",W),await M(h,"afterEdit",W,k),W},async remove(h,y,x){let w=Yn(x),b=m(h),_=T(h,"remove",{id:y}),O=g(h,"beforeRemove"),k=O||g(h,"afterRemove")?await b.get(h,y):null;return O&&await cr("beforeRemove",O,k,_)===!1?!1:(await b.delete(h,y,w),$(h,"remove",k??{id:y}),await M(h,"afterRemove",k,_),!0)},async removeAll(h,y){let x=await u.getAll(h,{where:y,fields:["id"]}),w=0;for(let b of x)await u.remove(h,b.id)&&(w+=1);return w},async truncate(h){let y=m(h),x=y.truncate;typeof x=="function"&&await x.call(y,h)},async runAfterAdd(h,y){await M(h,"afterAdd",y,T(h,"add"))},async exportData(){let h={};for(let y of o.keys())h[y]=(await d(y).query(y,{})).rows;return h},async importData(h){for(let[y,x]of Object.entries(h)){if(!o.has(y)){console.warn(`[store] import skips "${y}": no such model`);continue}Array.isArray(x)&&x.length&&await u.addMany(y,x,{importing:!0})}},async close(){for(let h of Object.values(t))await h.close()}};return c(),u}var $p=async(e,t,s=!1)=>{let n=Lr(e),i={};for(let r of zr(e,t,s))i[r.store]=await r.type.open(e.app,r.store,r.at,n,r.store==="main");let o=xp({models:n,databases:i,defaultAdapter:"main"});return ir({request:lr(o)}),o};var Gn=class{open(t,s,n){return $p(t,s,n)}};var kp=(e,t)=>{let s=[],n=0,i=0;for(let o=0;o<e.length;o++){let r=e[o];r==="["||r==="("?n++:r==="]"||r===")"?n--:r===t&&n===0&&(s.push(e.slice(i,o)),i=o+1)}return s.push(e.slice(i)),s},dr=e=>{if(typeof e!="string"||!e)return null;let t=kp(e,":"),s=[];for(let m of t){let v=s[s.length-1];v!==void 0&&v.includes("[")&&!Ag(v)?s[s.length-1]=`${v}:${m}`:s.push(m)}let n=s.pop(),i=s;if(n===void 0||n==="")return null;let o=!1;n.startsWith("!")?(o=!0,n=n.slice(1)):n.endsWith("!")&&(o=!0,n=n.slice(0,-1));let r=!1;n.startsWith("-")&&n.length>1&&!n.startsWith("-[")&&(r=!0,n=n.slice(1));let c=n,d=null,f=kp(n,"/");if(f.length>1){let m=f[f.length-1];(/^\d+(?:\.\d+)?$/.test(m)||/^\[.*\]$/.test(m))&&(d=m.startsWith("[")?m.slice(1,-1):m,c=f.slice(0,-1).join("/"))}return{raw:e,variants:i,important:o,negative:r,base:n,stem:c,modifier:d}},Ag=e=>{let t=0;for(let s of e)s==="["?t++:s==="]"&&t--;return t<=0},Nt=e=>{let t="",s=0;for(let n=0;n<e.length;n++){let i=e[n];e.slice(n,n+4).toLowerCase()==="url("&&s++,s>0&&i===")"&&s--,i==="\\"&&e[n+1]==="_"?(t+="_",n++):i==="_"&&s===0?t+=" ":t+=i}return Pg(t)},Pg=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,Q=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let s=/^([a-z-]+):(.+)$/.exec(t);return s&&!s[1].startsWith("--")&&Rg.has(s[1])?{type:s[1],value:Nt(s[2])}:{type:null,value:Nt(t)}},Rg=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var Mp=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,jg=new Set(["transparent","currentColor","inherit"]),Og=e=>Mp.test(e)||jg.has(e),Dg=e=>Mp.test(e),qt=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Lg=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},zg=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let s=Number(t[1])/Number(t[2])*100;return`${Number(s.toFixed(6))}%`};function Ye(e,t={},s={}){let{keywords:n={},fractions:i=!0,arbitraryTypes:o=["length","size","percentage"]}=s;if(n[e]!==void 0)return n[e];if(t[e]!==void 0)return t[e];let r=Lg(e);if(r!==null)return r;if(i){let d=zg(e);if(d!==null)return d}let c=Q(e);return c&&(c.type===null||o.includes(c.type))?c.type===null&&Dg(c.value)&&!c.value.startsWith("var(")?null:c.value:null}var gs=(e,t,s)=>{let n=t===void 0?{}:t;if(n[e]!==void 0)return n[e];let i=Q(e);return i?s!==null?s(i.value,i.type):i.value:null},_p=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},Sp=(e,t)=>{if(e[t]!==void 0)return _p(e[t]);let s=t.split("-");for(let n=s.length-1;n>0;n--){let i=s.slice(0,n).join("-"),o=s.slice(n).join("-"),r=e[i];if(r&&typeof r=="object"&&r[o]!==void 0)return _p(r[o])}return null},ur=(e,t)=>{if(t==null)return e;let s=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${s}, transparent)`},Xn=(e,t,s,n={})=>{let i=Sp(n,e),o=i!==null?i:Sp(s,e);if(o!==null)return ur(o,t);let r=Q(e);return r&&(r.type==="color"||r.type===null&&Og(r.value))?ur(r.value,t):null},Bt=(e,t={})=>{let s=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let i=Number(e);if(i<=s*2)return String(i/100)}let n=Q(e);return n&&(n.type===null||n.type==="number"||n.type==="percentage")?n.value:null};function Ce(e,t={}){let s=t.keywords===void 0?{}:t.keywords;if(s[e]!==void 0)return s[e];if(/^\d+$/.test(e))return e;let n=Q(e);return n&&(n.type===null||n.type==="number")?n.value:null}var Ue=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Fg={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},Vg=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),Qn=e=>Array.isArray(e)?e.join(","):e,gt=(e,t)=>{let s=Qn(t);return e.map(n=>`${n}:${s}`)},bt=" > :not([hidden]) ~ :not([hidden])",Ng={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},qg={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},pr=class{constructor(t,s){this.prefix=t,this.fn=s,this.order=0}},E=(e,t)=>new pr(e,t),Tp=e=>{let t=(p,u)=>h=>{if(h.negative&&!u.negative)return null;let y=Ye(h.restBase,e.spacing,u);return y===null?null:gt(p,h.negative?Ue(y):y)},s=(p,u)=>h=>{if(h.negative)return null;let y=Xn(h.restStem,h.modifier,e.colors,u);return y===null?null:gt(p,y)},n=(p,u,h,y)=>x=>{if(x.negative&&!h.negative)return null;let w=x.restBase===""?"DEFAULT":x.restBase,b=gs(w,u,y);return b===null?null:x.negative?typeof b=="string"?gt(p,Ue(b)):null:gt(p,b)},i=(p,u,h)=>[E(p,t([u],h)),E(`${p}x`,t([`${u}-left`,`${u}-right`],h)),E(`${p}y`,t([`${u}-top`,`${u}-bottom`],h)),E(`${p}t`,t([`${u}-top`],h)),E(`${p}r`,t([`${u}-right`],h)),E(`${p}b`,t([`${u}-bottom`],h)),E(`${p}l`,t([`${u}-left`],h))],o=p=>u=>{if(u.negative)return null;if(u.restBase==="")return gt(p,"1px");if(/^\d+(?:\.\d+)?$/.test(u.restBase))return gt(p,`${u.restBase}px`);let h=Q(u.restBase);return h&&(h.type==="length"||h.type==="line-width"||h.type===null&&qt(h.value))?gt(p,h.value):null},r=(p,u,h)=>y=>{if(y.negative)return null;let x=h?Bt(y.restBase):Ce(y.restBase);return x===null?null:[`${p}:${u}(${x})`]},c=(p,u)=>h=>{let y=null;if(/^\d+(?:\.\d+)?$/.test(h.restBase))y=`${h.restBase}deg`;else{let x=Q(h.restBase);x&&(x.type===null||x.type==="angle")&&(y=x.value)}return y===null?null:(h.negative&&(y=Ue(y)),u?[`${p}:${u}(${y})`]:[`${p}:${y}`])},d=p=>{let u=e.fontSize[p.restStem];if(u!==void 0){let y=Array.isArray(u)?u[0]:u,x=Array.isArray(u)?u[1]??null:null,b=(p.modifier!==null?Ye(p.modifier,e.spacing):null)??x;return b?[`font-size:${y}`,`line-height:${b}`]:[`font-size:${y}`]}let h=Q(p.restBase);return h&&(h.type==="length"||h.type==="absolute-size"||h.type==="relative-size"||h.type===null&&qt(h.value))?[`font-size:${h.value}`]:null},f=p=>u=>{if(u.negative)return null;let h=Xn(u.restStem,u.modifier,e.colors);return h===null?null:p==="from"?[`--tw-gradient-from:${h}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:p==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${h}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${h}`]},m=[E("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("z",p=>{let u=Ce(p.restBase,{keywords:{auto:"auto",...e.zIndex}});return u===null?null:[`z-index:${p.negative?Ue(u):u}`]}),E("order",p=>{let u=Ce(p.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return u===null?null:[`order:${p.negative?Ue(u):u}`]}),E("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),E("flex",p=>{let u=Q(p.restBase);return u?[`flex:${u.value}`]:null}),E("grow",p=>{let u=Ce(p.restBase);return u===null?null:[`flex-grow:${u}`]}),E("shrink",p=>{let u=Ce(p.restBase);return u===null?null:[`flex-shrink:${u}`]}),E("grid-cols",p=>{if(p.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(p.restBase))return[`grid-template-columns:repeat(${p.restBase}, minmax(0, 1fr))`];let u=Q(p.restBase);return u?[`grid-template-columns:${u.value}`]:null}),E("grid-rows",p=>{if(p.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(p.restBase))return[`grid-template-rows:repeat(${p.restBase}, minmax(0, 1fr))`];let u=Q(p.restBase);return u?[`grid-template-rows:${u.value}`]:null}),E("col-span",p=>p.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(p.restBase)?[`grid-column:span ${p.restBase} / span ${p.restBase}`]:null),E("col-start",p=>{let u=Ce(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-column-start:${u}`]}),E("col-end",p=>{let u=Ce(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-column-end:${u}`]}),E("col",p=>{if(p.restBase==="auto")return["grid-column:auto"];let u=Q(p.restBase);return u?[`grid-column:${u.value}`]:null}),E("row-span",p=>p.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(p.restBase)?[`grid-row:span ${p.restBase} / span ${p.restBase}`]:null),E("row-start",p=>{let u=Ce(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-row-start:${u}`]}),E("row-end",p=>{let u=Ce(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-row-end:${u}`]}),E("row",p=>{if(p.restBase==="auto")return["grid-row:auto"];let u=Q(p.restBase);return u?[`grid-row:${u.value}`]:null}),E("gap",t(["gap"],{})),E("gap-x",t(["column-gap"],{})),E("gap-y",t(["row-gap"],{})),E("space-x",p=>{let u=Ye(p.restBase,e.spacing);return u===null?null:{decls:[`margin-left:${p.negative?Ue(u):u}`],childSelector:bt,keyframes:null}}),E("space-y",p=>{let u=Ye(p.restBase,e.spacing);return u===null?null:{decls:[`margin-top:${p.negative?Ue(u):u}`],childSelector:bt,keyframes:null}}),E("divide-x",p=>p.restBase===""?{decls:["border-left-width:1px"],childSelector:bt,keyframes:null}:/^\d+$/.test(p.restBase)?{decls:[`border-left-width:${p.restBase}px`],childSelector:bt,keyframes:null}:null),E("divide-y",p=>p.restBase===""?{decls:["border-top-width:1px"],childSelector:bt,keyframes:null}:/^\d+$/.test(p.restBase)?{decls:[`border-top-width:${p.restBase}px`],childSelector:bt,keyframes:null}:null),E("divide",p=>{let u=Xn(p.restStem,p.modifier,e.colors,e.borderColor);return u===null?null:{decls:[`border-color:${u}`],childSelector:bt,keyframes:null}}),E("columns",p=>{let u=Ce(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`columns:${u}`]})],v=[];for(let p of m)v.push(p);for(let p of i("p","padding",{}))v.push(p);for(let p of i("m","margin",{negative:!0,keywords:{auto:"auto"}}))v.push(p);let g=[E("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),E("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("max-w",p=>{if(p.negative)return null;let u=/^screen-(.+)$/.exec(p.restBase);if(u&&e.screens[u[1]])return[`max-width:${e.screens[u[1]]}`];let h=e.maxWidth[p.restBase];if(h!==void 0)return[`max-width:${h}`];let y=Ye(p.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return y===null?null:[`max-width:${y}`]}),E("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("text",d),E("text",s(["color"],e.textColor)),E("font",n(["font-weight"],e.fontWeight,{},(p,u)=>u==="number"||u===null&&/^\d+$/.test(p)?p:null)),E("font",n(["font-family"],e.fontFamily,{},(p,u)=>u==="family-name"||u==="generic-name"||u===null?p:null)),E("leading",p=>{let u=e.lineHeight[p.restBase];if(u!==void 0)return[`line-height:${u}`];let h=Ye(p.restBase,e.spacing,{fractions:!1});return h===null?null:[`line-height:${h}`]}),E("tracking",n(["letter-spacing"],e.letterSpacing,{negative:!0},null)),E("line-clamp",p=>{let u=Ce(p.restBase);return u===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${u}`]}),E("indent",t(["text-indent"],{negative:!0})),E("decoration",s(["text-decoration-color"],{})),E("decoration",p=>{if(p.restBase==="auto")return["text-decoration-thickness:auto"];if(p.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(p.restBase))return[`text-decoration-thickness:${p.restBase}px`];let u=Q(p.restBase);return u&&(u.type==="length"||u.type===null&&qt(u.value))?[`text-decoration-thickness:${u.value}`]:null}),E("underline-offset",p=>{if(/^\d+$/.test(p.restBase))return[`text-underline-offset:${p.restBase}px`];let u=Q(p.restBase);return u?[`text-underline-offset:${u.value}`]:null}),E("bg",s(["background-color"],e.backgroundColor)),E("bg",p=>{let u=Q(p.restBase);return u?u.type==="url"||u.type==="image"||/^url\(/.test(u.value)?[`background-image:${u.value}`]:u.type==="length"||u.type==="size"?[`background-size:${u.value}`]:u.type==="position"?[`background-position:${u.value}`]:null:null}),E("from",f("from")),E("via",f("via")),E("to",f("to")),E("border",o(["border-width"])),E("border",s(["border-color"],e.borderColor)),E("border-x",o(["border-left-width","border-right-width"])),E("border-x",s(["border-left-color","border-right-color"],e.borderColor)),E("border-y",o(["border-top-width","border-bottom-width"])),E("border-y",s(["border-top-color","border-bottom-color"],e.borderColor)),E("border-t",o(["border-top-width"])),E("border-t",s(["border-top-color"],e.borderColor)),E("border-r",o(["border-right-width"])),E("border-r",s(["border-right-color"],e.borderColor)),E("border-b",o(["border-bottom-width"])),E("border-b",s(["border-bottom-color"],e.borderColor)),E("border-l",o(["border-left-width"])),E("border-l",s(["border-left-color"],e.borderColor)),E("border-spacing",t(["border-spacing"],{})),E("rounded",n(["border-radius"],e.borderRadius,{},null)),E("rounded-t",n(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),E("rounded-r",n(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-b",n(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-l",n(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-tl",n(["border-top-left-radius"],e.borderRadius,{},null)),E("rounded-tr",n(["border-top-right-radius"],e.borderRadius,{},null)),E("rounded-br",n(["border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-bl",n(["border-bottom-left-radius"],e.borderRadius,{},null)),E("outline",p=>{if(/^\d+$/.test(p.restBase))return[`outline-width:${p.restBase}px`];let u=Q(p.restBase);return u&&(u.type==="length"||u.type===null&&qt(u.value))?[`outline-width:${u.value}`]:null}),E("outline",s(["outline-color"],{})),E("outline-offset",p=>{let u=null;if(/^\d+$/.test(p.restBase))u=`${p.restBase}px`;else{let h=Q(p.restBase);h&&(u=h.value)}return u===null?null:[`outline-offset:${p.negative?Ue(u):u}`]}),E("shadow",n(["box-shadow"],e.boxShadow,{},(p,u)=>u===null||u==="shadow"?p:null)),E("ring",p=>{let u=null;return p.restBase===""?u="3px":/^\d+$/.test(p.restBase)&&(u=`${p.restBase}px`),u===null?null:[`box-shadow:0 0 0 ${u} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),E("ring",s(["--tw-ring-color"],{})),E("opacity",p=>{let u=Bt(p.restBase);return u===null?null:[`opacity:${u}`]}),E("blur",p=>{let u=gs(p.restBase===""?"DEFAULT":p.restBase,e.blur,null);return u===null?null:[`filter:blur(${Qn(u)})`]}),E("brightness",r("filter","brightness",!0)),E("contrast",r("filter","contrast",!0)),E("saturate",r("filter","saturate",!0)),E("hue-rotate",c("filter","hue-rotate")),E("drop-shadow",p=>{let u=gs(p.restBase===""?"DEFAULT":p.restBase,e.dropShadow,null);return u===null?null:[`filter:drop-shadow(${Qn(u)})`]}),E("backdrop-blur",p=>{let u=gs(p.restBase===""?"DEFAULT":p.restBase,e.blur,null);return u===null?null:[`backdrop-filter:blur(${Qn(u)})`]}),E("backdrop-brightness",r("backdrop-filter","brightness",!0)),E("backdrop-contrast",r("backdrop-filter","contrast",!0)),E("backdrop-saturate",r("backdrop-filter","saturate",!0)),E("backdrop-opacity",r("backdrop-filter","opacity",!0)),E("transition",p=>{let u=qg[p.restBase===""?"DEFAULT":p.restBase];if(u===void 0){let h=Q(p.restBase);return h?[`transition-property:${h.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${u}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),E("duration",p=>{if(/^\d+$/.test(p.restBase))return[`transition-duration:${p.restBase}ms`];let u=Q(p.restBase);return u?[`transition-duration:${u.value}`]:null}),E("delay",p=>{if(/^\d+$/.test(p.restBase))return[`transition-delay:${p.restBase}ms`];let u=Q(p.restBase);return u?[`transition-delay:${u.value}`]:null}),E("ease",n(["transition-timing-function"],e.transitionTimingFunction,{},null)),E("animate",p=>{if(p.restBase==="none")return["animation:none"];let u=Ng[p.restBase];if(u)return{decls:[`animation:${u[0]}`],childSelector:null,keyframes:u[1]};let h=Q(p.restBase);return h?[`animation:${h.value}`]:null}),E("translate-x",p=>{let u=Ye(p.restBase,e.spacing,{keywords:{full:"100%"}});return u===null?null:[`--tw-translate-x:${p.negative?Ue(u):u}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("translate-y",p=>{let u=Ye(p.restBase,e.spacing,{keywords:{full:"100%"}});return u===null?null:[`--tw-translate-y:${p.negative?Ue(u):u}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("rotate",c("rotate",null)),E("scale",p=>{let u=Bt(p.restBase);return u===null?null:[`scale:${u}`]}),E("scale-x",p=>{let u=Bt(p.restBase);return u===null?null:[`scale:${u} 1`]}),E("scale-y",p=>{let u=Bt(p.restBase);return u===null?null:[`scale:1 ${u}`]}),E("skew-x",c("transform","skewX")),E("skew-y",c("transform","skewY")),E("cursor",p=>{if(Vg.has(p.restBase))return[`cursor:${p.restBase}`];let u=Q(p.restBase);return u?[`cursor:${u.value}`]:null}),E("will-change",p=>{let u=Q(p.restBase);return u?[`will-change:${u.value}`]:null}),E("caret",s(["caret-color"],{})),E("accent",s(["accent-color"],{})),E("placeholder",s(["color"],{})),E("fill",s(["fill"],{})),E("stroke",s(["stroke"],{})),E("stroke",p=>{if(/^\d+$/.test(p.restBase))return[`stroke-width:${p.restBase}`];let u=Q(p.restBase);return u&&(u.type==="length"||u.type==="number"||u.type===null&&qt(u.value))?[`stroke-width:${u.value}`]:null}),E("aspect",p=>{let u=Q(p.restBase);return u?[`aspect-ratio:${u.value}`]:null}),E("object",p=>{let u=Q(p.restBase);return u?[`object-position:${u.value}`]:null}),E("content",p=>{let u=Q(p.restBase);return u?[`content:${u.value}`]:null}),E("align",p=>{let u=Q(p.restBase);return u?[`vertical-align:${u.value}`]:null}),E("list",p=>{let u=Q(p.restBase);return u?[`list-style-type:${u.value}`]:null})];for(let p of g)v.push(p);let $=new Map,T=0;for(let[p,u]of Object.entries(Fg))$.set(p,{decls:u.split(";"),childSelector:null,keyframes:null,order:T++});for(let p of v)p.order=T++;let S=p=>{let u=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(p);return u?{decls:[`${u[1]}:${u[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:T}:null};return{match:p=>{if(!p.negative&&!p.modifier){let u=$.get(p.base);if(u)return u}for(let u of v){let h=null;if(p.base===u.prefix?h="":p.base.startsWith(`${u.prefix}-`)&&(h=p.base.slice(u.prefix.length+1)),h===null)continue;let y=p.stem===u.prefix?"":p.stem.startsWith(`${u.prefix}-`)?p.stem.slice(u.prefix.length+1):h,x=u.fn({raw:p.raw,variants:p.variants,important:p.important,negative:p.negative,base:p.base,stem:p.stem,modifier:p.modifier,restBase:h,restStem:y});if(x!==null)return Array.isArray(x)?{decls:x,childSelector:null,keyframes:null,order:u.order}:{decls:x.decls,childSelector:x.childSelector,keyframes:x.keyframes,order:u.order}}return p.base.startsWith("[")?S(p.base):null}}};var mr=e=>{let t="";for(let s=0;s<e.length;s++){let n=e[s];s===0&&/\d/.test(n)?t+=`\\3${n} `:/[a-zA-Z0-9_-]/.test(n)?t+=n:t+=`\\${n}`}return t},Jn={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},Cp={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},Ep={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},Ip=e=>{let t=s=>parseInt(e[s]??"",10)||0;return(s,n)=>{let i=[],o="",r=[],c=0;for(let m of s){if(Jn[m]!==void 0){o+=Jn[m];continue}if(Cp[m]!==void 0){o+=Cp[m];continue}if(e[m]!==void 0){r.push(`(min-width: ${e[m]})`),c=Math.max(c,t(m));continue}if(m.startsWith("max-")&&e[m.slice(4)]!==void 0){let v=m.slice(4);r.push(`(max-width: ${parseInt(e[v]??"",10)-.02}px)`),c=Math.max(c,1e5+(1e5-t(v)));continue}if(Ep[m]!==void 0){let[v,g]=Ep[m];r.push(v),c=Math.max(c,g);continue}if(m==="dark"){i.push(":root.dark");continue}if(m==="ltr"||m==="rtl"){i.push(`[dir="${m}"]`);continue}if(m.startsWith("group-")){let v=Jn[m.slice(6)];if(v===void 0)return null;i.push(`.group${v}`);continue}if(m.startsWith("peer-")){let v=Jn[m.slice(5)];if(v===void 0)return null;i.push(`.peer${v} ~`);continue}if(m.startsWith("aria-")){let v=m.slice(5);v.startsWith("[")&&v.endsWith("]")?o+=`[aria-${Nt(v.slice(1,-1))}]`:o+=`[aria-${v}="true"]`;continue}if(m.startsWith("data-")){let v=m.slice(5);v.startsWith("[")&&v.endsWith("]")?o+=`[data-${Nt(v.slice(1,-1))}]`:o+=`[data-${v}]`;continue}if(m.startsWith("[")&&m.endsWith("]")){let v=Nt(m.slice(1,-1));if(!v.includes("&"))return null;let g=`.${mr(n)}${o}`,$=v.replaceAll("&",g);return{selector:i.length?`${i.join(" ")} ${$}`:$,medias:r,weight:c}}return null}let d=`.${mr(n)}${o}`;return{selector:i.length?`${i.join(" ")} ${d}`:d,medias:r,weight:c}}};var Zn=e=>{let t=new Map,s=new Set;for(let o of e){o.keyframes&&s.add(o.keyframes);let r=o.medias.join(" and "),c=t.get(r);c||t.set(r,c={weight:o.weight,rules:[]}),c.weight=Math.max(c.weight,o.weight),c.rules.push(o)}let n=Array.from(t.entries()).sort((o,r)=>o[0]===""?-1:r[0]===""?1:o[1].weight-r[1].weight||(o[0]<r[0]?-1:1)),i=[...Array.from(s).sort()];for(let[o,r]of n){r.rules.sort((d,f)=>d.order-f.order||(d.cls<f.cls?-1:d.cls>f.cls?1:0));let c=r.rules.map(d=>{let f=d.important?d.decls.map(m=>`${m} !important`).join(";"):d.decls.join(";");return`${d.selector}{${f}}`});o===""?i.push(...c):i.push(`@media ${o}{${c.join("")}}`)}return i.join(`
`)};var Bg=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,ei=e=>typeof e=="string"&&Bg.test(e.trim()),fr=(e={})=>{let t={};for(let[s,n]of Object.entries(e?.color??{}))ei(n)&&(t[s]=`var(--color-${s})`);for(let[s,n]of Object.entries(e?.text??{}))s==="color"||t[s]||!ei(n)||(t[s]=`var(--text-${s})`);return t},Ug=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"&&/^[\d.]+(?:rem|px|em)$/.test(n.trim())&&(t[s]=`var(--text-${s})`);return t},Ge=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),Ap={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:Ge("surface"),accent:Ge("accent"),inverse:Ge("inverse"),primary:Ge("primary"),secondary:Ge("secondary"),success:Ge("success"),danger:Ge("danger"),warning:Ge("warning"),info:Ge("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Hg={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},Oe={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Hg,...Ap},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},bs=(e,t,s=()=>!0)=>{let n={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"&&s(i,o)&&(n[i]=`var(--${t}-${i})`);return n},Wg=e=>{let t={};for(let[s,n]of Object.entries(e))typeof n=="string"&&!s.startsWith("on-")&&!e[`on-${s}`]&&(t[`on-${s}`]=`var(--color-on-${s})`);return t},Kg=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"?t[s]=n:typeof n=="number"&&(t[s]=String(n));return t},ys=(e={},t={})=>{let s=t.palette===void 0?null:t.palette,n=fr(e),i=fr({color:e?.color}),o=s!==null?{...s,...Oe.colors}:{...Oe.colors};for(let[r,c]of Object.entries({...n,...Wg(i)})){let d=o[r];o[r]=d&&typeof d=="object"?{...d,DEFAULT:c}:c}return{...Oe,screens:{...Oe.screens,...Kg(e?.screens)},colors:o,spacing:{...Oe.spacing,...bs(e?.spacing,"spacing")},borderRadius:{...Oe.borderRadius,...bs(e?.radius,"radius")},boxShadow:{...Oe.boxShadow,...bs(e?.shadow,"shadow")},lineHeight:{...Oe.lineHeight,...bs(e?.leading,"leading")},fontSize:{...Oe.fontSize,...Ug(e?.text)},fontFamily:{...Oe.fontFamily,...bs(e?.font,"font",(r,c)=>r!=="google"&&r!=="size"&&!/^\d/.test(c)&&!ei(c))}}};var hr=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var Pp=(e={})=>{let t=e.theme===void 0?ys():e.theme,s=e.safelist===void 0?[]:e.safelist,n=Tp(t),i=Ip(t.screens),o=new Map,r=f=>{if(o.has(f))return o.get(f)??null;let m=c(f);return o.set(f,m),m},c=f=>{let m=dr(f);if(!m)return null;let v=n.match(m);if(!v)return null;let g=i(m.variants,f);return g?{cls:f,selector:v.childSelector!==null?g.selector+v.childSelector:g.selector,medias:g.medias,weight:g.weight,decls:v.decls,order:v.order,important:m.important,keyframes:v.keyframes===null?void 0:v.keyframes}:null};return{compile:r,generate:(f=[])=>{let m=[],v=[],g=[],$=new Set;for(let T of[...s,...f]){if($.has(T))continue;$.add(T);let S=r(T);S?(m.push(T),g.push(S)):v.push(T)}return{css:Zn(g),matched:m,unknown:v}},stringify:Zn,theme:t}};var Rp=(e,t={})=>{let s=t.doc??globalThis.document,n=t.raf??(b=>requestAnimationFrame(b)),i=t.preflight??!0,o=new Set,r=[],c=null,d=!1,f=null,m=()=>c||(c=s.querySelector("style[data-tw-runtime]"),c||(c=s.createElement("style"),c.setAttribute("data-tw-runtime",""),s.head.appendChild(c)),c),v=()=>{d=!1;let b=e.stringify(r),_=i?`${hr}
${b}`:b;m().textContent=_},g=()=>{d||(d=!0,n(v))},$=b=>{if(o.has(b))return;o.add(b);let _=e.compile(b);_?(r.push(_),g()):/[:[/]/.test(b)&&/[a-z]/i.test(b)&&!/^[a-z]+\/[a-z.+-]+$/.test(b)&&console.warn(`[tw] unknown class: ${b}`)},T=b=>{for(let _ of b)$(_)},S=b=>{if(b.classList)for(let _ of b.classList)$(_)},M=b=>{if(S(b),b.querySelectorAll)for(let _ of b.querySelectorAll("[class]"))S(_)},p=b=>{for(let _ of b)if(_.type==="attributes")S(_.target);else for(let O of _.addedNodes)O.nodeType===1&&M(O)},u={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},h=typeof WeakSet<"u"?new WeakSet:null,y=b=>{!b||h?.has(b)||(h?.add(b),M(b),f?.observe(b,u))};return{start:()=>{typeof MutationObserver<"u"&&(f=new MutationObserver(p)),y(s.documentElement),g()},stop:()=>{f?.disconnect(),f=null},addClasses:T,flush:v,seen:o,unknown:()=>[...o].filter(b=>!e.compile(b))}};var ti=class{runtime=null;start(t){if(this.runtime!==null)return;let s=Pp({theme:ys(t)}),n=Rp(s);n.start(),this.runtime=n}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await Fr(rp,{adapters:[new Bn],stores:new Gn,utilities:new ti});
