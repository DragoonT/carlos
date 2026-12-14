import{a as Wr,b as we}from"./chunk-VN7HKSGO.js";import{a as G}from"./chunk-R54NYNV6.js";import{A as Go,B as R,a as he,b as He,c as bi,d as zr,e as Lr,f as Fr,g as Vr,h as Ti,i as Ci,j as Mi,k as Ho,l as Wo,m as ut,n as Je,o as Ze,p as Nr,q as re,r as pt,s as Ko,t as Br,u as qr,v as Ei,w as Ur,x as Ai,y as Hr,z as Yo}from"./chunk-LXRZTP5E.js";import{j as jr,k as Or,l as Dr}from"./chunk-YUEW6EZO.js";import"./chunk-E6TYPEML.js";import{$a as dt,Aa as zt,Ba as ki,Ca as Sr,Ea as Tr,Fa as _i,Ga as Si,Ha as Cr,Ia as Mr,S as ur,W as pr,X as mr,Y as fr,Ya as Er,Z as Qe,Za as Ar,_ as fe,a as On,aa as gi,ab as N,b as Se,ba as hr,c as Dn,ca as No,d as Ee,da as Bo,e as zn,ea as gr,f as Ln,g as Fn,h as Vn,ha as br,i as Ae,ia as vr,j as ii,ja as yr,k as Nn,ka as xr,l as Bn,m as qn,n as Un,na as qo,o as ai,oa as $r,p as li,pa as vi,q as Do,qa as yi,r as Be,ra as xi,s as Kn,t as Yn,ta as Te,u as Gn,v as Xn,w as tr,wa as wr,x as hi,y as Ue,z as Xe,za as ct}from"./chunk-RZHNEGN5.js";import{a as oi,b as si,c as Ne,i as Ie,j as Oo,k as ni,l as ri,m as Hn,n as Wn}from"./chunk-HWQGQL4F.js";import{c as kr,d as _r,e as Dt,g as $i,h as wi,k as lt,m as Ir,o as Uo,p as Pr,q as Rr}from"./chunk-IZOZ67JJ.js";import{e as jo,h as Qn,j as Jn,o as zo,p as Zn,q as er,t as Lo,u as ee}from"./chunk-QNM7WQWM.js";import{a as In,d as l,j as O,m as a,o as jn,r as oe,s as E,t as ae}from"./chunk-RU6LJ6EQ.js";import{c as pe,d as Pn,e as Rn}from"./chunk-W3AUBLU2.js";import{a as ne}from"./chunk-HYY52EYC.js";import{$ as qe,Aa as at,Ba as ar,Ca as lr,Da as mi,Ea as cr,Fa as Ge,Ga as fi,Ha as Ot,Ia as le,K as jt,Ka as dr,L as sr,P as Fo,ea as ci,f as ir,ja as di,la as $e,o as nt,r as or,ta as rt,va as ui,wa as nr,xa as rr,ya as pi,za as Vo}from"./chunk-CTXXWZSU.js";import"./chunk-LVRRAJ5F.js";import"./chunk-SQE76S5B.js";var Xo=class{values={};string(t){let i=this.values[t];return typeof i=="string"?i:void 0}flag(t){return this.values[t]===!0}list(t){let i=this.values[t];return Array.isArray(i)?i.filter(o=>typeof o=="string"):[]}},Qo=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Xo;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let i=t.locales??[];if(this.locales=i.length>0?[...i]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=jo(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let o={};o.main={};let s=t.stores??{};for(let r of Object.keys(s))o[r]=s[r]??{};this.stores=o,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let n=t.profiles??{};for(let r of Object.keys(n))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=n,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},Kr=e=>new Qo(e);var We=(e,t,i)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,i),()=>e.removeEventListener?.(t,i);if(typeof e.on=="function"){let o=e.on(t,i);return typeof o=="function"?o:()=>{}}throw new TypeError("port has no addEventListener or on")};var Iu=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},o=JSON.parse(JSON.stringify(e)??"{}");if(typeof o=="object"&&o!==null&&!Array.isArray(o)){let s=o;for(let n of Object.keys(s))t[n]=s[n]}return t},Pu=e=>{let t=new Error(e.message);t.name=e.name;for(let i of Object.keys(e))i!=="name"&&i!=="message"&&Reflect.set(t,i,e[i]);return t},Ii=e=>e.data,Yr=(e,t)=>({dispose:We(e,"message",o=>{let s=Ii(o);if(typeof s!="object"||s===null)return;let n=s;if(n.kind!=="request"||typeof n.id!="string"||typeof n.name!="string")return;let r=n.id,c=n.name,d=n.payload,f=g=>e.postMessage(g),m=t[c];if(typeof m!="function"){f({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let y={progress:g=>e.postMessage({kind:"progress",id:r,value:g})};Promise.resolve().then(()=>m(d,y)).then(g=>f({kind:"response",id:r,ok:!0,value:g}),g=>f({kind:"response",id:r,ok:!1,error:Iu(g)}))})}),Pi=(e,t={})=>{let i=t.timeoutMs??5e3,o=t.idPrefix??"",s=0,n=!1,r=new Map,c=M=>{let A=r.get(M);if(A)return r.delete(M),A.timer!==null&&clearTimeout(A.timer),A},d=We(e,"message",M=>{let A=Ii(M);if(typeof A!="object"||A===null)return;let u=A;if(typeof u.id!="string")return;if(u.kind==="progress"){let h=r.get(u.id);h&&h.onProgress?.(u.value);return}if(u.kind!=="response")return;let p=c(u.id);p&&(u.ok?p.resolve(u.value):p.reject(Pu(u.error??{name:"Error",message:"the request failed"})))}),f=()=>{if(n)return;n=!0;let M=[...r.values()];r.clear();for(let A of M)A.timer!==null&&clearTimeout(A.timer),A.reject(new Error(`rpc: closed with request "${A.name}" in flight`));d()},m=We(e,"error",f),y=We(e,"messageerror",f),g=(M,A,u={})=>{if(n)return Promise.reject(new Error(`rpc: request "${M}" sent after close`));let p=`${o}${s++}`,h=u.timeoutMs??i;return new Promise((x,w)=>{let v={name:M,resolve:x,reject:w,timer:null,onProgress:u.onProgress};h>0&&(v.timer=setTimeout(()=>{let b=c(p);b&&b.reject(new Error(`rpc: request "${M}" timed out after ${h}ms`))},h)),r.set(p,v);try{e.postMessage({kind:"request",id:p,name:M,payload:A},u.transfer)}catch(b){let C=c(p);C&&C.reject(b instanceof Error?b:new Error(String(b)))}})},$=(M,A,u={})=>{e.postMessage({kind:"request",id:`${o}${s++}`,name:M,payload:A},u.transfer)},I=()=>{m(),y()};return{request:g,post:$,close:()=>{f(),I()}}},mt=(e,t)=>{let i=[],o=new Map,s=!1,n=0;for(let c of Object.keys(t)){let d=t[c];d!==void 0&&(o.set(c,d),i.push(d.on(f=>{s||e.postMessage({kind:"event",event:c,value:f})})))}let r=We(e,"message",c=>{let d=Ii(c);if(typeof d!="object"||d===null)return;let f=d;if(f.kind!=="event"||typeof f.event!="string")return;let m=o.get(f.event);if(!m){n++;return}s=!0;try{m.emit(f.value)}finally{s=!1}});return{dispose:()=>{r();for(let c of i)c()},ignored:()=>n}},Lt=(e,t,i,o)=>{let s=o.owner,n=[],r=!0;s&&n.push(i.subscribe(d=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:d})}));let c=We(e,"message",d=>{let f=Ii(d);if(typeof f!="object"||f===null)return;let m=f;if(m.signal===t){if(s&&m.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:i.peek()});return}!s&&m.kind==="mirror"&&(i.value=m.value)}});return n.push(c),s||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let d of n)d()}}};var Ru=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var Gr=new WeakMap,Xr=null,Ri=(e=3e3)=>new Promise(t=>{let i=Date.now(),o=()=>{let s=globalThis.carlos;if(s!==void 0){let n=Gr.get(s);if(n!==void 0){Xr=n,t(n.carlos);return}let r=Pi(s.port),c={};for(let g of Ru)c[g]=ne();mt(s.port,c);let d=null,m={present:!0,ready:r.request("app.info",[]).then(g=>(g!==null&&typeof g=="object"&&(d=g),g)),can:g=>d!==null&&Array.isArray(d.capabilities)&&d.capabilities.includes(g),request:(g,$)=>r.request(g,$===void 0?[]:$),on:(g,$)=>c[g]?.on($)??(()=>{}),port:s.port},y={port:s.port,carlos:m};Gr.set(s,y),Xr=y,t(m)}else Date.now()-i>e?t(null):setTimeout(o,20)};o()});var ji=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},ju=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),Oi=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(i=>i+i).join(""):null},ht=(e,t,i)=>{let[o,s]=[ji(e),ji(t)];return ju(o.map((n,r)=>n*i+s[r]*(1-i)))},gt=e=>{let t=n=>{let r=n/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[i,o,s]=ji(e);return .2126*t(i)+.7152*t(o)+.0722*t(s)},ft=(e,t)=>{let[i,o]=[gt(e),gt(t)].sort((s,n)=>n-s);return(i+.05)/(o+.05)};var Jo=(e,t,i)=>{for(let o=.5;o<=1;o+=.02){let s=ht(e,t,o);if(ft(s,t)>=i)return s}return e},Qr=(e,t)=>{let[i,o,s]=ji(e);return`rgba(${i}, ${o}, ${s}, ${t})`},Ou=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),Du=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Zo=(e,t="calm")=>{let i=e.roles??{},o=i.ground??e.ground??"";if(t==="bold"){let s=i.text??e.ink??"",n=gt(o)<.03?i.accent??e.accent??s:s;return{layer:n,layerText:o,layerText2:Jo(o,n,4.5),layerQuiet:ht(o,n,.1),layerPrimary:o,onLayerPrimary:n}}return e.scheme==="light"||gt(o)>.4?Du:Ou},Jr=(e,t,i="calm")=>{let{ground:o,ink:s,accent:n,scheme:r}=e,c=m=>ht(s,o,m),d=ft(o,n)>=4.5?o:["#ffffff","#000000"].sort((m,y)=>ft(y,n)-ft(m,n))[0],f={ground:o,bar:c(.025),pane:c(.04),surface:c(.06),chrome:c(.09),raised:c(.11),field:ht("#000000",o,r==="dark"?.12:.05),hover:c(.14),scrim:Qr(ht("#000000",o,.7),.6),text:s,text2:Jo(s,o,4.5),text3:Jo(s,o,3),accent:n,onAccent:d,accentSoft:Qr(n,.2),accentText:ft(n,o)>=4.5?n:s,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...f,...Zo({...e,roles:f},i)}};var Ft=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Zr="cobalt";var ea=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var zu=(e,t="calm")=>{let i=Ft[e.scheme==="dark"?"night":"day"].roles;return Jr(e,{secure:i.secure,warning:i.warning,danger:i.danger,shadow1:i.shadow1,shadow2:i.shadow2,shadow3:i.shadow3,shadow4:i.shadow4},t)},Di=(e,t={})=>{let i=(typeof e=="string"?Ft[e]:void 0)??Ft[Zr],o=t.layers==="bold"?"bold":"calm",s=Oi(t.ground),n=Oi(t.ink),r=Oi(t.accent);if(s===null&&n===null&&r===null)return{...i,roles:{...i.roles,...Zo(i,o)}};let c={scheme:s===null?i.scheme:gt(s)>.35?"light":"dark",ground:s??i.ground,ink:n??i.ink,accent:r??n??i.accent};return{...i,...c,roles:zu(c,o)}};var zi=e=>{let t=e.roles,i=s=>t[s]??"",o=Object.fromEntries(Object.entries(ea).map(([s,n])=>["app-"+s,e.apps[n]??n]));return{name:"carlos-"+e.id,canvas:{background:i("ground"),backdrop:i("scrim")},text:{color:i("text"),secondary:i("text2"),muted:i("text3"),accent:i("accentText")},color:{primary:i("accent"),"on-primary":i("onAccent"),"primary-soft":i("accentSoft"),bar:i("bar"),pane:i("pane"),surface:i("surface"),chrome:i("chrome"),raised:i("raised"),field:i("field"),hover:i("hover"),layer:i("layer"),"layer-text":i("layerText"),"layer-text-secondary":i("layerText2"),"layer-quiet":i("layerQuiet"),"layer-primary":i("layerPrimary"),"on-layer-primary":i("onLayerPrimary"),success:i("secure"),warning:i("warning"),danger:i("danger"),...e.apps,...o},border:{color:i("hover"),width:"1px"},shadow:{1:i("shadow1"),2:i("shadow2"),3:i("shadow3"),4:i("shadow4"),field:"none",box:i("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":i("hover"),"checked-track-background":i("accent"),"thumb-background":i("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":i("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:i("text2"),"hover-color":i("text"),"hover-background":i("hover"),"selected-background":i("accent"),"selected-color":i("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":i("text3"),shadow:"none","focus-shadow":"none","focus-background":i("field"),transition:"none"},search:{background:i("field"),color:i("text"),"border-width":"0","border-radius":"0","icon-color":i("text3"),placeholder:i("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:i("hover"),color:i("text"),"default-hover-background":i("chrome"),"primary-background":i("accent"),"primary-border-color":i("accent"),"primary-color":i("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":i("text"),"track-background":i("hover")},"empty-state":{gap:"0",padding:"16px",color:i("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:i("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":i("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":i("text3"),"hover-background":i("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:i("raised"),"border-width":"0","text-gap":"2px","label-color":i("text"),"description-color":i("text2"),"control-gap":"12px"}}}};var sg=new Map(Object.entries(Ft.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Lu=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],Fu=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Vu=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Nu={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},ta=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,i=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,o=e<600?"phone":"desktop",s=e<600?"compact":e<1200?"medium":"expanded";return{mode:o,size:s,width:e,height:t,input:{touch:i,keyboard:!i,pointer:!i}}},Bu={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},qu=Di("night"),Uu={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Hu=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Wu={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},Ku={present:!0,level:76,charging:"no"},Yu=e=>{let t=e,i=new Set;return{get value(){return t},set value(o){if(!Object.is(t,o)){t=o;for(let s of[...i])s(t)}},peek:()=>t,subscribe:o=>(i.add(o),o(t),()=>i.delete(o))}},Gu=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",ia=({id:e,name:t,kind:i=Gu(e),answers:o={}})=>{let s=globalThis;if(s.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof s.__carlosDev=="object"&&s.__carlosDev!==null?s.__carlosDev:{},c="carlos:game:"+e+":save",d="carlos:game:"+e+":progress",f=new Map,m=T=>{try{let L=globalThis.localStorage?.getItem(T);if(L!==void 0)return L}catch{}return f.get(T)??null},y=(T,L)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(T,L);return}}catch{}f.set(T,L)},g={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},$={...Bu},I={layout:"lines",marks:"square"},M={top:44,bottom:62},A={name:"Alan"},u={messages:"names",task:"title",weather:!0,music:!0,live:!0},p=Hu.map(T=>({...T})),h=JSON.parse(JSON.stringify(Uu)),x=JSON.parse(JSON.stringify(Wu)),w={...Ku},v={online:!0,wifi:!0,cell:!0},b={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},C=b,V=T=>b.playing?b.position+(T-b.at)/1e3:b.position,k=()=>C===null?null:{...b},P=()=>({theme:{...$},options:{...I},insets:{...M},person:{...A},now:Date.now()}),j={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},F=()=>({...j,figures:j.figures.map(T=>({...T}))}),B=(T,L)=>{let K=Array.isArray(T)?T:[T];return String(K[L])},H=T=>(T==="pause"?j.state="paused":T==="resume"&&(j.state="recording"),F()),W=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],U=40,_=()=>W.map(T=>T.action===null?{...T}:{...T,action:{...T.action}}),D=(T,L)=>{let K=W[0];return K!==void 0&&K.action!==null&&T==="fitness"&&L==="count"&&(U+=20,K.text="6,240 steps \xB7 "+String(U)+" push-ups"),_()},z=[],J=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],ie=T=>({...T,tags:[...T.tags]}),se=T=>({...ie(T),paths:[T.name],missing:!1}),Ve=[],xe=T=>{let L=Array.isArray(T)?T[0]:T;return typeof L=="object"&&L!==null&&!Array.isArray(L)?L:{}},je=new Map,At=T=>{if(typeof T!="string")throw new Error("nothing to write");let L=atob(T),K=new Uint8Array(L.length);for(let Z=0;Z<L.length;Z+=1)K[Z]=L.charCodeAt(Z);return K},Su=T=>{let L="";for(let K of T)L+=String.fromCharCode(K);return btoa(L)};je.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),je.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let Tu={"app.info":()=>({...g}),"system.battery":()=>({...w}),"system.network":()=>({...v}),notify:()=>null,"lock.info":()=>({theme:{...$},privacy:{...u},pinRequired:!1,now:Date.now()}),"lock.lines":()=>p,"lock.glance":()=>h,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>k(),"lock.music.toggle":()=>{let T=Date.now();return Object.assign(b,{position:V(T),at:T,playing:!b.playing}),k()},"lock.music.next":()=>k(),"lock.music.previous":()=>k(),"lock.workout":()=>F(),"lock.workout.control":T=>H(B(T,0)),"lock.live":()=>_(),"lock.live.action":T=>D(B(T,0),B(T,1)),"home.info":()=>P(),"home.lines":()=>p,"home.apps":()=>x,"home.music":()=>k(),"home.music.toggle":()=>{let T=Date.now();return Object.assign(b,{position:V(T),at:T,playing:!b.playing}),k()},"home.music.next":()=>k(),"home.music.previous":()=>k(),"home.workout":()=>F(),"home.workout.control":T=>H(B(T,0)),"home.live":()=>_(),"home.live.action":T=>D(B(T,0),B(T,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":T=>(typeof document<"u"&&(document.title=String(T)),null),"games.save":T=>(y(c,JSON.stringify(T)),!0),"games.load":()=>{let T=m(c);if(T===null)return null;try{return{data:JSON.parse(T),intact:!0}}catch{return null}},"games.progress":T=>(y(d,JSON.stringify(T)),!0),"games.progressRead":()=>{let T=m(d);if(T===null)return null;try{return{progress:JSON.parse(T),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":T=>{let L={tap:10,drop:30,win:80},K=globalThis.navigator;return typeof K?.vibrate=="function"&&K.vibrate(L[String(T)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":T=>{let L=xe(T),K=String(L.path??""),Z=je.get(K);if(Z===void 0)throw new Error("no such file");return L.as==="bytes"?{data:Su(Z)}:{text:new TextDecoder().decode(Z)}},"files.write":T=>{let L=xe(T),K=String(L.path??""),Z=typeof L.text=="string"?new TextEncoder().encode(L.text):At(L.data);return je.set(K,Z),!0},"files.stat":T=>{let L=String(xe(T).path??""),K=je.get(L);return K===void 0?L.length===0||L.endsWith("/Projects")||L.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:K.length,mtime:Date.now()}},"media.pick":()=>({items:J.slice(0,2).map(ie)}),"media.transcode":T=>{let L=xe(T),K=String(L.path??""),Z=typeof L.to=="string"?L.to:K.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>st["media.transcode"].emit({input:K,output:Z,pct:100,state:"done"}),0),{path:Z}},"library.list":()=>({items:J.map(ie),total:J.length}),"library.search":T=>{let L=String(xe(T).query??"").toLowerCase();return J.filter(K=>K.title.toLowerCase().includes(L)||K.name.toLowerCase().includes(L)).map(ie)},"library.get":T=>{let L=xe(T),K=typeof L.path=="string"?L.path.split("/").pop()??"":"",Z=K.length>0?J.find(Oe=>Oe.name===K):J.find(Oe=>Oe.hash===String(L.hash??""));return Z===void 0?null:se(Z)},"library.thumbs":()=>({thumbs:[]}),"library.update":T=>{let L=xe(T),K=J.find(Z=>Z.hash===String(L.hash??""));if(K===void 0)throw new Error("no such asset");return typeof L.title=="string"&&(K.title=L.title),Array.isArray(L.tags)&&(K.tags=L.tags.map(String)),typeof L.notes=="string"&&(K.notes=L.notes),se(K)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":T=>{let L=String(xe(T).hash??""),K=J.find(Z=>Z.hash===L);return K!==void 0&&K.hasTranscript?{text:"A field recording."}:null},"library.transcribe":T=>{let L=String(xe(T).hash??"");if(J.find(Au=>Au.hash===L)===void 0)throw new Error("no such asset");let Z="dev-transcribe-"+String(Ve.length+1),Oe={id:Z,hash:L,state:"done",pct:100};return Ve.push(Oe),setTimeout(()=>st["library.transcribe"].emit({...Oe}),0),{id:Z}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:Ve.map(T=>({...T}))}),"tasks.contribute":T=>{let L=xe(T).tasks;return z=Array.isArray(L)?L.filter(K=>typeof K=="object"&&K!==null).map(K=>({...K})):[],!0},"tasks.contributed":()=>({tasks:z.map(T=>({...T}))})},Cn=i==="home"?Vu:i==="lockscreen"?Fu:["system.battery","system.theme","system.window"],It={},Cu={"lock.theme":$,"lock.lines":p,"lock.music":k(),"lock.workout":F(),"lock.live":_(),"lock.glance":h,"home.info":P(),"home.lines":p,"home.apps":x,"home.music":k(),"home.workout":F(),"home.live":_(),"system.battery":w,"system.theme":qu,"system.window":ta()};for(let T of Cn){let L=o[T];It[T]=Yu(L===void 0?Cu[T]:L())}let Mn={};for(let T of Lu){let L=o[T]??Tu[T];Mn[T]=(...K)=>{console.info("carlos (dev):",T);let Z=L===void 0?null:L(...K),Oe=It[Nu[T]??T];return Oe!==void 0&&(Oe.value=Z),Z}}let st={"lock.pin":ne(),"lock.wake":ne(),"app.paused":ne(),"app.resumed":ne(),"library.changed":ne(),"library.transcribe":ne(),"media.transcode":ne(),"tasks.done":ne()},En=new MessageChannel,Pt=En.port1,ti=En.port2,Rt=[Yr(Pt,Mn)];for(let T of Cn){let L=It[T];L!==void 0&&Rt.push(Lt(Pt,T,L,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let T=()=>{let L=It["system.window"];L!==void 0&&(L.value=ta())};globalThis.addEventListener("resize",T),Rt.push({dispose:()=>globalThis.removeEventListener("resize",T)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let T=()=>st[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",T),Rt.push({dispose:()=>document.removeEventListener("visibilitychange",T)})}Rt.push(mt(Pt,st));let Ro=Pi(ti,{idPrefix:"dev:"}),Mu=Ro.request("app.info",[]);s.carlos={present:!0,ready:Mu,can:()=>!0,request:(T,L)=>Ro.request(T,L===void 0?[]:L),on:(T,L)=>st[T]?.on(L)??(()=>{}),port:ti};let An=(T,L)=>{let K=It[T];K!==void 0?K.value=L:st[T]?.emit(L),T==="lock.theme"&&Object.assign($,L)},Eu=()=>{for(let T of Rt)try{T.dispose()}catch{}Ro.close(),typeof Pt.close=="function"&&Pt.close(),typeof ti.close=="function"&&ti.close(),Reflect.get(globalThis,"carlos")===s.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:An}),{emit:An,close:Eu}};var Xu=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},Qu=e=>zi(e),oa=e=>{let t=pe(null),i=()=>{let n=t.value;if(!Xu(n))return;Dn(Qu(n)),zn(n.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=n.scheme,r.dataset.colors=n.id)},o=Rn(i);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",i,{once:!0});let s=Lt(e.port,"system.theme",t,{owner:!1});return()=>{o.dispose(),s.dispose()}};var es=e=>e.replace(/\/+$/,""),sa={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},na=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",Vt=class{entries=new Map;async read(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?i:await i.text()}async readBlob(t){let i=this.entries.get(t);return i===void 0?null:typeof i=="string"?new Blob([i]):i}async write(t,i){this.entries.set(t,i)}async delete(t){let i=`${es(t)}/`;for(let o of[...this.entries.keys()])(o===t||o.startsWith(i))&&this.entries.delete(o)}async list(t){let i=es(t),o=i===""?"":`${i}/`,s=new Set;for(let r of this.entries.keys()){if(!r.startsWith(o))continue;let c=r.slice(o.length),d=c.indexOf("/");s.add(d<0?c:c.slice(0,d))}let n=[];for(let r of[...s].sort()){let c=`${i}/${r}`,d=this.entries.get(c);n.push({path:c,name:r,kind:d===void 0?"dir":"file",size:typeof d=="string"?d.length:d?.size??0,modified:0})}return n}async exists(t){if(this.entries.has(t))return!0;let i=`${es(t)}/`;for(let o of this.entries.keys())if(o.startsWith(i))return!0;return!1}};var ra=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Ju=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(i=>i.toString(16).padStart(2,"0")).join("").slice(0,24)},Li=class{constructor(t,i){this.files=t,this.root=i}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let i=ra(t.name??""),o=await Ju(await t.arrayBuffer()),s=`${this.prefix(o)}.${i}`;return await this.files.exists(s)||await this.files.write(s,t),await this.files.write(`${this.prefix(o)}.md`,JSON.stringify({type:"asset",hash:o,ext:i,kind:na(i),mimeType:t.type||sa[i]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${o}.${i}`}libraryHashFromUri(t){let i=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return i?i[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),i=[];for(let o of t){if(o.kind!=="file"||/\.(md|json)$/i.test(o.name))continue;let[s]=o.name.split("."),n=ra(o.name);i.push({uri:`file:///media/_library/${o.name}`,hash:s,name:o.name,title:o.name,kind:na(n),ext:n,size:o.size,mimeType:sa[n]||"application/octet-stream"})}return i}async readTranscript(t){let i=this.newHashSource(t),o=await this.files.read(`${this.prefix(i)}.transcript.json`);if(o===null)return null;try{return JSON.parse(o)}catch{return null}}async removeFromLibrary(t){let i=this.newHashSource(t);if(i==="")return 0;let o=`${i}.`,s=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),n=0;for(let r of s)r.name.startsWith(o)&&(await this.files.delete(r.path),n+=1);return n}importerFor(t){return null}async runImporter(){return null}};var me=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},ce=e=>typeof e=="string"?e:"",Nt=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Zu=e=>{let t="";for(let i of e)t+=String.fromCharCode(i);return btoa(t)},ts=e=>{let t=atob(e),i=new Uint8Array(t.length);for(let o=0;o<t.length;o+=1)i[o]=t.charCodeAt(o);return i},aa=async e=>{try{let i=me(await e.ready).served;return typeof i=="number"?i:0}catch{return 0}},is=(e,t)=>{try{return e.can(t)}catch{return!1}},la=e=>({async read(t){try{let i=me(await e.request("files.read",[{path:t,as:"text"}]));return typeof i.text=="string"?i.text:null}catch{return null}},async readBlob(t){try{let i=me(await e.request("files.read",[{path:t,as:"bytes"}])),o=ce(i.data);if(o==="")return null;let s=ts(o);return new Blob([s.buffer],{type:ct(Nt(t))})}catch{return null}},async write(t,i){typeof i=="string"?await e.request("files.write",[{path:t,text:i}]):await e.request("files.write",[{path:t,data:Zu(new Uint8Array(await i.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let i=me(await e.request("files.list",[t]));return(Array.isArray(i.entries)?i.entries:[]).map(s=>{let n=me(s),r=ce(n.name),c=n.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:c?"dir":"file",size:typeof n.size=="number"?n.size:0,modified:typeof n.modified=="number"?n.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var ep=["project.json","timeline.json","assets/photo.png"],tp=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},ip=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},ca=async(e,t,i="demo")=>{let o=new URL(`../seed/${i}/`,import.meta.url);for(let s of ep){let n=new URL(s,o).href;await e.write(`${t}/Projects/${i}/${s}`,s.endsWith(".png")?await ip(n):await tp(n))}};var Ke="Videos",Fi="Projects",da=6,Pe=null,X={open:pe(!1),audio:pe("none"),state:pe(null),error:pe(""),unavailable:pe(""),busy:pe(!1)},De=null,pa=ne();pa.on(e=>{X.state.value=e===null?null:me(e)});var Bt=null,ma=ne();ma.on(e=>{if(Bt===null)return;let t=me(e);if(ce(t.output)!==Bt.output)return;let i=typeof t.pct=="number"?t.pct:0;Bt.onProgress(Math.max(0,Math.min(1,i/100)))});var fa=e=>e instanceof Error?e.message:String(e),ua=(e,t,i)=>{let o=new Li(i,Ke),s=new Map,n=m=>{let y=s.get(m);if(y!==void 0)return y;let g=o.libraryHashFromUri(m);if(g!==null)return g;let $=/\/library\/([a-f0-9]+)\b/i.exec(m)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(m);return $?$[1]:null},r=async()=>{if(e===null||!t)return[];try{let m=me(await e.request("library.list",[{limit:200}]));return(Array.isArray(m.items)?m.items:[]).map(g=>{let $=me(g),I=ce($.hash),M=ce($.url),A=ce($.name)||ce($.title)||I,u=Nt(A);return s.set(M,I),{uri:M,hash:I,name:A,title:ce($.title)||A,kind:ce($.kind)||zt(u),ext:u,size:typeof $.size=="number"?$.size:0,mimeType:ce($.mime)||ct(u),...typeof $.width=="number"?{width:$.width}:{},...typeof $.height=="number"?{height:$.height}:{},...typeof $.duration=="number"?{duration:$.duration}:{}}})}catch{return[]}},c=async m=>{let y=ce(m.url),g=ce(m.name)||ce(m.title)||"asset";if(y==="")return null;try{let I=await(await fetch(y)).blob(),M=Nt(g),A=new File([I],g.includes(".")?g:`${g}.${M}`,{type:I.type||ct(M)});return{uri:await o.importToLibrary(A),kind:zt(M),ext:M,name:g}}catch{return null}};return{library:{importToLibrary:m=>o.importToLibrary(m),removeFromLibrary:m=>o.removeFromLibrary(m),async mediaItems(){let[m,y]=await Promise.all([r(),o.mediaItems()]);return[...m,...y]},libraryHashFromUri:n,async readTranscript(m){let y=n(m)??m;if(e!==null&&t&&is(e,"library:all"))try{let g=await e.request("library.transcript",[{hash:y}]);if(g!==null&&typeof g=="object")return g}catch{}return await o.readTranscript(m)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let m=me(await e.request("media.pick",[{kinds:["image","video","audio"]}])),y=Array.isArray(m.items)?m.items:[],g=[];for(let $ of y){let I=await c(me($));I!==null&&g.push(I)}return g}catch{return[]}}}},os=async()=>{if(De!==null)try{let e=await De.request("capture.state",[]);X.state.value=e===null?null:me(e)}catch{}},op=()=>{X.error.value="",X.state.value=null,X.open.value=!0,X.unavailable.value===""&&os()},ss=()=>{X.open.value=!1},ha=async()=>{if(!(De===null||X.unavailable.value!==""||X.busy.value)){X.error.value="",X.busy.value=!0;try{await De.request("capture.start",[{audio:X.audio.value}]),await os()}catch(e){X.error.value=fa(e)}finally{X.busy.value=!1}}},sp=async(e,t)=>{if(e===""||De===null)throw new Error("the recording was not written");let i=me(await De.request("files.read",[{path:e,as:"bytes"}])),o=ce(i.data);if(o==="")throw new Error("the recording came back empty");let s=ts(o),n=Nt(e),r=new Blob([s.buffer],{type:ct(n)});await R.addRecording({blob:r,durationMs:Math.max(1,Math.round(t*1e3)),ext:n})},ga=async()=>{if(!(De===null||X.busy.value)){X.error.value="",X.busy.value=!0;try{let e=me(await De.request("capture.stop",[])),t=ce(e.path),i=typeof e.seconds=="number"?e.seconds:Number(e.seconds)||0;await sp(t,i),X.state.value=null,X.open.value=!1}catch(e){X.error.value=fa(e)}finally{X.busy.value=!1}}},np=(e,t)=>async(i,o)=>{let s="transcode-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),n=`${Ke}/${Fi}/${s}.mp4`,r=`${Ke}/${Fi}/${s}-aac.mp4`;Bt=o===void 0?null:{output:r,onProgress:o};try{await t.write(n,i),await e.request("media.transcode",[{path:n,to:r}]);let c=await t.readBlob(r);if(c===null)throw new Error("the transcoded file came back empty");return c}finally{Bt=null;try{await t.delete(n)}catch{}try{await t.delete(r)}catch{}}},rp=async()=>{let e=new Vt,t=ua(null,!1,e);zo({files:e,root:Ke,media:Fi,config:{title:"Video",folders:[Ke]},library:t.library}),await ca(e,Ke);let i=await Ri();if(tr({openScreenRecorder:op}),i===null){X.unavailable.value="Screen recording needs carlOS.";return}let o=await aa(i);if(o<da?X.unavailable.value="Screen recording needs carlOS API level 6.":(X.unavailable.value="",De=i,mt(i.port,{"capture.state":pa,"media.transcode":ma}),os()),o<da||!is(i,"files:videos"))return;let s=la(i),n=ua(i,!0,s);zo({files:s,root:Ke,media:Fi,config:{title:"Video",folders:[Ke]},library:n.library,transcode:np(i,s)}),Pe!==null&&(Pe.pick=n.pick)},ns=()=>(Pe!==null||(Pe={ready:Promise.resolve(),pick:null},Pe.ready=rp()),Pe.ready),ba=async()=>(await ns(),Pe?.pick===null||Pe===null?[]:await Pe.pick());var va=typeof window>"u"?null:ia({id:"video",name:"Video"});va!==null&&Reflect.set(window,"__dev",va);typeof window<"u"&&await ns();if(typeof window<"u"){let e=await Ri();e!==null&&oa(e)}var ya=Kr({name:"video",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:zi(Di("night"))});var ap=e=>{let t=Object.entries(e);if(!t.some(([,o])=>o.sync))return e;let i=Object.fromEntries(t.map(([o,s])=>[o,s.sync?{...s,attribute:!1}:s]));return!i.dataPending&&t.some(([,o])=>o.sync&&o.query)&&(i.dataPending=l.boolean({defaultValue:!1})),i},xa={name:"syncProps",props:ap,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let i=e;e.$own(Object.entries(t.properties||{}).filter(([,o])=>o.sync).map(([o,s])=>Ln({store:e.$state,key:o,prop:s,host:i}).unbind))}}};oe.use(xa);var lp=e=>typeof e=="function"&&e.prototype instanceof oe,q=(e,t)=>{if(lp(t)){oe.register(e,t);return}oe.define(t)};var $a=E({tag:"lc-badge",props:{variant:"default",size:"md",outline:l.boolean(),soft:l.boolean(),dot:l.boolean(),corner:l.boolean(),place:l.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:l.boolean(),secondary:l.boolean(),success:l.boolean(),danger:l.boolean(),warning:l.boolean(),info:l.boolean()},style:!0});var wa=E({tag:"lc-container",style:!0,props:{padding:l.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:l.string({enum:["visible","hidden","auto","scroll"]}),variant:l.string({enum:["default","filled","outlined","elevated"]})}});var Vi=({handle:e,enabled:t,capture:i=!0,touchFallback:o=!1,mouse:s=!0,multiple:n=!1}={})=>ae({props:{_drag:l.object({reactive:!1,defaultValue:null}),_dragRaf:l.number({reactive:!1,defaultValue:0})},connected(){let r=this,c=v=>{if(!e)return!0;let b=v.composedPath(),C=b.indexOf(this);for(let V of C===-1?b:b.slice(0,C+1))if(V instanceof Element&&V.matches(e))return!0;return!1},d=new Map,f=new Set,m=()=>{let v=d.values().next();this._drag=v.done?null:v.value,v.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},y=v=>{if(!f.delete(v))return;let b=d.get(v);if(!b)return;let C={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:v,time:b.time};r.onDragMove?.(C)},g=()=>{this._dragRaf=0;for(let v of f){let b=d.get(v);if(!b)continue;let C={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:v,time:b.time};r.onDragMove?.(C)}f.clear()},$=(v,b,C,V)=>{let k={pointerId:v,startX:b,startY:C,x:b,y:C,dx:0,dy:0,time:V.timeStamp};d.set(v,k),m();let P={x:b,y:C,event:V,pointerId:v,time:V.timeStamp};r.onDragStart?.(P)},I=(v,b,C,V)=>{let k=d.get(v);k&&(k.x=b,k.y=C,k.dx=b-k.startX,k.dy=C-k.startY,k.time=V,f.add(v),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(g)))},M=(v,b,C,V,k)=>{let P=d.get(v);if(!P)return;y(v),d.delete(v),f.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let j=C??P.x,F=V??P.y,B=k??P.time;m();let H={dx:j-P.startX,dy:F-P.startY,x:j,y:F,cancelled:b,pointerId:v,time:B};r.onDragEnd?.(H)},A=null,u=()=>{A?.(),A=null},p=(v,b,C)=>{let V=d.get(v);return!!(V&&r.dragYields?.({dx:b-V.startX,dy:C-V.startY}))},h=(v=>{let b=v;if(d.has(b.pointerId)){if(p(b.pointerId,b.clientX,b.clientY)){M(b.pointerId,!0),d.size===0&&u();return}I(b.pointerId,b.clientX,b.clientY,b.timeStamp)}}),x=(v=>{let b=v;d.has(b.pointerId)&&(i&&this.hasPointerCapture(b.pointerId)&&this.releasePointerCapture(b.pointerId),M(b.pointerId,v.type==="pointercancel",b.clientX,b.clientY,b.timeStamp),d.size===0&&u())}),w=(v=>{let b=v;!n&&d.size>0||d.has(b.pointerId)||t&&!this[t]||o&&b.pointerType==="touch"||b.pointerType==="mouse"&&(!s||b.button!==0)||c(v)&&(v.preventDefault(),i?this.setPointerCapture(b.pointerId):A||(document.addEventListener("pointermove",h),document.addEventListener("pointerup",x),document.addEventListener("pointercancel",x),A=()=>{document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",x),document.removeEventListener("pointercancel",x)}),$(b.pointerId,b.clientX,b.clientY,v))});if(this.addEventListener("pointerdown",w),this.$own(()=>this.removeEventListener("pointerdown",w)),i&&(this.addEventListener("pointermove",h),this.addEventListener("pointerup",x),this.addEventListener("pointercancel",x),this.$own(()=>{this.removeEventListener("pointermove",h),this.removeEventListener("pointerup",x),this.removeEventListener("pointercancel",x)})),o){let b=(k=>{let P=k;d.size||P.touches.length!==1||t&&!this[t]||c(k)&&$(-1,P.touches[0].clientX,P.touches[0].clientY,k)}),C=(k=>{let P=k;if(!d.has(-1))return;let{clientX:j,clientY:F}=P.touches[0];if(p(-1,j,F)){M(-1,!0);return}P.preventDefault(),I(-1,j,F,k.timeStamp)}),V=(k=>{let P=k;if(!d.has(-1))return;let j=P.changedTouches[0];j&&I(-1,j.clientX,j.clientY,k.timeStamp),M(-1,k.type==="touchcancel")});this.addEventListener("touchstart",b,{passive:!0}),this.addEventListener("touchmove",C,{passive:!1}),this.addEventListener("touchend",V),this.addEventListener("touchcancel",V),this.$own(()=>{this.removeEventListener("touchstart",b),this.removeEventListener("touchmove",C),this.removeEventListener("touchend",V),this.removeEventListener("touchcancel",V)})}this.$own(()=>{u(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,d.clear(),f.clear(),this._drag=null})}});var ka=E({mixins:[Vi({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:l.string(),vertical:l.boolean(),resizable:!1,key:l.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:l.number({sync:"local",scope:"key"}),nextSize:l.number({sync:"local",scope:"key"}),_prevElem:l.object({reactive:!1,defaultValue:null}),_nextElem:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,i){let o=Math.max(e,t||0);return i?Math.min(o,i):o},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i||!this._prevElem||!this._nextElem)return;let o=this.vertical?e:t,s=(this.vertical?i.prevW:i.prevH)+(this.vertical?i.nextW:i.nextH),n=this._clamp((this.vertical?i.prevW:i.prevH)+o,this.minPrev,this.maxPrev),r=s-n;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),n=s-r),!(n<=0||r<=0)&&(this._prevElem.style.flexBasis=`${n}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var _a=E({tag:"lc-draggable",style:!0,props:{"dragged-id":l.string(),handle:"",target:l.string(),onDragged:l.function(),_lastDownTarget:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(i=>this.handleDragStart(i)),t=(i=>this.handleDragEnd(i));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let i=(o=>{this._lastDownTarget=o.target});this.addEventListener("mousedown",i,!0),this.$own(()=>this.removeEventListener("mousedown",i,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Sa=E({tag:"lc-droparea",style:!0,props:{_dropIndex:l.number({reactive:!1,defaultValue:-1}),onDropped:l.function(),"droparea-id":l.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),i=this.handleDragEnter.bind(this),o=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",i),this.addEventListener("dragleave",o),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",i),this.removeEventListener("dragleave",o)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),i=this["droparea-id"],o={draggedId:t,targetId:i,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(o),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),i=this.direction==="horizontal",o=t.length;for(let c=0;c<t.length;c++){let d=t[c].getBoundingClientRect();if(i){let f=d.left+d.width/2;if(e<f){o=c;break}}else{let f=d.top+d.height/2;if(e<f){o=c;break}}}this._dropIndex=o;let s=this.getBoundingClientRect(),n;if(t.length===0)n=4;else if(o<t.length){let c=t[o].getBoundingClientRect();n=i?c.left-s.left:c.top-s.top}else{let d=t[t.length-1].getBoundingClientRect();n=i?d.right-s.left:d.bottom-s.top}let r=i?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${n}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Ta=E({tag:"lc-flex",style:!0,props:{direction:l.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:l.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:l.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:l.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:l.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var rs=/^[a-z][a-z0-9-]*$/,cp=/stroke-width="[\d.]+"/g;var dp=({body:e,width:t,height:i},{solid:o=!1,bold:s=!1}={})=>{let n=e.replaceAll("currentColor","#000"),r=o?n.replaceAll('fill="none"','fill="#000"'):n,c=s?r.replace(cp,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${i}">${c}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},up=({body:e})=>e.includes('fill="none"'),pp=({body:e})=>/stroke-width="[\d.]+"/.test(e),Ca=(e,t,{solid:i=!1,bold:o=!1}={})=>{if(!rs.test(e)||i&&!up(t)||o&&!pp(t))return"";let s=`:where(.lc-icon,lc-icon)[name="${e}"]${i?"[solid]":""}${o?"[bold]":""}`,n=dp(t,{solid:i,bold:o});return i||o?`${s}{--lc-icon-mask:url("${n}")}`:`${s}{--lc-icon-mask:url("${n}");--lc-icon-paint:currentColor}`};var Ma=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var as=e=>typeof e=="string"&&rs.test(e),Ea=new Map,cs=new Set,Aa=new Set,qt=null,Ni="",Ia=()=>{let e=globalThis.document;return qt||!e||typeof CSSStyleSheet>"u"||(qt=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,qt]),qt};var mp=e=>{if(Aa.has(e))return;let t=Ia();t&&(Aa.add(e),Ni+=`${Ma(e)}
`,t.replaceSync(Ni))},fp=e=>{let t=Ea.get(e);return t||Ea.set(e,t=rt.load?rt.load(e):Promise.resolve(null)),t},ls=new Set,hp=(e,t)=>{let i=globalThis.document;if(ls.has(t)||!i||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let o=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||ls.has(t)||rt.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(ls.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});i.readyState==="complete"?o():globalThis.addEventListener("load",o,{once:!0})},Pa=(e,t)=>t?`${e}[${t}]`:e,Ra=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],gp=async(e,t,i)=>{let o=await fp(e),s=Ia();if(!o||!s)return;let n="";for(let r of Ra(t,i)){let c=Pa(e,r);if(cs.has(c))continue;cs.add(c);let d=Ca(e,o,{solid:r==="solid",bold:r==="bold"});d&&(n+=`${d}
`)}n&&(Ni+=n,s.replaceSync(Ni))},ja=E({tag:"lc-icon",style:!0,props:{name:l.string(),solid:l.boolean(),bold:l.boolean(),size:l.string(),color:l.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,i=!1){if(as(e)&&!rt.load&&hp(this,e),!(!as(e)||!rt.load||Ra(t,i).every(o=>cs.has(Pa(e,o)))))return jn(gp(e,t,i),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},o=>console.error(`Error drawing icon: ${e}`,o))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&mp(this.size)},render(){return this.name&&!as(this.name)?this.name:null}});var Oa=E({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:l.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:l.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:l.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:l.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:l.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:l.string(),heading:l.string(),ariaLabel:l.string()},_click(e){if(!this.href)return;let t=e.composedPath(),i=this.querySelector(":scope > a[part~=lc-card-link]"),o=i?t.indexOf(i):-1;if(t.slice(0,o===-1?t.length:o).some(n=>n instanceof Element&&n.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();Se.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:O}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:O}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${Se.href(this.href)} aria-label=${this.ariaLabel||O} @click=${t=>this._click(t)}>${e}</a>`:e}});var bp=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,ge=e=>{let t=String(e??"").trim().match(bp);if(!t)return{hex:"",alpha:null};let i=t[1].toLowerCase();i.length<=4&&(i=[...i].map(s=>s+s).join(""));let o=i.length===8?Math.round(parseInt(i.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${i.slice(0,6)}`,alpha:o}},bt=(e,t,i)=>{let{hex:o}=ge(e);if(!o)return"";if(!i||t===null||t>=1)return o;let s=Math.max(0,Math.min(1,t));return`${o}${Math.round(s*255).toString(16).padStart(2,"0")}`},Da=(e,t)=>{let i=ge(e),o=ge(t);return i.hex!==""&&i.hex===o.hex&&(i.alpha??1)===(o.alpha??1)};var za=E({mixins:[we],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:l.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=ge(this.value);this._commit(bt(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=ge(this._draft);if(!t.hex)return;let{alpha:i}=ge(this.value);this._commit(bt(t.hex,t.alpha??i,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=ge(this._draft);if(t.hex){let{alpha:i}=ge(this.value);this._commit(bt(t.hex,t.alpha??i,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=ge(this.value),i=Number(e.target.value);this._commit(bt(t||"#000000",i/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=ge(e);this._commit(bt(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=ge(this.value),i=Math.round((t??1)*100),o=this._draft||this.value,s=this._locked();return a`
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
          name=${this.name||O}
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
          `:O}
        ${this.allowClear&&this.value?a`<button type="button" class="lc-color-picker-clear" aria-label=${G("lc-color-picker","clear")} ?disabled=${s} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:O}
      </div>
      ${this.swatches.length?a`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${G("lc-color-picker","swatches")}>
            ${this.swatches.map(n=>a`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${Da(n,this.value)?"true":"false"}
                aria-label=${n}
                style="--lc-color-picker-value: ${ge(n).hex||"transparent"}; --lc-color-picker-opacity: ${ge(n).alpha??1}"
                ?disabled=${s}
                @click=${()=>this._pickSwatch(n)}
              ></button>
            `)}
          </div>
        `:O}
    `}});var Bi=({events:e="click",capture:t=!0,defer:i=!0}={})=>ae({connected(){let o=Array.isArray(e)?e:[e],s=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},n=()=>{if(!(typeof document>"u"))for(let r of o)document.addEventListener(r,s,{capture:t}),this.$own(()=>document.removeEventListener(r,s,{capture:t}))};if(i){let r=setTimeout(n,0);this.$own(()=>clearTimeout(r))}else n()}});var vp=0,La=!1,yp=e=>{if(e.key!=="Escape")return;let t=be.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},Fa=()=>{document.body.style.overflow=be.stack.value.some(e=>e.lockScroll)?"hidden":""},be={stack:pe([]),open(e,{dismiss:t,dismissible:i=!0,lockScroll:o=!1,restoreFocus:s=!0}={}){La||(document.addEventListener("keydown",yp,!0),La=!0);let n=document.activeElement,r=s&&n instanceof HTMLElement?n:null,c=`ov${vp+=1}`;return be.stack.value=[...be.stack.value,{id:c,host:e,dismiss:t,dismissible:i,lockScroll:o,opener:r}],Fa(),c},close(e){let t=be.stack.value.find(i=>i.id===e);t&&(be.stack.value=be.stack.value.filter(i=>i.id!==e),Fa(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&be.stack.value.at(-1)?.id===e},closeTop(){be.close(be.stack.value.at(-1)?.id??null)}};var qi=({prop:e="open",lockScroll:t=!1,restoreFocus:i=!0,dismissible:o}={})=>ae({props:{_overlayId:l.string({attribute:!1,defaultValue:null})},updated({changedProps:s}){if(!s.has(e))return;let n=this;this[e]&&!this._overlayId?this._overlayId=be.open(this,{lockScroll:t,restoreFocus:i,dismissible:o??typeof n.onEscape=="function",dismiss:()=>n.onEscape?.()}):!this[e]&&this._overlayId&&(be.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(be.close(this._overlayId),this._overlayId=null)}});var xp=["top","bottom","left","right"],Ui=(e,t="center")=>{let[i,o]=String(e??"").split("-"),s=xp.includes(i)?i:"bottom";return{side:s,align:o==="left"||o==="top"||o==="start"?"start":o==="right"||o==="bottom"||o==="end"?"end":s==="left"||s==="right"?"center":t}},Va=(e,t,i,o)=>{let s=e+t>i?i-t-o:e;return s<o?o:s},Hi=({trigger:e,floating:t,side:i,align:o,offset:s=0,viewport:n,gutter:r=8})=>{let c=(m,y,g)=>o==="center"?m+y/2-g/2:o==="end"?m+y-g:m,d=0,f=0;return i==="top"||i==="bottom"?(d=i==="bottom"?e.bottom+s:e.top-t.height-s,f=c(e.left,e.width,t.width)):(f=i==="right"?e.right+s:e.left-t.width-s,d=c(e.top,e.height,t.height)),{left:Va(f,t.width,n.width,r),top:Va(d,t.height,n.height,r)}};var Wi=ae({mixins:[Bi(),qi()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:l.object({reactive:!1,defaultValue:null}),_reposition:l.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:i}=Ui(this.position,"start"),{top:o,left:s}=Hi({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:i,offset:this.offset,viewport:{width:Ee.width,height:Ee.height}});this.style.top=`${o}px`,this.style.left=`${s}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=Ee.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var vt=(e,t,i,{wrap:o=!1,orientation:s="vertical",homeEnd:n=!1}={})=>{if(i<=0)return null;if(n&&e==="Home")return t===0?null:0;if(n&&e==="End")return t===i-1?null:i-1;let r=s!=="horizontal",c=s!=="vertical",d=r&&e==="ArrowDown"||c&&e==="ArrowRight";if(!d&&!(r&&e==="ArrowUp"||c&&e==="ArrowLeft"))return null;if(t<0)return d?0:o?i-1:0;let m=d?1:-1,y=o?(t+m+i)%i:Math.min(i-1,Math.max(0,t+m));return y===t?null:y};var Na=E({mixins:[Wi],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:l.array(),content:l.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:l.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(s=>this._handleMenuClick(s)),t=(s=>this._handleKeydown(s)),i=()=>document.addEventListener("keydown",t,!0),o=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",i),this.addEventListener("popover-close",o),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",i),this.removeEventListener("popover-close",o),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let i=document.activeElement,o=i instanceof HTMLElement?t.indexOf(i):-1,s=vt(e.key,o,t.length,{wrap:!0});s!==null&&t[s].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let i=e.target.closest("a, button");i&&!i.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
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
    `}});var Ba={sm:22,md:30,lg:40},qa=E({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:l.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${Ba[this.size]||Ba.md}></lc-icon></div>`:O}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:O}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:O}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var Ua=E({tag:"lc-join",props:{orientation:l.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var Ha=E({tag:"lc-label",props:{for:l.string(),text:l.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var Ki=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),ds=(e,t)=>{let i=e;for(let o of Ki(t)){if(i==null||typeof i!="object")return;i=i[o]}return i},Wa=(e,t,i)=>{let o=Ki(t);if(!o.length)return e;let s=e;for(let n=0;n<o.length-1;n++){let r=o[n],c=s[r];(c==null||typeof c!="object")&&(s[r]=typeof o[n+1]=="number"?[]:{}),s=s[r]}return s[o[o.length-1]]=i,e};var Gi=e=>Ki(e).join("."),yt=new Map,Ka={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},te=(e,t)=>{yt.set(e,t)},Ya=e=>yt.get(e);var Ga=e=>{let t=new Set,i=o=>{let s=o.cmsType||o.type,n=Ka[s]??(yt.has(s)?[]:Ka.text);for(let r of n)t.add(r);if(o.type==="object")for(let r of o.fields||[])i(r);if(o.type==="array"){o.itemField&&i(o.itemField);for(let r of o.itemFields||[])i(r)}};for(let o of e)i(o);return t},Yi=(e,t,i=()=>{},o=a)=>(yt.get(e.cmsType||e.type)||yt.get("text"))(e,t,i,o),ke=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let i=e.target;return i?.type==="checkbox"?!!i.checked:i?.value},ps=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],$p=(e,t="")=>((i,o,s,n)=>n`
    <lc-input
      @input=${r=>s(ke(r))}
      @change=${r=>s(ke(r))}
      type=${e}
      name=${i.name}
      label=${i.label}
      value=${o??""}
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
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])te(e,$p(e,t));te("color",(e,t,i,o)=>o`
  <lc-color-picker
    @input=${s=>i(ke(s))}
    @change=${s=>i(ke(s))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${ps(e.options).map(s=>String(s.value))}
  ></lc-color-picker>
`);te("week-hours",(e,t,i,o)=>o`
  <lc-week-hours
    @change=${s=>i(ke(s))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);te("textarea",(e,t,i,o)=>o`
  <lc-textarea
    @input=${s=>i(ke(s))}
    @change=${s=>i(ke(s))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);te("select",(e,t,i,o)=>o`
  <lc-select
    @change=${s=>i(ke(s))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${ps(e.options)}
  ></lc-select>
`);te("multi-select",(e,t,i,o)=>o`
  <lc-select
    @change=${s=>i(ke(s))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${ps(e.options)}
  ></lc-select>
`);var Xa=((e,t,i,o)=>o`
  <lc-checkbox
    @change=${s=>i(ke(s))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);te("checkbox",Xa);te("switch",Xa);te("file",(e,t,i,o)=>o`
  <lc-file-upload
    @change=${s=>i(s.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);te("files",(e,t,i,o)=>o`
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
`);te("json",(e,t,i,o)=>o`
  <lc-textarea
    @input=${s=>i(ke(s))}
    @change=${s=>i(ke(s))}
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
`);var us=(e,t,i,o,s)=>{let n=e.errors??{},r=n[Gi(t.name)],c={...t,errors:n};return r?s`
    <div class="form-field has-error">
      ${Yi(c,i,o,s)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:Yi(c,i,o,s)};te("object",(e,t,i,o)=>{let s=(e.fields||[]).map(n=>us(e,{...n,name:`${e.name}.${n.name}`},ds(t,n.name),r=>i({...t&&typeof t=="object"?t:{},[n.name]:r}),o));return e.collapsible?o`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${s}</div>
      </lc-accordion>
    `:o`
    <fieldset class="lc-form-group">
      ${e.label?o`<legend>${e.label}</legend>`:""}
      ${s}
    </fieldset>
  `});te("array",(e,t,i,o)=>{let s=Array.isArray(t)?t:[],n=e.itemFields||[],r=!n.length&&e.itemField?e.itemField:null,c=()=>r?r.defaultValue??null:Object.fromEntries(n.map(g=>[g.name,g.defaultValue??null])),d=(g,$)=>i(s.map((I,M)=>M===g?$:I)),f=(g,$)=>{let I=g+$;if(I<0||I>=s.length)return;let M=[...s];[M[g],M[I]]=[M[I],M[g]],i(M)},m=e.max!=null&&s.length>=Number(e.max),y=e.emptyLabel??G("lc-field","nothingYet");return o`
    <fieldset class="lc-form-list">
      ${e.label?o`<legend>${e.label}</legend>`:""}
      ${s.length===0&&y?o`<p class="lc-form-list-empty">${y}</p>`:""}
      ${s.map((g,$)=>o`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?us(e,{...r,name:`${e.name}[${$}]`,label:r.label||""},g,I=>i(s.map((M,A)=>A===$?I:M)),o):n.map(I=>us(e,{...I,name:`${e.name}[${$}].${I.name}`},ds(g,I.name),M=>d($,{...g&&typeof g=="object"?g:{},[I.name]:M}),o))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${$===0}
              @click=${()=>f($,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${$===s.length-1}
              @click=${()=>f($,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>i(s.filter((I,M)=>M!==$))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${m||e.disabled}
          @click=${()=>i([...s,c()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(g=>o`
          <lc-button size="sm" ghost icon=${g.icon||O} title=${g.title||g.label}
            ?disabled=${e.disabled}
            @click=${()=>g.onClick?.(s)}>${g.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var wp=new Set(yt.keys()),Qa=e=>wp.has(e.cmsType||e.type);var Za=null,el=e=>{Za=e},Ja=new Map,tl=e=>{let t=Za,i=globalThis.customElements;if(t===null||i===void 0)return null;let o=e.filter(s=>i.get(s)===void 0);return o.length===0?null:Promise.all(o.map(s=>{let n=Ja.get(s);if(n!==void 0)return n;let r=t(s);return Ja.set(s,r),r})).then(()=>{})};var ms="lc-form",il="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",Ut=(e,t,i)=>{t.includes(".")||t.includes("[")?Wa(e,t,i):e[t]=i},Xi=e=>String(e).padStart(2,"0"),kp=/^\d{4}-\d{2}-\d{2}$/,_p=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,ol=(e,t=!1)=>{if(typeof e=="string"){if(kp.test(e))return t?`${e}T00:00`:e;if(_p.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let i=new Date(e);if(Number.isNaN(i.getTime()))return e;let o=`${i.getFullYear()}-${Xi(i.getMonth()+1)}-${Xi(i.getDate())}`;return t?`${o}T${Xi(i.getHours())}:${Xi(i.getMinutes())}`:o},sl=E({tag:"lc-form",style:!0,props:{fields:l.array({defaultValue:[]}),data:l.object({defaultValue:{}}),loading:!1,typeHandlers:l.object({attribute:!1,defaultValue:{}}),errors:l.object({defaultValue:{}}),layout:l.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:l.object({attribute:!1,defaultValue:()=>({})}),_loads:l.object({reactive:!1,defaultValue:()=>new Map}),_refusing:l.boolean({reactive:!1,defaultValue:!1}),_pendingControls:l.boolean({reactive:!1,defaultValue:!1}),_controlLoad:l.number({reactive:!1,defaultValue:0})},events:{"field-change":l.object({name:l.string(),value:l.any(),values:l.object()}),"form-invalid":l.object({errors:l.object()}),"form-submit":l.object()},connected(){for(let i of this.fields||[])i.loadOptions&&this.loadFieldOptions(i);let e=i=>this._onControlEdit(i),t=i=>this._onControlInvalid(i);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=tl([...Ga(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;if(!i)return;let o=this.getFieldConfig(i);o.name&&(this.errors={...this.errors,[i]:t.validationMessage||G(ms,"required",{label:o.label||i})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let i of this.visibleFields()){if(!i.required)continue;let o=e[i.name];(o==null||o===""||Array.isArray(o)&&o.length===0)&&(t[i.name]=G(ms,"required",{label:i.label||i.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${il}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:i}=e;if(!i)return!0;let o=t??this.data;return typeof i=="function"?!!i(o):!!o[i]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let i=t.dependsOn;!i||!(Array.isArray(i)?i:[i]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let i=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:i,error:""}};try{let o=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:o||[],error:""}}}catch(o){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:o instanceof Error?o.message:G(ms,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let i=this._options[e.name],o=i?.options??[],s=Array.isArray(t)?t:t===""||t==null?[]:[t],n=new Set(o.map(c=>typeof c=="object"?c.value:c)),r=s.filter(c=>!n.has(c)).map(c=>({value:c,label:String(c)}));return{...e,options:[...o,...r],disabled:e.disabled||!!i?.loading,...i?.error?{help:i.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},i=new Set(this.visibleFields().map(o=>o.name));for(let o of this.fields||[])i.has(o.name)&&(o.cmsType||o.type==="object"||o.type==="array"||this.typeHandlers[o.type]?.render)&&this.data[o.name]!==void 0&&(t[o.name]=this.data[o.name]);return e.forEach(o=>{let s=o.closest(il);if(s&&s!==o)return;let n=o.getAttribute("name")||o.name;if(!n||!i.has(n))return;let r=o.tagName.toLowerCase(),c=this.getFieldConfig(n);if(r==="lc-checkbox"||r==="lc-switch"||o.type==="checkbox"){Ut(t,n,o.checked===!0);return}if(o.type==="number"||o.getAttribute("type")==="number"){let m=o.value;Ut(t,n,m!==""&&m!==null&&m!==void 0?parseFloat(String(m)):null);return}if(r==="lc-file-upload"){Ut(t,n,o.value??(c.type==="files"?[]:null));return}if(o.multiple||o.hasAttribute("multiple")||c.type==="multi-select"){let m=o.value;Ut(t,n,Array.isArray(m)?m:m&&m!==""?[m]:[]);return}let f=o.value;Ut(t,n,f===""||f===void 0?null:f)}),t},serialize(e){let t={...e};for(let i of this.fields||[]){let o=t[i.name];if(o!=null&&!(i.type==="file"||i.type==="files")){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].serialize?.(o,i)??o;continue}switch(i.type){case"json":if(typeof o=="string")try{t[i.name]=JSON.parse(o)}catch{}break;case"textarea":if(i.name.includes("json")||typeof i.defaultValue=="object")try{t[i.name]=JSON.parse(o)}catch{}break;case"number":typeof o=="string"&&(t[i.name]=o===""?null:parseFloat(o)||0);break;case"switch":case"checkbox":typeof o=="string"&&(t[i.name]=o==="true"||o==="1");break}}}return t},deserialize(e){let t={...e};for(let i of this.fields||[]){let o=t[i.name];if(o!==void 0){if(this.typeHandlers[i.type]){t[i.name]=this.typeHandlers[i.type].deserialize?.(o,i)??o;continue}switch(i.type){case"json":typeof o!="string"&&(t[i.name]=JSON.stringify(o,null,2));break;case"textarea":(Array.isArray(o)||typeof o=="object"&&o!==null)&&(t[i.name]=JSON.stringify(o,null,2));break;case"date":o&&(t[i.name]=ol(o));break;case"datetime-local":o&&(t[i.name]=ol(o,!0));break}}}return t},_onControlEdit(e){let t=e.target,i=t?.getAttribute?.("name")||t?.name;!i||!this.getFieldConfig(i).name||queueMicrotask(()=>this._announceEdit(i))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let i=this.collectFormData(),o=this.serialize(i);this.$emit("form-submit",o)},renderField(e,t){let i=this.typeHandlers[e.type]?.render;if(i)return i(e,t,n=>this._fieldChanged(e,n));let s=e.type==="object"||e.type==="array"||!!(e.cmsType&&Ya(e.cmsType))?n=>this._fieldChanged(e,n):()=>queueMicrotask(()=>this._announceEdit(e.name));return Yi(e,t,s,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([i,o])=>[Gi(i),String(o)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(i=>{let o=e[i.name],s={...this._withOptions(i,o),errors:t},n=t[Gi(s.name)],r=s.help||s.description;return a`
            <div class="form-field ${s.class||""} ${n?"has-error":""}">
              ${s.label&&!Qa(s)?a`<lc-label text=${s.label} ?required=${s.required}></lc-label>`:""}
              ${this.renderField(s,o)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${n?a`<span class="form-error" role="alert">${n}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var nl=E({mixins:[we],tag:"lc-input",props:{type:l.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:l.string(),min:l.any({defaultValue:null}),max:l.any({defaultValue:null}),step:l.any({defaultValue:null}),prefix:"",ariaLabel:l.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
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
    `}});var rl=E({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:l.boolean(),static:!1},events:{select:l.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&Se.click(e),this.$emit("select",{href:this.href})},render(){let e=a`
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
      </slot>`;return this.static?a`<div part="lc-list-row-row" aria-current=${this.selected?"true":O}>${e}</div>`:this.href?a`<a part="lc-list-row-row" href=${Se.href(this.href)} aria-current=${this.selected?"true":O} @click=${t=>this._click(t)}>${e}</a>`:a`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":O} @click=${t=>this._click(t)}>${e}</button>`}});var al=E({tag:"lc-media-card",style:!0,props:{src:l.string(),alt:l.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:l.boolean({attribute:!1})},events:{close:l.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(i=>i.nodeType===Node.ELEMENT_NODE||(i.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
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
    `}});var ll=E({mixins:[qi({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:l.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:l.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:l.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let i=e.getBoundingClientRect();i.top<=t.clientY&&t.clientY<=i.top+i.height&&i.left<=t.clientX&&t.clientX<=i.left+i.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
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
    `}});var Sp=350,Tp=45,cl=E({mixins:[we],tag:"lc-number-input",props:{_holdTimer:l.object({reactive:!1,defaultValue:null}),value:l.number({defaultValue:null}),min:l.number({defaultValue:null}),max:l.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,i=()=>{t+=1;let o=t<8?1:t<16?4:10;this.nudge(e*this.step*o),this._holdTimer=setTimeout(i,Math.max(Tp,200-t*12))};this._holdTimer=setTimeout(i,Sp)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let i=t;this.min!==null&&(i=Math.max(this.min,i)),this.max!==null&&(i=Math.min(this.max,i)),i=Number(i.toFixed(10)),i!==this.value&&(this.value=i,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,i=this.max!==null&&e>=this.max;return a`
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
    `}});var dl=E({mixins:[Wi],tag:"lc-popover",style:!0,props:{arrow:!0}});var ul=E({tag:"lc-progress-bar",props:{value:0,max:100,variant:l.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
    `}});var pl=E({tag:"lc-segmented",props:{options:l.array({defaultValue:[]}),value:"",values:l.array({defaultValue:[]}),multiple:!1,disabled:!1,size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:l.object({value:l.string(),values:l.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let i=this._options().map(s=>s.value),o=[...i.filter(s=>t.has(s)),...[...t].filter(s=>!i.includes(s))];this.values=o,this.$emit("change",{value:e,values:o})},render(){let e=this._options(),t=this.multiple;return a`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||O} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(i=>{let o=this._isOn(i.value);return a`
          <button
            type="button"
            role=${t?O:"radio"}
            aria-checked=${t?O:o?"true":"false"}
            aria-pressed=${t?o?"true":"false":O}
            class="segmented-option${o?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(i.value)}
            aria-label=${i.icon?String(i.label??i.value):O}
            title=${i.icon?String(i.label??i.value):O}
          >${i.icon?a`<lc-icon name=${i.icon} size="14"></lc-icon>`:i.label??i.value}${i.count?a`<span class="segmented-count">${i.count}</span>`:O}</button>`})}
      </div>`}});var ml=E({tag:"lc-sidebar-section",style:!0,props:{label:"",count:l.number({defaultValue:null}),collapsed:!1,fill:!1,static:l.boolean(),icon:"",size:l.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:l.object({collapsed:l.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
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
    `}});var fl=E({mixins:[we],tag:"lc-slider",props:{_dragging:l.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),i=this.value.toString();t&&t.value!==i&&(t.value=i)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,i=this.value+e*this.step,o=Math.min(this.max,Math.max(this.min,Number(i.toFixed(t))));o!==this.value&&(this.value=o,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,i){let o=e<0?this.value<=this.min:this.value>=this.max;return a`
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
      </div>`:e}});var hl=E({mixins:[Vi({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:l.string(),maxSize:l.string(),minSecondary:"50px",primarySize:l.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:l.string(),resizable:!1,_primaryPanel:l.object({reactive:!1,defaultValue:null}),_secondaryPanel:l.object({reactive:!1,defaultValue:null}),_start:l.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let i=this._parseSize(e);return i?i.unit==="px"?i.value:i.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let i=this._start;if(!i)return;let o=this.direction==="horizontal"?e:t,s=i.primaryPx+o,n=this._toPixels(this.minSize,i.containerSize),r=this._toPixels(this.maxSize,i.containerSize);n!==null&&(s=Math.max(n,s)),r!==null&&(s=Math.min(r,s)),s=Math.min(s,i.containerSize-(this._toPixels(this.minSecondary,i.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${s}px`,this._secondaryPanel.style.flexBasis=`${i.containerSize-s}px`),this.primarySize=`${s}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var gl=["aria-label","aria-labelledby","aria-describedby"],bl=E({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:l.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:l.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:gl}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of gl){let i=this.getAttribute(t);i===null?e.removeAttribute(t):e.setAttribute(t,i)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
    `}});var Cp="lc-tabs",vl=E({tag:"lc-tabs",props:{_tabsBaseId:l.string({reactive:!1,defaultValue:""}),_raf:l.number({reactive:!1,defaultValue:0}),_suppressClick:l.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:l.array({attribute:!1,defaultValue:[],itemType:{id:l.string(),label:l.string(),icon:l.string(),badge:l.string(),closable:l.boolean(),disabled:l.boolean()}}),variant:l.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:l.boolean(),responsive:l.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":l.number(),"tab-close":l.object(),"tab-reorder":l.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let i=this._tabEls();if(!i.length)return;let s=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),n=t.composedPath(),r=i.find(f=>n.includes(f));if(s||!r)return;let c=i.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(c);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let f=this._reorderStep(t.key);if(f===0)return;let m=c+f;if(m<0||m>=i.length)return;t.preventDefault(),this._emitReorder(c,m);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let d=vt(t.key,this.activeTab,i.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});d!==null&&(this.activeTab=d,this.updateActivePanels(),i[d].focus(),this.$emit("tab-change",d))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let i=e.closest("[data-lc-tab], [slot=tab]");return i instanceof HTMLElement?i:null},_indexFromPath(e,t){for(let i of e){let o=this._tabFromNode(i);if(o&&t.includes(o))return t.indexOf(o)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let i=this._tabEls();!i[e]||!i[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(i[e],e),toId:this._tabId(i[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(i=>{let o=i.getBoundingClientRect().width;o>t&&(t=o)}),!(t<=0)&&e.forEach(i=>{i.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],i=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||Wr("lc-tabs-"));let o=this._tabsBaseId;i.forEach((s,n)=>{let r=`${o}-tab-${n}`,c=`${o}-panel-${n}`;if(!s.hasAttribute("data-lc-tab")&&!s.dataset.lcId){let d=s.getAttribute("value")??s.getAttribute("data-id");d&&(s.dataset.lcId=d)}s.setAttribute("role","tab"),s.setAttribute("id",r),s.setAttribute("aria-selected",n===this.activeTab?"true":"false"),s.setAttribute("tabindex",n===this.activeTab?"0":"-1"),t[n]&&s.setAttribute("aria-controls",c),n===this.activeTab?s.setAttribute("active",""):s.removeAttribute("active")}),t.forEach((s,n)=>{let r=`${o}-panel-${n}`,c=`${o}-tab-${n}`;s.setAttribute("role","tabpanel"),s.setAttribute("id",r),i[n]&&s.setAttribute("aria-labelledby",c),t.length>1&&(n===this.activeTab?s.removeAttribute("hide"):s.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);if(i===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let o=t[i];o.hasAttribute("disabled")||o.disabled||i!==this.activeTab&&(this.activeTab=i,this.updateActivePanels(),this.$emit("tab-change",i))},_onTabListClick(e){let t=e.composedPath().find(i=>i instanceof Element&&i.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let i=this._tabEls(),o=t instanceof Element?this._tabFromNode(t):null,s=o?i.indexOf(o):-1;s!==-1&&this._emitClose(s);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),i=this._indexFromPath(e.composedPath(),t);i===-1||!this._isClosable(t[i])||(e.preventDefault(),this._emitClose(i))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(g=>g instanceof Element&&g.matches?.("[part~=lc-tabs-close]")))return;let i=this._tabEls(),o=this._indexFromPath(t,i);if(o===-1)return;let s=i[o],n=s.closest("[part~=lc-tabs-item]")??s,r=e.clientX,c=e.clientY,d=null,f=!1,m=g=>{let $=g.clientX-r,I=g.clientY-c;if(!f&&Math.hypot($,I)<6)return;f||(f=!0,n.setAttribute("dragging","")),n.style.transform=this.vertical?`translateY(${I}px)`:`translateX(${$}px)`;let M=document.elementFromPoint(g.clientX,g.clientY),A=this._tabFromNode(M),u=A&&i.includes(A)?A:null;d&&d!==u&&d.removeAttribute("drag-over"),u&&u!==s&&u.setAttribute("drag-over",""),d=u===s?null:u},y=()=>{if(window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",y),window.removeEventListener("pointercancel",y),n.removeAttribute("dragging"),n.style.transform="",d?.removeAttribute("drag-over"),!f||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!d||d===s))return;let g=i.indexOf(d);g!==-1&&g!==o&&this._emitReorder(o,g)};window.addEventListener("pointermove",m),window.addEventListener("pointerup",y),window.addEventListener("pointercancel",y)},_renderDataTab(e){return a`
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
              aria-label=${G(Cp,"close",{label:e.label})}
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

    `}});var yl=E({tag:"lc-tag",props:{variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:l.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
    `}});var xl=E({mixins:[we,Bi()],tag:"lc-select",style:!0,props:{options:l.array({defaultValue:[]}),multiple:l.boolean(),searchable:l.boolean(),max:0,open:l.boolean({attribute:!1}),search:l.string({attribute:!1,defaultValue:""}),highlightIndex:l.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(i=>{let o=this._optionOf(i);return o?this._getLabel(o):i}).join(", ");if(!this.value)return"";let e=this.options.find(i=>this._getValue(i)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],i=[];for(let o of this.options){let s=this._getLabel(o).toLowerCase();s.startsWith(e)||s.split(/[\s(/-]+/).some(n=>n.startsWith(e))?t.push(o):s.includes(e)&&i.push(o)}return[...t,...i]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let i=vt(e.key,this.highlightIndex,t.length);i!==null&&(this.highlightIndex=i)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let i=this.selected;if(!i.includes(t)&&this._full())return;this._commit(i.includes(t)?i.filter(o=>o!==t):[...i,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(i=>i.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):O},renderTags(){let{disabled:e,required:t,placeholder:i,label:o}=this,s=this.selectId,n=this.selected,r=this._full(),c=this._getFilteredOptions();return a`
      ${o?a`<div class="select-label-row"><lc-label for=${s} text=${o} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:n.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${d=>{d.target===d.currentTarget&&(d.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${n.map(d=>{let f=this._optionOf(d),m=this._getLeading(f);return a`<lc-tag closable size="sm" class="select-tag" data-value=${d} ?disabled=${e}
            @close=${y=>{y.stopPropagation(),this._remove(d)}}>${m?a`<span slot="icon" class="select-leading">${m}</span>`:""}${f?this._getLabel(f):d}</lc-tag>`})}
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
                  @mousedown=${y=>{y.preventDefault(),this._selectOption(d)}}
                  @mouseenter=${()=>{this.highlightIndex=f}}
                >${m?a`<span class="select-leading">${m}</span>`:""}<span class="select-option-label">${this._getLabel(d)}</span>${this.isSelected(this._getValue(d))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:O}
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
        `:O}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:i,placeholder:o,name:s,label:n,options:r}=this,c=this.selectId;return a`
        ${n?a`<lc-label for=${c} text=${n} ?required=${i}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${c}
            name=${s||O}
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
    `}});var $l=E({mixins:[we],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:l.number({defaultValue:null}),minlength:l.number({defaultValue:null}),resize:l.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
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
    `}});var Mp=["1/1","9/16","16/9","4/5","auto"],wl=E({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:l.string({defaultValue:"1/1",enum:Mp}),size:l.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:l.object({}),close:l.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:O;return a`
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
    `}});var kl=E({tag:"lc-toolbar",style:!0,props:{size:l.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:l.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:l.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var Ep=6,_l=E({tag:"lc-tooltip",style:!0,props:{_parent:l.object({reactive:!1,defaultValue:null}),_showTimer:l.object({reactive:!1,defaultValue:null}),position:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:l.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:l.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:i}=Ui(this.position),{top:o,left:s}=Hi({trigger:e,floating:this.getBoundingClientRect(),side:t,align:i,offset:Ep,viewport:{width:Ee.width,height:Ee.height}});this.style.top=`${o}px`,this.style.left=`${s}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),i=()=>this.hide();for(let o of["mouseenter","focusin"])e.addEventListener(o,t);for(let o of["mouseleave","focusout"])e.addEventListener(o,i);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let o of["mouseenter","focusin"])e.removeEventListener(o,t);for(let o of["mouseleave","focusout"])e.removeEventListener(o,i);this._parent=null})}});var Sl=(e,t,i=!1)=>t?i||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var Tl=E({tag:"lc-link",style:!0,props:{content:l.object(),external:l.boolean(),skipRoute:l.boolean(),hideLabel:l.boolean(),disabled:l.boolean(),name:l.string(),alt:l.string(),label:l.string(),type:l.string(),href:l.string(),rel:l.string(),related:l.string(),ref:l.string(),icon:l.string(),iconSize:"md",tooltip:l.string(),tooltipPosition:l.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:l.boolean(),activeMatch:l.string(),exact:l.boolean(),confirmation:l.string(),popovertarget:l.string(),popovertargetaction:l.string(),tabindex:l.string(),ariaLabel:l.string(),ariaPressed:l.string()},_isActive(){return Sl(Se.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(On.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(Se.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let i=this,o=this.popovertargetaction||"toggle";return o==="toggle"?t.toggle(i):o==="show"?t._open(i):o==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&Se.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=Se.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
      ${this.icon?a`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?a`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,i=this.tabindex!=null?"-1":O,o=this.ariaLabel||this.alt||this.label||O;if(t)return a`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${o}
          aria-pressed=${this.ariaPressed||O}
          aria-current=${this.active?"true":O}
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
        href=${this.disabled?O:s||"#"}
        target=${this.external?"_blank":O}
        rel=${this.rel||(this.external?"noopener":O)}
        related=${this.related}
        name=${this.name||this.label||this.alt}
        alt=${this.alt||this.label||this.name}
        aria-label=${o}
        aria-pressed=${this.ariaPressed||O}
        aria-current=${this.active?"page":O}
        aria-disabled=${this.disabled?"true":"false"}
        ?disabled=${this.disabled}
        tabindex=${i}
      >
        ${e}
      </a>
    `}});var Cl=E({tag:"lc-button",props:{variant:l.string(),primary:l.boolean(),secondary:l.boolean(),danger:l.boolean(),success:l.boolean(),ghost:l.boolean(),outline:l.boolean(),border:l.boolean(),flat:l.boolean(),size:l.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Ml=E({tag:"lc-editable",props:{isEditing:!1,value:l.string(),editingValue:l.string(),onSave:l.function(),size:l.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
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
            `}});var fs=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),Ap=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},El=E({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(Ap)},_keydown(e){let t=this._items(),i=t.findIndex(n=>n===e.target);if(i===-1)return;let o=t[i],s=null;if(e.key==="ArrowDown")s=t[i+1]??null;else if(e.key==="ArrowUp")s=t[i-1]??null;else if(e.key==="Home")s=t[0];else if(e.key==="End")s=t[t.length-1];else if(e.key==="ArrowRight")o._hasChildren()&&!o.expanded?fs(o)?.click():s=t[i+1]??null;else if(e.key==="ArrowLeft")o._hasChildren()&&o.expanded?fs(o)?.click():s=o.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")fs(o)?.click();else return;e.preventDefault(),s&&(o.setAttribute("tabindex","-1"),s.setAttribute("tabindex","0"),s.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var Ip=e=>/[^\x00-\x7F]/.test(e),Al=E({tag:"lc-tree-item",props:{label:"",icon:"",expanded:l.boolean(),active:!1,modified:!1},events:{toggle:l.object(),select:l.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?Ip(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var Qi=(e,t=2)=>String(e).padStart(t,"0"),Ji=(e,t)=>{let i=Math.floor(e/36e5),o=Math.floor(e%36e5/6e4),s=Math.floor(e%6e4/1e3);return`${Qi(i)}:${Qi(o)}:${Qi(s)}${t}${Qi(Math.floor(e%1e3),3)}`},Pl=e=>(e.words||[]).map(t=>t.text).join(" "),Rl=(e,t=0)=>(e||[]).map((i,o)=>`${o+1}
${Ji(t+i.start,",")} --> ${Ji(t+i.end,",")}
${Pl(i)}`).join(`

`)+`
`,jl=(e,t=0)=>`WEBVTT

`+(e||[]).map(i=>`${Ji(t+i.start,".")} --> ${Ji(t+i.end,".")}
${Pl(i)}`).join(`

`)+`
`,Pp=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,Il=(e,t,i,o)=>Number(e)*36e5+Number(t)*6e4+Number(i)*1e3+Number(String(o).padEnd(3,"0")),Ol=e=>{let t=[],i=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let o of i){let s=o.split(`
`).map(c=>c.trim()).filter(Boolean);if(!s.length)continue;/^\d+$/.test(s[0])&&s.shift();let n=s[0]&&Pp.exec(s[0]);if(!n)continue;let r=s.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:Il(n[1],n[2],n[3],n[4]),endMs:Il(n[5],n[6],n[7],n[8]),text:r})}return t.sort((o,s)=>o.startMs-s.startMs)};var Rp=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],jp=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],hs=e=>{let t=Math.floor(e/6e4),i=Math.floor(e%6e4/1e3),o=Math.floor(e%1e3/100);return`${t}:${String(i).padStart(2,"0")}.${o}`},Dl=e=>(e.words||[]).map(t=>t.text).join(" "),zl=E({tag:"studio-captions-panel",style:!0,props:{clip:l.object(),slug:"",playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:l.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&R.setCaptionPages(t.id,e)},_patchPage(e,t){let i=this._pages().map((o,s)=>s===e?{...o,...t}:o);this._patchPages(i)},_patchWord(e,t,i){let o=this._pages()[e];if(!o)return;let s=o.words.map((c,d)=>{if(d!==t)return c;let f={...c,...i};return i.emph===null&&delete f.emph,f}),n=Math.min(...s.map(c=>c.start)),r=Math.max(...s.map(c=>c.end));this._patchPage(e,{words:s,start:Math.min(o.start,n),end:Math.max(o.end,r)})},_seekTo(e){R.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],i=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!i.length)return;let o=i.length===t.words.length?t.words.map((s,n)=>({...s,text:i[n]})):Go(i,t.start,t.end);this._patchPage(e,{words:o})},_splitPage(e,t){let i=this._pages()[e];if(!i||t<=0||t>=i.words.length)return;let o=i.words.slice(0,t),s=i.words.slice(t),n=s[0].start,r=[...this._pages()];r.splice(e,1,{...i,words:o,end:n},{...i,words:s,start:n}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],i=this._localT();if(!t)return;let o=t.words.findIndex(s=>s.start>=i);this._splitPage(e,o)},_mergeWithNext(e){let t=this._pages(),i=t[e],o=t[e+1];if(!i||!o)return;let s={...i,words:[...i.words,...o.words],end:o.end},n=[...t];n.splice(e,2,s),this._patchPages(n)},_deletePage(e){this._patchPages(this._pages().filter((t,i)=>i!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;R.downloadBlob(new Blob([Rl(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;R.downloadBlob(new Blob([jl(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let i=this.clip,o=Ol(await t.text()),s=i?.start||0,n=o.map(r=>({start:r.startMs-s,end:r.endMs-s,text:r.text})).filter(r=>r.end>0).map(r=>{let c=Math.max(0,r.start);return{start:c,end:r.end,words:Go(r.text.split(/\s+/).filter(Boolean),c,r.end)}});if(!n.length)return void ee.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(n),ee.notify({title:"Captions imported",body:`${n.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,i){let o=(s,n)=>this._patchWord(e,i,{[s]:Math.max(0,(t[s]||0)+n)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>o("start",-100)}>−.1</button>
          <span class="cp-we-time">${hs(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>o("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,i,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>o("end",-100)}>−.1</button>
          <span class="cp-we-time">${hs(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>o("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${Rp.map(s=>a`
            <button class="cp-emph-swatch ${t.emph?.color===s?"is-on":""}" style="background:${s}"
              @click=${()=>this._patchWord(e,i,{emph:{...t.emph||{},color:s}})}></button>
          `)}
          ${jp.map(s=>a`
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
          ${t.map((o,s)=>a`
            <div class="cp-row ${s===i?"is-active":""}" data-page-idx=${s}>
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(o.start)}>${hs(e.start+o.start)}</button>
              ${this.editingIdx===s?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${n=>this.draftText=n.target.value}
                  @keydown=${n=>{n.key==="Enter"&&this._commitText(s),n.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(s)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=s,this.draftText=Dl(o),this.expandedIdx=s,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${Dl(o)}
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
    `}});var Op=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},Ll=E({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:l.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=he(),i=!1,o={...this.thumbs};for(let s=0;s<e.length;s++){let n=`${s}:${Op(e[s])}`;if(o[`p${s}`]?.key!==n)try{let r=await lt(e[s],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(o[`p${s}`]={key:n,url:URL.createObjectURL(r)},i=!0)}catch{}}for(let s of Object.keys(o))Number(s.slice(1))>=e.length&&(delete o[s],i=!0);i&&(this.thumbs=o)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let i=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(i<0||i===t)&&this._emit("move",{from:i,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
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
    `}});var gs=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var ve=e=>e.id||e.key||"",Ht=e=>e.defaultValue!==void 0?e.defaultValue:e.default,bs=(e=[])=>{let t={};for(let i of e){let o=ve(i);o&&(t[o]=Ht(i))}return t},zp=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Lp=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),Fl=(e,t)=>{let i=ve(e),o={name:i,label:e.label||gs(i),type:zp(e),required:!!e.required};if(e.placeholder&&(o.placeholder=e.placeholder),e.help&&(o.help=e.help),e.options&&(o.options=Lp(e.options)),Ht(e)!==void 0&&(o.defaultValue=Ht(e)),e.min!==void 0&&(o.min=e.min),e.step!==void 0&&(o.step=e.step),e.media&&(o.accept=e.media),e.type!=="list")return e.max!==void 0&&(o.max=e.max),o;o.itemFields=(e.itemSchema??[]).filter(r=>ve(r)).map(r=>Fl(r,t)),o.addLabel=t.addLabel??"Add",o.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let s=e.dataImporter,n=t.onImportClick;return s!==void 0&&s.length>0&&n!==void 0&&(o.actions=[{label:"Import",icon:"import",title:`Import data from ${s}`,onClick:()=>n(s)}]),o},Zi=(e=[],t={})=>e.filter(i=>ve(i)).map(i=>Fl(i,t));te("media-uri",(e,t,i,o)=>o`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${s=>i(s.detail?.value)}
  ></library-uri-field>
`);var Wt=e=>bs(e),de=(e,t,i,o={})=>a`
  <lc-form
    layout="stacked"
    .fields=${Zi(e,o)}
    .data=${t||{}}
    @field-change=${s=>i(s.detail.name,s.detail.value)}
  ></lc-form>
`;var Vl=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),Nl=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},Bl=(e,t)=>{let i=e?.layers??[],o=null;for(let f of i)f.type==="text"&&!Vl(f)&&(!o||(f.fontSize||0)>(o.fontSize||0))&&(o=f);let s=i.filter(f=>(f.type==="image"||f.type==="gif")&&f.src),r=i.find(f=>f.type==="shape"&&f.shape==="rect"&&Nl(f)>0&&Nl(f)<.013&&f.color&&f.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:o?.text||"Follow for more \u{1F30D}",accent:r,photoUri:s[0]?.src||""};let c={title:o?.text||"",accent:r,photoUri:s[0]?.src||"",photos:s.map(f=>f.src)};if(t!=="item")return c;let d=i.find(f=>f.type==="text"&&Vl(f));return{...c,n:d?Number(d.text):1,detail:""}};var Ye=e=>!!e&&typeof e=="object"&&!Array.isArray(e),vs=e=>Ye(e)&&typeof e.over=="string";var $s=e=>hi(e)?.path.split("||").map(t=>t.trim())??[],ys=e=>Ye(e)?Object.values(e).flatMap(t=>Ue(t)):[],xs=e=>Ye(e)?Object.values(e).flatMap(t=>$s(typeof t=="string"?t:Ye(t)&&typeof t.path=="string"?t.path:"")):[],ql=e=>Array.isArray(e)?e.flatMap(t=>Ye(t)?[...Xe(t.if),...ys(t.set)]:[]):[],Fp=e=>Array.isArray(e)?e.flatMap(t=>Ye(t)?[...typeof t.match=="string"?$s(t.match):[],...Xe(t.if),...ys(t.style),...ys(t.set)]:[]):[],Vp=e=>[...xs(e.bind),...ql(e.when),...e.type==="text"?[...Ue(e.text),...(e.spans??[]).flatMap(t=>Ue(t.text)),...Fp(e.highlight)]:[]];var Ul=e=>{let t=new Set,i=(o,s)=>{for(let n of o.split("||")){let r=n.trim().split(".")[0];!r||r.startsWith("$")||t.add(s?.get(r)??r)}};for(let o of Object.values(e.outputs??{}))for(let s of o.pages??[]){if(Xe(s.showIf).forEach(r=>i(r)),Ye(s.repeat)&&typeof s.repeat.over=="string"&&i(s.repeat.over),xs(s.meta?.bind).forEach(r=>i(r)),ql(s.meta?.when).forEach(r=>i(r)),Ye(s.template)&&!(s.layers??[]).length){let r=s.template;Ue(r.id).forEach(c=>i(c)),typeof r.inputs=="string"?$s(r.inputs).forEach(c=>i(c)):xs(r.inputs).forEach(c=>i(c))}let n=new Map((s.layers??[]).map(r=>[r.id,r]));for(let r of s.layers??[]){let c=vs(r.repeat)?r:r.parentId?n.get(r.parentId):null,d=c&&vs(c.repeat)?c.repeat:null,f=d?new Map([[d.as||"item",d.over.split("||")[0].trim().split(".")[0]]]):void 0;vs(r.repeat)&&r.repeat.over.split("||").forEach(m=>i(m)),Xe(r.showIf).forEach(m=>i(m,f)),Vp(r).forEach(m=>i(m,f))}}return t};var eo=({build:e,delay:t=200})=>ae({props:{previews:l.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:l.number({reactive:!1,defaultValue:0}),_previewKey:l.string({reactive:!1,defaultValue:""}),_previewSeq:l.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let i=await this[e]();if(!i||i.key===this._previewKey)return;let o=++this._previewSeq;this._previewKey=i.key,this.previewsPending=!0;let s={};for(let n of i.items)try{let r=await lt(n.scene,n.options);r&&(s[n.id]=URL.createObjectURL(r))}catch{}if(o!==this._previewSeq){for(let n of Object.values(s))URL.revokeObjectURL(n);return}this.revokePreviews(),this.previews=s,this.previewsPending=!1},revokePreviews(){for(let i of Object.values(this.previews||{}))try{URL.revokeObjectURL(i)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var ws=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),Np=(e,t)=>{let i={...e};for(let o of t)i[o]=(Array.isArray(e[o])?e[o]:[]).map(s=>typeof s=="string"?{uri:s}:s);return i},Hl=(e,t)=>{let i={...e};for(let o of t)i[o]=(Array.isArray(e[o])?e[o]:[]).map(s=>s&&typeof s=="object"?s.uri:s).filter(Boolean);return i},Wl=E({tag:"studio-design-swap-modal",style:!0,mixins:[eo({build:"_previewJob"})],props:{open:!1,slug:"",page:l.object({defaultValue:null}),pageIdx:0,values:l.object({defaultValue:{}}),selectedId:"",kindId:"",entries:l.array({defaultValue:[]}),_docsSeq:l.number({reactive:!1,defaultValue:0}),_docs:l.object({reactive:!1,defaultValue:null}),_loadSeq:l.number({reactive:!1,defaultValue:0})},events:{apply:l.object({idx:l.number(),templateId:l.string(),inputs:l.object()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=N.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,i=this._pageKind(),o=N.templateKind(i),s=await N.templateEntries({kind:i}),n=await Promise.all(s.map(async d=>[d.id,await N.loadTemplate(d.id).catch(()=>null)]));if(e!==this._loadSeq||!o)return;this._docs=new Map(n.filter(([,d])=>d)),this.kindId=i,this.entries=s;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:s[0]?.id||"";let c=i.slice(6);this.values=Np({...Bl(t,c),...t.template?.inputs||{}},ws(o)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?N.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let i=Ul(t);for(let o of e.computed??[])if(i.has(String(o.key))&&Array.isArray(o.from))for(let s of o.from)i.add(String(s));return e.variables.filter(o=>i.has(String(o.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=Hl(this.values,ws(e)),i=hr(e,t),o=[];for(let s of this.entries){let n=this._docs.get(s.id),r=n?ur(n,i,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&o.push({id:s.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:he(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:o}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:Hl(this.values,ws(e))}),this._close())},async _edit(){let e=await N.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await fe(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await ee.confirm(`Reset "${e.name}"?

Your changes to the design go; undo brings them back.`)&&(await N.resetTemplate(e.id),await this._load())},render(){if(!this.open||!this.page)return a``;let e=this.entries.find(t=>t.id===this.selectedId)??null;return a`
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
            ${de(this._fields(),this.values,(t,i)=>this._onChange(t,i))}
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
    `}});var to=e=>ae({connected(){let t=i=>this[e](i);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var Kl=e=>{let t=new Map;for(let i of ar)t.set(i.id,{label:i.label,items:[]});for(let i of pi()){if(i.appliesTo!=="any"&&e&&!i.appliesTo.includes(e))continue;let o=t.get(i.category);o&&o.items.push(i)}return[...t.values()].filter(i=>i.items.length>0)},Yl=E({tag:"studio-filter-strip",mixins:[to("_onKey")],style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":l.object({id:l.string()}),"filter-replace":l.object({id:l.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let i=this._allFilterIds();if(!i.length)return;let o=this._activeFilterId(),s=o?i.indexOf(o):-1,n=e.key==="ArrowRight"?(s+1)%i.length:(s-1+i.length)%i.length;this._pick(i[n])},_allFilterIds(){return Kl(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=Kl(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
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
    `}});var ks=(e,t,i)=>{let o=t??e.default,s=`${Number(o).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${s}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(o)}
        @input=${n=>i(Number(n.target.value))} />
    </label>
  `},Kt=({icon:e,name:t,unknown:i,onRemove:o,body:s})=>i?a`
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
      ${s??O}
    </div>
  `,Gl=E({tag:"studio-filter-stack",style:!0,props:{filters:l.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":l.object({filters:l.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:at(e)}])},_replaceLast(e){let t=[...this.filters||[]],i={id:e,params:at(e)};t.length===0?t.push(i):t[t.length-1]=i,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((i,o)=>o===e?{...i,params:{...i.params||{},...t}}:i))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,i)=>{let o=Vo(t.id);return Kt({icon:o?.icon,name:o?.name,unknown:o?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(i),body:o?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(o.params||[]).map(s=>ks(s,t.params?.[s.key],n=>this._patchParams(i,{[s.key]:n})))}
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
    `}});var Bp=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],Xl=E({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:l.object({family:l.string(),value:l.string()})},async connected(){this.fonts=await kr(),this.value&&Dt(this.value),this._loadBrand(),this.$own(Te($r,()=>this._loadBrand()))},async _loadBrand(){let e=await N.getBrandKit();this.brandFonts=$i(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)Dt(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(i=>i.family.toLowerCase().includes(t))}return e},_pick(e,t){Dt(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){Dt(e)},render(){return a`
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
              ${Bp.map(e=>a`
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
    `}});var _s=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],Ql=E({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:l.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:l.any(),export:l.object({props:{format:l.string(),quality:l.number(),transparent:l.boolean(),scale:l.number()}})},_formatDef(){return _s.find(e=>e.id===this.format)||_s[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,i=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${_s.map(o=>a`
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
    `}});var qp=ne(),Jl=pe([]),Rw=Pn(()=>Ae.value),io=pe(0),Up=ne(),ec=pe([]),tc=ne(),Ss=(e,t)=>{let i=e.peek();return e.subscribe(o=>{o!==i&&(i=o,t(o))})};var Zl=!1;Jn.subscribe(e=>{Zl||e===null||(Zl=!0,Up.emit({newMode:null}))});Ss(Qn.changed,()=>{Jl.value=Jl.peek().slice(),qp.emit({})});Ss(Zn,()=>{io.value=io.peek()+1});Ss(er,()=>{io.value=io.peek()+1});var oo=(e,t,{loading:i,empty:o,error:s,ensure:n=!0}={})=>()=>{n&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return o&&Array.isArray(r)&&r.length===0?o():t(r);let c=e.error.value;return c?s?s(c):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,i?i():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var Hp=320,Ts=new Map,Cs=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),Ms=async(e,t)=>{try{let i=await lt(e,{format:"webp",quality:.82,scale:Hp/e.meta.width,t});return i?URL.createObjectURL(i):""}catch{return""}},Es=async(e,t)=>{if(Ts.has(e))return Ts.get(e);let i=await t();return Ts.set(e,i),i},ic=e=>Es(`fx:${e}`,()=>{let t=Cs();return t.effects=[{id:e,params:cr(e)}],Ms(t,0)}),oc=e=>Es(`flt:${e}`,()=>{let t=Cs();return t.filters=[{id:e,params:at(e)}],Ms(t,0)}),sc=e=>Es(`an:${e}`,()=>{let t=Cs(),i=rr(e)||{},o=i.duration||400,s=t.layers.find(n=>n.id==="txt");return s&&(s.animations=[{presetId:e,range:"in",params:i}]),Ms(t,Math.round(o*.45))});var Wp=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],Kp=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return Wp.some(i=>t===i||t.endsWith(`.${i}`))}catch{return!1}},xt=e=>/^https?:\/\//i.test(String(e||"").trim()),nc=e=>{let t=String(e||"").trim();return t?xt(t)?{kind:Kp(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var $t=e=>{let t=Array.isArray(e)?e:[e];return ae({props:{_thumbObserver:l.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(i=>{for(let o of i){if(!o.isIntersecting)continue;let s=o.target,n=t.find(r=>s.matches(r.selector));n&&this[n.load](s.dataset[n.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let i of t)for(let o of this.querySelectorAll(i.selector))this._thumbObserver.observe(o)}}})},rc=e=>ae({connected(){let t=new IntersectionObserver(i=>{i.some(o=>o.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var Yp={"project.json":"clapperboard"},Gp={json:"braces",md:"file-text"},Xp=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return Yp[e]||Gp[t]||ki(zt(t))},As=ir,ac=e=>e.replace(As,"").replace(/\/+$/,""),Yt=e=>fe(nt(ac(e))),Qp=e=>{if(e.endsWith("/project.json"))return Yt(e.replace(/project\.json$/,""))},Jp=e=>e.replace(/\/+$/,"").split("/").pop()||"",Is=(e,t)=>{let i=t.tree[e];if(!i)return"";let o=Jp(e),s=!!t.expanded[e];if(i.type==="file")return a`
      <lc-tree-item label=${o} icon=${Xp(o)}
        @click=${d=>{d.stopPropagation(),Qp(e)}}>
      </lc-tree-item>
    `;let n=i.project,r=n&&n.name||o,c=n?n.kind==="image"?"image":"clapperboard":s?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${c} ?expanded=${s}
      @click=${d=>{d.stopPropagation(),t.on.toggle(e)}}>
      ${n?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${d=>{d.stopPropagation(),Yt(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${s?(i.children||[]).map(d=>Is(d,t)):""}
    </lc-tree-item>
  `},Zp=(e,t)=>{let i=t.tree[e],o=i?.project;if(!o)return"";let s=o.kind==="image"?"image":o.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>Yt(e)}>
        <lc-icon name=${s} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${o.name||ac(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${n=>t.on.showProjectMenu(n,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(i.children||[]).map(n=>Is(n,t))}</lc-tree>
      </div>
    `:""}
  `},em=e=>{let i=(e.tree[As]?.children||[]).filter(n=>!n.replace(As,"").split("/")[0].startsWith("_"));if(!i.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let o=i.filter(n=>e.tree[n]?.project),s=i.filter(n=>!e.tree[n]?.project);return a`
    <div class="px-1 py-1">
      ${o.map(n=>Zp(n,e))}
      ${s.length?a`<lc-tree>${s.map(n=>Is(n,e))}</lc-tree>`:""}
    </div>
  `},lc=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${oo(e.projects,()=>em(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var Ps=null,tm=()=>{if(Ps?.isConnected)return Ps;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),Ps=e,e},ze=(e,{items:t,target:i,point:o,anchor:s,position:n="bottom-left"})=>{let r=o??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),c=tm(),d=s??(e?.currentTarget instanceof Element?e.currentTarget:null);d?c.openFor(d,{items:t,target:i,position:n}):c.openAt(r.x,r.y,{items:t,target:i})};var cc={renders:"render",needs:"project"},im=e=>cc[e]?{source:cc[e]}:{kind:e},om=async e=>{if(!e)return{items:[],thumbs:{}};let t=await yr();return{items:t,thumbs:await Mr(t)}},sm=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:ki(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),dc=E({tag:"studio-insert-browser",style:!0,mixins:[$t({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:l.string({defaultValue:"insert",sync:"local"}),insertTab:l.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:l.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:l.array({defaultValue:[],sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:l.array({defaultValue:[]}),thumbs:l.object({defaultValue:{}}),itemThumbs:l.object({defaultValue:{}}),tree:l.object({defaultValue:{}}),expanded:l.object({defaultValue:{}}),projectCount:0,_media:l.object({reactive:!1,defaultValue:null}),_projects:l.object({reactive:!1,defaultValue:null})},async connected(){this._media=qo(()=>om(he()),{name:"studio:insert-media",invalidateOn:tc}),this._projects=qo(()=>{let e=he();return e?or({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),ec.subscribe(()=>this._media.invalidate()),Te(vi,()=>{this._media.invalidate(),this._projects.invalidate()}),Te(xi,()=>this._media.invalidate()),wr.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return Fr(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return Cr(this.library,im(t)).filter(i=>!i.disabled&&i.uri&&(this.insertTab!=="media"||i.kind!=="audio")).map(sm)},_selectionItems(){let e=this._category();return e==="filters"?pi().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?mi.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?ui(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),i=Vr(e,{kind:this._kind(),snippets:fr()});return e==="media"||e==="audio"?Ci([...Ti(i,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?Ci([...Ti(i,t),...this._selectionItems()],this.query):Ci(Ti(i,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,i]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],o="";try{if(t==="snippet"){let s=Qe(i);s&&s.build&&(o=await N.snippetPreview(s,Wt(s.inputs||[])))}else if(t==="filter")o=await oc(i);else if(t==="effect")o=await ic(i);else if(t==="preset")o=await sc(i);else return}catch{o=""}this.itemThumbs={...this.itemThumbs,[e]:o}},async _onSearchKey(e){if(e.key!=="Enter"||!xt(this.query)||this.importing)return;let t=nc(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let i=await N.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});ee.notify({title:"Added to the library",body:i.name,kind:"success"}),this.query=""}catch(i){ee.notify({title:"Import failed",body:i instanceof Error?i.message:String(i),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||Tr(e.dataTransfer,t.asset)},_onContextMenu(e,t){let i=[{label:"Insert",icon:"plus",action:()=>R.insertItem(t)}];if(t.kind==="asset"&&t.asset&&i.push({label:"Remove from library",icon:"trash-2",action:()=>{vr(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let o=t.snippetId;i.push({label:"Delete snippet",icon:"trash-2",action:()=>mr(o)})}e.preventDefault(),ze(null,{items:i,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${i=>this._onDragStart(i,e)}
        @select=${()=>R.insertItem(e)}
        @contextmenu=${i=>this._onContextMenu(i,e)}></lc-tile>
    `},_renderInsert(){let e=R,t=this._kind(),i=this._category(),o=xt(this.query)?[]:this._items(),s=this.recentInserts.map(r=>o.find(c=>c.id===r)).filter(r=>!!r).slice(0,4),n=this.insertTab==="effects"&&i!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":xt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${zr.map(r=>a`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${Lr(this.insertTab,t).map(r=>a`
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
          ${this.insertTab==="media"||this.insertTab==="audio"?oo(this._media,()=>this._renderGrid(o),{loading:()=>a`<div class="ib-hint">Loading…</div>`}):this._renderGrid(o)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:xt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return lc({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>fe("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),ze(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>Yt(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var uc=({event:e,stripCol:t,rowsEl:i,msPerPx:o=Mi})=>{if(!t||!i||!e)return null;let s=t.getBoundingClientRect(),n=i.getBoundingClientRect(),r=Math.max(0,e.clientX-s.left),c=Math.max(0,e.clientY-n.top),d=Math.max(0,Ei(r*o)),f=Math.max(0,Math.floor(c/Ze));return{ms:d,displayIdx:f}},so=(e,t)=>{let i=new Set;if(!e)return i;if(i.add(e),(t||[]).find(s=>s.id===e)?.type==="group")for(let s of t)s.parentId===e&&i.add(s.id);return i},Gt=({rows:e,displayIdx:t,allLayers:i,sourceSet:o})=>{let s=(i||[]).filter(r=>!o.has(r.id)),n=null;for(let r=t;r<(e||[]).length;r++){let c=e[r];if(c.depth===0&&!o.has(c.layer.id)){n=c.layer;break}}return n?s.findIndex(r=>r.id===n.id)+1:0},pc=({rows:e,displayIdx:t,allLayers:i})=>Gt({rows:e,displayIdx:t,allLayers:i,sourceSet:new Set});var nm={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},mc=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${i=>i.stopPropagation()}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,rm=(e,t)=>{let{selectedClipIds:i,renamingId:o,timeline:s,dragPrefix:n,on:r}=t,c=i?.includes(e.id),d=!!e.hidden,f=(s?.layers||[]).filter($=>$.parentId===e.id).length,m=e.name||"Group",y=o===e.id,g=!!e.locked;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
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
        ${y?mc(e,r):a`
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
  `},am=(e,t,i)=>{let{selectedClipIds:o,renamingId:s,dragPrefix:n,on:r}=i,c=o?.includes(e.id),d=e.hidden,f=nm[e.type]||"circle",m=le[e.type],y=qe(e),g=$e(i.timeline.layers||[],e),$=`${m?.label||e.type}${d?" \xB7 hidden":""}${g?" \xB7 locked":""}`,I=s===e.id;return a`
    <lc-draggable dragged-id="${n}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${c?"is-selected":""} ${d?"is-off":""} ${g?"is-locked":""}"
        title=${$}
        style=${t?`padding-left:${t*16}px;`:""}
        @click=${M=>r.rowClick(M,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show":"Hide"}
          @click=${M=>r.toggleVisibility(M,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock":"Lock"}
          @click=${M=>r.toggleLock(M,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${f} size="12" class="lp-type"></lc-icon>
        ${I?mc(e,r):a`
          <span class="lp-name"
            @dblclick=${M=>{M.stopPropagation(),r.startRename(e)}}>${y}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${M=>r.openMenu(M,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},fc=(e,t)=>e.isGroup?rm(e.layer,t):am(e.layer,e.depth,t);var lm=new Map;var wt=(e,t)=>{let i=lm.get(e);if(i!==void 0)return i.run(t)};var Rs=(e,t)=>{R.selectClip(e.id,"set"),setTimeout(()=>wt(t),0)},cm=(e,{onRename:t}={})=>{let i=R;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>i.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>i.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>i.deleteGroupCascade(e.id)}];let o=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>i.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>i.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>i.splitLayers([e.id])}];return e.parentId&&o.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>i.removeFromGroup(e.id)}),o.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>i.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>i.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>i.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>i.layerBack(e.id)}),e.type==="image"&&o.push({label:"Replace image",icon:"image",group:"4",action:()=>Rs(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>Rs(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>Rs(e,"studio.image.erase")}),o.push({label:"Delete",icon:"trash-2",group:"9",action:()=>i.deleteClip(e.id)}),o},et=(e,t,i)=>{ze(null,{items:cm(e,i),target:e,point:t})};var js="studio-layer:",hc=E({tag:"studio-layer-panel",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),renamingId:""},_displayRows(){return di(this.timeline?.layers||[])},_toggleGroupCollapse(e){R.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),R.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let i=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";R.selectClip(t.id,i)},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();et(t,{x:i.left,y:i.bottom+4},{onRename:o=>this._startRename(o)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&R.updateClip(e.id,{name:i||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:js,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=R;if(!e?.draggedId?.startsWith?.(js))return;let i=e.draggedId.slice(js.length),o=this.timeline?.layers||[];if(!o.find(r=>r.id===i))return;let s=so(i,o),n=Gt({rows:this._displayRows(),displayIdx:e.index??0,allLayers:o,sourceSet:s});s.size>1?t.moveLayers([...s],n):t.moveLayer(i,n)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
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
            ${e.map(i=>fc(i,t))}
          </lc-droparea>
        `}
      </div>
    `}});var dm=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],gc=(e,t="en",i=Date.now())=>{let o=Date.parse(e||"");if(Number.isNaN(o))return"";let s=o-i;try{let n=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[r,c]of dm)if(Math.abs(s)>=c)return n.format(Math.round(s/c),r);return n.format(0,"second")}catch{return""}};var um=30*864e5,pm=9,mm=[{value:"",label:"All"},{value:"video",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],fm={video:"clapperboard",image:"image",carousel:"layers",story:"smartphone"},hm={video:"Reel",image:"Image",carousel:"Carousel",story:"Story"},bc=e=>Ae.value.includes(e),Os=e=>{let t=e.kind||"video",i=Number(e.width)||0,o=Number(e.height)||0;return t==="image"&&i&&o/i>1.7?"story":t},gm=()=>document.documentElement.lang||navigator.language||"en",vc=E({tag:"studio-projects-view",style:!0,mixins:[$t([{selector:"[data-cover]",key:"cover",load:"_ensureCover"},{selector:"[data-template]",key:"template",load:"_ensureTemplateThumb"}])],props:{uri:l.string(),projects:l.array({defaultValue:[]}),rendered:l.object({attribute:!1,defaultValue:{}}),covers:l.object({attribute:!1,defaultValue:{}}),templates:l.array({defaultValue:[]}),templateTotal:0,templateThumbs:l.object({attribute:!1,defaultValue:{}}),kind:"",kinds:l.array({defaultValue:[]}),show:"progress",loaded:!1,unavailable:""},async connected(){let e=await dt();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}let t=()=>(this.covers={},this._loadProjects());return this.$own([Te(vi,t),Te(xi,t),Te(yi,()=>this._loadTemplates())]),Promise.all([this._loadProjects(),this._loadTemplates()])},async _loadProjects(){let e=Array.isArray(this.kinds)&&this.kinds.length?this.kinds:void 0,t=await N.listProjects({kinds:e}).catch(()=>[]),i=await Promise.all(t.map(o=>N.listRenders(o.slug).then(s=>s.length).catch(()=>0)));this.rendered=Object.fromEntries(t.map((o,s)=>[o.slug,i[s]])),this.projects=t,this.loaded=!0},async _loadTemplates(){let t=(await N.templateEntries().catch(()=>[])).filter(i=>N.templateKind(i.kind)?.creates);this.templateTotal=t.length,this.templates=t.slice(0,4)},async _ensureCover(e){if(!e||this.covers[e]!==void 0)return;let t=this.projects.find(o=>o.slug===e);if(!t)return;this.covers={...this.covers,[e]:""};let i=await N.projectCover(t);this.covers={...this.covers,[e]:i||""}},async _ensureTemplateThumb(e){if(!e||this.templateThumbs[e]!==void 0)return;this.templateThumbs={...this.templateThumbs,[e]:""};let t=await N.templatePreview(e,{width:160}).catch(()=>null);this.templateThumbs={...this.templateThumbs,[e]:t||""}},_fromIdea(){if(bc("planning"))return fe("planning://ideas");wt("studio.newMedia",{kind:this.kind==="story"?"image":this.kind})},async _use(e){let t=N.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);await N.createFromTemplate({templateId:e.id,name:e.name,inputs:gi(t,{}),open:!0})}},_status(e){return this.rendered[e.slug]?{label:"Rendered",variant:"success"}:e.updatedAt&&e.updatedAt!==e.createdAt?{label:"Editing",variant:"warning"}:{label:"Draft",variant:"default"}},_kindLine(e){let t=Os(e),i=[hm[t]||t];t==="video"&&e.durationMs&&i.push(`${Math.round(Number(e.durationMs)/1e3)}s`);let o=e.updatedAt?gc(e.updatedAt,gm()):"";return o&&i.push(o),i.join(", ")},_visible(){let e=this.kind?this.projects.filter(o=>Os(o)===this.kind):this.projects;if(this.show==="all")return e;let t=Date.now()-um,i=e.filter(o=>(Date.parse(o.updatedAt||"")||0)>=t);return(i.length?i:e).slice(0,pm)},_renderProject(e){let t=this._status(e),i=this.covers[e.slug],o=()=>fe(nt(e.slug));return a`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${i||""} alt=${e.name}
        data-cover=${e.slug} data-project=${e.slug}
        @click=${o} @keydown=${s=>{s.key==="Enter"&&o()}}>
        <lc-badge slot="top" soft dot size="sm" variant=${t.variant}>${t.label}</lc-badge>
        ${i?"":a`<lc-icon slot="bottom" class="pv-kind-icon" name=${fm[Os(e)]||"clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${e.name}</span>
        <span class="pv-meta">${this._kindLine(e)}</span>
      </lc-media-card>
    `},_renderGrid(){let e=this._visible();return a`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{value:"progress",label:"In progress"},{value:"all",label:`All ${this.projects.length} projects`}]} value=${this.show}
            @change=${t=>{this.show=t.detail.value}}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${mm} value=${this.kind}
            @change=${t=>{this.kind=t.detail.value}}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${e.map(t=>this._renderProject(t))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${()=>this._fromIdea()} @keydown=${t=>{t.key==="Enter"&&this._fromIdea()}}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${bc("planning")?"Turn a scripted idea into a project.":"Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded&&!e.length?a`<p class="pv-none">No projects of this kind yet.</p>`:""}
      </section>
    `},_renderTemplates(){return this.templates.length?a`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${()=>fe("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
        ${this.templates.map(e=>{let t=N.templateKind(e.kind),i=this.templateThumbs[e.id];return a`
            <lc-list-row flat class="pv-template" data-template-row=${e.id} label=${e.name} hint=${e.description||t?.description||""}
              @select=${()=>this._use(e)}>
              <lc-tile slot="leading" size="sm" aspect="4/5" data-template=${e.id} src=${i||""} icon=${i?"":t?.icon||"layout-template"}></lc-tile>
              <lc-button slot="trailing" size="sm" @click=${o=>{o.stopPropagation(),this._use(e)}}>Use</lc-button>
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
    `}});var bm=e=>typeof e=="string"&&e.startsWith("token:color."),vm=e=>typeof e=="string"&&e.startsWith("token:font."),ym=e=>String(e).replace(/^token:color\./,"").split("|")[0],xm=e=>String(e).replace(/^token:font\./,"").split("|")[0],Ds=e=>e.brandKit??null,$m=[300,400,500,600,700,800],wm=(e,t,i)=>{let o=e.brandColors||[];return o.length?i`
    <div class="brand-swatches">
      ${o.map(s=>i`
        <button class="brand-swatch" title=${`${s.name||s.value}${s.role?` (${s.role}, brand-linked)`:""}`}
          style="background:${s.value}"
          @click=${()=>t(s.role?`token:color.${s.role}|${s.value}`:s.value)}></button>
      `)}
    </div>
  `:""},yc=(e,t,i)=>i`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;te("clip-color",(e,t,i,o)=>{let s=bm(t),n=s?wi(t,Ds(e))||"#000000":t||"#000000";return o`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${n} @input=${r=>i(r.target.value)} />
      ${s?yc(ym(t),()=>i(n),o):o`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>i(r.target.value)} />`}
    </div>
    ${wm(e,i,o)}
  `});te("clip-gradient",(e,t,i,o)=>{let s=t||{};return o`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${s.from||"#000000"}
        @input=${n=>i({...s,from:n.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${s.to||"#000000"}
        @input=${n=>i({...s,to:n.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(s.angle??180)}
        @input=${n=>i({...s,angle:Number(n.target.value)})} />
    </div>
  `});te("clip-pan",(e,t,i,o)=>{let s=t||{scale:1,x:0,y:0};return o`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(s.scale??1)}
        @input=${n=>i({...s,scale:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(s.x??0)}
        @input=${n=>i({...s,x:Number(n.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(s.y??0)}
        @input=${n=>i({...s,y:Number(n.target.value)})} />
    </div>
  `});te("clip-font",(e,t,i,o)=>{let s=vm(t),n=s?wi(t,Ds(e))||"":t||"";return o`
    ${s?o`<div class="mb-1">${yc(xm(t),()=>i(n),o)}</div>`:""}
    <studio-font-picker .value=${n}
      @pick=${r=>i(r.detail.value??r.detail.family)}></studio-font-picker>
  `});te("clip-weight",(e,t,i,o)=>{let s=wi(e.fontFamily,Ds(e)),n=(s?_r(s)?.variants:null)||$m,r=Number(t)||400;return o`
    <div class="weight-row">
      ${n.map(c=>o`
        <button class="weight-chip ${r===c?"is-active":""}"
          @click=${()=>i(c)}>${c}</button>
      `)}
    </div>
  `});te("clip-icon",(e,t,i,o)=>o`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${s=>i(s.target.value)} />
  </div>
`);te("clip-markup",(e,t,i,o)=>{let s=e.spans,n=Array.isArray(s)&&s.length>0&&!Ai(s),r=!n&&Ai(s)?Hr(s):t??"";return o`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${n}
      @input=${c=>i(c.target.value)}></textarea>
    ${n?o`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!n&&Ai(s)?o`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});te("clip-file",(e,t,i,o)=>{let s=typeof t=="string"?t:"",{thumbUrl:n,onUpload:r,onReplace:c,onRemoveBg:d,onErase:f}=e,m=(e.accept||"image/*").includes("image");return o`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${n?`background-image:url(${n});`:""}>
        ${n?"":o`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${s}
          @input=${y=>i(y.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${e.accept||"image/*"}
              @change=${y=>{let g=y.target.files?.[0];g&&r(g),y.target.value=""}} />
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
  `});var xc=new Set(["box.x","box.y","rotation","opacity"]),km=new Set(["color","gradient","pan","font","weight","icon"]),_m=(e,t)=>{let i={name:e.key,label:e.label,type:"text"};return e.help&&(i.help=e.help),e.options&&(i.options=e.options),e.min!=null&&(i.min=e.min),e.max!=null&&(i.max=e.max),e.step!=null&&(i.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...i,cmsType:"clip-markup"}:{...i,type:"textarea",rows:3}:e.type==="boolean"?{...i,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...i,cmsType:"clip-file",accept:e.accept||"image/*"}:km.has(e.type)?{...i,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...i,type:e.type}:i},no=(e,t)=>e.filter(i=>!xc.has(i.key)).map(i=>_m(i,t)),ro=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,$c=(e,t)=>{if(!e.length)return[];let[i,...o]=e.map(s=>t(s));return i.filter(s=>!xc.has(s.key)&&s.type!=="file"&&o.every(n=>n.some(r=>r.key===s.key&&r.type===s.type)))},wc=(e,t)=>{let i={};for(let o of t){let s=e.map(n=>n[o.key]);s.every(n=>n===s[0])&&(i[o.key]=s[0])}return i};var Sm=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],Tm=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],kc=({clip:e,on:t})=>{let i=R;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${o=>i.updateClip(e.id,{filters:o.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},_c=({clip:e,layers:t,on:i})=>{let o=R;if(e.type==="audio"||e.type==="color-bg")return"";let s=e.effects||[],n=e.blend||"normal",r=e.mask||null,c=(t||[]).filter(d=>d.id&&d.id!==e.id&&d.type!=="group"&&d.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${d=>o.updateClip(e.id,{blend:d.target.value})}>
            ${Sm.map(d=>a`<option value=${d.value} ?selected=${d.value===n}>${d.label}</option>`)}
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
                ${Tm.map(d=>a`<option value=${d.value} ?selected=${(r.type||"alpha")===d.value}>${d.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${d=>o.updateClip(e.id,{mask:{...r,invert:d.target.checked}})} /> Invert
              </label>
            </div>`:O}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${s.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${s.map((d,f)=>{let m=lr(d.id);return Kt({icon:m?.icon||"sparkles",name:m?.label,unknown:m?"":`Unknown effect: ${d.id}`,onRemove:()=>o.removeFromClipList(e.id,"effects",f),body:m?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(m.params||[]).map(y=>ks(y,d.params?.[y.key],g=>o.patchClipListParams(e.id,"effects",f,{[y.key]:g})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>i.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${mi.map(d=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${d.label} @click=${()=>o.addEffect(e.id,d.id)}>
                <lc-icon name=${d.icon||"sparkles"} size="11"></lc-icon> ${d.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var Cm=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],Mm=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],Sc=({clip:e})=>{let t=R;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.keyframes||[],o=new Set(i.map(n=>n.prop)),s=Yo.filter(n=>!o.has(n.value)&&(n.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${i.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:O}
        ${i.map((n,r)=>{let c=Yo.find(d=>d.value===n.prop);return a`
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
                      ${Mm.map(m=>a`<option value=${m} ?selected=${(d.easing||"linear")===m}>${m}</option>`)}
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
          </div>`:O}
      </div>
    `},Tc=({clip:e,addAnimOpen:t,on:i})=>{let o=R;if(e.type==="audio")return"";let s=e.animations||[];return a`
      <div class="anim-section">

        ${s.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${s.map((n,r)=>{let c=nr(n.presetId),d=n.params?.duration??c?.defaultParams.duration??400;return Kt({icon:c?.icon,name:c?.label,unknown:c?"":`Unknown preset: ${n.presetId}`,onRemove:()=>o.removeFromClipList(e.id,"animations",r),body:c?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${n.range||"in"}
                        @change=${f=>o.patchClipListItem(e.id,"animations",r,{range:f.target.value})}>
                        ${Cm.map(f=>a`<option value=${f.value}>${f.label}</option>`)}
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
              ${["in","out","ambient"].map(n=>{let r=ui(e.type,n);return r.length?a`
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
    `};var zs=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),Em=new Set(["shape","gif","lottie","scene"]),Am=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],Cc=({clip:e})=>{let t=R;if(!zs.has(e.type))return"";let i=e.box||{},o=i.x??.5,s=i.y??.5,n=e.rotation||0,r=e.opacity!=null?e.opacity:1,c=Em.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${Am.map(d=>a`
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
    `};var Im=()=>R.takePendingTextFocus(),Pm=e=>$i(e).colors.filter(t=>t.value),Rm={effects:"effects",filters:"filters",presets:"animations"},Mc=e=>xr.items.value.find(t=>t.id===e)??null,jm=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),Ec=E({tag:"studio-props-editor",style:!0,props:{clip:l.object(),fields:l.array({defaultValue:[]}),slug:"",thumbs:l.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:l.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=Im();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(s=>s.type==="file");if(t.length===0)return;let i={...this.thumbs},o=!1;for(let s of t){let n=this.clip[s.key],r=`${s.key}:${n}`;if(!n||i[r])continue;let c=await Sr(jt(this.slug,n));c&&(i[r]=c,o=!0)}o&&(this.thumbs=i)},async _onUpload(e,t){if(!t||!this.slug)return;let i=await br(t);R.updateClip(this.clip.id,{[e]:i})},async _runGenerate(e,t,i){if(!i||!this.slug)return;let o=await e.run(jm(jt(this.slug,i)));typeof o=="string"&&o&&R.updateClip(this.clip.id,{[t]:o})},_formFields(){let e=this.clip,t=s=>Ae.value.includes(s),i=Mc("bg-removal"),o=Mc("inpaint");return no(this.fields||[],e).map(s=>s.cmsType==="clip-file"?{...s,thumbUrl:this.thumbs[`${s.name}:${this.clip?.[s.name]}`],onUpload:n=>this._onUpload(s.name,n),...t("library")?{onReplace:()=>wt("studio.image.replace")}:{},...i?{onRemoveBg:n=>this._runGenerate(i,s.name,n)}:{},...o?{onErase:n=>this._runGenerate(o,s.name,n)}:{}}:s.cmsType==="clip-markup"?{...s,spans:e?.type==="text"?e.spans:null}:s.cmsType?.startsWith("clip-")?{...s,brandKit:this.brandKit,brandColors:Pm(this.brandKit),fontFamily:this.clip?.fontFamily}:s)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:i=>R.openInsertBrowser("effects",Rm[i]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${Cc(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${kc(e)}${_c(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${Tc(e)}${Sc(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${i=>R.setClipField(this.clip.id,i.detail.name,ro(t.find(o=>o.name===i.detail.name),i.detail.value))}>
        </lc-form>
      </div>
    `}});var Ac=E({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:l.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:l.object({id:l.string()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(i=>i.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await pr({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");ee.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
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
    `:a``}});var Om=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],Dm=()=>{if(typeof MediaRecorder>"u")return null;for(let e of Om)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},zm=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ic=E({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:l.array({reactive:!1,defaultValue:[]}),_startAt:l.number({reactive:!1,defaultValue:0}),_tick:l.number({reactive:!1,defaultValue:0}),_recorder:l.object({reactive:!1,defaultValue:null}),_stream:l.object({reactive:!1,defaultValue:null}),_mime:l.string({reactive:!1,defaultValue:""}),_ext:l.string({reactive:!1,defaultValue:""})},events:{close:l.any(),recorded:l.object({blob:l.any(),durationMs:l.number(),ext:l.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=Dm();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(s){s instanceof Error&&s.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${s instanceof Error?s.message:s}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let i=this._previewEl();i&&(i.srcObject=t,i.muted=!0,await i.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let o=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);o.ondataavailable=s=>{s.data?.size&&this._chunks.push(s.data)},o.onstop=()=>this._onStopped(),o.start(250),this._recorder=o,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(i=>i.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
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
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${zm(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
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
    `:a``}});var Lm=150,Pc=E({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:l.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:l.number({reactive:!1,defaultValue:0})},events:{insert:l.object({snippetId:l.string(),inputs:l.any()}),close:l.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=Qe(this.snippetId);this.values=Wt(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=Qe(this.snippetId);this.values=Wt(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),Lm)},async _renderPreview(){let e=Qe(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await N.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=Qe(this.snippetId);return e?a`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?a`<div class="sf-desc">${e.description}</div>`:""}
            ${de(e.inputs||[],this.values,(t,i)=>this._onChange(t,i))}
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
    `:a``}});var Rc=E({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:l.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:l.array({defaultValue:[]}),_warnings:l.array({defaultValue:[]}),_pending:!1,_seq:l.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},i=await N.loadTemplate(this.templateId).catch(()=>null),o=i?N.templateKind(i.manifest.kind):null,s=o?await N.fillTemplate({templateId:this.templateId,inputs:gr(o,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let n=s?.outputs[this.output]?.pages??[];this._warnings=s?.warnings??[];let r=await Promise.all(n.map((c,d)=>N.templatePreview(this.templateId,{output:this.output,page:d,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,i)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${i+1}`} title=${`Page ${i+1}`}>`:a`<div class="tfs-page tfs-empty">${i+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var ao=({id:e,icon:t,title:i,badge:o=null,actions:s="",collapsed:n,onToggle:r,onClose:c=null,body:d})=>a`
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
`,jc=({context:e="",items:t})=>a`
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
`;var Oc=(e,{timeline:t})=>{let i=R,o=(t?.layers||[]).filter(s=>s.parentId===e.id).length;return a`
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
  `},Dc=(e,{clip:t,slug:i,timeline:o})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${i}></studio-captions-panel>`;let s=t?.type?le[t.type]:null,n=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${s?.fields||[]} .layers=${o?.layers||[]} .slug=${i} section=${n}></studio-props-editor>`};var Fm=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,Vm=({w:e,h:t})=>{let i=e>=t?34:Math.round(34*e/t),o=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${i}px;height:${o}px;"></div>`},zc=({project:e,meta:t,timeline:i})=>{let o=R;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let s=e?.kind||"video",n=s==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let c=String(r.detail.value||"").trim();c&&c!==e?.name&&o.renameProject(c)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${Ir(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>o.patchMeta({width:r.w,height:r.h})}>
          ${Vm(r)}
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
          ${e?.coverMs!=null?`at ${Fm(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>o.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${s==="carousel"?a`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${jr(i)?a`
          <lc-button border size="xs" @click=${()=>o.togglePlay()}>
            <lc-icon name=${o.playing?"pause":"play"} size="12"></lc-icon> ${o.playing?"Pause":"Play"}
          </lc-button>
          ${Or(i)?"":a`<lc-button border size="xs" @click=${()=>o.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:Dr(i)?a`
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
  `},Lc=({project:e})=>{let t=R,i=Ar(e?.objective),o=t.objectiveChecklist();return a`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!i} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${Er.map(s=>a`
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
  `},Fc=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>R.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,Vc=({caption:e,perSlideCaptions:t,slideCaptions:i,activePage:o,pageCount:s})=>{let n=R,r=t?i[o]||"":e;return a`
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
  `};var Nm=["opacity","box.x","box.y","rotation"],Bm=["$n","$page","$pages","$rest","$total"],Fs=e=>e.label||ve(e),lo=e=>e.variables.filter(t=>t.type==="list"),Vs=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",Ns=e=>{let t=String(e??"").split("&").map(i=>i.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},qm=e=>navigator.clipboard?.writeText(e).catch(()=>{}),Ls=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>qm(`{${e}}`)}>{${e}}</lc-tag>`,Um=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>Ls(ve(t)))}
    ${Bm.map(Ls)}
  </div>
  ${lo(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${ve(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(i=>Ls(ve(i)))}</div>
    </div>
  `)}
`,Nc=(e,{template:t,timeline:i})=>{let o=t?N.templateKind(t.kind):null;if(!o)return[];let s=No(o),r=((e.parentId?i?.layers.find(m=>m.id===e.parentId):null)??e).repeat,c=r?.over?{as:r.as||"item",list:s.get(r.over.split(".")[0])??null}:null,d=Object.values(e.bind??{}).flatMap(m=>hi(typeof m=="string"?m:m.path??"")?.path.split("||").map(y=>y.trim())??[]),f=e.type==="text"?[...Ue(e.text),...(e.spans??[]).flatMap(m=>Ue(m.text))]:[];return[...new Set([...Xe(e.showIf),...d,...f])].filter(m=>!Bo(s,m,c))},Bc=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",qc=({template:e})=>{if(!e)return"";let t=R,i=lo(e),o=e.outputs.find(s=>s.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${o?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${s=>t.setTemplatePreview(s.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${i.length?de(i.map(s=>({key:ve(s),label:`${Fs(s)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(s,n)=>t.setTemplateLength(s,Number(n))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${Um(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},Uc=({template:e,timeline:t})=>{if(!e||!t)return"";let i=R,o=t,s={over:o.repeat?.over??"",per:o.repeat?.per??1,balance:o.repeat?.balance!==!1,showIf:Vs(o.showIf)},n=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...lo(e).map(r=>({label:Fs(r),value:ve(r)}))]},...s.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return de(n,s,(r,c)=>{if(r==="showIf")return i.patchPageTemplate({showIf:Ns(c)});let d={...s,[r]:c};i.patchPageTemplate({repeat:d.over?{over:d.over,per:Math.max(1,Math.floor(Number(d.per)||1)),balance:!!d.balance}:null})})},Hm=e=>{let t=le[e.type]?.fields??[];return[...t.map(o=>o.key),...Nm].filter((o,s,n)=>n.indexOf(o)===s&&o!=="start"&&o!=="duration").map(o=>({label:t.find(s=>s.key===o)?.label??o,value:o}))},Hc=e=>{let{clip:t}=e;if(!e.template||!t)return"";let i=R,o=t.bind??{},s=Object.entries(o).map(([r,c])=>({prop:r,from:typeof c=="string"?c:c.path??""})),n=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:Hm(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${de(n,{showIf:Vs(t.showIf),bind:s},(r,c)=>{if(r==="showIf")return i.updateClip(t.id,{showIf:Ns(c)??void 0});let d=Object.fromEntries((c??[]).filter(f=>f.prop&&f.from).map(f=>{let m=o[f.prop];return[f.prop,m&&typeof m=="object"?{...m,path:f.from}:f.from]}));i.updateClip(t.id,{bind:Object.keys(d).length?d:void 0})},{addLabel:"Add a bind"})}
    ${Bc(Nc(t,e))}
  `},Wc=(e,t)=>{if(!t.template)return"";let i=R,o=e.repeat,s=o?.place?.step??{},n={over:o?.over??"",as:o?.as??"",max:o?.max??"",columns:o?.place?.columns??"",stepX:s.x??0,stepY:s.y??0,showIf:Vs(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...lo(t.template).map(c=>({label:Fs(c),value:ve(c)}))]},...n.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${de(r,n,async(c,d)=>{if(c==="showIf")return i.updateClip(e.id,{showIf:Ns(d)??void 0});if(c==="keep")return i.updateClip(e.id,{keep:d?!0:void 0});let f={...n,[c]:d},m=g=>g===""||g==null?void 0:Math.max(0,Math.floor(Number(g)||0)),y=f.over?{over:String(f.over),...f.as?{as:String(f.as)}:{},...m(f.max)!==void 0?{max:m(f.max)}:{},place:{step:{x:Number(f.stepX)||0,y:Number(f.stepY)||0},...m(f.columns)?{columns:m(f.columns)}:{}}}:void 0;await i.updateClip(e.id,{repeat:y}),y&&!o&&await i.fitRepeatStep(e.id)})}
    ${o?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>i.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${Bc(Nc(e,t))}
  `},Kc=({project:e})=>{if(!e?.templateId)return"";let t=R,i=e.templateKind?N.templateKind(e.templateKind):null;return i?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${i.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var co=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&zs.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],Wm=(e,t)=>e==="template"?qc(t):e==="instance"?Kc(t):e==="page"?Uc(t):e==="data"?Hc(t):e==="repeat"?t.selectedClip?Wc(t.selectedClip,t):"":e==="project"?zc(t):e==="objective"?Lc(t):e==="scene-filters"?Fc(t):e==="caption"?Vc(t):Dc(e,t),uo=(e,t)=>{let i=R;return co.filter(o=>o.scope===e&&!i.isPanelClosed(o.id)&&(!o.applies||o.applies(t))).map(o=>{let s=i.isPanelCollapsed(o);return ao({id:o.id,icon:o.icon,title:o.title,badge:o.badge?o.badge(t):null,collapsed:s,onToggle:()=>i.togglePanel(o),onClose:()=>i.togglePanelClosed(o.id),body:s?"":Wm(o.id,t)})})},Yc=e=>{let t=R,i=s=>({label:s.title,icon:s.icon,checked:!t.isPanelClosed(s.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(s.id)}),o=[];return e.selectedClips.length>1?o.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?o.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...co.filter(s=>s.scope==="group"&&(!s.applies||s.applies(e))).map(i)):e.clip&&o.push({header:"Selection"},...co.filter(s=>s.scope==="element"&&(!s.applies||s.applies(e))).map(i)),o.push({header:"Project"},...co.filter(s=>s.scope==="project"&&(!s.applies||s.applies(e))).map(i)),o},Gc=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?le[e.clip.type]?.label||e.clip.type:e.project?.name||""},Km=e=>{let t=R,i=e.selectedClips.filter(r=>r.type!=="group"),o=$c(i,r=>le[r.type]?.fields||[]);if(!o.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let s=no(o,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),n=i.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${s} .data=${wc(i,o)}
        @field-change=${r=>t.updateClips(n,{[r.detail.name]:ro(s.find(c=>c.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},Xc=e=>{let t=R,i=e.selectedClip;if(i?.type==="group")return a`${ao({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(i.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(i.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Oc(i,e)})}${uo("group",e)}`;if(e.selectedClips.length>1)return ao({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Km(e)});let o=e.clip;if(!o)return"";let s=le[o.type],n=(o.type==="video"||o.type==="audio")&&!!o.src;return a`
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
    ${uo("element",e)}
  `};var Ym=80,Qc=E({tag:"studio-inspector",style:!0,props:{activeSlug:l.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:l.object({defaultValue:null,sync:"studioDoc"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),selectedClips:l.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:l.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:l.boolean({defaultValue:!1,sync:"studioDoc"}),caption:l.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:l.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:l.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:l.array({defaultValue:[],sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:l.object({defaultValue:{},sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:l.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},Ym)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:R.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${jc({context:Gc(t),items:Yc(t)})}
            ${Xc(t)}
            ${uo("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var Jc=E({tag:"studio-template-swap-modal",style:!0,mixins:[eo({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:l.object({attribute:!1,defaultValue:null}),selectedId:"",values:l.object({attribute:!1,defaultValue:{}}),entries:l.array({defaultValue:[]}),applying:!1},events:{close:l.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await N.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?N.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],i=await N.templateData(e.id,this.values),o=await N.brandKit(),s=[];for(let n of this.entries){let c=(await N.fillTemplate({templateId:n.id,data:i,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];c&&s.push({id:n.id,scene:c,options:{format:"webp",quality:.8,scale:240/c.meta.width,fs:he(),brand:o}})}return{key:JSON.stringify([t,this.values,this.entries.map(n=>`${n.id}:${n.updatedAt??""}`)]),items:s}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await ee.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await N.changeTemplate(this.slug,this.selectedId):await N.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return a``;let t=this.project.templateId;return a`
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
              ${de(e.variables,this.values,(i,o)=>this._onChange(i,o))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var po=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],Gm={video:"Reel",carousel:"Carousel",image:"Image"},Xm=["coverTitle","title","headline","heading","placeName","hook","quote"],Zc=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",Qm=e=>Ae.value.includes(e),td=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},Bs=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),Jm=e=>td(e)?"Story":Gm[e.creates||""]||"Building block",Zm=e=>{let t=Xm.map(i=>e.sample?.[i]).find(i=>typeof i=="string"&&i.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},ed=(e,t,i)=>e==="reels"?i.creates==="video":e==="carousels"?i.creates==="carousel":e==="stories"?td(i):e==="series"?Bs(i):e==="yours"?t.source==="workspace":!0,id=E({tag:"studio-templates-view",style:!0,mixins:[$t({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:l.array({defaultValue:[]}),defaults:l.object({attribute:!1,defaultValue:{}}),thumbs:l.object({attribute:!1,defaultValue:{}}),filter:"",tab:l.string({defaultValue:"all",enum:po.map(e=>e.id)}),creates:l.array({defaultValue:[]}),myLook:!0,usage:l.object({attribute:!1,defaultValue:{}}),using:l.object({attribute:!1,defaultValue:null}),creating:l.object({attribute:!1,defaultValue:null}),busy:!1,_pending:l.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await dt()).ready)return;this.filter=Zc(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(Te(yi,e)),this.$own(Ae.subscribe(e));let t=N.social();if(t){let i=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",i)),this.$own(t.$state.subscribe("scope",i)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=Zc(this.uri))},async _load(){this.entries=await N.templateEntries();let e={};for(let t of N.templateKinds())e[t.id]=await N.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=N.social();if(!e)return;let t=e.scopedPosts(),i=e.kpis(t).avgViews,o=e.buildCuts(t),s={};for(let n of o.byTemplate)s[String(n.key)]={n:n.n,ratio:i&&n.avgViews?Math.round(n.avgViews/i*10)/10:null};this.usage=s},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,i=await N.templatePreview(e,{width:360,brand:t});i&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:i})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return fe(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=N.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:gi(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await N.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await N.customizeTemplate(e.id);t.outputs[0]&&await fe(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let i=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>N.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let o=await ee.prompt("Rename template",{value:t.name});o?.trim()&&await N.renameTemplate(t.id,o.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>N.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await ee.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await N.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await ee.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await N.deleteTemplate(t.id)}}];ze(e,{items:i,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=N.templateKinds(),t=this.filter&&e.some(i=>i.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await N.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await fe(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=N.templateKind(e.kind);return!!t&&Bs(t)&&Qm("series")},_usageLine(e,t){let i=this.usage[e.id];return[Jm(t),i?.n?`used ${i.n} ${i.n===1?"time":"times"}`:"",i?.ratio?`${i.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let i=Zm(t),o=this.thumbs[e.id]||"",s=this.defaults[t.id]===e.id;return a`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${o} alt=${e.name} .scrim=${!!i}
          @click=${()=>this._use(e)}>
          ${o?"":a`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${Bs(t)?a`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
          ${s?a`<lc-tag slot="top" size="sm" variant="primary">Default</lc-tag>`:""}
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
    `},_pairs(){let e=new Map(N.templateKinds().map(i=>[i.id,i])),t=Array.isArray(this.creates)&&this.creates.length?this.creates:null;return this.entries.filter(i=>!this.filter||i.kind===this.filter).map(i=>({entry:i,kind:e.get(i.kind)})).filter(i=>{if(!i.kind)return!1;if(!t)return!0;let o=i.kind.creates;return!!o&&t.includes(o)}).map(i=>i)},_renderUse(){let e=this.using;if(!e)return"";let t=N.templateKind(e.entry.kind);if(!t)return"";let i=t.variables.filter(n=>!n.advanced),o=t.variables.filter(n=>n.advanced),s=(n,r)=>{this.using={...e,values:{...e.values,[n]:r}}};return a`
      <lc-modal size="lg" open @modal-close=${()=>{this.using=null}}>
        <div slot="header" class="text-sm font-semibold">New from ${e.entry.name}</div>
        <div class="tv-use">
          ${de([{key:"name",label:"Project name",type:"text",required:!0}],{name:e.name},(n,r)=>{this.using={...e,name:String(r??"")}})}
          ${de(i,e.values,s)}
          ${o.length?a`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${de(o,e.values,s)}
            </details>
          `:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.using=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy||!e.name.trim()} @click=${()=>this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `},_renderNew(){let e=this.creating;if(!e)return"";let i=[{key:"kind",label:"Kind",type:"select",options:N.templateKinds().map(o=>({label:o.name,value:o.id}))},{key:"name",label:"Name",type:"text",required:!0}];return a`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${de(i,e,(o,s)=>{this.creating={...e,[o]:String(s??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=N.templateKinds(),t=this._pairs(),i=t.filter(({entry:r,kind:c})=>ed(this.tab,r,c)),o=this.filter?e.find(r=>r.id===this.filter):null,s=Math.max(0,po.findIndex(r=>r.id===this.tab)),n=!(Array.isArray(this.creates)&&this.creates.length===1);return a`
      <div class="tv-root">
        <header class="tv-head">
          ${n?a`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${s}
              @tab-change=${r=>{this.tab=po[r.detail]?.id??"all"}}>
              ${po.map(r=>a`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:c,kind:d})=>ed(r.id,c,d)).length}</span></button>`)}
              <div slot="panel"></div>
            </lc-tabs>
          `:a`<span class="tv-note">${this.creates[0]==="video"?"Reels":this.creates[0]==="carousel"?"Carousels":"Templates"}</span>`}
          <div class="tv-head-actions">
            <lc-switch size="sm" label="My look" ?checked=${this.myLook} data-my-look
              @change=${r=>this._setMyLook(r.detail.checked)}></lc-switch>
            <lc-button size="sm" primary icon="plus" ?disabled=${!e.length} @click=${()=>this._startNew()}>New template</lc-button>
          </div>
        </header>
        ${o?a`
          <div class="tv-filter">
            <lc-tag clickable selected data-kind-filter @click=${()=>{this.filter=""}}>${o.name} <lc-icon name="x" size="12"></lc-icon></lc-tag>
            ${o.description?a`<span class="tv-note">${o.description}</span>`:""}
          </div>
        `:""}
        ${n&&this.tab==="series"?a`<p class="tv-note">Series templates take a list or a data source and fill themselves.</p>`:""}
        ${e.length?i.length?a`<div class="tv-cards">${i.map(({entry:r,kind:c})=>this._renderCard(r,c))}</div>`:a`<lc-empty-state icon="layout-template" description=${this.tab==="yours"?"Templates you make or edit show here.":"No templates here yet."}></lc-empty-state>`:a`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `}});var od=e=>ae({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var qs=(e,t=12)=>{let i=Math.max(0,Number(e)||0),o=Math.max(1,Math.floor(t));return Array.from({length:o},(s,n)=>Math.round((n+.5)*i/o))},sd=(e,t,i=12)=>{let o=Math.max(1,Number(t)||0),s=Math.max(1,Math.floor(i)),n=Math.max(0,Number(e)||0);return Math.min(s-1,Math.max(0,Math.floor(n/o*s)))};var ef=12,tf=4,nd=1500,tt=new Map,Us=0,rd=[],of=()=>new Promise(e=>{let t=()=>{Us++,e(void 0)};Us<tf?t():rd.push(t)}),sf=()=>{Us--,rd.shift()?.()},ad=(e,t)=>Promise.race([e,new Promise((i,o)=>setTimeout(()=>o(new Error("filmstrip: first frame over budget")),t))]),Hs=(e,t,i)=>{let o=36/Math.max(1,i),s=document.createElement("canvas");return s.width=Math.max(1,Math.round(t*o)),s.height=36,s.getContext("2d")?.drawImage(e,0,0,s.width,s.height),s},nf=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-W4D7XG5N.js"),i=await t(e);if(!i)return null;try{let o=Math.round(i.duration*1e3),s=qs(o),n=await ad(i.frameAt("filmstrip",s[0]),nd);if(!n)return null;let r=i.width||n.width,c=i.height||n.height,d=[Hs(n,r,c)];for(let f of s.slice(1)){let m=await i.frameAt("filmstrip",f);d.push(Hs(m||n,r,c))}return{frames:d,durationMs:o,width:d[0].width,height:36}}finally{i.dispose()}},rf=async e=>{let{createVideoSource:t,awaitFrameAt:i,disposeVideoSource:o}=await import("./video-sources-L4V2FL3K.js"),s=await ad(t(e),nd);try{let n=Math.round((s.duration||0)*1e3),r=[];for(let c of qs(n))await i(s,c),r.push(Hs(s.videoEl,s.width,s.height));return{frames:r,durationMs:n,width:r[0]?.width||0,height:36}}finally{o(s)}},af=async(e,t,i)=>{let o=await e?.readFileAsBlob?.(jt(t,i));if(!o)return null;await of();try{return await nf(o)??await rf(o)}catch(s){return console.warn("[studio] filmstrip unavailable:",s instanceof Error?s.message:s),null}finally{sf()}},ld=(e,t,i)=>{let o=`${t}:${i}`,s=tt.get(o);if(s)return tt.delete(o),tt.set(o,s),s;let n=af(e,t,i);for(tt.set(o,n);tt.size>ef;){let r=tt.keys().next().value;if(r===void 0)break;tt.delete(r)}return n};var cd=E({tag:"studio-tl-filmstrip",mixins:[od("_draw"),rc("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:l.boolean({reactive:!1,defaultValue:!1}),_strip:l.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=he();if(!e)return;this._strip||(this._strip=await ld(e,this.slug,this.src));let t=this._strip,i=this.querySelector("canvas");if(!t||!t.frames.length||!i||!i.clientWidth)return;let o=i.clientWidth,s=i.clientHeight||t.height;i.width=o,i.height=s;let n=i.getContext("2d");if(!n)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*s)),c=this.spanMs||t.durationMs||1;for(let d=0;d<o;d+=r){let f=(this.inMs||0)+(d+r/2)/o*c,m=t.frames[sd(f,t.durationMs,t.frames.length)];m&&n.drawImage(m,d,0,r,s)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var Ws=[{id:"text",label:"Text",icon:le.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:le.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:le.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:le["color-bg"]?.icon||"square",types:["color-bg"]}],lf=e=>Ws.find(t=>t.types.includes(e))?.id||"overlay",cf=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,df=e=>{let t=[...e].sort((o,s)=>o.startMs-s.startMs),i=[];for(let o of t){let s=i.findIndex(n=>n<=o.startMs);s===-1&&(s=i.length,i.push(0)),o.subRow=s,i[s]=o.startMs+o.durationMs}return{items:t,subRowCount:Math.max(1,i.length)}},dd=e=>{let t=e?.layers||[],i=Object.fromEntries(Ws.map(s=>[s.id,[]]));for(let s of t){if(s.parentId)continue;if(s.type==="group"){let r=ci(e,s.id);i.scenes.push({clip:s,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let n=lf(s.type);i[n].push({clip:s,startMs:Number(s.start)||0,durationMs:cf(s),subRow:0})}let o=[];for(let s of Ws){let n=i[s.id];if(!n.length)continue;let r=df(n);o.push({id:s.id,label:s.label,icon:s.icon,items:r.items,subRowCount:r.subRowCount})}return o},ud=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),pd=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var Xt=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],uf=2e3,fo=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let i=Math.floor(t/6e4),o=Math.round(t%6e4/1e3);return`${i}:${String(o).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},md=({durationMs:e,msPerPx:t,minLabelPx:i=56})=>{let o=Math.max(Number(t)||0,.001),s=Math.max(0,Number(e)||0),n=Xt.findIndex(f=>f.major/o>=i);for(n<0&&(n=Xt.length-1);n<Xt.length-1&&s/Xt[n].minor>uf;)n++;let r=Xt[n],c=[],d=[];for(let f=0;f<=s;f+=r.minor){let m=f/o;f%r.major===0?c.push({ms:f,px:m,label:fo(f)}):d.push({ms:f,px:m})}return{step:r.major,minorStep:r.minor,major:c,minor:d}};var fd=({getTimeline:e,getRows:t,getSelectedIds:i,getRowsEl:o,getMode:s,getMsPerPx:n,$requestUpdate:r,setCursor:c,getPlayheadMs:d,onSnapGuide:f})=>{let m=()=>s?.()==="tracks",y=()=>n?.()??Mi,g=null,$=null,I=null,M=k=>{k!==I&&(I=k,f?.(k))},A=k=>{let P=e(),j=new Set([0]);P?.meta?.duration&&j.add(P.meta.duration);let F=d?.();typeof F=="number"&&Number.isFinite(F)&&j.add(F);for(let B of P?.layers||[]){if(!B||k.has(B.id)||B.type==="group"||B.hidden)continue;let H=B.start||0,W=B.type==="audio"?Math.max(0,(B.out??0)-(B.in??0)):B.duration||0;j.add(H),W&&j.add(H+W)}return[...j]},u=k=>{if(!g?.snapEdges)return null;let P=null;for(let j of k)for(let F of g.snapEdges){let B=Math.abs(F-j);B<=10*y()&&(!P||B<P.dist)&&(P={dist:B,edge:F,shift:F-j})}return P};return{beginDrag:(k,P,j)=>{if(k.button!==0)return;if(k.preventDefault(),k.stopPropagation(),$e(e()?.layers||[],P)){R.selectClip(P.id,k.shiftKey||k.metaKey||k.ctrlKey?"toggle":"set");return}let F=j;if(F==="pending"&&P.type!=="group"){let U=k.currentTarget.getBoundingClientRect(),_=k.clientX-U.left;_<pt?F="resize-left":_>U.width-pt&&(F="resize-right")}let H=t().findIndex(U=>U.layer.id===P.id);if(g={type:F,clipId:P.id,clipType:P.type,startX:k.clientX,startY:k.clientY,origStart:P.start,origDuration:P.duration,sourceDisplayIdx:H,targetDisplayIdx:H,moved:!1,modKey:k.shiftKey||k.metaKey||k.ctrlKey,batchOpen:!1},P.type==="group"){let _=(e()?.layers||[]).filter(D=>D.parentId===P.id);g.origChildStarts=Object.fromEntries(_.map(D=>[D.id,Number(D.start)||0]))}let W=new Set([P.id]);if(g.origChildStarts)for(let U of Object.keys(g.origChildStarts))W.add(U);g.snapEdges=A(W),F==="vertical-locked"&&(c("grabbing"),R.beginUndoBatch("Reorder layer"),g.batchOpen=!0,r())},beginMarquee:k=>{if(k.button!==0)return;let j=k.target?.classList;if(!j?.contains?.("tl-strip-col")&&!j?.contains?.("tl-rows"))return;let F=o();if(!F)return;let B=F.getBoundingClientRect();k.preventDefault(),$={startX:k.clientX-B.left,startY:k.clientY-B.top,endX:k.clientX-B.left,endY:k.clientY-B.top,modKey:k.shiftKey||k.metaKey||k.ctrlKey,moved:!1},r()},onMove:k=>{let P=R;if($){let W=o();if(!W)return;let U=W.getBoundingClientRect();$={...$,endX:k.clientX-U.left,endY:k.clientY-U.top,moved:!0},r();return}if(!g)return;let j=k.clientX-g.startX,F=k.clientY-g.startY;if(!g.moved){if(Math.abs(j)<Ko&&Math.abs(F)<Ko)return;if(g.moved=!0,g.type==="pending"){m()||Math.abs(j)>=Math.abs(F)?g.type="horizontal":(g.type="vertical",c("grabbing"));let W=g.type==="horizontal"?"Time-shift clip":"Reorder layer";P.beginUndoBatch(W),g.batchOpen=!0,r()}else!g.batchOpen&&(g.type==="resize-left"||g.type==="resize-right")&&(P.beginUndoBatch("Resize clip"),g.batchOpen=!0)}let B=j*y(),H=Ei(B);if(g.type==="horizontal"){if(g.clipType==="group"&&g.origChildStarts){let z=Math.min(...Object.values(g.origChildStarts)),Y=Math.max(H,-z);P.timeShiftGroupSet(g.clipId,Y,g.origChildStarts);return}let W=g.origStart+B,U=g.origDuration||0,_=u([W,W+U]),D=Math.max(0,_?W+_.shift:g.origStart+H);M(_?_.edge:null),P.updateClip(g.clipId,{start:D});return}if(g.type==="resize-right"){let W=g.origStart+g.origDuration+B,U=u([W]),_=U?U.edge:g.origStart+g.origDuration+H;M(U?U.edge:null),P.updateClip(g.clipId,{duration:Math.max(100,_-g.origStart)});return}if(g.type==="resize-left"){let W=g.origStart+B,U=u([W]),_=Math.max(0,U?U.edge:g.origStart+H);M(U?U.edge:null);let D=_-g.origStart,z=Math.max(100,g.origDuration-D);P.updateClip(g.clipId,{start:_,duration:z});return}if(g.type==="vertical"||g.type==="vertical-locked"){let W=o();if(!W)return;let U=W.getBoundingClientRect(),_=t(),D=k.clientY-U.top,z=Math.max(0,Math.min(_.length,Math.round(D/Ze)));z!==g.targetDisplayIdx&&(g.targetDisplayIdx=z,r())}},onUp:()=>{let k=R;if($){let j=$;if($=null,!j.moved){j.modKey||k.selectClips([],"set"),r();return}let F=Ur(j,t(),y());k.selectClips(F,j.modKey?"append":"set"),r();return}if(!g)return;let P=g;if(g=null,M(null),c(""),!P.moved){P.batchOpen&&k.commitUndoBatch(),k.selectClip(P.clipId,P.modKey?"toggle":"set"),r();return}if(P.type==="vertical"||P.type==="vertical-locked"){let j=e()?.layers||[],F=t(),B=i(),H=B.includes(P.clipId)&&B.length>1?B.slice():[P.clipId],W=so(P.clipId,j);for(let _ of H)W.add(_);let U=Gt({rows:F,displayIdx:P.targetDisplayIdx,allLayers:j,sourceSet:W});W.size>1?k.moveLayers([...W],U):k.moveLayer(P.clipId,U)}P.batchOpen&&k.commitUndoBatch(),r()},cancel:()=>{g=null,$=null,M(null),c("")},dragInfo:()=>g,marqueeState:()=>$,marqueeRect:()=>{if(!$?.moved)return null;let k=Math.min($.startX,$.endX),P=Math.min($.startY,$.endY),j=Math.abs($.endX-$.startX),F=Math.abs($.endY-$.startY);return{x:k,y:P,w:j,h:F}}}};var pf={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},hd={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},gd=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,bd=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${i=>t.commitRename(e,i.target.value)}
    @keydown=${i=>{i.key==="Enter"?i.target.blur():i.key==="Escape"&&(t.cancelRename(),i.target.blur())}} />
`,Ks=(e,{width:t,style:i,classes:o,tooltip:s,resizable:n,locked:r,filmstrip:c,fs:d,on:f})=>{let m=pf[e.type]||"other",y=hd[e.type]||"circle",g=e.type==="audio",$=!!c&&e.type==="video"&&!!e.src&&t>40,I=e.type==="group"?e.name||"Group":qe(e),M=e.animations||[],A=M.some(p=>p.range==="in"),u=M.some(p=>p.range==="out");return a`
    <div class="tl-clip tl-clip-${m} ${o} ${r?"is-locked":""} ${$?"has-strip":""}" style=${i} title=${r?`${s} \xB7 locked`:s} data-clip=${e.id}
      @mousedown=${p=>f.clipDown(p,e)}
      @contextmenu=${p=>f.clipContextMenu(p,e)}>
      ${$?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${c.slug} .inMs=${e.in||0} .spanMs=${gd(e)}></studio-tl-filmstrip>
      `:""}
      ${g&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${d} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-left" style="width:${pt}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${y} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${I}</span>`:""}
      ${A?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${u?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${n&&!r?a`<div class="tl-resize tl-resize-right" style="width:${pt}px;"></div>`:""}
    </div>
  `},mf=(e,t)=>{let{msPerPx:i,timelineWidth:o,selectedClipIds:s,renamingId:n,isVerticalDrag:r,dragInfo:c,timeline:d,on:f}=t,m=s?.includes(e.id),y=!!e.hidden,g=ci(d,e.id),$=Math.max(0,g.end-g.start),I=g.start/Math.max(i,.001),M=Math.max(4,$/Math.max(i,.001)),A=(d?.layers||[]).filter(w=>w.parentId===e.id).length,u=e.name||"Group",p=n===e.id,h=r&&c?.clipId===e.id,x=!!e.locked;return a`
    <div class="tl-row tl-group-row ${h?"is-dragging":""}"
      style="height:${ut}px;margin-bottom:${Je}px;">
      <div class="tl-label" style="width:${re}px;flex:0 0 ${re}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${w=>f.gripDown(w,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${y?"is-off":""}"
          title=${y?"Show group":"Hide group"}
          @click=${w=>f.toggleVisibility(w,e)}>
          <lc-icon name=${y?"eye-off":"eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${x?"is-on":""}" data-lock
          title=${x?"Unlock group":"Lock group"}
          @click=${w=>f.toggleLock(w,e)}>
          <lc-icon name=${x?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${e.collapsed?"Expand":"Collapse"}
          @click=${()=>f.toggleGroupCollapse(e)}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${p?bd(e,f):a`
          <span class="tl-name" title=${u}
            @dblclick=${()=>f.startRename(e)}>${u}</span>
        `}
        <span class="tl-group-count">${A}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${w=>f.openMenu(w,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${o}px;flex:0 0 ${o}px;">
        ${A>0?Ks(e,{width:M,style:`left:${I}px;width:${M}px;`,classes:`${m?"is-selected":""} ${y?"is-off":""}`,tooltip:`${u} \xB7 ${A} child${A===1?"":"ren"}`,resizable:!1,locked:x,filmstrip:null,fs:t.fs,on:f}):""}
      </div>
    </div>
  `},ff=(e,t,i)=>{let{msPerPx:o,timelineWidth:s,selectedClipIds:n,renamingId:r,isVerticalDrag:c,dragInfo:d,on:f}=i,m=n?.includes(e.id),y=hd[e.type]||"circle",g=le[e.type],$=e.type==="audio",I=$?e.muted:e.hidden,M=$?I?"volume-x":"volume-2":I?"eye-off":"eye",A=qe(e),u=e.start/Math.max(o,.001),p=Math.max(4,gd(e)/Math.max(o,.001)),h=e.animations||[],x=`${g?.label||e.type}${h.length?" \xB7 "+h.map(C=>C.presetId).join(", "):""}${I?$?" \xB7 muted":" \xB7 hidden":""}`,w=r===e.id,v=$e(i.timeline.layers||[],e),b=c&&d&&(d.clipId===e.id||n.length>1&&n.includes(d.clipId)&&n.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${b?"is-dragging":""}"
      style="height:${ut}px;margin-bottom:${Je}px;">
      <div class="tl-label" style="width:${re}px;flex:0 0 ${re}px;padding-left:${t*Br}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${C=>f.gripDown(C,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${I?"is-off":""}"
          title=${$?I?"Unmute":"Mute":I?"Show":"Hide"}
          @click=${C=>f.toggleVisibility(C,e)}>
          <lc-icon name=${M} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${v?"is-on":""}" data-lock
          title=${v?"Unlock":"Lock"}
          @click=${C=>f.toggleLock(C,e)}>
          <lc-icon name=${v?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${y} size="11" class="tl-row-type"></lc-icon>
        ${w?bd(e,f):a`
          <span class="tl-name" title=${A}
            @dblclick=${()=>f.startRename(e)}>${A}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${C=>f.openMenu(C,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${Ks(e,{width:p,style:`left:${u}px;width:${p}px;`,classes:`${m?"is-selected":""} ${I?"is-off":""}`,tooltip:x,resizable:!0,locked:v,filmstrip:i.filmstrips?{slug:i.slug}:null,fs:i.fs,on:f})}
      </div>
    </div>
  `},vd=(e,t)=>e.isGroup?mf(e.layer,t):ff(e.layer,e.depth,t),hf=(e,t)=>{let{msPerPx:i,selectedClipIds:o,on:s,timeline:n}=t,r=e.clip,c=o?.includes(r.id),d=e.startMs/Math.max(i,.001),f=Math.max(6,e.durationMs/Math.max(i,.001)),m=e.subRow*(ut+2),y=r.type==="audio",g=e.isGroup?!!r.hidden:y?r.muted:r.hidden,$=e.isGroup?(n?.layers||[]).filter(A=>A.parentId===r.id).length:0,I=e.isGroup?r.name||"Group":qe(r),M=$e(n.layers||[],r);return Ks(r,{width:f,style:`left:${d}px;width:${f}px;top:${m}px;height:${ut}px;`,classes:`tl-lane-clip ${c?"is-selected":""} ${g?"is-off":""}`,tooltip:e.isGroup?`${I} \xB7 ${$} child${$===1?"":"ren"}`:I,resizable:!e.isGroup,locked:M,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:s})},yd=(e,t)=>{let{timelineWidth:i,on:o}=t,s=e.subRowCount*(ut+2)+Je,n=ud(e),r=e.id==="audio",c=r?n?"volume-x":"volume-2":n?"eye-off":"eye",d=r?n?"Unmute lane":"Mute lane":n?"Show lane":"Hide lane",f=pd(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${s}px;">
      <div class="tl-lane-label" style="width:${re}px;flex:0 0 ${re}px;">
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
        ${e.items.map(m=>hf(m,t))}
      </div>
    </div>
  `};var gf=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],xd=({timelineStyle:e,zoom:t,hasSelection:i,canSplit:o,filmstrips:s,on:n})=>{let r=R;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${gf} value=${e} data-timeline-mode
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
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=Ho}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(Ho)} max=${Math.log2(Wo)} step="0.05" .value=${Math.log2(t)}
        @input=${c=>r.setTimelineZoom(2**c.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=Wo}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>n.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var bf=16,$d=E({tag:"studio-timeline-view",style:!0,props:{timeline:l.object(),selectedClipIds:l.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:l.object(),timelineStyle:l.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:l.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:l.boolean({defaultValue:!0,sync:"studioDoc"}),slug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:l.object({reactive:!1,defaultValue:null}),_scrubRect:l.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=fd({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:i=>{document.body.style.cursor=i},getPlayheadMs:()=>this.playheadMs,onSnapGuide:i=>{this.snapGuideMs=i??-1}});let e=i=>{this._scrubRect?this._scrubTo(i.clientX):this._dragCtl.onMove(i)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return qr(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return di(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-re-bf;R.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),R.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let i=R;this.selectedClipIds.includes(t.id)||i.selectClip(t.id,"set"),et(t,{x:e.clientX,y:e.clientY},{onRename:o=>this._startRename(o)})},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let i=e.currentTarget.getBoundingClientRect();et(t,{x:i.left,y:i.bottom+4},{onRename:o=>this._startRename(o)})},_dropContext(e){return uc({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!_i(t))return;e.preventDefault(),t.dropEffect="copy";let i=this._dropContext(e);i&&(this.dropPreview=i)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=Si(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let i=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let o=pc({rows:this._displayRows(),displayIdx:i.displayIdx,allLayers:this.timeline?.layers||[]});R.addClipsAt(t,i.ms,o)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),ze(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>R.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let i=this.timeline?.meta?.duration||0,o=Math.max(0,Math.min(i,Math.round((e-t.left)*this._msPerPx())));R.scrub(o)},_toggleVisibility(e,t){let i=R;e.stopPropagation(),e.preventDefault(),t.type==="audio"?i.updateClip(t.id,{muted:!t.muted}):i.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),R.setLaneLocked(t.items.map(i=>i.clip.id),!t.items.every(i=>i.clip.locked))},_toggleLane(e,t){let i=R;e.stopPropagation();let o=t.items.map(s=>s.clip.id);t.id==="audio"?i.setLaneMuted(o,!t.items.every(s=>s.clip.muted)):i.setLaneVisibility(o,t.items.every(s=>s.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let i=(t||"").trim();i!==(e.name||"")&&R.updateClip(e.id,{name:i||null})},_toggleGroupCollapse(e){e.type==="group"&&R.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:he(),on:{gripDown:(t,i)=>this._onGripDown(t,i),clipDown:(t,i)=>this._onClipDown(t,i),clipContextMenu:(t,i)=>this._onClipContextMenu(t,i),toggleVisibility:(t,i)=>this._toggleVisibility(t,i),toggleLock:(t,i)=>this._toggleLock(t,i),openMenu:(t,i)=>this._openRowMenu(t,i),startRename:t=>this._startRename(t),commitRename:(t,i)=>this._commitRename(t,i),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:o}){return a`
      <div class="tl-scale-row" style="height:${Nr}px;">
        <div class="tl-label-gutter" style="width:${re}px;flex:0 0 ${re}px;"></div>
        <div class="tl-scale" data-ruler style="width:${i}px;flex:0 0 ${i}px;"
          @mousedown=${s=>this._onScaleDown(s)}>
          ${e.minor.map(s=>a`<div class="tl-tick is-minor" style="left:${s.px}px;"></div>`)}
          ${e.major.map(s=>a`
            <div class="tl-tick" style="left:${s.px}px;"></div>
            <span class="tl-tick-label" style="left:${s.px+3}px;">${s.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(s=>a`
            <button class="tl-marker" data-marker=${s.id} style="left:${s.ms/t}px;"
              title=${s.label?`${s.label} \xB7 ${fo(s.ms)}`:fo(s.ms)}
              @mousedown=${n=>n.stopPropagation()}
              @click=${()=>R.scrub(s.ms)}
              @contextmenu=${n=>this._onMarkerContextMenu(n,s)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${o}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:i}){let o=this.playheadMs/t,s=re+i,n=dd(this.timeline),r={msPerPx:t,timelineWidth:i,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:he(),timeline:this.timeline,on:{clipDown:(c,d)=>this._onClipDown(c,d),clipContextMenu:(c,d)=>this._onClipContextMenu(c,d),toggleLane:(c,d)=>this._toggleLane(c,d),toggleLaneLock:(c,d)=>this._toggleLaneLock(c,d)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${s}px;"
        @dragover=${c=>this._onAssetDragOver(c)}
        @dragleave=${c=>this._onAssetDragLeave(c)}
        @drop=${c=>this._onAssetDrop(c)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:o})}
        <div class="tl-rows tl-lanes" style="min-width:${s}px;">
          ${n.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${n.map(c=>yd(c,r))}
          <div class="tl-row-playhead" style="left:${re+o}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${re+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:i}){let o=this._displayRows(),s=this.playheadMs/t,n=re+i,r=this._dragCtl?.dragInfo?.(),c=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),d=c?r:null,f=c?r.targetDisplayIdx*Ze-Math.floor(Je/2)-1:null,m=this.dropPreview,y=m?re+m.ms/t:null,g=m?m.displayIdx*Ze-Math.floor(Je/2)-1:0,$=this._rowCtx({msPerPx:t,timelineWidth:i,isVerticalDrag:c,dragInfo:d}),I=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${n}px;"
        @dragover=${M=>this._onAssetDragOver(M)}
        @dragleave=${M=>this._onAssetDragLeave(M)}
        @drop=${M=>this._onAssetDrop(M)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:i,playPx:s})}
        <div class="tl-rows" style="min-width:${n}px;" @mousedown=${M=>this._onRowsDown(M)}>
          ${o.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${o.map(M=>vd(M,$))}
          ${f!=null?a`<div class="tl-drop-indicator" style="top:${f}px;"></div>`:""}
          ${I?a`<div class="tl-marquee" style="left:${I.x}px;top:${I.y}px;width:${I.w}px;height:${I.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${re+s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${re+this.snapGuideMs/t}px;"></div>`:""}
          ${y!=null?a`
            <div class="tl-drop-time" style="left:${y}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,g??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),i=this._timelineWidth(),s={ticks:md({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:i};return a`
      ${xd({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(n=>R.canSplitLayer(n,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${n=>this._onWheel(n)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(s):this._renderLayers(s)}
      </div>
    `}});var wd=({timeline:e,tool:t,safeGuide:i,selectedClipIds:o,drillInId:s,playheadMs:n,canvas:r,assets:c,marquee:d,guides:f,on:m})=>{let y=()=>{let A=e?.meta;if(!i||!A?.width||!A?.height)return"";let u=A.height/A.width,p,h;if(u>=.99&&u<=1.4){let x=(1-A.width/A.height)/2*100;p={top:x,bottom:x,left:6,right:6},h="square-safe"}else if(u>1.6)p={top:7,bottom:20,left:5,right:12},h="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${p.top}%;bottom:${p.bottom}%;left:${p.left}%;right:${p.right}%;">
        <span class="safe-label">${h}</span>
      </div>
    `},g=()=>{let A=d;if(!A||!e)return"";let u=e.meta,p=Math.min(A.startX,A.endX),h=Math.min(A.startY,A.endY),x=Math.abs(A.endX-A.startX),w=Math.abs(A.endY-A.startY);return a`
      <div class="marquee" style="left:${p/u.width*100}%;top:${h/u.height*100}%;width:${x/u.width*100}%;height:${w/u.height*100}%;"></div>
    `},$=()=>{if(!f?.length||!e)return"";let A=e.meta;return a`
      <div class="sel-overlay">
        ${f.map(u=>u.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${u.pos/A.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${u.pos/A.height*100}%;"></div>`)}
      </div>
    `},I=()=>{if(t!=="select"||!e)return"";let A=e.meta,u=r?.getContext?.("2d"),p=new Set(o||[]),h=[];for(let x of e.layers||[]){if(!x||x.hidden||p.has(x.id)||x.type==="audio"||x.type==="color-bg"||x.type==="group"||n<(x.start||0)||n>=(x.start||0)+(x.duration||0))continue;let w=Ge(x,A,u||null,c);if(!w)continue;(w.x+w.w<0||w.x>A.width||w.y+w.h<0||w.y>A.height)&&h.push({...w,id:x.id})}return h.length?a`
      <div class="sel-overlay">
        ${h.map(x=>a`
          <div class="offcanvas-box"
            style="left:${x.x/A.width*100}%;top:${x.y/A.height*100}%;width:${x.w/A.width*100}%;height:${x.h/A.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${w=>m.bodyDown(w,x.id)}></div>
        `)}
      </div>
    `:""},M=()=>{if(!o.length||!e)return"";let A=e.meta,u=r?.getContext?.("2d"),p=o.find(w=>Fo(e,w)?.type==="group");if(p&&!s){let v=(e.layers||[]).filter(j=>j.parentId===p).filter(j=>n>=(j.start||0)&&n<(j.start||0)+(j.duration||0)),b=Ot(v,A,u||null,c);if(!b)return"";let C=`${b.x/A.width*100}%`,V=`${b.y/A.height*100}%`,k=`${b.w/A.width*100}%`,P=`${b.h/A.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${C};top:${V};width:${k};height:${P};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${v.length}</div>
          </div>
        </div>
      `}let h=[];for(let w of o){let v=Fo(e,w);if(!v||v.type==="audio"||v.type==="color-bg"||v.type==="group"||n<v.start||n>=v.start+v.duration)continue;let b=Ge(v,A,u,c);b&&h.push({...b,id:w,locked:$e(e.layers||[],v)})}if(!h.length)return"";let x=h.length===1;return a`
      <div class="sel-overlay">
        ${h.map(w=>{let v=`${w.x/A.width*100}%`,b=`${w.y/A.height*100}%`,C=`${w.w/A.width*100}%`,V=`${w.h/A.height*100}%`,k=w.rotation?`transform:rotate(${w.rotation}deg);`:"";return a`
            <div class="sel-box ${w.locked?"is-locked":""}" style="left:${v};top:${b};width:${C};height:${V};${k}"
              @mousedown=${P=>m.bodyDown(P,w.id)}>
              <div class="sel-badge">${Math.round(w.w)}×${Math.round(w.h)}${w.locked?" \xB7 Locked":""}</div>
              ${x&&!w.locked?a`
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
    `};return[y(),M(),I(),g(),$()]};var vf=new Set(["done","error","cancelled"]),kd=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",_d=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),Sd=e=>!!e&&!vf.has(e.stage);var yf=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],Ys=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,kt=(e,t,i)=>a`
  <button class="export-action" @click=${i}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,Gs=e=>e.map(t=>({value:t.id,label:t.label})),xf=({meta:e,renderProgress:t,renderScaleId:i,renderFps:o,renderSpeed:s,renderNoAudio:n})=>{let r=R,c=_d(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${Gs(Uo(e||void 0))} .value=${i}
        @change=${d=>{r.renderScaleId=String(d.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${Gs(Pr(e||void 0))} .value=${o}
        @change=${d=>{r.renderFps=String(d.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${yf} .value=${s}
        @change=${d=>{r.renderSpeed=String(d.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${n}
        @change=${d=>{r.renderNoAudio=!!d.detail.checked}}></lc-switch>
    </div>
    ${Sd(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${kd(t)}</div>
    ${c!=null?a`<lc-progress-bar size="sm" value=${c} max="100"></lc-progress-bar>`:""}
  `},$f=({project:e,pages:t,exportScaleId:i})=>{let o=R,s=e?.kind||"video";return s==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${Gs(Uo(t[0]?.meta))} .value=${i}
          @change=${n=>{o.exportScaleId=String(n.detail.value)}}></lc-select>
      </div>
      ${kt("download","Download slides",()=>o.downloadEachCarousel())}
      ${kt("file-archive","Download .zip",()=>o.downloadCarousel())}
    `:s==="image"?kt("image-down","Export image\u2026",()=>o.openModal("image-export")):a`
    ${kt("image-down","Export frame (PNG)",()=>o.exportPng())}
    ${kt("file-output","Export .otio",()=>o.exportOtio())}
    ${kt("monitor-dot","Record screen\u2026",()=>o.openModal("recorder"))}
  `},wf=({slug:e,renders:t,renderThumbs:i})=>{let o=R;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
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
                  @click=${()=>o.downloadUri(sr(e,s.id,"cover.jpg"),`${e}-${s.id}-cover.jpg`)}>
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
  `},Td=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?Ys("Render",xf(e)):""}
        ${Ys(t==="video"?"More":"Export",$f(e))}
        ${Ys(e.renders.length?`History \xB7 ${e.renders.length}`:"History",wf(e))}
      </div>
    </lc-popover>
  `};var Cd=({canUndo:e,canRedo:t,undoLabel:i,redoLabel:o})=>{let s=R;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${i}`:"Undo"} tooltipPosition="bottom" @click=${()=>s.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${o}`:"Redo"} tooltipPosition="bottom" @click=${()=>s.redo()}></lc-button>
  `},kf=e=>{let t=R,{template:i,saveLabel:o}=e;return a`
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
      ${Cd(e)}
    </header>
  `},Md=e=>{let{project:t,slug:i,template:o,saveLabel:s,canUndo:n,canRedo:r,undoLabel:c,redoLabel:d,exporting:f,exportIndex:m,exportTotal:y,exportPct:g,exportPanel:$,on:I}=e;if(o)return kf({...e,template:o});let M=R,A=[{label:"Rename",icon:"pencil",onClick:()=>I.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>M.duplicateProject()},...N.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>M.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>M.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>M.deleteProject()}],u=f?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${m}/${y}${g?` \xB7 ${g}%`:""}</div>`:a`<div class="save-state" data-save-state>${s?a`<span class="save-dot ${s.startsWith("Saved")?"is-saved":""}"></span>${s}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>M.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||i} .onSave=${p=>M.commitRename(p)}></lc-editable>
      </div>
      ${u}
      <div class="flex-1 min-w-0"></div>
      ${Cd({canUndo:n,canRedo:r,undoLabel:c,redoLabel:d})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>M.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${p=>I.query("#pv-export-panel")?.toggle(p.currentTarget)}>Export</lc-button>
        ${Td($)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${p=>I.query("#pv-overflow-menu")?.toggle(p.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${A}></lc-dropdown>
      </div>
    </header>
  `};var Ed=({tool:e,browserCollapsed:t,selectionLabel:i})=>{let o=R;return a`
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
  `};var Ad=e=>{let{meta:t,project:i,playing:o,loop:s,playheadMs:n,editingDuration:r,zoomLabel:c,safeGuide:d,phone:f=!1,on:m}=e,y=R,g=(i?.kind||"video")==="video",$=a`
    <span class="timecode">
      <span class="text-primary">${bi(n)}</span><span class="text-muted"> / </span>${r?a`
        <input type="number" min="1" step="0.1"
          class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
          .value=${(t.duration/1e3).toFixed(1)}
          @keydown=${I=>{I.key==="Enter"&&y.commitDuration(I.target.value),I.key==="Escape"&&(y.editingDuration=!1)}}
          @blur=${I=>y.commitDuration(I.target.value)} />
      `:a`
        <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
          @click=${()=>y.editingDuration=!0}>${bi(t.duration)}</span>
      `}
    </span>`;if(f){let I=[...g?[{label:s?"Loop off":"Loop on",icon:"repeat",onClick:()=>{y.loop=!s}},{label:"Fit duration to content",icon:"fold-horizontal",onClick:()=>y.fitToContent()},{label:i?.coverMs!=null?"Cover frame set":"Set cover frame",icon:"camera",onClick:()=>y.setCover()},{divider:!0}]:[],{label:"Zoom out",icon:"minus",onClick:()=>m.zoomOut()},{label:`Fit (${c})`,onClick:()=>m.zoomFit()},{label:"Zoom in",icon:"plus",onClick:()=>m.zoomIn()},{label:d?"Hide safe-zone guide":"Show safe-zone guide",icon:"scan",checked:d,onClick:()=>{y.safeGuide=!d}}];return a`
      <div class="transport is-phone" data-phone-transport>
        ${g?a`
          <button class="play-button ${o?"is-playing":""}"
            title=${o?"Pause (Space)":"Play (Space)"}
            @click=${()=>y.togglePlay()}>
            <lc-icon name=${o?"pause":"play"} size="16"></lc-icon>
          </button>
          ${$}
        `:""}
        <div class="transport-spacer"></div>
        <button class="loop-button" title="More" data-transport-more
          @click=${M=>M.currentTarget?.parentElement?.querySelector("#pv-transport-more")?.toggle(M.currentTarget)}>
          <lc-icon name="ellipsis-vertical" size="16"></lc-icon>
        </button>
        <lc-dropdown id="pv-transport-more" position="top-right" .items=${I}></lc-dropdown>
      </div>
    `}return a`
    <div class="transport">
      ${g?a`
        <button class="play-button ${o?"is-playing":""}"
          title=${o?"Pause (Space)":"Play (Space)"}
          @click=${()=>y.togglePlay()}>
          <lc-icon name=${o?"pause":"play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${s?"is-on":""}"
          title=${s?"Loop on":"Loop off"}
          @click=${()=>y.loop=!s}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        ${$}
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>y.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${i?.coverMs!=null?"is-on":""}"
          title=${i?.coverMs!=null?`Cover frame: ${bi(i.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>y.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      `:""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${()=>m.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${()=>m.zoomFit()}>
          <span class="zoom-label">${c}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>m.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${d?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{y.safeGuide=!d}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var Id=({saving:e,dirty:t,savedAt:i,now:o=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!i)return"";let s=Math.max(0,o-i);return s<1e4?"Saved just now":s<6e4?`Saved ${Math.floor(s/1e3)} s ago`:s<36e5?`Saved ${Math.floor(s/6e4)} min ago`:s<864e5?`Saved ${Math.floor(s/36e5)} h ago`:"Saved earlier"};var Pd=({getTimeline:e,getAssets:t,getPlayheadMs:i,getSelectedIds:o,getTool:s,getDrillInId:n,getCanvas:r,$requestUpdate:c})=>{let d=null,f=null,m=[],y=()=>f,g=()=>m,$=(v,b,C,V,k,P)=>{let j=C.width,F=C.height,B=[v.x,v.x+v.w/2,v.x+v.w],H=[v.y,v.y+v.h/2,v.y+v.h],W=[0,j/2,j],U=[0,F/2,F],_=i();for(let ie of b.layers||[]){if(!ie||k.has(ie.id)||ie.hidden||ie.type==="color-bg"||ie.type==="audio"||ie.type==="group"||_<(ie.start||0)||_>=(ie.start||0)+(ie.duration||0))continue;let se=Ge(ie,C,V,t());se&&(W.push(se.x,se.x+se.w/2,se.x+se.w),U.push(se.y,se.y+se.h/2,se.y+se.h))}let D=(ie,se)=>{let Ve=null;for(let xe of ie)for(let je of se){let At=Math.abs(xe-je);At<=P&&(!Ve||At<Ve.d)&&(Ve={d:At,delta:je-xe,pos:je})}return Ve},z=D(B,W),Y=D(H,U),J=[];return z&&J.push({axis:"x",pos:z.pos}),Y&&J.push({axis:"y",pos:Y.pos}),{dx:z?z.delta:0,dy:Y?Y.delta:0,guides:J}},I=v=>{let b=R,C=e();if(s()!=="select"||!C)return;let V=r();if(!V)return;let k=V.getBoundingClientRect();if(k.width===0||k.height===0)return;let P=C.meta,j={x:(v.clientX-k.left)*(P.width/k.width),y:(v.clientY-k.top)*(P.height/k.height)},F=V.getContext("2d"),B=i(),H=fi(C,F,t(),j,B),W=v.shiftKey||v.metaKey||v.ctrlKey,U=o(),_=W?null:U.find(D=>He(C,D)?.type==="group"&&M(C,D,j,F));if(_){A(v,_,H?.parentId===_?H.id:"");return}if(H){if(W){b.selectClip(H.id,"toggle");return}let D=H.parentId&&U.includes(H.parentId);if(H.parentId&&!D){b.selectClip(H.parentId),A(v,H.parentId,"");return}b.setDrillInId(""),b.selectClip(H.id),A(v,H.id,"");return}f={startX:j.x,startY:j.y,endX:j.x,endY:j.y,modKey:v.shiftKey||v.metaKey||v.ctrlKey},c()},M=(v,b,C,V)=>{let k=i(),P=(v.layers||[]).filter(F=>F.parentId===b&&!F.hidden&&k>=(F.start||0)&&k<(F.start||0)+(F.duration||0)),j=Ot(P,v.meta,V,t());return!!j&&C.x>=j.x&&C.x<=j.x+j.w&&C.y>=j.y&&C.y<=j.y+j.h},A=(v,b,C)=>{let V=R,k=e();if(s()!=="select"||!k)return;v.preventDefault(),v.stopPropagation();let P=k.layers||[],j=o().slice();j.includes(b)||(V.selectClip(b),j=[b]),j=V.expandedSelectionIds(j,P).filter(B=>!$e(P,He(k,B)));let F=j.map(B=>{let H=He(k,B);return H?.box?{id:B,box:{...H.box}}:null}).filter(Boolean);!F.length&&!C||(V.beginUndoBatch("Move on canvas"),d={type:"body",startX:v.clientX,startY:v.clientY,snapshot:F,drillTo:C,moved:!1})};return{onCanvasDown:I,onBodyDown:(v,b)=>A(v,b,""),onHandleDown:(v,b,C)=>{let V=e();if(V&&$e(V.layers||[],He(V,C))||!V)return;v.preventDefault(),v.stopPropagation();let k=He(V,C);if(!k)return;let j=r()?.getContext?.("2d"),F=Ge(k,V.meta,j,t());F&&(R.beginUndoBatch(b==="rotate"?"Rotate on canvas":"Resize on canvas"),d={type:b==="rotate"?"rotate":"scale",handle:b,clipId:C,startX:v.clientX,startY:v.clientY,centerX:F.x+F.w/2,centerY:F.y+F.h/2,origRotation:k.rotation||0,origScale:typeof k.scale=="number"?k.scale:1,origBox:{...k.box||{}},origFontSize:Number(k.fontSize)||64,origDiag:Math.max(20,Math.hypot(F.w,F.h))})},onMove:v=>{let b=R,C=e();if(!C)return;let V=r();if(!V)return;let k=V.getBoundingClientRect();if(k.width===0)return;let P=C.meta,j=P.width/k.width,F=P.height/k.height;if(f){f={...f,endX:(v.clientX-k.left)*j,endY:(v.clientY-k.top)*F},c();return}if(d){if(d.type==="body"){if(!d.moved&&Math.hypot(v.clientX-d.startX,v.clientY-d.startY)<3)return;d.moved=!0;let B=(v.clientX-d.startX)*j,H=(v.clientY-d.startY)*F,W=0,U=0;if(m=[],d.snapshot.length&&!v.altKey){let _=V.getContext("2d"),D=d.snapshot.flatMap(Y=>{let J=He(C,Y.id);if(!J?.box)return[];let ie=Y.box.x,se=Y.box.y;return[{...J,box:{...Y.box,x:(ie??.5)+B/P.width,y:(se??.5)+H/P.height}}]}),z=Ot(D,P,_,t());if(z){let Y=$(z,C,P,_,new Set(d.snapshot.map(J=>J.id)),6*j);W=Y.dx,U=Y.dy,m=Y.guides}}for(let _ of d.snapshot){let D=_.box.x,z=_.box.y,Y=(D??.5)+(B+W)/P.width,J=(z??.5)+(H+U)/P.height;b.updateClip(_.id,{box:{..._.box,x:Y,y:J}})}c();return}if(d.type==="scale"){let B=(v.clientX-k.left)*j,H=(v.clientY-k.top)*F,W=Math.hypot(B-d.centerX,H-d.centerY)*2,U=Math.max(.05,W/d.origDiag),_=He(C,d.clipId);if(!_)return;if(_.type==="shape"){let D=d.origBox.w,z=d.origBox.h,Y=Math.max(10/P.width,(D??.2)*U),J=Math.max(10/P.height,(z??.2)*U);b.updateClip(_.id,{box:{...d.origBox,w:Y,h:J}})}else if(_.type==="image"||_.type==="video"){let D=Math.max(.1,d.origScale*U);b.updateClip(_.id,{scale:D})}else if(_.type==="text"||_.type==="captions"){let D=Math.max(8,Math.round(d.origFontSize*U));b.updateClip(_.id,{fontSize:D})}else{let D=Math.max(.1,d.origScale*U);b.updateClip(_.id,{scale:D})}c();return}if(d.type==="rotate"){let B=(v.clientX-k.left)*j,H=(v.clientY-k.top)*F,W=(d.startX-k.left)*j,U=(d.startY-k.top)*F,_=Math.atan2(U-d.centerY,W-d.centerX),D=Math.atan2(H-d.centerY,B-d.centerX),z=d.origRotation+(D-_)*180/Math.PI;v.shiftKey&&(z=Math.round(z/15)*15),z=z%360,z>180&&(z-=360),z<-180&&(z+=360),b.updateClip(d.clipId,{rotation:Math.round(z)}),c()}}},onUp:()=>{let v=R;if(d){let b=d.type==="body"&&!d.moved?d.drillTo:"";d=null,m=[],v.scheduleSave(),v.commitUndoBatch(),b&&(v.setDrillInId(b),v.selectClip(b)),c();return}if(f){let b=f;f=null;let C=Math.min(b.startX,b.endX),V=Math.min(b.startY,b.endY),k=Math.max(b.startX,b.endX),P=Math.max(b.startY,b.endY),j=k-C,F=P-V;if(j<4&&F<4){b.modKey||v.selectClip(""),c();return}let B=e(),W=r()?.getContext?.("2d"),U=B.meta,_=i(),D=[];for(let z of B.layers||[]){if(z.hidden||$e(B.layers||[],z)||z.type==="color-bg"||z.type==="audio"||z.type==="group"||_<z.start||_>=z.start+z.duration)continue;let Y=Ge(z,U,W,t());Y&&Y.x<k&&Y.x+Y.w>C&&Y.y<P&&Y.y+Y.h>V&&D.push(z.id)}v.selectClips(D,b.modKey?"append":"set"),c()}},cancel:()=>{d=null,f=null,m=[]},marqueeState:y,alignGuides:g}};var Rd=E({tag:"studio-project-view",mixins:[to("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:l.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:l.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:l.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:l.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:l.number({defaultValue:0,sync:"studioDoc"}),assetsReady:l.boolean({defaultValue:!1,sync:"studioDoc"}),assets:l.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:l.array({defaultValue:[],sync:"studioDoc"}),selectedClip:l.object({defaultValue:null,sync:"studioDoc"}),playing:l.boolean({defaultValue:!1,sync:"studioDoc"}),loop:l.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:l.string({defaultValue:"",sync:"studioDoc"}),pages:l.array({defaultValue:[],sync:"studioDoc"}),activePage:l.number({defaultValue:0,sync:"studioDoc"}),exporting:l.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:l.number({defaultValue:0,sync:"studioDoc"}),exportTotal:l.number({defaultValue:0,sync:"studioDoc"}),exportPct:l.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:l.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:l.number({defaultValue:0,sync:"studioDoc"}),renderProgress:l.object({defaultValue:null,sync:"studioDoc"}),renders:l.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:l.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:l.string({defaultValue:"project",sync:"studioDoc"}),renderFps:l.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:l.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:l.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:l.boolean({defaultValue:!1,sync:"studioDoc"}),modal:l.string({defaultValue:"",sync:"studioDoc"}),modalPayload:l.object({defaultValue:{},sync:"studioDoc"}),tool:l.string({defaultValue:"select",sync:"studioDoc"}),zoom:l.number({defaultValue:0,sync:"studioDoc"}),safeGuide:l.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:l.boolean({defaultValue:!1,sync:"studioDoc"}),saving:l.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:l.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:l.number({defaultValue:0,sync:"studioDoc"}),canUndo:l.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:l.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:l.string({defaultValue:"",sync:"studioDoc"}),redoLabel:l.string({defaultValue:"",sync:"studioDoc"}),templateInfo:l.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:l.boolean({defaultValue:!0,sync:"studioDoc"}),phone:l.boolean({defaultValue:!1}),now:0,_clock:l.number({reactive:!1,defaultValue:0}),_canvasCtl:l.object({reactive:!1,defaultValue:null}),_io:l.object({reactive:!1,defaultValue:null})},async connected(){let e=R;this._canvasCtl=Pd({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=o=>this._canvasCtl.onMove(o),i=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",i),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",i)]),this._io=new IntersectionObserver(o=>{o[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.phone=Ee.width<600,this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview()),Ee.subscribe(o=>{this.phone=o.width<600})]),!!(await dt()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?nt(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let i=e.currentTarget.closest(".project-view-root");if(i===null)return;let o=`phone-${t}`,s=i.classList.contains(o);i.classList.toggle(o,!s)},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return R.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await R.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel()},_drawPreview(){let e=R;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),i=e.resolvedTimeline();!t||!i||(t.width=i.meta.width,t.height=i.meta.height,dr(t.getContext("2d"),i,e.playheadNow(),e.assets))},_onAssetDragOver(e){_i(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=Si(e.dataTransfer);t&&(e.preventDefault(),R.dropAssets(t))},_onRecorded(e){return R.addRecording(e.detail||{})},_onImageExport(e){return R.exportImage(e.detail||{})},_onKey(e){let t=R,i=e.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let o=e.metaKey||e.ctrlKey;if(o&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(o&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!o&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let i=48,o=Math.max(0,e.clientWidth-i),s=Math.max(0,e.clientHeight-i);return o===0||s===0?1:Math.min(o/t.width,s/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,i){this._canvasCtl.onHandleDown(e,t,i)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=R,i=this.timeline,o=this.querySelector("canvas");if(!i||!o)return;let s=o.getBoundingClientRect();if(!s.width||!s.height)return;let n=i.meta,r={x:(e.clientX-s.left)*(n.width/s.width),y:(e.clientY-s.top)*(n.height/s.height)},c=fi(i,o.getContext("2d"),t.assets,r,t.playheadNow());c&&(e.preventDefault(),t.selectClip(c.id),et(c,{x:e.clientX,y:e.clientY},{onRename:async d=>{let f=await ee.prompt("Rename layer",{value:d.name||""});f!=null&&t.updateClip(d.id,{name:f.trim()||null})}}))},render(){let e=R;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:i}=t,o=Rr(i.width,i.height),s=this.project?.kind||"video",n=s==="carousel",r=s==="image",c=r||n,d=this.zoom>0,f=d?`width:${i.width*this.zoom}px;height:${i.height*this.zoom}px;`:`aspect-ratio:${i.width}/${i.height};`;return a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${m=>this._togglePhonePanel(m,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${Md({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:Id({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:i,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:m=>this.querySelector(m)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${Ed({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?qe(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${d?"is-zoomed":""}"
                @mousedown=${m=>this._onCanvasDown(m)}
                @contextmenu=${m=>this._onCanvasContextMenu(m)}
                @dragover=${m=>this._onAssetDragOver(m)}
                @drop=${m=>this._onAssetDrop(m)}>
                <div class="canvas-frame" style=${f}>
                  <canvas style="background:${i.background||"#000"};"></canvas>
                  ${wd({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(m,y)=>this._onBodyDown(m,y),handleDown:(m,y,g)=>this._onHandleDown(m,y,g)}})}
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
              ${Ad({meta:i,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:this.phone,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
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
    `}});q("lc-badge",$a);q("lc-container",wa);q("lc-divider",ka);q("lc-draggable",_a);q("lc-droparea",Sa);q("lc-flex",Ta);q("lc-icon",ja);q("lc-card",Oa);q("lc-color-picker",za);q("lc-dropdown",Na);q("lc-empty-state",qa);q("lc-join",Ua);q("lc-label",Ha);q("lc-form",sl);q("lc-input",nl);q("lc-list-row",rl);q("lc-media-card",al);q("lc-modal",ll);q("lc-number-input",cl);q("lc-popover",dl);q("lc-progress-bar",ul);q("lc-segmented",pl);q("lc-sidebar-section",ml);q("lc-slider",fl);q("lc-split-pane",hl);q("lc-switch",bl);q("lc-tabs",vl);q("lc-tag",yl);q("lc-select",xl);q("lc-textarea",$l);q("lc-tile",wl);q("lc-toolbar",kl);q("lc-tooltip",_l);q("lc-link",Tl);q("lc-button",Cl);q("lc-editable",Ml);q("lc-tree",El);q("lc-tree-item",Al);q("studio-captions-panel",zl);q("studio-carousel-filmstrip",Ll);q("studio-design-swap-modal",Wl);q("studio-filter-strip",Yl);q("studio-filter-stack",Gl);q("studio-font-picker",Xl);q("studio-image-export-modal",Ql);q("studio-insert-browser",dc);q("studio-layer-panel",hc);q("studio-projects-view",vc);q("studio-props-editor",Ec);q("studio-save-snippet-modal",Ac);q("studio-screen-recorder",Ic);q("studio-snippet-fill-modal",Pc);q("studio-template-fill-strip",Rc);q("studio-inspector",Qc);q("studio-template-swap-modal",Jc);q("studio-templates-view",id);q("studio-tl-filmstrip",cd);q("studio-timeline-view",$d);q("studio-project-view",Rd);el(e=>e==="lc-accordion"?import("./accordion-2O5RTPQ7.js").then(t=>q("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-2AZBYBKP.js").then(t=>q("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-D7BRJKWJ.js").then(t=>q("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-JV7DL42M.js").then(t=>q("lc-week-hours",t.default)):Promise.resolve());var Od=Symbol("light.jsonSchema"),_f=new Set(["string","number","integer","boolean","array","object","null"]),Sf=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),Tf=new Set([...Sf,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),Ce=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),ho=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Cf=(e,t)=>{switch(t){case"null":return e===null;case"object":return Ce(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},go=(e,t)=>e?`${e}.${t}`:t,Mf=(e,t)=>`${e}[${t}]`,ue=(e,t,i)=>({code:t,message:e?`${e}: ${i}`:i}),bo=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,r)=>bo(n,t[r]));let i=e,o=t,s=Object.keys(i);return s.length!==Object.keys(o).length?!1:s.every(n=>ho(o,n)&&bo(i[n],o[n]))},jd=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},Ef=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},Af=e=>{switch(e){case"string":return l.string();case"number":case"integer":return l.number();case"boolean":return l.boolean();case"array":return l.array();case"object":return l.object();default:return l.any()}},Qt=(e,t)=>{if(!Ce(e))return{problem:`schema must be an object at ${t}`};let i=e;for(let _ of Object.keys(i))if(!Tf.has(_))return{problem:`unsupported keyword ${_} at ${t}`};for(let _ of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let D=i[_];if(D!==void 0&&!(typeof D=="number"&&Number.isFinite(D)))return{problem:`malformed ${_} at ${t}`}}if(typeof i.multipleOf=="number"&&i.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let _ of["minLength","maxLength","minItems","maxItems"]){let D=i[_];if(D!==void 0&&!(typeof D=="number"&&Number.isInteger(D)&&D>=0))return{problem:`malformed ${_} at ${t}`}}let o=null;if(i.pattern!==void 0){if(typeof i.pattern!="string")return{problem:`malformed pattern at ${t}`};try{o=new RegExp(i.pattern)}catch(_){let D=_ instanceof Error?_.message:String(_);return{problem:`pattern at ${t} does not compile: ${D}`}}}let s=null;if(i.type!==void 0){if(typeof i.type=="string")s=[i.type];else if(Array.isArray(i.type)){let _=i.type;if(!_.every(D=>typeof D=="string"))return{problem:`malformed type at ${t}`};s=_}else return{problem:`malformed type at ${t}`};if(s.length===0)return{problem:`malformed type at ${t}`};for(let _ of s)if(!_f.has(_))return{problem:`unsupported type "${_}" at ${t}`}}let n=!1;if(i.nullable!==void 0){if(typeof i.nullable!="boolean")return{problem:`malformed nullable at ${t}`};n=i.nullable}let r=n||s!==null&&s.includes("null"),c=null,d;if(i.properties!==void 0){if(!Ce(i.properties))return{problem:`malformed properties at ${t}`};c=[],d={};for(let[_,D]of Object.entries(i.properties)){let z=Qt(D,`${t}.properties.${_}`);if("problem"in z)return z;c.push([_,z]),d[_]=z.descriptor}}let f=null;if(i.required!==void 0){if(!Array.isArray(i.required))return{problem:`malformed required at ${t}`};let _=i.required;if(!_.every(D=>typeof D=="string"))return{problem:`malformed required at ${t}`};f=_}let m=null;if(i.enum!==void 0){if(!Array.isArray(i.enum))return{problem:`malformed enum at ${t}`};m=i.enum}let y=ho(i,"const"),g=i.const,$=null;if(i.items!==void 0){if(Array.isArray(i.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!Ce(i.items))return{problem:`malformed items at ${t}`};let _=Qt(i.items,`${t}.items`);if("problem"in _)return _;$=_}let I=null;if(i.additionalProperties!==void 0)if(typeof i.additionalProperties=="boolean")I=i.additionalProperties;else if(Ce(i.additionalProperties)){let _=Qt(i.additionalProperties,`${t}.additionalProperties`);if("problem"in _)return _;I=_}else return{problem:`malformed additionalProperties at ${t}`};let M=_=>{let D=i[_];if(D===void 0)return{nodes:null,problem:null};if(!Array.isArray(D))return{nodes:null,problem:`malformed ${_} at ${t}`};let z=D,Y=[];for(let J=0;J<z.length;J+=1){let ie=Qt(z[J],`${t}.${_}[${J}]`);if("problem"in ie)return{nodes:null,problem:ie.problem};Y.push(ie)}return{nodes:Y,problem:null}},A=M("anyOf");if(A.problem)return{problem:A.problem};let u=M("oneOf");if(u.problem)return{problem:u.problem};let p=M("allOf");if(p.problem)return{problem:p.problem};let h=i.minimum,x=i.maximum,w=i.exclusiveMinimum,v=i.exclusiveMaximum,b=i.multipleOf,C=i.minLength,V=i.maxLength,k=i.minItems,P=i.maxItems,j=new Set(c?c.map(([_])=>_):[]),F=(_,D)=>{if(s!==null&&!s.some(z=>Cf(_,z))&&!(n&&_===null))return ue(D,"type",`must be ${Ef(s)}`);if(y&&!bo(_,g))return ue(D,"const",`must equal ${jd(g)}`);if(m!==null&&!m.some(z=>bo(_,z)))return ue(D,"enum",`must be one of ${jd(m)}`);if(typeof _=="string"){let z=[..._].length;if(C!==void 0&&z<C)return ue(D,"minLength",`must be at least ${C} characters`);if(V!==void 0&&z>V)return ue(D,"maxLength",`must be at most ${V} characters`);if(o!==null&&!o.test(_))return ue(D,"pattern",`must match ${o}`)}if(typeof _=="number"&&Number.isFinite(_)){if(h!==void 0&&_<h)return ue(D,"minimum",`must be at least ${h}`);if(x!==void 0&&_>x)return ue(D,"maximum",`must be at most ${x}`);if(w!==void 0&&_<=w)return ue(D,"exclusiveMinimum",`must be greater than ${w}`);if(v!==void 0&&_>=v)return ue(D,"exclusiveMaximum",`must be less than ${v}`);if(b!==void 0){let z=_/b;if(Math.abs(z-Math.round(z))>1e-9)return ue(D,"multipleOf",`must be a multiple of ${b}`)}}if(Array.isArray(_)){if(k!==void 0&&_.length<k)return ue(D,"minItems",`must have at least ${k} items`);if(P!==void 0&&_.length>P)return ue(D,"maxItems",`must have at most ${P} items`);if($!==null)for(let z=0;z<_.length;z+=1){let Y=$.check(_[z],Mf(D,z));if(Y)return Y}}if(Ce(_)){if(f!==null){for(let z of f)if(!ho(_,z))return ue(go(D,z),"required","required")}if(c!==null){for(let[z,Y]of c)if(ho(_,z)){let J=Y.check(_[z],go(D,z));if(J)return J}}if(I!==null&&I!==!0){for(let z of Object.keys(_))if(!j.has(z)){if(I===!1)return{code:"additionalProperties",message:D?`${D}: extra key: ${z}`:`extra key: ${z}`};let Y=I.check(_[z],go(D,z));if(Y)return Y}}}if(A.nodes!==null&&!A.nodes.some(Y=>Y.check(_,D)===null))return ue(D,"anyOf","must match at least one schema in anyOf");if(u.nodes!==null){let z=u.nodes.filter(Y=>Y.check(_,D)===null).length;if(z!==1)return ue(D,"oneOf",`must match exactly one schema in oneOf (matched ${z})`)}if(p.nodes!==null)for(let z of p.nodes){let Y=z.check(_,D);if(Y)return Y}return null},H={nullable:r,customValidator:_=>{let D=F(_,"");return D?[D.code,D.message]:[null,_]}},W=s===null?null:s.filter(_=>_!=="null"),U;if(W===null||W.length===0)U=l.any(H);else if(W.length===1){let _=W[0];switch(_){case"string":U=l.string(H);break;case"number":case"integer":U=l.number({...H,...h!==void 0?{min:h}:{},...x!==void 0?{max:x}:{},..._==="integer"?{integer:!0}:{}});break;case"boolean":U=l.boolean(H);break;case"array":U=l.array({...H,...$!==null?{itemType:$.descriptor}:{}});break;case"object":U=l.object({...H,...d!==void 0?{props:d}:{}});break;default:U=l.any(H)}}else U=l.union({...H,types:W.map(_=>Af(_))});return{descriptor:If(U,i),check:F}},If=(e,t)=>{let i=t;try{i=structuredClone(t)}catch{i=t}return Object.defineProperty(e,Od,{value:i,enumerable:!0,configurable:!0}),e},Xs=e=>{let t=Qt(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},Dd=(e,t)=>{let i=Xs(e);if("problem"in i)return{ok:!1,problem:i.problem};let o=i.type.validate(t);return o.valid?{ok:!0,value:o.value}:{ok:!1,problem:typeof o.details=="string"?o.details:o.error??"invalid"}},Qs=e=>Ce(e)&&"$type"in e,_t=e=>Ce(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,Pf=e=>{try{return structuredClone(e)}catch{return e}},Rf=(e,t)=>{let i={...e};return typeof t.title=="string"&&(i.title=t.title),typeof t.description=="string"&&(i.description=t.description),i},jf=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,Js=(e,t)=>{let i={},o=[];for(let[s,n]of Object.entries(e)){let r=In(n),c=vo(r,go(t,s));if(_t(c))return{problem:c.problem};i[s]=c,r.required===!0&&o.push(s)}return{properties:i,required:o}},Of=(e,t)=>{if(Qs(e))return vo(e,t);if(Ce(e)){let i=Js(e,t);return _t(i)?i:{type:"object",properties:i.properties,...i.required.length>0?{required:i.required}:{}}}return{problem:`malformed itemType at ${t}`}},vo=(e,t)=>{if(!Qs(e))return{problem:`descriptor must be an object at ${t}`};let i=e,o=i[Od];if(o!==void 0)return Pf(o);if(i.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(i.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(i.fieldType==="file"||i.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof i.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let s;switch(i.$type){case"any":s={};break;case"string":s={type:"string"},Array.isArray(i.enum)&&(s.enum=[...i.enum]);break;case"number":s={type:i.integer===!0?"integer":"number"},typeof i.min=="number"&&(s.minimum=i.min),typeof i.max=="number"&&(s.maximum=i.max);break;case"boolean":s={type:"boolean"};break;case"array":{if(s={type:"array"},i.itemType!==void 0){let r=Of(i.itemType,`${t}.items`);if(_t(r))return r;s.items=r}typeof i.minItems=="number"&&(s.minItems=i.minItems),typeof i.maxItems=="number"&&(s.maxItems=i.maxItems);break}case"object":{if(s={type:"object"},i.props!==void 0){if(!Ce(i.props))return{problem:`malformed props at ${t}`};let r=Js(i.props,`${t}.properties`);if(_t(r))return r;s.properties=r.properties,r.required.length>0&&(s.required=r.required)}break}case"union":{let r=Array.isArray(i.types)?i.types:[],c=[];for(let d=0;d<r.length;d+=1){let f=vo(r[d],`${t}.anyOf[${d}]`);if(_t(f))return f;c.push(f)}s={anyOf:c};break}default:return{problem:`unsupported type "${String(i.$type)}" at ${t}`}}let n=Rf(s,i);return i.nullable===!0?jf(n):n},zd=e=>{if(Qs(e))return vo(e,"$");if(Ce(e)){let t=Js(e,"$.properties");return _t(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var Df=/^[A-Za-z0-9_.-]{1,128}$/,zf=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),Nd=globalThis,St=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Ld=e=>St(e)&&typeof e.$type=="string",Bd=e=>St(e)&&typeof e.registerTool=="function",qd=e=>St(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,Lf=()=>{let e=Nd.document;if(!St(e))return null;let t=e.modelContext;return Bd(t)?t:null},Ff=()=>{let e=Nd.window;if(!St(e))return null;let t=e.toolManager;return Bd(t)?t:null},Vf=()=>{let e=Ff();if(e!==null)return{kind:"v2",registerTool:(i,o)=>e.registerTool(i,o)};let t=Lf();return t!==null?{kind:"v1",registerTool:(i,o)=>t.registerTool(i,o)}:null};var Fd=(e,t,i)=>{let o=zd(e);if(qd(o))throw new Error(`webmcp: tool "${t}" has ${i} JSON Schema cannot express: ${o.problem}`);return o},Vd=(e,t,i)=>{if(St(e)&&!Ld(e)){let o=Object.keys(e),s=Object.values(e);if(!(s.some(Ld)||s.length>0&&!o.some(r=>zf.has(r)))){let r=Xs(e);if(qd(r))throw new Error(`webmcp: tool "${t}" has ${i} schema that cannot be checked: ${r.problem}`);return Fd(r.type,t,i)}}return Fd(e,t,i)},Nf=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},Bf=e=>{if(typeof e.name!="string"||!Df.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=Vd(e.input,e.name,"an input"),i=e.output===void 0?void 0:Vd(e.output,e.name,"an output"),o=Nf(e.annotations),s=async(c,d)=>{let f=Dd(t,c);if(!f.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${f.problem}`);return await e.execute(c,{signal:d?.signal??new AbortController().signal})},n={name:e.name,description:e.description,inputSchema:t,execute:s};e.title!==void 0&&(n.title=e.title),i!==void 0&&(n.outputSchema=i),o!==void 0&&(n.annotations=o);let r={description:e.description,inputSchema:t,outputSchema:i??{}};return e.title!==void 0&&(r.title=e.title),o!==void 0&&(r.annotations=o),{v1:n,v2:{name:e.name,naturalLanguageProperties:r,execute:s}}},Ud=(e,t={})=>{let i=Vf();if(i===null)return()=>{};let o=e.map(r=>Bf(r)),s=o.map(()=>new AbortController),n=()=>{for(let r of s)r.abort()};t.signal?.aborted?n():t.signal?.addEventListener("abort",n,{once:!0});for(let r=0;r<o.length;r+=1){let c=s[r],d=i.kind==="v2"?o[r].v2:o[r].v1;c.signal.aborted||i.registerTool(d,{signal:c.signal})}return n};var yo=e=>e!==null&&typeof e=="object"?e:{},Tt=(e,t)=>{let i=e[t];return typeof i=="string"?i:""},qf=e=>(e?.layers??[]).map(t=>({id:t.id,type:t.type,start:t.start??0,duration:t.duration??0,...typeof t.text=="string"?{text:t.text}:{}})),Uf=e=>({slug:e.slug,name:e.name,kind:e.kind||"video",updatedAt:e.updatedAt??null}),Hd=e=>{let t=new Map,i=async o=>{let s=t.get(o);if(s!==void 0)return s;for(let n of await e.listProjects({kinds:["video"]})){let r=await e.renderStatus(n.slug);if(r.rendering===o||(r.renders??[]).some(c=>c.id===o))return n.slug}return null};return[{name:"list_projects",title:"List video projects",description:"List the person's video projects, newest first.",input:{},annotations:{readOnly:!0},execute:async()=>({projects:(await e.listProjects({kinds:["video"]})).map(Uf)})},{name:"describe_project",title:"Describe a video project",description:"Read a video project's layers, duration and canvas size by its slug.",input:{slug:l.string({required:!0})},annotations:{readOnly:!0},execute:async o=>{let s=Tt(yo(o),"slug").trim(),n=await e.readProject({slug:s}),r=n.timeline?.meta;return{slug:n.slug,name:n.project.name,kind:n.project.kind||"video",duration:r?.duration??0,size:{width:r?.width??0,height:r?.height??0},layers:qf(n.timeline)}}},{name:"make_project",title:"Make a video project",description:"Create a video project, blank or from a template, and answer its slug.",input:{name:l.string({required:!0}),template:l.string(),format:l.string()},annotations:{readOnly:!1,consequential:!1},execute:async o=>{let s=yo(o),n=Tt(s,"template").trim(),r=Tt(s,"format").trim(),c=await e.createProject({name:Tt(s,"name").trim(),kind:"video",...n.length>0?{templateId:n}:{},...r.length>0?{format:r}:{}});return{slug:c.slug,kind:c.kind||"video",ok:c.ok!==!1}}},{name:"render",title:"Render a video",description:"Start rendering a video project in the app; it runs in the background and takes time. Answer its render id and poll render_status for completion.",input:{slug:l.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:o=>{let s=Tt(yo(o),"slug").trim(),n=e.startProjectRender({slug:s});return t.set(n.id,s),{id:n.id,slug:s,started:n.started!==!1}}},{name:"render_status",title:"Render status",description:"Report whether a render has finished, and its entry once it has, by the id a render call answered.",input:{id:l.string({required:!0})},annotations:{readOnly:!0},execute:async o=>{let s=Tt(yo(o),"id").trim(),n=await i(s);if(n===null)return{id:s,slug:null,rendering:!1,render:null};let r=await e.renderStatus(n);return{id:s,slug:n,rendering:r.rendering===s,render:(r.renders??[]).find(c=>c.id===s)??null}}}]};var Wd=Fn({name:"tools",connected(){this.$own(Ud(Hd(N)))}});var Kd={"/":{name:"video-projects",title:"Video",view:"video-projects-page"},"/project/:slug":{name:"video-project",title:"Video",view:"video-project-page"},"/templates":{name:"video-templates",title:"Video",view:"video-templates-page"}};var Hf=()=>{let e=document.getElementById("video-dialogs");return e===null&&(e=document.createElement("div"),e.id="video-dialogs",document.body.append(e)),e},Yd=()=>{let e=Lo.value,t=Hf();if(e===null){t.replaceChildren();return}let i=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${i?"Confirm":"Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${i?"":'<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${i&&e.danger?"danger":"primary"}">${i?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let o=t.querySelector(".video-dialog-text");o!==null&&(o.textContent=e.text);let s=t.querySelector(".video-dialog-input");s!==null&&e.kind==="prompt"&&(s.value=e.value,s.placeholder=e.placeholder);let n=t.querySelector("lc-modal");n!==null&&(n.open=!0);let r=()=>{i?ee.settle(!0):ee.settle(s===null?e.value:s.value)},c=()=>ee.settle(i?!1:null);t.querySelector(".video-dialog-cancel")?.addEventListener("click",c),t.querySelector(".video-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",c),s!==null&&s.addEventListener("keydown",d=>{d.key==="Enter"&&r()}),s?.focus()},Gd=!1,Xd=()=>{Gd||(Gd=!0,Lo.subscribe(Yd),Yd())};Xd();var Zs=class extends oe{render(){let t=Vn.value,i=t?.name==="video-project",o=t?.name==="video-templates";return a`
      <main class="video-app ${i?"editing":"browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${()=>ii("/")}>Video</button>
          <span class="video-spacer"></span>
          ${i?a`<button class="video-link" @click=${()=>this._pick()}>Pick media</button>`:""}
          <button class="video-link ${o?"on":""}" @click=${()=>ii("/templates")}>Templates</button>
          <button class="video-link ${Wf(t)?"on":""}" @click=${()=>ii("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
        <video-screen-recorder></video-screen-recorder>
      </main>
    `}async _pick(){let t=await ba();if(t.length===0){ee.message("No media picked.",{kind:"info"});return}for(let i of t)await R.insertItem({id:`asset:${i.uri}`,kind:"asset",label:i.name,icon:"image",category:i.kind,asset:{uri:i.uri,kind:i.kind,ext:i.ext}})}};function Wf(e){return e?.name==="video-projects"}oe.register("app-root",Zs);var en=class extends oe.props({slug:l.string({defaultValue:""})}){render(){return a`<div class="video-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};oe.register("video-project-page",en);var tn=class extends oe{render(){return a`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`}};oe.register("video-projects-page",tn);var Kf=[{value:"none",label:"No sound"},{value:"mic",label:"Microphone"},{value:"system",label:"System"}],Yf=e=>{let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},on=class extends oe{render(){if(!X.open.value)return a``;let t=X.state.value,i=t?.state==="recording",o=X.unavailable.value,s=X.error.value,n=X.busy.value,r=t?.seconds??0;return a`
      <lc-modal size="md" ?open=${!0}
        .closeOnBackdropClick=${!i}
        .closeOnEscape=${!i}
        @modal-close=${()=>{i||ss()}}>
        <div slot="header" class="video-recorder-title">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Record screen
        </div>

        <div class="video-recorder-body">
          ${o!==""?a`<p class="video-recorder-note">${o}</p>`:a`
              <lc-segmented size="sm" .options=${Kf} .value=${X.audio.value} ?disabled=${i||n}
                @change=${c=>{X.audio.value=c.detail.value}}></lc-segmented>
              <p class="video-recorder-elapsed">${i?`Recording \xB7 ${Yf(r)}`:"Ready"}</p>
            `}
          ${s!==""?a`<p class="video-recorder-error">${s}</p>`:""}
        </div>

        <div slot="footer" class="video-recorder-actions">
          ${i?a`
              <lc-button class="video-recorder-stop" danger size="sm" ?disabled=${n}
                @click=${()=>ga()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop
              </lc-button>
            `:a`
              <lc-button class="video-recorder-cancel" ghost size="sm" @click=${()=>ss()}>Cancel</lc-button>
              <lc-button class="video-recorder-start" primary size="sm" ?disabled=${o!==""||n}
                @click=${()=>ha()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start
              </lc-button>
            `}
        </div>
      </lc-modal>
    `}};oe.register("video-screen-recorder",on);var sn=class extends oe{render(){return a`<div class="video-page"><studio-templates-view></studio-templates-view></div>`}};oe.register("video-templates-page",sn);var Gf={app:ya,models:[],seeds:[],controllers:[{name:"studio-doc",controller:R},{name:"studio",controller:N},{name:"tools",controller:Wd}],routes:Kd,views:["app-root","dialogs","project-page","projects-page","screen-recorder","templates-page"]},Qd=Gf;var Xf=(e,t,i,o)=>import("./indexeddb-PI6QLI5X.js").then(async s=>{qn("indexeddb")||Nn("indexeddb",s.default);let n=Bn("indexeddb",{name:e,appStore:t,version:1,models:i,isDefaultAdapter:o});return await n.init(),n}),xo=class extends Kn{name="indexeddb";open(t,i,o,s,n){return Xf(o.length>0?o:n?t.name:t.name+":"+i,i,s,n)}};var nn="MODEL:GET",rn="MODEL:QUERY",an="MODEL:COUNT",ln="MODEL:EXISTS",cn="MODEL:FACETS",dn="MODEL:ADD",un="MODEL:ADD_MANY",pn="MODEL:EDIT",mn="MODEL:REMOVE",fn="MODEL:REMOVE_MANY";var Qf="abcdefghijklmnopqrstuvwxyz0123456789",Jd=()=>{let e="";for(let t=0;t<15;t++)e+=Qf[Math.floor(Math.random()*36)];return e},Zd=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},Jf=Zd,eu=Jd,hn=(e={})=>{Jf=e.request??Zd,eu=e.makeId??Jd};var gn=()=>eu();var ye=e=>{let t={};for(let[i,o]of e)t[i]=o;return t},$o=(e,t)=>{let i=new Map;return ri(e,(o,s)=>{s.relationship&&i.set(o,s)}),i.size===0?t:ye(Object.entries(t).flatMap(([o,s])=>{let n=i.get(o);return n===void 0?[[o,s]]:n.belongs?s===void 0?[[o,s]]:[[o,n.relationship==="belongs_many"&&Array.isArray(s)?s.map(Be):Be(s)]]:[]}))},Zf=(e,t)=>{let i=[];return ri(e,(o,s)=>{if(t[o]!==void 0||s.defaultValue===void 0||s.relationship&&!s.belongs)return;let n=s.defaultValue;i.push([o,typeof n=="function"?n():n&&typeof n=="object"?structuredClone(n):n])}),i.length===0?t:ye([...Object.entries(t),...i])},tu=(e,t)=>{let i=new Set;return ri(e,(o,s)=>{s.immutable&&o!=="id"&&i.add(o)}),i.size===0?t:ye(Object.entries(t).filter(([o])=>!i.has(o)))},eh=e=>(e?ni(e,"id"):void 0)?.$type==="number",iu=(e,t,i=null)=>t.id!==void 0&&t.id!==null?t:i!==null?ye([...Object.entries(t),["id",i()]]):eh(e)?t:ye([...Object.entries(t),["id",gn()]]),ou=(e,t,i)=>{let o=t in e?e[t]:void 0,s=Zf(o,$o(o,i)),{valid:n,errors:r}=li(e,t,s,{operation:"add"});if(!n)throw new ai(t,r);return s},su=(e,t,i,o,s)=>{let n=t in e?e[t]:void 0,r=$o(n,ye([...Object.entries(i),...Object.entries(o),["id",s]])),{valid:c,errors:d}=li(e,t,r,{operation:"edit"});if(!c)throw new ai(t,d);return r};var nu=null;var th=e=>typeof e=="string"&&e.startsWith("data:"),ih=e=>{let[t="",i=""]=e.split(","),o=t.match(/:(.*?);/)?.[1]||"application/octet-stream",s=atob(i),n=new Uint8Array(s.length);for(let r=0;r<s.length;r++)n[r]=s.charCodeAt(r);return new Blob([n],{type:o})},ru=async(e,t,i)=>{let o=th(t)?ih(t):t;return o instanceof Blob?(await e.upload(o,i)).url:t},oh=(e,t,i)=>new Promise((o,s)=>{let n=[...t],r=t.length;r===0&&o(n),t.forEach((c,d)=>{ru(e,c,i).then(f=>{n[d]=f,r-=1,r===0&&o(n)},s)})}),bn=async(e,t,i)=>{if(!nu||!e)return i;let o=nu,s=[];for(let n of Object.keys(e)){if(n.startsWith("$"))continue;let r=ni(e,n).fieldType,c=i[n];r==="file"?s.push([n,await ru(o,c,{field:n,model:t})]):r==="files"&&Array.isArray(c)&&s.push([n,await oh(o,c,{field:n,model:t})])}return ye([...Object.entries(i),...s])};async function vn(e,t,i,o,s){if(s.length===0)return o;let n=Ie(t,i);if(!n)return Ne.emit({type:"model_not_found",model:i}),o;let r=[];for(let c of s){let d=Oo(n,c);if(!d){Ne.emit({type:"relationship_not_found",model:i,relationship:c});continue}if(!d.relationship){Ne.emit({type:"not_a_relationship",model:i,field:c});continue}try{r.push([c,await nh(e,t,i,o,c,d)])}catch(f){si.emit({type:"relationship_load_failed",model:i,relationship:c,error:f}),r.push([c,d.many?[]:null])}}return ye([...Object.entries(o),...r])}async function au(e,t,i,o,s){if(!s||s.length===0||!o||o.length===0)return o;let n=Ie(t,i);if(!n)return o;let r=[],c=[];for(let f of s){let m=Oo(n,f);m?.polymorphic&&m?.relationship==="belongs"?r.push(f):c.push(f)}let d=o.map(f=>ye(Object.entries(f)));if(c.length>0){let f=[];for(let m of d)f.push(vn(e,t,i,m,c));d=await Promise.all(f)}for(let f of r){let m=`${f}Type`,y=[];for(let $=0;$<d.length;$++)y.push(null);let g=new Map;for(let $=0;$<d.length;$++){let I=d[$],M=I[m],A=Be(I[f]);if(!M||!A||!Ie(t,M))continue;let u=g.get(M);u===void 0&&(u=new Map,g.set(M,u));let p=String(A),h=u.get(p);h===void 0?u.set(p,[$]):h.push($)}await Promise.all([...g.entries()].map(async([$,I])=>{let M=await e.getAll($,{where:{id:{in:[...I.keys()]}}});for(let A of M)for(let u of I.get(String(A.id))??[])y[u]=A})),d=d.map(($,I)=>{let M=[f,y[I]];return ye([...Object.entries($),M])})}return d}async function nh(e,t,i,o,s,n){let{relationship:r,targetModel:c,many:d,polymorphic:f}=n;if(r==="belongs"&&f){let g=Be(o[s]);if(!g)return null;let $=`${s}Type`,I=o[$];return I?Ie(t,I)?e.get(I,g):(Ne.emit({type:"polymorphic_model_not_found",model:i,field:s,targetModel:I}),null):(Ne.emit({type:"polymorphic_type_missing",model:i,field:s,typeField:$}),null)}let m=c;if(r==="belongs"){let g=Be(o[s]);return g?e.get(m,g):null}if(r==="belongs_many"){let g=o[s];return!Array.isArray(g)||g.length===0?[]:e.getAll(m,{where:{id:{in:g.map(Be)}}})}return r==="many"?e.getAll(m,{where:Do(i,o,n)}):r==="one"?(await e.getAll(m,{where:Do(i,o,n),limit:1}))[0]??null:(Ne.emit({type:"unknown_relationship_type",relationship:n.relationship}),d?[]:null)}var wo=e=>e===void 0?{}:e,ko=e=>e,lu=e=>({[nn]:async({model:t,id:i,opts:o})=>{let s=wo(o);return await e().get(t,i??s.where??null,s)},[rn]:async({model:t,opts:i})=>await e().query(t,wo(i)),[an]:async({model:t,opts:i})=>await e().count(t,wo(i)),[ln]:async({model:t,where:i})=>await e().exists(t,i),[cn]:async({model:t,fields:i,opts:o})=>await e().facets(t,i,wo(o)),[dn]:async({model:t,row:i,opts:o})=>await e().add(t,i,ko(o)),[un]:async({model:t,rows:i,opts:o})=>await e().addMany(t,i,ko(o)),[pn]:async({model:t,id:i,patch:o,opts:s})=>await e().edit(t,i,o,ko(s)),[mn]:async({model:t,id:i,opts:o})=>await e().remove(t,i,ko(o)),[fn]:async({model:t,where:i})=>await e().removeAll(t,i)}),yn=e=>{let t=lu(()=>e);return(i,o,s={})=>t[i]({model:o,...s})};var rh=e=>typeof e=="string"||typeof e=="number",cu=e=>Object.fromEntries(Object.entries(e)),xn=(e,t,i,o)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(i,o)},du=(e,t)=>{let i=e instanceof Error?e:new Error(String(e));return Reflect.set(i,"index",t),i},uu=(e,t)=>Object.fromEntries(Object.entries(e).filter(([i])=>i!==t)),_o=e=>e===void 0?{}:e,So=e=>e===void 0?{}:e,ah=(...e)=>ye(e.flatMap(t=>Object.entries(t)));function pu({models:e,databases:t={},defaultAdapter:i="indexeddb",changed:o=s=>oi.emit(s)}){let s=o??(()=>{}),n=new Map,r=new Map,c=()=>{r.clear();for(let[h,x]of Object.entries(e)){if(h.startsWith("$"))continue;let w=x.$extension?`ext:${x.$extension}`:x.$store||i,v=Ie(t,w);v||console.warn(`[store] no "${w}" database for model "${h}"; using "${i}"`),n.set(h,v?w:i)}},d=h=>{let x=n.get(h),w=x?Ie(t,x):void 0;if(!w)throw new Error(`Model "${h}" is not mapped to any database. Registered models: ${[...n.keys()].join(", ")}`);return w},f=h=>{let x=y(h)?.$shadow;return x?Ie(t,x)??null:null},m=h=>{let x=r.get(h);if(x)return x;let w=y(h),v=d(h);for(let b of Un(w))v=b(v,{model:h,schema:w,store:p,shadow:f(h),changed:s});return r.set(h,v),v},y=h=>Ie(e,h),g=(h,x)=>y(h)?.$hooks?.[x],$=(h,x,w)=>{s({model:h,action:x,row:w})},I=(h,x,w={})=>({model:h,store:p,operation:x,...w}),M=async(h,x,w,v)=>{let b=g(h,x);if(!b)return w;let C=await xn(x,b,w,v);return C??w},A=async(h,x,w,v)=>{let b=g(h,x);b&&await xn(x,b,w,v)},u=async(h,x,w)=>{let v=y(h),b=await M(h,"beforeAdd",cu(x),I(h,"add",{importing:!!w.importing})),C=m(h),V=C.nextId,k=iu(v,b,typeof V=="function"?()=>V.call(C,h,b):null);return bn(v,h,ou(e,h,k))},p={models:e,databases:t,defaultAdapter:i,adapterFor:m,baseAdapterFor:d,shadowFor:f,addDatabase(h,x){t[h]=x,c()},addModels(h){for(let x of Object.keys(h))x in e||(e[x]=h[x]);c()},supportsOperator(h,x){let w=m(h),v=w.supportsOperator;return typeof v=="function"?v.call(w,x):!1},async get(h,x,w){let v=w===void 0?{}:w,b=m(h),C=null,V=v.locale?{locale:v.locale}:{};if(rh(x))C=await b.get(h,x,V);else if(x&&typeof x=="object"){let P={where:x,order:v.order,limit:1,total:!1};v.locale&&(P.locale=v.locale);let{rows:j}=await b.query(h,P),F=j[0]??null;C=F;let B=y(h)?.$heavy??[];F&&B.some(H=>!(H in F))&&(C=await b.get(h,F.id,V)??F)}if(!C)return null;let k=v.includes??[];return k.length&&(C=await vn(p,e,h,C,k)),v.fields?.length?Wn([C],[...v.fields,...k])[0]:C},async query(h,x){let w=_o(x);Hn(w);let{includes:v}=w,b=uu(w,"includes"),{rows:C,total:V}=await m(h).query(h,b);return{rows:v?.length?await au(p,e,h,C,v):C,total:V}},async getAll(h,x){let w=cu(_o(x));return w.total=!1,(await p.query(h,w)).rows},async count(h,x){let w=_o(x);return w.locale===void 0?m(h).count(h,w.where):m(h).count(h,w.where,{locale:w.locale})},async exists(h,x){let w=m(h),v=w.exists;return typeof v=="function"?v.call(w,h,x):await w.count(h,x)>0},async facets(h,x,w){let v=m(h),b=v.facets;return typeof b=="function"?b.call(v,h,x,_o(w)):{}},async add(h,x,w){let v=So(w),b=await u(h,x,v),C=await m(h).insert(h,b,v);return $(h,"add",C),await A(h,"afterAdd",C,I(h,"add",{importing:!!v.importing})),C},async addMany(h,x,w){let v=So(w),b=m(h),C=[];for(let[j,F]of x.entries())try{C.push(await u(h,F,v))}catch(B){throw du(B,j)}let V=[],k=b.insertMany;if(typeof k=="function")V=await k.call(b,h,C,v);else for(let[j,F]of C.entries())try{V.push(await b.insert(h,F,v))}catch(B){throw du(B,j)}let P=I(h,"add",{importing:!!v.importing});for(let j of V)$(h,"add",j);for(let j of V)await A(h,"afterAdd",j,P);return V},async edit(h,x,w,v){let b=So(v),C=y(h),V=m(h),k=I(h,"edit",{id:x}),P=await M(h,"beforeEdit",ah($o(C,tu(C,w)),{id:x}),k),j=await V.get(h,x);if(!j)throw new Error(`Record ${x} not found in model "${h}"`);let F=await bn(C,h,su(e,h,j,P,x)),B=uu(P,"id"),H;b.importing!==void 0?H=b.direct!==void 0?{importing:b.importing,direct:b.direct,patch:B}:{importing:b.importing,patch:B}:H=b.direct!==void 0?{direct:b.direct,patch:B}:{patch:B};let W=await V.update(h,F,H);return $(h,"edit",W),await A(h,"afterEdit",W,k),W},async remove(h,x,w){let v=So(w),b=m(h),C=I(h,"remove",{id:x}),V=g(h,"beforeRemove"),k=V||g(h,"afterRemove")?await b.get(h,x):null;return V&&await xn("beforeRemove",V,k,C)===!1?!1:(await b.delete(h,x,v),$(h,"remove",k??{id:x}),await A(h,"afterRemove",k,C),!0)},async removeAll(h,x){let w=await p.getAll(h,{where:x,fields:["id"]}),v=0;for(let b of w)await p.remove(h,b.id)&&(v+=1);return v},async truncate(h){let x=m(h),w=x.truncate;typeof w=="function"&&await w.call(x,h)},async runAfterAdd(h,x){await A(h,"afterAdd",x,I(h,"add"))},async exportData(){let h={};for(let x of n.keys())h[x]=(await d(x).query(x,{})).rows;return h},async importData(h){for(let[x,w]of Object.entries(h)){if(!n.has(x)){console.warn(`[store] import skips "${x}": no such model`);continue}Array.isArray(w)&&w.length&&await p.addMany(x,w,{importing:!0})}},async close(){for(let h of Object.values(t))await h.close()}};return c(),p}var mu=async(e,t,i=!1)=>{let o=Yn(e),s={};for(let r of Gn(e,t,i))s[r.store]=await r.type.open(e.app,r.store,r.at,o,r.store==="main");let n=pu({models:o,databases:s,defaultAdapter:"main"});return hn({request:yn(n)}),n};var To=class{open(t,i,o){return mu(t,i,o)}};var fu=(e,t)=>{let i=[],o=0,s=0;for(let n=0;n<e.length;n++){let r=e[n];r==="["||r==="("?o++:r==="]"||r===")"?o--:r===t&&o===0&&(i.push(e.slice(s,n)),s=n+1)}return i.push(e.slice(s)),i},$n=e=>{if(typeof e!="string"||!e)return null;let t=fu(e,":"),i=[];for(let m of t){let y=i[i.length-1];y!==void 0&&y.includes("[")&&!lh(y)?i[i.length-1]=`${y}:${m}`:i.push(m)}let o=i.pop(),s=i;if(o===void 0||o==="")return null;let n=!1;o.startsWith("!")?(n=!0,o=o.slice(1)):o.endsWith("!")&&(n=!0,o=o.slice(0,-1));let r=!1;o.startsWith("-")&&o.length>1&&!o.startsWith("-[")&&(r=!0,o=o.slice(1));let c=o,d=null,f=fu(o,"/");if(f.length>1){let m=f[f.length-1];(/^\d+(?:\.\d+)?$/.test(m)||/^\[.*\]$/.test(m))&&(d=m.startsWith("[")?m.slice(1,-1):m,c=f.slice(0,-1).join("/"))}return{raw:e,variants:s,important:n,negative:r,base:o,stem:c,modifier:d}},lh=e=>{let t=0;for(let i of e)i==="["?t++:i==="]"&&t--;return t<=0},Ct=e=>{let t="",i=0;for(let o=0;o<e.length;o++){let s=e[o];e.slice(o,o+4).toLowerCase()==="url("&&i++,i>0&&s===")"&&i--,s==="\\"&&e[o+1]==="_"?(t+="_",o++):s==="_"&&i===0?t+=" ":t+=s}return ch(t)},ch=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,Q=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let i=/^([a-z-]+):(.+)$/.exec(t);return i&&!i[1].startsWith("--")&&dh.has(i[1])?{type:i[1],value:Ct(i[2])}:{type:null,value:Ct(t)}},dh=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var bu=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,uh=new Set(["transparent","currentColor","inherit"]),ph=e=>bu.test(e)||uh.has(e),mh=e=>bu.test(e),Mt=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",fh=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},hh=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let i=Number(t[1])/Number(t[2])*100;return`${Number(i.toFixed(6))}%`};function Le(e,t={},i={}){let{keywords:o={},fractions:s=!0,arbitraryTypes:n=["length","size","percentage"]}=i;if(o[e]!==void 0)return o[e];if(t[e]!==void 0)return t[e];let r=fh(e);if(r!==null)return r;if(s){let d=hh(e);if(d!==null)return d}let c=Q(e);return c&&(c.type===null||n.includes(c.type))?c.type===null&&mh(c.value)&&!c.value.startsWith("var(")?null:c.value:null}var Jt=(e,t,i)=>{let o=t===void 0?{}:t;if(o[e]!==void 0)return o[e];let s=Q(e);return s?i!==null?i(s.value,s.type):s.value:null},hu=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},gu=(e,t)=>{if(e[t]!==void 0)return hu(e[t]);let i=t.split("-");for(let o=i.length-1;o>0;o--){let s=i.slice(0,o).join("-"),n=i.slice(o).join("-"),r=e[s];if(r&&typeof r=="object"&&r[n]!==void 0)return hu(r[n])}return null},wn=(e,t)=>{if(t==null)return e;let i=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${i}, transparent)`},Co=(e,t,i,o={})=>{let s=gu(o,e),n=s!==null?s:gu(i,e);if(n!==null)return wn(n,t);let r=Q(e);return r&&(r.type==="color"||r.type===null&&ph(r.value))?wn(r.value,t):null},Et=(e,t={})=>{let i=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let s=Number(e);if(s<=i*2)return String(s/100)}let o=Q(e);return o&&(o.type===null||o.type==="number"||o.type==="percentage")?o.value:null};function _e(e,t={}){let i=t.keywords===void 0?{}:t.keywords;if(i[e]!==void 0)return i[e];if(/^\d+$/.test(e))return e;let o=Q(e);return o&&(o.type===null||o.type==="number")?o.value:null}var Re=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,gh={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},bh=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),Mo=e=>Array.isArray(e)?e.join(","):e,it=(e,t)=>{let i=Mo(t);return e.map(o=>`${o}:${i}`)},ot=" > :not([hidden]) ~ :not([hidden])",vh={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},yh={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},kn=class{constructor(t,i){this.prefix=t,this.fn=i,this.order=0}},S=(e,t)=>new kn(e,t),vu=e=>{let t=(u,p)=>h=>{if(h.negative&&!p.negative)return null;let x=Le(h.restBase,e.spacing,p);return x===null?null:it(u,h.negative?Re(x):x)},i=(u,p)=>h=>{if(h.negative)return null;let x=Co(h.restStem,h.modifier,e.colors,p);return x===null?null:it(u,x)},o=(u,p,h,x)=>w=>{if(w.negative&&!h.negative)return null;let v=w.restBase===""?"DEFAULT":w.restBase,b=Jt(v,p,x);return b===null?null:w.negative?typeof b=="string"?it(u,Re(b)):null:it(u,b)},s=(u,p,h)=>[S(u,t([p],h)),S(`${u}x`,t([`${p}-left`,`${p}-right`],h)),S(`${u}y`,t([`${p}-top`,`${p}-bottom`],h)),S(`${u}t`,t([`${p}-top`],h)),S(`${u}r`,t([`${p}-right`],h)),S(`${u}b`,t([`${p}-bottom`],h)),S(`${u}l`,t([`${p}-left`],h))],n=u=>p=>{if(p.negative)return null;if(p.restBase==="")return it(u,"1px");if(/^\d+(?:\.\d+)?$/.test(p.restBase))return it(u,`${p.restBase}px`);let h=Q(p.restBase);return h&&(h.type==="length"||h.type==="line-width"||h.type===null&&Mt(h.value))?it(u,h.value):null},r=(u,p,h)=>x=>{if(x.negative)return null;let w=h?Et(x.restBase):_e(x.restBase);return w===null?null:[`${u}:${p}(${w})`]},c=(u,p)=>h=>{let x=null;if(/^\d+(?:\.\d+)?$/.test(h.restBase))x=`${h.restBase}deg`;else{let w=Q(h.restBase);w&&(w.type===null||w.type==="angle")&&(x=w.value)}return x===null?null:(h.negative&&(x=Re(x)),p?[`${u}:${p}(${x})`]:[`${u}:${x}`])},d=u=>{let p=e.fontSize[u.restStem];if(p!==void 0){let x=Array.isArray(p)?p[0]:p,w=Array.isArray(p)?p[1]??null:null,b=(u.modifier!==null?Le(u.modifier,e.spacing):null)??w;return b?[`font-size:${x}`,`line-height:${b}`]:[`font-size:${x}`]}let h=Q(u.restBase);return h&&(h.type==="length"||h.type==="absolute-size"||h.type==="relative-size"||h.type===null&&Mt(h.value))?[`font-size:${h.value}`]:null},f=u=>p=>{if(p.negative)return null;let h=Co(p.restStem,p.modifier,e.colors);return h===null?null:u==="from"?[`--tw-gradient-from:${h}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:u==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${h}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${h}`]},m=[S("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),S("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),S("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),S("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),S("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),S("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),S("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),S("z",u=>{let p=_e(u.restBase,{keywords:{auto:"auto",...e.zIndex}});return p===null?null:[`z-index:${u.negative?Re(p):p}`]}),S("order",u=>{let p=_e(u.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return p===null?null:[`order:${u.negative?Re(p):p}`]}),S("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),S("flex",u=>{let p=Q(u.restBase);return p?[`flex:${p.value}`]:null}),S("grow",u=>{let p=_e(u.restBase);return p===null?null:[`flex-grow:${p}`]}),S("shrink",u=>{let p=_e(u.restBase);return p===null?null:[`flex-shrink:${p}`]}),S("grid-cols",u=>{if(u.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-columns:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-columns:${p.value}`]:null}),S("grid-rows",u=>{if(u.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-rows:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-rows:${p.value}`]:null}),S("col-span",u=>u.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-column:span ${u.restBase} / span ${u.restBase}`]:null),S("col-start",u=>{let p=_e(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-start:${p}`]}),S("col-end",u=>{let p=_e(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-end:${p}`]}),S("col",u=>{if(u.restBase==="auto")return["grid-column:auto"];let p=Q(u.restBase);return p?[`grid-column:${p.value}`]:null}),S("row-span",u=>u.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-row:span ${u.restBase} / span ${u.restBase}`]:null),S("row-start",u=>{let p=_e(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-start:${p}`]}),S("row-end",u=>{let p=_e(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-end:${p}`]}),S("row",u=>{if(u.restBase==="auto")return["grid-row:auto"];let p=Q(u.restBase);return p?[`grid-row:${p.value}`]:null}),S("gap",t(["gap"],{})),S("gap-x",t(["column-gap"],{})),S("gap-y",t(["row-gap"],{})),S("space-x",u=>{let p=Le(u.restBase,e.spacing);return p===null?null:{decls:[`margin-left:${u.negative?Re(p):p}`],childSelector:ot,keyframes:null}}),S("space-y",u=>{let p=Le(u.restBase,e.spacing);return p===null?null:{decls:[`margin-top:${u.negative?Re(p):p}`],childSelector:ot,keyframes:null}}),S("divide-x",u=>u.restBase===""?{decls:["border-left-width:1px"],childSelector:ot,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-left-width:${u.restBase}px`],childSelector:ot,keyframes:null}:null),S("divide-y",u=>u.restBase===""?{decls:["border-top-width:1px"],childSelector:ot,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-top-width:${u.restBase}px`],childSelector:ot,keyframes:null}:null),S("divide",u=>{let p=Co(u.restStem,u.modifier,e.colors,e.borderColor);return p===null?null:{decls:[`border-color:${p}`],childSelector:ot,keyframes:null}}),S("columns",u=>{let p=_e(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`columns:${p}`]})],y=[];for(let u of m)y.push(u);for(let u of s("p","padding",{}))y.push(u);for(let u of s("m","margin",{negative:!0,keywords:{auto:"auto"}}))y.push(u);let g=[S("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),S("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),S("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),S("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),S("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),S("max-w",u=>{if(u.negative)return null;let p=/^screen-(.+)$/.exec(u.restBase);if(p&&e.screens[p[1]])return[`max-width:${e.screens[p[1]]}`];let h=e.maxWidth[u.restBase];if(h!==void 0)return[`max-width:${h}`];let x=Le(u.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return x===null?null:[`max-width:${x}`]}),S("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),S("text",d),S("text",i(["color"],e.textColor)),S("font",o(["font-weight"],e.fontWeight,{},(u,p)=>p==="number"||p===null&&/^\d+$/.test(u)?u:null)),S("font",o(["font-family"],e.fontFamily,{},(u,p)=>p==="family-name"||p==="generic-name"||p===null?u:null)),S("leading",u=>{let p=e.lineHeight[u.restBase];if(p!==void 0)return[`line-height:${p}`];let h=Le(u.restBase,e.spacing,{fractions:!1});return h===null?null:[`line-height:${h}`]}),S("tracking",o(["letter-spacing"],e.letterSpacing,{negative:!0},null)),S("line-clamp",u=>{let p=_e(u.restBase);return p===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${p}`]}),S("indent",t(["text-indent"],{negative:!0})),S("decoration",i(["text-decoration-color"],{})),S("decoration",u=>{if(u.restBase==="auto")return["text-decoration-thickness:auto"];if(u.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(u.restBase))return[`text-decoration-thickness:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Mt(p.value))?[`text-decoration-thickness:${p.value}`]:null}),S("underline-offset",u=>{if(/^\d+$/.test(u.restBase))return[`text-underline-offset:${u.restBase}px`];let p=Q(u.restBase);return p?[`text-underline-offset:${p.value}`]:null}),S("bg",i(["background-color"],e.backgroundColor)),S("bg",u=>{let p=Q(u.restBase);return p?p.type==="url"||p.type==="image"||/^url\(/.test(p.value)?[`background-image:${p.value}`]:p.type==="length"||p.type==="size"?[`background-size:${p.value}`]:p.type==="position"?[`background-position:${p.value}`]:null:null}),S("from",f("from")),S("via",f("via")),S("to",f("to")),S("border",n(["border-width"])),S("border",i(["border-color"],e.borderColor)),S("border-x",n(["border-left-width","border-right-width"])),S("border-x",i(["border-left-color","border-right-color"],e.borderColor)),S("border-y",n(["border-top-width","border-bottom-width"])),S("border-y",i(["border-top-color","border-bottom-color"],e.borderColor)),S("border-t",n(["border-top-width"])),S("border-t",i(["border-top-color"],e.borderColor)),S("border-r",n(["border-right-width"])),S("border-r",i(["border-right-color"],e.borderColor)),S("border-b",n(["border-bottom-width"])),S("border-b",i(["border-bottom-color"],e.borderColor)),S("border-l",n(["border-left-width"])),S("border-l",i(["border-left-color"],e.borderColor)),S("border-spacing",t(["border-spacing"],{})),S("rounded",o(["border-radius"],e.borderRadius,{},null)),S("rounded-t",o(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),S("rounded-r",o(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),S("rounded-b",o(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),S("rounded-l",o(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),S("rounded-tl",o(["border-top-left-radius"],e.borderRadius,{},null)),S("rounded-tr",o(["border-top-right-radius"],e.borderRadius,{},null)),S("rounded-br",o(["border-bottom-right-radius"],e.borderRadius,{},null)),S("rounded-bl",o(["border-bottom-left-radius"],e.borderRadius,{},null)),S("outline",u=>{if(/^\d+$/.test(u.restBase))return[`outline-width:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Mt(p.value))?[`outline-width:${p.value}`]:null}),S("outline",i(["outline-color"],{})),S("outline-offset",u=>{let p=null;if(/^\d+$/.test(u.restBase))p=`${u.restBase}px`;else{let h=Q(u.restBase);h&&(p=h.value)}return p===null?null:[`outline-offset:${u.negative?Re(p):p}`]}),S("shadow",o(["box-shadow"],e.boxShadow,{},(u,p)=>p===null||p==="shadow"?u:null)),S("ring",u=>{let p=null;return u.restBase===""?p="3px":/^\d+$/.test(u.restBase)&&(p=`${u.restBase}px`),p===null?null:[`box-shadow:0 0 0 ${p} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),S("ring",i(["--tw-ring-color"],{})),S("opacity",u=>{let p=Et(u.restBase);return p===null?null:[`opacity:${p}`]}),S("blur",u=>{let p=Jt(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`filter:blur(${Mo(p)})`]}),S("brightness",r("filter","brightness",!0)),S("contrast",r("filter","contrast",!0)),S("saturate",r("filter","saturate",!0)),S("hue-rotate",c("filter","hue-rotate")),S("drop-shadow",u=>{let p=Jt(u.restBase===""?"DEFAULT":u.restBase,e.dropShadow,null);return p===null?null:[`filter:drop-shadow(${Mo(p)})`]}),S("backdrop-blur",u=>{let p=Jt(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`backdrop-filter:blur(${Mo(p)})`]}),S("backdrop-brightness",r("backdrop-filter","brightness",!0)),S("backdrop-contrast",r("backdrop-filter","contrast",!0)),S("backdrop-saturate",r("backdrop-filter","saturate",!0)),S("backdrop-opacity",r("backdrop-filter","opacity",!0)),S("transition",u=>{let p=yh[u.restBase===""?"DEFAULT":u.restBase];if(p===void 0){let h=Q(u.restBase);return h?[`transition-property:${h.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${p}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),S("duration",u=>{if(/^\d+$/.test(u.restBase))return[`transition-duration:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-duration:${p.value}`]:null}),S("delay",u=>{if(/^\d+$/.test(u.restBase))return[`transition-delay:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-delay:${p.value}`]:null}),S("ease",o(["transition-timing-function"],e.transitionTimingFunction,{},null)),S("animate",u=>{if(u.restBase==="none")return["animation:none"];let p=vh[u.restBase];if(p)return{decls:[`animation:${p[0]}`],childSelector:null,keyframes:p[1]};let h=Q(u.restBase);return h?[`animation:${h.value}`]:null}),S("translate-x",u=>{let p=Le(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-x:${u.negative?Re(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),S("translate-y",u=>{let p=Le(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-y:${u.negative?Re(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),S("rotate",c("rotate",null)),S("scale",u=>{let p=Et(u.restBase);return p===null?null:[`scale:${p}`]}),S("scale-x",u=>{let p=Et(u.restBase);return p===null?null:[`scale:${p} 1`]}),S("scale-y",u=>{let p=Et(u.restBase);return p===null?null:[`scale:1 ${p}`]}),S("skew-x",c("transform","skewX")),S("skew-y",c("transform","skewY")),S("cursor",u=>{if(bh.has(u.restBase))return[`cursor:${u.restBase}`];let p=Q(u.restBase);return p?[`cursor:${p.value}`]:null}),S("will-change",u=>{let p=Q(u.restBase);return p?[`will-change:${p.value}`]:null}),S("caret",i(["caret-color"],{})),S("accent",i(["accent-color"],{})),S("placeholder",i(["color"],{})),S("fill",i(["fill"],{})),S("stroke",i(["stroke"],{})),S("stroke",u=>{if(/^\d+$/.test(u.restBase))return[`stroke-width:${u.restBase}`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type==="number"||p.type===null&&Mt(p.value))?[`stroke-width:${p.value}`]:null}),S("aspect",u=>{let p=Q(u.restBase);return p?[`aspect-ratio:${p.value}`]:null}),S("object",u=>{let p=Q(u.restBase);return p?[`object-position:${p.value}`]:null}),S("content",u=>{let p=Q(u.restBase);return p?[`content:${p.value}`]:null}),S("align",u=>{let p=Q(u.restBase);return p?[`vertical-align:${p.value}`]:null}),S("list",u=>{let p=Q(u.restBase);return p?[`list-style-type:${p.value}`]:null})];for(let u of g)y.push(u);let $=new Map,I=0;for(let[u,p]of Object.entries(gh))$.set(u,{decls:p.split(";"),childSelector:null,keyframes:null,order:I++});for(let u of y)u.order=I++;let M=u=>{let p=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(u);return p?{decls:[`${p[1]}:${p[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:I}:null};return{match:u=>{if(!u.negative&&!u.modifier){let p=$.get(u.base);if(p)return p}for(let p of y){let h=null;if(u.base===p.prefix?h="":u.base.startsWith(`${p.prefix}-`)&&(h=u.base.slice(p.prefix.length+1)),h===null)continue;let x=u.stem===p.prefix?"":u.stem.startsWith(`${p.prefix}-`)?u.stem.slice(p.prefix.length+1):h,w=p.fn({raw:u.raw,variants:u.variants,important:u.important,negative:u.negative,base:u.base,stem:u.stem,modifier:u.modifier,restBase:h,restStem:x});if(w!==null)return Array.isArray(w)?{decls:w,childSelector:null,keyframes:null,order:p.order}:{decls:w.decls,childSelector:w.childSelector,keyframes:w.keyframes,order:p.order}}return u.base.startsWith("[")?M(u.base):null}}};var _n=e=>{let t="";for(let i=0;i<e.length;i++){let o=e[i];i===0&&/\d/.test(o)?t+=`\\3${o} `:/[a-zA-Z0-9_-]/.test(o)?t+=o:t+=`\\${o}`}return t},Eo={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},yu={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},xu={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},$u=e=>{let t=i=>parseInt(e[i]??"",10)||0;return(i,o)=>{let s=[],n="",r=[],c=0;for(let m of i){if(Eo[m]!==void 0){n+=Eo[m];continue}if(yu[m]!==void 0){n+=yu[m];continue}if(e[m]!==void 0){r.push(`(min-width: ${e[m]})`),c=Math.max(c,t(m));continue}if(m.startsWith("max-")&&e[m.slice(4)]!==void 0){let y=m.slice(4);r.push(`(max-width: ${parseInt(e[y]??"",10)-.02}px)`),c=Math.max(c,1e5+(1e5-t(y)));continue}if(xu[m]!==void 0){let[y,g]=xu[m];r.push(y),c=Math.max(c,g);continue}if(m==="dark"){s.push(":root.dark");continue}if(m==="ltr"||m==="rtl"){s.push(`[dir="${m}"]`);continue}if(m.startsWith("group-")){let y=Eo[m.slice(6)];if(y===void 0)return null;s.push(`.group${y}`);continue}if(m.startsWith("peer-")){let y=Eo[m.slice(5)];if(y===void 0)return null;s.push(`.peer${y} ~`);continue}if(m.startsWith("aria-")){let y=m.slice(5);y.startsWith("[")&&y.endsWith("]")?n+=`[aria-${Ct(y.slice(1,-1))}]`:n+=`[aria-${y}="true"]`;continue}if(m.startsWith("data-")){let y=m.slice(5);y.startsWith("[")&&y.endsWith("]")?n+=`[data-${Ct(y.slice(1,-1))}]`:n+=`[data-${y}]`;continue}if(m.startsWith("[")&&m.endsWith("]")){let y=Ct(m.slice(1,-1));if(!y.includes("&"))return null;let g=`.${_n(o)}${n}`,$=y.replaceAll("&",g);return{selector:s.length?`${s.join(" ")} ${$}`:$,medias:r,weight:c}}return null}let d=`.${_n(o)}${n}`;return{selector:s.length?`${s.join(" ")} ${d}`:d,medias:r,weight:c}}};var Ao=e=>{let t=new Map,i=new Set;for(let n of e){n.keyframes&&i.add(n.keyframes);let r=n.medias.join(" and "),c=t.get(r);c||t.set(r,c={weight:n.weight,rules:[]}),c.weight=Math.max(c.weight,n.weight),c.rules.push(n)}let o=Array.from(t.entries()).sort((n,r)=>n[0]===""?-1:r[0]===""?1:n[1].weight-r[1].weight||(n[0]<r[0]?-1:1)),s=[...Array.from(i).sort()];for(let[n,r]of o){r.rules.sort((d,f)=>d.order-f.order||(d.cls<f.cls?-1:d.cls>f.cls?1:0));let c=r.rules.map(d=>{let f=d.important?d.decls.map(m=>`${m} !important`).join(";"):d.decls.join(";");return`${d.selector}{${f}}`});n===""?s.push(...c):s.push(`@media ${n}{${c.join("")}}`)}return s.join(`
`)};var xh=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,Io=e=>typeof e=="string"&&xh.test(e.trim()),Sn=(e={})=>{let t={};for(let[i,o]of Object.entries(e?.color??{}))Io(o)&&(t[i]=`var(--color-${i})`);for(let[i,o]of Object.entries(e?.text??{}))i==="color"||t[i]||!Io(o)||(t[i]=`var(--text-${i})`);return t},$h=e=>{let t={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"&&/^[\d.]+(?:rem|px|em)$/.test(o.trim())&&(t[i]=`var(--text-${i})`);return t},Fe=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),wu={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:Fe("surface"),accent:Fe("accent"),inverse:Fe("inverse"),primary:Fe("primary"),secondary:Fe("secondary"),success:Fe("success"),danger:Fe("danger"),warning:Fe("warning"),info:Fe("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},wh={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},Me={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...wh,...wu},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},Zt=(e,t,i=()=>!0)=>{let o={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"&&i(s,n)&&(o[s]=`var(--${t}-${s})`);return o},kh=e=>{let t={};for(let[i,o]of Object.entries(e))typeof o=="string"&&!i.startsWith("on-")&&!e[`on-${i}`]&&(t[`on-${i}`]=`var(--color-on-${i})`);return t},_h=e=>{let t={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"?t[i]=o:typeof o=="number"&&(t[i]=String(o));return t},ei=(e={},t={})=>{let i=t.palette===void 0?null:t.palette,o=Sn(e),s=Sn({color:e?.color}),n=i!==null?{...i,...Me.colors}:{...Me.colors};for(let[r,c]of Object.entries({...o,...kh(s)})){let d=n[r];n[r]=d&&typeof d=="object"?{...d,DEFAULT:c}:c}return{...Me,screens:{...Me.screens,..._h(e?.screens)},colors:n,spacing:{...Me.spacing,...Zt(e?.spacing,"spacing")},borderRadius:{...Me.borderRadius,...Zt(e?.radius,"radius")},boxShadow:{...Me.boxShadow,...Zt(e?.shadow,"shadow")},lineHeight:{...Me.lineHeight,...Zt(e?.leading,"leading")},fontSize:{...Me.fontSize,...$h(e?.text)},fontFamily:{...Me.fontFamily,...Zt(e?.font,"font",(r,c)=>r!=="google"&&r!=="size"&&!/^\d/.test(c)&&!Io(c))}}};var Tn=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var ku=(e={})=>{let t=e.theme===void 0?ei():e.theme,i=e.safelist===void 0?[]:e.safelist,o=vu(t),s=$u(t.screens),n=new Map,r=f=>{if(n.has(f))return n.get(f)??null;let m=c(f);return n.set(f,m),m},c=f=>{let m=$n(f);if(!m)return null;let y=o.match(m);if(!y)return null;let g=s(m.variants,f);return g?{cls:f,selector:y.childSelector!==null?g.selector+y.childSelector:g.selector,medias:g.medias,weight:g.weight,decls:y.decls,order:y.order,important:m.important,keyframes:y.keyframes===null?void 0:y.keyframes}:null};return{compile:r,generate:(f=[])=>{let m=[],y=[],g=[],$=new Set;for(let I of[...i,...f]){if($.has(I))continue;$.add(I);let M=r(I);M?(m.push(I),g.push(M)):y.push(I)}return{css:Ao(g),matched:m,unknown:y}},stringify:Ao,theme:t}};var _u=(e,t={})=>{let i=t.doc??globalThis.document,o=t.raf??(b=>requestAnimationFrame(b)),s=t.preflight??!0,n=new Set,r=[],c=null,d=!1,f=null,m=()=>c||(c=i.querySelector("style[data-tw-runtime]"),c||(c=i.createElement("style"),c.setAttribute("data-tw-runtime",""),i.head.appendChild(c)),c),y=()=>{d=!1;let b=e.stringify(r),C=s?`${Tn}
${b}`:b;m().textContent=C},g=()=>{d||(d=!0,o(y))},$=b=>{if(n.has(b))return;n.add(b);let C=e.compile(b);C?(r.push(C),g()):/[:[/]/.test(b)&&/[a-z]/i.test(b)&&!/^[a-z]+\/[a-z.+-]+$/.test(b)&&console.warn(`[tw] unknown class: ${b}`)},I=b=>{for(let C of b)$(C)},M=b=>{if(b.classList)for(let C of b.classList)$(C)},A=b=>{if(M(b),b.querySelectorAll)for(let C of b.querySelectorAll("[class]"))M(C)},u=b=>{for(let C of b)if(C.type==="attributes")M(C.target);else for(let V of C.addedNodes)V.nodeType===1&&A(V)},p={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},h=typeof WeakSet<"u"?new WeakSet:null,x=b=>{!b||h?.has(b)||(h?.add(b),A(b),f?.observe(b,p))};return{start:()=>{typeof MutationObserver<"u"&&(f=new MutationObserver(u)),x(i.documentElement),g()},stop:()=>{f?.disconnect(),f=null},addClasses:I,flush:y,seen:n,unknown:()=>[...n].filter(b=>!e.compile(b))}};var Po=class{runtime=null;start(t){if(this.runtime!==null)return;let i=ku({theme:ei(t)}),o=_u(i);o.start(),this.runtime=o}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await Xn(Qd,{adapters:[new xo],stores:new To,utilities:new Po});
