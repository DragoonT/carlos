import{a as Dn,b as ge}from"./chunk-J7GCHAYK.js";import{a as G}from"./chunk-K2RMCXVZ.js";import{A as As,B as I,a as _s,b as ce,c as Oe,d as ci,e as ur,f as mr,g as hr,h as fr,i as fi,j as gi,k as bi,l as Es,m as Is,n as it,o as Ue,p as He,q as gr,r as ie,s as st,t as Ps,u as br,v as vr,w as vi,x as yr,y as yi,z as xr}from"./chunk-G5FTNX7Z.js";import{j as cr,k as dr,l as pr}from"./chunk-QYOXRTTO.js";import"./chunk-E6TYPEML.js";import{A as En,Aa as Qn,Ba as Jn,Ca as Zn,D as ws,E as Q,F as le,Fa as Cs,G as Qt,Ga as er,H as kt,Ha as di,I as Jt,Ia as pi,J as In,Ja as ui,L as Pn,La as we,M as Zt,N as ei,O as An,Oa as tr,P as Rn,Q as ai,R as ze,S as Ne,a as pn,b as xe,c as un,d as Ve,e as mn,eb as or,f as hn,fb as nr,h as fn,hb as tt,i as _e,ib as F,j as Ut,ja as Un,k as gn,l as bn,m as vn,n as yn,na as Hn,o as Gt,oa as Wn,p as Xt,pa as Kn,q as ys,qa as qe,r as De,s as $n,sa as li,t as kn,ta as Yn,u as _n,ua as Ss,v as Sn,va as Ts,w as Tn,wa as Gn,x as Cn,y as xs,z as Mn,za as Xn}from"./chunk-R5JHDMYI.js";import{a as Ht,b as Wt,c as Re,i as Se,j as vs,k as Kt,l as Yt,m as xn,n as wn}from"./chunk-HWQGQL4F.js";import{c as ir,d as sr,e as Tt,g as mi,h as hi,k as et,m as rr,o as Ms,p as ar,q as lr}from"./chunk-GIOMEHXU.js";import{e as bs}from"./chunk-OFOOFRPD.js";import{c as l,d as Ae,e as ln,f as cn,m as D,p as a,r as dn,u as te,v as T,w as ne}from"./chunk-RKI2ZN2M.js";import{a as fe}from"./chunk-HYY52EYC.js";import{Aa as oi,Ba as Nn,Ca as ni,Ea as he,Fa as Be,Ga as ri,Ha as St,Ia as re,Ka as qn,N as _t,O as On,S as $s,a as Qe,ca as je,ha as ti,i as jn,r as Je,sa as ii,ta as Ln,u as zn,ua as Fn,va as si,wa as ks,xa as Ze,ya as Vn,za as Bn}from"./chunk-HHJ7KSYI.js";import"./chunk-LVRRAJ5F.js";var Rs=class{values={};string(t){let i=this.values[t];return typeof i=="string"?i:void 0}flag(t){return this.values[t]===!0}list(t){let i=this.values[t];return Array.isArray(i)?i.filter(s=>typeof s=="string"):[]}},Ds=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Rs;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let i=t.locales??[];if(this.locales=i.length>0?[...i]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=bs(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let s={};s.main={};let o=t.stores??{};for(let r of Object.keys(o))s[r]=o[r]??{};this.stores=s,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let n=t.profiles??{};for(let r of Object.keys(n))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=n,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},wr=e=>new Ds(e);var Le=(e,t,i)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,i),()=>e.removeEventListener?.(t,i);if(typeof e.on=="function"){let s=e.on(t,i);return typeof s=="function"?s:()=>{}}throw new TypeError("port has no addEventListener or on")};var Od=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},s=JSON.parse(JSON.stringify(e)??"{}");if(typeof s=="object"&&s!==null&&!Array.isArray(s)){let o=s;for(let n of Object.keys(o))t[n]=o[n]}return t},Ld=e=>{let t=new Error(e.message);t.name=e.name;for(let i of Object.keys(e))i!=="name"&&i!=="message"&&Reflect.set(t,i,e[i]);return t},xi=e=>e.data,$r=(e,t)=>({dispose:Le(e,"message",s=>{let o=xi(s);if(typeof o!="object"||o===null)return;let n=o;if(n.kind!=="request"||typeof n.id!="string"||typeof n.name!="string")return;let r=n.id,d=n.name,c=n.payload,h=g=>e.postMessage(g),m=t[d];if(typeof m!="function"){h({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let x={progress:g=>e.postMessage({kind:"progress",id:r,value:g})};Promise.resolve().then(()=>m(c,x)).then(g=>h({kind:"response",id:r,ok:!0,value:g}),g=>h({kind:"response",id:r,ok:!1,error:Od(g)}))})}),wi=(e,t={})=>{let i=t.timeoutMs??5e3,s=t.idPrefix??"",o=0,n=!1,r=new Map,d=M=>{let E=r.get(M);if(E)return r.delete(M),E.timer!==null&&clearTimeout(E.timer),E},c=Le(e,"message",M=>{let E=xi(M);if(typeof E!="object"||E===null)return;let p=E;if(typeof p.id!="string")return;if(p.kind==="progress"){let f=r.get(p.id);f&&f.onProgress?.(p.value);return}if(p.kind!=="response")return;let u=d(p.id);u&&(p.ok?u.resolve(p.value):u.reject(Ld(p.error??{name:"Error",message:"the request failed"})))}),h=()=>{if(n)return;n=!0;let M=[...r.values()];r.clear();for(let E of M)E.timer!==null&&clearTimeout(E.timer),E.reject(new Error(`rpc: closed with request "${E.name}" in flight`));c()},m=Le(e,"error",h),x=Le(e,"messageerror",h),g=(M,E,p={})=>{if(n)return Promise.reject(new Error(`rpc: request "${M}" sent after close`));let u=`${s}${o++}`,f=p.timeoutMs??i;return new Promise((y,w)=>{let v={name:M,resolve:y,reject:w,timer:null,onProgress:p.onProgress};f>0&&(v.timer=setTimeout(()=>{let b=d(u);b&&b.reject(new Error(`rpc: request "${M}" timed out after ${f}ms`))},f)),r.set(u,v);try{e.postMessage({kind:"request",id:u,name:M,payload:E},p.transfer)}catch(b){let S=d(u);S&&S.reject(b instanceof Error?b:new Error(String(b)))}})},k=(M,E,p={})=>{e.postMessage({kind:"request",id:`${s}${o++}`,name:M,payload:E},p.transfer)},A=()=>{m(),x()};return{request:g,post:k,close:()=>{h(),A()}}},$i=(e,t)=>{let i=[],s=new Map,o=!1,n=0;for(let d of Object.keys(t)){let c=t[d];c!==void 0&&(s.set(d,c),i.push(c.on(h=>{o||e.postMessage({kind:"event",event:d,value:h})})))}let r=Le(e,"message",d=>{let c=xi(d);if(typeof c!="object"||c===null)return;let h=c;if(h.kind!=="event"||typeof h.event!="string")return;let m=s.get(h.event);if(!m){n++;return}o=!0;try{m.emit(h.value)}finally{o=!1}});return{dispose:()=>{r();for(let d of i)d()},ignored:()=>n}},Ct=(e,t,i,s)=>{let o=s.owner,n=[],r=!0;o&&n.push(i.subscribe(c=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:c})}));let d=Le(e,"message",c=>{let h=xi(c);if(typeof h!="object"||h===null)return;let m=h;if(m.signal===t){if(o&&m.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:i.peek()});return}!o&&m.kind==="mirror"&&(i.value=m.value)}});return n.push(d),o||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let c of n)c()}}};var Fd=["lock.pin","lock.wake","terminal.data","terminal.exit","stores.event","calls.on","messages.onSend"];var kr=new WeakMap,_r=null,ki=(e=3e3)=>new Promise(t=>{let i=Date.now(),s=()=>{let o=globalThis.carlos;if(o!==void 0){let n=kr.get(o);if(n!==void 0){_r=n,t(n.carlos);return}let r=wi(o.port),d={};for(let g of Fd)d[g]=fe();$i(o.port,d);let c=null,m={present:!0,ready:r.request("app.info",[]).then(g=>(g!==null&&typeof g=="object"&&(c=g),g)),can:g=>c!==null&&Array.isArray(c.capabilities)&&c.capabilities.includes(g),request:(g,k)=>r.request(g,k===void 0?[]:k),on:(g,k)=>d[g]?.on(k)??(()=>{}),port:o.port},x={port:o.port,carlos:m};kr.set(o,x),_r=x,t(m)}else Date.now()-i>e?t(null):setTimeout(s,20)};s()});var _i=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Vd=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),Si=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(i=>i+i).join(""):null},nt=(e,t,i)=>{let[s,o]=[_i(e),_i(t)];return Vd(s.map((n,r)=>n*i+o[r]*(1-i)))},rt=e=>{let t=n=>{let r=n/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[i,s,o]=_i(e);return .2126*t(i)+.7152*t(s)+.0722*t(o)},ot=(e,t)=>{let[i,s]=[rt(e),rt(t)].sort((o,n)=>n-o);return(i+.05)/(s+.05)};var js=(e,t,i)=>{for(let s=.5;s<=1;s+=.02){let o=nt(e,t,s);if(ot(o,t)>=i)return o}return e},Sr=(e,t)=>{let[i,s,o]=_i(e);return`rgba(${i}, ${s}, ${o}, ${t})`},Bd=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),Nd=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),zs=(e,t="calm")=>{let i=e.roles??{},s=i.ground??e.ground??"";if(t==="bold"){let o=i.text??e.ink??"",n=rt(s)<.03?i.accent??e.accent??o:o;return{layer:n,layerText:s,layerText2:js(s,n,4.5),layerQuiet:nt(s,n,.1),layerPrimary:s,onLayerPrimary:n}}return e.scheme==="light"||rt(s)>.4?Nd:Bd},Tr=(e,t,i="calm")=>{let{ground:s,ink:o,accent:n,scheme:r}=e,d=m=>nt(o,s,m),c=ot(s,n)>=4.5?s:["#ffffff","#000000"].sort((m,x)=>ot(x,n)-ot(m,n))[0],h={ground:s,bar:d(.025),pane:d(.04),surface:d(.06),chrome:d(.09),raised:d(.11),field:nt("#000000",s,r==="dark"?.12:.05),hover:d(.14),scrim:Sr(nt("#000000",s,.7),.6),text:o,text2:js(o,s,4.5),text3:js(o,s,3),accent:n,onAccent:c,accentSoft:Sr(n,.2),accentText:ot(n,s)>=4.5?n:o,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...h,...zs({...e,roles:h},i)}};var Mt=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Cr="cobalt";var Mr=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var qd=(e,t="calm")=>{let i=Mt[e.scheme==="dark"?"night":"day"].roles;return Tr(e,{secure:i.secure,warning:i.warning,danger:i.danger,shadow1:i.shadow1,shadow2:i.shadow2,shadow3:i.shadow3,shadow4:i.shadow4},t)},Ti=(e,t={})=>{let i=(typeof e=="string"?Mt[e]:void 0)??Mt[Cr],s=t.layers==="bold"?"bold":"calm",o=Si(t.ground),n=Si(t.ink),r=Si(t.accent);if(o===null&&n===null&&r===null)return{...i,roles:{...i.roles,...zs(i,s)}};let d={scheme:o===null?i.scheme:rt(o)>.35?"light":"dark",ground:o??i.ground,ink:n??i.ink,accent:r??n??i.accent};return{...i,...d,roles:qd(d,s)}};var Ci=e=>{let t=e.roles,i=o=>t[o]??"",s=Object.fromEntries(Object.entries(Mr).map(([o,n])=>["app-"+o,e.apps[n]??n]));return{name:"carlos-"+e.id,canvas:{background:i("ground"),backdrop:i("scrim")},text:{color:i("text"),secondary:i("text2"),muted:i("text3"),accent:i("accentText")},color:{primary:i("accent"),"on-primary":i("onAccent"),"primary-soft":i("accentSoft"),bar:i("bar"),pane:i("pane"),surface:i("surface"),chrome:i("chrome"),raised:i("raised"),field:i("field"),hover:i("hover"),layer:i("layer"),"layer-text":i("layerText"),"layer-text-secondary":i("layerText2"),"layer-quiet":i("layerQuiet"),"layer-primary":i("layerPrimary"),"on-layer-primary":i("onLayerPrimary"),success:i("secure"),warning:i("warning"),danger:i("danger"),...e.apps,...s},border:{color:i("hover"),width:"1px"},shadow:{1:i("shadow1"),2:i("shadow2"),3:i("shadow3"),4:i("shadow4"),field:"none",box:i("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":i("hover"),"checked-track-background":i("accent"),"thumb-background":i("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":i("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:i("text2"),"hover-color":i("text"),"hover-background":i("hover"),"selected-background":i("accent"),"selected-color":i("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":i("text3"),shadow:"none","focus-shadow":"none","focus-background":i("field"),transition:"none"},search:{background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","icon-color":i("text3"),placeholder:i("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:i("hover"),color:i("text"),"default-hover-background":i("chrome"),"primary-background":i("accent"),"primary-border-color":i("accent"),"primary-color":i("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":i("text"),"track-background":i("hover")},"empty-state":{gap:"0",padding:"16px",color:i("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:i("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":i("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":i("text3"),"hover-background":i("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:i("raised"),"border-width":"0","text-gap":"2px","label-color":i("text"),"description-color":i("text2"),"control-gap":"12px"}}}};var Bh=new Map(Object.entries(Mt.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Ud=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript"],Hd=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Wd=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Kd={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},Er=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,i=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,s=e<600?"phone":"desktop",o=e<600?"compact":e<1200?"medium":"expanded";return{mode:s,size:o,width:e,height:t,input:{touch:i,keyboard:!i,pointer:!i}}},Yd={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},Gd=Ti("night"),Xd={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Qd=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Jd={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},Zd={present:!0,level:76,charging:"no"},ep=e=>{let t=e,i=new Set;return{get value(){return t},set value(s){if(!Object.is(t,s)){t=s;for(let o of[...i])o(t)}},peek:()=>t,subscribe:s=>(i.add(s),s(t),()=>i.delete(s))}},tp=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Ir=({id:e,name:t,kind:i=tp(e),answers:s={}})=>{let o=globalThis;if(o.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof o.__carlosDev=="object"&&o.__carlosDev!==null?o.__carlosDev:{},d="carlos:game:"+e+":save",c="carlos:game:"+e+":progress",h=new Map,m=C=>{try{let O=globalThis.localStorage?.getItem(C);if(O!==void 0)return O}catch{}return h.get(C)??null},x=(C,O)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(C,O);return}}catch{}h.set(C,O)},g={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},k={...Yd},A={layout:"lines",marks:"square"},M={top:44,bottom:62},E={name:"Alan"},p={messages:"names",task:"title",weather:!0,music:!0,live:!0},u=Qd.map(C=>({...C})),f=JSON.parse(JSON.stringify(Xd)),y=JSON.parse(JSON.stringify(Jd)),w={...Zd},v={online:!0,wifi:!0,cell:!0},b={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},S=b,z=C=>b.playing?b.position+(C-b.at)/1e3:b.position,$=()=>S===null?null:{...b},P=()=>({theme:{...k},options:{...A},insets:{...M},person:{...E},now:Date.now()}),R={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},j=()=>({...R,figures:R.figures.map(C=>({...C}))}),L=(C,O)=>{let W=Array.isArray(C)?C:[C];return String(W[O])},q=C=>(C==="pause"?R.state="paused":C==="resume"&&(R.state="recording"),j()),U=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],N=40,B=()=>U.map(C=>C.action===null?{...C}:{...C,action:{...C.action}}),K=(C,O)=>{let W=U[0];return W!==void 0&&W.action!==null&&C==="fitness"&&O==="count"&&(N+=20,W.text="6,240 steps \xB7 "+String(N)+" push-ups"),B()},Y=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],se=C=>({...C,tags:[...C.tags]}),oe=C=>({...se(C),paths:[C.name],missing:!1}),Z=C=>{let O=Array.isArray(C)?C[0]:C;return typeof O=="object"&&O!==null&&!Array.isArray(O)?O:{}},ke=new Map,Bt=C=>{if(typeof C!="string")throw new Error("nothing to write");let O=atob(C),W=new Uint8Array(O.length);for(let ee=0;ee<O.length;ee+=1)W[ee]=O.charCodeAt(ee);return W},vt=C=>{let O="";for(let W of C)O+=String.fromCharCode(W);return btoa(O)};ke.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),ke.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let yt={"app.info":()=>({...g}),"system.battery":()=>({...w}),"system.network":()=>({...v}),notify:()=>null,"lock.info":()=>({theme:{...k},privacy:{...p},pinRequired:!1,now:Date.now()}),"lock.lines":()=>u,"lock.glance":()=>f,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>$(),"lock.music.toggle":()=>{let C=Date.now();return Object.assign(b,{position:z(C),at:C,playing:!b.playing}),$()},"lock.music.next":()=>$(),"lock.music.previous":()=>$(),"lock.workout":()=>j(),"lock.workout.control":C=>q(L(C,0)),"lock.live":()=>B(),"lock.live.action":C=>K(L(C,0),L(C,1)),"home.info":()=>P(),"home.lines":()=>u,"home.apps":()=>y,"home.music":()=>$(),"home.music.toggle":()=>{let C=Date.now();return Object.assign(b,{position:z(C),at:C,playing:!b.playing}),$()},"home.music.next":()=>$(),"home.music.previous":()=>$(),"home.workout":()=>j(),"home.workout.control":C=>q(L(C,0)),"home.live":()=>B(),"home.live.action":C=>K(L(C,0),L(C,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":C=>(typeof document<"u"&&(document.title=String(C)),null),"games.save":C=>(x(d,JSON.stringify(C)),!0),"games.load":()=>{let C=m(d);if(C===null)return null;try{return{data:JSON.parse(C),intact:!0}}catch{return null}},"games.progress":C=>(x(c,JSON.stringify(C)),!0),"games.progressRead":()=>{let C=m(c);if(C===null)return null;try{return{progress:JSON.parse(C),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":C=>{let O={tap:10,drop:30,win:80},W=globalThis.navigator;return typeof W?.vibrate=="function"&&W.vibrate(O[String(C)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":C=>{let O=Z(C),W=String(O.path??""),ee=ke.get(W);if(ee===void 0)throw new Error("no such file");return O.as==="bytes"?{data:vt(ee)}:{text:new TextDecoder().decode(ee)}},"files.write":C=>{let O=Z(C),W=String(O.path??""),ee=typeof O.text=="string"?new TextEncoder().encode(O.text):Bt(O.data);return ke.set(W,ee),!0},"files.stat":C=>{let O=String(Z(C).path??""),W=ke.get(O);return W===void 0?O.length===0||O.endsWith("/Projects")||O.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:W.length,mtime:Date.now()}},"media.pick":()=>({items:Y.slice(0,2).map(se)}),"library.list":()=>({items:Y.map(se),total:Y.length}),"library.search":C=>{let O=String(Z(C).query??"").toLowerCase();return Y.filter(W=>W.title.toLowerCase().includes(O)||W.name.toLowerCase().includes(O)).map(se)},"library.get":C=>{let O=Z(C),W=typeof O.path=="string"?O.path.split("/").pop()??"":"",ee=W.length>0?Y.find(Xe=>Xe.name===W):Y.find(Xe=>Xe.hash===String(O.hash??""));return ee===void 0?null:oe(ee)},"library.thumbs":()=>({thumbs:[]}),"library.update":C=>{let O=Z(C),W=Y.find(ee=>ee.hash===String(O.hash??""));if(W===void 0)throw new Error("no such asset");return typeof O.title=="string"&&(W.title=O.title),Array.isArray(O.tags)&&(W.tags=O.tags.map(String)),typeof O.notes=="string"&&(W.notes=O.notes),oe(W)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":C=>{let O=String(Z(C).hash??""),W=Y.find(ee=>ee.hash===O);return W!==void 0&&W.hasTranscript?{text:"A field recording."}:null}},on=i==="home"?Wd:i==="lockscreen"?Hd:["system.battery","system.theme","system.window"],xt={},Dd={"lock.theme":k,"lock.lines":u,"lock.music":$(),"lock.workout":j(),"lock.live":B(),"lock.glance":f,"home.info":P(),"home.lines":u,"home.apps":y,"home.music":$(),"home.workout":j(),"home.live":B(),"system.battery":w,"system.theme":Gd,"system.window":Er()};for(let C of on){let O=s[C];xt[C]=ep(O===void 0?Dd[C]:O())}let nn={};for(let C of Ud){let O=s[C]??yt[C];nn[C]=(...W)=>{console.info("carlos (dev):",C);let ee=O===void 0?null:O(...W),Xe=xt[Kd[C]??C];return Xe!==void 0&&(Xe.value=ee),ee}}let Nt={"lock.pin":fe(),"lock.wake":fe(),"app.paused":fe(),"app.resumed":fe(),"library.changed":fe()},rn=new MessageChannel,wt=rn.port1,qt=rn.port2,$t=[$r(wt,nn)];for(let C of on){let O=xt[C];O!==void 0&&$t.push(Ct(wt,C,O,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let C=()=>{let O=xt["system.window"];O!==void 0&&(O.value=Er())};globalThis.addEventListener("resize",C),$t.push({dispose:()=>globalThis.removeEventListener("resize",C)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let C=()=>Nt[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",C),$t.push({dispose:()=>document.removeEventListener("visibilitychange",C)})}$t.push($i(wt,Nt));let gs=wi(qt,{idPrefix:"dev:"}),jd=gs.request("app.info",[]);o.carlos={present:!0,ready:jd,can:()=>!0,request:(C,O)=>gs.request(C,O===void 0?[]:O),on:(C,O)=>Nt[C]?.on(O)??(()=>{}),port:qt};let an=(C,O)=>{let W=xt[C];W!==void 0?W.value=O:Nt[C]?.emit(O),C==="lock.theme"&&Object.assign(k,O)},zd=()=>{for(let C of $t)try{C.dispose()}catch{}gs.close(),typeof wt.close=="function"&&wt.close(),typeof qt.close=="function"&&qt.close(),Reflect.get(globalThis,"carlos")===o.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:an}),{emit:an,close:zd}};var ip=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},sp=e=>Ci(e),Pr=e=>{let t=Ae(null),i=()=>{let n=t.value;if(!ip(n))return;un(sp(n)),mn(n.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=n.scheme,r.dataset.colors=n.id)},s=cn(i);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",i,{once:!0});let o=Ct(e.port,"system.theme",t,{owner:!1});return()=>{s.dispose(),o.dispose()}};var Os=e=>e.replace(/\/+$/,""),Ar={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},Rr=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",Et=class{entries=new Map;async read(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?i:await i.text()}async readBlob(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?new Blob([i]):i}async write(t,i){this.entries.set(t,i)}async delete(t){let i=`${Os(t)}/`;for(let s of[...this.entries.keys()])(s===t||s.startsWith(i))&&this.entries.delete(s)}async list(t){let i=Os(t),s=i===""?"":`${i}/`,o=new Set;for(let r of this.entries.keys()){if(!r.startsWith(s))continue;let d=r.slice(s.length),c=d.indexOf("/");o.add(c<0?d:d.slice(0,c))}let n=[];for(let r of[...o].sort()){let d=`${i}/${r}`,c=this.entries.get(d);n.push({path:d,name:r,kind:c===void 0?"dir":"file",size:typeof c=="string"?c.length:c?.size??0,modified:0})}return n}async exists(t){if(this.entries.has(t))return!0;let i=`${Os(t)}/`;for(let s of this.entries.keys())if(s.startsWith(i))return!0;return!1}};var Dr=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",op=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(i=>i.toString(16).padStart(2,"0")).join("").slice(0,24)},Mi=class{constructor(t,i){this.files=t,this.root=i}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let i=Dr(t.name??""),s=await op(await t.arrayBuffer()),o=`${this.prefix(s)}.${i}`;return await this.files.exists(o)||await this.files.write(o,t),await this.files.write(`${this.prefix(s)}.md`,JSON.stringify({type:"asset",hash:s,ext:i,kind:Rr(i),mimeType:t.type||Ar[i]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${s}.${i}`}libraryHashFromUri(t){let i=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return i?i[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),i=[];for(let s of t){if(s.kind!=="file"||/\.(md|json)$/i.test(s.name))continue;let[o]=s.name.split("."),n=Dr(s.name);i.push({uri:`file:///media/_library/${s.name}`,hash:o,name:s.name,title:s.name,kind:Rr(n),ext:n,size:s.size,mimeType:Ar[n]||"application/octet-stream"})}return i}async readTranscript(t){let i=this.newHashSource(t),s=await this.files.read(`${this.prefix(i)}.transcript.json`);if(s===null)return null;try{return JSON.parse(s)}catch{return null}}async removeFromLibrary(t){let i=this.newHashSource(t);if(i==="")return 0;let s=`${i}.`,o=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),n=0;for(let r of o)r.name.startsWith(s)&&(await this.files.delete(r.path),n+=1);return n}importerFor(t){return null}async runImporter(){return null}};var np=["project.json","timeline.json","assets/photo.png"],rp=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},ap=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},jr=async(e,t,i="demo")=>{let s=new URL(`../seed/${i}/`,import.meta.url);for(let o of np){let n=new URL(o,s).href;await e.write(`${t}/Projects/${i}/${o}`,o.endsWith(".png")?await ap(n):await rp(n))}};var at="Videos",zr="Projects",lp=6,Te=null,Me=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},be=e=>typeof e=="string"?e:"",cp=async e=>{try{let i=Me(await e.ready).served;return typeof i=="number"?i:0}catch{return 0}},Lr=(e,t)=>{try{return e.can(t)}catch{return!1}},Ls=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",dp=e=>{let t="";for(let i of e)t+=String.fromCharCode(i);return btoa(t)},pp=e=>{let t=atob(e),i=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)i[s]=t.charCodeAt(s);return i},up=e=>({async read(t){try{let i=Me(await e.request("files.read",[{path:t,as:"text"}]));return typeof i.text=="string"?i.text:null}catch{return null}},async readBlob(t){try{let i=Me(await e.request("files.read",[{path:t,as:"bytes"}])),s=be(i.data);if(s==="")return null;let o=pp(s);return new Blob([o.buffer],{type:Qt(Ls(t))})}catch{return null}},async write(t,i){typeof i=="string"?await e.request("files.write",[{path:t,text:i}]):await e.request("files.write",[{path:t,data:dp(new Uint8Array(await i.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let i=Me(await e.request("files.list",[t]));return(Array.isArray(i.entries)?i.entries:[]).map(o=>{let n=Me(o),r=be(n.name),d=n.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:d?"dir":"file",size:typeof n.size=="number"?n.size:0,modified:typeof n.modified=="number"?n.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}}),Or=(e,t,i)=>{let s=new Mi(i,at),o=new Map,n=m=>{let x=o.get(m);if(x!==void 0)return x;let g=s.libraryHashFromUri(m);if(g!==null)return g;let k=/\/library\/([a-f0-9]+)\b/i.exec(m)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(m);return k?k[1]:null},r=async()=>{if(e===null||!t)return[];try{let m=Me(await e.request("library.list",[{limit:200}]));return(Array.isArray(m.items)?m.items:[]).map(g=>{let k=Me(g),A=be(k.hash),M=be(k.url),E=be(k.name)||be(k.title)||A,p=Ls(E);return o.set(M,A),{uri:M,hash:A,name:E,title:be(k.title)||E,kind:be(k.kind)||kt(p),ext:p,size:typeof k.size=="number"?k.size:0,mimeType:be(k.mime)||Qt(p),...typeof k.width=="number"?{width:k.width}:{},...typeof k.height=="number"?{height:k.height}:{},...typeof k.duration=="number"?{duration:k.duration}:{}}})}catch{return[]}},d=async m=>{let x=be(m.url),g=be(m.name)||be(m.title)||"asset";if(x==="")return null;try{let A=await(await fetch(x)).blob(),M=Ls(g),E=new File([A],g.includes(".")?g:`${g}.${M}`,{type:A.type||Qt(M)});return{uri:await s.importToLibrary(E),kind:kt(M),ext:M,name:g}}catch{return null}};return{library:{importToLibrary:m=>s.importToLibrary(m),removeFromLibrary:m=>s.removeFromLibrary(m),async mediaItems(){let[m,x]=await Promise.all([r(),s.mediaItems()]);return[...m,...x]},libraryHashFromUri:n,async readTranscript(m){let x=n(m)??m;if(e!==null&&t&&Lr(e,"library:all"))try{let g=await e.request("library.transcript",[{hash:x}]);if(g!==null&&typeof g=="object")return g}catch{}return await s.readTranscript(m)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let m=Me(await e.request("media.pick",[{kinds:["image","video","audio"]}])),x=Array.isArray(m.items)?m.items:[],g=[];for(let k of x){let A=await d(Me(k));A!==null&&g.push(A)}return g}catch{return[]}}}},mp=async()=>{let e=new Et,t=Or(null,!1,e);xs({files:e,root:at,media:zr,config:{title:"Video",folders:[at]},library:t.library}),await jr(e,at);let i=await ki();if(i===null||await cp(i)<lp||!Lr(i,"files:videos"))return;let s=up(i),o=Or(i,!0,s);xs({files:s,root:at,media:zr,config:{title:"Video",folders:[at]},library:o.library}),Te!==null&&(Te.pick=o.pick)},Fs=()=>(Te!==null||(Te={ready:Promise.resolve(),pick:null},Te.ready=mp()),Te.ready),Fr=async()=>(await Fs(),Te?.pick===null||Te===null?[]:await Te.pick());var Vr=typeof window>"u"?null:Ir({id:"video",name:"Video"});Vr!==null&&Reflect.set(window,"__dev",Vr);typeof window<"u"&&await Fs();if(typeof window<"u"){let e=await ki();e!==null&&Pr(e)}var Br=wr({name:"video",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:Ci(Ti("night"))});var hp=e=>{let t=Object.entries(e);if(!t.some(([,s])=>s.sync))return e;let i=Object.fromEntries(t.map(([s,o])=>[s,o.sync?{...o,attribute:!1}:o]));return!i.dataPending&&t.some(([,s])=>s.sync&&s.query)&&(i.dataPending=l.boolean({defaultValue:!1})),i},Nr={name:"syncProps",props:hp,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let i=e;e.$own(Object.entries(t.properties||{}).filter(([,s])=>s.sync).map(([s,o])=>hn({store:e.$state,key:s,prop:o,host:i}).unbind))}}};te.use(Nr);var fp=e=>typeof e=="function"&&e.prototype instanceof te,V=(e,t)=>{if(fp(t)){te.register(e,t);return}te.define(t)};var qr=T({tag:"lc-badge",props:{variant:"default",size:"md",outline:l.boolean(),soft:l.boolean(),dot:l.boolean(),corner:l.boolean(),place:l.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:l.boolean(),secondary:l.boolean(),success:l.boolean(),danger:l.boolean(),warning:l.boolean(),info:l.boolean()},style:!0});var Ur=T({tag:"lc-container",style:!0,props:{padding:l.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:l.string({enum:["visible","hidden","auto","scroll"]}),variant:l.string({enum:["default","filled","outlined","elevated"]})}});var Ei=({handle:e,enabled:t,capture:i=!0,touchFallback:s=!1,mouse:o=!0,multiple:n=!1}={})=>ne({props:{_drag:l.object({reactive:!1,defaultValue:null}),_dragRaf:l.number({reactive:!1,defaultValue:0})},connected(){let r=this,d=v=>{if(!e)return!0;let b=v.composedPath(),S=b.indexOf(this);for(let z of S===-1?b:b.slice(0,S+1))if(z instanceof Element&&z.matches(e))return!0;return!1},c=new Map,h=new Set,m=()=>{let v=c.values().next();this._drag=v.done?null:v.value,v.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},x=v=>{if(!h.delete(v))return;let b=c.get(v);if(!b)return;let S={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:v,time:b.time};r.onDragMove?.(S)},g=()=>{this._dragRaf=0;for(let v of h){let b=c.get(v);if(!b)continue;let S={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:v,time:b.time};r.onDragMove?.(S)}h.clear()},k=(v,b,S,z)=>{let $={pointerId:v,startX:b,startY:S,x:b,y:S,dx:0,dy:0,time:z.timeStamp};c.set(v,$),m();let P={x:b,y:S,event:z,pointerId:v,time:z.timeStamp};r.onDragStart?.(P)},A=(v,b,S,z)=>{let $=c.get(v);$&&($.x=b,$.y=S,$.dx=b-$.startX,$.dy=S-$.startY,$.time=z,h.add(v),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(g)))},M=(v,b,S,z,$)=>{let P=c.get(v);if(!P)return;x(v),c.delete(v),h.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let R=S??P.x,j=z??P.y,L=$??P.time;m();let q={dx:R-P.startX,dy:j-P.startY,x:R,y:j,cancelled:b,pointerId:v,time:L};r.onDragEnd?.(q)},E=null,p=()=>{E?.(),E=null},u=(v,b,S)=>{let z=c.get(v);return!!(z&&r.dragYields?.({dx:b-z.startX,dy:S-z.startY}))},f=(v=>{let b=v;if(c.has(b.pointerId)){if(u(b.pointerId,b.clientX,b.clientY)){M(b.pointerId,!0),c.size===0&&p();return}A(b.pointerId,b.clientX,b.clientY,b.timeStamp)}}),y=(v=>{let b=v;c.has(b.pointerId)&&(i&&this.hasPointerCapture(b.pointerId)&&this.releasePointerCapture(b.pointerId),M(b.pointerId,v.type==="pointercancel",b.clientX,b.clientY,b.timeStamp),c.size===0&&p())}),w=(v=>{let b=v;!n&&c.size>0||c.has(b.pointerId)||t&&!this[t]||s&&b.pointerType==="touch"||b.pointerType==="mouse"&&(!o||b.button!==0)||d(v)&&(v.preventDefault(),i?this.setPointerCapture(b.pointerId):E||(document.addEventListener("pointermove",f),document.addEventListener("pointerup",y),document.addEventListener("pointercancel",y),E=()=>{document.removeEventListener("pointermove",f),document.removeEventListener("pointerup",y),document.removeEventListener("pointercancel",y)}),k(b.pointerId,b.clientX,b.clientY,v))});if(this.addEventListener("pointerdown",w),this.$own(()=>this.removeEventListener("pointerdown",w)),i&&(this.addEventListener("pointermove",f),this.addEventListener("pointerup",y),this.addEventListener("pointercancel",y),this.$own(()=>{this.removeEventListener("pointermove",f),this.removeEventListener("pointerup",y),this.removeEventListener("pointercancel",y)})),s){let b=($=>{let P=$;c.size||P.touches.length!==1||t&&!this[t]||d($)&&k(-1,P.touches[0].clientX,P.touches[0].clientY,$)}),S=($=>{let P=$;if(!c.has(-1))return;let{clientX:R,clientY:j}=P.touches[0];if(u(-1,R,j)){M(-1,!0);return}P.preventDefault(),A(-1,R,j,$.timeStamp)}),z=($=>{let P=$;if(!c.has(-1))return;let R=P.changedTouches[0];R&&A(-1,R.clientX,R.clientY,$.timeStamp),M(-1,$.type==="touchcancel")});this.addEventListener("touchstart",b,{passive:!0}),this.addEventListener("touchmove",S,{passive:!1}),this.addEventListener("touchend",z),this.addEventListener("touchcancel",z),this.$own(()=>{this.removeEventListener("touchstart",b),this.removeEventListener("touchmove",S),this.removeEventListener("touchend",z),this.removeEventListener("touchcancel",z)})}this.$own(()=>{p(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,c.clear(),h.clear(),this._drag=null})}});var Hr=T({mixins:[Ei({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:l.string(),vertical:l.boolean(),resizable:!1,key:l.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:l.number({sync:"local",scope:"key"}),nextSize:l.number({sync:"local",scope:"key"}),_prevElem:l.object({reactive:!1,defaultValue:null}),_nextElem:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,i){let s=Math.max(e,t||0);return i?Math.min(s,i):s},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i||!this._prevElem||!this._nextElem)return;let s=this.vertical?e:t,o=(this.vertical?i.prevW:i.prevH)+(this.vertical?i.nextW:i.nextH),n=this._clamp((this.vertical?i.prevW:i.prevH)+s,this.minPrev,this.maxPrev),r=o-n;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),n=o-r),!(n<=0||r<=0)&&(this._prevElem.style.flexBasis=`${n}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var Wr=T({tag:"lc-draggable",style:!0,props:{"dragged-id":l.string(),handle:"",target:l.string(),onDragged:l.function(),_lastDownTarget:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(i=>this.handleDragStart(i)),t=(i=>this.handleDragEnd(i));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let i=(s=>{this._lastDownTarget=s.target});this.addEventListener("mousedown",i,!0),this.$own(()=>this.removeEventListener("mousedown",i,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Kr=T({tag:"lc-droparea",style:!0,props:{_dropIndex:l.number({reactive:!1,defaultValue:-1}),onDropped:l.function(),"droparea-id":l.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),i=this.handleDragEnter.bind(this),s=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",i),this.addEventListener("dragleave",s),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",i),this.removeEventListener("dragleave",s)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),i=this["droparea-id"],s={draggedId:t,targetId:i,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(s),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),i=this.direction==="horizontal",s=t.length;for(let d=0;d<t.length;d++){let c=t[d].getBoundingClientRect();if(i){let h=c.left+c.width/2;if(e<h){s=d;break}}else{let h=c.top+c.height/2;if(e<h){s=d;break}}}this._dropIndex=s;let o=this.getBoundingClientRect(),n;if(t.length===0)n=4;else if(s<t.length){let d=t[s].getBoundingClientRect();n=i?d.left-o.left:d.top-o.top}else{let c=t[t.length-1].getBoundingClientRect();n=i?c.right-o.left:c.bottom-o.top}let r=i?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${n}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Yr=T({tag:"lc-flex",style:!0,props:{direction:l.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:l.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:l.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:l.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:l.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var Vs=/^[a-z][a-z0-9-]*$/,gp=/stroke-width="[\d.]+"/g;var bp=({body:e,width:t,height:i},{solid:s=!1,bold:o=!1}={})=>{let n=e.replaceAll("currentColor","#000"),r=s?n.replaceAll('fill="none"','fill="#000"'):n,d=o?r.replace(gp,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${i}">${d}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},vp=({body:e})=>e.includes('fill="none"'),yp=({body:e})=>/stroke-width="[\d.]+"/.test(e),Gr=(e,t,{solid:i=!1,bold:s=!1}={})=>{if(!Vs.test(e)||i&&!vp(t)||s&&!yp(t))return"";let o=`:where(.lc-icon,lc-icon)[name="${e}"]${i?"[solid]":""}${s?"[bold]":""}`,n=bp(t,{solid:i,bold:s});return i||s?`${o}{--lc-icon-mask:url("${n}")}`:`${o}{--lc-icon-mask:url("${n}");--lc-icon-paint:currentColor}`};var Xr=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Bs=e=>typeof e=="string"&&Vs.test(e),Qr=new Map,qs=new Set,Jr=new Set,It=null,Ii="",Zr=()=>{let e=globalThis.document;return It||!e||typeof CSSStyleSheet>"u"||(It=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,It]),It};var xp=e=>{if(Jr.has(e))return;let t=Zr();t&&(Jr.add(e),Ii+=`${Xr(e)}
`,t.replaceSync(Ii))},wp=e=>{let t=Qr.get(e);return t||Qr.set(e,t=Qe.load?Qe.load(e):Promise.resolve(null)),t},Ns=new Set,$p=(e,t)=>{let i=globalThis.document;if(Ns.has(t)||!i||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let s=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Ns.has(t)||Qe.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Ns.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});i.readyState==="complete"?s():globalThis.addEventListener("load",s,{once:!0})},ea=(e,t)=>t?`${e}[${t}]`:e,ta=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],kp=async(e,t,i)=>{let s=await wp(e),o=Zr();if(!s||!o)return;let n="";for(let r of ta(t,i)){let d=ea(e,r);if(qs.has(d))continue;qs.add(d);let c=Gr(e,s,{solid:r==="solid",bold:r==="bold"});c&&(n+=`${c}
`)}n&&(Ii+=n,o.replaceSync(Ii))},ia=T({tag:"lc-icon",style:!0,props:{name:l.string(),solid:l.boolean(),bold:l.boolean(),size:l.string(),color:l.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,i=!1){if(Bs(e)&&!Qe.load&&$p(this,e),!(!Bs(e)||!Qe.load||ta(t,i).every(s=>qs.has(ea(e,s)))))return dn(kp(e,t,i),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},s=>console.error(`Error drawing icon: ${e}`,s))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&xp(this.size)},render(){return this.name&&!Bs(this.name)?this.name:null}});var sa=T({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:l.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:l.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:l.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:l.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:l.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:l.string(),heading:l.string(),ariaLabel:l.string()},_click(e){if(!this.href)return;let t=e.composedPath(),i=this.querySelector(":scope > a[part~=lc-card-link]"),s=i?t.indexOf(i):-1;if(t.slice(0,s===-1?t.length:s).some(n=>n instanceof Element&&n.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();xe.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${xe.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var _p=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,de=e=>{let t=String(e??"").trim().match(_p);if(!t)return{hex:"",alpha:null};let i=t[1].toLowerCase();i.length<=4&&(i=[...i].map(o=>o+o).join(""));let s=i.length===8?Math.round(parseInt(i.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${i.slice(0,6)}`,alpha:s}},lt=(e,t,i)=>{let{hex:s}=de(e);if(!s)return"";if(!i||t===null||t>=1)return s;let o=Math.max(0,Math.min(1,t));return`${s}${Math.round(o*255).toString(16).padStart(2,"0")}`},oa=(e,t)=>{let i=de(e),s=de(t);return i.hex!==""&&i.hex===s.hex&&(i.alpha??1)===(s.alpha??1)};var na=T({mixins:[ge],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:l.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=de(this.value);this._commit(lt(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=de(this._draft);if(!t.hex)return;let{alpha:i}=de(this.value);this._commit(lt(t.hex,t.alpha??i,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=de(this._draft);if(t.hex){let{alpha:i}=de(this.value);this._commit(lt(t.hex,t.alpha??i,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=de(this.value),i=Number(e.target.value);this._commit(lt(t||"#000000",i/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=de(e);this._commit(lt(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=de(this.value),i=Math.round((t??1)*100),s=this._draft||this.value,o=this._locked();return a`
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
                aria-selected=${oa(n,this.value)?"true":"false"}
                aria-label=${n}
                style="--lc-color-picker-value: ${de(n).hex||"transparent"}; --lc-color-picker-opacity: ${de(n).alpha??1}"
                ?disabled=${o}
                @click=${()=>this._pickSwatch(n)}
              ></button>
            `)}
          </div>
        `:D}
    `}});var Pi=({events:e="click",capture:t=!0,defer:i=!0}={})=>ne({connected(){let s=Array.isArray(e)?e:[e],o=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},n=()=>{if(!(typeof document>"u"))for(let r of s)document.addEventListener(r,o,{capture:t}),this.$own(()=>document.removeEventListener(r,o,{capture:t}))};if(i){let r=setTimeout(n,0);this.$own(()=>clearTimeout(r))}else n()}});var Sp=0,ra=!1,Tp=e=>{if(e.key!=="Escape")return;let t=pe.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},aa=()=>{document.body.style.overflow=pe.stack.value.some(e=>e.lockScroll)?"hidden":""},pe={stack:Ae([]),open(e,{dismiss:t,dismissible:i=!0,lockScroll:s=!1,restoreFocus:o=!0}={}){ra||(document.addEventListener("keydown",Tp,!0),ra=!0);let n=document.activeElement,r=o&&n instanceof HTMLElement?n:null,d=`ov${Sp+=1}`;return pe.stack.value=[...pe.stack.value,{id:d,host:e,dismiss:t,dismissible:i,lockScroll:s,opener:r}],aa(),d},close(e){let t=pe.stack.value.find(i=>i.id===e);t&&(pe.stack.value=pe.stack.value.filter(i=>i.id!==e),aa(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&pe.stack.value.at(-1)?.id===e},closeTop(){pe.close(pe.stack.value.at(-1)?.id??null)}};var Ai=({prop:e="open",lockScroll:t=!1,restoreFocus:i=!0,dismissible:s}={})=>ne({props:{_overlayId:l.string({attribute:!1,defaultValue:null})},updated({changedProps:o}){if(!o.has(e))return;let n=this;this[e]&&!this._overlayId?this._overlayId=pe.open(this,{lockScroll:t,restoreFocus:i,dismissible:s??typeof n.onEscape=="function",dismiss:()=>n.onEscape?.()}):!this[e]&&this._overlayId&&(pe.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(pe.close(this._overlayId),this._overlayId=null)}});var Cp=["top","bottom","left","right"],Ri=(e,t="center")=>{let[i,s]=String(e??"").split("-"),o=Cp.includes(i)?i:"bottom";return{side:o,align:s==="left"||s==="top"||s==="start"?"start":s==="right"||s==="bottom"||s==="end"?"end":o==="left"||o==="right"?"center":t}},la=(e,t,i,s)=>{let o=e+t>i?i-t-s:e;return o<s?s:o},Di=({trigger:e,floating:t,side:i,align:s,offset:o=0,viewport:n,gutter:r=8})=>{let d=(m,x,g)=>s==="center"?m+x/2-g/2:s==="end"?m+x-g:m,c=0,h=0;return i==="top"||i==="bottom"?(c=i==="bottom"?e.bottom+o:e.top-t.height-o,h=d(e.left,e.width,t.width)):(h=i==="right"?e.right+o:e.left-t.width-o,c=d(e.top,e.height,t.height)),{left:la(h,t.width,n.width,r),top:la(c,t.height,n.height,r)}};var ji=ne({mixins:[Pi(),Ai()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:l.object({reactive:!1,defaultValue:null}),_reposition:l.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:i}=Ri(this.position,"start"),{top:s,left:o}=Di({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:i,offset:this.offset,viewport:{width:Ve.width,height:Ve.height}});this.style.top=`${s}px`,this.style.left=`${o}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=Ve.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var ct=(e,t,i,{wrap:s=!1,orientation:o="vertical",homeEnd:n=!1}={})=>{if(i<=0)return null;if(n&&e==="Home")return t===0?null:0;if(n&&e==="End")return t===i-1?null:i-1;let r=o!=="horizontal",d=o!=="vertical",c=r&&e==="ArrowDown"||d&&e==="ArrowRight";if(!c&&!(r&&e==="ArrowUp"||d&&e==="ArrowLeft"))return null;if(t<0)return c?0:s?i-1:0;let m=c?1:-1,x=s?(t+m+i)%i:Math.min(i-1,Math.max(0,t+m));return x===t?null:x};var ca=T({mixins:[ji],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:l.array(),content:l.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(o=>this._handleMenuClick(o)),t=(o=>this._handleKeydown(o)),i=()=>document.addEventListener("keydown",t,!0),s=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",i),this.addEventListener("popover-close",s),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",i),this.removeEventListener("popover-close",s),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let i=document.activeElement,s=i instanceof HTMLElement?t.indexOf(i):-1,o=ct(e.key,s,t.length,{wrap:!0});o!==null&&t[o].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let i=e.target.closest("a, button");i&&!i.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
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
    `}});var da={sm:22,md:30,lg:40},pa=T({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:l.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${da[this.size]||da.md}></lc-icon></div>`:D}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var ua=T({tag:"lc-join",props:{orientation:l.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var ma=T({tag:"lc-label",props:{for:l.string(),text:l.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var zi=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Us=(e,t)=>{let i=e;for(let s of zi(t)){if(i==null||typeof i!="object")return;i=i[s]}return i},ha=(e,t,i)=>{let s=zi(t);if(!s.length)return e;let o=e;for(let n=0;n<s.length-1;n++){let r=s[n],d=o[r];(d==null||typeof d!="object")&&(o[r]=typeof s[n+1]=="number"?[]:{}),o=o[r]}return o[s[s.length-1]]=i,e};var Li=e=>zi(e).join("."),dt=new Map,fa={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},J=(e,t)=>{dt.set(e,t)},ga=e=>dt.get(e);var ba=e=>{let t=new Set,i=s=>{let o=s.cmsType||s.type,n=fa[o]??(dt.has(o)?[]:fa.text);for(let r of n)t.add(r);if(s.type==="object")for(let r of s.fields||[])i(r);if(s.type==="array"){s.itemField&&i(s.itemField);for(let r of s.itemFields||[])i(r)}};for(let s of e)i(s);return t},Oi=(e,t,i=()=>{},s=a)=>(dt.get(e.cmsType||e.type)||dt.get("text"))(e,t,i,s),ve=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let i=e.target;return i?.type==="checkbox"?!!i.checked:i?.value},Ws=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Mp=(e,t="")=>((i,s,o,n)=>n`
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
      inputmode=${i.inputmode||D}
      autocomplete=${i.autocomplete||D}
      autocapitalize=${i.autocapitalize||D}
      .min=${i.min??null}
      .max=${i.max??null}
      .step=${i.step??(e==="number"?"any":null)}
    ></lc-input>
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])J(e,Mp(e,t));J("color",(e,t,i,s)=>s`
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
    .swatches=${Ws(e.options).map(o=>String(o.value))}
  ></lc-color-picker>
`);J("week-hours",(e,t,i,s)=>s`
  <lc-week-hours
    @change=${o=>i(ve(o))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);J("textarea",(e,t,i,s)=>s`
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
`);J("select",(e,t,i,s)=>s`
  <lc-select
    @change=${o=>i(ve(o))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${Ws(e.options)}
  ></lc-select>
`);J("multi-select",(e,t,i,s)=>s`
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
    .options=${Ws(e.options)}
  ></lc-select>
`);var va=((e,t,i,s)=>s`
  <lc-checkbox
    @change=${o=>i(ve(o))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);J("checkbox",va);J("switch",va);J("file",(e,t,i,s)=>s`
  <lc-file-upload
    @change=${o=>i(o.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);J("files",(e,t,i,s)=>s`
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
`);J("json",(e,t,i,s)=>s`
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
`);var Hs=(e,t,i,s,o)=>{let n=e.errors??{},r=n[Li(t.name)],d={...t,errors:n};return r?o`
    <div class="form-field has-error">
      ${Oi(d,i,s,o)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:Oi(d,i,s,o)};J("object",(e,t,i,s)=>{let o=(e.fields||[]).map(n=>Hs(e,{...n,name:`${e.name}.${n.name}`},Us(t,n.name),r=>i({...t&&typeof t=="object"?t:{},[n.name]:r}),s));return e.collapsible?s`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${o}</div>
      </lc-accordion>
    `:s`
    <fieldset class="lc-form-group">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${o}
    </fieldset>
  `});J("array",(e,t,i,s)=>{let o=Array.isArray(t)?t:[],n=e.itemFields||[],r=!n.length&&e.itemField?e.itemField:null,d=()=>r?r.defaultValue??null:Object.fromEntries(n.map(g=>[g.name,g.defaultValue??null])),c=(g,k)=>i(o.map((A,M)=>M===g?k:A)),h=(g,k)=>{let A=g+k;if(A<0||A>=o.length)return;let M=[...o];[M[g],M[A]]=[M[A],M[g]],i(M)},m=e.max!=null&&o.length>=Number(e.max),x=e.emptyLabel??G("lc-field","nothingYet");return s`
    <fieldset class="lc-form-list">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${o.length===0&&x?s`<p class="lc-form-list-empty">${x}</p>`:""}
      ${o.map((g,k)=>s`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?Hs(e,{...r,name:`${e.name}[${k}]`,label:r.label||""},g,A=>i(o.map((M,E)=>E===k?A:M)),s):n.map(A=>Hs(e,{...A,name:`${e.name}[${k}].${A.name}`},Us(g,A.name),M=>c(k,{...g&&typeof g=="object"?g:{},[A.name]:M}),s))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${k===0}
              @click=${()=>h(k,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${k===o.length-1}
              @click=${()=>h(k,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>i(o.filter((A,M)=>M!==k))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${m||e.disabled}
          @click=${()=>i([...o,d()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(g=>s`
          <lc-button size="sm" ghost icon=${g.icon||D} title=${g.title||g.label}
            ?disabled=${e.disabled}
            @click=${()=>g.onClick?.(o)}>${g.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var Ep=new Set(dt.keys()),ya=e=>Ep.has(e.cmsType||e.type);var wa=null,$a=e=>{wa=e},xa=new Map,ka=e=>{let t=wa,i=globalThis.customElements;if(t===null||i===void 0)return null;let s=e.filter(o=>i.get(o)===void 0);return s.length===0?null:Promise.all(s.map(o=>{let n=xa.get(o);if(n!==void 0)return n;let r=t(o);return xa.set(o,r),r})).then(()=>{})};var Ks="lc-form",_a="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",Pt=(e,t,i)=>{t.includes(".")||t.includes("[")?ha(e,t,i):e[t]=i},Fi=e=>String(e).padStart(2,"0"),Ip=/^\d{4}-\d{2}-\d{2}$/,Pp=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,Sa=(e,t=!1)=>{if(typeof e=="string"){if(Ip.test(e))return t?`${e}T00:00`:e;if(Pp.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let i=new Date(e);if(Number.isNaN(i.getTime()))return e;let s=`${i.getFullYear()}-${Fi(i.getMonth()+1)}-${Fi(i.getDate())}`;return t?`${s}T${Fi(i.getHours())}:${Fi(i.getMinutes())}`:s},Ta=T({tag:"lc-form",style:!0,props:{fields:l.array({defaultValue:[]}),data:l.object({defaultValue:{}}),loading:!1,typeHandlers:l.object({attribute:!1,defaultValue:{}}),errors:l.object({defaultValue:{}}),layout:l.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:l.object({attribute:!1,defaultValue:()=>({})}),_loads:l.object({reactive:!1,defaultValue:()=>new Map}),_refusing:l.boolean({reactive:!1,defaultValue:!1}),_pendingControls:l.boolean({reactive:!1,defaultValue:!1}),_controlLoad:l.number({reactive:!1,defaultValue:0})},events:{"field-change":l.object({name:l.string(),value:l.any(),values:l.object()}),"form-invalid":l.object({errors:l.object()}),"form-submit":l.object()},connected(){for(let i of this.fields||[])i.loadOptions&&this.loadFieldOptions(i);let e=i=>this._onControlEdit(i),t=i=>this._onControlInvalid(i);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=ka([...ba(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;if(!i)return;let s=this.getFieldConfig(i);s.name&&(this.errors={...this.errors,[i]:t.validationMessage||G(Ks,"required",{label:s.label||i})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let i of this.visibleFields()){if(!i.required)continue;let s=e[i.name];(s==null||s===""||Array.isArray(s)&&s.length===0)&&(t[i.name]=G(Ks,"required",{label:i.label||i.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${_a}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:i}=e;if(!i)return!0;let s=t??this.data;return typeof i=="function"?!!i(s):!!s[i]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let i=t.dependsOn;!i||!(Array.isArray(i)?i:[i]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let i=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:i,error:""}};try{let s=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:s||[],error:""}}}catch(s){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:s instanceof Error?s.message:G(Ks,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let i=this._options[e.name],s=i?.options??[],o=Array.isArray(t)?t:t===""||t==null?[]:[t],n=new Set(s.map(d=>typeof d=="object"?d.value:d)),r=o.filter(d=>!n.has(d)).map(d=>({value:d,label:String(d)}));return{...e,options:[...s,...r],disabled:e.disabled||!!i?.loading,...i?.error?{help:i.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},i=new Set(this.visibleFields().map(s=>s.name));for(let s of this.fields||[])i.has(s.name)&&(s.cmsType||s.type==="object"||s.type==="array"||this.typeHandlers[s.type]?.render)&&this.data[s.name]!==void 0&&(t[s.name]=this.data[s.name]);return e.forEach(s=>{let o=s.closest(_a);if(o&&o!==s)return;let n=s.getAttribute("name")||s.name;if(!n||!i.has(n))return;let r=s.tagName.toLowerCase(),d=this.getFieldConfig(n);if(r==="lc-checkbox"||r==="lc-switch"||s.type==="checkbox"){Pt(t,n,s.checked===!0);return}if(s.type==="number"||s.getAttribute("type")==="number"){let m=s.value;Pt(t,n,m!==""&&m!==null&&m!==void 0?parseFloat(String(m)):null);return}if(r==="lc-file-upload"){Pt(t,n,s.value??(d.type==="files"?[]:null));return}if(s.multiple||s.hasAttribute("multiple")||d.type==="multi-select"){let m=s.value;Pt(t,n,Array.isArray(m)?m:m&&m!==""?[m]:[]);return}let h=s.value;Pt(t,n,h===""||h===void 0?null:h)}),t},serialize(e){let t={...e};for(let i of this.fields||[]){let s=t[i.name];if(s!=null&&!(i.type==="file"||i.type==="files")){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].serialize?.(s,i)??s;continue}switch(i.type){case"json":if(typeof s=="string")try{t[i.name]=JSON.parse(s)}catch{}break;case"textarea":if(i.name.includes("json")||typeof i.defaultValue=="object")try{t[i.name]=JSON.parse(s)}catch{}break;case"number":typeof s=="string"&&(t[i.name]=s===""?null:parseFloat(s)||0);break;case"switch":case"checkbox":typeof s=="string"&&(t[i.name]=s==="true"||s==="1");break}}}return t},deserialize(e){let t={...e};for(let i of this.fields||[]){let s=t[i.name];if(s!==void 0){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].deserialize?.(s,i)??s;continue}switch(i.type){case"json":typeof s!="string"&&(t[i.name]=JSON.stringify(s,null,2));break;case"textarea":(Array.isArray(s)||typeof s=="object"&&s!==null)&&(t[i.name]=JSON.stringify(s,null,2));break;case"date":s&&(t[i.name]=Sa(s));break;case"datetime-local":s&&(t[i.name]=Sa(s,!0));break}}}return t},_onControlEdit(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;!i||!this.getFieldConfig(i).name||queueMicrotask(()=>this._announceEdit(i))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let i=this.collectFormData(),s=this.serialize(i);this.$emit("form-submit",s)},renderField(e,t){let i=this.typeHandlers[e.type]?.render;if(i)return i(e,t,n=>this._fieldChanged(e,n));let o=e.type==="object"||e.type==="array"||!!(e.cmsType&&ga(e.cmsType))?n=>this._fieldChanged(e,n):()=>queueMicrotask(()=>this._announceEdit(e.name));return Oi(e,t,o,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([i,s])=>[Li(i),String(s)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(i=>{let s=e[i.name],o={...this._withOptions(i,s),errors:t},n=t[Li(o.name)],r=o.help||o.description;return a`
            <div class="form-field ${o.class||""} ${n?"has-error":""}">
              ${o.label&&!ya(o)?a`<lc-label text=${o.label} ?required=${o.required}></lc-label>`:""}
              ${this.renderField(o,s)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${n?a`<span class="form-error" role="alert">${n}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var Ca=T({mixins:[ge],tag:"lc-input",props:{type:l.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:l.string(),min:l.any({defaultValue:null}),max:l.any({defaultValue:null}),step:l.any({defaultValue:null}),prefix:"",ariaLabel:l.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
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
    `}});var Ma=T({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:l.boolean(),static:!1},events:{select:l.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&xe.click(e),this.$emit("select",{href:this.href})},render(){let e=a`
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
      </slot>`;return this.static?a`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?a`<a part="lc-list-row-row" href=${xe.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:a`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var Ea=T({tag:"lc-media-card",style:!0,props:{src:l.string(),alt:l.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:l.boolean({attribute:!1})},events:{close:l.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(i=>i.nodeType===Node.ELEMENT_NODE||(i.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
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
    `}});var Ia=T({mixins:[Ai({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:l.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:l.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:l.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let i=e.getBoundingClientRect();i.top<=t.clientY&&t.clientY<=i.top+i.height&&i.left<=t.clientX&&t.clientX<=i.left+i.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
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
    `}});var Ap=350,Rp=45,Pa=T({mixins:[ge],tag:"lc-number-input",props:{_holdTimer:l.object({reactive:!1,defaultValue:null}),value:l.number({defaultValue:null}),min:l.number({defaultValue:null}),max:l.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,i=()=>{t+=1;let s=t<8?1:t<16?4:10;this.nudge(e*this.step*s),this._holdTimer=setTimeout(i,Math.max(Rp,200-t*12))};this._holdTimer=setTimeout(i,Ap)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let i=t;this.min!==null&&(i=Math.max(this.min,i)),this.max!==null&&(i=Math.min(this.max,i)),i=Number(i.toFixed(10)),i!==this.value&&(this.value=i,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,i=this.max!==null&&e>=this.max;return a`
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
    `}});var Aa=T({mixins:[ji],tag:"lc-popover",style:!0,props:{arrow:!0}});var Ra=T({tag:"lc-progress-bar",props:{value:0,max:100,variant:l.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
    `}});var Da=T({tag:"lc-segmented",props:{options:l.array({defaultValue:[]}),value:"",values:l.array({defaultValue:[]}),multiple:!1,disabled:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:l.object({value:l.string(),values:l.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let i=this._options().map(o=>o.value),s=[...i.filter(o=>t.has(o)),...[...t].filter(o=>!i.includes(o))];this.values=s,this.$emit("change",{value:e,values:s})},render(){let e=this._options(),t=this.multiple;return a`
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
      </div>`}});var ja=T({tag:"lc-sidebar-section",style:!0,props:{label:"",count:l.number({defaultValue:null}),collapsed:!1,fill:!1,static:l.boolean(),icon:"",size:l.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:l.object({collapsed:l.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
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
    `}});var za=T({mixins:[ge],tag:"lc-slider",props:{_dragging:l.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),i=this.value.toString();t&&t.value!==i&&(t.value=i)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,i=this.value+e*this.step,s=Math.min(this.max,Math.max(this.min,Number(i.toFixed(t))));s!==this.value&&(this.value=s,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,i){let s=e<0?this.value<=this.min:this.value>=this.max;return a`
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
      </div>`:e}});var Oa=T({mixins:[Ei({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:l.string(),maxSize:l.string(),minSecondary:"50px",primarySize:l.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:l.string(),resizable:!1,_primaryPanel:l.object({reactive:!1,defaultValue:null}),_secondaryPanel:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let i=this._parseSize(e);return i?i.unit==="px"?i.value:i.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i)return;let s=this.direction==="horizontal"?e:t,o=i.primaryPx+s,n=this._toPixels(this.minSize,i.containerSize),r=this._toPixels(this.maxSize,i.containerSize);n!==null&&(o=Math.max(n,o)),r!==null&&(o=Math.min(r,o)),o=Math.min(o,i.containerSize-(this._toPixels(this.minSecondary,i.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${o}px`,this._secondaryPanel.style.flexBasis=`${i.containerSize-o}px`),this.primarySize=`${o}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var La=["aria-label","aria-labelledby","aria-describedby"],Fa=T({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:l.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:La}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of La){let i=this.getAttribute(t);i===null?e.removeAttribute(t):e.setAttribute(t,i)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
    `}});var Dp="lc-tabs",Va=T({tag:"lc-tabs",props:{_tabsBaseId:l.string({reactive:!1,defaultValue:""}),_raf:l.number({reactive:!1,defaultValue:0}),_suppressClick:l.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:l.array({attribute:!1,defaultValue:[],itemType:{id:l.string(),label:l.string(),icon:l.string(),badge:l.string(),closable:l.boolean(),disabled:l.boolean()}}),variant:l.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:l.boolean(),responsive:l.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":l.number(),"tab-close":l.object(),"tab-reorder":l.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let i=this._tabEls();if(!i.length)return;let o=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),n=t.composedPath(),r=i.find(h=>n.includes(h));if(o||!r)return;let d=i.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(d);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let h=this._reorderStep(t.key);if(h===0)return;let m=d+h;if(m<0||m>=i.length)return;t.preventDefault(),this._emitReorder(d,m);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let c=ct(t.key,this.activeTab,i.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});c!==null&&(this.activeTab=c,this.updateActivePanels(),i[c].focus(),this.$emit("tab-change",c))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let i=e.closest("[data-lc-tab], [slot=tab]");return i instanceof HTMLElement?i:null},_indexFromPath(e,t){for(let i of e){let s=this._tabFromNode(i);if(s&&t.includes(s))return t.indexOf(s)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let i=this._tabEls();!i[e]||!i[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(i[e],e),toId:this._tabId(i[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(i=>{let s=i.getBoundingClientRect().width;s>t&&(t=s)}),!(t<=0)&&e.forEach(i=>{i.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],i=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||Dn("lc-tabs-"));let s=this._tabsBaseId;i.forEach((o,n)=>{let r=`${s}-tab-${n}`,d=`${s}-panel-${n}`;if(!o.hasAttribute("data-lc-tab")&&!o.dataset.lcId){let c=o.getAttribute("value")??o.getAttribute("data-id");c&&(o.dataset.lcId=c)}o.setAttribute("role","tab"),o.setAttribute("id",r),o.setAttribute("aria-selected",n===this.activeTab?"true":"false"),o.setAttribute("tabindex",n===this.activeTab?"0":"-1"),t[n]&&o.setAttribute("aria-controls",d),n===this.activeTab?o.setAttribute("active",""):o.removeAttribute("active")}),t.forEach((o,n)=>{let r=`${s}-panel-${n}`,d=`${s}-tab-${n}`;o.setAttribute("role","tabpanel"),o.setAttribute("id",r),i[n]&&o.setAttribute("aria-labelledby",d),t.length>1&&(n===this.activeTab?o.removeAttribute("hide"):o.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);if(i===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let s=t[i];s.hasAttribute("disabled")||s.disabled||i!==this.activeTab&&(this.activeTab=i,this.updateActivePanels(),this.$emit("tab-change",i))},_onTabListClick(e){let t=e.composedPath().find(i=>i instanceof Element&&i.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let i=this._tabEls(),s=t instanceof Element?this._tabFromNode(t):null,o=s?i.indexOf(s):-1;o!==-1&&this._emitClose(o);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);i===-1||!this._isClosable(t[i])||(e.preventDefault(),this._emitClose(i))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(g=>g instanceof Element&&g.matches?.("[part~=lc-tabs-close]")))return;let i=this._tabEls(),s=this._indexFromPath(t,i);if(s===-1)return;let o=i[s],n=o.closest("[part~=lc-tabs-item]")??o,r=e.clientX,d=e.clientY,c=null,h=!1,m=g=>{let k=g.clientX-r,A=g.clientY-d;if(!h&&Math.hypot(k,A)<6)return;h||(h=!0,n.setAttribute("dragging","")),n.style.transform=this.vertical?`translateY(${A}px)`:`translateX(${k}px)`;let M=document.elementFromPoint(g.clientX,g.clientY),E=this._tabFromNode(M),p=E&&i.includes(E)?E:null;c&&c!==p&&c.removeAttribute("drag-over"),p&&p!==o&&p.setAttribute("drag-over",""),c=p===o?null:p},x=()=>{if(window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",x),n.removeAttribute("dragging"),n.style.transform="",c?.removeAttribute("drag-over"),!h||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!c||c===o))return;let g=i.indexOf(c);g!==-1&&g!==s&&this._emitReorder(s,g)};window.addEventListener("pointermove",m),window.addEventListener("pointerup",x),window.addEventListener("pointercancel",x)},_renderDataTab(e){return a`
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
              aria-label=${G(Dp,"close",{label:e.label})}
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

    `}});var Ba=T({tag:"lc-tag",props:{variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:l.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
    `}});var Na=T({mixins:[ge,Pi()],tag:"lc-select",style:!0,props:{options:l.array({defaultValue:[]}),multiple:l.boolean(),searchable:l.boolean(),max:0,open:l.boolean({attribute:!1}),search:l.string({attribute:!1,defaultValue:""}),highlightIndex:l.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(i=>{let s=this._optionOf(i);return s?this._getLabel(s):i}).join(", ");if(!this.value)return"";let e=this.options.find(i=>this._getValue(i)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],i=[];for(let s of this.options){let o=this._getLabel(s).toLowerCase();o.startsWith(e)||o.split(/[\s(/-]+/).some(n=>n.startsWith(e))?t.push(s):o.includes(e)&&i.push(s)}return[...t,...i]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let i=ct(e.key,this.highlightIndex,t.length);i!==null&&(this.highlightIndex=i)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let i=this.selected;if(!i.includes(t)&&this._full())return;this._commit(i.includes(t)?i.filter(s=>s!==t):[...i,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(i=>i.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:i,label:s}=this,o=this.selectId,n=this.selected,r=this._full(),d=this._getFilteredOptions();return a`
      ${s?a`<div class="select-label-row"><lc-label for=${o} text=${s} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:n.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${c=>{c.target===c.currentTarget&&(c.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${n.map(c=>{let h=this._optionOf(c),m=this._getLeading(h);return a`<lc-tag closable size="sm" class="select-tag" data-value=${c} ?disabled=${e}
            @close=${x=>{x.stopPropagation(),this._remove(c)}}>${m?a`<span slot="icon" class="select-leading">${m}</span>`:""}${h?this._getLabel(h):c}</lc-tag>`})}
        ${r?"":a`<input
          type="text"
          id=${o}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${i||G("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${c=>c.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!r?a`
          <div class="select-dropdown" role="listbox">
            ${d.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:d.map((c,h)=>{let m=this._getLeading(c);return a`<div
                  role="option"
                  data-value=${String(this._getValue(c))}
                  aria-selected=${this.isSelected(this._getValue(c))?"true":"false"}
                  class="select-option ${h===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(c))?"selected":""}"
                  @mousedown=${x=>{x.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=h}}
                >${m?a`<span class="select-leading">${m}</span>`:""}<span class="select-option-label">${this._getLabel(c)}</span>${this.isSelected(this._getValue(c))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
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
          @change=${d=>d.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input"
        />
        <lc-icon name="chevron-down" class="select-arrow select-arrow-toggle"
          @mousedown=${this._toggleDropdown}></lc-icon>
        ${this.open?a`
          <div class="select-dropdown">
            ${n.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:n.map((d,c)=>a`
                <div
                  class="select-option ${c===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(d))?"selected":""}"
                  @mousedown=${h=>{h.preventDefault(),this._selectOption(d)}}
                  @mouseenter=${()=>{this.highlightIndex=c}}
                >
                  ${this._getLeading(d)?a`<span class="select-leading">${this._getLeading(d)}</span>`:""}${this._getLabel(d)}
                </div>
              `)}
          </div>
        `:D}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:i,placeholder:s,name:o,label:n,options:r}=this,d=this.selectId;return a`
        ${n?a`<lc-label for=${d} text=${n} ?required=${i}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${d}
            name=${o||D}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${i}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${s&&!this.multiple&&!e&&!r.some(c=>String(this._getValue(c))==="")?a`<option value="" disabled selected hidden>
                  ${s}
                </option>`:""}
            ${r.map(c=>a`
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
    `}});var qa=T({mixins:[ge],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:l.number({defaultValue:null}),minlength:l.number({defaultValue:null}),resize:l.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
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
    `}});var jp=["1/1","9/16","16/9","4/5","auto"],Ua=T({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:l.string({defaultValue:"1/1",enum:jp}),size:l.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:l.object({}),close:l.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:D;return a`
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
    `}});var Ha=T({tag:"lc-toolbar",style:!0,props:{size:l.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:l.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:l.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var zp=6,Wa=T({tag:"lc-tooltip",style:!0,props:{_parent:l.object({reactive:!1,defaultValue:null}),_showTimer:l.object({reactive:!1,defaultValue:null}),position:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:i}=Ri(this.position),{top:s,left:o}=Di({trigger:e,floating:this.getBoundingClientRect(),side:t,align:i,offset:zp,viewport:{width:Ve.width,height:Ve.height}});this.style.top=`${s}px`,this.style.left=`${o}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),i=()=>this.hide();for(let s of["mouseenter","focusin"])e.addEventListener(s,t);for(let s of["mouseleave","focusout"])e.addEventListener(s,i);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let s of["mouseenter","focusin"])e.removeEventListener(s,t);for(let s of["mouseleave","focusout"])e.removeEventListener(s,i);this._parent=null})}});var Ka=(e,t,i=!1)=>t?i||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var Ya=T({tag:"lc-link",style:!0,props:{content:l.object(),external:l.boolean(),skipRoute:l.boolean(),hideLabel:l.boolean(),disabled:l.boolean(),name:l.string(),alt:l.string(),label:l.string(),type:l.string(),href:l.string(),rel:l.string(),related:l.string(),ref:l.string(),icon:l.string(),iconSize:"md",tooltip:l.string(),tooltipPosition:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:l.boolean(),activeMatch:l.string(),exact:l.boolean(),confirmation:l.string(),popovertarget:l.string(),popovertargetaction:l.string(),tabindex:l.string(),ariaLabel:l.string(),ariaPressed:l.string()},_isActive(){return Ka(xe.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(pn.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(xe.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let i=this,s=this.popovertargetaction||"toggle";return s==="toggle"?t.toggle(i):s==="show"?t._open(i):s==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&xe.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=xe.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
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
    `}});var Ga=T({tag:"lc-button",props:{variant:l.string(),primary:l.boolean(),secondary:l.boolean(),danger:l.boolean(),success:l.boolean(),ghost:l.boolean(),outline:l.boolean(),border:l.boolean(),flat:l.boolean(),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Xa=T({tag:"lc-editable",props:{isEditing:!1,value:l.string(),editingValue:l.string(),onSave:l.function(),size:l.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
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
            `}});var Ys=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),Op=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},Qa=T({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(Op)},_keydown(e){let t=this._items(),i=t.findIndex(n=>n===e.target);if(i===-1)return;let s=t[i],o=null;if(e.key==="ArrowDown")o=t[i+1]??null;else if(e.key==="ArrowUp")o=t[i-1]??null;else if(e.key==="Home")o=t[0];else if(e.key==="End")o=t[t.length-1];else if(e.key==="ArrowRight")s._hasChildren()&&!s.expanded?Ys(s)?.click():o=t[i+1]??null;else if(e.key==="ArrowLeft")s._hasChildren()&&s.expanded?Ys(s)?.click():o=s.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")Ys(s)?.click();else return;e.preventDefault(),o&&(s.setAttribute("tabindex","-1"),o.setAttribute("tabindex","0"),o.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var Lp=e=>/[^\x00-\x7F]/.test(e),Ja=T({tag:"lc-tree-item",props:{label:"",icon:"",expanded:l.boolean(),active:!1,modified:!1},events:{toggle:l.object(),select:l.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?Lp(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var Vi=(e,t=2)=>String(e).padStart(t,"0"),Bi=(e,t)=>{let i=Math.floor(e/36e5),s=Math.floor(e%36e5/6e4),o=Math.floor(e%6e4/1e3);return`${Vi(i)}:${Vi(s)}:${Vi(o)}${t}${Vi(Math.floor(e%1e3),3)}`},el=e=>(e.words||[]).map(t=>t.text).join(" "),tl=(e,t=0)=>(e||[]).map((i,s)=>`${s+1}
${Bi(t+i.start,",")} --> ${Bi(t+i.end,",")}
${el(i)}`).join(`

`)+`
`,il=(e,t=0)=>`WEBVTT

`+(e||[]).map(i=>`${Bi(t+i.start,".")} --> ${Bi(t+i.end,".")}
${el(i)}`).join(`

`)+`
`,Fp=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,Za=(e,t,i,s)=>Number(e)*36e5+Number(t)*6e4+Number(i)*1e3+Number(String(s).padEnd(3,"0")),sl=e=>{let t=[],i=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let s of i){let o=s.split(`
`).map(d=>d.trim()).filter(Boolean);if(!o.length)continue;/^\d+$/.test(o[0])&&o.shift();let n=o[0]&&Fp.exec(o[0]);if(!n)continue;let r=o.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:Za(n[1],n[2],n[3],n[4]),endMs:Za(n[5],n[6],n[7],n[8]),text:r})}return t.sort((s,o)=>s.startMs-o.startMs)};var Vp=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],Bp=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],Gs=e=>{let t=Math.floor(e/6e4),i=Math.floor(e%6e4/1e3),s=Math.floor(e%1e3/100);return`${t}:${String(i).padStart(2,"0")}.${s}`},ol=e=>(e.words||[]).map(t=>t.text).join(" "),nl=T({tag:"studio-captions-panel",style:!0,props:{clip:l.object(),slug:"",playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:l.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&I.setCaptionPages(t.id,e)},_patchPage(e,t){let i=this._pages().map((s,o)=>o===e?{...s,...t}:s);this._patchPages(i)},_patchWord(e,t,i){let s=this._pages()[e];if(!s)return;let o=s.words.map((d,c)=>{if(c!==t)return d;let h={...d,...i};return i.emph===null&&delete h.emph,h}),n=Math.min(...o.map(d=>d.start)),r=Math.max(...o.map(d=>d.end));this._patchPage(e,{words:o,start:Math.min(s.start,n),end:Math.max(s.end,r)})},_seekTo(e){I.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],i=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!i.length)return;let s=i.length===t.words.length?t.words.map((o,n)=>({...o,text:i[n]})):_s(i,t.start,t.end);this._patchPage(e,{words:s})},_splitPage(e,t){let i=this._pages()[e];if(!i||t<=0||t>=i.words.length)return;let s=i.words.slice(0,t),o=i.words.slice(t),n=o[0].start,r=[...this._pages()];r.splice(e,1,{...i,words:s,end:n},{...i,words:o,start:n}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],i=this._localT();if(!t)return;let s=t.words.findIndex(o=>o.start>=i);this._splitPage(e,s)},_mergeWithNext(e){let t=this._pages(),i=t[e],s=t[e+1];if(!i||!s)return;let o={...i,words:[...i.words,...s.words],end:s.end},n=[...t];n.splice(e,2,o),this._patchPages(n)},_deletePage(e){this._patchPages(this._pages().filter((t,i)=>i!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;I.downloadBlob(new Blob([tl(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;I.downloadBlob(new Blob([il(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let i=this.clip,s=sl(await t.text()),o=i?.start||0,n=s.map(r=>({start:r.startMs-o,end:r.endMs-o,text:r.text})).filter(r=>r.end>0).map(r=>{let d=Math.max(0,r.start);return{start:d,end:r.end,words:_s(r.text.split(/\s+/).filter(Boolean),d,r.end)}});if(!n.length)return void Q.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(n),Q.notify({title:"Captions imported",body:`${n.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,i){let s=(o,n)=>this._patchWord(e,i,{[o]:Math.max(0,(t[o]||0)+n)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>s("start",-100)}>−.1</button>
          <span class="cp-we-time">${Gs(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>s("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,i,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>s("end",-100)}>−.1</button>
          <span class="cp-we-time">${Gs(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>s("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${Vp.map(o=>a`
            <button class="cp-emph-swatch ${t.emph?.color===o?"is-on":""}" style="background:${o}"
              @click=${()=>this._patchWord(e,i,{emph:{...t.emph||{},color:o}})}></button>
          `)}
          ${Bp.map(o=>a`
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
            <button class="cp-action" @click=${()=>I.regenerateCaptions(this.clip)} title="Rebuild all pages from the source transcript">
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
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(s.start)}>${Gs(e.start+s.start)}</button>
              ${this.editingIdx===o?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${n=>this.draftText=n.target.value}
                  @keydown=${n=>{n.key==="Enter"&&this._commitText(o),n.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(o)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=o,this.draftText=ol(s),this.expandedIdx=o,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${ol(s)}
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
    `}});var Np=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},rl=T({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:l.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=ce(),i=!1,s={...this.thumbs};for(let o=0;o<e.length;o++){let n=`${o}:${Np(e[o])}`;if(s[`p${o}`]?.key!==n)try{let r=await et(e[o],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(s[`p${o}`]={key:n,url:URL.createObjectURL(r)},i=!0)}catch{}}for(let o of Object.keys(s))Number(o.slice(1))>=e.length&&(delete s[o],i=!0);i&&(this.thumbs=s)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let i=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(i<0||i===t)&&this._emit("move",{from:i,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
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
    `}});var Xs=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var ue=e=>e.id||e.key||"",At=e=>e.defaultValue!==void 0?e.defaultValue:e.default,Qs=(e=[])=>{let t={};for(let i of e){let s=ue(i);s&&(t[s]=At(i))}return t},Up=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Hp=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),al=(e,t)=>{let i=ue(e),s={name:i,label:e.label||Xs(i),type:Up(e),required:!!e.required};if(e.placeholder&&(s.placeholder=e.placeholder),e.help&&(s.help=e.help),e.options&&(s.options=Hp(e.options)),At(e)!==void 0&&(s.defaultValue=At(e)),e.min!==void 0&&(s.min=e.min),e.step!==void 0&&(s.step=e.step),e.media&&(s.accept=e.media),e.type!=="list")return e.max!==void 0&&(s.max=e.max),s;s.itemFields=(e.itemSchema??[]).filter(r=>ue(r)).map(r=>al(r,t)),s.addLabel=t.addLabel??"Add",s.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let o=e.dataImporter,n=t.onImportClick;return o!==void 0&&o.length>0&&n!==void 0&&(s.actions=[{label:"Import",icon:"import",title:`Import data from ${o}`,onClick:()=>n(o)}]),s},Ni=(e=[],t={})=>e.filter(i=>ue(i)).map(i=>al(i,t));J("media-uri",(e,t,i,s)=>s`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${o=>i(o.detail?.value)}
  ></library-uri-field>
`);var Rt=e=>Qs(e),ae=(e,t,i,s={})=>a`
  <lc-form
    layout="stacked"
    .fields=${Ni(e,s)}
    .data=${t||{}}
    @field-change=${o=>i(o.detail.name,o.detail.value)}
  ></lc-form>
`;var ll=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),cl=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},dl=(e,t)=>{let i=e?.layers??[],s=null;for(let h of i)h.type==="text"&&!ll(h)&&(!s||(h.fontSize||0)>(s.fontSize||0))&&(s=h);let o=i.filter(h=>(h.type==="image"||h.type==="gif")&&h.src),r=i.find(h=>h.type==="shape"&&h.shape==="rect"&&cl(h)>0&&cl(h)<.013&&h.color&&h.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:s?.text||"Follow for more \u{1F30D}",accent:r,photoUri:o[0]?.src||""};let d={title:s?.text||"",accent:r,photoUri:o[0]?.src||"",photos:o.map(h=>h.src)};if(t!=="item")return d;let c=i.find(h=>h.type==="text"&&ll(h));return{...d,n:c?Number(c.text):1,detail:""}};var Fe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Js=e=>Fe(e)&&typeof e.over=="string";var to=e=>ai(e)?.path.split("||").map(t=>t.trim())??[],Zs=e=>Fe(e)?Object.values(e).flatMap(t=>ze(t)):[],eo=e=>Fe(e)?Object.values(e).flatMap(t=>to(typeof t=="string"?t:Fe(t)&&typeof t.path=="string"?t.path:"")):[],pl=e=>Array.isArray(e)?e.flatMap(t=>Fe(t)?[...Ne(t.if),...Zs(t.set)]:[]):[],Wp=e=>Array.isArray(e)?e.flatMap(t=>Fe(t)?[...typeof t.match=="string"?to(t.match):[],...Ne(t.if),...Zs(t.style),...Zs(t.set)]:[]):[],Kp=e=>[...eo(e.bind),...pl(e.when),...e.type==="text"?[...ze(e.text),...(e.spans??[]).flatMap(t=>ze(t.text)),...Wp(e.highlight)]:[]];var ul=e=>{let t=new Set,i=(s,o)=>{for(let n of s.split("||")){let r=n.trim().split(".")[0];!r||r.startsWith("$")||t.add(o?.get(r)??r)}};for(let s of Object.values(e.outputs??{}))for(let o of s.pages??[]){if(Ne(o.showIf).forEach(r=>i(r)),Fe(o.repeat)&&typeof o.repeat.over=="string"&&i(o.repeat.over),eo(o.meta?.bind).forEach(r=>i(r)),pl(o.meta?.when).forEach(r=>i(r)),Fe(o.template)&&!(o.layers??[]).length){let r=o.template;ze(r.id).forEach(d=>i(d)),typeof r.inputs=="string"?to(r.inputs).forEach(d=>i(d)):eo(r.inputs).forEach(d=>i(d))}let n=new Map((o.layers??[]).map(r=>[r.id,r]));for(let r of o.layers??[]){let d=Js(r.repeat)?r:r.parentId?n.get(r.parentId):null,c=d&&Js(d.repeat)?d.repeat:null,h=c?new Map([[c.as||"item",c.over.split("||")[0].trim().split(".")[0]]]):void 0;Js(r.repeat)&&r.repeat.over.split("||").forEach(m=>i(m)),Ne(r.showIf).forEach(m=>i(m,h)),Kp(r).forEach(m=>i(m,h))}}return t};var qi=({build:e,delay:t=200})=>ne({props:{previews:l.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:l.number({reactive:!1,defaultValue:0}),_previewKey:l.string({reactive:!1,defaultValue:""}),_previewSeq:l.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let i=await this[e]();if(!i||i.key===this._previewKey)return;let s=++this._previewSeq;this._previewKey=i.key,this.previewsPending=!0;let o={};for(let n of i.items)try{let r=await et(n.scene,n.options);r&&(o[n.id]=URL.createObjectURL(r))}catch{}if(s!==this._previewSeq){for(let n of Object.values(o))URL.revokeObjectURL(n);return}this.revokePreviews(),this.previews=o,this.previewsPending=!1},revokePreviews(){for(let i of Object.values(this.previews||{}))try{URL.revokeObjectURL(i)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var io=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),Yp=(e,t)=>{let i={...e};for(let s of t)i[s]=(Array.isArray(e[s])?e[s]:[]).map(o=>typeof o=="string"?{uri:o}:o);return i},ml=(e,t)=>{let i={...e};for(let s of t)i[s]=(Array.isArray(e[s])?e[s]:[]).map(o=>o&&typeof o=="object"?o.uri:o).filter(Boolean);return i},hl=T({tag:"studio-design-swap-modal",style:!0,mixins:[qi({build:"_previewJob"})],props:{open:!1,slug:"",page:l.object({defaultValue:null}),pageIdx:0,values:l.object({defaultValue:{}}),selectedId:"",kindId:"",entries:l.array({defaultValue:[]}),_docsSeq:l.number({reactive:!1,defaultValue:0}),_docs:l.object({reactive:!1,defaultValue:null}),_loadSeq:l.number({reactive:!1,defaultValue:0})},events:{apply:l.object({idx:l.number(),templateId:l.string(),inputs:l.object()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=F.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,i=this._pageKind(),s=F.templateKind(i),o=await F.templateEntries({kind:i}),n=await Promise.all(o.map(async c=>[c.id,await F.loadTemplate(c.id).catch(()=>null)]));if(e!==this._loadSeq||!s)return;this._docs=new Map(n.filter(([,c])=>c)),this.kindId=i,this.entries=o;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:o[0]?.id||"";let d=i.slice(6);this.values=Yp({...dl(t,d),...t.template?.inputs||{}},io(s)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?F.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let i=ul(t);for(let s of e.computed??[])if(i.has(String(s.key))&&Array.isArray(s.from))for(let o of s.from)i.add(String(o));return e.variables.filter(s=>i.has(String(s.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=ml(this.values,io(e)),i=Yn(e,t),s=[];for(let o of this.entries){let n=this._docs.get(o.id),r=n?Un(n,i,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&s.push({id:o.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:ce(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:s}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:ml(this.values,io(e))}),this._close())},async _edit(){let e=await F.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await le(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await Q.confirm(`Reset "${e.name}"?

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
    `}});var Ui=e=>ne({connected(){let t=i=>this[e](i);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var fl=e=>{let t=new Map;for(let i of Vn)t.set(i.id,{label:i.label,items:[]});for(let i of si()){if(i.appliesTo!=="any"&&e&&!i.appliesTo.includes(e))continue;let s=t.get(i.category);s&&s.items.push(i)}return[...t.values()].filter(i=>i.items.length>0)},gl=T({tag:"studio-filter-strip",mixins:[Ui("_onKey")],style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":l.object({id:l.string()}),"filter-replace":l.object({id:l.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let i=this._allFilterIds();if(!i.length)return;let s=this._activeFilterId(),o=s?i.indexOf(s):-1,n=e.key==="ArrowRight"?(o+1)%i.length:(o-1+i.length)%i.length;this._pick(i[n])},_allFilterIds(){return fl(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=fl(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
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
    `}});var so=(e,t,i)=>{let s=t??e.default,o=`${Number(s).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${o}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(s)}
        @input=${n=>i(Number(n.target.value))} />
    </label>
  `},Dt=({icon:e,name:t,unknown:i,onRemove:s,body:o})=>i?a`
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
  `,bl=T({tag:"studio-filter-stack",style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":l.object({filters:l.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:Ze(e)}])},_replaceLast(e){let t=[...this.filters||[]],i={id:e,params:Ze(e)};t.length===0?t.push(i):t[t.length-1]=i,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((i,s)=>s===e?{...i,params:{...i.params||{},...t}}:i))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,i)=>{let s=ks(t.id);return Dt({icon:s?.icon,name:s?.name,unknown:s?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(i),body:s?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(s.params||[]).map(o=>so(o,t.params?.[o.key],n=>this._patchParams(i,{[o.key]:n})))}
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
    `}});var Gp=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],vl=T({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:l.object({family:l.string(),value:l.string()})},async connected(){this.fonts=await ir(),this.value&&Tt(this.value),this._loadBrand(),this.$own(we(er,()=>this._loadBrand()))},async _loadBrand(){let e=await F.getBrandKit();this.brandFonts=mi(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)Tt(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(i=>i.family.toLowerCase().includes(t))}return e},_pick(e,t){Tt(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){Tt(e)},render(){return a`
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
              ${Gp.map(e=>a`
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
    `}});var oo=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],yl=T({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:l.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:l.any(),export:l.object({props:{format:l.string(),quality:l.number(),transparent:l.boolean(),scale:l.number()}})},_formatDef(){return oo.find(e=>e.id===this.format)||oo[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,i=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${oo.map(s=>a`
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
    `}});var Xp=fe(),xl=Ae([]),dw=ln(()=>_e.value),Hi=Ae(0),Qp=fe(),$l=Ae([]),kl=fe(),no=(e,t)=>{let i=e.peek();return e.subscribe(s=>{s!==i&&(i=s,t(s))})};var wl=!1;Cn.subscribe(e=>{wl||e===null||(wl=!0,Qp.emit({newMode:null}))});no(Tn.changed,()=>{xl.value=xl.peek().slice(),Xp.emit({})});no(Mn,()=>{Hi.value=Hi.peek()+1});no(En,()=>{Hi.value=Hi.peek()+1});var Wi=(e,t,{loading:i,empty:s,error:o,ensure:n=!0}={})=>()=>{n&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return s&&Array.isArray(r)&&r.length===0?s():t(r);let d=e.error.value;return d?o?o(d):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,i?i():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var Jp=320,ro=new Map,ao=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),lo=async(e,t)=>{try{let i=await et(e,{format:"webp",quality:.82,scale:Jp/e.meta.width,t});return i?URL.createObjectURL(i):""}catch{return""}},co=async(e,t)=>{if(ro.has(e))return ro.get(e);let i=await t();return ro.set(e,i),i},_l=e=>co(`fx:${e}`,()=>{let t=ao();return t.effects=[{id:e,params:Nn(e)}],lo(t,0)}),Sl=e=>co(`flt:${e}`,()=>{let t=ao();return t.filters=[{id:e,params:Ze(e)}],lo(t,0)}),Tl=e=>co(`an:${e}`,()=>{let t=ao(),i=Fn(e)||{},s=i.duration||400,o=t.layers.find(n=>n.id==="txt");return o&&(o.animations=[{presetId:e,range:"in",params:i}]),lo(t,Math.round(s*.45))});var Zp=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],eu=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return Zp.some(i=>t===i||t.endsWith(`.${i}`))}catch{return!1}},pt=e=>/^https?:\/\//i.test(String(e||"").trim()),Cl=e=>{let t=String(e||"").trim();return t?pt(t)?{kind:eu(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var ut=e=>{let t=Array.isArray(e)?e:[e];return ne({props:{_thumbObserver:l.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(i=>{for(let s of i){if(!s.isIntersecting)continue;let o=s.target,n=t.find(r=>o.matches(r.selector));n&&this[n.load](o.dataset[n.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let i of t)for(let s of this.querySelectorAll(i.selector))this._thumbObserver.observe(s)}}})},Ml=e=>ne({connected(){let t=new IntersectionObserver(i=>{i.some(s=>s.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var tu={"project.json":"clapperboard"},iu={json:"braces",md:"file-text"},su=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return tu[e]||iu[t]||Jt(kt(t))},po=jn,El=e=>e.replace(po,"").replace(/\/+$/,""),jt=e=>le(Je(El(e))),ou=e=>{if(e.endsWith("/project.json"))return jt(e.replace(/project\.json$/,""))},nu=e=>e.replace(/\/+$/,"").split("/").pop()||"",uo=(e,t)=>{let i=t.tree[e];if(!i)return"";let s=nu(e),o=!!t.expanded[e];if(i.type==="file")return a`
      <lc-tree-item label=${s} icon=${su(s)}
        @click=${c=>{c.stopPropagation(),ou(e)}}>
      </lc-tree-item>
    `;let n=i.project,r=n&&n.name||s,d=n?n.kind==="image"?"image":"clapperboard":o?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${d} ?expanded=${o}
      @click=${c=>{c.stopPropagation(),t.on.toggle(e)}}>
      ${n?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${c=>{c.stopPropagation(),jt(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${o?(i.children||[]).map(c=>uo(c,t)):""}
    </lc-tree-item>
  `},ru=(e,t)=>{let i=t.tree[e],s=i?.project;if(!s)return"";let o=s.kind==="image"?"image":s.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>jt(e)}>
        <lc-icon name=${o} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${s.name||El(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${n=>t.on.showProjectMenu(n,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(i.children||[]).map(n=>uo(n,t))}</lc-tree>
      </div>
    `:""}
  `},au=e=>{let i=(e.tree[po]?.children||[]).filter(n=>!n.replace(po,"").split("/")[0].startsWith("_"));if(!i.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let s=i.filter(n=>e.tree[n]?.project),o=i.filter(n=>!e.tree[n]?.project);return a`
    <div class="px-1 py-1">
      ${s.map(n=>ru(n,e))}
      ${o.length?a`<lc-tree>${o.map(n=>uo(n,e))}</lc-tree>`:""}
    </div>
  `},Il=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${Wi(e.projects,()=>au(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var mo=null,lu=()=>{if(mo?.isConnected)return mo;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),mo=e,e},Ee=(e,{items:t,target:i,point:s,anchor:o,position:n="bottom-left"})=>{let r=s??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),d=lu(),c=o??(e?.currentTarget instanceof Element?e.currentTarget:null);c?d.openFor(c,{items:t,target:i,position:n}):d.openAt(r.x,r.y,{items:t,target:i})};var Pl={renders:"render",needs:"project"},cu=e=>Pl[e]?{source:Pl[e]}:{kind:e},du=async e=>{if(!e)return{items:[],thumbs:{}};let t=await Jn();return{items:t,thumbs:await Rn(t)}},pu=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:Jt(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),Al=T({tag:"studio-insert-browser",style:!0,mixins:[ut({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:l.string({defaultValue:"insert",sync:"local"}),insertTab:l.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:l.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:l.array({defaultValue:[],sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:l.array({defaultValue:[]}),thumbs:l.object({defaultValue:{}}),itemThumbs:l.object({defaultValue:{}}),tree:l.object({defaultValue:{}}),expanded:l.object({defaultValue:{}}),projectCount:0,_media:l.object({reactive:!1,defaultValue:null}),_projects:l.object({reactive:!1,defaultValue:null})},async connected(){this._media=Cs(()=>du(ce()),{name:"studio:insert-media",invalidateOn:kl}),this._projects=Cs(()=>{let e=ce();return e?zn({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),$l.subscribe(()=>this._media.invalidate()),we(di,()=>{this._media.invalidate(),this._projects.invalidate()}),we(ui,()=>this._media.invalidate()),tr.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return hr(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return An(this.library,cu(t)).filter(i=>!i.disabled&&i.uri&&(this.insertTab!=="media"||i.kind!=="audio")).map(pu)},_selectionItems(){let e=this._category();return e==="filters"?si().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?oi.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?ii(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),i=fr(e,{kind:this._kind(),snippets:Kn()});return e==="media"||e==="audio"?gi([...fi(i,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?gi([...fi(i,t),...this._selectionItems()],this.query):gi(fi(i,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,i]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],s="";try{if(t==="snippet"){let o=qe(i);o&&o.build&&(s=await F.snippetPreview(o,Rt(o.inputs||[])))}else if(t==="filter")s=await Sl(i);else if(t==="effect")s=await _l(i);else if(t==="preset")s=await Tl(i);else return}catch{s=""}this.itemThumbs={...this.itemThumbs,[e]:s}},async _onSearchKey(e){if(e.key!=="Enter"||!pt(this.query)||this.importing)return;let t=Cl(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let i=await F.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});Q.notify({title:"Added to the library",body:i.name,kind:"success"}),this.query=""}catch(i){Q.notify({title:"Import failed",body:i instanceof Error?i.message:String(i),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||Pn(e.dataTransfer,t.asset)},_onContextMenu(e,t){let i=[{label:"Insert",icon:"plus",action:()=>I.insertItem(t)}];if(t.kind==="asset"&&t.asset&&i.push({label:"Remove from library",icon:"trash-2",action:()=>{Qn(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let s=t.snippetId;i.push({label:"Delete snippet",icon:"trash-2",action:()=>Wn(s)})}e.preventDefault(),Ee(null,{items:i,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${i=>this._onDragStart(i,e)}
        @select=${()=>I.insertItem(e)}
        @contextmenu=${i=>this._onContextMenu(i,e)}></lc-tile>
    `},_renderInsert(){let e=I,t=this._kind(),i=this._category(),s=pt(this.query)?[]:this._items(),o=this.recentInserts.map(r=>s.find(d=>d.id===r)).filter(r=>!!r).slice(0,4),n=this.insertTab==="effects"&&i!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":pt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${ur.map(r=>a`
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
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:pt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return Il({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>le("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),Ee(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>jt(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var Rl=({event:e,stripCol:t,rowsEl:i,msPerPx:s=bi})=>{if(!t||!i||!e)return null;let o=t.getBoundingClientRect(),n=i.getBoundingClientRect(),r=Math.max(0,e.clientX-o.left),d=Math.max(0,e.clientY-n.top),c=Math.max(0,vi(r*s)),h=Math.max(0,Math.floor(d/He));return{ms:c,displayIdx:h}},Ki=(e,t)=>{let i=new Set;if(!e)return i;if(i.add(e),(t||[]).find(o=>o.id===e)?.type==="group")for(let o of t)o.parentId===e&&i.add(o.id);return i},zt=({rows:e,displayIdx:t,allLayers:i,sourceSet:s})=>{let o=(i||[]).filter(r=>!s.has(r.id)),n=null;for(let r=t;r<(e||[]).length;r++){let d=e[r];if(d.depth===0&&!s.has(d.layer.id)){n=d.layer;break}}return n?o.findIndex(r=>r.id===n.id)+1:0},Dl=({rows:e,displayIdx:t,allLayers:i})=>zt({rows:e,displayIdx:t,allLayers:i,sourceSet:new Set});var uu={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},jl=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${i=>i.stopPropagation()}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,mu=(e,t)=>{let{selectedClipIds:i,renamingId:s,timeline:o,dragPrefix:n,on:r}=t,d=i?.includes(e.id),c=!!e.hidden,h=(o?.layers||[]).filter(k=>k.parentId===e.id).length,m=e.name||"Group",x=s===e.id,g=!!e.locked;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${d?"is-selected":""} ${c?"is-off":""} ${g?"is-locked":""}"
        title="${m} · ${h} child${h===1?"":"ren"}"
        @click=${k=>r.rowClick(k,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${c?"is-off":""}"
          title=${c?"Show group":"Hide group"}
          @click=${k=>r.toggleVisibility(k,e)}>
          <lc-icon name=${c?"eye-off":"eye"} size="13"></lc-icon>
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
        ${x?jl(e,r):a`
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
  `},hu=(e,t,i)=>{let{selectedClipIds:s,renamingId:o,dragPrefix:n,on:r}=i,d=s?.includes(e.id),c=e.hidden,h=uu[e.type]||"circle",m=re[e.type],x=je(e),g=he(i.timeline.layers||[],e),k=`${m?.label||e.type}${c?" \xB7 hidden":""}${g?" \xB7 locked":""}`,A=o===e.id;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${d?"is-selected":""} ${c?"is-off":""} ${g?"is-locked":""}"
        title=${k}
        style=${t?`padding-left:${t*16}px;`:""}
        @click=${M=>r.rowClick(M,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${c?"is-off":""}"
          title=${c?"Show":"Hide"}
          @click=${M=>r.toggleVisibility(M,e)}>
          <lc-icon name=${c?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock":"Lock"}
          @click=${M=>r.toggleLock(M,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${h} size="12" class="lp-type"></lc-icon>
        ${A?jl(e,r):a`
          <span class="lp-name"
            @dblclick=${M=>{M.stopPropagation(),r.startRename(e)}}>${x}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${M=>r.openMenu(M,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},zl=(e,t)=>e.isGroup?mu(e.layer,t):hu(e.layer,e.depth,t);var fu=new Map;var mt=(e,t)=>{let i=fu.get(e);if(i!==void 0)return i.run(t)};var ho=(e,t)=>{I.selectClip(e.id,"set"),setTimeout(()=>mt(t),0)},gu=(e,{onRename:t}={})=>{let i=I;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>i.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>i.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>i.deleteGroupCascade(e.id)}];let s=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>i.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>i.splitLayers([e.id])}];return e.parentId&&s.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>i.removeFromGroup(e.id)}),s.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>i.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>i.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>i.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>i.layerBack(e.id)}),e.type==="image"&&s.push({label:"Replace image",icon:"image",group:"4",action:()=>ho(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>ho(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>ho(e,"studio.image.erase")}),s.push({label:"Delete",icon:"trash-2",group:"9",action:()=>i.deleteClip(e.id)}),s},We=(e,t,i)=>{Ee(null,{items:gu(e,i),target:e,point:t})};var fo="studio-layer:",Ol=T({tag:"studio-layer-panel",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),renamingId:""},_displayRows(){return ni(this.timeline?.layers||[])},_toggleGroupCollapse(e){I.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),I.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),I.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let i=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";I.selectClip(t.id,i)},_openRowMenu(e,t){e.stopPropagation(),I.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();We(t,{x:i.left,y:i.bottom+4},{onRename:s=>this._startRename(s)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&I.updateClip(e.id,{name:i||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:fo,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=I;if(!e?.draggedId?.startsWith?.(fo))return;let i=e.draggedId.slice(fo.length),s=this.timeline?.layers||[];if(!s.find(r=>r.id===i))return;let o=Ki(i,s),n=zt({rows:this._displayRows(),displayIdx:e.index??0,allLayers:s,sourceSet:o});o.size>1?t.moveLayers([...o],n):t.moveLayer(i,n)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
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
            ${e.map(i=>zl(i,t))}
          </lc-droparea>
        `}
      </div>
    `}});var bu=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],Ll=(e,t="en",i=Date.now())=>{let s=Date.parse(e||"");if(Number.isNaN(s))return"";let o=s-i;try{let n=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[r,d]of bu)if(Math.abs(o)>=d)return n.format(Math.round(o/d),r);return n.format(0,"second")}catch{return""}};var vu=30*864e5,yu=9,xu=[{value:"",label:"All"},{value:"video",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],wu={video:"clapperboard",image:"image",carousel:"layers",story:"smartphone"},$u={video:"Reel",image:"Image",carousel:"Carousel",story:"Story"},Fl=e=>_e.value.includes(e),go=e=>{let t=e.kind||"video",i=Number(e.width)||0,s=Number(e.height)||0;return t==="image"&&i&&s/i>1.7?"story":t},ku=()=>document.documentElement.lang||navigator.language||"en",Vl=T({tag:"studio-projects-view",style:!0,mixins:[ut([{selector:"[data-cover]",key:"cover",load:"_ensureCover"},{selector:"[data-template]",key:"template",load:"_ensureTemplateThumb"}])],props:{uri:l.string(),projects:l.array({defaultValue:[]}),rendered:l.object({attribute:!1,defaultValue:{}}),covers:l.object({attribute:!1,defaultValue:{}}),templates:l.array({defaultValue:[]}),templateTotal:0,templateThumbs:l.object({attribute:!1,defaultValue:{}}),kind:"",kinds:l.array({defaultValue:[]}),show:"progress",loaded:!1,unavailable:""},async connected(){let e=await tt();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}let t=()=>(this.covers={},this._loadProjects());return this.$own([we(di,t),we(ui,t),we(pi,()=>this._loadTemplates())]),Promise.all([this._loadProjects(),this._loadTemplates()])},async _loadProjects(){let e=Array.isArray(this.kinds)&&this.kinds.length?this.kinds:void 0,t=await F.listProjects({kinds:e}).catch(()=>[]),i=await Promise.all(t.map(s=>F.listRenders(s.slug).then(o=>o.length).catch(()=>0)));this.rendered=Object.fromEntries(t.map((s,o)=>[s.slug,i[o]])),this.projects=t,this.loaded=!0},async _loadTemplates(){let t=(await F.templateEntries().catch(()=>[])).filter(i=>F.templateKind(i.kind)?.creates);this.templateTotal=t.length,this.templates=t.slice(0,4)},async _ensureCover(e){if(!e||this.covers[e]!==void 0)return;let t=this.projects.find(s=>s.slug===e);if(!t)return;this.covers={...this.covers,[e]:""};let i=await F.projectCover(t);this.covers={...this.covers,[e]:i||""}},async _ensureTemplateThumb(e){if(!e||this.templateThumbs[e]!==void 0)return;this.templateThumbs={...this.templateThumbs,[e]:""};let t=await F.templatePreview(e,{width:160}).catch(()=>null);this.templateThumbs={...this.templateThumbs,[e]:t||""}},_fromIdea(){if(Fl("planning"))return le("planning://ideas");mt("studio.newMedia",{kind:this.kind==="story"?"image":this.kind})},async _use(e){let t=F.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);await F.createFromTemplate({templateId:e.id,name:e.name,inputs:li(t,{}),open:!0})}},_status(e){return this.rendered[e.slug]?{label:"Rendered",variant:"success"}:e.updatedAt&&e.updatedAt!==e.createdAt?{label:"Editing",variant:"warning"}:{label:"Draft",variant:"default"}},_kindLine(e){let t=go(e),i=[$u[t]||t];t==="video"&&e.durationMs&&i.push(`${Math.round(Number(e.durationMs)/1e3)}s`);let s=e.updatedAt?Ll(e.updatedAt,ku()):"";return s&&i.push(s),i.join(", ")},_visible(){let e=this.kind?this.projects.filter(s=>go(s)===this.kind):this.projects;if(this.show==="all")return e;let t=Date.now()-vu,i=e.filter(s=>(Date.parse(s.updatedAt||"")||0)>=t);return(i.length?i:e).slice(0,yu)},_renderProject(e){let t=this._status(e),i=this.covers[e.slug],s=()=>le(Je(e.slug));return a`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${i||""} alt=${e.name}
        data-cover=${e.slug} data-project=${e.slug}
        @click=${s} @keydown=${o=>{o.key==="Enter"&&s()}}>
        <lc-badge slot="top" soft dot size="sm" variant=${t.variant}>${t.label}</lc-badge>
        ${i?"":a`<lc-icon slot="bottom" class="pv-kind-icon" name=${wu[go(e)]||"clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${e.name}</span>
        <span class="pv-meta">${this._kindLine(e)}</span>
      </lc-media-card>
    `},_renderGrid(){let e=this._visible();return a`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{value:"progress",label:"In progress"},{value:"all",label:`All ${this.projects.length} projects`}]} value=${this.show}
            @change=${t=>{this.show=t.detail.value}}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${xu} value=${this.kind}
            @change=${t=>{this.kind=t.detail.value}}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${e.map(t=>this._renderProject(t))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${()=>this._fromIdea()} @keydown=${t=>{t.key==="Enter"&&this._fromIdea()}}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${Fl("planning")?"Turn a scripted idea into a project.":"Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded&&!e.length?a`<p class="pv-none">No projects of this kind yet.</p>`:""}
      </section>
    `},_renderTemplates(){return this.templates.length?a`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${()=>le("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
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
    `}});var _u=e=>typeof e=="string"&&e.startsWith("token:color."),Su=e=>typeof e=="string"&&e.startsWith("token:font."),Tu=e=>String(e).replace(/^token:color\./,"").split("|")[0],Cu=e=>String(e).replace(/^token:font\./,"").split("|")[0],bo=e=>e.brandKit??null,Mu=[300,400,500,600,700,800],Eu=(e,t,i)=>{let s=e.brandColors||[];return s.length?i`
    <div class="brand-swatches">
      ${s.map(o=>i`
        <button class="brand-swatch" title=${`${o.name||o.value}${o.role?` (${o.role}, brand-linked)`:""}`}
          style="background:${o.value}"
          @click=${()=>t(o.role?`token:color.${o.role}|${o.value}`:o.value)}></button>
      `)}
    </div>
  `:""},Bl=(e,t,i)=>i`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;J("clip-color",(e,t,i,s)=>{let o=_u(t),n=o?hi(t,bo(e))||"#000000":t||"#000000";return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${n} @input=${r=>i(r.target.value)} />
      ${o?Bl(Tu(t),()=>i(n),s):s`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>i(r.target.value)} />`}
    </div>
    ${Eu(e,i,s)}
  `});J("clip-gradient",(e,t,i,s)=>{let o=t||{};return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${o.from||"#000000"}
        @input=${n=>i({...o,from:n.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${o.to||"#000000"}
        @input=${n=>i({...o,to:n.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(o.angle??180)}
        @input=${n=>i({...o,angle:Number(n.target.value)})} />
    </div>
  `});J("clip-pan",(e,t,i,s)=>{let o=t||{scale:1,x:0,y:0};return s`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(o.scale??1)}
        @input=${n=>i({...o,scale:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(o.x??0)}
        @input=${n=>i({...o,x:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(o.y??0)}
        @input=${n=>i({...o,y:Number(n.target.value)})} />
    </div>
  `});J("clip-font",(e,t,i,s)=>{let o=Su(t),n=o?hi(t,bo(e))||"":t||"";return s`
    ${o?s`<div class="mb-1">${Bl(Cu(t),()=>i(n),s)}</div>`:""}
    <studio-font-picker .value=${n}
      @pick=${r=>i(r.detail.value??r.detail.family)}></studio-font-picker>
  `});J("clip-weight",(e,t,i,s)=>{let o=hi(e.fontFamily,bo(e)),n=(o?sr(o)?.variants:null)||Mu,r=Number(t)||400;return s`
    <div class="weight-row">
      ${n.map(d=>s`
        <button class="weight-chip ${r===d?"is-active":""}"
          @click=${()=>i(d)}>${d}</button>
      `)}
    </div>
  `});J("clip-icon",(e,t,i,s)=>s`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${o=>i(o.target.value)} />
  </div>
`);J("clip-markup",(e,t,i,s)=>{let o=e.spans,n=Array.isArray(o)&&o.length>0&&!yi(o),r=!n&&yi(o)?xr(o):t??"";return s`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${n}
      @input=${d=>i(d.target.value)}></textarea>
    ${n?s`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!n&&yi(o)?s`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});J("clip-file",(e,t,i,s)=>{let o=typeof t=="string"?t:"",{thumbUrl:n,onUpload:r,onReplace:d,onRemoveBg:c,onErase:h}=e,m=(e.accept||"image/*").includes("image");return s`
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
            ${d?s`<button class="file-clear-button" @click=${d}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${c?s`<button class="file-clear-button" @click=${()=>c(o)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${h?s`<button class="file-clear-button" @click=${()=>h(o)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var Nl=new Set(["box.x","box.y","rotation","opacity"]),Iu=new Set(["color","gradient","pan","font","weight","icon"]),Pu=(e,t)=>{let i={name:e.key,label:e.label,type:"text"};return e.help&&(i.help=e.help),e.options&&(i.options=e.options),e.min!=null&&(i.min=e.min),e.max!=null&&(i.max=e.max),e.step!=null&&(i.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...i,cmsType:"clip-markup"}:{...i,type:"textarea",rows:3}:e.type==="boolean"?{...i,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...i,cmsType:"clip-file",accept:e.accept||"image/*"}:Iu.has(e.type)?{...i,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...i,type:e.type}:i},Yi=(e,t)=>e.filter(i=>!Nl.has(i.key)).map(i=>Pu(i,t)),Gi=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,ql=(e,t)=>{if(!e.length)return[];let[i,...s]=e.map(o=>t(o));return i.filter(o=>!Nl.has(o.key)&&o.type!=="file"&&s.every(n=>n.some(r=>r.key===o.key&&r.type===o.type)))},Ul=(e,t)=>{let i={};for(let s of t){let o=e.map(n=>n[s.key]);o.every(n=>n===o[0])&&(i[s.key]=o[0])}return i};var Au=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],Ru=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],Hl=({clip:e,on:t})=>{let i=I;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${s=>i.updateClip(e.id,{filters:s.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},Wl=({clip:e,layers:t,on:i})=>{let s=I;if(e.type==="audio"||e.type==="color-bg")return"";let o=e.effects||[],n=e.blend||"normal",r=e.mask||null,d=(t||[]).filter(c=>c.id&&c.id!==e.id&&c.type!=="group"&&c.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${c=>s.updateClip(e.id,{blend:c.target.value})}>
            ${Au.map(c=>a`<option value=${c.value} ?selected=${c.value===n}>${c.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${c=>{let h=c.target.value;s.updateClip(e.id,{mask:h?{type:r?.type||"alpha",source:h,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${d.map(c=>a`<option value=${c.id} ?selected=${r?.source===c.id}>${c.name||c.type} (${c.id})</option>`)}
          </select>
          ${r?.source?a`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${c=>s.updateClip(e.id,{mask:{...r,type:c.target.value}})}>
                ${Ru.map(c=>a`<option value=${c.value} ?selected=${(r.type||"alpha")===c.value}>${c.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${c=>s.updateClip(e.id,{mask:{...r,invert:c.target.checked}})} /> Invert
              </label>
            </div>`:D}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${o.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${o.map((c,h)=>{let m=Bn(c.id);return Dt({icon:m?.icon||"sparkles",name:m?.label,unknown:m?"":`Unknown effect: ${c.id}`,onRemove:()=>s.removeFromClipList(e.id,"effects",h),body:m?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(m.params||[]).map(x=>so(x,c.params?.[x.key],g=>s.patchClipListParams(e.id,"effects",h,{[x.key]:g})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>i.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${oi.map(c=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${c.label} @click=${()=>s.addEffect(e.id,c.id)}>
                <lc-icon name=${c.icon||"sparkles"} size="11"></lc-icon> ${c.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var Du=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],ju=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],Kl=({clip:e})=>{let t=I;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.keyframes||[],s=new Set(i.map(n=>n.prop)),o=As.filter(n=>!s.has(n.value)&&(n.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${i.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:D}
        ${i.map((n,r)=>{let d=As.find(c=>c.value===n.prop);return a`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${d?.label||n.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${()=>t.removeKeyframeChannel(e.id,r)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${n.channel.map((c,h)=>a`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(c.t??0)} step="50" title="Time (ms)"
                      @change=${m=>t.patchKeyframe(e.id,r,h,{t:Number(m.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(c.value??0)} step=${d?.step||.05} title="Value"
                      @change=${m=>t.patchKeyframe(e.id,r,h,{value:Number(m.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${m=>t.patchKeyframe(e.id,r,h,{easing:m.target.value})}>
                      ${ju.map(m=>a`<option value=${m} ?selected=${(c.easing||"linear")===m}>${m}</option>`)}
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
    `},Yl=({clip:e,addAnimOpen:t,on:i})=>{let s=I;if(e.type==="audio")return"";let o=e.animations||[];return a`
      <div class="anim-section">

        ${o.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${o.map((n,r)=>{let d=Ln(n.presetId),c=n.params?.duration??d?.defaultParams.duration??400;return Dt({icon:d?.icon,name:d?.label,unknown:d?"":`Unknown preset: ${n.presetId}`,onRemove:()=>s.removeFromClipList(e.id,"animations",r),body:d?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${n.range||"in"}
                        @change=${h=>s.patchClipListItem(e.id,"animations",r,{range:h.target.value})}>
                        ${Du.map(h=>a`<option value=${h.value}>${h.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(c)}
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
              ${["in","out","ambient"].map(n=>{let r=ii(e.type,n);return r.length?a`
                  <div class="anim-cat-label">${n}</div>
                  ${r.map(d=>a`
                    <button class="anim-cat-item" @click=${()=>{s.addAnimation(e.id,d.id,n),i.toggleAddAnimation()}}>
                      <lc-icon name=${d.icon||"circle"} size="11" class="text-primary"></lc-icon> ${d.label}
                    </button>
                  `)}
                `:""})}
            </div>
          `:""}
        </div>
      </div>
    `};var vo=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),zu=new Set(["shape","gif","lottie","scene"]),Ou=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],Gl=({clip:e})=>{let t=I;if(!vo.has(e.type))return"";let i=e.box||{},s=i.x??.5,o=i.y??.5,n=e.rotation||0,r=e.opacity!=null?e.opacity:1,d=zu.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${Ou.map(c=>a`
              <button class="align-button" title=${c.title}
                @click=${()=>t.setClipField(e.id,`box.${c.axis}`,c.value)}>
                <lc-icon name=${c.icon} size="13"></lc-icon>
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
                @input=${c=>t.setClipField(e.id,"box.x",c.target.value===""?null:Number(c.target.value))} />
            </label>
            <label class="xy-input">
              <span>Y</span>
              <input type="number" step="0.01" class="field-input" .value=${String(o)}
                @input=${c=>t.setClipField(e.id,"box.y",c.target.value===""?null:Number(c.target.value))} />
            </label>
          </div>
        </div>

        ${d?a`
          <div class="layout-subgroup">
            <div class="layout-sublabel">Dimensions (0–1)</div>
            <div class="grid grid-cols-2 gap-1.5">
              <label class="xy-input">
                <span>W</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(i.w??"")}
                  @input=${c=>t.setClipField(e.id,"box.w",c.target.value===""?null:Number(c.target.value))} />
              </label>
              <label class="xy-input">
                <span>H</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(i.h??"")}
                  @input=${c=>t.setClipField(e.id,"box.h",c.target.value===""?null:Number(c.target.value))} />
              </label>
            </div>
          </div>
        `:""}

        <div class="layout-subgroup">
          <div class="layout-sublabel">Rotation</div>
          <div class="rot-row">
            <input type="number" step="1" class="field-input flex-1" .value=${String(n)}
              @input=${c=>t.setClipField(e.id,"rotation",c.target.value===""?0:Number(c.target.value))} />
            <button class="icon-btn" title="Reset rotation" @click=${()=>t.setClipField(e.id,"rotation",0)}>
              <lc-icon name="rotate-ccw" size="12"></lc-icon>
            </button>
          </div>
        </div>

        <div class="layout-subgroup">
          <div class="layout-sublabel">Opacity · ${Math.round(r*100)}%</div>
          <input type="range" min="0" max="1" step="0.01" class="opacity-slider"
            .value=${String(r)}
            @input=${c=>t.setClipField(e.id,"opacity",Number(c.target.value))} />
        </div>
      </div>
    `};var Lu=()=>I.takePendingTextFocus(),Fu=e=>mi(e).colors.filter(t=>t.value),Vu={effects:"effects",filters:"filters",presets:"animations"},Xl=e=>Zn.items.value.find(t=>t.id===e)??null,Bu=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),Ql=T({tag:"studio-props-editor",style:!0,props:{clip:l.object(),fields:l.array({defaultValue:[]}),slug:"",thumbs:l.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:l.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=Lu();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(o=>o.type==="file");if(t.length===0)return;let i={...this.thumbs},s=!1;for(let o of t){let n=this.clip[o.key],r=`${o.key}:${n}`;if(!n||i[r])continue;let d=await In(_t(this.slug,n));d&&(i[r]=d,s=!0)}s&&(this.thumbs=i)},async _onUpload(e,t){if(!t||!this.slug)return;let i=await Xn(t);I.updateClip(this.clip.id,{[e]:i})},async _runGenerate(e,t,i){if(!i||!this.slug)return;let s=await e.run(Bu(_t(this.slug,i)));typeof s=="string"&&s&&I.updateClip(this.clip.id,{[t]:s})},_formFields(){let e=this.clip,t=o=>_e.value.includes(o),i=Xl("bg-removal"),s=Xl("inpaint");return Yi(this.fields||[],e).map(o=>o.cmsType==="clip-file"?{...o,thumbUrl:this.thumbs[`${o.name}:${this.clip?.[o.name]}`],onUpload:n=>this._onUpload(o.name,n),...t("library")?{onReplace:()=>mt("studio.image.replace")}:{},...i?{onRemoveBg:n=>this._runGenerate(i,o.name,n)}:{},...s?{onErase:n=>this._runGenerate(s,o.name,n)}:{}}:o.cmsType==="clip-markup"?{...o,spans:e?.type==="text"?e.spans:null}:o.cmsType?.startsWith("clip-")?{...o,brandKit:this.brandKit,brandColors:Fu(this.brandKit),fontFamily:this.clip?.fontFamily}:o)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:i=>I.openInsertBrowser("effects",Vu[i]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${Gl(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${Hl(e)}${Wl(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${Yl(e)}${Kl(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${i=>I.setClipField(this.clip.id,i.detail.name,Gi(t.find(s=>s.name===i.detail.name),i.detail.value))}>
        </lc-form>
      </div>
    `}});var Jl=T({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:l.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:l.object({id:l.string()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(i=>i.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await Hn({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");Q.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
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
    `:a``}});var Nu=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],qu=()=>{if(typeof MediaRecorder>"u")return null;for(let e of Nu)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},Uu=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Zl=T({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:l.array({reactive:!1,defaultValue:[]}),_startAt:l.number({reactive:!1,defaultValue:0}),_tick:l.number({reactive:!1,defaultValue:0}),_recorder:l.object({reactive:!1,defaultValue:null}),_stream:l.object({reactive:!1,defaultValue:null}),_mime:l.string({reactive:!1,defaultValue:""}),_ext:l.string({reactive:!1,defaultValue:""})},events:{close:l.any(),recorded:l.object({blob:l.any(),durationMs:l.number(),ext:l.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=qu();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(o){o instanceof Error&&o.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${o instanceof Error?o.message:o}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let i=this._previewEl();i&&(i.srcObject=t,i.muted=!0,await i.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let s=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);s.ondataavailable=o=>{o.data?.size&&this._chunks.push(o.data)},s.onstop=()=>this._onStopped(),s.start(250),this._recorder=s,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(i=>i.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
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
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${Uu(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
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
    `:a``}});var Hu=150,ec=T({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:l.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:l.number({reactive:!1,defaultValue:0})},events:{insert:l.object({snippetId:l.string(),inputs:l.any()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=qe(this.snippetId);this.values=Rt(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=qe(this.snippetId);this.values=Rt(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),Hu)},async _renderPreview(){let e=qe(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await F.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=qe(this.snippetId);return e?a`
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
    `:a``}});var tc=T({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:l.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:l.array({defaultValue:[]}),_warnings:l.array({defaultValue:[]}),_pending:!1,_seq:l.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},i=await F.loadTemplate(this.templateId).catch(()=>null),s=i?F.templateKind(i.manifest.kind):null,o=s?await F.fillTemplate({templateId:this.templateId,inputs:Gn(s,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let n=o?.outputs[this.output]?.pages??[];this._warnings=o?.warnings??[];let r=await Promise.all(n.map((d,c)=>F.templatePreview(this.templateId,{output:this.output,page:c,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,i)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${i+1}`} title=${`Page ${i+1}`}>`:a`<div class="tfs-page tfs-empty">${i+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var Xi=({id:e,icon:t,title:i,badge:s=null,actions:o="",collapsed:n,onToggle:r,onClose:d=null,body:c})=>a`
  <section class="insp-panel ${n?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${n?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${i}</span>
      ${s!=null&&s>0?a`<span class="insp-panel-badge">${s}</span>`:""}
      <div class="insp-panel-actions" @click=${h=>h.stopPropagation()}>${o}</div>
      ${d?a`
        <button class="insp-panel-close" title="Close panel" @click=${h=>{h.stopPropagation(),d()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${n?"":a`<div class="insp-panel-body">${c}</div>`}
  </section>
`,ic=({context:e="",items:t})=>a`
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
`;var sc=(e,{timeline:t})=>{let i=I,s=(t?.layers||[]).filter(o=>o.parentId===e.id).length;return a`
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
  `},oc=(e,{clip:t,slug:i,timeline:s})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${i}></studio-captions-panel>`;let o=t?.type?re[t.type]:null,n=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${o?.fields||[]} .layers=${s?.layers||[]} .slug=${i} section=${n}></studio-props-editor>`};var Wu=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,Ku=({w:e,h:t})=>{let i=e>=t?34:Math.round(34*e/t),s=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${i}px;height:${s}px;"></div>`},nc=({project:e,meta:t,timeline:i})=>{let s=I;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let o=e?.kind||"video",n=o==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let d=String(r.detail.value||"").trim();d&&d!==e?.name&&s.renameProject(d)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${rr(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>s.patchMeta({width:r.w,height:r.h})}>
          ${Ku(r)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" .value=${t.width}
        @change=${r=>{let d=Math.max(16,Math.round(Number(r.detail.value)||0));d&&s.patchMeta({width:d})}}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" unit="px" .value=${t.height}
        @change=${r=>{let d=Math.max(16,Math.round(Number(r.detail.value)||0));d&&s.patchMeta({height:d})}}></lc-number-input>
    </div>
    ${n?a`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${!1} min="1" max="60" step="1" .value=${t.fps}
          @change=${r=>{let d=Math.min(60,Math.max(1,Math.round(Number(r.detail.value)||0)));d&&s.patchMeta({fps:d})}}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${!1} min="1" step="0.1" unit="s" .value=${Math.round(t.duration/100)/10}
          @change=${r=>{let d=Number(r.detail.value);Number.isFinite(d)&&d>=1&&s.patchMeta({duration:Math.round(d*1e3)})}}></lc-number-input>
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
          ${e?.coverMs!=null?`at ${Wu(e.coverMs)}`:"not set"}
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
        `:pr(i)?a`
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
  `},rc=({project:e})=>{let t=I,i=nr(e?.objective),s=t.objectiveChecklist();return a`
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
  `},ac=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>I.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,lc=({caption:e,perSlideCaptions:t,slideCaptions:i,activePage:s,pageCount:o})=>{let n=I,r=t?i[s]||"":e;return a`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${t?`Slide ${s+1} of ${o}`:"Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${t}
          @change=${d=>n.togglePerSlideCaptions(!!d.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${()=>n.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${t?`Caption for slide ${s+1}\u2026`:"One caption for the whole post\u2026"}
      .value=${r}
      @input=${d=>n.setActiveCaption(d.detail.value)}></lc-textarea>
    ${t?a`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>`:""}
  `};var Yu=["opacity","box.x","box.y","rotation"],Gu=["$n","$page","$pages","$rest","$total"],xo=e=>e.label||ue(e),Qi=e=>e.variables.filter(t=>t.type==="list"),wo=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",$o=e=>{let t=String(e??"").split("&").map(i=>i.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},Xu=e=>navigator.clipboard?.writeText(e).catch(()=>{}),yo=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>Xu(`{${e}}`)}>{${e}}</lc-tag>`,Qu=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>yo(ue(t)))}
    ${Gu.map(yo)}
  </div>
  ${Qi(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${ue(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(i=>yo(ue(i)))}</div>
    </div>
  `)}
`,cc=(e,{template:t,timeline:i})=>{let s=t?F.templateKind(t.kind):null;if(!s)return[];let o=Ss(s),r=((e.parentId?i?.layers.find(m=>m.id===e.parentId):null)??e).repeat,d=r?.over?{as:r.as||"item",list:o.get(r.over.split(".")[0])??null}:null,c=Object.values(e.bind??{}).flatMap(m=>ai(typeof m=="string"?m:m.path??"")?.path.split("||").map(x=>x.trim())??[]),h=e.type==="text"?[...ze(e.text),...(e.spans??[]).flatMap(m=>ze(m.text))]:[];return[...new Set([...Ne(e.showIf),...c,...h])].filter(m=>!Ts(o,m,d))},dc=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",pc=({template:e})=>{if(!e)return"";let t=I,i=Qi(e),s=e.outputs.find(o=>o.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${s?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${o=>t.setTemplatePreview(o.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${i.length?ae(i.map(o=>({key:ue(o),label:`${xo(o)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(o,n)=>t.setTemplateLength(o,Number(n))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${Qu(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},uc=({template:e,timeline:t})=>{if(!e||!t)return"";let i=I,s=t,o={over:s.repeat?.over??"",per:s.repeat?.per??1,balance:s.repeat?.balance!==!1,showIf:wo(s.showIf)},n=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...Qi(e).map(r=>({label:xo(r),value:ue(r)}))]},...o.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return ae(n,o,(r,d)=>{if(r==="showIf")return i.patchPageTemplate({showIf:$o(d)});let c={...o,[r]:d};i.patchPageTemplate({repeat:c.over?{over:c.over,per:Math.max(1,Math.floor(Number(c.per)||1)),balance:!!c.balance}:null})})},Ju=e=>{let t=re[e.type]?.fields??[];return[...t.map(s=>s.key),...Yu].filter((s,o,n)=>n.indexOf(s)===o&&s!=="start"&&s!=="duration").map(s=>({label:t.find(o=>o.key===s)?.label??s,value:s}))},mc=e=>{let{clip:t}=e;if(!e.template||!t)return"";let i=I,s=t.bind??{},o=Object.entries(s).map(([r,d])=>({prop:r,from:typeof d=="string"?d:d.path??""})),n=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:Ju(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${ae(n,{showIf:wo(t.showIf),bind:o},(r,d)=>{if(r==="showIf")return i.updateClip(t.id,{showIf:$o(d)??void 0});let c=Object.fromEntries((d??[]).filter(h=>h.prop&&h.from).map(h=>{let m=s[h.prop];return[h.prop,m&&typeof m=="object"?{...m,path:h.from}:h.from]}));i.updateClip(t.id,{bind:Object.keys(c).length?c:void 0})},{addLabel:"Add a bind"})}
    ${dc(cc(t,e))}
  `},hc=(e,t)=>{if(!t.template)return"";let i=I,s=e.repeat,o=s?.place?.step??{},n={over:s?.over??"",as:s?.as??"",max:s?.max??"",columns:s?.place?.columns??"",stepX:o.x??0,stepY:o.y??0,showIf:wo(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...Qi(t.template).map(d=>({label:xo(d),value:ue(d)}))]},...n.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${ae(r,n,async(d,c)=>{if(d==="showIf")return i.updateClip(e.id,{showIf:$o(c)??void 0});if(d==="keep")return i.updateClip(e.id,{keep:c?!0:void 0});let h={...n,[d]:c},m=g=>g===""||g==null?void 0:Math.max(0,Math.floor(Number(g)||0)),x=h.over?{over:String(h.over),...h.as?{as:String(h.as)}:{},...m(h.max)!==void 0?{max:m(h.max)}:{},place:{step:{x:Number(h.stepX)||0,y:Number(h.stepY)||0},...m(h.columns)?{columns:m(h.columns)}:{}}}:void 0;await i.updateClip(e.id,{repeat:x}),x&&!s&&await i.fitRepeatStep(e.id)})}
    ${s?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>i.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${dc(cc(e,t))}
  `},fc=({project:e})=>{if(!e?.templateId)return"";let t=I,i=e.templateKind?F.templateKind(e.templateKind):null;return i?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${i.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var Ji=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&vo.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],Zu=(e,t)=>e==="template"?pc(t):e==="instance"?fc(t):e==="page"?uc(t):e==="data"?mc(t):e==="repeat"?t.selectedClip?hc(t.selectedClip,t):"":e==="project"?nc(t):e==="objective"?rc(t):e==="scene-filters"?ac(t):e==="caption"?lc(t):oc(e,t),Zi=(e,t)=>{let i=I;return Ji.filter(s=>s.scope===e&&!i.isPanelClosed(s.id)&&(!s.applies||s.applies(t))).map(s=>{let o=i.isPanelCollapsed(s);return Xi({id:s.id,icon:s.icon,title:s.title,badge:s.badge?s.badge(t):null,collapsed:o,onToggle:()=>i.togglePanel(s),onClose:()=>i.togglePanelClosed(s.id),body:o?"":Zu(s.id,t)})})},gc=e=>{let t=I,i=o=>({label:o.title,icon:o.icon,checked:!t.isPanelClosed(o.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(o.id)}),s=[];return e.selectedClips.length>1?s.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?s.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...Ji.filter(o=>o.scope==="group"&&(!o.applies||o.applies(e))).map(i)):e.clip&&s.push({header:"Selection"},...Ji.filter(o=>o.scope==="element"&&(!o.applies||o.applies(e))).map(i)),s.push({header:"Project"},...Ji.filter(o=>o.scope==="project"&&(!o.applies||o.applies(e))).map(i)),s},bc=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?re[e.clip.type]?.label||e.clip.type:e.project?.name||""},em=e=>{let t=I,i=e.selectedClips.filter(r=>r.type!=="group"),s=ql(i,r=>re[r.type]?.fields||[]);if(!s.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let o=Yi(s,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),n=i.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${o} .data=${Ul(i,s)}
        @field-change=${r=>t.updateClips(n,{[r.detail.name]:Gi(o.find(d=>d.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},vc=e=>{let t=I,i=e.selectedClip;if(i?.type==="group")return a`${Xi({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(i.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(i.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:sc(i,e)})}${Zi("group",e)}`;if(e.selectedClips.length>1)return Xi({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:em(e)});let s=e.clip;if(!s)return"";let o=re[s.type],n=(s.type==="video"||s.type==="audio")&&!!s.src;return a`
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
    ${Zi("element",e)}
  `};var tm=80,yc=T({tag:"studio-inspector",style:!0,props:{activeSlug:l.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:l.object({defaultValue:null,sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),selectedClips:l.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:l.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:l.boolean({defaultValue:!1,sync:"studioDoc"}),caption:l.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:l.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:l.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:l.array({defaultValue:[],sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:l.object({defaultValue:{},sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:l.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},tm)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:I.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${ic({context:bc(t),items:gc(t)})}
            ${vc(t)}
            ${Zi("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var xc=T({tag:"studio-template-swap-modal",style:!0,mixins:[qi({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:l.object({attribute:!1,defaultValue:null}),selectedId:"",values:l.object({attribute:!1,defaultValue:{}}),entries:l.array({defaultValue:[]}),applying:!1},events:{close:l.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await F.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?F.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],i=await F.templateData(e.id,this.values),s=await F.brandKit(),o=[];for(let n of this.entries){let d=(await F.fillTemplate({templateId:n.id,data:i,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];d&&o.push({id:n.id,scene:d,options:{format:"webp",quality:.8,scale:240/d.meta.width,fs:ce(),brand:s}})}return{key:JSON.stringify([t,this.values,this.entries.map(n=>`${n.id}:${n.updatedAt??""}`)]),items:o}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await Q.confirm(`Refill this project from the template?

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
              ${ae(e.variables,this.values,(i,s)=>this._onChange(i,s))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var es=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],im={video:"Reel",carousel:"Carousel",image:"Image"},sm=["coverTitle","title","headline","heading","placeName","hook","quote"],wc=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",om=e=>_e.value.includes(e),kc=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},ko=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),nm=e=>kc(e)?"Story":im[e.creates||""]||"Building block",rm=e=>{let t=sm.map(i=>e.sample?.[i]).find(i=>typeof i=="string"&&i.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},$c=(e,t,i)=>e==="reels"?i.creates==="video":e==="carousels"?i.creates==="carousel":e==="stories"?kc(i):e==="series"?ko(i):e==="yours"?t.source==="workspace":!0,_c=T({tag:"studio-templates-view",style:!0,mixins:[ut({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:l.array({defaultValue:[]}),defaults:l.object({attribute:!1,defaultValue:{}}),thumbs:l.object({attribute:!1,defaultValue:{}}),filter:"",tab:l.string({defaultValue:"all",enum:es.map(e=>e.id)}),creates:l.array({defaultValue:[]}),myLook:!0,usage:l.object({attribute:!1,defaultValue:{}}),using:l.object({attribute:!1,defaultValue:null}),creating:l.object({attribute:!1,defaultValue:null}),busy:!1,_pending:l.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await tt()).ready)return;this.filter=wc(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(we(pi,e)),this.$own(_e.subscribe(e));let t=F.social();if(t){let i=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",i)),this.$own(t.$state.subscribe("scope",i)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=wc(this.uri))},async _load(){this.entries=await F.templateEntries();let e={};for(let t of F.templateKinds())e[t.id]=await F.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=F.social();if(!e)return;let t=e.scopedPosts(),i=e.kpis(t).avgViews,s=e.buildCuts(t),o={};for(let n of s.byTemplate)o[String(n.key)]={n:n.n,ratio:i&&n.avgViews?Math.round(n.avgViews/i*10)/10:null};this.usage=o},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,i=await F.templatePreview(e,{width:360,brand:t});i&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:i})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return le(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=F.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:li(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await F.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await F.customizeTemplate(e.id);t.outputs[0]&&await le(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let i=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>F.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let s=await Q.prompt("Rename template",{value:t.name});s?.trim()&&await F.renameTemplate(t.id,s.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>F.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await Q.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await F.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await Q.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await F.deleteTemplate(t.id)}}];Ee(e,{items:i,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=F.templateKinds(),t=this.filter&&e.some(i=>i.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await F.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await le(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=F.templateKind(e.kind);return!!t&&ko(t)&&om("series")},_usageLine(e,t){let i=this.usage[e.id];return[nm(t),i?.n?`used ${i.n} ${i.n===1?"time":"times"}`:"",i?.ratio?`${i.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let i=rm(t),s=this.thumbs[e.id]||"",o=this.defaults[t.id]===e.id;return a`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${s} alt=${e.name} .scrim=${!!i}
          @click=${()=>this._use(e)}>
          ${s?"":a`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${ko(t)?a`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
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
    `},_renderNew(){let e=this.creating;if(!e)return"";let i=[{key:"kind",label:"Kind",type:"select",options:F.templateKinds().map(s=>({label:s.name,value:s.id}))},{key:"name",label:"Name",type:"text",required:!0}];return a`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${ae(i,e,(s,o)=>{this.creating={...e,[s]:String(o??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=F.templateKinds(),t=this._pairs(),i=t.filter(({entry:r,kind:d})=>$c(this.tab,r,d)),s=this.filter?e.find(r=>r.id===this.filter):null,o=Math.max(0,es.findIndex(r=>r.id===this.tab)),n=!(Array.isArray(this.creates)&&this.creates.length===1);return a`
      <div class="tv-root">
        <header class="tv-head">
          ${n?a`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${o}
              @tab-change=${r=>{this.tab=es[r.detail]?.id??"all"}}>
              ${es.map(r=>a`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:d,kind:c})=>$c(r.id,d,c)).length}</span></button>`)}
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
        ${e.length?i.length?a`<div class="tv-cards">${i.map(({entry:r,kind:d})=>this._renderCard(r,d))}</div>`:a`<lc-empty-state icon="layout-template" description=${this.tab==="yours"?"Templates you make or edit show here.":"No templates here yet."}></lc-empty-state>`:a`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `}});var Sc=e=>ne({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var _o=(e,t=12)=>{let i=Math.max(0,Number(e)||0),s=Math.max(1,Math.floor(t));return Array.from({length:s},(o,n)=>Math.round((n+.5)*i/s))},Tc=(e,t,i=12)=>{let s=Math.max(1,Number(t)||0),o=Math.max(1,Math.floor(i)),n=Math.max(0,Number(e)||0);return Math.min(o-1,Math.max(0,Math.floor(n/s*o)))};var am=12,lm=4,Cc=1500,Ke=new Map,So=0,Mc=[],cm=()=>new Promise(e=>{let t=()=>{So++,e(void 0)};So<lm?t():Mc.push(t)}),dm=()=>{So--,Mc.shift()?.()},Ec=(e,t)=>Promise.race([e,new Promise((i,s)=>setTimeout(()=>s(new Error("filmstrip: first frame over budget")),t))]),To=(e,t,i)=>{let s=36/Math.max(1,i),o=document.createElement("canvas");return o.width=Math.max(1,Math.round(t*s)),o.height=36,o.getContext("2d")?.drawImage(e,0,0,o.width,o.height),o},pm=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-2BHHYBE6.js"),i=await t(e);if(!i)return null;try{let s=Math.round(i.duration*1e3),o=_o(s),n=await Ec(i.frameAt("filmstrip",o[0]),Cc);if(!n)return null;let r=i.width||n.width,d=i.height||n.height,c=[To(n,r,d)];for(let h of o.slice(1)){let m=await i.frameAt("filmstrip",h);c.push(To(m||n,r,d))}return{frames:c,durationMs:s,width:c[0].width,height:36}}finally{i.dispose()}},um=async e=>{let{createVideoSource:t,awaitFrameAt:i,disposeVideoSource:s}=await import("./video-sources-O6MP3EPP.js"),o=await Ec(t(e),Cc);try{let n=Math.round((o.duration||0)*1e3),r=[];for(let d of _o(n))await i(o,d),r.push(To(o.videoEl,o.width,o.height));return{frames:r,durationMs:n,width:r[0]?.width||0,height:36}}finally{s(o)}},mm=async(e,t,i)=>{let s=await e?.readFileAsBlob?.(_t(t,i));if(!s)return null;await cm();try{return await pm(s)??await um(s)}catch(o){return console.warn("[studio] filmstrip unavailable:",o instanceof Error?o.message:o),null}finally{dm()}},Ic=(e,t,i)=>{let s=`${t}:${i}`,o=Ke.get(s);if(o)return Ke.delete(s),Ke.set(s,o),o;let n=mm(e,t,i);for(Ke.set(s,n);Ke.size>am;){let r=Ke.keys().next().value;if(r===void 0)break;Ke.delete(r)}return n};var Pc=T({tag:"studio-tl-filmstrip",mixins:[Sc("_draw"),Ml("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:l.boolean({reactive:!1,defaultValue:!1}),_strip:l.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=ce();if(!e)return;this._strip||(this._strip=await Ic(e,this.slug,this.src));let t=this._strip,i=this.querySelector("canvas");if(!t||!t.frames.length||!i||!i.clientWidth)return;let s=i.clientWidth,o=i.clientHeight||t.height;i.width=s,i.height=o;let n=i.getContext("2d");if(!n)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*o)),d=this.spanMs||t.durationMs||1;for(let c=0;c<s;c+=r){let h=(this.inMs||0)+(c+r/2)/s*d,m=t.frames[Tc(h,t.durationMs,t.frames.length)];m&&n.drawImage(m,c,0,r,o)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var Co=[{id:"text",label:"Text",icon:re.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:re.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:re.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:re["color-bg"]?.icon||"square",types:["color-bg"]}],hm=e=>Co.find(t=>t.types.includes(e))?.id||"overlay",fm=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,gm=e=>{let t=[...e].sort((s,o)=>s.startMs-o.startMs),i=[];for(let s of t){let o=i.findIndex(n=>n<=s.startMs);o===-1&&(o=i.length,i.push(0)),s.subRow=o,i[o]=s.startMs+s.durationMs}return{items:t,subRowCount:Math.max(1,i.length)}},Ac=e=>{let t=e?.layers||[],i=Object.fromEntries(Co.map(o=>[o.id,[]]));for(let o of t){if(o.parentId)continue;if(o.type==="group"){let r=ti(e,o.id);i.scenes.push({clip:o,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let n=hm(o.type);i[n].push({clip:o,startMs:Number(o.start)||0,durationMs:fm(o),subRow:0})}let s=[];for(let o of Co){let n=i[o.id];if(!n.length)continue;let r=gm(n);s.push({id:o.id,label:o.label,icon:o.icon,items:r.items,subRowCount:r.subRowCount})}return s},Rc=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),Dc=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var Ot=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],bm=2e3,is=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let i=Math.floor(t/6e4),s=Math.round(t%6e4/1e3);return`${i}:${String(s).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},jc=({durationMs:e,msPerPx:t,minLabelPx:i=56})=>{let s=Math.max(Number(t)||0,.001),o=Math.max(0,Number(e)||0),n=Ot.findIndex(h=>h.major/s>=i);for(n<0&&(n=Ot.length-1);n<Ot.length-1&&o/Ot[n].minor>bm;)n++;let r=Ot[n],d=[],c=[];for(let h=0;h<=o;h+=r.minor){let m=h/s;h%r.major===0?d.push({ms:h,px:m,label:is(h)}):c.push({ms:h,px:m})}return{step:r.major,minorStep:r.minor,major:d,minor:c}};var zc=({getTimeline:e,getRows:t,getSelectedIds:i,getRowsEl:s,getMode:o,getMsPerPx:n,$requestUpdate:r,setCursor:d,getPlayheadMs:c,onSnapGuide:h})=>{let m=()=>o?.()==="tracks",x=()=>n?.()??bi,g=null,k=null,A=null,M=$=>{$!==A&&(A=$,h?.($))},E=$=>{let P=e(),R=new Set([0]);P?.meta?.duration&&R.add(P.meta.duration);let j=c?.();typeof j=="number"&&Number.isFinite(j)&&R.add(j);for(let L of P?.layers||[]){if(!L||$.has(L.id)||L.type==="group"||L.hidden)continue;let q=L.start||0,U=L.type==="audio"?Math.max(0,(L.out??0)-(L.in??0)):L.duration||0;R.add(q),U&&R.add(q+U)}return[...R]},p=$=>{if(!g?.snapEdges)return null;let P=null;for(let R of $)for(let j of g.snapEdges){let L=Math.abs(j-R);L<=10*x()&&(!P||L<P.dist)&&(P={dist:L,edge:j,shift:j-R})}return P};return{beginDrag:($,P,R)=>{if($.button!==0)return;if($.preventDefault(),$.stopPropagation(),he(e()?.layers||[],P)){I.selectClip(P.id,$.shiftKey||$.metaKey||$.ctrlKey?"toggle":"set");return}let j=R;if(j==="pending"&&P.type!=="group"){let N=$.currentTarget.getBoundingClientRect(),B=$.clientX-N.left;B<st?j="resize-left":B>N.width-st&&(j="resize-right")}let q=t().findIndex(N=>N.layer.id===P.id);if(g={type:j,clipId:P.id,clipType:P.type,startX:$.clientX,startY:$.clientY,origStart:P.start,origDuration:P.duration,sourceDisplayIdx:q,targetDisplayIdx:q,moved:!1,modKey:$.shiftKey||$.metaKey||$.ctrlKey,batchOpen:!1},P.type==="group"){let B=(e()?.layers||[]).filter(K=>K.parentId===P.id);g.origChildStarts=Object.fromEntries(B.map(K=>[K.id,Number(K.start)||0]))}let U=new Set([P.id]);if(g.origChildStarts)for(let N of Object.keys(g.origChildStarts))U.add(N);g.snapEdges=E(U),j==="vertical-locked"&&(d("grabbing"),I.beginUndoBatch("Reorder layer"),g.batchOpen=!0,r())},beginMarquee:$=>{if($.button!==0)return;let R=$.target?.classList;if(!R?.contains?.("tl-strip-col")&&!R?.contains?.("tl-rows"))return;let j=s();if(!j)return;let L=j.getBoundingClientRect();$.preventDefault(),k={startX:$.clientX-L.left,startY:$.clientY-L.top,endX:$.clientX-L.left,endY:$.clientY-L.top,modKey:$.shiftKey||$.metaKey||$.ctrlKey,moved:!1},r()},onMove:$=>{let P=I;if(k){let U=s();if(!U)return;let N=U.getBoundingClientRect();k={...k,endX:$.clientX-N.left,endY:$.clientY-N.top,moved:!0},r();return}if(!g)return;let R=$.clientX-g.startX,j=$.clientY-g.startY;if(!g.moved){if(Math.abs(R)<Ps&&Math.abs(j)<Ps)return;if(g.moved=!0,g.type==="pending"){m()||Math.abs(R)>=Math.abs(j)?g.type="horizontal":(g.type="vertical",d("grabbing"));let U=g.type==="horizontal"?"Time-shift clip":"Reorder layer";P.beginUndoBatch(U),g.batchOpen=!0,r()}else!g.batchOpen&&(g.type==="resize-left"||g.type==="resize-right")&&(P.beginUndoBatch("Resize clip"),g.batchOpen=!0)}let L=R*x(),q=vi(L);if(g.type==="horizontal"){if(g.clipType==="group"&&g.origChildStarts){let H=Math.min(...Object.values(g.origChildStarts)),Y=Math.max(q,-H);P.timeShiftGroupSet(g.clipId,Y,g.origChildStarts);return}let U=g.origStart+L,N=g.origDuration||0,B=p([U,U+N]),K=Math.max(0,B?U+B.shift:g.origStart+q);M(B?B.edge:null),P.updateClip(g.clipId,{start:K});return}if(g.type==="resize-right"){let U=g.origStart+g.origDuration+L,N=p([U]),B=N?N.edge:g.origStart+g.origDuration+q;M(N?N.edge:null),P.updateClip(g.clipId,{duration:Math.max(100,B-g.origStart)});return}if(g.type==="resize-left"){let U=g.origStart+L,N=p([U]),B=Math.max(0,N?N.edge:g.origStart+q);M(N?N.edge:null);let K=B-g.origStart,H=Math.max(100,g.origDuration-K);P.updateClip(g.clipId,{start:B,duration:H});return}if(g.type==="vertical"||g.type==="vertical-locked"){let U=s();if(!U)return;let N=U.getBoundingClientRect(),B=t(),K=$.clientY-N.top,H=Math.max(0,Math.min(B.length,Math.round(K/He)));H!==g.targetDisplayIdx&&(g.targetDisplayIdx=H,r())}},onUp:()=>{let $=I;if(k){let R=k;if(k=null,!R.moved){R.modKey||$.selectClips([],"set"),r();return}let j=yr(R,t(),x());$.selectClips(j,R.modKey?"append":"set"),r();return}if(!g)return;let P=g;if(g=null,M(null),d(""),!P.moved){P.batchOpen&&$.commitUndoBatch(),$.selectClip(P.clipId,P.modKey?"toggle":"set"),r();return}if(P.type==="vertical"||P.type==="vertical-locked"){let R=e()?.layers||[],j=t(),L=i(),q=L.includes(P.clipId)&&L.length>1?L.slice():[P.clipId],U=Ki(P.clipId,R);for(let B of q)U.add(B);let N=zt({rows:j,displayIdx:P.targetDisplayIdx,allLayers:R,sourceSet:U});U.size>1?$.moveLayers([...U],N):$.moveLayer(P.clipId,N)}P.batchOpen&&$.commitUndoBatch(),r()},cancel:()=>{g=null,k=null,M(null),d("")},dragInfo:()=>g,marqueeState:()=>k,marqueeRect:()=>{if(!k?.moved)return null;let $=Math.min(k.startX,k.endX),P=Math.min(k.startY,k.endY),R=Math.abs(k.endX-k.startX),j=Math.abs(k.endY-k.startY);return{x:$,y:P,w:R,h:j}}}};var vm={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},Oc={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},Lc=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,Fc=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,Mo=(e,{width:t,style:i,classes:s,tooltip:o,resizable:n,locked:r,filmstrip:d,fs:c,on:h})=>{let m=vm[e.type]||"other",x=Oc[e.type]||"circle",g=e.type==="audio",k=!!d&&e.type==="video"&&!!e.src&&t>40,A=e.type==="group"?e.name||"Group":je(e),M=e.animations||[],E=M.some(u=>u.range==="in"),p=M.some(u=>u.range==="out");return a`
    <div class="tl-clip tl-clip-${m} ${s} ${r?"is-locked":""} ${k?"has-strip":""}" style=${i} title=${r?`${o} \xB7 locked`:o} data-clip=${e.id}
      @mousedown=${u=>h.clipDown(u,e)}
      @contextmenu=${u=>h.clipContextMenu(u,e)}>
      ${k?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${d.slug} .inMs=${e.in||0} .spanMs=${Lc(e)}></studio-tl-filmstrip>
      `:""}
      ${g&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${c} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-left" style="width:${st}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${x} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${A}</span>`:""}
      ${E?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${p?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-right" style="width:${st}px;"></div>`:""}
    </div>
  `},ym=(e,t)=>{let{msPerPx:i,timelineWidth:s,selectedClipIds:o,renamingId:n,isVerticalDrag:r,dragInfo:d,timeline:c,on:h}=t,m=o?.includes(e.id),x=!!e.hidden,g=ti(c,e.id),k=Math.max(0,g.end-g.start),A=g.start/Math.max(i,.001),M=Math.max(4,k/Math.max(i,.001)),E=(c?.layers||[]).filter(w=>w.parentId===e.id).length,p=e.name||"Group",u=n===e.id,f=r&&d?.clipId===e.id,y=!!e.locked;return a`
    <div class="tl-row tl-group-row ${f?"is-dragging":""}"
      style="height:${it}px;margin-bottom:${Ue}px;">
      <div class="tl-label" style="width:${ie}px;flex:0 0 ${ie}px;">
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
        ${u?Fc(e,h):a`
          <span class="tl-name" title=${p}
            @dblclick=${()=>h.startRename(e)}>${p}</span>
        `}
        <span class="tl-group-count">${E}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${w=>h.openMenu(w,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${E>0?Mo(e,{width:M,style:`left:${A}px;width:${M}px;`,classes:`${m?"is-selected":""} ${x?"is-off":""}`,tooltip:`${p} \xB7 ${E} child${E===1?"":"ren"}`,resizable:!1,locked:y,filmstrip:null,fs:t.fs,on:h}):""}
      </div>
    </div>
  `},xm=(e,t,i)=>{let{msPerPx:s,timelineWidth:o,selectedClipIds:n,renamingId:r,isVerticalDrag:d,dragInfo:c,on:h}=i,m=n?.includes(e.id),x=Oc[e.type]||"circle",g=re[e.type],k=e.type==="audio",A=k?e.muted:e.hidden,M=k?A?"volume-x":"volume-2":A?"eye-off":"eye",E=je(e),p=e.start/Math.max(s,.001),u=Math.max(4,Lc(e)/Math.max(s,.001)),f=e.animations||[],y=`${g?.label||e.type}${f.length?" \xB7 "+f.map(S=>S.presetId).join(", "):""}${A?k?" \xB7 muted":" \xB7 hidden":""}`,w=r===e.id,v=he(i.timeline.layers||[],e),b=d&&c&&(c.clipId===e.id||n.length>1&&n.includes(c.clipId)&&n.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${b?"is-dragging":""}"
      style="height:${it}px;margin-bottom:${Ue}px;">
      <div class="tl-label" style="width:${ie}px;flex:0 0 ${ie}px;padding-left:${t*br}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${S=>h.gripDown(S,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${A?"is-off":""}"
          title=${k?A?"Unmute":"Mute":A?"Show":"Hide"}
          @click=${S=>h.toggleVisibility(S,e)}>
          <lc-icon name=${M} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${v?"is-on":""}" data-lock
          title=${v?"Unlock":"Lock"}
          @click=${S=>h.toggleLock(S,e)}>
          <lc-icon name=${v?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${x} size="11" class="tl-row-type"></lc-icon>
        ${w?Fc(e,h):a`
          <span class="tl-name" title=${E}
            @dblclick=${()=>h.startRename(e)}>${E}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${S=>h.openMenu(S,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${o}px;flex:0 0 ${o}px;">
        ${Mo(e,{width:u,style:`left:${p}px;width:${u}px;`,classes:`${m?"is-selected":""} ${A?"is-off":""}`,tooltip:y,resizable:!0,locked:v,filmstrip:i.filmstrips?{slug:i.slug}:null,fs:i.fs,on:h})}
      </div>
    </div>
  `},Vc=(e,t)=>e.isGroup?ym(e.layer,t):xm(e.layer,e.depth,t),wm=(e,t)=>{let{msPerPx:i,selectedClipIds:s,on:o,timeline:n}=t,r=e.clip,d=s?.includes(r.id),c=e.startMs/Math.max(i,.001),h=Math.max(6,e.durationMs/Math.max(i,.001)),m=e.subRow*(it+2),x=r.type==="audio",g=e.isGroup?!!r.hidden:x?r.muted:r.hidden,k=e.isGroup?(n?.layers||[]).filter(E=>E.parentId===r.id).length:0,A=e.isGroup?r.name||"Group":je(r),M=he(n.layers||[],r);return Mo(r,{width:h,style:`left:${c}px;width:${h}px;top:${m}px;height:${it}px;`,classes:`tl-lane-clip ${d?"is-selected":""} ${g?"is-off":""}`,tooltip:e.isGroup?`${A} \xB7 ${k} child${k===1?"":"ren"}`:A,resizable:!e.isGroup,locked:M,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:o})},Bc=(e,t)=>{let{timelineWidth:i,on:s}=t,o=e.subRowCount*(it+2)+Ue,n=Rc(e),r=e.id==="audio",d=r?n?"volume-x":"volume-2":n?"eye-off":"eye",c=r?n?"Unmute lane":"Mute lane":n?"Show lane":"Hide lane",h=Dc(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${o}px;">
      <div class="tl-lane-label" style="width:${ie}px;flex:0 0 ${ie}px;">
        <button class="cr-row-eye ${n?"is-off":""}" data-lane-toggle title=${c}
          @click=${m=>s.toggleLane(m,e)}>
          <lc-icon name=${d} size="12"></lc-icon>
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
        ${e.items.map(m=>wm(m,t))}
      </div>
    </div>
  `};var $m=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],Nc=({timelineStyle:e,zoom:t,hasSelection:i,canSplit:s,filmstrips:o,on:n})=>{let r=I;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${$m} value=${e} data-timeline-mode
        @change=${d=>{r.timelineStyle=d.detail.value}}></lc-segmented>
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
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=Es}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(Es)} max=${Math.log2(Is)} step="0.05" .value=${Math.log2(t)}
        @input=${d=>r.setTimelineZoom(2**d.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=Is}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>n.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var km=16,qc=T({tag:"studio-timeline-view",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:l.object(),timelineStyle:l.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:l.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:l.boolean({defaultValue:!0,sync:"studioDoc"}),slug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:l.object({reactive:!1,defaultValue:null}),_scrubRect:l.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=zc({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:i=>{document.body.style.cursor=i},getPlayheadMs:()=>this.playheadMs,onSnapGuide:i=>{this.snapGuideMs=i??-1}});let e=i=>{this._scrubRect?this._scrubTo(i.clientX):this._dragCtl.onMove(i)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return vr(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return ni(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-ie-km;I.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),I.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let i=I;this.selectedClipIds.includes(t.id)||i.selectClip(t.id,"set"),We(t,{x:e.clientX,y:e.clientY},{onRename:s=>this._startRename(s)})},_openRowMenu(e,t){e.stopPropagation(),I.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();We(t,{x:i.left,y:i.bottom+4},{onRename:s=>this._startRename(s)})},_dropContext(e){return Rl({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!Zt(t))return;e.preventDefault(),t.dropEffect="copy";let i=this._dropContext(e);i&&(this.dropPreview=i)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=ei(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let i=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let s=Dl({rows:this._displayRows(),displayIdx:i.displayIdx,allLayers:this.timeline?.layers||[]});I.addClipsAt(t,i.ms,s)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),Ee(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>I.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let i=this.timeline?.meta?.duration||0,s=Math.max(0,Math.min(i,Math.round((e-t.left)*this._msPerPx())));I.scrub(s)},_toggleVisibility(e,t){let i=I;e.stopPropagation(),e.preventDefault(),t.type==="audio"?i.updateClip(t.id,{muted:!t.muted}):i.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),I.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),I.setLaneLocked(t.items.map(i=>i.clip.id),!t.items.every(i=>i.clip.locked))},_toggleLane(e,t){let i=I;e.stopPropagation();let s=t.items.map(o=>o.clip.id);t.id==="audio"?i.setLaneMuted(s,!t.items.every(o=>o.clip.muted)):i.setLaneVisibility(s,t.items.every(o=>o.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&I.updateClip(e.id,{name:i||null})},_toggleGroupCollapse(e){e.type==="group"&&I.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:ce(),on:{gripDown:(t,i)=>this._onGripDown(t,i),clipDown:(t,i)=>this._onClipDown(t,i),clipContextMenu:(t,i)=>this._onClipContextMenu(t,i),toggleVisibility:(t,i)=>this._toggleVisibility(t,i),toggleLock:(t,i)=>this._toggleLock(t,i),openMenu:(t,i)=>this._openRowMenu(t,i),startRename:t=>this._startRename(t),commitRename:(t,i)=>this._commitRename(t,i),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s}){return a`
      <div class="tl-scale-row" style="height:${gr}px;">
        <div class="tl-label-gutter" style="width:${ie}px;flex:0 0 ${ie}px;"></div>
        <div class="tl-scale" data-ruler style="width:${i}px;flex:0 0 ${i}px;"
          @mousedown=${o=>this._onScaleDown(o)}>
          ${e.minor.map(o=>a`<div class="tl-tick is-minor" style="left:${o.px}px;"></div>`)}
          ${e.major.map(o=>a`
            <div class="tl-tick" style="left:${o.px}px;"></div>
            <span class="tl-tick-label" style="left:${o.px+3}px;">${o.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(o=>a`
            <button class="tl-marker" data-marker=${o.id} style="left:${o.ms/t}px;"
              title=${o.label?`${o.label} \xB7 ${is(o.ms)}`:is(o.ms)}
              @mousedown=${n=>n.stopPropagation()}
              @click=${()=>I.scrub(o.ms)}
              @contextmenu=${n=>this._onMarkerContextMenu(n,o)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:i}){let s=this.playheadMs/t,o=ie+i,n=Ac(this.timeline),r={msPerPx:t,timelineWidth:i,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:ce(),timeline:this.timeline,on:{clipDown:(d,c)=>this._onClipDown(d,c),clipContextMenu:(d,c)=>this._onClipContextMenu(d,c),toggleLane:(d,c)=>this._toggleLane(d,c),toggleLaneLock:(d,c)=>this._toggleLaneLock(d,c)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${o}px;"
        @dragover=${d=>this._onAssetDragOver(d)}
        @dragleave=${d=>this._onAssetDragLeave(d)}
        @drop=${d=>this._onAssetDrop(d)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s})}
        <div class="tl-rows tl-lanes" style="min-width:${o}px;">
          ${n.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${n.map(d=>Bc(d,r))}
          <div class="tl-row-playhead" style="left:${ie+s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${ie+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:i}){let s=this._displayRows(),o=this.playheadMs/t,n=ie+i,r=this._dragCtl?.dragInfo?.(),d=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),c=d?r:null,h=d?r.targetDisplayIdx*He-Math.floor(Ue/2)-1:null,m=this.dropPreview,x=m?ie+m.ms/t:null,g=m?m.displayIdx*He-Math.floor(Ue/2)-1:0,k=this._rowCtx({msPerPx:t,timelineWidth:i,isVerticalDrag:d,dragInfo:c}),A=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${n}px;"
        @dragover=${M=>this._onAssetDragOver(M)}
        @dragleave=${M=>this._onAssetDragLeave(M)}
        @drop=${M=>this._onAssetDrop(M)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:o})}
        <div class="tl-rows" style="min-width:${n}px;" @mousedown=${M=>this._onRowsDown(M)}>
          ${s.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${s.map(M=>Vc(M,k))}
          ${h!=null?a`<div class="tl-drop-indicator" style="top:${h}px;"></div>`:""}
          ${A?a`<div class="tl-marquee" style="left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${ie+o}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${ie+this.snapGuideMs/t}px;"></div>`:""}
          ${x!=null?a`
            <div class="tl-drop-time" style="left:${x}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,g??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),i=this._timelineWidth(),o={ticks:jc({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:i};return a`
      ${Nc({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(n=>I.canSplitLayer(n,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${n=>this._onWheel(n)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(o):this._renderLayers(o)}
      </div>
    `}});var Uc=({timeline:e,tool:t,safeGuide:i,selectedClipIds:s,drillInId:o,playheadMs:n,canvas:r,assets:d,marquee:c,guides:h,on:m})=>{let x=()=>{let E=e?.meta;if(!i||!E?.width||!E?.height)return"";let p=E.height/E.width,u,f;if(p>=.99&&p<=1.4){let y=(1-E.width/E.height)/2*100;u={top:y,bottom:y,left:6,right:6},f="square-safe"}else if(p>1.6)u={top:7,bottom:20,left:5,right:12},f="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${u.top}%;bottom:${u.bottom}%;left:${u.left}%;right:${u.right}%;">
        <span class="safe-label">${f}</span>
      </div>
    `},g=()=>{let E=c;if(!E||!e)return"";let p=e.meta,u=Math.min(E.startX,E.endX),f=Math.min(E.startY,E.endY),y=Math.abs(E.endX-E.startX),w=Math.abs(E.endY-E.startY);return a`
      <div class="marquee" style="left:${u/p.width*100}%;top:${f/p.height*100}%;width:${y/p.width*100}%;height:${w/p.height*100}%;"></div>
    `},k=()=>{if(!h?.length||!e)return"";let E=e.meta;return a`
      <div class="sel-overlay">
        ${h.map(p=>p.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${p.pos/E.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${p.pos/E.height*100}%;"></div>`)}
      </div>
    `},A=()=>{if(t!=="select"||!e)return"";let E=e.meta,p=r?.getContext?.("2d"),u=new Set(s||[]),f=[];for(let y of e.layers||[]){if(!y||y.hidden||u.has(y.id)||y.type==="audio"||y.type==="color-bg"||y.type==="group"||n<(y.start||0)||n>=(y.start||0)+(y.duration||0))continue;let w=Be(y,E,p||null,d);if(!w)continue;(w.x+w.w<0||w.x>E.width||w.y+w.h<0||w.y>E.height)&&f.push({...w,id:y.id})}return f.length?a`
      <div class="sel-overlay">
        ${f.map(y=>a`
          <div class="offcanvas-box"
            style="left:${y.x/E.width*100}%;top:${y.y/E.height*100}%;width:${y.w/E.width*100}%;height:${y.h/E.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${w=>m.bodyDown(w,y.id)}></div>
        `)}
      </div>
    `:""},M=()=>{if(!s.length||!e)return"";let E=e.meta,p=r?.getContext?.("2d"),u=s.find(w=>$s(e,w)?.type==="group");if(u&&!o){let v=(e.layers||[]).filter(R=>R.parentId===u).filter(R=>n>=(R.start||0)&&n<(R.start||0)+(R.duration||0)),b=St(v,E,p||null,d);if(!b)return"";let S=`${b.x/E.width*100}%`,z=`${b.y/E.height*100}%`,$=`${b.w/E.width*100}%`,P=`${b.h/E.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${S};top:${z};width:${$};height:${P};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${v.length}</div>
          </div>
        </div>
      `}let f=[];for(let w of s){let v=$s(e,w);if(!v||v.type==="audio"||v.type==="color-bg"||v.type==="group"||n<v.start||n>=v.start+v.duration)continue;let b=Be(v,E,p,d);b&&f.push({...b,id:w,locked:he(e.layers||[],v)})}if(!f.length)return"";let y=f.length===1;return a`
      <div class="sel-overlay">
        ${f.map(w=>{let v=`${w.x/E.width*100}%`,b=`${w.y/E.height*100}%`,S=`${w.w/E.width*100}%`,z=`${w.h/E.height*100}%`,$=w.rotation?`transform:rotate(${w.rotation}deg);`:"";return a`
            <div class="sel-box ${w.locked?"is-locked":""}" style="left:${v};top:${b};width:${S};height:${z};${$}"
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
    `};return[x(),M(),A(),g(),k()]};var _m=new Set(["done","error","cancelled"]),Hc=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",Wc=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),Kc=e=>!!e&&!_m.has(e.stage);var Sm=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],Eo=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,ht=(e,t,i)=>a`
  <button class="export-action" @click=${i}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,Io=e=>e.map(t=>({value:t.id,label:t.label})),Tm=({meta:e,renderProgress:t,renderScaleId:i,renderFps:s,renderSpeed:o,renderNoAudio:n})=>{let r=I,d=Wc(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${Io(Ms(e||void 0))} .value=${i}
        @change=${c=>{r.renderScaleId=String(c.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${Io(ar(e||void 0))} .value=${s}
        @change=${c=>{r.renderFps=String(c.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${Sm} .value=${o}
        @change=${c=>{r.renderSpeed=String(c.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${n}
        @change=${c=>{r.renderNoAudio=!!c.detail.checked}}></lc-switch>
    </div>
    ${Kc(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${Hc(t)}</div>
    ${d!=null?a`<lc-progress-bar size="sm" value=${d} max="100"></lc-progress-bar>`:""}
  `},Cm=({project:e,pages:t,exportScaleId:i})=>{let s=I,o=e?.kind||"video";return o==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${Io(Ms(t[0]?.meta))} .value=${i}
          @change=${n=>{s.exportScaleId=String(n.detail.value)}}></lc-select>
      </div>
      ${ht("download","Download slides",()=>s.downloadEachCarousel())}
      ${ht("file-archive","Download .zip",()=>s.downloadCarousel())}
    `:o==="image"?ht("image-down","Export image\u2026",()=>s.openModal("image-export")):a`
    ${ht("image-down","Export frame (PNG)",()=>s.exportPng())}
    ${ht("file-output","Export .otio",()=>s.exportOtio())}
    ${ht("monitor-dot","Record screen\u2026",()=>s.openModal("recorder"))}
  `},Mm=({slug:e,renders:t,renderThumbs:i})=>{let s=I;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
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
                  @click=${()=>s.downloadUri(On(e,o.id,"cover.jpg"),`${e}-${o.id}-cover.jpg`)}>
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
  `},Yc=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?Eo("Render",Tm(e)):""}
        ${Eo(t==="video"?"More":"Export",Cm(e))}
        ${Eo(e.renders.length?`History \xB7 ${e.renders.length}`:"History",Mm(e))}
      </div>
    </lc-popover>
  `};var Gc=({canUndo:e,canRedo:t,undoLabel:i,redoLabel:s})=>{let o=I;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${i}`:"Undo"} tooltipPosition="bottom" @click=${()=>o.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${s}`:"Redo"} tooltipPosition="bottom" @click=${()=>o.redo()}></lc-button>
  `},Em=e=>{let t=I,{template:i,saveLabel:s}=e;return a`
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
      ${Gc(e)}
    </header>
  `},Xc=e=>{let{project:t,slug:i,template:s,saveLabel:o,canUndo:n,canRedo:r,undoLabel:d,redoLabel:c,exporting:h,exportIndex:m,exportTotal:x,exportPct:g,exportPanel:k,on:A}=e;if(s)return Em({...e,template:s});let M=I,E=[{label:"Rename",icon:"pencil",onClick:()=>A.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>M.duplicateProject()},...F.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>M.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>M.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>M.deleteProject()}],p=h?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${m}/${x}${g?` \xB7 ${g}%`:""}</div>`:a`<div class="save-state" data-save-state>${o?a`<span class="save-dot ${o.startsWith("Saved")?"is-saved":""}"></span>${o}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>M.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||i} .onSave=${u=>M.commitRename(u)}></lc-editable>
      </div>
      ${p}
      <div class="flex-1 min-w-0"></div>
      ${Gc({canUndo:n,canRedo:r,undoLabel:d,redoLabel:c})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>M.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${u=>A.query("#pv-export-panel")?.toggle(u.currentTarget)}>Export</lc-button>
        ${Yc(k)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${u=>A.query("#pv-overflow-menu")?.toggle(u.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${E}></lc-dropdown>
      </div>
    </header>
  `};var Qc=({tool:e,browserCollapsed:t,selectionLabel:i})=>{let s=I;return a`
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
  `};var Jc=({meta:e,project:t,playing:i,loop:s,playheadMs:o,editingDuration:n,zoomLabel:r,safeGuide:d,on:c})=>{let h=I,m=(t?.kind||"video")==="video";return a`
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
          <span class="text-primary">${ci(o)}</span><span class="text-muted"> / </span>${n?a`
            <input type="number" min="1" step="0.1"
              class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
              .value=${(e.duration/1e3).toFixed(1)}
              @keydown=${x=>{x.key==="Enter"&&h.commitDuration(x.target.value),x.key==="Escape"&&(h.editingDuration=!1)}}
              @blur=${x=>h.commitDuration(x.target.value)} />
          `:a`
            <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
              @click=${()=>h.editingDuration=!0}>${ci(e.duration)}</span>
          `}
        </span>
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>h.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${t?.coverMs!=null?"is-on":""}"
          title=${t?.coverMs!=null?`Cover frame: ${ci(t.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>h.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      `:""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${()=>c.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${()=>c.zoomFit()}>
          <span class="zoom-label">${r}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>c.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${d?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{h.safeGuide=!d}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var Zc=({saving:e,dirty:t,savedAt:i,now:s=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!i)return"";let o=Math.max(0,s-i);return o<1e4?"Saved just now":o<6e4?`Saved ${Math.floor(o/1e3)} s ago`:o<36e5?`Saved ${Math.floor(o/6e4)} min ago`:o<864e5?`Saved ${Math.floor(o/36e5)} h ago`:"Saved earlier"};var ed=({getTimeline:e,getAssets:t,getPlayheadMs:i,getSelectedIds:s,getTool:o,getDrillInId:n,getCanvas:r,$requestUpdate:d})=>{let c=null,h=null,m=[],x=()=>h,g=()=>m,k=(v,b,S,z,$,P)=>{let R=S.width,j=S.height,L=[v.x,v.x+v.w/2,v.x+v.w],q=[v.y,v.y+v.h/2,v.y+v.h],U=[0,R/2,R],N=[0,j/2,j],B=i();for(let oe of b.layers||[]){if(!oe||$.has(oe.id)||oe.hidden||oe.type==="color-bg"||oe.type==="audio"||oe.type==="group"||B<(oe.start||0)||B>=(oe.start||0)+(oe.duration||0))continue;let Z=Be(oe,S,z,t());Z&&(U.push(Z.x,Z.x+Z.w/2,Z.x+Z.w),N.push(Z.y,Z.y+Z.h/2,Z.y+Z.h))}let K=(oe,Z)=>{let ke=null;for(let Bt of oe)for(let vt of Z){let yt=Math.abs(Bt-vt);yt<=P&&(!ke||yt<ke.d)&&(ke={d:yt,delta:vt-Bt,pos:vt})}return ke},H=K(L,U),Y=K(q,N),se=[];return H&&se.push({axis:"x",pos:H.pos}),Y&&se.push({axis:"y",pos:Y.pos}),{dx:H?H.delta:0,dy:Y?Y.delta:0,guides:se}},A=v=>{let b=I,S=e();if(o()!=="select"||!S)return;let z=r();if(!z)return;let $=z.getBoundingClientRect();if($.width===0||$.height===0)return;let P=S.meta,R={x:(v.clientX-$.left)*(P.width/$.width),y:(v.clientY-$.top)*(P.height/$.height)},j=z.getContext("2d"),L=i(),q=ri(S,j,t(),R,L),U=v.shiftKey||v.metaKey||v.ctrlKey,N=s(),B=U?null:N.find(K=>Oe(S,K)?.type==="group"&&M(S,K,R,j));if(B){E(v,B,q?.parentId===B?q.id:"");return}if(q){if(U){b.selectClip(q.id,"toggle");return}let K=q.parentId&&N.includes(q.parentId);if(q.parentId&&!K){b.selectClip(q.parentId),E(v,q.parentId,"");return}b.setDrillInId(""),b.selectClip(q.id),E(v,q.id,"");return}h={startX:R.x,startY:R.y,endX:R.x,endY:R.y,modKey:v.shiftKey||v.metaKey||v.ctrlKey},d()},M=(v,b,S,z)=>{let $=i(),P=(v.layers||[]).filter(j=>j.parentId===b&&!j.hidden&&$>=(j.start||0)&&$<(j.start||0)+(j.duration||0)),R=St(P,v.meta,z,t());return!!R&&S.x>=R.x&&S.x<=R.x+R.w&&S.y>=R.y&&S.y<=R.y+R.h},E=(v,b,S)=>{let z=I,$=e();if(o()!=="select"||!$)return;v.preventDefault(),v.stopPropagation();let P=$.layers||[],R=s().slice();R.includes(b)||(z.selectClip(b),R=[b]),R=z.expandedSelectionIds(R,P).filter(L=>!he(P,Oe($,L)));let j=R.map(L=>{let q=Oe($,L);return q?.box?{id:L,box:{...q.box}}:null}).filter(Boolean);!j.length&&!S||(z.beginUndoBatch("Move on canvas"),c={type:"body",startX:v.clientX,startY:v.clientY,snapshot:j,drillTo:S,moved:!1})};return{onCanvasDown:A,onBodyDown:(v,b)=>E(v,b,""),onHandleDown:(v,b,S)=>{let z=e();if(z&&he(z.layers||[],Oe(z,S))||!z)return;v.preventDefault(),v.stopPropagation();let $=Oe(z,S);if(!$)return;let R=r()?.getContext?.("2d"),j=Be($,z.meta,R,t());j&&(I.beginUndoBatch(b==="rotate"?"Rotate on canvas":"Resize on canvas"),c={type:b==="rotate"?"rotate":"scale",handle:b,clipId:S,startX:v.clientX,startY:v.clientY,centerX:j.x+j.w/2,centerY:j.y+j.h/2,origRotation:$.rotation||0,origScale:typeof $.scale=="number"?$.scale:1,origBox:{...$.box||{}},origFontSize:Number($.fontSize)||64,origDiag:Math.max(20,Math.hypot(j.w,j.h))})},onMove:v=>{let b=I,S=e();if(!S)return;let z=r();if(!z)return;let $=z.getBoundingClientRect();if($.width===0)return;let P=S.meta,R=P.width/$.width,j=P.height/$.height;if(h){h={...h,endX:(v.clientX-$.left)*R,endY:(v.clientY-$.top)*j},d();return}if(c){if(c.type==="body"){if(!c.moved&&Math.hypot(v.clientX-c.startX,v.clientY-c.startY)<3)return;c.moved=!0;let L=(v.clientX-c.startX)*R,q=(v.clientY-c.startY)*j,U=0,N=0;if(m=[],c.snapshot.length&&!v.altKey){let B=z.getContext("2d"),K=c.snapshot.flatMap(Y=>{let se=Oe(S,Y.id);if(!se?.box)return[];let oe=Y.box.x,Z=Y.box.y;return[{...se,box:{...Y.box,x:(oe??.5)+L/P.width,y:(Z??.5)+q/P.height}}]}),H=St(K,P,B,t());if(H){let Y=k(H,S,P,B,new Set(c.snapshot.map(se=>se.id)),6*R);U=Y.dx,N=Y.dy,m=Y.guides}}for(let B of c.snapshot){let K=B.box.x,H=B.box.y,Y=(K??.5)+(L+U)/P.width,se=(H??.5)+(q+N)/P.height;b.updateClip(B.id,{box:{...B.box,x:Y,y:se}})}d();return}if(c.type==="scale"){let L=(v.clientX-$.left)*R,q=(v.clientY-$.top)*j,U=Math.hypot(L-c.centerX,q-c.centerY)*2,N=Math.max(.05,U/c.origDiag),B=Oe(S,c.clipId);if(!B)return;if(B.type==="shape"){let K=c.origBox.w,H=c.origBox.h,Y=Math.max(10/P.width,(K??.2)*N),se=Math.max(10/P.height,(H??.2)*N);b.updateClip(B.id,{box:{...c.origBox,w:Y,h:se}})}else if(B.type==="image"||B.type==="video"){let K=Math.max(.1,c.origScale*N);b.updateClip(B.id,{scale:K})}else if(B.type==="text"||B.type==="captions"){let K=Math.max(8,Math.round(c.origFontSize*N));b.updateClip(B.id,{fontSize:K})}else{let K=Math.max(.1,c.origScale*N);b.updateClip(B.id,{scale:K})}d();return}if(c.type==="rotate"){let L=(v.clientX-$.left)*R,q=(v.clientY-$.top)*j,U=(c.startX-$.left)*R,N=(c.startY-$.top)*j,B=Math.atan2(N-c.centerY,U-c.centerX),K=Math.atan2(q-c.centerY,L-c.centerX),H=c.origRotation+(K-B)*180/Math.PI;v.shiftKey&&(H=Math.round(H/15)*15),H=H%360,H>180&&(H-=360),H<-180&&(H+=360),b.updateClip(c.clipId,{rotation:Math.round(H)}),d()}}},onUp:()=>{let v=I;if(c){let b=c.type==="body"&&!c.moved?c.drillTo:"";c=null,m=[],v.scheduleSave(),v.commitUndoBatch(),b&&(v.setDrillInId(b),v.selectClip(b)),d();return}if(h){let b=h;h=null;let S=Math.min(b.startX,b.endX),z=Math.min(b.startY,b.endY),$=Math.max(b.startX,b.endX),P=Math.max(b.startY,b.endY),R=$-S,j=P-z;if(R<4&&j<4){b.modKey||v.selectClip(""),d();return}let L=e(),U=r()?.getContext?.("2d"),N=L.meta,B=i(),K=[];for(let H of L.layers||[]){if(H.hidden||he(L.layers||[],H)||H.type==="color-bg"||H.type==="audio"||H.type==="group"||B<H.start||B>=H.start+H.duration)continue;let Y=Be(H,N,U,t());Y&&Y.x<$&&Y.x+Y.w>S&&Y.y<P&&Y.y+Y.h>z&&K.push(H.id)}v.selectClips(K,b.modKey?"append":"set"),d()}},cancel:()=>{c=null,h=null,m=[]},marqueeState:x,alignGuides:g}};var td=T({tag:"studio-project-view",mixins:[Ui("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:l.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:l.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),assetsReady:l.boolean({defaultValue:!1,sync:"studioDoc"}),assets:l.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:l.array({defaultValue:[],sync:"studioDoc"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),playing:l.boolean({defaultValue:!1,sync:"studioDoc"}),loop:l.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:l.string({defaultValue:"",sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),exporting:l.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:l.number({defaultValue:0,sync:"studioDoc"}),exportTotal:l.number({defaultValue:0,sync:"studioDoc"}),exportPct:l.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:l.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:l.number({defaultValue:0,sync:"studioDoc"}),renderProgress:l.object({defaultValue:null,sync:"studioDoc"}),renders:l.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:l.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:l.string({defaultValue:"project",sync:"studioDoc"}),renderFps:l.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:l.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:l.boolean({defaultValue:!1,sync:"studioDoc"}),modal:l.string({defaultValue:"",sync:"studioDoc"}),modalPayload:l.object({defaultValue:{},sync:"studioDoc"}),tool:l.string({defaultValue:"select",sync:"studioDoc"}),zoom:l.number({defaultValue:0,sync:"studioDoc"}),safeGuide:l.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:l.boolean({defaultValue:!1,sync:"studioDoc"}),saving:l.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:l.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),canUndo:l.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:l.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:l.string({defaultValue:"",sync:"studioDoc"}),redoLabel:l.string({defaultValue:"",sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),now:0,_clock:l.number({reactive:!1,defaultValue:0}),_canvasCtl:l.object({reactive:!1,defaultValue:null}),_io:l.object({reactive:!1,defaultValue:null})},async connected(){let e=I;this._canvasCtl=ed({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=s=>this._canvasCtl.onMove(s),i=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",i),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",i)]),this._io=new IntersectionObserver(s=>{s[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview())]),!!(await tt()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?Je(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let i=e.currentTarget.closest(".project-view-root");if(i===null)return;let s=`phone-${t}`,o=i.classList.contains(s);i.classList.toggle(s,!o)},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return I.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await I.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel()},_drawPreview(){let e=I;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),i=e.resolvedTimeline();!t||!i||(t.width=i.meta.width,t.height=i.meta.height,qn(t.getContext("2d"),i,e.playheadNow(),e.assets))},_onAssetDragOver(e){Zt(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=ei(e.dataTransfer);t&&(e.preventDefault(),I.dropAssets(t))},_onRecorded(e){return I.addRecording(e.detail||{})},_onImageExport(e){return I.exportImage(e.detail||{})},_onKey(e){let t=I,i=e.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let s=e.metaKey||e.ctrlKey;if(s&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(s&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!s&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let i=48,s=Math.max(0,e.clientWidth-i),o=Math.max(0,e.clientHeight-i);return s===0||o===0?1:Math.min(s/t.width,o/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,i){this._canvasCtl.onHandleDown(e,t,i)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=I,i=this.timeline,s=this.querySelector("canvas");if(!i||!s)return;let o=s.getBoundingClientRect();if(!o.width||!o.height)return;let n=i.meta,r={x:(e.clientX-o.left)*(n.width/o.width),y:(e.clientY-o.top)*(n.height/o.height)},d=ri(i,s.getContext("2d"),t.assets,r,t.playheadNow());d&&(e.preventDefault(),t.selectClip(d.id),We(d,{x:e.clientX,y:e.clientY},{onRename:async c=>{let h=await Q.prompt("Rename layer",{value:c.name||""});h!=null&&t.updateClip(c.id,{name:h.trim()||null})}}))},render(){let e=I;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:i}=t,s=lr(i.width,i.height),o=this.project?.kind||"video",n=o==="carousel",r=o==="image",d=r||n,c=this.zoom>0,h=c?`width:${i.width*this.zoom}px;height:${i.height*this.zoom}px;`:`aspect-ratio:${i.width}/${i.height};`;return a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${Xc({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:Zc({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:i,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:m=>this.querySelector(m)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${Qc({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?je(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${c?"is-zoomed":""}"
                @mousedown=${m=>this._onCanvasDown(m)}
                @contextmenu=${m=>this._onCanvasContextMenu(m)}
                @dragover=${m=>this._onAssetDragOver(m)}
                @drop=${m=>this._onAssetDrop(m)}>
                <div class="canvas-frame" style=${h}>
                  <canvas style="background:${i.background||"#000"};"></canvas>
                  ${Uc({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(m,x)=>this._onBodyDown(m,x),handleDown:(m,x,g)=>this._onHandleDown(m,x,g)}})}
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
              ${Jc({meta:i,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
            </div>
            <studio-inspector class="editor-inspector"></studio-inspector>
          </div>
          <div slot="secondary" class="editor-bottom">
            ${d?a`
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
    `}});V("lc-badge",qr);V("lc-container",Ur);V("lc-divider",Hr);V("lc-draggable",Wr);V("lc-droparea",Kr);V("lc-flex",Yr);V("lc-icon",ia);V("lc-card",sa);V("lc-color-picker",na);V("lc-dropdown",ca);V("lc-empty-state",pa);V("lc-join",ua);V("lc-label",ma);V("lc-form",Ta);V("lc-input",Ca);V("lc-list-row",Ma);V("lc-media-card",Ea);V("lc-modal",Ia);V("lc-number-input",Pa);V("lc-popover",Aa);V("lc-progress-bar",Ra);V("lc-segmented",Da);V("lc-sidebar-section",ja);V("lc-slider",za);V("lc-split-pane",Oa);V("lc-switch",Fa);V("lc-tabs",Va);V("lc-tag",Ba);V("lc-select",Na);V("lc-textarea",qa);V("lc-tile",Ua);V("lc-toolbar",Ha);V("lc-tooltip",Wa);V("lc-link",Ya);V("lc-button",Ga);V("lc-editable",Xa);V("lc-tree",Qa);V("lc-tree-item",Ja);V("studio-captions-panel",nl);V("studio-carousel-filmstrip",rl);V("studio-design-swap-modal",hl);V("studio-filter-strip",gl);V("studio-filter-stack",bl);V("studio-font-picker",vl);V("studio-image-export-modal",yl);V("studio-insert-browser",Al);V("studio-layer-panel",Ol);V("studio-projects-view",Vl);V("studio-props-editor",Ql);V("studio-save-snippet-modal",Jl);V("studio-screen-recorder",Zl);V("studio-snippet-fill-modal",ec);V("studio-template-fill-strip",tc);V("studio-inspector",yc);V("studio-template-swap-modal",xc);V("studio-templates-view",_c);V("studio-tl-filmstrip",Pc);V("studio-timeline-view",qc);V("studio-project-view",td);$a(e=>e==="lc-accordion"?import("./accordion-QKU6HPIU.js").then(t=>V("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-CNUXU6ZH.js").then(t=>V("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-FKIVEI3J.js").then(t=>V("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-DEP6WLMB.js").then(t=>V("lc-week-hours",t.default)):Promise.resolve());var id={"/":{name:"video-projects",title:"Video",view:"video-projects-page"},"/project/:slug":{name:"video-project",title:"Video",view:"video-project-page"},"/templates":{name:"video-templates",title:"Video",view:"video-templates-page"}};var Im=()=>{let e=document.getElementById("video-dialogs");return e===null&&(e=document.createElement("div"),e.id="video-dialogs",document.body.append(e)),e},sd=()=>{let e=ws.value,t=Im();if(e===null){t.replaceChildren();return}let i=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${i?"Confirm":"Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${i?"":'<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${i&&e.danger?"danger":"primary"}">${i?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let s=t.querySelector(".video-dialog-text");s!==null&&(s.textContent=e.text);let o=t.querySelector(".video-dialog-input");o!==null&&e.kind==="prompt"&&(o.value=e.value,o.placeholder=e.placeholder);let n=t.querySelector("lc-modal");n!==null&&(n.open=!0);let r=()=>{i?Q.settle(!0):Q.settle(o===null?e.value:o.value)},d=()=>Q.settle(i?!1:null);t.querySelector(".video-dialog-cancel")?.addEventListener("click",d),t.querySelector(".video-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",d),o!==null&&o.addEventListener("keydown",c=>{c.key==="Enter"&&r()}),o?.focus()},od=!1,nd=()=>{od||(od=!0,ws.subscribe(sd),sd())};nd();var Po=class extends te{render(){let t=fn.value,i=t?.name==="video-project",s=t?.name==="video-templates";return a`
      <main class="video-app ${i?"editing":"browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${()=>Ut("/")}>Video</button>
          <span class="video-spacer"></span>
          ${i?a`<button class="video-link" @click=${()=>this._pick()}>Pick media</button>`:""}
          <button class="video-link ${s?"on":""}" @click=${()=>Ut("/templates")}>Templates</button>
          <button class="video-link ${Pm(t)?"on":""}" @click=${()=>Ut("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
      </main>
    `}async _pick(){let t=await Fr();if(t.length===0){Q.message("No media picked.",{kind:"info"});return}for(let i of t)await I.insertItem({id:`asset:${i.uri}`,kind:"asset",label:i.name,icon:"image",category:i.kind,asset:{uri:i.uri,kind:i.kind,ext:i.ext}})}};function Pm(e){return e?.name==="video-projects"}te.register("app-root",Po);var Ao=class extends te.props({slug:l.string({defaultValue:""})}){render(){return a`<div class="video-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};te.register("video-project-page",Ao);var Ro=class extends te{render(){return a`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`}};te.register("video-projects-page",Ro);var Do=class extends te{render(){return a`<div class="video-page"><studio-templates-view></studio-templates-view></div>`}};te.register("video-templates-page",Do);var Am={app:Br,models:[],seeds:[],controllers:[{name:"studio",controller:F},{name:"studioDoc",controller:I}],routes:id,views:["app-root","dialogs","project-page","projects-page","templates-page"]},rd=Am;var Rm=(e,t,i,s)=>import("./indexeddb-GSOPJFP3.js").then(async o=>{vn("indexeddb")||gn("indexeddb",o.default);let n=bn("indexeddb",{name:e,appStore:t,version:1,models:i,isDefaultAdapter:s});return await n.init(),n}),ss=class extends $n{name="indexeddb";open(t,i,s,o,n){return Rm(s.length>0?s:n?t.name:t.name+":"+i,i,o,n)}};var jo="MODEL:GET",zo="MODEL:QUERY",Oo="MODEL:COUNT",Lo="MODEL:EXISTS",Fo="MODEL:FACETS",Vo="MODEL:ADD",Bo="MODEL:ADD_MANY",No="MODEL:EDIT",qo="MODEL:REMOVE",Uo="MODEL:REMOVE_MANY";var Dm="abcdefghijklmnopqrstuvwxyz0123456789",ad=()=>{let e="";for(let t=0;t<15;t++)e+=Dm[Math.floor(Math.random()*36)];return e},ld=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},jm=ld,cd=ad,Ho=(e={})=>{jm=e.request??ld,cd=e.makeId??ad};var Wo=()=>cd();var me=e=>{let t={};for(let[i,s]of e)t[i]=s;return t},os=(e,t)=>{let i=new Map;return Yt(e,(s,o)=>{o.relationship&&i.set(s,o)}),i.size===0?t:me(Object.entries(t).flatMap(([s,o])=>{let n=i.get(s);return n===void 0?[[s,o]]:n.belongs?o===void 0?[[s,o]]:[[s,n.relationship==="belongs_many"&&Array.isArray(o)?o.map(De):De(o)]]:[]}))},zm=(e,t)=>{let i=[];return Yt(e,(s,o)=>{if(t[s]!==void 0||o.defaultValue===void 0||o.relationship&&!o.belongs)return;let n=o.defaultValue;i.push([s,typeof n=="function"?n():n&&typeof n=="object"?structuredClone(n):n])}),i.length===0?t:me([...Object.entries(t),...i])},dd=(e,t)=>{let i=new Set;return Yt(e,(s,o)=>{o.immutable&&s!=="id"&&i.add(s)}),i.size===0?t:me(Object.entries(t).filter(([s])=>!i.has(s)))},Om=e=>(e?Kt(e,"id"):void 0)?.$type==="number",pd=(e,t,i=null)=>t.id!==void 0&&t.id!==null?t:i!==null?me([...Object.entries(t),["id",i()]]):Om(e)?t:me([...Object.entries(t),["id",Wo()]]),ud=(e,t,i)=>{let s=t in e?e[t]:void 0,o=zm(s,os(s,i)),{valid:n,errors:r}=Xt(e,t,o,{operation:"add"});if(!n)throw new Gt(t,r);return o},md=(e,t,i,s,o)=>{let n=t in e?e[t]:void 0,r=os(n,me([...Object.entries(i),...Object.entries(s),["id",o]])),{valid:d,errors:c}=Xt(e,t,r,{operation:"edit"});if(!d)throw new Gt(t,c);return r};var hd=null;var Lm=e=>typeof e=="string"&&e.startsWith("data:"),Fm=e=>{let[t="",i=""]=e.split(","),s=t.match(/:(.*?);/)?.[1]||"application/octet-stream",o=atob(i),n=new Uint8Array(o.length);for(let r=0;r<o.length;r++)n[r]=o.charCodeAt(r);return new Blob([n],{type:s})},fd=async(e,t,i)=>{let s=Lm(t)?Fm(t):t;return s instanceof Blob?(await e.upload(s,i)).url:t},Vm=(e,t,i)=>new Promise((s,o)=>{let n=[...t],r=t.length;r===0&&s(n),t.forEach((d,c)=>{fd(e,d,i).then(h=>{n[c]=h,r-=1,r===0&&s(n)},o)})}),Ko=async(e,t,i)=>{if(!hd||!e)return i;let s=hd,o=[];for(let n of Object.keys(e)){if(n.startsWith("$"))continue;let r=Kt(e,n).fieldType,d=i[n];r==="file"?o.push([n,await fd(s,d,{field:n,model:t})]):r==="files"&&Array.isArray(d)&&o.push([n,await Vm(s,d,{field:n,model:t})])}return me([...Object.entries(i),...o])};async function Yo(e,t,i,s,o){if(o.length===0)return s;let n=Se(t,i);if(!n)return Re.emit({type:"model_not_found",model:i}),s;let r=[];for(let d of o){let c=vs(n,d);if(!c){Re.emit({type:"relationship_not_found",model:i,relationship:d});continue}if(!c.relationship){Re.emit({type:"not_a_relationship",model:i,field:d});continue}try{r.push([d,await Nm(e,t,i,s,d,c)])}catch(h){Wt.emit({type:"relationship_load_failed",model:i,relationship:d,error:h}),r.push([d,c.many?[]:null])}}return me([...Object.entries(s),...r])}async function gd(e,t,i,s,o){if(!o||o.length===0||!s||s.length===0)return s;let n=Se(t,i);if(!n)return s;let r=[],d=[];for(let h of o){let m=vs(n,h);m?.polymorphic&&m?.relationship==="belongs"?r.push(h):d.push(h)}let c=s.map(h=>me(Object.entries(h)));if(d.length>0){let h=[];for(let m of c)h.push(Yo(e,t,i,m,d));c=await Promise.all(h)}for(let h of r){let m=`${h}Type`,x=[];for(let k=0;k<c.length;k++)x.push(null);let g=new Map;for(let k=0;k<c.length;k++){let A=c[k],M=A[m],E=De(A[h]);if(!M||!E||!Se(t,M))continue;let p=g.get(M);p===void 0&&(p=new Map,g.set(M,p));let u=String(E),f=p.get(u);f===void 0?p.set(u,[k]):f.push(k)}await Promise.all([...g.entries()].map(async([k,A])=>{let M=await e.getAll(k,{where:{id:{in:[...A.keys()]}}});for(let E of M)for(let p of A.get(String(E.id))??[])x[p]=E})),c=c.map((k,A)=>{let M=[h,x[A]];return me([...Object.entries(k),M])})}return c}async function Nm(e,t,i,s,o,n){let{relationship:r,targetModel:d,many:c,polymorphic:h}=n;if(r==="belongs"&&h){let g=De(s[o]);if(!g)return null;let k=`${o}Type`,A=s[k];return A?Se(t,A)?e.get(A,g):(Re.emit({type:"polymorphic_model_not_found",model:i,field:o,targetModel:A}),null):(Re.emit({type:"polymorphic_type_missing",model:i,field:o,typeField:k}),null)}let m=d;if(r==="belongs"){let g=De(s[o]);return g?e.get(m,g):null}if(r==="belongs_many"){let g=s[o];return!Array.isArray(g)||g.length===0?[]:e.getAll(m,{where:{id:{in:g.map(De)}}})}return r==="many"?e.getAll(m,{where:ys(i,s,n)}):r==="one"?(await e.getAll(m,{where:ys(i,s,n),limit:1}))[0]??null:(Re.emit({type:"unknown_relationship_type",relationship:n.relationship}),c?[]:null)}var ns=e=>e===void 0?{}:e,rs=e=>e,bd=e=>({[jo]:async({model:t,id:i,opts:s})=>{let o=ns(s);return await e().get(t,i??o.where??null,o)},[zo]:async({model:t,opts:i})=>await e().query(t,ns(i)),[Oo]:async({model:t,opts:i})=>await e().count(t,ns(i)),[Lo]:async({model:t,where:i})=>await e().exists(t,i),[Fo]:async({model:t,fields:i,opts:s})=>await e().facets(t,i,ns(s)),[Vo]:async({model:t,row:i,opts:s})=>await e().add(t,i,rs(s)),[Bo]:async({model:t,rows:i,opts:s})=>await e().addMany(t,i,rs(s)),[No]:async({model:t,id:i,patch:s,opts:o})=>await e().edit(t,i,s,rs(o)),[qo]:async({model:t,id:i,opts:s})=>await e().remove(t,i,rs(s)),[Uo]:async({model:t,where:i})=>await e().removeAll(t,i)}),Go=e=>{let t=bd(()=>e);return(i,s,o={})=>t[i]({model:s,...o})};var qm=e=>typeof e=="string"||typeof e=="number",vd=e=>Object.fromEntries(Object.entries(e)),Xo=(e,t,i,s)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(i,s)},yd=(e,t)=>{let i=e instanceof Error?e:new Error(String(e));return Reflect.set(i,"index",t),i},xd=(e,t)=>Object.fromEntries(Object.entries(e).filter(([i])=>i!==t)),as=e=>e===void 0?{}:e,ls=e=>e===void 0?{}:e,Um=(...e)=>me(e.flatMap(t=>Object.entries(t)));function wd({models:e,databases:t={},defaultAdapter:i="indexeddb",changed:s=o=>Ht.emit(o)}){let o=s??(()=>{}),n=new Map,r=new Map,d=()=>{r.clear();for(let[f,y]of Object.entries(e)){if(f.startsWith("$"))continue;let w=y.$extension?`ext:${y.$extension}`:y.$store||i,v=Se(t,w);v||console.warn(`[store] no "${w}" database for model "${f}"; using "${i}"`),n.set(f,v?w:i)}},c=f=>{let y=n.get(f),w=y?Se(t,y):void 0;if(!w)throw new Error(`Model "${f}" is not mapped to any database. Registered models: ${[...n.keys()].join(", ")}`);return w},h=f=>{let y=x(f)?.$shadow;return y?Se(t,y)??null:null},m=f=>{let y=r.get(f);if(y)return y;let w=x(f),v=c(f);for(let b of yn(w))v=b(v,{model:f,schema:w,store:u,shadow:h(f),changed:o});return r.set(f,v),v},x=f=>Se(e,f),g=(f,y)=>x(f)?.$hooks?.[y],k=(f,y,w)=>{o({model:f,action:y,row:w})},A=(f,y,w={})=>({model:f,store:u,operation:y,...w}),M=async(f,y,w,v)=>{let b=g(f,y);if(!b)return w;let S=await Xo(y,b,w,v);return S??w},E=async(f,y,w,v)=>{let b=g(f,y);b&&await Xo(y,b,w,v)},p=async(f,y,w)=>{let v=x(f),b=await M(f,"beforeAdd",vd(y),A(f,"add",{importing:!!w.importing})),S=m(f),z=S.nextId,$=pd(v,b,typeof z=="function"?()=>z.call(S,f,b):null);return Ko(v,f,ud(e,f,$))},u={models:e,databases:t,defaultAdapter:i,adapterFor:m,baseAdapterFor:c,shadowFor:h,addDatabase(f,y){t[f]=y,d()},addModels(f){for(let y of Object.keys(f))y in e||(e[y]=f[y]);d()},supportsOperator(f,y){let w=m(f),v=w.supportsOperator;return typeof v=="function"?v.call(w,y):!1},async get(f,y,w){let v=w===void 0?{}:w,b=m(f),S=null,z=v.locale?{locale:v.locale}:{};if(qm(y))S=await b.get(f,y,z);else if(y&&typeof y=="object"){let P={where:y,order:v.order,limit:1,total:!1};v.locale&&(P.locale=v.locale);let{rows:R}=await b.query(f,P),j=R[0]??null;S=j;let L=x(f)?.$heavy??[];j&&L.some(q=>!(q in j))&&(S=await b.get(f,j.id,z)??j)}if(!S)return null;let $=v.includes??[];return $.length&&(S=await Yo(u,e,f,S,$)),v.fields?.length?wn([S],[...v.fields,...$])[0]:S},async query(f,y){let w=as(y);xn(w);let{includes:v}=w,b=xd(w,"includes"),{rows:S,total:z}=await m(f).query(f,b);return{rows:v?.length?await gd(u,e,f,S,v):S,total:z}},async getAll(f,y){let w=vd(as(y));return w.total=!1,(await u.query(f,w)).rows},async count(f,y){let w=as(y);return w.locale===void 0?m(f).count(f,w.where):m(f).count(f,w.where,{locale:w.locale})},async exists(f,y){let w=m(f),v=w.exists;return typeof v=="function"?v.call(w,f,y):await w.count(f,y)>0},async facets(f,y,w){let v=m(f),b=v.facets;return typeof b=="function"?b.call(v,f,y,as(w)):{}},async add(f,y,w){let v=ls(w),b=await p(f,y,v),S=await m(f).insert(f,b,v);return k(f,"add",S),await E(f,"afterAdd",S,A(f,"add",{importing:!!v.importing})),S},async addMany(f,y,w){let v=ls(w),b=m(f),S=[];for(let[R,j]of y.entries())try{S.push(await p(f,j,v))}catch(L){throw yd(L,R)}let z=[],$=b.insertMany;if(typeof $=="function")z=await $.call(b,f,S,v);else for(let[R,j]of S.entries())try{z.push(await b.insert(f,j,v))}catch(L){throw yd(L,R)}let P=A(f,"add",{importing:!!v.importing});for(let R of z)k(f,"add",R);for(let R of z)await E(f,"afterAdd",R,P);return z},async edit(f,y,w,v){let b=ls(v),S=x(f),z=m(f),$=A(f,"edit",{id:y}),P=await M(f,"beforeEdit",Um(os(S,dd(S,w)),{id:y}),$),R=await z.get(f,y);if(!R)throw new Error(`Record ${y} not found in model "${f}"`);let j=await Ko(S,f,md(e,f,R,P,y)),L=xd(P,"id"),q;b.importing!==void 0?q=b.direct!==void 0?{importing:b.importing,direct:b.direct,patch:L}:{importing:b.importing,patch:L}:q=b.direct!==void 0?{direct:b.direct,patch:L}:{patch:L};let U=await z.update(f,j,q);return k(f,"edit",U),await E(f,"afterEdit",U,$),U},async remove(f,y,w){let v=ls(w),b=m(f),S=A(f,"remove",{id:y}),z=g(f,"beforeRemove"),$=z||g(f,"afterRemove")?await b.get(f,y):null;return z&&await Xo("beforeRemove",z,$,S)===!1?!1:(await b.delete(f,y,v),k(f,"remove",$??{id:y}),await E(f,"afterRemove",$,S),!0)},async removeAll(f,y){let w=await u.getAll(f,{where:y,fields:["id"]}),v=0;for(let b of w)await u.remove(f,b.id)&&(v+=1);return v},async truncate(f){let y=m(f),w=y.truncate;typeof w=="function"&&await w.call(y,f)},async runAfterAdd(f,y){await E(f,"afterAdd",y,A(f,"add"))},async exportData(){let f={};for(let y of n.keys())f[y]=(await c(y).query(y,{})).rows;return f},async importData(f){for(let[y,w]of Object.entries(f)){if(!n.has(y)){console.warn(`[store] import skips "${y}": no such model`);continue}Array.isArray(w)&&w.length&&await u.addMany(y,w,{importing:!0})}},async close(){for(let f of Object.values(t))await f.close()}};return d(),u}var $d=async(e,t,i=!1)=>{let s=kn(e),o={};for(let r of _n(e,t,i))o[r.store]=await r.type.open(e.app,r.store,r.at,s,r.store==="main");let n=wd({models:s,databases:o,defaultAdapter:"main"});return Ho({request:Go(n)}),n};var cs=class{open(t,i,s){return $d(t,i,s)}};var kd=(e,t)=>{let i=[],s=0,o=0;for(let n=0;n<e.length;n++){let r=e[n];r==="["||r==="("?s++:r==="]"||r===")"?s--:r===t&&s===0&&(i.push(e.slice(o,n)),o=n+1)}return i.push(e.slice(o)),i},Qo=e=>{if(typeof e!="string"||!e)return null;let t=kd(e,":"),i=[];for(let m of t){let x=i[i.length-1];x!==void 0&&x.includes("[")&&!Hm(x)?i[i.length-1]=`${x}:${m}`:i.push(m)}let s=i.pop(),o=i;if(s===void 0||s==="")return null;let n=!1;s.startsWith("!")?(n=!0,s=s.slice(1)):s.endsWith("!")&&(n=!0,s=s.slice(0,-1));let r=!1;s.startsWith("-")&&s.length>1&&!s.startsWith("-[")&&(r=!0,s=s.slice(1));let d=s,c=null,h=kd(s,"/");if(h.length>1){let m=h[h.length-1];(/^\d+(?:\.\d+)?$/.test(m)||/^\[.*\]$/.test(m))&&(c=m.startsWith("[")?m.slice(1,-1):m,d=h.slice(0,-1).join("/"))}return{raw:e,variants:o,important:n,negative:r,base:s,stem:d,modifier:c}},Hm=e=>{let t=0;for(let i of e)i==="["?t++:i==="]"&&t--;return t<=0},ft=e=>{let t="",i=0;for(let s=0;s<e.length;s++){let o=e[s];e.slice(s,s+4).toLowerCase()==="url("&&i++,i>0&&o===")"&&i--,o==="\\"&&e[s+1]==="_"?(t+="_",s++):o==="_"&&i===0?t+=" ":t+=o}return Wm(t)},Wm=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,X=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let i=/^([a-z-]+):(.+)$/.exec(t);return i&&!i[1].startsWith("--")&&Km.has(i[1])?{type:i[1],value:ft(i[2])}:{type:null,value:ft(t)}},Km=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var Td=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,Ym=new Set(["transparent","currentColor","inherit"]),Gm=e=>Td.test(e)||Ym.has(e),Xm=e=>Td.test(e),gt=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Qm=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Jm=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let i=Number(t[1])/Number(t[2])*100;return`${Number(i.toFixed(6))}%`};function Ie(e,t={},i={}){let{keywords:s={},fractions:o=!0,arbitraryTypes:n=["length","size","percentage"]}=i;if(s[e]!==void 0)return s[e];if(t[e]!==void 0)return t[e];let r=Qm(e);if(r!==null)return r;if(o){let c=Jm(e);if(c!==null)return c}let d=X(e);return d&&(d.type===null||n.includes(d.type))?d.type===null&&Xm(d.value)&&!d.value.startsWith("var(")?null:d.value:null}var Lt=(e,t,i)=>{let s=t===void 0?{}:t;if(s[e]!==void 0)return s[e];let o=X(e);return o?i!==null?i(o.value,o.type):o.value:null},_d=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},Sd=(e,t)=>{if(e[t]!==void 0)return _d(e[t]);let i=t.split("-");for(let s=i.length-1;s>0;s--){let o=i.slice(0,s).join("-"),n=i.slice(s).join("-"),r=e[o];if(r&&typeof r=="object"&&r[n]!==void 0)return _d(r[n])}return null},Jo=(e,t)=>{if(t==null)return e;let i=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${i}, transparent)`},ds=(e,t,i,s={})=>{let o=Sd(s,e),n=o!==null?o:Sd(i,e);if(n!==null)return Jo(n,t);let r=X(e);return r&&(r.type==="color"||r.type===null&&Gm(r.value))?Jo(r.value,t):null},bt=(e,t={})=>{let i=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let o=Number(e);if(o<=i*2)return String(o/100)}let s=X(e);return s&&(s.type===null||s.type==="number"||s.type==="percentage")?s.value:null};function ye(e,t={}){let i=t.keywords===void 0?{}:t.keywords;if(i[e]!==void 0)return i[e];if(/^\d+$/.test(e))return e;let s=X(e);return s&&(s.type===null||s.type==="number")?s.value:null}var Ce=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Zm={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},eh=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),ps=e=>Array.isArray(e)?e.join(","):e,Ye=(e,t)=>{let i=ps(t);return e.map(s=>`${s}:${i}`)},Ge=" > :not([hidden]) ~ :not([hidden])",th={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},ih={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},Zo=class{constructor(t,i){this.prefix=t,this.fn=i,this.order=0}},_=(e,t)=>new Zo(e,t),Cd=e=>{let t=(p,u)=>f=>{if(f.negative&&!u.negative)return null;let y=Ie(f.restBase,e.spacing,u);return y===null?null:Ye(p,f.negative?Ce(y):y)},i=(p,u)=>f=>{if(f.negative)return null;let y=ds(f.restStem,f.modifier,e.colors,u);return y===null?null:Ye(p,y)},s=(p,u,f,y)=>w=>{if(w.negative&&!f.negative)return null;let v=w.restBase===""?"DEFAULT":w.restBase,b=Lt(v,u,y);return b===null?null:w.negative?typeof b=="string"?Ye(p,Ce(b)):null:Ye(p,b)},o=(p,u,f)=>[_(p,t([u],f)),_(`${p}x`,t([`${u}-left`,`${u}-right`],f)),_(`${p}y`,t([`${u}-top`,`${u}-bottom`],f)),_(`${p}t`,t([`${u}-top`],f)),_(`${p}r`,t([`${u}-right`],f)),_(`${p}b`,t([`${u}-bottom`],f)),_(`${p}l`,t([`${u}-left`],f))],n=p=>u=>{if(u.negative)return null;if(u.restBase==="")return Ye(p,"1px");if(/^\d+(?:\.\d+)?$/.test(u.restBase))return Ye(p,`${u.restBase}px`);let f=X(u.restBase);return f&&(f.type==="length"||f.type==="line-width"||f.type===null&&gt(f.value))?Ye(p,f.value):null},r=(p,u,f)=>y=>{if(y.negative)return null;let w=f?bt(y.restBase):ye(y.restBase);return w===null?null:[`${p}:${u}(${w})`]},d=(p,u)=>f=>{let y=null;if(/^\d+(?:\.\d+)?$/.test(f.restBase))y=`${f.restBase}deg`;else{let w=X(f.restBase);w&&(w.type===null||w.type==="angle")&&(y=w.value)}return y===null?null:(f.negative&&(y=Ce(y)),u?[`${p}:${u}(${y})`]:[`${p}:${y}`])},c=p=>{let u=e.fontSize[p.restStem];if(u!==void 0){let y=Array.isArray(u)?u[0]:u,w=Array.isArray(u)?u[1]??null:null,b=(p.modifier!==null?Ie(p.modifier,e.spacing):null)??w;return b?[`font-size:${y}`,`line-height:${b}`]:[`font-size:${y}`]}let f=X(p.restBase);return f&&(f.type==="length"||f.type==="absolute-size"||f.type==="relative-size"||f.type===null&&gt(f.value))?[`font-size:${f.value}`]:null},h=p=>u=>{if(u.negative)return null;let f=ds(u.restStem,u.modifier,e.colors);return f===null?null:p==="from"?[`--tw-gradient-from:${f}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:p==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${f}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${f}`]},m=[_("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),_("z",p=>{let u=ye(p.restBase,{keywords:{auto:"auto",...e.zIndex}});return u===null?null:[`z-index:${p.negative?Ce(u):u}`]}),_("order",p=>{let u=ye(p.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return u===null?null:[`order:${p.negative?Ce(u):u}`]}),_("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),_("flex",p=>{let u=X(p.restBase);return u?[`flex:${u.value}`]:null}),_("grow",p=>{let u=ye(p.restBase);return u===null?null:[`flex-grow:${u}`]}),_("shrink",p=>{let u=ye(p.restBase);return u===null?null:[`flex-shrink:${u}`]}),_("grid-cols",p=>{if(p.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(p.restBase))return[`grid-template-columns:repeat(${p.restBase}, minmax(0, 1fr))`];let u=X(p.restBase);return u?[`grid-template-columns:${u.value}`]:null}),_("grid-rows",p=>{if(p.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(p.restBase))return[`grid-template-rows:repeat(${p.restBase}, minmax(0, 1fr))`];let u=X(p.restBase);return u?[`grid-template-rows:${u.value}`]:null}),_("col-span",p=>p.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(p.restBase)?[`grid-column:span ${p.restBase} / span ${p.restBase}`]:null),_("col-start",p=>{let u=ye(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-column-start:${u}`]}),_("col-end",p=>{let u=ye(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-column-end:${u}`]}),_("col",p=>{if(p.restBase==="auto")return["grid-column:auto"];let u=X(p.restBase);return u?[`grid-column:${u.value}`]:null}),_("row-span",p=>p.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(p.restBase)?[`grid-row:span ${p.restBase} / span ${p.restBase}`]:null),_("row-start",p=>{let u=ye(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-row-start:${u}`]}),_("row-end",p=>{let u=ye(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`grid-row-end:${u}`]}),_("row",p=>{if(p.restBase==="auto")return["grid-row:auto"];let u=X(p.restBase);return u?[`grid-row:${u.value}`]:null}),_("gap",t(["gap"],{})),_("gap-x",t(["column-gap"],{})),_("gap-y",t(["row-gap"],{})),_("space-x",p=>{let u=Ie(p.restBase,e.spacing);return u===null?null:{decls:[`margin-left:${p.negative?Ce(u):u}`],childSelector:Ge,keyframes:null}}),_("space-y",p=>{let u=Ie(p.restBase,e.spacing);return u===null?null:{decls:[`margin-top:${p.negative?Ce(u):u}`],childSelector:Ge,keyframes:null}}),_("divide-x",p=>p.restBase===""?{decls:["border-left-width:1px"],childSelector:Ge,keyframes:null}:/^\d+$/.test(p.restBase)?{decls:[`border-left-width:${p.restBase}px`],childSelector:Ge,keyframes:null}:null),_("divide-y",p=>p.restBase===""?{decls:["border-top-width:1px"],childSelector:Ge,keyframes:null}:/^\d+$/.test(p.restBase)?{decls:[`border-top-width:${p.restBase}px`],childSelector:Ge,keyframes:null}:null),_("divide",p=>{let u=ds(p.restStem,p.modifier,e.colors,e.borderColor);return u===null?null:{decls:[`border-color:${u}`],childSelector:Ge,keyframes:null}}),_("columns",p=>{let u=ye(p.restBase,{keywords:{auto:"auto"}});return u===null?null:[`columns:${u}`]})],x=[];for(let p of m)x.push(p);for(let p of o("p","padding",{}))x.push(p);for(let p of o("m","margin",{negative:!0,keywords:{auto:"auto"}}))x.push(p);let g=[_("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),_("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),_("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),_("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("max-w",p=>{if(p.negative)return null;let u=/^screen-(.+)$/.exec(p.restBase);if(u&&e.screens[u[1]])return[`max-width:${e.screens[u[1]]}`];let f=e.maxWidth[p.restBase];if(f!==void 0)return[`max-width:${f}`];let y=Ie(p.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return y===null?null:[`max-width:${y}`]}),_("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),_("text",c),_("text",i(["color"],e.textColor)),_("font",s(["font-weight"],e.fontWeight,{},(p,u)=>u==="number"||u===null&&/^\d+$/.test(p)?p:null)),_("font",s(["font-family"],e.fontFamily,{},(p,u)=>u==="family-name"||u==="generic-name"||u===null?p:null)),_("leading",p=>{let u=e.lineHeight[p.restBase];if(u!==void 0)return[`line-height:${u}`];let f=Ie(p.restBase,e.spacing,{fractions:!1});return f===null?null:[`line-height:${f}`]}),_("tracking",s(["letter-spacing"],e.letterSpacing,{negative:!0},null)),_("line-clamp",p=>{let u=ye(p.restBase);return u===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${u}`]}),_("indent",t(["text-indent"],{negative:!0})),_("decoration",i(["text-decoration-color"],{})),_("decoration",p=>{if(p.restBase==="auto")return["text-decoration-thickness:auto"];if(p.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(p.restBase))return[`text-decoration-thickness:${p.restBase}px`];let u=X(p.restBase);return u&&(u.type==="length"||u.type===null&&gt(u.value))?[`text-decoration-thickness:${u.value}`]:null}),_("underline-offset",p=>{if(/^\d+$/.test(p.restBase))return[`text-underline-offset:${p.restBase}px`];let u=X(p.restBase);return u?[`text-underline-offset:${u.value}`]:null}),_("bg",i(["background-color"],e.backgroundColor)),_("bg",p=>{let u=X(p.restBase);return u?u.type==="url"||u.type==="image"||/^url\(/.test(u.value)?[`background-image:${u.value}`]:u.type==="length"||u.type==="size"?[`background-size:${u.value}`]:u.type==="position"?[`background-position:${u.value}`]:null:null}),_("from",h("from")),_("via",h("via")),_("to",h("to")),_("border",n(["border-width"])),_("border",i(["border-color"],e.borderColor)),_("border-x",n(["border-left-width","border-right-width"])),_("border-x",i(["border-left-color","border-right-color"],e.borderColor)),_("border-y",n(["border-top-width","border-bottom-width"])),_("border-y",i(["border-top-color","border-bottom-color"],e.borderColor)),_("border-t",n(["border-top-width"])),_("border-t",i(["border-top-color"],e.borderColor)),_("border-r",n(["border-right-width"])),_("border-r",i(["border-right-color"],e.borderColor)),_("border-b",n(["border-bottom-width"])),_("border-b",i(["border-bottom-color"],e.borderColor)),_("border-l",n(["border-left-width"])),_("border-l",i(["border-left-color"],e.borderColor)),_("border-spacing",t(["border-spacing"],{})),_("rounded",s(["border-radius"],e.borderRadius,{},null)),_("rounded-t",s(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),_("rounded-r",s(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),_("rounded-b",s(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),_("rounded-l",s(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),_("rounded-tl",s(["border-top-left-radius"],e.borderRadius,{},null)),_("rounded-tr",s(["border-top-right-radius"],e.borderRadius,{},null)),_("rounded-br",s(["border-bottom-right-radius"],e.borderRadius,{},null)),_("rounded-bl",s(["border-bottom-left-radius"],e.borderRadius,{},null)),_("outline",p=>{if(/^\d+$/.test(p.restBase))return[`outline-width:${p.restBase}px`];let u=X(p.restBase);return u&&(u.type==="length"||u.type===null&&gt(u.value))?[`outline-width:${u.value}`]:null}),_("outline",i(["outline-color"],{})),_("outline-offset",p=>{let u=null;if(/^\d+$/.test(p.restBase))u=`${p.restBase}px`;else{let f=X(p.restBase);f&&(u=f.value)}return u===null?null:[`outline-offset:${p.negative?Ce(u):u}`]}),_("shadow",s(["box-shadow"],e.boxShadow,{},(p,u)=>u===null||u==="shadow"?p:null)),_("ring",p=>{let u=null;return p.restBase===""?u="3px":/^\d+$/.test(p.restBase)&&(u=`${p.restBase}px`),u===null?null:[`box-shadow:0 0 0 ${u} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),_("ring",i(["--tw-ring-color"],{})),_("opacity",p=>{let u=bt(p.restBase);return u===null?null:[`opacity:${u}`]}),_("blur",p=>{let u=Lt(p.restBase===""?"DEFAULT":p.restBase,e.blur,null);return u===null?null:[`filter:blur(${ps(u)})`]}),_("brightness",r("filter","brightness",!0)),_("contrast",r("filter","contrast",!0)),_("saturate",r("filter","saturate",!0)),_("hue-rotate",d("filter","hue-rotate")),_("drop-shadow",p=>{let u=Lt(p.restBase===""?"DEFAULT":p.restBase,e.dropShadow,null);return u===null?null:[`filter:drop-shadow(${ps(u)})`]}),_("backdrop-blur",p=>{let u=Lt(p.restBase===""?"DEFAULT":p.restBase,e.blur,null);return u===null?null:[`backdrop-filter:blur(${ps(u)})`]}),_("backdrop-brightness",r("backdrop-filter","brightness",!0)),_("backdrop-contrast",r("backdrop-filter","contrast",!0)),_("backdrop-saturate",r("backdrop-filter","saturate",!0)),_("backdrop-opacity",r("backdrop-filter","opacity",!0)),_("transition",p=>{let u=ih[p.restBase===""?"DEFAULT":p.restBase];if(u===void 0){let f=X(p.restBase);return f?[`transition-property:${f.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${u}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),_("duration",p=>{if(/^\d+$/.test(p.restBase))return[`transition-duration:${p.restBase}ms`];let u=X(p.restBase);return u?[`transition-duration:${u.value}`]:null}),_("delay",p=>{if(/^\d+$/.test(p.restBase))return[`transition-delay:${p.restBase}ms`];let u=X(p.restBase);return u?[`transition-delay:${u.value}`]:null}),_("ease",s(["transition-timing-function"],e.transitionTimingFunction,{},null)),_("animate",p=>{if(p.restBase==="none")return["animation:none"];let u=th[p.restBase];if(u)return{decls:[`animation:${u[0]}`],childSelector:null,keyframes:u[1]};let f=X(p.restBase);return f?[`animation:${f.value}`]:null}),_("translate-x",p=>{let u=Ie(p.restBase,e.spacing,{keywords:{full:"100%"}});return u===null?null:[`--tw-translate-x:${p.negative?Ce(u):u}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),_("translate-y",p=>{let u=Ie(p.restBase,e.spacing,{keywords:{full:"100%"}});return u===null?null:[`--tw-translate-y:${p.negative?Ce(u):u}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),_("rotate",d("rotate",null)),_("scale",p=>{let u=bt(p.restBase);return u===null?null:[`scale:${u}`]}),_("scale-x",p=>{let u=bt(p.restBase);return u===null?null:[`scale:${u} 1`]}),_("scale-y",p=>{let u=bt(p.restBase);return u===null?null:[`scale:1 ${u}`]}),_("skew-x",d("transform","skewX")),_("skew-y",d("transform","skewY")),_("cursor",p=>{if(eh.has(p.restBase))return[`cursor:${p.restBase}`];let u=X(p.restBase);return u?[`cursor:${u.value}`]:null}),_("will-change",p=>{let u=X(p.restBase);return u?[`will-change:${u.value}`]:null}),_("caret",i(["caret-color"],{})),_("accent",i(["accent-color"],{})),_("placeholder",i(["color"],{})),_("fill",i(["fill"],{})),_("stroke",i(["stroke"],{})),_("stroke",p=>{if(/^\d+$/.test(p.restBase))return[`stroke-width:${p.restBase}`];let u=X(p.restBase);return u&&(u.type==="length"||u.type==="number"||u.type===null&&gt(u.value))?[`stroke-width:${u.value}`]:null}),_("aspect",p=>{let u=X(p.restBase);return u?[`aspect-ratio:${u.value}`]:null}),_("object",p=>{let u=X(p.restBase);return u?[`object-position:${u.value}`]:null}),_("content",p=>{let u=X(p.restBase);return u?[`content:${u.value}`]:null}),_("align",p=>{let u=X(p.restBase);return u?[`vertical-align:${u.value}`]:null}),_("list",p=>{let u=X(p.restBase);return u?[`list-style-type:${u.value}`]:null})];for(let p of g)x.push(p);let k=new Map,A=0;for(let[p,u]of Object.entries(Zm))k.set(p,{decls:u.split(";"),childSelector:null,keyframes:null,order:A++});for(let p of x)p.order=A++;let M=p=>{let u=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(p);return u?{decls:[`${u[1]}:${u[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:A}:null};return{match:p=>{if(!p.negative&&!p.modifier){let u=k.get(p.base);if(u)return u}for(let u of x){let f=null;if(p.base===u.prefix?f="":p.base.startsWith(`${u.prefix}-`)&&(f=p.base.slice(u.prefix.length+1)),f===null)continue;let y=p.stem===u.prefix?"":p.stem.startsWith(`${u.prefix}-`)?p.stem.slice(u.prefix.length+1):f,w=u.fn({raw:p.raw,variants:p.variants,important:p.important,negative:p.negative,base:p.base,stem:p.stem,modifier:p.modifier,restBase:f,restStem:y});if(w!==null)return Array.isArray(w)?{decls:w,childSelector:null,keyframes:null,order:u.order}:{decls:w.decls,childSelector:w.childSelector,keyframes:w.keyframes,order:u.order}}return p.base.startsWith("[")?M(p.base):null}}};var en=e=>{let t="";for(let i=0;i<e.length;i++){let s=e[i];i===0&&/\d/.test(s)?t+=`\\3${s} `:/[a-zA-Z0-9_-]/.test(s)?t+=s:t+=`\\${s}`}return t},us={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},Md={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},Ed={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},Id=e=>{let t=i=>parseInt(e[i]??"",10)||0;return(i,s)=>{let o=[],n="",r=[],d=0;for(let m of i){if(us[m]!==void 0){n+=us[m];continue}if(Md[m]!==void 0){n+=Md[m];continue}if(e[m]!==void 0){r.push(`(min-width: ${e[m]})`),d=Math.max(d,t(m));continue}if(m.startsWith("max-")&&e[m.slice(4)]!==void 0){let x=m.slice(4);r.push(`(max-width: ${parseInt(e[x]??"",10)-.02}px)`),d=Math.max(d,1e5+(1e5-t(x)));continue}if(Ed[m]!==void 0){let[x,g]=Ed[m];r.push(x),d=Math.max(d,g);continue}if(m==="dark"){o.push(":root.dark");continue}if(m==="ltr"||m==="rtl"){o.push(`[dir="${m}"]`);continue}if(m.startsWith("group-")){let x=us[m.slice(6)];if(x===void 0)return null;o.push(`.group${x}`);continue}if(m.startsWith("peer-")){let x=us[m.slice(5)];if(x===void 0)return null;o.push(`.peer${x} ~`);continue}if(m.startsWith("aria-")){let x=m.slice(5);x.startsWith("[")&&x.endsWith("]")?n+=`[aria-${ft(x.slice(1,-1))}]`:n+=`[aria-${x}="true"]`;continue}if(m.startsWith("data-")){let x=m.slice(5);x.startsWith("[")&&x.endsWith("]")?n+=`[data-${ft(x.slice(1,-1))}]`:n+=`[data-${x}]`;continue}if(m.startsWith("[")&&m.endsWith("]")){let x=ft(m.slice(1,-1));if(!x.includes("&"))return null;let g=`.${en(s)}${n}`,k=x.replaceAll("&",g);return{selector:o.length?`${o.join(" ")} ${k}`:k,medias:r,weight:d}}return null}let c=`.${en(s)}${n}`;return{selector:o.length?`${o.join(" ")} ${c}`:c,medias:r,weight:d}}};var ms=e=>{let t=new Map,i=new Set;for(let n of e){n.keyframes&&i.add(n.keyframes);let r=n.medias.join(" and "),d=t.get(r);d||t.set(r,d={weight:n.weight,rules:[]}),d.weight=Math.max(d.weight,n.weight),d.rules.push(n)}let s=Array.from(t.entries()).sort((n,r)=>n[0]===""?-1:r[0]===""?1:n[1].weight-r[1].weight||(n[0]<r[0]?-1:1)),o=[...Array.from(i).sort()];for(let[n,r]of s){r.rules.sort((c,h)=>c.order-h.order||(c.cls<h.cls?-1:c.cls>h.cls?1:0));let d=r.rules.map(c=>{let h=c.important?c.decls.map(m=>`${m} !important`).join(";"):c.decls.join(";");return`${c.selector}{${h}}`});n===""?o.push(...d):o.push(`@media ${n}{${d.join("")}}`)}return o.join(`
`)};var sh=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,hs=e=>typeof e=="string"&&sh.test(e.trim()),tn=(e={})=>{let t={};for(let[i,s]of Object.entries(e?.color??{}))hs(s)&&(t[i]=`var(--color-${i})`);for(let[i,s]of Object.entries(e?.text??{}))i==="color"||t[i]||!hs(s)||(t[i]=`var(--text-${i})`);return t},oh=e=>{let t={};for(let[i,s]of Object.entries(e??{}))typeof s=="string"&&/^[\d.]+(?:rem|px|em)$/.test(s.trim())&&(t[i]=`var(--text-${i})`);return t},Pe=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),Pd={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:Pe("surface"),accent:Pe("accent"),inverse:Pe("inverse"),primary:Pe("primary"),secondary:Pe("secondary"),success:Pe("success"),danger:Pe("danger"),warning:Pe("warning"),info:Pe("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},nh={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},$e={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...nh,...Pd},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},Ft=(e,t,i=()=>!0)=>{let s={};for(let[o,n]of Object.entries(e??{}))typeof n=="string"&&i(o,n)&&(s[o]=`var(--${t}-${o})`);return s},rh=e=>{let t={};for(let[i,s]of Object.entries(e))typeof s=="string"&&!i.startsWith("on-")&&!e[`on-${i}`]&&(t[`on-${i}`]=`var(--color-on-${i})`);return t},ah=e=>{let t={};for(let[i,s]of Object.entries(e??{}))typeof s=="string"?t[i]=s:typeof s=="number"&&(t[i]=String(s));return t},Vt=(e={},t={})=>{let i=t.palette===void 0?null:t.palette,s=tn(e),o=tn({color:e?.color}),n=i!==null?{...i,...$e.colors}:{...$e.colors};for(let[r,d]of Object.entries({...s,...rh(o)})){let c=n[r];n[r]=c&&typeof c=="object"?{...c,DEFAULT:d}:d}return{...$e,screens:{...$e.screens,...ah(e?.screens)},colors:n,spacing:{...$e.spacing,...Ft(e?.spacing,"spacing")},borderRadius:{...$e.borderRadius,...Ft(e?.radius,"radius")},boxShadow:{...$e.boxShadow,...Ft(e?.shadow,"shadow")},lineHeight:{...$e.lineHeight,...Ft(e?.leading,"leading")},fontSize:{...$e.fontSize,...oh(e?.text)},fontFamily:{...$e.fontFamily,...Ft(e?.font,"font",(r,d)=>r!=="google"&&r!=="size"&&!/^\d/.test(d)&&!hs(d))}}};var sn=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var Ad=(e={})=>{let t=e.theme===void 0?Vt():e.theme,i=e.safelist===void 0?[]:e.safelist,s=Cd(t),o=Id(t.screens),n=new Map,r=h=>{if(n.has(h))return n.get(h)??null;let m=d(h);return n.set(h,m),m},d=h=>{let m=Qo(h);if(!m)return null;let x=s.match(m);if(!x)return null;let g=o(m.variants,h);return g?{cls:h,selector:x.childSelector!==null?g.selector+x.childSelector:g.selector,medias:g.medias,weight:g.weight,decls:x.decls,order:x.order,important:m.important,keyframes:x.keyframes===null?void 0:x.keyframes}:null};return{compile:r,generate:(h=[])=>{let m=[],x=[],g=[],k=new Set;for(let A of[...i,...h]){if(k.has(A))continue;k.add(A);let M=r(A);M?(m.push(A),g.push(M)):x.push(A)}return{css:ms(g),matched:m,unknown:x}},stringify:ms,theme:t}};var Rd=(e,t={})=>{let i=t.doc??globalThis.document,s=t.raf??(b=>requestAnimationFrame(b)),o=t.preflight??!0,n=new Set,r=[],d=null,c=!1,h=null,m=()=>d||(d=i.querySelector("style[data-tw-runtime]"),d||(d=i.createElement("style"),d.setAttribute("data-tw-runtime",""),i.head.appendChild(d)),d),x=()=>{c=!1;let b=e.stringify(r),S=o?`${sn}
${b}`:b;m().textContent=S},g=()=>{c||(c=!0,s(x))},k=b=>{if(n.has(b))return;n.add(b);let S=e.compile(b);S?(r.push(S),g()):/[:[/]/.test(b)&&/[a-z]/i.test(b)&&!/^[a-z]+\/[a-z.+-]+$/.test(b)&&console.warn(`[tw] unknown class: ${b}`)},A=b=>{for(let S of b)k(S)},M=b=>{if(b.classList)for(let S of b.classList)k(S)},E=b=>{if(M(b),b.querySelectorAll)for(let S of b.querySelectorAll("[class]"))M(S)},p=b=>{for(let S of b)if(S.type==="attributes")M(S.target);else for(let z of S.addedNodes)z.nodeType===1&&E(z)},u={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},f=typeof WeakSet<"u"?new WeakSet:null,y=b=>{!b||f?.has(b)||(f?.add(b),E(b),h?.observe(b,u))};return{start:()=>{typeof MutationObserver<"u"&&(h=new MutationObserver(p)),y(i.documentElement),g()},stop:()=>{h?.disconnect(),h=null},addClasses:A,flush:x,seen:n,unknown:()=>[...n].filter(b=>!e.compile(b))}};var fs=class{runtime=null;start(t){if(this.runtime!==null)return;let i=Ad({theme:Vt(t)}),s=Rd(i);s.start(),this.runtime=s}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await Sn(rd,{adapters:[new ss],stores:new cs,utilities:new fs});
