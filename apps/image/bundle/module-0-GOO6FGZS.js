import{a as In,b as ye}from"./chunk-RLMQLNA7.js";import{a as G}from"./chunk-PC5JY5LK.js";import{A as Os,B as _,a as Ts,b as de,c as Ve,d as li,e as pr,f as mr,g as fr,h as hr,i as pi,j as mi,k as fi,l as Ps,m as js,n as lt,o as Xe,p as Je,q as gr,r as oe,s as ct,t as Ds,u as br,v as yr,w as hi,x as vr,y as gi,z as xr}from"./chunk-KBPIRAAJ.js";import{j as cr,k as dr,l as ur}from"./chunk-AYPHOFM4.js";import"./chunk-E6TYPEML.js";import{$ as Bn,A as Mn,Aa as tr,B as En,C as ai,D as Fe,E as Ye,Sa as or,Ta as nr,Va as at,Wa as V,X as Nn,a as hn,aa as qn,b as Re,ba as Un,c as gn,ca as Ge,d as ke,e as bn,ea as Wn,f as yn,fa as Hn,g as vn,ga as Ms,h as xn,ha as Es,i as Le,ia as Kn,j as Yt,k as Gt,l as Xt,la as Yn,m as vs,ma as Gn,n as xs,na as Xn,o as $s,oa as Jn,p as ws,q as $n,r as be,ra as Is,s as Mt,sa as Qn,t as Et,ta as ci,u as Jt,ua as Zn,v as Cn,va as er,x as Tn,xa as Ie,y as Qt,z as Zt}from"./chunk-YI4VJQLM.js";import{c as ir,d as sr,e as Pt,g as di,h as ui,k as rt,m as rr,o as As,p as ar,q as lr}from"./chunk-JIFST5VY.js";import{e as ys,h as wn,j as kn,o as ks,p as _n,q as Sn,t as _s,u as Q}from"./chunk-3IBSL6BB.js";import{a as un,d as l,j as O,m as a,o as fn,r as ie,s as S,t as ne}from"./chunk-LMEMUMMH.js";import{a as ce,d as Oe,e as pn,f as mn}from"./chunk-TNOC6UAQ.js";import{Aa as zn,Ba as oi,Ca as Fn,Da as ni,Fa as he,Ga as Ke,Ha as ri,Ia as At,Ja as re,La as Vn,O as It,P as Dn,T as Ss,a as ot,d as An,da as ze,ia as ti,j as Pn,s as ei,ta as ii,ua as On,v as jn,va as Rn,wa as si,xa as Cs,ya as nt,za as Ln}from"./chunk-WEV3W4ET.js";import"./chunk-LVRRAJ5F.js";import"./chunk-SQE76S5B.js";var Rs=class{values={};string(t){let i=this.values[t];return typeof i=="string"?i:void 0}flag(t){return this.values[t]===!0}list(t){let i=this.values[t];return Array.isArray(i)?i.filter(s=>typeof s=="string"):[]}},Ls=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Rs;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let i=t.locales??[];if(this.locales=i.length>0?[...i]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=ys(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let s={};s.main={};let o=t.stores??{};for(let r of Object.keys(o))s[r]=o[r]??{};this.stores=s,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let n=t.profiles??{};for(let r of Object.keys(n))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=n,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},$r=e=>new Ls(e);var Zd=e=>({postMessage:(t,i)=>e.postMessage(t,i),on:(t,i)=>{let s=o=>i(t==="message"?{data:o}:{error:o});return e.on(t,s),()=>e.off?.(t,s)},start:()=>e.start?.()}),bi=e=>{if(typeof e!="object"&&typeof e!="function"||e===null)throw new TypeError("portOf expects something with postMessage");let t=e;if(typeof t.postMessage!="function")throw new TypeError("portOf expects something with postMessage");if(typeof t.addEventListener=="function")return t;if(typeof t.on=="function")return Zd(t);throw new TypeError("portOf expects something with addEventListener or on")},Ne=(e,t,i)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,i),()=>e.removeEventListener?.(t,i);if(typeof e.on=="function"){let s=e.on(t,i);return typeof s=="function"?s:()=>{}}throw new TypeError("port has no addEventListener or on")};var eu=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},s=JSON.parse(JSON.stringify(e)??"{}");if(typeof s=="object"&&s!==null&&!Array.isArray(s)){let o=s;for(let n of Object.keys(o))t[n]=o[n]}return t},tu=e=>{let t=new Error(e.message);t.name=e.name;for(let i of Object.keys(e))i!=="name"&&i!=="message"&&Reflect.set(t,i,e[i]);return t},yi=e=>e.data,vi=(e,t)=>({dispose:Ne(e,"message",s=>{let o=yi(s);if(typeof o!="object"||o===null)return;let n=o;if(n.kind!=="request"||typeof n.id!="string"||typeof n.name!="string")return;let r=n.id,c=n.name,d=n.payload,f=h=>e.postMessage(h),p=t[c];if(typeof p!="function"){f({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let b={progress:h=>e.postMessage({kind:"progress",id:r,value:h})};Promise.resolve().then(()=>p(d,b)).then(h=>f({kind:"response",id:r,ok:!0,value:h}),h=>f({kind:"response",id:r,ok:!1,error:eu(h)}))})}),_e=(e,t={})=>{let i=t.timeoutMs??5e3,s=t.idPrefix??"",o=0,n=!1,r=new Map,c=C=>{let T=r.get(C);if(T)return r.delete(C),T.timer!==null&&clearTimeout(T.timer),T},d=Ne(e,"message",C=>{let T=yi(C);if(typeof T!="object"||T===null)return;let u=T;if(typeof u.id!="string")return;if(u.kind==="progress"){let M=r.get(u.id);M&&M.onProgress?.(u.value);return}if(u.kind!=="response")return;let m=c(u.id);m&&(u.ok?m.resolve(u.value):m.reject(tu(u.error??{name:"Error",message:"the request failed"})))}),f=()=>{if(n)return;n=!0;let C=[...r.values()];r.clear();for(let T of C)T.timer!==null&&clearTimeout(T.timer),T.reject(new Error(`rpc: closed with request "${T.name}" in flight`));d()},p=Ne(e,"error",f),b=Ne(e,"messageerror",f),h=(C,T,u={})=>{if(n)return Promise.reject(new Error(`rpc: request "${C}" sent after close`));let m=`${s}${o++}`,M=u.timeoutMs??i;return new Promise((R,j)=>{let $={name:C,resolve:R,reject:j,timer:null,onProgress:u.onProgress};M>0&&($.timer=setTimeout(()=>{let g=c(m);g&&g.reject(new Error(`rpc: request "${C}" timed out after ${M}ms`))},M)),r.set(m,$);try{e.postMessage({kind:"request",id:m,name:C,payload:T},u.transfer)}catch(g){let A=c(m);A&&A.reject(g instanceof Error?g:new Error(String(g)))}})},y=(C,T,u={})=>{e.postMessage({kind:"request",id:`${s}${o++}`,name:C,payload:T},u.transfer)},I=()=>{p(),b()};return{request:h,post:y,close:()=>{f(),I()}}},dt=(e,t)=>{let i=[],s=new Map,o=!1,n=0;for(let c of Object.keys(t)){let d=t[c];d!==void 0&&(s.set(c,d),i.push(d.on(f=>{o||e.postMessage({kind:"event",event:c,value:f})})))}let r=Ne(e,"message",c=>{let d=yi(c);if(typeof d!="object"||d===null)return;let f=d;if(f.kind!=="event"||typeof f.event!="string")return;let p=s.get(f.event);if(!p){n++;return}o=!0;try{p.emit(f.value)}finally{o=!1}});return{dispose:()=>{r();for(let c of i)c()},ignored:()=>n}},Qe=(e,t,i,s)=>{let o=s.owner,n=[],r=!0;o&&n.push(i.subscribe(d=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:d})}));let c=Ne(e,"message",d=>{let f=yi(d);if(typeof f!="object"||f===null)return;let p=f;if(p.signal===t){if(o&&p.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:i.peek()});return}!o&&p.kind==="mirror"&&(i.value=p.value)}});return n.push(c),o||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let d of n)d()}}};var iu=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var wr=new WeakMap,kr=null,xi=(e=3e3)=>new Promise(t=>{let i=Date.now(),s=()=>{let o=globalThis.carlos;if(o!==void 0){let n=wr.get(o);if(n!==void 0){kr=n,t(n.carlos);return}let r=_e(o.port),c={};for(let h of iu)c[h]=ce();dt(o.port,c);let d=null,p={present:!0,ready:r.request("app.info",[]).then(h=>(h!==null&&typeof h=="object"&&(d=h),h)),can:h=>d!==null&&Array.isArray(d.capabilities)&&d.capabilities.includes(h),request:(h,y)=>r.request(h,y===void 0?[]:y),on:(h,y)=>c[h]?.on(y)??(()=>{}),port:o.port},b={port:o.port,carlos:p};wr.set(o,b),kr=b,t(p)}else Date.now()-i>e?t(null):setTimeout(s,20)};s()});var $i=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},su=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),wi=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(i=>i+i).join(""):null},pt=(e,t,i)=>{let[s,o]=[$i(e),$i(t)];return su(s.map((n,r)=>n*i+o[r]*(1-i)))},mt=e=>{let t=n=>{let r=n/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[i,s,o]=$i(e);return .2126*t(i)+.7152*t(s)+.0722*t(o)},ut=(e,t)=>{let[i,s]=[mt(e),mt(t)].sort((o,n)=>n-o);return(i+.05)/(s+.05)};var zs=(e,t,i)=>{for(let s=.5;s<=1;s+=.02){let o=pt(e,t,s);if(ut(o,t)>=i)return o}return e},_r=(e,t)=>{let[i,s,o]=$i(e);return`rgba(${i}, ${s}, ${o}, ${t})`},ou=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),nu=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Fs=(e,t="calm")=>{let i=e.roles??{},s=i.ground??e.ground??"";if(t==="bold"){let o=i.text??e.ink??"",n=mt(s)<.03?i.accent??e.accent??o:o;return{layer:n,layerText:s,layerText2:zs(s,n,4.5),layerQuiet:pt(s,n,.1),layerPrimary:s,onLayerPrimary:n}}return e.scheme==="light"||mt(s)>.4?nu:ou},Sr=(e,t,i="calm")=>{let{ground:s,ink:o,accent:n,scheme:r}=e,c=p=>pt(o,s,p),d=ut(s,n)>=4.5?s:["#ffffff","#000000"].sort((p,b)=>ut(b,n)-ut(p,n))[0],f={ground:s,bar:c(.025),pane:c(.04),surface:c(.06),chrome:c(.09),raised:c(.11),field:pt("#000000",s,r==="dark"?.12:.05),hover:c(.14),scrim:_r(pt("#000000",s,.7),.6),text:o,text2:zs(o,s,4.5),text3:zs(o,s,3),accent:n,onAccent:d,accentSoft:_r(n,.2),accentText:ut(n,s)>=4.5?n:o,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...f,...Fs({...e,roles:f},i)}};var jt=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Cr="cobalt";var Tr=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var ru=(e,t="calm")=>{let i=jt[e.scheme==="dark"?"night":"day"].roles;return Sr(e,{secure:i.secure,warning:i.warning,danger:i.danger,shadow1:i.shadow1,shadow2:i.shadow2,shadow3:i.shadow3,shadow4:i.shadow4},t)},ki=(e,t={})=>{let i=(typeof e=="string"?jt[e]:void 0)??jt[Cr],s=t.layers==="bold"?"bold":"calm",o=wi(t.ground),n=wi(t.ink),r=wi(t.accent);if(o===null&&n===null&&r===null)return{...i,roles:{...i.roles,...Fs(i,s)}};let c={scheme:o===null?i.scheme:mt(o)>.35?"light":"dark",ground:o??i.ground,ink:n??i.ink,accent:r??n??i.accent};return{...i,...c,roles:ru(c,s)}};var _i=e=>{let t=e.roles,i=o=>t[o]??"",s=Object.fromEntries(Object.entries(Tr).map(([o,n])=>["app-"+o,e.apps[n]??n]));return{name:"carlos-"+e.id,canvas:{background:i("ground"),backdrop:i("scrim")},text:{color:i("text"),secondary:i("text2"),muted:i("text3"),accent:i("accentText")},color:{primary:i("accent"),"on-primary":i("onAccent"),"primary-soft":i("accentSoft"),bar:i("bar"),pane:i("pane"),surface:i("surface"),chrome:i("chrome"),raised:i("raised"),field:i("field"),hover:i("hover"),layer:i("layer"),"layer-text":i("layerText"),"layer-text-secondary":i("layerText2"),"layer-quiet":i("layerQuiet"),"layer-primary":i("layerPrimary"),"on-layer-primary":i("onLayerPrimary"),success:i("secure"),warning:i("warning"),danger:i("danger"),...e.apps,...s},border:{color:i("hover"),width:"1px"},shadow:{1:i("shadow1"),2:i("shadow2"),3:i("shadow3"),4:i("shadow4"),field:"none",box:i("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":i("hover"),"checked-track-background":i("accent"),"thumb-background":i("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":i("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:i("text2"),"hover-color":i("text"),"hover-background":i("hover"),"selected-background":i("accent"),"selected-color":i("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":i("text3"),shadow:"none","focus-shadow":"none","focus-background":i("field"),transition:"none"},search:{background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","icon-color":i("text3"),placeholder:i("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:i("hover"),color:i("text"),"default-hover-background":i("chrome"),"primary-background":i("accent"),"primary-border-color":i("accent"),"primary-color":i("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":i("text"),"track-background":i("hover")},"empty-state":{gap:"0",padding:"16px",color:i("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:i("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":i("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":i("text3"),"hover-background":i("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:i("raised"),"border-width":"0","text-gap":"2px","label-color":i("text"),"description-color":i("text2"),"control-gap":"12px"}}}};var kh=new Map(Object.entries(jt.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var au=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],lu=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],cu=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],du={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},Mr=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,i=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,s=e<600?"phone":"desktop",o=e<600?"compact":e<1200?"medium":"expanded";return{mode:s,size:o,width:e,height:t,input:{touch:i,keyboard:!i,pointer:!i}}},uu={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},pu=ki("night"),mu={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},fu=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],hu={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},gu={present:!0,level:76,charging:"no"},bu=e=>{let t=e,i=new Set;return{get value(){return t},set value(s){if(!Object.is(t,s)){t=s;for(let o of[...i])o(t)}},peek:()=>t,subscribe:s=>(i.add(s),s(t),()=>i.delete(s))}},yu=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Er=({id:e,name:t,kind:i=yu(e),answers:s={}})=>{let o=globalThis;if(o.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof o.__carlosDev=="object"&&o.__carlosDev!==null?o.__carlosDev:{},c="carlos:game:"+e+":save",d="carlos:game:"+e+":progress",f=new Map,p=k=>{try{let z=globalThis.localStorage?.getItem(k);if(z!==void 0)return z}catch{}return f.get(k)??null},b=(k,z)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(k,z);return}}catch{}f.set(k,z)},h={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},y={...uu},I={layout:"lines",marks:"square"},C={top:44,bottom:62},T={name:"Alan"},u={messages:"names",task:"title",weather:!0,music:!0,live:!0},m=fu.map(k=>({...k})),M=JSON.parse(JSON.stringify(mu)),R=JSON.parse(JSON.stringify(hu)),j={...gu},$={online:!0,wifi:!0,cell:!0},g={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},A=g,B=k=>g.playing?g.position+(k-g.at)/1e3:g.position,x=()=>A===null?null:{...g},E=()=>({theme:{...y},options:{...I},insets:{...C},person:{...T},now:Date.now()}),D={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},F=()=>({...D,figures:D.figures.map(k=>({...k}))}),U=(k,z)=>{let K=Array.isArray(k)?k:[k];return String(K[z])},W=k=>(k==="pause"?D.state="paused":k==="resume"&&(D.state="recording"),F()),H=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],q=40,v=()=>H.map(k=>k.action===null?{...k}:{...k,action:{...k.action}}),P=(k,z)=>{let K=H[0];return K!==void 0&&K.action!==null&&k==="fitness"&&z==="count"&&(q+=20,K.text="6,240 steps \xB7 "+String(q)+" push-ups"),v()},L=[],J=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],te=k=>({...k,tags:[...k.tags]}),se=k=>({...te(k),paths:[k.name],missing:!1}),De=[],fe=k=>{let z=Array.isArray(k)?k[0]:k;return typeof z=="object"&&z!==null&&!Array.isArray(z)?z:{}},Me=new Map,_t=k=>{if(typeof k!="string")throw new Error("nothing to write");let z=atob(k),K=new Uint8Array(z.length);for(let Z=0;Z<z.length;Z+=1)K[Z]=z.charCodeAt(Z);return K},Kd=k=>{let z="";for(let K of k)z+=String.fromCharCode(K);return btoa(z)};Me.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Me.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let Yd={"app.info":()=>({...h}),"system.battery":()=>({...j}),"system.network":()=>({...$}),notify:()=>null,"lock.info":()=>({theme:{...y},privacy:{...u},pinRequired:!1,now:Date.now()}),"lock.lines":()=>m,"lock.glance":()=>M,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>x(),"lock.music.toggle":()=>{let k=Date.now();return Object.assign(g,{position:B(k),at:k,playing:!g.playing}),x()},"lock.music.next":()=>x(),"lock.music.previous":()=>x(),"lock.workout":()=>F(),"lock.workout.control":k=>W(U(k,0)),"lock.live":()=>v(),"lock.live.action":k=>P(U(k,0),U(k,1)),"home.info":()=>E(),"home.lines":()=>m,"home.apps":()=>R,"home.music":()=>x(),"home.music.toggle":()=>{let k=Date.now();return Object.assign(g,{position:B(k),at:k,playing:!g.playing}),x()},"home.music.next":()=>x(),"home.music.previous":()=>x(),"home.workout":()=>F(),"home.workout.control":k=>W(U(k,0)),"home.live":()=>v(),"home.live.action":k=>P(U(k,0),U(k,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":k=>(typeof document<"u"&&(document.title=String(k)),null),"games.save":k=>(b(c,JSON.stringify(k)),!0),"games.load":()=>{let k=p(c);if(k===null)return null;try{return{data:JSON.parse(k),intact:!0}}catch{return null}},"games.progress":k=>(b(d,JSON.stringify(k)),!0),"games.progressRead":()=>{let k=p(d);if(k===null)return null;try{return{progress:JSON.parse(k),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":k=>{let z={tap:10,drop:30,win:80},K=globalThis.navigator;return typeof K?.vibrate=="function"&&K.vibrate(z[String(k)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":k=>{let z=fe(k),K=String(z.path??""),Z=Me.get(K);if(Z===void 0)throw new Error("no such file");return z.as==="bytes"?{data:Kd(Z)}:{text:new TextDecoder().decode(Z)}},"files.write":k=>{let z=fe(k),K=String(z.path??""),Z=typeof z.text=="string"?new TextEncoder().encode(z.text):_t(z.data);return Me.set(K,Z),!0},"files.stat":k=>{let z=String(fe(k).path??""),K=Me.get(z);return K===void 0?z.length===0||z.endsWith("/Projects")||z.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:K.length,mtime:Date.now()}},"media.pick":()=>({items:J.slice(0,2).map(te)}),"media.transcode":k=>{let z=fe(k),K=String(z.path??""),Z=typeof z.to=="string"?z.to:K.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>st["media.transcode"].emit({input:K,output:Z,pct:100,state:"done"}),0),{path:Z}},"library.list":()=>({items:J.map(te),total:J.length}),"library.search":k=>{let z=String(fe(k).query??"").toLowerCase();return J.filter(K=>K.title.toLowerCase().includes(z)||K.name.toLowerCase().includes(z)).map(te)},"library.get":k=>{let z=fe(k),K=typeof z.path=="string"?z.path.split("/").pop()??"":"",Z=K.length>0?J.find(Ee=>Ee.name===K):J.find(Ee=>Ee.hash===String(z.hash??""));return Z===void 0?null:se(Z)},"library.thumbs":()=>({thumbs:[]}),"library.update":k=>{let z=fe(k),K=J.find(Z=>Z.hash===String(z.hash??""));if(K===void 0)throw new Error("no such asset");return typeof z.title=="string"&&(K.title=z.title),Array.isArray(z.tags)&&(K.tags=z.tags.map(String)),typeof z.notes=="string"&&(K.notes=z.notes),se(K)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":k=>{let z=String(fe(k).hash??""),K=J.find(Z=>Z.hash===z);return K!==void 0&&K.hasTranscript?{text:"A field recording."}:null},"library.transcribe":k=>{let z=String(fe(k).hash??"");if(J.find(Qd=>Qd.hash===z)===void 0)throw new Error("no such asset");let Z="dev-transcribe-"+String(De.length+1),Ee={id:Z,hash:z,state:"done",pct:100};return De.push(Ee),setTimeout(()=>st["library.transcribe"].emit({...Ee}),0),{id:Z}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:De.map(k=>({...k}))}),"tasks.contribute":k=>{let z=fe(k).tasks;return L=Array.isArray(z)?z.filter(K=>typeof K=="object"&&K!==null).map(K=>({...K})):[],!0},"tasks.contributed":()=>({tasks:L.map(k=>({...k}))})},an=i==="home"?cu:i==="lockscreen"?lu:["system.battery","system.theme","system.window"],St={},Gd={"lock.theme":y,"lock.lines":m,"lock.music":x(),"lock.workout":F(),"lock.live":v(),"lock.glance":M,"home.info":E(),"home.lines":m,"home.apps":R,"home.music":x(),"home.workout":F(),"home.live":v(),"system.battery":j,"system.theme":pu,"system.window":Mr()};for(let k of an){let z=s[k];St[k]=bu(z===void 0?Gd[k]:z())}let ln={};for(let k of au){let z=s[k]??Yd[k];ln[k]=(...K)=>{console.info("carlos (dev):",k);let Z=z===void 0?null:z(...K),Ee=St[du[k]??k];return Ee!==void 0&&(Ee.value=Z),Z}}let st={"lock.pin":ce(),"lock.wake":ce(),"app.paused":ce(),"app.resumed":ce(),"library.changed":ce(),"library.transcribe":ce(),"media.transcode":ce(),"tasks.done":ce()},cn=new MessageChannel,Ct=cn.port1,Kt=cn.port2,Tt=[vi(Ct,ln)];for(let k of an){let z=St[k];z!==void 0&&Tt.push(Qe(Ct,k,z,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let k=()=>{let z=St["system.window"];z!==void 0&&(z.value=Mr())};globalThis.addEventListener("resize",k),Tt.push({dispose:()=>globalThis.removeEventListener("resize",k)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let k=()=>st[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",k),Tt.push({dispose:()=>document.removeEventListener("visibilitychange",k)})}Tt.push(dt(Ct,st));let bs=_e(Kt,{idPrefix:"dev:"}),Xd=bs.request("app.info",[]);o.carlos={present:!0,ready:Xd,can:()=>!0,request:(k,z)=>bs.request(k,z===void 0?[]:z),on:(k,z)=>st[k]?.on(z)??(()=>{}),port:Kt};let dn=(k,z)=>{let K=St[k];K!==void 0?K.value=z:st[k]?.emit(z),k==="lock.theme"&&Object.assign(y,z)},Jd=()=>{for(let k of Tt)try{k.dispose()}catch{}bs.close(),typeof Ct.close=="function"&&Ct.close(),typeof Kt.close=="function"&&Kt.close(),Reflect.get(globalThis,"carlos")===o.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:dn}),{emit:dn,close:Jd}};var vu=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},xu=e=>_i(e),Ir=e=>{let t=Oe(null),i=()=>{let n=t.value;if(!vu(n))return;gn(xu(n)),bn(n.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=n.scheme,r.dataset.colors=n.id)},s=mn(i);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",i,{once:!0});let o=Qe(e.port,"system.theme",t,{owner:!1});return()=>{s.dispose(),o.dispose()}};var Vs=e=>e.replace(/\/+$/,""),Ar={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},Pr=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",Dt=class{entries=new Map;async read(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?i:await i.text()}async readBlob(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?new Blob([i]):i}async write(t,i){this.entries.set(t,i)}async delete(t){let i=`${Vs(t)}/`;for(let s of[...this.entries.keys()])(s===t||s.startsWith(i))&&this.entries.delete(s)}async list(t){let i=Vs(t),s=i===""?"":`${i}/`,o=new Set;for(let r of this.entries.keys()){if(!r.startsWith(s))continue;let c=r.slice(s.length),d=c.indexOf("/");o.add(d<0?c:c.slice(0,d))}let n=[];for(let r of[...o].sort()){let c=`${i}/${r}`,d=this.entries.get(c);n.push({path:c,name:r,kind:d===void 0?"dir":"file",size:typeof d=="string"?d.length:d?.size??0,modified:0})}return n}async exists(t){if(this.entries.has(t))return!0;let i=`${Vs(t)}/`;for(let s of this.entries.keys())if(s.startsWith(i))return!0;return!1}};var jr=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",$u=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(i=>i.toString(16).padStart(2,"0")).join("").slice(0,24)},Si=class{constructor(t,i){this.files=t,this.root=i}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let i=jr(t.name??""),s=await $u(await t.arrayBuffer()),o=`${this.prefix(s)}.${i}`;return await this.files.exists(o)||await this.files.write(o,t),await this.files.write(`${this.prefix(s)}.md`,JSON.stringify({type:"asset",hash:s,ext:i,kind:Pr(i),mimeType:t.type||Ar[i]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${s}.${i}`}libraryHashFromUri(t){let i=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return i?i[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),i=[];for(let s of t){if(s.kind!=="file"||/\.(md|json)$/i.test(s.name))continue;let[o]=s.name.split("."),n=jr(s.name);i.push({uri:`file:///media/_library/${s.name}`,hash:o,name:s.name,title:s.name,kind:Pr(n),ext:n,size:s.size,mimeType:Ar[n]||"application/octet-stream"})}return i}async readTranscript(t){let i=this.newHashSource(t),s=await this.files.read(`${this.prefix(i)}.transcript.json`);if(s===null)return null;try{return JSON.parse(s)}catch{return null}}async removeFromLibrary(t){let i=this.newHashSource(t);if(i==="")return 0;let s=`${i}.`,o=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),n=0;for(let r of o)r.name.startsWith(s)&&(await this.files.delete(r.path),n+=1);return n}importerFor(t){return null}async runImporter(){return null}};var Se=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},ge=e=>typeof e=="string"?e:"",Ci=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",wu=e=>{let t="";for(let i of e)t+=String.fromCharCode(i);return btoa(t)},ku=e=>{let t=atob(e),i=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)i[s]=t.charCodeAt(s);return i},Dr=async e=>{try{let i=Se(await e.ready).served;return typeof i=="number"?i:0}catch{return 0}},Ns=(e,t)=>{try{return e.can(t)}catch{return!1}},Or=e=>({async read(t){try{let i=Se(await e.request("files.read",[{path:t,as:"text"}]));return typeof i.text=="string"?i.text:null}catch{return null}},async readBlob(t){try{let i=Se(await e.request("files.read",[{path:t,as:"bytes"}])),s=ge(i.data);if(s==="")return null;let o=ku(s);return new Blob([o.buffer],{type:Mt(Ci(t))})}catch{return null}},async write(t,i){typeof i=="string"?await e.request("files.write",[{path:t,text:i}]):await e.request("files.write",[{path:t,data:wu(new Uint8Array(await i.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let i=Se(await e.request("files.list",[t]));return(Array.isArray(i.entries)?i.entries:[]).map(o=>{let n=Se(o),r=ge(n.name),c=n.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:c?"dir":"file",size:typeof n.size=="number"?n.size:0,modified:typeof n.modified=="number"?n.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var _u=["project.json","timeline.json","assets/photo.jpg"],Su=/\.(png|jpe?g|webp|gif|avif)$/i,Cu=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},Tu=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},Rr=async(e,t,i="demo")=>{let s=new URL(`../seed/${i}/`,import.meta.url);for(let o of _u){let n=new URL(o,s).href;await e.write(`${t}/Projects/${i}/${o}`,Su.test(o)?await Tu(n):await Cu(n))}};var Be="Pictures",Ti="Projects",Mu=6,Ce=null,Bs=null,Lr=(e,t,i)=>{let s=new Si(i,Be),o=new Map,n=p=>{let b=o.get(p);if(b!==void 0)return b;let h=s.libraryHashFromUri(p);if(h!==null)return h;let y=/\/library\/([a-f0-9]+)\b/i.exec(p)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(p);return y?y[1]:null},r=async()=>{if(e===null||!t)return[];try{let p=Se(await e.request("library.list",[{limit:200}]));return(Array.isArray(p.items)?p.items:[]).map(h=>{let y=Se(h),I=ge(y.hash),C=ge(y.url),T=ge(y.name)||ge(y.title)||I,u=Ci(T);return o.set(C,I),{uri:C,hash:I,name:T,title:ge(y.title)||T,kind:ge(y.kind)||Et(u),ext:u,size:typeof y.size=="number"?y.size:0,mimeType:ge(y.mime)||Mt(u),...typeof y.width=="number"?{width:y.width}:{},...typeof y.height=="number"?{height:y.height}:{},...typeof y.duration=="number"?{duration:y.duration}:{}}})}catch{return[]}},c=async p=>{let b=ge(p.url),h=ge(p.name)||ge(p.title)||"asset";if(b==="")return null;try{let I=await(await fetch(b)).blob(),C=Ci(h),T=new File([I],h.includes(".")?h:`${h}.${C}`,{type:I.type||Mt(C)});return{uri:await s.importToLibrary(T),kind:Et(C),ext:C,name:h}}catch{return null}};return{library:{importToLibrary:p=>s.importToLibrary(p),removeFromLibrary:p=>s.removeFromLibrary(p),async mediaItems(){let[p,b]=await Promise.all([r(),s.mediaItems()]);return[...p,...b]},libraryHashFromUri:n,async readTranscript(p){let b=n(p)??p;if(e!==null&&t&&Ns(e,"library:all"))try{let h=await e.request("library.transcript",[{hash:b}]);if(h!==null&&typeof h=="object")return h}catch{}return await s.readTranscript(p)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let p=Se(await e.request("media.pick",[{kinds:["image"]}])),b=Array.isArray(p.items)?p.items:[],h=[];for(let y of b){let I=await c(Se(y));I!==null&&h.push(I)}return h}catch{return[]}}}},Eu=async()=>{let e=new Dt;Bs=e;let t=Lr(null,!1,e);ks({files:e,root:Be,media:Ti,config:{title:"Image",folders:[Be]},library:t.library}),await Rr(e,Be);let i=await xi();if(i===null||await Dr(i)<Mu||!Ns(i,"files:pictures"))return;let s=Or(i);Bs=s;let o=Lr(i,!0,s);ks({files:s,root:Be,media:Ti,config:{title:"Image",folders:[Be]},library:o.library}),Ce!==null&&(Ce.pick=o.pick)},qs=()=>(Ce!==null||(Ce={ready:Promise.resolve(),pick:null},Ce.ready=Eu()),Ce.ready),zr=async()=>(await qs(),Ce?.pick===null||Ce===null?[]:await Ce.pick());var Fr=()=>Bs;var Vr=typeof window>"u"?null:Er({id:"image",name:"Image"});Vr!==null&&Reflect.set(window,"__dev",Vr);typeof window<"u"&&await qs();if(typeof window<"u"){let e=await xi();e!==null&&Ir(e)}var Nr=$r({name:"image",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,worker:!0,theme:_i(ki("night"))});var Iu=e=>{let t=Object.entries(e);if(!t.some(([,s])=>s.sync))return e;let i=Object.fromEntries(t.map(([s,o])=>[s,o.sync?{...o,attribute:!1}:o]));return!i.dataPending&&t.some(([,s])=>s.sync&&s.query)&&(i.dataPending=l.boolean({defaultValue:!1})),i},Br={name:"syncProps",props:Iu,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let i=e;e.$own(Object.entries(t.properties||{}).filter(([,s])=>s.sync).map(([s,o])=>yn({store:e.$state,key:s,prop:o,host:i}).unbind))}}};ie.use(Br);var Au=e=>typeof e=="function"&&e.prototype instanceof ie,N=(e,t)=>{if(Au(t)){ie.register(e,t);return}ie.define(t)};var qr=S({tag:"lc-badge",props:{variant:"default",size:"md",outline:l.boolean(),soft:l.boolean(),dot:l.boolean(),corner:l.boolean(),place:l.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:l.boolean(),secondary:l.boolean(),success:l.boolean(),danger:l.boolean(),warning:l.boolean(),info:l.boolean()},style:!0});var Ur=S({tag:"lc-container",style:!0,props:{padding:l.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:l.string({enum:["visible","hidden","auto","scroll"]}),variant:l.string({enum:["default","filled","outlined","elevated"]})}});var Mi=({handle:e,enabled:t,capture:i=!0,touchFallback:s=!1,mouse:o=!0,multiple:n=!1}={})=>ne({props:{_drag:l.object({reactive:!1,defaultValue:null}),_dragRaf:l.number({reactive:!1,defaultValue:0})},connected(){let r=this,c=$=>{if(!e)return!0;let g=$.composedPath(),A=g.indexOf(this);for(let B of A===-1?g:g.slice(0,A+1))if(B instanceof Element&&B.matches(e))return!0;return!1},d=new Map,f=new Set,p=()=>{let $=d.values().next();this._drag=$.done?null:$.value,$.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},b=$=>{if(!f.delete($))return;let g=d.get($);if(!g)return;let A={dx:g.dx,dy:g.dy,x:g.x,y:g.y,pointerId:$,time:g.time};r.onDragMove?.(A)},h=()=>{this._dragRaf=0;for(let $ of f){let g=d.get($);if(!g)continue;let A={dx:g.dx,dy:g.dy,x:g.x,y:g.y,pointerId:$,time:g.time};r.onDragMove?.(A)}f.clear()},y=($,g,A,B)=>{let x={pointerId:$,startX:g,startY:A,x:g,y:A,dx:0,dy:0,time:B.timeStamp};d.set($,x),p();let E={x:g,y:A,event:B,pointerId:$,time:B.timeStamp};r.onDragStart?.(E)},I=($,g,A,B)=>{let x=d.get($);x&&(x.x=g,x.y=A,x.dx=g-x.startX,x.dy=A-x.startY,x.time=B,f.add($),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(h)))},C=($,g,A,B,x)=>{let E=d.get($);if(!E)return;b($),d.delete($),f.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let D=A??E.x,F=B??E.y,U=x??E.time;p();let W={dx:D-E.startX,dy:F-E.startY,x:D,y:F,cancelled:g,pointerId:$,time:U};r.onDragEnd?.(W)},T=null,u=()=>{T?.(),T=null},m=($,g,A)=>{let B=d.get($);return!!(B&&r.dragYields?.({dx:g-B.startX,dy:A-B.startY}))},M=($=>{let g=$;if(d.has(g.pointerId)){if(m(g.pointerId,g.clientX,g.clientY)){C(g.pointerId,!0),d.size===0&&u();return}I(g.pointerId,g.clientX,g.clientY,g.timeStamp)}}),R=($=>{let g=$;d.has(g.pointerId)&&(i&&this.hasPointerCapture(g.pointerId)&&this.releasePointerCapture(g.pointerId),C(g.pointerId,$.type==="pointercancel",g.clientX,g.clientY,g.timeStamp),d.size===0&&u())}),j=($=>{let g=$;!n&&d.size>0||d.has(g.pointerId)||t&&!this[t]||s&&g.pointerType==="touch"||g.pointerType==="mouse"&&(!o||g.button!==0)||c($)&&($.preventDefault(),i?this.setPointerCapture(g.pointerId):T||(document.addEventListener("pointermove",M),document.addEventListener("pointerup",R),document.addEventListener("pointercancel",R),T=()=>{document.removeEventListener("pointermove",M),document.removeEventListener("pointerup",R),document.removeEventListener("pointercancel",R)}),y(g.pointerId,g.clientX,g.clientY,$))});if(this.addEventListener("pointerdown",j),this.$own(()=>this.removeEventListener("pointerdown",j)),i&&(this.addEventListener("pointermove",M),this.addEventListener("pointerup",R),this.addEventListener("pointercancel",R),this.$own(()=>{this.removeEventListener("pointermove",M),this.removeEventListener("pointerup",R),this.removeEventListener("pointercancel",R)})),s){let g=(x=>{let E=x;d.size||E.touches.length!==1||t&&!this[t]||c(x)&&y(-1,E.touches[0].clientX,E.touches[0].clientY,x)}),A=(x=>{let E=x;if(!d.has(-1))return;let{clientX:D,clientY:F}=E.touches[0];if(m(-1,D,F)){C(-1,!0);return}E.preventDefault(),I(-1,D,F,x.timeStamp)}),B=(x=>{let E=x;if(!d.has(-1))return;let D=E.changedTouches[0];D&&I(-1,D.clientX,D.clientY,x.timeStamp),C(-1,x.type==="touchcancel")});this.addEventListener("touchstart",g,{passive:!0}),this.addEventListener("touchmove",A,{passive:!1}),this.addEventListener("touchend",B),this.addEventListener("touchcancel",B),this.$own(()=>{this.removeEventListener("touchstart",g),this.removeEventListener("touchmove",A),this.removeEventListener("touchend",B),this.removeEventListener("touchcancel",B)})}this.$own(()=>{u(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,d.clear(),f.clear(),this._drag=null})}});var Wr=S({mixins:[Mi({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:l.string(),vertical:l.boolean(),resizable:!1,key:l.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:l.number({sync:"local",scope:"key"}),nextSize:l.number({sync:"local",scope:"key"}),_prevElem:l.object({reactive:!1,defaultValue:null}),_nextElem:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,i){let s=Math.max(e,t||0);return i?Math.min(s,i):s},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i||!this._prevElem||!this._nextElem)return;let s=this.vertical?e:t,o=(this.vertical?i.prevW:i.prevH)+(this.vertical?i.nextW:i.nextH),n=this._clamp((this.vertical?i.prevW:i.prevH)+s,this.minPrev,this.maxPrev),r=o-n;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),n=o-r),!(n<=0||r<=0)&&(this._prevElem.style.flexBasis=`${n}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var Hr=S({tag:"lc-draggable",style:!0,props:{"dragged-id":l.string(),handle:"",target:l.string(),onDragged:l.function(),_lastDownTarget:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(i=>this.handleDragStart(i)),t=(i=>this.handleDragEnd(i));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let i=(s=>{this._lastDownTarget=s.target});this.addEventListener("mousedown",i,!0),this.$own(()=>this.removeEventListener("mousedown",i,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Kr=S({tag:"lc-droparea",style:!0,props:{_dropIndex:l.number({reactive:!1,defaultValue:-1}),onDropped:l.function(),"droparea-id":l.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),i=this.handleDragEnter.bind(this),s=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",i),this.addEventListener("dragleave",s),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",i),this.removeEventListener("dragleave",s)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),i=this["droparea-id"],s={draggedId:t,targetId:i,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(s),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),i=this.direction==="horizontal",s=t.length;for(let c=0;c<t.length;c++){let d=t[c].getBoundingClientRect();if(i){let f=d.left+d.width/2;if(e<f){s=c;break}}else{let f=d.top+d.height/2;if(e<f){s=c;break}}}this._dropIndex=s;let o=this.getBoundingClientRect(),n;if(t.length===0)n=4;else if(s<t.length){let c=t[s].getBoundingClientRect();n=i?c.left-o.left:c.top-o.top}else{let d=t[t.length-1].getBoundingClientRect();n=i?d.right-o.left:d.bottom-o.top}let r=i?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${n}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Yr=S({tag:"lc-flex",style:!0,props:{direction:l.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:l.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:l.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:l.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:l.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var Us=/^[a-z][a-z0-9-]*$/,Pu=/stroke-width="[\d.]+"/g;var ju=({body:e,width:t,height:i},{solid:s=!1,bold:o=!1}={})=>{let n=e.replaceAll("currentColor","#000"),r=s?n.replaceAll('fill="none"','fill="#000"'):n,c=o?r.replace(Pu,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${i}">${c}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},Du=({body:e})=>e.includes('fill="none"'),Ou=({body:e})=>/stroke-width="[\d.]+"/.test(e),Gr=(e,t,{solid:i=!1,bold:s=!1}={})=>{if(!Us.test(e)||i&&!Du(t)||s&&!Ou(t))return"";let o=`:where(.lc-icon,lc-icon)[name="${e}"]${i?"[solid]":""}${s?"[bold]":""}`,n=ju(t,{solid:i,bold:s});return i||s?`${o}{--lc-icon-mask:url("${n}")}`:`${o}{--lc-icon-mask:url("${n}");--lc-icon-paint:currentColor}`};var Xr=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Ws=e=>typeof e=="string"&&Us.test(e),Jr=new Map,Ks=new Set,Qr=new Set,Ot=null,Ei="",Zr=()=>{let e=globalThis.document;return Ot||!e||typeof CSSStyleSheet>"u"||(Ot=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,Ot]),Ot};var Ru=e=>{if(Qr.has(e))return;let t=Zr();t&&(Qr.add(e),Ei+=`${Xr(e)}
`,t.replaceSync(Ei))},Lu=e=>{let t=Jr.get(e);return t||Jr.set(e,t=ot.load?ot.load(e):Promise.resolve(null)),t},Hs=new Set,zu=(e,t)=>{let i=globalThis.document;if(Hs.has(t)||!i||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let s=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Hs.has(t)||ot.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Hs.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});i.readyState==="complete"?s():globalThis.addEventListener("load",s,{once:!0})},ea=(e,t)=>t?`${e}[${t}]`:e,ta=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],Fu=async(e,t,i)=>{let s=await Lu(e),o=Zr();if(!s||!o)return;let n="";for(let r of ta(t,i)){let c=ea(e,r);if(Ks.has(c))continue;Ks.add(c);let d=Gr(e,s,{solid:r==="solid",bold:r==="bold"});d&&(n+=`${d}
`)}n&&(Ei+=n,o.replaceSync(Ei))},ia=S({tag:"lc-icon",style:!0,props:{name:l.string(),solid:l.boolean(),bold:l.boolean(),size:l.string(),color:l.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,i=!1){if(Ws(e)&&!ot.load&&zu(this,e),!(!Ws(e)||!ot.load||ta(t,i).every(s=>Ks.has(ea(e,s)))))return fn(Fu(e,t,i),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},s=>console.error(`Error drawing icon: ${e}`,s))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&Ru(this.size)},render(){return this.name&&!Ws(this.name)?this.name:null}});var sa=S({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:l.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:l.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:l.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:l.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:l.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:l.string(),heading:l.string(),ariaLabel:l.string()},_click(e){if(!this.href)return;let t=e.composedPath(),i=this.querySelector(":scope > a[part~=lc-card-link]"),s=i?t.indexOf(i):-1;if(t.slice(0,s===-1?t.length:s).some(n=>n instanceof Element&&n.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();Re.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:O}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:O}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${Re.href(this.href)} aria-label=${this.ariaLabel||O} @click=${t=>this._click(t)}>${e}</a>`:e}});var Vu=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,ue=e=>{let t=String(e??"").trim().match(Vu);if(!t)return{hex:"",alpha:null};let i=t[1].toLowerCase();i.length<=4&&(i=[...i].map(o=>o+o).join(""));let s=i.length===8?Math.round(parseInt(i.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${i.slice(0,6)}`,alpha:s}},ft=(e,t,i)=>{let{hex:s}=ue(e);if(!s)return"";if(!i||t===null||t>=1)return s;let o=Math.max(0,Math.min(1,t));return`${s}${Math.round(o*255).toString(16).padStart(2,"0")}`},oa=(e,t)=>{let i=ue(e),s=ue(t);return i.hex!==""&&i.hex===s.hex&&(i.alpha??1)===(s.alpha??1)};var na=S({mixins:[ye],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:l.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=ue(this.value);this._commit(ft(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=ue(this._draft);if(!t.hex)return;let{alpha:i}=ue(this.value);this._commit(ft(t.hex,t.alpha??i,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=ue(this._draft);if(t.hex){let{alpha:i}=ue(this.value);this._commit(ft(t.hex,t.alpha??i,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=ue(this.value),i=Number(e.target.value);this._commit(ft(t||"#000000",i/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=ue(e);this._commit(ft(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=ue(this.value),i=Math.round((t??1)*100),s=this._draft||this.value,o=this._locked();return a`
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
          name=${this.name||O}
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
          `:O}
        ${this.allowClear&&this.value?a`<button type="button" class="lc-color-picker-clear" aria-label=${G("lc-color-picker","clear")} ?disabled=${o} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:O}
      </div>
      ${this.swatches.length?a`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${G("lc-color-picker","swatches")}>
            ${this.swatches.map(n=>a`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${oa(n,this.value)?"true":"false"}
                aria-label=${n}
                style="--lc-color-picker-value: ${ue(n).hex||"transparent"}; --lc-color-picker-opacity: ${ue(n).alpha??1}"
                ?disabled=${o}
                @click=${()=>this._pickSwatch(n)}
              ></button>
            `)}
          </div>
        `:O}
    `}});var Ii=({events:e="click",capture:t=!0,defer:i=!0}={})=>ne({connected(){let s=Array.isArray(e)?e:[e],o=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},n=()=>{if(!(typeof document>"u"))for(let r of s)document.addEventListener(r,o,{capture:t}),this.$own(()=>document.removeEventListener(r,o,{capture:t}))};if(i){let r=setTimeout(n,0);this.$own(()=>clearTimeout(r))}else n()}});var Nu=0,ra=!1,Bu=e=>{if(e.key!=="Escape")return;let t=pe.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},aa=()=>{document.body.style.overflow=pe.stack.value.some(e=>e.lockScroll)?"hidden":""},pe={stack:Oe([]),open(e,{dismiss:t,dismissible:i=!0,lockScroll:s=!1,restoreFocus:o=!0}={}){ra||(document.addEventListener("keydown",Bu,!0),ra=!0);let n=document.activeElement,r=o&&n instanceof HTMLElement?n:null,c=`ov${Nu+=1}`;return pe.stack.value=[...pe.stack.value,{id:c,host:e,dismiss:t,dismissible:i,lockScroll:s,opener:r}],aa(),c},close(e){let t=pe.stack.value.find(i=>i.id===e);t&&(pe.stack.value=pe.stack.value.filter(i=>i.id!==e),aa(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&pe.stack.value.at(-1)?.id===e},closeTop(){pe.close(pe.stack.value.at(-1)?.id??null)}};var Ai=({prop:e="open",lockScroll:t=!1,restoreFocus:i=!0,dismissible:s}={})=>ne({props:{_overlayId:l.string({attribute:!1,defaultValue:null})},updated({changedProps:o}){if(!o.has(e))return;let n=this;this[e]&&!this._overlayId?this._overlayId=pe.open(this,{lockScroll:t,restoreFocus:i,dismissible:s??typeof n.onEscape=="function",dismiss:()=>n.onEscape?.()}):!this[e]&&this._overlayId&&(pe.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(pe.close(this._overlayId),this._overlayId=null)}});var qu=["top","bottom","left","right"],Pi=(e,t="center")=>{let[i,s]=String(e??"").split("-"),o=qu.includes(i)?i:"bottom";return{side:o,align:s==="left"||s==="top"||s==="start"?"start":s==="right"||s==="bottom"||s==="end"?"end":o==="left"||o==="right"?"center":t}},la=(e,t,i,s)=>{let o=e+t>i?i-t-s:e;return o<s?s:o},ji=({trigger:e,floating:t,side:i,align:s,offset:o=0,viewport:n,gutter:r=8})=>{let c=(p,b,h)=>s==="center"?p+b/2-h/2:s==="end"?p+b-h:p,d=0,f=0;return i==="top"||i==="bottom"?(d=i==="bottom"?e.bottom+o:e.top-t.height-o,f=c(e.left,e.width,t.width)):(f=i==="right"?e.right+o:e.left-t.width-o,d=c(e.top,e.height,t.height)),{left:la(f,t.width,n.width,r),top:la(d,t.height,n.height,r)}};var Di=ne({mixins:[Ii(),Ai()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:l.object({reactive:!1,defaultValue:null}),_reposition:l.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:i}=Pi(this.position,"start"),{top:s,left:o}=ji({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:i,offset:this.offset,viewport:{width:ke.width,height:ke.height}});this.style.top=`${s}px`,this.style.left=`${o}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=ke.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var ht=(e,t,i,{wrap:s=!1,orientation:o="vertical",homeEnd:n=!1}={})=>{if(i<=0)return null;if(n&&e==="Home")return t===0?null:0;if(n&&e==="End")return t===i-1?null:i-1;let r=o!=="horizontal",c=o!=="vertical",d=r&&e==="ArrowDown"||c&&e==="ArrowRight";if(!d&&!(r&&e==="ArrowUp"||c&&e==="ArrowLeft"))return null;if(t<0)return d?0:s?i-1:0;let p=d?1:-1,b=s?(t+p+i)%i:Math.min(i-1,Math.max(0,t+p));return b===t?null:b};var ca=S({mixins:[Di],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:l.array(),content:l.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(o=>this._handleMenuClick(o)),t=(o=>this._handleKeydown(o)),i=()=>document.addEventListener("keydown",t,!0),s=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",i),this.addEventListener("popover-close",s),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",i),this.removeEventListener("popover-close",s),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let i=document.activeElement,s=i instanceof HTMLElement?t.indexOf(i):-1,o=ht(e.key,s,t.length,{wrap:!0});o!==null&&t[o].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let i=e.target.closest("a, button");i&&!i.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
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
    `}});var da={sm:22,md:30,lg:40},ua=S({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:l.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${da[this.size]||da.md}></lc-icon></div>`:O}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:O}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:O}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var pa=S({tag:"lc-join",props:{orientation:l.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var ma=S({tag:"lc-label",props:{for:l.string(),text:l.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var Oi=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Ys=(e,t)=>{let i=e;for(let s of Oi(t)){if(i==null||typeof i!="object")return;i=i[s]}return i},fa=(e,t,i)=>{let s=Oi(t);if(!s.length)return e;let o=e;for(let n=0;n<s.length-1;n++){let r=s[n],c=o[r];(c==null||typeof c!="object")&&(o[r]=typeof s[n+1]=="number"?[]:{}),o=o[r]}return o[s[s.length-1]]=i,e};var Li=e=>Oi(e).join("."),gt=new Map,ha={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},ee=(e,t)=>{gt.set(e,t)},ga=e=>gt.get(e);var ba=e=>{let t=new Set,i=s=>{let o=s.cmsType||s.type,n=ha[o]??(gt.has(o)?[]:ha.text);for(let r of n)t.add(r);if(s.type==="object")for(let r of s.fields||[])i(r);if(s.type==="array"){s.itemField&&i(s.itemField);for(let r of s.itemFields||[])i(r)}};for(let s of e)i(s);return t},Ri=(e,t,i=()=>{},s=a)=>(gt.get(e.cmsType||e.type)||gt.get("text"))(e,t,i,s),ve=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let i=e.target;return i?.type==="checkbox"?!!i.checked:i?.value},Xs=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Uu=(e,t="")=>((i,s,o,n)=>n`
    <lc-input
      @input=${r=>o(ve(r))}
      @change=${r=>o(ve(r))}
      type=${e}
      name=${i.name}
      label=${i.label}
      value=${s??""}
      ?required=${i.required}
      ?disabled=${i.disabled}
      ?readonly=${i.readonly}
      placeholder=${i.placeholder||t}
      prefix=${i.prefix||""}
      inputmode=${i.inputmode||O}
      autocomplete=${i.autocomplete||O}
      autocapitalize=${i.autocapitalize||O}
      .min=${i.min??null}
      .max=${i.max??null}
      .step=${i.step??(e==="number"?"any":null)}
    ></lc-input>
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])ee(e,Uu(e,t));ee("color",(e,t,i,s)=>s`
  <lc-color-picker
    @input=${o=>i(ve(o))}
    @change=${o=>i(ve(o))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Xs(e.options).map(o=>String(o.value))}
  ></lc-color-picker>
`);ee("week-hours",(e,t,i,s)=>s`
  <lc-week-hours
    @change=${o=>i(ve(o))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);ee("textarea",(e,t,i,s)=>s`
  <lc-textarea
    @input=${o=>i(ve(o))}
    @change=${o=>i(ve(o))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);ee("select",(e,t,i,s)=>s`
  <lc-select
    @change=${o=>i(ve(o))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${Xs(e.options)}
  ></lc-select>
`);ee("multi-select",(e,t,i,s)=>s`
  <lc-select
    @change=${o=>i(ve(o))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Xs(e.options)}
  ></lc-select>
`);var ya=((e,t,i,s)=>s`
  <lc-checkbox
    @change=${o=>i(ve(o))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);ee("checkbox",ya);ee("switch",ya);ee("file",(e,t,i,s)=>s`
  <lc-file-upload
    @change=${o=>i(o.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);ee("files",(e,t,i,s)=>s`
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
`);ee("json",(e,t,i,s)=>s`
  <lc-textarea
    @input=${o=>i(ve(o))}
    @change=${o=>i(ve(o))}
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
`);var Gs=(e,t,i,s,o)=>{let n=e.errors??{},r=n[Li(t.name)],c={...t,errors:n};return r?o`
    <div class="form-field has-error">
      ${Ri(c,i,s,o)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:Ri(c,i,s,o)};ee("object",(e,t,i,s)=>{let o=(e.fields||[]).map(n=>Gs(e,{...n,name:`${e.name}.${n.name}`},Ys(t,n.name),r=>i({...t&&typeof t=="object"?t:{},[n.name]:r}),s));return e.collapsible?s`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${o}</div>
      </lc-accordion>
    `:s`
    <fieldset class="lc-form-group">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${o}
    </fieldset>
  `});ee("array",(e,t,i,s)=>{let o=Array.isArray(t)?t:[],n=e.itemFields||[],r=!n.length&&e.itemField?e.itemField:null,c=()=>r?r.defaultValue??null:Object.fromEntries(n.map(h=>[h.name,h.defaultValue??null])),d=(h,y)=>i(o.map((I,C)=>C===h?y:I)),f=(h,y)=>{let I=h+y;if(I<0||I>=o.length)return;let C=[...o];[C[h],C[I]]=[C[I],C[h]],i(C)},p=e.max!=null&&o.length>=Number(e.max),b=e.emptyLabel??G("lc-field","nothingYet");return s`
    <fieldset class="lc-form-list">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${o.length===0&&b?s`<p class="lc-form-list-empty">${b}</p>`:""}
      ${o.map((h,y)=>s`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?Gs(e,{...r,name:`${e.name}[${y}]`,label:r.label||""},h,I=>i(o.map((C,T)=>T===y?I:C)),s):n.map(I=>Gs(e,{...I,name:`${e.name}[${y}].${I.name}`},Ys(h,I.name),C=>d(y,{...h&&typeof h=="object"?h:{},[I.name]:C}),s))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${y===0}
              @click=${()=>f(y,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${y===o.length-1}
              @click=${()=>f(y,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>i(o.filter((I,C)=>C!==y))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${p||e.disabled}
          @click=${()=>i([...o,c()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(h=>s`
          <lc-button size="sm" ghost icon=${h.icon||O} title=${h.title||h.label}
            ?disabled=${e.disabled}
            @click=${()=>h.onClick?.(o)}>${h.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var Wu=new Set(gt.keys()),va=e=>Wu.has(e.cmsType||e.type);var $a=null,wa=e=>{$a=e},xa=new Map,ka=e=>{let t=$a,i=globalThis.customElements;if(t===null||i===void 0)return null;let s=e.filter(o=>i.get(o)===void 0);return s.length===0?null:Promise.all(s.map(o=>{let n=xa.get(o);if(n!==void 0)return n;let r=t(o);return xa.set(o,r),r})).then(()=>{})};var Js="lc-form",_a="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",Rt=(e,t,i)=>{t.includes(".")||t.includes("[")?fa(e,t,i):e[t]=i},zi=e=>String(e).padStart(2,"0"),Hu=/^\d{4}-\d{2}-\d{2}$/,Ku=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,Sa=(e,t=!1)=>{if(typeof e=="string"){if(Hu.test(e))return t?`${e}T00:00`:e;if(Ku.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let i=new Date(e);if(Number.isNaN(i.getTime()))return e;let s=`${i.getFullYear()}-${zi(i.getMonth()+1)}-${zi(i.getDate())}`;return t?`${s}T${zi(i.getHours())}:${zi(i.getMinutes())}`:s},Ca=S({tag:"lc-form",style:!0,props:{fields:l.array({defaultValue:[]}),data:l.object({defaultValue:{}}),loading:!1,typeHandlers:l.object({attribute:!1,defaultValue:{}}),errors:l.object({defaultValue:{}}),layout:l.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:l.object({attribute:!1,defaultValue:()=>({})}),_loads:l.object({reactive:!1,defaultValue:()=>new Map}),_refusing:l.boolean({reactive:!1,defaultValue:!1}),_pendingControls:l.boolean({reactive:!1,defaultValue:!1}),_controlLoad:l.number({reactive:!1,defaultValue:0})},events:{"field-change":l.object({name:l.string(),value:l.any(),values:l.object()}),"form-invalid":l.object({errors:l.object()}),"form-submit":l.object()},connected(){for(let i of this.fields||[])i.loadOptions&&this.loadFieldOptions(i);let e=i=>this._onControlEdit(i),t=i=>this._onControlInvalid(i);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=ka([...ba(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;if(!i)return;let s=this.getFieldConfig(i);s.name&&(this.errors={...this.errors,[i]:t.validationMessage||G(Js,"required",{label:s.label||i})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let i of this.visibleFields()){if(!i.required)continue;let s=e[i.name];(s==null||s===""||Array.isArray(s)&&s.length===0)&&(t[i.name]=G(Js,"required",{label:i.label||i.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${_a}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:i}=e;if(!i)return!0;let s=t??this.data;return typeof i=="function"?!!i(s):!!s[i]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let i=t.dependsOn;!i||!(Array.isArray(i)?i:[i]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let i=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:i,error:""}};try{let s=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:s||[],error:""}}}catch(s){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:s instanceof Error?s.message:G(Js,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let i=this._options[e.name],s=i?.options??[],o=Array.isArray(t)?t:t===""||t==null?[]:[t],n=new Set(s.map(c=>typeof c=="object"?c.value:c)),r=o.filter(c=>!n.has(c)).map(c=>({value:c,label:String(c)}));return{...e,options:[...s,...r],disabled:e.disabled||!!i?.loading,...i?.error?{help:i.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},i=new Set(this.visibleFields().map(s=>s.name));for(let s of this.fields||[])i.has(s.name)&&(s.cmsType||s.type==="object"||s.type==="array"||this.typeHandlers[s.type]?.render)&&this.data[s.name]!==void 0&&(t[s.name]=this.data[s.name]);return e.forEach(s=>{let o=s.closest(_a);if(o&&o!==s)return;let n=s.getAttribute("name")||s.name;if(!n||!i.has(n))return;let r=s.tagName.toLowerCase(),c=this.getFieldConfig(n);if(r==="lc-checkbox"||r==="lc-switch"||s.type==="checkbox"){Rt(t,n,s.checked===!0);return}if(s.type==="number"||s.getAttribute("type")==="number"){let p=s.value;Rt(t,n,p!==""&&p!==null&&p!==void 0?parseFloat(String(p)):null);return}if(r==="lc-file-upload"){Rt(t,n,s.value??(c.type==="files"?[]:null));return}if(s.multiple||s.hasAttribute("multiple")||c.type==="multi-select"){let p=s.value;Rt(t,n,Array.isArray(p)?p:p&&p!==""?[p]:[]);return}let f=s.value;Rt(t,n,f===""||f===void 0?null:f)}),t},serialize(e){let t={...e};for(let i of this.fields||[]){let s=t[i.name];if(s!=null&&!(i.type==="file"||i.type==="files")){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].serialize?.(s,i)??s;continue}switch(i.type){case"json":if(typeof s=="string")try{t[i.name]=JSON.parse(s)}catch{}break;case"textarea":if(i.name.includes("json")||typeof i.defaultValue=="object")try{t[i.name]=JSON.parse(s)}catch{}break;case"number":typeof s=="string"&&(t[i.name]=s===""?null:parseFloat(s)||0);break;case"switch":case"checkbox":typeof s=="string"&&(t[i.name]=s==="true"||s==="1");break}}}return t},deserialize(e){let t={...e};for(let i of this.fields||[]){let s=t[i.name];if(s!==void 0){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].deserialize?.(s,i)??s;continue}switch(i.type){case"json":typeof s!="string"&&(t[i.name]=JSON.stringify(s,null,2));break;case"textarea":(Array.isArray(s)||typeof s=="object"&&s!==null)&&(t[i.name]=JSON.stringify(s,null,2));break;case"date":s&&(t[i.name]=Sa(s));break;case"datetime-local":s&&(t[i.name]=Sa(s,!0));break}}}return t},_onControlEdit(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;!i||!this.getFieldConfig(i).name||queueMicrotask(()=>this._announceEdit(i))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let i=this.collectFormData(),s=this.serialize(i);this.$emit("form-submit",s)},renderField(e,t){let i=this.typeHandlers[e.type]?.render;if(i)return i(e,t,n=>this._fieldChanged(e,n));let o=e.type==="object"||e.type==="array"||!!(e.cmsType&&ga(e.cmsType))?n=>this._fieldChanged(e,n):()=>queueMicrotask(()=>this._announceEdit(e.name));return Ri(e,t,o,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([i,s])=>[Li(i),String(s)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(i=>{let s=e[i.name],o={...this._withOptions(i,s),errors:t},n=t[Li(o.name)],r=o.help||o.description;return a`
            <div class="form-field ${o.class||""} ${n?"has-error":""}">
              ${o.label&&!va(o)?a`<lc-label text=${o.label} ?required=${o.required}></lc-label>`:""}
              ${this.renderField(o,s)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${n?a`<span class="form-error" role="alert">${n}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var Ta=S({mixins:[ye],tag:"lc-input",props:{type:l.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:l.string(),min:l.any({defaultValue:null}),max:l.any({defaultValue:null}),step:l.any({defaultValue:null}),prefix:"",ariaLabel:l.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
        id=${e}
        name=${this.name||this.id||O}
        class="input"
        type=${this.type}
        aria-label=${this.label?O:this.ariaLabel||O}
        inputmode=${this.inputmode||O}
        autocomplete=${this.autocomplete||O}
        autocapitalize=${this.autocapitalize||O}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        min=${this.min??O}
        max=${this.max??O}
        step=${this.step??O}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      />`;return a`
      ${this.label?a`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      ${this.prefix?a`<span class="input-affixed" style=${`--lc-input-prefix-chars:${[...this.prefix].length}`}><span class="input-prefix" aria-hidden="true">${this.prefix}</span>${t}</span>`:t}
    `}});var Ma=S({tag:"lc-media-card",style:!0,props:{src:l.string(),alt:l.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:l.boolean({attribute:!1})},events:{close:l.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(i=>i.nodeType===Node.ELEMENT_NODE||(i.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
      <div part="lc-media-card-media" class="media" style="aspect-ratio:${this.aspect}">
        ${this.src?a`<img part="lc-media-card-image" src=${this.src} alt=${this.alt||""} loading="lazy" />`:O}
        ${this.scrim?a`<div part="lc-media-card-scrim" class="scrim"></div>`:O}
        <div part="lc-media-card-top" class="top"><slot name="top"></slot></div>
        ${this.closable?a`<button
              type="button"
              part="lc-media-card-close"
              class="close"
              aria-label=${G("lc-media-card","close",{label:this.alt})}
              @click=${this._close}
            ><lc-icon name="x" size="xs"></lc-icon></button>`:O}
        <div part="lc-media-card-bottom" class="bottom"><slot name="bottom"></slot></div>
      </div>
      <div part="lc-media-card-body" class="body" ?hidden=${!this._hasBody}><slot @slotchange=${e=>this._onBodyChange(e)}></slot></div>
    `}});var Ea=S({mixins:[Ai({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:l.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:l.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:l.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let i=e.getBoundingClientRect();i.top<=t.clientY&&t.clientY<=i.top+i.height&&i.left<=t.clientX&&t.clientX<=i.left+i.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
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
    `}});var Yu=350,Gu=45,Ia=S({mixins:[ye],tag:"lc-number-input",props:{_holdTimer:l.object({reactive:!1,defaultValue:null}),value:l.number({defaultValue:null}),min:l.number({defaultValue:null}),max:l.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,i=()=>{t+=1;let s=t<8?1:t<16?4:10;this.nudge(e*this.step*s),this._holdTimer=setTimeout(i,Math.max(Gu,200-t*12))};this._holdTimer=setTimeout(i,Yu)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let i=t;this.min!==null&&(i=Math.max(this.min,i)),this.max!==null&&(i=Math.min(this.max,i)),i=Number(i.toFixed(10)),i!==this.value&&(this.value=i,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,i=this.max!==null&&e>=this.max;return a`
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
                  min=${this.min===null?O:this.min}
                  max=${this.max===null?O:this.max}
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
    `},render(){let e=this.name?a`<input type="hidden" name=${this.name} .value=${this.value==null?"":String(this.value)} />`:O;return this.stepper?a`${this._renderStepper()}${e}`:a`
      <div class="number-input-wrapper">
        <input
          type="number"
          class="number-input"
          .value=${this.value==null?"":String(this.value)}
          placeholder=${this.placeholder}
          step=${this.step}
          min=${this.min===null?O:this.min}
          max=${this.max===null?O:this.max}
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
    `}});var Aa=S({mixins:[Di],tag:"lc-popover",style:!0,props:{arrow:!0}});var Pa=S({tag:"lc-progress-bar",props:{value:0,max:100,variant:l.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
    `}});var ja=S({tag:"lc-segmented",props:{options:l.array({defaultValue:[]}),value:"",values:l.array({defaultValue:[]}),multiple:!1,disabled:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:l.object({value:l.string(),values:l.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let i=this._options().map(o=>o.value),s=[...i.filter(o=>t.has(o)),...[...t].filter(o=>!i.includes(o))];this.values=s,this.$emit("change",{value:e,values:s})},render(){let e=this._options(),t=this.multiple;return a`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||O} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(i=>{let s=this._isOn(i.value);return a`
          <button
            type="button"
            role=${t?O:"radio"}
            aria-checked=${t?O:s?"true":"false"}
            aria-pressed=${t?s?"true":"false":O}
            class="segmented-option${s?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(i.value)}
            aria-label=${i.icon?String(i.label??i.value):O}
            title=${i.icon?String(i.label??i.value):O}
          >${i.icon?a`<lc-icon name=${i.icon} size="14"></lc-icon>`:i.label??i.value}${i.count?a`<span class="segmented-count">${i.count}</span>`:O}</button>`})}
      </div>`}});var Da=S({tag:"lc-sidebar-section",style:!0,props:{label:"",count:l.number({defaultValue:null}),collapsed:!1,fill:!1,static:l.boolean(),icon:"",size:l.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:l.object({collapsed:l.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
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
    `}});var Oa=S({mixins:[ye],tag:"lc-slider",props:{_dragging:l.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),i=this.value.toString();t&&t.value!==i&&(t.value=i)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,i=this.value+e*this.step,s=Math.min(this.max,Math.max(this.min,Number(i.toFixed(t))));s!==this.value&&(this.value=s,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,i){let s=e<0?this.value<=this.min:this.value>=this.max;return a`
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
      </div>`:e}});var Ra=S({mixins:[Mi({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:l.string(),maxSize:l.string(),minSecondary:"50px",primarySize:l.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:l.string(),resizable:!1,_primaryPanel:l.object({reactive:!1,defaultValue:null}),_secondaryPanel:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let i=this._parseSize(e);return i?i.unit==="px"?i.value:i.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i)return;let s=this.direction==="horizontal"?e:t,o=i.primaryPx+s,n=this._toPixels(this.minSize,i.containerSize),r=this._toPixels(this.maxSize,i.containerSize);n!==null&&(o=Math.max(n,o)),r!==null&&(o=Math.min(r,o)),o=Math.min(o,i.containerSize-(this._toPixels(this.minSecondary,i.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${o}px`,this._secondaryPanel.style.flexBasis=`${i.containerSize-o}px`),this.primarySize=`${o}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var La=["aria-label","aria-labelledby","aria-describedby"],za=S({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:l.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:La}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of La){let i=this.getAttribute(t);i===null?e.removeAttribute(t):e.setAttribute(t,i)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
    `}});var Xu="lc-tabs",Fa=S({tag:"lc-tabs",props:{_tabsBaseId:l.string({reactive:!1,defaultValue:""}),_raf:l.number({reactive:!1,defaultValue:0}),_suppressClick:l.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:l.array({attribute:!1,defaultValue:[],itemType:{id:l.string(),label:l.string(),icon:l.string(),badge:l.string(),closable:l.boolean(),disabled:l.boolean()}}),variant:l.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:l.boolean(),responsive:l.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":l.number(),"tab-close":l.object(),"tab-reorder":l.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let i=this._tabEls();if(!i.length)return;let o=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),n=t.composedPath(),r=i.find(f=>n.includes(f));if(o||!r)return;let c=i.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(c);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let f=this._reorderStep(t.key);if(f===0)return;let p=c+f;if(p<0||p>=i.length)return;t.preventDefault(),this._emitReorder(c,p);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let d=ht(t.key,this.activeTab,i.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});d!==null&&(this.activeTab=d,this.updateActivePanels(),i[d].focus(),this.$emit("tab-change",d))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let i=e.closest("[data-lc-tab], [slot=tab]");return i instanceof HTMLElement?i:null},_indexFromPath(e,t){for(let i of e){let s=this._tabFromNode(i);if(s&&t.includes(s))return t.indexOf(s)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let i=this._tabEls();!i[e]||!i[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(i[e],e),toId:this._tabId(i[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(i=>{let s=i.getBoundingClientRect().width;s>t&&(t=s)}),!(t<=0)&&e.forEach(i=>{i.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],i=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||In("lc-tabs-"));let s=this._tabsBaseId;i.forEach((o,n)=>{let r=`${s}-tab-${n}`,c=`${s}-panel-${n}`;if(!o.hasAttribute("data-lc-tab")&&!o.dataset.lcId){let d=o.getAttribute("value")??o.getAttribute("data-id");d&&(o.dataset.lcId=d)}o.setAttribute("role","tab"),o.setAttribute("id",r),o.setAttribute("aria-selected",n===this.activeTab?"true":"false"),o.setAttribute("tabindex",n===this.activeTab?"0":"-1"),t[n]&&o.setAttribute("aria-controls",c),n===this.activeTab?o.setAttribute("active",""):o.removeAttribute("active")}),t.forEach((o,n)=>{let r=`${s}-panel-${n}`,c=`${s}-tab-${n}`;o.setAttribute("role","tabpanel"),o.setAttribute("id",r),i[n]&&o.setAttribute("aria-labelledby",c),t.length>1&&(n===this.activeTab?o.removeAttribute("hide"):o.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);if(i===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let s=t[i];s.hasAttribute("disabled")||s.disabled||i!==this.activeTab&&(this.activeTab=i,this.updateActivePanels(),this.$emit("tab-change",i))},_onTabListClick(e){let t=e.composedPath().find(i=>i instanceof Element&&i.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let i=this._tabEls(),s=t instanceof Element?this._tabFromNode(t):null,o=s?i.indexOf(s):-1;o!==-1&&this._emitClose(o);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);i===-1||!this._isClosable(t[i])||(e.preventDefault(),this._emitClose(i))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(h=>h instanceof Element&&h.matches?.("[part~=lc-tabs-close]")))return;let i=this._tabEls(),s=this._indexFromPath(t,i);if(s===-1)return;let o=i[s],n=o.closest("[part~=lc-tabs-item]")??o,r=e.clientX,c=e.clientY,d=null,f=!1,p=h=>{let y=h.clientX-r,I=h.clientY-c;if(!f&&Math.hypot(y,I)<6)return;f||(f=!0,n.setAttribute("dragging","")),n.style.transform=this.vertical?`translateY(${I}px)`:`translateX(${y}px)`;let C=document.elementFromPoint(h.clientX,h.clientY),T=this._tabFromNode(C),u=T&&i.includes(T)?T:null;d&&d!==u&&d.removeAttribute("drag-over"),u&&u!==o&&u.setAttribute("drag-over",""),d=u===o?null:u},b=()=>{if(window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),n.removeAttribute("dragging"),n.style.transform="",d?.removeAttribute("drag-over"),!f||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!d||d===o))return;let h=i.indexOf(d);h!==-1&&h!==s&&this._emitReorder(s,h)};window.addEventListener("pointermove",p),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",b)},_renderDataTab(e){return a`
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
          aria-disabled=${e.disabled?"true":O}
        >
          ${e.icon?a`<lc-icon name=${e.icon} size="sm"></lc-icon>`:O}
          <span class="label">${e.label}</span>
          ${e.badge?a`<span part="lc-tabs-badge" class="badge">${e.badge}</span>`:O}
        </div>
        ${e.closable?a`
            <button
              type="button"
              tabindex="-1"
              part="lc-tabs-close"
              class="close"
              aria-label=${G(Xu,"close",{label:e.label})}
            >
              <lc-icon name="x" size="xs"></lc-icon>
            </button>
          `:O}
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

    `}});var Va=S({tag:"lc-tag",props:{variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:l.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
    `}});var Na=S({mixins:[ye,Ii()],tag:"lc-select",style:!0,props:{options:l.array({defaultValue:[]}),multiple:l.boolean(),searchable:l.boolean(),max:0,open:l.boolean({attribute:!1}),search:l.string({attribute:!1,defaultValue:""}),highlightIndex:l.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(i=>{let s=this._optionOf(i);return s?this._getLabel(s):i}).join(", ");if(!this.value)return"";let e=this.options.find(i=>this._getValue(i)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],i=[];for(let s of this.options){let o=this._getLabel(s).toLowerCase();o.startsWith(e)||o.split(/[\s(/-]+/).some(n=>n.startsWith(e))?t.push(s):o.includes(e)&&i.push(s)}return[...t,...i]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let i=ht(e.key,this.highlightIndex,t.length);i!==null&&(this.highlightIndex=i)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let i=this.selected;if(!i.includes(t)&&this._full())return;this._commit(i.includes(t)?i.filter(s=>s!==t):[...i,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(i=>i.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):O},renderTags(){let{disabled:e,required:t,placeholder:i,label:s}=this,o=this.selectId,n=this.selected,r=this._full(),c=this._getFilteredOptions();return a`
      ${s?a`<div class="select-label-row"><lc-label for=${o} text=${s} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:n.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${d=>{d.target===d.currentTarget&&(d.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${n.map(d=>{let f=this._optionOf(d),p=this._getLeading(f);return a`<lc-tag closable size="sm" class="select-tag" data-value=${d} ?disabled=${e}
            @close=${b=>{b.stopPropagation(),this._remove(d)}}>${p?a`<span slot="icon" class="select-leading">${p}</span>`:""}${f?this._getLabel(f):d}</lc-tag>`})}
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
            ${c.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:c.map((d,f)=>{let p=this._getLeading(d);return a`<div
                  role="option"
                  data-value=${String(this._getValue(d))}
                  aria-selected=${this.isSelected(this._getValue(d))?"true":"false"}
                  class="select-option ${f===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(d))?"selected":""}"
                  @mousedown=${b=>{b.preventDefault(),this._selectOption(d)}}
                  @mouseenter=${()=>{this.highlightIndex=f}}
                >${p?a`<span class="select-leading">${p}</span>`:""}<span class="select-option-label">${this._getLabel(d)}</span>${this.isSelected(this._getValue(d))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:O}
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
                  @mousedown=${f=>{f.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=d}}
                >
                  ${this._getLeading(c)?a`<span class="select-leading">${this._getLeading(c)}</span>`:""}${this._getLabel(c)}
                </div>
              `)}
          </div>
        `:O}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:i,placeholder:s,name:o,label:n,options:r}=this,c=this.selectId;return a`
        ${n?a`<lc-label for=${c} text=${n} ?required=${i}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${c}
            name=${o||O}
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
    `}});var Ba=S({mixins:[ye],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:l.number({defaultValue:null}),minlength:l.number({defaultValue:null}),resize:l.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
      ${this.label?a`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      <textarea
        id=${e}
        class="textarea"
        name=${this.name}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        rows=${this.rows}
        maxlength=${this.maxlength??O}
        minlength=${this.minlength??O}
        autocomplete=${this.autocomplete||O}
        autocapitalize=${this.autocapitalize||O}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      ></textarea>
    `}});var Ju=["1/1","9/16","16/9","4/5","auto"],qa=S({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:l.string({defaultValue:"1/1",enum:Ju}),size:l.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:l.object({}),close:l.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:O;return a`
      <div part="lc-tile-media" class="media" style="--lc-tile-aspect: ${this.aspect==="auto"?"auto":this.aspect.replace("/"," / ")}">
        <slot name="media">${e}</slot>
        <slot name="badge">${this.badge&&!this.loading?a`<span part="lc-tile-badge" class="badge">${this.badge}</span>`:O}</slot>
        <div part="lc-tile-actions" class="actions">
          ${this.closable?a`<button
                type="button"
                part="lc-tile-close"
                class="close"
                aria-label=${G("lc-tile","close",{label:this.label||this.alt})}
                @click=${this._close}
              ><lc-icon name="x" size="xs"></lc-icon></button>`:O}
          <slot name="actions"></slot>
        </div>
      </div>
      <slot name="footer">
        ${this.label||this.meta?a`<div part="lc-tile-footer" class="footer">${this.label?a`<span part="lc-tile-label" class="label">${this.label}</span>`:O}${this.meta?a`<span part="lc-tile-meta" class="meta">${this.meta}</span>`:O}</div>`:O}
      </slot>
    `}});var Ua=S({tag:"lc-toolbar",style:!0,props:{size:l.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:l.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:l.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var Qu=6,Wa=S({tag:"lc-tooltip",style:!0,props:{_parent:l.object({reactive:!1,defaultValue:null}),_showTimer:l.object({reactive:!1,defaultValue:null}),position:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:i}=Pi(this.position),{top:s,left:o}=ji({trigger:e,floating:this.getBoundingClientRect(),side:t,align:i,offset:Qu,viewport:{width:ke.width,height:ke.height}});this.style.top=`${s}px`,this.style.left=`${o}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),i=()=>this.hide();for(let s of["mouseenter","focusin"])e.addEventListener(s,t);for(let s of["mouseleave","focusout"])e.addEventListener(s,i);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let s of["mouseenter","focusin"])e.removeEventListener(s,t);for(let s of["mouseleave","focusout"])e.removeEventListener(s,i);this._parent=null})}});var Ha=(e,t,i=!1)=>t?i||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var Ka=S({tag:"lc-link",style:!0,props:{content:l.object(),external:l.boolean(),skipRoute:l.boolean(),hideLabel:l.boolean(),disabled:l.boolean(),name:l.string(),alt:l.string(),label:l.string(),type:l.string(),href:l.string(),rel:l.string(),related:l.string(),ref:l.string(),icon:l.string(),iconSize:"md",tooltip:l.string(),tooltipPosition:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:l.boolean(),activeMatch:l.string(),exact:l.boolean(),confirmation:l.string(),popovertarget:l.string(),popovertargetaction:l.string(),tabindex:l.string(),ariaLabel:l.string(),ariaPressed:l.string()},_isActive(){return Ha(Re.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(hn.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(Re.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let i=this,s=this.popovertargetaction||"toggle";return s==="toggle"?t.toggle(i):s==="show"?t._open(i):s==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&Re.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=Re.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
      ${this.icon?a`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?a`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,i=this.tabindex!=null?"-1":O,s=this.ariaLabel||this.alt||this.label||O;if(t)return a`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${s}
          aria-pressed=${this.ariaPressed||O}
          aria-current=${this.active?"true":O}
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
        href=${this.disabled?O:o||"#"}
        target=${this.external?"_blank":O}
        rel=${this.rel||(this.external?"noopener":O)}
        related=${this.related}
        name=${this.name||this.label||this.alt}
        alt=${this.alt||this.label||this.name}
        aria-label=${s}
        aria-pressed=${this.ariaPressed||O}
        aria-current=${this.active?"page":O}
        aria-disabled=${this.disabled?"true":"false"}
        ?disabled=${this.disabled}
        tabindex=${i}
      >
        ${e}
      </a>
    `}});var Ya=S({tag:"lc-button",props:{variant:l.string(),primary:l.boolean(),secondary:l.boolean(),danger:l.boolean(),success:l.boolean(),ghost:l.boolean(),outline:l.boolean(),border:l.boolean(),flat:l.boolean(),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Ga=S({tag:"lc-editable",props:{isEditing:!1,value:l.string(),editingValue:l.string(),onSave:l.function(),size:l.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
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
            `}});var Qs=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),Zu=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},Xa=S({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(Zu)},_keydown(e){let t=this._items(),i=t.findIndex(n=>n===e.target);if(i===-1)return;let s=t[i],o=null;if(e.key==="ArrowDown")o=t[i+1]??null;else if(e.key==="ArrowUp")o=t[i-1]??null;else if(e.key==="Home")o=t[0];else if(e.key==="End")o=t[t.length-1];else if(e.key==="ArrowRight")s._hasChildren()&&!s.expanded?Qs(s)?.click():o=t[i+1]??null;else if(e.key==="ArrowLeft")s._hasChildren()&&s.expanded?Qs(s)?.click():o=s.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")Qs(s)?.click();else return;e.preventDefault(),o&&(s.setAttribute("tabindex","-1"),o.setAttribute("tabindex","0"),o.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var ep=e=>/[^\x00-\x7F]/.test(e),Ja=S({tag:"lc-tree-item",props:{label:"",icon:"",expanded:l.boolean(),active:!1,modified:!1},events:{toggle:l.object(),select:l.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?ep(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var Fi=(e,t=2)=>String(e).padStart(t,"0"),Vi=(e,t)=>{let i=Math.floor(e/36e5),s=Math.floor(e%36e5/6e4),o=Math.floor(e%6e4/1e3);return`${Fi(i)}:${Fi(s)}:${Fi(o)}${t}${Fi(Math.floor(e%1e3),3)}`},Za=e=>(e.words||[]).map(t=>t.text).join(" "),el=(e,t=0)=>(e||[]).map((i,s)=>`${s+1}
${Vi(t+i.start,",")} --> ${Vi(t+i.end,",")}
${Za(i)}`).join(`

`)+`
`,tl=(e,t=0)=>`WEBVTT

`+(e||[]).map(i=>`${Vi(t+i.start,".")} --> ${Vi(t+i.end,".")}
${Za(i)}`).join(`

`)+`
`,tp=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,Qa=(e,t,i,s)=>Number(e)*36e5+Number(t)*6e4+Number(i)*1e3+Number(String(s).padEnd(3,"0")),il=e=>{let t=[],i=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let s of i){let o=s.split(`
`).map(c=>c.trim()).filter(Boolean);if(!o.length)continue;/^\d+$/.test(o[0])&&o.shift();let n=o[0]&&tp.exec(o[0]);if(!n)continue;let r=o.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:Qa(n[1],n[2],n[3],n[4]),endMs:Qa(n[5],n[6],n[7],n[8]),text:r})}return t.sort((s,o)=>s.startMs-o.startMs)};var ip=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],sp=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],Zs=e=>{let t=Math.floor(e/6e4),i=Math.floor(e%6e4/1e3),s=Math.floor(e%1e3/100);return`${t}:${String(i).padStart(2,"0")}.${s}`},sl=e=>(e.words||[]).map(t=>t.text).join(" "),ol=S({tag:"studio-captions-panel",style:!0,props:{clip:l.object(),slug:"",playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:l.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&_.setCaptionPages(t.id,e)},_patchPage(e,t){let i=this._pages().map((s,o)=>o===e?{...s,...t}:s);this._patchPages(i)},_patchWord(e,t,i){let s=this._pages()[e];if(!s)return;let o=s.words.map((c,d)=>{if(d!==t)return c;let f={...c,...i};return i.emph===null&&delete f.emph,f}),n=Math.min(...o.map(c=>c.start)),r=Math.max(...o.map(c=>c.end));this._patchPage(e,{words:o,start:Math.min(s.start,n),end:Math.max(s.end,r)})},_seekTo(e){_.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],i=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!i.length)return;let s=i.length===t.words.length?t.words.map((o,n)=>({...o,text:i[n]})):Ts(i,t.start,t.end);this._patchPage(e,{words:s})},_splitPage(e,t){let i=this._pages()[e];if(!i||t<=0||t>=i.words.length)return;let s=i.words.slice(0,t),o=i.words.slice(t),n=o[0].start,r=[...this._pages()];r.splice(e,1,{...i,words:s,end:n},{...i,words:o,start:n}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],i=this._localT();if(!t)return;let s=t.words.findIndex(o=>o.start>=i);this._splitPage(e,s)},_mergeWithNext(e){let t=this._pages(),i=t[e],s=t[e+1];if(!i||!s)return;let o={...i,words:[...i.words,...s.words],end:s.end},n=[...t];n.splice(e,2,o),this._patchPages(n)},_deletePage(e){this._patchPages(this._pages().filter((t,i)=>i!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;_.downloadBlob(new Blob([el(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;_.downloadBlob(new Blob([tl(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let i=this.clip,s=il(await t.text()),o=i?.start||0,n=s.map(r=>({start:r.startMs-o,end:r.endMs-o,text:r.text})).filter(r=>r.end>0).map(r=>{let c=Math.max(0,r.start);return{start:c,end:r.end,words:Ts(r.text.split(/\s+/).filter(Boolean),c,r.end)}});if(!n.length)return void Q.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(n),Q.notify({title:"Captions imported",body:`${n.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,i){let s=(o,n)=>this._patchWord(e,i,{[o]:Math.max(0,(t[o]||0)+n)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>s("start",-100)}>−.1</button>
          <span class="cp-we-time">${Zs(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>s("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,i,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>s("end",-100)}>−.1</button>
          <span class="cp-we-time">${Zs(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>s("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${ip.map(o=>a`
            <button class="cp-emph-swatch ${t.emph?.color===o?"is-on":""}" style="background:${o}"
              @click=${()=>this._patchWord(e,i,{emph:{...t.emph||{},color:o}})}></button>
          `)}
          ${sp.map(o=>a`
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
            <button class="cp-action" @click=${()=>_.regenerateCaptions(this.clip)} title="Rebuild all pages from the source transcript">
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
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(s.start)}>${Zs(e.start+s.start)}</button>
              ${this.editingIdx===o?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${n=>this.draftText=n.target.value}
                  @keydown=${n=>{n.key==="Enter"&&this._commitText(o),n.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(o)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=o,this.draftText=sl(s),this.expandedIdx=o,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${sl(s)}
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
    `}});var op=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},nl=S({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:l.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=de(),i=!1,s={...this.thumbs};for(let o=0;o<e.length;o++){let n=`${o}:${op(e[o])}`;if(s[`p${o}`]?.key!==n)try{let r=await rt(e[o],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(s[`p${o}`]={key:n,url:URL.createObjectURL(r)},i=!0)}catch{}}for(let o of Object.keys(s))Number(o.slice(1))>=e.length&&(delete s[o],i=!0);i&&(this.thumbs=s)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let i=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(i<0||i===t)&&this._emit("move",{from:i,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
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
    `}});var eo=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var me=e=>e.id||e.key||"",Lt=e=>e.defaultValue!==void 0?e.defaultValue:e.default,to=(e=[])=>{let t={};for(let i of e){let s=me(i);s&&(t[s]=Lt(i))}return t},rp=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",ap=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),rl=(e,t)=>{let i=me(e),s={name:i,label:e.label||eo(i),type:rp(e),required:!!e.required};if(e.placeholder&&(s.placeholder=e.placeholder),e.help&&(s.help=e.help),e.options&&(s.options=ap(e.options)),Lt(e)!==void 0&&(s.defaultValue=Lt(e)),e.min!==void 0&&(s.min=e.min),e.step!==void 0&&(s.step=e.step),e.media&&(s.accept=e.media),e.type!=="list")return e.max!==void 0&&(s.max=e.max),s;s.itemFields=(e.itemSchema??[]).filter(r=>me(r)).map(r=>rl(r,t)),s.addLabel=t.addLabel??"Add",s.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let o=e.dataImporter,n=t.onImportClick;return o!==void 0&&o.length>0&&n!==void 0&&(s.actions=[{label:"Import",icon:"import",title:`Import data from ${o}`,onClick:()=>n(o)}]),s},Ni=(e=[],t={})=>e.filter(i=>me(i)).map(i=>rl(i,t));ee("media-uri",(e,t,i,s)=>s`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${o=>i(o.detail?.value)}
  ></library-uri-field>
`);var zt=e=>to(e),ae=(e,t,i,s={})=>a`
  <lc-form
    layout="stacked"
    .fields=${Ni(e,s)}
    .data=${t||{}}
    @field-change=${o=>i(o.detail.name,o.detail.value)}
  ></lc-form>
`;var al=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),ll=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},cl=(e,t)=>{let i=e?.layers??[],s=null;for(let f of i)f.type==="text"&&!al(f)&&(!s||(f.fontSize||0)>(s.fontSize||0))&&(s=f);let o=i.filter(f=>(f.type==="image"||f.type==="gif")&&f.src),r=i.find(f=>f.type==="shape"&&f.shape==="rect"&&ll(f)>0&&ll(f)<.013&&f.color&&f.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:s?.text||"Follow for more \u{1F30D}",accent:r,photoUri:o[0]?.src||""};let c={title:s?.text||"",accent:r,photoUri:o[0]?.src||"",photos:o.map(f=>f.src)};if(t!=="item")return c;let d=i.find(f=>f.type==="text"&&al(f));return{...c,n:d?Number(d.text):1,detail:""}};var qe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),io=e=>qe(e)&&typeof e.over=="string";var no=e=>ai(e)?.path.split("||").map(t=>t.trim())??[],so=e=>qe(e)?Object.values(e).flatMap(t=>Fe(t)):[],oo=e=>qe(e)?Object.values(e).flatMap(t=>no(typeof t=="string"?t:qe(t)&&typeof t.path=="string"?t.path:"")):[],dl=e=>Array.isArray(e)?e.flatMap(t=>qe(t)?[...Ye(t.if),...so(t.set)]:[]):[],cp=e=>Array.isArray(e)?e.flatMap(t=>qe(t)?[...typeof t.match=="string"?no(t.match):[],...Ye(t.if),...so(t.style),...so(t.set)]:[]):[],dp=e=>[...oo(e.bind),...dl(e.when),...e.type==="text"?[...Fe(e.text),...(e.spans??[]).flatMap(t=>Fe(t.text)),...cp(e.highlight)]:[]];var ul=e=>{let t=new Set,i=(s,o)=>{for(let n of s.split("||")){let r=n.trim().split(".")[0];!r||r.startsWith("$")||t.add(o?.get(r)??r)}};for(let s of Object.values(e.outputs??{}))for(let o of s.pages??[]){if(Ye(o.showIf).forEach(r=>i(r)),qe(o.repeat)&&typeof o.repeat.over=="string"&&i(o.repeat.over),oo(o.meta?.bind).forEach(r=>i(r)),dl(o.meta?.when).forEach(r=>i(r)),qe(o.template)&&!(o.layers??[]).length){let r=o.template;Fe(r.id).forEach(c=>i(c)),typeof r.inputs=="string"?no(r.inputs).forEach(c=>i(c)):oo(r.inputs).forEach(c=>i(c))}let n=new Map((o.layers??[]).map(r=>[r.id,r]));for(let r of o.layers??[]){let c=io(r.repeat)?r:r.parentId?n.get(r.parentId):null,d=c&&io(c.repeat)?c.repeat:null,f=d?new Map([[d.as||"item",d.over.split("||")[0].trim().split(".")[0]]]):void 0;io(r.repeat)&&r.repeat.over.split("||").forEach(p=>i(p)),Ye(r.showIf).forEach(p=>i(p,f)),dp(r).forEach(p=>i(p,f))}}return t};var Bi=({build:e,delay:t=200})=>ne({props:{previews:l.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:l.number({reactive:!1,defaultValue:0}),_previewKey:l.string({reactive:!1,defaultValue:""}),_previewSeq:l.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let i=await this[e]();if(!i||i.key===this._previewKey)return;let s=++this._previewSeq;this._previewKey=i.key,this.previewsPending=!0;let o={};for(let n of i.items)try{let r=await rt(n.scene,n.options);r&&(o[n.id]=URL.createObjectURL(r))}catch{}if(s!==this._previewSeq){for(let n of Object.values(o))URL.revokeObjectURL(n);return}this.revokePreviews(),this.previews=o,this.previewsPending=!1},revokePreviews(){for(let i of Object.values(this.previews||{}))try{URL.revokeObjectURL(i)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var ro=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),up=(e,t)=>{let i={...e};for(let s of t)i[s]=(Array.isArray(e[s])?e[s]:[]).map(o=>typeof o=="string"?{uri:o}:o);return i},pl=(e,t)=>{let i={...e};for(let s of t)i[s]=(Array.isArray(e[s])?e[s]:[]).map(o=>o&&typeof o=="object"?o.uri:o).filter(Boolean);return i},ml=S({tag:"studio-design-swap-modal",style:!0,mixins:[Bi({build:"_previewJob"})],props:{open:!1,slug:"",page:l.object({defaultValue:null}),pageIdx:0,values:l.object({defaultValue:{}}),selectedId:"",kindId:"",entries:l.array({defaultValue:[]}),_docsSeq:l.number({reactive:!1,defaultValue:0}),_docs:l.object({reactive:!1,defaultValue:null}),_loadSeq:l.number({reactive:!1,defaultValue:0})},events:{apply:l.object({idx:l.number(),templateId:l.string(),inputs:l.object()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=V.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,i=this._pageKind(),s=V.templateKind(i),o=await V.templateEntries({kind:i}),n=await Promise.all(o.map(async d=>[d.id,await V.loadTemplate(d.id).catch(()=>null)]));if(e!==this._loadSeq||!s)return;this._docs=new Map(n.filter(([,d])=>d)),this.kindId=i,this.entries=o;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:o[0]?.id||"";let c=i.slice(6);this.values=up({...cl(t,c),...t.template?.inputs||{}},ro(s)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?V.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let i=ul(t);for(let s of e.computed??[])if(i.has(String(s.key))&&Array.isArray(s.from))for(let o of s.from)i.add(String(o));return e.variables.filter(s=>i.has(String(s.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=pl(this.values,ro(e)),i=Hn(e,t),s=[];for(let o of this.entries){let n=this._docs.get(o.id),r=n?Nn(n,i,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&s.push({id:o.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:de(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:s}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:pl(this.values,ro(e))}),this._close())},async _edit(){let e=await V.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await be(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await Q.confirm(`Reset "${e.name}"?

Your changes to the design go; undo brings them back.`)&&(await V.resetTemplate(e.id),await this._load())},render(){if(!this.open||!this.page)return a``;let e=this.entries.find(t=>t.id===this.selectedId)??null;return a`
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
            ${ae(this._fields(),this.values,(t,i)=>this._onChange(t,i))}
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
    `}});var qi=e=>ne({connected(){let t=i=>this[e](i);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var fl=e=>{let t=new Map;for(let i of Ln)t.set(i.id,{label:i.label,items:[]});for(let i of si()){if(i.appliesTo!=="any"&&e&&!i.appliesTo.includes(e))continue;let s=t.get(i.category);s&&s.items.push(i)}return[...t.values()].filter(i=>i.items.length>0)},hl=S({tag:"studio-filter-strip",mixins:[qi("_onKey")],style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":l.object({id:l.string()}),"filter-replace":l.object({id:l.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let i=this._allFilterIds();if(!i.length)return;let s=this._activeFilterId(),o=s?i.indexOf(s):-1,n=e.key==="ArrowRight"?(o+1)%i.length:(o-1+i.length)%i.length;this._pick(i[n])},_allFilterIds(){return fl(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=fl(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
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
    `}});var ao=(e,t,i)=>{let s=t??e.default,o=`${Number(s).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${o}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(s)}
        @input=${n=>i(Number(n.target.value))} />
    </label>
  `},Ft=({icon:e,name:t,unknown:i,onRemove:s,body:o})=>i?a`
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
      ${o??O}
    </div>
  `,gl=S({tag:"studio-filter-stack",style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":l.object({filters:l.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:nt(e)}])},_replaceLast(e){let t=[...this.filters||[]],i={id:e,params:nt(e)};t.length===0?t.push(i):t[t.length-1]=i,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((i,s)=>s===e?{...i,params:{...i.params||{},...t}}:i))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,i)=>{let s=Cs(t.id);return Ft({icon:s?.icon,name:s?.name,unknown:s?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(i),body:s?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(s.params||[]).map(o=>ao(o,t.params?.[o.key],n=>this._patchParams(i,{[o.key]:n})))}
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
    `}});var pp=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],bl=S({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:l.object({family:l.string(),value:l.string()})},async connected(){this.fonts=await ir(),this.value&&Pt(this.value),this._loadBrand(),this.$own(Ie(Qn,()=>this._loadBrand()))},async _loadBrand(){let e=await V.getBrandKit();this.brandFonts=di(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)Pt(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(i=>i.family.toLowerCase().includes(t))}return e},_pick(e,t){Pt(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){Pt(e)},render(){return a`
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
              ${pp.map(e=>a`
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
    `}});var lo=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],yl=S({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:l.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:l.any(),export:l.object({props:{format:l.string(),quality:l.number(),transparent:l.boolean(),scale:l.number()}})},_formatDef(){return lo.find(e=>e.id===this.format)||lo[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,i=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${lo.map(s=>a`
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
    `}});var mp=ce(),vl=Oe([]),q$=pn(()=>Le.value),Ui=Oe(0),fp=ce(),$l=Oe([]),wl=ce(),co=(e,t)=>{let i=e.peek();return e.subscribe(s=>{s!==i&&(i=s,t(s))})};var xl=!1;kn.subscribe(e=>{xl||e===null||(xl=!0,fp.emit({newMode:null}))});co(wn.changed,()=>{vl.value=vl.peek().slice(),mp.emit({})});co(_n,()=>{Ui.value=Ui.peek()+1});co(Sn,()=>{Ui.value=Ui.peek()+1});var Wi=(e,t,{loading:i,empty:s,error:o,ensure:n=!0}={})=>()=>{n&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return s&&Array.isArray(r)&&r.length===0?s():t(r);let c=e.error.value;return c?o?o(c):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,i?i():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var hp=320,uo=new Map,po=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),mo=async(e,t)=>{try{let i=await rt(e,{format:"webp",quality:.82,scale:hp/e.meta.width,t});return i?URL.createObjectURL(i):""}catch{return""}},fo=async(e,t)=>{if(uo.has(e))return uo.get(e);let i=await t();return uo.set(e,i),i},kl=e=>fo(`fx:${e}`,()=>{let t=po();return t.effects=[{id:e,params:Fn(e)}],mo(t,0)}),_l=e=>fo(`flt:${e}`,()=>{let t=po();return t.filters=[{id:e,params:nt(e)}],mo(t,0)}),Sl=e=>fo(`an:${e}`,()=>{let t=po(),i=Rn(e)||{},s=i.duration||400,o=t.layers.find(n=>n.id==="txt");return o&&(o.animations=[{presetId:e,range:"in",params:i}]),mo(t,Math.round(s*.45))});var gp=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],bp=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return gp.some(i=>t===i||t.endsWith(`.${i}`))}catch{return!1}},bt=e=>/^https?:\/\//i.test(String(e||"").trim()),Cl=e=>{let t=String(e||"").trim();return t?bt(t)?{kind:bp(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var Hi=e=>{let t=Array.isArray(e)?e:[e];return ne({props:{_thumbObserver:l.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(i=>{for(let s of i){if(!s.isIntersecting)continue;let o=s.target,n=t.find(r=>o.matches(r.selector));n&&this[n.load](o.dataset[n.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let i of t)for(let s of this.querySelectorAll(i.selector))this._thumbObserver.observe(s)}}})},Tl=e=>ne({connected(){let t=new IntersectionObserver(i=>{i.some(s=>s.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var yp={"project.json":"clapperboard"},vp={json:"braces",md:"file-text"},xp=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return yp[e]||vp[t]||Jt(Et(t))},ho=Pn,Ml=e=>e.replace(ho,"").replace(/\/+$/,""),Vt=e=>be(ei(Ml(e))),$p=e=>{if(e.endsWith("/project.json"))return Vt(e.replace(/project\.json$/,""))},wp=e=>e.replace(/\/+$/,"").split("/").pop()||"",go=(e,t)=>{let i=t.tree[e];if(!i)return"";let s=wp(e),o=!!t.expanded[e];if(i.type==="file")return a`
      <lc-tree-item label=${s} icon=${xp(s)}
        @click=${d=>{d.stopPropagation(),$p(e)}}>
      </lc-tree-item>
    `;let n=i.project,r=n&&n.name||s,c=n?n.kind==="image"?"image":"clapperboard":o?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${c} ?expanded=${o}
      @click=${d=>{d.stopPropagation(),t.on.toggle(e)}}>
      ${n?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${d=>{d.stopPropagation(),Vt(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${o?(i.children||[]).map(d=>go(d,t)):""}
    </lc-tree-item>
  `},kp=(e,t)=>{let i=t.tree[e],s=i?.project;if(!s)return"";let o=s.kind==="image"?"image":s.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>Vt(e)}>
        <lc-icon name=${o} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${s.name||Ml(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${n=>t.on.showProjectMenu(n,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(i.children||[]).map(n=>go(n,t))}</lc-tree>
      </div>
    `:""}
  `},_p=e=>{let i=(e.tree[ho]?.children||[]).filter(n=>!n.replace(ho,"").split("/")[0].startsWith("_"));if(!i.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let s=i.filter(n=>e.tree[n]?.project),o=i.filter(n=>!e.tree[n]?.project);return a`
    <div class="px-1 py-1">
      ${s.map(n=>kp(n,e))}
      ${o.length?a`<lc-tree>${o.map(n=>go(n,e))}</lc-tree>`:""}
    </div>
  `},El=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${Wi(e.projects,()=>_p(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var bo=null,Sp=()=>{if(bo?.isConnected)return bo;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),bo=e,e},Ae=(e,{items:t,target:i,point:s,anchor:o,position:n="bottom-left"})=>{let r=s??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),c=Sp(),d=o??(e?.currentTarget instanceof Element?e.currentTarget:null);d?c.openFor(d,{items:t,target:i,position:n}):c.openAt(r.x,r.y,{items:t,target:i})};var Il={renders:"render",needs:"project"},Cp=e=>Il[e]?{source:Il[e]}:{kind:e},Tp=async e=>{if(!e)return{items:[],thumbs:{}};let t=await Xn();return{items:t,thumbs:await En(t)}},Mp=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:Jt(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),Al=S({tag:"studio-insert-browser",style:!0,mixins:[Hi({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:l.string({defaultValue:"insert",sync:"local"}),insertTab:l.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:l.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:l.array({defaultValue:[],sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:l.array({defaultValue:[]}),thumbs:l.object({defaultValue:{}}),itemThumbs:l.object({defaultValue:{}}),tree:l.object({defaultValue:{}}),expanded:l.object({defaultValue:{}}),projectCount:0,_media:l.object({reactive:!1,defaultValue:null}),_projects:l.object({reactive:!1,defaultValue:null})},async connected(){this._media=Is(()=>Tp(de()),{name:"studio:insert-media",invalidateOn:wl}),this._projects=Is(()=>{let e=de();return e?jn({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),$l.subscribe(()=>this._media.invalidate()),Ie(ci,()=>{this._media.invalidate(),this._projects.invalidate()}),Ie(er,()=>this._media.invalidate()),tr.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return fr(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return Mn(this.library,Cp(t)).filter(i=>!i.disabled&&i.uri&&(this.insertTab!=="media"||i.kind!=="audio")).map(Mp)},_selectionItems(){let e=this._category();return e==="filters"?si().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?oi.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?ii(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),i=hr(e,{kind:this._kind(),snippets:Un()});return e==="media"||e==="audio"?mi([...pi(i,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?mi([...pi(i,t),...this._selectionItems()],this.query):mi(pi(i,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,i]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],s="";try{if(t==="snippet"){let o=Ge(i);o&&o.build&&(s=await V.snippetPreview(o,zt(o.inputs||[])))}else if(t==="filter")s=await _l(i);else if(t==="effect")s=await kl(i);else if(t==="preset")s=await Sl(i);else return}catch{s=""}this.itemThumbs={...this.itemThumbs,[e]:s}},async _onSearchKey(e){if(e.key!=="Enter"||!bt(this.query)||this.importing)return;let t=Cl(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let i=await V.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});Q.notify({title:"Added to the library",body:i.name,kind:"success"}),this.query=""}catch(i){Q.notify({title:"Import failed",body:i instanceof Error?i.message:String(i),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||Tn(e.dataTransfer,t.asset)},_onContextMenu(e,t){let i=[{label:"Insert",icon:"plus",action:()=>_.insertItem(t)}];if(t.kind==="asset"&&t.asset&&i.push({label:"Remove from library",icon:"trash-2",action:()=>{Gn(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let s=t.snippetId;i.push({label:"Delete snippet",icon:"trash-2",action:()=>qn(s)})}e.preventDefault(),Ae(null,{items:i,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${i=>this._onDragStart(i,e)}
        @select=${()=>_.insertItem(e)}
        @contextmenu=${i=>this._onContextMenu(i,e)}></lc-tile>
    `},_renderInsert(){let e=_,t=this._kind(),i=this._category(),s=bt(this.query)?[]:this._items(),o=this.recentInserts.map(r=>s.find(c=>c.id===r)).filter(r=>!!r).slice(0,4),n=this.insertTab==="effects"&&i!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":bt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${pr.map(r=>a`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${mr(this.insertTab,t).map(r=>a`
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
          ${this.insertTab==="media"||this.insertTab==="audio"?Wi(this._media,()=>this._renderGrid(s),{loading:()=>a`<div class="ib-hint">Loading…</div>`}):this._renderGrid(s)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:bt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return El({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>be("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),Ae(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>Vt(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var Pl=({event:e,stripCol:t,rowsEl:i,msPerPx:s=fi})=>{if(!t||!i||!e)return null;let o=t.getBoundingClientRect(),n=i.getBoundingClientRect(),r=Math.max(0,e.clientX-o.left),c=Math.max(0,e.clientY-n.top),d=Math.max(0,hi(r*s)),f=Math.max(0,Math.floor(c/Je));return{ms:d,displayIdx:f}},Ki=(e,t)=>{let i=new Set;if(!e)return i;if(i.add(e),(t||[]).find(o=>o.id===e)?.type==="group")for(let o of t)o.parentId===e&&i.add(o.id);return i},Nt=({rows:e,displayIdx:t,allLayers:i,sourceSet:s})=>{let o=(i||[]).filter(r=>!s.has(r.id)),n=null;for(let r=t;r<(e||[]).length;r++){let c=e[r];if(c.depth===0&&!s.has(c.layer.id)){n=c.layer;break}}return n?o.findIndex(r=>r.id===n.id)+1:0},jl=({rows:e,displayIdx:t,allLayers:i})=>Nt({rows:e,displayIdx:t,allLayers:i,sourceSet:new Set});var Ep={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},Dl=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${i=>i.stopPropagation()}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,Ip=(e,t)=>{let{selectedClipIds:i,renamingId:s,timeline:o,dragPrefix:n,on:r}=t,c=i?.includes(e.id),d=!!e.hidden,f=(o?.layers||[]).filter(y=>y.parentId===e.id).length,p=e.name||"Group",b=s===e.id,h=!!e.locked;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${c?"is-selected":""} ${d?"is-off":""} ${h?"is-locked":""}"
        title="${p} · ${f} child${f===1?"":"ren"}"
        @click=${y=>r.rowClick(y,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show group":"Hide group"}
          @click=${y=>r.toggleVisibility(y,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${h?"is-on":""}" data-lock
          title=${h?"Unlock group":"Lock group"}
          @click=${y=>r.toggleLock(y,e)}>
          <lc-icon name=${h?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <button class="cr-row-caret"
          title=${e.collapsed?"Expand":"Collapse"}
          @click=${y=>{y.stopPropagation(),r.toggleGroupCollapse(e)}}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="12" class="lp-type cr-group-icon"></lc-icon>
        ${b?Dl(e,r):a`
          <span class="lp-name"
            @dblclick=${y=>{y.stopPropagation(),r.startRename(e)}}>${p}</span>
        `}
        <span class="lp-group-count">${f}</span>
        <button class="cr-row-kebab"
          title="More"
          @click=${y=>r.openMenu(y,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Ap=(e,t,i)=>{let{selectedClipIds:s,renamingId:o,dragPrefix:n,on:r}=i,c=s?.includes(e.id),d=e.hidden,f=Ep[e.type]||"circle",p=re[e.type],b=ze(e),h=he(i.timeline.layers||[],e),y=`${p?.label||e.type}${d?" \xB7 hidden":""}${h?" \xB7 locked":""}`,I=o===e.id;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${c?"is-selected":""} ${d?"is-off":""} ${h?"is-locked":""}"
        title=${y}
        style=${t?`padding-left:${t*16}px;`:""}
        @click=${C=>r.rowClick(C,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show":"Hide"}
          @click=${C=>r.toggleVisibility(C,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${h?"is-on":""}" data-lock
          title=${h?"Unlock":"Lock"}
          @click=${C=>r.toggleLock(C,e)}>
          <lc-icon name=${h?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${f} size="12" class="lp-type"></lc-icon>
        ${I?Dl(e,r):a`
          <span class="lp-name"
            @dblclick=${C=>{C.stopPropagation(),r.startRename(e)}}>${b}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${C=>r.openMenu(C,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Ol=(e,t)=>e.isGroup?Ip(e.layer,t):Ap(e.layer,e.depth,t);var Pp=new Map;var Yi=(e,t)=>{let i=Pp.get(e);if(i!==void 0)return i.run(t)};var yo=(e,t)=>{_.selectClip(e.id,"set"),setTimeout(()=>Yi(t),0)},jp=(e,{onRename:t}={})=>{let i=_;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>i.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>i.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>i.deleteGroupCascade(e.id)}];let s=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>i.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>i.splitLayers([e.id])}];return e.parentId&&s.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>i.removeFromGroup(e.id)}),s.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>i.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>i.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>i.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>i.layerBack(e.id)}),e.type==="image"&&s.push({label:"Replace image",icon:"image",group:"4",action:()=>yo(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>yo(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>yo(e,"studio.image.erase")}),s.push({label:"Delete",icon:"trash-2",group:"9",action:()=>i.deleteClip(e.id)}),s},Ze=(e,t,i)=>{Ae(null,{items:jp(e,i),target:e,point:t})};var vo="studio-layer:",Rl=S({tag:"studio-layer-panel",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),renamingId:""},_displayRows(){return ni(this.timeline?.layers||[])},_toggleGroupCollapse(e){_.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),_.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),_.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let i=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";_.selectClip(t.id,i)},_openRowMenu(e,t){e.stopPropagation(),_.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();Ze(t,{x:i.left,y:i.bottom+4},{onRename:s=>this._startRename(s)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&_.updateClip(e.id,{name:i||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:vo,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=_;if(!e?.draggedId?.startsWith?.(vo))return;let i=e.draggedId.slice(vo.length),s=this.timeline?.layers||[];if(!s.find(r=>r.id===i))return;let o=Ki(i,s),n=Nt({rows:this._displayRows(),displayIdx:e.index??0,allLayers:s,sourceSet:o});o.size>1?t.moveLayers([...o],n):t.moveLayer(i,n)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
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
            ${e.map(i=>Ol(i,t))}
          </lc-droparea>
        `}
      </div>
    `}});var Dp=e=>typeof e=="string"&&e.startsWith("token:color."),Op=e=>typeof e=="string"&&e.startsWith("token:font."),Rp=e=>String(e).replace(/^token:color\./,"").split("|")[0],Lp=e=>String(e).replace(/^token:font\./,"").split("|")[0],xo=e=>e.brandKit??null,zp=[300,400,500,600,700,800],Fp=(e,t,i)=>{let s=e.brandColors||[];return s.length?i`
    <div class="brand-swatches">
      ${s.map(o=>i`
        <button class="brand-swatch" title=${`${o.name||o.value}${o.role?` (${o.role}, brand-linked)`:""}`}
          style="background:${o.value}"
          @click=${()=>t(o.role?`token:color.${o.role}|${o.value}`:o.value)}></button>
      `)}
    </div>
  `:""},Ll=(e,t,i)=>i`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;ee("clip-color",(e,t,i,s)=>{let o=Dp(t),n=o?ui(t,xo(e))||"#000000":t||"#000000";return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${n} @input=${r=>i(r.target.value)} />
      ${o?Ll(Rp(t),()=>i(n),s):s`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>i(r.target.value)} />`}
    </div>
    ${Fp(e,i,s)}
  `});ee("clip-gradient",(e,t,i,s)=>{let o=t||{};return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${o.from||"#000000"}
        @input=${n=>i({...o,from:n.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${o.to||"#000000"}
        @input=${n=>i({...o,to:n.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(o.angle??180)}
        @input=${n=>i({...o,angle:Number(n.target.value)})} />
    </div>
  `});ee("clip-pan",(e,t,i,s)=>{let o=t||{scale:1,x:0,y:0};return s`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(o.scale??1)}
        @input=${n=>i({...o,scale:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(o.x??0)}
        @input=${n=>i({...o,x:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(o.y??0)}
        @input=${n=>i({...o,y:Number(n.target.value)})} />
    </div>
  `});ee("clip-font",(e,t,i,s)=>{let o=Op(t),n=o?ui(t,xo(e))||"":t||"";return s`
    ${o?s`<div class="mb-1">${Ll(Lp(t),()=>i(n),s)}</div>`:""}
    <studio-font-picker .value=${n}
      @pick=${r=>i(r.detail.value??r.detail.family)}></studio-font-picker>
  `});ee("clip-weight",(e,t,i,s)=>{let o=ui(e.fontFamily,xo(e)),n=(o?sr(o)?.variants:null)||zp,r=Number(t)||400;return s`
    <div class="weight-row">
      ${n.map(c=>s`
        <button class="weight-chip ${r===c?"is-active":""}"
          @click=${()=>i(c)}>${c}</button>
      `)}
    </div>
  `});ee("clip-icon",(e,t,i,s)=>s`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${o=>i(o.target.value)} />
  </div>
`);ee("clip-markup",(e,t,i,s)=>{let o=e.spans,n=Array.isArray(o)&&o.length>0&&!gi(o),r=!n&&gi(o)?xr(o):t??"";return s`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${n}
      @input=${c=>i(c.target.value)}></textarea>
    ${n?s`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!n&&gi(o)?s`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});ee("clip-file",(e,t,i,s)=>{let o=typeof t=="string"?t:"",{thumbUrl:n,onUpload:r,onReplace:c,onRemoveBg:d,onErase:f}=e,p=(e.accept||"image/*").includes("image");return s`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${n?`background-image:url(${n});`:""}>
        ${n?"":s`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${o}
          @input=${b=>i(b.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${e.accept||"image/*"}
              @change=${b=>{let h=b.target.files?.[0];h&&r(h),b.target.value=""}} />
          </label>
          ${o?s`<button class="file-clear-button" @click=${()=>i("")}>Clear</button>`:""}
          ${o&&p?s`
            ${c?s`<button class="file-clear-button" @click=${c}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${d?s`<button class="file-clear-button" @click=${()=>d(o)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${f?s`<button class="file-clear-button" @click=${()=>f(o)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var zl=new Set(["box.x","box.y","rotation","opacity"]),Vp=new Set(["color","gradient","pan","font","weight","icon"]),Np=(e,t)=>{let i={name:e.key,label:e.label,type:"text"};return e.help&&(i.help=e.help),e.options&&(i.options=e.options),e.min!=null&&(i.min=e.min),e.max!=null&&(i.max=e.max),e.step!=null&&(i.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...i,cmsType:"clip-markup"}:{...i,type:"textarea",rows:3}:e.type==="boolean"?{...i,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...i,cmsType:"clip-file",accept:e.accept||"image/*"}:Vp.has(e.type)?{...i,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...i,type:e.type}:i},Gi=(e,t)=>e.filter(i=>!zl.has(i.key)).map(i=>Np(i,t)),Xi=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,Fl=(e,t)=>{if(!e.length)return[];let[i,...s]=e.map(o=>t(o));return i.filter(o=>!zl.has(o.key)&&o.type!=="file"&&s.every(n=>n.some(r=>r.key===o.key&&r.type===o.type)))},Vl=(e,t)=>{let i={};for(let s of t){let o=e.map(n=>n[s.key]);o.every(n=>n===o[0])&&(i[s.key]=o[0])}return i};var Bp=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],qp=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],Nl=({clip:e,on:t})=>{let i=_;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${s=>i.updateClip(e.id,{filters:s.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},Bl=({clip:e,layers:t,on:i})=>{let s=_;if(e.type==="audio"||e.type==="color-bg")return"";let o=e.effects||[],n=e.blend||"normal",r=e.mask||null,c=(t||[]).filter(d=>d.id&&d.id!==e.id&&d.type!=="group"&&d.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${d=>s.updateClip(e.id,{blend:d.target.value})}>
            ${Bp.map(d=>a`<option value=${d.value} ?selected=${d.value===n}>${d.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${d=>{let f=d.target.value;s.updateClip(e.id,{mask:f?{type:r?.type||"alpha",source:f,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${c.map(d=>a`<option value=${d.id} ?selected=${r?.source===d.id}>${d.name||d.type} (${d.id})</option>`)}
          </select>
          ${r?.source?a`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${d=>s.updateClip(e.id,{mask:{...r,type:d.target.value}})}>
                ${qp.map(d=>a`<option value=${d.value} ?selected=${(r.type||"alpha")===d.value}>${d.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${d=>s.updateClip(e.id,{mask:{...r,invert:d.target.checked}})} /> Invert
              </label>
            </div>`:O}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${o.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${o.map((d,f)=>{let p=zn(d.id);return Ft({icon:p?.icon||"sparkles",name:p?.label,unknown:p?"":`Unknown effect: ${d.id}`,onRemove:()=>s.removeFromClipList(e.id,"effects",f),body:p?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(p.params||[]).map(b=>ao(b,d.params?.[b.key],h=>s.patchClipListParams(e.id,"effects",f,{[b.key]:h})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>i.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${oi.map(d=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${d.label} @click=${()=>s.addEffect(e.id,d.id)}>
                <lc-icon name=${d.icon||"sparkles"} size="11"></lc-icon> ${d.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var Up=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],Wp=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],ql=({clip:e})=>{let t=_;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.keyframes||[],s=new Set(i.map(n=>n.prop)),o=Os.filter(n=>!s.has(n.value)&&(n.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${i.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:O}
        ${i.map((n,r)=>{let c=Os.find(d=>d.value===n.prop);return a`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${c?.label||n.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${()=>t.removeKeyframeChannel(e.id,r)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${n.channel.map((d,f)=>a`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.t??0)} step="50" title="Time (ms)"
                      @change=${p=>t.patchKeyframe(e.id,r,f,{t:Number(p.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.value??0)} step=${c?.step||.05} title="Value"
                      @change=${p=>t.patchKeyframe(e.id,r,f,{value:Number(p.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${p=>t.patchKeyframe(e.id,r,f,{easing:p.target.value})}>
                      ${Wp.map(p=>a`<option value=${p} ?selected=${(d.easing||"linear")===p}>${p}</option>`)}
                    </select>
                    <button class="anim-remove" title="Remove key" @click=${()=>t.removeKeyframe(e.id,r,f)}><lc-icon name="x" size="10"></lc-icon></button>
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
          </div>`:O}
      </div>
    `},Ul=({clip:e,addAnimOpen:t,on:i})=>{let s=_;if(e.type==="audio")return"";let o=e.animations||[];return a`
      <div class="anim-section">

        ${o.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${o.map((n,r)=>{let c=On(n.presetId),d=n.params?.duration??c?.defaultParams.duration??400;return Ft({icon:c?.icon,name:c?.label,unknown:c?"":`Unknown preset: ${n.presetId}`,onRemove:()=>s.removeFromClipList(e.id,"animations",r),body:c?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${n.range||"in"}
                        @change=${f=>s.patchClipListItem(e.id,"animations",r,{range:f.target.value})}>
                        ${Up.map(f=>a`<option value=${f.value}>${f.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(d)}
                        @input=${f=>s.patchClipListParams(e.id,"animations",r,{duration:Number(f.target.value)})} />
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
              ${["in","out","ambient"].map(n=>{let r=ii(e.type,n);return r.length?a`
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
    `};var $o=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),Hp=new Set(["shape","gif","lottie","scene"]),Kp=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],Wl=({clip:e})=>{let t=_;if(!$o.has(e.type))return"";let i=e.box||{},s=i.x??.5,o=i.y??.5,n=e.rotation||0,r=e.opacity!=null?e.opacity:1,c=Hp.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${Kp.map(d=>a`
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
    `};var Yp=()=>_.takePendingTextFocus(),Gp=e=>di(e).colors.filter(t=>t.value),Xp={effects:"effects",filters:"filters",presets:"animations"},Hl=e=>Jn.items.value.find(t=>t.id===e)??null,Jp=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),Kl=S({tag:"studio-props-editor",style:!0,props:{clip:l.object(),fields:l.array({defaultValue:[]}),slug:"",thumbs:l.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:l.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=Yp();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(o=>o.type==="file");if(t.length===0)return;let i={...this.thumbs},s=!1;for(let o of t){let n=this.clip[o.key],r=`${o.key}:${n}`;if(!n||i[r])continue;let c=await Cn(It(this.slug,n));c&&(i[r]=c,s=!0)}s&&(this.thumbs=i)},async _onUpload(e,t){if(!t||!this.slug)return;let i=await Yn(t);_.updateClip(this.clip.id,{[e]:i})},async _runGenerate(e,t,i){if(!i||!this.slug)return;let s=await e.run(Jp(It(this.slug,i)));typeof s=="string"&&s&&_.updateClip(this.clip.id,{[t]:s})},_formFields(){let e=this.clip,t=o=>Le.value.includes(o),i=Hl("bg-removal"),s=Hl("inpaint");return Gi(this.fields||[],e).map(o=>o.cmsType==="clip-file"?{...o,thumbUrl:this.thumbs[`${o.name}:${this.clip?.[o.name]}`],onUpload:n=>this._onUpload(o.name,n),...t("library")?{onReplace:()=>Yi("studio.image.replace")}:{},...i?{onRemoveBg:n=>this._runGenerate(i,o.name,n)}:{},...s?{onErase:n=>this._runGenerate(s,o.name,n)}:{}}:o.cmsType==="clip-markup"?{...o,spans:e?.type==="text"?e.spans:null}:o.cmsType?.startsWith("clip-")?{...o,brandKit:this.brandKit,brandColors:Gp(this.brandKit),fontFamily:this.clip?.fontFamily}:o)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:i=>_.openInsertBrowser("effects",Xp[i]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${Wl(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${Nl(e)}${Bl(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${Ul(e)}${ql(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${i=>_.setClipField(this.clip.id,i.detail.name,Xi(t.find(s=>s.name===i.detail.name),i.detail.value))}>
        </lc-form>
      </div>
    `}});var Yl=S({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:l.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:l.object({id:l.string()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(i=>i.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await Bn({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");Q.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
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
    `:a``}});var Qp=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],Zp=()=>{if(typeof MediaRecorder>"u")return null;for(let e of Qp)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},em=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Gl=S({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:l.array({reactive:!1,defaultValue:[]}),_startAt:l.number({reactive:!1,defaultValue:0}),_tick:l.number({reactive:!1,defaultValue:0}),_recorder:l.object({reactive:!1,defaultValue:null}),_stream:l.object({reactive:!1,defaultValue:null}),_mime:l.string({reactive:!1,defaultValue:""}),_ext:l.string({reactive:!1,defaultValue:""})},events:{close:l.any(),recorded:l.object({blob:l.any(),durationMs:l.number(),ext:l.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=Zp();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(o){o instanceof Error&&o.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${o instanceof Error?o.message:o}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let i=this._previewEl();i&&(i.srcObject=t,i.muted=!0,await i.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let s=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);s.ondataavailable=o=>{o.data?.size&&this._chunks.push(o.data)},s.onstop=()=>this._onStopped(),s.start(250),this._recorder=s,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(i=>i.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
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
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${em(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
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
    `:a``}});var tm=150,Xl=S({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:l.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:l.number({reactive:!1,defaultValue:0})},events:{insert:l.object({snippetId:l.string(),inputs:l.any()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=Ge(this.snippetId);this.values=zt(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=Ge(this.snippetId);this.values=zt(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),tm)},async _renderPreview(){let e=Ge(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await V.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=Ge(this.snippetId);return e?a`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?a`<div class="sf-desc">${e.description}</div>`:""}
            ${ae(e.inputs||[],this.values,(t,i)=>this._onChange(t,i))}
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
    `:a``}});var Jl=S({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:l.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:l.array({defaultValue:[]}),_warnings:l.array({defaultValue:[]}),_pending:!1,_seq:l.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},i=await V.loadTemplate(this.templateId).catch(()=>null),s=i?V.templateKind(i.manifest.kind):null,o=s?await V.fillTemplate({templateId:this.templateId,inputs:Kn(s,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let n=o?.outputs[this.output]?.pages??[];this._warnings=o?.warnings??[];let r=await Promise.all(n.map((c,d)=>V.templatePreview(this.templateId,{output:this.output,page:d,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,i)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${i+1}`} title=${`Page ${i+1}`}>`:a`<div class="tfs-page tfs-empty">${i+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var Ji=({id:e,icon:t,title:i,badge:s=null,actions:o="",collapsed:n,onToggle:r,onClose:c=null,body:d})=>a`
  <section class="insp-panel ${n?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${n?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${i}</span>
      ${s!=null&&s>0?a`<span class="insp-panel-badge">${s}</span>`:""}
      <div class="insp-panel-actions" @click=${f=>f.stopPropagation()}>${o}</div>
      ${c?a`
        <button class="insp-panel-close" title="Close panel" @click=${f=>{f.stopPropagation(),c()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${n?"":a`<div class="insp-panel-body">${d}</div>`}
  </section>
`,Ql=({context:e="",items:t})=>a`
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
`;var Zl=(e,{timeline:t})=>{let i=_,s=(t?.layers||[]).filter(o=>o.parentId===e.id).length;return a`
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
  `},ec=(e,{clip:t,slug:i,timeline:s})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${i}></studio-captions-panel>`;let o=t?.type?re[t.type]:null,n=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${o?.fields||[]} .layers=${s?.layers||[]} .slug=${i} section=${n}></studio-props-editor>`};var im=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,sm=({w:e,h:t})=>{let i=e>=t?34:Math.round(34*e/t),s=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${i}px;height:${s}px;"></div>`},tc=({project:e,meta:t,timeline:i})=>{let s=_;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let o=e?.kind||"video",n=o==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let c=String(r.detail.value||"").trim();c&&c!==e?.name&&s.renameProject(c)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${rr(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>s.patchMeta({width:r.w,height:r.h})}>
          ${sm(r)}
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
          ${e?.coverMs!=null?`at ${im(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>s.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${o==="carousel"?a`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${cr(i)?a`
          <lc-button border size="xs" @click=${()=>s.togglePlay()}>
            <lc-icon name=${s.playing?"pause":"play"} size="12"></lc-icon> ${s.playing?"Pause":"Play"}
          </lc-button>
          ${dr(i)?"":a`<lc-button border size="xs" @click=${()=>s.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:ur(i)?a`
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
  `},ic=({project:e})=>{let t=_,i=nr(e?.objective),s=t.objectiveChecklist();return a`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!i} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${or.map(o=>a`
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
  `},sc=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>_.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,oc=({caption:e,perSlideCaptions:t,slideCaptions:i,activePage:s,pageCount:o})=>{let n=_,r=t?i[s]||"":e;return a`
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
  `};var om=["opacity","box.x","box.y","rotation"],nm=["$n","$page","$pages","$rest","$total"],ko=e=>e.label||me(e),Qi=e=>e.variables.filter(t=>t.type==="list"),_o=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",So=e=>{let t=String(e??"").split("&").map(i=>i.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},rm=e=>navigator.clipboard?.writeText(e).catch(()=>{}),wo=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>rm(`{${e}}`)}>{${e}}</lc-tag>`,am=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>wo(me(t)))}
    ${nm.map(wo)}
  </div>
  ${Qi(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${me(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(i=>wo(me(i)))}</div>
    </div>
  `)}
`,nc=(e,{template:t,timeline:i})=>{let s=t?V.templateKind(t.kind):null;if(!s)return[];let o=Ms(s),r=((e.parentId?i?.layers.find(p=>p.id===e.parentId):null)??e).repeat,c=r?.over?{as:r.as||"item",list:o.get(r.over.split(".")[0])??null}:null,d=Object.values(e.bind??{}).flatMap(p=>ai(typeof p=="string"?p:p.path??"")?.path.split("||").map(b=>b.trim())??[]),f=e.type==="text"?[...Fe(e.text),...(e.spans??[]).flatMap(p=>Fe(p.text))]:[];return[...new Set([...Ye(e.showIf),...d,...f])].filter(p=>!Es(o,p,c))},rc=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",ac=({template:e})=>{if(!e)return"";let t=_,i=Qi(e),s=e.outputs.find(o=>o.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${s?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${o=>t.setTemplatePreview(o.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${i.length?ae(i.map(o=>({key:me(o),label:`${ko(o)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(o,n)=>t.setTemplateLength(o,Number(n))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${am(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},lc=({template:e,timeline:t})=>{if(!e||!t)return"";let i=_,s=t,o={over:s.repeat?.over??"",per:s.repeat?.per??1,balance:s.repeat?.balance!==!1,showIf:_o(s.showIf)},n=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...Qi(e).map(r=>({label:ko(r),value:me(r)}))]},...o.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return ae(n,o,(r,c)=>{if(r==="showIf")return i.patchPageTemplate({showIf:So(c)});let d={...o,[r]:c};i.patchPageTemplate({repeat:d.over?{over:d.over,per:Math.max(1,Math.floor(Number(d.per)||1)),balance:!!d.balance}:null})})},lm=e=>{let t=re[e.type]?.fields??[];return[...t.map(s=>s.key),...om].filter((s,o,n)=>n.indexOf(s)===o&&s!=="start"&&s!=="duration").map(s=>({label:t.find(o=>o.key===s)?.label??s,value:s}))},cc=e=>{let{clip:t}=e;if(!e.template||!t)return"";let i=_,s=t.bind??{},o=Object.entries(s).map(([r,c])=>({prop:r,from:typeof c=="string"?c:c.path??""})),n=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:lm(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${ae(n,{showIf:_o(t.showIf),bind:o},(r,c)=>{if(r==="showIf")return i.updateClip(t.id,{showIf:So(c)??void 0});let d=Object.fromEntries((c??[]).filter(f=>f.prop&&f.from).map(f=>{let p=s[f.prop];return[f.prop,p&&typeof p=="object"?{...p,path:f.from}:f.from]}));i.updateClip(t.id,{bind:Object.keys(d).length?d:void 0})},{addLabel:"Add a bind"})}
    ${rc(nc(t,e))}
  `},dc=(e,t)=>{if(!t.template)return"";let i=_,s=e.repeat,o=s?.place?.step??{},n={over:s?.over??"",as:s?.as??"",max:s?.max??"",columns:s?.place?.columns??"",stepX:o.x??0,stepY:o.y??0,showIf:_o(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...Qi(t.template).map(c=>({label:ko(c),value:me(c)}))]},...n.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${ae(r,n,async(c,d)=>{if(c==="showIf")return i.updateClip(e.id,{showIf:So(d)??void 0});if(c==="keep")return i.updateClip(e.id,{keep:d?!0:void 0});let f={...n,[c]:d},p=h=>h===""||h==null?void 0:Math.max(0,Math.floor(Number(h)||0)),b=f.over?{over:String(f.over),...f.as?{as:String(f.as)}:{},...p(f.max)!==void 0?{max:p(f.max)}:{},place:{step:{x:Number(f.stepX)||0,y:Number(f.stepY)||0},...p(f.columns)?{columns:p(f.columns)}:{}}}:void 0;await i.updateClip(e.id,{repeat:b}),b&&!s&&await i.fitRepeatStep(e.id)})}
    ${s?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>i.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${rc(nc(e,t))}
  `},uc=({project:e})=>{if(!e?.templateId)return"";let t=_,i=e.templateKind?V.templateKind(e.templateKind):null;return i?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${i.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var Zi=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&$o.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],cm=(e,t)=>e==="template"?ac(t):e==="instance"?uc(t):e==="page"?lc(t):e==="data"?cc(t):e==="repeat"?t.selectedClip?dc(t.selectedClip,t):"":e==="project"?tc(t):e==="objective"?ic(t):e==="scene-filters"?sc(t):e==="caption"?oc(t):ec(e,t),es=(e,t)=>{let i=_;return Zi.filter(s=>s.scope===e&&!i.isPanelClosed(s.id)&&(!s.applies||s.applies(t))).map(s=>{let o=i.isPanelCollapsed(s);return Ji({id:s.id,icon:s.icon,title:s.title,badge:s.badge?s.badge(t):null,collapsed:o,onToggle:()=>i.togglePanel(s),onClose:()=>i.togglePanelClosed(s.id),body:o?"":cm(s.id,t)})})},pc=e=>{let t=_,i=o=>({label:o.title,icon:o.icon,checked:!t.isPanelClosed(o.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(o.id)}),s=[];return e.selectedClips.length>1?s.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?s.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...Zi.filter(o=>o.scope==="group"&&(!o.applies||o.applies(e))).map(i)):e.clip&&s.push({header:"Selection"},...Zi.filter(o=>o.scope==="element"&&(!o.applies||o.applies(e))).map(i)),s.push({header:"Project"},...Zi.filter(o=>o.scope==="project"&&(!o.applies||o.applies(e))).map(i)),s},mc=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?re[e.clip.type]?.label||e.clip.type:e.project?.name||""},dm=e=>{let t=_,i=e.selectedClips.filter(r=>r.type!=="group"),s=Fl(i,r=>re[r.type]?.fields||[]);if(!s.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let o=Gi(s,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),n=i.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${o} .data=${Vl(i,s)}
        @field-change=${r=>t.updateClips(n,{[r.detail.name]:Xi(o.find(c=>c.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},fc=e=>{let t=_,i=e.selectedClip;if(i?.type==="group")return a`${Ji({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(i.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(i.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Zl(i,e)})}${es("group",e)}`;if(e.selectedClips.length>1)return Ji({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:dm(e)});let s=e.clip;if(!s)return"";let o=re[s.type],n=(s.type==="video"||s.type==="audio")&&!!s.src;return a`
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
    ${es("element",e)}
  `};var um=80,hc=S({tag:"studio-inspector",style:!0,props:{activeSlug:l.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:l.object({defaultValue:null,sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),selectedClips:l.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:l.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:l.boolean({defaultValue:!1,sync:"studioDoc"}),caption:l.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:l.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:l.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:l.array({defaultValue:[],sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:l.object({defaultValue:{},sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:l.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},um)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:_.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${Ql({context:mc(t),items:pc(t)})}
            ${fc(t)}
            ${es("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var gc=S({tag:"studio-template-swap-modal",style:!0,mixins:[Bi({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:l.object({attribute:!1,defaultValue:null}),selectedId:"",values:l.object({attribute:!1,defaultValue:{}}),entries:l.array({defaultValue:[]}),applying:!1},events:{close:l.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await V.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?V.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],i=await V.templateData(e.id,this.values),s=await V.brandKit(),o=[];for(let n of this.entries){let c=(await V.fillTemplate({templateId:n.id,data:i,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];c&&o.push({id:n.id,scene:c,options:{format:"webp",quality:.8,scale:240/c.meta.width,fs:de(),brand:s}})}return{key:JSON.stringify([t,this.values,this.entries.map(n=>`${n.id}:${n.updatedAt??""}`)]),items:o}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await Q.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await V.changeTemplate(this.slug,this.selectedId):await V.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return a``;let t=this.project.templateId;return a`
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
              ${ae(e.variables,this.values,(i,s)=>this._onChange(i,s))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var ts=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],pm={video:"Reel",carousel:"Carousel",image:"Image"},mm=["coverTitle","title","headline","heading","placeName","hook","quote"],bc=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",fm=e=>Le.value.includes(e),vc=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},Co=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),hm=e=>vc(e)?"Story":pm[e.creates||""]||"Building block",gm=e=>{let t=mm.map(i=>e.sample?.[i]).find(i=>typeof i=="string"&&i.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},yc=(e,t,i)=>e==="reels"?i.creates==="video":e==="carousels"?i.creates==="carousel":e==="stories"?vc(i):e==="series"?Co(i):e==="yours"?t.source==="workspace":!0,xc=S({tag:"studio-templates-view",style:!0,mixins:[Hi({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:l.array({defaultValue:[]}),defaults:l.object({attribute:!1,defaultValue:{}}),thumbs:l.object({attribute:!1,defaultValue:{}}),filter:"",tab:l.string({defaultValue:"all",enum:ts.map(e=>e.id)}),creates:l.array({defaultValue:[]}),myLook:!0,usage:l.object({attribute:!1,defaultValue:{}}),using:l.object({attribute:!1,defaultValue:null}),creating:l.object({attribute:!1,defaultValue:null}),busy:!1,_pending:l.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await at()).ready)return;this.filter=bc(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(Ie(Zn,e)),this.$own(Le.subscribe(e));let t=V.social();if(t){let i=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",i)),this.$own(t.$state.subscribe("scope",i)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=bc(this.uri))},async _load(){this.entries=await V.templateEntries();let e={};for(let t of V.templateKinds())e[t.id]=await V.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=V.social();if(!e)return;let t=e.scopedPosts(),i=e.kpis(t).avgViews,s=e.buildCuts(t),o={};for(let n of s.byTemplate)o[String(n.key)]={n:n.n,ratio:i&&n.avgViews?Math.round(n.avgViews/i*10)/10:null};this.usage=o},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,i=await V.templatePreview(e,{width:360,brand:t});i&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:i})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return be(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=V.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:Wn(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await V.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await V.customizeTemplate(e.id);t.outputs[0]&&await be(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let i=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>V.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let s=await Q.prompt("Rename template",{value:t.name});s?.trim()&&await V.renameTemplate(t.id,s.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>V.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await Q.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await V.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await Q.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await V.deleteTemplate(t.id)}}];Ae(e,{items:i,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=V.templateKinds(),t=this.filter&&e.some(i=>i.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await V.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await be(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=V.templateKind(e.kind);return!!t&&Co(t)&&fm("series")},_usageLine(e,t){let i=this.usage[e.id];return[hm(t),i?.n?`used ${i.n} ${i.n===1?"time":"times"}`:"",i?.ratio?`${i.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let i=gm(t),s=this.thumbs[e.id]||"",o=this.defaults[t.id]===e.id;return a`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${s} alt=${e.name} .scrim=${!!i}
          @click=${()=>this._use(e)}>
          ${s?"":a`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${Co(t)?a`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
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
    `},_pairs(){let e=new Map(V.templateKinds().map(i=>[i.id,i])),t=Array.isArray(this.creates)&&this.creates.length?this.creates:null;return this.entries.filter(i=>!this.filter||i.kind===this.filter).map(i=>({entry:i,kind:e.get(i.kind)})).filter(i=>{if(!i.kind)return!1;if(!t)return!0;let s=i.kind.creates;return!!s&&t.includes(s)}).map(i=>i)},_renderUse(){let e=this.using;if(!e)return"";let t=V.templateKind(e.entry.kind);if(!t)return"";let i=t.variables.filter(n=>!n.advanced),s=t.variables.filter(n=>n.advanced),o=(n,r)=>{this.using={...e,values:{...e.values,[n]:r}}};return a`
      <lc-modal size="lg" open @modal-close=${()=>{this.using=null}}>
        <div slot="header" class="text-sm font-semibold">New from ${e.entry.name}</div>
        <div class="tv-use">
          ${ae([{key:"name",label:"Project name",type:"text",required:!0}],{name:e.name},(n,r)=>{this.using={...e,name:String(r??"")}})}
          ${ae(i,e.values,o)}
          ${s.length?a`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${ae(s,e.values,o)}
            </details>
          `:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.using=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy||!e.name.trim()} @click=${()=>this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `},_renderNew(){let e=this.creating;if(!e)return"";let i=[{key:"kind",label:"Kind",type:"select",options:V.templateKinds().map(s=>({label:s.name,value:s.id}))},{key:"name",label:"Name",type:"text",required:!0}];return a`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${ae(i,e,(s,o)=>{this.creating={...e,[s]:String(o??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=V.templateKinds(),t=this._pairs(),i=t.filter(({entry:r,kind:c})=>yc(this.tab,r,c)),s=this.filter?e.find(r=>r.id===this.filter):null,o=Math.max(0,ts.findIndex(r=>r.id===this.tab)),n=!(Array.isArray(this.creates)&&this.creates.length===1);return a`
      <div class="tv-root">
        <header class="tv-head">
          ${n?a`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${o}
              @tab-change=${r=>{this.tab=ts[r.detail]?.id??"all"}}>
              ${ts.map(r=>a`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:c,kind:d})=>yc(r.id,c,d)).length}</span></button>`)}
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
    `}});var $c=e=>ne({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var To=(e,t=12)=>{let i=Math.max(0,Number(e)||0),s=Math.max(1,Math.floor(t));return Array.from({length:s},(o,n)=>Math.round((n+.5)*i/s))},wc=(e,t,i=12)=>{let s=Math.max(1,Number(t)||0),o=Math.max(1,Math.floor(i)),n=Math.max(0,Number(e)||0);return Math.min(o-1,Math.max(0,Math.floor(n/s*o)))};var bm=12,ym=4,kc=1500,et=new Map,Mo=0,_c=[],vm=()=>new Promise(e=>{let t=()=>{Mo++,e(void 0)};Mo<ym?t():_c.push(t)}),xm=()=>{Mo--,_c.shift()?.()},Sc=(e,t)=>Promise.race([e,new Promise((i,s)=>setTimeout(()=>s(new Error("filmstrip: first frame over budget")),t))]),Eo=(e,t,i)=>{let s=36/Math.max(1,i),o=document.createElement("canvas");return o.width=Math.max(1,Math.round(t*s)),o.height=36,o.getContext("2d")?.drawImage(e,0,0,o.width,o.height),o},$m=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-W4D7XG5N.js"),i=await t(e);if(!i)return null;try{let s=Math.round(i.duration*1e3),o=To(s),n=await Sc(i.frameAt("filmstrip",o[0]),kc);if(!n)return null;let r=i.width||n.width,c=i.height||n.height,d=[Eo(n,r,c)];for(let f of o.slice(1)){let p=await i.frameAt("filmstrip",f);d.push(Eo(p||n,r,c))}return{frames:d,durationMs:s,width:d[0].width,height:36}}finally{i.dispose()}},wm=async e=>{let{createVideoSource:t,awaitFrameAt:i,disposeVideoSource:s}=await import("./video-sources-L4V2FL3K.js"),o=await Sc(t(e),kc);try{let n=Math.round((o.duration||0)*1e3),r=[];for(let c of To(n))await i(o,c),r.push(Eo(o.videoEl,o.width,o.height));return{frames:r,durationMs:n,width:r[0]?.width||0,height:36}}finally{s(o)}},km=async(e,t,i)=>{let s=await e?.readFileAsBlob?.(It(t,i));if(!s)return null;await vm();try{return await $m(s)??await wm(s)}catch(o){return console.warn("[studio] filmstrip unavailable:",o instanceof Error?o.message:o),null}finally{xm()}},Cc=(e,t,i)=>{let s=`${t}:${i}`,o=et.get(s);if(o)return et.delete(s),et.set(s,o),o;let n=km(e,t,i);for(et.set(s,n);et.size>bm;){let r=et.keys().next().value;if(r===void 0)break;et.delete(r)}return n};var Tc=S({tag:"studio-tl-filmstrip",mixins:[$c("_draw"),Tl("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:l.boolean({reactive:!1,defaultValue:!1}),_strip:l.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=de();if(!e)return;this._strip||(this._strip=await Cc(e,this.slug,this.src));let t=this._strip,i=this.querySelector("canvas");if(!t||!t.frames.length||!i||!i.clientWidth)return;let s=i.clientWidth,o=i.clientHeight||t.height;i.width=s,i.height=o;let n=i.getContext("2d");if(!n)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*o)),c=this.spanMs||t.durationMs||1;for(let d=0;d<s;d+=r){let f=(this.inMs||0)+(d+r/2)/s*c,p=t.frames[wc(f,t.durationMs,t.frames.length)];p&&n.drawImage(p,d,0,r,o)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var Io=[{id:"text",label:"Text",icon:re.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:re.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:re.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:re["color-bg"]?.icon||"square",types:["color-bg"]}],_m=e=>Io.find(t=>t.types.includes(e))?.id||"overlay",Sm=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,Cm=e=>{let t=[...e].sort((s,o)=>s.startMs-o.startMs),i=[];for(let s of t){let o=i.findIndex(n=>n<=s.startMs);o===-1&&(o=i.length,i.push(0)),s.subRow=o,i[o]=s.startMs+s.durationMs}return{items:t,subRowCount:Math.max(1,i.length)}},Mc=e=>{let t=e?.layers||[],i=Object.fromEntries(Io.map(o=>[o.id,[]]));for(let o of t){if(o.parentId)continue;if(o.type==="group"){let r=ti(e,o.id);i.scenes.push({clip:o,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let n=_m(o.type);i[n].push({clip:o,startMs:Number(o.start)||0,durationMs:Sm(o),subRow:0})}let s=[];for(let o of Io){let n=i[o.id];if(!n.length)continue;let r=Cm(n);s.push({id:o.id,label:o.label,icon:o.icon,items:r.items,subRowCount:r.subRowCount})}return s},Ec=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),Ic=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var Bt=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],Tm=2e3,ss=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let i=Math.floor(t/6e4),s=Math.round(t%6e4/1e3);return`${i}:${String(s).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},Ac=({durationMs:e,msPerPx:t,minLabelPx:i=56})=>{let s=Math.max(Number(t)||0,.001),o=Math.max(0,Number(e)||0),n=Bt.findIndex(f=>f.major/s>=i);for(n<0&&(n=Bt.length-1);n<Bt.length-1&&o/Bt[n].minor>Tm;)n++;let r=Bt[n],c=[],d=[];for(let f=0;f<=o;f+=r.minor){let p=f/s;f%r.major===0?c.push({ms:f,px:p,label:ss(f)}):d.push({ms:f,px:p})}return{step:r.major,minorStep:r.minor,major:c,minor:d}};var Pc=({getTimeline:e,getRows:t,getSelectedIds:i,getRowsEl:s,getMode:o,getMsPerPx:n,$requestUpdate:r,setCursor:c,getPlayheadMs:d,onSnapGuide:f})=>{let p=()=>o?.()==="tracks",b=()=>n?.()??fi,h=null,y=null,I=null,C=x=>{x!==I&&(I=x,f?.(x))},T=x=>{let E=e(),D=new Set([0]);E?.meta?.duration&&D.add(E.meta.duration);let F=d?.();typeof F=="number"&&Number.isFinite(F)&&D.add(F);for(let U of E?.layers||[]){if(!U||x.has(U.id)||U.type==="group"||U.hidden)continue;let W=U.start||0,H=U.type==="audio"?Math.max(0,(U.out??0)-(U.in??0)):U.duration||0;D.add(W),H&&D.add(W+H)}return[...D]},u=x=>{if(!h?.snapEdges)return null;let E=null;for(let D of x)for(let F of h.snapEdges){let U=Math.abs(F-D);U<=10*b()&&(!E||U<E.dist)&&(E={dist:U,edge:F,shift:F-D})}return E};return{beginDrag:(x,E,D)=>{if(x.button!==0)return;if(x.preventDefault(),x.stopPropagation(),he(e()?.layers||[],E)){_.selectClip(E.id,x.shiftKey||x.metaKey||x.ctrlKey?"toggle":"set");return}let F=D;if(F==="pending"&&E.type!=="group"){let q=x.currentTarget.getBoundingClientRect(),v=x.clientX-q.left;v<ct?F="resize-left":v>q.width-ct&&(F="resize-right")}let W=t().findIndex(q=>q.layer.id===E.id);if(h={type:F,clipId:E.id,clipType:E.type,startX:x.clientX,startY:x.clientY,origStart:E.start,origDuration:E.duration,sourceDisplayIdx:W,targetDisplayIdx:W,moved:!1,modKey:x.shiftKey||x.metaKey||x.ctrlKey,batchOpen:!1},E.type==="group"){let v=(e()?.layers||[]).filter(P=>P.parentId===E.id);h.origChildStarts=Object.fromEntries(v.map(P=>[P.id,Number(P.start)||0]))}let H=new Set([E.id]);if(h.origChildStarts)for(let q of Object.keys(h.origChildStarts))H.add(q);h.snapEdges=T(H),F==="vertical-locked"&&(c("grabbing"),_.beginUndoBatch("Reorder layer"),h.batchOpen=!0,r())},beginMarquee:x=>{if(x.button!==0)return;let D=x.target?.classList;if(!D?.contains?.("tl-strip-col")&&!D?.contains?.("tl-rows"))return;let F=s();if(!F)return;let U=F.getBoundingClientRect();x.preventDefault(),y={startX:x.clientX-U.left,startY:x.clientY-U.top,endX:x.clientX-U.left,endY:x.clientY-U.top,modKey:x.shiftKey||x.metaKey||x.ctrlKey,moved:!1},r()},onMove:x=>{let E=_;if(y){let H=s();if(!H)return;let q=H.getBoundingClientRect();y={...y,endX:x.clientX-q.left,endY:x.clientY-q.top,moved:!0},r();return}if(!h)return;let D=x.clientX-h.startX,F=x.clientY-h.startY;if(!h.moved){if(Math.abs(D)<Ds&&Math.abs(F)<Ds)return;if(h.moved=!0,h.type==="pending"){p()||Math.abs(D)>=Math.abs(F)?h.type="horizontal":(h.type="vertical",c("grabbing"));let H=h.type==="horizontal"?"Time-shift clip":"Reorder layer";E.beginUndoBatch(H),h.batchOpen=!0,r()}else!h.batchOpen&&(h.type==="resize-left"||h.type==="resize-right")&&(E.beginUndoBatch("Resize clip"),h.batchOpen=!0)}let U=D*b(),W=hi(U);if(h.type==="horizontal"){if(h.clipType==="group"&&h.origChildStarts){let L=Math.min(...Object.values(h.origChildStarts)),Y=Math.max(W,-L);E.timeShiftGroupSet(h.clipId,Y,h.origChildStarts);return}let H=h.origStart+U,q=h.origDuration||0,v=u([H,H+q]),P=Math.max(0,v?H+v.shift:h.origStart+W);C(v?v.edge:null),E.updateClip(h.clipId,{start:P});return}if(h.type==="resize-right"){let H=h.origStart+h.origDuration+U,q=u([H]),v=q?q.edge:h.origStart+h.origDuration+W;C(q?q.edge:null),E.updateClip(h.clipId,{duration:Math.max(100,v-h.origStart)});return}if(h.type==="resize-left"){let H=h.origStart+U,q=u([H]),v=Math.max(0,q?q.edge:h.origStart+W);C(q?q.edge:null);let P=v-h.origStart,L=Math.max(100,h.origDuration-P);E.updateClip(h.clipId,{start:v,duration:L});return}if(h.type==="vertical"||h.type==="vertical-locked"){let H=s();if(!H)return;let q=H.getBoundingClientRect(),v=t(),P=x.clientY-q.top,L=Math.max(0,Math.min(v.length,Math.round(P/Je)));L!==h.targetDisplayIdx&&(h.targetDisplayIdx=L,r())}},onUp:()=>{let x=_;if(y){let D=y;if(y=null,!D.moved){D.modKey||x.selectClips([],"set"),r();return}let F=vr(D,t(),b());x.selectClips(F,D.modKey?"append":"set"),r();return}if(!h)return;let E=h;if(h=null,C(null),c(""),!E.moved){E.batchOpen&&x.commitUndoBatch(),x.selectClip(E.clipId,E.modKey?"toggle":"set"),r();return}if(E.type==="vertical"||E.type==="vertical-locked"){let D=e()?.layers||[],F=t(),U=i(),W=U.includes(E.clipId)&&U.length>1?U.slice():[E.clipId],H=Ki(E.clipId,D);for(let v of W)H.add(v);let q=Nt({rows:F,displayIdx:E.targetDisplayIdx,allLayers:D,sourceSet:H});H.size>1?x.moveLayers([...H],q):x.moveLayer(E.clipId,q)}E.batchOpen&&x.commitUndoBatch(),r()},cancel:()=>{h=null,y=null,C(null),c("")},dragInfo:()=>h,marqueeState:()=>y,marqueeRect:()=>{if(!y?.moved)return null;let x=Math.min(y.startX,y.endX),E=Math.min(y.startY,y.endY),D=Math.abs(y.endX-y.startX),F=Math.abs(y.endY-y.startY);return{x,y:E,w:D,h:F}}}};var Mm={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},jc={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},Dc=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,Oc=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,Ao=(e,{width:t,style:i,classes:s,tooltip:o,resizable:n,locked:r,filmstrip:c,fs:d,on:f})=>{let p=Mm[e.type]||"other",b=jc[e.type]||"circle",h=e.type==="audio",y=!!c&&e.type==="video"&&!!e.src&&t>40,I=e.type==="group"?e.name||"Group":ze(e),C=e.animations||[],T=C.some(m=>m.range==="in"),u=C.some(m=>m.range==="out");return a`
    <div class="tl-clip tl-clip-${p} ${s} ${r?"is-locked":""} ${y?"has-strip":""}" style=${i} title=${r?`${o} \xB7 locked`:o} data-clip=${e.id}
      @mousedown=${m=>f.clipDown(m,e)}
      @contextmenu=${m=>f.clipContextMenu(m,e)}>
      ${y?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${c.slug} .inMs=${e.in||0} .spanMs=${Dc(e)}></studio-tl-filmstrip>
      `:""}
      ${h&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${d} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-left" style="width:${ct}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${b} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${I}</span>`:""}
      ${T?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${u?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-right" style="width:${ct}px;"></div>`:""}
    </div>
  `},Em=(e,t)=>{let{msPerPx:i,timelineWidth:s,selectedClipIds:o,renamingId:n,isVerticalDrag:r,dragInfo:c,timeline:d,on:f}=t,p=o?.includes(e.id),b=!!e.hidden,h=ti(d,e.id),y=Math.max(0,h.end-h.start),I=h.start/Math.max(i,.001),C=Math.max(4,y/Math.max(i,.001)),T=(d?.layers||[]).filter(j=>j.parentId===e.id).length,u=e.name||"Group",m=n===e.id,M=r&&c?.clipId===e.id,R=!!e.locked;return a`
    <div class="tl-row tl-group-row ${M?"is-dragging":""}"
      style="height:${lt}px;margin-bottom:${Xe}px;">
      <div class="tl-label" style="width:${oe}px;flex:0 0 ${oe}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${j=>f.gripDown(j,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${b?"is-off":""}"
          title=${b?"Show group":"Hide group"}
          @click=${j=>f.toggleVisibility(j,e)}>
          <lc-icon name=${b?"eye-off":"eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${R?"is-on":""}" data-lock
          title=${R?"Unlock group":"Lock group"}
          @click=${j=>f.toggleLock(j,e)}>
          <lc-icon name=${R?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${e.collapsed?"Expand":"Collapse"}
          @click=${()=>f.toggleGroupCollapse(e)}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${m?Oc(e,f):a`
          <span class="tl-name" title=${u}
            @dblclick=${()=>f.startRename(e)}>${u}</span>
        `}
        <span class="tl-group-count">${T}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${j=>f.openMenu(j,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${T>0?Ao(e,{width:C,style:`left:${I}px;width:${C}px;`,classes:`${p?"is-selected":""} ${b?"is-off":""}`,tooltip:`${u} \xB7 ${T} child${T===1?"":"ren"}`,resizable:!1,locked:R,filmstrip:null,fs:t.fs,on:f}):""}
      </div>
    </div>
  `},Im=(e,t,i)=>{let{msPerPx:s,timelineWidth:o,selectedClipIds:n,renamingId:r,isVerticalDrag:c,dragInfo:d,on:f}=i,p=n?.includes(e.id),b=jc[e.type]||"circle",h=re[e.type],y=e.type==="audio",I=y?e.muted:e.hidden,C=y?I?"volume-x":"volume-2":I?"eye-off":"eye",T=ze(e),u=e.start/Math.max(s,.001),m=Math.max(4,Dc(e)/Math.max(s,.001)),M=e.animations||[],R=`${h?.label||e.type}${M.length?" \xB7 "+M.map(A=>A.presetId).join(", "):""}${I?y?" \xB7 muted":" \xB7 hidden":""}`,j=r===e.id,$=he(i.timeline.layers||[],e),g=c&&d&&(d.clipId===e.id||n.length>1&&n.includes(d.clipId)&&n.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${g?"is-dragging":""}"
      style="height:${lt}px;margin-bottom:${Xe}px;">
      <div class="tl-label" style="width:${oe}px;flex:0 0 ${oe}px;padding-left:${t*br}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${A=>f.gripDown(A,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${I?"is-off":""}"
          title=${y?I?"Unmute":"Mute":I?"Show":"Hide"}
          @click=${A=>f.toggleVisibility(A,e)}>
          <lc-icon name=${C} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${$?"is-on":""}" data-lock
          title=${$?"Unlock":"Lock"}
          @click=${A=>f.toggleLock(A,e)}>
          <lc-icon name=${$?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${b} size="11" class="tl-row-type"></lc-icon>
        ${j?Oc(e,f):a`
          <span class="tl-name" title=${T}
            @dblclick=${()=>f.startRename(e)}>${T}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${A=>f.openMenu(A,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${o}px;flex:0 0 ${o}px;">
        ${Ao(e,{width:m,style:`left:${u}px;width:${m}px;`,classes:`${p?"is-selected":""} ${I?"is-off":""}`,tooltip:R,resizable:!0,locked:$,filmstrip:i.filmstrips?{slug:i.slug}:null,fs:i.fs,on:f})}
      </div>
    </div>
  `},Rc=(e,t)=>e.isGroup?Em(e.layer,t):Im(e.layer,e.depth,t),Am=(e,t)=>{let{msPerPx:i,selectedClipIds:s,on:o,timeline:n}=t,r=e.clip,c=s?.includes(r.id),d=e.startMs/Math.max(i,.001),f=Math.max(6,e.durationMs/Math.max(i,.001)),p=e.subRow*(lt+2),b=r.type==="audio",h=e.isGroup?!!r.hidden:b?r.muted:r.hidden,y=e.isGroup?(n?.layers||[]).filter(T=>T.parentId===r.id).length:0,I=e.isGroup?r.name||"Group":ze(r),C=he(n.layers||[],r);return Ao(r,{width:f,style:`left:${d}px;width:${f}px;top:${p}px;height:${lt}px;`,classes:`tl-lane-clip ${c?"is-selected":""} ${h?"is-off":""}`,tooltip:e.isGroup?`${I} \xB7 ${y} child${y===1?"":"ren"}`:I,resizable:!e.isGroup,locked:C,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:o})},Lc=(e,t)=>{let{timelineWidth:i,on:s}=t,o=e.subRowCount*(lt+2)+Xe,n=Ec(e),r=e.id==="audio",c=r?n?"volume-x":"volume-2":n?"eye-off":"eye",d=r?n?"Unmute lane":"Mute lane":n?"Show lane":"Hide lane",f=Ic(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${o}px;">
      <div class="tl-lane-label" style="width:${oe}px;flex:0 0 ${oe}px;">
        <button class="cr-row-eye ${n?"is-off":""}" data-lane-toggle title=${d}
          @click=${p=>s.toggleLane(p,e)}>
          <lc-icon name=${c} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${f?"is-on":""}" data-lane-lock title=${f?"Unlock lane":"Lock lane"}
          @click=${p=>s.toggleLaneLock(p,e)}>
          <lc-icon name=${f?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${e.icon} size="12"></lc-icon>
        <span class="tl-lane-name">${e.label}</span>
        <span class="tl-lane-count">${e.items.length}</span>
      </div>
      <div class="tl-strip-col" style="width:${i}px;flex:0 0 ${i}px;">
        ${e.items.map(p=>Am(p,t))}
      </div>
    </div>
  `};var Pm=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],zc=({timelineStyle:e,zoom:t,hasSelection:i,canSplit:s,filmstrips:o,on:n})=>{let r=_;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${Pm} value=${e} data-timeline-mode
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
      <lc-slider class="tl-zoom" min=${Math.log2(Ps)} max=${Math.log2(js)} step="0.05" .value=${Math.log2(t)}
        @input=${c=>r.setTimelineZoom(2**c.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=js}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>n.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var jm=16,Fc=S({tag:"studio-timeline-view",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:l.object(),timelineStyle:l.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:l.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:l.boolean({defaultValue:!0,sync:"studioDoc"}),slug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:l.object({reactive:!1,defaultValue:null}),_scrubRect:l.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=Pc({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:i=>{document.body.style.cursor=i},getPlayheadMs:()=>this.playheadMs,onSnapGuide:i=>{this.snapGuideMs=i??-1}});let e=i=>{this._scrubRect?this._scrubTo(i.clientX):this._dragCtl.onMove(i)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return yr(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return ni(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-oe-jm;_.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),_.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let i=_;this.selectedClipIds.includes(t.id)||i.selectClip(t.id,"set"),Ze(t,{x:e.clientX,y:e.clientY},{onRename:s=>this._startRename(s)})},_openRowMenu(e,t){e.stopPropagation(),_.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();Ze(t,{x:i.left,y:i.bottom+4},{onRename:s=>this._startRename(s)})},_dropContext(e){return Pl({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!Qt(t))return;e.preventDefault(),t.dropEffect="copy";let i=this._dropContext(e);i&&(this.dropPreview=i)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=Zt(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let i=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let s=jl({rows:this._displayRows(),displayIdx:i.displayIdx,allLayers:this.timeline?.layers||[]});_.addClipsAt(t,i.ms,s)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),Ae(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>_.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let i=this.timeline?.meta?.duration||0,s=Math.max(0,Math.min(i,Math.round((e-t.left)*this._msPerPx())));_.scrub(s)},_toggleVisibility(e,t){let i=_;e.stopPropagation(),e.preventDefault(),t.type==="audio"?i.updateClip(t.id,{muted:!t.muted}):i.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),_.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),_.setLaneLocked(t.items.map(i=>i.clip.id),!t.items.every(i=>i.clip.locked))},_toggleLane(e,t){let i=_;e.stopPropagation();let s=t.items.map(o=>o.clip.id);t.id==="audio"?i.setLaneMuted(s,!t.items.every(o=>o.clip.muted)):i.setLaneVisibility(s,t.items.every(o=>o.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&_.updateClip(e.id,{name:i||null})},_toggleGroupCollapse(e){e.type==="group"&&_.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:de(),on:{gripDown:(t,i)=>this._onGripDown(t,i),clipDown:(t,i)=>this._onClipDown(t,i),clipContextMenu:(t,i)=>this._onClipContextMenu(t,i),toggleVisibility:(t,i)=>this._toggleVisibility(t,i),toggleLock:(t,i)=>this._toggleLock(t,i),openMenu:(t,i)=>this._openRowMenu(t,i),startRename:t=>this._startRename(t),commitRename:(t,i)=>this._commitRename(t,i),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s}){return a`
      <div class="tl-scale-row" style="height:${gr}px;">
        <div class="tl-label-gutter" style="width:${oe}px;flex:0 0 ${oe}px;"></div>
        <div class="tl-scale" data-ruler style="width:${i}px;flex:0 0 ${i}px;"
          @mousedown=${o=>this._onScaleDown(o)}>
          ${e.minor.map(o=>a`<div class="tl-tick is-minor" style="left:${o.px}px;"></div>`)}
          ${e.major.map(o=>a`
            <div class="tl-tick" style="left:${o.px}px;"></div>
            <span class="tl-tick-label" style="left:${o.px+3}px;">${o.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(o=>a`
            <button class="tl-marker" data-marker=${o.id} style="left:${o.ms/t}px;"
              title=${o.label?`${o.label} \xB7 ${ss(o.ms)}`:ss(o.ms)}
              @mousedown=${n=>n.stopPropagation()}
              @click=${()=>_.scrub(o.ms)}
              @contextmenu=${n=>this._onMarkerContextMenu(n,o)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:i}){let s=this.playheadMs/t,o=oe+i,n=Mc(this.timeline),r={msPerPx:t,timelineWidth:i,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:de(),timeline:this.timeline,on:{clipDown:(c,d)=>this._onClipDown(c,d),clipContextMenu:(c,d)=>this._onClipContextMenu(c,d),toggleLane:(c,d)=>this._toggleLane(c,d),toggleLaneLock:(c,d)=>this._toggleLaneLock(c,d)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${o}px;"
        @dragover=${c=>this._onAssetDragOver(c)}
        @dragleave=${c=>this._onAssetDragLeave(c)}
        @drop=${c=>this._onAssetDrop(c)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s})}
        <div class="tl-rows tl-lanes" style="min-width:${o}px;">
          ${n.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${n.map(c=>Lc(c,r))}
          <div class="tl-row-playhead" style="left:${oe+s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${oe+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:i}){let s=this._displayRows(),o=this.playheadMs/t,n=oe+i,r=this._dragCtl?.dragInfo?.(),c=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),d=c?r:null,f=c?r.targetDisplayIdx*Je-Math.floor(Xe/2)-1:null,p=this.dropPreview,b=p?oe+p.ms/t:null,h=p?p.displayIdx*Je-Math.floor(Xe/2)-1:0,y=this._rowCtx({msPerPx:t,timelineWidth:i,isVerticalDrag:c,dragInfo:d}),I=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${n}px;"
        @dragover=${C=>this._onAssetDragOver(C)}
        @dragleave=${C=>this._onAssetDragLeave(C)}
        @drop=${C=>this._onAssetDrop(C)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:o})}
        <div class="tl-rows" style="min-width:${n}px;" @mousedown=${C=>this._onRowsDown(C)}>
          ${s.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${s.map(C=>Rc(C,y))}
          ${f!=null?a`<div class="tl-drop-indicator" style="top:${f}px;"></div>`:""}
          ${I?a`<div class="tl-marquee" style="left:${I.x}px;top:${I.y}px;width:${I.w}px;height:${I.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${oe+o}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${oe+this.snapGuideMs/t}px;"></div>`:""}
          ${b!=null?a`
            <div class="tl-drop-time" style="left:${b}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,h??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),i=this._timelineWidth(),o={ticks:Ac({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:i};return a`
      ${zc({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(n=>_.canSplitLayer(n,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${n=>this._onWheel(n)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(o):this._renderLayers(o)}
      </div>
    `}});var Vc=({timeline:e,tool:t,safeGuide:i,selectedClipIds:s,drillInId:o,playheadMs:n,canvas:r,assets:c,marquee:d,guides:f,on:p})=>{let b=()=>{let T=e?.meta;if(!i||!T?.width||!T?.height)return"";let u=T.height/T.width,m,M;if(u>=.99&&u<=1.4){let R=(1-T.width/T.height)/2*100;m={top:R,bottom:R,left:6,right:6},M="square-safe"}else if(u>1.6)m={top:7,bottom:20,left:5,right:12},M="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${m.top}%;bottom:${m.bottom}%;left:${m.left}%;right:${m.right}%;">
        <span class="safe-label">${M}</span>
      </div>
    `},h=()=>{let T=d;if(!T||!e)return"";let u=e.meta,m=Math.min(T.startX,T.endX),M=Math.min(T.startY,T.endY),R=Math.abs(T.endX-T.startX),j=Math.abs(T.endY-T.startY);return a`
      <div class="marquee" style="left:${m/u.width*100}%;top:${M/u.height*100}%;width:${R/u.width*100}%;height:${j/u.height*100}%;"></div>
    `},y=()=>{if(!f?.length||!e)return"";let T=e.meta;return a`
      <div class="sel-overlay">
        ${f.map(u=>u.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${u.pos/T.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${u.pos/T.height*100}%;"></div>`)}
      </div>
    `},I=()=>{if(t!=="select"||!e)return"";let T=e.meta,u=r?.getContext?.("2d"),m=new Set(s||[]),M=[];for(let R of e.layers||[]){if(!R||R.hidden||m.has(R.id)||R.type==="audio"||R.type==="color-bg"||R.type==="group"||n<(R.start||0)||n>=(R.start||0)+(R.duration||0))continue;let j=Ke(R,T,u||null,c);if(!j)continue;(j.x+j.w<0||j.x>T.width||j.y+j.h<0||j.y>T.height)&&M.push({...j,id:R.id})}return M.length?a`
      <div class="sel-overlay">
        ${M.map(R=>a`
          <div class="offcanvas-box"
            style="left:${R.x/T.width*100}%;top:${R.y/T.height*100}%;width:${R.w/T.width*100}%;height:${R.h/T.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${j=>p.bodyDown(j,R.id)}></div>
        `)}
      </div>
    `:""},C=()=>{if(!s.length||!e)return"";let T=e.meta,u=r?.getContext?.("2d"),m=s.find(j=>Ss(e,j)?.type==="group");if(m&&!o){let $=(e.layers||[]).filter(D=>D.parentId===m).filter(D=>n>=(D.start||0)&&n<(D.start||0)+(D.duration||0)),g=At($,T,u||null,c);if(!g)return"";let A=`${g.x/T.width*100}%`,B=`${g.y/T.height*100}%`,x=`${g.w/T.width*100}%`,E=`${g.h/T.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${A};top:${B};width:${x};height:${E};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${$.length}</div>
          </div>
        </div>
      `}let M=[];for(let j of s){let $=Ss(e,j);if(!$||$.type==="audio"||$.type==="color-bg"||$.type==="group"||n<$.start||n>=$.start+$.duration)continue;let g=Ke($,T,u,c);g&&M.push({...g,id:j,locked:he(e.layers||[],$)})}if(!M.length)return"";let R=M.length===1;return a`
      <div class="sel-overlay">
        ${M.map(j=>{let $=`${j.x/T.width*100}%`,g=`${j.y/T.height*100}%`,A=`${j.w/T.width*100}%`,B=`${j.h/T.height*100}%`,x=j.rotation?`transform:rotate(${j.rotation}deg);`:"";return a`
            <div class="sel-box ${j.locked?"is-locked":""}" style="left:${$};top:${g};width:${A};height:${B};${x}"
              @mousedown=${E=>p.bodyDown(E,j.id)}>
              <div class="sel-badge">${Math.round(j.w)}×${Math.round(j.h)}${j.locked?" \xB7 Locked":""}</div>
              ${R&&!j.locked?a`
                <div class="sel-handle sel-handle-tl" @mousedown=${E=>p.handleDown(E,"tl",j.id)}></div>
                <div class="sel-handle sel-handle-tr" @mousedown=${E=>p.handleDown(E,"tr",j.id)}></div>
                <div class="sel-handle sel-handle-bl" @mousedown=${E=>p.handleDown(E,"bl",j.id)}></div>
                <div class="sel-handle sel-handle-br" @mousedown=${E=>p.handleDown(E,"br",j.id)}></div>
                <div class="sel-rot" @mousedown=${E=>p.handleDown(E,"rotate",j.id)}>
                  <lc-icon name="rotate-cw" size="10"></lc-icon>
                </div>
              `:""}
            </div>
          `})}
      </div>
    `};return[b(),C(),I(),h(),y()]};var Dm=new Set(["done","error","cancelled"]),Nc=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",Bc=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),qc=e=>!!e&&!Dm.has(e.stage);var Om=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],Po=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,yt=(e,t,i)=>a`
  <button class="export-action" @click=${i}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,jo=e=>e.map(t=>({value:t.id,label:t.label})),Rm=({meta:e,renderProgress:t,renderScaleId:i,renderFps:s,renderSpeed:o,renderNoAudio:n})=>{let r=_,c=Bc(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${jo(As(e||void 0))} .value=${i}
        @change=${d=>{r.renderScaleId=String(d.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${jo(ar(e||void 0))} .value=${s}
        @change=${d=>{r.renderFps=String(d.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${Om} .value=${o}
        @change=${d=>{r.renderSpeed=String(d.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${n}
        @change=${d=>{r.renderNoAudio=!!d.detail.checked}}></lc-switch>
    </div>
    ${qc(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${Nc(t)}</div>
    ${c!=null?a`<lc-progress-bar size="sm" value=${c} max="100"></lc-progress-bar>`:""}
  `},Lm=({project:e,pages:t,exportScaleId:i})=>{let s=_,o=e?.kind||"video";return o==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${jo(As(t[0]?.meta))} .value=${i}
          @change=${n=>{s.exportScaleId=String(n.detail.value)}}></lc-select>
      </div>
      ${yt("download","Download slides",()=>s.downloadEachCarousel())}
      ${yt("file-archive","Download .zip",()=>s.downloadCarousel())}
    `:o==="image"?yt("image-down","Export image\u2026",()=>s.openModal("image-export")):a`
    ${yt("image-down","Export frame (PNG)",()=>s.exportPng())}
    ${yt("file-output","Export .otio",()=>s.exportOtio())}
    ${yt("monitor-dot","Record screen\u2026",()=>s.openModal("recorder"))}
  `},zm=({slug:e,renders:t,renderThumbs:i})=>{let s=_;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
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
                  @click=${()=>s.downloadUri(Dn(e,o.id,"cover.jpg"),`${e}-${o.id}-cover.jpg`)}>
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
  `},Uc=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?Po("Render",Rm(e)):""}
        ${Po(t==="video"?"More":"Export",Lm(e))}
        ${Po(e.renders.length?`History \xB7 ${e.renders.length}`:"History",zm(e))}
      </div>
    </lc-popover>
  `};var Wc=({canUndo:e,canRedo:t,undoLabel:i,redoLabel:s})=>{let o=_;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${i}`:"Undo"} tooltipPosition="bottom" @click=${()=>o.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${s}`:"Redo"} tooltipPosition="bottom" @click=${()=>o.redo()}></lc-button>
  `},Fm=e=>{let t=_,{template:i,saveLabel:s}=e;return a`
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
      ${Wc(e)}
    </header>
  `},Hc=e=>{let{project:t,slug:i,template:s,saveLabel:o,canUndo:n,canRedo:r,undoLabel:c,redoLabel:d,exporting:f,exportIndex:p,exportTotal:b,exportPct:h,exportPanel:y,on:I}=e;if(s)return Fm({...e,template:s});let C=_,T=[{label:"Rename",icon:"pencil",onClick:()=>I.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>C.duplicateProject()},...V.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>C.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>C.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>C.deleteProject()}],u=f?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${p}/${b}${h?` \xB7 ${h}%`:""}</div>`:a`<div class="save-state" data-save-state>${o?a`<span class="save-dot ${o.startsWith("Saved")?"is-saved":""}"></span>${o}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>C.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||i} .onSave=${m=>C.commitRename(m)}></lc-editable>
      </div>
      ${u}
      <div class="flex-1 min-w-0"></div>
      ${Wc({canUndo:n,canRedo:r,undoLabel:c,redoLabel:d})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>C.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${m=>I.query("#pv-export-panel")?.toggle(m.currentTarget)}>Export</lc-button>
        ${Uc(y)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${m=>I.query("#pv-overflow-menu")?.toggle(m.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${T}></lc-dropdown>
      </div>
    </header>
  `};var Kc=({tool:e,browserCollapsed:t,selectionLabel:i})=>{let s=_;return a`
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
  `};var Yc=e=>{let{meta:t,project:i,playing:s,loop:o,playheadMs:n,editingDuration:r,zoomLabel:c,safeGuide:d,phone:f=!1,on:p}=e,b=_,h=(i?.kind||"video")==="video",y=a`
    <span class="timecode">
      <span class="text-primary">${li(n)}</span><span class="text-muted"> / </span>${r?a`
        <input type="number" min="1" step="0.1"
          class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
          .value=${(t.duration/1e3).toFixed(1)}
          @keydown=${I=>{I.key==="Enter"&&b.commitDuration(I.target.value),I.key==="Escape"&&(b.editingDuration=!1)}}
          @blur=${I=>b.commitDuration(I.target.value)} />
      `:a`
        <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
          @click=${()=>b.editingDuration=!0}>${li(t.duration)}</span>
      `}
    </span>`;if(f){let I=[...h?[{label:o?"Loop off":"Loop on",icon:"repeat",onClick:()=>{b.loop=!o}},{label:"Fit duration to content",icon:"fold-horizontal",onClick:()=>b.fitToContent()},{label:i?.coverMs!=null?"Cover frame set":"Set cover frame",icon:"camera",onClick:()=>b.setCover()},{divider:!0}]:[],{label:"Zoom out",icon:"minus",onClick:()=>p.zoomOut()},{label:`Fit (${c})`,onClick:()=>p.zoomFit()},{label:"Zoom in",icon:"plus",onClick:()=>p.zoomIn()},{label:d?"Hide safe-zone guide":"Show safe-zone guide",icon:"scan",checked:d,onClick:()=>{b.safeGuide=!d}}];return a`
      <div class="transport is-phone" data-phone-transport>
        ${h?a`
          <button class="play-button ${s?"is-playing":""}"
            title=${s?"Pause (Space)":"Play (Space)"}
            @click=${()=>b.togglePlay()}>
            <lc-icon name=${s?"pause":"play"} size="16"></lc-icon>
          </button>
          ${y}
        `:""}
        <div class="transport-spacer"></div>
        <button class="loop-button" title="More" data-transport-more
          @click=${C=>C.currentTarget?.parentElement?.querySelector("#pv-transport-more")?.toggle(C.currentTarget)}>
          <lc-icon name="ellipsis-vertical" size="16"></lc-icon>
        </button>
        <lc-dropdown id="pv-transport-more" position="top-right" .items=${I}></lc-dropdown>
      </div>
    `}return a`
    <div class="transport">
      ${h?a`
        <button class="play-button ${s?"is-playing":""}"
          title=${s?"Pause (Space)":"Play (Space)"}
          @click=${()=>b.togglePlay()}>
          <lc-icon name=${s?"pause":"play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${o?"is-on":""}"
          title=${o?"Loop on":"Loop off"}
          @click=${()=>b.loop=!o}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        ${y}
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>b.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${i?.coverMs!=null?"is-on":""}"
          title=${i?.coverMs!=null?`Cover frame: ${li(i.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>b.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      `:""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${()=>p.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${()=>p.zoomFit()}>
          <span class="zoom-label">${c}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>p.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${d?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{b.safeGuide=!d}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var Gc=({saving:e,dirty:t,savedAt:i,now:s=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!i)return"";let o=Math.max(0,s-i);return o<1e4?"Saved just now":o<6e4?`Saved ${Math.floor(o/1e3)} s ago`:o<36e5?`Saved ${Math.floor(o/6e4)} min ago`:o<864e5?`Saved ${Math.floor(o/36e5)} h ago`:"Saved earlier"};var Xc=({getTimeline:e,getAssets:t,getPlayheadMs:i,getSelectedIds:s,getTool:o,getDrillInId:n,getCanvas:r,$requestUpdate:c})=>{let d=null,f=null,p=[],b=()=>f,h=()=>p,y=($,g,A,B,x,E)=>{let D=A.width,F=A.height,U=[$.x,$.x+$.w/2,$.x+$.w],W=[$.y,$.y+$.h/2,$.y+$.h],H=[0,D/2,D],q=[0,F/2,F],v=i();for(let te of g.layers||[]){if(!te||x.has(te.id)||te.hidden||te.type==="color-bg"||te.type==="audio"||te.type==="group"||v<(te.start||0)||v>=(te.start||0)+(te.duration||0))continue;let se=Ke(te,A,B,t());se&&(H.push(se.x,se.x+se.w/2,se.x+se.w),q.push(se.y,se.y+se.h/2,se.y+se.h))}let P=(te,se)=>{let De=null;for(let fe of te)for(let Me of se){let _t=Math.abs(fe-Me);_t<=E&&(!De||_t<De.d)&&(De={d:_t,delta:Me-fe,pos:Me})}return De},L=P(U,H),Y=P(W,q),J=[];return L&&J.push({axis:"x",pos:L.pos}),Y&&J.push({axis:"y",pos:Y.pos}),{dx:L?L.delta:0,dy:Y?Y.delta:0,guides:J}},I=$=>{let g=_,A=e();if(o()!=="select"||!A)return;let B=r();if(!B)return;let x=B.getBoundingClientRect();if(x.width===0||x.height===0)return;let E=A.meta,D={x:($.clientX-x.left)*(E.width/x.width),y:($.clientY-x.top)*(E.height/x.height)},F=B.getContext("2d"),U=i(),W=ri(A,F,t(),D,U),H=$.shiftKey||$.metaKey||$.ctrlKey,q=s(),v=H?null:q.find(P=>Ve(A,P)?.type==="group"&&C(A,P,D,F));if(v){T($,v,W?.parentId===v?W.id:"");return}if(W){if(H){g.selectClip(W.id,"toggle");return}let P=W.parentId&&q.includes(W.parentId);if(W.parentId&&!P){g.selectClip(W.parentId),T($,W.parentId,"");return}g.setDrillInId(""),g.selectClip(W.id),T($,W.id,"");return}f={startX:D.x,startY:D.y,endX:D.x,endY:D.y,modKey:$.shiftKey||$.metaKey||$.ctrlKey},c()},C=($,g,A,B)=>{let x=i(),E=($.layers||[]).filter(F=>F.parentId===g&&!F.hidden&&x>=(F.start||0)&&x<(F.start||0)+(F.duration||0)),D=At(E,$.meta,B,t());return!!D&&A.x>=D.x&&A.x<=D.x+D.w&&A.y>=D.y&&A.y<=D.y+D.h},T=($,g,A)=>{let B=_,x=e();if(o()!=="select"||!x)return;$.preventDefault(),$.stopPropagation();let E=x.layers||[],D=s().slice();D.includes(g)||(B.selectClip(g),D=[g]),D=B.expandedSelectionIds(D,E).filter(U=>!he(E,Ve(x,U)));let F=D.map(U=>{let W=Ve(x,U);return W?.box?{id:U,box:{...W.box}}:null}).filter(Boolean);!F.length&&!A||(B.beginUndoBatch("Move on canvas"),d={type:"body",startX:$.clientX,startY:$.clientY,snapshot:F,drillTo:A,moved:!1})};return{onCanvasDown:I,onBodyDown:($,g)=>T($,g,""),onHandleDown:($,g,A)=>{let B=e();if(B&&he(B.layers||[],Ve(B,A))||!B)return;$.preventDefault(),$.stopPropagation();let x=Ve(B,A);if(!x)return;let D=r()?.getContext?.("2d"),F=Ke(x,B.meta,D,t());F&&(_.beginUndoBatch(g==="rotate"?"Rotate on canvas":"Resize on canvas"),d={type:g==="rotate"?"rotate":"scale",handle:g,clipId:A,startX:$.clientX,startY:$.clientY,centerX:F.x+F.w/2,centerY:F.y+F.h/2,origRotation:x.rotation||0,origScale:typeof x.scale=="number"?x.scale:1,origBox:{...x.box||{}},origFontSize:Number(x.fontSize)||64,origDiag:Math.max(20,Math.hypot(F.w,F.h))})},onMove:$=>{let g=_,A=e();if(!A)return;let B=r();if(!B)return;let x=B.getBoundingClientRect();if(x.width===0)return;let E=A.meta,D=E.width/x.width,F=E.height/x.height;if(f){f={...f,endX:($.clientX-x.left)*D,endY:($.clientY-x.top)*F},c();return}if(d){if(d.type==="body"){if(!d.moved&&Math.hypot($.clientX-d.startX,$.clientY-d.startY)<3)return;d.moved=!0;let U=($.clientX-d.startX)*D,W=($.clientY-d.startY)*F,H=0,q=0;if(p=[],d.snapshot.length&&!$.altKey){let v=B.getContext("2d"),P=d.snapshot.flatMap(Y=>{let J=Ve(A,Y.id);if(!J?.box)return[];let te=Y.box.x,se=Y.box.y;return[{...J,box:{...Y.box,x:(te??.5)+U/E.width,y:(se??.5)+W/E.height}}]}),L=At(P,E,v,t());if(L){let Y=y(L,A,E,v,new Set(d.snapshot.map(J=>J.id)),6*D);H=Y.dx,q=Y.dy,p=Y.guides}}for(let v of d.snapshot){let P=v.box.x,L=v.box.y,Y=(P??.5)+(U+H)/E.width,J=(L??.5)+(W+q)/E.height;g.updateClip(v.id,{box:{...v.box,x:Y,y:J}})}c();return}if(d.type==="scale"){let U=($.clientX-x.left)*D,W=($.clientY-x.top)*F,H=Math.hypot(U-d.centerX,W-d.centerY)*2,q=Math.max(.05,H/d.origDiag),v=Ve(A,d.clipId);if(!v)return;if(v.type==="shape"){let P=d.origBox.w,L=d.origBox.h,Y=Math.max(10/E.width,(P??.2)*q),J=Math.max(10/E.height,(L??.2)*q);g.updateClip(v.id,{box:{...d.origBox,w:Y,h:J}})}else if(v.type==="image"||v.type==="video"){let P=Math.max(.1,d.origScale*q);g.updateClip(v.id,{scale:P})}else if(v.type==="text"||v.type==="captions"){let P=Math.max(8,Math.round(d.origFontSize*q));g.updateClip(v.id,{fontSize:P})}else{let P=Math.max(.1,d.origScale*q);g.updateClip(v.id,{scale:P})}c();return}if(d.type==="rotate"){let U=($.clientX-x.left)*D,W=($.clientY-x.top)*F,H=(d.startX-x.left)*D,q=(d.startY-x.top)*F,v=Math.atan2(q-d.centerY,H-d.centerX),P=Math.atan2(W-d.centerY,U-d.centerX),L=d.origRotation+(P-v)*180/Math.PI;$.shiftKey&&(L=Math.round(L/15)*15),L=L%360,L>180&&(L-=360),L<-180&&(L+=360),g.updateClip(d.clipId,{rotation:Math.round(L)}),c()}}},onUp:()=>{let $=_;if(d){let g=d.type==="body"&&!d.moved?d.drillTo:"";d=null,p=[],$.scheduleSave(),$.commitUndoBatch(),g&&($.setDrillInId(g),$.selectClip(g)),c();return}if(f){let g=f;f=null;let A=Math.min(g.startX,g.endX),B=Math.min(g.startY,g.endY),x=Math.max(g.startX,g.endX),E=Math.max(g.startY,g.endY),D=x-A,F=E-B;if(D<4&&F<4){g.modKey||$.selectClip(""),c();return}let U=e(),H=r()?.getContext?.("2d"),q=U.meta,v=i(),P=[];for(let L of U.layers||[]){if(L.hidden||he(U.layers||[],L)||L.type==="color-bg"||L.type==="audio"||L.type==="group"||v<L.start||v>=L.start+L.duration)continue;let Y=Ke(L,q,H,t());Y&&Y.x<x&&Y.x+Y.w>A&&Y.y<E&&Y.y+Y.h>B&&P.push(L.id)}$.selectClips(P,g.modKey?"append":"set"),c()}},cancel:()=>{d=null,f=null,p=[]},marqueeState:b,alignGuides:h}};var Jc=S({tag:"studio-project-view",mixins:[qi("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:l.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:l.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),assetsReady:l.boolean({defaultValue:!1,sync:"studioDoc"}),assets:l.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:l.array({defaultValue:[],sync:"studioDoc"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),playing:l.boolean({defaultValue:!1,sync:"studioDoc"}),loop:l.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:l.string({defaultValue:"",sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),exporting:l.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:l.number({defaultValue:0,sync:"studioDoc"}),exportTotal:l.number({defaultValue:0,sync:"studioDoc"}),exportPct:l.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:l.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:l.number({defaultValue:0,sync:"studioDoc"}),renderProgress:l.object({defaultValue:null,sync:"studioDoc"}),renders:l.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:l.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:l.string({defaultValue:"project",sync:"studioDoc"}),renderFps:l.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:l.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:l.boolean({defaultValue:!1,sync:"studioDoc"}),modal:l.string({defaultValue:"",sync:"studioDoc"}),modalPayload:l.object({defaultValue:{},sync:"studioDoc"}),tool:l.string({defaultValue:"select",sync:"studioDoc"}),zoom:l.number({defaultValue:0,sync:"studioDoc"}),safeGuide:l.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:l.boolean({defaultValue:!1,sync:"studioDoc"}),saving:l.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:l.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),canUndo:l.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:l.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:l.string({defaultValue:"",sync:"studioDoc"}),redoLabel:l.string({defaultValue:"",sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),phone:l.boolean({defaultValue:!1}),now:0,_clock:l.number({reactive:!1,defaultValue:0}),_canvasCtl:l.object({reactive:!1,defaultValue:null}),_io:l.object({reactive:!1,defaultValue:null})},async connected(){let e=_;this._canvasCtl=Xc({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=s=>this._canvasCtl.onMove(s),i=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",i),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",i)]),this._io=new IntersectionObserver(s=>{s[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.phone=ke.width<600,this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview()),ke.subscribe(s=>{this.phone=s.width<600})]),!!(await at()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?ei(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let i=e.currentTarget.closest(".project-view-root");if(i===null)return;let s=`phone-${t}`,o=i.classList.contains(s);i.classList.toggle(s,!o)},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return _.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await _.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel()},_drawPreview(){let e=_;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),i=e.resolvedTimeline();!t||!i||(t.width=i.meta.width,t.height=i.meta.height,Vn(t.getContext("2d"),i,e.playheadNow(),e.assets))},_onAssetDragOver(e){Qt(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=Zt(e.dataTransfer);t&&(e.preventDefault(),_.dropAssets(t))},_onRecorded(e){return _.addRecording(e.detail||{})},_onImageExport(e){return _.exportImage(e.detail||{})},_onKey(e){let t=_,i=e.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let s=e.metaKey||e.ctrlKey;if(s&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(s&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!s&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let i=48,s=Math.max(0,e.clientWidth-i),o=Math.max(0,e.clientHeight-i);return s===0||o===0?1:Math.min(s/t.width,o/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,i){this._canvasCtl.onHandleDown(e,t,i)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=_,i=this.timeline,s=this.querySelector("canvas");if(!i||!s)return;let o=s.getBoundingClientRect();if(!o.width||!o.height)return;let n=i.meta,r={x:(e.clientX-o.left)*(n.width/o.width),y:(e.clientY-o.top)*(n.height/o.height)},c=ri(i,s.getContext("2d"),t.assets,r,t.playheadNow());c&&(e.preventDefault(),t.selectClip(c.id),Ze(c,{x:e.clientX,y:e.clientY},{onRename:async d=>{let f=await Q.prompt("Rename layer",{value:d.name||""});f!=null&&t.updateClip(d.id,{name:f.trim()||null})}}))},render(){let e=_;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:i}=t,s=lr(i.width,i.height),o=this.project?.kind||"video",n=o==="carousel",r=o==="image",c=r||n,d=this.zoom>0,f=d?`width:${i.width*this.zoom}px;height:${i.height*this.zoom}px;`:`aspect-ratio:${i.width}/${i.height};`;return a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${p=>this._togglePhonePanel(p,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${p=>this._togglePhonePanel(p,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${Hc({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:Gc({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:i,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:p=>this.querySelector(p)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${Kc({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?ze(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${d?"is-zoomed":""}"
                @mousedown=${p=>this._onCanvasDown(p)}
                @contextmenu=${p=>this._onCanvasContextMenu(p)}
                @dragover=${p=>this._onAssetDragOver(p)}
                @drop=${p=>this._onAssetDrop(p)}>
                <div class="canvas-frame" style=${f}>
                  <canvas style="background:${i.background||"#000"};"></canvas>
                  ${Vc({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(p,b)=>this._onBodyDown(p,b),handleDown:(p,b,h)=>this._onHandleDown(p,b,h)}})}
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
                  @select=${p=>e.selectPage(p.detail.idx)}
                  @add=${()=>e.carouselPageOp({type:"add"})}
                  @duplicate=${p=>e.carouselPageOp({type:"duplicate",idx:p.detail.idx})}
                  @remove=${p=>e.carouselPageOp({type:"remove",idx:p.detail.idx})}
                  @move=${p=>e.carouselPageOp({type:"move",from:p.detail.from,to:p.detail.to})}
                  @design=${p=>e.openDesignSwap(p.detail.idx)}>
                </studio-carousel-filmstrip>
              `:""}
              ${Yc({meta:i,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:this.phone,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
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
            @recorded=${p=>this._onRecorded(p)}
            @close=${()=>e.closeModal()}>
          </studio-screen-recorder>
        `}

        ${r?a`
          <studio-image-export-modal
            ?open=${this.modal==="image-export"}
            .meta=${i}
            @export=${p=>this._onImageExport(p)}
            @close=${()=>e.closeModal()}>
          </studio-image-export-modal>
        `:""}

        <studio-snippet-fill-modal
          ?open=${this.modal==="snippet-fill"}
          .snippetId=${String(this.modalPayload.snippetId||"")}
          @insert=${p=>{e.applySnippet(p.detail.snippetId,void 0,p.detail.inputs)}}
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
            @apply=${p=>e.applyPageDesign(p.detail.idx,p.detail.templateId,p.detail.inputs)}
            @close=${()=>e.closeModal()}>
          </studio-design-swap-modal>
        `:""}
      </div>
    `}});N("lc-badge",qr);N("lc-container",Ur);N("lc-divider",Wr);N("lc-draggable",Hr);N("lc-droparea",Kr);N("lc-flex",Yr);N("lc-icon",ia);N("lc-card",sa);N("lc-color-picker",na);N("lc-dropdown",ca);N("lc-empty-state",ua);N("lc-join",pa);N("lc-label",ma);N("lc-form",Ca);N("lc-input",Ta);N("lc-media-card",Ma);N("lc-modal",Ea);N("lc-number-input",Ia);N("lc-popover",Aa);N("lc-progress-bar",Pa);N("lc-segmented",ja);N("lc-sidebar-section",Da);N("lc-slider",Oa);N("lc-split-pane",Ra);N("lc-switch",za);N("lc-tabs",Fa);N("lc-tag",Va);N("lc-select",Na);N("lc-textarea",Ba);N("lc-tile",qa);N("lc-toolbar",Ua);N("lc-tooltip",Wa);N("lc-link",Ka);N("lc-button",Ya);N("lc-editable",Ga);N("lc-tree",Xa);N("lc-tree-item",Ja);N("studio-captions-panel",ol);N("studio-carousel-filmstrip",nl);N("studio-design-swap-modal",ml);N("studio-filter-strip",hl);N("studio-filter-stack",gl);N("studio-font-picker",bl);N("studio-image-export-modal",yl);N("studio-insert-browser",Al);N("studio-layer-panel",Rl);N("studio-props-editor",Kl);N("studio-save-snippet-modal",Yl);N("studio-screen-recorder",Gl);N("studio-snippet-fill-modal",Xl);N("studio-template-fill-strip",Jl);N("studio-inspector",hc);N("studio-template-swap-modal",gc);N("studio-templates-view",xc);N("studio-tl-filmstrip",Tc);N("studio-timeline-view",Fc);N("studio-project-view",Jc);wa(e=>e==="lc-accordion"?import("./accordion-SMZ4FLGD.js").then(t=>N("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-MV7OHZ6Y.js").then(t=>N("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-LYVIGQ7Q.js").then(t=>N("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-KXLN2EXY.js").then(t=>N("lc-week-hours",t.default)):Promise.resolve());var Zc=Symbol("light.jsonSchema"),Vm=new Set(["string","number","integer","boolean","array","object","null"]),Nm=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),Bm=new Set([...Nm,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),$e=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),os=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),qm=(e,t)=>{switch(t){case"null":return e===null;case"object":return $e(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},ns=(e,t)=>e?`${e}.${t}`:t,Um=(e,t)=>`${e}[${t}]`,le=(e,t,i)=>({code:t,message:e?`${e}: ${i}`:i}),rs=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,r)=>rs(n,t[r]));let i=e,s=t,o=Object.keys(i);return o.length!==Object.keys(s).length?!1:o.every(n=>os(s,n)&&rs(i[n],s[n]))},Qc=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},Wm=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},Hm=e=>{switch(e){case"string":return l.string();case"number":case"integer":return l.number();case"boolean":return l.boolean();case"array":return l.array();case"object":return l.object();default:return l.any()}},qt=(e,t)=>{if(!$e(e))return{problem:`schema must be an object at ${t}`};let i=e;for(let v of Object.keys(i))if(!Bm.has(v))return{problem:`unsupported keyword ${v} at ${t}`};for(let v of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let P=i[v];if(P!==void 0&&!(typeof P=="number"&&Number.isFinite(P)))return{problem:`malformed ${v} at ${t}`}}if(typeof i.multipleOf=="number"&&i.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let v of["minLength","maxLength","minItems","maxItems"]){let P=i[v];if(P!==void 0&&!(typeof P=="number"&&Number.isInteger(P)&&P>=0))return{problem:`malformed ${v} at ${t}`}}let s=null;if(i.pattern!==void 0){if(typeof i.pattern!="string")return{problem:`malformed pattern at ${t}`};try{s=new RegExp(i.pattern)}catch(v){let P=v instanceof Error?v.message:String(v);return{problem:`pattern at ${t} does not compile: ${P}`}}}let o=null;if(i.type!==void 0){if(typeof i.type=="string")o=[i.type];else if(Array.isArray(i.type)){let v=i.type;if(!v.every(P=>typeof P=="string"))return{problem:`malformed type at ${t}`};o=v}else return{problem:`malformed type at ${t}`};if(o.length===0)return{problem:`malformed type at ${t}`};for(let v of o)if(!Vm.has(v))return{problem:`unsupported type "${v}" at ${t}`}}let n=!1;if(i.nullable!==void 0){if(typeof i.nullable!="boolean")return{problem:`malformed nullable at ${t}`};n=i.nullable}let r=n||o!==null&&o.includes("null"),c=null,d;if(i.properties!==void 0){if(!$e(i.properties))return{problem:`malformed properties at ${t}`};c=[],d={};for(let[v,P]of Object.entries(i.properties)){let L=qt(P,`${t}.properties.${v}`);if("problem"in L)return L;c.push([v,L]),d[v]=L.descriptor}}let f=null;if(i.required!==void 0){if(!Array.isArray(i.required))return{problem:`malformed required at ${t}`};let v=i.required;if(!v.every(P=>typeof P=="string"))return{problem:`malformed required at ${t}`};f=v}let p=null;if(i.enum!==void 0){if(!Array.isArray(i.enum))return{problem:`malformed enum at ${t}`};p=i.enum}let b=os(i,"const"),h=i.const,y=null;if(i.items!==void 0){if(Array.isArray(i.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!$e(i.items))return{problem:`malformed items at ${t}`};let v=qt(i.items,`${t}.items`);if("problem"in v)return v;y=v}let I=null;if(i.additionalProperties!==void 0)if(typeof i.additionalProperties=="boolean")I=i.additionalProperties;else if($e(i.additionalProperties)){let v=qt(i.additionalProperties,`${t}.additionalProperties`);if("problem"in v)return v;I=v}else return{problem:`malformed additionalProperties at ${t}`};let C=v=>{let P=i[v];if(P===void 0)return{nodes:null,problem:null};if(!Array.isArray(P))return{nodes:null,problem:`malformed ${v} at ${t}`};let L=P,Y=[];for(let J=0;J<L.length;J+=1){let te=qt(L[J],`${t}.${v}[${J}]`);if("problem"in te)return{nodes:null,problem:te.problem};Y.push(te)}return{nodes:Y,problem:null}},T=C("anyOf");if(T.problem)return{problem:T.problem};let u=C("oneOf");if(u.problem)return{problem:u.problem};let m=C("allOf");if(m.problem)return{problem:m.problem};let M=i.minimum,R=i.maximum,j=i.exclusiveMinimum,$=i.exclusiveMaximum,g=i.multipleOf,A=i.minLength,B=i.maxLength,x=i.minItems,E=i.maxItems,D=new Set(c?c.map(([v])=>v):[]),F=(v,P)=>{if(o!==null&&!o.some(L=>qm(v,L))&&!(n&&v===null))return le(P,"type",`must be ${Wm(o)}`);if(b&&!rs(v,h))return le(P,"const",`must equal ${Qc(h)}`);if(p!==null&&!p.some(L=>rs(v,L)))return le(P,"enum",`must be one of ${Qc(p)}`);if(typeof v=="string"){let L=[...v].length;if(A!==void 0&&L<A)return le(P,"minLength",`must be at least ${A} characters`);if(B!==void 0&&L>B)return le(P,"maxLength",`must be at most ${B} characters`);if(s!==null&&!s.test(v))return le(P,"pattern",`must match ${s}`)}if(typeof v=="number"&&Number.isFinite(v)){if(M!==void 0&&v<M)return le(P,"minimum",`must be at least ${M}`);if(R!==void 0&&v>R)return le(P,"maximum",`must be at most ${R}`);if(j!==void 0&&v<=j)return le(P,"exclusiveMinimum",`must be greater than ${j}`);if($!==void 0&&v>=$)return le(P,"exclusiveMaximum",`must be less than ${$}`);if(g!==void 0){let L=v/g;if(Math.abs(L-Math.round(L))>1e-9)return le(P,"multipleOf",`must be a multiple of ${g}`)}}if(Array.isArray(v)){if(x!==void 0&&v.length<x)return le(P,"minItems",`must have at least ${x} items`);if(E!==void 0&&v.length>E)return le(P,"maxItems",`must have at most ${E} items`);if(y!==null)for(let L=0;L<v.length;L+=1){let Y=y.check(v[L],Um(P,L));if(Y)return Y}}if($e(v)){if(f!==null){for(let L of f)if(!os(v,L))return le(ns(P,L),"required","required")}if(c!==null){for(let[L,Y]of c)if(os(v,L)){let J=Y.check(v[L],ns(P,L));if(J)return J}}if(I!==null&&I!==!0){for(let L of Object.keys(v))if(!D.has(L)){if(I===!1)return{code:"additionalProperties",message:P?`${P}: extra key: ${L}`:`extra key: ${L}`};let Y=I.check(v[L],ns(P,L));if(Y)return Y}}}if(T.nodes!==null&&!T.nodes.some(Y=>Y.check(v,P)===null))return le(P,"anyOf","must match at least one schema in anyOf");if(u.nodes!==null){let L=u.nodes.filter(Y=>Y.check(v,P)===null).length;if(L!==1)return le(P,"oneOf",`must match exactly one schema in oneOf (matched ${L})`)}if(m.nodes!==null)for(let L of m.nodes){let Y=L.check(v,P);if(Y)return Y}return null},W={nullable:r,customValidator:v=>{let P=F(v,"");return P?[P.code,P.message]:[null,v]}},H=o===null?null:o.filter(v=>v!=="null"),q;if(H===null||H.length===0)q=l.any(W);else if(H.length===1){let v=H[0];switch(v){case"string":q=l.string(W);break;case"number":case"integer":q=l.number({...W,...M!==void 0?{min:M}:{},...R!==void 0?{max:R}:{},...v==="integer"?{integer:!0}:{}});break;case"boolean":q=l.boolean(W);break;case"array":q=l.array({...W,...y!==null?{itemType:y.descriptor}:{}});break;case"object":q=l.object({...W,...d!==void 0?{props:d}:{}});break;default:q=l.any(W)}}else q=l.union({...W,types:H.map(v=>Hm(v))});return{descriptor:Km(q,i),check:F}},Km=(e,t)=>{let i=t;try{i=structuredClone(t)}catch{i=t}return Object.defineProperty(e,Zc,{value:i,enumerable:!0,configurable:!0}),e},Do=e=>{let t=qt(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},ed=(e,t)=>{let i=Do(e);if("problem"in i)return{ok:!1,problem:i.problem};let s=i.type.validate(t);return s.valid?{ok:!0,value:s.value}:{ok:!1,problem:typeof s.details=="string"?s.details:s.error??"invalid"}},Oo=e=>$e(e)&&"$type"in e,vt=e=>$e(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,Ym=e=>{try{return structuredClone(e)}catch{return e}},Gm=(e,t)=>{let i={...e};return typeof t.title=="string"&&(i.title=t.title),typeof t.description=="string"&&(i.description=t.description),i},Xm=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,Ro=(e,t)=>{let i={},s=[];for(let[o,n]of Object.entries(e)){let r=un(n),c=as(r,ns(t,o));if(vt(c))return{problem:c.problem};i[o]=c,r.required===!0&&s.push(o)}return{properties:i,required:s}},Jm=(e,t)=>{if(Oo(e))return as(e,t);if($e(e)){let i=Ro(e,t);return vt(i)?i:{type:"object",properties:i.properties,...i.required.length>0?{required:i.required}:{}}}return{problem:`malformed itemType at ${t}`}},as=(e,t)=>{if(!Oo(e))return{problem:`descriptor must be an object at ${t}`};let i=e,s=i[Zc];if(s!==void 0)return Ym(s);if(i.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(i.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(i.fieldType==="file"||i.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof i.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let o;switch(i.$type){case"any":o={};break;case"string":o={type:"string"},Array.isArray(i.enum)&&(o.enum=[...i.enum]);break;case"number":o={type:i.integer===!0?"integer":"number"},typeof i.min=="number"&&(o.minimum=i.min),typeof i.max=="number"&&(o.maximum=i.max);break;case"boolean":o={type:"boolean"};break;case"array":{if(o={type:"array"},i.itemType!==void 0){let r=Jm(i.itemType,`${t}.items`);if(vt(r))return r;o.items=r}typeof i.minItems=="number"&&(o.minItems=i.minItems),typeof i.maxItems=="number"&&(o.maxItems=i.maxItems);break}case"object":{if(o={type:"object"},i.props!==void 0){if(!$e(i.props))return{problem:`malformed props at ${t}`};let r=Ro(i.props,`${t}.properties`);if(vt(r))return r;o.properties=r.properties,r.required.length>0&&(o.required=r.required)}break}case"union":{let r=Array.isArray(i.types)?i.types:[],c=[];for(let d=0;d<r.length;d+=1){let f=as(r[d],`${t}.anyOf[${d}]`);if(vt(f))return f;c.push(f)}o={anyOf:c};break}default:return{problem:`unsupported type "${String(i.$type)}" at ${t}`}}let n=Gm(o,i);return i.nullable===!0?Xm(n):n},td=e=>{if(Oo(e))return as(e,"$");if($e(e)){let t=Ro(e,"$.properties");return vt(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var Qm=/^[A-Za-z0-9_.-]{1,128}$/,Zm=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),nd=globalThis,xt=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),id=e=>xt(e)&&typeof e.$type=="string",rd=e=>xt(e)&&typeof e.registerTool=="function",ad=e=>xt(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,ef=()=>{let e=nd.document;if(!xt(e))return null;let t=e.modelContext;return rd(t)?t:null},tf=()=>{let e=nd.window;if(!xt(e))return null;let t=e.toolManager;return rd(t)?t:null},sf=()=>{let e=tf();if(e!==null)return{kind:"v2",registerTool:(i,s)=>e.registerTool(i,s)};let t=ef();return t!==null?{kind:"v1",registerTool:(i,s)=>t.registerTool(i,s)}:null};var sd=(e,t,i)=>{let s=td(e);if(ad(s))throw new Error(`webmcp: tool "${t}" has ${i} JSON Schema cannot express: ${s.problem}`);return s},od=(e,t,i)=>{if(xt(e)&&!id(e)){let s=Object.keys(e),o=Object.values(e);if(!(o.some(id)||o.length>0&&!s.some(r=>Zm.has(r)))){let r=Do(e);if(ad(r))throw new Error(`webmcp: tool "${t}" has ${i} schema that cannot be checked: ${r.problem}`);return sd(r.type,t,i)}}return sd(e,t,i)},of=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},nf=e=>{if(typeof e.name!="string"||!Qm.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=od(e.input,e.name,"an input"),i=e.output===void 0?void 0:od(e.output,e.name,"an output"),s=of(e.annotations),o=async(c,d)=>{let f=ed(t,c);if(!f.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${f.problem}`);return await e.execute(c,{signal:d?.signal??new AbortController().signal})},n={name:e.name,description:e.description,inputSchema:t,execute:o};e.title!==void 0&&(n.title=e.title),i!==void 0&&(n.outputSchema=i),s!==void 0&&(n.annotations=s);let r={description:e.description,inputSchema:t,outputSchema:i??{}};return e.title!==void 0&&(r.title=e.title),s!==void 0&&(r.annotations=s),{v1:n,v2:{name:e.name,naturalLanguageProperties:r,execute:o}}},ld=(e,t={})=>{let i=sf();if(i===null)return()=>{};let s=e.map(r=>nf(r)),o=s.map(()=>new AbortController),n=()=>{for(let r of o)r.abort()};t.signal?.aborted?n():t.signal?.addEventListener("abort",n,{once:!0});for(let r=0;r<s.length;r+=1){let c=o[r],d=i.kind==="v2"?s[r].v2:s[r].v1;c.signal.aborted||i.registerTool(d,{signal:c.signal})}return n};var ls=e=>e!==null&&typeof e=="object"?e:{},Ue=(e,t)=>{let i=e[t];return typeof i=="string"?i:""},rf=e=>(e?.layers??[]).map(t=>({id:t.id,type:t.type,start:t.start??0,duration:t.duration??0,...typeof t.text=="string"?{text:t.text}:{}})),af=e=>({slug:e.slug,name:e.name,kind:e.kind||"image",updatedAt:e.updatedAt??null}),cd=(e,t,i)=>[{name:"list_projects",title:"List image projects",description:"List the person's image projects, newest first.",input:{},annotations:{readOnly:!0},execute:async()=>({projects:(await e.listProjects({kinds:["image"]})).map(af)})},{name:"describe_project",title:"Describe an image project",description:"Read an image project's layers and canvas size by its slug.",input:{slug:l.string({required:!0})},annotations:{readOnly:!0},execute:async s=>{let o=Ue(ls(s),"slug").trim(),n=await e.readProject({slug:o}),r=n.timeline?.meta;return{slug:n.slug,name:n.project.name,kind:n.project.kind||"image",size:{width:r?.width??0,height:r?.height??0},layers:rf(n.timeline)}}},{name:"make_project",title:"Make an image project",description:"Create an image project, blank or from a template, and answer its slug.",input:{name:l.string({required:!0}),template:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async s=>{let o=ls(s),n=Ue(o,"template").trim(),r=await e.createProject({name:Ue(o,"name").trim(),kind:"image",...n.length>0?{templateId:n}:{}});return{slug:r.slug,kind:r.kind||"image",ok:r.ok!==!1}}},{name:"set_text",title:"Set a layer's text",description:"Replace the text of one text layer in an image project, by the layer's id.",input:{slug:l.string({required:!0}),layer:l.string({required:!0}),text:l.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async s=>{let o=ls(s),n=Ue(o,"slug").trim(),r=Ue(o,"layer").trim(),d=((await e.readProject({slug:n})).timeline?.layers??[]).find(p=>p.id===r);if(d===void 0)throw new Error(`Image's project "${n}" has no layer "${r}".`);if(d.type!=="text")throw new Error(`Image's layer "${r}" is a ${d.type}, not text.`);let f=await e.edit({slug:n,ops:[{op:"patch_layer",id:r,patch:{text:Ue(o,"text")}}],label:"Set text"});return{slug:n,layer:r,ok:f.ok!==!1}}},{name:"export",title:"Export an image",description:"Export an image project to a PNG, JPG or WebP file in its renders folder.",input:{slug:l.string({required:!0}),format:l.string({enum:["png","jpg","webp"],defaultValue:"png"})},annotations:{readOnly:!1,consequential:!1},execute:async s=>{let o=ls(s),n=Ue(o,"slug").trim(),r=Ue(o,"format").trim()||"png";await i.open(t.projectUri(n));let c=await i.exportImage({format:r});return{slug:n,format:r,path:c?.path??null,id:c?.renderId??null}}}];var dd=vn({name:"tools",connected(){this.$own(ld(cd(V,V,_)))}});var ud={"/":{name:"image-projects",title:"Image",view:"image-projects-page"},"/project/:slug":{name:"image-project",title:"Image",view:"image-project-page"},"/templates":{name:"image-templates",title:"Image",view:"image-templates-page"}};var lf=()=>{let e=document.getElementById("image-dialogs");return e===null&&(e=document.createElement("div"),e.id="image-dialogs",document.body.append(e)),e},pd=()=>{let e=_s.value,t=lf();if(e===null){t.replaceChildren();return}let i=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="image-dialog-title">${i?"Confirm":"Enter a value"}</h2>
      <p class="image-dialog-text"></p>
      ${i?"":'<input class="image-dialog-input" type="text" />'}
      <div slot="footer" class="image-dialog-actions">
        <lc-button class="image-dialog-cancel">Cancel</lc-button>
        <lc-button class="image-dialog-confirm" variant="${i&&e.danger?"danger":"primary"}">${i?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let s=t.querySelector(".image-dialog-text");s!==null&&(s.textContent=e.text);let o=t.querySelector(".image-dialog-input");o!==null&&e.kind==="prompt"&&(o.value=e.value,o.placeholder=e.placeholder);let n=t.querySelector("lc-modal");n!==null&&(n.open=!0);let r=()=>{i?Q.settle(!0):Q.settle(o===null?e.value:o.value)},c=()=>Q.settle(i?!1:null);t.querySelector(".image-dialog-cancel")?.addEventListener("click",c),t.querySelector(".image-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",c),o!==null&&o.addEventListener("keydown",d=>{d.key==="Enter"&&r()}),o?.focus()},md=!1,fd=()=>{md||(md=!0,_s.subscribe(pd),pd())};fd();var Lo=class extends ie{render(){let t=xn.value,i=t?.name==="image-project",s=t?.name==="image-templates";return a`
      <main class="image-app ${i?"editing":"browsing"}">
        <header class="image-bar">
          <button class="image-title" aria-label="Projects" @click=${()=>Yt("/")}>Image</button>
          <span class="image-spacer"></span>
          ${i?a`<button class="image-link" @click=${()=>this._pick()}>Pick media</button>`:a`<button class="image-link" @click=${()=>this._new()}>New</button>`}
          <button class="image-link ${s?"on":""}" @click=${()=>Yt("/templates")}>Templates</button>
          <button class="image-link ${t?.name==="image-projects"?"on":""}" @click=${()=>Yt("/")}>Projects</button>
        </header>
        <section class="image-body"><app-container></app-container></section>
      </main>
    `}async _new(){let i=(await Q.prompt("Name the image",{value:"Untitled image"})??"").trim();if(!i)return;let s=await V.createProject({name:i,kind:"image",format:"portrait-45",open:!0});s?.ok===!1&&Q.message((s.errors||[]).join("; ")||"The image could not be made.",{kind:"error"})}async _pick(){let t=await zr();if(t.length===0){Q.message("No media picked.",{kind:"info"});return}for(let i of t)await _.insertItem({id:`asset:${i.uri}`,kind:"asset",label:i.name,icon:"image",category:i.kind,asset:{uri:i.uri,kind:i.kind,ext:i.ext}})}};ie.register("app-root",Lo);var We={id:"Xenova/modnet",model:"MODNet",url:"https://huggingface.co/Xenova/modnet/resolve/main/onnx/model.onnx",page:"https://huggingface.co/Xenova/modnet",licence:"Apache-2.0",bytes:25888640,size:"25 MB",downloadLine:"Downloads a 25 MB model from Hugging Face, once.",cacheName:"transformers-cache"},He={id:"Carve/LaMa-ONNX",model:"LaMa",url:"https://huggingface.co/Carve/LaMa-ONNX/resolve/main/lama_fp32.onnx",page:"https://huggingface.co/Carve/LaMa-ONNX",licence:"Apache-2.0",bytes:208044816,size:"208 MB",downloadLine:"Downloads a 208 MB model from Hugging Face, once.",cacheName:"image-inpaint-models",inputSize:512},hd="1.22.0-dev.20250409-89f8206ba4",WC=`/.carlos/runtime/onnxruntime/${hd}/`;var HC=`https://cdn.jsdelivr.net/npm/onnxruntime-web@${hd}/dist/`;var gd=(e,t)=>e instanceof Error&&e.message?e.message:e?String(e):t;var Fo=null,zo=null,Vo=()=>{if(zo===null){if(Fo===null)throw new Error("The Image worker has not started.");zo=Fo()}return zo},bd=e=>(Fo=e,Vo());var cs=null;var No=null,yd=()=>(No===null&&(No=_e(Vo(),{idPrefix:"image",timeoutMs:0})),No),vd=async(e,{onProgress:t}={})=>cs?.removeBackground?await cs.removeBackground(e,{onProgress:t}):(await yd().request("remove-bg",{blob:e,modelId:We.id},{onProgress:s=>t?.(s),timeoutMs:0})).blob,xd=async(e,t,{onProgress:i}={})=>cs?.inpaint?await cs.inpaint(e,t,{onProgress:i}):(await yd().request("inpaint",{imageBlob:e,maskBlob:t,modelId:He.id},{onProgress:o=>i?.(o),timeoutMs:0})).blob;var cf=e=>e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,df=(e,t,i)=>({scale:e.scale+(t.scale-e.scale)*i,x:e.x+(t.x-e.x)*i,y:e.y+(t.y-e.y)*i}),$d=(e,t,i,s,o)=>{let n=An(e.box,t),r=e.duration||0,c=r>0?cf(Math.min(1,Math.max(0,(o-(e.start||0))/r))):0,d=e.panFrom||{scale:1,x:0,y:0},f=e.panTo||d,p=df(d,f,c),h=(e.fit==="contain"?Math.min(n.w/i,n.h/s):Math.max(n.w/i,n.h/s))*p.scale,y=i*h,I=s*h,C=n.x+(n.w-y)/2+p.x,T=n.y+(n.h-I)/2+p.y;return{ox:C,oy:T,factor:h,drawW:y,drawH:I,mirror:e.mirror===!0,iw:i,ih:s}},uf=(e,t)=>{let i=e.factor||1,s=(t.x-e.ox)/i;return{x:e.mirror?e.iw-s:s,y:(t.y-e.oy)/i}},wd=(e,t,i)=>({strokes:t.map(s=>s.map(o=>uf(e,o))),radius:i/(e.factor||1)});var pf=(e,t,i,s,o,n)=>{let r=o-i,c=n-s,d=r*r+c*c;if(d===0)return Math.hypot(e-i,t-s);let f=Math.max(0,Math.min(1,((e-i)*r+(t-s)*c)/d));return Math.hypot(e-(i+f*r),t-(s+f*c))},mf=({width:e,height:t,strokes:i,radius:s=24})=>{let o=new Uint8Array(e*t),n=Math.max(1,s),r=(c,d,f,p)=>{let b=Math.max(0,Math.floor(Math.min(c,f)-n)),h=Math.min(e-1,Math.ceil(Math.max(c,f)+n)),y=Math.max(0,Math.floor(Math.min(d,p)-n)),I=Math.min(t-1,Math.ceil(Math.max(d,p)+n));for(let C=y;C<=I;C++)for(let T=b;T<=h;T++)pf(T+.5,C+.5,c,d,f,p)<=n&&(o[C*e+T]=255)};for(let c of i)if(c.length){if(c.length===1){let d=c[0];r(d.x,d.y,d.x,d.y);continue}for(let d=1;d<c.length;d++){let f=c[d-1],p=c[d];r(f.x,f.y,p.x,p.y)}}return o},ff=({width:e,height:t,strokes:i,radius:s})=>{let o=mf({width:e,height:t,strokes:i,radius:s}),n=new Uint8ClampedArray(e*t*4);for(let r=0;r<o.length;r++)n[r*4]=255,n[r*4+1]=255,n[r*4+2]=255,n[r*4+3]=o[r];return n},kd=async({width:e,height:t,strokes:i,radius:s})=>{let o=new OffscreenCanvas(e,t);return o.getContext("2d").putImageData(new ImageData(ff({width:e,height:t,strokes:i,radius:s}),e,t),0,0),await o.convertToBlob({type:"image/png"})};var _d=e=>`${Be}/${Ti}/${e}`,hf=(e,t)=>t.startsWith("file:///")?t.slice(8):`${_d(e)}/${t.replace(/^\/+/,"")}`,Sd=(e,t)=>`${_d(e)}/assets/${t}`,Cd=e=>`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}.png`,Td=(e,t)=>{let i=t||e.selectedClip?.id||"",s=(e.activeTimeline?.layers||[]).find(o=>o.id===i);if(!s)throw new Error("Select an image layer first.");if(s.type!=="image"||typeof s.src!="string"||s.src==="")throw new Error("Select an image layer first.");return s},Md=async(e,t)=>{let i=Fr();if(!i)throw new Error("The project's files are not available.");let s=await i.readBlob(hf(e.activeSlug,t.src));if(!s)throw new Error("The layer's image could not be read.");return{backend:i,blob:s}},Bo=e=>{try{return localStorage.getItem(`image.model.${e.id}`)==="1"}catch{return!1}},Ed=e=>{try{localStorage.setItem(`image.model.${e.id}`,"1")}catch{}},qo=e=>e.downloadLine,Id=async(e,{clipId:t,onProgress:i}={})=>{let s=Td(e,t),{backend:o,blob:n}=await Md(e,s),r=await vd(n,{onProgress:i}),c=Cd("cutout");return await o.write(Sd(e.activeSlug,c),r),await e.updateClip(s.id,{src:`assets/${c}`}),Ed(We),{src:`assets/${c}`,name:c}},Ad=async(e,{clipId:t,strokes:i=[],radius:s=40,onProgress:o}={})=>{let n=Td(e,t);if(!i.length)throw new Error("Paint over what should be erased first.");let{backend:r,blob:c}=await Md(e,n),d=await createImageBitmap(c),f=$d(n,e.activeTimeline.meta,d.width,d.height,e.playheadNow()),p=wd(f,i,s),b=await kd({width:d.width,height:d.height,strokes:p.strokes,radius:p.radius}),h=await xd(c,b,{onProgress:o}),y=Cd("erased");return await r.write(Sd(e.activeSlug,y),h),await e.updateClip(n.id,{src:`assets/${y}`}),Ed(He),{src:`assets/${y}`,name:y}},Uo=(e,t)=>gd(e,t);var gf=S({tag:"image-actions",style:!1,props:{activeSlug:l.string({defaultValue:""}),selectedClip:l.object({defaultValue:null}),selectedClips:l.array({defaultValue:[]}),mode:l.string({defaultValue:"idle"}),busy:l.boolean({defaultValue:!1}),progress:"",error:"",strokeCount:l.number({defaultValue:0}),brushRadius:l.number({defaultValue:40}),_drawing:l.boolean({reactive:!1,defaultValue:!1}),_overlay:l.object({reactive:!1,defaultValue:null})},_strokes:[],connected(){let e=()=>{this.activeSlug=_.activeSlug,this.selectedClip=_.selectedClip,this.selectedClips=_.selectedClips};e(),this.$own([_.$state.subscribe("activeSlug",e),_.$state.subscribe("selectedClip",e),_.$state.subscribe("selectedClips",e),()=>this._removeOverlay()])},disconnected(){this._removeOverlay()},_selected(){let e=this.selectedClip;return e&&e.type==="image"&&typeof e.src=="string"&&e.src!==""&&this.selectedClips.length<=1},_sceneCanvas(){return document.querySelector("studio-project-view .canvas-frame canvas")},_removeOverlay(){this._overlay!==null&&(this._overlay.remove(),this._overlay=null),this._drawing=!1},_note(e,t){let i=e.device?` \xB7 ${e.device}`:"",s=e.pct>0&&e.pct<1?` ${Math.round(e.pct*100)}%`:"",o=e.model||t;this.progress=e.stage==="model"?`Downloading ${o} from Hugging Face${s}${i}`:`Running ${o}${s}${i}`},_removeClick(){if(this.error="",!Bo(We)){this.mode="bg-confirm";return}return this._runRemove()},async _runRemove(){this.mode="idle",this.busy=!0,this.progress="Preparing MODNet";try{await Id(_,{onProgress:e=>this._note(e,We.model)})}catch(e){this.error=Uo(e,"Removing the background failed.")}finally{this.busy=!1,this.progress=""}},_eraseClick(){if(this.error="",!Bo(He)){this.mode="erase-confirm";return}return this._startErase()},_startErase(){let e=this._sceneCanvas();if(e===null){this.error="The canvas is not ready yet.";return}this._removeOverlay();let t=document.createElement("canvas");t.className="image-brush-overlay",t.width=e.width,t.height=e.height;let i=e.getBoundingClientRect();Object.assign(t.style,{position:"fixed",left:`${i.left}px`,top:`${i.top}px`,width:`${i.width}px`,height:`${i.height}px`}),document.body.append(t),this._overlay=t,this._strokes=[],this.strokeCount=0,this.mode="erasing",this.error="";let s=r=>{let c=e.getBoundingClientRect();return{x:(r.clientX-c.left)*(e.width/c.width),y:(r.clientY-c.top)*(e.height/c.height)}},o=(r,c)=>{let d=t.getContext("2d");d&&(d.strokeStyle="rgba(255, 64, 64, 0.55)",d.lineWidth=this.brushRadius*2,d.lineCap="round",d.beginPath(),d.moveTo(r.x,r.y),d.lineTo(c.x,c.y),d.stroke())};t.addEventListener("pointerdown",r=>{if(this.busy)return;r.preventDefault(),r.stopPropagation(),t.setPointerCapture(r.pointerId);let c=s(r);this._strokes.push([c]),this.strokeCount=this._strokes.length,this._drawing=!0,o(c,c)}),t.addEventListener("pointermove",r=>{if(!this._drawing)return;r.preventDefault(),r.stopPropagation();let c=this._strokes[this._strokes.length-1];if(!c)return;let d=s(r);o(c[c.length-1],d),c.push(d)});let n=r=>{r.preventDefault(),r.stopPropagation(),this._drawing=!1};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)},_cancelErase(){this._removeOverlay(),this._strokes=[],this.strokeCount=0,this.mode="idle",this.error=""},async _applyErase(){let e=this._strokes.map(t=>t.slice());if(!e.length){this.error="Paint over what should be erased first.";return}this.busy=!0,this.error="",this.progress="Preparing LaMa";try{await Ad(_,{strokes:e,radius:this.brushRadius,onProgress:t=>this._note(t,He.model)}),this._cancelErase()}catch(t){this.error=Uo(t,"Erasing failed.")}finally{this.busy=!1,this.progress=""}},render(){if(!this._selected())return a``;let e=this.busy;return a`
      <section class="image-actions" data-image-actions>
        <div class="ia-head">
          <lc-icon name="image" size="14"></lc-icon>
          <span>Image actions</span>
        </div>
        <button type="button" class="ia-button" data-action="remove-bg" ?disabled=${e} @click=${()=>this._removeClick()}>
          <lc-icon name="scissors" size="14"></lc-icon><span>Remove background</span>
        </button>
        ${this.mode==="bg-confirm"?a`<div class="ia-confirm">
              <p class="ia-line">${qo(We)}</p>
              <div class="ia-row">
                <button type="button" class="ia-button primary" data-action="confirm-bg" ?disabled=${e} @click=${()=>this._runRemove()}>Download and remove</button>
                <button type="button" class="ia-button" data-action="cancel-bg" @click=${()=>{this.mode="idle"}}>Cancel</button>
              </div>
            </div>`:""}
        <button type="button" class="ia-button" data-action="erase" ?disabled=${e||this.mode==="erasing"} @click=${()=>this._eraseClick()}>
          <lc-icon name="eraser" size="14"></lc-icon><span>Erase</span>
        </button>
        ${this.mode==="erase-confirm"?a`<div class="ia-confirm">
              <p class="ia-line">${qo(He)}</p>
              <div class="ia-row">
                <button type="button" class="ia-button primary" data-action="confirm-erase" ?disabled=${e} @click=${()=>this._startErase()}>Download and paint</button>
                <button type="button" class="ia-button" data-action="cancel-erase" @click=${()=>{this.mode="idle"}}>Cancel</button>
              </div>
            </div>`:""}
        ${this.mode==="erasing"?a`<div class="ia-confirm">
              <p class="ia-line">Paint over what should be erased, then apply.</p>
              <div class="ia-row">
                <button type="button" class="ia-button primary" data-action="apply-erase" ?disabled=${e||this.strokeCount===0} @click=${()=>this._applyErase()}>Erase</button>
                <button type="button" class="ia-button" data-action="cancel-brush" ?disabled=${e} @click=${()=>this._cancelErase()}>Cancel</button>
              </div>
            </div>`:""}
        ${this.progress?a`<p class="ia-progress" data-progress>${this.progress}</p>`:""}
        ${this.error?a`<p class="ia-error" data-error>${this.error}</p>`:""}
      </section>
    `}}),Wo=class extends ie.props({slug:l.string({defaultValue:""})}){render(){return a`
      <div class="image-page editor">
        <studio-project-view .slug=${this.slug}></studio-project-view>
        <image-actions></image-actions>
      </div>
    `}};ie.register("image-project-page",Wo);ie.define(gf);var bf=S({tag:"image-projects-view",style:!1,props:{projects:l.array({defaultValue:[]}),covers:l.object({attribute:!1,defaultValue:{}}),loaded:l.boolean({defaultValue:!1}),unavailable:""},async connected(){let e=await at();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}return this.$own(Ie(ci,()=>this._load())),this._load()},async _load(){let e=await V.listProjects({kinds:["image"]}).catch(()=>[]);this.projects=e,this.covers={},this.loaded=!0;for(let t of this.projects){let i=await V.projectCover(t).catch(()=>null);this.covers={...this.covers,[t.slug]:i||""}}},async _new(){let t=(await Q.prompt("Name the image",{value:"Untitled image"})??"").trim();if(!t)return;let i=await V.createProject({name:t,kind:"image",format:"portrait-45",open:!0});i?.ok===!1&&Q.message((i.errors||[]).join("; ")||"The image could not be made.",{kind:"error"})},_card(e){let t=this.covers[e.slug],i=()=>be(`studio://project/${e.slug}`),s=e.width&&e.height?`${e.width}\xD7${e.height}`:"";return a`
      <lc-media-card class="iv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${t||""} alt=${e.name}
        data-project=${e.slug}
        @click=${i} @keydown=${o=>{o.key==="Enter"&&i()}}>
        ${t?"":a`<lc-icon slot="bottom" class="iv-kind-icon" name="image" size="20"></lc-icon>`}
        <span class="iv-name">${e.name}</span>
        <span class="iv-meta">Image${s?` \xB7 ${s}`:""}</span>
      </lc-media-card>
    `},render(){return this.unavailable?a`
        <div class="iv-root">
          <div class="iv-inner">
            <lc-empty-state icon="folder" title="Studio is unavailable" description=${this.unavailable}></lc-empty-state>
          </div>
        </div>
      `:a`
      <div class="iv-root">
        <div class="iv-inner">
          <div class="iv-head">
            <h1 class="iv-title">Images</h1>
            <span class="iv-spacer"></span>
            <lc-button primary size="sm" icon="plus" @click=${()=>this._new()}>New</lc-button>
          </div>
          <div class="iv-grid">
            ${this.projects.map(e=>this._card(e))}
            <lc-card class="iv-new" border-style="dashed" hover role="button" tabindex="0" data-new
              @click=${()=>this._new()} @keydown=${e=>{e.key==="Enter"&&this._new()}}>
              <lc-empty-state size="sm" icon="plus" title="New image" description="A blank 1080×1350 canvas."></lc-empty-state>
            </lc-card>
          </div>
          ${this.loaded&&!this.projects.length?a`<p class="iv-none">No images yet. Make one, or start from a template.</p>`:""}
        </div>
      </div>
    `}});ie.define(bf);var Ho=class extends ie{render(){return a`<div class="image-page"><image-projects-view></image-projects-view></div>`}};ie.register("image-projects-page",Ho);var Ko=class extends ie{render(){return a`<div class="image-page"><studio-templates-view .creates=${["image"]}></studio-templates-view></div>`}};ie.register("image-templates-page",Ko);var yf={app:Nr,models:[],seeds:[],controllers:[{name:"studio-doc",controller:_},{name:"studio",controller:V},{name:"tools",controller:dd}],routes:ud,views:["app-root","dialogs","project-page","projects-page","templates-page"]},Pd=yf;var vf="abcdefghijklmnopqrstuvwxyz0123456789",jd=()=>{let e="";for(let t=0;t<15;t++)e+=vf[Math.floor(Math.random()*36)];return e},Dd=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},xf=Dd,$f=jd,Yo=(e={})=>{xf=e.request??Dd,$f=e.makeId??jd};var Cf={modelError:Xt,modelWarn:vs,idbError:xs,idbLog:$s,idbWarn:ws},Od={modelChanged:Gt,...Cf},Go=3e4,Tf=e=>new Error(`worker: request "${e}" waited for stores that closed before they opened`),Jo=class e{client;port;worker;closePort;relayed=null;served=null;mirrored=[];failure="";opened=!1;onClosed=null;constructor(t,i,s,o){this.client=i,this.port=t,this.worker=s,this.closePort=o,t.addEventListener?.("error",n=>{let r=n.error,c=Reflect.get(n,"message");this.failure=r instanceof Error?r.message:typeof c=="string"?c:String(r)})}static connect(t){if(typeof Worker<"u"&&t instanceof Worker){let s=bi(t);return new e(s,_e(s,{timeoutMs:Go}),t,null)}if(typeof MessagePort<"u"&&t instanceof MessagePort)return t.start(),new e(t,_e(t,{timeoutMs:Go}),null,()=>t.close());let i=bi(t);return new e(i,_e(i,{timeoutMs:Go}),null,null)}failedMessage(){return this.failure}isOpened(){return this.opened}apply(t){this.served?.dispose(),this.relayed?.dispose();for(let o of this.mirrored)o.dispose();this.mirrored=[];let i={};for(let o of t.serve)Object.assign(i,o);let s={...Od};for(let o of t.relay)Object.assign(s,o);this.relayed=dt(this.port,s),this.served=vi(this.port,i),this.mirrored=t.mirror.map(o=>Qe(this.port,o.name,o.signal,{owner:o.owner}))}markOpened(){this.opened=!0}request(t,i,s){return this.client.request(t,i,s===void 0?{}:{timeoutMs:s})}dispose(){this.served?.dispose(),this.served=null,this.relayed?.dispose(),this.relayed=null;for(let i of this.mirrored)i.dispose();this.mirrored=[],this.client.close(),this.worker!==null?this.worker.terminate():this.closePort?.();let t=this.onClosed;this.onClosed=null,t?.()}},Qo=class{connection;closed=!1;constructor(t){this.connection=t}count(t,i){return this.connection.request("store.count",{model:t,opts:i})}addMany(t,i,s){return this.connection.request("store.addMany",{model:t,rows:i,opts:s})}async close(){if(!this.closed){this.closed=!0;try{await this.connection.request("store.close",{},6e4)}finally{this.connection.dispose()}}}},Zo=class{declarations={serve:[],relay:[],mirror:[]};connection=null;waiting=[];request(t,i){let s=this.connection;return s!==null&&s.isOpened()?s.request(t,i):new Promise((o,n)=>{this.waiting.push({name:t,payload:i,resolve:o,reject:n})})}relay(t){for(let i of Object.keys(t))if(i in Od)throw new Error(`The page's relay names "${i}", which light's worker already relays`);this.declarations.relay.push(t),this.reapply()}mirror(t,i,s){this.declarations.mirror.push({name:t,signal:i,owner:s.owner}),this.reapply()}serve(t){this.declarations.serve.push(t),this.reapply()}attach(t){this.connection=t,t.apply(this.declarations)}opened(t){t.markOpened();let i=this.waiting;this.waiting=[];for(let s of i)t.request(s.name,s.payload).then(s.resolve,s.reject)}detach(t){if(this.connection!==t)return;this.connection=null;let i=this.waiting;this.waiting=[];for(let s of i)s.reject(Tf(s.name))}reapply(){this.connection!==null&&this.connection.apply(this.declarations)}},Xo=new Zo;var ds=class{factory;constructor(t){this.factory=t}async open(t,i,s){let o=Jo.connect(this.factory());o.onClosed=()=>Xo.detach(o),Xo.attach(o);try{await o.request("open",{memoryOnly:s})}catch(n){let r=o.failedMessage();throw o.dispose(),r===""?n:new Error(r)}return Xo.opened(o),Yo({request:(n,r,c)=>o.request("model",{action:n,model:r,payload:c})}),new Qo(o)}};var Rd=(e,t)=>{let i=[],s=0,o=0;for(let n=0;n<e.length;n++){let r=e[n];r==="["||r==="("?s++:r==="]"||r===")"?s--:r===t&&s===0&&(i.push(e.slice(o,n)),o=n+1)}return i.push(e.slice(o)),i},en=e=>{if(typeof e!="string"||!e)return null;let t=Rd(e,":"),i=[];for(let p of t){let b=i[i.length-1];b!==void 0&&b.includes("[")&&!Mf(b)?i[i.length-1]=`${b}:${p}`:i.push(p)}let s=i.pop(),o=i;if(s===void 0||s==="")return null;let n=!1;s.startsWith("!")?(n=!0,s=s.slice(1)):s.endsWith("!")&&(n=!0,s=s.slice(0,-1));let r=!1;s.startsWith("-")&&s.length>1&&!s.startsWith("-[")&&(r=!0,s=s.slice(1));let c=s,d=null,f=Rd(s,"/");if(f.length>1){let p=f[f.length-1];(/^\d+(?:\.\d+)?$/.test(p)||/^\[.*\]$/.test(p))&&(d=p.startsWith("[")?p.slice(1,-1):p,c=f.slice(0,-1).join("/"))}return{raw:e,variants:o,important:n,negative:r,base:s,stem:c,modifier:d}},Mf=e=>{let t=0;for(let i of e)i==="["?t++:i==="]"&&t--;return t<=0},$t=e=>{let t="",i=0;for(let s=0;s<e.length;s++){let o=e[s];e.slice(s,s+4).toLowerCase()==="url("&&i++,i>0&&o===")"&&i--,o==="\\"&&e[s+1]==="_"?(t+="_",s++):o==="_"&&i===0?t+=" ":t+=o}return Ef(t)},Ef=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,X=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let i=/^([a-z-]+):(.+)$/.exec(t);return i&&!i[1].startsWith("--")&&If.has(i[1])?{type:i[1],value:$t(i[2])}:{type:null,value:$t(t)}},If=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var Fd=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,Af=new Set(["transparent","currentColor","inherit"]),Pf=e=>Fd.test(e)||Af.has(e),jf=e=>Fd.test(e),wt=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Df=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Of=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let i=Number(t[1])/Number(t[2])*100;return`${Number(i.toFixed(6))}%`};function Pe(e,t={},i={}){let{keywords:s={},fractions:o=!0,arbitraryTypes:n=["length","size","percentage"]}=i;if(s[e]!==void 0)return s[e];if(t[e]!==void 0)return t[e];let r=Df(e);if(r!==null)return r;if(o){let d=Of(e);if(d!==null)return d}let c=X(e);return c&&(c.type===null||n.includes(c.type))?c.type===null&&jf(c.value)&&!c.value.startsWith("var(")?null:c.value:null}var Ut=(e,t,i)=>{let s=t===void 0?{}:t;if(s[e]!==void 0)return s[e];let o=X(e);return o?i!==null?i(o.value,o.type):o.value:null},Ld=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},zd=(e,t)=>{if(e[t]!==void 0)return Ld(e[t]);let i=t.split("-");for(let s=i.length-1;s>0;s--){let o=i.slice(0,s).join("-"),n=i.slice(s).join("-"),r=e[o];if(r&&typeof r=="object"&&r[n]!==void 0)return Ld(r[n])}return null},tn=(e,t)=>{if(t==null)return e;let i=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${i}, transparent)`},us=(e,t,i,s={})=>{let o=zd(s,e),n=o!==null?o:zd(i,e);if(n!==null)return tn(n,t);let r=X(e);return r&&(r.type==="color"||r.type===null&&Pf(r.value))?tn(r.value,t):null},kt=(e,t={})=>{let i=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let o=Number(e);if(o<=i*2)return String(o/100)}let s=X(e);return s&&(s.type===null||s.type==="number"||s.type==="percentage")?s.value:null};function xe(e,t={}){let i=t.keywords===void 0?{}:t.keywords;if(i[e]!==void 0)return i[e];if(/^\d+$/.test(e))return e;let s=X(e);return s&&(s.type===null||s.type==="number")?s.value:null}var Te=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Rf={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},Lf=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),ps=e=>Array.isArray(e)?e.join(","):e,tt=(e,t)=>{let i=ps(t);return e.map(s=>`${s}:${i}`)},it=" > :not([hidden]) ~ :not([hidden])",zf={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},Ff={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},sn=class{constructor(t,i){this.prefix=t,this.fn=i,this.order=0}},w=(e,t)=>new sn(e,t),Vd=e=>{let t=(u,m)=>M=>{if(M.negative&&!m.negative)return null;let R=Pe(M.restBase,e.spacing,m);return R===null?null:tt(u,M.negative?Te(R):R)},i=(u,m)=>M=>{if(M.negative)return null;let R=us(M.restStem,M.modifier,e.colors,m);return R===null?null:tt(u,R)},s=(u,m,M,R)=>j=>{if(j.negative&&!M.negative)return null;let $=j.restBase===""?"DEFAULT":j.restBase,g=Ut($,m,R);return g===null?null:j.negative?typeof g=="string"?tt(u,Te(g)):null:tt(u,g)},o=(u,m,M)=>[w(u,t([m],M)),w(`${u}x`,t([`${m}-left`,`${m}-right`],M)),w(`${u}y`,t([`${m}-top`,`${m}-bottom`],M)),w(`${u}t`,t([`${m}-top`],M)),w(`${u}r`,t([`${m}-right`],M)),w(`${u}b`,t([`${m}-bottom`],M)),w(`${u}l`,t([`${m}-left`],M))],n=u=>m=>{if(m.negative)return null;if(m.restBase==="")return tt(u,"1px");if(/^\d+(?:\.\d+)?$/.test(m.restBase))return tt(u,`${m.restBase}px`);let M=X(m.restBase);return M&&(M.type==="length"||M.type==="line-width"||M.type===null&&wt(M.value))?tt(u,M.value):null},r=(u,m,M)=>R=>{if(R.negative)return null;let j=M?kt(R.restBase):xe(R.restBase);return j===null?null:[`${u}:${m}(${j})`]},c=(u,m)=>M=>{let R=null;if(/^\d+(?:\.\d+)?$/.test(M.restBase))R=`${M.restBase}deg`;else{let j=X(M.restBase);j&&(j.type===null||j.type==="angle")&&(R=j.value)}return R===null?null:(M.negative&&(R=Te(R)),m?[`${u}:${m}(${R})`]:[`${u}:${R}`])},d=u=>{let m=e.fontSize[u.restStem];if(m!==void 0){let R=Array.isArray(m)?m[0]:m,j=Array.isArray(m)?m[1]??null:null,g=(u.modifier!==null?Pe(u.modifier,e.spacing):null)??j;return g?[`font-size:${R}`,`line-height:${g}`]:[`font-size:${R}`]}let M=X(u.restBase);return M&&(M.type==="length"||M.type==="absolute-size"||M.type==="relative-size"||M.type===null&&wt(M.value))?[`font-size:${M.value}`]:null},f=u=>m=>{if(m.negative)return null;let M=us(m.restStem,m.modifier,e.colors);return M===null?null:u==="from"?[`--tw-gradient-from:${M}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:u==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${M}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${M}`]},p=[w("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),w("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),w("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),w("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),w("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),w("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),w("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),w("z",u=>{let m=xe(u.restBase,{keywords:{auto:"auto",...e.zIndex}});return m===null?null:[`z-index:${u.negative?Te(m):m}`]}),w("order",u=>{let m=xe(u.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return m===null?null:[`order:${u.negative?Te(m):m}`]}),w("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),w("flex",u=>{let m=X(u.restBase);return m?[`flex:${m.value}`]:null}),w("grow",u=>{let m=xe(u.restBase);return m===null?null:[`flex-grow:${m}`]}),w("shrink",u=>{let m=xe(u.restBase);return m===null?null:[`flex-shrink:${m}`]}),w("grid-cols",u=>{if(u.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-columns:repeat(${u.restBase}, minmax(0, 1fr))`];let m=X(u.restBase);return m?[`grid-template-columns:${m.value}`]:null}),w("grid-rows",u=>{if(u.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-rows:repeat(${u.restBase}, minmax(0, 1fr))`];let m=X(u.restBase);return m?[`grid-template-rows:${m.value}`]:null}),w("col-span",u=>u.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-column:span ${u.restBase} / span ${u.restBase}`]:null),w("col-start",u=>{let m=xe(u.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-column-start:${m}`]}),w("col-end",u=>{let m=xe(u.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-column-end:${m}`]}),w("col",u=>{if(u.restBase==="auto")return["grid-column:auto"];let m=X(u.restBase);return m?[`grid-column:${m.value}`]:null}),w("row-span",u=>u.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-row:span ${u.restBase} / span ${u.restBase}`]:null),w("row-start",u=>{let m=xe(u.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-row-start:${m}`]}),w("row-end",u=>{let m=xe(u.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-row-end:${m}`]}),w("row",u=>{if(u.restBase==="auto")return["grid-row:auto"];let m=X(u.restBase);return m?[`grid-row:${m.value}`]:null}),w("gap",t(["gap"],{})),w("gap-x",t(["column-gap"],{})),w("gap-y",t(["row-gap"],{})),w("space-x",u=>{let m=Pe(u.restBase,e.spacing);return m===null?null:{decls:[`margin-left:${u.negative?Te(m):m}`],childSelector:it,keyframes:null}}),w("space-y",u=>{let m=Pe(u.restBase,e.spacing);return m===null?null:{decls:[`margin-top:${u.negative?Te(m):m}`],childSelector:it,keyframes:null}}),w("divide-x",u=>u.restBase===""?{decls:["border-left-width:1px"],childSelector:it,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-left-width:${u.restBase}px`],childSelector:it,keyframes:null}:null),w("divide-y",u=>u.restBase===""?{decls:["border-top-width:1px"],childSelector:it,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-top-width:${u.restBase}px`],childSelector:it,keyframes:null}:null),w("divide",u=>{let m=us(u.restStem,u.modifier,e.colors,e.borderColor);return m===null?null:{decls:[`border-color:${m}`],childSelector:it,keyframes:null}}),w("columns",u=>{let m=xe(u.restBase,{keywords:{auto:"auto"}});return m===null?null:[`columns:${m}`]})],b=[];for(let u of p)b.push(u);for(let u of o("p","padding",{}))b.push(u);for(let u of o("m","margin",{negative:!0,keywords:{auto:"auto"}}))b.push(u);let h=[w("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),w("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),w("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),w("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),w("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),w("max-w",u=>{if(u.negative)return null;let m=/^screen-(.+)$/.exec(u.restBase);if(m&&e.screens[m[1]])return[`max-width:${e.screens[m[1]]}`];let M=e.maxWidth[u.restBase];if(M!==void 0)return[`max-width:${M}`];let R=Pe(u.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return R===null?null:[`max-width:${R}`]}),w("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),w("text",d),w("text",i(["color"],e.textColor)),w("font",s(["font-weight"],e.fontWeight,{},(u,m)=>m==="number"||m===null&&/^\d+$/.test(u)?u:null)),w("font",s(["font-family"],e.fontFamily,{},(u,m)=>m==="family-name"||m==="generic-name"||m===null?u:null)),w("leading",u=>{let m=e.lineHeight[u.restBase];if(m!==void 0)return[`line-height:${m}`];let M=Pe(u.restBase,e.spacing,{fractions:!1});return M===null?null:[`line-height:${M}`]}),w("tracking",s(["letter-spacing"],e.letterSpacing,{negative:!0},null)),w("line-clamp",u=>{let m=xe(u.restBase);return m===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${m}`]}),w("indent",t(["text-indent"],{negative:!0})),w("decoration",i(["text-decoration-color"],{})),w("decoration",u=>{if(u.restBase==="auto")return["text-decoration-thickness:auto"];if(u.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(u.restBase))return[`text-decoration-thickness:${u.restBase}px`];let m=X(u.restBase);return m&&(m.type==="length"||m.type===null&&wt(m.value))?[`text-decoration-thickness:${m.value}`]:null}),w("underline-offset",u=>{if(/^\d+$/.test(u.restBase))return[`text-underline-offset:${u.restBase}px`];let m=X(u.restBase);return m?[`text-underline-offset:${m.value}`]:null}),w("bg",i(["background-color"],e.backgroundColor)),w("bg",u=>{let m=X(u.restBase);return m?m.type==="url"||m.type==="image"||/^url\(/.test(m.value)?[`background-image:${m.value}`]:m.type==="length"||m.type==="size"?[`background-size:${m.value}`]:m.type==="position"?[`background-position:${m.value}`]:null:null}),w("from",f("from")),w("via",f("via")),w("to",f("to")),w("border",n(["border-width"])),w("border",i(["border-color"],e.borderColor)),w("border-x",n(["border-left-width","border-right-width"])),w("border-x",i(["border-left-color","border-right-color"],e.borderColor)),w("border-y",n(["border-top-width","border-bottom-width"])),w("border-y",i(["border-top-color","border-bottom-color"],e.borderColor)),w("border-t",n(["border-top-width"])),w("border-t",i(["border-top-color"],e.borderColor)),w("border-r",n(["border-right-width"])),w("border-r",i(["border-right-color"],e.borderColor)),w("border-b",n(["border-bottom-width"])),w("border-b",i(["border-bottom-color"],e.borderColor)),w("border-l",n(["border-left-width"])),w("border-l",i(["border-left-color"],e.borderColor)),w("border-spacing",t(["border-spacing"],{})),w("rounded",s(["border-radius"],e.borderRadius,{},null)),w("rounded-t",s(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),w("rounded-r",s(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),w("rounded-b",s(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),w("rounded-l",s(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),w("rounded-tl",s(["border-top-left-radius"],e.borderRadius,{},null)),w("rounded-tr",s(["border-top-right-radius"],e.borderRadius,{},null)),w("rounded-br",s(["border-bottom-right-radius"],e.borderRadius,{},null)),w("rounded-bl",s(["border-bottom-left-radius"],e.borderRadius,{},null)),w("outline",u=>{if(/^\d+$/.test(u.restBase))return[`outline-width:${u.restBase}px`];let m=X(u.restBase);return m&&(m.type==="length"||m.type===null&&wt(m.value))?[`outline-width:${m.value}`]:null}),w("outline",i(["outline-color"],{})),w("outline-offset",u=>{let m=null;if(/^\d+$/.test(u.restBase))m=`${u.restBase}px`;else{let M=X(u.restBase);M&&(m=M.value)}return m===null?null:[`outline-offset:${u.negative?Te(m):m}`]}),w("shadow",s(["box-shadow"],e.boxShadow,{},(u,m)=>m===null||m==="shadow"?u:null)),w("ring",u=>{let m=null;return u.restBase===""?m="3px":/^\d+$/.test(u.restBase)&&(m=`${u.restBase}px`),m===null?null:[`box-shadow:0 0 0 ${m} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),w("ring",i(["--tw-ring-color"],{})),w("opacity",u=>{let m=kt(u.restBase);return m===null?null:[`opacity:${m}`]}),w("blur",u=>{let m=Ut(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return m===null?null:[`filter:blur(${ps(m)})`]}),w("brightness",r("filter","brightness",!0)),w("contrast",r("filter","contrast",!0)),w("saturate",r("filter","saturate",!0)),w("hue-rotate",c("filter","hue-rotate")),w("drop-shadow",u=>{let m=Ut(u.restBase===""?"DEFAULT":u.restBase,e.dropShadow,null);return m===null?null:[`filter:drop-shadow(${ps(m)})`]}),w("backdrop-blur",u=>{let m=Ut(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return m===null?null:[`backdrop-filter:blur(${ps(m)})`]}),w("backdrop-brightness",r("backdrop-filter","brightness",!0)),w("backdrop-contrast",r("backdrop-filter","contrast",!0)),w("backdrop-saturate",r("backdrop-filter","saturate",!0)),w("backdrop-opacity",r("backdrop-filter","opacity",!0)),w("transition",u=>{let m=Ff[u.restBase===""?"DEFAULT":u.restBase];if(m===void 0){let M=X(u.restBase);return M?[`transition-property:${M.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${m}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),w("duration",u=>{if(/^\d+$/.test(u.restBase))return[`transition-duration:${u.restBase}ms`];let m=X(u.restBase);return m?[`transition-duration:${m.value}`]:null}),w("delay",u=>{if(/^\d+$/.test(u.restBase))return[`transition-delay:${u.restBase}ms`];let m=X(u.restBase);return m?[`transition-delay:${m.value}`]:null}),w("ease",s(["transition-timing-function"],e.transitionTimingFunction,{},null)),w("animate",u=>{if(u.restBase==="none")return["animation:none"];let m=zf[u.restBase];if(m)return{decls:[`animation:${m[0]}`],childSelector:null,keyframes:m[1]};let M=X(u.restBase);return M?[`animation:${M.value}`]:null}),w("translate-x",u=>{let m=Pe(u.restBase,e.spacing,{keywords:{full:"100%"}});return m===null?null:[`--tw-translate-x:${u.negative?Te(m):m}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),w("translate-y",u=>{let m=Pe(u.restBase,e.spacing,{keywords:{full:"100%"}});return m===null?null:[`--tw-translate-y:${u.negative?Te(m):m}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),w("rotate",c("rotate",null)),w("scale",u=>{let m=kt(u.restBase);return m===null?null:[`scale:${m}`]}),w("scale-x",u=>{let m=kt(u.restBase);return m===null?null:[`scale:${m} 1`]}),w("scale-y",u=>{let m=kt(u.restBase);return m===null?null:[`scale:1 ${m}`]}),w("skew-x",c("transform","skewX")),w("skew-y",c("transform","skewY")),w("cursor",u=>{if(Lf.has(u.restBase))return[`cursor:${u.restBase}`];let m=X(u.restBase);return m?[`cursor:${m.value}`]:null}),w("will-change",u=>{let m=X(u.restBase);return m?[`will-change:${m.value}`]:null}),w("caret",i(["caret-color"],{})),w("accent",i(["accent-color"],{})),w("placeholder",i(["color"],{})),w("fill",i(["fill"],{})),w("stroke",i(["stroke"],{})),w("stroke",u=>{if(/^\d+$/.test(u.restBase))return[`stroke-width:${u.restBase}`];let m=X(u.restBase);return m&&(m.type==="length"||m.type==="number"||m.type===null&&wt(m.value))?[`stroke-width:${m.value}`]:null}),w("aspect",u=>{let m=X(u.restBase);return m?[`aspect-ratio:${m.value}`]:null}),w("object",u=>{let m=X(u.restBase);return m?[`object-position:${m.value}`]:null}),w("content",u=>{let m=X(u.restBase);return m?[`content:${m.value}`]:null}),w("align",u=>{let m=X(u.restBase);return m?[`vertical-align:${m.value}`]:null}),w("list",u=>{let m=X(u.restBase);return m?[`list-style-type:${m.value}`]:null})];for(let u of h)b.push(u);let y=new Map,I=0;for(let[u,m]of Object.entries(Rf))y.set(u,{decls:m.split(";"),childSelector:null,keyframes:null,order:I++});for(let u of b)u.order=I++;let C=u=>{let m=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(u);return m?{decls:[`${m[1]}:${m[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:I}:null};return{match:u=>{if(!u.negative&&!u.modifier){let m=y.get(u.base);if(m)return m}for(let m of b){let M=null;if(u.base===m.prefix?M="":u.base.startsWith(`${m.prefix}-`)&&(M=u.base.slice(m.prefix.length+1)),M===null)continue;let R=u.stem===m.prefix?"":u.stem.startsWith(`${m.prefix}-`)?u.stem.slice(m.prefix.length+1):M,j=m.fn({raw:u.raw,variants:u.variants,important:u.important,negative:u.negative,base:u.base,stem:u.stem,modifier:u.modifier,restBase:M,restStem:R});if(j!==null)return Array.isArray(j)?{decls:j,childSelector:null,keyframes:null,order:m.order}:{decls:j.decls,childSelector:j.childSelector,keyframes:j.keyframes,order:m.order}}return u.base.startsWith("[")?C(u.base):null}}};var on=e=>{let t="";for(let i=0;i<e.length;i++){let s=e[i];i===0&&/\d/.test(s)?t+=`\\3${s} `:/[a-zA-Z0-9_-]/.test(s)?t+=s:t+=`\\${s}`}return t},ms={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},Nd={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},Bd={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},qd=e=>{let t=i=>parseInt(e[i]??"",10)||0;return(i,s)=>{let o=[],n="",r=[],c=0;for(let p of i){if(ms[p]!==void 0){n+=ms[p];continue}if(Nd[p]!==void 0){n+=Nd[p];continue}if(e[p]!==void 0){r.push(`(min-width: ${e[p]})`),c=Math.max(c,t(p));continue}if(p.startsWith("max-")&&e[p.slice(4)]!==void 0){let b=p.slice(4);r.push(`(max-width: ${parseInt(e[b]??"",10)-.02}px)`),c=Math.max(c,1e5+(1e5-t(b)));continue}if(Bd[p]!==void 0){let[b,h]=Bd[p];r.push(b),c=Math.max(c,h);continue}if(p==="dark"){o.push(":root.dark");continue}if(p==="ltr"||p==="rtl"){o.push(`[dir="${p}"]`);continue}if(p.startsWith("group-")){let b=ms[p.slice(6)];if(b===void 0)return null;o.push(`.group${b}`);continue}if(p.startsWith("peer-")){let b=ms[p.slice(5)];if(b===void 0)return null;o.push(`.peer${b} ~`);continue}if(p.startsWith("aria-")){let b=p.slice(5);b.startsWith("[")&&b.endsWith("]")?n+=`[aria-${$t(b.slice(1,-1))}]`:n+=`[aria-${b}="true"]`;continue}if(p.startsWith("data-")){let b=p.slice(5);b.startsWith("[")&&b.endsWith("]")?n+=`[data-${$t(b.slice(1,-1))}]`:n+=`[data-${b}]`;continue}if(p.startsWith("[")&&p.endsWith("]")){let b=$t(p.slice(1,-1));if(!b.includes("&"))return null;let h=`.${on(s)}${n}`,y=b.replaceAll("&",h);return{selector:o.length?`${o.join(" ")} ${y}`:y,medias:r,weight:c}}return null}let d=`.${on(s)}${n}`;return{selector:o.length?`${o.join(" ")} ${d}`:d,medias:r,weight:c}}};var fs=e=>{let t=new Map,i=new Set;for(let n of e){n.keyframes&&i.add(n.keyframes);let r=n.medias.join(" and "),c=t.get(r);c||t.set(r,c={weight:n.weight,rules:[]}),c.weight=Math.max(c.weight,n.weight),c.rules.push(n)}let s=Array.from(t.entries()).sort((n,r)=>n[0]===""?-1:r[0]===""?1:n[1].weight-r[1].weight||(n[0]<r[0]?-1:1)),o=[...Array.from(i).sort()];for(let[n,r]of s){r.rules.sort((d,f)=>d.order-f.order||(d.cls<f.cls?-1:d.cls>f.cls?1:0));let c=r.rules.map(d=>{let f=d.important?d.decls.map(p=>`${p} !important`).join(";"):d.decls.join(";");return`${d.selector}{${f}}`});n===""?o.push(...c):o.push(`@media ${n}{${c.join("")}}`)}return o.join(`
`)};var Vf=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,hs=e=>typeof e=="string"&&Vf.test(e.trim()),nn=(e={})=>{let t={};for(let[i,s]of Object.entries(e?.color??{}))hs(s)&&(t[i]=`var(--color-${i})`);for(let[i,s]of Object.entries(e?.text??{}))i==="color"||t[i]||!hs(s)||(t[i]=`var(--text-${i})`);return t},Nf=e=>{let t={};for(let[i,s]of Object.entries(e??{}))typeof s=="string"&&/^[\d.]+(?:rem|px|em)$/.test(s.trim())&&(t[i]=`var(--text-${i})`);return t},je=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),Ud={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:je("surface"),accent:je("accent"),inverse:je("inverse"),primary:je("primary"),secondary:je("secondary"),success:je("success"),danger:je("danger"),warning:je("warning"),info:je("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Bf={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},we={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Bf,...Ud},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},Wt=(e,t,i=()=>!0)=>{let s={};for(let[o,n]of Object.entries(e??{}))typeof n=="string"&&i(o,n)&&(s[o]=`var(--${t}-${o})`);return s},qf=e=>{let t={};for(let[i,s]of Object.entries(e))typeof s=="string"&&!i.startsWith("on-")&&!e[`on-${i}`]&&(t[`on-${i}`]=`var(--color-on-${i})`);return t},Uf=e=>{let t={};for(let[i,s]of Object.entries(e??{}))typeof s=="string"?t[i]=s:typeof s=="number"&&(t[i]=String(s));return t},Ht=(e={},t={})=>{let i=t.palette===void 0?null:t.palette,s=nn(e),o=nn({color:e?.color}),n=i!==null?{...i,...we.colors}:{...we.colors};for(let[r,c]of Object.entries({...s,...qf(o)})){let d=n[r];n[r]=d&&typeof d=="object"?{...d,DEFAULT:c}:c}return{...we,screens:{...we.screens,...Uf(e?.screens)},colors:n,spacing:{...we.spacing,...Wt(e?.spacing,"spacing")},borderRadius:{...we.borderRadius,...Wt(e?.radius,"radius")},boxShadow:{...we.boxShadow,...Wt(e?.shadow,"shadow")},lineHeight:{...we.lineHeight,...Wt(e?.leading,"leading")},fontSize:{...we.fontSize,...Nf(e?.text)},fontFamily:{...we.fontFamily,...Wt(e?.font,"font",(r,c)=>r!=="google"&&r!=="size"&&!/^\d/.test(c)&&!hs(c))}}};var rn=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var Wd=(e={})=>{let t=e.theme===void 0?Ht():e.theme,i=e.safelist===void 0?[]:e.safelist,s=Vd(t),o=qd(t.screens),n=new Map,r=f=>{if(n.has(f))return n.get(f)??null;let p=c(f);return n.set(f,p),p},c=f=>{let p=en(f);if(!p)return null;let b=s.match(p);if(!b)return null;let h=o(p.variants,f);return h?{cls:f,selector:b.childSelector!==null?h.selector+b.childSelector:h.selector,medias:h.medias,weight:h.weight,decls:b.decls,order:b.order,important:p.important,keyframes:b.keyframes===null?void 0:b.keyframes}:null};return{compile:r,generate:(f=[])=>{let p=[],b=[],h=[],y=new Set;for(let I of[...i,...f]){if(y.has(I))continue;y.add(I);let C=r(I);C?(p.push(I),h.push(C)):b.push(I)}return{css:fs(h),matched:p,unknown:b}},stringify:fs,theme:t}};var Hd=(e,t={})=>{let i=t.doc??globalThis.document,s=t.raf??(g=>requestAnimationFrame(g)),o=t.preflight??!0,n=new Set,r=[],c=null,d=!1,f=null,p=()=>c||(c=i.querySelector("style[data-tw-runtime]"),c||(c=i.createElement("style"),c.setAttribute("data-tw-runtime",""),i.head.appendChild(c)),c),b=()=>{d=!1;let g=e.stringify(r),A=o?`${rn}
${g}`:g;p().textContent=A},h=()=>{d||(d=!0,s(b))},y=g=>{if(n.has(g))return;n.add(g);let A=e.compile(g);A?(r.push(A),h()):/[:[/]/.test(g)&&/[a-z]/i.test(g)&&!/^[a-z]+\/[a-z.+-]+$/.test(g)&&console.warn(`[tw] unknown class: ${g}`)},I=g=>{for(let A of g)y(A)},C=g=>{if(g.classList)for(let A of g.classList)y(A)},T=g=>{if(C(g),g.querySelectorAll)for(let A of g.querySelectorAll("[class]"))C(A)},u=g=>{for(let A of g)if(A.type==="attributes")C(A.target);else for(let B of A.addedNodes)B.nodeType===1&&T(B)},m={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},M=typeof WeakSet<"u"?new WeakSet:null,R=g=>{!g||M?.has(g)||(M?.add(g),T(g),f?.observe(g,m))};return{start:()=>{typeof MutationObserver<"u"&&(f=new MutationObserver(u)),R(i.documentElement),h()},stop:()=>{f?.disconnect(),f=null},addClasses:I,flush:b,seen:n,unknown:()=>[...n].filter(g=>!e.compile(g))}};var gs=class{runtime=null;start(t){if(this.runtime!==null)return;let i=Wd({theme:Ht(t)}),s=Hd(i);s.start(),this.runtime=s}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await $n(Pd,{stores:new ds(()=>bd(()=>new Worker(new URL("./worker.js",import.meta.url),{type:"module"}))),utilities:new gs});
