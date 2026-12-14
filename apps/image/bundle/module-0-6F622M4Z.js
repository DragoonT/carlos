import{a as fe}from"./chunk-7K6GLFES.js";import{a as G}from"./chunk-K2RMCXVZ.js";import{A as Eo,B as C,a as ae,b as je,c as ni,d as lr,e as cr,f as dr,g as pr,h as ci,i as di,j as pi,k as So,l as Co,m as tt,n as qe,o as Ue,p as ur,q as ie,r as it,s as Mo,t as mr,u as fr,v as ui,w as hr,x as mi,y as gr,z as To}from"./chunk-ANCQZN4E.js";import{j as nr,k as rr,l as ar}from"./chunk-5PVIXL3C.js";import"./chunk-E6TYPEML.js";import{A as kn,Aa as Hn,Ba as Wn,Ca as Kn,D as vo,E as Q,F as Ae,Fa as ko,G as Kt,Ga as Yn,H as yt,Ha as ri,I as Yt,Ia as Gn,J as _n,Ja as Xn,L as Sn,La as _e,M as Gt,N as Xt,O as Cn,Oa as Qn,P as Mn,Q as si,R as De,S as Be,a as nn,b as Ee,c as rn,d as Fe,e as an,eb as er,f as ln,fb as tr,h as cn,hb as et,i as vt,ib as B,j as Vt,ja as zn,k as dn,l as pn,m as un,n as mn,na as Ln,o as Ht,oa as Fn,p as Wt,pa as Vn,q as go,qa as Ne,r as Pe,s as gn,sa as Bn,t as bn,ta as Nn,u as vn,ua as wo,v as yn,va as $o,w as xn,wa as qn,x as wn,y as bo,z as $n,za as Un}from"./chunk-E7DP3CEQ.js";import{a as Bt,b as Nt,c as Ie,i as we,j as ho,k as qt,l as Ut,m as fn,n as hn}from"./chunk-HWQGQL4F.js";import{c as Jn,d as Zn,e as $t,g as ai,h as li,k as Ze,m as ir,o as _o,p as or,q as sr}from"./chunk-HEZ7RSNA.js";import{e as fo}from"./chunk-OFOOFRPD.js";import{c as l,d as Te,e as tn,f as on,m as j,p as a,r as sn,u as te,v as T,w as ne}from"./chunk-RKI2ZN2M.js";import{a as me}from"./chunk-HYY52EYC.js";import{$ as Re,Aa as Je,Ba as Rn,Ca as Dn,Da as ii,Ea as jn,Fa as Ve,Ga as oi,Ha as wt,Ia as re,K as xt,Ka as On,L as In,P as yo,ea as Jt,f as Tn,ja as Zt,la as ue,o as Qt,r as En,ta as Qe,va as ei,wa as Pn,xa as An,ya as ti,za as xo}from"./chunk-LGO4L6OE.js";import"./chunk-LVRRAJ5F.js";var Io=class{values={};string(t){let i=this.values[t];return typeof i=="string"?i:void 0}flag(t){return this.values[t]===!0}list(t){let i=this.values[t];return Array.isArray(i)?i.filter(o=>typeof o=="string"):[]}},Po=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Io;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let i=t.locales??[];if(this.locales=i.length>0?[...i]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=fo(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let o={};o.main={};let s=t.stores??{};for(let r of Object.keys(s))o[r]=s[r]??{};this.stores=o,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let n=t.profiles??{};for(let r of Object.keys(n))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=n,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},br=e=>new Po(e);var Oe=(e,t,i)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,i),()=>e.removeEventListener?.(t,i);if(typeof e.on=="function"){let o=e.on(t,i);return typeof o=="function"?o:()=>{}}throw new TypeError("port has no addEventListener or on")};var Md=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},o=JSON.parse(JSON.stringify(e)??"{}");if(typeof o=="object"&&o!==null&&!Array.isArray(o)){let s=o;for(let n of Object.keys(s))t[n]=s[n]}return t},Td=e=>{let t=new Error(e.message);t.name=e.name;for(let i of Object.keys(e))i!=="name"&&i!=="message"&&Reflect.set(t,i,e[i]);return t},fi=e=>e.data,vr=(e,t)=>({dispose:Oe(e,"message",o=>{let s=fi(o);if(typeof s!="object"||s===null)return;let n=s;if(n.kind!=="request"||typeof n.id!="string"||typeof n.name!="string")return;let r=n.id,c=n.name,d=n.payload,f=b=>e.postMessage(b),m=t[c];if(typeof m!="function"){f({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let x={progress:b=>e.postMessage({kind:"progress",id:r,value:b})};Promise.resolve().then(()=>m(d,x)).then(b=>f({kind:"response",id:r,ok:!0,value:b}),b=>f({kind:"response",id:r,ok:!1,error:Md(b)}))})}),hi=(e,t={})=>{let i=t.timeoutMs??5e3,o=t.idPrefix??"",s=0,n=!1,r=new Map,c=E=>{let P=r.get(E);if(P)return r.delete(E),P.timer!==null&&clearTimeout(P.timer),P},d=Oe(e,"message",E=>{let P=fi(E);if(typeof P!="object"||P===null)return;let u=P;if(typeof u.id!="string")return;if(u.kind==="progress"){let h=r.get(u.id);h&&h.onProgress?.(u.value);return}if(u.kind!=="response")return;let p=c(u.id);p&&(u.ok?p.resolve(u.value):p.reject(Td(u.error??{name:"Error",message:"the request failed"})))}),f=()=>{if(n)return;n=!0;let E=[...r.values()];r.clear();for(let P of E)P.timer!==null&&clearTimeout(P.timer),P.reject(new Error(`rpc: closed with request "${P.name}" in flight`));d()},m=Oe(e,"error",f),x=Oe(e,"messageerror",f),b=(E,P,u={})=>{if(n)return Promise.reject(new Error(`rpc: request "${E}" sent after close`));let p=`${o}${s++}`,h=u.timeoutMs??i;return new Promise((y,w)=>{let v={name:E,resolve:y,reject:w,timer:null,onProgress:u.onProgress};h>0&&(v.timer=setTimeout(()=>{let g=c(p);g&&g.reject(new Error(`rpc: request "${E}" timed out after ${h}ms`))},h)),r.set(p,v);try{e.postMessage({kind:"request",id:p,name:E,payload:P},u.transfer)}catch(g){let S=c(p);S&&S.reject(g instanceof Error?g:new Error(String(g)))}})},k=(E,P,u={})=>{e.postMessage({kind:"request",id:`${o}${s++}`,name:E,payload:P},u.transfer)},A=()=>{m(),x()};return{request:b,post:k,close:()=>{f(),A()}}},gi=(e,t)=>{let i=[],o=new Map,s=!1,n=0;for(let c of Object.keys(t)){let d=t[c];d!==void 0&&(o.set(c,d),i.push(d.on(f=>{s||e.postMessage({kind:"event",event:c,value:f})})))}let r=Oe(e,"message",c=>{let d=fi(c);if(typeof d!="object"||d===null)return;let f=d;if(f.kind!=="event"||typeof f.event!="string")return;let m=o.get(f.event);if(!m){n++;return}s=!0;try{m.emit(f.value)}finally{s=!1}});return{dispose:()=>{r();for(let c of i)c()},ignored:()=>n}},kt=(e,t,i,o)=>{let s=o.owner,n=[],r=!0;s&&n.push(i.subscribe(d=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:d})}));let c=Oe(e,"message",d=>{let f=fi(d);if(typeof f!="object"||f===null)return;let m=f;if(m.signal===t){if(s&&m.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:i.peek()});return}!s&&m.kind==="mirror"&&(i.value=m.value)}});return n.push(c),s||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let d of n)d()}}};var Ed=["lock.pin","lock.wake","terminal.data","terminal.exit","stores.event","calls.on","messages.onSend"];var yr=new WeakMap,xr=null,bi=(e=3e3)=>new Promise(t=>{let i=Date.now(),o=()=>{let s=globalThis.carlos;if(s!==void 0){let n=yr.get(s);if(n!==void 0){xr=n,t(n.carlos);return}let r=hi(s.port),c={};for(let b of Ed)c[b]=me();gi(s.port,c);let d=null,m={present:!0,ready:r.request("app.info",[]).then(b=>(b!==null&&typeof b=="object"&&(d=b),b)),can:b=>d!==null&&Array.isArray(d.capabilities)&&d.capabilities.includes(b),request:(b,k)=>r.request(b,k===void 0?[]:k),on:(b,k)=>c[b]?.on(k)??(()=>{}),port:s.port},x={port:s.port,carlos:m};yr.set(s,x),xr=x,t(m)}else Date.now()-i>e?t(null):setTimeout(o,20)};o()});var vi=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Id=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),yi=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(i=>i+i).join(""):null},st=(e,t,i)=>{let[o,s]=[vi(e),vi(t)];return Id(o.map((n,r)=>n*i+s[r]*(1-i)))},nt=e=>{let t=n=>{let r=n/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[i,o,s]=vi(e);return .2126*t(i)+.7152*t(o)+.0722*t(s)},ot=(e,t)=>{let[i,o]=[nt(e),nt(t)].sort((s,n)=>n-s);return(i+.05)/(o+.05)};var Ao=(e,t,i)=>{for(let o=.5;o<=1;o+=.02){let s=st(e,t,o);if(ot(s,t)>=i)return s}return e},wr=(e,t)=>{let[i,o,s]=vi(e);return`rgba(${i}, ${o}, ${s}, ${t})`},Pd=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),Ad=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Ro=(e,t="calm")=>{let i=e.roles??{},o=i.ground??e.ground??"";if(t==="bold"){let s=i.text??e.ink??"",n=nt(o)<.03?i.accent??e.accent??s:s;return{layer:n,layerText:o,layerText2:Ao(o,n,4.5),layerQuiet:st(o,n,.1),layerPrimary:o,onLayerPrimary:n}}return e.scheme==="light"||nt(o)>.4?Ad:Pd},$r=(e,t,i="calm")=>{let{ground:o,ink:s,accent:n,scheme:r}=e,c=m=>st(s,o,m),d=ot(o,n)>=4.5?o:["#ffffff","#000000"].sort((m,x)=>ot(x,n)-ot(m,n))[0],f={ground:o,bar:c(.025),pane:c(.04),surface:c(.06),chrome:c(.09),raised:c(.11),field:st("#000000",o,r==="dark"?.12:.05),hover:c(.14),scrim:wr(st("#000000",o,.7),.6),text:s,text2:Ao(s,o,4.5),text3:Ao(s,o,3),accent:n,onAccent:d,accentSoft:wr(n,.2),accentText:ot(n,o)>=4.5?n:s,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...f,...Ro({...e,roles:f},i)}};var _t=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),kr="cobalt";var _r=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Rd=(e,t="calm")=>{let i=_t[e.scheme==="dark"?"night":"day"].roles;return $r(e,{secure:i.secure,warning:i.warning,danger:i.danger,shadow1:i.shadow1,shadow2:i.shadow2,shadow3:i.shadow3,shadow4:i.shadow4},t)},xi=(e,t={})=>{let i=(typeof e=="string"?_t[e]:void 0)??_t[kr],o=t.layers==="bold"?"bold":"calm",s=yi(t.ground),n=yi(t.ink),r=yi(t.accent);if(s===null&&n===null&&r===null)return{...i,roles:{...i.roles,...Ro(i,o)}};let c={scheme:s===null?i.scheme:nt(s)>.35?"light":"dark",ground:s??i.ground,ink:n??i.ink,accent:r??n??i.accent};return{...i,...c,roles:Rd(c,o)}};var wi=e=>{let t=e.roles,i=s=>t[s]??"",o=Object.fromEntries(Object.entries(_r).map(([s,n])=>["app-"+s,e.apps[n]??n]));return{name:"carlos-"+e.id,canvas:{background:i("ground"),backdrop:i("scrim")},text:{color:i("text"),secondary:i("text2"),muted:i("text3"),accent:i("accentText")},color:{primary:i("accent"),"on-primary":i("onAccent"),"primary-soft":i("accentSoft"),bar:i("bar"),pane:i("pane"),surface:i("surface"),chrome:i("chrome"),raised:i("raised"),field:i("field"),hover:i("hover"),layer:i("layer"),"layer-text":i("layerText"),"layer-text-secondary":i("layerText2"),"layer-quiet":i("layerQuiet"),"layer-primary":i("layerPrimary"),"on-layer-primary":i("onLayerPrimary"),success:i("secure"),warning:i("warning"),danger:i("danger"),...e.apps,...o},border:{color:i("hover"),width:"1px"},shadow:{1:i("shadow1"),2:i("shadow2"),3:i("shadow3"),4:i("shadow4"),field:"none",box:i("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":i("hover"),"checked-track-background":i("accent"),"thumb-background":i("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":i("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:i("text2"),"hover-color":i("text"),"hover-background":i("hover"),"selected-background":i("accent"),"selected-color":i("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":i("text3"),shadow:"none","focus-shadow":"none","focus-background":i("field"),transition:"none"},search:{background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","icon-color":i("text3"),placeholder:i("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:i("hover"),color:i("text"),"default-hover-background":i("chrome"),"primary-background":i("accent"),"primary-border-color":i("accent"),"primary-color":i("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":i("text"),"track-background":i("hover")},"empty-state":{gap:"0",padding:"16px",color:i("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:i("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":i("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":i("text3"),"hover-background":i("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:i("raised"),"border-width":"0","text-gap":"2px","label-color":i("text"),"description-color":i("text2"),"control-gap":"12px"}}}};var kf=new Map(Object.entries(_t.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Dd=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript"],jd=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Od=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],zd={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},Sr=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,i=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,o=e<600?"phone":"desktop",s=e<600?"compact":e<1200?"medium":"expanded";return{mode:o,size:s,width:e,height:t,input:{touch:i,keyboard:!i,pointer:!i}}},Ld={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},Fd=xi("night"),Vd={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Bd=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Nd={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},qd={present:!0,level:76,charging:"no"},Ud=e=>{let t=e,i=new Set;return{get value(){return t},set value(o){if(!Object.is(t,o)){t=o;for(let s of[...i])s(t)}},peek:()=>t,subscribe:o=>(i.add(o),o(t),()=>i.delete(o))}},Hd=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Cr=({id:e,name:t,kind:i=Hd(e),answers:o={}})=>{let s=globalThis;if(s.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof s.__carlosDev=="object"&&s.__carlosDev!==null?s.__carlosDev:{},c="carlos:game:"+e+":save",d="carlos:game:"+e+":progress",f=new Map,m=M=>{try{let z=globalThis.localStorage?.getItem(M);if(z!==void 0)return z}catch{}return f.get(M)??null},x=(M,z)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(M,z);return}}catch{}f.set(M,z)},b={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},k={...Ld},A={layout:"lines",marks:"square"},E={top:44,bottom:62},P={name:"Alan"},u={messages:"names",task:"title",weather:!0,music:!0,live:!0},p=Bd.map(M=>({...M})),h=JSON.parse(JSON.stringify(Vd)),y=JSON.parse(JSON.stringify(Nd)),w={...qd},v={online:!0,wifi:!0,cell:!0},g={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},S=g,O=M=>g.playing?g.position+(M-g.at)/1e3:g.position,$=()=>S===null?null:{...g},I=()=>({theme:{...k},options:{...A},insets:{...E},person:{...P},now:Date.now()}),R={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},D=()=>({...R,figures:R.figures.map(M=>({...M}))}),L=(M,z)=>{let W=Array.isArray(M)?M:[M];return String(W[z])},q=M=>(M==="pause"?R.state="paused":M==="resume"&&(R.state="recording"),D()),U=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],N=40,V=()=>U.map(M=>M.action===null?{...M}:{...M,action:{...M.action}}),K=(M,z)=>{let W=U[0];return W!==void 0&&W.action!==null&&M==="fitness"&&z==="count"&&(N+=20,W.text="6,240 steps \xB7 "+String(N)+" push-ups"),V()},Y=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],oe=M=>({...M,tags:[...M.tags]}),se=M=>({...oe(M),paths:[M.name],missing:!1}),Z=M=>{let z=Array.isArray(M)?M[0]:M;return typeof z=="object"&&z!==null&&!Array.isArray(z)?z:{}},xe=new Map,zt=M=>{if(typeof M!="string")throw new Error("nothing to write");let z=atob(M),W=new Uint8Array(z.length);for(let ee=0;ee<z.length;ee+=1)W[ee]=z.charCodeAt(ee);return W},mt=M=>{let z="";for(let W of M)z+=String.fromCharCode(W);return btoa(z)};xe.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),xe.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let ft={"app.info":()=>({...b}),"system.battery":()=>({...w}),"system.network":()=>({...v}),notify:()=>null,"lock.info":()=>({theme:{...k},privacy:{...u},pinRequired:!1,now:Date.now()}),"lock.lines":()=>p,"lock.glance":()=>h,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>$(),"lock.music.toggle":()=>{let M=Date.now();return Object.assign(g,{position:O(M),at:M,playing:!g.playing}),$()},"lock.music.next":()=>$(),"lock.music.previous":()=>$(),"lock.workout":()=>D(),"lock.workout.control":M=>q(L(M,0)),"lock.live":()=>V(),"lock.live.action":M=>K(L(M,0),L(M,1)),"home.info":()=>I(),"home.lines":()=>p,"home.apps":()=>y,"home.music":()=>$(),"home.music.toggle":()=>{let M=Date.now();return Object.assign(g,{position:O(M),at:M,playing:!g.playing}),$()},"home.music.next":()=>$(),"home.music.previous":()=>$(),"home.workout":()=>D(),"home.workout.control":M=>q(L(M,0)),"home.live":()=>V(),"home.live.action":M=>K(L(M,0),L(M,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":M=>(typeof document<"u"&&(document.title=String(M)),null),"games.save":M=>(x(c,JSON.stringify(M)),!0),"games.load":()=>{let M=m(c);if(M===null)return null;try{return{data:JSON.parse(M),intact:!0}}catch{return null}},"games.progress":M=>(x(d,JSON.stringify(M)),!0),"games.progressRead":()=>{let M=m(d);if(M===null)return null;try{return{progress:JSON.parse(M),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":M=>{let z={tap:10,drop:30,win:80},W=globalThis.navigator;return typeof W?.vibrate=="function"&&W.vibrate(z[String(M)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":M=>{let z=Z(M),W=String(z.path??""),ee=xe.get(W);if(ee===void 0)throw new Error("no such file");return z.as==="bytes"?{data:mt(ee)}:{text:new TextDecoder().decode(ee)}},"files.write":M=>{let z=Z(M),W=String(z.path??""),ee=typeof z.text=="string"?new TextEncoder().encode(z.text):zt(z.data);return xe.set(W,ee),!0},"files.stat":M=>{let z=String(Z(M).path??""),W=xe.get(z);return W===void 0?z.length===0||z.endsWith("/Projects")||z.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:W.length,mtime:Date.now()}},"media.pick":()=>({items:Y.slice(0,2).map(oe)}),"library.list":()=>({items:Y.map(oe),total:Y.length}),"library.search":M=>{let z=String(Z(M).query??"").toLowerCase();return Y.filter(W=>W.title.toLowerCase().includes(z)||W.name.toLowerCase().includes(z)).map(oe)},"library.get":M=>{let z=Z(M),W=typeof z.path=="string"?z.path.split("/").pop()??"":"",ee=W.length>0?Y.find(Xe=>Xe.name===W):Y.find(Xe=>Xe.hash===String(z.hash??""));return ee===void 0?null:se(ee)},"library.thumbs":()=>({thumbs:[]}),"library.update":M=>{let z=Z(M),W=Y.find(ee=>ee.hash===String(z.hash??""));if(W===void 0)throw new Error("no such asset");return typeof z.title=="string"&&(W.title=z.title),Array.isArray(z.tags)&&(W.tags=z.tags.map(String)),typeof z.notes=="string"&&(W.notes=z.notes),se(W)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":M=>{let z=String(Z(M).hash??""),W=Y.find(ee=>ee.hash===z);return W!==void 0&&W.hasTranscript?{text:"A field recording."}:null}},Qs=i==="home"?Od:i==="lockscreen"?jd:["system.battery","system.theme","system.window"],ht={},_d={"lock.theme":k,"lock.lines":p,"lock.music":$(),"lock.workout":D(),"lock.live":V(),"lock.glance":h,"home.info":I(),"home.lines":p,"home.apps":y,"home.music":$(),"home.workout":D(),"home.live":V(),"system.battery":w,"system.theme":Fd,"system.window":Sr()};for(let M of Qs){let z=o[M];ht[M]=Ud(z===void 0?_d[M]:z())}let Js={};for(let M of Dd){let z=o[M]??ft[M];Js[M]=(...W)=>{console.info("carlos (dev):",M);let ee=z===void 0?null:z(...W),Xe=ht[zd[M]??M];return Xe!==void 0&&(Xe.value=ee),ee}}let Lt={"lock.pin":me(),"lock.wake":me(),"app.paused":me(),"app.resumed":me(),"library.changed":me()},Zs=new MessageChannel,gt=Zs.port1,Ft=Zs.port2,bt=[vr(gt,Js)];for(let M of Qs){let z=ht[M];z!==void 0&&bt.push(kt(gt,M,z,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let M=()=>{let z=ht["system.window"];z!==void 0&&(z.value=Sr())};globalThis.addEventListener("resize",M),bt.push({dispose:()=>globalThis.removeEventListener("resize",M)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let M=()=>Lt[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",M),bt.push({dispose:()=>document.removeEventListener("visibilitychange",M)})}bt.push(gi(gt,Lt));let mo=hi(Ft,{idPrefix:"dev:"}),Sd=mo.request("app.info",[]);s.carlos={present:!0,ready:Sd,can:()=>!0,request:(M,z)=>mo.request(M,z===void 0?[]:z),on:(M,z)=>Lt[M]?.on(z)??(()=>{}),port:Ft};let en=(M,z)=>{let W=ht[M];W!==void 0?W.value=z:Lt[M]?.emit(z),M==="lock.theme"&&Object.assign(k,z)},Cd=()=>{for(let M of bt)try{M.dispose()}catch{}mo.close(),typeof gt.close=="function"&&gt.close(),typeof Ft.close=="function"&&Ft.close(),Reflect.get(globalThis,"carlos")===s.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:en}),{emit:en,close:Cd}};var Wd=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},Kd=e=>wi(e),Mr=e=>{let t=Te(null),i=()=>{let n=t.value;if(!Wd(n))return;rn(Kd(n)),an(n.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=n.scheme,r.dataset.colors=n.id)},o=on(i);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",i,{once:!0});let s=kt(e.port,"system.theme",t,{owner:!1});return()=>{o.dispose(),s.dispose()}};var Do=e=>e.replace(/\/+$/,""),Tr={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},Er=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",St=class{entries=new Map;async read(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?i:await i.text()}async readBlob(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?new Blob([i]):i}async write(t,i){this.entries.set(t,i)}async delete(t){let i=`${Do(t)}/`;for(let o of[...this.entries.keys()])(o===t||o.startsWith(i))&&this.entries.delete(o)}async list(t){let i=Do(t),o=i===""?"":`${i}/`,s=new Set;for(let r of this.entries.keys()){if(!r.startsWith(o))continue;let c=r.slice(o.length),d=c.indexOf("/");s.add(d<0?c:c.slice(0,d))}let n=[];for(let r of[...s].sort()){let c=`${i}/${r}`,d=this.entries.get(c);n.push({path:c,name:r,kind:d===void 0?"dir":"file",size:typeof d=="string"?d.length:d?.size??0,modified:0})}return n}async exists(t){if(this.entries.has(t))return!0;let i=`${Do(t)}/`;for(let o of this.entries.keys())if(o.startsWith(i))return!0;return!1}};var Ir=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Yd=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(i=>i.toString(16).padStart(2,"0")).join("").slice(0,24)},$i=class{constructor(t,i){this.files=t,this.root=i}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let i=Ir(t.name??""),o=await Yd(await t.arrayBuffer()),s=`${this.prefix(o)}.${i}`;return await this.files.exists(s)||await this.files.write(s,t),await this.files.write(`${this.prefix(o)}.md`,JSON.stringify({type:"asset",hash:o,ext:i,kind:Er(i),mimeType:t.type||Tr[i]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${o}.${i}`}libraryHashFromUri(t){let i=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return i?i[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),i=[];for(let o of t){if(o.kind!=="file"||/\.(md|json)$/i.test(o.name))continue;let[s]=o.name.split("."),n=Ir(o.name);i.push({uri:`file:///media/_library/${o.name}`,hash:s,name:o.name,title:o.name,kind:Er(n),ext:n,size:o.size,mimeType:Tr[n]||"application/octet-stream"})}return i}async readTranscript(t){let i=this.newHashSource(t),o=await this.files.read(`${this.prefix(i)}.transcript.json`);if(o===null)return null;try{return JSON.parse(o)}catch{return null}}async removeFromLibrary(t){let i=this.newHashSource(t);if(i==="")return 0;let o=`${i}.`,s=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),n=0;for(let r of s)r.name.startsWith(o)&&(await this.files.delete(r.path),n+=1);return n}importerFor(t){return null}async runImporter(){return null}};var Gd=["project.json","timeline.json","assets/photo.jpg"],Xd=/\.(png|jpe?g|webp|gif|avif)$/i,Qd=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},Jd=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},Pr=async(e,t,i="demo")=>{let o=new URL(`../seed/${i}/`,import.meta.url);for(let s of Gd){let n=new URL(s,o).href;await e.write(`${t}/Projects/${i}/${s}`,Xd.test(s)?await Jd(n):await Qd(n))}};var ze="Pictures",ki="Projects",Zd=6,$e=null,Ar=null,Se=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},he=e=>typeof e=="string"?e:"",ep=async e=>{try{let i=Se(await e.ready).served;return typeof i=="number"?i:0}catch{return 0}},Dr=(e,t)=>{try{return e.can(t)}catch{return!1}},jo=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",tp=e=>{let t="";for(let i of e)t+=String.fromCharCode(i);return btoa(t)},ip=e=>{let t=atob(e),i=new Uint8Array(t.length);for(let o=0;o<t.length;o+=1)i[o]=t.charCodeAt(o);return i},op=e=>({async read(t){try{let i=Se(await e.request("files.read",[{path:t,as:"text"}]));return typeof i.text=="string"?i.text:null}catch{return null}},async readBlob(t){try{let i=Se(await e.request("files.read",[{path:t,as:"bytes"}])),o=he(i.data);if(o==="")return null;let s=ip(o);return new Blob([s.buffer],{type:Kt(jo(t))})}catch{return null}},async write(t,i){typeof i=="string"?await e.request("files.write",[{path:t,text:i}]):await e.request("files.write",[{path:t,data:tp(new Uint8Array(await i.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let i=Se(await e.request("files.list",[t]));return(Array.isArray(i.entries)?i.entries:[]).map(s=>{let n=Se(s),r=he(n.name),c=n.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:c?"dir":"file",size:typeof n.size=="number"?n.size:0,modified:typeof n.modified=="number"?n.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}}),Rr=(e,t,i)=>{let o=new $i(i,ze),s=new Map,n=m=>{let x=s.get(m);if(x!==void 0)return x;let b=o.libraryHashFromUri(m);if(b!==null)return b;let k=/\/library\/([a-f0-9]+)\b/i.exec(m)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(m);return k?k[1]:null},r=async()=>{if(e===null||!t)return[];try{let m=Se(await e.request("library.list",[{limit:200}]));return(Array.isArray(m.items)?m.items:[]).map(b=>{let k=Se(b),A=he(k.hash),E=he(k.url),P=he(k.name)||he(k.title)||A,u=jo(P);return s.set(E,A),{uri:E,hash:A,name:P,title:he(k.title)||P,kind:he(k.kind)||yt(u),ext:u,size:typeof k.size=="number"?k.size:0,mimeType:he(k.mime)||Kt(u),...typeof k.width=="number"?{width:k.width}:{},...typeof k.height=="number"?{height:k.height}:{},...typeof k.duration=="number"?{duration:k.duration}:{}}})}catch{return[]}},c=async m=>{let x=he(m.url),b=he(m.name)||he(m.title)||"asset";if(x==="")return null;try{let A=await(await fetch(x)).blob(),E=jo(b),P=new File([A],b.includes(".")?b:`${b}.${E}`,{type:A.type||Kt(E)});return{uri:await o.importToLibrary(P),kind:yt(E),ext:E,name:b}}catch{return null}};return{library:{importToLibrary:m=>o.importToLibrary(m),removeFromLibrary:m=>o.removeFromLibrary(m),async mediaItems(){let[m,x]=await Promise.all([r(),o.mediaItems()]);return[...m,...x]},libraryHashFromUri:n,async readTranscript(m){let x=n(m)??m;if(e!==null&&t&&Dr(e,"library:all"))try{let b=await e.request("library.transcript",[{hash:x}]);if(b!==null&&typeof b=="object")return b}catch{}return await o.readTranscript(m)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let m=Se(await e.request("media.pick",[{kinds:["image"]}])),x=Array.isArray(m.items)?m.items:[],b=[];for(let k of x){let A=await c(Se(k));A!==null&&b.push(A)}return b}catch{return[]}}}},sp=async()=>{let e=new St;Ar=e;let t=Rr(null,!1,e);bo({files:e,root:ze,media:ki,config:{title:"Image",folders:[ze]},library:t.library}),await Pr(e,ze);let i=await bi();if(i===null||await ep(i)<Zd||!Dr(i,"files:pictures"))return;let o=op(i);Ar=o;let s=Rr(i,!0,o);bo({files:o,root:ze,media:ki,config:{title:"Image",folders:[ze]},library:s.library}),$e!==null&&($e.pick=s.pick)},Oo=()=>($e!==null||($e={ready:Promise.resolve(),pick:null},$e.ready=sp()),$e.ready),jr=async()=>(await Oo(),$e?.pick===null||$e===null?[]:await $e.pick());var Or=Symbol("image.export"),np=async(e,t)=>{let i=C.activeSlug;if(!i)return null;let o=new Set((await B.listRenders(i).catch(()=>[])||[]).map(c=>c.id));await e(t);let s=await B.listRenders(i).catch(()=>[]),n=s.find(c=>!o.has(c.id))??s[0];if(!n)return null;let r=n.kind==="jpg"?"jpg":n.kind||"png";return`${ze}/${ki}/${i}/renders/${n.id}/output.${r}`};var zr=()=>{let e=C.exportImage;if(e[Or])return;let t=e.bind(C),i=async(o={})=>{let s=await np(t,o);return s&&Q.message(`Saved to ${s}`),s};i[Or]=!0,C.exportImage=i};var Lr=typeof window>"u"?null:Cr({id:"image",name:"Image"});Lr!==null&&Reflect.set(window,"__dev",Lr);typeof window<"u"&&await Oo();if(typeof window<"u"){zr();let e=await bi();e!==null&&Mr(e)}var Fr=br({name:"image",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:wi(xi("night"))});var rp=e=>{let t=Object.entries(e);if(!t.some(([,o])=>o.sync))return e;let i=Object.fromEntries(t.map(([o,s])=>[o,s.sync?{...s,attribute:!1}:s]));return!i.dataPending&&t.some(([,o])=>o.sync&&o.query)&&(i.dataPending=l.boolean({defaultValue:!1})),i},Vr={name:"syncProps",props:rp,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let i=e;e.$own(Object.entries(t.properties||{}).filter(([,o])=>o.sync).map(([o,s])=>ln({store:e.$state,key:o,prop:s,host:i}).unbind))}}};te.use(Vr);var ap=e=>typeof e=="function"&&e.prototype instanceof te,F=(e,t)=>{if(ap(t)){te.register(e,t);return}te.define(t)};var Br=T({tag:"lc-badge",props:{variant:"default",size:"md",outline:l.boolean(),soft:l.boolean(),dot:l.boolean(),corner:l.boolean(),place:l.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:l.boolean(),secondary:l.boolean(),success:l.boolean(),danger:l.boolean(),warning:l.boolean(),info:l.boolean()},style:!0});var Nr=T({tag:"lc-container",style:!0,props:{padding:l.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:l.string({enum:["visible","hidden","auto","scroll"]}),variant:l.string({enum:["default","filled","outlined","elevated"]})}});var _i=({handle:e,enabled:t,capture:i=!0,touchFallback:o=!1,mouse:s=!0,multiple:n=!1}={})=>ne({props:{_drag:l.object({reactive:!1,defaultValue:null}),_dragRaf:l.number({reactive:!1,defaultValue:0})},connected(){let r=this,c=v=>{if(!e)return!0;let g=v.composedPath(),S=g.indexOf(this);for(let O of S===-1?g:g.slice(0,S+1))if(O instanceof Element&&O.matches(e))return!0;return!1},d=new Map,f=new Set,m=()=>{let v=d.values().next();this._drag=v.done?null:v.value,v.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},x=v=>{if(!f.delete(v))return;let g=d.get(v);if(!g)return;let S={dx:g.dx,dy:g.dy,x:g.x,y:g.y,pointerId:v,time:g.time};r.onDragMove?.(S)},b=()=>{this._dragRaf=0;for(let v of f){let g=d.get(v);if(!g)continue;let S={dx:g.dx,dy:g.dy,x:g.x,y:g.y,pointerId:v,time:g.time};r.onDragMove?.(S)}f.clear()},k=(v,g,S,O)=>{let $={pointerId:v,startX:g,startY:S,x:g,y:S,dx:0,dy:0,time:O.timeStamp};d.set(v,$),m();let I={x:g,y:S,event:O,pointerId:v,time:O.timeStamp};r.onDragStart?.(I)},A=(v,g,S,O)=>{let $=d.get(v);$&&($.x=g,$.y=S,$.dx=g-$.startX,$.dy=S-$.startY,$.time=O,f.add(v),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(b)))},E=(v,g,S,O,$)=>{let I=d.get(v);if(!I)return;x(v),d.delete(v),f.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let R=S??I.x,D=O??I.y,L=$??I.time;m();let q={dx:R-I.startX,dy:D-I.startY,x:R,y:D,cancelled:g,pointerId:v,time:L};r.onDragEnd?.(q)},P=null,u=()=>{P?.(),P=null},p=(v,g,S)=>{let O=d.get(v);return!!(O&&r.dragYields?.({dx:g-O.startX,dy:S-O.startY}))},h=(v=>{let g=v;if(d.has(g.pointerId)){if(p(g.pointerId,g.clientX,g.clientY)){E(g.pointerId,!0),d.size===0&&u();return}A(g.pointerId,g.clientX,g.clientY,g.timeStamp)}}),y=(v=>{let g=v;d.has(g.pointerId)&&(i&&this.hasPointerCapture(g.pointerId)&&this.releasePointerCapture(g.pointerId),E(g.pointerId,v.type==="pointercancel",g.clientX,g.clientY,g.timeStamp),d.size===0&&u())}),w=(v=>{let g=v;!n&&d.size>0||d.has(g.pointerId)||t&&!this[t]||o&&g.pointerType==="touch"||g.pointerType==="mouse"&&(!s||g.button!==0)||c(v)&&(v.preventDefault(),i?this.setPointerCapture(g.pointerId):P||(document.addEventListener("pointermove",h),document.addEventListener("pointerup",y),document.addEventListener("pointercancel",y),P=()=>{document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",y),document.removeEventListener("pointercancel",y)}),k(g.pointerId,g.clientX,g.clientY,v))});if(this.addEventListener("pointerdown",w),this.$own(()=>this.removeEventListener("pointerdown",w)),i&&(this.addEventListener("pointermove",h),this.addEventListener("pointerup",y),this.addEventListener("pointercancel",y),this.$own(()=>{this.removeEventListener("pointermove",h),this.removeEventListener("pointerup",y),this.removeEventListener("pointercancel",y)})),o){let g=($=>{let I=$;d.size||I.touches.length!==1||t&&!this[t]||c($)&&k(-1,I.touches[0].clientX,I.touches[0].clientY,$)}),S=($=>{let I=$;if(!d.has(-1))return;let{clientX:R,clientY:D}=I.touches[0];if(p(-1,R,D)){E(-1,!0);return}I.preventDefault(),A(-1,R,D,$.timeStamp)}),O=($=>{let I=$;if(!d.has(-1))return;let R=I.changedTouches[0];R&&A(-1,R.clientX,R.clientY,$.timeStamp),E(-1,$.type==="touchcancel")});this.addEventListener("touchstart",g,{passive:!0}),this.addEventListener("touchmove",S,{passive:!1}),this.addEventListener("touchend",O),this.addEventListener("touchcancel",O),this.$own(()=>{this.removeEventListener("touchstart",g),this.removeEventListener("touchmove",S),this.removeEventListener("touchend",O),this.removeEventListener("touchcancel",O)})}this.$own(()=>{u(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,d.clear(),f.clear(),this._drag=null})}});var qr=T({mixins:[_i({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:l.string(),vertical:l.boolean(),resizable:!1,key:l.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:l.number({sync:"local",scope:"key"}),nextSize:l.number({sync:"local",scope:"key"}),_prevElem:l.object({reactive:!1,defaultValue:null}),_nextElem:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,i){let o=Math.max(e,t||0);return i?Math.min(o,i):o},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i||!this._prevElem||!this._nextElem)return;let o=this.vertical?e:t,s=(this.vertical?i.prevW:i.prevH)+(this.vertical?i.nextW:i.nextH),n=this._clamp((this.vertical?i.prevW:i.prevH)+o,this.minPrev,this.maxPrev),r=s-n;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),n=s-r),!(n<=0||r<=0)&&(this._prevElem.style.flexBasis=`${n}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var Ur=T({tag:"lc-draggable",style:!0,props:{"dragged-id":l.string(),handle:"",target:l.string(),onDragged:l.function(),_lastDownTarget:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(i=>this.handleDragStart(i)),t=(i=>this.handleDragEnd(i));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let i=(o=>{this._lastDownTarget=o.target});this.addEventListener("mousedown",i,!0),this.$own(()=>this.removeEventListener("mousedown",i,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Hr=T({tag:"lc-droparea",style:!0,props:{_dropIndex:l.number({reactive:!1,defaultValue:-1}),onDropped:l.function(),"droparea-id":l.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),i=this.handleDragEnter.bind(this),o=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",i),this.addEventListener("dragleave",o),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",i),this.removeEventListener("dragleave",o)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),i=this["droparea-id"],o={draggedId:t,targetId:i,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(o),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),i=this.direction==="horizontal",o=t.length;for(let c=0;c<t.length;c++){let d=t[c].getBoundingClientRect();if(i){let f=d.left+d.width/2;if(e<f){o=c;break}}else{let f=d.top+d.height/2;if(e<f){o=c;break}}}this._dropIndex=o;let s=this.getBoundingClientRect(),n;if(t.length===0)n=4;else if(o<t.length){let c=t[o].getBoundingClientRect();n=i?c.left-s.left:c.top-s.top}else{let d=t[t.length-1].getBoundingClientRect();n=i?d.right-s.left:d.bottom-s.top}let r=i?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${n}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Wr=T({tag:"lc-flex",style:!0,props:{direction:l.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:l.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:l.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:l.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:l.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var zo=/^[a-z][a-z0-9-]*$/,lp=/stroke-width="[\d.]+"/g;var cp=({body:e,width:t,height:i},{solid:o=!1,bold:s=!1}={})=>{let n=e.replaceAll("currentColor","#000"),r=o?n.replaceAll('fill="none"','fill="#000"'):n,c=s?r.replace(lp,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${i}">${c}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},dp=({body:e})=>e.includes('fill="none"'),pp=({body:e})=>/stroke-width="[\d.]+"/.test(e),Kr=(e,t,{solid:i=!1,bold:o=!1}={})=>{if(!zo.test(e)||i&&!dp(t)||o&&!pp(t))return"";let s=`:where(.lc-icon,lc-icon)[name="${e}"]${i?"[solid]":""}${o?"[bold]":""}`,n=cp(t,{solid:i,bold:o});return i||o?`${s}{--lc-icon-mask:url("${n}")}`:`${s}{--lc-icon-mask:url("${n}");--lc-icon-paint:currentColor}`};var Yr=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Lo=e=>typeof e=="string"&&zo.test(e),Gr=new Map,Vo=new Set,Xr=new Set,Ct=null,Si="",Qr=()=>{let e=globalThis.document;return Ct||!e||typeof CSSStyleSheet>"u"||(Ct=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,Ct]),Ct};var up=e=>{if(Xr.has(e))return;let t=Qr();t&&(Xr.add(e),Si+=`${Yr(e)}
`,t.replaceSync(Si))},mp=e=>{let t=Gr.get(e);return t||Gr.set(e,t=Qe.load?Qe.load(e):Promise.resolve(null)),t},Fo=new Set,fp=(e,t)=>{let i=globalThis.document;if(Fo.has(t)||!i||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let o=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Fo.has(t)||Qe.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Fo.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});i.readyState==="complete"?o():globalThis.addEventListener("load",o,{once:!0})},Jr=(e,t)=>t?`${e}[${t}]`:e,Zr=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],hp=async(e,t,i)=>{let o=await mp(e),s=Qr();if(!o||!s)return;let n="";for(let r of Zr(t,i)){let c=Jr(e,r);if(Vo.has(c))continue;Vo.add(c);let d=Kr(e,o,{solid:r==="solid",bold:r==="bold"});d&&(n+=`${d}
`)}n&&(Si+=n,s.replaceSync(Si))},ea=T({tag:"lc-icon",style:!0,props:{name:l.string(),solid:l.boolean(),bold:l.boolean(),size:l.string(),color:l.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,i=!1){if(Lo(e)&&!Qe.load&&fp(this,e),!(!Lo(e)||!Qe.load||Zr(t,i).every(o=>Vo.has(Jr(e,o)))))return sn(hp(e,t,i),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},o=>console.error(`Error drawing icon: ${e}`,o))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&up(this.size)},render(){return this.name&&!Lo(this.name)?this.name:null}});var ta=T({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:l.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:l.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:l.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:l.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:l.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:l.string(),heading:l.string(),ariaLabel:l.string()},_click(e){if(!this.href)return;let t=e.composedPath(),i=this.querySelector(":scope > a[part~=lc-card-link]"),o=i?t.indexOf(i):-1;if(t.slice(0,o===-1?t.length:o).some(n=>n instanceof Element&&n.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();Ee.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:j}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:j}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${Ee.href(this.href)} aria-label=${this.ariaLabel||j} @click=${t=>this._click(t)}>${e}</a>`:e}});var gp=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,le=e=>{let t=String(e??"").trim().match(gp);if(!t)return{hex:"",alpha:null};let i=t[1].toLowerCase();i.length<=4&&(i=[...i].map(s=>s+s).join(""));let o=i.length===8?Math.round(parseInt(i.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${i.slice(0,6)}`,alpha:o}},rt=(e,t,i)=>{let{hex:o}=le(e);if(!o)return"";if(!i||t===null||t>=1)return o;let s=Math.max(0,Math.min(1,t));return`${o}${Math.round(s*255).toString(16).padStart(2,"0")}`},ia=(e,t)=>{let i=le(e),o=le(t);return i.hex!==""&&i.hex===o.hex&&(i.alpha??1)===(o.alpha??1)};var oa=T({mixins:[fe],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:l.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=le(this.value);this._commit(rt(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=le(this._draft);if(!t.hex)return;let{alpha:i}=le(this.value);this._commit(rt(t.hex,t.alpha??i,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=le(this._draft);if(t.hex){let{alpha:i}=le(this.value);this._commit(rt(t.hex,t.alpha??i,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=le(this.value),i=Number(e.target.value);this._commit(rt(t||"#000000",i/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=le(e);this._commit(rt(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=le(this.value),i=Math.round((t??1)*100),o=this._draft||this.value,s=this._locked();return a`
      <div class="lc-color-picker-row">
        <span class="lc-color-picker-swatch" style="--lc-color-picker-value: ${e||"transparent"}; --lc-color-picker-opacity: ${t??1}">
          <input
            type="color"
            class="lc-color-picker-native"
            .value=${e||"#000000"}
            ?disabled=${s}
            aria-label=${G("lc-color-picker","pick")}
            @input=${this._onPicker}
            @change=${this._onPicker}
          />
        </span>
        <input
          type="text"
          class="lc-color-picker-hex"
          id=${this.getInputId()}
          name=${this.name||j}
          .value=${o}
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
              ?disabled=${s}
              aria-label=${G("lc-color-picker","opacity")}
              @input=${this._onAlpha}
              @change=${this._onAlpha}
            />
            <span class="lc-color-picker-percent">${i}%</span>
          `:j}
        ${this.allowClear&&this.value?a`<button type="button" class="lc-color-picker-clear" aria-label=${G("lc-color-picker","clear")} ?disabled=${s} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:j}
      </div>
      ${this.swatches.length?a`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${G("lc-color-picker","swatches")}>
            ${this.swatches.map(n=>a`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${ia(n,this.value)?"true":"false"}
                aria-label=${n}
                style="--lc-color-picker-value: ${le(n).hex||"transparent"}; --lc-color-picker-opacity: ${le(n).alpha??1}"
                ?disabled=${s}
                @click=${()=>this._pickSwatch(n)}
              ></button>
            `)}
          </div>
        `:j}
    `}});var Ci=({events:e="click",capture:t=!0,defer:i=!0}={})=>ne({connected(){let o=Array.isArray(e)?e:[e],s=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},n=()=>{if(!(typeof document>"u"))for(let r of o)document.addEventListener(r,s,{capture:t}),this.$own(()=>document.removeEventListener(r,s,{capture:t}))};if(i){let r=setTimeout(n,0);this.$own(()=>clearTimeout(r))}else n()}});var bp=0,sa=!1,vp=e=>{if(e.key!=="Escape")return;let t=ce.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},na=()=>{document.body.style.overflow=ce.stack.value.some(e=>e.lockScroll)?"hidden":""},ce={stack:Te([]),open(e,{dismiss:t,dismissible:i=!0,lockScroll:o=!1,restoreFocus:s=!0}={}){sa||(document.addEventListener("keydown",vp,!0),sa=!0);let n=document.activeElement,r=s&&n instanceof HTMLElement?n:null,c=`ov${bp+=1}`;return ce.stack.value=[...ce.stack.value,{id:c,host:e,dismiss:t,dismissible:i,lockScroll:o,opener:r}],na(),c},close(e){let t=ce.stack.value.find(i=>i.id===e);t&&(ce.stack.value=ce.stack.value.filter(i=>i.id!==e),na(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&ce.stack.value.at(-1)?.id===e},closeTop(){ce.close(ce.stack.value.at(-1)?.id??null)}};var Mi=({prop:e="open",lockScroll:t=!1,restoreFocus:i=!0,dismissible:o}={})=>ne({props:{_overlayId:l.string({attribute:!1,defaultValue:null})},updated({changedProps:s}){if(!s.has(e))return;let n=this;this[e]&&!this._overlayId?this._overlayId=ce.open(this,{lockScroll:t,restoreFocus:i,dismissible:o??typeof n.onEscape=="function",dismiss:()=>n.onEscape?.()}):!this[e]&&this._overlayId&&(ce.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(ce.close(this._overlayId),this._overlayId=null)}});var yp=["top","bottom","left","right"],Ti=(e,t="center")=>{let[i,o]=String(e??"").split("-"),s=yp.includes(i)?i:"bottom";return{side:s,align:o==="left"||o==="top"||o==="start"?"start":o==="right"||o==="bottom"||o==="end"?"end":s==="left"||s==="right"?"center":t}},ra=(e,t,i,o)=>{let s=e+t>i?i-t-o:e;return s<o?o:s},Ei=({trigger:e,floating:t,side:i,align:o,offset:s=0,viewport:n,gutter:r=8})=>{let c=(m,x,b)=>o==="center"?m+x/2-b/2:o==="end"?m+x-b:m,d=0,f=0;return i==="top"||i==="bottom"?(d=i==="bottom"?e.bottom+s:e.top-t.height-s,f=c(e.left,e.width,t.width)):(f=i==="right"?e.right+s:e.left-t.width-s,d=c(e.top,e.height,t.height)),{left:ra(f,t.width,n.width,r),top:ra(d,t.height,n.height,r)}};var Ii=ne({mixins:[Ci(),Mi()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:l.object({reactive:!1,defaultValue:null}),_reposition:l.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:i}=Ti(this.position,"start"),{top:o,left:s}=Ei({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:i,offset:this.offset,viewport:{width:Fe.width,height:Fe.height}});this.style.top=`${o}px`,this.style.left=`${s}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=Fe.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var Pi=(e,t,i,{wrap:o=!1,orientation:s="vertical",homeEnd:n=!1}={})=>{if(i<=0)return null;if(n&&e==="Home")return t===0?null:0;if(n&&e==="End")return t===i-1?null:i-1;let r=s!=="horizontal",c=s!=="vertical",d=r&&e==="ArrowDown"||c&&e==="ArrowRight";if(!d&&!(r&&e==="ArrowUp"||c&&e==="ArrowLeft"))return null;if(t<0)return d?0:o?i-1:0;let m=d?1:-1,x=o?(t+m+i)%i:Math.min(i-1,Math.max(0,t+m));return x===t?null:x};var aa=T({mixins:[Ii],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:l.array(),content:l.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(s=>this._handleMenuClick(s)),t=(s=>this._handleKeydown(s)),i=()=>document.addEventListener("keydown",t,!0),o=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",i),this.addEventListener("popover-close",o),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",i),this.removeEventListener("popover-close",o),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let i=document.activeElement,o=i instanceof HTMLElement?t.indexOf(i):-1,s=Pi(e.key,o,t.length,{wrap:!0});s!==null&&t[s].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let i=e.target.closest("a, button");i&&!i.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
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
    `}});var la={sm:22,md:30,lg:40},ca=T({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:l.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${la[this.size]||la.md}></lc-icon></div>`:j}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:j}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:j}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var da=T({tag:"lc-join",props:{orientation:l.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var pa=T({tag:"lc-label",props:{for:l.string(),text:l.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var Ai=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Bo=(e,t)=>{let i=e;for(let o of Ai(t)){if(i==null||typeof i!="object")return;i=i[o]}return i},ua=(e,t,i)=>{let o=Ai(t);if(!o.length)return e;let s=e;for(let n=0;n<o.length-1;n++){let r=o[n],c=s[r];(c==null||typeof c!="object")&&(s[r]=typeof o[n+1]=="number"?[]:{}),s=s[r]}return s[o[o.length-1]]=i,e};var Di=e=>Ai(e).join("."),at=new Map,ma={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},J=(e,t)=>{at.set(e,t)},fa=e=>at.get(e);var ha=e=>{let t=new Set,i=o=>{let s=o.cmsType||o.type,n=ma[s]??(at.has(s)?[]:ma.text);for(let r of n)t.add(r);if(o.type==="object")for(let r of o.fields||[])i(r);if(o.type==="array"){o.itemField&&i(o.itemField);for(let r of o.itemFields||[])i(r)}};for(let o of e)i(o);return t},Ri=(e,t,i=()=>{},o=a)=>(at.get(e.cmsType||e.type)||at.get("text"))(e,t,i,o),ge=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let i=e.target;return i?.type==="checkbox"?!!i.checked:i?.value},qo=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],xp=(e,t="")=>((i,o,s,n)=>n`
    <lc-input
      @input=${r=>s(ge(r))}
      @change=${r=>s(ge(r))}
      type=${e}
      name=${i.name}
      label=${i.label}
      value=${o??""}
      ?required=${i.required}
      ?disabled=${i.disabled}
      ?readonly=${i.readonly}
      placeholder=${i.placeholder||t}
      prefix=${i.prefix||""}
      inputmode=${i.inputmode||j}
      autocomplete=${i.autocomplete||j}
      autocapitalize=${i.autocapitalize||j}
      .min=${i.min??null}
      .max=${i.max??null}
      .step=${i.step??(e==="number"?"any":null)}
    ></lc-input>
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])J(e,xp(e,t));J("color",(e,t,i,o)=>o`
  <lc-color-picker
    @input=${s=>i(ge(s))}
    @change=${s=>i(ge(s))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${qo(e.options).map(s=>String(s.value))}
  ></lc-color-picker>
`);J("week-hours",(e,t,i,o)=>o`
  <lc-week-hours
    @change=${s=>i(ge(s))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);J("textarea",(e,t,i,o)=>o`
  <lc-textarea
    @input=${s=>i(ge(s))}
    @change=${s=>i(ge(s))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);J("select",(e,t,i,o)=>o`
  <lc-select
    @change=${s=>i(ge(s))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${qo(e.options)}
  ></lc-select>
`);J("multi-select",(e,t,i,o)=>o`
  <lc-select
    @change=${s=>i(ge(s))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${qo(e.options)}
  ></lc-select>
`);var ga=((e,t,i,o)=>o`
  <lc-checkbox
    @change=${s=>i(ge(s))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);J("checkbox",ga);J("switch",ga);J("file",(e,t,i,o)=>o`
  <lc-file-upload
    @change=${s=>i(s.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);J("files",(e,t,i,o)=>o`
  <lc-file-upload
    @change=${s=>i(s.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    multiple
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${Array.isArray(t)?t:t==null?[]:[t]}
  ></lc-file-upload>
`);J("json",(e,t,i,o)=>o`
  <lc-textarea
    @input=${s=>i(ge(s))}
    @change=${s=>i(ge(s))}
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
`);var No=(e,t,i,o,s)=>{let n=e.errors??{},r=n[Di(t.name)],c={...t,errors:n};return r?s`
    <div class="form-field has-error">
      ${Ri(c,i,o,s)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:Ri(c,i,o,s)};J("object",(e,t,i,o)=>{let s=(e.fields||[]).map(n=>No(e,{...n,name:`${e.name}.${n.name}`},Bo(t,n.name),r=>i({...t&&typeof t=="object"?t:{},[n.name]:r}),o));return e.collapsible?o`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${s}</div>
      </lc-accordion>
    `:o`
    <fieldset class="lc-form-group">
      ${e.label?o`<legend>${e.label}</legend>`:""}
      ${s}
    </fieldset>
  `});J("array",(e,t,i,o)=>{let s=Array.isArray(t)?t:[],n=e.itemFields||[],r=!n.length&&e.itemField?e.itemField:null,c=()=>r?r.defaultValue??null:Object.fromEntries(n.map(b=>[b.name,b.defaultValue??null])),d=(b,k)=>i(s.map((A,E)=>E===b?k:A)),f=(b,k)=>{let A=b+k;if(A<0||A>=s.length)return;let E=[...s];[E[b],E[A]]=[E[A],E[b]],i(E)},m=e.max!=null&&s.length>=Number(e.max),x=e.emptyLabel??G("lc-field","nothingYet");return o`
    <fieldset class="lc-form-list">
      ${e.label?o`<legend>${e.label}</legend>`:""}
      ${s.length===0&&x?o`<p class="lc-form-list-empty">${x}</p>`:""}
      ${s.map((b,k)=>o`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?No(e,{...r,name:`${e.name}[${k}]`,label:r.label||""},b,A=>i(s.map((E,P)=>P===k?A:E)),o):n.map(A=>No(e,{...A,name:`${e.name}[${k}].${A.name}`},Bo(b,A.name),E=>d(k,{...b&&typeof b=="object"?b:{},[A.name]:E}),o))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${k===0}
              @click=${()=>f(k,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${k===s.length-1}
              @click=${()=>f(k,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>i(s.filter((A,E)=>E!==k))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${m||e.disabled}
          @click=${()=>i([...s,c()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(b=>o`
          <lc-button size="sm" ghost icon=${b.icon||j} title=${b.title||b.label}
            ?disabled=${e.disabled}
            @click=${()=>b.onClick?.(s)}>${b.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var wp=new Set(at.keys()),ba=e=>wp.has(e.cmsType||e.type);var ya=null,xa=e=>{ya=e},va=new Map,wa=e=>{let t=ya,i=globalThis.customElements;if(t===null||i===void 0)return null;let o=e.filter(s=>i.get(s)===void 0);return o.length===0?null:Promise.all(o.map(s=>{let n=va.get(s);if(n!==void 0)return n;let r=t(s);return va.set(s,r),r})).then(()=>{})};var Uo="lc-form",$a="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",Mt=(e,t,i)=>{t.includes(".")||t.includes("[")?ua(e,t,i):e[t]=i},ji=e=>String(e).padStart(2,"0"),$p=/^\d{4}-\d{2}-\d{2}$/,kp=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,ka=(e,t=!1)=>{if(typeof e=="string"){if($p.test(e))return t?`${e}T00:00`:e;if(kp.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let i=new Date(e);if(Number.isNaN(i.getTime()))return e;let o=`${i.getFullYear()}-${ji(i.getMonth()+1)}-${ji(i.getDate())}`;return t?`${o}T${ji(i.getHours())}:${ji(i.getMinutes())}`:o},_a=T({tag:"lc-form",style:!0,props:{fields:l.array({defaultValue:[]}),data:l.object({defaultValue:{}}),loading:!1,typeHandlers:l.object({attribute:!1,defaultValue:{}}),errors:l.object({defaultValue:{}}),layout:l.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:l.object({attribute:!1,defaultValue:()=>({})}),_loads:l.object({reactive:!1,defaultValue:()=>new Map}),_refusing:l.boolean({reactive:!1,defaultValue:!1}),_pendingControls:l.boolean({reactive:!1,defaultValue:!1}),_controlLoad:l.number({reactive:!1,defaultValue:0})},events:{"field-change":l.object({name:l.string(),value:l.any(),values:l.object()}),"form-invalid":l.object({errors:l.object()}),"form-submit":l.object()},connected(){for(let i of this.fields||[])i.loadOptions&&this.loadFieldOptions(i);let e=i=>this._onControlEdit(i),t=i=>this._onControlInvalid(i);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=wa([...ha(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;if(!i)return;let o=this.getFieldConfig(i);o.name&&(this.errors={...this.errors,[i]:t.validationMessage||G(Uo,"required",{label:o.label||i})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let i of this.visibleFields()){if(!i.required)continue;let o=e[i.name];(o==null||o===""||Array.isArray(o)&&o.length===0)&&(t[i.name]=G(Uo,"required",{label:i.label||i.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${$a}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:i}=e;if(!i)return!0;let o=t??this.data;return typeof i=="function"?!!i(o):!!o[i]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let i=t.dependsOn;!i||!(Array.isArray(i)?i:[i]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let i=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:i,error:""}};try{let o=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:o||[],error:""}}}catch(o){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:o instanceof Error?o.message:G(Uo,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let i=this._options[e.name],o=i?.options??[],s=Array.isArray(t)?t:t===""||t==null?[]:[t],n=new Set(o.map(c=>typeof c=="object"?c.value:c)),r=s.filter(c=>!n.has(c)).map(c=>({value:c,label:String(c)}));return{...e,options:[...o,...r],disabled:e.disabled||!!i?.loading,...i?.error?{help:i.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},i=new Set(this.visibleFields().map(o=>o.name));for(let o of this.fields||[])i.has(o.name)&&(o.cmsType||o.type==="object"||o.type==="array"||this.typeHandlers[o.type]?.render)&&this.data[o.name]!==void 0&&(t[o.name]=this.data[o.name]);return e.forEach(o=>{let s=o.closest($a);if(s&&s!==o)return;let n=o.getAttribute("name")||o.name;if(!n||!i.has(n))return;let r=o.tagName.toLowerCase(),c=this.getFieldConfig(n);if(r==="lc-checkbox"||r==="lc-switch"||o.type==="checkbox"){Mt(t,n,o.checked===!0);return}if(o.type==="number"||o.getAttribute("type")==="number"){let m=o.value;Mt(t,n,m!==""&&m!==null&&m!==void 0?parseFloat(String(m)):null);return}if(r==="lc-file-upload"){Mt(t,n,o.value??(c.type==="files"?[]:null));return}if(o.multiple||o.hasAttribute("multiple")||c.type==="multi-select"){let m=o.value;Mt(t,n,Array.isArray(m)?m:m&&m!==""?[m]:[]);return}let f=o.value;Mt(t,n,f===""||f===void 0?null:f)}),t},serialize(e){let t={...e};for(let i of this.fields||[]){let o=t[i.name];if(o!=null&&!(i.type==="file"||i.type==="files")){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].serialize?.(o,i)??o;continue}switch(i.type){case"json":if(typeof o=="string")try{t[i.name]=JSON.parse(o)}catch{}break;case"textarea":if(i.name.includes("json")||typeof i.defaultValue=="object")try{t[i.name]=JSON.parse(o)}catch{}break;case"number":typeof o=="string"&&(t[i.name]=o===""?null:parseFloat(o)||0);break;case"switch":case"checkbox":typeof o=="string"&&(t[i.name]=o==="true"||o==="1");break}}}return t},deserialize(e){let t={...e};for(let i of this.fields||[]){let o=t[i.name];if(o!==void 0){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].deserialize?.(o,i)??o;continue}switch(i.type){case"json":typeof o!="string"&&(t[i.name]=JSON.stringify(o,null,2));break;case"textarea":(Array.isArray(o)||typeof o=="object"&&o!==null)&&(t[i.name]=JSON.stringify(o,null,2));break;case"date":o&&(t[i.name]=ka(o));break;case"datetime-local":o&&(t[i.name]=ka(o,!0));break}}}return t},_onControlEdit(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;!i||!this.getFieldConfig(i).name||queueMicrotask(()=>this._announceEdit(i))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let i=this.collectFormData(),o=this.serialize(i);this.$emit("form-submit",o)},renderField(e,t){let i=this.typeHandlers[e.type]?.render;if(i)return i(e,t,n=>this._fieldChanged(e,n));let s=e.type==="object"||e.type==="array"||!!(e.cmsType&&fa(e.cmsType))?n=>this._fieldChanged(e,n):()=>queueMicrotask(()=>this._announceEdit(e.name));return Ri(e,t,s,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([i,o])=>[Di(i),String(o)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(i=>{let o=e[i.name],s={...this._withOptions(i,o),errors:t},n=t[Di(s.name)],r=s.help||s.description;return a`
            <div class="form-field ${s.class||""} ${n?"has-error":""}">
              ${s.label&&!ba(s)?a`<lc-label text=${s.label} ?required=${s.required}></lc-label>`:""}
              ${this.renderField(s,o)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${n?a`<span class="form-error" role="alert">${n}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var Sa=T({mixins:[fe],tag:"lc-input",props:{type:l.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:l.string(),min:l.any({defaultValue:null}),max:l.any({defaultValue:null}),step:l.any({defaultValue:null}),prefix:"",ariaLabel:l.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
        id=${e}
        name=${this.name||this.id||j}
        class="input"
        type=${this.type}
        aria-label=${this.label?j:this.ariaLabel||j}
        inputmode=${this.inputmode||j}
        autocomplete=${this.autocomplete||j}
        autocapitalize=${this.autocapitalize||j}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        min=${this.min??j}
        max=${this.max??j}
        step=${this.step??j}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      />`;return a`
      ${this.label?a`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      ${this.prefix?a`<span class="input-affixed" style=${`--lc-input-prefix-chars:${[...this.prefix].length}`}><span class="input-prefix" aria-hidden="true">${this.prefix}</span>${t}</span>`:t}
    `}});var Ca=T({tag:"lc-media-card",style:!0,props:{src:l.string(),alt:l.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:l.boolean({attribute:!1})},events:{close:l.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(i=>i.nodeType===Node.ELEMENT_NODE||(i.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
      <div part="lc-media-card-media" class="media" style="aspect-ratio:${this.aspect}">
        ${this.src?a`<img part="lc-media-card-image" src=${this.src} alt=${this.alt||""} loading="lazy" />`:j}
        ${this.scrim?a`<div part="lc-media-card-scrim" class="scrim"></div>`:j}
        <div part="lc-media-card-top" class="top"><slot name="top"></slot></div>
        ${this.closable?a`<button
              type="button"
              part="lc-media-card-close"
              class="close"
              aria-label=${G("lc-media-card","close",{label:this.alt})}
              @click=${this._close}
            ><lc-icon name="x" size="xs"></lc-icon></button>`:j}
        <div part="lc-media-card-bottom" class="bottom"><slot name="bottom"></slot></div>
      </div>
      <div part="lc-media-card-body" class="body" ?hidden=${!this._hasBody}><slot @slotchange=${e=>this._onBodyChange(e)}></slot></div>
    `}});var Ma=T({mixins:[Mi({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:l.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:l.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:l.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let i=e.getBoundingClientRect();i.top<=t.clientY&&t.clientY<=i.top+i.height&&i.left<=t.clientX&&t.clientX<=i.left+i.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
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
    `}});var _p=350,Sp=45,Ta=T({mixins:[fe],tag:"lc-number-input",props:{_holdTimer:l.object({reactive:!1,defaultValue:null}),value:l.number({defaultValue:null}),min:l.number({defaultValue:null}),max:l.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,i=()=>{t+=1;let o=t<8?1:t<16?4:10;this.nudge(e*this.step*o),this._holdTimer=setTimeout(i,Math.max(Sp,200-t*12))};this._holdTimer=setTimeout(i,_p)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let i=t;this.min!==null&&(i=Math.max(this.min,i)),this.max!==null&&(i=Math.min(this.max,i)),i=Number(i.toFixed(10)),i!==this.value&&(this.value=i,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,i=this.max!==null&&e>=this.max;return a`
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
                  min=${this.min===null?j:this.min}
                  max=${this.max===null?j:this.max}
                  @keydown=${o=>{o.key==="Enter"&&o.target.blur()}}
                  @change=${o=>this._commitEdit(o.target.value)}
                  @blur=${o=>this._commitEdit(o.target.value)}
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
    `},render(){let e=this.name?a`<input type="hidden" name=${this.name} .value=${this.value==null?"":String(this.value)} />`:j;return this.stepper?a`${this._renderStepper()}${e}`:a`
      <div class="number-input-wrapper">
        <input
          type="number"
          class="number-input"
          .value=${this.value==null?"":String(this.value)}
          placeholder=${this.placeholder}
          step=${this.step}
          min=${this.min===null?j:this.min}
          max=${this.max===null?j:this.max}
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
    `}});var Ea=T({mixins:[Ii],tag:"lc-popover",style:!0,props:{arrow:!0}});var Ia=T({tag:"lc-progress-bar",props:{value:0,max:100,variant:l.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
    `}});var Pa=T({tag:"lc-segmented",props:{options:l.array({defaultValue:[]}),value:"",values:l.array({defaultValue:[]}),multiple:!1,disabled:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:l.object({value:l.string(),values:l.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let i=this._options().map(s=>s.value),o=[...i.filter(s=>t.has(s)),...[...t].filter(s=>!i.includes(s))];this.values=o,this.$emit("change",{value:e,values:o})},render(){let e=this._options(),t=this.multiple;return a`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||j} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(i=>{let o=this._isOn(i.value);return a`
          <button
            type="button"
            role=${t?j:"radio"}
            aria-checked=${t?j:o?"true":"false"}
            aria-pressed=${t?o?"true":"false":j}
            class="segmented-option${o?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(i.value)}
            aria-label=${i.icon?String(i.label??i.value):j}
            title=${i.icon?String(i.label??i.value):j}
          >${i.icon?a`<lc-icon name=${i.icon} size="14"></lc-icon>`:i.label??i.value}${i.count?a`<span class="segmented-count">${i.count}</span>`:j}</button>`})}
      </div>`}});var Aa=T({tag:"lc-sidebar-section",style:!0,props:{label:"",count:l.number({defaultValue:null}),collapsed:!1,fill:!1,static:l.boolean(),icon:"",size:l.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:l.object({collapsed:l.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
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
    `}});var Ra=T({mixins:[fe],tag:"lc-slider",props:{_dragging:l.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),i=this.value.toString();t&&t.value!==i&&(t.value=i)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,i=this.value+e*this.step,o=Math.min(this.max,Math.max(this.min,Number(i.toFixed(t))));o!==this.value&&(this.value=o,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,i){let o=e<0?this.value<=this.min:this.value>=this.max;return a`
      <button
        type="button"
        class="slider-step"
        aria-label=${t}
        ?disabled=${this.disabled||o}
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
      </div>`:e}});var Da=T({mixins:[_i({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:l.string(),maxSize:l.string(),minSecondary:"50px",primarySize:l.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:l.string(),resizable:!1,_primaryPanel:l.object({reactive:!1,defaultValue:null}),_secondaryPanel:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let i=this._parseSize(e);return i?i.unit==="px"?i.value:i.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i)return;let o=this.direction==="horizontal"?e:t,s=i.primaryPx+o,n=this._toPixels(this.minSize,i.containerSize),r=this._toPixels(this.maxSize,i.containerSize);n!==null&&(s=Math.max(n,s)),r!==null&&(s=Math.min(r,s)),s=Math.min(s,i.containerSize-(this._toPixels(this.minSecondary,i.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${s}px`,this._secondaryPanel.style.flexBasis=`${i.containerSize-s}px`),this.primarySize=`${s}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var ja=["aria-label","aria-labelledby","aria-describedby"],Oa=T({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:l.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:ja}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of ja){let i=this.getAttribute(t);i===null?e.removeAttribute(t):e.setAttribute(t,i)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
    `}});var za=T({tag:"lc-tag",props:{variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:l.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
    `}});var La=T({mixins:[fe,Ci()],tag:"lc-select",style:!0,props:{options:l.array({defaultValue:[]}),multiple:l.boolean(),searchable:l.boolean(),max:0,open:l.boolean({attribute:!1}),search:l.string({attribute:!1,defaultValue:""}),highlightIndex:l.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(i=>{let o=this._optionOf(i);return o?this._getLabel(o):i}).join(", ");if(!this.value)return"";let e=this.options.find(i=>this._getValue(i)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],i=[];for(let o of this.options){let s=this._getLabel(o).toLowerCase();s.startsWith(e)||s.split(/[\s(/-]+/).some(n=>n.startsWith(e))?t.push(o):s.includes(e)&&i.push(o)}return[...t,...i]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let i=Pi(e.key,this.highlightIndex,t.length);i!==null&&(this.highlightIndex=i)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let i=this.selected;if(!i.includes(t)&&this._full())return;this._commit(i.includes(t)?i.filter(o=>o!==t):[...i,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(i=>i.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):j},renderTags(){let{disabled:e,required:t,placeholder:i,label:o}=this,s=this.selectId,n=this.selected,r=this._full(),c=this._getFilteredOptions();return a`
      ${o?a`<div class="select-label-row"><lc-label for=${s} text=${o} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:n.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${d=>{d.target===d.currentTarget&&(d.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${n.map(d=>{let f=this._optionOf(d),m=this._getLeading(f);return a`<lc-tag closable size="sm" class="select-tag" data-value=${d} ?disabled=${e}
            @close=${x=>{x.stopPropagation(),this._remove(d)}}>${m?a`<span slot="icon" class="select-leading">${m}</span>`:""}${f?this._getLabel(f):d}</lc-tag>`})}
        ${r?"":a`<input
          type="text"
          id=${s}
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
            ${c.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:c.map((d,f)=>{let m=this._getLeading(d);return a`<div
                  role="option"
                  data-value=${String(this._getValue(d))}
                  aria-selected=${this.isSelected(this._getValue(d))?"true":"false"}
                  class="select-option ${f===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(d))?"selected":""}"
                  @mousedown=${x=>{x.preventDefault(),this._selectOption(d)}}
                  @mouseenter=${()=>{this.highlightIndex=f}}
                >${m?a`<span class="select-leading">${m}</span>`:""}<span class="select-option-label">${this._getLabel(d)}</span>${this.isSelected(this._getValue(d))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:j}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:i,label:o}=this,s=this.selectId,n=this._getFilteredOptions(),r=this.open?this.search:this._getSelectedLabel();return a`
      ${o?a`<lc-label for=${s} text=${o} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${s}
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
        `:j}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:i,placeholder:o,name:s,label:n,options:r}=this,c=this.selectId;return a`
        ${n?a`<lc-label for=${c} text=${n} ?required=${i}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${c}
            name=${s||j}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${i}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${o&&!this.multiple&&!e&&!r.some(d=>String(this._getValue(d))==="")?a`<option value="" disabled selected hidden>
                  ${o}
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
    `}});var Fa=T({mixins:[fe],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:l.number({defaultValue:null}),minlength:l.number({defaultValue:null}),resize:l.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
      ${this.label?a`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      <textarea
        id=${e}
        class="textarea"
        name=${this.name}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        rows=${this.rows}
        maxlength=${this.maxlength??j}
        minlength=${this.minlength??j}
        autocomplete=${this.autocomplete||j}
        autocapitalize=${this.autocapitalize||j}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      ></textarea>
    `}});var Cp=["1/1","9/16","16/9","4/5","auto"],Va=T({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:l.string({defaultValue:"1/1",enum:Cp}),size:l.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:l.object({}),close:l.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:j;return a`
      <div part="lc-tile-media" class="media" style="--lc-tile-aspect: ${this.aspect==="auto"?"auto":this.aspect.replace("/"," / ")}">
        <slot name="media">${e}</slot>
        <slot name="badge">${this.badge&&!this.loading?a`<span part="lc-tile-badge" class="badge">${this.badge}</span>`:j}</slot>
        <div part="lc-tile-actions" class="actions">
          ${this.closable?a`<button
                type="button"
                part="lc-tile-close"
                class="close"
                aria-label=${G("lc-tile","close",{label:this.label||this.alt})}
                @click=${this._close}
              ><lc-icon name="x" size="xs"></lc-icon></button>`:j}
          <slot name="actions"></slot>
        </div>
      </div>
      <slot name="footer">
        ${this.label||this.meta?a`<div part="lc-tile-footer" class="footer">${this.label?a`<span part="lc-tile-label" class="label">${this.label}</span>`:j}${this.meta?a`<span part="lc-tile-meta" class="meta">${this.meta}</span>`:j}</div>`:j}
      </slot>
    `}});var Ba=T({tag:"lc-toolbar",style:!0,props:{size:l.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:l.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:l.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var Mp=6,Na=T({tag:"lc-tooltip",style:!0,props:{_parent:l.object({reactive:!1,defaultValue:null}),_showTimer:l.object({reactive:!1,defaultValue:null}),position:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:i}=Ti(this.position),{top:o,left:s}=Ei({trigger:e,floating:this.getBoundingClientRect(),side:t,align:i,offset:Mp,viewport:{width:Fe.width,height:Fe.height}});this.style.top=`${o}px`,this.style.left=`${s}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),i=()=>this.hide();for(let o of["mouseenter","focusin"])e.addEventListener(o,t);for(let o of["mouseleave","focusout"])e.addEventListener(o,i);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let o of["mouseenter","focusin"])e.removeEventListener(o,t);for(let o of["mouseleave","focusout"])e.removeEventListener(o,i);this._parent=null})}});var qa=(e,t,i=!1)=>t?i||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var Ua=T({tag:"lc-link",style:!0,props:{content:l.object(),external:l.boolean(),skipRoute:l.boolean(),hideLabel:l.boolean(),disabled:l.boolean(),name:l.string(),alt:l.string(),label:l.string(),type:l.string(),href:l.string(),rel:l.string(),related:l.string(),ref:l.string(),icon:l.string(),iconSize:"md",tooltip:l.string(),tooltipPosition:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:l.boolean(),activeMatch:l.string(),exact:l.boolean(),confirmation:l.string(),popovertarget:l.string(),popovertargetaction:l.string(),tabindex:l.string(),ariaLabel:l.string(),ariaPressed:l.string()},_isActive(){return qa(Ee.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(nn.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(Ee.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let i=this,o=this.popovertargetaction||"toggle";return o==="toggle"?t.toggle(i):o==="show"?t._open(i):o==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&Ee.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=Ee.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
      ${this.icon?a`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?a`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,i=this.tabindex!=null?"-1":j,o=this.ariaLabel||this.alt||this.label||j;if(t)return a`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${o}
          aria-pressed=${this.ariaPressed||j}
          aria-current=${this.active?"true":j}
          aria-disabled=${this.disabled?"true":"false"}
          ?disabled=${this.disabled}
          type=${this.type==="submit"||this.type==="reset"?this.type:"button"}
          tabindex=${i}
        >
          ${e}
        </button>
      `;let s=this._getHref();return a`
      <a
        part="lc-link-anchor"
        href=${this.disabled?j:s||"#"}
        target=${this.external?"_blank":j}
        rel=${this.rel||(this.external?"noopener":j)}
        related=${this.related}
        name=${this.name||this.label||this.alt}
        alt=${this.alt||this.label||this.name}
        aria-label=${o}
        aria-pressed=${this.ariaPressed||j}
        aria-current=${this.active?"page":j}
        aria-disabled=${this.disabled?"true":"false"}
        ?disabled=${this.disabled}
        tabindex=${i}
      >
        ${e}
      </a>
    `}});var Ha=T({tag:"lc-button",props:{variant:l.string(),primary:l.boolean(),secondary:l.boolean(),danger:l.boolean(),success:l.boolean(),ghost:l.boolean(),outline:l.boolean(),border:l.boolean(),flat:l.boolean(),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Wa=T({tag:"lc-editable",props:{isEditing:!1,value:l.string(),editingValue:l.string(),onSave:l.function(),size:l.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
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
            `}});var Ho=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),Tp=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},Ka=T({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(Tp)},_keydown(e){let t=this._items(),i=t.findIndex(n=>n===e.target);if(i===-1)return;let o=t[i],s=null;if(e.key==="ArrowDown")s=t[i+1]??null;else if(e.key==="ArrowUp")s=t[i-1]??null;else if(e.key==="Home")s=t[0];else if(e.key==="End")s=t[t.length-1];else if(e.key==="ArrowRight")o._hasChildren()&&!o.expanded?Ho(o)?.click():s=t[i+1]??null;else if(e.key==="ArrowLeft")o._hasChildren()&&o.expanded?Ho(o)?.click():s=o.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")Ho(o)?.click();else return;e.preventDefault(),s&&(o.setAttribute("tabindex","-1"),s.setAttribute("tabindex","0"),s.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var Ep=e=>/[^\x00-\x7F]/.test(e),Ya=T({tag:"lc-tree-item",props:{label:"",icon:"",expanded:l.boolean(),active:!1,modified:!1},events:{toggle:l.object(),select:l.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?Ep(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var Oi=(e,t=2)=>String(e).padStart(t,"0"),zi=(e,t)=>{let i=Math.floor(e/36e5),o=Math.floor(e%36e5/6e4),s=Math.floor(e%6e4/1e3);return`${Oi(i)}:${Oi(o)}:${Oi(s)}${t}${Oi(Math.floor(e%1e3),3)}`},Xa=e=>(e.words||[]).map(t=>t.text).join(" "),Qa=(e,t=0)=>(e||[]).map((i,o)=>`${o+1}
${zi(t+i.start,",")} --> ${zi(t+i.end,",")}
${Xa(i)}`).join(`

`)+`
`,Ja=(e,t=0)=>`WEBVTT

`+(e||[]).map(i=>`${zi(t+i.start,".")} --> ${zi(t+i.end,".")}
${Xa(i)}`).join(`

`)+`
`,Ip=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,Ga=(e,t,i,o)=>Number(e)*36e5+Number(t)*6e4+Number(i)*1e3+Number(String(o).padEnd(3,"0")),Za=e=>{let t=[],i=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let o of i){let s=o.split(`
`).map(c=>c.trim()).filter(Boolean);if(!s.length)continue;/^\d+$/.test(s[0])&&s.shift();let n=s[0]&&Ip.exec(s[0]);if(!n)continue;let r=s.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:Ga(n[1],n[2],n[3],n[4]),endMs:Ga(n[5],n[6],n[7],n[8]),text:r})}return t.sort((o,s)=>o.startMs-s.startMs)};var Pp=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],Ap=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],Wo=e=>{let t=Math.floor(e/6e4),i=Math.floor(e%6e4/1e3),o=Math.floor(e%1e3/100);return`${t}:${String(i).padStart(2,"0")}.${o}`},el=e=>(e.words||[]).map(t=>t.text).join(" "),tl=T({tag:"studio-captions-panel",style:!0,props:{clip:l.object(),slug:"",playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:l.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&C.setCaptionPages(t.id,e)},_patchPage(e,t){let i=this._pages().map((o,s)=>s===e?{...o,...t}:o);this._patchPages(i)},_patchWord(e,t,i){let o=this._pages()[e];if(!o)return;let s=o.words.map((c,d)=>{if(d!==t)return c;let f={...c,...i};return i.emph===null&&delete f.emph,f}),n=Math.min(...s.map(c=>c.start)),r=Math.max(...s.map(c=>c.end));this._patchPage(e,{words:s,start:Math.min(o.start,n),end:Math.max(o.end,r)})},_seekTo(e){C.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],i=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!i.length)return;let o=i.length===t.words.length?t.words.map((s,n)=>({...s,text:i[n]})):Eo(i,t.start,t.end);this._patchPage(e,{words:o})},_splitPage(e,t){let i=this._pages()[e];if(!i||t<=0||t>=i.words.length)return;let o=i.words.slice(0,t),s=i.words.slice(t),n=s[0].start,r=[...this._pages()];r.splice(e,1,{...i,words:o,end:n},{...i,words:s,start:n}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],i=this._localT();if(!t)return;let o=t.words.findIndex(s=>s.start>=i);this._splitPage(e,o)},_mergeWithNext(e){let t=this._pages(),i=t[e],o=t[e+1];if(!i||!o)return;let s={...i,words:[...i.words,...o.words],end:o.end},n=[...t];n.splice(e,2,s),this._patchPages(n)},_deletePage(e){this._patchPages(this._pages().filter((t,i)=>i!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;C.downloadBlob(new Blob([Qa(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;C.downloadBlob(new Blob([Ja(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let i=this.clip,o=Za(await t.text()),s=i?.start||0,n=o.map(r=>({start:r.startMs-s,end:r.endMs-s,text:r.text})).filter(r=>r.end>0).map(r=>{let c=Math.max(0,r.start);return{start:c,end:r.end,words:Eo(r.text.split(/\s+/).filter(Boolean),c,r.end)}});if(!n.length)return void Q.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(n),Q.notify({title:"Captions imported",body:`${n.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,i){let o=(s,n)=>this._patchWord(e,i,{[s]:Math.max(0,(t[s]||0)+n)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>o("start",-100)}>−.1</button>
          <span class="cp-we-time">${Wo(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>o("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,i,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>o("end",-100)}>−.1</button>
          <span class="cp-we-time">${Wo(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>o("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${Pp.map(s=>a`
            <button class="cp-emph-swatch ${t.emph?.color===s?"is-on":""}" style="background:${s}"
              @click=${()=>this._patchWord(e,i,{emph:{...t.emph||{},color:s}})}></button>
          `)}
          ${Ap.map(s=>a`
            <button class="cp-we-btn ${t.emph?.scale===s.value?"is-on":""}"
              @click=${()=>this._patchWord(e,i,{emph:{...t.emph||{},scale:s.value}})}>${s.label}</button>
          `)}
          ${t.emph?a`
            <button class="cp-we-btn" title="Clear emphasis" @click=${()=>this._patchWord(e,i,{emph:null})}>
              <lc-icon name="x" size="10"></lc-icon>
            </button>
          `:""}
        </div>
      </div>
    `},_renderExpanded(e,t){let i=this._localT(),o=this.selWordIdx;return a`
      <div class="cp-expanded">
        <div class="cp-words">
          ${e.words.map((s,n)=>a`
            <button class="cp-word ${i>=s.start&&i<s.end?"is-live":""} ${o===n?"is-sel":""} ${s.emph?"has-emph":""}"
              style=${s.emph?.color?`border-bottom-color:${s.emph.color}`:""}
              @click=${()=>{this.selWordIdx=o===n?-1:n}}>${s.text}</button>
          `)}
        </div>
        ${o>=0&&e.words[o]?this._renderWordEditor(t,e.words[o],o):""}
        <div class="cp-page-actions">
          ${o>0?a`
            <button class="cp-action" @click=${()=>this._splitPage(t,o)}>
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
            <button class="cp-action" @click=${()=>C.regenerateCaptions(this.clip)} title="Rebuild all pages from the source transcript">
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
          ${t.map((o,s)=>a`
            <div class="cp-row ${s===i?"is-active":""}" data-page-idx=${s}>
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(o.start)}>${Wo(e.start+o.start)}</button>
              ${this.editingIdx===s?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${n=>this.draftText=n.target.value}
                  @keydown=${n=>{n.key==="Enter"&&this._commitText(s),n.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(s)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=s,this.draftText=el(o),this.expandedIdx=s,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${el(o)}
                </button>
              `}
              <button class="cp-chev" title=${this.expandedIdx===s?"Collapse":"Words & timing"}
                @click=${()=>{this.expandedIdx=this.expandedIdx===s?-1:s,this.selWordIdx=-1}}>
                <lc-icon name=${this.expandedIdx===s?"chevron-up":"chevron-down"} size="12"></lc-icon>
              </button>
            </div>
            ${this.expandedIdx===s?this._renderExpanded(o,s):""}
          `)}
        </div>
      </div>
    `}});var Rp=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},il=T({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:l.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=ae(),i=!1,o={...this.thumbs};for(let s=0;s<e.length;s++){let n=`${s}:${Rp(e[s])}`;if(o[`p${s}`]?.key!==n)try{let r=await Ze(e[s],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(o[`p${s}`]={key:n,url:URL.createObjectURL(r)},i=!0)}catch{}}for(let s of Object.keys(o))Number(s.slice(1))>=e.length&&(delete o[s],i=!0);i&&(this.thumbs=o)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let i=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(i<0||i===t)&&this._emit("move",{from:i,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
      <div class="cf-root">
        <div class="cf-strip">
          ${e.map((t,i)=>{let o=this.thumbs[`p${i}`],s=i===this.activePage;return a`
              <div class="cf-slide ${s?"is-active":""} ${this.dragOver===i?"is-dragover":""}"
                draggable="true"
                @click=${()=>this._emit("select",{idx:i})}
                @dragstart=${n=>this._onDragStart(n,i)}
                @dragover=${n=>this._onDragOver(n,i)}
                @drop=${n=>this._onDrop(n,i)}
                @dragend=${()=>this._onDragEnd()}>
                <div class="cf-thumb" style=${o?.url?`background-image:url(${o.url})`:""}></div>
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
    `}});var Ko=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var de=e=>e.id||e.key||"",Tt=e=>e.defaultValue!==void 0?e.defaultValue:e.default,Yo=(e=[])=>{let t={};for(let i of e){let o=de(i);o&&(t[o]=Tt(i))}return t},jp=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Op=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),ol=(e,t)=>{let i=de(e),o={name:i,label:e.label||Ko(i),type:jp(e),required:!!e.required};if(e.placeholder&&(o.placeholder=e.placeholder),e.help&&(o.help=e.help),e.options&&(o.options=Op(e.options)),Tt(e)!==void 0&&(o.defaultValue=Tt(e)),e.min!==void 0&&(o.min=e.min),e.step!==void 0&&(o.step=e.step),e.media&&(o.accept=e.media),e.type!=="list")return e.max!==void 0&&(o.max=e.max),o;o.itemFields=(e.itemSchema??[]).filter(r=>de(r)).map(r=>ol(r,t)),o.addLabel=t.addLabel??"Add",o.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let s=e.dataImporter,n=t.onImportClick;return s!==void 0&&s.length>0&&n!==void 0&&(o.actions=[{label:"Import",icon:"import",title:`Import data from ${s}`,onClick:()=>n(s)}]),o},Li=(e=[],t={})=>e.filter(i=>de(i)).map(i=>ol(i,t));J("media-uri",(e,t,i,o)=>o`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${s=>i(s.detail?.value)}
  ></library-uri-field>
`);var Et=e=>Yo(e),ve=(e,t,i,o={})=>a`
  <lc-form
    layout="stacked"
    .fields=${Li(e,o)}
    .data=${t||{}}
    @field-change=${s=>i(s.detail.name,s.detail.value)}
  ></lc-form>
`;var sl=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),nl=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},rl=(e,t)=>{let i=e?.layers??[],o=null;for(let f of i)f.type==="text"&&!sl(f)&&(!o||(f.fontSize||0)>(o.fontSize||0))&&(o=f);let s=i.filter(f=>(f.type==="image"||f.type==="gif")&&f.src),r=i.find(f=>f.type==="shape"&&f.shape==="rect"&&nl(f)>0&&nl(f)<.013&&f.color&&f.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:o?.text||"Follow for more \u{1F30D}",accent:r,photoUri:s[0]?.src||""};let c={title:o?.text||"",accent:r,photoUri:s[0]?.src||"",photos:s.map(f=>f.src)};if(t!=="item")return c;let d=i.find(f=>f.type==="text"&&sl(f));return{...c,n:d?Number(d.text):1,detail:""}};var Le=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Go=e=>Le(e)&&typeof e.over=="string";var Jo=e=>si(e)?.path.split("||").map(t=>t.trim())??[],Xo=e=>Le(e)?Object.values(e).flatMap(t=>De(t)):[],Qo=e=>Le(e)?Object.values(e).flatMap(t=>Jo(typeof t=="string"?t:Le(t)&&typeof t.path=="string"?t.path:"")):[],al=e=>Array.isArray(e)?e.flatMap(t=>Le(t)?[...Be(t.if),...Xo(t.set)]:[]):[],zp=e=>Array.isArray(e)?e.flatMap(t=>Le(t)?[...typeof t.match=="string"?Jo(t.match):[],...Be(t.if),...Xo(t.style),...Xo(t.set)]:[]):[],Lp=e=>[...Qo(e.bind),...al(e.when),...e.type==="text"?[...De(e.text),...(e.spans??[]).flatMap(t=>De(t.text)),...zp(e.highlight)]:[]];var ll=e=>{let t=new Set,i=(o,s)=>{for(let n of o.split("||")){let r=n.trim().split(".")[0];!r||r.startsWith("$")||t.add(s?.get(r)??r)}};for(let o of Object.values(e.outputs??{}))for(let s of o.pages??[]){if(Be(s.showIf).forEach(r=>i(r)),Le(s.repeat)&&typeof s.repeat.over=="string"&&i(s.repeat.over),Qo(s.meta?.bind).forEach(r=>i(r)),al(s.meta?.when).forEach(r=>i(r)),Le(s.template)&&!(s.layers??[]).length){let r=s.template;De(r.id).forEach(c=>i(c)),typeof r.inputs=="string"?Jo(r.inputs).forEach(c=>i(c)):Qo(r.inputs).forEach(c=>i(c))}let n=new Map((s.layers??[]).map(r=>[r.id,r]));for(let r of s.layers??[]){let c=Go(r.repeat)?r:r.parentId?n.get(r.parentId):null,d=c&&Go(c.repeat)?c.repeat:null,f=d?new Map([[d.as||"item",d.over.split("||")[0].trim().split(".")[0]]]):void 0;Go(r.repeat)&&r.repeat.over.split("||").forEach(m=>i(m)),Be(r.showIf).forEach(m=>i(m,f)),Lp(r).forEach(m=>i(m,f))}}return t};var Fi=({build:e,delay:t=200})=>ne({props:{previews:l.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:l.number({reactive:!1,defaultValue:0}),_previewKey:l.string({reactive:!1,defaultValue:""}),_previewSeq:l.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let i=await this[e]();if(!i||i.key===this._previewKey)return;let o=++this._previewSeq;this._previewKey=i.key,this.previewsPending=!0;let s={};for(let n of i.items)try{let r=await Ze(n.scene,n.options);r&&(s[n.id]=URL.createObjectURL(r))}catch{}if(o!==this._previewSeq){for(let n of Object.values(s))URL.revokeObjectURL(n);return}this.revokePreviews(),this.previews=s,this.previewsPending=!1},revokePreviews(){for(let i of Object.values(this.previews||{}))try{URL.revokeObjectURL(i)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var Zo=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),Fp=(e,t)=>{let i={...e};for(let o of t)i[o]=(Array.isArray(e[o])?e[o]:[]).map(s=>typeof s=="string"?{uri:s}:s);return i},cl=(e,t)=>{let i={...e};for(let o of t)i[o]=(Array.isArray(e[o])?e[o]:[]).map(s=>s&&typeof s=="object"?s.uri:s).filter(Boolean);return i},dl=T({tag:"studio-design-swap-modal",style:!0,mixins:[Fi({build:"_previewJob"})],props:{open:!1,slug:"",page:l.object({defaultValue:null}),pageIdx:0,values:l.object({defaultValue:{}}),selectedId:"",kindId:"",entries:l.array({defaultValue:[]}),_docsSeq:l.number({reactive:!1,defaultValue:0}),_docs:l.object({reactive:!1,defaultValue:null}),_loadSeq:l.number({reactive:!1,defaultValue:0})},events:{apply:l.object({idx:l.number(),templateId:l.string(),inputs:l.object()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=B.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,i=this._pageKind(),o=B.templateKind(i),s=await B.templateEntries({kind:i}),n=await Promise.all(s.map(async d=>[d.id,await B.loadTemplate(d.id).catch(()=>null)]));if(e!==this._loadSeq||!o)return;this._docs=new Map(n.filter(([,d])=>d)),this.kindId=i,this.entries=s;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:s[0]?.id||"";let c=i.slice(6);this.values=Fp({...rl(t,c),...t.template?.inputs||{}},Zo(o)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?B.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let i=ll(t);for(let o of e.computed??[])if(i.has(String(o.key))&&Array.isArray(o.from))for(let s of o.from)i.add(String(s));return e.variables.filter(o=>i.has(String(o.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=cl(this.values,Zo(e)),i=Nn(e,t),o=[];for(let s of this.entries){let n=this._docs.get(s.id),r=n?zn(n,i,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&o.push({id:s.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:ae(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:o}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:cl(this.values,Zo(e))}),this._close())},async _edit(){let e=await B.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await Ae(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await Q.confirm(`Reset "${e.name}"?

Your changes to the design go; undo brings them back.`)&&(await B.resetTemplate(e.id),await this._load())},render(){if(!this.open||!this.page)return a``;let e=this.entries.find(t=>t.id===this.selectedId)??null;return a`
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
            ${ve(this._fields(),this.values,(t,i)=>this._onChange(t,i))}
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
    `}});var Vi=e=>ne({connected(){let t=i=>this[e](i);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var pl=e=>{let t=new Map;for(let i of Rn)t.set(i.id,{label:i.label,items:[]});for(let i of ti()){if(i.appliesTo!=="any"&&e&&!i.appliesTo.includes(e))continue;let o=t.get(i.category);o&&o.items.push(i)}return[...t.values()].filter(i=>i.items.length>0)},ul=T({tag:"studio-filter-strip",mixins:[Vi("_onKey")],style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":l.object({id:l.string()}),"filter-replace":l.object({id:l.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let i=this._allFilterIds();if(!i.length)return;let o=this._activeFilterId(),s=o?i.indexOf(o):-1,n=e.key==="ArrowRight"?(s+1)%i.length:(s-1+i.length)%i.length;this._pick(i[n])},_allFilterIds(){return pl(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=pl(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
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
              ${i.items.map(o=>a`
                <button class="fs-chip ${t===o.id?"is-active":""}"
                  title=${o.name}
                  @click=${()=>this._pick(o.id)}>
                  <lc-icon name=${o.icon||"circle"} size="11"></lc-icon>
                  <span>${o.name}</span>
                </button>
              `)}
            </div>
          </div>
        `)}
      </div>
    `}});var es=(e,t,i)=>{let o=t??e.default,s=`${Number(o).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${s}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(o)}
        @input=${n=>i(Number(n.target.value))} />
    </label>
  `},It=({icon:e,name:t,unknown:i,onRemove:o,body:s})=>i?a`
    <div class="anim-item anim-unknown">
      ${i}
      <button class="anim-remove" @click=${o}><lc-icon name="x" size="11"></lc-icon></button>
    </div>
  `:a`
    <div class="anim-item">
      <div class="anim-item-header">
        <lc-icon name=${e||"circle"} size="12" class="text-primary"></lc-icon>
        <span class="anim-name">${t}</span>
        <button class="anim-remove" title="Remove" @click=${o}>
          <lc-icon name="x" size="11"></lc-icon>
        </button>
      </div>
      ${s??j}
    </div>
  `,ml=T({tag:"studio-filter-stack",style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":l.object({filters:l.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:Je(e)}])},_replaceLast(e){let t=[...this.filters||[]],i={id:e,params:Je(e)};t.length===0?t.push(i):t[t.length-1]=i,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((i,o)=>o===e?{...i,params:{...i.params||{},...t}}:i))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,i)=>{let o=xo(t.id);return It({icon:o?.icon,name:o?.name,unknown:o?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(i),body:o?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(o.params||[]).map(s=>es(s,t.params?.[s.key],n=>this._patchParams(i,{[s.key]:n})))}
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
    `}});var Vp=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],fl=T({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:l.object({family:l.string(),value:l.string()})},async connected(){this.fonts=await Jn(),this.value&&$t(this.value),this._loadBrand(),this.$own(_e(Yn,()=>this._loadBrand()))},async _loadBrand(){let e=await B.getBrandKit();this.brandFonts=ai(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)$t(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(i=>i.family.toLowerCase().includes(t))}return e},_pick(e,t){$t(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){$t(e)},render(){return a`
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
              ${Vp.map(e=>a`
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
    `}});var ts=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],hl=T({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:l.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:l.any(),export:l.object({props:{format:l.string(),quality:l.number(),transparent:l.boolean(),scale:l.number()}})},_formatDef(){return ts.find(e=>e.id===this.format)||ts[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,i=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${ts.map(o=>a`
                <button class="iexp-format ${this.format===o.id?"is-active":""}"
                  @click=${()=>this.format=o.id}>${o.label}</button>
              `)}
            </div>
          </div>

          <div class="iexp-row">
            <div class="iexp-label">Size</div>
            <div class="iexp-format-row">
              ${[.5,1,2].map(o=>a`
                <button class="iexp-format ${this.scale===o?"is-active":""}"
                  @click=${()=>this.scale=o}>${o}×</button>
              `)}
            </div>
          </div>

          ${e.supportsQuality?a`
            <div class="iexp-row">
              <div class="iexp-label">Quality · ${Math.round(this.quality*100)}%</div>
              <input type="range" class="iexp-slider"
                min="0.5" max="1" step="0.01"
                .value=${String(this.quality)}
                @input=${o=>this.quality=Number(o.target.value)} />
            </div>
          `:""}

          ${e.supportsAlpha?a`
            <label class="iexp-toggle">
              <input type="checkbox" .checked=${this.transparent}
                @change=${o=>this.transparent=o.target.checked} />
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
    `}});var Bp=me(),gl=Te([]),Fx=tn(()=>vt.value),Bi=Te(0),Np=me(),vl=Te([]),yl=me(),is=(e,t)=>{let i=e.peek();return e.subscribe(o=>{o!==i&&(i=o,t(o))})};var bl=!1;wn.subscribe(e=>{bl||e===null||(bl=!0,Np.emit({newMode:null}))});is(xn.changed,()=>{gl.value=gl.peek().slice(),Bp.emit({})});is($n,()=>{Bi.value=Bi.peek()+1});is(kn,()=>{Bi.value=Bi.peek()+1});var Ni=(e,t,{loading:i,empty:o,error:s,ensure:n=!0}={})=>()=>{n&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return o&&Array.isArray(r)&&r.length===0?o():t(r);let c=e.error.value;return c?s?s(c):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,i?i():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var qp=320,os=new Map,ss=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),ns=async(e,t)=>{try{let i=await Ze(e,{format:"webp",quality:.82,scale:qp/e.meta.width,t});return i?URL.createObjectURL(i):""}catch{return""}},rs=async(e,t)=>{if(os.has(e))return os.get(e);let i=await t();return os.set(e,i),i},xl=e=>rs(`fx:${e}`,()=>{let t=ss();return t.effects=[{id:e,params:jn(e)}],ns(t,0)}),wl=e=>rs(`flt:${e}`,()=>{let t=ss();return t.filters=[{id:e,params:Je(e)}],ns(t,0)}),$l=e=>rs(`an:${e}`,()=>{let t=ss(),i=An(e)||{},o=i.duration||400,s=t.layers.find(n=>n.id==="txt");return s&&(s.animations=[{presetId:e,range:"in",params:i}]),ns(t,Math.round(o*.45))});var Up=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],Hp=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return Up.some(i=>t===i||t.endsWith(`.${i}`))}catch{return!1}},lt=e=>/^https?:\/\//i.test(String(e||"").trim()),kl=e=>{let t=String(e||"").trim();return t?lt(t)?{kind:Hp(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var _l=e=>{let t=Array.isArray(e)?e:[e];return ne({props:{_thumbObserver:l.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(i=>{for(let o of i){if(!o.isIntersecting)continue;let s=o.target,n=t.find(r=>s.matches(r.selector));n&&this[n.load](s.dataset[n.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let i of t)for(let o of this.querySelectorAll(i.selector))this._thumbObserver.observe(o)}}})},Sl=e=>ne({connected(){let t=new IntersectionObserver(i=>{i.some(o=>o.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var Wp={"project.json":"clapperboard"},Kp={json:"braces",md:"file-text"},Yp=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return Wp[e]||Kp[t]||Yt(yt(t))},as=Tn,Cl=e=>e.replace(as,"").replace(/\/+$/,""),Pt=e=>Ae(Qt(Cl(e))),Gp=e=>{if(e.endsWith("/project.json"))return Pt(e.replace(/project\.json$/,""))},Xp=e=>e.replace(/\/+$/,"").split("/").pop()||"",ls=(e,t)=>{let i=t.tree[e];if(!i)return"";let o=Xp(e),s=!!t.expanded[e];if(i.type==="file")return a`
      <lc-tree-item label=${o} icon=${Yp(o)}
        @click=${d=>{d.stopPropagation(),Gp(e)}}>
      </lc-tree-item>
    `;let n=i.project,r=n&&n.name||o,c=n?n.kind==="image"?"image":"clapperboard":s?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${c} ?expanded=${s}
      @click=${d=>{d.stopPropagation(),t.on.toggle(e)}}>
      ${n?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${d=>{d.stopPropagation(),Pt(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${s?(i.children||[]).map(d=>ls(d,t)):""}
    </lc-tree-item>
  `},Qp=(e,t)=>{let i=t.tree[e],o=i?.project;if(!o)return"";let s=o.kind==="image"?"image":o.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>Pt(e)}>
        <lc-icon name=${s} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${o.name||Cl(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${n=>t.on.showProjectMenu(n,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(i.children||[]).map(n=>ls(n,t))}</lc-tree>
      </div>
    `:""}
  `},Jp=e=>{let i=(e.tree[as]?.children||[]).filter(n=>!n.replace(as,"").split("/")[0].startsWith("_"));if(!i.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let o=i.filter(n=>e.tree[n]?.project),s=i.filter(n=>!e.tree[n]?.project);return a`
    <div class="px-1 py-1">
      ${o.map(n=>Qp(n,e))}
      ${s.length?a`<lc-tree>${s.map(n=>ls(n,e))}</lc-tree>`:""}
    </div>
  `},Ml=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${Ni(e.projects,()=>Jp(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var cs=null,Zp=()=>{if(cs?.isConnected)return cs;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),cs=e,e},He=(e,{items:t,target:i,point:o,anchor:s,position:n="bottom-left"})=>{let r=o??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),c=Zp(),d=s??(e?.currentTarget instanceof Element?e.currentTarget:null);d?c.openFor(d,{items:t,target:i,position:n}):c.openAt(r.x,r.y,{items:t,target:i})};var Tl={renders:"render",needs:"project"},eu=e=>Tl[e]?{source:Tl[e]}:{kind:e},tu=async e=>{if(!e)return{items:[],thumbs:{}};let t=await Wn();return{items:t,thumbs:await Mn(t)}},iu=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:Yt(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),El=T({tag:"studio-insert-browser",style:!0,mixins:[_l({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:l.string({defaultValue:"insert",sync:"local"}),insertTab:l.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:l.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:l.array({defaultValue:[],sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:l.array({defaultValue:[]}),thumbs:l.object({defaultValue:{}}),itemThumbs:l.object({defaultValue:{}}),tree:l.object({defaultValue:{}}),expanded:l.object({defaultValue:{}}),projectCount:0,_media:l.object({reactive:!1,defaultValue:null}),_projects:l.object({reactive:!1,defaultValue:null})},async connected(){this._media=ko(()=>tu(ae()),{name:"studio:insert-media",invalidateOn:yl}),this._projects=ko(()=>{let e=ae();return e?En({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),vl.subscribe(()=>this._media.invalidate()),_e(ri,()=>{this._media.invalidate(),this._projects.invalidate()}),_e(Xn,()=>this._media.invalidate()),Qn.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return dr(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return Cn(this.library,eu(t)).filter(i=>!i.disabled&&i.uri&&(this.insertTab!=="media"||i.kind!=="audio")).map(iu)},_selectionItems(){let e=this._category();return e==="filters"?ti().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?ii.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?ei(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),i=pr(e,{kind:this._kind(),snippets:Vn()});return e==="media"||e==="audio"?di([...ci(i,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?di([...ci(i,t),...this._selectionItems()],this.query):di(ci(i,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,i]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],o="";try{if(t==="snippet"){let s=Ne(i);s&&s.build&&(o=await B.snippetPreview(s,Et(s.inputs||[])))}else if(t==="filter")o=await wl(i);else if(t==="effect")o=await xl(i);else if(t==="preset")o=await $l(i);else return}catch{o=""}this.itemThumbs={...this.itemThumbs,[e]:o}},async _onSearchKey(e){if(e.key!=="Enter"||!lt(this.query)||this.importing)return;let t=kl(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let i=await B.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});Q.notify({title:"Added to the library",body:i.name,kind:"success"}),this.query=""}catch(i){Q.notify({title:"Import failed",body:i instanceof Error?i.message:String(i),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||Sn(e.dataTransfer,t.asset)},_onContextMenu(e,t){let i=[{label:"Insert",icon:"plus",action:()=>C.insertItem(t)}];if(t.kind==="asset"&&t.asset&&i.push({label:"Remove from library",icon:"trash-2",action:()=>{Hn(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let o=t.snippetId;i.push({label:"Delete snippet",icon:"trash-2",action:()=>Fn(o)})}e.preventDefault(),He(null,{items:i,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${i=>this._onDragStart(i,e)}
        @select=${()=>C.insertItem(e)}
        @contextmenu=${i=>this._onContextMenu(i,e)}></lc-tile>
    `},_renderInsert(){let e=C,t=this._kind(),i=this._category(),o=lt(this.query)?[]:this._items(),s=this.recentInserts.map(r=>o.find(c=>c.id===r)).filter(r=>!!r).slice(0,4),n=this.insertTab==="effects"&&i!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":lt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${lr.map(r=>a`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${cr(this.insertTab,t).map(r=>a`
            <lc-tag size="sm" clickable ?selected=${i===r.id} @click=${()=>{e.insertCategory=r.id}}>${r.label}</lc-tag>
          `)}
        </div>
      </div>
      <div class="ib-body">
        ${n?a`<div class="ib-hint">Select a clip to apply these to it.</div>`:""}
        ${s.length&&!this.query?a`
          <section>
            <div class="ib-section-title">Recent</div>
            <div class="ib-grid">${s.map(r=>this._renderTile(r))}</div>
          </section>
        `:""}
        <section>
          ${s.length&&!this.query?a`<div class="ib-section-title">All</div>`:""}
          ${this.insertTab==="media"||this.insertTab==="audio"?Ni(this._media,()=>this._renderGrid(o),{loading:()=>a`<div class="ib-hint">Loading…</div>`}):this._renderGrid(o)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:lt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return Ml({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>Ae("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),He(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>Pt(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var Il=({event:e,stripCol:t,rowsEl:i,msPerPx:o=pi})=>{if(!t||!i||!e)return null;let s=t.getBoundingClientRect(),n=i.getBoundingClientRect(),r=Math.max(0,e.clientX-s.left),c=Math.max(0,e.clientY-n.top),d=Math.max(0,ui(r*o)),f=Math.max(0,Math.floor(c/Ue));return{ms:d,displayIdx:f}},qi=(e,t)=>{let i=new Set;if(!e)return i;if(i.add(e),(t||[]).find(s=>s.id===e)?.type==="group")for(let s of t)s.parentId===e&&i.add(s.id);return i},At=({rows:e,displayIdx:t,allLayers:i,sourceSet:o})=>{let s=(i||[]).filter(r=>!o.has(r.id)),n=null;for(let r=t;r<(e||[]).length;r++){let c=e[r];if(c.depth===0&&!o.has(c.layer.id)){n=c.layer;break}}return n?s.findIndex(r=>r.id===n.id)+1:0},Pl=({rows:e,displayIdx:t,allLayers:i})=>At({rows:e,displayIdx:t,allLayers:i,sourceSet:new Set});var ou={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},Al=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${i=>i.stopPropagation()}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,su=(e,t)=>{let{selectedClipIds:i,renamingId:o,timeline:s,dragPrefix:n,on:r}=t,c=i?.includes(e.id),d=!!e.hidden,f=(s?.layers||[]).filter(k=>k.parentId===e.id).length,m=e.name||"Group",x=o===e.id,b=!!e.locked;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${c?"is-selected":""} ${d?"is-off":""} ${b?"is-locked":""}"
        title="${m} · ${f} child${f===1?"":"ren"}"
        @click=${k=>r.rowClick(k,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show group":"Hide group"}
          @click=${k=>r.toggleVisibility(k,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${b?"is-on":""}" data-lock
          title=${b?"Unlock group":"Lock group"}
          @click=${k=>r.toggleLock(k,e)}>
          <lc-icon name=${b?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <button class="cr-row-caret"
          title=${e.collapsed?"Expand":"Collapse"}
          @click=${k=>{k.stopPropagation(),r.toggleGroupCollapse(e)}}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="12" class="lp-type cr-group-icon"></lc-icon>
        ${x?Al(e,r):a`
          <span class="lp-name"
            @dblclick=${k=>{k.stopPropagation(),r.startRename(e)}}>${m}</span>
        `}
        <span class="lp-group-count">${f}</span>
        <button class="cr-row-kebab"
          title="More"
          @click=${k=>r.openMenu(k,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},nu=(e,t,i)=>{let{selectedClipIds:o,renamingId:s,dragPrefix:n,on:r}=i,c=o?.includes(e.id),d=e.hidden,f=ou[e.type]||"circle",m=re[e.type],x=Re(e),b=ue(i.timeline.layers||[],e),k=`${m?.label||e.type}${d?" \xB7 hidden":""}${b?" \xB7 locked":""}`,A=s===e.id;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${c?"is-selected":""} ${d?"is-off":""} ${b?"is-locked":""}"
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
        <button class="cr-row-lock ${b?"is-on":""}" data-lock
          title=${b?"Unlock":"Lock"}
          @click=${E=>r.toggleLock(E,e)}>
          <lc-icon name=${b?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${f} size="12" class="lp-type"></lc-icon>
        ${A?Al(e,r):a`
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
  `},Rl=(e,t)=>e.isGroup?su(e.layer,t):nu(e.layer,e.depth,t);var ru=new Map;var Ui=(e,t)=>{let i=ru.get(e);if(i!==void 0)return i.run(t)};var ds=(e,t)=>{C.selectClip(e.id,"set"),setTimeout(()=>Ui(t),0)},au=(e,{onRename:t}={})=>{let i=C;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>i.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>i.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>i.deleteGroupCascade(e.id)}];let o=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>i.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>i.splitLayers([e.id])}];return e.parentId&&o.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>i.removeFromGroup(e.id)}),o.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>i.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>i.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>i.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>i.layerBack(e.id)}),e.type==="image"&&o.push({label:"Replace image",icon:"image",group:"4",action:()=>ds(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>ds(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>ds(e,"studio.image.erase")}),o.push({label:"Delete",icon:"trash-2",group:"9",action:()=>i.deleteClip(e.id)}),o},We=(e,t,i)=>{He(null,{items:au(e,i),target:e,point:t})};var ps="studio-layer:",Dl=T({tag:"studio-layer-panel",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),renamingId:""},_displayRows(){return Zt(this.timeline?.layers||[])},_toggleGroupCollapse(e){C.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),C.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),C.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let i=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";C.selectClip(t.id,i)},_openRowMenu(e,t){e.stopPropagation(),C.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();We(t,{x:i.left,y:i.bottom+4},{onRename:o=>this._startRename(o)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&C.updateClip(e.id,{name:i||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:ps,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=C;if(!e?.draggedId?.startsWith?.(ps))return;let i=e.draggedId.slice(ps.length),o=this.timeline?.layers||[];if(!o.find(r=>r.id===i))return;let s=qi(i,o),n=At({rows:this._displayRows(),displayIdx:e.index??0,allLayers:o,sourceSet:s});s.size>1?t.moveLayers([...s],n):t.moveLayer(i,n)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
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
            ${e.map(i=>Rl(i,t))}
          </lc-droparea>
        `}
      </div>
    `}});var lu=e=>typeof e=="string"&&e.startsWith("token:color."),cu=e=>typeof e=="string"&&e.startsWith("token:font."),du=e=>String(e).replace(/^token:color\./,"").split("|")[0],pu=e=>String(e).replace(/^token:font\./,"").split("|")[0],us=e=>e.brandKit??null,uu=[300,400,500,600,700,800],mu=(e,t,i)=>{let o=e.brandColors||[];return o.length?i`
    <div class="brand-swatches">
      ${o.map(s=>i`
        <button class="brand-swatch" title=${`${s.name||s.value}${s.role?` (${s.role}, brand-linked)`:""}`}
          style="background:${s.value}"
          @click=${()=>t(s.role?`token:color.${s.role}|${s.value}`:s.value)}></button>
      `)}
    </div>
  `:""},jl=(e,t,i)=>i`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;J("clip-color",(e,t,i,o)=>{let s=lu(t),n=s?li(t,us(e))||"#000000":t||"#000000";return o`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${n} @input=${r=>i(r.target.value)} />
      ${s?jl(du(t),()=>i(n),o):o`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>i(r.target.value)} />`}
    </div>
    ${mu(e,i,o)}
  `});J("clip-gradient",(e,t,i,o)=>{let s=t||{};return o`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${s.from||"#000000"}
        @input=${n=>i({...s,from:n.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${s.to||"#000000"}
        @input=${n=>i({...s,to:n.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(s.angle??180)}
        @input=${n=>i({...s,angle:Number(n.target.value)})} />
    </div>
  `});J("clip-pan",(e,t,i,o)=>{let s=t||{scale:1,x:0,y:0};return o`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(s.scale??1)}
        @input=${n=>i({...s,scale:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(s.x??0)}
        @input=${n=>i({...s,x:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(s.y??0)}
        @input=${n=>i({...s,y:Number(n.target.value)})} />
    </div>
  `});J("clip-font",(e,t,i,o)=>{let s=cu(t),n=s?li(t,us(e))||"":t||"";return o`
    ${s?o`<div class="mb-1">${jl(pu(t),()=>i(n),o)}</div>`:""}
    <studio-font-picker .value=${n}
      @pick=${r=>i(r.detail.value??r.detail.family)}></studio-font-picker>
  `});J("clip-weight",(e,t,i,o)=>{let s=li(e.fontFamily,us(e)),n=(s?Zn(s)?.variants:null)||uu,r=Number(t)||400;return o`
    <div class="weight-row">
      ${n.map(c=>o`
        <button class="weight-chip ${r===c?"is-active":""}"
          @click=${()=>i(c)}>${c}</button>
      `)}
    </div>
  `});J("clip-icon",(e,t,i,o)=>o`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${s=>i(s.target.value)} />
  </div>
`);J("clip-markup",(e,t,i,o)=>{let s=e.spans,n=Array.isArray(s)&&s.length>0&&!mi(s),r=!n&&mi(s)?gr(s):t??"";return o`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${n}
      @input=${c=>i(c.target.value)}></textarea>
    ${n?o`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!n&&mi(s)?o`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});J("clip-file",(e,t,i,o)=>{let s=typeof t=="string"?t:"",{thumbUrl:n,onUpload:r,onReplace:c,onRemoveBg:d,onErase:f}=e,m=(e.accept||"image/*").includes("image");return o`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${n?`background-image:url(${n});`:""}>
        ${n?"":o`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${s}
          @input=${x=>i(x.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${e.accept||"image/*"}
              @change=${x=>{let b=x.target.files?.[0];b&&r(b),x.target.value=""}} />
          </label>
          ${s?o`<button class="file-clear-button" @click=${()=>i("")}>Clear</button>`:""}
          ${s&&m?o`
            ${c?o`<button class="file-clear-button" @click=${c}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${d?o`<button class="file-clear-button" @click=${()=>d(s)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${f?o`<button class="file-clear-button" @click=${()=>f(s)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var Ol=new Set(["box.x","box.y","rotation","opacity"]),fu=new Set(["color","gradient","pan","font","weight","icon"]),hu=(e,t)=>{let i={name:e.key,label:e.label,type:"text"};return e.help&&(i.help=e.help),e.options&&(i.options=e.options),e.min!=null&&(i.min=e.min),e.max!=null&&(i.max=e.max),e.step!=null&&(i.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...i,cmsType:"clip-markup"}:{...i,type:"textarea",rows:3}:e.type==="boolean"?{...i,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...i,cmsType:"clip-file",accept:e.accept||"image/*"}:fu.has(e.type)?{...i,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...i,type:e.type}:i},Hi=(e,t)=>e.filter(i=>!Ol.has(i.key)).map(i=>hu(i,t)),Wi=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,zl=(e,t)=>{if(!e.length)return[];let[i,...o]=e.map(s=>t(s));return i.filter(s=>!Ol.has(s.key)&&s.type!=="file"&&o.every(n=>n.some(r=>r.key===s.key&&r.type===s.type)))},Ll=(e,t)=>{let i={};for(let o of t){let s=e.map(n=>n[o.key]);s.every(n=>n===s[0])&&(i[o.key]=s[0])}return i};var gu=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],bu=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],Fl=({clip:e,on:t})=>{let i=C;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${o=>i.updateClip(e.id,{filters:o.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},Vl=({clip:e,layers:t,on:i})=>{let o=C;if(e.type==="audio"||e.type==="color-bg")return"";let s=e.effects||[],n=e.blend||"normal",r=e.mask||null,c=(t||[]).filter(d=>d.id&&d.id!==e.id&&d.type!=="group"&&d.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${d=>o.updateClip(e.id,{blend:d.target.value})}>
            ${gu.map(d=>a`<option value=${d.value} ?selected=${d.value===n}>${d.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${d=>{let f=d.target.value;o.updateClip(e.id,{mask:f?{type:r?.type||"alpha",source:f,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${c.map(d=>a`<option value=${d.id} ?selected=${r?.source===d.id}>${d.name||d.type} (${d.id})</option>`)}
          </select>
          ${r?.source?a`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${d=>o.updateClip(e.id,{mask:{...r,type:d.target.value}})}>
                ${bu.map(d=>a`<option value=${d.value} ?selected=${(r.type||"alpha")===d.value}>${d.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${d=>o.updateClip(e.id,{mask:{...r,invert:d.target.checked}})} /> Invert
              </label>
            </div>`:j}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${s.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${s.map((d,f)=>{let m=Dn(d.id);return It({icon:m?.icon||"sparkles",name:m?.label,unknown:m?"":`Unknown effect: ${d.id}`,onRemove:()=>o.removeFromClipList(e.id,"effects",f),body:m?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(m.params||[]).map(x=>es(x,d.params?.[x.key],b=>o.patchClipListParams(e.id,"effects",f,{[x.key]:b})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>i.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${ii.map(d=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${d.label} @click=${()=>o.addEffect(e.id,d.id)}>
                <lc-icon name=${d.icon||"sparkles"} size="11"></lc-icon> ${d.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var vu=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],yu=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],Bl=({clip:e})=>{let t=C;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.keyframes||[],o=new Set(i.map(n=>n.prop)),s=To.filter(n=>!o.has(n.value)&&(n.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${i.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:j}
        ${i.map((n,r)=>{let c=To.find(d=>d.value===n.prop);return a`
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
                      @change=${m=>t.patchKeyframe(e.id,r,f,{t:Number(m.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.value??0)} step=${c?.step||.05} title="Value"
                      @change=${m=>t.patchKeyframe(e.id,r,f,{value:Number(m.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${m=>t.patchKeyframe(e.id,r,f,{easing:m.target.value})}>
                      ${yu.map(m=>a`<option value=${m} ?selected=${(d.easing||"linear")===m}>${m}</option>`)}
                    </select>
                    <button class="anim-remove" title="Remove key" @click=${()=>t.removeKeyframe(e.id,r,f)}><lc-icon name="x" size="10"></lc-icon></button>
                  </div>`)}
                <button class="text-xs px-2 py-1 rounded border border-default self-start flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframe(e.id,r)}>
                  <lc-icon name="plus" size="11"></lc-icon> Add key
                </button>
              </div>
            </div>`})}
        ${s.length?a`
          <div class="flex flex-col gap-1">
            <span class="filter-param-label">Animate a property</span>
            <div class="flex flex-wrap gap-1">
              ${s.map(n=>a`
                <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframeChannel(e.id,n.value)}>
                  <lc-icon name="plus" size="11"></lc-icon> ${n.label}
                </button>`)}
            </div>
          </div>`:j}
      </div>
    `},Nl=({clip:e,addAnimOpen:t,on:i})=>{let o=C;if(e.type==="audio")return"";let s=e.animations||[];return a`
      <div class="anim-section">

        ${s.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${s.map((n,r)=>{let c=Pn(n.presetId),d=n.params?.duration??c?.defaultParams.duration??400;return It({icon:c?.icon,name:c?.label,unknown:c?"":`Unknown preset: ${n.presetId}`,onRemove:()=>o.removeFromClipList(e.id,"animations",r),body:c?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${n.range||"in"}
                        @change=${f=>o.patchClipListItem(e.id,"animations",r,{range:f.target.value})}>
                        ${vu.map(f=>a`<option value=${f.value}>${f.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(d)}
                        @input=${f=>o.patchClipListParams(e.id,"animations",r,{duration:Number(f.target.value)})} />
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
              ${["in","out","ambient"].map(n=>{let r=ei(e.type,n);return r.length?a`
                  <div class="anim-cat-label">${n}</div>
                  ${r.map(c=>a`
                    <button class="anim-cat-item" @click=${()=>{o.addAnimation(e.id,c.id,n),i.toggleAddAnimation()}}>
                      <lc-icon name=${c.icon||"circle"} size="11" class="text-primary"></lc-icon> ${c.label}
                    </button>
                  `)}
                `:""})}
            </div>
          `:""}
        </div>
      </div>
    `};var ms=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),xu=new Set(["shape","gif","lottie","scene"]),wu=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],ql=({clip:e})=>{let t=C;if(!ms.has(e.type))return"";let i=e.box||{},o=i.x??.5,s=i.y??.5,n=e.rotation||0,r=e.opacity!=null?e.opacity:1,c=xu.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${wu.map(d=>a`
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
              <input type="number" step="0.01" class="field-input" .value=${String(o)}
                @input=${d=>t.setClipField(e.id,"box.x",d.target.value===""?null:Number(d.target.value))} />
            </label>
            <label class="xy-input">
              <span>Y</span>
              <input type="number" step="0.01" class="field-input" .value=${String(s)}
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
    `};var $u=()=>C.takePendingTextFocus(),ku=e=>ai(e).colors.filter(t=>t.value),_u={effects:"effects",filters:"filters",presets:"animations"},Ul=e=>Kn.items.value.find(t=>t.id===e)??null,Su=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),Hl=T({tag:"studio-props-editor",style:!0,props:{clip:l.object(),fields:l.array({defaultValue:[]}),slug:"",thumbs:l.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:l.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=$u();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(s=>s.type==="file");if(t.length===0)return;let i={...this.thumbs},o=!1;for(let s of t){let n=this.clip[s.key],r=`${s.key}:${n}`;if(!n||i[r])continue;let c=await _n(xt(this.slug,n));c&&(i[r]=c,o=!0)}o&&(this.thumbs=i)},async _onUpload(e,t){if(!t||!this.slug)return;let i=await Un(t);C.updateClip(this.clip.id,{[e]:i})},async _runGenerate(e,t,i){if(!i||!this.slug)return;let o=await e.run(Su(xt(this.slug,i)));typeof o=="string"&&o&&C.updateClip(this.clip.id,{[t]:o})},_formFields(){let e=this.clip,t=s=>vt.value.includes(s),i=Ul("bg-removal"),o=Ul("inpaint");return Hi(this.fields||[],e).map(s=>s.cmsType==="clip-file"?{...s,thumbUrl:this.thumbs[`${s.name}:${this.clip?.[s.name]}`],onUpload:n=>this._onUpload(s.name,n),...t("library")?{onReplace:()=>Ui("studio.image.replace")}:{},...i?{onRemoveBg:n=>this._runGenerate(i,s.name,n)}:{},...o?{onErase:n=>this._runGenerate(o,s.name,n)}:{}}:s.cmsType==="clip-markup"?{...s,spans:e?.type==="text"?e.spans:null}:s.cmsType?.startsWith("clip-")?{...s,brandKit:this.brandKit,brandColors:ku(this.brandKit),fontFamily:this.clip?.fontFamily}:s)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:i=>C.openInsertBrowser("effects",_u[i]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${ql(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${Fl(e)}${Vl(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${Nl(e)}${Bl(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${i=>C.setClipField(this.clip.id,i.detail.name,Wi(t.find(o=>o.name===i.detail.name),i.detail.value))}>
        </lc-form>
      </div>
    `}});var Wl=T({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:l.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:l.object({id:l.string()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(i=>i.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await Ln({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");Q.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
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
    `:a``}});var Cu=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],Mu=()=>{if(typeof MediaRecorder>"u")return null;for(let e of Cu)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},Tu=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Kl=T({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:l.array({reactive:!1,defaultValue:[]}),_startAt:l.number({reactive:!1,defaultValue:0}),_tick:l.number({reactive:!1,defaultValue:0}),_recorder:l.object({reactive:!1,defaultValue:null}),_stream:l.object({reactive:!1,defaultValue:null}),_mime:l.string({reactive:!1,defaultValue:""}),_ext:l.string({reactive:!1,defaultValue:""})},events:{close:l.any(),recorded:l.object({blob:l.any(),durationMs:l.number(),ext:l.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=Mu();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(s){s instanceof Error&&s.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${s instanceof Error?s.message:s}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let i=this._previewEl();i&&(i.srcObject=t,i.muted=!0,await i.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let o=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);o.ondataavailable=s=>{s.data?.size&&this._chunks.push(s.data)},o.onstop=()=>this._onStopped(),o.start(250),this._recorder=o,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(i=>i.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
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
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${Tu(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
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
    `:a``}});var Eu=150,Yl=T({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:l.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:l.number({reactive:!1,defaultValue:0})},events:{insert:l.object({snippetId:l.string(),inputs:l.any()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=Ne(this.snippetId);this.values=Et(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=Ne(this.snippetId);this.values=Et(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),Eu)},async _renderPreview(){let e=Ne(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await B.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=Ne(this.snippetId);return e?a`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?a`<div class="sf-desc">${e.description}</div>`:""}
            ${ve(e.inputs||[],this.values,(t,i)=>this._onChange(t,i))}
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
    `:a``}});var Gl=T({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:l.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:l.array({defaultValue:[]}),_warnings:l.array({defaultValue:[]}),_pending:!1,_seq:l.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},i=await B.loadTemplate(this.templateId).catch(()=>null),o=i?B.templateKind(i.manifest.kind):null,s=o?await B.fillTemplate({templateId:this.templateId,inputs:qn(o,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let n=s?.outputs[this.output]?.pages??[];this._warnings=s?.warnings??[];let r=await Promise.all(n.map((c,d)=>B.templatePreview(this.templateId,{output:this.output,page:d,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,i)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${i+1}`} title=${`Page ${i+1}`}>`:a`<div class="tfs-page tfs-empty">${i+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var Ki=({id:e,icon:t,title:i,badge:o=null,actions:s="",collapsed:n,onToggle:r,onClose:c=null,body:d})=>a`
  <section class="insp-panel ${n?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${n?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${i}</span>
      ${o!=null&&o>0?a`<span class="insp-panel-badge">${o}</span>`:""}
      <div class="insp-panel-actions" @click=${f=>f.stopPropagation()}>${s}</div>
      ${c?a`
        <button class="insp-panel-close" title="Close panel" @click=${f=>{f.stopPropagation(),c()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${n?"":a`<div class="insp-panel-body">${d}</div>`}
  </section>
`,Xl=({context:e="",items:t})=>a`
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
`;var Ql=(e,{timeline:t})=>{let i=C,o=(t?.layers||[]).filter(s=>s.parentId===e.id).length;return a`
    <div class="flex flex-col gap-2">
      <label class="text-[10px] uppercase tracking-wider text-muted font-semibold">Group name</label>
      <lc-input type="text" size="sm" fullWidth placeholder="Group"
        .value=${e.name||""}
        @input=${s=>i.updateClip(e.id,{name:(s.detail.value||"").trim()||null})}></lc-input>
      <div class="text-[11px] text-muted">${o} child${o===1?"":"ren"} · click an item in the layer list (or double-click on canvas) to edit individually.</div>
      <label class="flex items-center gap-1.5 mt-2 text-xs text-muted cursor-pointer">
        <input type="checkbox" .checked=${!!e.hidden}
          @change=${s=>i.updateClip(e.id,{hidden:s.target.checked})} />
        Hide group (cascades to all children)
      </label>
    </div>
  `},Jl=(e,{clip:t,slug:i,timeline:o})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${i}></studio-captions-panel>`;let s=t?.type?re[t.type]:null,n=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${s?.fields||[]} .layers=${o?.layers||[]} .slug=${i} section=${n}></studio-props-editor>`};var Iu=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,Pu=({w:e,h:t})=>{let i=e>=t?34:Math.round(34*e/t),o=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${i}px;height:${o}px;"></div>`},Zl=({project:e,meta:t,timeline:i})=>{let o=C;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let s=e?.kind||"video",n=s==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let c=String(r.detail.value||"").trim();c&&c!==e?.name&&o.renameProject(c)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${ir(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>o.patchMeta({width:r.w,height:r.h})}>
          ${Pu(r)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" .value=${t.width}
        @change=${r=>{let c=Math.max(16,Math.round(Number(r.detail.value)||0));c&&o.patchMeta({width:c})}}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" unit="px" .value=${t.height}
        @change=${r=>{let c=Math.max(16,Math.round(Number(r.detail.value)||0));c&&o.patchMeta({height:c})}}></lc-number-input>
    </div>
    ${n?a`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${!1} min="1" max="60" step="1" .value=${t.fps}
          @change=${r=>{let c=Math.min(60,Math.max(1,Math.round(Number(r.detail.value)||0)));c&&o.patchMeta({fps:c})}}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${!1} min="1" step="0.1" unit="s" .value=${Math.round(t.duration/100)/10}
          @change=${r=>{let c=Number(r.detail.value);Number.isFinite(c)&&c>=1&&o.patchMeta({duration:Math.round(c*1e3)})}}></lc-number-input>
        <lc-button ghost size="sm" icon="fold-horizontal" tooltip="Trim duration to the end of the last media clip" @click=${()=>o.fitToContent()}>Fit</lc-button>
      </div>
    `:""}
    <div class="insp-row">
      <span class="insp-row-label">Background</span>
      <lc-color-picker .value=${t.background||"#0a0a0a"}
        @change=${r=>o.patchMeta({background:r.detail.value})}></lc-color-picker>
    </div>
    ${n?a`
      <div class="insp-row">
        <span class="insp-row-label">Cover</span>
        <span class="text-xs ${e?.coverMs!=null?"text-default":"text-muted"} flex-1">
          ${e?.coverMs!=null?`at ${Iu(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>o.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${s==="carousel"?a`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${nr(i)?a`
          <lc-button border size="xs" @click=${()=>o.togglePlay()}>
            <lc-icon name=${o.playing?"pause":"play"} size="12"></lc-icon> ${o.playing?"Pause":"Play"}
          </lc-button>
          ${rr(i)?"":a`<lc-button border size="xs" @click=${()=>o.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:ar(i)?a`
          <lc-button border size="xs" @click=${()=>o.addSlideMotion()}><lc-icon name="scan-search" size="12"></lc-icon> Add motion</lc-button>
        `:a`<span class="text-xs text-muted">Add a photo to animate the slide.</span>`}
      </div>
      <div class="insp-row" style="align-items:flex-start">
        <span class="insp-row-label">Recurring</span>
        <div class="flex flex-1 flex-col gap-2">
          <label class="flex items-center justify-between gap-2 text-xs text-default">Title reminder
            <lc-switch ?checked=${e?.elementToggles?.["title-reminder"]!==!1}
              @change=${r=>o.toggleElement("title-reminder",!!r.target.checked)}></lc-switch></label>
          <label class="flex items-center justify-between gap-2 text-xs text-default">Branding (@handle)
            <lc-switch ?checked=${e?.elementToggles?.branding!==!1}
              @change=${r=>o.toggleElement("branding",!!r.target.checked)}></lc-switch></label>
        </div>
      </div>
    `:""}
  `},ec=({project:e})=>{let t=C,i=tr(e?.objective),o=t.objectiveChecklist();return a`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!i} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${er.map(s=>a`
        <lc-tag size="sm" clickable ?selected=${i?.id===s.id} title=${s.description} @click=${()=>t.setObjective(s.id)}>
          <lc-icon name=${s.icon} size="12"></lc-icon> ${s.label}
        </lc-tag>
      `)}
    </div>
    ${i?a`
      <div class="obj-desc">${i.description}</div>
      <ul class="obj-tips">
        ${i.tips.map(s=>a`<li>${s}</li>`)}
      </ul>
      <div class="obj-checklist">
        ${o.map(s=>a`
          <div class="obj-check ${s.done?"is-done":""}">
            <lc-icon name=${s.done?"circle-check":"circle"} size="14"></lc-icon>
            <span>${s.label}</span>
          </div>
        `)}
      </div>
    `:a`<div class="text-xs text-muted">Pick what this content is optimized for.</div>`}
  `},tc=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>C.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,ic=({caption:e,perSlideCaptions:t,slideCaptions:i,activePage:o,pageCount:s})=>{let n=C,r=t?i[o]||"":e;return a`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${t?`Slide ${o+1} of ${s}`:"Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${t}
          @change=${c=>n.togglePerSlideCaptions(!!c.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${()=>n.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${t?`Caption for slide ${o+1}\u2026`:"One caption for the whole post\u2026"}
      .value=${r}
      @input=${c=>n.setActiveCaption(c.detail.value)}></lc-textarea>
    ${t?a`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>`:""}
  `};var Au=["opacity","box.x","box.y","rotation"],Ru=["$n","$page","$pages","$rest","$total"],hs=e=>e.label||de(e),Yi=e=>e.variables.filter(t=>t.type==="list"),gs=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",bs=e=>{let t=String(e??"").split("&").map(i=>i.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},Du=e=>navigator.clipboard?.writeText(e).catch(()=>{}),fs=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>Du(`{${e}}`)}>{${e}}</lc-tag>`,ju=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>fs(de(t)))}
    ${Ru.map(fs)}
  </div>
  ${Yi(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${de(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(i=>fs(de(i)))}</div>
    </div>
  `)}
`,oc=(e,{template:t,timeline:i})=>{let o=t?B.templateKind(t.kind):null;if(!o)return[];let s=wo(o),r=((e.parentId?i?.layers.find(m=>m.id===e.parentId):null)??e).repeat,c=r?.over?{as:r.as||"item",list:s.get(r.over.split(".")[0])??null}:null,d=Object.values(e.bind??{}).flatMap(m=>si(typeof m=="string"?m:m.path??"")?.path.split("||").map(x=>x.trim())??[]),f=e.type==="text"?[...De(e.text),...(e.spans??[]).flatMap(m=>De(m.text))]:[];return[...new Set([...Be(e.showIf),...d,...f])].filter(m=>!$o(s,m,c))},sc=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",nc=({template:e})=>{if(!e)return"";let t=C,i=Yi(e),o=e.outputs.find(s=>s.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${o?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${s=>t.setTemplatePreview(s.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${i.length?ve(i.map(s=>({key:de(s),label:`${hs(s)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(s,n)=>t.setTemplateLength(s,Number(n))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${ju(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},rc=({template:e,timeline:t})=>{if(!e||!t)return"";let i=C,o=t,s={over:o.repeat?.over??"",per:o.repeat?.per??1,balance:o.repeat?.balance!==!1,showIf:gs(o.showIf)},n=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...Yi(e).map(r=>({label:hs(r),value:de(r)}))]},...s.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return ve(n,s,(r,c)=>{if(r==="showIf")return i.patchPageTemplate({showIf:bs(c)});let d={...s,[r]:c};i.patchPageTemplate({repeat:d.over?{over:d.over,per:Math.max(1,Math.floor(Number(d.per)||1)),balance:!!d.balance}:null})})},Ou=e=>{let t=re[e.type]?.fields??[];return[...t.map(o=>o.key),...Au].filter((o,s,n)=>n.indexOf(o)===s&&o!=="start"&&o!=="duration").map(o=>({label:t.find(s=>s.key===o)?.label??o,value:o}))},ac=e=>{let{clip:t}=e;if(!e.template||!t)return"";let i=C,o=t.bind??{},s=Object.entries(o).map(([r,c])=>({prop:r,from:typeof c=="string"?c:c.path??""})),n=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:Ou(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${ve(n,{showIf:gs(t.showIf),bind:s},(r,c)=>{if(r==="showIf")return i.updateClip(t.id,{showIf:bs(c)??void 0});let d=Object.fromEntries((c??[]).filter(f=>f.prop&&f.from).map(f=>{let m=o[f.prop];return[f.prop,m&&typeof m=="object"?{...m,path:f.from}:f.from]}));i.updateClip(t.id,{bind:Object.keys(d).length?d:void 0})},{addLabel:"Add a bind"})}
    ${sc(oc(t,e))}
  `},lc=(e,t)=>{if(!t.template)return"";let i=C,o=e.repeat,s=o?.place?.step??{},n={over:o?.over??"",as:o?.as??"",max:o?.max??"",columns:o?.place?.columns??"",stepX:s.x??0,stepY:s.y??0,showIf:gs(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...Yi(t.template).map(c=>({label:hs(c),value:de(c)}))]},...n.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${ve(r,n,async(c,d)=>{if(c==="showIf")return i.updateClip(e.id,{showIf:bs(d)??void 0});if(c==="keep")return i.updateClip(e.id,{keep:d?!0:void 0});let f={...n,[c]:d},m=b=>b===""||b==null?void 0:Math.max(0,Math.floor(Number(b)||0)),x=f.over?{over:String(f.over),...f.as?{as:String(f.as)}:{},...m(f.max)!==void 0?{max:m(f.max)}:{},place:{step:{x:Number(f.stepX)||0,y:Number(f.stepY)||0},...m(f.columns)?{columns:m(f.columns)}:{}}}:void 0;await i.updateClip(e.id,{repeat:x}),x&&!o&&await i.fitRepeatStep(e.id)})}
    ${o?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>i.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${sc(oc(e,t))}
  `},cc=({project:e})=>{if(!e?.templateId)return"";let t=C,i=e.templateKind?B.templateKind(e.templateKind):null;return i?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${i.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var Gi=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&ms.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],zu=(e,t)=>e==="template"?nc(t):e==="instance"?cc(t):e==="page"?rc(t):e==="data"?ac(t):e==="repeat"?t.selectedClip?lc(t.selectedClip,t):"":e==="project"?Zl(t):e==="objective"?ec(t):e==="scene-filters"?tc(t):e==="caption"?ic(t):Jl(e,t),Xi=(e,t)=>{let i=C;return Gi.filter(o=>o.scope===e&&!i.isPanelClosed(o.id)&&(!o.applies||o.applies(t))).map(o=>{let s=i.isPanelCollapsed(o);return Ki({id:o.id,icon:o.icon,title:o.title,badge:o.badge?o.badge(t):null,collapsed:s,onToggle:()=>i.togglePanel(o),onClose:()=>i.togglePanelClosed(o.id),body:s?"":zu(o.id,t)})})},dc=e=>{let t=C,i=s=>({label:s.title,icon:s.icon,checked:!t.isPanelClosed(s.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(s.id)}),o=[];return e.selectedClips.length>1?o.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?o.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...Gi.filter(s=>s.scope==="group"&&(!s.applies||s.applies(e))).map(i)):e.clip&&o.push({header:"Selection"},...Gi.filter(s=>s.scope==="element"&&(!s.applies||s.applies(e))).map(i)),o.push({header:"Project"},...Gi.filter(s=>s.scope==="project"&&(!s.applies||s.applies(e))).map(i)),o},pc=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?re[e.clip.type]?.label||e.clip.type:e.project?.name||""},Lu=e=>{let t=C,i=e.selectedClips.filter(r=>r.type!=="group"),o=zl(i,r=>re[r.type]?.fields||[]);if(!o.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let s=Hi(o,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),n=i.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${s} .data=${Ll(i,o)}
        @field-change=${r=>t.updateClips(n,{[r.detail.name]:Wi(s.find(c=>c.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},uc=e=>{let t=C,i=e.selectedClip;if(i?.type==="group")return a`${Ki({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(i.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(i.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Ql(i,e)})}${Xi("group",e)}`;if(e.selectedClips.length>1)return Ki({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Lu(e)});let o=e.clip;if(!o)return"";let s=re[o.type],n=(o.type==="video"||o.type==="audio")&&!!o.src;return a`
    <div class="insp-selection-strip">
      <lc-icon name=${s?.icon||"circle"} size="13" class="text-primary"></lc-icon>
      <span class="insp-selection-type">${s?.label||o.type}</span>
      <div class="insp-selection-actions">
        ${n?a`
          <button class="icon-button" title="Generate captions from the transcript" ?disabled=${e.captionsBusy}
            @click=${()=>t.generateCaptions(o)}>
            <lc-icon name=${e.captionsBusy?"loader":"captions"} size="12"></lc-icon>
          </button>
        `:""}
        ${o.type==="video"&&o.src?a`
          <button class="icon-button" title="Detach audio (extract to library + aligned track)" ?disabled=${e.detachingAudio}
            @click=${()=>t.detachAudio(o)}>
            <lc-icon name=${e.detachingAudio?"loader":"audio-lines"} size="12"></lc-icon>
          </button>
        `:""}
        ${o.parentId?a`
          <button class="icon-button" title="Remove from group" @click=${()=>t.removeFromGroup(o.id)}>
            <lc-icon name="folder-minus" size="12"></lc-icon>
          </button>
        `:""}
        <button class="icon-button danger" title="Delete clip" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      </div>
    </div>
    ${Xi("element",e)}
  `};var Fu=80,mc=T({tag:"studio-inspector",style:!0,props:{activeSlug:l.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:l.object({defaultValue:null,sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),selectedClips:l.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:l.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:l.boolean({defaultValue:!1,sync:"studioDoc"}),caption:l.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:l.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:l.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:l.array({defaultValue:[],sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:l.object({defaultValue:{},sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:l.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},Fu)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:C.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${Xl({context:pc(t),items:dc(t)})}
            ${uc(t)}
            ${Xi("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var fc=T({tag:"studio-template-swap-modal",style:!0,mixins:[Fi({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:l.object({attribute:!1,defaultValue:null}),selectedId:"",values:l.object({attribute:!1,defaultValue:{}}),entries:l.array({defaultValue:[]}),applying:!1},events:{close:l.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await B.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?B.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],i=await B.templateData(e.id,this.values),o=await B.brandKit(),s=[];for(let n of this.entries){let c=(await B.fillTemplate({templateId:n.id,data:i,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];c&&s.push({id:n.id,scene:c,options:{format:"webp",quality:.8,scale:240/c.meta.width,fs:ae(),brand:o}})}return{key:JSON.stringify([t,this.values,this.entries.map(n=>`${n.id}:${n.updatedAt??""}`)]),items:s}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await Q.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await B.changeTemplate(this.slug,this.selectedId):await B.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return a``;let t=this.project.templateId;return a`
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
              ${ve(e.variables,this.values,(i,o)=>this._onChange(i,o))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var hc=e=>ne({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var vs=(e,t=12)=>{let i=Math.max(0,Number(e)||0),o=Math.max(1,Math.floor(t));return Array.from({length:o},(s,n)=>Math.round((n+.5)*i/o))},gc=(e,t,i=12)=>{let o=Math.max(1,Number(t)||0),s=Math.max(1,Math.floor(i)),n=Math.max(0,Number(e)||0);return Math.min(s-1,Math.max(0,Math.floor(n/o*s)))};var Vu=12,Bu=4,bc=1500,Ke=new Map,ys=0,vc=[],Nu=()=>new Promise(e=>{let t=()=>{ys++,e(void 0)};ys<Bu?t():vc.push(t)}),qu=()=>{ys--,vc.shift()?.()},yc=(e,t)=>Promise.race([e,new Promise((i,o)=>setTimeout(()=>o(new Error("filmstrip: first frame over budget")),t))]),xs=(e,t,i)=>{let o=36/Math.max(1,i),s=document.createElement("canvas");return s.width=Math.max(1,Math.round(t*o)),s.height=36,s.getContext("2d")?.drawImage(e,0,0,s.width,s.height),s},Uu=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-2BHHYBE6.js"),i=await t(e);if(!i)return null;try{let o=Math.round(i.duration*1e3),s=vs(o),n=await yc(i.frameAt("filmstrip",s[0]),bc);if(!n)return null;let r=i.width||n.width,c=i.height||n.height,d=[xs(n,r,c)];for(let f of s.slice(1)){let m=await i.frameAt("filmstrip",f);d.push(xs(m||n,r,c))}return{frames:d,durationMs:o,width:d[0].width,height:36}}finally{i.dispose()}},Hu=async e=>{let{createVideoSource:t,awaitFrameAt:i,disposeVideoSource:o}=await import("./video-sources-O6MP3EPP.js"),s=await yc(t(e),bc);try{let n=Math.round((s.duration||0)*1e3),r=[];for(let c of vs(n))await i(s,c),r.push(xs(s.videoEl,s.width,s.height));return{frames:r,durationMs:n,width:r[0]?.width||0,height:36}}finally{o(s)}},Wu=async(e,t,i)=>{let o=await e?.readFileAsBlob?.(xt(t,i));if(!o)return null;await Nu();try{return await Uu(o)??await Hu(o)}catch(s){return console.warn("[studio] filmstrip unavailable:",s instanceof Error?s.message:s),null}finally{qu()}},xc=(e,t,i)=>{let o=`${t}:${i}`,s=Ke.get(o);if(s)return Ke.delete(o),Ke.set(o,s),s;let n=Wu(e,t,i);for(Ke.set(o,n);Ke.size>Vu;){let r=Ke.keys().next().value;if(r===void 0)break;Ke.delete(r)}return n};var wc=T({tag:"studio-tl-filmstrip",mixins:[hc("_draw"),Sl("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:l.boolean({reactive:!1,defaultValue:!1}),_strip:l.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=ae();if(!e)return;this._strip||(this._strip=await xc(e,this.slug,this.src));let t=this._strip,i=this.querySelector("canvas");if(!t||!t.frames.length||!i||!i.clientWidth)return;let o=i.clientWidth,s=i.clientHeight||t.height;i.width=o,i.height=s;let n=i.getContext("2d");if(!n)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*s)),c=this.spanMs||t.durationMs||1;for(let d=0;d<o;d+=r){let f=(this.inMs||0)+(d+r/2)/o*c,m=t.frames[gc(f,t.durationMs,t.frames.length)];m&&n.drawImage(m,d,0,r,s)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var ws=[{id:"text",label:"Text",icon:re.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:re.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:re.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:re["color-bg"]?.icon||"square",types:["color-bg"]}],Ku=e=>ws.find(t=>t.types.includes(e))?.id||"overlay",Yu=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,Gu=e=>{let t=[...e].sort((o,s)=>o.startMs-s.startMs),i=[];for(let o of t){let s=i.findIndex(n=>n<=o.startMs);s===-1&&(s=i.length,i.push(0)),o.subRow=s,i[s]=o.startMs+o.durationMs}return{items:t,subRowCount:Math.max(1,i.length)}},$c=e=>{let t=e?.layers||[],i=Object.fromEntries(ws.map(s=>[s.id,[]]));for(let s of t){if(s.parentId)continue;if(s.type==="group"){let r=Jt(e,s.id);i.scenes.push({clip:s,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let n=Ku(s.type);i[n].push({clip:s,startMs:Number(s.start)||0,durationMs:Yu(s),subRow:0})}let o=[];for(let s of ws){let n=i[s.id];if(!n.length)continue;let r=Gu(n);o.push({id:s.id,label:s.label,icon:s.icon,items:r.items,subRowCount:r.subRowCount})}return o},kc=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),_c=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var Rt=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],Xu=2e3,Ji=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let i=Math.floor(t/6e4),o=Math.round(t%6e4/1e3);return`${i}:${String(o).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},Sc=({durationMs:e,msPerPx:t,minLabelPx:i=56})=>{let o=Math.max(Number(t)||0,.001),s=Math.max(0,Number(e)||0),n=Rt.findIndex(f=>f.major/o>=i);for(n<0&&(n=Rt.length-1);n<Rt.length-1&&s/Rt[n].minor>Xu;)n++;let r=Rt[n],c=[],d=[];for(let f=0;f<=s;f+=r.minor){let m=f/o;f%r.major===0?c.push({ms:f,px:m,label:Ji(f)}):d.push({ms:f,px:m})}return{step:r.major,minorStep:r.minor,major:c,minor:d}};var Cc=({getTimeline:e,getRows:t,getSelectedIds:i,getRowsEl:o,getMode:s,getMsPerPx:n,$requestUpdate:r,setCursor:c,getPlayheadMs:d,onSnapGuide:f})=>{let m=()=>s?.()==="tracks",x=()=>n?.()??pi,b=null,k=null,A=null,E=$=>{$!==A&&(A=$,f?.($))},P=$=>{let I=e(),R=new Set([0]);I?.meta?.duration&&R.add(I.meta.duration);let D=d?.();typeof D=="number"&&Number.isFinite(D)&&R.add(D);for(let L of I?.layers||[]){if(!L||$.has(L.id)||L.type==="group"||L.hidden)continue;let q=L.start||0,U=L.type==="audio"?Math.max(0,(L.out??0)-(L.in??0)):L.duration||0;R.add(q),U&&R.add(q+U)}return[...R]},u=$=>{if(!b?.snapEdges)return null;let I=null;for(let R of $)for(let D of b.snapEdges){let L=Math.abs(D-R);L<=10*x()&&(!I||L<I.dist)&&(I={dist:L,edge:D,shift:D-R})}return I};return{beginDrag:($,I,R)=>{if($.button!==0)return;if($.preventDefault(),$.stopPropagation(),ue(e()?.layers||[],I)){C.selectClip(I.id,$.shiftKey||$.metaKey||$.ctrlKey?"toggle":"set");return}let D=R;if(D==="pending"&&I.type!=="group"){let N=$.currentTarget.getBoundingClientRect(),V=$.clientX-N.left;V<it?D="resize-left":V>N.width-it&&(D="resize-right")}let q=t().findIndex(N=>N.layer.id===I.id);if(b={type:D,clipId:I.id,clipType:I.type,startX:$.clientX,startY:$.clientY,origStart:I.start,origDuration:I.duration,sourceDisplayIdx:q,targetDisplayIdx:q,moved:!1,modKey:$.shiftKey||$.metaKey||$.ctrlKey,batchOpen:!1},I.type==="group"){let V=(e()?.layers||[]).filter(K=>K.parentId===I.id);b.origChildStarts=Object.fromEntries(V.map(K=>[K.id,Number(K.start)||0]))}let U=new Set([I.id]);if(b.origChildStarts)for(let N of Object.keys(b.origChildStarts))U.add(N);b.snapEdges=P(U),D==="vertical-locked"&&(c("grabbing"),C.beginUndoBatch("Reorder layer"),b.batchOpen=!0,r())},beginMarquee:$=>{if($.button!==0)return;let R=$.target?.classList;if(!R?.contains?.("tl-strip-col")&&!R?.contains?.("tl-rows"))return;let D=o();if(!D)return;let L=D.getBoundingClientRect();$.preventDefault(),k={startX:$.clientX-L.left,startY:$.clientY-L.top,endX:$.clientX-L.left,endY:$.clientY-L.top,modKey:$.shiftKey||$.metaKey||$.ctrlKey,moved:!1},r()},onMove:$=>{let I=C;if(k){let U=o();if(!U)return;let N=U.getBoundingClientRect();k={...k,endX:$.clientX-N.left,endY:$.clientY-N.top,moved:!0},r();return}if(!b)return;let R=$.clientX-b.startX,D=$.clientY-b.startY;if(!b.moved){if(Math.abs(R)<Mo&&Math.abs(D)<Mo)return;if(b.moved=!0,b.type==="pending"){m()||Math.abs(R)>=Math.abs(D)?b.type="horizontal":(b.type="vertical",c("grabbing"));let U=b.type==="horizontal"?"Time-shift clip":"Reorder layer";I.beginUndoBatch(U),b.batchOpen=!0,r()}else!b.batchOpen&&(b.type==="resize-left"||b.type==="resize-right")&&(I.beginUndoBatch("Resize clip"),b.batchOpen=!0)}let L=R*x(),q=ui(L);if(b.type==="horizontal"){if(b.clipType==="group"&&b.origChildStarts){let H=Math.min(...Object.values(b.origChildStarts)),Y=Math.max(q,-H);I.timeShiftGroupSet(b.clipId,Y,b.origChildStarts);return}let U=b.origStart+L,N=b.origDuration||0,V=u([U,U+N]),K=Math.max(0,V?U+V.shift:b.origStart+q);E(V?V.edge:null),I.updateClip(b.clipId,{start:K});return}if(b.type==="resize-right"){let U=b.origStart+b.origDuration+L,N=u([U]),V=N?N.edge:b.origStart+b.origDuration+q;E(N?N.edge:null),I.updateClip(b.clipId,{duration:Math.max(100,V-b.origStart)});return}if(b.type==="resize-left"){let U=b.origStart+L,N=u([U]),V=Math.max(0,N?N.edge:b.origStart+q);E(N?N.edge:null);let K=V-b.origStart,H=Math.max(100,b.origDuration-K);I.updateClip(b.clipId,{start:V,duration:H});return}if(b.type==="vertical"||b.type==="vertical-locked"){let U=o();if(!U)return;let N=U.getBoundingClientRect(),V=t(),K=$.clientY-N.top,H=Math.max(0,Math.min(V.length,Math.round(K/Ue)));H!==b.targetDisplayIdx&&(b.targetDisplayIdx=H,r())}},onUp:()=>{let $=C;if(k){let R=k;if(k=null,!R.moved){R.modKey||$.selectClips([],"set"),r();return}let D=hr(R,t(),x());$.selectClips(D,R.modKey?"append":"set"),r();return}if(!b)return;let I=b;if(b=null,E(null),c(""),!I.moved){I.batchOpen&&$.commitUndoBatch(),$.selectClip(I.clipId,I.modKey?"toggle":"set"),r();return}if(I.type==="vertical"||I.type==="vertical-locked"){let R=e()?.layers||[],D=t(),L=i(),q=L.includes(I.clipId)&&L.length>1?L.slice():[I.clipId],U=qi(I.clipId,R);for(let V of q)U.add(V);let N=At({rows:D,displayIdx:I.targetDisplayIdx,allLayers:R,sourceSet:U});U.size>1?$.moveLayers([...U],N):$.moveLayer(I.clipId,N)}I.batchOpen&&$.commitUndoBatch(),r()},cancel:()=>{b=null,k=null,E(null),c("")},dragInfo:()=>b,marqueeState:()=>k,marqueeRect:()=>{if(!k?.moved)return null;let $=Math.min(k.startX,k.endX),I=Math.min(k.startY,k.endY),R=Math.abs(k.endX-k.startX),D=Math.abs(k.endY-k.startY);return{x:$,y:I,w:R,h:D}}}};var Qu={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},Mc={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},Tc=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,Ec=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,$s=(e,{width:t,style:i,classes:o,tooltip:s,resizable:n,locked:r,filmstrip:c,fs:d,on:f})=>{let m=Qu[e.type]||"other",x=Mc[e.type]||"circle",b=e.type==="audio",k=!!c&&e.type==="video"&&!!e.src&&t>40,A=e.type==="group"?e.name||"Group":Re(e),E=e.animations||[],P=E.some(p=>p.range==="in"),u=E.some(p=>p.range==="out");return a`
    <div class="tl-clip tl-clip-${m} ${o} ${r?"is-locked":""} ${k?"has-strip":""}" style=${i} title=${r?`${s} \xB7 locked`:s} data-clip=${e.id}
      @mousedown=${p=>f.clipDown(p,e)}
      @contextmenu=${p=>f.clipContextMenu(p,e)}>
      ${k?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${c.slug} .inMs=${e.in||0} .spanMs=${Tc(e)}></studio-tl-filmstrip>
      `:""}
      ${b&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${d} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-left" style="width:${it}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${x} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${A}</span>`:""}
      ${P?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${u?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-right" style="width:${it}px;"></div>`:""}
    </div>
  `},Ju=(e,t)=>{let{msPerPx:i,timelineWidth:o,selectedClipIds:s,renamingId:n,isVerticalDrag:r,dragInfo:c,timeline:d,on:f}=t,m=s?.includes(e.id),x=!!e.hidden,b=Jt(d,e.id),k=Math.max(0,b.end-b.start),A=b.start/Math.max(i,.001),E=Math.max(4,k/Math.max(i,.001)),P=(d?.layers||[]).filter(w=>w.parentId===e.id).length,u=e.name||"Group",p=n===e.id,h=r&&c?.clipId===e.id,y=!!e.locked;return a`
    <div class="tl-row tl-group-row ${h?"is-dragging":""}"
      style="height:${tt}px;margin-bottom:${qe}px;">
      <div class="tl-label" style="width:${ie}px;flex:0 0 ${ie}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${w=>f.gripDown(w,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${x?"is-off":""}"
          title=${x?"Show group":"Hide group"}
          @click=${w=>f.toggleVisibility(w,e)}>
          <lc-icon name=${x?"eye-off":"eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${y?"is-on":""}" data-lock
          title=${y?"Unlock group":"Lock group"}
          @click=${w=>f.toggleLock(w,e)}>
          <lc-icon name=${y?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${e.collapsed?"Expand":"Collapse"}
          @click=${()=>f.toggleGroupCollapse(e)}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${p?Ec(e,f):a`
          <span class="tl-name" title=${u}
            @dblclick=${()=>f.startRename(e)}>${u}</span>
        `}
        <span class="tl-group-count">${P}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${w=>f.openMenu(w,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${o}px;flex:0 0 ${o}px;">
        ${P>0?$s(e,{width:E,style:`left:${A}px;width:${E}px;`,classes:`${m?"is-selected":""} ${x?"is-off":""}`,tooltip:`${u} \xB7 ${P} child${P===1?"":"ren"}`,resizable:!1,locked:y,filmstrip:null,fs:t.fs,on:f}):""}
      </div>
    </div>
  `},Zu=(e,t,i)=>{let{msPerPx:o,timelineWidth:s,selectedClipIds:n,renamingId:r,isVerticalDrag:c,dragInfo:d,on:f}=i,m=n?.includes(e.id),x=Mc[e.type]||"circle",b=re[e.type],k=e.type==="audio",A=k?e.muted:e.hidden,E=k?A?"volume-x":"volume-2":A?"eye-off":"eye",P=Re(e),u=e.start/Math.max(o,.001),p=Math.max(4,Tc(e)/Math.max(o,.001)),h=e.animations||[],y=`${b?.label||e.type}${h.length?" \xB7 "+h.map(S=>S.presetId).join(", "):""}${A?k?" \xB7 muted":" \xB7 hidden":""}`,w=r===e.id,v=ue(i.timeline.layers||[],e),g=c&&d&&(d.clipId===e.id||n.length>1&&n.includes(d.clipId)&&n.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${g?"is-dragging":""}"
      style="height:${tt}px;margin-bottom:${qe}px;">
      <div class="tl-label" style="width:${ie}px;flex:0 0 ${ie}px;padding-left:${t*mr}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${S=>f.gripDown(S,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${A?"is-off":""}"
          title=${k?A?"Unmute":"Mute":A?"Show":"Hide"}
          @click=${S=>f.toggleVisibility(S,e)}>
          <lc-icon name=${E} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${v?"is-on":""}" data-lock
          title=${v?"Unlock":"Lock"}
          @click=${S=>f.toggleLock(S,e)}>
          <lc-icon name=${v?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${x} size="11" class="tl-row-type"></lc-icon>
        ${w?Ec(e,f):a`
          <span class="tl-name" title=${P}
            @dblclick=${()=>f.startRename(e)}>${P}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${S=>f.openMenu(S,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${$s(e,{width:p,style:`left:${u}px;width:${p}px;`,classes:`${m?"is-selected":""} ${A?"is-off":""}`,tooltip:y,resizable:!0,locked:v,filmstrip:i.filmstrips?{slug:i.slug}:null,fs:i.fs,on:f})}
      </div>
    </div>
  `},Ic=(e,t)=>e.isGroup?Ju(e.layer,t):Zu(e.layer,e.depth,t),em=(e,t)=>{let{msPerPx:i,selectedClipIds:o,on:s,timeline:n}=t,r=e.clip,c=o?.includes(r.id),d=e.startMs/Math.max(i,.001),f=Math.max(6,e.durationMs/Math.max(i,.001)),m=e.subRow*(tt+2),x=r.type==="audio",b=e.isGroup?!!r.hidden:x?r.muted:r.hidden,k=e.isGroup?(n?.layers||[]).filter(P=>P.parentId===r.id).length:0,A=e.isGroup?r.name||"Group":Re(r),E=ue(n.layers||[],r);return $s(r,{width:f,style:`left:${d}px;width:${f}px;top:${m}px;height:${tt}px;`,classes:`tl-lane-clip ${c?"is-selected":""} ${b?"is-off":""}`,tooltip:e.isGroup?`${A} \xB7 ${k} child${k===1?"":"ren"}`:A,resizable:!e.isGroup,locked:E,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:s})},Pc=(e,t)=>{let{timelineWidth:i,on:o}=t,s=e.subRowCount*(tt+2)+qe,n=kc(e),r=e.id==="audio",c=r?n?"volume-x":"volume-2":n?"eye-off":"eye",d=r?n?"Unmute lane":"Mute lane":n?"Show lane":"Hide lane",f=_c(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${s}px;">
      <div class="tl-lane-label" style="width:${ie}px;flex:0 0 ${ie}px;">
        <button class="cr-row-eye ${n?"is-off":""}" data-lane-toggle title=${d}
          @click=${m=>o.toggleLane(m,e)}>
          <lc-icon name=${c} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${f?"is-on":""}" data-lane-lock title=${f?"Unlock lane":"Lock lane"}
          @click=${m=>o.toggleLaneLock(m,e)}>
          <lc-icon name=${f?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${e.icon} size="12"></lc-icon>
        <span class="tl-lane-name">${e.label}</span>
        <span class="tl-lane-count">${e.items.length}</span>
      </div>
      <div class="tl-strip-col" style="width:${i}px;flex:0 0 ${i}px;">
        ${e.items.map(m=>em(m,t))}
      </div>
    </div>
  `};var tm=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],Ac=({timelineStyle:e,zoom:t,hasSelection:i,canSplit:o,filmstrips:s,on:n})=>{let r=C;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${tm} value=${e} data-timeline-mode
        @change=${c=>{r.timelineStyle=c.detail.value}}></lc-segmented>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="scissors" tooltip="Split at playhead (Ctrl+B)" data-split ?disabled=${!o}
        @click=${()=>r.splitAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="flag" tooltip="Add marker (M)" data-marker-add
        @click=${()=>r.addMarkerAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="trash-2" tooltip="Delete selection" ?disabled=${!i}
        @click=${()=>r.deleteSelection()}></lc-button>
      <div class="tl-toolbar-spacer"></div>
      <lc-button ghost size="sm" iconOnly icon="film" tooltip=${s?"Hide filmstrips":"Show filmstrips"} data-filmstrips
        aria-pressed=${s?"true":"false"} @click=${()=>{r.timelineFilmstrips=!s}}></lc-button>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=So}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(So)} max=${Math.log2(Co)} step="0.05" .value=${Math.log2(t)}
        @input=${c=>r.setTimelineZoom(2**c.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=Co}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>n.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var im=16,Rc=T({tag:"studio-timeline-view",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:l.object(),timelineStyle:l.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:l.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:l.boolean({defaultValue:!0,sync:"studioDoc"}),slug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:l.object({reactive:!1,defaultValue:null}),_scrubRect:l.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=Cc({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:i=>{document.body.style.cursor=i},getPlayheadMs:()=>this.playheadMs,onSnapGuide:i=>{this.snapGuideMs=i??-1}});let e=i=>{this._scrubRect?this._scrubTo(i.clientX):this._dragCtl.onMove(i)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return fr(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return Zt(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-ie-im;C.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),C.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let i=C;this.selectedClipIds.includes(t.id)||i.selectClip(t.id,"set"),We(t,{x:e.clientX,y:e.clientY},{onRename:o=>this._startRename(o)})},_openRowMenu(e,t){e.stopPropagation(),C.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();We(t,{x:i.left,y:i.bottom+4},{onRename:o=>this._startRename(o)})},_dropContext(e){return Il({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!Gt(t))return;e.preventDefault(),t.dropEffect="copy";let i=this._dropContext(e);i&&(this.dropPreview=i)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=Xt(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let i=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let o=Pl({rows:this._displayRows(),displayIdx:i.displayIdx,allLayers:this.timeline?.layers||[]});C.addClipsAt(t,i.ms,o)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),He(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>C.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let i=this.timeline?.meta?.duration||0,o=Math.max(0,Math.min(i,Math.round((e-t.left)*this._msPerPx())));C.scrub(o)},_toggleVisibility(e,t){let i=C;e.stopPropagation(),e.preventDefault(),t.type==="audio"?i.updateClip(t.id,{muted:!t.muted}):i.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),C.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),C.setLaneLocked(t.items.map(i=>i.clip.id),!t.items.every(i=>i.clip.locked))},_toggleLane(e,t){let i=C;e.stopPropagation();let o=t.items.map(s=>s.clip.id);t.id==="audio"?i.setLaneMuted(o,!t.items.every(s=>s.clip.muted)):i.setLaneVisibility(o,t.items.every(s=>s.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&C.updateClip(e.id,{name:i||null})},_toggleGroupCollapse(e){e.type==="group"&&C.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:ae(),on:{gripDown:(t,i)=>this._onGripDown(t,i),clipDown:(t,i)=>this._onClipDown(t,i),clipContextMenu:(t,i)=>this._onClipContextMenu(t,i),toggleVisibility:(t,i)=>this._toggleVisibility(t,i),toggleLock:(t,i)=>this._toggleLock(t,i),openMenu:(t,i)=>this._openRowMenu(t,i),startRename:t=>this._startRename(t),commitRename:(t,i)=>this._commitRename(t,i),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:o}){return a`
      <div class="tl-scale-row" style="height:${ur}px;">
        <div class="tl-label-gutter" style="width:${ie}px;flex:0 0 ${ie}px;"></div>
        <div class="tl-scale" data-ruler style="width:${i}px;flex:0 0 ${i}px;"
          @mousedown=${s=>this._onScaleDown(s)}>
          ${e.minor.map(s=>a`<div class="tl-tick is-minor" style="left:${s.px}px;"></div>`)}
          ${e.major.map(s=>a`
            <div class="tl-tick" style="left:${s.px}px;"></div>
            <span class="tl-tick-label" style="left:${s.px+3}px;">${s.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(s=>a`
            <button class="tl-marker" data-marker=${s.id} style="left:${s.ms/t}px;"
              title=${s.label?`${s.label} \xB7 ${Ji(s.ms)}`:Ji(s.ms)}
              @mousedown=${n=>n.stopPropagation()}
              @click=${()=>C.scrub(s.ms)}
              @contextmenu=${n=>this._onMarkerContextMenu(n,s)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${o}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:i}){let o=this.playheadMs/t,s=ie+i,n=$c(this.timeline),r={msPerPx:t,timelineWidth:i,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:ae(),timeline:this.timeline,on:{clipDown:(c,d)=>this._onClipDown(c,d),clipContextMenu:(c,d)=>this._onClipContextMenu(c,d),toggleLane:(c,d)=>this._toggleLane(c,d),toggleLaneLock:(c,d)=>this._toggleLaneLock(c,d)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${s}px;"
        @dragover=${c=>this._onAssetDragOver(c)}
        @dragleave=${c=>this._onAssetDragLeave(c)}
        @drop=${c=>this._onAssetDrop(c)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:o})}
        <div class="tl-rows tl-lanes" style="min-width:${s}px;">
          ${n.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${n.map(c=>Pc(c,r))}
          <div class="tl-row-playhead" style="left:${ie+o}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${ie+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:i}){let o=this._displayRows(),s=this.playheadMs/t,n=ie+i,r=this._dragCtl?.dragInfo?.(),c=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),d=c?r:null,f=c?r.targetDisplayIdx*Ue-Math.floor(qe/2)-1:null,m=this.dropPreview,x=m?ie+m.ms/t:null,b=m?m.displayIdx*Ue-Math.floor(qe/2)-1:0,k=this._rowCtx({msPerPx:t,timelineWidth:i,isVerticalDrag:c,dragInfo:d}),A=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${n}px;"
        @dragover=${E=>this._onAssetDragOver(E)}
        @dragleave=${E=>this._onAssetDragLeave(E)}
        @drop=${E=>this._onAssetDrop(E)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s})}
        <div class="tl-rows" style="min-width:${n}px;" @mousedown=${E=>this._onRowsDown(E)}>
          ${o.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${o.map(E=>Ic(E,k))}
          ${f!=null?a`<div class="tl-drop-indicator" style="top:${f}px;"></div>`:""}
          ${A?a`<div class="tl-marquee" style="left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${ie+s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${ie+this.snapGuideMs/t}px;"></div>`:""}
          ${x!=null?a`
            <div class="tl-drop-time" style="left:${x}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,b??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),i=this._timelineWidth(),s={ticks:Sc({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:i};return a`
      ${Ac({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(n=>C.canSplitLayer(n,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${n=>this._onWheel(n)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(s):this._renderLayers(s)}
      </div>
    `}});var Dc=({timeline:e,tool:t,safeGuide:i,selectedClipIds:o,drillInId:s,playheadMs:n,canvas:r,assets:c,marquee:d,guides:f,on:m})=>{let x=()=>{let P=e?.meta;if(!i||!P?.width||!P?.height)return"";let u=P.height/P.width,p,h;if(u>=.99&&u<=1.4){let y=(1-P.width/P.height)/2*100;p={top:y,bottom:y,left:6,right:6},h="square-safe"}else if(u>1.6)p={top:7,bottom:20,left:5,right:12},h="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${p.top}%;bottom:${p.bottom}%;left:${p.left}%;right:${p.right}%;">
        <span class="safe-label">${h}</span>
      </div>
    `},b=()=>{let P=d;if(!P||!e)return"";let u=e.meta,p=Math.min(P.startX,P.endX),h=Math.min(P.startY,P.endY),y=Math.abs(P.endX-P.startX),w=Math.abs(P.endY-P.startY);return a`
      <div class="marquee" style="left:${p/u.width*100}%;top:${h/u.height*100}%;width:${y/u.width*100}%;height:${w/u.height*100}%;"></div>
    `},k=()=>{if(!f?.length||!e)return"";let P=e.meta;return a`
      <div class="sel-overlay">
        ${f.map(u=>u.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${u.pos/P.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${u.pos/P.height*100}%;"></div>`)}
      </div>
    `},A=()=>{if(t!=="select"||!e)return"";let P=e.meta,u=r?.getContext?.("2d"),p=new Set(o||[]),h=[];for(let y of e.layers||[]){if(!y||y.hidden||p.has(y.id)||y.type==="audio"||y.type==="color-bg"||y.type==="group"||n<(y.start||0)||n>=(y.start||0)+(y.duration||0))continue;let w=Ve(y,P,u||null,c);if(!w)continue;(w.x+w.w<0||w.x>P.width||w.y+w.h<0||w.y>P.height)&&h.push({...w,id:y.id})}return h.length?a`
      <div class="sel-overlay">
        ${h.map(y=>a`
          <div class="offcanvas-box"
            style="left:${y.x/P.width*100}%;top:${y.y/P.height*100}%;width:${y.w/P.width*100}%;height:${y.h/P.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${w=>m.bodyDown(w,y.id)}></div>
        `)}
      </div>
    `:""},E=()=>{if(!o.length||!e)return"";let P=e.meta,u=r?.getContext?.("2d"),p=o.find(w=>yo(e,w)?.type==="group");if(p&&!s){let v=(e.layers||[]).filter(R=>R.parentId===p).filter(R=>n>=(R.start||0)&&n<(R.start||0)+(R.duration||0)),g=wt(v,P,u||null,c);if(!g)return"";let S=`${g.x/P.width*100}%`,O=`${g.y/P.height*100}%`,$=`${g.w/P.width*100}%`,I=`${g.h/P.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${S};top:${O};width:${$};height:${I};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${v.length}</div>
          </div>
        </div>
      `}let h=[];for(let w of o){let v=yo(e,w);if(!v||v.type==="audio"||v.type==="color-bg"||v.type==="group"||n<v.start||n>=v.start+v.duration)continue;let g=Ve(v,P,u,c);g&&h.push({...g,id:w,locked:ue(e.layers||[],v)})}if(!h.length)return"";let y=h.length===1;return a`
      <div class="sel-overlay">
        ${h.map(w=>{let v=`${w.x/P.width*100}%`,g=`${w.y/P.height*100}%`,S=`${w.w/P.width*100}%`,O=`${w.h/P.height*100}%`,$=w.rotation?`transform:rotate(${w.rotation}deg);`:"";return a`
            <div class="sel-box ${w.locked?"is-locked":""}" style="left:${v};top:${g};width:${S};height:${O};${$}"
              @mousedown=${I=>m.bodyDown(I,w.id)}>
              <div class="sel-badge">${Math.round(w.w)}×${Math.round(w.h)}${w.locked?" \xB7 Locked":""}</div>
              ${y&&!w.locked?a`
                <div class="sel-handle sel-handle-tl" @mousedown=${I=>m.handleDown(I,"tl",w.id)}></div>
                <div class="sel-handle sel-handle-tr" @mousedown=${I=>m.handleDown(I,"tr",w.id)}></div>
                <div class="sel-handle sel-handle-bl" @mousedown=${I=>m.handleDown(I,"bl",w.id)}></div>
                <div class="sel-handle sel-handle-br" @mousedown=${I=>m.handleDown(I,"br",w.id)}></div>
                <div class="sel-rot" @mousedown=${I=>m.handleDown(I,"rotate",w.id)}>
                  <lc-icon name="rotate-cw" size="10"></lc-icon>
                </div>
              `:""}
            </div>
          `})}
      </div>
    `};return[x(),E(),A(),b(),k()]};var om=new Set(["done","error","cancelled"]),jc=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",Oc=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),zc=e=>!!e&&!om.has(e.stage);var sm=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],ks=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,ct=(e,t,i)=>a`
  <button class="export-action" @click=${i}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,_s=e=>e.map(t=>({value:t.id,label:t.label})),nm=({meta:e,renderProgress:t,renderScaleId:i,renderFps:o,renderSpeed:s,renderNoAudio:n})=>{let r=C,c=Oc(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${_s(_o(e||void 0))} .value=${i}
        @change=${d=>{r.renderScaleId=String(d.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${_s(or(e||void 0))} .value=${o}
        @change=${d=>{r.renderFps=String(d.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${sm} .value=${s}
        @change=${d=>{r.renderSpeed=String(d.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${n}
        @change=${d=>{r.renderNoAudio=!!d.detail.checked}}></lc-switch>
    </div>
    ${zc(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${jc(t)}</div>
    ${c!=null?a`<lc-progress-bar size="sm" value=${c} max="100"></lc-progress-bar>`:""}
  `},rm=({project:e,pages:t,exportScaleId:i})=>{let o=C,s=e?.kind||"video";return s==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${_s(_o(t[0]?.meta))} .value=${i}
          @change=${n=>{o.exportScaleId=String(n.detail.value)}}></lc-select>
      </div>
      ${ct("download","Download slides",()=>o.downloadEachCarousel())}
      ${ct("file-archive","Download .zip",()=>o.downloadCarousel())}
    `:s==="image"?ct("image-down","Export image\u2026",()=>o.openModal("image-export")):a`
    ${ct("image-down","Export frame (PNG)",()=>o.exportPng())}
    ${ct("file-output","Export .otio",()=>o.exportOtio())}
    ${ct("monitor-dot","Record screen\u2026",()=>o.openModal("recorder"))}
  `},am=({slug:e,renders:t,renderThumbs:i})=>{let o=C;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
    <div class="flex flex-col gap-1.5">
      ${t.map(s=>a`
        <div class="render-row">
          <div class="render-thumb ${s.kind==="png"?"is-png":"is-mp4"}"
            style=${i[s.id]?`background-image:url(${i[s.id]});background-size:cover;background-position:center;`:""}>
            ${i[s.id]?"":a`<lc-icon name=${s.kind==="png"?"image":"film"} size="16"></lc-icon>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold">${s.kind==="png"?"PNG":"MP4"} · ${s.width}×${s.height}</div>
            <div class="text-muted font-mono text-2xs truncate">${s.id}</div>
          </div>
          <div class="flex-none text-right">
            <div class="text-2xs text-muted">${Math.round((s.size||0)/1024)} KB</div>
            <div class="flex gap-0.5 mt-0.5">
              <button class="row-action" title="Create post from this render" @click=${()=>o.createPostFromRender(s)}>
                <lc-icon name="send" size="11"></lc-icon>
              </button>
              <button class="row-action" title="Download" @click=${()=>o.downloadRender(s)}>
                <lc-icon name="download" size="11"></lc-icon>
              </button>
              ${s.hasCover?a`
                <button class="row-action" title="Download cover.jpg (upload as the IG cover)"
                  @click=${()=>o.downloadUri(In(e,s.id,"cover.jpg"),`${e}-${s.id}-cover.jpg`)}>
                  <lc-icon name="camera" size="11"></lc-icon>
                </button>
              `:""}
              <button class="row-action" title="Delete render" @click=${()=>o.deleteRender(s.id)}>
                <lc-icon name="trash-2" size="11"></lc-icon>
              </button>
            </div>
          </div>
        </div>
      `)}
    </div>
  `},Lc=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?ks("Render",nm(e)):""}
        ${ks(t==="video"?"More":"Export",rm(e))}
        ${ks(e.renders.length?`History \xB7 ${e.renders.length}`:"History",am(e))}
      </div>
    </lc-popover>
  `};var Fc=({canUndo:e,canRedo:t,undoLabel:i,redoLabel:o})=>{let s=C;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${i}`:"Undo"} tooltipPosition="bottom" @click=${()=>s.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${o}`:"Redo"} tooltipPosition="bottom" @click=${()=>s.redo()}></lc-button>
  `},lm=e=>{let t=C,{template:i,saveLabel:o}=e;return a`
    <header class="project-header is-template" data-template-header>
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>t.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${i.name} .onSave=${s=>t.renameTemplateDoc(s)}></lc-editable>
      </div>
      <lc-tag size="xs" variant="primary">${i.kindName} template</lc-tag>
      <div class="save-state" data-save-state>${o?a`<span class="save-dot ${o.startsWith("Saved")?"is-saved":""}"></span>${o}`:""}</div>
      <div class="flex-1 min-w-0"></div>
      ${i.outputs.length>1?a`
        <lc-segmented size="sm" data-template-outputs .options=${i.outputs.map(s=>({value:s.name,label:s.label}))} value=${i.output}
          @change=${s=>t.openTemplateOutput(s.detail.value)}></lc-segmented>
      `:""}
      <lc-switch size="sm" label="Sample" data-template-preview ?checked=${e.templatePreviewOn}
        @change=${s=>t.setTemplatePreview(s.detail.checked)}></lc-switch>
      <div class="header-divider"></div>
      ${Fc(e)}
    </header>
  `},Vc=e=>{let{project:t,slug:i,template:o,saveLabel:s,canUndo:n,canRedo:r,undoLabel:c,redoLabel:d,exporting:f,exportIndex:m,exportTotal:x,exportPct:b,exportPanel:k,on:A}=e;if(o)return lm({...e,template:o});let E=C,P=[{label:"Rename",icon:"pencil",onClick:()=>A.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>E.duplicateProject()},...B.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>E.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>E.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>E.deleteProject()}],u=f?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${m}/${x}${b?` \xB7 ${b}%`:""}</div>`:a`<div class="save-state" data-save-state>${s?a`<span class="save-dot ${s.startsWith("Saved")?"is-saved":""}"></span>${s}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>E.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||i} .onSave=${p=>E.commitRename(p)}></lc-editable>
      </div>
      ${u}
      <div class="flex-1 min-w-0"></div>
      ${Fc({canUndo:n,canRedo:r,undoLabel:c,redoLabel:d})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>E.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${p=>A.query("#pv-export-panel")?.toggle(p.currentTarget)}>Export</lc-button>
        ${Lc(k)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${p=>A.query("#pv-overflow-menu")?.toggle(p.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${P}></lc-dropdown>
      </div>
    </header>
  `};var Bc=({tool:e,browserCollapsed:t,selectionLabel:i})=>{let o=C;return a`
    <div class="toolbar">
      <button class="tool-button" data-browser-toggle
        title=${t?"Show browser":"Hide browser"}
        @click=${()=>{o.browserCollapsed=!t}}>
        <lc-icon name=${t?"panel-left-open":"panel-left-close"} size="15"></lc-icon>
      </button>
      <div class="toolbar-divider"></div>
      <button class="tool-button ${e==="select"?"is-active":""}" title="Select" @click=${()=>{o.tool="select"}}>
        <lc-icon name="mouse-pointer-2" size="15"></lc-icon>
      </button>
      <button class="tool-button" title="Insert" data-insert-open @click=${()=>o.openInsertBrowser(o.insertTab)}>
        <lc-icon name="plus" size="15"></lc-icon>
      </button>
      <div class="toolbar-spacer"></div>
      ${i?a`<span class="toolbar-selection">${i}</span>`:""}
    </div>
  `};var Nc=({meta:e,project:t,playing:i,loop:o,playheadMs:s,editingDuration:n,zoomLabel:r,safeGuide:c,on:d})=>{let f=C,m=(t?.kind||"video")==="video";return a`
    <div class="transport">
      ${m?a`
        <button class="play-button ${i?"is-playing":""}"
          title=${i?"Pause (Space)":"Play (Space)"}
          @click=${()=>f.togglePlay()}>
          <lc-icon name=${i?"pause":"play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${o?"is-on":""}"
          title=${o?"Loop on":"Loop off"}
          @click=${()=>f.loop=!o}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        <span class="timecode">
          <span class="text-primary">${ni(s)}</span><span class="text-muted"> / </span>${n?a`
            <input type="number" min="1" step="0.1"
              class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
              .value=${(e.duration/1e3).toFixed(1)}
              @keydown=${x=>{x.key==="Enter"&&f.commitDuration(x.target.value),x.key==="Escape"&&(f.editingDuration=!1)}}
              @blur=${x=>f.commitDuration(x.target.value)} />
          `:a`
            <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
              @click=${()=>f.editingDuration=!0}>${ni(e.duration)}</span>
          `}
        </span>
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>f.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${t?.coverMs!=null?"is-on":""}"
          title=${t?.coverMs!=null?`Cover frame: ${ni(t.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>f.setCover()}>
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
          @click=${()=>{f.safeGuide=!c}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var qc=({saving:e,dirty:t,savedAt:i,now:o=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!i)return"";let s=Math.max(0,o-i);return s<1e4?"Saved just now":s<6e4?`Saved ${Math.floor(s/1e3)} s ago`:s<36e5?`Saved ${Math.floor(s/6e4)} min ago`:s<864e5?`Saved ${Math.floor(s/36e5)} h ago`:"Saved earlier"};var Uc=({getTimeline:e,getAssets:t,getPlayheadMs:i,getSelectedIds:o,getTool:s,getDrillInId:n,getCanvas:r,$requestUpdate:c})=>{let d=null,f=null,m=[],x=()=>f,b=()=>m,k=(v,g,S,O,$,I)=>{let R=S.width,D=S.height,L=[v.x,v.x+v.w/2,v.x+v.w],q=[v.y,v.y+v.h/2,v.y+v.h],U=[0,R/2,R],N=[0,D/2,D],V=i();for(let se of g.layers||[]){if(!se||$.has(se.id)||se.hidden||se.type==="color-bg"||se.type==="audio"||se.type==="group"||V<(se.start||0)||V>=(se.start||0)+(se.duration||0))continue;let Z=Ve(se,S,O,t());Z&&(U.push(Z.x,Z.x+Z.w/2,Z.x+Z.w),N.push(Z.y,Z.y+Z.h/2,Z.y+Z.h))}let K=(se,Z)=>{let xe=null;for(let zt of se)for(let mt of Z){let ft=Math.abs(zt-mt);ft<=I&&(!xe||ft<xe.d)&&(xe={d:ft,delta:mt-zt,pos:mt})}return xe},H=K(L,U),Y=K(q,N),oe=[];return H&&oe.push({axis:"x",pos:H.pos}),Y&&oe.push({axis:"y",pos:Y.pos}),{dx:H?H.delta:0,dy:Y?Y.delta:0,guides:oe}},A=v=>{let g=C,S=e();if(s()!=="select"||!S)return;let O=r();if(!O)return;let $=O.getBoundingClientRect();if($.width===0||$.height===0)return;let I=S.meta,R={x:(v.clientX-$.left)*(I.width/$.width),y:(v.clientY-$.top)*(I.height/$.height)},D=O.getContext("2d"),L=i(),q=oi(S,D,t(),R,L),U=v.shiftKey||v.metaKey||v.ctrlKey,N=o(),V=U?null:N.find(K=>je(S,K)?.type==="group"&&E(S,K,R,D));if(V){P(v,V,q?.parentId===V?q.id:"");return}if(q){if(U){g.selectClip(q.id,"toggle");return}let K=q.parentId&&N.includes(q.parentId);if(q.parentId&&!K){g.selectClip(q.parentId),P(v,q.parentId,"");return}g.setDrillInId(""),g.selectClip(q.id),P(v,q.id,"");return}f={startX:R.x,startY:R.y,endX:R.x,endY:R.y,modKey:v.shiftKey||v.metaKey||v.ctrlKey},c()},E=(v,g,S,O)=>{let $=i(),I=(v.layers||[]).filter(D=>D.parentId===g&&!D.hidden&&$>=(D.start||0)&&$<(D.start||0)+(D.duration||0)),R=wt(I,v.meta,O,t());return!!R&&S.x>=R.x&&S.x<=R.x+R.w&&S.y>=R.y&&S.y<=R.y+R.h},P=(v,g,S)=>{let O=C,$=e();if(s()!=="select"||!$)return;v.preventDefault(),v.stopPropagation();let I=$.layers||[],R=o().slice();R.includes(g)||(O.selectClip(g),R=[g]),R=O.expandedSelectionIds(R,I).filter(L=>!ue(I,je($,L)));let D=R.map(L=>{let q=je($,L);return q?.box?{id:L,box:{...q.box}}:null}).filter(Boolean);!D.length&&!S||(O.beginUndoBatch("Move on canvas"),d={type:"body",startX:v.clientX,startY:v.clientY,snapshot:D,drillTo:S,moved:!1})};return{onCanvasDown:A,onBodyDown:(v,g)=>P(v,g,""),onHandleDown:(v,g,S)=>{let O=e();if(O&&ue(O.layers||[],je(O,S))||!O)return;v.preventDefault(),v.stopPropagation();let $=je(O,S);if(!$)return;let R=r()?.getContext?.("2d"),D=Ve($,O.meta,R,t());D&&(C.beginUndoBatch(g==="rotate"?"Rotate on canvas":"Resize on canvas"),d={type:g==="rotate"?"rotate":"scale",handle:g,clipId:S,startX:v.clientX,startY:v.clientY,centerX:D.x+D.w/2,centerY:D.y+D.h/2,origRotation:$.rotation||0,origScale:typeof $.scale=="number"?$.scale:1,origBox:{...$.box||{}},origFontSize:Number($.fontSize)||64,origDiag:Math.max(20,Math.hypot(D.w,D.h))})},onMove:v=>{let g=C,S=e();if(!S)return;let O=r();if(!O)return;let $=O.getBoundingClientRect();if($.width===0)return;let I=S.meta,R=I.width/$.width,D=I.height/$.height;if(f){f={...f,endX:(v.clientX-$.left)*R,endY:(v.clientY-$.top)*D},c();return}if(d){if(d.type==="body"){if(!d.moved&&Math.hypot(v.clientX-d.startX,v.clientY-d.startY)<3)return;d.moved=!0;let L=(v.clientX-d.startX)*R,q=(v.clientY-d.startY)*D,U=0,N=0;if(m=[],d.snapshot.length&&!v.altKey){let V=O.getContext("2d"),K=d.snapshot.flatMap(Y=>{let oe=je(S,Y.id);if(!oe?.box)return[];let se=Y.box.x,Z=Y.box.y;return[{...oe,box:{...Y.box,x:(se??.5)+L/I.width,y:(Z??.5)+q/I.height}}]}),H=wt(K,I,V,t());if(H){let Y=k(H,S,I,V,new Set(d.snapshot.map(oe=>oe.id)),6*R);U=Y.dx,N=Y.dy,m=Y.guides}}for(let V of d.snapshot){let K=V.box.x,H=V.box.y,Y=(K??.5)+(L+U)/I.width,oe=(H??.5)+(q+N)/I.height;g.updateClip(V.id,{box:{...V.box,x:Y,y:oe}})}c();return}if(d.type==="scale"){let L=(v.clientX-$.left)*R,q=(v.clientY-$.top)*D,U=Math.hypot(L-d.centerX,q-d.centerY)*2,N=Math.max(.05,U/d.origDiag),V=je(S,d.clipId);if(!V)return;if(V.type==="shape"){let K=d.origBox.w,H=d.origBox.h,Y=Math.max(10/I.width,(K??.2)*N),oe=Math.max(10/I.height,(H??.2)*N);g.updateClip(V.id,{box:{...d.origBox,w:Y,h:oe}})}else if(V.type==="image"||V.type==="video"){let K=Math.max(.1,d.origScale*N);g.updateClip(V.id,{scale:K})}else if(V.type==="text"||V.type==="captions"){let K=Math.max(8,Math.round(d.origFontSize*N));g.updateClip(V.id,{fontSize:K})}else{let K=Math.max(.1,d.origScale*N);g.updateClip(V.id,{scale:K})}c();return}if(d.type==="rotate"){let L=(v.clientX-$.left)*R,q=(v.clientY-$.top)*D,U=(d.startX-$.left)*R,N=(d.startY-$.top)*D,V=Math.atan2(N-d.centerY,U-d.centerX),K=Math.atan2(q-d.centerY,L-d.centerX),H=d.origRotation+(K-V)*180/Math.PI;v.shiftKey&&(H=Math.round(H/15)*15),H=H%360,H>180&&(H-=360),H<-180&&(H+=360),g.updateClip(d.clipId,{rotation:Math.round(H)}),c()}}},onUp:()=>{let v=C;if(d){let g=d.type==="body"&&!d.moved?d.drillTo:"";d=null,m=[],v.scheduleSave(),v.commitUndoBatch(),g&&(v.setDrillInId(g),v.selectClip(g)),c();return}if(f){let g=f;f=null;let S=Math.min(g.startX,g.endX),O=Math.min(g.startY,g.endY),$=Math.max(g.startX,g.endX),I=Math.max(g.startY,g.endY),R=$-S,D=I-O;if(R<4&&D<4){g.modKey||v.selectClip(""),c();return}let L=e(),U=r()?.getContext?.("2d"),N=L.meta,V=i(),K=[];for(let H of L.layers||[]){if(H.hidden||ue(L.layers||[],H)||H.type==="color-bg"||H.type==="audio"||H.type==="group"||V<H.start||V>=H.start+H.duration)continue;let Y=Ve(H,N,U,t());Y&&Y.x<$&&Y.x+Y.w>S&&Y.y<I&&Y.y+Y.h>O&&K.push(H.id)}v.selectClips(K,g.modKey?"append":"set"),c()}},cancel:()=>{d=null,f=null,m=[]},marqueeState:x,alignGuides:b}};var Hc=T({tag:"studio-project-view",mixins:[Vi("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:l.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:l.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),assetsReady:l.boolean({defaultValue:!1,sync:"studioDoc"}),assets:l.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:l.array({defaultValue:[],sync:"studioDoc"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),playing:l.boolean({defaultValue:!1,sync:"studioDoc"}),loop:l.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:l.string({defaultValue:"",sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),exporting:l.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:l.number({defaultValue:0,sync:"studioDoc"}),exportTotal:l.number({defaultValue:0,sync:"studioDoc"}),exportPct:l.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:l.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:l.number({defaultValue:0,sync:"studioDoc"}),renderProgress:l.object({defaultValue:null,sync:"studioDoc"}),renders:l.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:l.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:l.string({defaultValue:"project",sync:"studioDoc"}),renderFps:l.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:l.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:l.boolean({defaultValue:!1,sync:"studioDoc"}),modal:l.string({defaultValue:"",sync:"studioDoc"}),modalPayload:l.object({defaultValue:{},sync:"studioDoc"}),tool:l.string({defaultValue:"select",sync:"studioDoc"}),zoom:l.number({defaultValue:0,sync:"studioDoc"}),safeGuide:l.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:l.boolean({defaultValue:!1,sync:"studioDoc"}),saving:l.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:l.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),canUndo:l.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:l.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:l.string({defaultValue:"",sync:"studioDoc"}),redoLabel:l.string({defaultValue:"",sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),now:0,_clock:l.number({reactive:!1,defaultValue:0}),_canvasCtl:l.object({reactive:!1,defaultValue:null}),_io:l.object({reactive:!1,defaultValue:null})},async connected(){let e=C;this._canvasCtl=Uc({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=o=>this._canvasCtl.onMove(o),i=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",i),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",i)]),this._io=new IntersectionObserver(o=>{o[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview())]),!!(await et()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?Qt(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let i=e.currentTarget.closest(".project-view-root");if(i===null)return;let o=`phone-${t}`,s=i.classList.contains(o);i.classList.toggle(o,!s)},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return C.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await C.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel()},_drawPreview(){let e=C;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),i=e.resolvedTimeline();!t||!i||(t.width=i.meta.width,t.height=i.meta.height,On(t.getContext("2d"),i,e.playheadNow(),e.assets))},_onAssetDragOver(e){Gt(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=Xt(e.dataTransfer);t&&(e.preventDefault(),C.dropAssets(t))},_onRecorded(e){return C.addRecording(e.detail||{})},_onImageExport(e){return C.exportImage(e.detail||{})},_onKey(e){let t=C,i=e.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let o=e.metaKey||e.ctrlKey;if(o&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(o&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!o&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let i=48,o=Math.max(0,e.clientWidth-i),s=Math.max(0,e.clientHeight-i);return o===0||s===0?1:Math.min(o/t.width,s/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,i){this._canvasCtl.onHandleDown(e,t,i)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=C,i=this.timeline,o=this.querySelector("canvas");if(!i||!o)return;let s=o.getBoundingClientRect();if(!s.width||!s.height)return;let n=i.meta,r={x:(e.clientX-s.left)*(n.width/s.width),y:(e.clientY-s.top)*(n.height/s.height)},c=oi(i,o.getContext("2d"),t.assets,r,t.playheadNow());c&&(e.preventDefault(),t.selectClip(c.id),We(c,{x:e.clientX,y:e.clientY},{onRename:async d=>{let f=await Q.prompt("Rename layer",{value:d.name||""});f!=null&&t.updateClip(d.id,{name:f.trim()||null})}}))},render(){let e=C;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:i}=t,o=sr(i.width,i.height),s=this.project?.kind||"video",n=s==="carousel",r=s==="image",c=r||n,d=this.zoom>0,f=d?`width:${i.width*this.zoom}px;height:${i.height*this.zoom}px;`:`aspect-ratio:${i.width}/${i.height};`;return a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${Vc({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:qc({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:i,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:m=>this.querySelector(m)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${Bc({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?Re(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${d?"is-zoomed":""}"
                @mousedown=${m=>this._onCanvasDown(m)}
                @contextmenu=${m=>this._onCanvasContextMenu(m)}
                @dragover=${m=>this._onAssetDragOver(m)}
                @drop=${m=>this._onAssetDrop(m)}>
                <div class="canvas-frame" style=${f}>
                  <canvas style="background:${i.background||"#000"};"></canvas>
                  ${Dc({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(m,x)=>this._onBodyDown(m,x),handleDown:(m,x,b)=>this._onHandleDown(m,x,b)}})}
                  <div class="canvas-badge">
                    <span class="text-primary">●</span> ${i.width}×${i.height} · ${o} · ${this._zoomLabel()}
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
              ${Nc({meta:i,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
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
    `}});F("lc-badge",Br);F("lc-container",Nr);F("lc-divider",qr);F("lc-draggable",Ur);F("lc-droparea",Hr);F("lc-flex",Wr);F("lc-icon",ea);F("lc-card",ta);F("lc-color-picker",oa);F("lc-dropdown",aa);F("lc-empty-state",ca);F("lc-join",da);F("lc-label",pa);F("lc-form",_a);F("lc-input",Sa);F("lc-media-card",Ca);F("lc-modal",Ma);F("lc-number-input",Ta);F("lc-popover",Ea);F("lc-progress-bar",Ia);F("lc-segmented",Pa);F("lc-sidebar-section",Aa);F("lc-slider",Ra);F("lc-split-pane",Da);F("lc-switch",Oa);F("lc-tag",za);F("lc-select",La);F("lc-textarea",Fa);F("lc-tile",Va);F("lc-toolbar",Ba);F("lc-tooltip",Na);F("lc-link",Ua);F("lc-button",Ha);F("lc-editable",Wa);F("lc-tree",Ka);F("lc-tree-item",Ya);F("studio-captions-panel",tl);F("studio-carousel-filmstrip",il);F("studio-design-swap-modal",dl);F("studio-filter-strip",ul);F("studio-filter-stack",ml);F("studio-font-picker",fl);F("studio-image-export-modal",hl);F("studio-insert-browser",El);F("studio-layer-panel",Dl);F("studio-props-editor",Hl);F("studio-save-snippet-modal",Wl);F("studio-screen-recorder",Kl);F("studio-snippet-fill-modal",Yl);F("studio-template-fill-strip",Gl);F("studio-inspector",mc);F("studio-template-swap-modal",fc);F("studio-tl-filmstrip",wc);F("studio-timeline-view",Rc);F("studio-project-view",Hc);xa(e=>e==="lc-accordion"?import("./accordion-QKU6HPIU.js").then(t=>F("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-O77O73JO.js").then(t=>F("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-FKIVEI3J.js").then(t=>F("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-DEP6WLMB.js").then(t=>F("lc-week-hours",t.default)):Promise.resolve());var Wc={"/":{name:"image-projects",title:"Image",view:"image-projects-page"},"/project/:slug":{name:"image-project",title:"Image",view:"image-project-page"},"/templates":{name:"image-templates",title:"Image",view:"image-templates-page"}};var cm=()=>{let e=document.getElementById("image-dialogs");return e===null&&(e=document.createElement("div"),e.id="image-dialogs",document.body.append(e)),e},Kc=()=>{let e=vo.value,t=cm();if(e===null){t.replaceChildren();return}let i=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="image-dialog-title">${i?"Confirm":"Enter a value"}</h2>
      <p class="image-dialog-text"></p>
      ${i?"":'<input class="image-dialog-input" type="text" />'}
      <div slot="footer" class="image-dialog-actions">
        <lc-button class="image-dialog-cancel">Cancel</lc-button>
        <lc-button class="image-dialog-confirm" variant="${i&&e.danger?"danger":"primary"}">${i?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let o=t.querySelector(".image-dialog-text");o!==null&&(o.textContent=e.text);let s=t.querySelector(".image-dialog-input");s!==null&&e.kind==="prompt"&&(s.value=e.value,s.placeholder=e.placeholder);let n=t.querySelector("lc-modal");n!==null&&(n.open=!0);let r=()=>{i?Q.settle(!0):Q.settle(s===null?e.value:s.value)},c=()=>Q.settle(i?!1:null);t.querySelector(".image-dialog-cancel")?.addEventListener("click",c),t.querySelector(".image-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",c),s!==null&&s.addEventListener("keydown",d=>{d.key==="Enter"&&r()}),s?.focus()},Yc=!1,Gc=()=>{Yc||(Yc=!0,vo.subscribe(Kc),Kc())};Gc();var Ss=class extends te{render(){let t=cn.value,i=t?.name==="image-project",o=t?.name==="image-templates";return a`
      <main class="image-app ${i?"editing":"browsing"}">
        <header class="image-bar">
          <button class="image-title" aria-label="Projects" @click=${()=>Vt("/")}>Image</button>
          <span class="image-spacer"></span>
          ${i?a`<button class="image-link" @click=${()=>this._pick()}>Pick media</button>`:a`<button class="image-link" @click=${()=>this._new()}>New</button>`}
          <button class="image-link ${o?"on":""}" @click=${()=>Vt("/templates")}>Templates</button>
          <button class="image-link ${t?.name==="image-projects"?"on":""}" @click=${()=>Vt("/")}>Projects</button>
        </header>
        <section class="image-body"><app-container></app-container></section>
      </main>
    `}async _new(){let i=(await Q.prompt("Name the image",{value:"Untitled image"})??"").trim();if(!i)return;let o=await B.createProject({name:i,kind:"image",format:"portrait-45",open:!0});o?.ok===!1&&Q.message((o.errors||[]).join("; ")||"The image could not be made.",{kind:"error"})}async _pick(){let t=await jr();if(t.length===0){Q.message("No media picked.",{kind:"info"});return}for(let i of t)await C.insertItem({id:`asset:${i.uri}`,kind:"asset",label:i.name,icon:"image",category:i.kind,asset:{uri:i.uri,kind:i.kind,ext:i.ext}})}};te.register("app-root",Ss);var Cs=class extends te.props({slug:l.string({defaultValue:""})}){render(){return a`<div class="image-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};te.register("image-project-page",Cs);var dm=e=>(e.kind||"video")==="image",pm=T({tag:"image-projects-view",style:!1,props:{projects:l.array({defaultValue:[]}),covers:l.object({attribute:!1,defaultValue:{}}),loaded:l.boolean({defaultValue:!1}),unavailable:""},async connected(){let e=await et();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}return this.$own(_e(ri,()=>this._load())),this._load()},async _load(){let e=await B.listProjects().catch(()=>[]);this.projects=e.filter(dm),this.covers={},this.loaded=!0;for(let t of this.projects){let i=await B.projectCover(t).catch(()=>null);this.covers={...this.covers,[t.slug]:i||""}}},async _new(){let t=(await Q.prompt("Name the image",{value:"Untitled image"})??"").trim();if(!t)return;let i=await B.createProject({name:t,kind:"image",format:"portrait-45",open:!0});i?.ok===!1&&Q.message((i.errors||[]).join("; ")||"The image could not be made.",{kind:"error"})},_card(e){let t=this.covers[e.slug],i=()=>Ae(`studio://project/${e.slug}`),o=e.width&&e.height?`${e.width}\xD7${e.height}`:"";return a`
      <lc-media-card class="iv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${t||""} alt=${e.name}
        data-project=${e.slug}
        @click=${i} @keydown=${s=>{s.key==="Enter"&&i()}}>
        ${t?"":a`<lc-icon slot="bottom" class="iv-kind-icon" name="image" size="20"></lc-icon>`}
        <span class="iv-name">${e.name}</span>
        <span class="iv-meta">Image${o?` \xB7 ${o}`:""}</span>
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
    `}});te.define(pm);var Ms=class extends te{render(){return a`<div class="image-page"><image-projects-view></image-projects-view></div>`}};te.register("image-projects-page",Ms);var um=T({tag:"image-templates-view",style:!1,props:{entries:l.array({defaultValue:[]}),thumbs:l.object({attribute:!1,defaultValue:{}}),loaded:!1,busy:!1,unavailable:""},async connected(){let e=await et();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}return this.$own(_e(Gn,()=>this._load())),this._load()},async _load(){let e=await B.templateEntries().catch(()=>[]);this.entries=e.filter(t=>B.templateKind(t.kind)?.creates==="image"),this.loaded=!0,this.thumbs={};for(let t of this.entries){let i=await B.templatePreview(t.id,{width:360}).catch(()=>null);i&&(this.thumbs={...this.thumbs,[t.id]:i})}},async _use(e){let t=B.templateKind(e.kind);if(!(!t||this.busy)){this.busy=!0;try{(await B.createFromTemplate({templateId:e.id,name:e.name,inputs:Bn(t,{}),open:!0}))?.projects?.length===0&&Q.message("The template could not be used.",{kind:"error"})}finally{this.busy=!1}}},_card(e){let t=B.templateKind(e.kind),i=this.thumbs[e.id];return a`
      <lc-card class="it-card" data-template=${e.id} role="button" tabindex="0"
        @click=${()=>this._use(e)} @keydown=${o=>{o.key==="Enter"&&this._use(e)}}>
        <lc-tile class="it-thumb" aspect="4/5" src=${i||""} icon=${i?"":t?.icon||"layout-template"}></lc-tile>
        <span class="it-name">${e.name}</span>
        <span class="it-desc">${e.description||t?.description||""}</span>
      </lc-card>
    `},render(){return this.unavailable?a`
        <div class="it-root">
          <div class="it-inner">
            <lc-empty-state icon="layout-template" title="Studio is unavailable" description=${this.unavailable}></lc-empty-state>
          </div>
        </div>
      `:a`
      <div class="it-root">
        <div class="it-inner">
          <div class="it-head">
            <h1 class="it-title">Image templates</h1>
            <span class="it-spacer"></span>
          </div>
          <div class="it-grid">${this.entries.map(e=>this._card(e))}</div>
          ${this.loaded&&!this.entries.length?a`<p class="it-none">No image templates yet.</p>`:""}
        </div>
      </div>
    `}});te.define(um);var Ts=class extends te{render(){return a`<div class="image-page"><image-templates-view></image-templates-view></div>`}};te.register("image-templates-page",Ts);var mm={app:Fr,models:[],seeds:[],controllers:[{name:"studio",controller:B},{name:"studioDoc",controller:C}],routes:Wc,views:["app-root","dialogs","project-page","projects-page","templates-page"]},Xc=mm;var fm=(e,t,i,o)=>import("./indexeddb-GSOPJFP3.js").then(async s=>{un("indexeddb")||dn("indexeddb",s.default);let n=pn("indexeddb",{name:e,appStore:t,version:1,models:i,isDefaultAdapter:o});return await n.init(),n}),Zi=class extends gn{name="indexeddb";open(t,i,o,s,n){return fm(o.length>0?o:n?t.name:t.name+":"+i,i,s,n)}};var Es="MODEL:GET",Is="MODEL:QUERY",Ps="MODEL:COUNT",As="MODEL:EXISTS",Rs="MODEL:FACETS",Ds="MODEL:ADD",js="MODEL:ADD_MANY",Os="MODEL:EDIT",zs="MODEL:REMOVE",Ls="MODEL:REMOVE_MANY";var hm="abcdefghijklmnopqrstuvwxyz0123456789",Qc=()=>{let e="";for(let t=0;t<15;t++)e+=hm[Math.floor(Math.random()*36)];return e},Jc=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},gm=Jc,Zc=Qc,Fs=(e={})=>{gm=e.request??Jc,Zc=e.makeId??Qc};var Vs=()=>Zc();var pe=e=>{let t={};for(let[i,o]of e)t[i]=o;return t},eo=(e,t)=>{let i=new Map;return Ut(e,(o,s)=>{s.relationship&&i.set(o,s)}),i.size===0?t:pe(Object.entries(t).flatMap(([o,s])=>{let n=i.get(o);return n===void 0?[[o,s]]:n.belongs?s===void 0?[[o,s]]:[[o,n.relationship==="belongs_many"&&Array.isArray(s)?s.map(Pe):Pe(s)]]:[]}))},bm=(e,t)=>{let i=[];return Ut(e,(o,s)=>{if(t[o]!==void 0||s.defaultValue===void 0||s.relationship&&!s.belongs)return;let n=s.defaultValue;i.push([o,typeof n=="function"?n():n&&typeof n=="object"?structuredClone(n):n])}),i.length===0?t:pe([...Object.entries(t),...i])},ed=(e,t)=>{let i=new Set;return Ut(e,(o,s)=>{s.immutable&&o!=="id"&&i.add(o)}),i.size===0?t:pe(Object.entries(t).filter(([o])=>!i.has(o)))},vm=e=>(e?qt(e,"id"):void 0)?.$type==="number",td=(e,t,i=null)=>t.id!==void 0&&t.id!==null?t:i!==null?pe([...Object.entries(t),["id",i()]]):vm(e)?t:pe([...Object.entries(t),["id",Vs()]]),id=(e,t,i)=>{let o=t in e?e[t]:void 0,s=bm(o,eo(o,i)),{valid:n,errors:r}=Wt(e,t,s,{operation:"add"});if(!n)throw new Ht(t,r);return s},od=(e,t,i,o,s)=>{let n=t in e?e[t]:void 0,r=eo(n,pe([...Object.entries(i),...Object.entries(o),["id",s]])),{valid:c,errors:d}=Wt(e,t,r,{operation:"edit"});if(!c)throw new Ht(t,d);return r};var sd=null;var ym=e=>typeof e=="string"&&e.startsWith("data:"),xm=e=>{let[t="",i=""]=e.split(","),o=t.match(/:(.*?);/)?.[1]||"application/octet-stream",s=atob(i),n=new Uint8Array(s.length);for(let r=0;r<s.length;r++)n[r]=s.charCodeAt(r);return new Blob([n],{type:o})},nd=async(e,t,i)=>{let o=ym(t)?xm(t):t;return o instanceof Blob?(await e.upload(o,i)).url:t},wm=(e,t,i)=>new Promise((o,s)=>{let n=[...t],r=t.length;r===0&&o(n),t.forEach((c,d)=>{nd(e,c,i).then(f=>{n[d]=f,r-=1,r===0&&o(n)},s)})}),Bs=async(e,t,i)=>{if(!sd||!e)return i;let o=sd,s=[];for(let n of Object.keys(e)){if(n.startsWith("$"))continue;let r=qt(e,n).fieldType,c=i[n];r==="file"?s.push([n,await nd(o,c,{field:n,model:t})]):r==="files"&&Array.isArray(c)&&s.push([n,await wm(o,c,{field:n,model:t})])}return pe([...Object.entries(i),...s])};async function Ns(e,t,i,o,s){if(s.length===0)return o;let n=we(t,i);if(!n)return Ie.emit({type:"model_not_found",model:i}),o;let r=[];for(let c of s){let d=ho(n,c);if(!d){Ie.emit({type:"relationship_not_found",model:i,relationship:c});continue}if(!d.relationship){Ie.emit({type:"not_a_relationship",model:i,field:c});continue}try{r.push([c,await km(e,t,i,o,c,d)])}catch(f){Nt.emit({type:"relationship_load_failed",model:i,relationship:c,error:f}),r.push([c,d.many?[]:null])}}return pe([...Object.entries(o),...r])}async function rd(e,t,i,o,s){if(!s||s.length===0||!o||o.length===0)return o;let n=we(t,i);if(!n)return o;let r=[],c=[];for(let f of s){let m=ho(n,f);m?.polymorphic&&m?.relationship==="belongs"?r.push(f):c.push(f)}let d=o.map(f=>pe(Object.entries(f)));if(c.length>0){let f=[];for(let m of d)f.push(Ns(e,t,i,m,c));d=await Promise.all(f)}for(let f of r){let m=`${f}Type`,x=[];for(let k=0;k<d.length;k++)x.push(null);let b=new Map;for(let k=0;k<d.length;k++){let A=d[k],E=A[m],P=Pe(A[f]);if(!E||!P||!we(t,E))continue;let u=b.get(E);u===void 0&&(u=new Map,b.set(E,u));let p=String(P),h=u.get(p);h===void 0?u.set(p,[k]):h.push(k)}await Promise.all([...b.entries()].map(async([k,A])=>{let E=await e.getAll(k,{where:{id:{in:[...A.keys()]}}});for(let P of E)for(let u of A.get(String(P.id))??[])x[u]=P})),d=d.map((k,A)=>{let E=[f,x[A]];return pe([...Object.entries(k),E])})}return d}async function km(e,t,i,o,s,n){let{relationship:r,targetModel:c,many:d,polymorphic:f}=n;if(r==="belongs"&&f){let b=Pe(o[s]);if(!b)return null;let k=`${s}Type`,A=o[k];return A?we(t,A)?e.get(A,b):(Ie.emit({type:"polymorphic_model_not_found",model:i,field:s,targetModel:A}),null):(Ie.emit({type:"polymorphic_type_missing",model:i,field:s,typeField:k}),null)}let m=c;if(r==="belongs"){let b=Pe(o[s]);return b?e.get(m,b):null}if(r==="belongs_many"){let b=o[s];return!Array.isArray(b)||b.length===0?[]:e.getAll(m,{where:{id:{in:b.map(Pe)}}})}return r==="many"?e.getAll(m,{where:go(i,o,n)}):r==="one"?(await e.getAll(m,{where:go(i,o,n),limit:1}))[0]??null:(Ie.emit({type:"unknown_relationship_type",relationship:n.relationship}),d?[]:null)}var to=e=>e===void 0?{}:e,io=e=>e,ad=e=>({[Es]:async({model:t,id:i,opts:o})=>{let s=to(o);return await e().get(t,i??s.where??null,s)},[Is]:async({model:t,opts:i})=>await e().query(t,to(i)),[Ps]:async({model:t,opts:i})=>await e().count(t,to(i)),[As]:async({model:t,where:i})=>await e().exists(t,i),[Rs]:async({model:t,fields:i,opts:o})=>await e().facets(t,i,to(o)),[Ds]:async({model:t,row:i,opts:o})=>await e().add(t,i,io(o)),[js]:async({model:t,rows:i,opts:o})=>await e().addMany(t,i,io(o)),[Os]:async({model:t,id:i,patch:o,opts:s})=>await e().edit(t,i,o,io(s)),[zs]:async({model:t,id:i,opts:o})=>await e().remove(t,i,io(o)),[Ls]:async({model:t,where:i})=>await e().removeAll(t,i)}),qs=e=>{let t=ad(()=>e);return(i,o,s={})=>t[i]({model:o,...s})};var _m=e=>typeof e=="string"||typeof e=="number",ld=e=>Object.fromEntries(Object.entries(e)),Us=(e,t,i,o)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(i,o)},cd=(e,t)=>{let i=e instanceof Error?e:new Error(String(e));return Reflect.set(i,"index",t),i},dd=(e,t)=>Object.fromEntries(Object.entries(e).filter(([i])=>i!==t)),oo=e=>e===void 0?{}:e,so=e=>e===void 0?{}:e,Sm=(...e)=>pe(e.flatMap(t=>Object.entries(t)));function pd({models:e,databases:t={},defaultAdapter:i="indexeddb",changed:o=s=>Bt.emit(s)}){let s=o??(()=>{}),n=new Map,r=new Map,c=()=>{r.clear();for(let[h,y]of Object.entries(e)){if(h.startsWith("$"))continue;let w=y.$extension?`ext:${y.$extension}`:y.$store||i,v=we(t,w);v||console.warn(`[store] no "${w}" database for model "${h}"; using "${i}"`),n.set(h,v?w:i)}},d=h=>{let y=n.get(h),w=y?we(t,y):void 0;if(!w)throw new Error(`Model "${h}" is not mapped to any database. Registered models: ${[...n.keys()].join(", ")}`);return w},f=h=>{let y=x(h)?.$shadow;return y?we(t,y)??null:null},m=h=>{let y=r.get(h);if(y)return y;let w=x(h),v=d(h);for(let g of mn(w))v=g(v,{model:h,schema:w,store:p,shadow:f(h),changed:s});return r.set(h,v),v},x=h=>we(e,h),b=(h,y)=>x(h)?.$hooks?.[y],k=(h,y,w)=>{s({model:h,action:y,row:w})},A=(h,y,w={})=>({model:h,store:p,operation:y,...w}),E=async(h,y,w,v)=>{let g=b(h,y);if(!g)return w;let S=await Us(y,g,w,v);return S??w},P=async(h,y,w,v)=>{let g=b(h,y);g&&await Us(y,g,w,v)},u=async(h,y,w)=>{let v=x(h),g=await E(h,"beforeAdd",ld(y),A(h,"add",{importing:!!w.importing})),S=m(h),O=S.nextId,$=td(v,g,typeof O=="function"?()=>O.call(S,h,g):null);return Bs(v,h,id(e,h,$))},p={models:e,databases:t,defaultAdapter:i,adapterFor:m,baseAdapterFor:d,shadowFor:f,addDatabase(h,y){t[h]=y,c()},addModels(h){for(let y of Object.keys(h))y in e||(e[y]=h[y]);c()},supportsOperator(h,y){let w=m(h),v=w.supportsOperator;return typeof v=="function"?v.call(w,y):!1},async get(h,y,w){let v=w===void 0?{}:w,g=m(h),S=null,O=v.locale?{locale:v.locale}:{};if(_m(y))S=await g.get(h,y,O);else if(y&&typeof y=="object"){let I={where:y,order:v.order,limit:1,total:!1};v.locale&&(I.locale=v.locale);let{rows:R}=await g.query(h,I),D=R[0]??null;S=D;let L=x(h)?.$heavy??[];D&&L.some(q=>!(q in D))&&(S=await g.get(h,D.id,O)??D)}if(!S)return null;let $=v.includes??[];return $.length&&(S=await Ns(p,e,h,S,$)),v.fields?.length?hn([S],[...v.fields,...$])[0]:S},async query(h,y){let w=oo(y);fn(w);let{includes:v}=w,g=dd(w,"includes"),{rows:S,total:O}=await m(h).query(h,g);return{rows:v?.length?await rd(p,e,h,S,v):S,total:O}},async getAll(h,y){let w=ld(oo(y));return w.total=!1,(await p.query(h,w)).rows},async count(h,y){let w=oo(y);return w.locale===void 0?m(h).count(h,w.where):m(h).count(h,w.where,{locale:w.locale})},async exists(h,y){let w=m(h),v=w.exists;return typeof v=="function"?v.call(w,h,y):await w.count(h,y)>0},async facets(h,y,w){let v=m(h),g=v.facets;return typeof g=="function"?g.call(v,h,y,oo(w)):{}},async add(h,y,w){let v=so(w),g=await u(h,y,v),S=await m(h).insert(h,g,v);return k(h,"add",S),await P(h,"afterAdd",S,A(h,"add",{importing:!!v.importing})),S},async addMany(h,y,w){let v=so(w),g=m(h),S=[];for(let[R,D]of y.entries())try{S.push(await u(h,D,v))}catch(L){throw cd(L,R)}let O=[],$=g.insertMany;if(typeof $=="function")O=await $.call(g,h,S,v);else for(let[R,D]of S.entries())try{O.push(await g.insert(h,D,v))}catch(L){throw cd(L,R)}let I=A(h,"add",{importing:!!v.importing});for(let R of O)k(h,"add",R);for(let R of O)await P(h,"afterAdd",R,I);return O},async edit(h,y,w,v){let g=so(v),S=x(h),O=m(h),$=A(h,"edit",{id:y}),I=await E(h,"beforeEdit",Sm(eo(S,ed(S,w)),{id:y}),$),R=await O.get(h,y);if(!R)throw new Error(`Record ${y} not found in model "${h}"`);let D=await Bs(S,h,od(e,h,R,I,y)),L=dd(I,"id"),q;g.importing!==void 0?q=g.direct!==void 0?{importing:g.importing,direct:g.direct,patch:L}:{importing:g.importing,patch:L}:q=g.direct!==void 0?{direct:g.direct,patch:L}:{patch:L};let U=await O.update(h,D,q);return k(h,"edit",U),await P(h,"afterEdit",U,$),U},async remove(h,y,w){let v=so(w),g=m(h),S=A(h,"remove",{id:y}),O=b(h,"beforeRemove"),$=O||b(h,"afterRemove")?await g.get(h,y):null;return O&&await Us("beforeRemove",O,$,S)===!1?!1:(await g.delete(h,y,v),k(h,"remove",$??{id:y}),await P(h,"afterRemove",$,S),!0)},async removeAll(h,y){let w=await p.getAll(h,{where:y,fields:["id"]}),v=0;for(let g of w)await p.remove(h,g.id)&&(v+=1);return v},async truncate(h){let y=m(h),w=y.truncate;typeof w=="function"&&await w.call(y,h)},async runAfterAdd(h,y){await P(h,"afterAdd",y,A(h,"add"))},async exportData(){let h={};for(let y of n.keys())h[y]=(await d(y).query(y,{})).rows;return h},async importData(h){for(let[y,w]of Object.entries(h)){if(!n.has(y)){console.warn(`[store] import skips "${y}": no such model`);continue}Array.isArray(w)&&w.length&&await p.addMany(y,w,{importing:!0})}},async close(){for(let h of Object.values(t))await h.close()}};return c(),p}var ud=async(e,t,i=!1)=>{let o=bn(e),s={};for(let r of vn(e,t,i))s[r.store]=await r.type.open(e.app,r.store,r.at,o,r.store==="main");let n=pd({models:o,databases:s,defaultAdapter:"main"});return Fs({request:qs(n)}),n};var no=class{open(t,i,o){return ud(t,i,o)}};var md=(e,t)=>{let i=[],o=0,s=0;for(let n=0;n<e.length;n++){let r=e[n];r==="["||r==="("?o++:r==="]"||r===")"?o--:r===t&&o===0&&(i.push(e.slice(s,n)),s=n+1)}return i.push(e.slice(s)),i},Hs=e=>{if(typeof e!="string"||!e)return null;let t=md(e,":"),i=[];for(let m of t){let x=i[i.length-1];x!==void 0&&x.includes("[")&&!Cm(x)?i[i.length-1]=`${x}:${m}`:i.push(m)}let o=i.pop(),s=i;if(o===void 0||o==="")return null;let n=!1;o.startsWith("!")?(n=!0,o=o.slice(1)):o.endsWith("!")&&(n=!0,o=o.slice(0,-1));let r=!1;o.startsWith("-")&&o.length>1&&!o.startsWith("-[")&&(r=!0,o=o.slice(1));let c=o,d=null,f=md(o,"/");if(f.length>1){let m=f[f.length-1];(/^\d+(?:\.\d+)?$/.test(m)||/^\[.*\]$/.test(m))&&(d=m.startsWith("[")?m.slice(1,-1):m,c=f.slice(0,-1).join("/"))}return{raw:e,variants:s,important:n,negative:r,base:o,stem:c,modifier:d}},Cm=e=>{let t=0;for(let i of e)i==="["?t++:i==="]"&&t--;return t<=0},dt=e=>{let t="",i=0;for(let o=0;o<e.length;o++){let s=e[o];e.slice(o,o+4).toLowerCase()==="url("&&i++,i>0&&s===")"&&i--,s==="\\"&&e[o+1]==="_"?(t+="_",o++):s==="_"&&i===0?t+=" ":t+=s}return Mm(t)},Mm=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,X=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let i=/^([a-z-]+):(.+)$/.exec(t);return i&&!i[1].startsWith("--")&&Tm.has(i[1])?{type:i[1],value:dt(i[2])}:{type:null,value:dt(t)}},Tm=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var gd=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,Em=new Set(["transparent","currentColor","inherit"]),Im=e=>gd.test(e)||Em.has(e),Pm=e=>gd.test(e),pt=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Am=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Rm=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let i=Number(t[1])/Number(t[2])*100;return`${Number(i.toFixed(6))}%`};function Ce(e,t={},i={}){let{keywords:o={},fractions:s=!0,arbitraryTypes:n=["length","size","percentage"]}=i;if(o[e]!==void 0)return o[e];if(t[e]!==void 0)return t[e];let r=Am(e);if(r!==null)return r;if(s){let d=Rm(e);if(d!==null)return d}let c=X(e);return c&&(c.type===null||n.includes(c.type))?c.type===null&&Pm(c.value)&&!c.value.startsWith("var(")?null:c.value:null}var Dt=(e,t,i)=>{let o=t===void 0?{}:t;if(o[e]!==void 0)return o[e];let s=X(e);return s?i!==null?i(s.value,s.type):s.value:null},fd=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},hd=(e,t)=>{if(e[t]!==void 0)return fd(e[t]);let i=t.split("-");for(let o=i.length-1;o>0;o--){let s=i.slice(0,o).join("-"),n=i.slice(o).join("-"),r=e[s];if(r&&typeof r=="object"&&r[n]!==void 0)return fd(r[n])}return null},Ws=(e,t)=>{if(t==null)return e;let i=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${i}, transparent)`},ro=(e,t,i,o={})=>{let s=hd(o,e),n=s!==null?s:hd(i,e);if(n!==null)return Ws(n,t);let r=X(e);return r&&(r.type==="color"||r.type===null&&Im(r.value))?Ws(r.value,t):null},ut=(e,t={})=>{let i=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let s=Number(e);if(s<=i*2)return String(s/100)}let o=X(e);return o&&(o.type===null||o.type==="number"||o.type==="percentage")?o.value:null};function be(e,t={}){let i=t.keywords===void 0?{}:t.keywords;if(i[e]!==void 0)return i[e];if(/^\d+$/.test(e))return e;let o=X(e);return o&&(o.type===null||o.type==="number")?o.value:null}var ke=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Dm={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},jm=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),ao=e=>Array.isArray(e)?e.join(","):e,Ye=(e,t)=>{let i=ao(t);return e.map(o=>`${o}:${i}`)},Ge=" > :not([hidden]) ~ :not([hidden])",Om={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},zm={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},Ks=class{constructor(t,i){this.prefix=t,this.fn=i,this.order=0}},_=(e,t)=>new Ks(e,t),bd=e=>{let t=(u,p)=>h=>{if(h.negative&&!p.negative)return null;let y=Ce(h.restBase,e.spacing,p);return y===null?null:Ye(u,h.negative?ke(y):y)},i=(u,p)=>h=>{if(h.negative)return null;let y=ro(h.restStem,h.modifier,e.colors,p);return y===null?null:Ye(u,y)},o=(u,p,h,y)=>w=>{if(w.negative&&!h.negative)return null;let v=w.restBase===""?"DEFAULT":w.restBase,g=Dt(v,p,y);return g===null?null:w.negative?typeof g=="string"?Ye(u,ke(g)):null:Ye(u,g)},s=(u,p,h)=>[_(u,t([p],h)),_(`${u}x`,t([`${p}-left`,`${p}-right`],h)),_(`${u}y`,t([`${p}-top`,`${p}-bottom`],h)),_(`${u}t`,t([`${p}-top`],h)),_(`${u}r`,t([`${p}-right`],h)),_(`${u}b`,t([`${p}-bottom`],h)),_(`${u}l`,t([`${p}-left`],h))],n=u=>p=>{if(p.negative)return null;if(p.restBase==="")return Ye(u,"1px");if(/^\d+(?:\.\d+)?$/.test(p.restBase))return Ye(u,`${p.restBase}px`);let h=X(p.restBase);return h&&(h.type==="length"||h.type==="line-width"||h.type===null&&pt(h.value))?Ye(u,h.value):null},r=(u,p,h)=>y=>{if(y.negative)return null;let w=h?ut(y.restBase):be(y.restBase);return w===null?null:[`${u}:${p}(${w})`]},c=(u,p)=>h=>{let y=null;if(/^\d+(?:\.\d+)?$/.test(h.restBase))y=`${h.restBase}deg`;else{let w=X(h.restBase);w&&(w.type===null||w.type==="angle")&&(y=w.value)}return y===null?null:(h.negative&&(y=ke(y)),p?[`${u}:${p}(${y})`]:[`${u}:${y}`])},d=u=>{let p=e.fontSize[u.restStem];if(p!==void 0){let y=Array.isArray(p)?p[0]:p,w=Array.isArray(p)?p[1]??null:null,g=(u.modifier!==null?Ce(u.modifier,e.spacing):null)??w;return g?[`font-size:${y}`,`line-height:${g}`]:[`font-size:${y}`]}let h=X(u.restBase);return h&&(h.type==="length"||h.type==="absolute-size"||h.type==="relative-size"||h.type===null&&pt(h.value))?[`font-size:${h.value}`]:null},f=u=>p=>{if(p.negative)return null;let h=ro(p.restStem,p.modifier,e.colors);return h===null?null:u==="from"?[`--tw-gradient-from:${h}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:u==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${h}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${h}`]},m=[_("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("z",u=>{let p=be(u.restBase,{keywords:{auto:"auto",...e.zIndex}});return p===null?null:[`z-index:${u.negative?ke(p):p}`]}),_("order",u=>{let p=be(u.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return p===null?null:[`order:${u.negative?ke(p):p}`]}),_("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),_("flex",u=>{let p=X(u.restBase);return p?[`flex:${p.value}`]:null}),_("grow",u=>{let p=be(u.restBase);return p===null?null:[`flex-grow:${p}`]}),_("shrink",u=>{let p=be(u.restBase);return p===null?null:[`flex-shrink:${p}`]}),_("grid-cols",u=>{if(u.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-columns:repeat(${u.restBase}, minmax(0, 1fr))`];let p=X(u.restBase);return p?[`grid-template-columns:${p.value}`]:null}),_("grid-rows",u=>{if(u.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-rows:repeat(${u.restBase}, minmax(0, 1fr))`];let p=X(u.restBase);return p?[`grid-template-rows:${p.value}`]:null}),_("col-span",u=>u.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-column:span ${u.restBase} / span ${u.restBase}`]:null),_("col-start",u=>{let p=be(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-start:${p}`]}),_("col-end",u=>{let p=be(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-end:${p}`]}),_("col",u=>{if(u.restBase==="auto")return["grid-column:auto"];let p=X(u.restBase);return p?[`grid-column:${p.value}`]:null}),_("row-span",u=>u.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-row:span ${u.restBase} / span ${u.restBase}`]:null),_("row-start",u=>{let p=be(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-start:${p}`]}),_("row-end",u=>{let p=be(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-end:${p}`]}),_("row",u=>{if(u.restBase==="auto")return["grid-row:auto"];let p=X(u.restBase);return p?[`grid-row:${p.value}`]:null}),_("gap",t(["gap"],{})),_("gap-x",t(["column-gap"],{})),_("gap-y",t(["row-gap"],{})),_("space-x",u=>{let p=Ce(u.restBase,e.spacing);return p===null?null:{decls:[`margin-left:${u.negative?ke(p):p}`],childSelector:Ge,keyframes:null}}),_("space-y",u=>{let p=Ce(u.restBase,e.spacing);return p===null?null:{decls:[`margin-top:${u.negative?ke(p):p}`],childSelector:Ge,keyframes:null}}),_("divide-x",u=>u.restBase===""?{decls:["border-left-width:1px"],childSelector:Ge,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-left-width:${u.restBase}px`],childSelector:Ge,keyframes:null}:null),_("divide-y",u=>u.restBase===""?{decls:["border-top-width:1px"],childSelector:Ge,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-top-width:${u.restBase}px`],childSelector:Ge,keyframes:null}:null),_("divide",u=>{let p=ro(u.restStem,u.modifier,e.colors,e.borderColor);return p===null?null:{decls:[`border-color:${p}`],childSelector:Ge,keyframes:null}}),_("columns",u=>{let p=be(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`columns:${p}`]})],x=[];for(let u of m)x.push(u);for(let u of s("p","padding",{}))x.push(u);for(let u of s("m","margin",{negative:!0,keywords:{auto:"auto"}}))x.push(u);let b=[_("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),_("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),_("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),_("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("max-w",u=>{if(u.negative)return null;let p=/^screen-(.+)$/.exec(u.restBase);if(p&&e.screens[p[1]])return[`max-width:${e.screens[p[1]]}`];let h=e.maxWidth[u.restBase];if(h!==void 0)return[`max-width:${h}`];let y=Ce(u.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return y===null?null:[`max-width:${y}`]}),_("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("text",d),_("text",i(["color"],e.textColor)),_("font",o(["font-weight"],e.fontWeight,{},(u,p)=>p==="number"||p===null&&/^\d+$/.test(u)?u:null)),_("font",o(["font-family"],e.fontFamily,{},(u,p)=>p==="family-name"||p==="generic-name"||p===null?u:null)),_("leading",u=>{let p=e.lineHeight[u.restBase];if(p!==void 0)return[`line-height:${p}`];let h=Ce(u.restBase,e.spacing,{fractions:!1});return h===null?null:[`line-height:${h}`]}),_("tracking",o(["letter-spacing"],e.letterSpacing,{negative:!0},null)),_("line-clamp",u=>{let p=be(u.restBase);return p===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${p}`]}),_("indent",t(["text-indent"],{negative:!0})),_("decoration",i(["text-decoration-color"],{})),_("decoration",u=>{if(u.restBase==="auto")return["text-decoration-thickness:auto"];if(u.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(u.restBase))return[`text-decoration-thickness:${u.restBase}px`];let p=X(u.restBase);return p&&(p.type==="length"||p.type===null&&pt(p.value))?[`text-decoration-thickness:${p.value}`]:null}),_("underline-offset",u=>{if(/^\d+$/.test(u.restBase))return[`text-underline-offset:${u.restBase}px`];let p=X(u.restBase);return p?[`text-underline-offset:${p.value}`]:null}),_("bg",i(["background-color"],e.backgroundColor)),_("bg",u=>{let p=X(u.restBase);return p?p.type==="url"||p.type==="image"||/^url\(/.test(p.value)?[`background-image:${p.value}`]:p.type==="length"||p.type==="size"?[`background-size:${p.value}`]:p.type==="position"?[`background-position:${p.value}`]:null:null}),_("from",f("from")),_("via",f("via")),_("to",f("to")),_("border",n(["border-width"])),_("border",i(["border-color"],e.borderColor)),_("border-x",n(["border-left-width","border-right-width"])),_("border-x",i(["border-left-color","border-right-color"],e.borderColor)),_("border-y",n(["border-top-width","border-bottom-width"])),_("border-y",i(["border-top-color","border-bottom-color"],e.borderColor)),_("border-t",n(["border-top-width"])),_("border-t",i(["border-top-color"],e.borderColor)),_("border-r",n(["border-right-width"])),_("border-r",i(["border-right-color"],e.borderColor)),_("border-b",n(["border-bottom-width"])),_("border-b",i(["border-bottom-color"],e.borderColor)),_("border-l",n(["border-left-width"])),_("border-l",i(["border-left-color"],e.borderColor)),_("border-spacing",t(["border-spacing"],{})),_("rounded",o(["border-radius"],e.borderRadius,{},null)),_("rounded-t",o(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),_("rounded-r",o(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),_("rounded-b",o(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),_("rounded-l",o(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),_("rounded-tl",o(["border-top-left-radius"],e.borderRadius,{},null)),_("rounded-tr",o(["border-top-right-radius"],e.borderRadius,{},null)),_("rounded-br",o(["border-bottom-right-radius"],e.borderRadius,{},null)),_("rounded-bl",o(["border-bottom-left-radius"],e.borderRadius,{},null)),_("outline",u=>{if(/^\d+$/.test(u.restBase))return[`outline-width:${u.restBase}px`];let p=X(u.restBase);return p&&(p.type==="length"||p.type===null&&pt(p.value))?[`outline-width:${p.value}`]:null}),_("outline",i(["outline-color"],{})),_("outline-offset",u=>{let p=null;if(/^\d+$/.test(u.restBase))p=`${u.restBase}px`;else{let h=X(u.restBase);h&&(p=h.value)}return p===null?null:[`outline-offset:${u.negative?ke(p):p}`]}),_("shadow",o(["box-shadow"],e.boxShadow,{},(u,p)=>p===null||p==="shadow"?u:null)),_("ring",u=>{let p=null;return u.restBase===""?p="3px":/^\d+$/.test(u.restBase)&&(p=`${u.restBase}px`),p===null?null:[`box-shadow:0 0 0 ${p} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),_("ring",i(["--tw-ring-color"],{})),_("opacity",u=>{let p=ut(u.restBase);return p===null?null:[`opacity:${p}`]}),_("blur",u=>{let p=Dt(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`filter:blur(${ao(p)})`]}),_("brightness",r("filter","brightness",!0)),_("contrast",r("filter","contrast",!0)),_("saturate",r("filter","saturate",!0)),_("hue-rotate",c("filter","hue-rotate")),_("drop-shadow",u=>{let p=Dt(u.restBase===""?"DEFAULT":u.restBase,e.dropShadow,null);return p===null?null:[`filter:drop-shadow(${ao(p)})`]}),_("backdrop-blur",u=>{let p=Dt(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`backdrop-filter:blur(${ao(p)})`]}),_("backdrop-brightness",r("backdrop-filter","brightness",!0)),_("backdrop-contrast",r("backdrop-filter","contrast",!0)),_("backdrop-saturate",r("backdrop-filter","saturate",!0)),_("backdrop-opacity",r("backdrop-filter","opacity",!0)),_("transition",u=>{let p=zm[u.restBase===""?"DEFAULT":u.restBase];if(p===void 0){let h=X(u.restBase);return h?[`transition-property:${h.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${p}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),_("duration",u=>{if(/^\d+$/.test(u.restBase))return[`transition-duration:${u.restBase}ms`];let p=X(u.restBase);return p?[`transition-duration:${p.value}`]:null}),_("delay",u=>{if(/^\d+$/.test(u.restBase))return[`transition-delay:${u.restBase}ms`];let p=X(u.restBase);return p?[`transition-delay:${p.value}`]:null}),_("ease",o(["transition-timing-function"],e.transitionTimingFunction,{},null)),_("animate",u=>{if(u.restBase==="none")return["animation:none"];let p=Om[u.restBase];if(p)return{decls:[`animation:${p[0]}`],childSelector:null,keyframes:p[1]};let h=X(u.restBase);return h?[`animation:${h.value}`]:null}),_("translate-x",u=>{let p=Ce(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-x:${u.negative?ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),_("translate-y",u=>{let p=Ce(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-y:${u.negative?ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),_("rotate",c("rotate",null)),_("scale",u=>{let p=ut(u.restBase);return p===null?null:[`scale:${p}`]}),_("scale-x",u=>{let p=ut(u.restBase);return p===null?null:[`scale:${p} 1`]}),_("scale-y",u=>{let p=ut(u.restBase);return p===null?null:[`scale:1 ${p}`]}),_("skew-x",c("transform","skewX")),_("skew-y",c("transform","skewY")),_("cursor",u=>{if(jm.has(u.restBase))return[`cursor:${u.restBase}`];let p=X(u.restBase);return p?[`cursor:${p.value}`]:null}),_("will-change",u=>{let p=X(u.restBase);return p?[`will-change:${p.value}`]:null}),_("caret",i(["caret-color"],{})),_("accent",i(["accent-color"],{})),_("placeholder",i(["color"],{})),_("fill",i(["fill"],{})),_("stroke",i(["stroke"],{})),_("stroke",u=>{if(/^\d+$/.test(u.restBase))return[`stroke-width:${u.restBase}`];let p=X(u.restBase);return p&&(p.type==="length"||p.type==="number"||p.type===null&&pt(p.value))?[`stroke-width:${p.value}`]:null}),_("aspect",u=>{let p=X(u.restBase);return p?[`aspect-ratio:${p.value}`]:null}),_("object",u=>{let p=X(u.restBase);return p?[`object-position:${p.value}`]:null}),_("content",u=>{let p=X(u.restBase);return p?[`content:${p.value}`]:null}),_("align",u=>{let p=X(u.restBase);return p?[`vertical-align:${p.value}`]:null}),_("list",u=>{let p=X(u.restBase);return p?[`list-style-type:${p.value}`]:null})];for(let u of b)x.push(u);let k=new Map,A=0;for(let[u,p]of Object.entries(Dm))k.set(u,{decls:p.split(";"),childSelector:null,keyframes:null,order:A++});for(let u of x)u.order=A++;let E=u=>{let p=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(u);return p?{decls:[`${p[1]}:${p[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:A}:null};return{match:u=>{if(!u.negative&&!u.modifier){let p=k.get(u.base);if(p)return p}for(let p of x){let h=null;if(u.base===p.prefix?h="":u.base.startsWith(`${p.prefix}-`)&&(h=u.base.slice(p.prefix.length+1)),h===null)continue;let y=u.stem===p.prefix?"":u.stem.startsWith(`${p.prefix}-`)?u.stem.slice(p.prefix.length+1):h,w=p.fn({raw:u.raw,variants:u.variants,important:u.important,negative:u.negative,base:u.base,stem:u.stem,modifier:u.modifier,restBase:h,restStem:y});if(w!==null)return Array.isArray(w)?{decls:w,childSelector:null,keyframes:null,order:p.order}:{decls:w.decls,childSelector:w.childSelector,keyframes:w.keyframes,order:p.order}}return u.base.startsWith("[")?E(u.base):null}}};var Ys=e=>{let t="";for(let i=0;i<e.length;i++){let o=e[i];i===0&&/\d/.test(o)?t+=`\\3${o} `:/[a-zA-Z0-9_-]/.test(o)?t+=o:t+=`\\${o}`}return t},lo={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},vd={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},yd={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},xd=e=>{let t=i=>parseInt(e[i]??"",10)||0;return(i,o)=>{let s=[],n="",r=[],c=0;for(let m of i){if(lo[m]!==void 0){n+=lo[m];continue}if(vd[m]!==void 0){n+=vd[m];continue}if(e[m]!==void 0){r.push(`(min-width: ${e[m]})`),c=Math.max(c,t(m));continue}if(m.startsWith("max-")&&e[m.slice(4)]!==void 0){let x=m.slice(4);r.push(`(max-width: ${parseInt(e[x]??"",10)-.02}px)`),c=Math.max(c,1e5+(1e5-t(x)));continue}if(yd[m]!==void 0){let[x,b]=yd[m];r.push(x),c=Math.max(c,b);continue}if(m==="dark"){s.push(":root.dark");continue}if(m==="ltr"||m==="rtl"){s.push(`[dir="${m}"]`);continue}if(m.startsWith("group-")){let x=lo[m.slice(6)];if(x===void 0)return null;s.push(`.group${x}`);continue}if(m.startsWith("peer-")){let x=lo[m.slice(5)];if(x===void 0)return null;s.push(`.peer${x} ~`);continue}if(m.startsWith("aria-")){let x=m.slice(5);x.startsWith("[")&&x.endsWith("]")?n+=`[aria-${dt(x.slice(1,-1))}]`:n+=`[aria-${x}="true"]`;continue}if(m.startsWith("data-")){let x=m.slice(5);x.startsWith("[")&&x.endsWith("]")?n+=`[data-${dt(x.slice(1,-1))}]`:n+=`[data-${x}]`;continue}if(m.startsWith("[")&&m.endsWith("]")){let x=dt(m.slice(1,-1));if(!x.includes("&"))return null;let b=`.${Ys(o)}${n}`,k=x.replaceAll("&",b);return{selector:s.length?`${s.join(" ")} ${k}`:k,medias:r,weight:c}}return null}let d=`.${Ys(o)}${n}`;return{selector:s.length?`${s.join(" ")} ${d}`:d,medias:r,weight:c}}};var co=e=>{let t=new Map,i=new Set;for(let n of e){n.keyframes&&i.add(n.keyframes);let r=n.medias.join(" and "),c=t.get(r);c||t.set(r,c={weight:n.weight,rules:[]}),c.weight=Math.max(c.weight,n.weight),c.rules.push(n)}let o=Array.from(t.entries()).sort((n,r)=>n[0]===""?-1:r[0]===""?1:n[1].weight-r[1].weight||(n[0]<r[0]?-1:1)),s=[...Array.from(i).sort()];for(let[n,r]of o){r.rules.sort((d,f)=>d.order-f.order||(d.cls<f.cls?-1:d.cls>f.cls?1:0));let c=r.rules.map(d=>{let f=d.important?d.decls.map(m=>`${m} !important`).join(";"):d.decls.join(";");return`${d.selector}{${f}}`});n===""?s.push(...c):s.push(`@media ${n}{${c.join("")}}`)}return s.join(`
`)};var Lm=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,po=e=>typeof e=="string"&&Lm.test(e.trim()),Gs=(e={})=>{let t={};for(let[i,o]of Object.entries(e?.color??{}))po(o)&&(t[i]=`var(--color-${i})`);for(let[i,o]of Object.entries(e?.text??{}))i==="color"||t[i]||!po(o)||(t[i]=`var(--text-${i})`);return t},Fm=e=>{let t={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"&&/^[\d.]+(?:rem|px|em)$/.test(o.trim())&&(t[i]=`var(--text-${i})`);return t},Me=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),wd={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:Me("surface"),accent:Me("accent"),inverse:Me("inverse"),primary:Me("primary"),secondary:Me("secondary"),success:Me("success"),danger:Me("danger"),warning:Me("warning"),info:Me("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Vm={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},ye={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Vm,...wd},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},jt=(e,t,i=()=>!0)=>{let o={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"&&i(s,n)&&(o[s]=`var(--${t}-${s})`);return o},Bm=e=>{let t={};for(let[i,o]of Object.entries(e))typeof o=="string"&&!i.startsWith("on-")&&!e[`on-${i}`]&&(t[`on-${i}`]=`var(--color-on-${i})`);return t},Nm=e=>{let t={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"?t[i]=o:typeof o=="number"&&(t[i]=String(o));return t},Ot=(e={},t={})=>{let i=t.palette===void 0?null:t.palette,o=Gs(e),s=Gs({color:e?.color}),n=i!==null?{...i,...ye.colors}:{...ye.colors};for(let[r,c]of Object.entries({...o,...Bm(s)})){let d=n[r];n[r]=d&&typeof d=="object"?{...d,DEFAULT:c}:c}return{...ye,screens:{...ye.screens,...Nm(e?.screens)},colors:n,spacing:{...ye.spacing,...jt(e?.spacing,"spacing")},borderRadius:{...ye.borderRadius,...jt(e?.radius,"radius")},boxShadow:{...ye.boxShadow,...jt(e?.shadow,"shadow")},lineHeight:{...ye.lineHeight,...jt(e?.leading,"leading")},fontSize:{...ye.fontSize,...Fm(e?.text)},fontFamily:{...ye.fontFamily,...jt(e?.font,"font",(r,c)=>r!=="google"&&r!=="size"&&!/^\d/.test(c)&&!po(c))}}};var Xs=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var $d=(e={})=>{let t=e.theme===void 0?Ot():e.theme,i=e.safelist===void 0?[]:e.safelist,o=bd(t),s=xd(t.screens),n=new Map,r=f=>{if(n.has(f))return n.get(f)??null;let m=c(f);return n.set(f,m),m},c=f=>{let m=Hs(f);if(!m)return null;let x=o.match(m);if(!x)return null;let b=s(m.variants,f);return b?{cls:f,selector:x.childSelector!==null?b.selector+x.childSelector:b.selector,medias:b.medias,weight:b.weight,decls:x.decls,order:x.order,important:m.important,keyframes:x.keyframes===null?void 0:x.keyframes}:null};return{compile:r,generate:(f=[])=>{let m=[],x=[],b=[],k=new Set;for(let A of[...i,...f]){if(k.has(A))continue;k.add(A);let E=r(A);E?(m.push(A),b.push(E)):x.push(A)}return{css:co(b),matched:m,unknown:x}},stringify:co,theme:t}};var kd=(e,t={})=>{let i=t.doc??globalThis.document,o=t.raf??(g=>requestAnimationFrame(g)),s=t.preflight??!0,n=new Set,r=[],c=null,d=!1,f=null,m=()=>c||(c=i.querySelector("style[data-tw-runtime]"),c||(c=i.createElement("style"),c.setAttribute("data-tw-runtime",""),i.head.appendChild(c)),c),x=()=>{d=!1;let g=e.stringify(r),S=s?`${Xs}
${g}`:g;m().textContent=S},b=()=>{d||(d=!0,o(x))},k=g=>{if(n.has(g))return;n.add(g);let S=e.compile(g);S?(r.push(S),b()):/[:[/]/.test(g)&&/[a-z]/i.test(g)&&!/^[a-z]+\/[a-z.+-]+$/.test(g)&&console.warn(`[tw] unknown class: ${g}`)},A=g=>{for(let S of g)k(S)},E=g=>{if(g.classList)for(let S of g.classList)k(S)},P=g=>{if(E(g),g.querySelectorAll)for(let S of g.querySelectorAll("[class]"))E(S)},u=g=>{for(let S of g)if(S.type==="attributes")E(S.target);else for(let O of S.addedNodes)O.nodeType===1&&P(O)},p={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},h=typeof WeakSet<"u"?new WeakSet:null,y=g=>{!g||h?.has(g)||(h?.add(g),P(g),f?.observe(g,p))};return{start:()=>{typeof MutationObserver<"u"&&(f=new MutationObserver(u)),y(i.documentElement),b()},stop:()=>{f?.disconnect(),f=null},addClasses:A,flush:x,seen:n,unknown:()=>[...n].filter(g=>!e.compile(g))}};var uo=class{runtime=null;start(t){if(this.runtime!==null)return;let i=$d({theme:Ot(t)}),o=kd(i);o.start(),this.runtime=o}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await yn(Xc,{adapters:[new Zi],stores:new no,utilities:new uo});
