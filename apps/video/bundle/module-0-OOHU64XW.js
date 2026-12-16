import{a as Fa,b as Ae}from"./chunk-VN7HKSGO.js";import{a as G}from"./chunk-R54NYNV6.js";import{A as $i,B as R,a as we,b as ot,c as Nn,d as Aa,e as Ia,f as Pa,g as Ra,h as Gn,i as Xn,j as Qn,k as yi,l as vi,m as Ct,n as pt,o as mt,p as ja,q as ce,r as Et,s as wi,t as Oa,u as Da,v as Jn,w as La,x as Zn,y as za,z as xi}from"./chunk-UKJFIWBT.js";import{j as Ta,k as Ca,l as Ea}from"./chunk-NITQFV2Q.js";import"./chunk-E6TYPEML.js";import{$ as mi,$a as Tt,Aa as tn,Ba as Wn,Ca as ga,Ea as ba,Fa as Kn,Ga as Yn,Ha as ya,Ia as va,S as na,W as sa,X as ia,Xa as wa,Y as oa,Ya as xa,Z as ut,Za as $a,_ as ve,a as kr,aa as Fn,ab as V,b as je,ba as ra,c as _r,ca as fi,d as Ne,da as hi,e as Sr,ea as aa,f as Mr,g as Tr,h as Cr,ha as la,i as Ve,ia as ca,j as Sn,ja as da,k as Er,ka as ua,l as Ar,m as Ir,n as Pr,na as gi,o as An,oa as pa,p as In,pa as Vn,q as li,qa as qn,r as nt,ra as Bn,s as Or,t as Dr,ta as Oe,u as Lr,v as zr,w as Ur,wa as ma,x as zn,y as it,z as dt,za as Mt}from"./chunk-PXCJWQFP.js";import{a as Mn,b as Tn,c as tt,i as qe,j as ai,k as Cn,l as En,m as Rr,n as jr}from"./chunk-HWQGQL4F.js";import{c as fa,d as ha,e as en,g as Un,h as Hn,k as St,l as ka,m as _a,o as bi,p as Sa,q as Ma}from"./chunk-Q6HAU2TW.js";import{e as ri,h as Fr,j as Nr,o as ci,p as Vr,q as qr,s as Br,t as di,u as ne}from"./chunk-POGLCZHN.js";import{a as vr,d,j as D,m as l,o as $r,r as re,s as P,t as pe}from"./chunk-RU6LJ6EQ.js";import{c as ue,d as wr,e as xr}from"./chunk-W3AUBLU2.js";import{a as ae}from"./chunk-HYY52EYC.js";import{Aa as pi,Ba as _t,Ca as Jr,Da as Zr,Ea as Dn,Fa as ea,Ga as ct,Ha as Ln,I as Qt,Ia as Zt,Ja as le,L as Jt,La as ta,M as Yr,Q as ui,aa as st,f as Hr,fa as Pn,ha as Gr,ka as Rn,ma as Me,n as Wr,o as $t,r as Kr,ua as kt,wa as jn,xa as Xr,ya as Qr,za as On}from"./chunk-37ZY6SUA.js";import"./chunk-LVRRAJ5F.js";import"./chunk-SQE76S5B.js";var ki=class{values={};string(t){let n=this.values[t];return typeof n=="string"?n:void 0}flag(t){return this.values[t]===!0}list(t){let n=this.values[t];return Array.isArray(n)?n.filter(s=>typeof s=="string"):[]}},_i=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new ki;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let n=t.locales??[];if(this.locales=n.length>0?[...n]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=ri(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let s={};s.main={};let i=t.stores??{};for(let r of Object.keys(i))s[r]=i[r]??{};this.stores=s,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let o=t.profiles??{};for(let r of Object.keys(o))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=o,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},Na=e=>new _i(e);var rt=(e,t,n)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,n),()=>e.removeEventListener?.(t,n);if(typeof e.on=="function"){let s=e.on(t,n);return typeof s=="function"?s:()=>{}}throw new TypeError("port has no addEventListener or on")};var Lp=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},s=JSON.parse(JSON.stringify(e)??"{}");if(typeof s=="object"&&s!==null&&!Array.isArray(s)){let i=s;for(let o of Object.keys(i))t[o]=i[o]}return t},zp=e=>{let t=new Error(e.message);t.name=e.name;for(let n of Object.keys(e))n!=="name"&&n!=="message"&&Reflect.set(t,n,e[n]);return t},es=e=>e.data,Va=(e,t)=>({dispose:rt(e,"message",s=>{let i=es(s);if(typeof i!="object"||i===null)return;let o=i;if(o.kind!=="request"||typeof o.id!="string"||typeof o.name!="string")return;let r=o.id,a=o.name,c=o.payload,m=g=>e.postMessage(g),f=t[a];if(typeof f!="function"){m({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let v={progress:g=>e.postMessage({kind:"progress",id:r,value:g})};Promise.resolve().then(()=>f(c,v)).then(g=>m({kind:"response",id:r,ok:!0,value:g}),g=>m({kind:"response",id:r,ok:!1,error:Lp(g)}))})}),ts=(e,t={})=>{let n=t.timeoutMs??5e3,s=t.idPrefix??"",i=0,o=!1,r=new Map,a=_=>{let w=r.get(_);if(w)return r.delete(_),w.timer!==null&&clearTimeout(w.timer),w},c=rt(e,"message",_=>{let w=es(_);if(typeof w!="object"||w===null)return;let u=w;if(typeof u.id!="string")return;if(u.kind==="progress"){let h=r.get(u.id);h&&h.onProgress?.(u.value);return}if(u.kind!=="response")return;let p=a(u.id);p&&(u.ok?p.resolve(u.value):p.reject(zp(u.error??{name:"Error",message:"the request failed"})))}),m=()=>{if(o)return;o=!0;let _=[...r.values()];r.clear();for(let w of _)w.timer!==null&&clearTimeout(w.timer),w.reject(new Error(`rpc: closed with request "${w.name}" in flight`));c()},f=rt(e,"error",m),v=rt(e,"messageerror",m),g=(_,w,u={})=>{if(o)return Promise.reject(new Error(`rpc: request "${_}" sent after close`));let p=`${s}${i++}`,h=u.timeoutMs??n;return new Promise((y,k)=>{let x={name:_,resolve:y,reject:k,timer:null,onProgress:u.onProgress};h>0&&(x.timer=setTimeout(()=>{let b=a(p);b&&b.reject(new Error(`rpc: request "${_}" timed out after ${h}ms`))},h)),r.set(p,x);try{e.postMessage({kind:"request",id:p,name:_,payload:w},u.transfer)}catch(b){let T=a(p);T&&T.reject(b instanceof Error?b:new Error(String(b)))}})},$=(_,w,u={})=>{e.postMessage({kind:"request",id:`${s}${i++}`,name:_,payload:w},u.transfer)},S=()=>{f(),v()};return{request:g,post:$,close:()=>{m(),S()}}},At=(e,t)=>{let n=[],s=new Map,i=!1,o=0;for(let a of Object.keys(t)){let c=t[a];c!==void 0&&(s.set(a,c),n.push(c.on(m=>{i||e.postMessage({kind:"event",event:a,value:m})})))}let r=rt(e,"message",a=>{let c=es(a);if(typeof c!="object"||c===null)return;let m=c;if(m.kind!=="event"||typeof m.event!="string")return;let f=s.get(m.event);if(!f){o++;return}i=!0;try{f.emit(m.value)}finally{i=!1}});return{dispose:()=>{r();for(let a of n)a()},ignored:()=>o}},nn=(e,t,n,s)=>{let i=s.owner,o=[],r=!0;i&&o.push(n.subscribe(c=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:c})}));let a=rt(e,"message",c=>{let m=es(c);if(typeof m!="object"||m===null)return;let f=m;if(f.signal===t){if(i&&f.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:n.peek()});return}!i&&f.kind==="mirror"&&(n.value=f.value)}});return o.push(a),i||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let c of o)c()}}};var Fp=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","assistant.acting","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var qa=new WeakMap,Ba=null,ns=(e=3e3)=>new Promise(t=>{let n=Date.now(),s=()=>{let i=globalThis.carlos;if(i!==void 0){let o=qa.get(i);if(o!==void 0){Ba=o,t(o.carlos);return}let r=ts(i.port),a={};for(let g of Fp)a[g]=ae();At(i.port,a);let c=null,f={present:!0,ready:r.request("app.info",[]).then(g=>(g!==null&&typeof g=="object"&&(c=g),g)),can:g=>c!==null&&Array.isArray(c.capabilities)&&c.capabilities.includes(g),request:(g,$)=>r.request(g,$===void 0?[]:$),on:(g,$)=>a[g]?.on($)??(()=>{}),port:i.port},v={port:i.port,carlos:f};qa.set(i,v),Ba=v,t(f)}else Date.now()-n>e?t(null):setTimeout(s,20)};s()});var ss=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Np=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),is=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(n=>n+n).join(""):null},Pt=(e,t,n)=>{let[s,i]=[ss(e),ss(t)];return Np(s.map((o,r)=>o*n+i[r]*(1-n)))},Rt=e=>{let t=o=>{let r=o/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[n,s,i]=ss(e);return .2126*t(n)+.7152*t(s)+.0722*t(i)},It=(e,t)=>{let[n,s]=[Rt(e),Rt(t)].sort((i,o)=>o-i);return(n+.05)/(s+.05)};var Si=(e,t,n)=>{for(let s=.5;s<=1;s+=.02){let i=Pt(e,t,s);if(It(i,t)>=n)return i}return e},Ua=(e,t)=>{let[n,s,i]=ss(e);return`rgba(${n}, ${s}, ${i}, ${t})`},Vp=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),qp=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Mi=(e,t="calm")=>{let n=e.roles??{},s=n.ground??e.ground??"";if(t==="bold"){let i=n.text??e.ink??"",o=Rt(s)<.03?n.accent??e.accent??i:i;return{layer:o,layerText:s,layerText2:Si(s,o,4.5),layerQuiet:Pt(s,o,.1),layerPrimary:s,onLayerPrimary:o}}return e.scheme==="light"||Rt(s)>.4?qp:Vp},Ha=(e,t,n="calm")=>{let{ground:s,ink:i,accent:o,scheme:r}=e,a=f=>Pt(i,s,f),c=It(s,o)>=4.5?s:["#ffffff","#000000"].sort((f,v)=>It(v,o)-It(f,o))[0],m={ground:s,bar:a(.025),pane:a(.04),surface:a(.06),chrome:a(.09),raised:a(.11),field:Pt("#000000",s,r==="dark"?.12:.05),hover:a(.14),scrim:Ua(Pt("#000000",s,.7),.6),text:i,text2:Si(i,s,4.5),text3:Si(i,s,3),accent:o,onAccent:c,accentSoft:Ua(o,.2),accentText:It(o,s)>=4.5?o:i,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...m,...Mi({...e,roles:m},n)}};var sn=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Wa="cobalt";var Ka=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Bp=(e,t="calm")=>{let n=sn[e.scheme==="dark"?"night":"day"].roles;return Ha(e,{secure:n.secure,warning:n.warning,danger:n.danger,shadow1:n.shadow1,shadow2:n.shadow2,shadow3:n.shadow3,shadow4:n.shadow4},t)},os=(e,t={})=>{let n=(typeof e=="string"?sn[e]:void 0)??sn[Wa],s=t.layers==="bold"?"bold":"calm",i=is(t.ground),o=is(t.ink),r=is(t.accent);if(i===null&&o===null&&r===null)return{...n,roles:{...n.roles,...Mi(n,s)}};let a={scheme:i===null?n.scheme:Rt(i)>.35?"light":"dark",ground:i??n.ground,ink:o??n.ink,accent:r??o??n.accent};return{...n,...a,roles:Bp(a,s)}};var rs=e=>{let t=e.roles,n=i=>t[i]??"",s=Object.fromEntries(Object.entries(Ka).map(([i,o])=>["app-"+i,e.apps[o]??o]));return{name:"carlos-"+e.id,canvas:{background:n("ground"),backdrop:n("scrim")},text:{color:n("text"),secondary:n("text2"),muted:n("text3"),accent:n("accentText")},color:{primary:n("accent"),"on-primary":n("onAccent"),"primary-soft":n("accentSoft"),bar:n("bar"),pane:n("pane"),surface:n("surface"),chrome:n("chrome"),raised:n("raised"),field:n("field"),hover:n("hover"),layer:n("layer"),"layer-text":n("layerText"),"layer-text-secondary":n("layerText2"),"layer-quiet":n("layerQuiet"),"layer-primary":n("layerPrimary"),"on-layer-primary":n("onLayerPrimary"),success:n("secure"),warning:n("warning"),danger:n("danger"),...e.apps,...s},border:{color:n("hover"),width:"1px"},shadow:{1:n("shadow1"),2:n("shadow2"),3:n("shadow3"),4:n("shadow4"),field:"none",box:n("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":n("hover"),"checked-track-background":n("accent"),"thumb-background":n("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":n("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:n("text2"),"hover-color":n("text"),"hover-background":n("hover"),"selected-background":n("accent"),"selected-color":n("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:n("field"),color:n("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":n("text3"),shadow:"none","focus-shadow":"none","focus-background":n("field"),transition:"none"},search:{background:n("field"),color:n("text"),"border-width":"0","border-radius":"0","icon-color":n("text3"),placeholder:n("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:n("hover"),color:n("text"),"default-hover-background":n("chrome"),"primary-background":n("accent"),"primary-border-color":n("accent"),"primary-color":n("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":n("text"),"track-background":n("hover")},"empty-state":{gap:"0",padding:"16px",color:n("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:n("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":n("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":n("text3"),"hover-background":n("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:n("raised"),"border-width":"0","text-gap":"2px","label-color":n("text"),"description-color":n("text2"),"control-gap":"12px"}}}};var Mb=new Map(Object.entries(sn.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Up=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],Hp=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Wp=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Kp={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},Ya=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,n=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,s=e<600?"phone":"desktop",i=e<600?"compact":e<1200?"medium":"expanded";return{mode:s,size:i,width:e,height:t,input:{touch:n,keyboard:!n,pointer:!n}}},Yp={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},Gp=os("night"),Xp={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Qp=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Jp={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},Zp={present:!0,level:76,charging:"no"},em=e=>{let t=e,n=new Set;return{get value(){return t},set value(s){if(!Object.is(t,s)){t=s;for(let i of[...n])i(t)}},peek:()=>t,subscribe:s=>(n.add(s),s(t),()=>n.delete(s))}},tm=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Ga=({id:e,name:t,kind:n=tm(e),answers:s={}})=>{let i=globalThis;if(i.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof i.__carlosDev=="object"&&i.__carlosDev!==null?i.__carlosDev:{},a="carlos:game:"+e+":save",c="carlos:game:"+e+":progress",m=new Map,f=I=>{try{let N=globalThis.localStorage?.getItem(I);if(N!==void 0)return N}catch{}return m.get(I)??null},v=(I,N)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(I,N);return}}catch{}m.set(I,N)},g={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},$={...Yp},S={layout:"lines",marks:"square"},_={top:44,bottom:62},w={name:"Alan"},u={messages:"names",task:"title",weather:!0,music:!0,live:!0},p=Qp.map(I=>({...I})),h=JSON.parse(JSON.stringify(Xp)),y=JSON.parse(JSON.stringify(Jp)),k={...Zp},x={online:!0,wifi:!0,cell:!0},b={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},T=b,j=I=>b.playing?b.position+(I-b.at)/1e3:b.position,M=()=>T===null?null:{...b},A=()=>({theme:{...$},options:{...S},insets:{..._},person:{...w},now:Date.now()}),O={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},z=()=>({...O,figures:O.figures.map(I=>({...I}))}),q=(I,N)=>{let K=Array.isArray(I)?I:[I];return String(K[N])},H=I=>(I==="pause"?O.state="paused":I==="resume"&&(O.state="recording"),z()),W=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],U=40,C=()=>W.map(I=>I.action===null?{...I}:{...I,action:{...I.action}}),L=(I,N)=>{let K=W[0];return K!==void 0&&K.action!==null&&I==="fitness"&&N==="count"&&(U+=20,K.text="6,240 steps \xB7 "+String(U)+" push-ups"),C()},F=[],J=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],ie=I=>({...I,tags:[...I.tags]}),de=I=>({...ie(I),paths:[I.name],missing:!1}),et=[],Se=I=>{let N=Array.isArray(I)?I[0]:I;return typeof N=="object"&&N!==null&&!Array.isArray(N)?N:{}},Ye=new Map,Kt=I=>{if(typeof I!="string")throw new Error("nothing to write");let N=atob(I),K=new Uint8Array(N.length);for(let Z=0;Z<N.length;Z+=1)K[Z]=N.charCodeAt(Z);return K},Ip=I=>{let N="";for(let K of I)N+=String.fromCharCode(K);return btoa(N)};Ye.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Ye.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let Pp={"app.info":()=>({...g}),"system.battery":()=>({...k}),"system.network":()=>({...x}),notify:()=>null,"lock.info":()=>({theme:{...$},privacy:{...u},pinRequired:!1,now:Date.now()}),"lock.lines":()=>p,"lock.glance":()=>h,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>M(),"lock.music.toggle":()=>{let I=Date.now();return Object.assign(b,{position:j(I),at:I,playing:!b.playing}),M()},"lock.music.next":()=>M(),"lock.music.previous":()=>M(),"lock.workout":()=>z(),"lock.workout.control":I=>H(q(I,0)),"lock.live":()=>C(),"lock.live.action":I=>L(q(I,0),q(I,1)),"home.info":()=>A(),"home.lines":()=>p,"home.apps":()=>y,"home.music":()=>M(),"home.music.toggle":()=>{let I=Date.now();return Object.assign(b,{position:j(I),at:I,playing:!b.playing}),M()},"home.music.next":()=>M(),"home.music.previous":()=>M(),"home.workout":()=>z(),"home.workout.control":I=>H(q(I,0)),"home.live":()=>C(),"home.live.action":I=>L(q(I,0),q(I,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":I=>(typeof document<"u"&&(document.title=String(I)),null),"games.save":I=>(v(a,JSON.stringify(I)),!0),"games.load":()=>{let I=f(a);if(I===null)return null;try{return{data:JSON.parse(I),intact:!0}}catch{return null}},"games.progress":I=>(v(c,JSON.stringify(I)),!0),"games.progressRead":()=>{let I=f(c);if(I===null)return null;try{return{progress:JSON.parse(I),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":I=>{let N={tap:10,drop:30,win:80},K=globalThis.navigator;return typeof K?.vibrate=="function"&&K.vibrate(N[String(I)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":I=>{let N=Se(I),K=String(N.path??""),Z=Ye.get(K);if(Z===void 0)throw new Error("no such file");return N.as==="bytes"?{data:Ip(Z)}:{text:new TextDecoder().decode(Z)}},"files.write":I=>{let N=Se(I),K=String(N.path??""),Z=typeof N.text=="string"?new TextEncoder().encode(N.text):Kt(N.data);return Ye.set(K,Z),!0},"files.stat":I=>{let N=String(Se(I).path??""),K=Ye.get(N);return K===void 0?N.length===0||N.endsWith("/Projects")||N.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:K.length,mtime:Date.now()}},"media.pick":()=>({items:J.slice(0,2).map(ie)}),"media.transcode":I=>{let N=Se(I),K=String(N.path??""),Z=typeof N.to=="string"?N.to:K.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>xt["media.transcode"].emit({input:K,output:Z,pct:100,state:"done"}),0),{path:Z}},"library.list":()=>({items:J.map(ie),total:J.length}),"library.search":I=>{let N=String(Se(I).query??"").toLowerCase();return J.filter(K=>K.title.toLowerCase().includes(N)||K.name.toLowerCase().includes(N)).map(ie)},"library.get":I=>{let N=Se(I),K=typeof N.path=="string"?N.path.split("/").pop()??"":"",Z=K.length>0?J.find(Ge=>Ge.name===K):J.find(Ge=>Ge.hash===String(N.hash??""));return Z===void 0?null:de(Z)},"library.thumbs":()=>({thumbs:[]}),"library.update":I=>{let N=Se(I),K=J.find(Z=>Z.hash===String(N.hash??""));if(K===void 0)throw new Error("no such asset");return typeof N.title=="string"&&(K.title=N.title),Array.isArray(N.tags)&&(K.tags=N.tags.map(String)),typeof N.notes=="string"&&(K.notes=N.notes),de(K)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":I=>{let N=String(Se(I).hash??""),K=J.find(Z=>Z.hash===N);return K!==void 0&&K.hasTranscript?{text:"A field recording."}:null},"library.transcribe":I=>{let N=String(Se(I).hash??"");if(J.find(Dp=>Dp.hash===N)===void 0)throw new Error("no such asset");let Z="dev-transcribe-"+String(et.length+1),Ge={id:Z,hash:N,state:"done",pct:100};return et.push(Ge),setTimeout(()=>xt["library.transcribe"].emit({...Ge}),0),{id:Z}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:et.map(I=>({...I}))}),"tasks.contribute":I=>{let N=Se(I).tasks;return F=Array.isArray(N)?N.filter(K=>typeof K=="object"&&K!==null).map(K=>({...K})):[],!0},"tasks.contributed":()=>({tasks:F.map(I=>({...I}))})},hr=n==="home"?Wp:n==="lockscreen"?Hp:["system.battery","system.theme","system.window"],Yt={},Rp={"lock.theme":$,"lock.lines":p,"lock.music":M(),"lock.workout":z(),"lock.live":C(),"lock.glance":h,"home.info":A(),"home.lines":p,"home.apps":y,"home.music":M(),"home.workout":z(),"home.live":C(),"system.battery":k,"system.theme":Gp,"system.window":Ya()};for(let I of hr){let N=s[I];Yt[I]=em(N===void 0?Rp[I]:N())}let gr={};for(let I of Up){let N=s[I]??Pp[I];gr[I]=(...K)=>{console.info("carlos (dev):",I);let Z=N===void 0?null:N(...K),Ge=Yt[Kp[I]??I];return Ge!==void 0&&(Ge.value=Z),Z}}let xt={"lock.pin":ae(),"lock.wake":ae(),"app.paused":ae(),"app.resumed":ae(),"library.changed":ae(),"library.transcribe":ae(),"media.transcode":ae(),"tasks.done":ae(),"assistant.acting":ae()},br=new MessageChannel,Gt=br.port1,_n=br.port2,Xt=[Va(Gt,gr)];for(let I of hr){let N=Yt[I];N!==void 0&&Xt.push(nn(Gt,I,N,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let I=()=>{let N=Yt["system.window"];N!==void 0&&(N.value=Ya())};globalThis.addEventListener("resize",I),Xt.push({dispose:()=>globalThis.removeEventListener("resize",I)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let I=()=>xt[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",I),Xt.push({dispose:()=>document.removeEventListener("visibilitychange",I)})}Xt.push(At(Gt,xt));let oi=ts(_n,{idPrefix:"dev:"}),jp=oi.request("app.info",[]);i.carlos={present:!0,ready:jp,can:()=>!0,request:(I,N)=>oi.request(I,N===void 0?[]:N),on:(I,N)=>xt[I]?.on(N)??(()=>{}),port:_n};let yr=(I,N)=>{let K=Yt[I];K!==void 0?K.value=N:xt[I]?.emit(N),I==="lock.theme"&&Object.assign($,N)},Op=()=>{for(let I of Xt)try{I.dispose()}catch{}oi.close(),typeof Gt.close=="function"&&Gt.close(),typeof _n.close=="function"&&_n.close(),Reflect.get(globalThis,"carlos")===i.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:yr}),{emit:yr,close:Op}};var nm=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},sm=e=>rs(e),Xa=e=>{let t=ue(null),n=()=>{let o=t.value;if(!nm(o))return;_r(sm(o)),Sr(o.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=o.scheme,r.dataset.colors=o.id)},s=xr(n);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",n,{once:!0});let i=nn(e.port,"system.theme",t,{owner:!1});return()=>{s.dispose(),i.dispose()}};var Ti=e=>e.replace(/\/+$/,""),Qa={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},Ja=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",on=class{entries=new Map;async read(t){let n=this.entries.get(t);return n===void 0?null:typeof n=="string"?n:await n.text()}async readBlob(t){let n=this.entries.get(t);return n===void 0?null:typeof n=="string"?new Blob([n]):n}async write(t,n){this.entries.set(t,n)}async delete(t){let n=`${Ti(t)}/`;for(let s of[...this.entries.keys()])(s===t||s.startsWith(n))&&this.entries.delete(s)}async list(t){let n=Ti(t),s=n===""?"":`${n}/`,i=new Set;for(let r of this.entries.keys()){if(!r.startsWith(s))continue;let a=r.slice(s.length),c=a.indexOf("/");i.add(c<0?a:a.slice(0,c))}let o=[];for(let r of[...i].sort()){let a=`${n}/${r}`,c=this.entries.get(a);o.push({path:a,name:r,kind:c===void 0?"dir":"file",size:typeof c=="string"?c.length:c?.size??0,modified:0})}return o}async exists(t){if(this.entries.has(t))return!0;let n=`${Ti(t)}/`;for(let s of this.entries.keys())if(s.startsWith(n))return!0;return!1}};var Za=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",im=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("").slice(0,24)},as=class{constructor(t,n){this.files=t,this.root=n}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let n=Za(t.name??""),s=await im(await t.arrayBuffer()),i=`${this.prefix(s)}.${n}`;return await this.files.exists(i)||await this.files.write(i,t),await this.files.write(`${this.prefix(s)}.md`,JSON.stringify({type:"asset",hash:s,ext:n,kind:Ja(n),mimeType:t.type||Qa[n]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${s}.${n}`}libraryHashFromUri(t){let n=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return n?n[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),n=[];for(let s of t){if(s.kind!=="file"||/\.(md|json)$/i.test(s.name))continue;let[i]=s.name.split("."),o=Za(s.name);n.push({uri:`file:///media/_library/${s.name}`,hash:i,name:s.name,title:s.name,kind:Ja(o),ext:o,size:s.size,mimeType:Qa[o]||"application/octet-stream"})}return n}async readTranscript(t){let n=this.newHashSource(t),s=await this.files.read(`${this.prefix(n)}.transcript.json`);if(s===null)return null;try{return JSON.parse(s)}catch{return null}}async removeFromLibrary(t){let n=this.newHashSource(t);if(n==="")return 0;let s=`${n}.`,i=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),o=0;for(let r of i)r.name.startsWith(s)&&(await this.files.delete(r.path),o+=1);return o}importerFor(t){return null}async runImporter(){return null}};var fe=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},me=e=>typeof e=="string"?e:"",rn=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",om=e=>{let t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t)},Ci=e=>{let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)n[s]=t.charCodeAt(s);return n},el=async e=>{try{let n=fe(await e.ready).served;return typeof n=="number"?n:0}catch{return 0}},Ei=(e,t)=>{try{return e.can(t)}catch{return!1}},tl=e=>({async read(t){try{let n=fe(await e.request("files.read",[{path:t,as:"text"}]));return typeof n.text=="string"?n.text:null}catch{return null}},async readBlob(t){try{let n=fe(await e.request("files.read",[{path:t,as:"bytes"}])),s=me(n.data);if(s==="")return null;let i=Ci(s);return new Blob([i.buffer],{type:Mt(rn(t))})}catch{return null}},async write(t,n){typeof n=="string"?await e.request("files.write",[{path:t,text:n}]):await e.request("files.write",[{path:t,data:om(new Uint8Array(await n.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let n=fe(await e.request("files.list",[t]));return(Array.isArray(n.entries)?n.entries:[]).map(i=>{let o=fe(i),r=me(o.name),a=o.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:a?"dir":"file",size:typeof o.size=="number"?o.size:0,modified:typeof o.modified=="number"?o.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var rm=["project.json","timeline.json","assets/photo.png"],am=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},lm=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},nl=async(e,t,n="demo")=>{let s=new URL(`../seed/${n}/`,import.meta.url);for(let i of rm){let o=new URL(i,s).href;await e.write(`${t}/Projects/${n}/${i}`,i.endsWith(".png")?await lm(o):await am(o))}};var cm=4e3,ls=ue(null),an=null,sl=(e,t=cm)=>{if(an!==null&&clearTimeout(an),an=null,ls.value=e,e===null)return;let n=setTimeout(()=>{an=null,ls.value=null},t);typeof n=="object"&&n!==null&&"unref"in n&&typeof n.unref=="function"&&n.unref(),an=n};var Ai=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),ft=e=>typeof e=="number"&&Number.isFinite(e),he=(e,t)=>{if(!Ai(e)||!Array.isArray(e.layers))throw new Error(`${t}: timeline must be an object with a layers array`);return e},Te=(e,t)=>{if(!Ai(e)||!Array.isArray(e.words))throw new Error(`${t}: transcript must be an object with a words array`);return e.words.forEach((n,s)=>{if(!Ai(n)||typeof n.text!="string"||!ft(n.start)||!ft(n.end))throw new Error(`${t}: transcript.words[${s}] must have text, start and end`)}),e},oe=e=>{let t=e.meta&&typeof e.meta.duration=="number"?e.meta.duration:NaN;return Number.isFinite(t)&&t>=0?t:Qt(e)},De=e=>{if(String(e.type||"")==="audio"){let n=Number.isFinite(Number(e.in))?Number(e.in):0;return e.out!=null&&Number.isFinite(Number(e.out))?Math.max(0,Number(e.out)-n):Number.isFinite(Number(e.duration))?Math.max(0,Number(e.duration)):0}return Number.isFinite(Number(e.duration))?Math.max(0,Number(e.duration)):e.out!=null?Math.max(0,Number(e.out)-(Number(e.in)||0)):0},Be=e=>{let t=Number(e.speed);return Number.isFinite(t)&&t>0?t:1},ht=e=>e.layers,Ce=(e,t,n)=>{if(typeof t!="string"||t.length===0)throw new Error(`${n}: clipId must be a non-empty string`);let s=ht(e).find(i=>i.id===t);if(!s)throw new Error(`${n}: no clip with id "${t}"`);return s},jt=(e,t)=>{let n=t.replace(/-+$/,"")||"clip",s=2,i=`${n}-${s}`;for(;e.has(i);)s+=1,i=`${n}-${s}`;return e.add(i),i},ln=e=>new Set(ht(e).map(t=>String(t.id||""))),Ii=(e,t,n)=>[...(Array.isArray(e.keyframes)?e.keyframes:[]).filter(i=>i.prop!==t),{prop:t,channel:n}],cs=e=>e.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[^\p{L}\p{N}]+/gu,"");var Ue=(e,t,n)=>{if(!ft(t))throw new Error(`${e}: ${n} must be a finite number`);return t},Ie=(e,t,n)=>{let s=Ue(e,t,n);if(s<0)throw new Error(`${e}: ${n} must be zero or more`);return s},ds=e=>{let t=e.filter(s=>ft(s.startMs)&&ft(s.endMs)&&s.endMs>s.startMs).map(s=>({startMs:s.startMs,endMs:s.endMs})).sort((s,i)=>s.startMs-i.startMs),n=[];for(let s of t){let i=n[n.length-1];i&&s.startMs<=i.endMs?i.endMs=Math.max(i.endMs,s.endMs):n.push(s)}return n};var ge=e=>structuredClone(e);var il=(e,t,n)=>{let s=Be(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i+n*s,e.out==null&&(t.out=Number(t.in)+De(t)*s)):(e.type==="video"||e.in!=null||e.out!=null)&&(t.in=i+n*s)},ol=(e,t,n)=>{let s=Be(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i,t.out=i+n*s):e.out!=null&&(t.out=i+n*s)},dm=(e,t,n,s,i)=>{let o=Number(e.start)||0,r=De(e),a=o+r,c=o<t?o:o<n?t:o-s,m=a<=t?a:a<=n?t:a-s;if(m<=c)return[];let f=Array.isArray(e.pages)?e.pages:[],v=[];for(let $ of f){let S=[];for(let _ of $.words||[]){let w=o+_.start,u=o+_.end;if(u>t&&w<n)continue;let p=w>=n?w-s:w,h=u>=n?u-s:u;S.push({..._,start:p-c,end:h-c})}S.length&&v.push({...$,start:S[0].start,end:S[S.length-1].end,words:S})}if(!v.length)return[];let g=ge(e);return g.id=e.id||jt(i,"captions"),g.start=c,g.duration=m-c,g.pages=v,g.source&&(g.source={...g.source,windowMs:m-c}),[g]},um=(e,t,n)=>{let s=n-t,i=structuredClone(e),o=ln(i),r=[];for(let a of ht(i)){let c=String(a.type||"");if(c==="group"){r.push(a);continue}let m=Number(a.start)||0,f=De(a),v=m+f;if(v<=t){r.push(a);continue}if(m>=n){r.push({...a,start:m-s});continue}if(!(m>=t&&v<=n)){if(c==="captions"){r.push(...dm(a,t,n,s,o));continue}if(m<t&&v>n){let g=t-m,$=v-n,S=ge(a),_=ge(a);_.duration=g,ol(S,_,g);let w=ge(a);w.id=jt(o,String(a.id||"clip")),w.start=t,w.duration=$,il(S,w,n-m),r.push(_,w);continue}if(m<t&&v<=n){let g=t-m;if(g<=0)continue;let $=ge(a);$.duration=g,ol(a,$,g),r.push($);continue}if(m>=t&&m<n&&v>n){let g=v-n;if(g<=0)continue;let $=ge(a);$.start=t,$.duration=g,il(a,$,n-m),r.push($);continue}r.push(a)}}return r},us=(e,t)=>{let n=he(e,"cutRange");if(!t||typeof t!="object")throw new Error("cutRange: range must have startMs and endMs");let s=Ie("cutRange",t.startMs,"startMs"),i=Ue("cutRange",t.endMs,"endMs");if(i<=s)throw new Error("cutRange: endMs must be greater than startMs");let o=oe(n);if(o<=0)throw new Error("cutRange: the timeline has no duration to cut");if(s>=o)throw new Error(`cutRange: startMs (${s}) must be before the timeline's end (${o})`);let r=Math.min(i,o),a=r-s;if(a<=0)throw new Error("cutRange: the range is empty inside the timeline");let c=structuredClone(n);c.layers=um(c,s,r);let m=Math.max(0,o-a);return c.meta={...c.meta,duration:m},Array.isArray(c.markers)&&(c.markers=c.markers.filter(f=>!(f.ms>=s&&f.ms<r)).map(f=>f.ms>=r?{...f,ms:f.ms-a}:f)),{timeline:c,summary:{removedMs:a,before:o,after:m}}},pm=(e,t,n)=>{let s=Number(t.start)||0;if(!ft(s))throw new Error("wordsToRanges: clip must have a numeric start");let i=Number(t.in)||0,o=Be(t),r=[...new Set(n.filter(m=>Number.isInteger(m)&&m>=0&&m<e.words.length))].sort((m,f)=>m-f),a=[],c=-2;for(let m of r){let f=e.words[m],v=s+(f.start*1e3-i)/o,g=s+(f.end*1e3-i)/o;if(g<=0||(v=Math.round(Math.max(0,v)),g=Math.round(g),g<=v))continue;let $=a[a.length-1];$&&(m===c+1||v<=$.endMs)?$.endMs=Math.max($.endMs,g):a.push({startMs:v,endMs:g,index:m}),c=m}return a.map(({startMs:m,endMs:f})=>({startMs:m,endMs:f}))},gt=(e,t,n)=>{let s=Te(e,"wordsToRanges");if(!t||typeof t!="object")throw new Error("wordsToRanges: clip must be an object with a start");if(!n||typeof n!="object")throw new Error("wordsToRanges: range must have from and to");let i=s.words.length;if(!Number.isInteger(n.from)||!Number.isInteger(n.to))throw new Error("wordsToRanges: from and to must be integer word indexes");if(n.from<0||n.to<0||n.from>=i||n.to>=i)throw new Error(`wordsToRanges: word indexes must be between 0 and ${Math.max(0,i-1)}`);if(n.from>n.to)throw new Error("wordsToRanges: from must not be after to");let o=t,r=[];for(let a=n.from;a<=n.to;a+=1)r.push(a);return pm(s,o,r)},cn=(e,t)=>{let n=oe(e),s=ds(t),i=e,o=0;for(let r=s.length-1;r>=0;r-=1){let a=us(i,s[r]);i=a.timeline,o+=a.summary.removedMs}return{timeline:i,summary:{removedMs:o,before:n,after:oe(i)}}},Pi=(e,t)=>{let n=he(e,"cutWords");if(!t||typeof t!="object")throw new Error("cutWords: options must include clipId, transcript, from and to");let s=Ce(n,t.clipId,"cutWords"),i=Te(t.transcript,"cutWords"),o=gt(i,s,{from:t.from,to:t.to});if(!o.length)throw new Error("cutWords: no transcript words in that range fall inside the clip");let r=cn(n,o),a=i.words.slice(t.from,t.to+1).map(c=>c.text);return{timeline:r.timeline,summary:{...r.summary,words:a}}};var mm=new Set(["um","uh","erm","hmm"]),fm=new Set(["h\xE3","ahn","\xE9","n\xE9","tipo"]),hm=e=>e.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,""),gm=(e,t)=>{let n=e==null?"en":String(e).toLocaleLowerCase();if(n.startsWith("pt"))return"pt";if(n.startsWith("en"))return"en";throw new Error(`${t}: language "${String(e)}" is not supported (use "en" or "pt")`)},bm=(e,t)=>t==="pt"?fm.has(e):mm.has(e),rl=(e,t={})=>{let n=Te(e,"findFillers");if(!t||typeof t!="object")throw new Error("findFillers: options must include language");let s=gm(t.language,"findFillers"),i=[],o=n.words.map(r=>hm(r.text));for(let r=0;r<o.length;r+=1){if(bm(o[r],s)){i.push(r);continue}s==="en"&&o[r]==="you"&&o[r+1]==="know"&&(i.push(r,r+1),r+=1)}return i},Ri=(e,t)=>{let n=he(e,"removeFillers");if(!t||typeof t!="object")throw new Error("removeFillers: options must include clipId, transcript and language");let s=Ce(n,t.clipId,"removeFillers"),i=Te(t.transcript,"removeFillers"),o=rl(i,{language:t.language}),r=oe(n);if(!o.length)return{timeline:structuredClone(n),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let a=[],c=o[0],m=o[0],f=(S,_)=>{let w=gt(i,s,{from:S,to:_});a.push(...w)};for(let S=1;S<o.length;S+=1){let _=o[S];if(_===m+1){m=_;continue}f(c,m),c=_,m=_}f(c,m);let v=ds(a);if(!v.length)return{timeline:structuredClone(n),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let g=cn(n,v),$=o.map(S=>i.words[S].text);return{timeline:g.timeline,summary:{...g.summary,words:$,removed:$,indexes:o}}};var al=(e,t)=>{let n=Te(e,"findPauses");if(!t||typeof t!="object")throw new Error("findPauses: options must include longerThanMs");let s=Ie("findPauses",t.longerThanMs,"longerThanMs"),i=[];for(let o=0;o<n.words.length-1;o+=1){let r=n.words[o],a=n.words[o+1],c=Math.round(r.end*1e3),m=Math.round(a.start*1e3),f=m-c;f<=s||i.push({startMs:c,endMs:m,gapMs:f,beforeIndex:o,afterIndex:o+1,before:r.text,after:a.text,atMs:c})}return i},ji=(e,t)=>{let n=he(e,"tightenPauses");if(!t||typeof t!="object")throw new Error("tightenPauses: options must include clipId, transcript, longerThanMs and keepMs");let s=Ce(n,t.clipId,"tightenPauses"),i=Te(t.transcript,"tightenPauses"),o=Ie("tightenPauses",t.longerThanMs,"longerThanMs"),r=Ie("tightenPauses",t.keepMs,"keepMs");if(r>o)throw new Error("tightenPauses: keepMs must not be longer than longerThanMs");let a=oe(n),c=Number(s.start)||0,m=Number(s.in)||0,f=Be(s),v=al(i,{longerThanMs:o}),g=[],$=[];for(let _ of v){let w=c+(_.startMs-m)/f,u=c+(_.endMs-m)/f;if(u<=0)continue;let p=Math.max(0,w),h=u-p;if(h<=o)continue;let y=Math.round(p+r/2),k=Math.round(u-r/2);if(k<=y)continue;let x=Math.round(p);g.push({startMs:y,endMs:k,at:x,beforeMs:Math.round(h),afterMs:r,beforeWord:_.before,afterWord:_.after}),$.push({at:x,beforeMs:Math.round(h),afterMs:r,before:_.before,after:_.after,beforeWord:_.before,afterWord:_.after,words:{before:_.before,after:_.after}})}if(!g.length)return{timeline:structuredClone(n),summary:{removedMs:0,before:a,after:a,pauses:[]}};let S=cn(n,g);return{timeline:S.timeline,summary:{...S.summary,pauses:$}}};var ll=e=>10**(e/20),Oi=(e,t)=>{let n=he(e,"duckUnderVoice");if(!t||typeof t!="object")throw new Error("duckUnderVoice: options must include musicClipId, voiceClipId, transcript and db");let s=Ce(n,t.musicClipId,"duckUnderVoice"),i=Ce(n,t.voiceClipId,"duckUnderVoice"),o=Te(t.transcript,"duckUnderVoice"),r=Ue("duckUnderVoice",t.db,"db"),a=Ie("duckUnderVoice",t.rampMs===void 0?150:t.rampMs,"rampMs"),c=oe(n),m=Number(i.start)||0,f=Number(i.in)||0,v=Be(i),g=[];for(let b of o.words){let T=m+(b.start*1e3-f)/v,j=m+(b.end*1e3-f)/v;if(j<=0)continue;let M=Math.max(0,T);j>M&&g.push({startMs:M,endMs:j})}g.sort((b,T)=>b.startMs-T.startMs);let $=[];for(let b of g){let T=$[$.length-1];T&&b.startMs-T.endMs<400?T.endMs=Math.max(T.endMs,b.endMs):$.push({...b})}let S=Number(s.start)||0,_=De(s),w=ll(-Math.abs(r)),u=1,p=new Map;_>0&&(p.set(0,u),p.set(Math.round(_),u));let h=[];for(let b of $){let T=Math.max(b.startMs,S),j=Math.min(b.endMs,S+_);if(j<=T)continue;let M=T-S,A=j-S;h.push({startMs:Math.round(M+S),endMs:Math.round(A+S)}),M<=0?p.set(0,w):(p.set(Math.round(Math.max(0,M-a)),u),p.set(Math.round(M),w)),A>=_?p.set(Math.round(_),w):(p.set(Math.round(A),w),p.set(Math.round(Math.min(_,A+a)),u))}let y=[...p.entries()].sort((b,T)=>b[0]-T[0]).map(([b,T])=>({t:b,value:T})),k=structuredClone(n),x=k.layers.findIndex(b=>b.id===s.id);if(x>=0){let b=ge(s);b.keyframes=Ii(b,"volume",y),k.layers=k.layers.map((T,j)=>j===x?b:T)}return{timeline:k,summary:{before:c,after:oe(k),spans:h,db:r,gain:w,keyframes:y.length}}},Di=(e,t)=>{let n=he(e,"setVolume");if(!t||typeof t!="object")throw new Error("setVolume: options must include clipId and db");let s=Ce(n,t.clipId,"setVolume"),i=Ue("setVolume",t.db,"db"),o=ll(i),r=De(s),a=r>0?[{t:0,value:o},{t:Math.round(r),value:o}]:[{t:0,value:o}],c=structuredClone(n),m=ge(s);m.keyframes=Ii(m,"volume",a),m.type==="audio"&&(m.gain=o),c.layers=c.layers.map(v=>v.id===s.id?m:v);let f=Number(s.gain??s.volume??1);return{timeline:c,summary:{clipId:String(s.id||t.clipId),db:i,gain:o,before:f,after:o}}};var ym=(e,t,n)=>{let s=Number(e.start)||0,i=De(e),o=t-s;if(o<=0||o>=i)return null;let r=Array.isArray(e.pages)?e.pages:[],a=[],c=[];for(let v of r){let g=[],$=[];for(let S of v.words||[])S.start<o&&g.push({...S,end:Math.min(S.end,o)}),S.end>o&&$.push({...S,start:Math.max(0,S.start-o),end:S.end-o});g.length&&a.push({...v,start:g[0].start,end:g[g.length-1].end,words:g}),$.length&&c.push({...v,start:$[0].start,end:$[$.length-1].end,words:$})}if(!a.length||!c.length)return null;let m=ge(e);m.duration=o,m.pages=a;let f=ge(e);return f.id=jt(n,String(e.id||"captions")),f.start=t,f.duration=i-o,f.pages=c,f.source&&(f.source={...f.source,inMs:(Number(f.source.inMs)||0)+o,windowMs:i-o}),[m,f]},Li=(e,t)=>{let n=he(e,"splitAt");if(!t||typeof t!="object")throw new Error("splitAt: options must include atMs");let s=Ie("splitAt",t.atMs,"atMs"),i=oe(n),o=structuredClone(n),r=ln(o),a=[];for(let c of ht(n)){let m=String(c.type||"");if(m==="group")continue;let f=Number(c.start)||0,v=De(c);if(!(s>f&&s<f+v))continue;if(m==="captions"){let $=ym(c,s,r);if(!$)continue;let[S,_]=$,w=String(c.id);o={...o,layers:o.layers.flatMap(u=>u.id===w?[S,_]:[u])},a.push({clipId:w,newClipId:String(_.id)});continue}let g=Gr(o,String(c.id),s);g.newId&&(o=g.timeline,r.add(g.newId),a.push({clipId:String(c.id),newClipId:g.newId}))}if(!a.length)throw new Error(`splitAt: no clip crosses ${s} ms`);return{timeline:o,summary:{atMs:s,before:i,after:oe(o),clips:a}}},vm=(e,t,n,s,i)=>{let o=Be(e),r=n-t;e.type==="audio"?(e.in=i+r*o,e.out=i+(s-t)*o):(e.type==="video"||e.in!=null||e.out!=null)&&((r!==0||e.in!=null)&&(e.in=i+r*o),e.out!=null&&(e.out=i+(s-t)*o))},wm=(e,t,n)=>{let s=Array.isArray(e.pages)?e.pages:[],i=[];for(let r of s){let a=[];for(let c of r.words||[])c.end<=t||c.start>=t+n||a.push({...c,start:Math.max(0,c.start-t),end:Math.min(n,c.end-t)});a.length&&i.push({...r,start:a[0].start,end:a[a.length-1].end,words:a})}if(!i.length)return null;let o=ge(e);return o.pages=i,o.source&&(o.source={...o.source,windowMs:n}),o},zi=(e,t)=>{let n=he(e,"trimClip");if(!t||typeof t!="object")throw new Error("trimClip: options must include clipId and startMs or endMs");let s=Ce(n,t.clipId,"trimClip");if(t.startMs===void 0&&t.endMs===void 0)throw new Error("trimClip: give startMs, endMs, or both");let i=Number(s.start)||0,o=De(s),r=i+o,a=t.startMs===void 0?i:Ue("trimClip",t.startMs,"startMs"),c=t.endMs===void 0?r:Ue("trimClip",t.endMs,"endMs");if(a<i||a>=r)throw new Error(`trimClip: startMs (${a}) must be within the clip (${i}..${r})`);if(c<=i||c>r)throw new Error(`trimClip: endMs (${c}) must be within the clip (${i}..${r})`);if(c<=a)throw new Error("trimClip: endMs must be greater than startMs");let m=c-a,f=oe(n),v=structuredClone(n),g=Number(s.in)||0,$=null;if(s.type==="captions"){let _=wm(s,a-i,m);_&&(_.start=a,_.duration=m,$=_),v.layers=v.layers.filter(w=>w.id!==s.id||$!==null).map(w=>w.id===s.id&&$?$:w)}else{let _=ge(s);_.start=a,_.duration=m,vm(_,i,a,c,g),$=_,v.layers=v.layers.map(w=>w.id===s.id?$:w)}let S=Qt(v);return v.meta={...v.meta,duration:S||f},{timeline:v,summary:{clipId:String(s.id),before:f,after:oe(v),startMs:a,endMs:c}}},Fi=(e,t)=>{let n=he(e,"moveClip");if(!t||typeof t!="object")throw new Error("moveClip: options must include clipId and toMs");let s=Ce(n,t.clipId,"moveClip"),i=Ie("moveClip",t.toMs,"toMs"),o;if(t.layerId!==void 0){if(typeof t.layerId!="string"||t.layerId.length===0)throw new Error("moveClip: layerId must be a non-empty string");let v=ht(n).find(g=>g.id===t.layerId);if(!v)throw new Error(`moveClip: no layer with id "${t.layerId}"`);if(v.type!=="group")throw new Error(`moveClip: layer "${t.layerId}" is not a group layer`);o=t.layerId}let r=oe(n),a=Number(s.start)||0,c=structuredClone(n),m=ge(s);m.start=i,o!==void 0&&(m.parentId=o),c.layers=c.layers.map(v=>v.id===s.id?m:v);let f=Qt(c);return c.meta={...c.meta,duration:Math.max(r,f)},{timeline:c,summary:{clipId:String(s.id),fromMs:a,toMs:i,layerId:o??null,before:r,after:oe(c)}}},Ni=(e,t)=>{let n=he(e,"addText");if(!t||typeof t!="object")throw new Error("addText: options must include text, atMs and lengthMs");if(typeof t.text!="string"||t.text.trim().length===0)throw new Error("addText: text must be a non-empty string");let s=Ie("addText",t.atMs,"atMs"),i=Ue("addText",t.lengthMs,"lengthMs");if(i<=0)throw new Error("addText: lengthMs must be greater than zero");let o=oe(n),r=structuredClone(n),a=ln(r),c=jt(a,"text"),f={...le.text.defaults(),id:c,start:s,duration:i,text:t.text};return r.layers=[...r.layers,f],r.meta={...r.meta,duration:Math.max(o,s+i)},{timeline:r,summary:{clipId:c,text:t.text,atMs:s,lengthMs:i,before:o,after:oe(r)}}},Vi=(e,t)=>{let n=he(e,"reframe");if(!t||typeof t!="object")throw new Error("reframe: options must include format");let s=String(t.format||""),i=ka.find(m=>m.hint===s&&m.kinds.includes("video"));if(!i||!["9:16","1:1","16:9"].includes(s))throw new Error(`reframe: unknown format "${s}" (use "9:16", "1:1" or "16:9")`);let o=Number(n.meta.width)||0,r=Number(n.meta.height)||0,a=oe(n),c=structuredClone(n);return c.meta={...c.meta,width:i.w,height:i.h},{timeline:c,summary:{format:s,width:i.w,height:i.h,from:{width:o,height:r},to:{width:i.w,height:i.h},before:a,after:oe(c)}}};var cl=e=>/[.!?]["')\]]?$/.test(e.trim()),xm=e=>{if(typeof e=="string")return e.split(/\s+/).map(cs).filter(Boolean);if(Array.isArray(e))return e.flatMap(t=>typeof t=="string"?t.split(/\s+/):[]).map(cs).filter(Boolean);throw new Error("findMoments: words must be a string or an array of strings")},qi=(e,t)=>{let n=Te(e,"findMoments"),s=xm(t);if(!s.length)throw new Error("findMoments: words must not be empty");let i=n.words.map(r=>cs(r.text)),o=[];for(let r=0;r<=i.length-s.length;r+=1){let a=!0;for(let $=0;$<s.length;$+=1)if(i[r+$]!==s[$]){a=!1;break}if(!a)continue;let c=r+s.length-1,m=r;for(;m>0&&!cl(n.words[m-1].text);)m-=1;let f=c;for(;f<n.words.length-1&&!cl(n.words[f].text);)f+=1;let v=Math.round(n.words[r].start*1e3),g=Math.round(n.words[c].end*1e3);o.push({startMs:v,endMs:g,atMs:v,ms:v,startIndex:r,endIndex:c,text:n.words.slice(r,c+1).map($=>$.text).join(" "),sentence:n.words.slice(m,f+1).map($=>$.text).join(" ")}),r=c}return o};var pl=null,ml=e=>{pl=e==null||e===""?null:String(e)},ee=e=>e!==null&&typeof e=="object"?e:{},Ee=(e,t)=>{let n=e[t];return typeof n=="string"?n:""},te=(e,t)=>{let n=Ee(e,t).trim();if(n.length===0)throw new Error(`${t} is required`);return n},Le=(e,t)=>{let n=e[t];if(typeof n!="number"||!Number.isFinite(n))throw new Error(`${t} must be a number`);return n},ps=(e,t)=>{let n=e[t];if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw new Error(`${t} must be a number`);return n}},He=e=>Math.round(e*1e3),dl=e=>{let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},ul=e=>{let t=e?.meta?.duration;return typeof t=="number"&&Number.isFinite(t)?t:0},$m=e=>(e?.layers??[]).map(t=>({id:t.id,type:t.type,start:t.start??0,duration:t.duration??0,...typeof t.text=="string"?{text:t.text}:{}})),km=e=>({slug:e.slug,name:e.name,kind:e.kind||"video",updatedAt:e.updatedAt??null}),dn=(e,t)=>(e.layers??[]).find(n=>n&&n.id===t),_m=120,Bi=e=>{if(!e)return[];let t=Number(e.start)||0,n=e.type==="audio"&&e.out!=null?Number(e.out)-(Number(e.in)||0):Number(e.duration)||0;return n>0?[{startMs:t,endMs:t+n}]:[]},Sm=(e,t,n)=>{let s=ee(t);if(e==="tighten_pauses")return(Array.isArray(s.pauses)?s.pauses:[]).flatMap(o=>{let r=Number(ee(o).at);return Number.isFinite(r)?[{startMs:r,endMs:r+_m}]:[]});if(e==="split_at")return(Array.isArray(s.clips)?s.clips:[]).flatMap(o=>{let r=ee(o);return[r.clipId,r.newClipId].filter(c=>typeof c=="string").flatMap(c=>Bi(dn(n,String(c))))});if(e==="trim_clip"||e==="move_clip"||e==="set_volume"||e==="add_text"){let i=typeof s.clipId=="string"?s.clipId:"";return i?Bi(dn(n,i)):[]}return[]},Mm=(e,t,n)=>{let s=Array.isArray(n)?n.filter(a=>Number.isInteger(a)):[],i=[...new Set(s)].sort((a,c)=>a-c),o=[];for(let a=0;a<i.length;){let c=a;for(;c+1<i.length&&i[c+1]===i[c]+1;)c+=1;o.push(...gt(e,t,{from:i[a],to:i[c]})),a=c+1}o.sort((a,c)=>a.startMs-c.startMs);let r=[];for(let a of o){let c=r[r.length-1];c&&a.startMs<=c.endMs?c.endMs=Math.max(c.endMs,a.endMs):r.push({...a})}return r},fl=(e,t={})=>{let n=t.history??Br,s=t.library??wa,i=t.projectFile??Wr,o=t.reverted??mi,r=new Map,a=new Set,c=async w=>{let u=r.get(w);if(u!==void 0)return u;for(let p of await e.listProjects({kinds:["video"]})){let h=await e.renderStatus(p.slug);if(h.rendering===w||(h.renders??[]).some(y=>y.id===w))return p.slug}return null},m=async w=>{if(!a.has(w)){a.add(w);try{await n.loadHistory(i(w,"history.json"))}catch{}}},f=w=>i(w,"timeline.json"),v=w=>i(w,"history.json"),g=async w=>{let u=await e.readProject({slug:w});if(!u.timeline)throw new Error(`project "${w}" has no timeline`);return u.timeline},$=async w=>{let u=typeof w.src=="string"?w.src:"",p=u.length>0?s.libraryHashFromUri(u):null;if(!p)return{words:[]};let h=await s.readTranscript(p);return h&&Array.isArray(h.words)?{words:h.words.map(y=>({text:String(y.text),start:Number(y.start),end:Number(y.end)}))}:{words:[]}},S=async(w,u)=>{if(u.length>0){let p=dn(w,u);if(!p)throw new Error(`no clip with id "${u}"`);return{layer:p,transcript:await $(p)}}for(let p of w.layers??[]){if(!p||p.type!=="video"&&p.type!=="audio")continue;let h=await $(p);if(h.words.length>0)return{layer:p,transcript:h}}throw new Error("no clip with a transcript in this project")},_=async(w,u,p)=>{await m(w);let h=await g(w),y=ul(h),k=await p(h),x=ul(k.timeline),b=pl,T=b!==null?"carlos":"tool",j=f(w);await n.snapshot([j],u,()=>e.writeTimeline({slug:w,timeline:k.timeline}),{author:T,task:b,summary:k.summary}),await n.saveHistory(v(w)),o.emit({uri:j});let M=k.ranges??Sm(u,k.summary,k.timeline);sl({ranges:M,label:u,by:T});let A=n.steps().at(-1),O=A===void 0?{}:{undo:{tool:"undo_changes",input:{slug:w,since:A.id}}};return{changed:u,before:dl(y),after:dl(x),summary:k.summary,...O}};return[{name:"list_projects",title:"List video projects",description:"List the person's video projects, newest first.",input:{},annotations:{readOnly:!0},execute:async()=>({projects:(await e.listProjects({kinds:["video"]})).map(km)})},{name:"describe_project",title:"Describe a video project",description:"Read a video project's layers, duration and canvas size by its slug.",input:{slug:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=await e.readProject({slug:u}),h=p.timeline?.meta;return{slug:p.slug,name:p.project.name,kind:p.project.kind||"video",duration:h?.duration??0,size:{width:h?.width??0,height:h?.height??0},layers:$m(p.timeline)}}},{name:"make_project",title:"Make a video project",description:"Create a video project, blank or from a template, and answer its slug.",input:{name:d.string({required:!0}),template:d.string(),format:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=Ee(u,"template").trim(),h=Ee(u,"format").trim(),y=await e.createProject({name:Ee(u,"name").trim(),kind:"video",...p.length>0?{templateId:p}:{},...h.length>0?{format:h}:{}});return{slug:y.slug,kind:y.kind||"video",ok:y.ok!==!1}}},{name:"render",title:"Render a video",description:"Start rendering a video project in the app; it runs in the background and takes time. Answer its render id and poll render_status for completion.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=e.startProjectRender({slug:u});return r.set(p.id,u),{id:p.id,slug:u,started:p.started!==!1}}},{name:"render_status",title:"Render status",description:"Report whether a render has finished, and its entry once it has, by the id a render call answered.",input:{id:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=Ee(ee(w),"id").trim(),p=await c(u);if(p===null)return{id:u,slug:null,rendering:!1,render:null};await m(p);let h=await e.renderStatus(p);return{id:u,slug:p,rendering:h.rendering===u,render:(h.renders??[]).find(y=>y.id===u)??null}}},{name:"read_transcript",title:"Read a video's transcript",description:"Read the words of a clip's transcript, with their indexes and times in seconds.",input:{slug:d.string({required:!0}),clip:d.string()},annotations:{readOnly:!0},execute:async w=>{let u=ee(w),p=te(u,"slug");await m(p);let h=await g(p),{layer:y,transcript:k}=await S(h,Ee(u,"clip").trim());return{slug:p,clip:y.id,words:k.words.map((x,b)=>({index:b,text:x.text,start:x.start,end:x.end}))}}},{name:"find_moments",title:"Find moments in a video",description:"Find where a word or phrase is said in the project's transcript, with each match's time and sentence.",input:{slug:d.string({required:!0}),words:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=u.words,y=Array.isArray(h)?h.filter(j=>typeof j=="string"):typeof h=="string"?h:"";if(Array.isArray(y)&&y.length===0||typeof y=="string"&&y.trim().length===0)throw new Error("words is required");await m(p);let k=await g(p),{layer:x,transcript:b}=await S(k,""),T=qi(b,y);return{slug:p,clip:x.id,moments:T.map(j=>({start:j.startMs/1e3,end:j.endMs/1e3,at:j.atMs/1e3,startIndex:j.startIndex,endIndex:j.endIndex,text:j.text,sentence:j.sentence}))}}},{name:"list_changes",title:"List a video's changes",description:"Read a project's history: each change, its id, label, who made it, its task, time and summary.",input:{slug:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=te(ee(w),"slug");return await m(u),{slug:u,changes:n.steps().map(p=>({id:p.id,label:p.label,author:p.author,task:p.task,time:p.time,summary:p.summary}))}}},{name:"remove_fillers",title:"Remove filler words",description:"Cut the filler words (um, uh, tipo, n\xE9\u2026) from the clip's transcript and the same spans from the timeline.",input:{slug:d.string({required:!0}),language:d.string(),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=Ee(u,"language").trim(),y=Ee(u,"clip").trim();return _(p,"remove_fillers",async k=>{let x=await S(k,y),b=Ri(k,{clipId:String(x.layer.id),transcript:x.transcript,...h.length>0?{language:h}:{}});return{...b,ranges:Mm(x.transcript,x.layer,ee(b.summary).indexes)}})}},{name:"tighten_pauses",title:"Tighten long pauses",description:"Shorten every pause longer than a length to a kept length, in seconds.",input:{slug:d.string({required:!0}),longer_than:d.number({required:!0}),keep:d.number({required:!0}),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=He(Le(u,"longer_than")),y=He(Le(u,"keep")),k=Ee(u,"clip").trim();return _(p,"tighten_pauses",async x=>{let b=await S(x,k);return ji(x,{clipId:String(b.layer.id),transcript:b.transcript,longerThanMs:h,keepMs:y})})}},{name:"cut_words",title:"Cut words",description:"Cut the transcript words from one word index to another and their video; captions follow.",input:{slug:d.string({required:!0}),from:d.number({required:!0}),to:d.number({required:!0}),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=Le(u,"from"),y=Le(u,"to");if(!Number.isInteger(h)||!Number.isInteger(y))throw new Error("from and to must be whole word indexes");let k=Ee(u,"clip").trim();return _(p,"cut_words",async x=>{let b=await S(x,k);return{...Pi(x,{clipId:String(b.layer.id),transcript:b.transcript,from:h,to:y}),ranges:gt(b.transcript,b.layer,{from:h,to:y})}})}},{name:"cut_range",title:"Cut a span of time",description:"Cut a span of time from every layer and ripple what follows left.",input:{slug:d.string({required:!0}),start:d.number({required:!0}),end:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=He(Le(u,"start")),y=He(Le(u,"end"));return _(p,"cut_range",k=>{let x=us(k,{startMs:h,endMs:y});return{...x,ranges:[{startMs:h,endMs:Math.min(y,x.summary.before)}]}})}},{name:"duck_music",title:"Duck music under the voice",description:"Lower the music bed under the voice's words by decibels, ramping down before and up after each span.",input:{slug:d.string({required:!0}),db:d.number(),music:d.string(),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=ps(u,"db")??12,y=Ee(u,"music").trim(),k=Ee(u,"clip").trim();return _(p,"duck_music",async x=>{let b=await S(x,k),T=String(b.layer.id),j;if(y.length>0){if(!dn(x,y))throw new Error(`no clip with id "${y}"`);j=[y]}else if(j=(x.layers??[]).filter(O=>O&&O.type==="audio"&&String(O.id)!==T).map(O=>String(O.id)),j.length===0)throw new Error("no music layer in this project; give music");let M=x,A=null;for(let O of j){let z=Oi(M,{musicClipId:O,voiceClipId:T,transcript:b.transcript,db:h});M=z.timeline,A=z.summary}return{timeline:M,summary:{...A??{},clips:j.length},ranges:j.flatMap(O=>Bi(dn(M,O)))}})}},{name:"split_at",title:"Split at a time",description:"Split every clip crossing a time in two, keeping both halves on the same source frames.",input:{slug:d.string({required:!0}),time:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=He(Le(u,"time"));return _(p,"split_at",y=>Li(y,{atMs:h}))}},{name:"trim_clip",title:"Trim a clip",description:"Move a clip's start and/or end to new timeline times in seconds.",input:{slug:d.string({required:!0}),clip:d.string({required:!0}),start:d.number(),end:d.number()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"clip"),y=ps(u,"start"),k=ps(u,"end");if(y===void 0&&k===void 0)throw new Error("give start, end, or both");let x={clipId:h,...y!==void 0?{startMs:He(y)}:{},...k!==void 0?{endMs:He(k)}:{}};return _(p,"trim_clip",b=>zi(b,x))}},{name:"move_clip",title:"Move a clip",description:"Move a clip to a new start time in seconds.",input:{slug:d.string({required:!0}),clip:d.string({required:!0}),to:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"clip"),y=He(Le(u,"to"));return _(p,"move_clip",k=>Fi(k,{clipId:h,toMs:y}))}},{name:"set_volume",title:"Set a clip's volume",description:"Set a clip's volume in decibels.",input:{slug:d.string({required:!0}),clip:d.string({required:!0}),db:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"clip"),y=Le(u,"db");return _(p,"set_volume",k=>Di(k,{clipId:h,db:y}))}},{name:"add_text",title:"Add a text layer",description:"Add a title or caption of its own at a time in seconds for a length in seconds.",input:{slug:d.string({required:!0}),text:d.string({required:!0}),at:d.number({required:!0}),length:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"text"),y=He(Le(u,"at")),k=He(Le(u,"length"));return _(p,"add_text",x=>Ni(x,{text:h,atMs:y,lengthMs:k}))}},{name:"reframe",title:"Reframe the stage",description:"Change the video's format: 9:16, 1:1 or 16:9.",input:{slug:d.string({required:!0}),format:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"format");return _(p,"reframe",y=>Vi(y,{format:h}))}},{name:"undo",title:"Undo a video change",description:"Undo the project's last change and answer what was undone.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=n.steps(),h=await n.undo(),y=h?p[p.length-1]??null:null;return h&&(await n.saveHistory(v(u)),o.emit({uri:f(u)})),{slug:u,undone:y?y.label:null}}},{name:"redo",title:"Redo a video change",description:"Redo the last undone change of the project and answer what was redone.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=await n.redo(),h=p?n.steps():[],y=p?h[h.length-1]??null:null;return p&&(await n.saveHistory(v(u)),o.emit({uri:f(u)})),{slug:u,redone:y?y.label:null}}},{name:"undo_changes",title:"Undo several video changes",description:"Undo every change since a step id, or every change of Carlos's task, and answer how many were undone.",input:{slug:d.string({required:!0}),since:d.number(),task:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=ps(u,"since"),y=Ee(u,"task").trim();if(h===void 0&&y.length===0)throw new Error("undo_changes: give since or task");if(h!==void 0&&y.length>0)throw new Error("undo_changes: give since or task, not both");await m(p);let k=h!==void 0?await n.undoSince(h):await n.undoTask(y);return k>0&&(await n.saveHistory(v(p)),o.emit({uri:f(p)})),{slug:p,undone:k}}},{name:"delete_project",title:"Delete a video project",description:"Delete a video project and its files. This asks the person first.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!0},execute:async w=>{let u=te(ee(w),"slug");return await m(u),await e.deleteProject(u),{slug:u,deleted:!0}}}]};var at="Videos",ms="Projects",hl=6,We=null,X={open:ue(!1),audio:ue("none"),state:ue(null),error:ue(""),unavailable:ue(""),busy:ue(!1)},Xe=null,bl=ae();bl.on(e=>{X.state.value=e===null?null:fe(e)});var un=null,yl=ae();yl.on(e=>{if(un===null)return;let t=fe(e);if(me(t.output)!==un.output)return;let n=typeof t.pct=="number"?t.pct:0;un.onProgress(Math.max(0,Math.min(1,n/100)))});var vl=ae();vl.on(e=>{let t=fe(e),n=me(t.task),s=t.acting===!0;ml(s?n:null)});var wl=e=>e instanceof Error?e.message:String(e),gl=(e,t,n)=>{let s=new as(n,at),i=new Map,o=f=>{let v=i.get(f);if(v!==void 0)return v;let g=s.libraryHashFromUri(f);if(g!==null)return g;let $=/\/library\/([a-f0-9]+)\b/i.exec(f)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(f);return $?$[1]:null},r=async()=>{if(e===null||!t)return[];try{let f=fe(await e.request("library.list",[{limit:200}]));return(Array.isArray(f.items)?f.items:[]).map(g=>{let $=fe(g),S=me($.hash),_=me($.url),w=me($.name)||me($.title)||S,u=rn(w);return i.set(_,S),{uri:_,hash:S,name:w,title:me($.title)||w,kind:me($.kind)||tn(u),ext:u,size:typeof $.size=="number"?$.size:0,mimeType:me($.mime)||Mt(u),...typeof $.width=="number"?{width:$.width}:{},...typeof $.height=="number"?{height:$.height}:{},...typeof $.duration=="number"?{duration:$.duration}:{}}})}catch{return[]}},a=async f=>{let v=me(f.url),g=me(f.name)||me(f.title)||"asset";if(v==="")return null;try{let S=await(await fetch(v)).blob(),_=rn(g),w=new File([S],g.includes(".")?g:`${g}.${_}`,{type:S.type||Mt(_)});return{uri:await s.importToLibrary(w),kind:tn(_),ext:_,name:g}}catch{return null}};return{library:{importToLibrary:f=>s.importToLibrary(f),removeFromLibrary:f=>s.removeFromLibrary(f),async mediaItems(){let[f,v]=await Promise.all([r(),s.mediaItems()]);return[...f,...v]},libraryHashFromUri:o,async readTranscript(f){let v=o(f)??f;if(e!==null&&t&&Ei(e,"library:all"))try{let g=await e.request("library.transcript",[{hash:v}]);if(g!==null&&typeof g=="object")return g}catch{}return await s.readTranscript(f)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let f=fe(await e.request("media.pick",[{kinds:["image","video","audio"]}])),v=Array.isArray(f.items)?f.items:[],g=[];for(let $ of v){let S=await a(fe($));S!==null&&g.push(S)}return g}catch{return[]}}}},Ui=async()=>{if(Xe!==null)try{let e=await Xe.request("capture.state",[]);X.state.value=e===null?null:fe(e)}catch{}},Tm=()=>{X.error.value="",X.state.value=null,X.open.value=!0,X.unavailable.value===""&&Ui()},Hi=()=>{X.open.value=!1},xl=async()=>{if(!(Xe===null||X.unavailable.value!==""||X.busy.value)){X.error.value="",X.busy.value=!0;try{await Xe.request("capture.start",[{audio:X.audio.value}]),await Ui()}catch(e){X.error.value=wl(e)}finally{X.busy.value=!1}}},Cm=async(e,t)=>{if(e===""||Xe===null)throw new Error("the recording was not written");let n=fe(await Xe.request("files.read",[{path:e,as:"bytes"}])),s=me(n.data);if(s==="")throw new Error("the recording came back empty");let i=Ci(s),o=rn(e),r=new Blob([i.buffer],{type:Mt(o)});await R.addRecording({blob:r,durationMs:Math.max(1,Math.round(t*1e3)),ext:o})},$l=async()=>{if(!(Xe===null||X.busy.value)){X.error.value="",X.busy.value=!0;try{let e=fe(await Xe.request("capture.stop",[])),t=me(e.path),n=typeof e.seconds=="number"?e.seconds:Number(e.seconds)||0;await Cm(t,n),X.state.value=null,X.open.value=!1}catch(e){X.error.value=wl(e)}finally{X.busy.value=!1}}},Em=(e,t)=>async(n,s)=>{let i="transcode-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),o=`${at}/${ms}/${i}.mp4`,r=`${at}/${ms}/${i}-aac.mp4`;un=s===void 0?null:{output:r,onProgress:s};try{await t.write(o,n),await e.request("media.transcode",[{path:o,to:r}]);let a=await t.readBlob(r);if(a===null)throw new Error("the transcoded file came back empty");return a}finally{un=null;try{await t.delete(o)}catch{}try{await t.delete(r)}catch{}}},Am=async()=>{let e=new on,t=gl(null,!1,e);ci({files:e,root:at,media:ms,config:{title:"Video",folders:[at]},library:t.library}),await nl(e,at);let n=await ns();if(Ur({openScreenRecorder:Tm}),n===null){X.unavailable.value="Screen recording needs carlOS.";return}let s=await el(n);if(s<hl?X.unavailable.value="Screen recording needs carlOS API level 6.":(X.unavailable.value="",Xe=n,At(n.port,{"capture.state":bl,"media.transcode":yl,...s>=7?{"assistant.acting":vl}:{}}),Ui()),s<hl||!Ei(n,"files:videos"))return;let i=tl(n),o=gl(n,!0,i);ci({files:i,root:at,media:ms,config:{title:"Video",folders:[at]},library:o.library,transcode:Em(n,i)}),We!==null&&(We.pick=o.pick)},Wi=()=>(We!==null||(We={ready:Promise.resolve(),pick:null},We.ready=Am()),We.ready),kl=async()=>(await Wi(),We?.pick===null||We===null?[]:await We.pick());var _l=typeof window>"u"?null:Ga({id:"video",name:"Video"});_l!==null&&Reflect.set(window,"__dev",_l);typeof window<"u"&&await Wi();if(typeof window<"u"){let e=await ns();e!==null&&Xa(e)}var Sl=Na({name:"video",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:rs(os("night"))});var Im=e=>{let t=Object.entries(e);if(!t.some(([,s])=>s.sync))return e;let n=Object.fromEntries(t.map(([s,i])=>[s,i.sync?{...i,attribute:!1}:i]));return!n.dataPending&&t.some(([,s])=>s.sync&&s.query)&&(n.dataPending=d.boolean({defaultValue:!1})),n},Ml={name:"syncProps",props:Im,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let n=e;e.$own(Object.entries(t.properties||{}).filter(([,s])=>s.sync).map(([s,i])=>Mr({store:e.$state,key:s,prop:i,host:n}).unbind))}}};re.use(Ml);var Pm=e=>typeof e=="function"&&e.prototype instanceof re,B=(e,t)=>{if(Pm(t)){re.register(e,t);return}re.define(t)};var Tl=P({tag:"lc-badge",props:{variant:"default",size:"md",outline:d.boolean(),soft:d.boolean(),dot:d.boolean(),corner:d.boolean(),place:d.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:d.boolean(),secondary:d.boolean(),success:d.boolean(),danger:d.boolean(),warning:d.boolean(),info:d.boolean()},style:!0});var Cl=P({tag:"lc-container",style:!0,props:{padding:d.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:d.string({enum:["visible","hidden","auto","scroll"]}),variant:d.string({enum:["default","filled","outlined","elevated"]})}});var fs=({handle:e,enabled:t,capture:n=!0,touchFallback:s=!1,mouse:i=!0,multiple:o=!1}={})=>pe({props:{_drag:d.object({reactive:!1,defaultValue:null}),_dragRaf:d.number({reactive:!1,defaultValue:0})},connected(){let r=this,a=x=>{if(!e)return!0;let b=x.composedPath(),T=b.indexOf(this);for(let j of T===-1?b:b.slice(0,T+1))if(j instanceof Element&&j.matches(e))return!0;return!1},c=new Map,m=new Set,f=()=>{let x=c.values().next();this._drag=x.done?null:x.value,x.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},v=x=>{if(!m.delete(x))return;let b=c.get(x);if(!b)return;let T={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:x,time:b.time};r.onDragMove?.(T)},g=()=>{this._dragRaf=0;for(let x of m){let b=c.get(x);if(!b)continue;let T={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:x,time:b.time};r.onDragMove?.(T)}m.clear()},$=(x,b,T,j)=>{let M={pointerId:x,startX:b,startY:T,x:b,y:T,dx:0,dy:0,time:j.timeStamp};c.set(x,M),f();let A={x:b,y:T,event:j,pointerId:x,time:j.timeStamp};r.onDragStart?.(A)},S=(x,b,T,j)=>{let M=c.get(x);M&&(M.x=b,M.y=T,M.dx=b-M.startX,M.dy=T-M.startY,M.time=j,m.add(x),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(g)))},_=(x,b,T,j,M)=>{let A=c.get(x);if(!A)return;v(x),c.delete(x),m.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let O=T??A.x,z=j??A.y,q=M??A.time;f();let H={dx:O-A.startX,dy:z-A.startY,x:O,y:z,cancelled:b,pointerId:x,time:q};r.onDragEnd?.(H)},w=null,u=()=>{w?.(),w=null},p=(x,b,T)=>{let j=c.get(x);return!!(j&&r.dragYields?.({dx:b-j.startX,dy:T-j.startY}))},h=(x=>{let b=x;if(c.has(b.pointerId)){if(p(b.pointerId,b.clientX,b.clientY)){_(b.pointerId,!0),c.size===0&&u();return}S(b.pointerId,b.clientX,b.clientY,b.timeStamp)}}),y=(x=>{let b=x;c.has(b.pointerId)&&(n&&this.hasPointerCapture(b.pointerId)&&this.releasePointerCapture(b.pointerId),_(b.pointerId,x.type==="pointercancel",b.clientX,b.clientY,b.timeStamp),c.size===0&&u())}),k=(x=>{let b=x;!o&&c.size>0||c.has(b.pointerId)||t&&!this[t]||s&&b.pointerType==="touch"||b.pointerType==="mouse"&&(!i||b.button!==0)||a(x)&&(x.preventDefault(),n?this.setPointerCapture(b.pointerId):w||(document.addEventListener("pointermove",h),document.addEventListener("pointerup",y),document.addEventListener("pointercancel",y),w=()=>{document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",y),document.removeEventListener("pointercancel",y)}),$(b.pointerId,b.clientX,b.clientY,x))});if(this.addEventListener("pointerdown",k),this.$own(()=>this.removeEventListener("pointerdown",k)),n&&(this.addEventListener("pointermove",h),this.addEventListener("pointerup",y),this.addEventListener("pointercancel",y),this.$own(()=>{this.removeEventListener("pointermove",h),this.removeEventListener("pointerup",y),this.removeEventListener("pointercancel",y)})),s){let b=(M=>{let A=M;c.size||A.touches.length!==1||t&&!this[t]||a(M)&&$(-1,A.touches[0].clientX,A.touches[0].clientY,M)}),T=(M=>{let A=M;if(!c.has(-1))return;let{clientX:O,clientY:z}=A.touches[0];if(p(-1,O,z)){_(-1,!0);return}A.preventDefault(),S(-1,O,z,M.timeStamp)}),j=(M=>{let A=M;if(!c.has(-1))return;let O=A.changedTouches[0];O&&S(-1,O.clientX,O.clientY,M.timeStamp),_(-1,M.type==="touchcancel")});this.addEventListener("touchstart",b,{passive:!0}),this.addEventListener("touchmove",T,{passive:!1}),this.addEventListener("touchend",j),this.addEventListener("touchcancel",j),this.$own(()=>{this.removeEventListener("touchstart",b),this.removeEventListener("touchmove",T),this.removeEventListener("touchend",j),this.removeEventListener("touchcancel",j)})}this.$own(()=>{u(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,c.clear(),m.clear(),this._drag=null})}});var El=P({mixins:[fs({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:d.string(),vertical:d.boolean(),resizable:!1,key:d.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:d.number({sync:"local",scope:"key"}),nextSize:d.number({sync:"local",scope:"key"}),_prevElem:d.object({reactive:!1,defaultValue:null}),_nextElem:d.object({reactive:!1,defaultValue:null}),_start:d.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,n){let s=Math.max(e,t||0);return n?Math.min(s,n):s},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let n=this._start;if(!n||!this._prevElem||!this._nextElem)return;let s=this.vertical?e:t,i=(this.vertical?n.prevW:n.prevH)+(this.vertical?n.nextW:n.nextH),o=this._clamp((this.vertical?n.prevW:n.prevH)+s,this.minPrev,this.maxPrev),r=i-o;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),o=i-r),!(o<=0||r<=0)&&(this._prevElem.style.flexBasis=`${o}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?l`<span>${this.label}</span>`:null}});var Al=P({tag:"lc-draggable",style:!0,props:{"dragged-id":d.string(),handle:"",target:d.string(),onDragged:d.function(),_lastDownTarget:d.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(n=>this.handleDragStart(n)),t=(n=>this.handleDragEnd(n));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let n=(s=>{this._lastDownTarget=s.target});this.addEventListener("mousedown",n,!0),this.$own(()=>this.removeEventListener("mousedown",n,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Il=P({tag:"lc-droparea",style:!0,props:{_dropIndex:d.number({reactive:!1,defaultValue:-1}),onDropped:d.function(),"droparea-id":d.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),n=this.handleDragEnter.bind(this),s=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",n),this.addEventListener("dragleave",s),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",n),this.removeEventListener("dragleave",s)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),n=this["droparea-id"],s={draggedId:t,targetId:n,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(s),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),n=this.direction==="horizontal",s=t.length;for(let a=0;a<t.length;a++){let c=t[a].getBoundingClientRect();if(n){let m=c.left+c.width/2;if(e<m){s=a;break}}else{let m=c.top+c.height/2;if(e<m){s=a;break}}}this._dropIndex=s;let i=this.getBoundingClientRect(),o;if(t.length===0)o=4;else if(s<t.length){let a=t[s].getBoundingClientRect();o=n?a.left-i.left:a.top-i.top}else{let c=t[t.length-1].getBoundingClientRect();o=n?c.right-i.left:c.bottom-i.top}let r=n?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${o}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Pl=P({tag:"lc-flex",style:!0,props:{direction:d.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:d.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:d.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:d.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:d.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var Ki=/^[a-z][a-z0-9-]*$/,Rm=/stroke-width="[\d.]+"/g;var jm=({body:e,width:t,height:n},{solid:s=!1,bold:i=!1}={})=>{let o=e.replaceAll("currentColor","#000"),r=s?o.replaceAll('fill="none"','fill="#000"'):o,a=i?r.replace(Rm,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${n}">${a}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},Om=({body:e})=>e.includes('fill="none"'),Dm=({body:e})=>/stroke-width="[\d.]+"/.test(e),Rl=(e,t,{solid:n=!1,bold:s=!1}={})=>{if(!Ki.test(e)||n&&!Om(t)||s&&!Dm(t))return"";let i=`:where(.lc-icon,lc-icon)[name="${e}"]${n?"[solid]":""}${s?"[bold]":""}`,o=jm(t,{solid:n,bold:s});return n||s?`${i}{--lc-icon-mask:url("${o}")}`:`${i}{--lc-icon-mask:url("${o}");--lc-icon-paint:currentColor}`};var jl=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Yi=e=>typeof e=="string"&&Ki.test(e),Ol=new Map,Xi=new Set,Dl=new Set,pn=null,hs="",Ll=e=>`@layer light-components {
${e}
}`,zl=()=>{let e=globalThis.document;return pn||!e||typeof CSSStyleSheet>"u"||(pn=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,pn]),pn};var Lm=e=>{if(Dl.has(e))return;let t=zl();t&&(Dl.add(e),hs+=`${jl(e)}
`,t.replaceSync(Ll(hs)))},zm=e=>{let t=Ol.get(e);return t||Ol.set(e,t=kt.load?kt.load(e):Promise.resolve(null)),t},Gi=new Set,Fm=(e,t)=>{let n=globalThis.document;if(Gi.has(t)||!n||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let s=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Gi.has(t)||kt.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Gi.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});n.readyState==="complete"?s():globalThis.addEventListener("load",s,{once:!0})},Fl=(e,t)=>t?`${e}[${t}]`:e,Nl=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],Nm=async(e,t,n)=>{let s=await zm(e),i=zl();if(!s||!i)return;let o="";for(let r of Nl(t,n)){let a=Fl(e,r);if(Xi.has(a))continue;Xi.add(a);let c=Rl(e,s,{solid:r==="solid",bold:r==="bold"});c&&(o+=`${c}
`)}o&&(hs+=o,i.replaceSync(Ll(hs)))},Vl=P({tag:"lc-icon",style:!0,props:{name:d.string(),solid:d.boolean(),bold:d.boolean(),size:d.string(),color:d.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,n=!1){if(Yi(e)&&!kt.load&&Fm(this,e),!(!Yi(e)||!kt.load||Nl(t,n).every(s=>Xi.has(Fl(e,s)))))return $r(Nm(e,t,n),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},s=>console.error(`Error drawing icon: ${e}`,s))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&Lm(this.size)},render(){return this.name&&!Yi(this.name)?this.name:null}});var ql=P({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:d.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:d.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:d.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:d.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:d.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:d.string(),heading:d.string(),ariaLabel:d.string()},_click(e){if(!this.href)return;let t=e.composedPath(),n=this.querySelector(":scope > a[part~=lc-card-link]"),s=n?t.indexOf(n):-1;if(t.slice(0,s===-1?t.length:s).some(o=>o instanceof Element&&o.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();je.click(e)},render(){let e=l`
      ${this.heading||this.icon?l`<div part="lc-card-header lc-card-header-row">
              ${this.icon?l`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?l`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:l`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?l`<a part="lc-card-link" href=${je.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var Vm=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,xe=e=>{let t=String(e??"").trim().match(Vm);if(!t)return{hex:"",alpha:null};let n=t[1].toLowerCase();n.length<=4&&(n=[...n].map(i=>i+i).join(""));let s=n.length===8?Math.round(parseInt(n.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${n.slice(0,6)}`,alpha:s}},Ot=(e,t,n)=>{let{hex:s}=xe(e);if(!s)return"";if(!n||t===null||t>=1)return s;let i=Math.max(0,Math.min(1,t));return`${s}${Math.round(i*255).toString(16).padStart(2,"0")}`},Bl=(e,t)=>{let n=xe(e),s=xe(t);return n.hex!==""&&n.hex===s.hex&&(n.alpha??1)===(s.alpha??1)};var Ul=P({mixins:[Ae],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:d.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=xe(this.value);this._commit(Ot(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=xe(this._draft);if(!t.hex)return;let{alpha:n}=xe(this.value);this._commit(Ot(t.hex,t.alpha??n,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=xe(this._draft);if(t.hex){let{alpha:n}=xe(this.value);this._commit(Ot(t.hex,t.alpha??n,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=xe(this.value),n=Number(e.target.value);this._commit(Ot(t||"#000000",n/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=xe(e);this._commit(Ot(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=xe(this.value),n=Math.round((t??1)*100),s=this._draft||this.value,i=this._locked();return l`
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
        ${this.alpha?l`
            <input
              type="range"
              class="lc-color-picker-alpha"
              min="0"
              max="100"
              step="1"
              .value=${String(n)}
              ?disabled=${i}
              aria-label=${G("lc-color-picker","opacity")}
              @input=${this._onAlpha}
              @change=${this._onAlpha}
            />
            <span class="lc-color-picker-percent">${n}%</span>
          `:D}
        ${this.allowClear&&this.value?l`<button type="button" class="lc-color-picker-clear" aria-label=${G("lc-color-picker","clear")} ?disabled=${i} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:D}
      </div>
      ${this.swatches.length?l`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${G("lc-color-picker","swatches")}>
            ${this.swatches.map(o=>l`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${Bl(o,this.value)?"true":"false"}
                aria-label=${o}
                style="--lc-color-picker-value: ${xe(o).hex||"transparent"}; --lc-color-picker-opacity: ${xe(o).alpha??1}"
                ?disabled=${i}
                @click=${()=>this._pickSwatch(o)}
              ></button>
            `)}
          </div>
        `:D}
    `}});var gs=({events:e="click",capture:t=!0,defer:n=!0}={})=>pe({connected(){let s=Array.isArray(e)?e:[e],i=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},o=()=>{if(!(typeof document>"u"))for(let r of s)document.addEventListener(r,i,{capture:t}),this.$own(()=>document.removeEventListener(r,i,{capture:t}))};if(n){let r=setTimeout(o,0);this.$own(()=>clearTimeout(r))}else o()}});var qm=0,Hl=!1,Bm=e=>{if(e.key!=="Escape")return;let t=$e.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},Wl=()=>{document.body.style.overflow=$e.stack.value.some(e=>e.lockScroll)?"hidden":""},$e={stack:ue([]),open(e,{dismiss:t,dismissible:n=!0,lockScroll:s=!1,restoreFocus:i=!0}={}){Hl||(document.addEventListener("keydown",Bm,!0),Hl=!0);let o=document.activeElement,r=i&&o instanceof HTMLElement?o:null,a=`ov${qm+=1}`;return $e.stack.value=[...$e.stack.value,{id:a,host:e,dismiss:t,dismissible:n,lockScroll:s,opener:r}],Wl(),a},close(e){let t=$e.stack.value.find(n=>n.id===e);t&&($e.stack.value=$e.stack.value.filter(n=>n.id!==e),Wl(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&$e.stack.value.at(-1)?.id===e},closeTop(){$e.close($e.stack.value.at(-1)?.id??null)}};var bs=({prop:e="open",lockScroll:t=!1,restoreFocus:n=!0,dismissible:s}={})=>pe({props:{_overlayId:d.string({attribute:!1,defaultValue:null})},updated({changedProps:i}){if(!i.has(e))return;let o=this;this[e]&&!this._overlayId?this._overlayId=$e.open(this,{lockScroll:t,restoreFocus:n,dismissible:s??typeof o.onEscape=="function",dismiss:()=>o.onEscape?.()}):!this[e]&&this._overlayId&&($e.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&($e.close(this._overlayId),this._overlayId=null)}});var Um=["top","bottom","left","right"],ys=(e,t="center")=>{let[n,s]=String(e??"").split("-"),i=Um.includes(n)?n:"bottom";return{side:i,align:s==="left"||s==="top"||s==="start"?"start":s==="right"||s==="bottom"||s==="end"?"end":i==="left"||i==="right"?"center":t}},Kl=(e,t,n,s)=>{let i=e+t>n?n-t-s:e;return i<s?s:i},vs=({trigger:e,floating:t,side:n,align:s,offset:i=0,viewport:o,gutter:r=8})=>{let a=(f,v,g)=>s==="center"?f+v/2-g/2:s==="end"?f+v-g:f,c=0,m=0;return n==="top"||n==="bottom"?(c=n==="bottom"?e.bottom+i:e.top-t.height-i,m=a(e.left,e.width,t.width)):(m=n==="right"?e.right+i:e.left-t.width-i,c=a(e.top,e.height,t.height)),{left:Kl(m,t.width,o.width,r),top:Kl(c,t.height,o.height,r)}};var ws=pe({mixins:[gs(),bs()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:d.object({reactive:!1,defaultValue:null}),_reposition:d.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:n}=ys(this.position,"start"),{top:s,left:i}=vs({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:n,offset:this.offset,viewport:{width:Ne.width,height:Ne.height}});this.style.top=`${s}px`,this.style.left=`${i}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=Ne.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var Dt=(e,t,n,{wrap:s=!1,orientation:i="vertical",homeEnd:o=!1}={})=>{if(n<=0)return null;if(o&&e==="Home")return t===0?null:0;if(o&&e==="End")return t===n-1?null:n-1;let r=i!=="horizontal",a=i!=="vertical",c=r&&e==="ArrowDown"||a&&e==="ArrowRight";if(!c&&!(r&&e==="ArrowUp"||a&&e==="ArrowLeft"))return null;if(t<0)return c?0:s?n-1:0;let f=c?1:-1,v=s?(t+f+n)%n:Math.min(n-1,Math.max(0,t+f));return v===t?null:v};var Yl=P({mixins:[ws],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:d.array(),content:d.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:d.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(i=>this._handleMenuClick(i)),t=(i=>this._handleKeydown(i)),n=()=>document.addEventListener("keydown",t,!0),s=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",n),this.addEventListener("popover-close",s),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",n),this.removeEventListener("popover-close",s),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let n=document.activeElement,s=n instanceof HTMLElement?t.indexOf(n):-1,i=Dt(e.key,s,t.length,{wrap:!0});i!==null&&t[i].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let n=e.target.closest("a, button");n&&!n.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return l`${this.content()}`;if(!this.items?.length)return l`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return l`
      ${this.items.map(t=>t.divider?l`<hr />`:t.header!=null?l`<div class="dropdown-header">${t.header}</div>`:l`
          <button type="button"
            class="lc-dropdown-item ${t.danger?"is-danger":""}"
            role="menuitem"
            ?disabled=${t.disabled}
            @click=${n=>this._pickItem(t,n)}
          >
            ${e?l`<span class="lc-dropdown-check">${t.checked?l`<lc-icon name="check" size="12"></lc-icon>`:""}</span>`:""}
            ${t.icon?l`<lc-icon name=${t.icon} size="13"></lc-icon>`:""}
            <span class="lc-dropdown-label">${t.label}</span>
          </button>
        `)}
    `}});var Gl={sm:22,md:30,lg:40},Xl=P({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:d.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return l`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?l`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${Gl[this.size]||Gl.md}></lc-icon></div>`:D}
        ${this.title?l`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?l`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var Ql=P({tag:"lc-join",props:{orientation:d.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var Jl=P({tag:"lc-label",props:{for:d.string(),text:d.string(),required:!1,inline:!1},style:!0,render(){return l`
      <label class="label" for=${this.for||""}>${this.text}${this.required?l`<span class="label-required">*</span>`:""}</label>
    `}});var xs=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Qi=(e,t)=>{let n=e;for(let s of xs(t)){if(n==null||typeof n!="object")return;n=n[s]}return n},Zl=(e,t,n)=>{let s=xs(t);if(!s.length)return e;let i=e;for(let o=0;o<s.length-1;o++){let r=s[o],a=i[r];(a==null||typeof a!="object")&&(i[r]=typeof s[o+1]=="number"?[]:{}),i=i[r]}return i[s[s.length-1]]=n,e};var ks=e=>xs(e).join("."),Lt=new Map,ec={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},se=(e,t)=>{Lt.set(e,t)},tc=e=>Lt.get(e);var nc=e=>{let t=new Set,n=s=>{let i=s.cmsType||s.type,o=ec[i]??(Lt.has(i)?[]:ec.text);for(let r of o)t.add(r);if(s.type==="object")for(let r of s.fields||[])n(r);if(s.type==="array"){s.itemField&&n(s.itemField);for(let r of s.itemFields||[])n(r)}};for(let s of e)n(s);return t},$s=(e,t,n=()=>{},s=l)=>(Lt.get(e.cmsType||e.type)||Lt.get("text"))(e,t,n,s),Pe=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let n=e.target;return n?.type==="checkbox"?!!n.checked:n?.value},Zi=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Hm=(e,t="")=>((n,s,i,o)=>o`
    <lc-input
      @input=${r=>i(Pe(r))}
      @change=${r=>i(Pe(r))}
      type=${e}
      name=${n.name}
      label=${n.label}
      value=${s??""}
      ?required=${n.required}
      ?disabled=${n.disabled}
      ?readonly=${n.readonly}
      placeholder=${n.placeholder||t}
      prefix=${n.prefix||""}
      inputmode=${n.inputmode||D}
      autocomplete=${n.autocomplete||D}
      autocapitalize=${n.autocapitalize||D}
      .min=${n.min??null}
      .max=${n.max??null}
      .step=${n.step??(e==="number"?"any":null)}
    ></lc-input>
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])se(e,Hm(e,t));se("color",(e,t,n,s)=>s`
  <lc-color-picker
    @input=${i=>n(Pe(i))}
    @change=${i=>n(Pe(i))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Zi(e.options).map(i=>String(i.value))}
  ></lc-color-picker>
`);se("week-hours",(e,t,n,s)=>s`
  <lc-week-hours
    @change=${i=>n(Pe(i))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);se("textarea",(e,t,n,s)=>s`
  <lc-textarea
    @input=${i=>n(Pe(i))}
    @change=${i=>n(Pe(i))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);se("select",(e,t,n,s)=>s`
  <lc-select
    @change=${i=>n(Pe(i))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${Zi(e.options)}
  ></lc-select>
`);se("multi-select",(e,t,n,s)=>s`
  <lc-select
    @change=${i=>n(Pe(i))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Zi(e.options)}
  ></lc-select>
`);var sc=((e,t,n,s)=>s`
  <lc-checkbox
    @change=${i=>n(Pe(i))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);se("checkbox",sc);se("switch",sc);se("file",(e,t,n,s)=>s`
  <lc-file-upload
    @change=${i=>n(i.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);se("files",(e,t,n,s)=>s`
  <lc-file-upload
    @change=${i=>n(i.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    multiple
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${Array.isArray(t)?t:t==null?[]:[t]}
  ></lc-file-upload>
`);se("json",(e,t,n,s)=>s`
  <lc-textarea
    @input=${i=>n(Pe(i))}
    @change=${i=>n(Pe(i))}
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
`);var Ji=(e,t,n,s,i)=>{let o=e.errors??{},r=o[ks(t.name)],a={...t,errors:o};return r?i`
    <div class="form-field has-error">
      ${$s(a,n,s,i)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:$s(a,n,s,i)};se("object",(e,t,n,s)=>{let i=(e.fields||[]).map(o=>Ji(e,{...o,name:`${e.name}.${o.name}`},Qi(t,o.name),r=>n({...t&&typeof t=="object"?t:{},[o.name]:r}),s));return e.collapsible?s`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${i}</div>
      </lc-accordion>
    `:s`
    <fieldset class="lc-form-group">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${i}
    </fieldset>
  `});se("array",(e,t,n,s)=>{let i=Array.isArray(t)?t:[],o=e.itemFields||[],r=!o.length&&e.itemField?e.itemField:null,a=()=>r?r.defaultValue??null:Object.fromEntries(o.map(g=>[g.name,g.defaultValue??null])),c=(g,$)=>n(i.map((S,_)=>_===g?$:S)),m=(g,$)=>{let S=g+$;if(S<0||S>=i.length)return;let _=[...i];[_[g],_[S]]=[_[S],_[g]],n(_)},f=e.max!=null&&i.length>=Number(e.max),v=e.emptyLabel??G("lc-field","nothingYet");return s`
    <fieldset class="lc-form-list">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${i.length===0&&v?s`<p class="lc-form-list-empty">${v}</p>`:""}
      ${i.map((g,$)=>s`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?Ji(e,{...r,name:`${e.name}[${$}]`,label:r.label||""},g,S=>n(i.map((_,w)=>w===$?S:_)),s):o.map(S=>Ji(e,{...S,name:`${e.name}[${$}].${S.name}`},Qi(g,S.name),_=>c($,{...g&&typeof g=="object"?g:{},[S.name]:_}),s))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${$===0}
              @click=${()=>m($,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${$===i.length-1}
              @click=${()=>m($,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>n(i.filter((S,_)=>_!==$))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${f||e.disabled}
          @click=${()=>n([...i,a()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(g=>s`
          <lc-button size="sm" ghost icon=${g.icon||D} title=${g.title||g.label}
            ?disabled=${e.disabled}
            @click=${()=>g.onClick?.(i)}>${g.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var Wm=new Set(Lt.keys()),ic=e=>Wm.has(e.cmsType||e.type);var rc=null,ac=e=>{rc=e},oc=new Map,lc=e=>{let t=rc,n=globalThis.customElements;if(t===null||n===void 0)return null;let s=e.filter(i=>n.get(i)===void 0);return s.length===0?null:Promise.all(s.map(i=>{let o=oc.get(i);if(o!==void 0)return o;let r=t(i);return oc.set(i,r),r})).then(()=>{})};var eo="lc-form",cc="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",mn=(e,t,n)=>{t.includes(".")||t.includes("[")?Zl(e,t,n):e[t]=n},_s=e=>String(e).padStart(2,"0"),Km=/^\d{4}-\d{2}-\d{2}$/,Ym=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,dc=(e,t=!1)=>{if(typeof e=="string"){if(Km.test(e))return t?`${e}T00:00`:e;if(Ym.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let n=new Date(e);if(Number.isNaN(n.getTime()))return e;let s=`${n.getFullYear()}-${_s(n.getMonth()+1)}-${_s(n.getDate())}`;return t?`${s}T${_s(n.getHours())}:${_s(n.getMinutes())}`:s},uc=P({tag:"lc-form",style:!0,props:{fields:d.array({defaultValue:[]}),data:d.object({defaultValue:{}}),loading:!1,typeHandlers:d.object({attribute:!1,defaultValue:{}}),errors:d.object({defaultValue:{}}),layout:d.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:d.object({attribute:!1,defaultValue:()=>({})}),_loads:d.object({reactive:!1,defaultValue:()=>new Map}),_refusing:d.boolean({reactive:!1,defaultValue:!1}),_pendingControls:d.boolean({reactive:!1,defaultValue:!1}),_controlLoad:d.number({reactive:!1,defaultValue:0})},events:{"field-change":d.object({name:d.string(),value:d.any(),values:d.object()}),"form-invalid":d.object({errors:d.object()}),"form-submit":d.object()},connected(){for(let n of this.fields||[])n.loadOptions&&this.loadFieldOptions(n);let e=n=>this._onControlEdit(n),t=n=>this._onControlInvalid(n);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=lc([...nc(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,n=t?.getAttribute?.("name")||t?.name;if(!n)return;let s=this.getFieldConfig(n);s.name&&(this.errors={...this.errors,[n]:t.validationMessage||G(eo,"required",{label:s.label||n})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let n of this.visibleFields()){if(!n.required)continue;let s=e[n.name];(s==null||s===""||Array.isArray(s)&&s.length===0)&&(t[n.name]=G(eo,"required",{label:n.label||n.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${cc}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:n}=e;if(!n)return!0;let s=t??this.data;return typeof n=="function"?!!n(s):!!s[n]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let n=t.dependsOn;!n||!(Array.isArray(n)?n:[n]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let n=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:n,error:""}};try{let s=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:s||[],error:""}}}catch(s){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:s instanceof Error?s.message:G(eo,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let n=this._options[e.name],s=n?.options??[],i=Array.isArray(t)?t:t===""||t==null?[]:[t],o=new Set(s.map(a=>typeof a=="object"?a.value:a)),r=i.filter(a=>!o.has(a)).map(a=>({value:a,label:String(a)}));return{...e,options:[...s,...r],disabled:e.disabled||!!n?.loading,...n?.error?{help:n.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},n=new Set(this.visibleFields().map(s=>s.name));for(let s of this.fields||[])n.has(s.name)&&(s.cmsType||s.type==="object"||s.type==="array"||this.typeHandlers[s.type]?.render)&&this.data[s.name]!==void 0&&(t[s.name]=this.data[s.name]);return e.forEach(s=>{let i=s.closest(cc);if(i&&i!==s)return;let o=s.getAttribute("name")||s.name;if(!o||!n.has(o))return;let r=s.tagName.toLowerCase(),a=this.getFieldConfig(o);if(r==="lc-checkbox"||r==="lc-switch"||s.type==="checkbox"){mn(t,o,s.checked===!0);return}if(s.type==="number"||s.getAttribute("type")==="number"){let f=s.value;mn(t,o,f!==""&&f!==null&&f!==void 0?parseFloat(String(f)):null);return}if(r==="lc-file-upload"){mn(t,o,s.value??(a.type==="files"?[]:null));return}if(s.multiple||s.hasAttribute("multiple")||a.type==="multi-select"){let f=s.value;mn(t,o,Array.isArray(f)?f:f&&f!==""?[f]:[]);return}let m=s.value;mn(t,o,m===""||m===void 0?null:m)}),t},serialize(e){let t={...e};for(let n of this.fields||[]){let s=t[n.name];if(s!=null&&!(n.type==="file"||n.type==="files")){if(this.typeHandlers[n.type]){t[n.name]=this.typeHandlers[n.type].serialize?.(s,n)??s;continue}switch(n.type){case"json":if(typeof s=="string")try{t[n.name]=JSON.parse(s)}catch{}break;case"textarea":if(n.name.includes("json")||typeof n.defaultValue=="object")try{t[n.name]=JSON.parse(s)}catch{}break;case"number":typeof s=="string"&&(t[n.name]=s===""?null:parseFloat(s)||0);break;case"switch":case"checkbox":typeof s=="string"&&(t[n.name]=s==="true"||s==="1");break}}}return t},deserialize(e){let t={...e};for(let n of this.fields||[]){let s=t[n.name];if(s!==void 0){if(this.typeHandlers[n.type]){t[n.name]=this.typeHandlers[n.type].deserialize?.(s,n)??s;continue}switch(n.type){case"json":typeof s!="string"&&(t[n.name]=JSON.stringify(s,null,2));break;case"textarea":(Array.isArray(s)||typeof s=="object"&&s!==null)&&(t[n.name]=JSON.stringify(s,null,2));break;case"date":s&&(t[n.name]=dc(s));break;case"datetime-local":s&&(t[n.name]=dc(s,!0));break}}}return t},_onControlEdit(e){let t=e.target,n=t?.getAttribute?.("name")||t?.name;!n||!this.getFieldConfig(n).name||queueMicrotask(()=>this._announceEdit(n))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let n=this.collectFormData(),s=this.serialize(n);this.$emit("form-submit",s)},renderField(e,t){let n=this.typeHandlers[e.type]?.render;if(n)return n(e,t,o=>this._fieldChanged(e,o));let i=e.type==="object"||e.type==="array"||!!(e.cmsType&&tc(e.cmsType))?o=>this._fieldChanged(e,o):()=>queueMicrotask(()=>this._announceEdit(e.name));return $s(e,t,i,l)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([n,s])=>[ks(n),String(s)]));return l`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(n=>{let s=e[n.name],i={...this._withOptions(n,s),errors:t},o=t[ks(i.name)],r=i.help||i.description;return l`
            <div class="form-field ${i.class||""} ${o?"has-error":""}">
              ${i.label&&!ic(i)?l`<lc-label text=${i.label} ?required=${i.required}></lc-label>`:""}
              ${this.renderField(i,s)}
              ${r?l`<small class="form-hint">${r}</small>`:""}
              ${o?l`<span class="form-error" role="alert">${o}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var pc=P({mixins:[Ae],tag:"lc-input",props:{type:d.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:d.string(),min:d.any({defaultValue:null}),max:d.any({defaultValue:null}),step:d.any({defaultValue:null}),prefix:"",ariaLabel:d.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=l`<input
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
      />`;return l`
      ${this.label?l`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      ${this.prefix?l`<span class="input-affixed" style=${`--lc-input-prefix-chars:${[...this.prefix].length}`}><span class="input-prefix" aria-hidden="true">${this.prefix}</span>${t}</span>`:t}
    `}});var mc=P({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:d.boolean(),static:!1},events:{select:d.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&je.click(e),this.$emit("select",{href:this.href})},render(){let e=l`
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
      </slot>`;return this.static?l`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?l`<a part="lc-list-row-row" href=${je.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:l`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var fc=P({tag:"lc-media-card",style:!0,props:{src:d.string(),alt:d.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:d.boolean({attribute:!1})},events:{close:d.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(n=>n.nodeType===Node.ELEMENT_NODE||(n.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return l`
      <div part="lc-media-card-media" class="media" style="aspect-ratio:${this.aspect}">
        ${this.src?l`<img part="lc-media-card-image" src=${this.src} alt=${this.alt||""} loading="lazy" />`:D}
        ${this.scrim?l`<div part="lc-media-card-scrim" class="scrim"></div>`:D}
        <div part="lc-media-card-top" class="top"><slot name="top"></slot></div>
        ${this.closable?l`<button
              type="button"
              part="lc-media-card-close"
              class="close"
              aria-label=${G("lc-media-card","close",{label:this.alt})}
              @click=${this._close}
            ><lc-icon name="x" size="xs"></lc-icon></button>`:D}
        <div part="lc-media-card-bottom" class="bottom"><slot name="bottom"></slot></div>
      </div>
      <div part="lc-media-card-body" class="body" ?hidden=${!this._hasBody}><slot @slotchange=${e=>this._onBodyChange(e)}></slot></div>
    `}});var hc=P({mixins:[bs({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:d.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:d.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:d.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let n=e.getBoundingClientRect();n.top<=t.clientY&&t.clientY<=n.top+n.height&&n.left<=t.clientX&&t.clientX<=n.left+n.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return l`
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
        ${this.caption?l`<div part="lc-modal-caption">${this.caption}</div>`:""}
      </dialog>
    `}});var Gm=350,Xm=45,gc=P({mixins:[Ae],tag:"lc-number-input",props:{_holdTimer:d.object({reactive:!1,defaultValue:null}),value:d.number({defaultValue:null}),min:d.number({defaultValue:null}),max:d.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,n=()=>{t+=1;let s=t<8?1:t<16?4:10;this.nudge(e*this.step*s),this._holdTimer=setTimeout(n,Math.max(Xm,200-t*12))};this._holdTimer=setTimeout(n,Gm)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let n=t;this.min!==null&&(n=Math.max(this.min,n)),this.max!==null&&(n=Math.min(this.max,n)),n=Number(n.toFixed(10)),n!==this.value&&(this.value=n,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,n=this.max!==null&&e>=this.max;return l`
      <div class="stepper-row">
        ${this.label?l`<span class="stepper-label">${this.label}</span>`:""}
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
            ${this.editing?l`<input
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
                />`:this.display?this.display:l`<button
                    type="button"
                    class="stepper-read"
                    style="font:inherit;color:inherit;background:transparent;border:none;padding:0;cursor:text"
                    aria-label=${G("lc-number-input","edit",{label:this.label})}
                    ?disabled=${this.disabled||this.readonly}
                    @click=${()=>this._startEdit()}
                  >${this.value}${this.unit?l`<span class="stepper-unit">${this.unit}</span>`:""}</button>`}
          </span>
          <button
            type="button"
            class="stepper-button"
            aria-label=${G("lc-number-input","raise",{label:this.label})}
            ?disabled=${this.disabled||this.readonly||n}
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
    `},render(){let e=this.name?l`<input type="hidden" name=${this.name} .value=${this.value==null?"":String(this.value)} />`:D;return this.stepper?l`${this._renderStepper()}${e}`:l`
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
        ${this.showButtons?l`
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
    `}});var bc=P({mixins:[ws],tag:"lc-popover",style:!0,props:{arrow:!0}});var yc=P({tag:"lc-progress-bar",props:{value:0,max:100,variant:d.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return l`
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
    `}});var vc=P({tag:"lc-segmented",props:{options:d.array({defaultValue:[]}),value:"",values:d.array({defaultValue:[]}),multiple:!1,disabled:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:d.object({value:d.string(),values:d.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let n=this._options().map(i=>i.value),s=[...n.filter(i=>t.has(i)),...[...t].filter(i=>!n.includes(i))];this.values=s,this.$emit("change",{value:e,values:s})},render(){let e=this._options(),t=this.multiple;return l`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||D} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(n=>{let s=this._isOn(n.value);return l`
          <button
            type="button"
            role=${t?D:"radio"}
            aria-checked=${t?D:s?"true":"false"}
            aria-pressed=${t?s?"true":"false":D}
            class="segmented-option${s?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(n.value)}
            aria-label=${n.icon?String(n.label??n.value):D}
            title=${n.icon?String(n.label??n.value):D}
          >${n.icon?l`<lc-icon name=${n.icon} size="14"></lc-icon>`:n.label??n.value}${n.count?l`<span class="segmented-count">${n.count}</span>`:D}</button>`})}
      </div>`}});var wc=P({tag:"lc-sidebar-section",style:!0,props:{label:"",count:d.number({defaultValue:null}),collapsed:!1,fill:!1,static:d.boolean(),icon:"",size:d.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:d.object({collapsed:d.boolean()})},render(){let e=this.size==="md"?"16":"11",t=l`
      ${this.icon?l`<lc-icon name=${this.icon} size=${e}></lc-icon>`:""}
      <span part="lc-sidebar-section-label">${this.label}</span>
      ${this.count!=null?l`<lc-badge size="xs">${this.count}</lc-badge>`:""}
    `;return l`
      <div part="lc-sidebar-section-header">
        ${this.static?l`<div part="lc-sidebar-section-heading">${t}</div>`:l`<button type="button" part="lc-sidebar-section-toggle"
                @click=${()=>this.$emit("toggle",{collapsed:!this.collapsed})}>
                <lc-icon name=${this.collapsed?"chevron-right":"chevron-down"} size=${this.size==="md"?"14":"10"} part="lc-sidebar-section-chevron"></lc-icon>
                ${t}
              </button>`}
        <div part="lc-sidebar-section-actions" @click=${n=>n.stopPropagation()}>
          <slot name="actions"></slot>
        </div>
      </div>
      <div part="lc-sidebar-section-body" ?hidden=${this.collapsed&&!this.static}>
        <slot></slot>
      </div>
    `}});var xc=P({mixins:[Ae],tag:"lc-slider",props:{_dragging:d.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),n=this.value.toString();t&&t.value!==n&&(t.value=n)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,n=this.value+e*this.step,s=Math.min(this.max,Math.max(this.min,Number(n.toFixed(t))));s!==this.value&&(this.value=s,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,n){let s=e<0?this.value<=this.min:this.value>=this.max;return l`
      <button
        type="button"
        class="slider-step"
        aria-label=${t}
        ?disabled=${this.disabled||s}
        @click=${()=>this._nudge(e)}
      >${n}</button>`},render(){let e=l`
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
      />`;return this.steppers?l`
      <div class="slider-row">
        ${this._stepper(-1,"Decrease","\u2212")}
        ${e}
        ${this._stepper(1,"Increase","+")}
      </div>`:e}});var $c=P({mixins:[fs({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:d.string(),maxSize:d.string(),minSecondary:"50px",primarySize:d.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:d.string(),resizable:!1,_primaryPanel:d.object({reactive:!1,defaultValue:null}),_secondaryPanel:d.object({reactive:!1,defaultValue:null}),_start:d.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let n=this._parseSize(e);return n?n.unit==="px"?n.value:n.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let n=this._start;if(!n)return;let s=this.direction==="horizontal"?e:t,i=n.primaryPx+s,o=this._toPixels(this.minSize,n.containerSize),r=this._toPixels(this.maxSize,n.containerSize);o!==null&&(i=Math.max(o,i)),r!==null&&(i=Math.min(r,i)),i=Math.min(i,n.containerSize-(this._toPixels(this.minSecondary,n.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${i}px`,this._secondaryPanel.style.flexBasis=`${n.containerSize-i}px`),this.primarySize=`${i}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return l`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var kc=["aria-label","aria-labelledby","aria-describedby"],_c=P({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:d.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:kc}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of kc){let n=this.getAttribute(t);n===null?e.removeAttribute(t):e.setAttribute(t,n)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return l`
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
    `}});var Qm="lc-tabs",Sc=P({tag:"lc-tabs",props:{_tabsBaseId:d.string({reactive:!1,defaultValue:""}),_raf:d.number({reactive:!1,defaultValue:0}),_suppressClick:d.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:d.array({attribute:!1,defaultValue:[],itemType:{id:d.string(),label:d.string(),icon:d.string(),badge:d.string(),closable:d.boolean(),disabled:d.boolean()}}),variant:d.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:d.boolean(),responsive:d.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":d.number(),"tab-close":d.object(),"tab-reorder":d.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let n=this._tabEls();if(!n.length)return;let i=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),o=t.composedPath(),r=n.find(m=>o.includes(m));if(i||!r)return;let a=n.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(a);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let m=this._reorderStep(t.key);if(m===0)return;let f=a+m;if(f<0||f>=n.length)return;t.preventDefault(),this._emitReorder(a,f);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let c=Dt(t.key,this.activeTab,n.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});c!==null&&(this.activeTab=c,this.updateActivePanels(),n[c].focus(),this.$emit("tab-change",c))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let n=e.closest("[data-lc-tab], [slot=tab]");return n instanceof HTMLElement?n:null},_indexFromPath(e,t){for(let n of e){let s=this._tabFromNode(n);if(s&&t.includes(s))return t.indexOf(s)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let n=this._tabEls();!n[e]||!n[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(n[e],e),toId:this._tabId(n[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(n=>{let s=n.getBoundingClientRect().width;s>t&&(t=s)}),!(t<=0)&&e.forEach(n=>{n.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],n=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||Fa("lc-tabs-"));let s=this._tabsBaseId;n.forEach((i,o)=>{let r=`${s}-tab-${o}`,a=`${s}-panel-${o}`;if(!i.hasAttribute("data-lc-tab")&&!i.dataset.lcId){let c=i.getAttribute("value")??i.getAttribute("data-id");c&&(i.dataset.lcId=c)}i.setAttribute("role","tab"),i.setAttribute("id",r),i.setAttribute("aria-selected",o===this.activeTab?"true":"false"),i.setAttribute("tabindex",o===this.activeTab?"0":"-1"),t[o]&&i.setAttribute("aria-controls",a),o===this.activeTab?i.setAttribute("active",""):i.removeAttribute("active")}),t.forEach((i,o)=>{let r=`${s}-panel-${o}`,a=`${s}-tab-${o}`;i.setAttribute("role","tabpanel"),i.setAttribute("id",r),n[o]&&i.setAttribute("aria-labelledby",a),t.length>1&&(o===this.activeTab?i.removeAttribute("hide"):i.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),n=this._indexFromPath(e.composedPath(),t);if(n===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let s=t[n];s.hasAttribute("disabled")||s.disabled||n!==this.activeTab&&(this.activeTab=n,this.updateActivePanels(),this.$emit("tab-change",n))},_onTabListClick(e){let t=e.composedPath().find(n=>n instanceof Element&&n.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let n=this._tabEls(),s=t instanceof Element?this._tabFromNode(t):null,i=s?n.indexOf(s):-1;i!==-1&&this._emitClose(i);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),n=this._indexFromPath(e.composedPath(),t);n===-1||!this._isClosable(t[n])||(e.preventDefault(),this._emitClose(n))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(g=>g instanceof Element&&g.matches?.("[part~=lc-tabs-close]")))return;let n=this._tabEls(),s=this._indexFromPath(t,n);if(s===-1)return;let i=n[s],o=i.closest("[part~=lc-tabs-item]")??i,r=e.clientX,a=e.clientY,c=null,m=!1,f=g=>{let $=g.clientX-r,S=g.clientY-a;if(!m&&Math.hypot($,S)<6)return;m||(m=!0,o.setAttribute("dragging","")),o.style.transform=this.vertical?`translateY(${S}px)`:`translateX(${$}px)`;let _=document.elementFromPoint(g.clientX,g.clientY),w=this._tabFromNode(_),u=w&&n.includes(w)?w:null;c&&c!==u&&c.removeAttribute("drag-over"),u&&u!==i&&u.setAttribute("drag-over",""),c=u===i?null:u},v=()=>{if(window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),o.removeAttribute("dragging"),o.style.transform="",c?.removeAttribute("drag-over"),!m||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!c||c===i))return;let g=n.indexOf(c);g!==-1&&g!==s&&this._emitReorder(s,g)};window.addEventListener("pointermove",f),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v)},_renderDataTab(e){return l`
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
          ${e.icon?l`<lc-icon name=${e.icon} size="sm"></lc-icon>`:D}
          <span class="label">${e.label}</span>
          ${e.badge?l`<span part="lc-tabs-badge" class="badge">${e.badge}</span>`:D}
        </div>
        ${e.closable?l`
            <button
              type="button"
              tabindex="-1"
              part="lc-tabs-close"
              class="close"
              aria-label=${G(Qm,"close",{label:e.label})}
            >
              <lc-icon name="x" size="xs"></lc-icon>
            </button>
          `:D}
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

    `}});var Mc=P({tag:"lc-tag",props:{variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:d.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return l`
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
                aria-label=${G("lc-tag","remove")}
              >
                <lc-icon name="x" size="xs"></lc-icon>
              </button>
            `:""}
      </span>
    `}});var Tc=P({mixins:[Ae,gs()],tag:"lc-select",style:!0,props:{options:d.array({defaultValue:[]}),multiple:d.boolean(),searchable:d.boolean(),max:0,open:d.boolean({attribute:!1}),search:d.string({attribute:!1,defaultValue:""}),highlightIndex:d.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(n=>{let s=this._optionOf(n);return s?this._getLabel(s):n}).join(", ");if(!this.value)return"";let e=this.options.find(n=>this._getValue(n)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],n=[];for(let s of this.options){let i=this._getLabel(s).toLowerCase();i.startsWith(e)||i.split(/[\s(/-]+/).some(o=>o.startsWith(e))?t.push(s):i.includes(e)&&n.push(s)}return[...t,...n]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let n=Dt(e.key,this.highlightIndex,t.length);n!==null&&(this.highlightIndex=n)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let n=this.selected;if(!n.includes(t)&&this._full())return;this._commit(n.includes(t)?n.filter(s=>s!==t):[...n,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(n=>n.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>l`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:n,label:s}=this,i=this.selectId,o=this.selected,r=this._full(),a=this._getFilteredOptions();return l`
      ${s?l`<div class="select-label-row"><lc-label for=${i} text=${s} ?required=${t}></lc-label>${this.max>0?l`<span class="select-count">${G("lc-select","count",{count:o.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${c=>{c.target===c.currentTarget&&(c.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${o.map(c=>{let m=this._optionOf(c),f=this._getLeading(m);return l`<lc-tag closable size="sm" class="select-tag" data-value=${c} ?disabled=${e}
            @close=${v=>{v.stopPropagation(),this._remove(c)}}>${f?l`<span slot="icon" class="select-leading">${f}</span>`:""}${m?this._getLabel(m):c}</lc-tag>`})}
        ${r?"":l`<input
          type="text"
          id=${i}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${n||G("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${c=>c.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!r?l`
          <div class="select-dropdown" role="listbox">
            ${a.length===0?l`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:a.map((c,m)=>{let f=this._getLeading(c);return l`<div
                  role="option"
                  data-value=${String(this._getValue(c))}
                  aria-selected=${this.isSelected(this._getValue(c))?"true":"false"}
                  class="select-option ${m===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(c))?"selected":""}"
                  @mousedown=${v=>{v.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=m}}
                >${f?l`<span class="select-leading">${f}</span>`:""}<span class="select-option-label">${this._getLabel(c)}</span>${this.isSelected(this._getValue(c))?l`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:D}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:n,label:s}=this,i=this.selectId,o=this._getFilteredOptions(),r=this.open?this.search:this._getSelectedLabel();return l`
      ${s?l`<lc-label for=${i} text=${s} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${i}
          .value=${r}
          ?disabled=${e}
          placeholder=${n||G("lc-select","search")}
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
            ${o.length===0?l`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:o.map((a,c)=>l`
                <div
                  class="select-option ${c===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(a))?"selected":""}"
                  @mousedown=${m=>{m.preventDefault(),this._selectOption(a)}}
                  @mouseenter=${()=>{this.highlightIndex=c}}
                >
                  ${this._getLeading(a)?l`<span class="select-leading">${this._getLeading(a)}</span>`:""}${this._getLabel(a)}
                </div>
              `)}
          </div>
        `:D}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:n,placeholder:s,name:i,label:o,options:r}=this,a=this.selectId;return l`
        ${o?l`<lc-label for=${a} text=${o} ?required=${n}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${a}
            name=${i||D}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${n}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${s&&!this.multiple&&!e&&!r.some(c=>String(this._getValue(c))==="")?l`<option value="" disabled selected hidden>
                  ${s}
                </option>`:""}
            ${r.map(c=>l`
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
    `}});var Cc=P({mixins:[Ae],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:d.number({defaultValue:null}),minlength:d.number({defaultValue:null}),resize:d.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return l`
      ${this.label?l`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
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
    `}});var Jm=["1/1","9/16","16/9","4/5","auto"],Ec=P({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:d.string({defaultValue:"1/1",enum:Jm}),size:d.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:d.object({}),close:d.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?l`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?l`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?l`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:D;return l`
      <div part="lc-tile-media" class="media" style="--lc-tile-aspect: ${this.aspect==="auto"?"auto":this.aspect.replace("/"," / ")}">
        <slot name="media">${e}</slot>
        <slot name="badge">${this.badge&&!this.loading?l`<span part="lc-tile-badge" class="badge">${this.badge}</span>`:D}</slot>
        <div part="lc-tile-actions" class="actions">
          ${this.closable?l`<button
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
        ${this.label||this.meta?l`<div part="lc-tile-footer" class="footer">${this.label?l`<span part="lc-tile-label" class="label">${this.label}</span>`:D}${this.meta?l`<span part="lc-tile-meta" class="meta">${this.meta}</span>`:D}</div>`:D}
      </slot>
    `}});var Ac=P({tag:"lc-toolbar",style:!0,props:{size:d.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:d.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:d.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var Zm=6,Ic=P({tag:"lc-tooltip",style:!0,props:{_parent:d.object({reactive:!1,defaultValue:null}),_showTimer:d.object({reactive:!1,defaultValue:null}),position:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:n}=ys(this.position),{top:s,left:i}=vs({trigger:e,floating:this.getBoundingClientRect(),side:t,align:n,offset:Zm,viewport:{width:Ne.width,height:Ne.height}});this.style.top=`${s}px`,this.style.left=`${i}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),n=()=>this.hide();for(let s of["mouseenter","focusin"])e.addEventListener(s,t);for(let s of["mouseleave","focusout"])e.addEventListener(s,n);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let s of["mouseenter","focusin"])e.removeEventListener(s,t);for(let s of["mouseleave","focusout"])e.removeEventListener(s,n);this._parent=null})}});var Pc=(e,t,n=!1)=>t?n||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var Rc=P({tag:"lc-link",style:!0,props:{content:d.object(),external:d.boolean(),skipRoute:d.boolean(),hideLabel:d.boolean(),disabled:d.boolean(),name:d.string(),alt:d.string(),label:d.string(),type:d.string(),href:d.string(),rel:d.string(),related:d.string(),ref:d.string(),icon:d.string(),iconSize:"md",tooltip:d.string(),tooltipPosition:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:d.boolean(),activeMatch:d.string(),exact:d.boolean(),confirmation:d.string(),popovertarget:d.string(),popovertargetaction:d.string(),tabindex:d.string(),ariaLabel:d.string(),ariaPressed:d.string()},_isActive(){return Pc(je.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(kr.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(je.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let n=this,s=this.popovertargetaction||"toggle";return s==="toggle"?t.toggle(n):s==="show"?t._open(n):s==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&je.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=je.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=l`
      ${this.icon?l`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?l`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,n=this.tabindex!=null?"-1":D,s=this.ariaLabel||this.alt||this.label||D;if(t)return l`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${s}
          aria-pressed=${this.ariaPressed||D}
          aria-current=${this.active?"true":D}
          aria-disabled=${this.disabled?"true":"false"}
          ?disabled=${this.disabled}
          type=${this.type==="submit"||this.type==="reset"?this.type:"button"}
          tabindex=${n}
        >
          ${e}
        </button>
      `;let i=this._getHref();return l`
      <a
        part="lc-link-anchor"
        href=${this.disabled?D:i||"#"}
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
        tabindex=${n}
      >
        ${e}
      </a>
    `}});var jc=P({tag:"lc-button",props:{variant:d.string(),primary:d.boolean(),secondary:d.boolean(),danger:d.boolean(),success:d.boolean(),ghost:d.boolean(),outline:d.boolean(),border:d.boolean(),flat:d.boolean(),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Oc=P({tag:"lc-editable",props:{isEditing:!1,value:d.string(),editingValue:d.string(),onSave:d.function(),size:d.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?l`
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
            `:l`
                <span
                    class="cursor-text ${this._textClass()} p-1 -m-1 rounded hover:bg-hover cursor-pointer"
                    @click=${this.startEditing.bind(this)}
                >
                    ${this.value}
                </span>
            `}});var to=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),ef=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},Dc=P({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(ef)},_keydown(e){let t=this._items(),n=t.findIndex(o=>o===e.target);if(n===-1)return;let s=t[n],i=null;if(e.key==="ArrowDown")i=t[n+1]??null;else if(e.key==="ArrowUp")i=t[n-1]??null;else if(e.key==="Home")i=t[0];else if(e.key==="End")i=t[t.length-1];else if(e.key==="ArrowRight")s._hasChildren()&&!s.expanded?to(s)?.click():i=t[n+1]??null;else if(e.key==="ArrowLeft")s._hasChildren()&&s.expanded?to(s)?.click():i=s.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")to(s)?.click();else return;e.preventDefault(),i&&(s.setAttribute("tabindex","-1"),i.setAttribute("tabindex","0"),i.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var tf=e=>/[^\x00-\x7F]/.test(e),Lc=P({tag:"lc-tree-item",props:{label:"",icon:"",expanded:d.boolean(),active:!1,modified:!1},events:{toggle:d.object(),select:d.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return l`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?tf(e)?l`<span class="glyph">${e}</span>`:l`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?l`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var Ss=(e,t=2)=>String(e).padStart(t,"0"),Ms=(e,t)=>{let n=Math.floor(e/36e5),s=Math.floor(e%36e5/6e4),i=Math.floor(e%6e4/1e3);return`${Ss(n)}:${Ss(s)}:${Ss(i)}${t}${Ss(Math.floor(e%1e3),3)}`},Fc=e=>(e.words||[]).map(t=>t.text).join(" "),Nc=(e,t=0)=>(e||[]).map((n,s)=>`${s+1}
${Ms(t+n.start,",")} --> ${Ms(t+n.end,",")}
${Fc(n)}`).join(`

`)+`
`,Vc=(e,t=0)=>`WEBVTT

`+(e||[]).map(n=>`${Ms(t+n.start,".")} --> ${Ms(t+n.end,".")}
${Fc(n)}`).join(`

`)+`
`,nf=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,zc=(e,t,n,s)=>Number(e)*36e5+Number(t)*6e4+Number(n)*1e3+Number(String(s).padEnd(3,"0")),qc=e=>{let t=[],n=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let s of n){let i=s.split(`
`).map(a=>a.trim()).filter(Boolean);if(!i.length)continue;/^\d+$/.test(i[0])&&i.shift();let o=i[0]&&nf.exec(i[0]);if(!o)continue;let r=i.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:zc(o[1],o[2],o[3],o[4]),endMs:zc(o[5],o[6],o[7],o[8]),text:r})}return t.sort((s,i)=>s.startMs-i.startMs)};var sf=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],of=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],no=e=>{let t=Math.floor(e/6e4),n=Math.floor(e%6e4/1e3),s=Math.floor(e%1e3/100);return`${t}:${String(n).padStart(2,"0")}.${s}`},Bc=e=>(e.words||[]).map(t=>t.text).join(" "),Uc=P({tag:"studio-captions-panel",style:!0,props:{clip:d.object(),slug:"",playheadMs:d.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:d.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&R.setCaptionPages(t.id,e)},_patchPage(e,t){let n=this._pages().map((s,i)=>i===e?{...s,...t}:s);this._patchPages(n)},_patchWord(e,t,n){let s=this._pages()[e];if(!s)return;let i=s.words.map((a,c)=>{if(c!==t)return a;let m={...a,...n};return n.emph===null&&delete m.emph,m}),o=Math.min(...i.map(a=>a.start)),r=Math.max(...i.map(a=>a.end));this._patchPage(e,{words:i,start:Math.min(s.start,o),end:Math.max(s.end,r)})},_seekTo(e){R.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],n=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!n.length)return;let s=n.length===t.words.length?t.words.map((i,o)=>({...i,text:n[o]})):$i(n,t.start,t.end);this._patchPage(e,{words:s})},_splitPage(e,t){let n=this._pages()[e];if(!n||t<=0||t>=n.words.length)return;let s=n.words.slice(0,t),i=n.words.slice(t),o=i[0].start,r=[...this._pages()];r.splice(e,1,{...n,words:s,end:o},{...n,words:i,start:o}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],n=this._localT();if(!t)return;let s=t.words.findIndex(i=>i.start>=n);this._splitPage(e,s)},_mergeWithNext(e){let t=this._pages(),n=t[e],s=t[e+1];if(!n||!s)return;let i={...n,words:[...n.words,...s.words],end:s.end},o=[...t];o.splice(e,2,i),this._patchPages(o)},_deletePage(e){this._patchPages(this._pages().filter((t,n)=>n!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;R.downloadBlob(new Blob([Nc(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;R.downloadBlob(new Blob([Vc(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let n=this.clip,s=qc(await t.text()),i=n?.start||0,o=s.map(r=>({start:r.startMs-i,end:r.endMs-i,text:r.text})).filter(r=>r.end>0).map(r=>{let a=Math.max(0,r.start);return{start:a,end:r.end,words:$i(r.text.split(/\s+/).filter(Boolean),a,r.end)}});if(!o.length)return void ne.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(o),ne.notify({title:"Captions imported",body:`${o.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,n){let s=(i,o)=>this._patchWord(e,n,{[i]:Math.max(0,(t[i]||0)+o)});return l`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>s("start",-100)}>−.1</button>
          <span class="cp-we-time">${no(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>s("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,n,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>s("end",-100)}>−.1</button>
          <span class="cp-we-time">${no(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>s("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${sf.map(i=>l`
            <button class="cp-emph-swatch ${t.emph?.color===i?"is-on":""}" style="background:${i}"
              @click=${()=>this._patchWord(e,n,{emph:{...t.emph||{},color:i}})}></button>
          `)}
          ${of.map(i=>l`
            <button class="cp-we-btn ${t.emph?.scale===i.value?"is-on":""}"
              @click=${()=>this._patchWord(e,n,{emph:{...t.emph||{},scale:i.value}})}>${i.label}</button>
          `)}
          ${t.emph?l`
            <button class="cp-we-btn" title="Clear emphasis" @click=${()=>this._patchWord(e,n,{emph:null})}>
              <lc-icon name="x" size="10"></lc-icon>
            </button>
          `:""}
        </div>
      </div>
    `},_renderExpanded(e,t){let n=this._localT(),s=this.selWordIdx;return l`
      <div class="cp-expanded">
        <div class="cp-words">
          ${e.words.map((i,o)=>l`
            <button class="cp-word ${n>=i.start&&n<i.end?"is-live":""} ${s===o?"is-sel":""} ${i.emph?"has-emph":""}"
              style=${i.emph?.color?`border-bottom-color:${i.emph.color}`:""}
              @click=${()=>{this.selWordIdx=s===o?-1:o}}>${i.text}</button>
          `)}
        </div>
        ${s>=0&&e.words[s]?this._renderWordEditor(t,e.words[s],s):""}
        <div class="cp-page-actions">
          ${s>0?l`
            <button class="cp-action" @click=${()=>this._splitPage(t,s)}>
              <lc-icon name="split" size="11"></lc-icon> Split before word
            </button>
          `:""}
          <button class="cp-action" @click=${()=>this._splitAtPlayhead(t)}>
            <lc-icon name="split" size="11"></lc-icon> Split at playhead
          </button>
          ${t<this._pages().length-1?l`
            <button class="cp-action" @click=${()=>this._mergeWithNext(t)}>
              <lc-icon name="merge" size="11"></lc-icon> Merge next
            </button>
          `:""}
          <button class="cp-action cp-action-danger" @click=${()=>this._deletePage(t)}>
            <lc-icon name="trash-2" size="11"></lc-icon> Delete
          </button>
        </div>
      </div>
    `},render(){let e=this.clip;if(!e)return l``;let t=this._pages(),n=this._activeIdx();return l`
      <div class="cp-root">
        <div class="cp-toolbar">
          <button class="cp-action" @click=${()=>this._addPageAtPlayhead()} title="Add a caption page at the playhead">
            <lc-icon name="plus" size="11"></lc-icon> Add
          </button>
          ${e.source?.hash?l`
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
        ${t.length?"":l`
          <div class="cp-empty">No caption pages yet. Generate from a transcript, import an SRT, or add a page at the playhead.</div>
        `}
        <div class="cp-list">
          ${t.map((s,i)=>l`
            <div class="cp-row ${i===n?"is-active":""}" data-page-idx=${i}>
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(s.start)}>${no(e.start+s.start)}</button>
              ${this.editingIdx===i?l`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${o=>this.draftText=o.target.value}
                  @keydown=${o=>{o.key==="Enter"&&this._commitText(i),o.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(i)} />
              `:l`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=i,this.draftText=Bc(s),this.expandedIdx=i,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${Bc(s)}
                </button>
              `}
              <button class="cp-chev" title=${this.expandedIdx===i?"Collapse":"Words & timing"}
                @click=${()=>{this.expandedIdx=this.expandedIdx===i?-1:i,this.selWordIdx=-1}}>
                <lc-icon name=${this.expandedIdx===i?"chevron-up":"chevron-down"} size="12"></lc-icon>
              </button>
            </div>
            ${this.expandedIdx===i?this._renderExpanded(s,i):""}
          `)}
        </div>
      </div>
    `}});var rf=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},Hc=P({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:d.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=we(),n=!1,s={...this.thumbs};for(let i=0;i<e.length;i++){let o=`${i}:${rf(e[i])}`;if(s[`p${i}`]?.key!==o)try{let r=await St(e[i],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(s[`p${i}`]={key:o,url:URL.createObjectURL(r)},n=!0)}catch{}}for(let i of Object.keys(s))Number(i.slice(1))>=e.length&&(delete s[i],n=!0);n&&(this.thumbs=s)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let n=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(n<0||n===t)&&this._emit("move",{from:n,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return l`
      <div class="cf-root">
        <div class="cf-strip">
          ${e.map((t,n)=>{let s=this.thumbs[`p${n}`],i=n===this.activePage;return l`
              <div class="cf-slide ${i?"is-active":""} ${this.dragOver===n?"is-dragover":""}"
                draggable="true"
                @click=${()=>this._emit("select",{idx:n})}
                @dragstart=${o=>this._onDragStart(o,n)}
                @dragover=${o=>this._onDragOver(o,n)}
                @drop=${o=>this._onDrop(o,n)}
                @dragend=${()=>this._onDragEnd()}>
                <div class="cf-thumb" style=${s?.url?`background-image:url(${s.url})`:""}></div>
                <span class="cf-index">${n===0?"Cover":n+1}</span>
                <div class="cf-slide-actions">
                  <button class="cf-mini" title="Design" @click=${o=>{o.stopPropagation(),this._emit("design",{idx:n})}}>
                    <lc-icon name="palette" size="11"></lc-icon>
                  </button>
                  <button class="cf-mini" title="Duplicate" @click=${o=>{o.stopPropagation(),this._emit("duplicate",{idx:n})}}>
                    <lc-icon name="copy" size="11"></lc-icon>
                  </button>
                  ${e.length>1?l`
                    <button class="cf-mini cf-danger" title="Remove" @click=${o=>{o.stopPropagation(),this._emit("remove",{idx:n})}}>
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
    `}});var so=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var ke=e=>e.id||e.key||"",fn=e=>e.defaultValue!==void 0?e.defaultValue:e.default,io=(e=[])=>{let t={};for(let n of e){let s=ke(n);s&&(t[s]=fn(n))}return t},lf=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",cf=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),Wc=(e,t)=>{let n=ke(e),s={name:n,label:e.label||so(n),type:lf(e),required:!!e.required};if(e.placeholder&&(s.placeholder=e.placeholder),e.help&&(s.help=e.help),e.options&&(s.options=cf(e.options)),fn(e)!==void 0&&(s.defaultValue=fn(e)),e.min!==void 0&&(s.min=e.min),e.step!==void 0&&(s.step=e.step),e.media&&(s.accept=e.media),e.type!=="list")return e.max!==void 0&&(s.max=e.max),s;s.itemFields=(e.itemSchema??[]).filter(r=>ke(r)).map(r=>Wc(r,t)),s.addLabel=t.addLabel??"Add",s.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let i=e.dataImporter,o=t.onImportClick;return i!==void 0&&i.length>0&&o!==void 0&&(s.actions=[{label:"Import",icon:"import",title:`Import data from ${i}`,onClick:()=>o(i)}]),s},Ts=(e=[],t={})=>e.filter(n=>ke(n)).map(n=>Wc(n,t));se("media-uri",(e,t,n,s)=>s`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${i=>n(i.detail?.value)}
  ></library-uri-field>
`);var hn=e=>io(e),be=(e,t,n,s={})=>l`
  <lc-form
    layout="stacked"
    .fields=${Ts(e,s)}
    .data=${t||{}}
    @field-change=${i=>n(i.detail.name,i.detail.value)}
  ></lc-form>
`;var Kc=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),Yc=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},Gc=(e,t)=>{let n=e?.layers??[],s=null;for(let m of n)m.type==="text"&&!Kc(m)&&(!s||(m.fontSize||0)>(s.fontSize||0))&&(s=m);let i=n.filter(m=>(m.type==="image"||m.type==="gif")&&m.src),r=n.find(m=>m.type==="shape"&&m.shape==="rect"&&Yc(m)>0&&Yc(m)<.013&&m.color&&m.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:s?.text||"Follow for more \u{1F30D}",accent:r,photoUri:i[0]?.src||""};let a={title:s?.text||"",accent:r,photoUri:i[0]?.src||"",photos:i.map(m=>m.src)};if(t!=="item")return a;let c=n.find(m=>m.type==="text"&&Kc(m));return{...a,n:c?Number(c.text):1,detail:""}};var lt=e=>!!e&&typeof e=="object"&&!Array.isArray(e),oo=e=>lt(e)&&typeof e.over=="string";var lo=e=>zn(e)?.path.split("||").map(t=>t.trim())??[],ro=e=>lt(e)?Object.values(e).flatMap(t=>it(t)):[],ao=e=>lt(e)?Object.values(e).flatMap(t=>lo(typeof t=="string"?t:lt(t)&&typeof t.path=="string"?t.path:"")):[],Xc=e=>Array.isArray(e)?e.flatMap(t=>lt(t)?[...dt(t.if),...ro(t.set)]:[]):[],df=e=>Array.isArray(e)?e.flatMap(t=>lt(t)?[...typeof t.match=="string"?lo(t.match):[],...dt(t.if),...ro(t.style),...ro(t.set)]:[]):[],uf=e=>[...ao(e.bind),...Xc(e.when),...e.type==="text"?[...it(e.text),...(e.spans??[]).flatMap(t=>it(t.text)),...df(e.highlight)]:[]];var Qc=e=>{let t=new Set,n=(s,i)=>{for(let o of s.split("||")){let r=o.trim().split(".")[0];!r||r.startsWith("$")||t.add(i?.get(r)??r)}};for(let s of Object.values(e.outputs??{}))for(let i of s.pages??[]){if(dt(i.showIf).forEach(r=>n(r)),lt(i.repeat)&&typeof i.repeat.over=="string"&&n(i.repeat.over),ao(i.meta?.bind).forEach(r=>n(r)),Xc(i.meta?.when).forEach(r=>n(r)),lt(i.template)&&!(i.layers??[]).length){let r=i.template;it(r.id).forEach(a=>n(a)),typeof r.inputs=="string"?lo(r.inputs).forEach(a=>n(a)):ao(r.inputs).forEach(a=>n(a))}let o=new Map((i.layers??[]).map(r=>[r.id,r]));for(let r of i.layers??[]){let a=oo(r.repeat)?r:r.parentId?o.get(r.parentId):null,c=a&&oo(a.repeat)?a.repeat:null,m=c?new Map([[c.as||"item",c.over.split("||")[0].trim().split(".")[0]]]):void 0;oo(r.repeat)&&r.repeat.over.split("||").forEach(f=>n(f)),dt(r.showIf).forEach(f=>n(f,m)),uf(r).forEach(f=>n(f,m))}}return t};var Cs=({build:e,delay:t=200})=>pe({props:{previews:d.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:d.number({reactive:!1,defaultValue:0}),_previewKey:d.string({reactive:!1,defaultValue:""}),_previewSeq:d.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let n=await this[e]();if(!n||n.key===this._previewKey)return;let s=++this._previewSeq;this._previewKey=n.key,this.previewsPending=!0;let i={};for(let o of n.items)try{let r=await St(o.scene,o.options);r&&(i[o.id]=URL.createObjectURL(r))}catch{}if(s!==this._previewSeq){for(let o of Object.values(i))URL.revokeObjectURL(o);return}this.revokePreviews(),this.previews=i,this.previewsPending=!1},revokePreviews(){for(let n of Object.values(this.previews||{}))try{URL.revokeObjectURL(n)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var co=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),pf=(e,t)=>{let n={...e};for(let s of t)n[s]=(Array.isArray(e[s])?e[s]:[]).map(i=>typeof i=="string"?{uri:i}:i);return n},Jc=(e,t)=>{let n={...e};for(let s of t)n[s]=(Array.isArray(e[s])?e[s]:[]).map(i=>i&&typeof i=="object"?i.uri:i).filter(Boolean);return n},Zc=P({tag:"studio-design-swap-modal",style:!0,mixins:[Cs({build:"_previewJob"})],props:{open:!1,slug:"",page:d.object({defaultValue:null}),pageIdx:0,values:d.object({defaultValue:{}}),selectedId:"",kindId:"",entries:d.array({defaultValue:[]}),_docsSeq:d.number({reactive:!1,defaultValue:0}),_docs:d.object({reactive:!1,defaultValue:null}),_loadSeq:d.number({reactive:!1,defaultValue:0})},events:{apply:d.object({idx:d.number(),templateId:d.string(),inputs:d.object()}),close:d.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=V.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,n=this._pageKind(),s=V.templateKind(n),i=await V.templateEntries({kind:n}),o=await Promise.all(i.map(async c=>[c.id,await V.loadTemplate(c.id).catch(()=>null)]));if(e!==this._loadSeq||!s)return;this._docs=new Map(o.filter(([,c])=>c)),this.kindId=n,this.entries=i;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:i[0]?.id||"";let a=n.slice(6);this.values=pf({...Gc(t,a),...t.template?.inputs||{}},co(s)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?V.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let n=Qc(t);for(let s of e.computed??[])if(n.has(String(s.key))&&Array.isArray(s.from))for(let i of s.from)n.add(String(i));return e.variables.filter(s=>n.has(String(s.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=Jc(this.values,co(e)),n=ra(e,t),s=[];for(let i of this.entries){let o=this._docs.get(i.id),r=o?na(o,n,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&s.push({id:i.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:we(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:s}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:Jc(this.values,co(e))}),this._close())},async _edit(){let e=await V.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await ve(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await ne.confirm(`Reset "${e.name}"?

Your changes to the design go; undo brings them back.`)&&(await V.resetTemplate(e.id),await this._load())},render(){if(!this.open||!this.page)return l``;let e=this.entries.find(t=>t.id===this.selectedId)??null;return l`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="palette" size="16"></lc-icon>
          Slide design · ${this.pageIdx===0?"Cover":`Slide ${this.pageIdx+1}`}
          ${this.previewsPending?l`<span class="ds-rendering">rendering…</span>`:""}
        </div>
        <div class="ds-grid">
          <div class="cr-thumb-grid">
            ${this.entries.map(t=>l`
              <button class="cr-thumb-card ${t.id===this.selectedId?"is-selected":""}" data-design=${t.id}
                @click=${()=>{this.selectedId=t.id}}>
                <div class="cr-thumb">
                  ${this.previews[t.id]?l`<img src=${this.previews[t.id]} alt=${t.name} />`:l`<div class="ds-thumb-empty"><lc-icon name="image" size="18"></lc-icon></div>`}
                </div>
                <span class="cr-thumb-name">${t.name}${t.edited?l` <lc-tag size="xs">Edited</lc-tag>`:""}</span>
              </button>
            `)}
          </div>
          <div class="ds-form">
            ${e?.description?l`<div class="ds-desc">${e.description}</div>`:""}
            ${be(this._fields(),this.values,(t,n)=>this._onChange(t,n))}
          </div>
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" icon="pencil" ?disabled=${!e} data-design-edit @click=${()=>this._edit()}>Edit design</lc-button>
          ${e?.edited&&e.builtin?l`<lc-button size="sm" variant="ghost" icon="rotate-ccw" data-design-reset @click=${()=>this._reset()}>Reset</lc-button>`:""}
          <div class="flex-1"></div>
          <lc-button size="sm" variant="ghost" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" data-design-apply @click=${()=>this._apply()}>
            <lc-icon name="check" size="13"></lc-icon> Apply design
          </lc-button>
        </div>
      </lc-modal>
    `}});var Es=e=>pe({connected(){let t=n=>this[e](n);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var ed=e=>{let t=new Map;for(let n of Jr)t.set(n.id,{label:n.label,items:[]});for(let n of On()){if(n.appliesTo!=="any"&&e&&!n.appliesTo.includes(e))continue;let s=t.get(n.category);s&&s.items.push(n)}return[...t.values()].filter(n=>n.items.length>0)},td=P({tag:"studio-filter-strip",mixins:[Es("_onKey")],style:!0,props:{filters:d.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":d.object({id:d.string()}),"filter-replace":d.object({id:d.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let n=this._allFilterIds();if(!n.length)return;let s=this._activeFilterId(),i=s?n.indexOf(s):-1,o=e.key==="ArrowRight"?(i+1)%n.length:(i-1+n.length)%n.length;this._pick(n[o])},_allFilterIds(){return ed(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=ed(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return l`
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
          ${this.mode==="cycle"?l`
            <span class="fs-hint">← → to cycle</span>
          `:""}
        </div>
        ${e.map(n=>l`
          <div class="fs-group">
            <div class="fs-cat-label">${n.label}</div>
            <div class="fs-chips">
              ${n.items.map(s=>l`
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
    `}});var uo=(e,t,n)=>{let s=t??e.default,i=`${Number(s).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return l`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${i}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(s)}
        @input=${o=>n(Number(o.target.value))} />
    </label>
  `},gn=({icon:e,name:t,unknown:n,onRemove:s,body:i})=>n?l`
    <div class="anim-item anim-unknown">
      ${n}
      <button class="anim-remove" @click=${s}><lc-icon name="x" size="11"></lc-icon></button>
    </div>
  `:l`
    <div class="anim-item">
      <div class="anim-item-header">
        <lc-icon name=${e||"circle"} size="12" class="text-primary"></lc-icon>
        <span class="anim-name">${t}</span>
        <button class="anim-remove" title="Remove" @click=${s}>
          <lc-icon name="x" size="11"></lc-icon>
        </button>
      </div>
      ${i??D}
    </div>
  `,nd=P({tag:"studio-filter-stack",style:!0,props:{filters:d.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":d.object({filters:d.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:_t(e)}])},_replaceLast(e){let t=[...this.filters||[]],n={id:e,params:_t(e)};t.length===0?t.push(n):t[t.length-1]=n,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((n,s)=>s===e?{...n,params:{...n.params||{},...t}}:n))},render(){let e=this.filters||[];return l`
      <div class="anim-section">
        ${e.length===0?l`<div class="anim-empty">${this.emptyText}</div>`:l`
            <div class="anim-list">
              ${e.map((t,n)=>{let s=pi(t.id);return gn({icon:s?.icon,name:s?.name,unknown:s?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(n),body:s?l`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(s.params||[]).map(i=>uo(i,t.params?.[i.key],o=>this._patchParams(n,{[i.key]:o})))}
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
    `}});var mf=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],sd=P({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:d.object({family:d.string(),value:d.string()})},async connected(){this.fonts=await fa(),this.value&&en(this.value),this._loadBrand(),this.$own(Oe(pa,()=>this._loadBrand()))},async _loadBrand(){let e=await V.getBrandKit();this.brandFonts=Un(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)en(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(n=>n.family.toLowerCase().includes(t))}return e},_pick(e,t){en(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){en(e)},render(){return l`
      <div class="fp-wrap">
        <button class="fp-trigger" @click=${()=>this.open=!this.open}>
          <span class="fp-value" style="font-family:'${this.value||"system-ui"}', system-ui, sans-serif;">
            ${this.value||"Pick a font"}
          </span>
          <lc-icon name=${this.open?"chevron-up":"chevron-down"} size="12"></lc-icon>
        </button>
        ${this.open?l`
          <div class="fp-pop">
            <input type="text" class="fp-search" placeholder="Search fonts…"
              .value=${this.search}
              @input=${e=>this.search=e.target.value} />
            <div class="fp-chips">
              ${mf.map(e=>l`
                <button class="fp-chip ${this.category===e.id?"is-active":""}"
                  @click=${()=>this.category=e.id}>${e.label}</button>
              `)}
            </div>
            <div class="fp-list">
              ${this.brandFonts.length&&!this.search?l`
                <div class="fp-group-label">Brand / Theme</div>
                ${this.brandFonts.map(e=>l`
                  <button class="fp-item ${this.value===e.family?"is-active":""}"
                    @mouseenter=${()=>this._onItemHover(e.family)}
                    @click=${()=>this._pick(e.family,e.role)}>
                    <span class="fp-sample" style="font-family:'${e.family}', system-ui, sans-serif;">${e.family}</span>
                    <span class="fp-cat">${e.role||"brand"}</span>
                  </button>
                `)}
                <div class="fp-group-label">All fonts</div>
              `:""}
              ${this._filtered().map(e=>l`
                <button class="fp-item ${this.value===e.family?"is-active":""}"
                  @mouseenter=${()=>this._onItemHover(e.family)}
                  @click=${()=>this._pick(e.family)}>
                  <span class="fp-sample" style="font-family:'${e.family}', system-ui, sans-serif;">${e.family}</span>
                  <span class="fp-cat">${e.category}</span>
                </button>
              `)}
              ${this._filtered().length===0?l`<div class="fp-empty">No fonts match.</div>`:""}
            </div>
          </div>
        `:""}
      </div>
    `}});var po=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],id=P({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:d.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:d.any(),export:d.object({props:{format:d.string(),quality:d.number(),transparent:d.boolean(),scale:d.number()}})},_formatDef(){return po.find(e=>e.id===this.format)||po[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return l``;let e=this._formatDef(),t=this.meta?.width||0,n=this.meta?.height||0;return l`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${po.map(s=>l`
                <button class="iexp-format ${this.format===s.id?"is-active":""}"
                  @click=${()=>this.format=s.id}>${s.label}</button>
              `)}
            </div>
          </div>

          <div class="iexp-row">
            <div class="iexp-label">Size</div>
            <div class="iexp-format-row">
              ${[.5,1,2].map(s=>l`
                <button class="iexp-format ${this.scale===s?"is-active":""}"
                  @click=${()=>this.scale=s}>${s}×</button>
              `)}
            </div>
          </div>

          ${e.supportsQuality?l`
            <div class="iexp-row">
              <div class="iexp-label">Quality · ${Math.round(this.quality*100)}%</div>
              <input type="range" class="iexp-slider"
                min="0.5" max="1" step="0.01"
                .value=${String(this.quality)}
                @input=${s=>this.quality=Number(s.target.value)} />
            </div>
          `:""}

          ${e.supportsAlpha?l`
            <label class="iexp-toggle">
              <input type="checkbox" .checked=${this.transparent}
                @change=${s=>this.transparent=s.target.checked} />
              Transparent background
            </label>
          `:""}

          <div class="iexp-info">
            <lc-icon name="image" size="11"></lc-icon> ${Math.round(Number(t)*(this.scale||1))}×${Math.round(Number(n)*(this.scale||1))} · ${e.label}
          </div>
        </div>

        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button ghost size="sm" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button primary size="sm" @click=${()=>this._submit()}>
            <lc-icon name="download" size="13"></lc-icon> Export
          </lc-button>
        </div>
      </lc-modal>
    `}});var ff=ae(),od=ue([]),zk=wr(()=>Ve.value),As=ue(0),hf=ae(),ad=ue([]),ld=ae(),mo=(e,t)=>{let n=e.peek();return e.subscribe(s=>{s!==n&&(n=s,t(s))})};var rd=!1;Nr.subscribe(e=>{rd||e===null||(rd=!0,hf.emit({newMode:null}))});mo(Fr.changed,()=>{od.value=od.peek().slice(),ff.emit({})});mo(Vr,()=>{As.value=As.peek()+1});mo(qr,()=>{As.value=As.peek()+1});var Is=(e,t,{loading:n,empty:s,error:i,ensure:o=!0}={})=>()=>{o&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return s&&Array.isArray(r)&&r.length===0?s():t(r);let a=e.error.value;return a?i?i(a):l`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,n?n():l`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var gf=320,fo=new Map,ho=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),go=async(e,t)=>{try{let n=await St(e,{format:"webp",quality:.82,scale:gf/e.meta.width,t});return n?URL.createObjectURL(n):""}catch{return""}},bo=async(e,t)=>{if(fo.has(e))return fo.get(e);let n=await t();return fo.set(e,n),n},cd=e=>bo(`fx:${e}`,()=>{let t=ho();return t.effects=[{id:e,params:ea(e)}],go(t,0)}),dd=e=>bo(`flt:${e}`,()=>{let t=ho();return t.filters=[{id:e,params:_t(e)}],go(t,0)}),ud=e=>bo(`an:${e}`,()=>{let t=ho(),n=Qr(e)||{},s=n.duration||400,i=t.layers.find(o=>o.id==="txt");return i&&(i.animations=[{presetId:e,range:"in",params:n}]),go(t,Math.round(s*.45))});var bf=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],yf=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return bf.some(n=>t===n||t.endsWith(`.${n}`))}catch{return!1}},zt=e=>/^https?:\/\//i.test(String(e||"").trim()),pd=e=>{let t=String(e||"").trim();return t?zt(t)?{kind:yf(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var Ft=e=>{let t=Array.isArray(e)?e:[e];return pe({props:{_thumbObserver:d.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(n=>{for(let s of n){if(!s.isIntersecting)continue;let i=s.target,o=t.find(r=>i.matches(r.selector));o&&this[o.load](i.dataset[o.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let n of t)for(let s of this.querySelectorAll(n.selector))this._thumbObserver.observe(s)}}})},md=e=>pe({connected(){let t=new IntersectionObserver(n=>{n.some(s=>s.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var vf={"project.json":"clapperboard"},wf={json:"braces",md:"file-text"},xf=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return vf[e]||wf[t]||Wn(tn(t))},yo=Hr,fd=e=>e.replace(yo,"").replace(/\/+$/,""),bn=e=>ve($t(fd(e))),$f=e=>{if(e.endsWith("/project.json"))return bn(e.replace(/project\.json$/,""))},kf=e=>e.replace(/\/+$/,"").split("/").pop()||"",vo=(e,t)=>{let n=t.tree[e];if(!n)return"";let s=kf(e),i=!!t.expanded[e];if(n.type==="file")return l`
      <lc-tree-item label=${s} icon=${xf(s)}
        @click=${c=>{c.stopPropagation(),$f(e)}}>
      </lc-tree-item>
    `;let o=n.project,r=o&&o.name||s,a=o?o.kind==="image"?"image":"clapperboard":i?"folder-open":"folder";return l`
    <lc-tree-item label=${r} icon=${a} ?expanded=${i}
      @click=${c=>{c.stopPropagation(),t.on.toggle(e)}}>
      ${o?l`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${c=>{c.stopPropagation(),bn(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${i?(n.children||[]).map(c=>vo(c,t)):""}
    </lc-tree-item>
  `},_f=(e,t)=>{let n=t.tree[e],s=n?.project;if(!s)return"";let i=s.kind==="image"?"image":s.kind==="carousel"?"layers":"clapperboard";return l`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>bn(e)}>
        <lc-icon name=${i} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${s.name||fd(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${o=>t.on.showProjectMenu(o,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?l`
      <div class="cs-project-files">
        <lc-tree>${(n.children||[]).map(o=>vo(o,t))}</lc-tree>
      </div>
    `:""}
  `},Sf=e=>{let n=(e.tree[yo]?.children||[]).filter(o=>!o.replace(yo,"").split("/")[0].startsWith("_"));if(!n.length)return l`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let s=n.filter(o=>e.tree[o]?.project),i=n.filter(o=>!e.tree[o]?.project);return l`
    <div class="px-1 py-1">
      ${s.map(o=>_f(o,e))}
      ${i.length?l`<lc-tree>${i.map(o=>vo(o,e))}</lc-tree>`:""}
    </div>
  `},hd=e=>l`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${Is(e.projects,()=>Sf(e),{loading:()=>l`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var wo=null,Mf=()=>{if(wo?.isConnected)return wo;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),wo=e,e},Qe=(e,{items:t,target:n,point:s,anchor:i,position:o="bottom-left"})=>{let r=s??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),a=Mf(),c=i??(e?.currentTarget instanceof Element?e.currentTarget:null);c?a.openFor(c,{items:t,target:n,position:o}):a.openAt(r.x,r.y,{items:t,target:n})};var gd={renders:"render",needs:"project"},Tf=e=>gd[e]?{source:gd[e]}:{kind:e},Cf=async e=>{if(!e)return{items:[],thumbs:{}};let t=await da();return{items:t,thumbs:await va(t)}},Ef=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:Wn(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),bd=P({tag:"studio-insert-browser",style:!0,mixins:[Ft({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:d.string({defaultValue:"insert",sync:"local"}),insertTab:d.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:d.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:d.array({defaultValue:[],sync:"studioDoc"}),project:d.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:d.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:d.array({defaultValue:[]}),thumbs:d.object({defaultValue:{}}),itemThumbs:d.object({defaultValue:{}}),tree:d.object({defaultValue:{}}),expanded:d.object({defaultValue:{}}),projectCount:0,_media:d.object({reactive:!1,defaultValue:null}),_projects:d.object({reactive:!1,defaultValue:null})},async connected(){this._media=gi(()=>Cf(we()),{name:"studio:insert-media",invalidateOn:ld}),this._projects=gi(()=>{let e=we();return e?Kr({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),ad.subscribe(()=>this._media.invalidate()),Oe(Vn,()=>{this._media.invalidate(),this._projects.invalidate()}),Oe(Bn,()=>this._media.invalidate()),ma.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return Pa(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return ya(this.library,Tf(t)).filter(n=>!n.disabled&&n.uri&&(this.insertTab!=="media"||n.kind!=="audio")).map(Ef)},_selectionItems(){let e=this._category();return e==="filters"?On().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?Dn.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?jn(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),n=Ra(e,{kind:this._kind(),snippets:oa()});return e==="media"||e==="audio"?Xn([...Gn(n,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?Xn([...Gn(n,t),...this._selectionItems()],this.query):Xn(Gn(n,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,n]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],s="";try{if(t==="snippet"){let i=ut(n);i&&i.build&&(s=await V.snippetPreview(i,hn(i.inputs||[])))}else if(t==="filter")s=await dd(n);else if(t==="effect")s=await cd(n);else if(t==="preset")s=await ud(n);else return}catch{s=""}this.itemThumbs={...this.itemThumbs,[e]:s}},async _onSearchKey(e){if(e.key!=="Enter"||!zt(this.query)||this.importing)return;let t=pd(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let n=await V.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});ne.notify({title:"Added to the library",body:n.name,kind:"success"}),this.query=""}catch(n){ne.notify({title:"Import failed",body:n instanceof Error?n.message:String(n),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||ba(e.dataTransfer,t.asset)},_onContextMenu(e,t){let n=[{label:"Insert",icon:"plus",action:()=>R.insertItem(t)}];if(t.kind==="asset"&&t.asset&&n.push({label:"Remove from library",icon:"trash-2",action:()=>{ca(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let s=t.snippetId;n.push({label:"Delete snippet",icon:"trash-2",action:()=>ia(s)})}e.preventDefault(),Qe(null,{items:n,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return l`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${n=>this._onDragStart(n,e)}
        @select=${()=>R.insertItem(e)}
        @contextmenu=${n=>this._onContextMenu(n,e)}></lc-tile>
    `},_renderInsert(){let e=R,t=this._kind(),n=this._category(),s=zt(this.query)?[]:this._items(),i=this.recentInserts.map(r=>s.find(a=>a.id===r)).filter(r=>!!r).slice(0,4),o=this.insertTab==="effects"&&n!=="transition"&&!this.selectedClip;return l`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":zt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${Aa.map(r=>l`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${Ia(this.insertTab,t).map(r=>l`
            <lc-tag size="sm" clickable ?selected=${n===r.id} @click=${()=>{e.insertCategory=r.id}}>${r.label}</lc-tag>
          `)}
        </div>
      </div>
      <div class="ib-body">
        ${o?l`<div class="ib-hint">Select a clip to apply these to it.</div>`:""}
        ${i.length&&!this.query?l`
          <section>
            <div class="ib-section-title">Recent</div>
            <div class="ib-grid">${i.map(r=>this._renderTile(r))}</div>
          </section>
        `:""}
        <section>
          ${i.length&&!this.query?l`<div class="ib-section-title">All</div>`:""}
          ${this.insertTab==="media"||this.insertTab==="audio"?Is(this._media,()=>this._renderGrid(s),{loading:()=>l`<div class="ib-hint">Loading…</div>`}):this._renderGrid(s)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?l`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:zt(this.query)?l`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?l`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?l`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:l`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return hd({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>ve("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),Qe(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>bn(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return l`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?l`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var yd=({event:e,stripCol:t,rowsEl:n,msPerPx:s=Qn})=>{if(!t||!n||!e)return null;let i=t.getBoundingClientRect(),o=n.getBoundingClientRect(),r=Math.max(0,e.clientX-i.left),a=Math.max(0,e.clientY-o.top),c=Math.max(0,Jn(r*s)),m=Math.max(0,Math.floor(a/mt));return{ms:c,displayIdx:m}},Ps=(e,t)=>{let n=new Set;if(!e)return n;if(n.add(e),(t||[]).find(i=>i.id===e)?.type==="group")for(let i of t)i.parentId===e&&n.add(i.id);return n},yn=({rows:e,displayIdx:t,allLayers:n,sourceSet:s})=>{let i=(n||[]).filter(r=>!s.has(r.id)),o=null;for(let r=t;r<(e||[]).length;r++){let a=e[r];if(a.depth===0&&!s.has(a.layer.id)){o=a.layer;break}}return o?i.findIndex(r=>r.id===o.id)+1:0},vd=({rows:e,displayIdx:t,allLayers:n})=>yn({rows:e,displayIdx:t,allLayers:n,sourceSet:new Set});var Af={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},wd=(e,t)=>l`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${n=>n.stopPropagation()}
    @blur=${n=>t.commitRename(e,n.target.value)}
    @keydown=${n=>{n.key==="Enter"?n.target.blur():n.key==="Escape"&&(t.cancelRename(),n.target.blur())}} />
`,If=(e,t)=>{let{selectedClipIds:n,renamingId:s,timeline:i,dragPrefix:o,on:r}=t,a=n?.includes(e.id),c=!!e.hidden,m=(i?.layers||[]).filter($=>$.parentId===e.id).length,f=e.name||"Group",v=s===e.id,g=!!e.locked;return l`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${a?"is-selected":""} ${c?"is-off":""} ${g?"is-locked":""}"
        title="${f} · ${m} child${m===1?"":"ren"}"
        @click=${$=>r.rowClick($,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${c?"is-off":""}"
          title=${c?"Show group":"Hide group"}
          @click=${$=>r.toggleVisibility($,e)}>
          <lc-icon name=${c?"eye-off":"eye"} size="13"></lc-icon>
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
        ${v?wd(e,r):l`
          <span class="lp-name"
            @dblclick=${$=>{$.stopPropagation(),r.startRename(e)}}>${f}</span>
        `}
        <span class="lp-group-count">${m}</span>
        <button class="cr-row-kebab"
          title="More"
          @click=${$=>r.openMenu($,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Pf=(e,t,n)=>{let{selectedClipIds:s,renamingId:i,dragPrefix:o,on:r}=n,a=s?.includes(e.id),c=e.hidden,m=Af[e.type]||"circle",f=le[e.type],v=st(e),g=Me(n.timeline.layers||[],e),$=`${f?.label||e.type}${c?" \xB7 hidden":""}${g?" \xB7 locked":""}`,S=i===e.id;return l`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${a?"is-selected":""} ${c?"is-off":""} ${g?"is-locked":""}"
        title=${$}
        style=${t?`padding-left:${t*16}px;`:""}
        @click=${_=>r.rowClick(_,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${c?"is-off":""}"
          title=${c?"Show":"Hide"}
          @click=${_=>r.toggleVisibility(_,e)}>
          <lc-icon name=${c?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock":"Lock"}
          @click=${_=>r.toggleLock(_,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${m} size="12" class="lp-type"></lc-icon>
        ${S?wd(e,r):l`
          <span class="lp-name"
            @dblclick=${_=>{_.stopPropagation(),r.startRename(e)}}>${v}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${_=>r.openMenu(_,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},xd=(e,t)=>e.isGroup?If(e.layer,t):Pf(e.layer,e.depth,t);var Rf=new Map;var Nt=(e,t)=>{let n=Rf.get(e);if(n!==void 0)return n.run(t)};var xo=(e,t)=>{R.selectClip(e.id,"set"),setTimeout(()=>Nt(t),0)},jf=(e,{onRename:t}={})=>{let n=R;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>n.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>n.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>n.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>n.deleteGroupCascade(e.id)}];let s=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>n.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>n.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>n.splitLayers([e.id])}];return e.parentId&&s.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>n.removeFromGroup(e.id)}),s.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>n.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>n.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>n.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>n.layerBack(e.id)}),e.type==="image"&&s.push({label:"Replace image",icon:"image",group:"4",action:()=>xo(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>xo(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>xo(e,"studio.image.erase")}),s.push({label:"Delete",icon:"trash-2",group:"9",action:()=>n.deleteClip(e.id)}),s},bt=(e,t,n)=>{Qe(null,{items:jf(e,n),target:e,point:t})};var $o="studio-layer:",$d=P({tag:"studio-layer-panel",style:!0,props:{timeline:d.object(),selectedClipIds:d.array({defaultValue:[]}),renamingId:""},_displayRows(){return Rn(this.timeline?.layers||[])},_toggleGroupCollapse(e){R.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),R.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let n=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";R.selectClip(t.id,n)},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let n=e.currentTarget.getBoundingClientRect();bt(t,{x:n.left,y:n.bottom+4},{onRename:s=>this._startRename(s)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let n=(t||"").trim();n!==(e.name||"")&&R.updateClip(e.id,{name:n||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:$o,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=R;if(!e?.draggedId?.startsWith?.($o))return;let n=e.draggedId.slice($o.length),s=this.timeline?.layers||[];if(!s.find(r=>r.id===n))return;let i=Ps(n,s),o=yn({rows:this._displayRows(),displayIdx:e.index??0,allLayers:s,sourceSet:i});i.size>1?t.moveLayers([...i],o):t.moveLayer(n,o)},render(){if(!this.timeline)return l``;let e=this._displayRows(),t=this._rowCtx();return l`
      <div class="lp-root">
        <div class="lp-header">
          <lc-icon name="layers" size="13" class="text-primary"></lc-icon>
          <strong class="lp-title">Layers</strong>
          <span class="lp-count">${e.length}</span>
        </div>
        ${e.length===0?l`
          <div class="lp-empty">No layers yet.</div>
        `:l`
          <lc-droparea class="lp-list" orderable direction="vertical"
            .onDropped=${n=>this._onLayerDrop(n)}>
            ${e.map(n=>xd(n,t))}
          </lc-droparea>
        `}
      </div>
    `}});var Of=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],kd=(e,t="en",n=Date.now())=>{let s=Date.parse(e||"");if(Number.isNaN(s))return"";let i=s-n;try{let o=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[r,a]of Of)if(Math.abs(i)>=a)return o.format(Math.round(i/a),r);return o.format(0,"second")}catch{return""}};var Df=30*864e5,Lf=9,zf=[{value:"",label:"All"},{value:"video",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],Ff={video:"clapperboard",image:"image",carousel:"layers",story:"smartphone"},Nf={video:"Reel",image:"Image",carousel:"Carousel",story:"Story"},_d=e=>Ve.value.includes(e),ko=e=>{let t=e.kind||"video",n=Number(e.width)||0,s=Number(e.height)||0;return t==="image"&&n&&s/n>1.7?"story":t},Vf=()=>document.documentElement.lang||navigator.language||"en",Sd=P({tag:"studio-projects-view",style:!0,mixins:[Ft([{selector:"[data-cover]",key:"cover",load:"_ensureCover"},{selector:"[data-template]",key:"template",load:"_ensureTemplateThumb"}])],props:{uri:d.string(),projects:d.array({defaultValue:[]}),rendered:d.object({attribute:!1,defaultValue:{}}),covers:d.object({attribute:!1,defaultValue:{}}),templates:d.array({defaultValue:[]}),templateTotal:0,templateThumbs:d.object({attribute:!1,defaultValue:{}}),kind:"",kinds:d.array({defaultValue:[]}),show:"progress",loaded:!1,unavailable:""},async connected(){let e=await Tt();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}let t=()=>(this.covers={},this._loadProjects());return this.$own([Oe(Vn,t),Oe(Bn,t),Oe(qn,()=>this._loadTemplates())]),Promise.all([this._loadProjects(),this._loadTemplates()])},async _loadProjects(){let e=Array.isArray(this.kinds)&&this.kinds.length?this.kinds:void 0,t=await V.listProjects({kinds:e}).catch(()=>[]),n=await Promise.all(t.map(s=>V.listRenders(s.slug).then(i=>i.length).catch(()=>0)));this.rendered=Object.fromEntries(t.map((s,i)=>[s.slug,n[i]])),this.projects=t,this.loaded=!0},async _loadTemplates(){let t=(await V.templateEntries().catch(()=>[])).filter(n=>V.templateKind(n.kind)?.creates);this.templateTotal=t.length,this.templates=t.slice(0,4)},async _ensureCover(e){if(!e||this.covers[e]!==void 0)return;let t=this.projects.find(s=>s.slug===e);if(!t)return;this.covers={...this.covers,[e]:""};let n=await V.projectCover(t);this.covers={...this.covers,[e]:n||""}},async _ensureTemplateThumb(e){if(!e||this.templateThumbs[e]!==void 0)return;this.templateThumbs={...this.templateThumbs,[e]:""};let t=await V.templatePreview(e,{width:160}).catch(()=>null);this.templateThumbs={...this.templateThumbs,[e]:t||""}},_fromIdea(){if(_d("planning"))return ve("planning://ideas");Nt("studio.newMedia",{kind:this.kind==="story"?"image":this.kind})},async _use(e){let t=V.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);await V.createFromTemplate({templateId:e.id,name:e.name,inputs:Fn(t,{}),open:!0})}},_status(e){return this.rendered[e.slug]?{label:"Rendered",variant:"success"}:e.updatedAt&&e.updatedAt!==e.createdAt?{label:"Editing",variant:"warning"}:{label:"Draft",variant:"default"}},_kindLine(e){let t=ko(e),n=[Nf[t]||t];t==="video"&&e.durationMs&&n.push(`${Math.round(Number(e.durationMs)/1e3)}s`);let s=e.updatedAt?kd(e.updatedAt,Vf()):"";return s&&n.push(s),n.join(", ")},_visible(){let e=this.kind?this.projects.filter(s=>ko(s)===this.kind):this.projects;if(this.show==="all")return e;let t=Date.now()-Df,n=e.filter(s=>(Date.parse(s.updatedAt||"")||0)>=t);return(n.length?n:e).slice(0,Lf)},_renderProject(e){let t=this._status(e),n=this.covers[e.slug],s=()=>ve($t(e.slug));return l`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${n||""} alt=${e.name}
        data-cover=${e.slug} data-project=${e.slug}
        @click=${s} @keydown=${i=>{i.key==="Enter"&&s()}}>
        <lc-badge slot="top" soft dot size="sm" variant=${t.variant}>${t.label}</lc-badge>
        ${n?"":l`<lc-icon slot="bottom" class="pv-kind-icon" name=${Ff[ko(e)]||"clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${e.name}</span>
        <span class="pv-meta">${this._kindLine(e)}</span>
      </lc-media-card>
    `},_renderGrid(){let e=this._visible();return l`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{value:"progress",label:"In progress"},{value:"all",label:`All ${this.projects.length} projects`}]} value=${this.show}
            @change=${t=>{this.show=t.detail.value}}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${zf} value=${this.kind}
            @change=${t=>{this.kind=t.detail.value}}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${e.map(t=>this._renderProject(t))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${()=>this._fromIdea()} @keydown=${t=>{t.key==="Enter"&&this._fromIdea()}}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${_d("planning")?"Turn a scripted idea into a project.":"Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded&&!e.length?l`<p class="pv-none">No projects of this kind yet.</p>`:""}
      </section>
    `},_renderTemplates(){return this.templates.length?l`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${()=>ve("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
        ${this.templates.map(e=>{let t=V.templateKind(e.kind),n=this.templateThumbs[e.id];return l`
            <lc-list-row flat class="pv-template" data-template-row=${e.id} label=${e.name} hint=${e.description||t?.description||""}
              @select=${()=>this._use(e)}>
              <lc-tile slot="leading" size="sm" aspect="4/5" data-template=${e.id} src=${n||""} icon=${n?"":t?.icon||"layout-template"}></lc-tile>
              <lc-button slot="trailing" size="sm" @click=${s=>{s.stopPropagation(),this._use(e)}}>Use</lc-button>
            </lc-list-row>
          `})}
      </lc-card>
    `:""},render(){return this.unavailable?l`
        <div class="pv-root">
          <div class="pv-inner">
            <lc-empty-state icon="folder" title="Studio is unavailable" description=${this.unavailable}></lc-empty-state>
          </div>
        </div>
      `:l`
      <div class="pv-root">
        <div class="pv-inner">
          ${this._renderGrid()}
          ${this._renderTemplates()}
        </div>
      </div>
    `}});var qf=e=>typeof e=="string"&&e.startsWith("token:color."),Bf=e=>typeof e=="string"&&e.startsWith("token:font."),Uf=e=>String(e).replace(/^token:color\./,"").split("|")[0],Hf=e=>String(e).replace(/^token:font\./,"").split("|")[0],_o=e=>e.brandKit??null,Wf=[300,400,500,600,700,800],Kf=(e,t,n)=>{let s=e.brandColors||[];return s.length?n`
    <div class="brand-swatches">
      ${s.map(i=>n`
        <button class="brand-swatch" title=${`${i.name||i.value}${i.role?` (${i.role}, brand-linked)`:""}`}
          style="background:${i.value}"
          @click=${()=>t(i.role?`token:color.${i.role}|${i.value}`:i.value)}></button>
      `)}
    </div>
  `:""},Md=(e,t,n)=>n`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;se("clip-color",(e,t,n,s)=>{let i=qf(t),o=i?Hn(t,_o(e))||"#000000":t||"#000000";return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${o} @input=${r=>n(r.target.value)} />
      ${i?Md(Uf(t),()=>n(o),s):s`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>n(r.target.value)} />`}
    </div>
    ${Kf(e,n,s)}
  `});se("clip-gradient",(e,t,n,s)=>{let i=t||{};return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${i.from||"#000000"}
        @input=${o=>n({...i,from:o.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${i.to||"#000000"}
        @input=${o=>n({...i,to:o.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(i.angle??180)}
        @input=${o=>n({...i,angle:Number(o.target.value)})} />
    </div>
  `});se("clip-pan",(e,t,n,s)=>{let i=t||{scale:1,x:0,y:0};return s`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(i.scale??1)}
        @input=${o=>n({...i,scale:Number(o.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(i.x??0)}
        @input=${o=>n({...i,x:Number(o.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(i.y??0)}
        @input=${o=>n({...i,y:Number(o.target.value)})} />
    </div>
  `});se("clip-font",(e,t,n,s)=>{let i=Bf(t),o=i?Hn(t,_o(e))||"":t||"";return s`
    ${i?s`<div class="mb-1">${Md(Hf(t),()=>n(o),s)}</div>`:""}
    <studio-font-picker .value=${o}
      @pick=${r=>n(r.detail.value??r.detail.family)}></studio-font-picker>
  `});se("clip-weight",(e,t,n,s)=>{let i=Hn(e.fontFamily,_o(e)),o=(i?ha(i)?.variants:null)||Wf,r=Number(t)||400;return s`
    <div class="weight-row">
      ${o.map(a=>s`
        <button class="weight-chip ${r===a?"is-active":""}"
          @click=${()=>n(a)}>${a}</button>
      `)}
    </div>
  `});se("clip-icon",(e,t,n,s)=>s`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${i=>n(i.target.value)} />
  </div>
`);se("clip-markup",(e,t,n,s)=>{let i=e.spans,o=Array.isArray(i)&&i.length>0&&!Zn(i),r=!o&&Zn(i)?za(i):t??"";return s`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${o}
      @input=${a=>n(a.target.value)}></textarea>
    ${o?s`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!o&&Zn(i)?s`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});se("clip-file",(e,t,n,s)=>{let i=typeof t=="string"?t:"",{thumbUrl:o,onUpload:r,onReplace:a,onRemoveBg:c,onErase:m}=e,f=(e.accept||"image/*").includes("image");return s`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${o?`background-image:url(${o});`:""}>
        ${o?"":s`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${i}
          @input=${v=>n(v.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${e.accept||"image/*"}
              @change=${v=>{let g=v.target.files?.[0];g&&r(g),v.target.value=""}} />
          </label>
          ${i?s`<button class="file-clear-button" @click=${()=>n("")}>Clear</button>`:""}
          ${i&&f?s`
            ${a?s`<button class="file-clear-button" @click=${a}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${c?s`<button class="file-clear-button" @click=${()=>c(i)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${m?s`<button class="file-clear-button" @click=${()=>m(i)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var Td=new Set(["box.x","box.y","rotation","opacity"]),Yf=new Set(["color","gradient","pan","font","weight","icon"]),Gf=(e,t)=>{let n={name:e.key,label:e.label,type:"text"};return e.help&&(n.help=e.help),e.options&&(n.options=e.options),e.min!=null&&(n.min=e.min),e.max!=null&&(n.max=e.max),e.step!=null&&(n.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...n,cmsType:"clip-markup"}:{...n,type:"textarea",rows:3}:e.type==="boolean"?{...n,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...n,cmsType:"clip-file",accept:e.accept||"image/*"}:Yf.has(e.type)?{...n,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...n,type:e.type}:n},Rs=(e,t)=>e.filter(n=>!Td.has(n.key)).map(n=>Gf(n,t)),js=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,Cd=(e,t)=>{if(!e.length)return[];let[n,...s]=e.map(i=>t(i));return n.filter(i=>!Td.has(i.key)&&i.type!=="file"&&s.every(o=>o.some(r=>r.key===i.key&&r.type===i.type)))},Ed=(e,t)=>{let n={};for(let s of t){let i=e.map(o=>o[s.key]);i.every(o=>o===i[0])&&(n[s.key]=i[0])}return n};var Xf=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],Qf=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],Ad=({clip:e,on:t})=>{let n=R;return!e.type||e.type==="audio"||e.type==="color-bg"?"":l`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${s=>n.updateClip(e.id,{filters:s.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},Id=({clip:e,layers:t,on:n})=>{let s=R;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.effects||[],o=e.blend||"normal",r=e.mask||null,a=(t||[]).filter(c=>c.id&&c.id!==e.id&&c.type!=="group"&&c.type!=="audio");return l`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${c=>s.updateClip(e.id,{blend:c.target.value})}>
            ${Xf.map(c=>l`<option value=${c.value} ?selected=${c.value===o}>${c.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${c=>{let m=c.target.value;s.updateClip(e.id,{mask:m?{type:r?.type||"alpha",source:m,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${a.map(c=>l`<option value=${c.id} ?selected=${r?.source===c.id}>${c.name||c.type} (${c.id})</option>`)}
          </select>
          ${r?.source?l`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${c=>s.updateClip(e.id,{mask:{...r,type:c.target.value}})}>
                ${Qf.map(c=>l`<option value=${c.value} ?selected=${(r.type||"alpha")===c.value}>${c.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${c=>s.updateClip(e.id,{mask:{...r,invert:c.target.checked}})} /> Invert
              </label>
            </div>`:D}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${i.length===0?l`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:l`<div class="anim-list">
              ${i.map((c,m)=>{let f=Zr(c.id);return gn({icon:f?.icon||"sparkles",name:f?.label,unknown:f?"":`Unknown effect: ${c.id}`,onRemove:()=>s.removeFromClipList(e.id,"effects",m),body:f?l`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(f.params||[]).map(v=>uo(v,c.params?.[v.key],g=>s.patchClipListParams(e.id,"effects",m,{[v.key]:g})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>n.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${Dn.map(c=>l`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${c.label} @click=${()=>s.addEffect(e.id,c.id)}>
                <lc-icon name=${c.icon||"sparkles"} size="11"></lc-icon> ${c.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var Jf=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],Zf=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],Pd=({clip:e})=>{let t=R;if(e.type==="audio"||e.type==="color-bg")return"";let n=e.keyframes||[],s=new Set(n.map(o=>o.prop)),i=xi.filter(o=>!s.has(o.value)&&(o.value!=="textReveal"||e.type==="text"));return l`
      <div class="anim-section flex flex-col gap-3">
        ${n.length===0?l`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:D}
        ${n.map((o,r)=>{let a=xi.find(c=>c.value===o.prop);return l`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${a?.label||o.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${()=>t.removeKeyframeChannel(e.id,r)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${o.channel.map((c,m)=>l`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(c.t??0)} step="50" title="Time (ms)"
                      @change=${f=>t.patchKeyframe(e.id,r,m,{t:Number(f.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(c.value??0)} step=${a?.step||.05} title="Value"
                      @change=${f=>t.patchKeyframe(e.id,r,m,{value:Number(f.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${f=>t.patchKeyframe(e.id,r,m,{easing:f.target.value})}>
                      ${Zf.map(f=>l`<option value=${f} ?selected=${(c.easing||"linear")===f}>${f}</option>`)}
                    </select>
                    <button class="anim-remove" title="Remove key" @click=${()=>t.removeKeyframe(e.id,r,m)}><lc-icon name="x" size="10"></lc-icon></button>
                  </div>`)}
                <button class="text-xs px-2 py-1 rounded border border-default self-start flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframe(e.id,r)}>
                  <lc-icon name="plus" size="11"></lc-icon> Add key
                </button>
              </div>
            </div>`})}
        ${i.length?l`
          <div class="flex flex-col gap-1">
            <span class="filter-param-label">Animate a property</span>
            <div class="flex flex-wrap gap-1">
              ${i.map(o=>l`
                <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover" @click=${()=>t.addKeyframeChannel(e.id,o.value)}>
                  <lc-icon name="plus" size="11"></lc-icon> ${o.label}
                </button>`)}
            </div>
          </div>`:D}
      </div>
    `},Rd=({clip:e,addAnimOpen:t,on:n})=>{let s=R;if(e.type==="audio")return"";let i=e.animations||[];return l`
      <div class="anim-section">

        ${i.length===0?l`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:l`
            <div class="anim-list">
              ${i.map((o,r)=>{let a=Xr(o.presetId),c=o.params?.duration??a?.defaultParams.duration??400;return gn({icon:a?.icon,name:a?.label,unknown:a?"":`Unknown preset: ${o.presetId}`,onRemove:()=>s.removeFromClipList(e.id,"animations",r),body:a?l`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${o.range||"in"}
                        @change=${m=>s.patchClipListItem(e.id,"animations",r,{range:m.target.value})}>
                        ${Jf.map(m=>l`<option value=${m.value}>${m.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(c)}
                        @input=${m=>s.patchClipListParams(e.id,"animations",r,{duration:Number(m.target.value)})} />
                    </div>
                  `:null})})}
            </div>
          `}

        <div class="anim-add-wrap flex items-center gap-1">
          <button class="anim-add-trigger" @click=${()=>n.toggleAddAnimation()}>
            <lc-icon name="plus" size="11"></lc-icon> Add animation
          </button>
          <button class="anim-add-trigger" @click=${()=>n.openGallery("presets")}>
            <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
          </button>
          ${t?l`
            <div class="anim-add-menu">
              ${["in","out","ambient"].map(o=>{let r=jn(e.type,o);return r.length?l`
                  <div class="anim-cat-label">${o}</div>
                  ${r.map(a=>l`
                    <button class="anim-cat-item" @click=${()=>{s.addAnimation(e.id,a.id,o),n.toggleAddAnimation()}}>
                      <lc-icon name=${a.icon||"circle"} size="11" class="text-primary"></lc-icon> ${a.label}
                    </button>
                  `)}
                `:""})}
            </div>
          `:""}
        </div>
      </div>
    `};var So=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),eh=new Set(["shape","gif","lottie","scene"]),th=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],jd=({clip:e})=>{let t=R;if(!So.has(e.type))return"";let n=e.box||{},s=n.x??.5,i=n.y??.5,o=e.rotation||0,r=e.opacity!=null?e.opacity:1,a=eh.has(e.type);return l`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${th.map(c=>l`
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
              <input type="number" step="0.01" class="field-input" .value=${String(i)}
                @input=${c=>t.setClipField(e.id,"box.y",c.target.value===""?null:Number(c.target.value))} />
            </label>
          </div>
        </div>

        ${a?l`
          <div class="layout-subgroup">
            <div class="layout-sublabel">Dimensions (0–1)</div>
            <div class="grid grid-cols-2 gap-1.5">
              <label class="xy-input">
                <span>W</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(n.w??"")}
                  @input=${c=>t.setClipField(e.id,"box.w",c.target.value===""?null:Number(c.target.value))} />
              </label>
              <label class="xy-input">
                <span>H</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(n.h??"")}
                  @input=${c=>t.setClipField(e.id,"box.h",c.target.value===""?null:Number(c.target.value))} />
              </label>
            </div>
          </div>
        `:""}

        <div class="layout-subgroup">
          <div class="layout-sublabel">Rotation</div>
          <div class="rot-row">
            <input type="number" step="1" class="field-input flex-1" .value=${String(o)}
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
    `};var nh=()=>R.takePendingTextFocus(),sh=e=>Un(e).colors.filter(t=>t.value),ih={effects:"effects",filters:"filters",presets:"animations"},Od=e=>ua.items.value.find(t=>t.id===e)??null,oh=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),Dd=P({tag:"studio-props-editor",style:!0,props:{clip:d.object(),fields:d.array({defaultValue:[]}),slug:"",thumbs:d.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:d.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=nh();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(i=>i.type==="file");if(t.length===0)return;let n={...this.thumbs},s=!1;for(let i of t){let o=this.clip[i.key],r=`${i.key}:${o}`;if(!o||n[r])continue;let a=await ga(Jt(this.slug,o));a&&(n[r]=a,s=!0)}s&&(this.thumbs=n)},async _onUpload(e,t){if(!t||!this.slug)return;let n=await la(t);R.updateClip(this.clip.id,{[e]:n})},async _runGenerate(e,t,n){if(!n||!this.slug)return;let s=await e.run(oh(Jt(this.slug,n)));typeof s=="string"&&s&&R.updateClip(this.clip.id,{[t]:s})},_formFields(){let e=this.clip,t=i=>Ve.value.includes(i),n=Od("bg-removal"),s=Od("inpaint");return Rs(this.fields||[],e).map(i=>i.cmsType==="clip-file"?{...i,thumbUrl:this.thumbs[`${i.name}:${this.clip?.[i.name]}`],onUpload:o=>this._onUpload(i.name,o),...t("library")?{onReplace:()=>Nt("studio.image.replace")}:{},...n?{onRemoveBg:o=>this._runGenerate(n,i.name,o)}:{},...s?{onErase:o=>this._runGenerate(s,i.name,o)}:{}}:i.cmsType==="clip-markup"?{...i,spans:e?.type==="text"?e.spans:null}:i.cmsType?.startsWith("clip-")?{...i,brandKit:this.brandKit,brandColors:sh(this.brandKit),fontFamily:this.clip?.fontFamily}:i)},render(){if(!this.clip)return l`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:n=>R.openInsertBrowser("effects",ih[n]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return l`<div class="props-root flex flex-col gap-2.5">${jd(e)}</div>`;if(this.section==="style")return l`<div class="props-root flex flex-col gap-2.5">${Ad(e)}${Id(e)}</div>`;if(this.section==="motion")return l`<div class="props-root flex flex-col gap-2.5">${Rd(e)}${Pd(e)}</div>`;let t=this._formFields();return l`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${n=>R.setClipField(this.clip.id,n.detail.name,js(t.find(s=>s.name===n.detail.name),n.detail.value))}>
        </lc-form>
      </div>
    `}});var Ld=P({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:d.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:d.object({id:d.string()}),close:d.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(n=>n.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await sa({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");ne.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?l`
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
          ${this.error?l`<div class="text-xs text-danger">${this.error}</div>`:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" ?disabled=${this.saving||!this.name.trim()}
            @click=${()=>this._save()}>
            <lc-icon name="check" size="13"></lc-icon> ${this.saving?"Saving\u2026":"Save snippet"}
          </lc-button>
        </div>
      </lc-modal>
    `:l``}});var rh=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],ah=()=>{if(typeof MediaRecorder>"u")return null;for(let e of rh)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},lh=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},zd=P({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:d.array({reactive:!1,defaultValue:[]}),_startAt:d.number({reactive:!1,defaultValue:0}),_tick:d.number({reactive:!1,defaultValue:0}),_recorder:d.object({reactive:!1,defaultValue:null}),_stream:d.object({reactive:!1,defaultValue:null}),_mime:d.string({reactive:!1,defaultValue:""}),_ext:d.string({reactive:!1,defaultValue:""})},events:{close:d.any(),recorded:d.object({blob:d.any(),durationMs:d.number(),ext:d.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=ah();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(i){i instanceof Error&&i.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${i instanceof Error?i.message:i}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let n=this._previewEl();n&&(n.srcObject=t,n.muted=!0,await n.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let s=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);s.ondataavailable=i=>{i.data?.size&&this._chunks.push(i.data)},s.onstop=()=>this._onStopped(),s.start(250),this._recorder=s,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(n=>n.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?l`
      <lc-modal size="md" ?open=${this.open}
        .closeOnBackdropClick=${!this.recording}
        .closeOnEscape=${!this.recording}
        @modal-close=${()=>{this.recording||this._cancel()}}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Screen recording
        </div>

        <div class="flex flex-col gap-3">
          ${this.error?l`
            <div class="alert-error">${this.error}</div>
          `:""}

          <div class="preview-frame">
            ${this.recording?l`<video class="preview" autoplay muted playsinline></video>`:l`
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
              ${this.recording?l`<span class="rec-dot">●</span> Recording · <strong>${lh(this.elapsedMs)}</strong>`:l`<span class="text-muted">Idle</span>`}
            </div>
          </div>
        </div>

        <div slot="footer" class="flex items-center justify-end gap-2">
          ${this.recording?l`
              <lc-button danger size="sm" @click=${()=>this._stop()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop &amp; add to timeline
              </lc-button>
            `:l`
              <lc-button ghost size="sm" @click=${()=>this._cancel()}>Cancel</lc-button>
              <lc-button primary size="sm" @click=${()=>this._start()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start recording
              </lc-button>
            `}
        </div>
      </lc-modal>
    `:l``}});var ch=150,Fd=P({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:d.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:d.number({reactive:!1,defaultValue:0})},events:{insert:d.object({snippetId:d.string(),inputs:d.any()}),close:d.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=ut(this.snippetId);this.values=hn(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=ut(this.snippetId);this.values=hn(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),ch)},async _renderPreview(){let e=ut(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await V.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return l``;let e=ut(this.snippetId);return e?l`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?l`<div class="sf-desc">${e.description}</div>`:""}
            ${be(e.inputs||[],this.values,(t,n)=>this._onChange(t,n))}
          </div>
          <div class="sf-preview-wrap">
            <div class="sf-preview-label">
              Preview ${this.rendering?l`<span class="sf-rendering">rendering…</span>`:""}
            </div>
            <div class="sf-preview-frame">
              ${this.previewUrl?l`<img src=${this.previewUrl} alt="Snippet preview" />`:l`<div class="sf-preview-empty">Preparing preview…</div>`}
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
    `:l``}});var Nd=P({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:d.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:d.array({defaultValue:[]}),_warnings:d.array({defaultValue:[]}),_pending:!1,_seq:d.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},n=await V.loadTemplate(this.templateId).catch(()=>null),s=n?V.templateKind(n.manifest.kind):null,i=s?await V.fillTemplate({templateId:this.templateId,inputs:aa(s,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let o=i?.outputs[this.output]?.pages??[];this._warnings=i?.warnings??[];let r=await Promise.all(o.map((a,c)=>V.templatePreview(this.templateId,{output:this.output,page:c,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return l`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?l`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,n)=>t?l`<img class="tfs-page" src=${t} alt=${`Page ${n+1}`} title=${`Page ${n+1}`}>`:l`<div class="tfs-page tfs-empty">${n+1}</div>`)}
      </div>
      ${this._warnings.map(t=>l`<div class="tfs-warning">${t}</div>`)}
    `}});var Os=({id:e,icon:t,title:n,badge:s=null,actions:i="",collapsed:o,onToggle:r,onClose:a=null,body:c})=>l`
  <section class="insp-panel ${o?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${o?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${n}</span>
      ${s!=null&&s>0?l`<span class="insp-panel-badge">${s}</span>`:""}
      <div class="insp-panel-actions" @click=${m=>m.stopPropagation()}>${i}</div>
      ${a?l`
        <button class="insp-panel-close" title="Close panel" @click=${m=>{m.stopPropagation(),a()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${o?"":l`<div class="insp-panel-body">${c}</div>`}
  </section>
`,Vd=({context:e="",items:t})=>l`
  <div class="insp-topbar">
    <span class="insp-topbar-title">Inspector</span>
    ${e?l`<span class="insp-topbar-context">${e}</span>`:""}
    <div class="insp-topbar-spacer"></div>
    <button class="insp-topbar-btn" title="Panels"
      @click=${n=>n.currentTarget.nextElementSibling?.toggle(n.currentTarget)}>
      <lc-icon name="sliders-horizontal" size="14"></lc-icon>
    </button>
    <lc-dropdown position="bottom-right" .items=${t}></lc-dropdown>
  </div>
`;var qd=(e,{timeline:t})=>{let n=R,s=(t?.layers||[]).filter(i=>i.parentId===e.id).length;return l`
    <div class="flex flex-col gap-2">
      <label class="text-[10px] uppercase tracking-wider text-muted font-semibold">Group name</label>
      <lc-input type="text" size="sm" fullWidth placeholder="Group"
        .value=${e.name||""}
        @input=${i=>n.updateClip(e.id,{name:(i.detail.value||"").trim()||null})}></lc-input>
      <div class="text-[11px] text-muted">${s} child${s===1?"":"ren"} · click an item in the layer list (or double-click on canvas) to edit individually.</div>
      <label class="flex items-center gap-1.5 mt-2 text-xs text-muted cursor-pointer">
        <input type="checkbox" .checked=${!!e.hidden}
          @change=${i=>n.updateClip(e.id,{hidden:i.target.checked})} />
        Hide group (cascades to all children)
      </label>
    </div>
  `},Bd=(e,{clip:t,slug:n,timeline:s})=>{if(e==="captions")return l`<studio-captions-panel .clip=${t} .slug=${n}></studio-captions-panel>`;let i=t?.type?le[t.type]:null,o=e==="properties"?"fields":e;return l`<studio-props-editor .clip=${t} .fields=${i?.fields||[]} .layers=${s?.layers||[]} .slug=${n} section=${o}></studio-props-editor>`};var dh=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,uh=({w:e,h:t})=>{let n=e>=t?34:Math.round(34*e/t),s=e>=t?Math.round(34*t/e):34;return l`<div slot="media" class="insp-format-box" style="width:${n}px;height:${s}px;"></div>`},Ud=({project:e,meta:t,timeline:n})=>{let s=R;if(!t)return l`<div class="text-xs text-muted">No timeline loaded.</div>`;let i=e?.kind||"video",o=i==="video";return l`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let a=String(r.detail.value||"").trim();a&&a!==e?.name&&s.renameProject(a)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${_a(e?.kind).map(r=>l`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>s.patchMeta({width:r.w,height:r.h})}>
          ${uh(r)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" .value=${t.width}
        @change=${r=>{let a=Math.max(16,Math.round(Number(r.detail.value)||0));a&&s.patchMeta({width:a})}}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" unit="px" .value=${t.height}
        @change=${r=>{let a=Math.max(16,Math.round(Number(r.detail.value)||0));a&&s.patchMeta({height:a})}}></lc-number-input>
    </div>
    ${o?l`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${!1} min="1" max="60" step="1" .value=${t.fps}
          @change=${r=>{let a=Math.min(60,Math.max(1,Math.round(Number(r.detail.value)||0)));a&&s.patchMeta({fps:a})}}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${!1} min="1" step="0.1" unit="s" .value=${Math.round(t.duration/100)/10}
          @change=${r=>{let a=Number(r.detail.value);Number.isFinite(a)&&a>=1&&s.patchMeta({duration:Math.round(a*1e3)})}}></lc-number-input>
        <lc-button ghost size="sm" icon="fold-horizontal" tooltip="Trim duration to the end of the last media clip" @click=${()=>s.fitToContent()}>Fit</lc-button>
      </div>
    `:""}
    <div class="insp-row">
      <span class="insp-row-label">Background</span>
      <lc-color-picker .value=${t.background||"#0a0a0a"}
        @change=${r=>s.patchMeta({background:r.detail.value})}></lc-color-picker>
    </div>
    ${o?l`
      <div class="insp-row">
        <span class="insp-row-label">Cover</span>
        <span class="text-xs ${e?.coverMs!=null?"text-default":"text-muted"} flex-1">
          ${e?.coverMs!=null?`at ${dh(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>s.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${i==="carousel"?l`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${Ta(n)?l`
          <lc-button border size="xs" @click=${()=>s.togglePlay()}>
            <lc-icon name=${s.playing?"pause":"play"} size="12"></lc-icon> ${s.playing?"Pause":"Play"}
          </lc-button>
          ${Ca(n)?"":l`<lc-button border size="xs" @click=${()=>s.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:Ea(n)?l`
          <lc-button border size="xs" @click=${()=>s.addSlideMotion()}><lc-icon name="scan-search" size="12"></lc-icon> Add motion</lc-button>
        `:l`<span class="text-xs text-muted">Add a photo to animate the slide.</span>`}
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
  `},Hd=({project:e})=>{let t=R,n=$a(e?.objective),s=t.objectiveChecklist();return l`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!n} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${xa.map(i=>l`
        <lc-tag size="sm" clickable ?selected=${n?.id===i.id} title=${i.description} @click=${()=>t.setObjective(i.id)}>
          <lc-icon name=${i.icon} size="12"></lc-icon> ${i.label}
        </lc-tag>
      `)}
    </div>
    ${n?l`
      <div class="obj-desc">${n.description}</div>
      <ul class="obj-tips">
        ${n.tips.map(i=>l`<li>${i}</li>`)}
      </ul>
      <div class="obj-checklist">
        ${s.map(i=>l`
          <div class="obj-check ${i.done?"is-done":""}">
            <lc-icon name=${i.done?"circle-check":"circle"} size="14"></lc-icon>
            <span>${i.label}</span>
          </div>
        `)}
      </div>
    `:l`<div class="text-xs text-muted">Pick what this content is optimized for.</div>`}
  `},Wd=({timeline:e})=>l`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>R.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,Kd=({caption:e,perSlideCaptions:t,slideCaptions:n,activePage:s,pageCount:i})=>{let o=R,r=t?n[s]||"":e;return l`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${t?`Slide ${s+1} of ${i}`:"Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${t}
          @change=${a=>o.togglePerSlideCaptions(!!a.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${()=>o.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${t?`Caption for slide ${s+1}\u2026`:"One caption for the whole post\u2026"}
      .value=${r}
      @input=${a=>o.setActiveCaption(a.detail.value)}></lc-textarea>
    ${t?l`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>`:""}
  `};var ph=["opacity","box.x","box.y","rotation"],mh=["$n","$page","$pages","$rest","$total"],To=e=>e.label||ke(e),Ds=e=>e.variables.filter(t=>t.type==="list"),Co=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",Eo=e=>{let t=String(e??"").split("&").map(n=>n.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},fh=e=>navigator.clipboard?.writeText(e).catch(()=>{}),Mo=e=>l`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>fh(`{${e}}`)}>{${e}}</lc-tag>`,hh=e=>l`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>Mo(ke(t)))}
    ${mh.map(Mo)}
  </div>
  ${Ds(e).map(t=>l`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${ke(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(n=>Mo(ke(n)))}</div>
    </div>
  `)}
`,Yd=(e,{template:t,timeline:n})=>{let s=t?V.templateKind(t.kind):null;if(!s)return[];let i=fi(s),r=((e.parentId?n?.layers.find(f=>f.id===e.parentId):null)??e).repeat,a=r?.over?{as:r.as||"item",list:i.get(r.over.split(".")[0])??null}:null,c=Object.values(e.bind??{}).flatMap(f=>zn(typeof f=="string"?f:f.path??"")?.path.split("||").map(v=>v.trim())??[]),m=e.type==="text"?[...it(e.text),...(e.spans??[]).flatMap(f=>it(f.text))]:[];return[...new Set([...dt(e.showIf),...c,...m])].filter(f=>!hi(i,f,a))},Gd=e=>e.length?l`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",Xd=({template:e})=>{if(!e)return"";let t=R,n=Ds(e),s=e.outputs.find(i=>i.name===e.output);return l`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${s?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${i=>t.setTemplatePreview(i.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?l`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${n.length?be(n.map(i=>({key:ke(i),label:`${To(i)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(i,o)=>t.setTemplateLength(i,Number(o))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${hh(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},Qd=({template:e,timeline:t})=>{if(!e||!t)return"";let n=R,s=t,i={over:s.repeat?.over??"",per:s.repeat?.per??1,balance:s.repeat?.balance!==!1,showIf:Co(s.showIf)},o=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...Ds(e).map(r=>({label:To(r),value:ke(r)}))]},...i.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return be(o,i,(r,a)=>{if(r==="showIf")return n.patchPageTemplate({showIf:Eo(a)});let c={...i,[r]:a};n.patchPageTemplate({repeat:c.over?{over:c.over,per:Math.max(1,Math.floor(Number(c.per)||1)),balance:!!c.balance}:null})})},gh=e=>{let t=le[e.type]?.fields??[];return[...t.map(s=>s.key),...ph].filter((s,i,o)=>o.indexOf(s)===i&&s!=="start"&&s!=="duration").map(s=>({label:t.find(i=>i.key===s)?.label??s,value:s}))},Jd=e=>{let{clip:t}=e;if(!e.template||!t)return"";let n=R,s=t.bind??{},i=Object.entries(s).map(([r,a])=>({prop:r,from:typeof a=="string"?a:a.path??""})),o=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:gh(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return l`
    ${be(o,{showIf:Co(t.showIf),bind:i},(r,a)=>{if(r==="showIf")return n.updateClip(t.id,{showIf:Eo(a)??void 0});let c=Object.fromEntries((a??[]).filter(m=>m.prop&&m.from).map(m=>{let f=s[m.prop];return[m.prop,f&&typeof f=="object"?{...f,path:m.from}:m.from]}));n.updateClip(t.id,{bind:Object.keys(c).length?c:void 0})},{addLabel:"Add a bind"})}
    ${Gd(Yd(t,e))}
  `},Zd=(e,t)=>{if(!t.template)return"";let n=R,s=e.repeat,i=s?.place?.step??{},o={over:s?.over??"",as:s?.as??"",max:s?.max??"",columns:s?.place?.columns??"",stepX:i.x??0,stepY:i.y??0,showIf:Co(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...Ds(t.template).map(a=>({label:To(a),value:ke(a)}))]},...o.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return l`
    ${be(r,o,async(a,c)=>{if(a==="showIf")return n.updateClip(e.id,{showIf:Eo(c)??void 0});if(a==="keep")return n.updateClip(e.id,{keep:c?!0:void 0});let m={...o,[a]:c},f=g=>g===""||g==null?void 0:Math.max(0,Math.floor(Number(g)||0)),v=m.over?{over:String(m.over),...m.as?{as:String(m.as)}:{},...f(m.max)!==void 0?{max:f(m.max)}:{},place:{step:{x:Number(m.stepX)||0,y:Number(m.stepY)||0},...f(m.columns)?{columns:f(m.columns)}:{}}}:void 0;await n.updateClip(e.id,{repeat:v}),v&&!s&&await n.fitRepeatStep(e.id)})}
    ${s?l`<lc-button size="xs" ghost icon="ruler" @click=${()=>n.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${Gd(Yd(e,t))}
  `},eu=({project:e})=>{if(!e?.templateId)return"";let t=R,n=e.templateKind?V.templateKind(e.templateKind):null;return n?l`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${n.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:l`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var Ls=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&So.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],bh=(e,t)=>e==="template"?Xd(t):e==="instance"?eu(t):e==="page"?Qd(t):e==="data"?Jd(t):e==="repeat"?t.selectedClip?Zd(t.selectedClip,t):"":e==="project"?Ud(t):e==="objective"?Hd(t):e==="scene-filters"?Wd(t):e==="caption"?Kd(t):Bd(e,t),zs=(e,t)=>{let n=R;return Ls.filter(s=>s.scope===e&&!n.isPanelClosed(s.id)&&(!s.applies||s.applies(t))).map(s=>{let i=n.isPanelCollapsed(s);return Os({id:s.id,icon:s.icon,title:s.title,badge:s.badge?s.badge(t):null,collapsed:i,onToggle:()=>n.togglePanel(s),onClose:()=>n.togglePanelClosed(s.id),body:i?"":bh(s.id,t)})})},tu=e=>{let t=R,n=i=>({label:i.title,icon:i.icon,checked:!t.isPanelClosed(i.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(i.id)}),s=[];return e.selectedClips.length>1?s.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?s.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...Ls.filter(i=>i.scope==="group"&&(!i.applies||i.applies(e))).map(n)):e.clip&&s.push({header:"Selection"},...Ls.filter(i=>i.scope==="element"&&(!i.applies||i.applies(e))).map(n)),s.push({header:"Project"},...Ls.filter(i=>i.scope==="project"&&(!i.applies||i.applies(e))).map(n)),s},nu=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?le[e.clip.type]?.label||e.clip.type:e.project?.name||""},yh=e=>{let t=R,n=e.selectedClips.filter(r=>r.type!=="group"),s=Cd(n,r=>le[r.type]?.fields||[]);if(!s.length)return l`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let i=Rs(s,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),o=n.map(r=>r.id);return l`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${i} .data=${Ed(n,s)}
        @field-change=${r=>t.updateClips(o,{[r.detail.name]:js(i.find(a=>a.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},su=e=>{let t=R,n=e.selectedClip;if(n?.type==="group")return l`${Os({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:l`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(n.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(n.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:qd(n,e)})}${zs("group",e)}`;if(e.selectedClips.length>1)return Os({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:l`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:yh(e)});let s=e.clip;if(!s)return"";let i=le[s.type],o=(s.type==="video"||s.type==="audio")&&!!s.src;return l`
    <div class="insp-selection-strip">
      <lc-icon name=${i?.icon||"circle"} size="13" class="text-primary"></lc-icon>
      <span class="insp-selection-type">${i?.label||s.type}</span>
      <div class="insp-selection-actions">
        ${o?l`
          <button class="icon-button" title="Generate captions from the transcript" ?disabled=${e.captionsBusy}
            @click=${()=>t.generateCaptions(s)}>
            <lc-icon name=${e.captionsBusy?"loader":"captions"} size="12"></lc-icon>
          </button>
        `:""}
        ${s.type==="video"&&s.src?l`
          <button class="icon-button" title="Detach audio (extract to library + aligned track)" ?disabled=${e.detachingAudio}
            @click=${()=>t.detachAudio(s)}>
            <lc-icon name=${e.detachingAudio?"loader":"audio-lines"} size="12"></lc-icon>
          </button>
        `:""}
        ${s.parentId?l`
          <button class="icon-button" title="Remove from group" @click=${()=>t.removeFromGroup(s.id)}>
            <lc-icon name="folder-minus" size="12"></lc-icon>
          </button>
        `:""}
        <button class="icon-button danger" title="Delete clip" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      </div>
    </div>
    ${zs("element",e)}
  `};var vh=80,iu=P({tag:"studio-inspector",style:!0,props:{activeSlug:d.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:d.object({defaultValue:null,sync:"studioDoc"}),project:d.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:d.object({defaultValue:null,sync:"studioDoc"}),selectedClips:d.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:d.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:d.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:d.boolean({defaultValue:!1,sync:"studioDoc"}),caption:d.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:d.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:d.array({defaultValue:[],sync:"studioDoc"}),activePage:d.number({defaultValue:0,sync:"studioDoc"}),pages:d.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:d.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:d.array({defaultValue:[],sync:"studioDoc"}),templateInfo:d.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:d.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:d.object({defaultValue:{},sync:"studioDoc"}),savedAt:d.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:d.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},vh)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:R.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return l`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?l`
            ${Vd({context:nu(t),items:tu(t)})}
            ${su(t)}
            ${zs("project",t)}
          `:l`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var ou=P({tag:"studio-template-swap-modal",style:!0,mixins:[Cs({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:d.object({attribute:!1,defaultValue:null}),selectedId:"",values:d.object({attribute:!1,defaultValue:{}}),entries:d.array({defaultValue:[]}),applying:!1},events:{close:d.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await V.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?V.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],n=await V.templateData(e.id,this.values),s=await V.brandKit(),i=[];for(let o of this.entries){let a=(await V.fillTemplate({templateId:o.id,data:n,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];a&&i.push({id:o.id,scene:a,options:{format:"webp",quality:.8,scale:240/a.meta.width,fs:we(),brand:s}})}return{key:JSON.stringify([t,this.values,this.entries.map(o=>`${o.id}:${o.updatedAt??""}`)]),items:i}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await ne.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await V.changeTemplate(this.slug,this.selectedId):await V.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return l``;let t=this.project.templateId;return l`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="layout-template" size="16"></lc-icon>
          ${e.name} template
          ${this.previewsPending?l`<span class="ts-rendering">drawing…</span>`:""}
        </div>
        <div class="ts-grid ${e.manage?.change?"is-managed":""}">
          <div class="ts-cards">
            ${this.entries.map(n=>l`
              <lc-tile size="fill" aspect="4/5" interactive data-template-card=${n.id}
                ?selected=${n.id===this.selectedId} src=${this.previews[n.id]||""} icon=${this.previews[n.id]?"":"layout-template"}
                label=${n.name} meta=${n.id===t?"Current":n.edited?"Edited":""}
                @select=${()=>{this.selectedId=n.id}}></lc-tile>
            `)}
          </div>
          ${e.manage?.change?"":l`
            <div class="ts-form">
              ${be(e.variables,this.values,(n,s)=>this._onChange(n,s))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var Fs=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],wh={video:"Reel",carousel:"Carousel",image:"Image"},xh=["coverTitle","title","headline","heading","placeName","hook","quote"],ru=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",$h=e=>Ve.value.includes(e),lu=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},Ao=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),kh=e=>lu(e)?"Story":wh[e.creates||""]||"Building block",_h=e=>{let t=xh.map(n=>e.sample?.[n]).find(n=>typeof n=="string"&&n.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},au=(e,t,n)=>e==="reels"?n.creates==="video":e==="carousels"?n.creates==="carousel":e==="stories"?lu(n):e==="series"?Ao(n):e==="yours"?t.source==="workspace":!0,cu=P({tag:"studio-templates-view",style:!0,mixins:[Ft({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:d.array({defaultValue:[]}),defaults:d.object({attribute:!1,defaultValue:{}}),thumbs:d.object({attribute:!1,defaultValue:{}}),filter:"",tab:d.string({defaultValue:"all",enum:Fs.map(e=>e.id)}),creates:d.array({defaultValue:[]}),myLook:!0,usage:d.object({attribute:!1,defaultValue:{}}),using:d.object({attribute:!1,defaultValue:null}),creating:d.object({attribute:!1,defaultValue:null}),busy:!1,_pending:d.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await Tt()).ready)return;this.filter=ru(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(Oe(qn,e)),this.$own(Ve.subscribe(e));let t=V.social();if(t){let n=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",n)),this.$own(t.$state.subscribe("scope",n)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=ru(this.uri))},async _load(){this.entries=await V.templateEntries();let e={};for(let t of V.templateKinds())e[t.id]=await V.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=V.social();if(!e)return;let t=e.scopedPosts(),n=e.kpis(t).avgViews,s=e.buildCuts(t),i={};for(let o of s.byTemplate)i[String(o.key)]={n:o.n,ratio:n&&o.avgViews?Math.round(o.avgViews/n*10)/10:null};this.usage=i},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,n=await V.templatePreview(e,{width:360,brand:t});n&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:n})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return ve(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=V.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:Fn(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await V.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await V.customizeTemplate(e.id);t.outputs[0]&&await ve(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let n=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>V.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let s=await ne.prompt("Rename template",{value:t.name});s?.trim()&&await V.renameTemplate(t.id,s.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>V.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await ne.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await V.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await ne.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await V.deleteTemplate(t.id)}}];Qe(e,{items:n,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=V.templateKinds(),t=this.filter&&e.some(n=>n.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await V.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await ve(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=V.templateKind(e.kind);return!!t&&Ao(t)&&$h("series")},_usageLine(e,t){let n=this.usage[e.id];return[kh(t),n?.n?`used ${n.n} ${n.n===1?"time":"times"}`:"",n?.ratio?`${n.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let n=_h(t),s=this.thumbs[e.id]||"",i=this.defaults[t.id]===e.id;return l`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${s} alt=${e.name} .scrim=${!!n}
          @click=${()=>this._use(e)}>
          ${s?"":l`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${Ao(t)?l`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
          ${i?l`<lc-tag slot="top" size="sm" variant="primary">Default</lc-tag>`:""}
          ${n?l`<strong slot="bottom" class="tv-card-sample">${n}</strong>`:""}
          <div class="tv-card-body">
            <div class="tv-card-text">
              <span class="tv-card-name">${e.name}</span>
              <span class="tv-card-meta">${e.name===t.name?this._usageLine(e,t):`${t.name}. ${this._usageLine(e,t)}`}</span>
            </div>
            <div class="tv-card-actions">
              ${this._canStartSeries(e)?l`<lc-button size="xs" iconOnly icon="repeat" tooltip="Start a series" data-template-series=${e.id}
                @click=${o=>{o.stopPropagation(),this._startSeries(e)}}></lc-button>`:""}
              <lc-button size="xs" iconOnly icon="pencil" tooltip="Edit" data-template-edit=${e.id}
                @click=${o=>{o.stopPropagation(),this._edit(e)}}></lc-button>
              <lc-button size="xs" iconOnly icon="ellipsis-vertical" tooltip="More" data-template-menu=${e.id}
                @click=${o=>this._menu(o,e)}></lc-button>
            </div>
          </div>
        </lc-media-card>
      </div>
    `},_pairs(){let e=new Map(V.templateKinds().map(n=>[n.id,n])),t=Array.isArray(this.creates)&&this.creates.length?this.creates:null;return this.entries.filter(n=>!this.filter||n.kind===this.filter).map(n=>({entry:n,kind:e.get(n.kind)})).filter(n=>{if(!n.kind)return!1;if(!t)return!0;let s=n.kind.creates;return!!s&&t.includes(s)}).map(n=>n)},_renderUse(){let e=this.using;if(!e)return"";let t=V.templateKind(e.entry.kind);if(!t)return"";let n=t.variables.filter(o=>!o.advanced),s=t.variables.filter(o=>o.advanced),i=(o,r)=>{this.using={...e,values:{...e.values,[o]:r}}};return l`
      <lc-modal size="lg" open @modal-close=${()=>{this.using=null}}>
        <div slot="header" class="text-sm font-semibold">New from ${e.entry.name}</div>
        <div class="tv-use">
          ${be([{key:"name",label:"Project name",type:"text",required:!0}],{name:e.name},(o,r)=>{this.using={...e,name:String(r??"")}})}
          ${be(n,e.values,i)}
          ${s.length?l`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${be(s,e.values,i)}
            </details>
          `:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.using=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy||!e.name.trim()} @click=${()=>this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `},_renderNew(){let e=this.creating;if(!e)return"";let n=[{key:"kind",label:"Kind",type:"select",options:V.templateKinds().map(s=>({label:s.name,value:s.id}))},{key:"name",label:"Name",type:"text",required:!0}];return l`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${be(n,e,(s,i)=>{this.creating={...e,[s]:String(i??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=V.templateKinds(),t=this._pairs(),n=t.filter(({entry:r,kind:a})=>au(this.tab,r,a)),s=this.filter?e.find(r=>r.id===this.filter):null,i=Math.max(0,Fs.findIndex(r=>r.id===this.tab)),o=!(Array.isArray(this.creates)&&this.creates.length===1);return l`
      <div class="tv-root">
        <header class="tv-head">
          ${o?l`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${i}
              @tab-change=${r=>{this.tab=Fs[r.detail]?.id??"all"}}>
              ${Fs.map(r=>l`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:a,kind:c})=>au(r.id,a,c)).length}</span></button>`)}
              <div slot="panel"></div>
            </lc-tabs>
          `:l`<span class="tv-note">${this.creates[0]==="video"?"Reels":this.creates[0]==="carousel"?"Carousels":"Templates"}</span>`}
          <div class="tv-head-actions">
            <lc-switch size="sm" label="My look" ?checked=${this.myLook} data-my-look
              @change=${r=>this._setMyLook(r.detail.checked)}></lc-switch>
            <lc-button size="sm" primary icon="plus" ?disabled=${!e.length} @click=${()=>this._startNew()}>New template</lc-button>
          </div>
        </header>
        ${s?l`
          <div class="tv-filter">
            <lc-tag clickable selected data-kind-filter @click=${()=>{this.filter=""}}>${s.name} <lc-icon name="x" size="12"></lc-icon></lc-tag>
            ${s.description?l`<span class="tv-note">${s.description}</span>`:""}
          </div>
        `:""}
        ${o&&this.tab==="series"?l`<p class="tv-note">Series templates take a list or a data source and fill themselves.</p>`:""}
        ${e.length?n.length?l`<div class="tv-cards">${n.map(({entry:r,kind:a})=>this._renderCard(r,a))}</div>`:l`<lc-empty-state icon="layout-template" description=${this.tab==="yours"?"Templates you make or edit show here.":"No templates here yet."}></lc-empty-state>`:l`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `}});var du=e=>pe({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var Io=(e,t=12)=>{let n=Math.max(0,Number(e)||0),s=Math.max(1,Math.floor(t));return Array.from({length:s},(i,o)=>Math.round((o+.5)*n/s))},uu=(e,t,n=12)=>{let s=Math.max(1,Number(t)||0),i=Math.max(1,Math.floor(n)),o=Math.max(0,Number(e)||0);return Math.min(i-1,Math.max(0,Math.floor(o/s*i)))};var Sh=12,Mh=4,pu=1500,yt=new Map,Po=0,mu=[],Th=()=>new Promise(e=>{let t=()=>{Po++,e(void 0)};Po<Mh?t():mu.push(t)}),Ch=()=>{Po--,mu.shift()?.()},fu=(e,t)=>Promise.race([e,new Promise((n,s)=>setTimeout(()=>s(new Error("filmstrip: first frame over budget")),t))]),Ro=(e,t,n)=>{let s=36/Math.max(1,n),i=document.createElement("canvas");return i.width=Math.max(1,Math.round(t*s)),i.height=36,i.getContext("2d")?.drawImage(e,0,0,i.width,i.height),i},Eh=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-W4D7XG5N.js"),n=await t(e);if(!n)return null;try{let s=Math.round(n.duration*1e3),i=Io(s),o=await fu(n.frameAt("filmstrip",i[0]),pu);if(!o)return null;let r=n.width||o.width,a=n.height||o.height,c=[Ro(o,r,a)];for(let m of i.slice(1)){let f=await n.frameAt("filmstrip",m);c.push(Ro(f||o,r,a))}return{frames:c,durationMs:s,width:c[0].width,height:36}}finally{n.dispose()}},Ah=async e=>{let{createVideoSource:t,awaitFrameAt:n,disposeVideoSource:s}=await import("./video-sources-L4V2FL3K.js"),i=await fu(t(e),pu);try{let o=Math.round((i.duration||0)*1e3),r=[];for(let a of Io(o))await n(i,a),r.push(Ro(i.videoEl,i.width,i.height));return{frames:r,durationMs:o,width:r[0]?.width||0,height:36}}finally{s(i)}},Ih=async(e,t,n)=>{let s=await e?.readFileAsBlob?.(Jt(t,n));if(!s)return null;await Th();try{return await Eh(s)??await Ah(s)}catch(i){return console.warn("[studio] filmstrip unavailable:",i instanceof Error?i.message:i),null}finally{Ch()}},hu=(e,t,n)=>{let s=`${t}:${n}`,i=yt.get(s);if(i)return yt.delete(s),yt.set(s,i),i;let o=Ih(e,t,n);for(yt.set(s,o);yt.size>Sh;){let r=yt.keys().next().value;if(r===void 0)break;yt.delete(r)}return o};var gu=P({tag:"studio-tl-filmstrip",mixins:[du("_draw"),md("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:d.boolean({reactive:!1,defaultValue:!1}),_strip:d.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=we();if(!e)return;this._strip||(this._strip=await hu(e,this.slug,this.src));let t=this._strip,n=this.querySelector("canvas");if(!t||!t.frames.length||!n||!n.clientWidth)return;let s=n.clientWidth,i=n.clientHeight||t.height;n.width=s,n.height=i;let o=n.getContext("2d");if(!o)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*i)),a=this.spanMs||t.durationMs||1;for(let c=0;c<s;c+=r){let m=(this.inMs||0)+(c+r/2)/s*a,f=t.frames[uu(m,t.durationMs,t.frames.length)];f&&o.drawImage(f,c,0,r,i)}},render(){return l`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var jo=[{id:"text",label:"Text",icon:le.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:le.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:le.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:le["color-bg"]?.icon||"square",types:["color-bg"]}],Ph=e=>jo.find(t=>t.types.includes(e))?.id||"overlay",Rh=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,jh=e=>{let t=[...e].sort((s,i)=>s.startMs-i.startMs),n=[];for(let s of t){let i=n.findIndex(o=>o<=s.startMs);i===-1&&(i=n.length,n.push(0)),s.subRow=i,n[i]=s.startMs+s.durationMs}return{items:t,subRowCount:Math.max(1,n.length)}},bu=e=>{let t=e?.layers||[],n=Object.fromEntries(jo.map(i=>[i.id,[]]));for(let i of t){if(i.parentId)continue;if(i.type==="group"){let r=Pn(e,i.id);n.scenes.push({clip:i,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let o=Ph(i.type);n[o].push({clip:i,startMs:Number(i.start)||0,durationMs:Rh(i),subRow:0})}let s=[];for(let i of jo){let o=n[i.id];if(!o.length)continue;let r=jh(o);s.push({id:i.id,label:i.label,icon:i.icon,items:r.items,subRowCount:r.subRowCount})}return s},yu=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),vu=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var vn=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],Oh=2e3,Vs=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let n=Math.floor(t/6e4),s=Math.round(t%6e4/1e3);return`${n}:${String(s).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},wu=({durationMs:e,msPerPx:t,minLabelPx:n=56})=>{let s=Math.max(Number(t)||0,.001),i=Math.max(0,Number(e)||0),o=vn.findIndex(m=>m.major/s>=n);for(o<0&&(o=vn.length-1);o<vn.length-1&&i/vn[o].minor>Oh;)o++;let r=vn[o],a=[],c=[];for(let m=0;m<=i;m+=r.minor){let f=m/s;m%r.major===0?a.push({ms:m,px:f,label:Vs(m)}):c.push({ms:m,px:f})}return{step:r.major,minorStep:r.minor,major:a,minor:c}};var xu=({getTimeline:e,getRows:t,getSelectedIds:n,getRowsEl:s,getMode:i,getMsPerPx:o,$requestUpdate:r,setCursor:a,getPlayheadMs:c,onSnapGuide:m})=>{let f=()=>i?.()==="tracks",v=()=>o?.()??Qn,g=null,$=null,S=null,_=M=>{M!==S&&(S=M,m?.(M))},w=M=>{let A=e(),O=new Set([0]);A?.meta?.duration&&O.add(A.meta.duration);let z=c?.();typeof z=="number"&&Number.isFinite(z)&&O.add(z);for(let q of A?.layers||[]){if(!q||M.has(q.id)||q.type==="group"||q.hidden)continue;let H=q.start||0,W=q.type==="audio"?Math.max(0,(q.out??0)-(q.in??0)):q.duration||0;O.add(H),W&&O.add(H+W)}return[...O]},u=M=>{if(!g?.snapEdges)return null;let A=null;for(let O of M)for(let z of g.snapEdges){let q=Math.abs(z-O);q<=10*v()&&(!A||q<A.dist)&&(A={dist:q,edge:z,shift:z-O})}return A};return{beginDrag:(M,A,O)=>{if(M.button!==0)return;if(M.preventDefault(),M.stopPropagation(),Me(e()?.layers||[],A)){R.selectClip(A.id,M.shiftKey||M.metaKey||M.ctrlKey?"toggle":"set");return}let z=O;if(z==="pending"&&A.type!=="group"){let U=M.currentTarget.getBoundingClientRect(),C=M.clientX-U.left;C<Et?z="resize-left":C>U.width-Et&&(z="resize-right")}let H=t().findIndex(U=>U.layer.id===A.id);if(g={type:z,clipId:A.id,clipType:A.type,startX:M.clientX,startY:M.clientY,origStart:A.start,origDuration:A.duration,sourceDisplayIdx:H,targetDisplayIdx:H,moved:!1,modKey:M.shiftKey||M.metaKey||M.ctrlKey,batchOpen:!1},A.type==="group"){let C=(e()?.layers||[]).filter(L=>L.parentId===A.id);g.origChildStarts=Object.fromEntries(C.map(L=>[L.id,Number(L.start)||0]))}let W=new Set([A.id]);if(g.origChildStarts)for(let U of Object.keys(g.origChildStarts))W.add(U);g.snapEdges=w(W),z==="vertical-locked"&&(a("grabbing"),R.beginUndoBatch("Reorder layer"),g.batchOpen=!0,r())},beginMarquee:M=>{if(M.button!==0)return;let O=M.target?.classList;if(!O?.contains?.("tl-strip-col")&&!O?.contains?.("tl-rows"))return;let z=s();if(!z)return;let q=z.getBoundingClientRect();M.preventDefault(),$={startX:M.clientX-q.left,startY:M.clientY-q.top,endX:M.clientX-q.left,endY:M.clientY-q.top,modKey:M.shiftKey||M.metaKey||M.ctrlKey,moved:!1},r()},onMove:M=>{let A=R;if($){let W=s();if(!W)return;let U=W.getBoundingClientRect();$={...$,endX:M.clientX-U.left,endY:M.clientY-U.top,moved:!0},r();return}if(!g)return;let O=M.clientX-g.startX,z=M.clientY-g.startY;if(!g.moved){if(Math.abs(O)<wi&&Math.abs(z)<wi)return;if(g.moved=!0,g.type==="pending"){f()||Math.abs(O)>=Math.abs(z)?g.type="horizontal":(g.type="vertical",a("grabbing"));let W=g.type==="horizontal"?"Time-shift clip":"Reorder layer";A.beginUndoBatch(W),g.batchOpen=!0,r()}else!g.batchOpen&&(g.type==="resize-left"||g.type==="resize-right")&&(A.beginUndoBatch("Resize clip"),g.batchOpen=!0)}let q=O*v(),H=Jn(q);if(g.type==="horizontal"){if(g.clipType==="group"&&g.origChildStarts){let F=Math.min(...Object.values(g.origChildStarts)),Y=Math.max(H,-F);A.timeShiftGroupSet(g.clipId,Y,g.origChildStarts);return}let W=g.origStart+q,U=g.origDuration||0,C=u([W,W+U]),L=Math.max(0,C?W+C.shift:g.origStart+H);_(C?C.edge:null),A.updateClip(g.clipId,{start:L});return}if(g.type==="resize-right"){let W=g.origStart+g.origDuration+q,U=u([W]),C=U?U.edge:g.origStart+g.origDuration+H;_(U?U.edge:null),A.updateClip(g.clipId,{duration:Math.max(100,C-g.origStart)});return}if(g.type==="resize-left"){let W=g.origStart+q,U=u([W]),C=Math.max(0,U?U.edge:g.origStart+H);_(U?U.edge:null);let L=C-g.origStart,F=Math.max(100,g.origDuration-L);A.updateClip(g.clipId,{start:C,duration:F});return}if(g.type==="vertical"||g.type==="vertical-locked"){let W=s();if(!W)return;let U=W.getBoundingClientRect(),C=t(),L=M.clientY-U.top,F=Math.max(0,Math.min(C.length,Math.round(L/mt)));F!==g.targetDisplayIdx&&(g.targetDisplayIdx=F,r())}},onUp:()=>{let M=R;if($){let O=$;if($=null,!O.moved){O.modKey||M.selectClips([],"set"),r();return}let z=La(O,t(),v());M.selectClips(z,O.modKey?"append":"set"),r();return}if(!g)return;let A=g;if(g=null,_(null),a(""),!A.moved){A.batchOpen&&M.commitUndoBatch(),M.selectClip(A.clipId,A.modKey?"toggle":"set"),r();return}if(A.type==="vertical"||A.type==="vertical-locked"){let O=e()?.layers||[],z=t(),q=n(),H=q.includes(A.clipId)&&q.length>1?q.slice():[A.clipId],W=Ps(A.clipId,O);for(let C of H)W.add(C);let U=yn({rows:z,displayIdx:A.targetDisplayIdx,allLayers:O,sourceSet:W});W.size>1?M.moveLayers([...W],U):M.moveLayer(A.clipId,U)}A.batchOpen&&M.commitUndoBatch(),r()},cancel:()=>{g=null,$=null,_(null),a("")},dragInfo:()=>g,marqueeState:()=>$,marqueeRect:()=>{if(!$?.moved)return null;let M=Math.min($.startX,$.endX),A=Math.min($.startY,$.endY),O=Math.abs($.endX-$.startX),z=Math.abs($.endY-$.startY);return{x:M,y:A,w:O,h:z}}}};var Dh={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},$u={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},ku=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,_u=(e,t)=>l`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${n=>t.commitRename(e,n.target.value)}
    @keydown=${n=>{n.key==="Enter"?n.target.blur():n.key==="Escape"&&(t.cancelRename(),n.target.blur())}} />
`,Oo=(e,{width:t,style:n,classes:s,tooltip:i,resizable:o,locked:r,filmstrip:a,fs:c,on:m})=>{let f=Dh[e.type]||"other",v=$u[e.type]||"circle",g=e.type==="audio",$=!!a&&e.type==="video"&&!!e.src&&t>40,S=e.type==="group"?e.name||"Group":st(e),_=e.animations||[],w=_.some(p=>p.range==="in"),u=_.some(p=>p.range==="out");return l`
    <div class="tl-clip tl-clip-${f} ${s} ${r?"is-locked":""} ${$?"has-strip":""}" style=${n} title=${r?`${i} \xB7 locked`:i} data-clip=${e.id}
      @mousedown=${p=>m.clipDown(p,e)}
      @contextmenu=${p=>m.clipContextMenu(p,e)}>
      ${$?l`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${a.slug} .inMs=${e.in||0} .spanMs=${ku(e)}></studio-tl-filmstrip>
      `:""}
      ${g&&e.src&&t>24?l`
        <asset-wave class="tl-wave" .fs=${c} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${o&&!r?l`<div class="tl-resize tl-resize-left" style="width:${Et}px;"></div>`:""}
      ${r&&t>20?l`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?l`<lc-icon name=${v} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?l`<span class="tl-clip-label">${S}</span>`:""}
      ${w?l`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${u?l`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${o&&!r?l`<div class="tl-resize tl-resize-right" style="width:${Et}px;"></div>`:""}
    </div>
  `},Lh=(e,t)=>{let{msPerPx:n,timelineWidth:s,selectedClipIds:i,renamingId:o,isVerticalDrag:r,dragInfo:a,timeline:c,on:m}=t,f=i?.includes(e.id),v=!!e.hidden,g=Pn(c,e.id),$=Math.max(0,g.end-g.start),S=g.start/Math.max(n,.001),_=Math.max(4,$/Math.max(n,.001)),w=(c?.layers||[]).filter(k=>k.parentId===e.id).length,u=e.name||"Group",p=o===e.id,h=r&&a?.clipId===e.id,y=!!e.locked;return l`
    <div class="tl-row tl-group-row ${h?"is-dragging":""}"
      style="height:${Ct}px;margin-bottom:${pt}px;">
      <div class="tl-label" style="width:${ce}px;flex:0 0 ${ce}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${k=>m.gripDown(k,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${v?"is-off":""}"
          title=${v?"Show group":"Hide group"}
          @click=${k=>m.toggleVisibility(k,e)}>
          <lc-icon name=${v?"eye-off":"eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${y?"is-on":""}" data-lock
          title=${y?"Unlock group":"Lock group"}
          @click=${k=>m.toggleLock(k,e)}>
          <lc-icon name=${y?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${e.collapsed?"Expand":"Collapse"}
          @click=${()=>m.toggleGroupCollapse(e)}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${p?_u(e,m):l`
          <span class="tl-name" title=${u}
            @dblclick=${()=>m.startRename(e)}>${u}</span>
        `}
        <span class="tl-group-count">${w}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${k=>m.openMenu(k,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${w>0?Oo(e,{width:_,style:`left:${S}px;width:${_}px;`,classes:`${f?"is-selected":""} ${v?"is-off":""}`,tooltip:`${u} \xB7 ${w} child${w===1?"":"ren"}`,resizable:!1,locked:y,filmstrip:null,fs:t.fs,on:m}):""}
      </div>
    </div>
  `},zh=(e,t,n)=>{let{msPerPx:s,timelineWidth:i,selectedClipIds:o,renamingId:r,isVerticalDrag:a,dragInfo:c,on:m}=n,f=o?.includes(e.id),v=$u[e.type]||"circle",g=le[e.type],$=e.type==="audio",S=$?e.muted:e.hidden,_=$?S?"volume-x":"volume-2":S?"eye-off":"eye",w=st(e),u=e.start/Math.max(s,.001),p=Math.max(4,ku(e)/Math.max(s,.001)),h=e.animations||[],y=`${g?.label||e.type}${h.length?" \xB7 "+h.map(T=>T.presetId).join(", "):""}${S?$?" \xB7 muted":" \xB7 hidden":""}`,k=r===e.id,x=Me(n.timeline.layers||[],e),b=a&&c&&(c.clipId===e.id||o.length>1&&o.includes(c.clipId)&&o.includes(e.id));return l`
    <div class="tl-row ${t?"tl-child-row":""} ${b?"is-dragging":""}"
      style="height:${Ct}px;margin-bottom:${pt}px;">
      <div class="tl-label" style="width:${ce}px;flex:0 0 ${ce}px;padding-left:${t*Oa}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${T=>m.gripDown(T,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${S?"is-off":""}"
          title=${$?S?"Unmute":"Mute":S?"Show":"Hide"}
          @click=${T=>m.toggleVisibility(T,e)}>
          <lc-icon name=${_} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${x?"is-on":""}" data-lock
          title=${x?"Unlock":"Lock"}
          @click=${T=>m.toggleLock(T,e)}>
          <lc-icon name=${x?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${v} size="11" class="tl-row-type"></lc-icon>
        ${k?_u(e,m):l`
          <span class="tl-name" title=${w}
            @dblclick=${()=>m.startRename(e)}>${w}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${T=>m.openMenu(T,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${i}px;flex:0 0 ${i}px;">
        ${Oo(e,{width:p,style:`left:${u}px;width:${p}px;`,classes:`${f?"is-selected":""} ${S?"is-off":""}`,tooltip:y,resizable:!0,locked:x,filmstrip:n.filmstrips?{slug:n.slug}:null,fs:n.fs,on:m})}
      </div>
    </div>
  `},Su=(e,t)=>e.isGroup?Lh(e.layer,t):zh(e.layer,e.depth,t),Fh=(e,t)=>{let{msPerPx:n,selectedClipIds:s,on:i,timeline:o}=t,r=e.clip,a=s?.includes(r.id),c=e.startMs/Math.max(n,.001),m=Math.max(6,e.durationMs/Math.max(n,.001)),f=e.subRow*(Ct+2),v=r.type==="audio",g=e.isGroup?!!r.hidden:v?r.muted:r.hidden,$=e.isGroup?(o?.layers||[]).filter(w=>w.parentId===r.id).length:0,S=e.isGroup?r.name||"Group":st(r),_=Me(o.layers||[],r);return Oo(r,{width:m,style:`left:${c}px;width:${m}px;top:${f}px;height:${Ct}px;`,classes:`tl-lane-clip ${a?"is-selected":""} ${g?"is-off":""}`,tooltip:e.isGroup?`${S} \xB7 ${$} child${$===1?"":"ren"}`:S,resizable:!e.isGroup,locked:_,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:i})},Mu=(e,t)=>{let{timelineWidth:n,on:s}=t,i=e.subRowCount*(Ct+2)+pt,o=yu(e),r=e.id==="audio",a=r?o?"volume-x":"volume-2":o?"eye-off":"eye",c=r?o?"Unmute lane":"Mute lane":o?"Show lane":"Hide lane",m=vu(e);return l`
    <div class="tl-lane" data-lane=${e.id} style="height:${i}px;">
      <div class="tl-lane-label" style="width:${ce}px;flex:0 0 ${ce}px;">
        <button class="cr-row-eye ${o?"is-off":""}" data-lane-toggle title=${c}
          @click=${f=>s.toggleLane(f,e)}>
          <lc-icon name=${a} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${m?"is-on":""}" data-lane-lock title=${m?"Unlock lane":"Lock lane"}
          @click=${f=>s.toggleLaneLock(f,e)}>
          <lc-icon name=${m?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${e.icon} size="12"></lc-icon>
        <span class="tl-lane-name">${e.label}</span>
        <span class="tl-lane-count">${e.items.length}</span>
      </div>
      <div class="tl-strip-col" style="width:${n}px;flex:0 0 ${n}px;">
        ${e.items.map(f=>Fh(f,t))}
      </div>
    </div>
  `};var Nh=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],Tu=({timelineStyle:e,zoom:t,hasSelection:n,canSplit:s,filmstrips:i,on:o})=>{let r=R;return l`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${Nh} value=${e} data-timeline-mode
        @change=${a=>{r.timelineStyle=a.detail.value}}></lc-segmented>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="scissors" tooltip="Split at playhead (Ctrl+B)" data-split ?disabled=${!s}
        @click=${()=>r.splitAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="flag" tooltip="Add marker (M)" data-marker-add
        @click=${()=>r.addMarkerAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="trash-2" tooltip="Delete selection" ?disabled=${!n}
        @click=${()=>r.deleteSelection()}></lc-button>
      <div class="tl-toolbar-spacer"></div>
      <lc-button ghost size="sm" iconOnly icon="film" tooltip=${i?"Hide filmstrips":"Show filmstrips"} data-filmstrips
        aria-pressed=${i?"true":"false"} @click=${()=>{r.timelineFilmstrips=!i}}></lc-button>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=yi}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(yi)} max=${Math.log2(vi)} step="0.05" .value=${Math.log2(t)}
        @input=${a=>r.setTimelineZoom(2**a.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=vi}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>o.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var Vh=16,Do=(e,t)=>e/Math.max(t,.001),Cu=P({tag:"studio-timeline-view",style:!0,props:{timeline:d.object(),selectedClipIds:d.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:d.object(),timelineStyle:d.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:d.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:d.boolean({defaultValue:!0,sync:"studioDoc"}),slug:d.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:d.object({reactive:!1,defaultValue:null}),_scrubRect:d.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=xu({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:n=>{document.body.style.cursor=n},getPlayheadMs:()=>this.playheadMs,onSnapGuide:n=>{this.snapGuideMs=n??-1}});let e=n=>{this._scrubRect?this._scrubTo(n.clientX):this._dragCtl.onMove(n)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return Da(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return Rn(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-ce-Vh;R.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),R.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let n=R;this.selectedClipIds.includes(t.id)||n.selectClip(t.id,"set"),bt(t,{x:e.clientX,y:e.clientY},{onRename:s=>this._startRename(s)})},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let n=e.currentTarget.getBoundingClientRect();bt(t,{x:n.left,y:n.bottom+4},{onRename:s=>this._startRename(s)})},_dropContext(e){return yd({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!Kn(t))return;e.preventDefault(),t.dropEffect="copy";let n=this._dropContext(e);n&&(this.dropPreview=n)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=Yn(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let n=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let s=vd({rows:this._displayRows(),displayIdx:n.displayIdx,allLayers:this.timeline?.layers||[]});R.addClipsAt(t,n.ms,s)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),Qe(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>R.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let n=this.timeline?.meta?.duration||0,s=Math.max(0,Math.min(n,Math.round((e-t.left)*this._msPerPx())));R.scrub(s)},_toggleVisibility(e,t){let n=R;e.stopPropagation(),e.preventDefault(),t.type==="audio"?n.updateClip(t.id,{muted:!t.muted}):n.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),R.setLaneLocked(t.items.map(n=>n.clip.id),!t.items.every(n=>n.clip.locked))},_toggleLane(e,t){let n=R;e.stopPropagation();let s=t.items.map(i=>i.clip.id);t.id==="audio"?n.setLaneMuted(s,!t.items.every(i=>i.clip.muted)):n.setLaneVisibility(s,t.items.every(i=>i.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let n=(t||"").trim();n!==(e.name||"")&&R.updateClip(e.id,{name:n||null})},_toggleGroupCollapse(e){e.type==="group"&&R.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:we(),on:{gripDown:(t,n)=>this._onGripDown(t,n),clipDown:(t,n)=>this._onClipDown(t,n),clipContextMenu:(t,n)=>this._onClipContextMenu(t,n),toggleVisibility:(t,n)=>this._toggleVisibility(t,n),toggleLock:(t,n)=>this._toggleLock(t,n),openMenu:(t,n)=>this._openRowMenu(t,n),startRename:t=>this._startRename(t),commitRename:(t,n)=>this._commitRename(t,n),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:n,playPx:s}){return l`
      <div class="tl-scale-row" style="height:${ja}px;">
        <div class="tl-label-gutter" style="width:${ce}px;flex:0 0 ${ce}px;"></div>
        <div class="tl-scale" data-ruler style="width:${n}px;flex:0 0 ${n}px;"
          @mousedown=${i=>this._onScaleDown(i)}>
          ${e.minor.map(i=>l`<div class="tl-tick is-minor" style="left:${i.px}px;"></div>`)}
          ${e.major.map(i=>l`
            <div class="tl-tick" style="left:${i.px}px;"></div>
            <span class="tl-tick-label" style="left:${i.px+3}px;">${i.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(i=>l`
            <button class="tl-marker" data-marker=${i.id} style="left:${i.ms/t}px;"
              title=${i.label?`${i.label} \xB7 ${Vs(i.ms)}`:Vs(i.ms)}
              @mousedown=${o=>o.stopPropagation()}
              @click=${()=>R.scrub(i.ms)}
              @contextmenu=${o=>this._onMarkerContextMenu(o,i)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${s}px;"></div>
          ${this.snapGuideMs>=0?l`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderEditMarks(e){let t=ls.value;if(!t||!Array.isArray(t.ranges)||t.ranges.length===0)return"";let n=Do(t.ranges[0].startMs,e);return l`
      <div class="tl-edit-marks" style="left:${ce}px;">
        ${t.ranges.map(s=>{let i=Do(s.startMs,e),o=Math.max(2,Do(s.endMs-s.startMs,e));return l`<div class="tl-edit-mark" style="transform:translateX(${i}px);width:${o}px;"></div>`})}
        ${t.by==="carlos"?l`<span class="tl-edit-mark-tag" style="transform:translateX(${n}px) translateY(-100%);">Carlos</span>`:""}
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:n}){let s=this.playheadMs/t,i=ce+n,o=bu(this.timeline),r={msPerPx:t,timelineWidth:n,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:we(),timeline:this.timeline,on:{clipDown:(a,c)=>this._onClipDown(a,c),clipContextMenu:(a,c)=>this._onClipContextMenu(a,c),toggleLane:(a,c)=>this._toggleLane(a,c),toggleLaneLock:(a,c)=>this._toggleLaneLock(a,c)}};return l`
      <div class="tl-root tl-root-tracks" style="min-width:${i}px;"
        @dragover=${a=>this._onAssetDragOver(a)}
        @dragleave=${a=>this._onAssetDragLeave(a)}
        @drop=${a=>this._onAssetDrop(a)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:n,playPx:s})}
        <div class="tl-rows tl-lanes" style="min-width:${i}px;">
          ${o.length===0?l`<div class="tl-empty">No layers yet.</div>`:""}
          ${o.map(a=>Mu(a,r))}
          ${this._renderEditMarks(t)}
          <div class="tl-row-playhead" style="left:${ce+s}px;"></div>
          ${this.snapGuideMs>=0?l`<div class="tl-snap-guide" style="left:${ce+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:n}){let s=this._displayRows(),i=this.playheadMs/t,o=ce+n,r=this._dragCtl?.dragInfo?.(),a=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),c=a?r:null,m=a?r.targetDisplayIdx*mt-Math.floor(pt/2)-1:null,f=this.dropPreview,v=f?ce+f.ms/t:null,g=f?f.displayIdx*mt-Math.floor(pt/2)-1:0,$=this._rowCtx({msPerPx:t,timelineWidth:n,isVerticalDrag:a,dragInfo:c}),S=this._dragCtl?.marqueeRect?.();return l`
      <div class="tl-root" style="min-width:${o}px;"
        @dragover=${_=>this._onAssetDragOver(_)}
        @dragleave=${_=>this._onAssetDragLeave(_)}
        @drop=${_=>this._onAssetDrop(_)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:n,playPx:i})}
        <div class="tl-rows" style="min-width:${o}px;" @mousedown=${_=>this._onRowsDown(_)}>
          ${s.length===0?l`<div class="tl-empty">No layers yet.</div>`:""}
          ${s.map(_=>Su(_,$))}
          ${this._renderEditMarks(t)}
          ${m!=null?l`<div class="tl-drop-indicator" style="top:${m}px;"></div>`:""}
          ${S?l`<div class="tl-marquee" style="left:${S.x}px;top:${S.y}px;width:${S.w}px;height:${S.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${ce+i}px;"></div>
          ${this.snapGuideMs>=0?l`<div class="tl-snap-guide" style="left:${ce+this.snapGuideMs/t}px;"></div>`:""}
          ${v!=null?l`
            <div class="tl-drop-time" style="left:${v}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,g??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return l``;let e=this.timeline.meta,t=this._msPerPx(),n=this._timelineWidth(),i={ticks:wu({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:n};return l`
      ${Tu({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(o=>R.canSplitLayer(o,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${o=>this._onWheel(o)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(i):this._renderLayers(i)}
      </div>
    `}});var Eu=({timeline:e,tool:t,safeGuide:n,selectedClipIds:s,drillInId:i,playheadMs:o,canvas:r,assets:a,marquee:c,guides:m,on:f})=>{let v=()=>{let w=e?.meta;if(!n||!w?.width||!w?.height)return"";let u=w.height/w.width,p,h;if(u>=.99&&u<=1.4){let y=(1-w.width/w.height)/2*100;p={top:y,bottom:y,left:6,right:6},h="square-safe"}else if(u>1.6)p={top:7,bottom:20,left:5,right:12},h="reels-safe";else return"";return l`
      <div class="safe-overlay" style="top:${p.top}%;bottom:${p.bottom}%;left:${p.left}%;right:${p.right}%;">
        <span class="safe-label">${h}</span>
      </div>
    `},g=()=>{let w=c;if(!w||!e)return"";let u=e.meta,p=Math.min(w.startX,w.endX),h=Math.min(w.startY,w.endY),y=Math.abs(w.endX-w.startX),k=Math.abs(w.endY-w.startY);return l`
      <div class="marquee" style="left:${p/u.width*100}%;top:${h/u.height*100}%;width:${y/u.width*100}%;height:${k/u.height*100}%;"></div>
    `},$=()=>{if(!m?.length||!e)return"";let w=e.meta;return l`
      <div class="sel-overlay">
        ${m.map(u=>u.axis==="x"?l`<div class="align-guide align-guide-v" style="left:${u.pos/w.width*100}%;"></div>`:l`<div class="align-guide align-guide-h" style="top:${u.pos/w.height*100}%;"></div>`)}
      </div>
    `},S=()=>{if(t!=="select"||!e)return"";let w=e.meta,u=r?.getContext?.("2d"),p=new Set(s||[]),h=[];for(let y of e.layers||[]){if(!y||y.hidden||p.has(y.id)||y.type==="audio"||y.type==="color-bg"||y.type==="group"||o<(y.start||0)||o>=(y.start||0)+(y.duration||0))continue;let k=ct(y,w,u||null,a);if(!k)continue;(k.x+k.w<0||k.x>w.width||k.y+k.h<0||k.y>w.height)&&h.push({...k,id:y.id})}return h.length?l`
      <div class="sel-overlay">
        ${h.map(y=>l`
          <div class="offcanvas-box"
            style="left:${y.x/w.width*100}%;top:${y.y/w.height*100}%;width:${y.w/w.width*100}%;height:${y.h/w.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${k=>f.bodyDown(k,y.id)}></div>
        `)}
      </div>
    `:""},_=()=>{if(!s.length||!e)return"";let w=e.meta,u=r?.getContext?.("2d"),p=s.find(k=>ui(e,k)?.type==="group");if(p&&!i){let x=(e.layers||[]).filter(O=>O.parentId===p).filter(O=>o>=(O.start||0)&&o<(O.start||0)+(O.duration||0)),b=Zt(x,w,u||null,a);if(!b)return"";let T=`${b.x/w.width*100}%`,j=`${b.y/w.height*100}%`,M=`${b.w/w.width*100}%`,A=`${b.h/w.height*100}%`;return l`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${T};top:${j};width:${M};height:${A};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${x.length}</div>
          </div>
        </div>
      `}let h=[];for(let k of s){let x=ui(e,k);if(!x||x.type==="audio"||x.type==="color-bg"||x.type==="group"||o<x.start||o>=x.start+x.duration)continue;let b=ct(x,w,u,a);b&&h.push({...b,id:k,locked:Me(e.layers||[],x)})}if(!h.length)return"";let y=h.length===1;return l`
      <div class="sel-overlay">
        ${h.map(k=>{let x=`${k.x/w.width*100}%`,b=`${k.y/w.height*100}%`,T=`${k.w/w.width*100}%`,j=`${k.h/w.height*100}%`,M=k.rotation?`transform:rotate(${k.rotation}deg);`:"";return l`
            <div class="sel-box ${k.locked?"is-locked":""}" style="left:${x};top:${b};width:${T};height:${j};${M}"
              @mousedown=${A=>f.bodyDown(A,k.id)}>
              <div class="sel-badge">${Math.round(k.w)}×${Math.round(k.h)}${k.locked?" \xB7 Locked":""}</div>
              ${y&&!k.locked?l`
                <div class="sel-handle sel-handle-tl" @mousedown=${A=>f.handleDown(A,"tl",k.id)}></div>
                <div class="sel-handle sel-handle-tr" @mousedown=${A=>f.handleDown(A,"tr",k.id)}></div>
                <div class="sel-handle sel-handle-bl" @mousedown=${A=>f.handleDown(A,"bl",k.id)}></div>
                <div class="sel-handle sel-handle-br" @mousedown=${A=>f.handleDown(A,"br",k.id)}></div>
                <div class="sel-rot" @mousedown=${A=>f.handleDown(A,"rotate",k.id)}>
                  <lc-icon name="rotate-cw" size="10"></lc-icon>
                </div>
              `:""}
            </div>
          `})}
      </div>
    `};return[v(),_(),S(),g(),$()]};var qh=new Set(["done","error","cancelled"]),Au=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",Iu=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),Pu=e=>!!e&&!qh.has(e.stage);var Bh=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],Lo=(e,t)=>l`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,Vt=(e,t,n)=>l`
  <button class="export-action" @click=${n}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,zo=e=>e.map(t=>({value:t.id,label:t.label})),Uh=({meta:e,renderProgress:t,renderScaleId:n,renderFps:s,renderSpeed:i,renderNoAudio:o})=>{let r=R,a=Iu(t);return l`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${zo(bi(e||void 0))} .value=${n}
        @change=${c=>{r.renderScaleId=String(c.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${zo(Sa(e||void 0))} .value=${s}
        @change=${c=>{r.renderFps=String(c.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${Bh} .value=${i}
        @change=${c=>{r.renderSpeed=String(c.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${o}
        @change=${c=>{r.renderNoAudio=!!c.detail.checked}}></lc-switch>
    </div>
    ${Pu(t)?l`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:l`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${Au(t)}</div>
    ${a!=null?l`<lc-progress-bar size="sm" value=${a} max="100"></lc-progress-bar>`:""}
  `},Hh=({project:e,pages:t,exportScaleId:n})=>{let s=R,i=e?.kind||"video";return i==="carousel"?l`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${zo(bi(t[0]?.meta))} .value=${n}
          @change=${o=>{s.exportScaleId=String(o.detail.value)}}></lc-select>
      </div>
      ${Vt("download","Download slides",()=>s.downloadEachCarousel())}
      ${Vt("file-archive","Download .zip",()=>s.downloadCarousel())}
    `:i==="image"?Vt("image-down","Export image\u2026",()=>s.openModal("image-export")):l`
    ${Vt("image-down","Export frame (PNG)",()=>s.exportPng())}
    ${Vt("file-output","Export .otio",()=>s.exportOtio())}
    ${Vt("monitor-dot","Record screen\u2026",()=>s.openModal("recorder"))}
  `},Wh=({slug:e,renders:t,renderThumbs:n})=>{let s=R;return t.length===0?l`<div class="text-muted">No renders yet.</div>`:l`
    <div class="flex flex-col gap-1.5">
      ${t.map(i=>l`
        <div class="render-row">
          <div class="render-thumb ${i.kind==="png"?"is-png":"is-mp4"}"
            style=${n[i.id]?`background-image:url(${n[i.id]});background-size:cover;background-position:center;`:""}>
            ${n[i.id]?"":l`<lc-icon name=${i.kind==="png"?"image":"film"} size="16"></lc-icon>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold">${i.kind==="png"?"PNG":"MP4"} · ${i.width}×${i.height}</div>
            <div class="text-muted font-mono text-2xs truncate">${i.id}</div>
          </div>
          <div class="flex-none text-right">
            <div class="text-2xs text-muted">${Math.round((i.size||0)/1024)} KB</div>
            <div class="flex gap-0.5 mt-0.5">
              <button class="row-action" title="Create post from this render" @click=${()=>s.createPostFromRender(i)}>
                <lc-icon name="send" size="11"></lc-icon>
              </button>
              <button class="row-action" title="Download" @click=${()=>s.downloadRender(i)}>
                <lc-icon name="download" size="11"></lc-icon>
              </button>
              ${i.hasCover?l`
                <button class="row-action" title="Download cover.jpg (upload as the IG cover)"
                  @click=${()=>s.downloadUri(Yr(e,i.id,"cover.jpg"),`${e}-${i.id}-cover.jpg`)}>
                  <lc-icon name="camera" size="11"></lc-icon>
                </button>
              `:""}
              <button class="row-action" title="Delete render" @click=${()=>s.deleteRender(i.id)}>
                <lc-icon name="trash-2" size="11"></lc-icon>
              </button>
            </div>
          </div>
        </div>
      `)}
    </div>
  `},Ru=e=>{let t=e.project?.kind||"video";return l`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?Lo("Render",Uh(e)):""}
        ${Lo(t==="video"?"More":"Export",Hh(e))}
        ${Lo(e.renders.length?`History \xB7 ${e.renders.length}`:"History",Wh(e))}
      </div>
    </lc-popover>
  `};var ju=({canUndo:e,canRedo:t,undoLabel:n,redoLabel:s})=>{let i=R;return l`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${n}`:"Undo"} tooltipPosition="bottom" @click=${()=>i.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${s}`:"Redo"} tooltipPosition="bottom" @click=${()=>i.redo()}></lc-button>
  `},Kh=e=>{let t=R,{template:n,saveLabel:s}=e;return l`
    <header class="project-header is-template" data-template-header>
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>t.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${n.name} .onSave=${i=>t.renameTemplateDoc(i)}></lc-editable>
      </div>
      <lc-tag size="xs" variant="primary">${n.kindName} template</lc-tag>
      <div class="save-state" data-save-state>${s?l`<span class="save-dot ${s.startsWith("Saved")?"is-saved":""}"></span>${s}`:""}</div>
      <div class="flex-1 min-w-0"></div>
      ${n.outputs.length>1?l`
        <lc-segmented size="sm" data-template-outputs .options=${n.outputs.map(i=>({value:i.name,label:i.label}))} value=${n.output}
          @change=${i=>t.openTemplateOutput(i.detail.value)}></lc-segmented>
      `:""}
      <lc-switch size="sm" label="Sample" data-template-preview ?checked=${e.templatePreviewOn}
        @change=${i=>t.setTemplatePreview(i.detail.checked)}></lc-switch>
      <div class="header-divider"></div>
      ${ju(e)}
    </header>
  `},Ou=e=>{let{project:t,slug:n,template:s,saveLabel:i,canUndo:o,canRedo:r,undoLabel:a,redoLabel:c,exporting:m,exportIndex:f,exportTotal:v,exportPct:g,exportPanel:$,on:S}=e;if(s)return Kh({...e,template:s});let _=R,w=[{label:"Rename",icon:"pencil",onClick:()=>S.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>_.duplicateProject()},...V.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>_.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>_.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>_.deleteProject()}],u=m?l`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${f}/${v}${g?` \xB7 ${g}%`:""}</div>`:l`<div class="save-state" data-save-state>${i?l`<span class="save-dot ${i.startsWith("Saved")?"is-saved":""}"></span>${i}`:""}</div>`;return l`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>_.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||n} .onSave=${p=>_.commitRename(p)}></lc-editable>
      </div>
      ${u}
      <div class="flex-1 min-w-0"></div>
      ${ju({canUndo:o,canRedo:r,undoLabel:a,redoLabel:c})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>_.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${p=>S.query("#pv-export-panel")?.toggle(p.currentTarget)}>Export</lc-button>
        ${Ru($)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${p=>S.query("#pv-overflow-menu")?.toggle(p.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${w}></lc-dropdown>
      </div>
    </header>
  `};var Du=({tool:e,browserCollapsed:t,selectionLabel:n})=>{let s=R;return l`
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
      ${n?l`<span class="toolbar-selection">${n}</span>`:""}
    </div>
  `};var Lu=e=>{let{meta:t,project:n,playing:s,loop:i,playheadMs:o,editingDuration:r,zoomLabel:a,safeGuide:c,phone:m=!1,on:f}=e,v=R,g=(n?.kind||"video")==="video",$=l`
    <span class="timecode">
      <span class="text-primary">${Nn(o)}</span><span class="text-muted"> / </span>${r?l`
        <input type="number" min="1" step="0.1"
          class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
          .value=${(t.duration/1e3).toFixed(1)}
          @keydown=${S=>{S.key==="Enter"&&v.commitDuration(S.target.value),S.key==="Escape"&&(v.editingDuration=!1)}}
          @blur=${S=>v.commitDuration(S.target.value)} />
      `:l`
        <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
          @click=${()=>v.editingDuration=!0}>${Nn(t.duration)}</span>
      `}
    </span>`;if(m){let S=[...g?[{label:i?"Loop off":"Loop on",icon:"repeat",onClick:()=>{v.loop=!i}},{label:"Fit duration to content",icon:"fold-horizontal",onClick:()=>v.fitToContent()},{label:n?.coverMs!=null?"Cover frame set":"Set cover frame",icon:"camera",onClick:()=>v.setCover()},{divider:!0}]:[],{label:"Zoom out",icon:"minus",onClick:()=>f.zoomOut()},{label:`Fit (${a})`,onClick:()=>f.zoomFit()},{label:"Zoom in",icon:"plus",onClick:()=>f.zoomIn()},{label:c?"Hide safe-zone guide":"Show safe-zone guide",icon:"scan",checked:c,onClick:()=>{v.safeGuide=!c}}];return l`
      <div class="transport is-phone" data-phone-transport>
        ${g?l`
          <button class="play-button ${s?"is-playing":""}"
            title=${s?"Pause (Space)":"Play (Space)"}
            @click=${()=>v.togglePlay()}>
            <lc-icon name=${s?"pause":"play"} size="16"></lc-icon>
          </button>
          ${$}
        `:""}
        <div class="transport-spacer"></div>
        <button class="loop-button" title="More" data-transport-more
          @click=${_=>_.currentTarget?.parentElement?.querySelector("#pv-transport-more")?.toggle(_.currentTarget)}>
          <lc-icon name="ellipsis-vertical" size="16"></lc-icon>
        </button>
        <lc-dropdown id="pv-transport-more" position="top-right" .items=${S}></lc-dropdown>
      </div>
    `}return l`
    <div class="transport">
      ${g?l`
        <button class="play-button ${s?"is-playing":""}"
          title=${s?"Pause (Space)":"Play (Space)"}
          @click=${()=>v.togglePlay()}>
          <lc-icon name=${s?"pause":"play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${i?"is-on":""}"
          title=${i?"Loop on":"Loop off"}
          @click=${()=>v.loop=!i}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        ${$}
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>v.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${n?.coverMs!=null?"is-on":""}"
          title=${n?.coverMs!=null?`Cover frame: ${Nn(n.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>v.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      `:""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${()=>f.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${()=>f.zoomFit()}>
          <span class="zoom-label">${a}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>f.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${c?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{v.safeGuide=!c}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var zu=({saving:e,dirty:t,savedAt:n,now:s=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!n)return"";let i=Math.max(0,s-n);return i<1e4?"Saved just now":i<6e4?`Saved ${Math.floor(i/1e3)} s ago`:i<36e5?`Saved ${Math.floor(i/6e4)} min ago`:i<864e5?`Saved ${Math.floor(i/36e5)} h ago`:"Saved earlier"};var Fu=({getTimeline:e,getAssets:t,getPlayheadMs:n,getSelectedIds:s,getTool:i,getDrillInId:o,getCanvas:r,$requestUpdate:a})=>{let c=null,m=null,f=[],v=()=>m,g=()=>f,$=(x,b,T,j,M,A)=>{let O=T.width,z=T.height,q=[x.x,x.x+x.w/2,x.x+x.w],H=[x.y,x.y+x.h/2,x.y+x.h],W=[0,O/2,O],U=[0,z/2,z],C=n();for(let ie of b.layers||[]){if(!ie||M.has(ie.id)||ie.hidden||ie.type==="color-bg"||ie.type==="audio"||ie.type==="group"||C<(ie.start||0)||C>=(ie.start||0)+(ie.duration||0))continue;let de=ct(ie,T,j,t());de&&(W.push(de.x,de.x+de.w/2,de.x+de.w),U.push(de.y,de.y+de.h/2,de.y+de.h))}let L=(ie,de)=>{let et=null;for(let Se of ie)for(let Ye of de){let Kt=Math.abs(Se-Ye);Kt<=A&&(!et||Kt<et.d)&&(et={d:Kt,delta:Ye-Se,pos:Ye})}return et},F=L(q,W),Y=L(H,U),J=[];return F&&J.push({axis:"x",pos:F.pos}),Y&&J.push({axis:"y",pos:Y.pos}),{dx:F?F.delta:0,dy:Y?Y.delta:0,guides:J}},S=x=>{let b=R,T=e();if(i()!=="select"||!T)return;let j=r();if(!j)return;let M=j.getBoundingClientRect();if(M.width===0||M.height===0)return;let A=T.meta,O={x:(x.clientX-M.left)*(A.width/M.width),y:(x.clientY-M.top)*(A.height/M.height)},z=j.getContext("2d"),q=n(),H=Ln(T,z,t(),O,q),W=x.shiftKey||x.metaKey||x.ctrlKey,U=s(),C=W?null:U.find(L=>ot(T,L)?.type==="group"&&_(T,L,O,z));if(C){w(x,C,H?.parentId===C?H.id:"");return}if(H){if(W){b.selectClip(H.id,"toggle");return}let L=H.parentId&&U.includes(H.parentId);if(H.parentId&&!L){b.selectClip(H.parentId),w(x,H.parentId,"");return}b.setDrillInId(""),b.selectClip(H.id),w(x,H.id,"");return}m={startX:O.x,startY:O.y,endX:O.x,endY:O.y,modKey:x.shiftKey||x.metaKey||x.ctrlKey},a()},_=(x,b,T,j)=>{let M=n(),A=(x.layers||[]).filter(z=>z.parentId===b&&!z.hidden&&M>=(z.start||0)&&M<(z.start||0)+(z.duration||0)),O=Zt(A,x.meta,j,t());return!!O&&T.x>=O.x&&T.x<=O.x+O.w&&T.y>=O.y&&T.y<=O.y+O.h},w=(x,b,T)=>{let j=R,M=e();if(i()!=="select"||!M)return;x.preventDefault(),x.stopPropagation();let A=M.layers||[],O=s().slice();O.includes(b)||(j.selectClip(b),O=[b]),O=j.expandedSelectionIds(O,A).filter(q=>!Me(A,ot(M,q)));let z=O.map(q=>{let H=ot(M,q);return H?.box?{id:q,box:{...H.box}}:null}).filter(Boolean);!z.length&&!T||(j.beginUndoBatch("Move on canvas"),c={type:"body",startX:x.clientX,startY:x.clientY,snapshot:z,drillTo:T,moved:!1})};return{onCanvasDown:S,onBodyDown:(x,b)=>w(x,b,""),onHandleDown:(x,b,T)=>{let j=e();if(j&&Me(j.layers||[],ot(j,T))||!j)return;x.preventDefault(),x.stopPropagation();let M=ot(j,T);if(!M)return;let O=r()?.getContext?.("2d"),z=ct(M,j.meta,O,t());z&&(R.beginUndoBatch(b==="rotate"?"Rotate on canvas":"Resize on canvas"),c={type:b==="rotate"?"rotate":"scale",handle:b,clipId:T,startX:x.clientX,startY:x.clientY,centerX:z.x+z.w/2,centerY:z.y+z.h/2,origRotation:M.rotation||0,origScale:typeof M.scale=="number"?M.scale:1,origBox:{...M.box||{}},origFontSize:Number(M.fontSize)||64,origDiag:Math.max(20,Math.hypot(z.w,z.h))})},onMove:x=>{let b=R,T=e();if(!T)return;let j=r();if(!j)return;let M=j.getBoundingClientRect();if(M.width===0)return;let A=T.meta,O=A.width/M.width,z=A.height/M.height;if(m){m={...m,endX:(x.clientX-M.left)*O,endY:(x.clientY-M.top)*z},a();return}if(c){if(c.type==="body"){if(!c.moved&&Math.hypot(x.clientX-c.startX,x.clientY-c.startY)<3)return;c.moved=!0;let q=(x.clientX-c.startX)*O,H=(x.clientY-c.startY)*z,W=0,U=0;if(f=[],c.snapshot.length&&!x.altKey){let C=j.getContext("2d"),L=c.snapshot.flatMap(Y=>{let J=ot(T,Y.id);if(!J?.box)return[];let ie=Y.box.x,de=Y.box.y;return[{...J,box:{...Y.box,x:(ie??.5)+q/A.width,y:(de??.5)+H/A.height}}]}),F=Zt(L,A,C,t());if(F){let Y=$(F,T,A,C,new Set(c.snapshot.map(J=>J.id)),6*O);W=Y.dx,U=Y.dy,f=Y.guides}}for(let C of c.snapshot){let L=C.box.x,F=C.box.y,Y=(L??.5)+(q+W)/A.width,J=(F??.5)+(H+U)/A.height;b.updateClip(C.id,{box:{...C.box,x:Y,y:J}})}a();return}if(c.type==="scale"){let q=(x.clientX-M.left)*O,H=(x.clientY-M.top)*z,W=Math.hypot(q-c.centerX,H-c.centerY)*2,U=Math.max(.05,W/c.origDiag),C=ot(T,c.clipId);if(!C)return;if(C.type==="shape"){let L=c.origBox.w,F=c.origBox.h,Y=Math.max(10/A.width,(L??.2)*U),J=Math.max(10/A.height,(F??.2)*U);b.updateClip(C.id,{box:{...c.origBox,w:Y,h:J}})}else if(C.type==="image"||C.type==="video"){let L=Math.max(.1,c.origScale*U);b.updateClip(C.id,{scale:L})}else if(C.type==="text"||C.type==="captions"){let L=Math.max(8,Math.round(c.origFontSize*U));b.updateClip(C.id,{fontSize:L})}else{let L=Math.max(.1,c.origScale*U);b.updateClip(C.id,{scale:L})}a();return}if(c.type==="rotate"){let q=(x.clientX-M.left)*O,H=(x.clientY-M.top)*z,W=(c.startX-M.left)*O,U=(c.startY-M.top)*z,C=Math.atan2(U-c.centerY,W-c.centerX),L=Math.atan2(H-c.centerY,q-c.centerX),F=c.origRotation+(L-C)*180/Math.PI;x.shiftKey&&(F=Math.round(F/15)*15),F=F%360,F>180&&(F-=360),F<-180&&(F+=360),b.updateClip(c.clipId,{rotation:Math.round(F)}),a()}}},onUp:()=>{let x=R;if(c){let b=c.type==="body"&&!c.moved?c.drillTo:"";c=null,f=[],x.scheduleSave(),x.commitUndoBatch(),b&&(x.setDrillInId(b),x.selectClip(b)),a();return}if(m){let b=m;m=null;let T=Math.min(b.startX,b.endX),j=Math.min(b.startY,b.endY),M=Math.max(b.startX,b.endX),A=Math.max(b.startY,b.endY),O=M-T,z=A-j;if(O<4&&z<4){b.modKey||x.selectClip(""),a();return}let q=e(),W=r()?.getContext?.("2d"),U=q.meta,C=n(),L=[];for(let F of q.layers||[]){if(F.hidden||Me(q.layers||[],F)||F.type==="color-bg"||F.type==="audio"||F.type==="group"||C<F.start||C>=F.start+F.duration)continue;let Y=ct(F,U,W,t());Y&&Y.x<M&&Y.x+Y.w>T&&Y.y<A&&Y.y+Y.h>j&&L.push(F.id)}x.selectClips(L,b.modKey?"append":"set"),a()}},cancel:()=>{c=null,m=null,f=[]},marqueeState:v,alignGuides:g}};var Nu=P({tag:"studio-project-view",mixins:[Es("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:d.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:d.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:d.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:d.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:d.number({defaultValue:0,sync:"studioDoc"}),assetsReady:d.boolean({defaultValue:!1,sync:"studioDoc"}),assets:d.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:d.array({defaultValue:[],sync:"studioDoc"}),selectedClip:d.object({defaultValue:null,sync:"studioDoc"}),playing:d.boolean({defaultValue:!1,sync:"studioDoc"}),loop:d.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:d.string({defaultValue:"",sync:"studioDoc"}),pages:d.array({defaultValue:[],sync:"studioDoc"}),activePage:d.number({defaultValue:0,sync:"studioDoc"}),exporting:d.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:d.number({defaultValue:0,sync:"studioDoc"}),exportTotal:d.number({defaultValue:0,sync:"studioDoc"}),exportPct:d.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:d.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:d.number({defaultValue:0,sync:"studioDoc"}),renderProgress:d.object({defaultValue:null,sync:"studioDoc"}),renders:d.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:d.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:d.string({defaultValue:"project",sync:"studioDoc"}),renderFps:d.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:d.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:d.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:d.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:d.boolean({defaultValue:!1,sync:"studioDoc"}),modal:d.string({defaultValue:"",sync:"studioDoc"}),modalPayload:d.object({defaultValue:{},sync:"studioDoc"}),tool:d.string({defaultValue:"select",sync:"studioDoc"}),zoom:d.number({defaultValue:0,sync:"studioDoc"}),safeGuide:d.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:d.boolean({defaultValue:!1,sync:"studioDoc"}),saving:d.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:d.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:d.number({defaultValue:0,sync:"studioDoc"}),canUndo:d.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:d.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:d.string({defaultValue:"",sync:"studioDoc"}),redoLabel:d.string({defaultValue:"",sync:"studioDoc"}),templateInfo:d.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:d.boolean({defaultValue:!0,sync:"studioDoc"}),phone:d.boolean({defaultValue:!1}),now:0,_clock:d.number({reactive:!1,defaultValue:0}),_canvasCtl:d.object({reactive:!1,defaultValue:null}),_io:d.object({reactive:!1,defaultValue:null})},async connected(){let e=R;this._canvasCtl=Fu({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=s=>this._canvasCtl.onMove(s),n=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",n),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",n)]),this._io=new IntersectionObserver(s=>{s[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.phone=Ne.width<600,this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview()),Ne.subscribe(s=>{this.phone=s.width<600})]),!!(await Tt()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?$t(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let n=e.currentTarget.closest(".project-view-root");if(n===null)return;let s=`phone-${t}`,i=n.classList.contains(s);n.classList.toggle(s,!i)},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return R.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await R.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel()},_drawPreview(){let e=R;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),n=e.resolvedTimeline();!t||!n||(t.width=n.meta.width,t.height=n.meta.height,ta(t.getContext("2d"),n,e.playheadNow(),e.assets))},_onAssetDragOver(e){Kn(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=Yn(e.dataTransfer);t&&(e.preventDefault(),R.dropAssets(t))},_onRecorded(e){return R.addRecording(e.detail||{})},_onImageExport(e){return R.exportImage(e.detail||{})},_onKey(e){let t=R,n=e.target;if(n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let s=e.metaKey||e.ctrlKey;if(s&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(s&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!s&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let n=48,s=Math.max(0,e.clientWidth-n),i=Math.max(0,e.clientHeight-n);return s===0||i===0?1:Math.min(s/t.width,i/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,n){this._canvasCtl.onHandleDown(e,t,n)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=R,n=this.timeline,s=this.querySelector("canvas");if(!n||!s)return;let i=s.getBoundingClientRect();if(!i.width||!i.height)return;let o=n.meta,r={x:(e.clientX-i.left)*(o.width/i.width),y:(e.clientY-i.top)*(o.height/i.height)},a=Ln(n,s.getContext("2d"),t.assets,r,t.playheadNow());a&&(e.preventDefault(),t.selectClip(a.id),bt(a,{x:e.clientX,y:e.clientY},{onRename:async c=>{let m=await ne.prompt("Rename layer",{value:c.name||""});m!=null&&t.updateClip(c.id,{name:m.trim()||null})}}))},render(){let e=R;if(this.loading)return l`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return l`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:n}=t,s=Ma(n.width,n.height),i=this.project?.kind||"video",o=i==="carousel",r=i==="image",a=r||o,c=this.zoom>0,m=c?`width:${n.width*this.zoom}px;height:${n.height*this.zoom}px;`:`aspect-ratio:${n.width}/${n.height};`;return l`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${f=>this._togglePhonePanel(f,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${f=>this._togglePhonePanel(f,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${Ou({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:zu({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:n,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:f=>this.querySelector(f)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${Du({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?st(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${c?"is-zoomed":""}"
                @mousedown=${f=>this._onCanvasDown(f)}
                @contextmenu=${f=>this._onCanvasContextMenu(f)}
                @dragover=${f=>this._onAssetDragOver(f)}
                @drop=${f=>this._onAssetDrop(f)}>
                <div class="canvas-frame" style=${m}>
                  <canvas style="background:${n.background||"#000"};"></canvas>
                  ${Eu({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(f,v)=>this._onBodyDown(f,v),handleDown:(f,v,g)=>this._onHandleDown(f,v,g)}})}
                  <div class="canvas-badge">
                    <span class="text-primary">●</span> ${n.width}×${n.height} · ${s} · ${this._zoomLabel()}
                  </div>
                </div>
              </div>
              ${o?l`
                <studio-carousel-filmstrip
                  .pages=${this.pages}
                  .activePage=${this.activePage}
                  .slug=${this._slug()}
                  @select=${f=>e.selectPage(f.detail.idx)}
                  @add=${()=>e.carouselPageOp({type:"add"})}
                  @duplicate=${f=>e.carouselPageOp({type:"duplicate",idx:f.detail.idx})}
                  @remove=${f=>e.carouselPageOp({type:"remove",idx:f.detail.idx})}
                  @move=${f=>e.carouselPageOp({type:"move",from:f.detail.from,to:f.detail.to})}
                  @design=${f=>e.openDesignSwap(f.detail.idx)}>
                </studio-carousel-filmstrip>
              `:""}
              ${Lu({meta:n,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:this.phone,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
            </div>
            <studio-inspector class="editor-inspector"></studio-inspector>
          </div>
          <div slot="secondary" class="editor-bottom">
            ${a?l`
              <studio-layer-panel
                .timeline=${this.timeline}
                .selectedClipIds=${this.selectedClipIds}
                class="layer-panel">
              </studio-layer-panel>
            `:l`
              <studio-timeline-view
                .timeline=${this.timeline}
                .selectedClipIds=${this.selectedClipIds}
                .playheadMs=${this.playheadMs}
                class="timeline-panel">
              </studio-timeline-view>
            `}
          </div>
        </lc-split-pane>

        ${r?"":l`
          <studio-screen-recorder
            ?open=${this.modal==="recorder"}
            @recorded=${f=>this._onRecorded(f)}
            @close=${()=>e.closeModal()}>
          </studio-screen-recorder>
        `}

        ${r?l`
          <studio-image-export-modal
            ?open=${this.modal==="image-export"}
            .meta=${n}
            @export=${f=>this._onImageExport(f)}
            @close=${()=>e.closeModal()}>
          </studio-image-export-modal>
        `:""}

        <studio-snippet-fill-modal
          ?open=${this.modal==="snippet-fill"}
          .snippetId=${String(this.modalPayload.snippetId||"")}
          @insert=${f=>{e.applySnippet(f.detail.snippetId,void 0,f.detail.inputs)}}
          @close=${()=>e.closeModal()}>
        </studio-snippet-fill-modal>

        <studio-save-snippet-modal
          ?open=${this.modal==="save-snippet"}
          .groupId=${String(this.modalPayload.groupId||"")}
          .timeline=${this.timeline}
          .slug=${this._slug()}
          @close=${()=>e.closeModal()}>
        </studio-save-snippet-modal>

        ${this.project?.templateKind?l`
          <studio-template-swap-modal
            ?open=${this.modal==="template-swap"}
            .slug=${this._slug()}
            .project=${this.project}
            @close=${()=>e.closeModal()}>
          </studio-template-swap-modal>
        `:""}

        ${o?l`
          <studio-design-swap-modal
            ?open=${this.modal==="design-swap"}
            .slug=${this._slug()}
            .page=${this.pages[Number(this.modalPayload.idx)||0]||null}
            .pageIdx=${Number(this.modalPayload.idx)||0}
            @apply=${f=>e.applyPageDesign(f.detail.idx,f.detail.templateId,f.detail.inputs)}
            @close=${()=>e.closeModal()}>
          </studio-design-swap-modal>
        `:""}
      </div>
    `}});B("lc-badge",Tl);B("lc-container",Cl);B("lc-divider",El);B("lc-draggable",Al);B("lc-droparea",Il);B("lc-flex",Pl);B("lc-icon",Vl);B("lc-card",ql);B("lc-color-picker",Ul);B("lc-dropdown",Yl);B("lc-empty-state",Xl);B("lc-join",Ql);B("lc-label",Jl);B("lc-form",uc);B("lc-input",pc);B("lc-list-row",mc);B("lc-media-card",fc);B("lc-modal",hc);B("lc-number-input",gc);B("lc-popover",bc);B("lc-progress-bar",yc);B("lc-segmented",vc);B("lc-sidebar-section",wc);B("lc-slider",xc);B("lc-split-pane",$c);B("lc-switch",_c);B("lc-tabs",Sc);B("lc-tag",Mc);B("lc-select",Tc);B("lc-textarea",Cc);B("lc-tile",Ec);B("lc-toolbar",Ac);B("lc-tooltip",Ic);B("lc-link",Rc);B("lc-button",jc);B("lc-editable",Oc);B("lc-tree",Dc);B("lc-tree-item",Lc);B("studio-captions-panel",Uc);B("studio-carousel-filmstrip",Hc);B("studio-design-swap-modal",Zc);B("studio-filter-strip",td);B("studio-filter-stack",nd);B("studio-font-picker",sd);B("studio-image-export-modal",id);B("studio-insert-browser",bd);B("studio-layer-panel",$d);B("studio-projects-view",Sd);B("studio-props-editor",Dd);B("studio-save-snippet-modal",Ld);B("studio-screen-recorder",zd);B("studio-snippet-fill-modal",Fd);B("studio-template-fill-strip",Nd);B("studio-inspector",iu);B("studio-template-swap-modal",ou);B("studio-templates-view",cu);B("studio-tl-filmstrip",gu);B("studio-timeline-view",Cu);B("studio-project-view",Nu);ac(e=>e==="lc-accordion"?import("./accordion-2O5RTPQ7.js").then(t=>B("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-2AZBYBKP.js").then(t=>B("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-D7BRJKWJ.js").then(t=>B("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-JV7DL42M.js").then(t=>B("lc-week-hours",t.default)):Promise.resolve());var qu=Symbol("light.jsonSchema"),Yh=new Set(["string","number","integer","boolean","array","object","null"]),Gh=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),Xh=new Set([...Gh,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),ze=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),qs=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Qh=(e,t)=>{switch(t){case"null":return e===null;case"object":return ze(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},Bs=(e,t)=>e?`${e}.${t}`:t,Jh=(e,t)=>`${e}[${t}]`,ye=(e,t,n)=>({code:t,message:e?`${e}: ${n}`:n}),Us=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((o,r)=>Us(o,t[r]));let n=e,s=t,i=Object.keys(n);return i.length!==Object.keys(s).length?!1:i.every(o=>qs(s,o)&&Us(n[o],s[o]))},Vu=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},Zh=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},eg=e=>{switch(e){case"string":return d.string();case"number":case"integer":return d.number();case"boolean":return d.boolean();case"array":return d.array();case"object":return d.object();default:return d.any()}},wn=(e,t)=>{if(!ze(e))return{problem:`schema must be an object at ${t}`};let n=e;for(let C of Object.keys(n))if(!Xh.has(C))return{problem:`unsupported keyword ${C} at ${t}`};for(let C of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let L=n[C];if(L!==void 0&&!(typeof L=="number"&&Number.isFinite(L)))return{problem:`malformed ${C} at ${t}`}}if(typeof n.multipleOf=="number"&&n.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let C of["minLength","maxLength","minItems","maxItems"]){let L=n[C];if(L!==void 0&&!(typeof L=="number"&&Number.isInteger(L)&&L>=0))return{problem:`malformed ${C} at ${t}`}}let s=null;if(n.pattern!==void 0){if(typeof n.pattern!="string")return{problem:`malformed pattern at ${t}`};try{s=new RegExp(n.pattern)}catch(C){let L=C instanceof Error?C.message:String(C);return{problem:`pattern at ${t} does not compile: ${L}`}}}let i=null;if(n.type!==void 0){if(typeof n.type=="string")i=[n.type];else if(Array.isArray(n.type)){let C=n.type;if(!C.every(L=>typeof L=="string"))return{problem:`malformed type at ${t}`};i=C}else return{problem:`malformed type at ${t}`};if(i.length===0)return{problem:`malformed type at ${t}`};for(let C of i)if(!Yh.has(C))return{problem:`unsupported type "${C}" at ${t}`}}let o=!1;if(n.nullable!==void 0){if(typeof n.nullable!="boolean")return{problem:`malformed nullable at ${t}`};o=n.nullable}let r=o||i!==null&&i.includes("null"),a=null,c;if(n.properties!==void 0){if(!ze(n.properties))return{problem:`malformed properties at ${t}`};a=[],c={};for(let[C,L]of Object.entries(n.properties)){let F=wn(L,`${t}.properties.${C}`);if("problem"in F)return F;a.push([C,F]),c[C]=F.descriptor}}let m=null;if(n.required!==void 0){if(!Array.isArray(n.required))return{problem:`malformed required at ${t}`};let C=n.required;if(!C.every(L=>typeof L=="string"))return{problem:`malformed required at ${t}`};m=C}let f=null;if(n.enum!==void 0){if(!Array.isArray(n.enum))return{problem:`malformed enum at ${t}`};f=n.enum}let v=qs(n,"const"),g=n.const,$=null;if(n.items!==void 0){if(Array.isArray(n.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!ze(n.items))return{problem:`malformed items at ${t}`};let C=wn(n.items,`${t}.items`);if("problem"in C)return C;$=C}let S=null;if(n.additionalProperties!==void 0)if(typeof n.additionalProperties=="boolean")S=n.additionalProperties;else if(ze(n.additionalProperties)){let C=wn(n.additionalProperties,`${t}.additionalProperties`);if("problem"in C)return C;S=C}else return{problem:`malformed additionalProperties at ${t}`};let _=C=>{let L=n[C];if(L===void 0)return{nodes:null,problem:null};if(!Array.isArray(L))return{nodes:null,problem:`malformed ${C} at ${t}`};let F=L,Y=[];for(let J=0;J<F.length;J+=1){let ie=wn(F[J],`${t}.${C}[${J}]`);if("problem"in ie)return{nodes:null,problem:ie.problem};Y.push(ie)}return{nodes:Y,problem:null}},w=_("anyOf");if(w.problem)return{problem:w.problem};let u=_("oneOf");if(u.problem)return{problem:u.problem};let p=_("allOf");if(p.problem)return{problem:p.problem};let h=n.minimum,y=n.maximum,k=n.exclusiveMinimum,x=n.exclusiveMaximum,b=n.multipleOf,T=n.minLength,j=n.maxLength,M=n.minItems,A=n.maxItems,O=new Set(a?a.map(([C])=>C):[]),z=(C,L)=>{if(i!==null&&!i.some(F=>Qh(C,F))&&!(o&&C===null))return ye(L,"type",`must be ${Zh(i)}`);if(v&&!Us(C,g))return ye(L,"const",`must equal ${Vu(g)}`);if(f!==null&&!f.some(F=>Us(C,F)))return ye(L,"enum",`must be one of ${Vu(f)}`);if(typeof C=="string"){let F=[...C].length;if(T!==void 0&&F<T)return ye(L,"minLength",`must be at least ${T} characters`);if(j!==void 0&&F>j)return ye(L,"maxLength",`must be at most ${j} characters`);if(s!==null&&!s.test(C))return ye(L,"pattern",`must match ${s}`)}if(typeof C=="number"&&Number.isFinite(C)){if(h!==void 0&&C<h)return ye(L,"minimum",`must be at least ${h}`);if(y!==void 0&&C>y)return ye(L,"maximum",`must be at most ${y}`);if(k!==void 0&&C<=k)return ye(L,"exclusiveMinimum",`must be greater than ${k}`);if(x!==void 0&&C>=x)return ye(L,"exclusiveMaximum",`must be less than ${x}`);if(b!==void 0){let F=C/b;if(Math.abs(F-Math.round(F))>1e-9)return ye(L,"multipleOf",`must be a multiple of ${b}`)}}if(Array.isArray(C)){if(M!==void 0&&C.length<M)return ye(L,"minItems",`must have at least ${M} items`);if(A!==void 0&&C.length>A)return ye(L,"maxItems",`must have at most ${A} items`);if($!==null)for(let F=0;F<C.length;F+=1){let Y=$.check(C[F],Jh(L,F));if(Y)return Y}}if(ze(C)){if(m!==null){for(let F of m)if(!qs(C,F))return ye(Bs(L,F),"required","required")}if(a!==null){for(let[F,Y]of a)if(qs(C,F)){let J=Y.check(C[F],Bs(L,F));if(J)return J}}if(S!==null&&S!==!0){for(let F of Object.keys(C))if(!O.has(F)){if(S===!1)return{code:"additionalProperties",message:L?`${L}: extra key: ${F}`:`extra key: ${F}`};let Y=S.check(C[F],Bs(L,F));if(Y)return Y}}}if(w.nodes!==null&&!w.nodes.some(Y=>Y.check(C,L)===null))return ye(L,"anyOf","must match at least one schema in anyOf");if(u.nodes!==null){let F=u.nodes.filter(Y=>Y.check(C,L)===null).length;if(F!==1)return ye(L,"oneOf",`must match exactly one schema in oneOf (matched ${F})`)}if(p.nodes!==null)for(let F of p.nodes){let Y=F.check(C,L);if(Y)return Y}return null},H={nullable:r,customValidator:C=>{let L=z(C,"");return L?[L.code,L.message]:[null,C]}},W=i===null?null:i.filter(C=>C!=="null"),U;if(W===null||W.length===0)U=d.any(H);else if(W.length===1){let C=W[0];switch(C){case"string":U=d.string(H);break;case"number":case"integer":U=d.number({...H,...h!==void 0?{min:h}:{},...y!==void 0?{max:y}:{},...C==="integer"?{integer:!0}:{}});break;case"boolean":U=d.boolean(H);break;case"array":U=d.array({...H,...$!==null?{itemType:$.descriptor}:{}});break;case"object":U=d.object({...H,...c!==void 0?{props:c}:{}});break;default:U=d.any(H)}}else U=d.union({...H,types:W.map(C=>eg(C))});return{descriptor:tg(U,n),check:z}},tg=(e,t)=>{let n=t;try{n=structuredClone(t)}catch{n=t}return Object.defineProperty(e,qu,{value:n,enumerable:!0,configurable:!0}),e},Fo=e=>{let t=wn(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},Bu=(e,t)=>{let n=Fo(e);if("problem"in n)return{ok:!1,problem:n.problem};let s=n.type.validate(t);return s.valid?{ok:!0,value:s.value}:{ok:!1,problem:typeof s.details=="string"?s.details:s.error??"invalid"}},No=e=>ze(e)&&"$type"in e,qt=e=>ze(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,ng=e=>{try{return structuredClone(e)}catch{return e}},sg=(e,t)=>{let n={...e};return typeof t.title=="string"&&(n.title=t.title),typeof t.description=="string"&&(n.description=t.description),n},ig=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,Vo=(e,t)=>{let n={},s=[];for(let[i,o]of Object.entries(e)){let r=vr(o),a=Hs(r,Bs(t,i));if(qt(a))return{problem:a.problem};n[i]=a,r.required===!0&&s.push(i)}return{properties:n,required:s}},og=(e,t)=>{if(No(e))return Hs(e,t);if(ze(e)){let n=Vo(e,t);return qt(n)?n:{type:"object",properties:n.properties,...n.required.length>0?{required:n.required}:{}}}return{problem:`malformed itemType at ${t}`}},Hs=(e,t)=>{if(!No(e))return{problem:`descriptor must be an object at ${t}`};let n=e,s=n[qu];if(s!==void 0)return ng(s);if(n.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(n.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(n.fieldType==="file"||n.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof n.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let i;switch(n.$type){case"any":i={};break;case"string":i={type:"string"},Array.isArray(n.enum)&&(i.enum=[...n.enum]);break;case"number":i={type:n.integer===!0?"integer":"number"},typeof n.min=="number"&&(i.minimum=n.min),typeof n.max=="number"&&(i.maximum=n.max);break;case"boolean":i={type:"boolean"};break;case"array":{if(i={type:"array"},n.itemType!==void 0){let r=og(n.itemType,`${t}.items`);if(qt(r))return r;i.items=r}typeof n.minItems=="number"&&(i.minItems=n.minItems),typeof n.maxItems=="number"&&(i.maxItems=n.maxItems);break}case"object":{if(i={type:"object"},n.props!==void 0){if(!ze(n.props))return{problem:`malformed props at ${t}`};let r=Vo(n.props,`${t}.properties`);if(qt(r))return r;i.properties=r.properties,r.required.length>0&&(i.required=r.required)}break}case"union":{let r=Array.isArray(n.types)?n.types:[],a=[];for(let c=0;c<r.length;c+=1){let m=Hs(r[c],`${t}.anyOf[${c}]`);if(qt(m))return m;a.push(m)}i={anyOf:a};break}default:return{problem:`unsupported type "${String(n.$type)}" at ${t}`}}let o=sg(i,n);return n.nullable===!0?ig(o):o},Uu=e=>{if(No(e))return Hs(e,"$");if(ze(e)){let t=Vo(e,"$.properties");return qt(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var rg=/^[A-Za-z0-9_.-]{1,128}$/,ag=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),Yu=globalThis,Bt=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Hu=e=>Bt(e)&&typeof e.$type=="string",Gu=e=>Bt(e)&&typeof e.registerTool=="function",Xu=e=>Bt(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,lg=()=>{let e=Yu.document;if(!Bt(e))return null;let t=e.modelContext;return Gu(t)?t:null},cg=()=>{let e=Yu.window;if(!Bt(e))return null;let t=e.toolManager;return Gu(t)?t:null},dg=()=>{let e=cg();if(e!==null)return{kind:"v2",registerTool:(n,s)=>e.registerTool(n,s)};let t=lg();return t!==null?{kind:"v1",registerTool:(n,s)=>t.registerTool(n,s)}:null};var Wu=(e,t,n)=>{let s=Uu(e);if(Xu(s))throw new Error(`webmcp: tool "${t}" has ${n} JSON Schema cannot express: ${s.problem}`);return s},Ku=(e,t,n)=>{if(Bt(e)&&!Hu(e)){let s=Object.keys(e),i=Object.values(e);if(!(i.some(Hu)||i.length>0&&!s.some(r=>ag.has(r)))){let r=Fo(e);if(Xu(r))throw new Error(`webmcp: tool "${t}" has ${n} schema that cannot be checked: ${r.problem}`);return Wu(r.type,t,n)}}return Wu(e,t,n)},ug=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},pg=e=>{if(typeof e.name!="string"||!rg.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=Ku(e.input,e.name,"an input"),n=e.output===void 0?void 0:Ku(e.output,e.name,"an output"),s=ug(e.annotations),i=async(a,c)=>{let m=Bu(t,a);if(!m.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${m.problem}`);return await e.execute(a,{signal:c?.signal??new AbortController().signal})},o={name:e.name,description:e.description,inputSchema:t,execute:i};e.title!==void 0&&(o.title=e.title),n!==void 0&&(o.outputSchema=n),s!==void 0&&(o.annotations=s);let r={description:e.description,inputSchema:t,outputSchema:n??{}};return e.title!==void 0&&(r.title=e.title),s!==void 0&&(r.annotations=s),{v1:o,v2:{name:e.name,naturalLanguageProperties:r,execute:i}}},Qu=(e,t={})=>{let n=dg();if(n===null)return()=>{};let s=e.map(r=>pg(r)),i=s.map(()=>new AbortController),o=()=>{for(let r of i)r.abort()};t.signal?.aborted?o():t.signal?.addEventListener("abort",o,{once:!0});for(let r=0;r<s.length;r+=1){let a=i[r],c=n.kind==="v2"?s[r].v2:s[r].v1;a.signal.aborted||n.registerTool(c,{signal:a.signal})}return o};var Ju=Tr({name:"tools",connected(){this.$own(Qu(fl(V)))}});var Zu={"/":{name:"video-projects",title:"Video",view:"video-projects-page"},"/project/:slug":{name:"video-project",title:"Video",view:"video-project-page"},"/templates":{name:"video-templates",title:"Video",view:"video-templates-page"}};var mg=()=>{let e=document.getElementById("video-dialogs");return e===null&&(e=document.createElement("div"),e.id="video-dialogs",document.body.append(e)),e},ep=()=>{let e=di.value,t=mg();if(e===null){t.replaceChildren();return}let n=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${n?"Confirm":"Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${n?"":'<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${n&&e.danger?"danger":"primary"}">${n?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let s=t.querySelector(".video-dialog-text");s!==null&&(s.textContent=e.text);let i=t.querySelector(".video-dialog-input");i!==null&&e.kind==="prompt"&&(i.value=e.value,i.placeholder=e.placeholder);let o=t.querySelector("lc-modal");o!==null&&(o.open=!0);let r=()=>{n?ne.settle(!0):ne.settle(i===null?e.value:i.value)},a=()=>ne.settle(n?!1:null);t.querySelector(".video-dialog-cancel")?.addEventListener("click",a),t.querySelector(".video-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",a),i!==null&&i.addEventListener("keydown",c=>{c.key==="Enter"&&r()}),i?.focus()},tp=!1,np=()=>{tp||(tp=!0,di.subscribe(ep),ep())};np();var qo=class extends re{render(){let t=Cr.value,n=t?.name==="video-project",s=t?.name==="video-templates";return l`
      <main class="video-app ${n?"editing":"browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${()=>Sn("/")}>Video</button>
          <span class="video-spacer"></span>
          ${n?l`<button class="video-link" @click=${()=>this._pick()}>Pick media</button>`:""}
          <button class="video-link ${s?"on":""}" @click=${()=>Sn("/templates")}>Templates</button>
          <button class="video-link ${fg(t)?"on":""}" @click=${()=>Sn("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
        <video-screen-recorder></video-screen-recorder>
      </main>
    `}async _pick(){let t=await kl();if(t.length===0){ne.message("No media picked.",{kind:"info"});return}for(let n of t)await R.insertItem({id:`asset:${n.uri}`,kind:"asset",label:n.name,icon:"image",category:n.kind,asset:{uri:n.uri,kind:n.kind,ext:n.ext}})}};function fg(e){return e?.name==="video-projects"}re.register("app-root",qo);var Bo=class extends re.props({slug:d.string({defaultValue:""})}){render(){return l`<div class="video-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};re.register("video-project-page",Bo);var Uo=class extends re{render(){return l`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`}};re.register("video-projects-page",Uo);var hg=[{value:"none",label:"No sound"},{value:"mic",label:"Microphone"},{value:"system",label:"System"}],gg=e=>{let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ho=class extends re{render(){if(!X.open.value)return l``;let t=X.state.value,n=t?.state==="recording",s=X.unavailable.value,i=X.error.value,o=X.busy.value,r=t?.seconds??0;return l`
      <lc-modal size="md" ?open=${!0}
        .closeOnBackdropClick=${!n}
        .closeOnEscape=${!n}
        @modal-close=${()=>{n||Hi()}}>
        <div slot="header" class="video-recorder-title">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Record screen
        </div>

        <div class="video-recorder-body">
          ${s!==""?l`<p class="video-recorder-note">${s}</p>`:l`
              <lc-segmented size="sm" .options=${hg} .value=${X.audio.value} ?disabled=${n||o}
                @change=${a=>{X.audio.value=a.detail.value}}></lc-segmented>
              <p class="video-recorder-elapsed">${n?`Recording \xB7 ${gg(r)}`:"Ready"}</p>
            `}
          ${i!==""?l`<p class="video-recorder-error">${i}</p>`:""}
        </div>

        <div slot="footer" class="video-recorder-actions">
          ${n?l`
              <lc-button class="video-recorder-stop" danger size="sm" ?disabled=${o}
                @click=${()=>$l()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop
              </lc-button>
            `:l`
              <lc-button class="video-recorder-cancel" ghost size="sm" @click=${()=>Hi()}>Cancel</lc-button>
              <lc-button class="video-recorder-start" primary size="sm" ?disabled=${s!==""||o}
                @click=${()=>xl()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start
              </lc-button>
            `}
        </div>
      </lc-modal>
    `}};re.register("video-screen-recorder",Ho);var Wo=class extends re{render(){return l`<div class="video-page"><studio-templates-view></studio-templates-view></div>`}};re.register("video-templates-page",Wo);var bg={app:Sl,models:[],seeds:[],controllers:[{name:"studio-doc",controller:R},{name:"studio",controller:V},{name:"tools",controller:Ju}],routes:Zu,views:["app-root","dialogs","project-page","projects-page","screen-recorder","templates-page"]},sp=bg;var yg=(e,t,n,s)=>import("./indexeddb-PI6QLI5X.js").then(async i=>{Ir("indexeddb")||Er("indexeddb",i.default);let o=Ar("indexeddb",{name:e,appStore:t,version:1,models:n,isDefaultAdapter:s});return await o.init(),o}),Ws=class extends Or{name="indexeddb";open(t,n,s,i,o){return yg(s.length>0?s:o?t.name:t.name+":"+n,n,i,o)}};var Ko="MODEL:GET",Yo="MODEL:QUERY",Go="MODEL:COUNT",Xo="MODEL:EXISTS",Qo="MODEL:FACETS",Jo="MODEL:ADD",Zo="MODEL:ADD_MANY",er="MODEL:EDIT",tr="MODEL:REMOVE",nr="MODEL:REMOVE_MANY";var vg="abcdefghijklmnopqrstuvwxyz0123456789",ip=()=>{let e="";for(let t=0;t<15;t++)e+=vg[Math.floor(Math.random()*36)];return e},op=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},wg=op,rp=ip,sr=(e={})=>{wg=e.request??op,rp=e.makeId??ip};var ir=()=>rp();var _e=e=>{let t={};for(let[n,s]of e)t[n]=s;return t},Ks=(e,t)=>{let n=new Map;return En(e,(s,i)=>{i.relationship&&n.set(s,i)}),n.size===0?t:_e(Object.entries(t).flatMap(([s,i])=>{let o=n.get(s);return o===void 0?[[s,i]]:o.belongs?i===void 0?[[s,i]]:[[s,o.relationship==="belongs_many"&&Array.isArray(i)?i.map(nt):nt(i)]]:[]}))},xg=(e,t)=>{let n=[];return En(e,(s,i)=>{if(t[s]!==void 0||i.defaultValue===void 0||i.relationship&&!i.belongs)return;let o=i.defaultValue;n.push([s,typeof o=="function"?o():o&&typeof o=="object"?structuredClone(o):o])}),n.length===0?t:_e([...Object.entries(t),...n])},ap=(e,t)=>{let n=new Set;return En(e,(s,i)=>{i.immutable&&s!=="id"&&n.add(s)}),n.size===0?t:_e(Object.entries(t).filter(([s])=>!n.has(s)))},$g=e=>(e?Cn(e,"id"):void 0)?.$type==="number",lp=(e,t,n=null)=>t.id!==void 0&&t.id!==null?t:n!==null?_e([...Object.entries(t),["id",n()]]):$g(e)?t:_e([...Object.entries(t),["id",ir()]]),cp=(e,t,n)=>{let s=t in e?e[t]:void 0,i=xg(s,Ks(s,n)),{valid:o,errors:r}=In(e,t,i,{operation:"add"});if(!o)throw new An(t,r);return i},dp=(e,t,n,s,i)=>{let o=t in e?e[t]:void 0,r=Ks(o,_e([...Object.entries(n),...Object.entries(s),["id",i]])),{valid:a,errors:c}=In(e,t,r,{operation:"edit"});if(!a)throw new An(t,c);return r};var up=null;var kg=e=>typeof e=="string"&&e.startsWith("data:"),_g=e=>{let[t="",n=""]=e.split(","),s=t.match(/:(.*?);/)?.[1]||"application/octet-stream",i=atob(n),o=new Uint8Array(i.length);for(let r=0;r<i.length;r++)o[r]=i.charCodeAt(r);return new Blob([o],{type:s})},pp=async(e,t,n)=>{let s=kg(t)?_g(t):t;return s instanceof Blob?(await e.upload(s,n)).url:t},Sg=(e,t,n)=>new Promise((s,i)=>{let o=[...t],r=t.length;r===0&&s(o),t.forEach((a,c)=>{pp(e,a,n).then(m=>{o[c]=m,r-=1,r===0&&s(o)},i)})}),or=async(e,t,n)=>{if(!up||!e)return n;let s=up,i=[];for(let o of Object.keys(e)){if(o.startsWith("$"))continue;let r=Cn(e,o).fieldType,a=n[o];r==="file"?i.push([o,await pp(s,a,{field:o,model:t})]):r==="files"&&Array.isArray(a)&&i.push([o,await Sg(s,a,{field:o,model:t})])}return _e([...Object.entries(n),...i])};async function rr(e,t,n,s,i){if(i.length===0)return s;let o=qe(t,n);if(!o)return tt.emit({type:"model_not_found",model:n}),s;let r=[];for(let a of i){let c=ai(o,a);if(!c){tt.emit({type:"relationship_not_found",model:n,relationship:a});continue}if(!c.relationship){tt.emit({type:"not_a_relationship",model:n,field:a});continue}try{r.push([a,await Tg(e,t,n,s,a,c)])}catch(m){Tn.emit({type:"relationship_load_failed",model:n,relationship:a,error:m}),r.push([a,c.many?[]:null])}}return _e([...Object.entries(s),...r])}async function mp(e,t,n,s,i){if(!i||i.length===0||!s||s.length===0)return s;let o=qe(t,n);if(!o)return s;let r=[],a=[];for(let m of i){let f=ai(o,m);f?.polymorphic&&f?.relationship==="belongs"?r.push(m):a.push(m)}let c=s.map(m=>_e(Object.entries(m)));if(a.length>0){let m=[];for(let f of c)m.push(rr(e,t,n,f,a));c=await Promise.all(m)}for(let m of r){let f=`${m}Type`,v=[];for(let $=0;$<c.length;$++)v.push(null);let g=new Map;for(let $=0;$<c.length;$++){let S=c[$],_=S[f],w=nt(S[m]);if(!_||!w||!qe(t,_))continue;let u=g.get(_);u===void 0&&(u=new Map,g.set(_,u));let p=String(w),h=u.get(p);h===void 0?u.set(p,[$]):h.push($)}await Promise.all([...g.entries()].map(async([$,S])=>{let _=await e.getAll($,{where:{id:{in:[...S.keys()]}}});for(let w of _)for(let u of S.get(String(w.id))??[])v[u]=w})),c=c.map(($,S)=>{let _=[m,v[S]];return _e([...Object.entries($),_])})}return c}async function Tg(e,t,n,s,i,o){let{relationship:r,targetModel:a,many:c,polymorphic:m}=o;if(r==="belongs"&&m){let g=nt(s[i]);if(!g)return null;let $=`${i}Type`,S=s[$];return S?qe(t,S)?e.get(S,g):(tt.emit({type:"polymorphic_model_not_found",model:n,field:i,targetModel:S}),null):(tt.emit({type:"polymorphic_type_missing",model:n,field:i,typeField:$}),null)}let f=a;if(r==="belongs"){let g=nt(s[i]);return g?e.get(f,g):null}if(r==="belongs_many"){let g=s[i];return!Array.isArray(g)||g.length===0?[]:e.getAll(f,{where:{id:{in:g.map(nt)}}})}return r==="many"?e.getAll(f,{where:li(n,s,o)}):r==="one"?(await e.getAll(f,{where:li(n,s,o),limit:1}))[0]??null:(tt.emit({type:"unknown_relationship_type",relationship:o.relationship}),c?[]:null)}var Ys=e=>e===void 0?{}:e,Gs=e=>e,fp=e=>({[Ko]:async({model:t,id:n,opts:s})=>{let i=Ys(s);return await e().get(t,n??i.where??null,i)},[Yo]:async({model:t,opts:n})=>await e().query(t,Ys(n)),[Go]:async({model:t,opts:n})=>await e().count(t,Ys(n)),[Xo]:async({model:t,where:n})=>await e().exists(t,n),[Qo]:async({model:t,fields:n,opts:s})=>await e().facets(t,n,Ys(s)),[Jo]:async({model:t,row:n,opts:s})=>await e().add(t,n,Gs(s)),[Zo]:async({model:t,rows:n,opts:s})=>await e().addMany(t,n,Gs(s)),[er]:async({model:t,id:n,patch:s,opts:i})=>await e().edit(t,n,s,Gs(i)),[tr]:async({model:t,id:n,opts:s})=>await e().remove(t,n,Gs(s)),[nr]:async({model:t,where:n})=>await e().removeAll(t,n)}),ar=e=>{let t=fp(()=>e);return(n,s,i={})=>t[n]({model:s,...i})};var Cg=e=>typeof e=="string"||typeof e=="number",hp=e=>Object.fromEntries(Object.entries(e)),lr=(e,t,n,s)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(n,s)},gp=(e,t)=>{let n=e instanceof Error?e:new Error(String(e));return Reflect.set(n,"index",t),n},bp=(e,t)=>Object.fromEntries(Object.entries(e).filter(([n])=>n!==t)),Xs=e=>e===void 0?{}:e,Qs=e=>e===void 0?{}:e,Eg=(...e)=>_e(e.flatMap(t=>Object.entries(t)));function yp({models:e,databases:t={},defaultAdapter:n="indexeddb",changed:s=i=>Mn.emit(i)}){let i=s??(()=>{}),o=new Map,r=new Map,a=()=>{r.clear();for(let[h,y]of Object.entries(e)){if(h.startsWith("$"))continue;let k=y.$extension?`ext:${y.$extension}`:y.$store||n,x=qe(t,k);x||console.warn(`[store] no "${k}" database for model "${h}"; using "${n}"`),o.set(h,x?k:n)}},c=h=>{let y=o.get(h),k=y?qe(t,y):void 0;if(!k)throw new Error(`Model "${h}" is not mapped to any database. Registered models: ${[...o.keys()].join(", ")}`);return k},m=h=>{let y=v(h)?.$shadow;return y?qe(t,y)??null:null},f=h=>{let y=r.get(h);if(y)return y;let k=v(h),x=c(h);for(let b of Pr(k))x=b(x,{model:h,schema:k,store:p,shadow:m(h),changed:i});return r.set(h,x),x},v=h=>qe(e,h),g=(h,y)=>v(h)?.$hooks?.[y],$=(h,y,k)=>{i({model:h,action:y,row:k})},S=(h,y,k={})=>({model:h,store:p,operation:y,...k}),_=async(h,y,k,x)=>{let b=g(h,y);if(!b)return k;let T=await lr(y,b,k,x);return T??k},w=async(h,y,k,x)=>{let b=g(h,y);b&&await lr(y,b,k,x)},u=async(h,y,k)=>{let x=v(h),b=await _(h,"beforeAdd",hp(y),S(h,"add",{importing:!!k.importing})),T=f(h),j=T.nextId,M=lp(x,b,typeof j=="function"?()=>j.call(T,h,b):null);return or(x,h,cp(e,h,M))},p={models:e,databases:t,defaultAdapter:n,adapterFor:f,baseAdapterFor:c,shadowFor:m,addDatabase(h,y){t[h]=y,a()},addModels(h){for(let y of Object.keys(h))y in e||(e[y]=h[y]);a()},supportsOperator(h,y){let k=f(h),x=k.supportsOperator;return typeof x=="function"?x.call(k,y):!1},async get(h,y,k){let x=k===void 0?{}:k,b=f(h),T=null,j=x.locale?{locale:x.locale}:{};if(Cg(y))T=await b.get(h,y,j);else if(y&&typeof y=="object"){let A={where:y,order:x.order,limit:1,total:!1};x.locale&&(A.locale=x.locale);let{rows:O}=await b.query(h,A),z=O[0]??null;T=z;let q=v(h)?.$heavy??[];z&&q.some(H=>!(H in z))&&(T=await b.get(h,z.id,j)??z)}if(!T)return null;let M=x.includes??[];return M.length&&(T=await rr(p,e,h,T,M)),x.fields?.length?jr([T],[...x.fields,...M])[0]:T},async query(h,y){let k=Xs(y);Rr(k);let{includes:x}=k,b=bp(k,"includes"),{rows:T,total:j}=await f(h).query(h,b);return{rows:x?.length?await mp(p,e,h,T,x):T,total:j}},async getAll(h,y){let k=hp(Xs(y));return k.total=!1,(await p.query(h,k)).rows},async count(h,y){let k=Xs(y);return k.locale===void 0?f(h).count(h,k.where):f(h).count(h,k.where,{locale:k.locale})},async exists(h,y){let k=f(h),x=k.exists;return typeof x=="function"?x.call(k,h,y):await k.count(h,y)>0},async facets(h,y,k){let x=f(h),b=x.facets;return typeof b=="function"?b.call(x,h,y,Xs(k)):{}},async add(h,y,k){let x=Qs(k),b=await u(h,y,x),T=await f(h).insert(h,b,x);return $(h,"add",T),await w(h,"afterAdd",T,S(h,"add",{importing:!!x.importing})),T},async addMany(h,y,k){let x=Qs(k),b=f(h),T=[];for(let[O,z]of y.entries())try{T.push(await u(h,z,x))}catch(q){throw gp(q,O)}let j=[],M=b.insertMany;if(typeof M=="function")j=await M.call(b,h,T,x);else for(let[O,z]of T.entries())try{j.push(await b.insert(h,z,x))}catch(q){throw gp(q,O)}let A=S(h,"add",{importing:!!x.importing});for(let O of j)$(h,"add",O);for(let O of j)await w(h,"afterAdd",O,A);return j},async edit(h,y,k,x){let b=Qs(x),T=v(h),j=f(h),M=S(h,"edit",{id:y}),A=await _(h,"beforeEdit",Eg(Ks(T,ap(T,k)),{id:y}),M),O=await j.get(h,y);if(!O)throw new Error(`Record ${y} not found in model "${h}"`);let z=await or(T,h,dp(e,h,O,A,y)),q=bp(A,"id"),H;b.importing!==void 0?H=b.direct!==void 0?{importing:b.importing,direct:b.direct,patch:q}:{importing:b.importing,patch:q}:H=b.direct!==void 0?{direct:b.direct,patch:q}:{patch:q};let W=await j.update(h,z,H);return $(h,"edit",W),await w(h,"afterEdit",W,M),W},async remove(h,y,k){let x=Qs(k),b=f(h),T=S(h,"remove",{id:y}),j=g(h,"beforeRemove"),M=j||g(h,"afterRemove")?await b.get(h,y):null;return j&&await lr("beforeRemove",j,M,T)===!1?!1:(await b.delete(h,y,x),$(h,"remove",M??{id:y}),await w(h,"afterRemove",M,T),!0)},async removeAll(h,y){let k=await p.getAll(h,{where:y,fields:["id"]}),x=0;for(let b of k)await p.remove(h,b.id)&&(x+=1);return x},async truncate(h){let y=f(h),k=y.truncate;typeof k=="function"&&await k.call(y,h)},async runAfterAdd(h,y){await w(h,"afterAdd",y,S(h,"add"))},async exportData(){let h={};for(let y of o.keys())h[y]=(await c(y).query(y,{})).rows;return h},async importData(h){for(let[y,k]of Object.entries(h)){if(!o.has(y)){console.warn(`[store] import skips "${y}": no such model`);continue}Array.isArray(k)&&k.length&&await p.addMany(y,k,{importing:!0})}},async close(){for(let h of Object.values(t))await h.close()}};return a(),p}var vp=async(e,t,n=!1)=>{let s=Dr(e),i={};for(let r of Lr(e,t,n))i[r.store]=await r.type.open(e.app,r.store,r.at,s,r.store==="main");let o=yp({models:s,databases:i,defaultAdapter:"main"});return sr({request:ar(o)}),o};var Js=class{open(t,n,s){return vp(t,n,s)}};var wp=(e,t)=>{let n=[],s=0,i=0;for(let o=0;o<e.length;o++){let r=e[o];r==="["||r==="("?s++:r==="]"||r===")"?s--:r===t&&s===0&&(n.push(e.slice(i,o)),i=o+1)}return n.push(e.slice(i)),n},cr=e=>{if(typeof e!="string"||!e)return null;let t=wp(e,":"),n=[];for(let f of t){let v=n[n.length-1];v!==void 0&&v.includes("[")&&!Ag(v)?n[n.length-1]=`${v}:${f}`:n.push(f)}let s=n.pop(),i=n;if(s===void 0||s==="")return null;let o=!1;s.startsWith("!")?(o=!0,s=s.slice(1)):s.endsWith("!")&&(o=!0,s=s.slice(0,-1));let r=!1;s.startsWith("-")&&s.length>1&&!s.startsWith("-[")&&(r=!0,s=s.slice(1));let a=s,c=null,m=wp(s,"/");if(m.length>1){let f=m[m.length-1];(/^\d+(?:\.\d+)?$/.test(f)||/^\[.*\]$/.test(f))&&(c=f.startsWith("[")?f.slice(1,-1):f,a=m.slice(0,-1).join("/"))}return{raw:e,variants:i,important:o,negative:r,base:s,stem:a,modifier:c}},Ag=e=>{let t=0;for(let n of e)n==="["?t++:n==="]"&&t--;return t<=0},Ut=e=>{let t="",n=0;for(let s=0;s<e.length;s++){let i=e[s];e.slice(s,s+4).toLowerCase()==="url("&&n++,n>0&&i===")"&&n--,i==="\\"&&e[s+1]==="_"?(t+="_",s++):i==="_"&&n===0?t+=" ":t+=i}return Ig(t)},Ig=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,Q=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let n=/^([a-z-]+):(.+)$/.exec(t);return n&&!n[1].startsWith("--")&&Pg.has(n[1])?{type:n[1],value:Ut(n[2])}:{type:null,value:Ut(t)}},Pg=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var kp=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,Rg=new Set(["transparent","currentColor","inherit"]),jg=e=>kp.test(e)||Rg.has(e),Og=e=>kp.test(e),Ht=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Dg=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Lg=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let n=Number(t[1])/Number(t[2])*100;return`${Number(n.toFixed(6))}%`};function Je(e,t={},n={}){let{keywords:s={},fractions:i=!0,arbitraryTypes:o=["length","size","percentage"]}=n;if(s[e]!==void 0)return s[e];if(t[e]!==void 0)return t[e];let r=Dg(e);if(r!==null)return r;if(i){let c=Lg(e);if(c!==null)return c}let a=Q(e);return a&&(a.type===null||o.includes(a.type))?a.type===null&&Og(a.value)&&!a.value.startsWith("var(")?null:a.value:null}var xn=(e,t,n)=>{let s=t===void 0?{}:t;if(s[e]!==void 0)return s[e];let i=Q(e);return i?n!==null?n(i.value,i.type):i.value:null},xp=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},$p=(e,t)=>{if(e[t]!==void 0)return xp(e[t]);let n=t.split("-");for(let s=n.length-1;s>0;s--){let i=n.slice(0,s).join("-"),o=n.slice(s).join("-"),r=e[i];if(r&&typeof r=="object"&&r[o]!==void 0)return xp(r[o])}return null},dr=(e,t)=>{if(t==null)return e;let n=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${n}, transparent)`},Zs=(e,t,n,s={})=>{let i=$p(s,e),o=i!==null?i:$p(n,e);if(o!==null)return dr(o,t);let r=Q(e);return r&&(r.type==="color"||r.type===null&&jg(r.value))?dr(r.value,t):null},Wt=(e,t={})=>{let n=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let i=Number(e);if(i<=n*2)return String(i/100)}let s=Q(e);return s&&(s.type===null||s.type==="number"||s.type==="percentage")?s.value:null};function Re(e,t={}){let n=t.keywords===void 0?{}:t.keywords;if(n[e]!==void 0)return n[e];if(/^\d+$/.test(e))return e;let s=Q(e);return s&&(s.type===null||s.type==="number")?s.value:null}var Ke=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,zg={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},Fg=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),ei=e=>Array.isArray(e)?e.join(","):e,vt=(e,t)=>{let n=ei(t);return e.map(s=>`${s}:${n}`)},wt=" > :not([hidden]) ~ :not([hidden])",Ng={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},Vg={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},ur=class{constructor(t,n){this.prefix=t,this.fn=n,this.order=0}},E=(e,t)=>new ur(e,t),_p=e=>{let t=(u,p)=>h=>{if(h.negative&&!p.negative)return null;let y=Je(h.restBase,e.spacing,p);return y===null?null:vt(u,h.negative?Ke(y):y)},n=(u,p)=>h=>{if(h.negative)return null;let y=Zs(h.restStem,h.modifier,e.colors,p);return y===null?null:vt(u,y)},s=(u,p,h,y)=>k=>{if(k.negative&&!h.negative)return null;let x=k.restBase===""?"DEFAULT":k.restBase,b=xn(x,p,y);return b===null?null:k.negative?typeof b=="string"?vt(u,Ke(b)):null:vt(u,b)},i=(u,p,h)=>[E(u,t([p],h)),E(`${u}x`,t([`${p}-left`,`${p}-right`],h)),E(`${u}y`,t([`${p}-top`,`${p}-bottom`],h)),E(`${u}t`,t([`${p}-top`],h)),E(`${u}r`,t([`${p}-right`],h)),E(`${u}b`,t([`${p}-bottom`],h)),E(`${u}l`,t([`${p}-left`],h))],o=u=>p=>{if(p.negative)return null;if(p.restBase==="")return vt(u,"1px");if(/^\d+(?:\.\d+)?$/.test(p.restBase))return vt(u,`${p.restBase}px`);let h=Q(p.restBase);return h&&(h.type==="length"||h.type==="line-width"||h.type===null&&Ht(h.value))?vt(u,h.value):null},r=(u,p,h)=>y=>{if(y.negative)return null;let k=h?Wt(y.restBase):Re(y.restBase);return k===null?null:[`${u}:${p}(${k})`]},a=(u,p)=>h=>{let y=null;if(/^\d+(?:\.\d+)?$/.test(h.restBase))y=`${h.restBase}deg`;else{let k=Q(h.restBase);k&&(k.type===null||k.type==="angle")&&(y=k.value)}return y===null?null:(h.negative&&(y=Ke(y)),p?[`${u}:${p}(${y})`]:[`${u}:${y}`])},c=u=>{let p=e.fontSize[u.restStem];if(p!==void 0){let y=Array.isArray(p)?p[0]:p,k=Array.isArray(p)?p[1]??null:null,b=(u.modifier!==null?Je(u.modifier,e.spacing):null)??k;return b?[`font-size:${y}`,`line-height:${b}`]:[`font-size:${y}`]}let h=Q(u.restBase);return h&&(h.type==="length"||h.type==="absolute-size"||h.type==="relative-size"||h.type===null&&Ht(h.value))?[`font-size:${h.value}`]:null},m=u=>p=>{if(p.negative)return null;let h=Zs(p.restStem,p.modifier,e.colors);return h===null?null:u==="from"?[`--tw-gradient-from:${h}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:u==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${h}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${h}`]},f=[E("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("z",u=>{let p=Re(u.restBase,{keywords:{auto:"auto",...e.zIndex}});return p===null?null:[`z-index:${u.negative?Ke(p):p}`]}),E("order",u=>{let p=Re(u.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return p===null?null:[`order:${u.negative?Ke(p):p}`]}),E("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),E("flex",u=>{let p=Q(u.restBase);return p?[`flex:${p.value}`]:null}),E("grow",u=>{let p=Re(u.restBase);return p===null?null:[`flex-grow:${p}`]}),E("shrink",u=>{let p=Re(u.restBase);return p===null?null:[`flex-shrink:${p}`]}),E("grid-cols",u=>{if(u.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-columns:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-columns:${p.value}`]:null}),E("grid-rows",u=>{if(u.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-rows:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-rows:${p.value}`]:null}),E("col-span",u=>u.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-column:span ${u.restBase} / span ${u.restBase}`]:null),E("col-start",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-start:${p}`]}),E("col-end",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-end:${p}`]}),E("col",u=>{if(u.restBase==="auto")return["grid-column:auto"];let p=Q(u.restBase);return p?[`grid-column:${p.value}`]:null}),E("row-span",u=>u.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-row:span ${u.restBase} / span ${u.restBase}`]:null),E("row-start",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-start:${p}`]}),E("row-end",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-end:${p}`]}),E("row",u=>{if(u.restBase==="auto")return["grid-row:auto"];let p=Q(u.restBase);return p?[`grid-row:${p.value}`]:null}),E("gap",t(["gap"],{})),E("gap-x",t(["column-gap"],{})),E("gap-y",t(["row-gap"],{})),E("space-x",u=>{let p=Je(u.restBase,e.spacing);return p===null?null:{decls:[`margin-left:${u.negative?Ke(p):p}`],childSelector:wt,keyframes:null}}),E("space-y",u=>{let p=Je(u.restBase,e.spacing);return p===null?null:{decls:[`margin-top:${u.negative?Ke(p):p}`],childSelector:wt,keyframes:null}}),E("divide-x",u=>u.restBase===""?{decls:["border-left-width:1px"],childSelector:wt,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-left-width:${u.restBase}px`],childSelector:wt,keyframes:null}:null),E("divide-y",u=>u.restBase===""?{decls:["border-top-width:1px"],childSelector:wt,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-top-width:${u.restBase}px`],childSelector:wt,keyframes:null}:null),E("divide",u=>{let p=Zs(u.restStem,u.modifier,e.colors,e.borderColor);return p===null?null:{decls:[`border-color:${p}`],childSelector:wt,keyframes:null}}),E("columns",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`columns:${p}`]})],v=[];for(let u of f)v.push(u);for(let u of i("p","padding",{}))v.push(u);for(let u of i("m","margin",{negative:!0,keywords:{auto:"auto"}}))v.push(u);let g=[E("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),E("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("max-w",u=>{if(u.negative)return null;let p=/^screen-(.+)$/.exec(u.restBase);if(p&&e.screens[p[1]])return[`max-width:${e.screens[p[1]]}`];let h=e.maxWidth[u.restBase];if(h!==void 0)return[`max-width:${h}`];let y=Je(u.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return y===null?null:[`max-width:${y}`]}),E("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("text",c),E("text",n(["color"],e.textColor)),E("font",s(["font-weight"],e.fontWeight,{},(u,p)=>p==="number"||p===null&&/^\d+$/.test(u)?u:null)),E("font",s(["font-family"],e.fontFamily,{},(u,p)=>p==="family-name"||p==="generic-name"||p===null?u:null)),E("leading",u=>{let p=e.lineHeight[u.restBase];if(p!==void 0)return[`line-height:${p}`];let h=Je(u.restBase,e.spacing,{fractions:!1});return h===null?null:[`line-height:${h}`]}),E("tracking",s(["letter-spacing"],e.letterSpacing,{negative:!0},null)),E("line-clamp",u=>{let p=Re(u.restBase);return p===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${p}`]}),E("indent",t(["text-indent"],{negative:!0})),E("decoration",n(["text-decoration-color"],{})),E("decoration",u=>{if(u.restBase==="auto")return["text-decoration-thickness:auto"];if(u.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(u.restBase))return[`text-decoration-thickness:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Ht(p.value))?[`text-decoration-thickness:${p.value}`]:null}),E("underline-offset",u=>{if(/^\d+$/.test(u.restBase))return[`text-underline-offset:${u.restBase}px`];let p=Q(u.restBase);return p?[`text-underline-offset:${p.value}`]:null}),E("bg",n(["background-color"],e.backgroundColor)),E("bg",u=>{let p=Q(u.restBase);return p?p.type==="url"||p.type==="image"||/^url\(/.test(p.value)?[`background-image:${p.value}`]:p.type==="length"||p.type==="size"?[`background-size:${p.value}`]:p.type==="position"?[`background-position:${p.value}`]:null:null}),E("from",m("from")),E("via",m("via")),E("to",m("to")),E("border",o(["border-width"])),E("border",n(["border-color"],e.borderColor)),E("border-x",o(["border-left-width","border-right-width"])),E("border-x",n(["border-left-color","border-right-color"],e.borderColor)),E("border-y",o(["border-top-width","border-bottom-width"])),E("border-y",n(["border-top-color","border-bottom-color"],e.borderColor)),E("border-t",o(["border-top-width"])),E("border-t",n(["border-top-color"],e.borderColor)),E("border-r",o(["border-right-width"])),E("border-r",n(["border-right-color"],e.borderColor)),E("border-b",o(["border-bottom-width"])),E("border-b",n(["border-bottom-color"],e.borderColor)),E("border-l",o(["border-left-width"])),E("border-l",n(["border-left-color"],e.borderColor)),E("border-spacing",t(["border-spacing"],{})),E("rounded",s(["border-radius"],e.borderRadius,{},null)),E("rounded-t",s(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),E("rounded-r",s(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-b",s(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-l",s(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-tl",s(["border-top-left-radius"],e.borderRadius,{},null)),E("rounded-tr",s(["border-top-right-radius"],e.borderRadius,{},null)),E("rounded-br",s(["border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-bl",s(["border-bottom-left-radius"],e.borderRadius,{},null)),E("outline",u=>{if(/^\d+$/.test(u.restBase))return[`outline-width:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Ht(p.value))?[`outline-width:${p.value}`]:null}),E("outline",n(["outline-color"],{})),E("outline-offset",u=>{let p=null;if(/^\d+$/.test(u.restBase))p=`${u.restBase}px`;else{let h=Q(u.restBase);h&&(p=h.value)}return p===null?null:[`outline-offset:${u.negative?Ke(p):p}`]}),E("shadow",s(["box-shadow"],e.boxShadow,{},(u,p)=>p===null||p==="shadow"?u:null)),E("ring",u=>{let p=null;return u.restBase===""?p="3px":/^\d+$/.test(u.restBase)&&(p=`${u.restBase}px`),p===null?null:[`box-shadow:0 0 0 ${p} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),E("ring",n(["--tw-ring-color"],{})),E("opacity",u=>{let p=Wt(u.restBase);return p===null?null:[`opacity:${p}`]}),E("blur",u=>{let p=xn(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`filter:blur(${ei(p)})`]}),E("brightness",r("filter","brightness",!0)),E("contrast",r("filter","contrast",!0)),E("saturate",r("filter","saturate",!0)),E("hue-rotate",a("filter","hue-rotate")),E("drop-shadow",u=>{let p=xn(u.restBase===""?"DEFAULT":u.restBase,e.dropShadow,null);return p===null?null:[`filter:drop-shadow(${ei(p)})`]}),E("backdrop-blur",u=>{let p=xn(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`backdrop-filter:blur(${ei(p)})`]}),E("backdrop-brightness",r("backdrop-filter","brightness",!0)),E("backdrop-contrast",r("backdrop-filter","contrast",!0)),E("backdrop-saturate",r("backdrop-filter","saturate",!0)),E("backdrop-opacity",r("backdrop-filter","opacity",!0)),E("transition",u=>{let p=Vg[u.restBase===""?"DEFAULT":u.restBase];if(p===void 0){let h=Q(u.restBase);return h?[`transition-property:${h.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${p}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),E("duration",u=>{if(/^\d+$/.test(u.restBase))return[`transition-duration:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-duration:${p.value}`]:null}),E("delay",u=>{if(/^\d+$/.test(u.restBase))return[`transition-delay:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-delay:${p.value}`]:null}),E("ease",s(["transition-timing-function"],e.transitionTimingFunction,{},null)),E("animate",u=>{if(u.restBase==="none")return["animation:none"];let p=Ng[u.restBase];if(p)return{decls:[`animation:${p[0]}`],childSelector:null,keyframes:p[1]};let h=Q(u.restBase);return h?[`animation:${h.value}`]:null}),E("translate-x",u=>{let p=Je(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-x:${u.negative?Ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("translate-y",u=>{let p=Je(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-y:${u.negative?Ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("rotate",a("rotate",null)),E("scale",u=>{let p=Wt(u.restBase);return p===null?null:[`scale:${p}`]}),E("scale-x",u=>{let p=Wt(u.restBase);return p===null?null:[`scale:${p} 1`]}),E("scale-y",u=>{let p=Wt(u.restBase);return p===null?null:[`scale:1 ${p}`]}),E("skew-x",a("transform","skewX")),E("skew-y",a("transform","skewY")),E("cursor",u=>{if(Fg.has(u.restBase))return[`cursor:${u.restBase}`];let p=Q(u.restBase);return p?[`cursor:${p.value}`]:null}),E("will-change",u=>{let p=Q(u.restBase);return p?[`will-change:${p.value}`]:null}),E("caret",n(["caret-color"],{})),E("accent",n(["accent-color"],{})),E("placeholder",n(["color"],{})),E("fill",n(["fill"],{})),E("stroke",n(["stroke"],{})),E("stroke",u=>{if(/^\d+$/.test(u.restBase))return[`stroke-width:${u.restBase}`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type==="number"||p.type===null&&Ht(p.value))?[`stroke-width:${p.value}`]:null}),E("aspect",u=>{let p=Q(u.restBase);return p?[`aspect-ratio:${p.value}`]:null}),E("object",u=>{let p=Q(u.restBase);return p?[`object-position:${p.value}`]:null}),E("content",u=>{let p=Q(u.restBase);return p?[`content:${p.value}`]:null}),E("align",u=>{let p=Q(u.restBase);return p?[`vertical-align:${p.value}`]:null}),E("list",u=>{let p=Q(u.restBase);return p?[`list-style-type:${p.value}`]:null})];for(let u of g)v.push(u);let $=new Map,S=0;for(let[u,p]of Object.entries(zg))$.set(u,{decls:p.split(";"),childSelector:null,keyframes:null,order:S++});for(let u of v)u.order=S++;let _=u=>{let p=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(u);return p?{decls:[`${p[1]}:${p[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:S}:null};return{match:u=>{if(!u.negative&&!u.modifier){let p=$.get(u.base);if(p)return p}for(let p of v){let h=null;if(u.base===p.prefix?h="":u.base.startsWith(`${p.prefix}-`)&&(h=u.base.slice(p.prefix.length+1)),h===null)continue;let y=u.stem===p.prefix?"":u.stem.startsWith(`${p.prefix}-`)?u.stem.slice(p.prefix.length+1):h,k=p.fn({raw:u.raw,variants:u.variants,important:u.important,negative:u.negative,base:u.base,stem:u.stem,modifier:u.modifier,restBase:h,restStem:y});if(k!==null)return Array.isArray(k)?{decls:k,childSelector:null,keyframes:null,order:p.order}:{decls:k.decls,childSelector:k.childSelector,keyframes:k.keyframes,order:p.order}}return u.base.startsWith("[")?_(u.base):null}}};var pr=e=>{let t="";for(let n=0;n<e.length;n++){let s=e[n];n===0&&/\d/.test(s)?t+=`\\3${s} `:/[a-zA-Z0-9_-]/.test(s)?t+=s:t+=`\\${s}`}return t},ti={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},Sp={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},Mp={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},Tp=e=>{let t=n=>parseInt(e[n]??"",10)||0;return(n,s)=>{let i=[],o="",r=[],a=0;for(let f of n){if(ti[f]!==void 0){o+=ti[f];continue}if(Sp[f]!==void 0){o+=Sp[f];continue}if(e[f]!==void 0){r.push(`(min-width: ${e[f]})`),a=Math.max(a,t(f));continue}if(f.startsWith("max-")&&e[f.slice(4)]!==void 0){let v=f.slice(4);r.push(`(max-width: ${parseInt(e[v]??"",10)-.02}px)`),a=Math.max(a,1e5+(1e5-t(v)));continue}if(Mp[f]!==void 0){let[v,g]=Mp[f];r.push(v),a=Math.max(a,g);continue}if(f==="dark"){i.push(":root.dark");continue}if(f==="ltr"||f==="rtl"){i.push(`[dir="${f}"]`);continue}if(f.startsWith("group-")){let v=ti[f.slice(6)];if(v===void 0)return null;i.push(`.group${v}`);continue}if(f.startsWith("peer-")){let v=ti[f.slice(5)];if(v===void 0)return null;i.push(`.peer${v} ~`);continue}if(f.startsWith("aria-")){let v=f.slice(5);v.startsWith("[")&&v.endsWith("]")?o+=`[aria-${Ut(v.slice(1,-1))}]`:o+=`[aria-${v}="true"]`;continue}if(f.startsWith("data-")){let v=f.slice(5);v.startsWith("[")&&v.endsWith("]")?o+=`[data-${Ut(v.slice(1,-1))}]`:o+=`[data-${v}]`;continue}if(f.startsWith("[")&&f.endsWith("]")){let v=Ut(f.slice(1,-1));if(!v.includes("&"))return null;let g=`.${pr(s)}${o}`,$=v.replaceAll("&",g);return{selector:i.length?`${i.join(" ")} ${$}`:$,medias:r,weight:a}}return null}let c=`.${pr(s)}${o}`;return{selector:i.length?`${i.join(" ")} ${c}`:c,medias:r,weight:a}}};var ni=e=>{let t=new Map,n=new Set;for(let o of e){o.keyframes&&n.add(o.keyframes);let r=o.medias.join(" and "),a=t.get(r);a||t.set(r,a={weight:o.weight,rules:[]}),a.weight=Math.max(a.weight,o.weight),a.rules.push(o)}let s=Array.from(t.entries()).sort((o,r)=>o[0]===""?-1:r[0]===""?1:o[1].weight-r[1].weight||(o[0]<r[0]?-1:1)),i=[...Array.from(n).sort()];for(let[o,r]of s){r.rules.sort((c,m)=>c.order-m.order||(c.cls<m.cls?-1:c.cls>m.cls?1:0));let a=r.rules.map(c=>{let m=c.important?c.decls.map(f=>`${f} !important`).join(";"):c.decls.join(";");return`${c.selector}{${m}}`});o===""?i.push(...a):i.push(`@media ${o}{${a.join("")}}`)}return i.join(`
`)};var qg=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,si=e=>typeof e=="string"&&qg.test(e.trim()),mr=(e={})=>{let t={};for(let[n,s]of Object.entries(e?.color??{}))si(s)&&(t[n]=`var(--color-${n})`);for(let[n,s]of Object.entries(e?.text??{}))n==="color"||t[n]||!si(s)||(t[n]=`var(--text-${n})`);return t},Bg=e=>{let t={};for(let[n,s]of Object.entries(e??{}))typeof s=="string"&&/^[\d.]+(?:rem|px|em)$/.test(s.trim())&&(t[n]=`var(--text-${n})`);return t},Ze=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),Cp={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:Ze("surface"),accent:Ze("accent"),inverse:Ze("inverse"),primary:Ze("primary"),secondary:Ze("secondary"),success:Ze("success"),danger:Ze("danger"),warning:Ze("warning"),info:Ze("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Ug={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},Fe={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Ug,...Cp},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},$n=(e,t,n=()=>!0)=>{let s={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"&&n(i,o)&&(s[i]=`var(--${t}-${i})`);return s},Hg=e=>{let t={};for(let[n,s]of Object.entries(e))typeof s=="string"&&!n.startsWith("on-")&&!e[`on-${n}`]&&(t[`on-${n}`]=`var(--color-on-${n})`);return t},Wg=e=>{let t={};for(let[n,s]of Object.entries(e??{}))typeof s=="string"?t[n]=s:typeof s=="number"&&(t[n]=String(s));return t},kn=(e={},t={})=>{let n=t.palette===void 0?null:t.palette,s=mr(e),i=mr({color:e?.color}),o=n!==null?{...n,...Fe.colors}:{...Fe.colors};for(let[r,a]of Object.entries({...s,...Hg(i)})){let c=o[r];o[r]=c&&typeof c=="object"?{...c,DEFAULT:a}:a}return{...Fe,screens:{...Fe.screens,...Wg(e?.screens)},colors:o,spacing:{...Fe.spacing,...$n(e?.spacing,"spacing")},borderRadius:{...Fe.borderRadius,...$n(e?.radius,"radius")},boxShadow:{...Fe.boxShadow,...$n(e?.shadow,"shadow")},lineHeight:{...Fe.lineHeight,...$n(e?.leading,"leading")},fontSize:{...Fe.fontSize,...Bg(e?.text)},fontFamily:{...Fe.fontFamily,...$n(e?.font,"font",(r,a)=>r!=="google"&&r!=="size"&&!/^\d/.test(a)&&!si(a))}}};var fr=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var Ep=(e={})=>{let t=e.theme===void 0?kn():e.theme,n=e.safelist===void 0?[]:e.safelist,s=_p(t),i=Tp(t.screens),o=new Map,r=m=>{if(o.has(m))return o.get(m)??null;let f=a(m);return o.set(m,f),f},a=m=>{let f=cr(m);if(!f)return null;let v=s.match(f);if(!v)return null;let g=i(f.variants,m);return g?{cls:m,selector:v.childSelector!==null?g.selector+v.childSelector:g.selector,medias:g.medias,weight:g.weight,decls:v.decls,order:v.order,important:f.important,keyframes:v.keyframes===null?void 0:v.keyframes}:null};return{compile:r,generate:(m=[])=>{let f=[],v=[],g=[],$=new Set;for(let S of[...n,...m]){if($.has(S))continue;$.add(S);let _=r(S);_?(f.push(S),g.push(_)):v.push(S)}return{css:ni(g),matched:f,unknown:v}},stringify:ni,theme:t}};var Ap=(e,t={})=>{let n=t.doc??globalThis.document,s=t.raf??(b=>requestAnimationFrame(b)),i=t.preflight??!0,o=new Set,r=[],a=null,c=!1,m=null,f=()=>a||(a=n.querySelector("style[data-tw-runtime]"),a||(a=n.createElement("style"),a.setAttribute("data-tw-runtime",""),n.head.appendChild(a)),a),v=()=>{c=!1;let b=e.stringify(r),T=i?`${fr}
${b}`:b;f().textContent=T},g=()=>{c||(c=!0,s(v))},$=b=>{if(o.has(b))return;o.add(b);let T=e.compile(b);T?(r.push(T),g()):/[:[/]/.test(b)&&/[a-z]/i.test(b)&&!/^[a-z]+\/[a-z.+-]+$/.test(b)&&console.warn(`[tw] unknown class: ${b}`)},S=b=>{for(let T of b)$(T)},_=b=>{if(b.classList)for(let T of b.classList)$(T)},w=b=>{if(_(b),b.querySelectorAll)for(let T of b.querySelectorAll("[class]"))_(T)},u=b=>{for(let T of b)if(T.type==="attributes")_(T.target);else for(let j of T.addedNodes)j.nodeType===1&&w(j)},p={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},h=typeof WeakSet<"u"?new WeakSet:null,y=b=>{!b||h?.has(b)||(h?.add(b),w(b),m?.observe(b,p))};return{start:()=>{typeof MutationObserver<"u"&&(m=new MutationObserver(u)),y(n.documentElement),g()},stop:()=>{m?.disconnect(),m=null},addClasses:S,flush:v,seen:o,unknown:()=>[...o].filter(b=>!e.compile(b))}};var ii=class{runtime=null;start(t){if(this.runtime!==null)return;let n=Ep({theme:kn(t)}),s=Ap(n);s.start(),this.runtime=s}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await zr(sp,{adapters:[new Ws],stores:new Js,utilities:new ii});
