import{a as ja,b as Ae}from"./chunk-VN7HKSGO.js";import{a as G}from"./chunk-R54NYNV6.js";import{A as vi,B as R,a as we,b as ot,c as Ln,d as Sa,e as Ma,f as Ta,g as Ca,h as Wn,i as Kn,j as Yn,k as hi,l as gi,m as Tt,n as pt,o as mt,p as Ea,q as de,r as Ct,s as bi,t as Aa,u as Ia,v as Gn,w as Pa,x as Xn,y as Ra,z as yi}from"./chunk-UKJFIWBT.js";import{j as $a,k as ka,l as _a}from"./chunk-NITQFV2Q.js";import"./chunk-E6TYPEML.js";import{$ as di,$a as Mt,Aa as en,Ba as Bn,Ca as ua,Ea as pa,Fa as Un,Ga as Hn,Ha as ma,Ia as fa,S as Qr,W as Jr,X as Zr,Xa as ha,Y as ea,Ya as ga,Z as ut,Za as ba,_ as ve,a as yr,aa as Dn,ab as V,b as je,ba as ta,c as vr,ca as ui,d as Ne,da as pi,e as wr,ea as na,f as xr,g as $r,h as kr,ha as sa,i as Ve,ia,j as $n,ja as oa,k as _r,ka as ra,l as Sr,m as Mr,n as Tr,na as mi,o as Tn,oa as aa,p as Cn,pa as zn,q as oi,qa as Fn,r as nt,ra as Nn,s as Ar,t as Ir,ta as Oe,u as Pr,v as Rr,w as Fr,wa as la,x as On,y as it,z as dt,za as St}from"./chunk-PXCJWQFP.js";import{a as kn,b as _n,c as tt,i as qe,j as ii,k as Sn,l as Mn,m as Cr,n as Er}from"./chunk-HWQGQL4F.js";import{c as ca,d as da,e as Zt,g as Vn,h as qn,k as _t,l as ya,m as va,o as fi,p as wa,q as xa}from"./chunk-Q6HAU2TW.js";import{e as si,h as jr,j as Or,o as ri,p as Dr,q as Lr,s as zr,t as ai,u as te}from"./chunk-POGLCZHN.js";import{a as fr,d as c,j as D,m as a,o as br,r as re,s as P,t as ue}from"./chunk-RU6LJ6EQ.js";import{c as be,d as hr,e as gr}from"./chunk-W3AUBLU2.js";import{a as ce}from"./chunk-HYY52EYC.js";import{Aa as ci,Ba as kt,Ca as Kr,Da as Yr,Ea as Rn,Fa as Gr,Ga as ct,Ha as jn,I as Xt,Ia as Jt,Ja as ae,L as Qt,La as Xr,M as Br,Q as li,aa as st,f as Nr,fa as En,ha as Ur,ka as An,ma as Me,n as Vr,o as xt,r as qr,ua as $t,wa as In,xa as Hr,ya as Wr,za as Pn}from"./chunk-37ZY6SUA.js";import"./chunk-LVRRAJ5F.js";import"./chunk-SQE76S5B.js";var wi=class{values={};string(t){let n=this.values[t];return typeof n=="string"?n:void 0}flag(t){return this.values[t]===!0}list(t){let n=this.values[t];return Array.isArray(n)?n.filter(s=>typeof s=="string"):[]}},xi=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new wi;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let n=t.locales??[];if(this.locales=n.length>0?[...n]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=si(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let s={};s.main={};let i=t.stores??{};for(let r of Object.keys(i))s[r]=i[r]??{};this.stores=s,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let o=t.profiles??{};for(let r of Object.keys(o))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=o,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},Oa=e=>new xi(e);var rt=(e,t,n)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,n),()=>e.removeEventListener?.(t,n);if(typeof e.on=="function"){let s=e.on(t,n);return typeof s=="function"?s:()=>{}}throw new TypeError("port has no addEventListener or on")};var Ep=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},s=JSON.parse(JSON.stringify(e)??"{}");if(typeof s=="object"&&s!==null&&!Array.isArray(s)){let i=s;for(let o of Object.keys(i))t[o]=i[o]}return t},Ap=e=>{let t=new Error(e.message);t.name=e.name;for(let n of Object.keys(e))n!=="name"&&n!=="message"&&Reflect.set(t,n,e[n]);return t},Qn=e=>e.data,Da=(e,t)=>({dispose:rt(e,"message",s=>{let i=Qn(s);if(typeof i!="object"||i===null)return;let o=i;if(o.kind!=="request"||typeof o.id!="string"||typeof o.name!="string")return;let r=o.id,l=o.name,d=o.payload,m=g=>e.postMessage(g),f=t[l];if(typeof f!="function"){m({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let v={progress:g=>e.postMessage({kind:"progress",id:r,value:g})};Promise.resolve().then(()=>f(d,v)).then(g=>m({kind:"response",id:r,ok:!0,value:g}),g=>m({kind:"response",id:r,ok:!1,error:Ep(g)}))})}),Jn=(e,t={})=>{let n=t.timeoutMs??5e3,s=t.idPrefix??"",i=0,o=!1,r=new Map,l=_=>{let w=r.get(_);if(w)return r.delete(_),w.timer!==null&&clearTimeout(w.timer),w},d=rt(e,"message",_=>{let w=Qn(_);if(typeof w!="object"||w===null)return;let u=w;if(typeof u.id!="string")return;if(u.kind==="progress"){let h=r.get(u.id);h&&h.onProgress?.(u.value);return}if(u.kind!=="response")return;let p=l(u.id);p&&(u.ok?p.resolve(u.value):p.reject(Ap(u.error??{name:"Error",message:"the request failed"})))}),m=()=>{if(o)return;o=!0;let _=[...r.values()];r.clear();for(let w of _)w.timer!==null&&clearTimeout(w.timer),w.reject(new Error(`rpc: closed with request "${w.name}" in flight`));d()},f=rt(e,"error",m),v=rt(e,"messageerror",m),g=(_,w,u={})=>{if(o)return Promise.reject(new Error(`rpc: request "${_}" sent after close`));let p=`${s}${i++}`,h=u.timeoutMs??n;return new Promise((y,k)=>{let x={name:_,resolve:y,reject:k,timer:null,onProgress:u.onProgress};h>0&&(x.timer=setTimeout(()=>{let b=l(p);b&&b.reject(new Error(`rpc: request "${_}" timed out after ${h}ms`))},h)),r.set(p,x);try{e.postMessage({kind:"request",id:p,name:_,payload:w},u.transfer)}catch(b){let T=l(p);T&&T.reject(b instanceof Error?b:new Error(String(b)))}})},$=(_,w,u={})=>{e.postMessage({kind:"request",id:`${s}${i++}`,name:_,payload:w},u.transfer)},S=()=>{f(),v()};return{request:g,post:$,close:()=>{m(),S()}}},Et=(e,t)=>{let n=[],s=new Map,i=!1,o=0;for(let l of Object.keys(t)){let d=t[l];d!==void 0&&(s.set(l,d),n.push(d.on(m=>{i||e.postMessage({kind:"event",event:l,value:m})})))}let r=rt(e,"message",l=>{let d=Qn(l);if(typeof d!="object"||d===null)return;let m=d;if(m.kind!=="event"||typeof m.event!="string")return;let f=s.get(m.event);if(!f){o++;return}i=!0;try{f.emit(m.value)}finally{i=!1}});return{dispose:()=>{r();for(let l of n)l()},ignored:()=>o}},tn=(e,t,n,s)=>{let i=s.owner,o=[],r=!0;i&&o.push(n.subscribe(d=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:d})}));let l=rt(e,"message",d=>{let m=Qn(d);if(typeof m!="object"||m===null)return;let f=m;if(f.signal===t){if(i&&f.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:n.peek()});return}!i&&f.kind==="mirror"&&(n.value=f.value)}});return o.push(l),i||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let d of o)d()}}};var Ip=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var La=new WeakMap,za=null,Zn=(e=3e3)=>new Promise(t=>{let n=Date.now(),s=()=>{let i=globalThis.carlos;if(i!==void 0){let o=La.get(i);if(o!==void 0){za=o,t(o.carlos);return}let r=Jn(i.port),l={};for(let g of Ip)l[g]=ce();Et(i.port,l);let d=null,f={present:!0,ready:r.request("app.info",[]).then(g=>(g!==null&&typeof g=="object"&&(d=g),g)),can:g=>d!==null&&Array.isArray(d.capabilities)&&d.capabilities.includes(g),request:(g,$)=>r.request(g,$===void 0?[]:$),on:(g,$)=>l[g]?.on($)??(()=>{}),port:i.port},v={port:i.port,carlos:f};La.set(i,v),za=v,t(f)}else Date.now()-n>e?t(null):setTimeout(s,20)};s()});var es=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Pp=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),ts=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(n=>n+n).join(""):null},It=(e,t,n)=>{let[s,i]=[es(e),es(t)];return Pp(s.map((o,r)=>o*n+i[r]*(1-n)))},Pt=e=>{let t=o=>{let r=o/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[n,s,i]=es(e);return .2126*t(n)+.7152*t(s)+.0722*t(i)},At=(e,t)=>{let[n,s]=[Pt(e),Pt(t)].sort((i,o)=>o-i);return(n+.05)/(s+.05)};var $i=(e,t,n)=>{for(let s=.5;s<=1;s+=.02){let i=It(e,t,s);if(At(i,t)>=n)return i}return e},Fa=(e,t)=>{let[n,s,i]=es(e);return`rgba(${n}, ${s}, ${i}, ${t})`},Rp=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),jp=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),ki=(e,t="calm")=>{let n=e.roles??{},s=n.ground??e.ground??"";if(t==="bold"){let i=n.text??e.ink??"",o=Pt(s)<.03?n.accent??e.accent??i:i;return{layer:o,layerText:s,layerText2:$i(s,o,4.5),layerQuiet:It(s,o,.1),layerPrimary:s,onLayerPrimary:o}}return e.scheme==="light"||Pt(s)>.4?jp:Rp},Na=(e,t,n="calm")=>{let{ground:s,ink:i,accent:o,scheme:r}=e,l=f=>It(i,s,f),d=At(s,o)>=4.5?s:["#ffffff","#000000"].sort((f,v)=>At(v,o)-At(f,o))[0],m={ground:s,bar:l(.025),pane:l(.04),surface:l(.06),chrome:l(.09),raised:l(.11),field:It("#000000",s,r==="dark"?.12:.05),hover:l(.14),scrim:Fa(It("#000000",s,.7),.6),text:i,text2:$i(i,s,4.5),text3:$i(i,s,3),accent:o,onAccent:d,accentSoft:Fa(o,.2),accentText:At(o,s)>=4.5?o:i,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...m,...ki({...e,roles:m},n)}};var nn=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Va="cobalt";var qa=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Op=(e,t="calm")=>{let n=nn[e.scheme==="dark"?"night":"day"].roles;return Na(e,{secure:n.secure,warning:n.warning,danger:n.danger,shadow1:n.shadow1,shadow2:n.shadow2,shadow3:n.shadow3,shadow4:n.shadow4},t)},ns=(e,t={})=>{let n=(typeof e=="string"?nn[e]:void 0)??nn[Va],s=t.layers==="bold"?"bold":"calm",i=ts(t.ground),o=ts(t.ink),r=ts(t.accent);if(i===null&&o===null&&r===null)return{...n,roles:{...n.roles,...ki(n,s)}};let l={scheme:i===null?n.scheme:Pt(i)>.35?"light":"dark",ground:i??n.ground,ink:o??n.ink,accent:r??o??n.accent};return{...n,...l,roles:Op(l,s)}};var ss=e=>{let t=e.roles,n=i=>t[i]??"",s=Object.fromEntries(Object.entries(qa).map(([i,o])=>["app-"+i,e.apps[o]??o]));return{name:"carlos-"+e.id,canvas:{background:n("ground"),backdrop:n("scrim")},text:{color:n("text"),secondary:n("text2"),muted:n("text3"),accent:n("accentText")},color:{primary:n("accent"),"on-primary":n("onAccent"),"primary-soft":n("accentSoft"),bar:n("bar"),pane:n("pane"),surface:n("surface"),chrome:n("chrome"),raised:n("raised"),field:n("field"),hover:n("hover"),layer:n("layer"),"layer-text":n("layerText"),"layer-text-secondary":n("layerText2"),"layer-quiet":n("layerQuiet"),"layer-primary":n("layerPrimary"),"on-layer-primary":n("onLayerPrimary"),success:n("secure"),warning:n("warning"),danger:n("danger"),...e.apps,...s},border:{color:n("hover"),width:"1px"},shadow:{1:n("shadow1"),2:n("shadow2"),3:n("shadow3"),4:n("shadow4"),field:"none",box:n("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":n("hover"),"checked-track-background":n("accent"),"thumb-background":n("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":n("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:n("text2"),"hover-color":n("text"),"hover-background":n("hover"),"selected-background":n("accent"),"selected-color":n("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:n("field"),color:n("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":n("text3"),shadow:"none","focus-shadow":"none","focus-background":n("field"),transition:"none"},search:{background:n("field"),color:n("text"),"border-width":"0","border-radius":"0","icon-color":n("text3"),placeholder:n("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:n("hover"),color:n("text"),"default-hover-background":n("chrome"),"primary-background":n("accent"),"primary-border-color":n("accent"),"primary-color":n("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":n("text"),"track-background":n("hover")},"empty-state":{gap:"0",padding:"16px",color:n("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:n("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":n("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":n("text3"),"hover-background":n("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:n("raised"),"border-width":"0","text-gap":"2px","label-color":n("text"),"description-color":n("text2"),"control-gap":"12px"}}}};var hb=new Map(Object.entries(nn.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Dp=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],Lp=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],zp=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Fp={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},Ba=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,n=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,s=e<600?"phone":"desktop",i=e<600?"compact":e<1200?"medium":"expanded";return{mode:s,size:i,width:e,height:t,input:{touch:n,keyboard:!n,pointer:!n}}},Np={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},Vp=ns("night"),qp={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Bp=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Up={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},Hp={present:!0,level:76,charging:"no"},Wp=e=>{let t=e,n=new Set;return{get value(){return t},set value(s){if(!Object.is(t,s)){t=s;for(let i of[...n])i(t)}},peek:()=>t,subscribe:s=>(n.add(s),s(t),()=>n.delete(s))}},Kp=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Ua=({id:e,name:t,kind:n=Kp(e),answers:s={}})=>{let i=globalThis;if(i.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof i.__carlosDev=="object"&&i.__carlosDev!==null?i.__carlosDev:{},l="carlos:game:"+e+":save",d="carlos:game:"+e+":progress",m=new Map,f=A=>{try{let F=globalThis.localStorage?.getItem(A);if(F!==void 0)return F}catch{}return m.get(A)??null},v=(A,F)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(A,F);return}}catch{}m.set(A,F)},g={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},$={...Np},S={layout:"lines",marks:"square"},_={top:44,bottom:62},w={name:"Alan"},u={messages:"names",task:"title",weather:!0,music:!0,live:!0},p=Bp.map(A=>({...A})),h=JSON.parse(JSON.stringify(qp)),y=JSON.parse(JSON.stringify(Up)),k={...Hp},x={online:!0,wifi:!0,cell:!0},b={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},T=b,j=A=>b.playing?b.position+(A-b.at)/1e3:b.position,M=()=>T===null?null:{...b},I=()=>({theme:{...$},options:{...S},insets:{..._},person:{...w},now:Date.now()}),O={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},N=()=>({...O,figures:O.figures.map(A=>({...A}))}),q=(A,F)=>{let K=Array.isArray(A)?A:[A];return String(K[F])},H=A=>(A==="pause"?O.state="paused":A==="resume"&&(O.state="recording"),N()),W=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],U=40,C=()=>W.map(A=>A.action===null?{...A}:{...A,action:{...A.action}}),L=(A,F)=>{let K=W[0];return K!==void 0&&K.action!==null&&A==="fitness"&&F==="count"&&(U+=20,K.text="6,240 steps \xB7 "+String(U)+" push-ups"),C()},z=[],J=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],se=A=>({...A,tags:[...A.tags]}),le=A=>({...se(A),paths:[A.name],missing:!1}),et=[],Se=A=>{let F=Array.isArray(A)?A[0]:A;return typeof F=="object"&&F!==null&&!Array.isArray(F)?F:{}},Ye=new Map,Wt=A=>{if(typeof A!="string")throw new Error("nothing to write");let F=atob(A),K=new Uint8Array(F.length);for(let Z=0;Z<F.length;Z+=1)K[Z]=F.charCodeAt(Z);return K},kp=A=>{let F="";for(let K of A)F+=String.fromCharCode(K);return btoa(F)};Ye.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Ye.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let _p={"app.info":()=>({...g}),"system.battery":()=>({...k}),"system.network":()=>({...x}),notify:()=>null,"lock.info":()=>({theme:{...$},privacy:{...u},pinRequired:!1,now:Date.now()}),"lock.lines":()=>p,"lock.glance":()=>h,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>M(),"lock.music.toggle":()=>{let A=Date.now();return Object.assign(b,{position:j(A),at:A,playing:!b.playing}),M()},"lock.music.next":()=>M(),"lock.music.previous":()=>M(),"lock.workout":()=>N(),"lock.workout.control":A=>H(q(A,0)),"lock.live":()=>C(),"lock.live.action":A=>L(q(A,0),q(A,1)),"home.info":()=>I(),"home.lines":()=>p,"home.apps":()=>y,"home.music":()=>M(),"home.music.toggle":()=>{let A=Date.now();return Object.assign(b,{position:j(A),at:A,playing:!b.playing}),M()},"home.music.next":()=>M(),"home.music.previous":()=>M(),"home.workout":()=>N(),"home.workout.control":A=>H(q(A,0)),"home.live":()=>C(),"home.live.action":A=>L(q(A,0),q(A,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":A=>(typeof document<"u"&&(document.title=String(A)),null),"games.save":A=>(v(l,JSON.stringify(A)),!0),"games.load":()=>{let A=f(l);if(A===null)return null;try{return{data:JSON.parse(A),intact:!0}}catch{return null}},"games.progress":A=>(v(d,JSON.stringify(A)),!0),"games.progressRead":()=>{let A=f(d);if(A===null)return null;try{return{progress:JSON.parse(A),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":A=>{let F={tap:10,drop:30,win:80},K=globalThis.navigator;return typeof K?.vibrate=="function"&&K.vibrate(F[String(A)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":A=>{let F=Se(A),K=String(F.path??""),Z=Ye.get(K);if(Z===void 0)throw new Error("no such file");return F.as==="bytes"?{data:kp(Z)}:{text:new TextDecoder().decode(Z)}},"files.write":A=>{let F=Se(A),K=String(F.path??""),Z=typeof F.text=="string"?new TextEncoder().encode(F.text):Wt(F.data);return Ye.set(K,Z),!0},"files.stat":A=>{let F=String(Se(A).path??""),K=Ye.get(F);return K===void 0?F.length===0||F.endsWith("/Projects")||F.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:K.length,mtime:Date.now()}},"media.pick":()=>({items:J.slice(0,2).map(se)}),"media.transcode":A=>{let F=Se(A),K=String(F.path??""),Z=typeof F.to=="string"?F.to:K.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>wt["media.transcode"].emit({input:K,output:Z,pct:100,state:"done"}),0),{path:Z}},"library.list":()=>({items:J.map(se),total:J.length}),"library.search":A=>{let F=String(Se(A).query??"").toLowerCase();return J.filter(K=>K.title.toLowerCase().includes(F)||K.name.toLowerCase().includes(F)).map(se)},"library.get":A=>{let F=Se(A),K=typeof F.path=="string"?F.path.split("/").pop()??"":"",Z=K.length>0?J.find(Ge=>Ge.name===K):J.find(Ge=>Ge.hash===String(F.hash??""));return Z===void 0?null:le(Z)},"library.thumbs":()=>({thumbs:[]}),"library.update":A=>{let F=Se(A),K=J.find(Z=>Z.hash===String(F.hash??""));if(K===void 0)throw new Error("no such asset");return typeof F.title=="string"&&(K.title=F.title),Array.isArray(F.tags)&&(K.tags=F.tags.map(String)),typeof F.notes=="string"&&(K.notes=F.notes),le(K)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":A=>{let F=String(Se(A).hash??""),K=J.find(Z=>Z.hash===F);return K!==void 0&&K.hasTranscript?{text:"A field recording."}:null},"library.transcribe":A=>{let F=String(Se(A).hash??"");if(J.find(Cp=>Cp.hash===F)===void 0)throw new Error("no such asset");let Z="dev-transcribe-"+String(et.length+1),Ge={id:Z,hash:F,state:"done",pct:100};return et.push(Ge),setTimeout(()=>wt["library.transcribe"].emit({...Ge}),0),{id:Z}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:et.map(A=>({...A}))}),"tasks.contribute":A=>{let F=Se(A).tasks;return z=Array.isArray(F)?F.filter(K=>typeof K=="object"&&K!==null).map(K=>({...K})):[],!0},"tasks.contributed":()=>({tasks:z.map(A=>({...A}))})},dr=n==="home"?zp:n==="lockscreen"?Lp:["system.battery","system.theme","system.window"],Kt={},Sp={"lock.theme":$,"lock.lines":p,"lock.music":M(),"lock.workout":N(),"lock.live":C(),"lock.glance":h,"home.info":I(),"home.lines":p,"home.apps":y,"home.music":M(),"home.workout":N(),"home.live":C(),"system.battery":k,"system.theme":Vp,"system.window":Ba()};for(let A of dr){let F=s[A];Kt[A]=Wp(F===void 0?Sp[A]:F())}let ur={};for(let A of Dp){let F=s[A]??_p[A];ur[A]=(...K)=>{console.info("carlos (dev):",A);let Z=F===void 0?null:F(...K),Ge=Kt[Fp[A]??A];return Ge!==void 0&&(Ge.value=Z),Z}}let wt={"lock.pin":ce(),"lock.wake":ce(),"app.paused":ce(),"app.resumed":ce(),"library.changed":ce(),"library.transcribe":ce(),"media.transcode":ce(),"tasks.done":ce()},pr=new MessageChannel,Yt=pr.port1,xn=pr.port2,Gt=[Da(Yt,ur)];for(let A of dr){let F=Kt[A];F!==void 0&&Gt.push(tn(Yt,A,F,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let A=()=>{let F=Kt["system.window"];F!==void 0&&(F.value=Ba())};globalThis.addEventListener("resize",A),Gt.push({dispose:()=>globalThis.removeEventListener("resize",A)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let A=()=>wt[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",A),Gt.push({dispose:()=>document.removeEventListener("visibilitychange",A)})}Gt.push(Et(Yt,wt));let ni=Jn(xn,{idPrefix:"dev:"}),Mp=ni.request("app.info",[]);i.carlos={present:!0,ready:Mp,can:()=>!0,request:(A,F)=>ni.request(A,F===void 0?[]:F),on:(A,F)=>wt[A]?.on(F)??(()=>{}),port:xn};let mr=(A,F)=>{let K=Kt[A];K!==void 0?K.value=F:wt[A]?.emit(F),A==="lock.theme"&&Object.assign($,F)},Tp=()=>{for(let A of Gt)try{A.dispose()}catch{}ni.close(),typeof Yt.close=="function"&&Yt.close(),typeof xn.close=="function"&&xn.close(),Reflect.get(globalThis,"carlos")===i.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:mr}),{emit:mr,close:Tp}};var Yp=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},Gp=e=>ss(e),Ha=e=>{let t=be(null),n=()=>{let o=t.value;if(!Yp(o))return;vr(Gp(o)),wr(o.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=o.scheme,r.dataset.colors=o.id)},s=gr(n);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",n,{once:!0});let i=tn(e.port,"system.theme",t,{owner:!1});return()=>{s.dispose(),i.dispose()}};var _i=e=>e.replace(/\/+$/,""),Wa={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},Ka=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",sn=class{entries=new Map;async read(t){let n=this.entries.get(t);return n===void 0?null:typeof n=="string"?n:await n.text()}async readBlob(t){let n=this.entries.get(t);return n===void 0?null:typeof n=="string"?new Blob([n]):n}async write(t,n){this.entries.set(t,n)}async delete(t){let n=`${_i(t)}/`;for(let s of[...this.entries.keys()])(s===t||s.startsWith(n))&&this.entries.delete(s)}async list(t){let n=_i(t),s=n===""?"":`${n}/`,i=new Set;for(let r of this.entries.keys()){if(!r.startsWith(s))continue;let l=r.slice(s.length),d=l.indexOf("/");i.add(d<0?l:l.slice(0,d))}let o=[];for(let r of[...i].sort()){let l=`${n}/${r}`,d=this.entries.get(l);o.push({path:l,name:r,kind:d===void 0?"dir":"file",size:typeof d=="string"?d.length:d?.size??0,modified:0})}return o}async exists(t){if(this.entries.has(t))return!0;let n=`${_i(t)}/`;for(let s of this.entries.keys())if(s.startsWith(n))return!0;return!1}};var Ya=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Xp=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("").slice(0,24)},is=class{constructor(t,n){this.files=t,this.root=n}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let n=Ya(t.name??""),s=await Xp(await t.arrayBuffer()),i=`${this.prefix(s)}.${n}`;return await this.files.exists(i)||await this.files.write(i,t),await this.files.write(`${this.prefix(s)}.md`,JSON.stringify({type:"asset",hash:s,ext:n,kind:Ka(n),mimeType:t.type||Wa[n]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${s}.${n}`}libraryHashFromUri(t){let n=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return n?n[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),n=[];for(let s of t){if(s.kind!=="file"||/\.(md|json)$/i.test(s.name))continue;let[i]=s.name.split("."),o=Ya(s.name);n.push({uri:`file:///media/_library/${s.name}`,hash:i,name:s.name,title:s.name,kind:Ka(o),ext:o,size:s.size,mimeType:Wa[o]||"application/octet-stream"})}return n}async readTranscript(t){let n=this.newHashSource(t),s=await this.files.read(`${this.prefix(n)}.transcript.json`);if(s===null)return null;try{return JSON.parse(s)}catch{return null}}async removeFromLibrary(t){let n=this.newHashSource(t);if(n==="")return 0;let s=`${n}.`,i=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),o=0;for(let r of i)r.name.startsWith(s)&&(await this.files.delete(r.path),o+=1);return o}importerFor(t){return null}async runImporter(){return null}};var ye=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},pe=e=>typeof e=="string"?e:"",on=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Qp=e=>{let t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t)},Si=e=>{let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)n[s]=t.charCodeAt(s);return n},Ga=async e=>{try{let n=ye(await e.ready).served;return typeof n=="number"?n:0}catch{return 0}},Mi=(e,t)=>{try{return e.can(t)}catch{return!1}},Xa=e=>({async read(t){try{let n=ye(await e.request("files.read",[{path:t,as:"text"}]));return typeof n.text=="string"?n.text:null}catch{return null}},async readBlob(t){try{let n=ye(await e.request("files.read",[{path:t,as:"bytes"}])),s=pe(n.data);if(s==="")return null;let i=Si(s);return new Blob([i.buffer],{type:St(on(t))})}catch{return null}},async write(t,n){typeof n=="string"?await e.request("files.write",[{path:t,text:n}]):await e.request("files.write",[{path:t,data:Qp(new Uint8Array(await n.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let n=ye(await e.request("files.list",[t]));return(Array.isArray(n.entries)?n.entries:[]).map(i=>{let o=ye(i),r=pe(o.name),l=o.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:l?"dir":"file",size:typeof o.size=="number"?o.size:0,modified:typeof o.modified=="number"?o.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var Jp=["project.json","timeline.json","assets/photo.png"],Zp=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},em=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},Qa=async(e,t,n="demo")=>{let s=new URL(`../seed/${n}/`,import.meta.url);for(let i of Jp){let o=new URL(i,s).href;await e.write(`${t}/Projects/${n}/${i}`,i.endsWith(".png")?await em(o):await Zp(o))}};var at="Videos",os="Projects",Ja=6,Be=null,X={open:be(!1),audio:be("none"),state:be(null),error:be(""),unavailable:be(""),busy:be(!1)},Xe=null,el=ce();el.on(e=>{X.state.value=e===null?null:ye(e)});var rn=null,tl=ce();tl.on(e=>{if(rn===null)return;let t=ye(e);if(pe(t.output)!==rn.output)return;let n=typeof t.pct=="number"?t.pct:0;rn.onProgress(Math.max(0,Math.min(1,n/100)))});var nl=e=>e instanceof Error?e.message:String(e),Za=(e,t,n)=>{let s=new is(n,at),i=new Map,o=f=>{let v=i.get(f);if(v!==void 0)return v;let g=s.libraryHashFromUri(f);if(g!==null)return g;let $=/\/library\/([a-f0-9]+)\b/i.exec(f)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(f);return $?$[1]:null},r=async()=>{if(e===null||!t)return[];try{let f=ye(await e.request("library.list",[{limit:200}]));return(Array.isArray(f.items)?f.items:[]).map(g=>{let $=ye(g),S=pe($.hash),_=pe($.url),w=pe($.name)||pe($.title)||S,u=on(w);return i.set(_,S),{uri:_,hash:S,name:w,title:pe($.title)||w,kind:pe($.kind)||en(u),ext:u,size:typeof $.size=="number"?$.size:0,mimeType:pe($.mime)||St(u),...typeof $.width=="number"?{width:$.width}:{},...typeof $.height=="number"?{height:$.height}:{},...typeof $.duration=="number"?{duration:$.duration}:{}}})}catch{return[]}},l=async f=>{let v=pe(f.url),g=pe(f.name)||pe(f.title)||"asset";if(v==="")return null;try{let S=await(await fetch(v)).blob(),_=on(g),w=new File([S],g.includes(".")?g:`${g}.${_}`,{type:S.type||St(_)});return{uri:await s.importToLibrary(w),kind:en(_),ext:_,name:g}}catch{return null}};return{library:{importToLibrary:f=>s.importToLibrary(f),removeFromLibrary:f=>s.removeFromLibrary(f),async mediaItems(){let[f,v]=await Promise.all([r(),s.mediaItems()]);return[...f,...v]},libraryHashFromUri:o,async readTranscript(f){let v=o(f)??f;if(e!==null&&t&&Mi(e,"library:all"))try{let g=await e.request("library.transcript",[{hash:v}]);if(g!==null&&typeof g=="object")return g}catch{}return await s.readTranscript(f)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let f=ye(await e.request("media.pick",[{kinds:["image","video","audio"]}])),v=Array.isArray(f.items)?f.items:[],g=[];for(let $ of v){let S=await l(ye($));S!==null&&g.push(S)}return g}catch{return[]}}}},Ti=async()=>{if(Xe!==null)try{let e=await Xe.request("capture.state",[]);X.state.value=e===null?null:ye(e)}catch{}},tm=()=>{X.error.value="",X.state.value=null,X.open.value=!0,X.unavailable.value===""&&Ti()},Ci=()=>{X.open.value=!1},sl=async()=>{if(!(Xe===null||X.unavailable.value!==""||X.busy.value)){X.error.value="",X.busy.value=!0;try{await Xe.request("capture.start",[{audio:X.audio.value}]),await Ti()}catch(e){X.error.value=nl(e)}finally{X.busy.value=!1}}},nm=async(e,t)=>{if(e===""||Xe===null)throw new Error("the recording was not written");let n=ye(await Xe.request("files.read",[{path:e,as:"bytes"}])),s=pe(n.data);if(s==="")throw new Error("the recording came back empty");let i=Si(s),o=on(e),r=new Blob([i.buffer],{type:St(o)});await R.addRecording({blob:r,durationMs:Math.max(1,Math.round(t*1e3)),ext:o})},il=async()=>{if(!(Xe===null||X.busy.value)){X.error.value="",X.busy.value=!0;try{let e=ye(await Xe.request("capture.stop",[])),t=pe(e.path),n=typeof e.seconds=="number"?e.seconds:Number(e.seconds)||0;await nm(t,n),X.state.value=null,X.open.value=!1}catch(e){X.error.value=nl(e)}finally{X.busy.value=!1}}},sm=(e,t)=>async(n,s)=>{let i="transcode-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),o=`${at}/${os}/${i}.mp4`,r=`${at}/${os}/${i}-aac.mp4`;rn=s===void 0?null:{output:r,onProgress:s};try{await t.write(o,n),await e.request("media.transcode",[{path:o,to:r}]);let l=await t.readBlob(r);if(l===null)throw new Error("the transcoded file came back empty");return l}finally{rn=null;try{await t.delete(o)}catch{}try{await t.delete(r)}catch{}}},im=async()=>{let e=new sn,t=Za(null,!1,e);ri({files:e,root:at,media:os,config:{title:"Video",folders:[at]},library:t.library}),await Qa(e,at);let n=await Zn();if(Fr({openScreenRecorder:tm}),n===null){X.unavailable.value="Screen recording needs carlOS.";return}let s=await Ga(n);if(s<Ja?X.unavailable.value="Screen recording needs carlOS API level 6.":(X.unavailable.value="",Xe=n,Et(n.port,{"capture.state":el,"media.transcode":tl}),Ti()),s<Ja||!Mi(n,"files:videos"))return;let i=Xa(n),o=Za(n,!0,i);ri({files:i,root:at,media:os,config:{title:"Video",folders:[at]},library:o.library,transcode:sm(n,i)}),Be!==null&&(Be.pick=o.pick)},Ei=()=>(Be!==null||(Be={ready:Promise.resolve(),pick:null},Be.ready=im()),Be.ready),ol=async()=>(await Ei(),Be?.pick===null||Be===null?[]:await Be.pick());var rl=typeof window>"u"?null:Ua({id:"video",name:"Video"});rl!==null&&Reflect.set(window,"__dev",rl);typeof window<"u"&&await Ei();if(typeof window<"u"){let e=await Zn();e!==null&&Ha(e)}var al=Oa({name:"video",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:ss(ns("night"))});var om=e=>{let t=Object.entries(e);if(!t.some(([,s])=>s.sync))return e;let n=Object.fromEntries(t.map(([s,i])=>[s,i.sync?{...i,attribute:!1}:i]));return!n.dataPending&&t.some(([,s])=>s.sync&&s.query)&&(n.dataPending=c.boolean({defaultValue:!1})),n},ll={name:"syncProps",props:om,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let n=e;e.$own(Object.entries(t.properties||{}).filter(([,s])=>s.sync).map(([s,i])=>xr({store:e.$state,key:s,prop:i,host:n}).unbind))}}};re.use(ll);var rm=e=>typeof e=="function"&&e.prototype instanceof re,B=(e,t)=>{if(rm(t)){re.register(e,t);return}re.define(t)};var cl=P({tag:"lc-badge",props:{variant:"default",size:"md",outline:c.boolean(),soft:c.boolean(),dot:c.boolean(),corner:c.boolean(),place:c.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:c.boolean(),secondary:c.boolean(),success:c.boolean(),danger:c.boolean(),warning:c.boolean(),info:c.boolean()},style:!0});var dl=P({tag:"lc-container",style:!0,props:{padding:c.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:c.string({enum:["visible","hidden","auto","scroll"]}),variant:c.string({enum:["default","filled","outlined","elevated"]})}});var rs=({handle:e,enabled:t,capture:n=!0,touchFallback:s=!1,mouse:i=!0,multiple:o=!1}={})=>ue({props:{_drag:c.object({reactive:!1,defaultValue:null}),_dragRaf:c.number({reactive:!1,defaultValue:0})},connected(){let r=this,l=x=>{if(!e)return!0;let b=x.composedPath(),T=b.indexOf(this);for(let j of T===-1?b:b.slice(0,T+1))if(j instanceof Element&&j.matches(e))return!0;return!1},d=new Map,m=new Set,f=()=>{let x=d.values().next();this._drag=x.done?null:x.value,x.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},v=x=>{if(!m.delete(x))return;let b=d.get(x);if(!b)return;let T={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:x,time:b.time};r.onDragMove?.(T)},g=()=>{this._dragRaf=0;for(let x of m){let b=d.get(x);if(!b)continue;let T={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:x,time:b.time};r.onDragMove?.(T)}m.clear()},$=(x,b,T,j)=>{let M={pointerId:x,startX:b,startY:T,x:b,y:T,dx:0,dy:0,time:j.timeStamp};d.set(x,M),f();let I={x:b,y:T,event:j,pointerId:x,time:j.timeStamp};r.onDragStart?.(I)},S=(x,b,T,j)=>{let M=d.get(x);M&&(M.x=b,M.y=T,M.dx=b-M.startX,M.dy=T-M.startY,M.time=j,m.add(x),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(g)))},_=(x,b,T,j,M)=>{let I=d.get(x);if(!I)return;v(x),d.delete(x),m.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let O=T??I.x,N=j??I.y,q=M??I.time;f();let H={dx:O-I.startX,dy:N-I.startY,x:O,y:N,cancelled:b,pointerId:x,time:q};r.onDragEnd?.(H)},w=null,u=()=>{w?.(),w=null},p=(x,b,T)=>{let j=d.get(x);return!!(j&&r.dragYields?.({dx:b-j.startX,dy:T-j.startY}))},h=(x=>{let b=x;if(d.has(b.pointerId)){if(p(b.pointerId,b.clientX,b.clientY)){_(b.pointerId,!0),d.size===0&&u();return}S(b.pointerId,b.clientX,b.clientY,b.timeStamp)}}),y=(x=>{let b=x;d.has(b.pointerId)&&(n&&this.hasPointerCapture(b.pointerId)&&this.releasePointerCapture(b.pointerId),_(b.pointerId,x.type==="pointercancel",b.clientX,b.clientY,b.timeStamp),d.size===0&&u())}),k=(x=>{let b=x;!o&&d.size>0||d.has(b.pointerId)||t&&!this[t]||s&&b.pointerType==="touch"||b.pointerType==="mouse"&&(!i||b.button!==0)||l(x)&&(x.preventDefault(),n?this.setPointerCapture(b.pointerId):w||(document.addEventListener("pointermove",h),document.addEventListener("pointerup",y),document.addEventListener("pointercancel",y),w=()=>{document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",y),document.removeEventListener("pointercancel",y)}),$(b.pointerId,b.clientX,b.clientY,x))});if(this.addEventListener("pointerdown",k),this.$own(()=>this.removeEventListener("pointerdown",k)),n&&(this.addEventListener("pointermove",h),this.addEventListener("pointerup",y),this.addEventListener("pointercancel",y),this.$own(()=>{this.removeEventListener("pointermove",h),this.removeEventListener("pointerup",y),this.removeEventListener("pointercancel",y)})),s){let b=(M=>{let I=M;d.size||I.touches.length!==1||t&&!this[t]||l(M)&&$(-1,I.touches[0].clientX,I.touches[0].clientY,M)}),T=(M=>{let I=M;if(!d.has(-1))return;let{clientX:O,clientY:N}=I.touches[0];if(p(-1,O,N)){_(-1,!0);return}I.preventDefault(),S(-1,O,N,M.timeStamp)}),j=(M=>{let I=M;if(!d.has(-1))return;let O=I.changedTouches[0];O&&S(-1,O.clientX,O.clientY,M.timeStamp),_(-1,M.type==="touchcancel")});this.addEventListener("touchstart",b,{passive:!0}),this.addEventListener("touchmove",T,{passive:!1}),this.addEventListener("touchend",j),this.addEventListener("touchcancel",j),this.$own(()=>{this.removeEventListener("touchstart",b),this.removeEventListener("touchmove",T),this.removeEventListener("touchend",j),this.removeEventListener("touchcancel",j)})}this.$own(()=>{u(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,d.clear(),m.clear(),this._drag=null})}});var ul=P({mixins:[rs({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:c.string(),vertical:c.boolean(),resizable:!1,key:c.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:c.number({sync:"local",scope:"key"}),nextSize:c.number({sync:"local",scope:"key"}),_prevElem:c.object({reactive:!1,defaultValue:null}),_nextElem:c.object({reactive:!1,defaultValue:null}),_start:c.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,n){let s=Math.max(e,t||0);return n?Math.min(s,n):s},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let n=this._start;if(!n||!this._prevElem||!this._nextElem)return;let s=this.vertical?e:t,i=(this.vertical?n.prevW:n.prevH)+(this.vertical?n.nextW:n.nextH),o=this._clamp((this.vertical?n.prevW:n.prevH)+s,this.minPrev,this.maxPrev),r=i-o;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),o=i-r),!(o<=0||r<=0)&&(this._prevElem.style.flexBasis=`${o}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var pl=P({tag:"lc-draggable",style:!0,props:{"dragged-id":c.string(),handle:"",target:c.string(),onDragged:c.function(),_lastDownTarget:c.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(n=>this.handleDragStart(n)),t=(n=>this.handleDragEnd(n));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let n=(s=>{this._lastDownTarget=s.target});this.addEventListener("mousedown",n,!0),this.$own(()=>this.removeEventListener("mousedown",n,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var ml=P({tag:"lc-droparea",style:!0,props:{_dropIndex:c.number({reactive:!1,defaultValue:-1}),onDropped:c.function(),"droparea-id":c.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),n=this.handleDragEnter.bind(this),s=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",n),this.addEventListener("dragleave",s),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",n),this.removeEventListener("dragleave",s)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),n=this["droparea-id"],s={draggedId:t,targetId:n,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(s),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),n=this.direction==="horizontal",s=t.length;for(let l=0;l<t.length;l++){let d=t[l].getBoundingClientRect();if(n){let m=d.left+d.width/2;if(e<m){s=l;break}}else{let m=d.top+d.height/2;if(e<m){s=l;break}}}this._dropIndex=s;let i=this.getBoundingClientRect(),o;if(t.length===0)o=4;else if(s<t.length){let l=t[s].getBoundingClientRect();o=n?l.left-i.left:l.top-i.top}else{let d=t[t.length-1].getBoundingClientRect();o=n?d.right-i.left:d.bottom-i.top}let r=n?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${o}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var fl=P({tag:"lc-flex",style:!0,props:{direction:c.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:c.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:c.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:c.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:c.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var Ai=/^[a-z][a-z0-9-]*$/,am=/stroke-width="[\d.]+"/g;var lm=({body:e,width:t,height:n},{solid:s=!1,bold:i=!1}={})=>{let o=e.replaceAll("currentColor","#000"),r=s?o.replaceAll('fill="none"','fill="#000"'):o,l=i?r.replace(am,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${n}">${l}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},cm=({body:e})=>e.includes('fill="none"'),dm=({body:e})=>/stroke-width="[\d.]+"/.test(e),hl=(e,t,{solid:n=!1,bold:s=!1}={})=>{if(!Ai.test(e)||n&&!cm(t)||s&&!dm(t))return"";let i=`:where(.lc-icon,lc-icon)[name="${e}"]${n?"[solid]":""}${s?"[bold]":""}`,o=lm(t,{solid:n,bold:s});return n||s?`${i}{--lc-icon-mask:url("${o}")}`:`${i}{--lc-icon-mask:url("${o}");--lc-icon-paint:currentColor}`};var gl=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Ii=e=>typeof e=="string"&&Ai.test(e),bl=new Map,Ri=new Set,yl=new Set,an=null,as="",vl=e=>`@layer light-components {
${e}
}`,wl=()=>{let e=globalThis.document;return an||!e||typeof CSSStyleSheet>"u"||(an=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,an]),an};var um=e=>{if(yl.has(e))return;let t=wl();t&&(yl.add(e),as+=`${gl(e)}
`,t.replaceSync(vl(as)))},pm=e=>{let t=bl.get(e);return t||bl.set(e,t=$t.load?$t.load(e):Promise.resolve(null)),t},Pi=new Set,mm=(e,t)=>{let n=globalThis.document;if(Pi.has(t)||!n||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let s=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Pi.has(t)||$t.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Pi.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});n.readyState==="complete"?s():globalThis.addEventListener("load",s,{once:!0})},xl=(e,t)=>t?`${e}[${t}]`:e,$l=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],fm=async(e,t,n)=>{let s=await pm(e),i=wl();if(!s||!i)return;let o="";for(let r of $l(t,n)){let l=xl(e,r);if(Ri.has(l))continue;Ri.add(l);let d=hl(e,s,{solid:r==="solid",bold:r==="bold"});d&&(o+=`${d}
`)}o&&(as+=o,i.replaceSync(vl(as)))},kl=P({tag:"lc-icon",style:!0,props:{name:c.string(),solid:c.boolean(),bold:c.boolean(),size:c.string(),color:c.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,n=!1){if(Ii(e)&&!$t.load&&mm(this,e),!(!Ii(e)||!$t.load||$l(t,n).every(s=>Ri.has(xl(e,s)))))return br(fm(e,t,n),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},s=>console.error(`Error drawing icon: ${e}`,s))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&um(this.size)},render(){return this.name&&!Ii(this.name)?this.name:null}});var _l=P({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:c.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:c.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:c.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:c.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:c.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:c.string(),heading:c.string(),ariaLabel:c.string()},_click(e){if(!this.href)return;let t=e.composedPath(),n=this.querySelector(":scope > a[part~=lc-card-link]"),s=n?t.indexOf(n):-1;if(t.slice(0,s===-1?t.length:s).some(o=>o instanceof Element&&o.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();je.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${je.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var hm=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,xe=e=>{let t=String(e??"").trim().match(hm);if(!t)return{hex:"",alpha:null};let n=t[1].toLowerCase();n.length<=4&&(n=[...n].map(i=>i+i).join(""));let s=n.length===8?Math.round(parseInt(n.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${n.slice(0,6)}`,alpha:s}},Rt=(e,t,n)=>{let{hex:s}=xe(e);if(!s)return"";if(!n||t===null||t>=1)return s;let i=Math.max(0,Math.min(1,t));return`${s}${Math.round(i*255).toString(16).padStart(2,"0")}`},Sl=(e,t)=>{let n=xe(e),s=xe(t);return n.hex!==""&&n.hex===s.hex&&(n.alpha??1)===(s.alpha??1)};var Ml=P({mixins:[Ae],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:c.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=xe(this.value);this._commit(Rt(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=xe(this._draft);if(!t.hex)return;let{alpha:n}=xe(this.value);this._commit(Rt(t.hex,t.alpha??n,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=xe(this._draft);if(t.hex){let{alpha:n}=xe(this.value);this._commit(Rt(t.hex,t.alpha??n,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=xe(this.value),n=Number(e.target.value);this._commit(Rt(t||"#000000",n/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=xe(e);this._commit(Rt(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=xe(this.value),n=Math.round((t??1)*100),s=this._draft||this.value,i=this._locked();return a`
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
        ${this.alpha?a`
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
        ${this.allowClear&&this.value?a`<button type="button" class="lc-color-picker-clear" aria-label=${G("lc-color-picker","clear")} ?disabled=${i} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:D}
      </div>
      ${this.swatches.length?a`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${G("lc-color-picker","swatches")}>
            ${this.swatches.map(o=>a`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${Sl(o,this.value)?"true":"false"}
                aria-label=${o}
                style="--lc-color-picker-value: ${xe(o).hex||"transparent"}; --lc-color-picker-opacity: ${xe(o).alpha??1}"
                ?disabled=${i}
                @click=${()=>this._pickSwatch(o)}
              ></button>
            `)}
          </div>
        `:D}
    `}});var ls=({events:e="click",capture:t=!0,defer:n=!0}={})=>ue({connected(){let s=Array.isArray(e)?e:[e],i=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},o=()=>{if(!(typeof document>"u"))for(let r of s)document.addEventListener(r,i,{capture:t}),this.$own(()=>document.removeEventListener(r,i,{capture:t}))};if(n){let r=setTimeout(o,0);this.$own(()=>clearTimeout(r))}else o()}});var gm=0,Tl=!1,bm=e=>{if(e.key!=="Escape")return;let t=$e.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},Cl=()=>{document.body.style.overflow=$e.stack.value.some(e=>e.lockScroll)?"hidden":""},$e={stack:be([]),open(e,{dismiss:t,dismissible:n=!0,lockScroll:s=!1,restoreFocus:i=!0}={}){Tl||(document.addEventListener("keydown",bm,!0),Tl=!0);let o=document.activeElement,r=i&&o instanceof HTMLElement?o:null,l=`ov${gm+=1}`;return $e.stack.value=[...$e.stack.value,{id:l,host:e,dismiss:t,dismissible:n,lockScroll:s,opener:r}],Cl(),l},close(e){let t=$e.stack.value.find(n=>n.id===e);t&&($e.stack.value=$e.stack.value.filter(n=>n.id!==e),Cl(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&$e.stack.value.at(-1)?.id===e},closeTop(){$e.close($e.stack.value.at(-1)?.id??null)}};var cs=({prop:e="open",lockScroll:t=!1,restoreFocus:n=!0,dismissible:s}={})=>ue({props:{_overlayId:c.string({attribute:!1,defaultValue:null})},updated({changedProps:i}){if(!i.has(e))return;let o=this;this[e]&&!this._overlayId?this._overlayId=$e.open(this,{lockScroll:t,restoreFocus:n,dismissible:s??typeof o.onEscape=="function",dismiss:()=>o.onEscape?.()}):!this[e]&&this._overlayId&&($e.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&($e.close(this._overlayId),this._overlayId=null)}});var ym=["top","bottom","left","right"],ds=(e,t="center")=>{let[n,s]=String(e??"").split("-"),i=ym.includes(n)?n:"bottom";return{side:i,align:s==="left"||s==="top"||s==="start"?"start":s==="right"||s==="bottom"||s==="end"?"end":i==="left"||i==="right"?"center":t}},El=(e,t,n,s)=>{let i=e+t>n?n-t-s:e;return i<s?s:i},us=({trigger:e,floating:t,side:n,align:s,offset:i=0,viewport:o,gutter:r=8})=>{let l=(f,v,g)=>s==="center"?f+v/2-g/2:s==="end"?f+v-g:f,d=0,m=0;return n==="top"||n==="bottom"?(d=n==="bottom"?e.bottom+i:e.top-t.height-i,m=l(e.left,e.width,t.width)):(m=n==="right"?e.right+i:e.left-t.width-i,d=l(e.top,e.height,t.height)),{left:El(m,t.width,o.width,r),top:El(d,t.height,o.height,r)}};var ps=ue({mixins:[ls(),cs()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:c.object({reactive:!1,defaultValue:null}),_reposition:c.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:n}=ds(this.position,"start"),{top:s,left:i}=us({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:n,offset:this.offset,viewport:{width:Ne.width,height:Ne.height}});this.style.top=`${s}px`,this.style.left=`${i}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=Ne.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var jt=(e,t,n,{wrap:s=!1,orientation:i="vertical",homeEnd:o=!1}={})=>{if(n<=0)return null;if(o&&e==="Home")return t===0?null:0;if(o&&e==="End")return t===n-1?null:n-1;let r=i!=="horizontal",l=i!=="vertical",d=r&&e==="ArrowDown"||l&&e==="ArrowRight";if(!d&&!(r&&e==="ArrowUp"||l&&e==="ArrowLeft"))return null;if(t<0)return d?0:s?n-1:0;let f=d?1:-1,v=s?(t+f+n)%n:Math.min(n-1,Math.max(0,t+f));return v===t?null:v};var Al=P({mixins:[ps],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:c.array(),content:c.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:c.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(i=>this._handleMenuClick(i)),t=(i=>this._handleKeydown(i)),n=()=>document.addEventListener("keydown",t,!0),s=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",n),this.addEventListener("popover-close",s),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",n),this.removeEventListener("popover-close",s),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let n=document.activeElement,s=n instanceof HTMLElement?t.indexOf(n):-1,i=jt(e.key,s,t.length,{wrap:!0});i!==null&&t[i].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let n=e.target.closest("a, button");n&&!n.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
      ${this.items.map(t=>t.divider?a`<hr />`:t.header!=null?a`<div class="dropdown-header">${t.header}</div>`:a`
          <button type="button"
            class="lc-dropdown-item ${t.danger?"is-danger":""}"
            role="menuitem"
            ?disabled=${t.disabled}
            @click=${n=>this._pickItem(t,n)}
          >
            ${e?a`<span class="lc-dropdown-check">${t.checked?a`<lc-icon name="check" size="12"></lc-icon>`:""}</span>`:""}
            ${t.icon?a`<lc-icon name=${t.icon} size="13"></lc-icon>`:""}
            <span class="lc-dropdown-label">${t.label}</span>
          </button>
        `)}
    `}});var Il={sm:22,md:30,lg:40},Pl=P({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:c.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${Il[this.size]||Il.md}></lc-icon></div>`:D}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var Rl=P({tag:"lc-join",props:{orientation:c.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var jl=P({tag:"lc-label",props:{for:c.string(),text:c.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var ms=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),ji=(e,t)=>{let n=e;for(let s of ms(t)){if(n==null||typeof n!="object")return;n=n[s]}return n},Ol=(e,t,n)=>{let s=ms(t);if(!s.length)return e;let i=e;for(let o=0;o<s.length-1;o++){let r=s[o],l=i[r];(l==null||typeof l!="object")&&(i[r]=typeof s[o+1]=="number"?[]:{}),i=i[r]}return i[s[s.length-1]]=n,e};var hs=e=>ms(e).join("."),Ot=new Map,Dl={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},ne=(e,t)=>{Ot.set(e,t)},Ll=e=>Ot.get(e);var zl=e=>{let t=new Set,n=s=>{let i=s.cmsType||s.type,o=Dl[i]??(Ot.has(i)?[]:Dl.text);for(let r of o)t.add(r);if(s.type==="object")for(let r of s.fields||[])n(r);if(s.type==="array"){s.itemField&&n(s.itemField);for(let r of s.itemFields||[])n(r)}};for(let s of e)n(s);return t},fs=(e,t,n=()=>{},s=a)=>(Ot.get(e.cmsType||e.type)||Ot.get("text"))(e,t,n,s),Ie=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let n=e.target;return n?.type==="checkbox"?!!n.checked:n?.value},Di=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],vm=(e,t="")=>((n,s,i,o)=>o`
    <lc-input
      @input=${r=>i(Ie(r))}
      @change=${r=>i(Ie(r))}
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
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])ne(e,vm(e,t));ne("color",(e,t,n,s)=>s`
  <lc-color-picker
    @input=${i=>n(Ie(i))}
    @change=${i=>n(Ie(i))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Di(e.options).map(i=>String(i.value))}
  ></lc-color-picker>
`);ne("week-hours",(e,t,n,s)=>s`
  <lc-week-hours
    @change=${i=>n(Ie(i))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);ne("textarea",(e,t,n,s)=>s`
  <lc-textarea
    @input=${i=>n(Ie(i))}
    @change=${i=>n(Ie(i))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);ne("select",(e,t,n,s)=>s`
  <lc-select
    @change=${i=>n(Ie(i))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${Di(e.options)}
  ></lc-select>
`);ne("multi-select",(e,t,n,s)=>s`
  <lc-select
    @change=${i=>n(Ie(i))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Di(e.options)}
  ></lc-select>
`);var Fl=((e,t,n,s)=>s`
  <lc-checkbox
    @change=${i=>n(Ie(i))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);ne("checkbox",Fl);ne("switch",Fl);ne("file",(e,t,n,s)=>s`
  <lc-file-upload
    @change=${i=>n(i.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);ne("files",(e,t,n,s)=>s`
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
`);ne("json",(e,t,n,s)=>s`
  <lc-textarea
    @input=${i=>n(Ie(i))}
    @change=${i=>n(Ie(i))}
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
`);var Oi=(e,t,n,s,i)=>{let o=e.errors??{},r=o[hs(t.name)],l={...t,errors:o};return r?i`
    <div class="form-field has-error">
      ${fs(l,n,s,i)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:fs(l,n,s,i)};ne("object",(e,t,n,s)=>{let i=(e.fields||[]).map(o=>Oi(e,{...o,name:`${e.name}.${o.name}`},ji(t,o.name),r=>n({...t&&typeof t=="object"?t:{},[o.name]:r}),s));return e.collapsible?s`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${i}</div>
      </lc-accordion>
    `:s`
    <fieldset class="lc-form-group">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${i}
    </fieldset>
  `});ne("array",(e,t,n,s)=>{let i=Array.isArray(t)?t:[],o=e.itemFields||[],r=!o.length&&e.itemField?e.itemField:null,l=()=>r?r.defaultValue??null:Object.fromEntries(o.map(g=>[g.name,g.defaultValue??null])),d=(g,$)=>n(i.map((S,_)=>_===g?$:S)),m=(g,$)=>{let S=g+$;if(S<0||S>=i.length)return;let _=[...i];[_[g],_[S]]=[_[S],_[g]],n(_)},f=e.max!=null&&i.length>=Number(e.max),v=e.emptyLabel??G("lc-field","nothingYet");return s`
    <fieldset class="lc-form-list">
      ${e.label?s`<legend>${e.label}</legend>`:""}
      ${i.length===0&&v?s`<p class="lc-form-list-empty">${v}</p>`:""}
      ${i.map((g,$)=>s`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?Oi(e,{...r,name:`${e.name}[${$}]`,label:r.label||""},g,S=>n(i.map((_,w)=>w===$?S:_)),s):o.map(S=>Oi(e,{...S,name:`${e.name}[${$}].${S.name}`},ji(g,S.name),_=>d($,{...g&&typeof g=="object"?g:{},[S.name]:_}),s))}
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
          @click=${()=>n([...i,l()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(g=>s`
          <lc-button size="sm" ghost icon=${g.icon||D} title=${g.title||g.label}
            ?disabled=${e.disabled}
            @click=${()=>g.onClick?.(i)}>${g.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var wm=new Set(Ot.keys()),Nl=e=>wm.has(e.cmsType||e.type);var ql=null,Bl=e=>{ql=e},Vl=new Map,Ul=e=>{let t=ql,n=globalThis.customElements;if(t===null||n===void 0)return null;let s=e.filter(i=>n.get(i)===void 0);return s.length===0?null:Promise.all(s.map(i=>{let o=Vl.get(i);if(o!==void 0)return o;let r=t(i);return Vl.set(i,r),r})).then(()=>{})};var Li="lc-form",Hl="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",ln=(e,t,n)=>{t.includes(".")||t.includes("[")?Ol(e,t,n):e[t]=n},gs=e=>String(e).padStart(2,"0"),xm=/^\d{4}-\d{2}-\d{2}$/,$m=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,Wl=(e,t=!1)=>{if(typeof e=="string"){if(xm.test(e))return t?`${e}T00:00`:e;if($m.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let n=new Date(e);if(Number.isNaN(n.getTime()))return e;let s=`${n.getFullYear()}-${gs(n.getMonth()+1)}-${gs(n.getDate())}`;return t?`${s}T${gs(n.getHours())}:${gs(n.getMinutes())}`:s},Kl=P({tag:"lc-form",style:!0,props:{fields:c.array({defaultValue:[]}),data:c.object({defaultValue:{}}),loading:!1,typeHandlers:c.object({attribute:!1,defaultValue:{}}),errors:c.object({defaultValue:{}}),layout:c.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:c.object({attribute:!1,defaultValue:()=>({})}),_loads:c.object({reactive:!1,defaultValue:()=>new Map}),_refusing:c.boolean({reactive:!1,defaultValue:!1}),_pendingControls:c.boolean({reactive:!1,defaultValue:!1}),_controlLoad:c.number({reactive:!1,defaultValue:0})},events:{"field-change":c.object({name:c.string(),value:c.any(),values:c.object()}),"form-invalid":c.object({errors:c.object()}),"form-submit":c.object()},connected(){for(let n of this.fields||[])n.loadOptions&&this.loadFieldOptions(n);let e=n=>this._onControlEdit(n),t=n=>this._onControlInvalid(n);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=Ul([...zl(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,n=t?.getAttribute?.("name")||t?.name;if(!n)return;let s=this.getFieldConfig(n);s.name&&(this.errors={...this.errors,[n]:t.validationMessage||G(Li,"required",{label:s.label||n})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let n of this.visibleFields()){if(!n.required)continue;let s=e[n.name];(s==null||s===""||Array.isArray(s)&&s.length===0)&&(t[n.name]=G(Li,"required",{label:n.label||n.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${Hl}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:n}=e;if(!n)return!0;let s=t??this.data;return typeof n=="function"?!!n(s):!!s[n]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let n=t.dependsOn;!n||!(Array.isArray(n)?n:[n]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let n=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:n,error:""}};try{let s=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:s||[],error:""}}}catch(s){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:s instanceof Error?s.message:G(Li,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let n=this._options[e.name],s=n?.options??[],i=Array.isArray(t)?t:t===""||t==null?[]:[t],o=new Set(s.map(l=>typeof l=="object"?l.value:l)),r=i.filter(l=>!o.has(l)).map(l=>({value:l,label:String(l)}));return{...e,options:[...s,...r],disabled:e.disabled||!!n?.loading,...n?.error?{help:n.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},n=new Set(this.visibleFields().map(s=>s.name));for(let s of this.fields||[])n.has(s.name)&&(s.cmsType||s.type==="object"||s.type==="array"||this.typeHandlers[s.type]?.render)&&this.data[s.name]!==void 0&&(t[s.name]=this.data[s.name]);return e.forEach(s=>{let i=s.closest(Hl);if(i&&i!==s)return;let o=s.getAttribute("name")||s.name;if(!o||!n.has(o))return;let r=s.tagName.toLowerCase(),l=this.getFieldConfig(o);if(r==="lc-checkbox"||r==="lc-switch"||s.type==="checkbox"){ln(t,o,s.checked===!0);return}if(s.type==="number"||s.getAttribute("type")==="number"){let f=s.value;ln(t,o,f!==""&&f!==null&&f!==void 0?parseFloat(String(f)):null);return}if(r==="lc-file-upload"){ln(t,o,s.value??(l.type==="files"?[]:null));return}if(s.multiple||s.hasAttribute("multiple")||l.type==="multi-select"){let f=s.value;ln(t,o,Array.isArray(f)?f:f&&f!==""?[f]:[]);return}let m=s.value;ln(t,o,m===""||m===void 0?null:m)}),t},serialize(e){let t={...e};for(let n of this.fields||[]){let s=t[n.name];if(s!=null&&!(n.type==="file"||n.type==="files")){if(this.typeHandlers[n.type]){t[n.name]=this.typeHandlers[n.type].serialize?.(s,n)??s;continue}switch(n.type){case"json":if(typeof s=="string")try{t[n.name]=JSON.parse(s)}catch{}break;case"textarea":if(n.name.includes("json")||typeof n.defaultValue=="object")try{t[n.name]=JSON.parse(s)}catch{}break;case"number":typeof s=="string"&&(t[n.name]=s===""?null:parseFloat(s)||0);break;case"switch":case"checkbox":typeof s=="string"&&(t[n.name]=s==="true"||s==="1");break}}}return t},deserialize(e){let t={...e};for(let n of this.fields||[]){let s=t[n.name];if(s!==void 0){if(this.typeHandlers[n.type]){t[n.name]=this.typeHandlers[n.type].deserialize?.(s,n)??s;continue}switch(n.type){case"json":typeof s!="string"&&(t[n.name]=JSON.stringify(s,null,2));break;case"textarea":(Array.isArray(s)||typeof s=="object"&&s!==null)&&(t[n.name]=JSON.stringify(s,null,2));break;case"date":s&&(t[n.name]=Wl(s));break;case"datetime-local":s&&(t[n.name]=Wl(s,!0));break}}}return t},_onControlEdit(e){let t=e.target,n=t?.getAttribute?.("name")||t?.name;!n||!this.getFieldConfig(n).name||queueMicrotask(()=>this._announceEdit(n))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let n=this.collectFormData(),s=this.serialize(n);this.$emit("form-submit",s)},renderField(e,t){let n=this.typeHandlers[e.type]?.render;if(n)return n(e,t,o=>this._fieldChanged(e,o));let i=e.type==="object"||e.type==="array"||!!(e.cmsType&&Ll(e.cmsType))?o=>this._fieldChanged(e,o):()=>queueMicrotask(()=>this._announceEdit(e.name));return fs(e,t,i,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([n,s])=>[hs(n),String(s)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(n=>{let s=e[n.name],i={...this._withOptions(n,s),errors:t},o=t[hs(i.name)],r=i.help||i.description;return a`
            <div class="form-field ${i.class||""} ${o?"has-error":""}">
              ${i.label&&!Nl(i)?a`<lc-label text=${i.label} ?required=${i.required}></lc-label>`:""}
              ${this.renderField(i,s)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${o?a`<span class="form-error" role="alert">${o}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var Yl=P({mixins:[Ae],tag:"lc-input",props:{type:c.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:c.string(),min:c.any({defaultValue:null}),max:c.any({defaultValue:null}),step:c.any({defaultValue:null}),prefix:"",ariaLabel:c.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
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
    `}});var Gl=P({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:c.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:c.boolean(),static:!1},events:{select:c.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&je.click(e),this.$emit("select",{href:this.href})},render(){let e=a`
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
      </slot>`;return this.static?a`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?a`<a part="lc-list-row-row" href=${je.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:a`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var Xl=P({tag:"lc-media-card",style:!0,props:{src:c.string(),alt:c.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:c.boolean({attribute:!1})},events:{close:c.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(n=>n.nodeType===Node.ELEMENT_NODE||(n.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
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
    `}});var Ql=P({mixins:[cs({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:c.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:c.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:c.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let n=e.getBoundingClientRect();n.top<=t.clientY&&t.clientY<=n.top+n.height&&n.left<=t.clientX&&t.clientX<=n.left+n.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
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
    `}});var km=350,_m=45,Jl=P({mixins:[Ae],tag:"lc-number-input",props:{_holdTimer:c.object({reactive:!1,defaultValue:null}),value:c.number({defaultValue:null}),min:c.number({defaultValue:null}),max:c.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,n=()=>{t+=1;let s=t<8?1:t<16?4:10;this.nudge(e*this.step*s),this._holdTimer=setTimeout(n,Math.max(_m,200-t*12))};this._holdTimer=setTimeout(n,km)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let n=t;this.min!==null&&(n=Math.max(this.min,n)),this.max!==null&&(n=Math.min(this.max,n)),n=Number(n.toFixed(10)),n!==this.value&&(this.value=n,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,n=this.max!==null&&e>=this.max;return a`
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
    `}});var Zl=P({mixins:[ps],tag:"lc-popover",style:!0,props:{arrow:!0}});var ec=P({tag:"lc-progress-bar",props:{value:0,max:100,variant:c.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:c.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
    `}});var tc=P({tag:"lc-segmented",props:{options:c.array({defaultValue:[]}),value:"",values:c.array({defaultValue:[]}),multiple:!1,disabled:!1,size:c.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:c.object({value:c.string(),values:c.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let n=this._options().map(i=>i.value),s=[...n.filter(i=>t.has(i)),...[...t].filter(i=>!n.includes(i))];this.values=s,this.$emit("change",{value:e,values:s})},render(){let e=this._options(),t=this.multiple;return a`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||D} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(n=>{let s=this._isOn(n.value);return a`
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
          >${n.icon?a`<lc-icon name=${n.icon} size="14"></lc-icon>`:n.label??n.value}${n.count?a`<span class="segmented-count">${n.count}</span>`:D}</button>`})}
      </div>`}});var nc=P({tag:"lc-sidebar-section",style:!0,props:{label:"",count:c.number({defaultValue:null}),collapsed:!1,fill:!1,static:c.boolean(),icon:"",size:c.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:c.object({collapsed:c.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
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
        <div part="lc-sidebar-section-actions" @click=${n=>n.stopPropagation()}>
          <slot name="actions"></slot>
        </div>
      </div>
      <div part="lc-sidebar-section-body" ?hidden=${this.collapsed&&!this.static}>
        <slot></slot>
      </div>
    `}});var sc=P({mixins:[Ae],tag:"lc-slider",props:{_dragging:c.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:c.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),n=this.value.toString();t&&t.value!==n&&(t.value=n)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,n=this.value+e*this.step,s=Math.min(this.max,Math.max(this.min,Number(n.toFixed(t))));s!==this.value&&(this.value=s,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,n){let s=e<0?this.value<=this.min:this.value>=this.max;return a`
      <button
        type="button"
        class="slider-step"
        aria-label=${t}
        ?disabled=${this.disabled||s}
        @click=${()=>this._nudge(e)}
      >${n}</button>`},render(){let e=a`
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
      </div>`:e}});var ic=P({mixins:[rs({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:c.string(),maxSize:c.string(),minSecondary:"50px",primarySize:c.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:c.string(),resizable:!1,_primaryPanel:c.object({reactive:!1,defaultValue:null}),_secondaryPanel:c.object({reactive:!1,defaultValue:null}),_start:c.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let n=this._parseSize(e);return n?n.unit==="px"?n.value:n.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let n=this._start;if(!n)return;let s=this.direction==="horizontal"?e:t,i=n.primaryPx+s,o=this._toPixels(this.minSize,n.containerSize),r=this._toPixels(this.maxSize,n.containerSize);o!==null&&(i=Math.max(o,i)),r!==null&&(i=Math.min(r,i)),i=Math.min(i,n.containerSize-(this._toPixels(this.minSecondary,n.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${i}px`,this._secondaryPanel.style.flexBasis=`${n.containerSize-i}px`),this.primarySize=`${i}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var oc=["aria-label","aria-labelledby","aria-describedby"],rc=P({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:c.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:c.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:c.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:oc}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of oc){let n=this.getAttribute(t);n===null?e.removeAttribute(t):e.setAttribute(t,n)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
    `}});var Sm="lc-tabs",ac=P({tag:"lc-tabs",props:{_tabsBaseId:c.string({reactive:!1,defaultValue:""}),_raf:c.number({reactive:!1,defaultValue:0}),_suppressClick:c.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:c.array({attribute:!1,defaultValue:[],itemType:{id:c.string(),label:c.string(),icon:c.string(),badge:c.string(),closable:c.boolean(),disabled:c.boolean()}}),variant:c.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:c.boolean(),responsive:c.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":c.number(),"tab-close":c.object(),"tab-reorder":c.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let n=this._tabEls();if(!n.length)return;let i=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),o=t.composedPath(),r=n.find(m=>o.includes(m));if(i||!r)return;let l=n.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(l);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let m=this._reorderStep(t.key);if(m===0)return;let f=l+m;if(f<0||f>=n.length)return;t.preventDefault(),this._emitReorder(l,f);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let d=jt(t.key,this.activeTab,n.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});d!==null&&(this.activeTab=d,this.updateActivePanels(),n[d].focus(),this.$emit("tab-change",d))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let n=e.closest("[data-lc-tab], [slot=tab]");return n instanceof HTMLElement?n:null},_indexFromPath(e,t){for(let n of e){let s=this._tabFromNode(n);if(s&&t.includes(s))return t.indexOf(s)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let n=this._tabEls();!n[e]||!n[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(n[e],e),toId:this._tabId(n[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(n=>{let s=n.getBoundingClientRect().width;s>t&&(t=s)}),!(t<=0)&&e.forEach(n=>{n.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],n=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||ja("lc-tabs-"));let s=this._tabsBaseId;n.forEach((i,o)=>{let r=`${s}-tab-${o}`,l=`${s}-panel-${o}`;if(!i.hasAttribute("data-lc-tab")&&!i.dataset.lcId){let d=i.getAttribute("value")??i.getAttribute("data-id");d&&(i.dataset.lcId=d)}i.setAttribute("role","tab"),i.setAttribute("id",r),i.setAttribute("aria-selected",o===this.activeTab?"true":"false"),i.setAttribute("tabindex",o===this.activeTab?"0":"-1"),t[o]&&i.setAttribute("aria-controls",l),o===this.activeTab?i.setAttribute("active",""):i.removeAttribute("active")}),t.forEach((i,o)=>{let r=`${s}-panel-${o}`,l=`${s}-tab-${o}`;i.setAttribute("role","tabpanel"),i.setAttribute("id",r),n[o]&&i.setAttribute("aria-labelledby",l),t.length>1&&(o===this.activeTab?i.removeAttribute("hide"):i.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),n=this._indexFromPath(e.composedPath(),t);if(n===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let s=t[n];s.hasAttribute("disabled")||s.disabled||n!==this.activeTab&&(this.activeTab=n,this.updateActivePanels(),this.$emit("tab-change",n))},_onTabListClick(e){let t=e.composedPath().find(n=>n instanceof Element&&n.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let n=this._tabEls(),s=t instanceof Element?this._tabFromNode(t):null,i=s?n.indexOf(s):-1;i!==-1&&this._emitClose(i);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),n=this._indexFromPath(e.composedPath(),t);n===-1||!this._isClosable(t[n])||(e.preventDefault(),this._emitClose(n))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(g=>g instanceof Element&&g.matches?.("[part~=lc-tabs-close]")))return;let n=this._tabEls(),s=this._indexFromPath(t,n);if(s===-1)return;let i=n[s],o=i.closest("[part~=lc-tabs-item]")??i,r=e.clientX,l=e.clientY,d=null,m=!1,f=g=>{let $=g.clientX-r,S=g.clientY-l;if(!m&&Math.hypot($,S)<6)return;m||(m=!0,o.setAttribute("dragging","")),o.style.transform=this.vertical?`translateY(${S}px)`:`translateX(${$}px)`;let _=document.elementFromPoint(g.clientX,g.clientY),w=this._tabFromNode(_),u=w&&n.includes(w)?w:null;d&&d!==u&&d.removeAttribute("drag-over"),u&&u!==i&&u.setAttribute("drag-over",""),d=u===i?null:u},v=()=>{if(window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),o.removeAttribute("dragging"),o.style.transform="",d?.removeAttribute("drag-over"),!m||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!d||d===i))return;let g=n.indexOf(d);g!==-1&&g!==s&&this._emitReorder(s,g)};window.addEventListener("pointermove",f),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v)},_renderDataTab(e){return a`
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
              aria-label=${G(Sm,"close",{label:e.label})}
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

    `}});var lc=P({tag:"lc-tag",props:{variant:c.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:c.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:c.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
    `}});var cc=P({mixins:[Ae,ls()],tag:"lc-select",style:!0,props:{options:c.array({defaultValue:[]}),multiple:c.boolean(),searchable:c.boolean(),max:0,open:c.boolean({attribute:!1}),search:c.string({attribute:!1,defaultValue:""}),highlightIndex:c.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(n=>{let s=this._optionOf(n);return s?this._getLabel(s):n}).join(", ");if(!this.value)return"";let e=this.options.find(n=>this._getValue(n)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],n=[];for(let s of this.options){let i=this._getLabel(s).toLowerCase();i.startsWith(e)||i.split(/[\s(/-]+/).some(o=>o.startsWith(e))?t.push(s):i.includes(e)&&n.push(s)}return[...t,...n]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let n=jt(e.key,this.highlightIndex,t.length);n!==null&&(this.highlightIndex=n)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let n=this.selected;if(!n.includes(t)&&this._full())return;this._commit(n.includes(t)?n.filter(s=>s!==t):[...n,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(n=>n.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:n,label:s}=this,i=this.selectId,o=this.selected,r=this._full(),l=this._getFilteredOptions();return a`
      ${s?a`<div class="select-label-row"><lc-label for=${i} text=${s} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:o.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${d=>{d.target===d.currentTarget&&(d.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${o.map(d=>{let m=this._optionOf(d),f=this._getLeading(m);return a`<lc-tag closable size="sm" class="select-tag" data-value=${d} ?disabled=${e}
            @close=${v=>{v.stopPropagation(),this._remove(d)}}>${f?a`<span slot="icon" class="select-leading">${f}</span>`:""}${m?this._getLabel(m):d}</lc-tag>`})}
        ${r?"":a`<input
          type="text"
          id=${i}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${n||G("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${d=>d.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!r?a`
          <div class="select-dropdown" role="listbox">
            ${l.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:l.map((d,m)=>{let f=this._getLeading(d);return a`<div
                  role="option"
                  data-value=${String(this._getValue(d))}
                  aria-selected=${this.isSelected(this._getValue(d))?"true":"false"}
                  class="select-option ${m===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(d))?"selected":""}"
                  @mousedown=${v=>{v.preventDefault(),this._selectOption(d)}}
                  @mouseenter=${()=>{this.highlightIndex=m}}
                >${f?a`<span class="select-leading">${f}</span>`:""}<span class="select-option-label">${this._getLabel(d)}</span>${this.isSelected(this._getValue(d))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:D}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:n,label:s}=this,i=this.selectId,o=this._getFilteredOptions(),r=this.open?this.search:this._getSelectedLabel();return a`
      ${s?a`<lc-label for=${i} text=${s} ?required=${t}></lc-label>`:""}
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
          @change=${l=>l.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input"
        />
        <lc-icon name="chevron-down" class="select-arrow select-arrow-toggle"
          @mousedown=${this._toggleDropdown}></lc-icon>
        ${this.open?a`
          <div class="select-dropdown">
            ${o.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:o.map((l,d)=>a`
                <div
                  class="select-option ${d===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(l))?"selected":""}"
                  @mousedown=${m=>{m.preventDefault(),this._selectOption(l)}}
                  @mouseenter=${()=>{this.highlightIndex=d}}
                >
                  ${this._getLeading(l)?a`<span class="select-leading">${this._getLeading(l)}</span>`:""}${this._getLabel(l)}
                </div>
              `)}
          </div>
        `:D}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:n,placeholder:s,name:i,label:o,options:r}=this,l=this.selectId;return a`
        ${o?a`<lc-label for=${l} text=${o} ?required=${n}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${l}
            name=${i||D}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${n}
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
    `}});var dc=P({mixins:[Ae],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:c.number({defaultValue:null}),minlength:c.number({defaultValue:null}),resize:c.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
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
    `}});var Mm=["1/1","9/16","16/9","4/5","auto"],uc=P({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:c.string({defaultValue:"1/1",enum:Mm}),size:c.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:c.object({}),close:c.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:D;return a`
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
    `}});var pc=P({tag:"lc-toolbar",style:!0,props:{size:c.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:c.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:c.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var Tm=6,mc=P({tag:"lc-tooltip",style:!0,props:{_parent:c.object({reactive:!1,defaultValue:null}),_showTimer:c.object({reactive:!1,defaultValue:null}),position:c.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:c.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:c.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:n}=ds(this.position),{top:s,left:i}=us({trigger:e,floating:this.getBoundingClientRect(),side:t,align:n,offset:Tm,viewport:{width:Ne.width,height:Ne.height}});this.style.top=`${s}px`,this.style.left=`${i}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),n=()=>this.hide();for(let s of["mouseenter","focusin"])e.addEventListener(s,t);for(let s of["mouseleave","focusout"])e.addEventListener(s,n);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let s of["mouseenter","focusin"])e.removeEventListener(s,t);for(let s of["mouseleave","focusout"])e.removeEventListener(s,n);this._parent=null})}});var fc=(e,t,n=!1)=>t?n||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var hc=P({tag:"lc-link",style:!0,props:{content:c.object(),external:c.boolean(),skipRoute:c.boolean(),hideLabel:c.boolean(),disabled:c.boolean(),name:c.string(),alt:c.string(),label:c.string(),type:c.string(),href:c.string(),rel:c.string(),related:c.string(),ref:c.string(),icon:c.string(),iconSize:"md",tooltip:c.string(),tooltipPosition:c.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:c.boolean(),activeMatch:c.string(),exact:c.boolean(),confirmation:c.string(),popovertarget:c.string(),popovertargetaction:c.string(),tabindex:c.string(),ariaLabel:c.string(),ariaPressed:c.string()},_isActive(){return fc(je.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(yr.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(je.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let n=this,s=this.popovertargetaction||"toggle";return s==="toggle"?t.toggle(n):s==="show"?t._open(n):s==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&je.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=je.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
      ${this.icon?a`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?a`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,n=this.tabindex!=null?"-1":D,s=this.ariaLabel||this.alt||this.label||D;if(t)return a`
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
      `;let i=this._getHref();return a`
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
    `}});var gc=P({tag:"lc-button",props:{variant:c.string(),primary:c.boolean(),secondary:c.boolean(),danger:c.boolean(),success:c.boolean(),ghost:c.boolean(),outline:c.boolean(),border:c.boolean(),flat:c.boolean(),size:c.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var bc=P({tag:"lc-editable",props:{isEditing:!1,value:c.string(),editingValue:c.string(),onSave:c.function(),size:c.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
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
            `}});var zi=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),Cm=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},yc=P({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(Cm)},_keydown(e){let t=this._items(),n=t.findIndex(o=>o===e.target);if(n===-1)return;let s=t[n],i=null;if(e.key==="ArrowDown")i=t[n+1]??null;else if(e.key==="ArrowUp")i=t[n-1]??null;else if(e.key==="Home")i=t[0];else if(e.key==="End")i=t[t.length-1];else if(e.key==="ArrowRight")s._hasChildren()&&!s.expanded?zi(s)?.click():i=t[n+1]??null;else if(e.key==="ArrowLeft")s._hasChildren()&&s.expanded?zi(s)?.click():i=s.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")zi(s)?.click();else return;e.preventDefault(),i&&(s.setAttribute("tabindex","-1"),i.setAttribute("tabindex","0"),i.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var Em=e=>/[^\x00-\x7F]/.test(e),vc=P({tag:"lc-tree-item",props:{label:"",icon:"",expanded:c.boolean(),active:!1,modified:!1},events:{toggle:c.object(),select:c.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?Em(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var bs=(e,t=2)=>String(e).padStart(t,"0"),ys=(e,t)=>{let n=Math.floor(e/36e5),s=Math.floor(e%36e5/6e4),i=Math.floor(e%6e4/1e3);return`${bs(n)}:${bs(s)}:${bs(i)}${t}${bs(Math.floor(e%1e3),3)}`},xc=e=>(e.words||[]).map(t=>t.text).join(" "),$c=(e,t=0)=>(e||[]).map((n,s)=>`${s+1}
${ys(t+n.start,",")} --> ${ys(t+n.end,",")}
${xc(n)}`).join(`

`)+`
`,kc=(e,t=0)=>`WEBVTT

`+(e||[]).map(n=>`${ys(t+n.start,".")} --> ${ys(t+n.end,".")}
${xc(n)}`).join(`

`)+`
`,Am=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,wc=(e,t,n,s)=>Number(e)*36e5+Number(t)*6e4+Number(n)*1e3+Number(String(s).padEnd(3,"0")),_c=e=>{let t=[],n=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let s of n){let i=s.split(`
`).map(l=>l.trim()).filter(Boolean);if(!i.length)continue;/^\d+$/.test(i[0])&&i.shift();let o=i[0]&&Am.exec(i[0]);if(!o)continue;let r=i.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:wc(o[1],o[2],o[3],o[4]),endMs:wc(o[5],o[6],o[7],o[8]),text:r})}return t.sort((s,i)=>s.startMs-i.startMs)};var Im=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],Pm=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],Fi=e=>{let t=Math.floor(e/6e4),n=Math.floor(e%6e4/1e3),s=Math.floor(e%1e3/100);return`${t}:${String(n).padStart(2,"0")}.${s}`},Sc=e=>(e.words||[]).map(t=>t.text).join(" "),Mc=P({tag:"studio-captions-panel",style:!0,props:{clip:c.object(),slug:"",playheadMs:c.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:c.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&R.setCaptionPages(t.id,e)},_patchPage(e,t){let n=this._pages().map((s,i)=>i===e?{...s,...t}:s);this._patchPages(n)},_patchWord(e,t,n){let s=this._pages()[e];if(!s)return;let i=s.words.map((l,d)=>{if(d!==t)return l;let m={...l,...n};return n.emph===null&&delete m.emph,m}),o=Math.min(...i.map(l=>l.start)),r=Math.max(...i.map(l=>l.end));this._patchPage(e,{words:i,start:Math.min(s.start,o),end:Math.max(s.end,r)})},_seekTo(e){R.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],n=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!n.length)return;let s=n.length===t.words.length?t.words.map((i,o)=>({...i,text:n[o]})):vi(n,t.start,t.end);this._patchPage(e,{words:s})},_splitPage(e,t){let n=this._pages()[e];if(!n||t<=0||t>=n.words.length)return;let s=n.words.slice(0,t),i=n.words.slice(t),o=i[0].start,r=[...this._pages()];r.splice(e,1,{...n,words:s,end:o},{...n,words:i,start:o}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],n=this._localT();if(!t)return;let s=t.words.findIndex(i=>i.start>=n);this._splitPage(e,s)},_mergeWithNext(e){let t=this._pages(),n=t[e],s=t[e+1];if(!n||!s)return;let i={...n,words:[...n.words,...s.words],end:s.end},o=[...t];o.splice(e,2,i),this._patchPages(o)},_deletePage(e){this._patchPages(this._pages().filter((t,n)=>n!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;R.downloadBlob(new Blob([$c(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;R.downloadBlob(new Blob([kc(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let n=this.clip,s=_c(await t.text()),i=n?.start||0,o=s.map(r=>({start:r.startMs-i,end:r.endMs-i,text:r.text})).filter(r=>r.end>0).map(r=>{let l=Math.max(0,r.start);return{start:l,end:r.end,words:vi(r.text.split(/\s+/).filter(Boolean),l,r.end)}});if(!o.length)return void te.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(o),te.notify({title:"Captions imported",body:`${o.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,n){let s=(i,o)=>this._patchWord(e,n,{[i]:Math.max(0,(t[i]||0)+o)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>s("start",-100)}>−.1</button>
          <span class="cp-we-time">${Fi(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>s("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,n,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>s("end",-100)}>−.1</button>
          <span class="cp-we-time">${Fi(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>s("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${Im.map(i=>a`
            <button class="cp-emph-swatch ${t.emph?.color===i?"is-on":""}" style="background:${i}"
              @click=${()=>this._patchWord(e,n,{emph:{...t.emph||{},color:i}})}></button>
          `)}
          ${Pm.map(i=>a`
            <button class="cp-we-btn ${t.emph?.scale===i.value?"is-on":""}"
              @click=${()=>this._patchWord(e,n,{emph:{...t.emph||{},scale:i.value}})}>${i.label}</button>
          `)}
          ${t.emph?a`
            <button class="cp-we-btn" title="Clear emphasis" @click=${()=>this._patchWord(e,n,{emph:null})}>
              <lc-icon name="x" size="10"></lc-icon>
            </button>
          `:""}
        </div>
      </div>
    `},_renderExpanded(e,t){let n=this._localT(),s=this.selWordIdx;return a`
      <div class="cp-expanded">
        <div class="cp-words">
          ${e.words.map((i,o)=>a`
            <button class="cp-word ${n>=i.start&&n<i.end?"is-live":""} ${s===o?"is-sel":""} ${i.emph?"has-emph":""}"
              style=${i.emph?.color?`border-bottom-color:${i.emph.color}`:""}
              @click=${()=>{this.selWordIdx=s===o?-1:o}}>${i.text}</button>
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
    `},render(){let e=this.clip;if(!e)return a``;let t=this._pages(),n=this._activeIdx();return a`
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
          ${t.map((s,i)=>a`
            <div class="cp-row ${i===n?"is-active":""}" data-page-idx=${i}>
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(s.start)}>${Fi(e.start+s.start)}</button>
              ${this.editingIdx===i?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${o=>this.draftText=o.target.value}
                  @keydown=${o=>{o.key==="Enter"&&this._commitText(i),o.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(i)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=i,this.draftText=Sc(s),this.expandedIdx=i,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${Sc(s)}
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
    `}});var Rm=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},Tc=P({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:c.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=we(),n=!1,s={...this.thumbs};for(let i=0;i<e.length;i++){let o=`${i}:${Rm(e[i])}`;if(s[`p${i}`]?.key!==o)try{let r=await _t(e[i],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(s[`p${i}`]={key:o,url:URL.createObjectURL(r)},n=!0)}catch{}}for(let i of Object.keys(s))Number(i.slice(1))>=e.length&&(delete s[i],n=!0);n&&(this.thumbs=s)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let n=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(n<0||n===t)&&this._emit("move",{from:n,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
      <div class="cf-root">
        <div class="cf-strip">
          ${e.map((t,n)=>{let s=this.thumbs[`p${n}`],i=n===this.activePage;return a`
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
                  ${e.length>1?a`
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
    `}});var Ni=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var ke=e=>e.id||e.key||"",cn=e=>e.defaultValue!==void 0?e.defaultValue:e.default,Vi=(e=[])=>{let t={};for(let n of e){let s=ke(n);s&&(t[s]=cn(n))}return t},Om=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Dm=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),Cc=(e,t)=>{let n=ke(e),s={name:n,label:e.label||Ni(n),type:Om(e),required:!!e.required};if(e.placeholder&&(s.placeholder=e.placeholder),e.help&&(s.help=e.help),e.options&&(s.options=Dm(e.options)),cn(e)!==void 0&&(s.defaultValue=cn(e)),e.min!==void 0&&(s.min=e.min),e.step!==void 0&&(s.step=e.step),e.media&&(s.accept=e.media),e.type!=="list")return e.max!==void 0&&(s.max=e.max),s;s.itemFields=(e.itemSchema??[]).filter(r=>ke(r)).map(r=>Cc(r,t)),s.addLabel=t.addLabel??"Add",s.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let i=e.dataImporter,o=t.onImportClick;return i!==void 0&&i.length>0&&o!==void 0&&(s.actions=[{label:"Import",icon:"import",title:`Import data from ${i}`,onClick:()=>o(i)}]),s},vs=(e=[],t={})=>e.filter(n=>ke(n)).map(n=>Cc(n,t));ne("media-uri",(e,t,n,s)=>s`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${i=>n(i.detail?.value)}
  ></library-uri-field>
`);var dn=e=>Vi(e),me=(e,t,n,s={})=>a`
  <lc-form
    layout="stacked"
    .fields=${vs(e,s)}
    .data=${t||{}}
    @field-change=${i=>n(i.detail.name,i.detail.value)}
  ></lc-form>
`;var Ec=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),Ac=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},Ic=(e,t)=>{let n=e?.layers??[],s=null;for(let m of n)m.type==="text"&&!Ec(m)&&(!s||(m.fontSize||0)>(s.fontSize||0))&&(s=m);let i=n.filter(m=>(m.type==="image"||m.type==="gif")&&m.src),r=n.find(m=>m.type==="shape"&&m.shape==="rect"&&Ac(m)>0&&Ac(m)<.013&&m.color&&m.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:s?.text||"Follow for more \u{1F30D}",accent:r,photoUri:i[0]?.src||""};let l={title:s?.text||"",accent:r,photoUri:i[0]?.src||"",photos:i.map(m=>m.src)};if(t!=="item")return l;let d=n.find(m=>m.type==="text"&&Ec(m));return{...l,n:d?Number(d.text):1,detail:""}};var lt=e=>!!e&&typeof e=="object"&&!Array.isArray(e),qi=e=>lt(e)&&typeof e.over=="string";var Hi=e=>On(e)?.path.split("||").map(t=>t.trim())??[],Bi=e=>lt(e)?Object.values(e).flatMap(t=>it(t)):[],Ui=e=>lt(e)?Object.values(e).flatMap(t=>Hi(typeof t=="string"?t:lt(t)&&typeof t.path=="string"?t.path:"")):[],Pc=e=>Array.isArray(e)?e.flatMap(t=>lt(t)?[...dt(t.if),...Bi(t.set)]:[]):[],Lm=e=>Array.isArray(e)?e.flatMap(t=>lt(t)?[...typeof t.match=="string"?Hi(t.match):[],...dt(t.if),...Bi(t.style),...Bi(t.set)]:[]):[],zm=e=>[...Ui(e.bind),...Pc(e.when),...e.type==="text"?[...it(e.text),...(e.spans??[]).flatMap(t=>it(t.text)),...Lm(e.highlight)]:[]];var Rc=e=>{let t=new Set,n=(s,i)=>{for(let o of s.split("||")){let r=o.trim().split(".")[0];!r||r.startsWith("$")||t.add(i?.get(r)??r)}};for(let s of Object.values(e.outputs??{}))for(let i of s.pages??[]){if(dt(i.showIf).forEach(r=>n(r)),lt(i.repeat)&&typeof i.repeat.over=="string"&&n(i.repeat.over),Ui(i.meta?.bind).forEach(r=>n(r)),Pc(i.meta?.when).forEach(r=>n(r)),lt(i.template)&&!(i.layers??[]).length){let r=i.template;it(r.id).forEach(l=>n(l)),typeof r.inputs=="string"?Hi(r.inputs).forEach(l=>n(l)):Ui(r.inputs).forEach(l=>n(l))}let o=new Map((i.layers??[]).map(r=>[r.id,r]));for(let r of i.layers??[]){let l=qi(r.repeat)?r:r.parentId?o.get(r.parentId):null,d=l&&qi(l.repeat)?l.repeat:null,m=d?new Map([[d.as||"item",d.over.split("||")[0].trim().split(".")[0]]]):void 0;qi(r.repeat)&&r.repeat.over.split("||").forEach(f=>n(f)),dt(r.showIf).forEach(f=>n(f,m)),zm(r).forEach(f=>n(f,m))}}return t};var ws=({build:e,delay:t=200})=>ue({props:{previews:c.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:c.number({reactive:!1,defaultValue:0}),_previewKey:c.string({reactive:!1,defaultValue:""}),_previewSeq:c.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let n=await this[e]();if(!n||n.key===this._previewKey)return;let s=++this._previewSeq;this._previewKey=n.key,this.previewsPending=!0;let i={};for(let o of n.items)try{let r=await _t(o.scene,o.options);r&&(i[o.id]=URL.createObjectURL(r))}catch{}if(s!==this._previewSeq){for(let o of Object.values(i))URL.revokeObjectURL(o);return}this.revokePreviews(),this.previews=i,this.previewsPending=!1},revokePreviews(){for(let n of Object.values(this.previews||{}))try{URL.revokeObjectURL(n)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var Wi=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),Fm=(e,t)=>{let n={...e};for(let s of t)n[s]=(Array.isArray(e[s])?e[s]:[]).map(i=>typeof i=="string"?{uri:i}:i);return n},jc=(e,t)=>{let n={...e};for(let s of t)n[s]=(Array.isArray(e[s])?e[s]:[]).map(i=>i&&typeof i=="object"?i.uri:i).filter(Boolean);return n},Oc=P({tag:"studio-design-swap-modal",style:!0,mixins:[ws({build:"_previewJob"})],props:{open:!1,slug:"",page:c.object({defaultValue:null}),pageIdx:0,values:c.object({defaultValue:{}}),selectedId:"",kindId:"",entries:c.array({defaultValue:[]}),_docsSeq:c.number({reactive:!1,defaultValue:0}),_docs:c.object({reactive:!1,defaultValue:null}),_loadSeq:c.number({reactive:!1,defaultValue:0})},events:{apply:c.object({idx:c.number(),templateId:c.string(),inputs:c.object()}),close:c.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=V.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,n=this._pageKind(),s=V.templateKind(n),i=await V.templateEntries({kind:n}),o=await Promise.all(i.map(async d=>[d.id,await V.loadTemplate(d.id).catch(()=>null)]));if(e!==this._loadSeq||!s)return;this._docs=new Map(o.filter(([,d])=>d)),this.kindId=n,this.entries=i;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:i[0]?.id||"";let l=n.slice(6);this.values=Fm({...Ic(t,l),...t.template?.inputs||{}},Wi(s)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?V.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let n=Rc(t);for(let s of e.computed??[])if(n.has(String(s.key))&&Array.isArray(s.from))for(let i of s.from)n.add(String(i));return e.variables.filter(s=>n.has(String(s.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=jc(this.values,Wi(e)),n=ta(e,t),s=[];for(let i of this.entries){let o=this._docs.get(i.id),r=o?Qr(o,n,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&s.push({id:i.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:we(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:s}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:jc(this.values,Wi(e))}),this._close())},async _edit(){let e=await V.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await ve(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await te.confirm(`Reset "${e.name}"?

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
            ${me(this._fields(),this.values,(t,n)=>this._onChange(t,n))}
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
    `}});var xs=e=>ue({connected(){let t=n=>this[e](n);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var Dc=e=>{let t=new Map;for(let n of Kr)t.set(n.id,{label:n.label,items:[]});for(let n of Pn()){if(n.appliesTo!=="any"&&e&&!n.appliesTo.includes(e))continue;let s=t.get(n.category);s&&s.items.push(n)}return[...t.values()].filter(n=>n.items.length>0)},Lc=P({tag:"studio-filter-strip",mixins:[xs("_onKey")],style:!0,props:{filters:c.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":c.object({id:c.string()}),"filter-replace":c.object({id:c.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let n=this._allFilterIds();if(!n.length)return;let s=this._activeFilterId(),i=s?n.indexOf(s):-1,o=e.key==="ArrowRight"?(i+1)%n.length:(i-1+n.length)%n.length;this._pick(n[o])},_allFilterIds(){return Dc(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=Dc(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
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
        ${e.map(n=>a`
          <div class="fs-group">
            <div class="fs-cat-label">${n.label}</div>
            <div class="fs-chips">
              ${n.items.map(s=>a`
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
    `}});var Ki=(e,t,n)=>{let s=t??e.default,i=`${Number(s).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${i}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(s)}
        @input=${o=>n(Number(o.target.value))} />
    </label>
  `},un=({icon:e,name:t,unknown:n,onRemove:s,body:i})=>n?a`
    <div class="anim-item anim-unknown">
      ${n}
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
      ${i??D}
    </div>
  `,zc=P({tag:"studio-filter-stack",style:!0,props:{filters:c.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":c.object({filters:c.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:kt(e)}])},_replaceLast(e){let t=[...this.filters||[]],n={id:e,params:kt(e)};t.length===0?t.push(n):t[t.length-1]=n,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((n,s)=>s===e?{...n,params:{...n.params||{},...t}}:n))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,n)=>{let s=ci(t.id);return un({icon:s?.icon,name:s?.name,unknown:s?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(n),body:s?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(s.params||[]).map(i=>Ki(i,t.params?.[i.key],o=>this._patchParams(n,{[i.key]:o})))}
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
    `}});var Nm=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],Fc=P({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:c.object({family:c.string(),value:c.string()})},async connected(){this.fonts=await ca(),this.value&&Zt(this.value),this._loadBrand(),this.$own(Oe(aa,()=>this._loadBrand()))},async _loadBrand(){let e=await V.getBrandKit();this.brandFonts=Vn(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)Zt(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(n=>n.family.toLowerCase().includes(t))}return e},_pick(e,t){Zt(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){Zt(e)},render(){return a`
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
              ${Nm.map(e=>a`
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
    `}});var Yi=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],Nc=P({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:c.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:c.any(),export:c.object({props:{format:c.string(),quality:c.number(),transparent:c.boolean(),scale:c.number()}})},_formatDef(){return Yi.find(e=>e.id===this.format)||Yi[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,n=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${Yi.map(s=>a`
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
    `}});var Vm=ce(),Vc=be([]),B0=hr(()=>Ve.value),$s=be(0),qm=ce(),Bc=be([]),Uc=ce(),Gi=(e,t)=>{let n=e.peek();return e.subscribe(s=>{s!==n&&(n=s,t(s))})};var qc=!1;Or.subscribe(e=>{qc||e===null||(qc=!0,qm.emit({newMode:null}))});Gi(jr.changed,()=>{Vc.value=Vc.peek().slice(),Vm.emit({})});Gi(Dr,()=>{$s.value=$s.peek()+1});Gi(Lr,()=>{$s.value=$s.peek()+1});var ks=(e,t,{loading:n,empty:s,error:i,ensure:o=!0}={})=>()=>{o&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return s&&Array.isArray(r)&&r.length===0?s():t(r);let l=e.error.value;return l?i?i(l):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,n?n():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var Bm=320,Xi=new Map,Qi=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),Ji=async(e,t)=>{try{let n=await _t(e,{format:"webp",quality:.82,scale:Bm/e.meta.width,t});return n?URL.createObjectURL(n):""}catch{return""}},Zi=async(e,t)=>{if(Xi.has(e))return Xi.get(e);let n=await t();return Xi.set(e,n),n},Hc=e=>Zi(`fx:${e}`,()=>{let t=Qi();return t.effects=[{id:e,params:Gr(e)}],Ji(t,0)}),Wc=e=>Zi(`flt:${e}`,()=>{let t=Qi();return t.filters=[{id:e,params:kt(e)}],Ji(t,0)}),Kc=e=>Zi(`an:${e}`,()=>{let t=Qi(),n=Wr(e)||{},s=n.duration||400,i=t.layers.find(o=>o.id==="txt");return i&&(i.animations=[{presetId:e,range:"in",params:n}]),Ji(t,Math.round(s*.45))});var Um=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],Hm=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return Um.some(n=>t===n||t.endsWith(`.${n}`))}catch{return!1}},Dt=e=>/^https?:\/\//i.test(String(e||"").trim()),Yc=e=>{let t=String(e||"").trim();return t?Dt(t)?{kind:Hm(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var Lt=e=>{let t=Array.isArray(e)?e:[e];return ue({props:{_thumbObserver:c.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(n=>{for(let s of n){if(!s.isIntersecting)continue;let i=s.target,o=t.find(r=>i.matches(r.selector));o&&this[o.load](i.dataset[o.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let n of t)for(let s of this.querySelectorAll(n.selector))this._thumbObserver.observe(s)}}})},Gc=e=>ue({connected(){let t=new IntersectionObserver(n=>{n.some(s=>s.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var Wm={"project.json":"clapperboard"},Km={json:"braces",md:"file-text"},Ym=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return Wm[e]||Km[t]||Bn(en(t))},eo=Nr,Xc=e=>e.replace(eo,"").replace(/\/+$/,""),pn=e=>ve(xt(Xc(e))),Gm=e=>{if(e.endsWith("/project.json"))return pn(e.replace(/project\.json$/,""))},Xm=e=>e.replace(/\/+$/,"").split("/").pop()||"",to=(e,t)=>{let n=t.tree[e];if(!n)return"";let s=Xm(e),i=!!t.expanded[e];if(n.type==="file")return a`
      <lc-tree-item label=${s} icon=${Ym(s)}
        @click=${d=>{d.stopPropagation(),Gm(e)}}>
      </lc-tree-item>
    `;let o=n.project,r=o&&o.name||s,l=o?o.kind==="image"?"image":"clapperboard":i?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${l} ?expanded=${i}
      @click=${d=>{d.stopPropagation(),t.on.toggle(e)}}>
      ${o?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${d=>{d.stopPropagation(),pn(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${i?(n.children||[]).map(d=>to(d,t)):""}
    </lc-tree-item>
  `},Qm=(e,t)=>{let n=t.tree[e],s=n?.project;if(!s)return"";let i=s.kind==="image"?"image":s.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>pn(e)}>
        <lc-icon name=${i} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${s.name||Xc(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${o=>t.on.showProjectMenu(o,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(n.children||[]).map(o=>to(o,t))}</lc-tree>
      </div>
    `:""}
  `},Jm=e=>{let n=(e.tree[eo]?.children||[]).filter(o=>!o.replace(eo,"").split("/")[0].startsWith("_"));if(!n.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let s=n.filter(o=>e.tree[o]?.project),i=n.filter(o=>!e.tree[o]?.project);return a`
    <div class="px-1 py-1">
      ${s.map(o=>Qm(o,e))}
      ${i.length?a`<lc-tree>${i.map(o=>to(o,e))}</lc-tree>`:""}
    </div>
  `},Qc=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${ks(e.projects,()=>Jm(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var no=null,Zm=()=>{if(no?.isConnected)return no;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),no=e,e},Qe=(e,{items:t,target:n,point:s,anchor:i,position:o="bottom-left"})=>{let r=s??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),l=Zm(),d=i??(e?.currentTarget instanceof Element?e.currentTarget:null);d?l.openFor(d,{items:t,target:n,position:o}):l.openAt(r.x,r.y,{items:t,target:n})};var Jc={renders:"render",needs:"project"},ef=e=>Jc[e]?{source:Jc[e]}:{kind:e},tf=async e=>{if(!e)return{items:[],thumbs:{}};let t=await oa();return{items:t,thumbs:await fa(t)}},nf=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:Bn(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),Zc=P({tag:"studio-insert-browser",style:!0,mixins:[Lt({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:c.string({defaultValue:"insert",sync:"local"}),insertTab:c.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:c.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:c.array({defaultValue:[],sync:"studioDoc"}),project:c.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:c.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:c.array({defaultValue:[]}),thumbs:c.object({defaultValue:{}}),itemThumbs:c.object({defaultValue:{}}),tree:c.object({defaultValue:{}}),expanded:c.object({defaultValue:{}}),projectCount:0,_media:c.object({reactive:!1,defaultValue:null}),_projects:c.object({reactive:!1,defaultValue:null})},async connected(){this._media=mi(()=>tf(we()),{name:"studio:insert-media",invalidateOn:Uc}),this._projects=mi(()=>{let e=we();return e?qr({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),Bc.subscribe(()=>this._media.invalidate()),Oe(zn,()=>{this._media.invalidate(),this._projects.invalidate()}),Oe(Nn,()=>this._media.invalidate()),la.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return Ta(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return ma(this.library,ef(t)).filter(n=>!n.disabled&&n.uri&&(this.insertTab!=="media"||n.kind!=="audio")).map(nf)},_selectionItems(){let e=this._category();return e==="filters"?Pn().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?Rn.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?In(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),n=Ca(e,{kind:this._kind(),snippets:ea()});return e==="media"||e==="audio"?Kn([...Wn(n,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?Kn([...Wn(n,t),...this._selectionItems()],this.query):Kn(Wn(n,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,n]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],s="";try{if(t==="snippet"){let i=ut(n);i&&i.build&&(s=await V.snippetPreview(i,dn(i.inputs||[])))}else if(t==="filter")s=await Wc(n);else if(t==="effect")s=await Hc(n);else if(t==="preset")s=await Kc(n);else return}catch{s=""}this.itemThumbs={...this.itemThumbs,[e]:s}},async _onSearchKey(e){if(e.key!=="Enter"||!Dt(this.query)||this.importing)return;let t=Yc(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let n=await V.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});te.notify({title:"Added to the library",body:n.name,kind:"success"}),this.query=""}catch(n){te.notify({title:"Import failed",body:n instanceof Error?n.message:String(n),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||pa(e.dataTransfer,t.asset)},_onContextMenu(e,t){let n=[{label:"Insert",icon:"plus",action:()=>R.insertItem(t)}];if(t.kind==="asset"&&t.asset&&n.push({label:"Remove from library",icon:"trash-2",action:()=>{ia(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let s=t.snippetId;n.push({label:"Delete snippet",icon:"trash-2",action:()=>Zr(s)})}e.preventDefault(),Qe(null,{items:n,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${n=>this._onDragStart(n,e)}
        @select=${()=>R.insertItem(e)}
        @contextmenu=${n=>this._onContextMenu(n,e)}></lc-tile>
    `},_renderInsert(){let e=R,t=this._kind(),n=this._category(),s=Dt(this.query)?[]:this._items(),i=this.recentInserts.map(r=>s.find(l=>l.id===r)).filter(r=>!!r).slice(0,4),o=this.insertTab==="effects"&&n!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":Dt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${Sa.map(r=>a`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${Ma(this.insertTab,t).map(r=>a`
            <lc-tag size="sm" clickable ?selected=${n===r.id} @click=${()=>{e.insertCategory=r.id}}>${r.label}</lc-tag>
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
          ${this.insertTab==="media"||this.insertTab==="audio"?ks(this._media,()=>this._renderGrid(s),{loading:()=>a`<div class="ib-hint">Loading…</div>`}):this._renderGrid(s)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:Dt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return Qc({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>ve("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),Qe(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>pn(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var ed=({event:e,stripCol:t,rowsEl:n,msPerPx:s=Yn})=>{if(!t||!n||!e)return null;let i=t.getBoundingClientRect(),o=n.getBoundingClientRect(),r=Math.max(0,e.clientX-i.left),l=Math.max(0,e.clientY-o.top),d=Math.max(0,Gn(r*s)),m=Math.max(0,Math.floor(l/mt));return{ms:d,displayIdx:m}},_s=(e,t)=>{let n=new Set;if(!e)return n;if(n.add(e),(t||[]).find(i=>i.id===e)?.type==="group")for(let i of t)i.parentId===e&&n.add(i.id);return n},mn=({rows:e,displayIdx:t,allLayers:n,sourceSet:s})=>{let i=(n||[]).filter(r=>!s.has(r.id)),o=null;for(let r=t;r<(e||[]).length;r++){let l=e[r];if(l.depth===0&&!s.has(l.layer.id)){o=l.layer;break}}return o?i.findIndex(r=>r.id===o.id)+1:0},td=({rows:e,displayIdx:t,allLayers:n})=>mn({rows:e,displayIdx:t,allLayers:n,sourceSet:new Set});var sf={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},nd=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${n=>n.stopPropagation()}
    @blur=${n=>t.commitRename(e,n.target.value)}
    @keydown=${n=>{n.key==="Enter"?n.target.blur():n.key==="Escape"&&(t.cancelRename(),n.target.blur())}} />
`,of=(e,t)=>{let{selectedClipIds:n,renamingId:s,timeline:i,dragPrefix:o,on:r}=t,l=n?.includes(e.id),d=!!e.hidden,m=(i?.layers||[]).filter($=>$.parentId===e.id).length,f=e.name||"Group",v=s===e.id,g=!!e.locked;return a`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${l?"is-selected":""} ${d?"is-off":""} ${g?"is-locked":""}"
        title="${f} · ${m} child${m===1?"":"ren"}"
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
        ${v?nd(e,r):a`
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
  `},rf=(e,t,n)=>{let{selectedClipIds:s,renamingId:i,dragPrefix:o,on:r}=n,l=s?.includes(e.id),d=e.hidden,m=sf[e.type]||"circle",f=ae[e.type],v=st(e),g=Me(n.timeline.layers||[],e),$=`${f?.label||e.type}${d?" \xB7 hidden":""}${g?" \xB7 locked":""}`,S=i===e.id;return a`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${l?"is-selected":""} ${d?"is-off":""} ${g?"is-locked":""}"
        title=${$}
        style=${t?`padding-left:${t*16}px;`:""}
        @click=${_=>r.rowClick(_,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${d?"is-off":""}"
          title=${d?"Show":"Hide"}
          @click=${_=>r.toggleVisibility(_,e)}>
          <lc-icon name=${d?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock":"Lock"}
          @click=${_=>r.toggleLock(_,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${m} size="12" class="lp-type"></lc-icon>
        ${S?nd(e,r):a`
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
  `},sd=(e,t)=>e.isGroup?of(e.layer,t):rf(e.layer,e.depth,t);var af=new Map;var zt=(e,t)=>{let n=af.get(e);if(n!==void 0)return n.run(t)};var so=(e,t)=>{R.selectClip(e.id,"set"),setTimeout(()=>zt(t),0)},lf=(e,{onRename:t}={})=>{let n=R;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>n.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>n.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>n.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>n.deleteGroupCascade(e.id)}];let s=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>n.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>n.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>n.splitLayers([e.id])}];return e.parentId&&s.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>n.removeFromGroup(e.id)}),s.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>n.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>n.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>n.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>n.layerBack(e.id)}),e.type==="image"&&s.push({label:"Replace image",icon:"image",group:"4",action:()=>so(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>so(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>so(e,"studio.image.erase")}),s.push({label:"Delete",icon:"trash-2",group:"9",action:()=>n.deleteClip(e.id)}),s},ft=(e,t,n)=>{Qe(null,{items:lf(e,n),target:e,point:t})};var io="studio-layer:",id=P({tag:"studio-layer-panel",style:!0,props:{timeline:c.object(),selectedClipIds:c.array({defaultValue:[]}),renamingId:""},_displayRows(){return An(this.timeline?.layers||[])},_toggleGroupCollapse(e){R.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),R.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let n=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";R.selectClip(t.id,n)},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let n=e.currentTarget.getBoundingClientRect();ft(t,{x:n.left,y:n.bottom+4},{onRename:s=>this._startRename(s)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let n=(t||"").trim();n!==(e.name||"")&&R.updateClip(e.id,{name:n||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:io,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=R;if(!e?.draggedId?.startsWith?.(io))return;let n=e.draggedId.slice(io.length),s=this.timeline?.layers||[];if(!s.find(r=>r.id===n))return;let i=_s(n,s),o=mn({rows:this._displayRows(),displayIdx:e.index??0,allLayers:s,sourceSet:i});i.size>1?t.moveLayers([...i],o):t.moveLayer(n,o)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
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
            .onDropped=${n=>this._onLayerDrop(n)}>
            ${e.map(n=>sd(n,t))}
          </lc-droparea>
        `}
      </div>
    `}});var cf=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],od=(e,t="en",n=Date.now())=>{let s=Date.parse(e||"");if(Number.isNaN(s))return"";let i=s-n;try{let o=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[r,l]of cf)if(Math.abs(i)>=l)return o.format(Math.round(i/l),r);return o.format(0,"second")}catch{return""}};var df=30*864e5,uf=9,pf=[{value:"",label:"All"},{value:"video",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],mf={video:"clapperboard",image:"image",carousel:"layers",story:"smartphone"},ff={video:"Reel",image:"Image",carousel:"Carousel",story:"Story"},rd=e=>Ve.value.includes(e),oo=e=>{let t=e.kind||"video",n=Number(e.width)||0,s=Number(e.height)||0;return t==="image"&&n&&s/n>1.7?"story":t},hf=()=>document.documentElement.lang||navigator.language||"en",ad=P({tag:"studio-projects-view",style:!0,mixins:[Lt([{selector:"[data-cover]",key:"cover",load:"_ensureCover"},{selector:"[data-template]",key:"template",load:"_ensureTemplateThumb"}])],props:{uri:c.string(),projects:c.array({defaultValue:[]}),rendered:c.object({attribute:!1,defaultValue:{}}),covers:c.object({attribute:!1,defaultValue:{}}),templates:c.array({defaultValue:[]}),templateTotal:0,templateThumbs:c.object({attribute:!1,defaultValue:{}}),kind:"",kinds:c.array({defaultValue:[]}),show:"progress",loaded:!1,unavailable:""},async connected(){let e=await Mt();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}let t=()=>(this.covers={},this._loadProjects());return this.$own([Oe(zn,t),Oe(Nn,t),Oe(Fn,()=>this._loadTemplates())]),Promise.all([this._loadProjects(),this._loadTemplates()])},async _loadProjects(){let e=Array.isArray(this.kinds)&&this.kinds.length?this.kinds:void 0,t=await V.listProjects({kinds:e}).catch(()=>[]),n=await Promise.all(t.map(s=>V.listRenders(s.slug).then(i=>i.length).catch(()=>0)));this.rendered=Object.fromEntries(t.map((s,i)=>[s.slug,n[i]])),this.projects=t,this.loaded=!0},async _loadTemplates(){let t=(await V.templateEntries().catch(()=>[])).filter(n=>V.templateKind(n.kind)?.creates);this.templateTotal=t.length,this.templates=t.slice(0,4)},async _ensureCover(e){if(!e||this.covers[e]!==void 0)return;let t=this.projects.find(s=>s.slug===e);if(!t)return;this.covers={...this.covers,[e]:""};let n=await V.projectCover(t);this.covers={...this.covers,[e]:n||""}},async _ensureTemplateThumb(e){if(!e||this.templateThumbs[e]!==void 0)return;this.templateThumbs={...this.templateThumbs,[e]:""};let t=await V.templatePreview(e,{width:160}).catch(()=>null);this.templateThumbs={...this.templateThumbs,[e]:t||""}},_fromIdea(){if(rd("planning"))return ve("planning://ideas");zt("studio.newMedia",{kind:this.kind==="story"?"image":this.kind})},async _use(e){let t=V.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);await V.createFromTemplate({templateId:e.id,name:e.name,inputs:Dn(t,{}),open:!0})}},_status(e){return this.rendered[e.slug]?{label:"Rendered",variant:"success"}:e.updatedAt&&e.updatedAt!==e.createdAt?{label:"Editing",variant:"warning"}:{label:"Draft",variant:"default"}},_kindLine(e){let t=oo(e),n=[ff[t]||t];t==="video"&&e.durationMs&&n.push(`${Math.round(Number(e.durationMs)/1e3)}s`);let s=e.updatedAt?od(e.updatedAt,hf()):"";return s&&n.push(s),n.join(", ")},_visible(){let e=this.kind?this.projects.filter(s=>oo(s)===this.kind):this.projects;if(this.show==="all")return e;let t=Date.now()-df,n=e.filter(s=>(Date.parse(s.updatedAt||"")||0)>=t);return(n.length?n:e).slice(0,uf)},_renderProject(e){let t=this._status(e),n=this.covers[e.slug],s=()=>ve(xt(e.slug));return a`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${n||""} alt=${e.name}
        data-cover=${e.slug} data-project=${e.slug}
        @click=${s} @keydown=${i=>{i.key==="Enter"&&s()}}>
        <lc-badge slot="top" soft dot size="sm" variant=${t.variant}>${t.label}</lc-badge>
        ${n?"":a`<lc-icon slot="bottom" class="pv-kind-icon" name=${mf[oo(e)]||"clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${e.name}</span>
        <span class="pv-meta">${this._kindLine(e)}</span>
      </lc-media-card>
    `},_renderGrid(){let e=this._visible();return a`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{value:"progress",label:"In progress"},{value:"all",label:`All ${this.projects.length} projects`}]} value=${this.show}
            @change=${t=>{this.show=t.detail.value}}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${pf} value=${this.kind}
            @change=${t=>{this.kind=t.detail.value}}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${e.map(t=>this._renderProject(t))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${()=>this._fromIdea()} @keydown=${t=>{t.key==="Enter"&&this._fromIdea()}}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${rd("planning")?"Turn a scripted idea into a project.":"Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded&&!e.length?a`<p class="pv-none">No projects of this kind yet.</p>`:""}
      </section>
    `},_renderTemplates(){return this.templates.length?a`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${()=>ve("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
        ${this.templates.map(e=>{let t=V.templateKind(e.kind),n=this.templateThumbs[e.id];return a`
            <lc-list-row flat class="pv-template" data-template-row=${e.id} label=${e.name} hint=${e.description||t?.description||""}
              @select=${()=>this._use(e)}>
              <lc-tile slot="leading" size="sm" aspect="4/5" data-template=${e.id} src=${n||""} icon=${n?"":t?.icon||"layout-template"}></lc-tile>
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
    `}});var gf=e=>typeof e=="string"&&e.startsWith("token:color."),bf=e=>typeof e=="string"&&e.startsWith("token:font."),yf=e=>String(e).replace(/^token:color\./,"").split("|")[0],vf=e=>String(e).replace(/^token:font\./,"").split("|")[0],ro=e=>e.brandKit??null,wf=[300,400,500,600,700,800],xf=(e,t,n)=>{let s=e.brandColors||[];return s.length?n`
    <div class="brand-swatches">
      ${s.map(i=>n`
        <button class="brand-swatch" title=${`${i.name||i.value}${i.role?` (${i.role}, brand-linked)`:""}`}
          style="background:${i.value}"
          @click=${()=>t(i.role?`token:color.${i.role}|${i.value}`:i.value)}></button>
      `)}
    </div>
  `:""},ld=(e,t,n)=>n`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;ne("clip-color",(e,t,n,s)=>{let i=gf(t),o=i?qn(t,ro(e))||"#000000":t||"#000000";return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${o} @input=${r=>n(r.target.value)} />
      ${i?ld(yf(t),()=>n(o),s):s`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>n(r.target.value)} />`}
    </div>
    ${xf(e,n,s)}
  `});ne("clip-gradient",(e,t,n,s)=>{let i=t||{};return s`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${i.from||"#000000"}
        @input=${o=>n({...i,from:o.target.value})} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${i.to||"#000000"}
        @input=${o=>n({...i,to:o.target.value})} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(i.angle??180)}
        @input=${o=>n({...i,angle:Number(o.target.value)})} />
    </div>
  `});ne("clip-pan",(e,t,n,s)=>{let i=t||{scale:1,x:0,y:0};return s`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(i.scale??1)}
        @input=${o=>n({...i,scale:Number(o.target.value)})} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(i.x??0)}
        @input=${o=>n({...i,x:Number(o.target.value)})} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(i.y??0)}
        @input=${o=>n({...i,y:Number(o.target.value)})} />
    </div>
  `});ne("clip-font",(e,t,n,s)=>{let i=bf(t),o=i?qn(t,ro(e))||"":t||"";return s`
    ${i?s`<div class="mb-1">${ld(vf(t),()=>n(o),s)}</div>`:""}
    <studio-font-picker .value=${o}
      @pick=${r=>n(r.detail.value??r.detail.family)}></studio-font-picker>
  `});ne("clip-weight",(e,t,n,s)=>{let i=qn(e.fontFamily,ro(e)),o=(i?da(i)?.variants:null)||wf,r=Number(t)||400;return s`
    <div class="weight-row">
      ${o.map(l=>s`
        <button class="weight-chip ${r===l?"is-active":""}"
          @click=${()=>n(l)}>${l}</button>
      `)}
    </div>
  `});ne("clip-icon",(e,t,n,s)=>s`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${i=>n(i.target.value)} />
  </div>
`);ne("clip-markup",(e,t,n,s)=>{let i=e.spans,o=Array.isArray(i)&&i.length>0&&!Xn(i),r=!o&&Xn(i)?Ra(i):t??"";return s`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${o}
      @input=${l=>n(l.target.value)}></textarea>
    ${o?s`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!o&&Xn(i)?s`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});ne("clip-file",(e,t,n,s)=>{let i=typeof t=="string"?t:"",{thumbUrl:o,onUpload:r,onReplace:l,onRemoveBg:d,onErase:m}=e,f=(e.accept||"image/*").includes("image");return s`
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
            ${l?s`<button class="file-clear-button" @click=${l}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${d?s`<button class="file-clear-button" @click=${()=>d(i)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${m?s`<button class="file-clear-button" @click=${()=>m(i)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var cd=new Set(["box.x","box.y","rotation","opacity"]),$f=new Set(["color","gradient","pan","font","weight","icon"]),kf=(e,t)=>{let n={name:e.key,label:e.label,type:"text"};return e.help&&(n.help=e.help),e.options&&(n.options=e.options),e.min!=null&&(n.min=e.min),e.max!=null&&(n.max=e.max),e.step!=null&&(n.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...n,cmsType:"clip-markup"}:{...n,type:"textarea",rows:3}:e.type==="boolean"?{...n,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...n,cmsType:"clip-file",accept:e.accept||"image/*"}:$f.has(e.type)?{...n,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...n,type:e.type}:n},Ss=(e,t)=>e.filter(n=>!cd.has(n.key)).map(n=>kf(n,t)),Ms=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,dd=(e,t)=>{if(!e.length)return[];let[n,...s]=e.map(i=>t(i));return n.filter(i=>!cd.has(i.key)&&i.type!=="file"&&s.every(o=>o.some(r=>r.key===i.key&&r.type===i.type)))},ud=(e,t)=>{let n={};for(let s of t){let i=e.map(o=>o[s.key]);i.every(o=>o===i[0])&&(n[s.key]=i[0])}return n};var _f=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],Sf=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],pd=({clip:e,on:t})=>{let n=R;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${s=>n.updateClip(e.id,{filters:s.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},md=({clip:e,layers:t,on:n})=>{let s=R;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.effects||[],o=e.blend||"normal",r=e.mask||null,l=(t||[]).filter(d=>d.id&&d.id!==e.id&&d.type!=="group"&&d.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${d=>s.updateClip(e.id,{blend:d.target.value})}>
            ${_f.map(d=>a`<option value=${d.value} ?selected=${d.value===o}>${d.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${d=>{let m=d.target.value;s.updateClip(e.id,{mask:m?{type:r?.type||"alpha",source:m,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${l.map(d=>a`<option value=${d.id} ?selected=${r?.source===d.id}>${d.name||d.type} (${d.id})</option>`)}
          </select>
          ${r?.source?a`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${d=>s.updateClip(e.id,{mask:{...r,type:d.target.value}})}>
                ${Sf.map(d=>a`<option value=${d.value} ?selected=${(r.type||"alpha")===d.value}>${d.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${d=>s.updateClip(e.id,{mask:{...r,invert:d.target.checked}})} /> Invert
              </label>
            </div>`:D}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${i.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${i.map((d,m)=>{let f=Yr(d.id);return un({icon:f?.icon||"sparkles",name:f?.label,unknown:f?"":`Unknown effect: ${d.id}`,onRemove:()=>s.removeFromClipList(e.id,"effects",m),body:f?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(f.params||[]).map(v=>Ki(v,d.params?.[v.key],g=>s.patchClipListParams(e.id,"effects",m,{[v.key]:g})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>n.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${Rn.map(d=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${d.label} @click=${()=>s.addEffect(e.id,d.id)}>
                <lc-icon name=${d.icon||"sparkles"} size="11"></lc-icon> ${d.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var Mf=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],Tf=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],fd=({clip:e})=>{let t=R;if(e.type==="audio"||e.type==="color-bg")return"";let n=e.keyframes||[],s=new Set(n.map(o=>o.prop)),i=yi.filter(o=>!s.has(o.value)&&(o.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${n.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:D}
        ${n.map((o,r)=>{let l=yi.find(d=>d.value===o.prop);return a`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${l?.label||o.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${()=>t.removeKeyframeChannel(e.id,r)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${o.channel.map((d,m)=>a`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.t??0)} step="50" title="Time (ms)"
                      @change=${f=>t.patchKeyframe(e.id,r,m,{t:Number(f.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(d.value??0)} step=${l?.step||.05} title="Value"
                      @change=${f=>t.patchKeyframe(e.id,r,m,{value:Number(f.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${f=>t.patchKeyframe(e.id,r,m,{easing:f.target.value})}>
                      ${Tf.map(f=>a`<option value=${f} ?selected=${(d.easing||"linear")===f}>${f}</option>`)}
                    </select>
                    <button class="anim-remove" title="Remove key" @click=${()=>t.removeKeyframe(e.id,r,m)}><lc-icon name="x" size="10"></lc-icon></button>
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
    `},hd=({clip:e,addAnimOpen:t,on:n})=>{let s=R;if(e.type==="audio")return"";let i=e.animations||[];return a`
      <div class="anim-section">

        ${i.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${i.map((o,r)=>{let l=Hr(o.presetId),d=o.params?.duration??l?.defaultParams.duration??400;return un({icon:l?.icon,name:l?.label,unknown:l?"":`Unknown preset: ${o.presetId}`,onRemove:()=>s.removeFromClipList(e.id,"animations",r),body:l?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${o.range||"in"}
                        @change=${m=>s.patchClipListItem(e.id,"animations",r,{range:m.target.value})}>
                        ${Mf.map(m=>a`<option value=${m.value}>${m.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(d)}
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
          ${t?a`
            <div class="anim-add-menu">
              ${["in","out","ambient"].map(o=>{let r=In(e.type,o);return r.length?a`
                  <div class="anim-cat-label">${o}</div>
                  ${r.map(l=>a`
                    <button class="anim-cat-item" @click=${()=>{s.addAnimation(e.id,l.id,o),n.toggleAddAnimation()}}>
                      <lc-icon name=${l.icon||"circle"} size="11" class="text-primary"></lc-icon> ${l.label}
                    </button>
                  `)}
                `:""})}
            </div>
          `:""}
        </div>
      </div>
    `};var ao=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),Cf=new Set(["shape","gif","lottie","scene"]),Ef=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],gd=({clip:e})=>{let t=R;if(!ao.has(e.type))return"";let n=e.box||{},s=n.x??.5,i=n.y??.5,o=e.rotation||0,r=e.opacity!=null?e.opacity:1,l=Cf.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${Ef.map(d=>a`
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
              <input type="number" step="0.01" class="field-input" .value=${String(i)}
                @input=${d=>t.setClipField(e.id,"box.y",d.target.value===""?null:Number(d.target.value))} />
            </label>
          </div>
        </div>

        ${l?a`
          <div class="layout-subgroup">
            <div class="layout-sublabel">Dimensions (0–1)</div>
            <div class="grid grid-cols-2 gap-1.5">
              <label class="xy-input">
                <span>W</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(n.w??"")}
                  @input=${d=>t.setClipField(e.id,"box.w",d.target.value===""?null:Number(d.target.value))} />
              </label>
              <label class="xy-input">
                <span>H</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(n.h??"")}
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
    `};var Af=()=>R.takePendingTextFocus(),If=e=>Vn(e).colors.filter(t=>t.value),Pf={effects:"effects",filters:"filters",presets:"animations"},bd=e=>ra.items.value.find(t=>t.id===e)??null,Rf=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),yd=P({tag:"studio-props-editor",style:!0,props:{clip:c.object(),fields:c.array({defaultValue:[]}),slug:"",thumbs:c.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:c.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=Af();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(i=>i.type==="file");if(t.length===0)return;let n={...this.thumbs},s=!1;for(let i of t){let o=this.clip[i.key],r=`${i.key}:${o}`;if(!o||n[r])continue;let l=await ua(Qt(this.slug,o));l&&(n[r]=l,s=!0)}s&&(this.thumbs=n)},async _onUpload(e,t){if(!t||!this.slug)return;let n=await sa(t);R.updateClip(this.clip.id,{[e]:n})},async _runGenerate(e,t,n){if(!n||!this.slug)return;let s=await e.run(Rf(Qt(this.slug,n)));typeof s=="string"&&s&&R.updateClip(this.clip.id,{[t]:s})},_formFields(){let e=this.clip,t=i=>Ve.value.includes(i),n=bd("bg-removal"),s=bd("inpaint");return Ss(this.fields||[],e).map(i=>i.cmsType==="clip-file"?{...i,thumbUrl:this.thumbs[`${i.name}:${this.clip?.[i.name]}`],onUpload:o=>this._onUpload(i.name,o),...t("library")?{onReplace:()=>zt("studio.image.replace")}:{},...n?{onRemoveBg:o=>this._runGenerate(n,i.name,o)}:{},...s?{onErase:o=>this._runGenerate(s,i.name,o)}:{}}:i.cmsType==="clip-markup"?{...i,spans:e?.type==="text"?e.spans:null}:i.cmsType?.startsWith("clip-")?{...i,brandKit:this.brandKit,brandColors:If(this.brandKit),fontFamily:this.clip?.fontFamily}:i)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:n=>R.openInsertBrowser("effects",Pf[n]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${gd(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${pd(e)}${md(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${hd(e)}${fd(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${n=>R.setClipField(this.clip.id,n.detail.name,Ms(t.find(s=>s.name===n.detail.name),n.detail.value))}>
        </lc-form>
      </div>
    `}});var vd=P({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:c.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:c.object({id:c.string()}),close:c.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(n=>n.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await Jr({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");te.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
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
    `:a``}});var jf=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],Of=()=>{if(typeof MediaRecorder>"u")return null;for(let e of jf)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},Df=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},wd=P({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:c.array({reactive:!1,defaultValue:[]}),_startAt:c.number({reactive:!1,defaultValue:0}),_tick:c.number({reactive:!1,defaultValue:0}),_recorder:c.object({reactive:!1,defaultValue:null}),_stream:c.object({reactive:!1,defaultValue:null}),_mime:c.string({reactive:!1,defaultValue:""}),_ext:c.string({reactive:!1,defaultValue:""})},events:{close:c.any(),recorded:c.object({blob:c.any(),durationMs:c.number(),ext:c.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=Of();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(i){i instanceof Error&&i.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${i instanceof Error?i.message:i}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let n=this._previewEl();n&&(n.srcObject=t,n.muted=!0,await n.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let s=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);s.ondataavailable=i=>{i.data?.size&&this._chunks.push(i.data)},s.onstop=()=>this._onStopped(),s.start(250),this._recorder=s,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(n=>n.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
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
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${Df(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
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
    `:a``}});var Lf=150,xd=P({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:c.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:c.number({reactive:!1,defaultValue:0})},events:{insert:c.object({snippetId:c.string(),inputs:c.any()}),close:c.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=ut(this.snippetId);this.values=dn(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=ut(this.snippetId);this.values=dn(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),Lf)},async _renderPreview(){let e=ut(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await V.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=ut(this.snippetId);return e?a`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?a`<div class="sf-desc">${e.description}</div>`:""}
            ${me(e.inputs||[],this.values,(t,n)=>this._onChange(t,n))}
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
    `:a``}});var $d=P({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:c.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:c.array({defaultValue:[]}),_warnings:c.array({defaultValue:[]}),_pending:!1,_seq:c.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},n=await V.loadTemplate(this.templateId).catch(()=>null),s=n?V.templateKind(n.manifest.kind):null,i=s?await V.fillTemplate({templateId:this.templateId,inputs:na(s,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let o=i?.outputs[this.output]?.pages??[];this._warnings=i?.warnings??[];let r=await Promise.all(o.map((l,d)=>V.templatePreview(this.templateId,{output:this.output,page:d,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,n)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${n+1}`} title=${`Page ${n+1}`}>`:a`<div class="tfs-page tfs-empty">${n+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var Ts=({id:e,icon:t,title:n,badge:s=null,actions:i="",collapsed:o,onToggle:r,onClose:l=null,body:d})=>a`
  <section class="insp-panel ${o?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${o?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${n}</span>
      ${s!=null&&s>0?a`<span class="insp-panel-badge">${s}</span>`:""}
      <div class="insp-panel-actions" @click=${m=>m.stopPropagation()}>${i}</div>
      ${l?a`
        <button class="insp-panel-close" title="Close panel" @click=${m=>{m.stopPropagation(),l()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${o?"":a`<div class="insp-panel-body">${d}</div>`}
  </section>
`,kd=({context:e="",items:t})=>a`
  <div class="insp-topbar">
    <span class="insp-topbar-title">Inspector</span>
    ${e?a`<span class="insp-topbar-context">${e}</span>`:""}
    <div class="insp-topbar-spacer"></div>
    <button class="insp-topbar-btn" title="Panels"
      @click=${n=>n.currentTarget.nextElementSibling?.toggle(n.currentTarget)}>
      <lc-icon name="sliders-horizontal" size="14"></lc-icon>
    </button>
    <lc-dropdown position="bottom-right" .items=${t}></lc-dropdown>
  </div>
`;var _d=(e,{timeline:t})=>{let n=R,s=(t?.layers||[]).filter(i=>i.parentId===e.id).length;return a`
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
  `},Sd=(e,{clip:t,slug:n,timeline:s})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${n}></studio-captions-panel>`;let i=t?.type?ae[t.type]:null,o=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${i?.fields||[]} .layers=${s?.layers||[]} .slug=${n} section=${o}></studio-props-editor>`};var zf=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,Ff=({w:e,h:t})=>{let n=e>=t?34:Math.round(34*e/t),s=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${n}px;height:${s}px;"></div>`},Md=({project:e,meta:t,timeline:n})=>{let s=R;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let i=e?.kind||"video",o=i==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let l=String(r.detail.value||"").trim();l&&l!==e?.name&&s.renameProject(l)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${va(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>s.patchMeta({width:r.w,height:r.h})}>
          ${Ff(r)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" .value=${t.width}
        @change=${r=>{let l=Math.max(16,Math.round(Number(r.detail.value)||0));l&&s.patchMeta({width:l})}}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" unit="px" .value=${t.height}
        @change=${r=>{let l=Math.max(16,Math.round(Number(r.detail.value)||0));l&&s.patchMeta({height:l})}}></lc-number-input>
    </div>
    ${o?a`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${!1} min="1" max="60" step="1" .value=${t.fps}
          @change=${r=>{let l=Math.min(60,Math.max(1,Math.round(Number(r.detail.value)||0)));l&&s.patchMeta({fps:l})}}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${!1} min="1" step="0.1" unit="s" .value=${Math.round(t.duration/100)/10}
          @change=${r=>{let l=Number(r.detail.value);Number.isFinite(l)&&l>=1&&s.patchMeta({duration:Math.round(l*1e3)})}}></lc-number-input>
        <lc-button ghost size="sm" icon="fold-horizontal" tooltip="Trim duration to the end of the last media clip" @click=${()=>s.fitToContent()}>Fit</lc-button>
      </div>
    `:""}
    <div class="insp-row">
      <span class="insp-row-label">Background</span>
      <lc-color-picker .value=${t.background||"#0a0a0a"}
        @change=${r=>s.patchMeta({background:r.detail.value})}></lc-color-picker>
    </div>
    ${o?a`
      <div class="insp-row">
        <span class="insp-row-label">Cover</span>
        <span class="text-xs ${e?.coverMs!=null?"text-default":"text-muted"} flex-1">
          ${e?.coverMs!=null?`at ${zf(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>s.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${i==="carousel"?a`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${$a(n)?a`
          <lc-button border size="xs" @click=${()=>s.togglePlay()}>
            <lc-icon name=${s.playing?"pause":"play"} size="12"></lc-icon> ${s.playing?"Pause":"Play"}
          </lc-button>
          ${ka(n)?"":a`<lc-button border size="xs" @click=${()=>s.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:_a(n)?a`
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
  `},Td=({project:e})=>{let t=R,n=ba(e?.objective),s=t.objectiveChecklist();return a`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!n} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${ga.map(i=>a`
        <lc-tag size="sm" clickable ?selected=${n?.id===i.id} title=${i.description} @click=${()=>t.setObjective(i.id)}>
          <lc-icon name=${i.icon} size="12"></lc-icon> ${i.label}
        </lc-tag>
      `)}
    </div>
    ${n?a`
      <div class="obj-desc">${n.description}</div>
      <ul class="obj-tips">
        ${n.tips.map(i=>a`<li>${i}</li>`)}
      </ul>
      <div class="obj-checklist">
        ${s.map(i=>a`
          <div class="obj-check ${i.done?"is-done":""}">
            <lc-icon name=${i.done?"circle-check":"circle"} size="14"></lc-icon>
            <span>${i.label}</span>
          </div>
        `)}
      </div>
    `:a`<div class="text-xs text-muted">Pick what this content is optimized for.</div>`}
  `},Cd=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>R.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,Ed=({caption:e,perSlideCaptions:t,slideCaptions:n,activePage:s,pageCount:i})=>{let o=R,r=t?n[s]||"":e;return a`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${t?`Slide ${s+1} of ${i}`:"Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${t}
          @change=${l=>o.togglePerSlideCaptions(!!l.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${()=>o.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${t?`Caption for slide ${s+1}\u2026`:"One caption for the whole post\u2026"}
      .value=${r}
      @input=${l=>o.setActiveCaption(l.detail.value)}></lc-textarea>
    ${t?a`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>`:""}
  `};var Nf=["opacity","box.x","box.y","rotation"],Vf=["$n","$page","$pages","$rest","$total"],co=e=>e.label||ke(e),Cs=e=>e.variables.filter(t=>t.type==="list"),uo=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",po=e=>{let t=String(e??"").split("&").map(n=>n.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},qf=e=>navigator.clipboard?.writeText(e).catch(()=>{}),lo=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>qf(`{${e}}`)}>{${e}}</lc-tag>`,Bf=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>lo(ke(t)))}
    ${Vf.map(lo)}
  </div>
  ${Cs(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${ke(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(n=>lo(ke(n)))}</div>
    </div>
  `)}
`,Ad=(e,{template:t,timeline:n})=>{let s=t?V.templateKind(t.kind):null;if(!s)return[];let i=ui(s),r=((e.parentId?n?.layers.find(f=>f.id===e.parentId):null)??e).repeat,l=r?.over?{as:r.as||"item",list:i.get(r.over.split(".")[0])??null}:null,d=Object.values(e.bind??{}).flatMap(f=>On(typeof f=="string"?f:f.path??"")?.path.split("||").map(v=>v.trim())??[]),m=e.type==="text"?[...it(e.text),...(e.spans??[]).flatMap(f=>it(f.text))]:[];return[...new Set([...dt(e.showIf),...d,...m])].filter(f=>!pi(i,f,l))},Id=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",Pd=({template:e})=>{if(!e)return"";let t=R,n=Cs(e),s=e.outputs.find(i=>i.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${s?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${i=>t.setTemplatePreview(i.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${n.length?me(n.map(i=>({key:ke(i),label:`${co(i)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(i,o)=>t.setTemplateLength(i,Number(o))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${Bf(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},Rd=({template:e,timeline:t})=>{if(!e||!t)return"";let n=R,s=t,i={over:s.repeat?.over??"",per:s.repeat?.per??1,balance:s.repeat?.balance!==!1,showIf:uo(s.showIf)},o=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...Cs(e).map(r=>({label:co(r),value:ke(r)}))]},...i.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return me(o,i,(r,l)=>{if(r==="showIf")return n.patchPageTemplate({showIf:po(l)});let d={...i,[r]:l};n.patchPageTemplate({repeat:d.over?{over:d.over,per:Math.max(1,Math.floor(Number(d.per)||1)),balance:!!d.balance}:null})})},Uf=e=>{let t=ae[e.type]?.fields??[];return[...t.map(s=>s.key),...Nf].filter((s,i,o)=>o.indexOf(s)===i&&s!=="start"&&s!=="duration").map(s=>({label:t.find(i=>i.key===s)?.label??s,value:s}))},jd=e=>{let{clip:t}=e;if(!e.template||!t)return"";let n=R,s=t.bind??{},i=Object.entries(s).map(([r,l])=>({prop:r,from:typeof l=="string"?l:l.path??""})),o=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:Uf(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${me(o,{showIf:uo(t.showIf),bind:i},(r,l)=>{if(r==="showIf")return n.updateClip(t.id,{showIf:po(l)??void 0});let d=Object.fromEntries((l??[]).filter(m=>m.prop&&m.from).map(m=>{let f=s[m.prop];return[m.prop,f&&typeof f=="object"?{...f,path:m.from}:m.from]}));n.updateClip(t.id,{bind:Object.keys(d).length?d:void 0})},{addLabel:"Add a bind"})}
    ${Id(Ad(t,e))}
  `},Od=(e,t)=>{if(!t.template)return"";let n=R,s=e.repeat,i=s?.place?.step??{},o={over:s?.over??"",as:s?.as??"",max:s?.max??"",columns:s?.place?.columns??"",stepX:i.x??0,stepY:i.y??0,showIf:uo(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...Cs(t.template).map(l=>({label:co(l),value:ke(l)}))]},...o.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${me(r,o,async(l,d)=>{if(l==="showIf")return n.updateClip(e.id,{showIf:po(d)??void 0});if(l==="keep")return n.updateClip(e.id,{keep:d?!0:void 0});let m={...o,[l]:d},f=g=>g===""||g==null?void 0:Math.max(0,Math.floor(Number(g)||0)),v=m.over?{over:String(m.over),...m.as?{as:String(m.as)}:{},...f(m.max)!==void 0?{max:f(m.max)}:{},place:{step:{x:Number(m.stepX)||0,y:Number(m.stepY)||0},...f(m.columns)?{columns:f(m.columns)}:{}}}:void 0;await n.updateClip(e.id,{repeat:v}),v&&!s&&await n.fitRepeatStep(e.id)})}
    ${s?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>n.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${Id(Ad(e,t))}
  `},Dd=({project:e})=>{if(!e?.templateId)return"";let t=R,n=e.templateKind?V.templateKind(e.templateKind):null;return n?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${n.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var Es=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&ao.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],Hf=(e,t)=>e==="template"?Pd(t):e==="instance"?Dd(t):e==="page"?Rd(t):e==="data"?jd(t):e==="repeat"?t.selectedClip?Od(t.selectedClip,t):"":e==="project"?Md(t):e==="objective"?Td(t):e==="scene-filters"?Cd(t):e==="caption"?Ed(t):Sd(e,t),As=(e,t)=>{let n=R;return Es.filter(s=>s.scope===e&&!n.isPanelClosed(s.id)&&(!s.applies||s.applies(t))).map(s=>{let i=n.isPanelCollapsed(s);return Ts({id:s.id,icon:s.icon,title:s.title,badge:s.badge?s.badge(t):null,collapsed:i,onToggle:()=>n.togglePanel(s),onClose:()=>n.togglePanelClosed(s.id),body:i?"":Hf(s.id,t)})})},Ld=e=>{let t=R,n=i=>({label:i.title,icon:i.icon,checked:!t.isPanelClosed(i.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(i.id)}),s=[];return e.selectedClips.length>1?s.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?s.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...Es.filter(i=>i.scope==="group"&&(!i.applies||i.applies(e))).map(n)):e.clip&&s.push({header:"Selection"},...Es.filter(i=>i.scope==="element"&&(!i.applies||i.applies(e))).map(n)),s.push({header:"Project"},...Es.filter(i=>i.scope==="project"&&(!i.applies||i.applies(e))).map(n)),s},zd=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?ae[e.clip.type]?.label||e.clip.type:e.project?.name||""},Wf=e=>{let t=R,n=e.selectedClips.filter(r=>r.type!=="group"),s=dd(n,r=>ae[r.type]?.fields||[]);if(!s.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let i=Ss(s,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),o=n.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${i} .data=${ud(n,s)}
        @field-change=${r=>t.updateClips(o,{[r.detail.name]:Ms(i.find(l=>l.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},Fd=e=>{let t=R,n=e.selectedClip;if(n?.type==="group")return a`${Ts({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(n.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(n.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:_d(n,e)})}${As("group",e)}`;if(e.selectedClips.length>1)return Ts({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Wf(e)});let s=e.clip;if(!s)return"";let i=ae[s.type],o=(s.type==="video"||s.type==="audio")&&!!s.src;return a`
    <div class="insp-selection-strip">
      <lc-icon name=${i?.icon||"circle"} size="13" class="text-primary"></lc-icon>
      <span class="insp-selection-type">${i?.label||s.type}</span>
      <div class="insp-selection-actions">
        ${o?a`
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
    ${As("element",e)}
  `};var Kf=80,Nd=P({tag:"studio-inspector",style:!0,props:{activeSlug:c.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:c.object({defaultValue:null,sync:"studioDoc"}),project:c.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:c.object({defaultValue:null,sync:"studioDoc"}),selectedClips:c.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:c.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:c.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:c.boolean({defaultValue:!1,sync:"studioDoc"}),caption:c.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:c.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:c.array({defaultValue:[],sync:"studioDoc"}),activePage:c.number({defaultValue:0,sync:"studioDoc"}),pages:c.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:c.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:c.array({defaultValue:[],sync:"studioDoc"}),templateInfo:c.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:c.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:c.object({defaultValue:{},sync:"studioDoc"}),savedAt:c.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:c.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},Kf)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:R.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${kd({context:zd(t),items:Ld(t)})}
            ${Fd(t)}
            ${As("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var Vd=P({tag:"studio-template-swap-modal",style:!0,mixins:[ws({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:c.object({attribute:!1,defaultValue:null}),selectedId:"",values:c.object({attribute:!1,defaultValue:{}}),entries:c.array({defaultValue:[]}),applying:!1},events:{close:c.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await V.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?V.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],n=await V.templateData(e.id,this.values),s=await V.brandKit(),i=[];for(let o of this.entries){let l=(await V.fillTemplate({templateId:o.id,data:n,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];l&&i.push({id:o.id,scene:l,options:{format:"webp",quality:.8,scale:240/l.meta.width,fs:we(),brand:s}})}return{key:JSON.stringify([t,this.values,this.entries.map(o=>`${o.id}:${o.updatedAt??""}`)]),items:i}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await te.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await V.changeTemplate(this.slug,this.selectedId):await V.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return a``;let t=this.project.templateId;return a`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="layout-template" size="16"></lc-icon>
          ${e.name} template
          ${this.previewsPending?a`<span class="ts-rendering">drawing…</span>`:""}
        </div>
        <div class="ts-grid ${e.manage?.change?"is-managed":""}">
          <div class="ts-cards">
            ${this.entries.map(n=>a`
              <lc-tile size="fill" aspect="4/5" interactive data-template-card=${n.id}
                ?selected=${n.id===this.selectedId} src=${this.previews[n.id]||""} icon=${this.previews[n.id]?"":"layout-template"}
                label=${n.name} meta=${n.id===t?"Current":n.edited?"Edited":""}
                @select=${()=>{this.selectedId=n.id}}></lc-tile>
            `)}
          </div>
          ${e.manage?.change?"":a`
            <div class="ts-form">
              ${me(e.variables,this.values,(n,s)=>this._onChange(n,s))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var Is=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],Yf={video:"Reel",carousel:"Carousel",image:"Image"},Gf=["coverTitle","title","headline","heading","placeName","hook","quote"],qd=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",Xf=e=>Ve.value.includes(e),Ud=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},mo=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),Qf=e=>Ud(e)?"Story":Yf[e.creates||""]||"Building block",Jf=e=>{let t=Gf.map(n=>e.sample?.[n]).find(n=>typeof n=="string"&&n.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},Bd=(e,t,n)=>e==="reels"?n.creates==="video":e==="carousels"?n.creates==="carousel":e==="stories"?Ud(n):e==="series"?mo(n):e==="yours"?t.source==="workspace":!0,Hd=P({tag:"studio-templates-view",style:!0,mixins:[Lt({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:c.array({defaultValue:[]}),defaults:c.object({attribute:!1,defaultValue:{}}),thumbs:c.object({attribute:!1,defaultValue:{}}),filter:"",tab:c.string({defaultValue:"all",enum:Is.map(e=>e.id)}),creates:c.array({defaultValue:[]}),myLook:!0,usage:c.object({attribute:!1,defaultValue:{}}),using:c.object({attribute:!1,defaultValue:null}),creating:c.object({attribute:!1,defaultValue:null}),busy:!1,_pending:c.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await Mt()).ready)return;this.filter=qd(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(Oe(Fn,e)),this.$own(Ve.subscribe(e));let t=V.social();if(t){let n=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",n)),this.$own(t.$state.subscribe("scope",n)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=qd(this.uri))},async _load(){this.entries=await V.templateEntries();let e={};for(let t of V.templateKinds())e[t.id]=await V.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=V.social();if(!e)return;let t=e.scopedPosts(),n=e.kpis(t).avgViews,s=e.buildCuts(t),i={};for(let o of s.byTemplate)i[String(o.key)]={n:o.n,ratio:n&&o.avgViews?Math.round(o.avgViews/n*10)/10:null};this.usage=i},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,n=await V.templatePreview(e,{width:360,brand:t});n&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:n})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return ve(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=V.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:Dn(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await V.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await V.customizeTemplate(e.id);t.outputs[0]&&await ve(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let n=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>V.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let s=await te.prompt("Rename template",{value:t.name});s?.trim()&&await V.renameTemplate(t.id,s.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>V.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await te.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await V.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await te.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await V.deleteTemplate(t.id)}}];Qe(e,{items:n,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=V.templateKinds(),t=this.filter&&e.some(n=>n.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await V.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await ve(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=V.templateKind(e.kind);return!!t&&mo(t)&&Xf("series")},_usageLine(e,t){let n=this.usage[e.id];return[Qf(t),n?.n?`used ${n.n} ${n.n===1?"time":"times"}`:"",n?.ratio?`${n.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let n=Jf(t),s=this.thumbs[e.id]||"",i=this.defaults[t.id]===e.id;return a`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${s} alt=${e.name} .scrim=${!!n}
          @click=${()=>this._use(e)}>
          ${s?"":a`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${mo(t)?a`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
          ${i?a`<lc-tag slot="top" size="sm" variant="primary">Default</lc-tag>`:""}
          ${n?a`<strong slot="bottom" class="tv-card-sample">${n}</strong>`:""}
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
    `},_pairs(){let e=new Map(V.templateKinds().map(n=>[n.id,n])),t=Array.isArray(this.creates)&&this.creates.length?this.creates:null;return this.entries.filter(n=>!this.filter||n.kind===this.filter).map(n=>({entry:n,kind:e.get(n.kind)})).filter(n=>{if(!n.kind)return!1;if(!t)return!0;let s=n.kind.creates;return!!s&&t.includes(s)}).map(n=>n)},_renderUse(){let e=this.using;if(!e)return"";let t=V.templateKind(e.entry.kind);if(!t)return"";let n=t.variables.filter(o=>!o.advanced),s=t.variables.filter(o=>o.advanced),i=(o,r)=>{this.using={...e,values:{...e.values,[o]:r}}};return a`
      <lc-modal size="lg" open @modal-close=${()=>{this.using=null}}>
        <div slot="header" class="text-sm font-semibold">New from ${e.entry.name}</div>
        <div class="tv-use">
          ${me([{key:"name",label:"Project name",type:"text",required:!0}],{name:e.name},(o,r)=>{this.using={...e,name:String(r??"")}})}
          ${me(n,e.values,i)}
          ${s.length?a`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${me(s,e.values,i)}
            </details>
          `:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.using=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy||!e.name.trim()} @click=${()=>this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `},_renderNew(){let e=this.creating;if(!e)return"";let n=[{key:"kind",label:"Kind",type:"select",options:V.templateKinds().map(s=>({label:s.name,value:s.id}))},{key:"name",label:"Name",type:"text",required:!0}];return a`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${me(n,e,(s,i)=>{this.creating={...e,[s]:String(i??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=V.templateKinds(),t=this._pairs(),n=t.filter(({entry:r,kind:l})=>Bd(this.tab,r,l)),s=this.filter?e.find(r=>r.id===this.filter):null,i=Math.max(0,Is.findIndex(r=>r.id===this.tab)),o=!(Array.isArray(this.creates)&&this.creates.length===1);return a`
      <div class="tv-root">
        <header class="tv-head">
          ${o?a`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${i}
              @tab-change=${r=>{this.tab=Is[r.detail]?.id??"all"}}>
              ${Is.map(r=>a`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:l,kind:d})=>Bd(r.id,l,d)).length}</span></button>`)}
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
        ${o&&this.tab==="series"?a`<p class="tv-note">Series templates take a list or a data source and fill themselves.</p>`:""}
        ${e.length?n.length?a`<div class="tv-cards">${n.map(({entry:r,kind:l})=>this._renderCard(r,l))}</div>`:a`<lc-empty-state icon="layout-template" description=${this.tab==="yours"?"Templates you make or edit show here.":"No templates here yet."}></lc-empty-state>`:a`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `}});var Wd=e=>ue({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var fo=(e,t=12)=>{let n=Math.max(0,Number(e)||0),s=Math.max(1,Math.floor(t));return Array.from({length:s},(i,o)=>Math.round((o+.5)*n/s))},Kd=(e,t,n=12)=>{let s=Math.max(1,Number(t)||0),i=Math.max(1,Math.floor(n)),o=Math.max(0,Number(e)||0);return Math.min(i-1,Math.max(0,Math.floor(o/s*i)))};var Zf=12,eh=4,Yd=1500,ht=new Map,ho=0,Gd=[],th=()=>new Promise(e=>{let t=()=>{ho++,e(void 0)};ho<eh?t():Gd.push(t)}),nh=()=>{ho--,Gd.shift()?.()},Xd=(e,t)=>Promise.race([e,new Promise((n,s)=>setTimeout(()=>s(new Error("filmstrip: first frame over budget")),t))]),go=(e,t,n)=>{let s=36/Math.max(1,n),i=document.createElement("canvas");return i.width=Math.max(1,Math.round(t*s)),i.height=36,i.getContext("2d")?.drawImage(e,0,0,i.width,i.height),i},sh=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-W4D7XG5N.js"),n=await t(e);if(!n)return null;try{let s=Math.round(n.duration*1e3),i=fo(s),o=await Xd(n.frameAt("filmstrip",i[0]),Yd);if(!o)return null;let r=n.width||o.width,l=n.height||o.height,d=[go(o,r,l)];for(let m of i.slice(1)){let f=await n.frameAt("filmstrip",m);d.push(go(f||o,r,l))}return{frames:d,durationMs:s,width:d[0].width,height:36}}finally{n.dispose()}},ih=async e=>{let{createVideoSource:t,awaitFrameAt:n,disposeVideoSource:s}=await import("./video-sources-L4V2FL3K.js"),i=await Xd(t(e),Yd);try{let o=Math.round((i.duration||0)*1e3),r=[];for(let l of fo(o))await n(i,l),r.push(go(i.videoEl,i.width,i.height));return{frames:r,durationMs:o,width:r[0]?.width||0,height:36}}finally{s(i)}},oh=async(e,t,n)=>{let s=await e?.readFileAsBlob?.(Qt(t,n));if(!s)return null;await th();try{return await sh(s)??await ih(s)}catch(i){return console.warn("[studio] filmstrip unavailable:",i instanceof Error?i.message:i),null}finally{nh()}},Qd=(e,t,n)=>{let s=`${t}:${n}`,i=ht.get(s);if(i)return ht.delete(s),ht.set(s,i),i;let o=oh(e,t,n);for(ht.set(s,o);ht.size>Zf;){let r=ht.keys().next().value;if(r===void 0)break;ht.delete(r)}return o};var Jd=P({tag:"studio-tl-filmstrip",mixins:[Wd("_draw"),Gc("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:c.boolean({reactive:!1,defaultValue:!1}),_strip:c.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=we();if(!e)return;this._strip||(this._strip=await Qd(e,this.slug,this.src));let t=this._strip,n=this.querySelector("canvas");if(!t||!t.frames.length||!n||!n.clientWidth)return;let s=n.clientWidth,i=n.clientHeight||t.height;n.width=s,n.height=i;let o=n.getContext("2d");if(!o)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*i)),l=this.spanMs||t.durationMs||1;for(let d=0;d<s;d+=r){let m=(this.inMs||0)+(d+r/2)/s*l,f=t.frames[Kd(m,t.durationMs,t.frames.length)];f&&o.drawImage(f,d,0,r,i)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var bo=[{id:"text",label:"Text",icon:ae.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:ae.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:ae.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:ae["color-bg"]?.icon||"square",types:["color-bg"]}],rh=e=>bo.find(t=>t.types.includes(e))?.id||"overlay",ah=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,lh=e=>{let t=[...e].sort((s,i)=>s.startMs-i.startMs),n=[];for(let s of t){let i=n.findIndex(o=>o<=s.startMs);i===-1&&(i=n.length,n.push(0)),s.subRow=i,n[i]=s.startMs+s.durationMs}return{items:t,subRowCount:Math.max(1,n.length)}},Zd=e=>{let t=e?.layers||[],n=Object.fromEntries(bo.map(i=>[i.id,[]]));for(let i of t){if(i.parentId)continue;if(i.type==="group"){let r=En(e,i.id);n.scenes.push({clip:i,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let o=rh(i.type);n[o].push({clip:i,startMs:Number(i.start)||0,durationMs:ah(i),subRow:0})}let s=[];for(let i of bo){let o=n[i.id];if(!o.length)continue;let r=lh(o);s.push({id:i.id,label:i.label,icon:i.icon,items:r.items,subRowCount:r.subRowCount})}return s},eu=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),tu=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var fn=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],ch=2e3,Rs=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let n=Math.floor(t/6e4),s=Math.round(t%6e4/1e3);return`${n}:${String(s).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},nu=({durationMs:e,msPerPx:t,minLabelPx:n=56})=>{let s=Math.max(Number(t)||0,.001),i=Math.max(0,Number(e)||0),o=fn.findIndex(m=>m.major/s>=n);for(o<0&&(o=fn.length-1);o<fn.length-1&&i/fn[o].minor>ch;)o++;let r=fn[o],l=[],d=[];for(let m=0;m<=i;m+=r.minor){let f=m/s;m%r.major===0?l.push({ms:m,px:f,label:Rs(m)}):d.push({ms:m,px:f})}return{step:r.major,minorStep:r.minor,major:l,minor:d}};var su=({getTimeline:e,getRows:t,getSelectedIds:n,getRowsEl:s,getMode:i,getMsPerPx:o,$requestUpdate:r,setCursor:l,getPlayheadMs:d,onSnapGuide:m})=>{let f=()=>i?.()==="tracks",v=()=>o?.()??Yn,g=null,$=null,S=null,_=M=>{M!==S&&(S=M,m?.(M))},w=M=>{let I=e(),O=new Set([0]);I?.meta?.duration&&O.add(I.meta.duration);let N=d?.();typeof N=="number"&&Number.isFinite(N)&&O.add(N);for(let q of I?.layers||[]){if(!q||M.has(q.id)||q.type==="group"||q.hidden)continue;let H=q.start||0,W=q.type==="audio"?Math.max(0,(q.out??0)-(q.in??0)):q.duration||0;O.add(H),W&&O.add(H+W)}return[...O]},u=M=>{if(!g?.snapEdges)return null;let I=null;for(let O of M)for(let N of g.snapEdges){let q=Math.abs(N-O);q<=10*v()&&(!I||q<I.dist)&&(I={dist:q,edge:N,shift:N-O})}return I};return{beginDrag:(M,I,O)=>{if(M.button!==0)return;if(M.preventDefault(),M.stopPropagation(),Me(e()?.layers||[],I)){R.selectClip(I.id,M.shiftKey||M.metaKey||M.ctrlKey?"toggle":"set");return}let N=O;if(N==="pending"&&I.type!=="group"){let U=M.currentTarget.getBoundingClientRect(),C=M.clientX-U.left;C<Ct?N="resize-left":C>U.width-Ct&&(N="resize-right")}let H=t().findIndex(U=>U.layer.id===I.id);if(g={type:N,clipId:I.id,clipType:I.type,startX:M.clientX,startY:M.clientY,origStart:I.start,origDuration:I.duration,sourceDisplayIdx:H,targetDisplayIdx:H,moved:!1,modKey:M.shiftKey||M.metaKey||M.ctrlKey,batchOpen:!1},I.type==="group"){let C=(e()?.layers||[]).filter(L=>L.parentId===I.id);g.origChildStarts=Object.fromEntries(C.map(L=>[L.id,Number(L.start)||0]))}let W=new Set([I.id]);if(g.origChildStarts)for(let U of Object.keys(g.origChildStarts))W.add(U);g.snapEdges=w(W),N==="vertical-locked"&&(l("grabbing"),R.beginUndoBatch("Reorder layer"),g.batchOpen=!0,r())},beginMarquee:M=>{if(M.button!==0)return;let O=M.target?.classList;if(!O?.contains?.("tl-strip-col")&&!O?.contains?.("tl-rows"))return;let N=s();if(!N)return;let q=N.getBoundingClientRect();M.preventDefault(),$={startX:M.clientX-q.left,startY:M.clientY-q.top,endX:M.clientX-q.left,endY:M.clientY-q.top,modKey:M.shiftKey||M.metaKey||M.ctrlKey,moved:!1},r()},onMove:M=>{let I=R;if($){let W=s();if(!W)return;let U=W.getBoundingClientRect();$={...$,endX:M.clientX-U.left,endY:M.clientY-U.top,moved:!0},r();return}if(!g)return;let O=M.clientX-g.startX,N=M.clientY-g.startY;if(!g.moved){if(Math.abs(O)<bi&&Math.abs(N)<bi)return;if(g.moved=!0,g.type==="pending"){f()||Math.abs(O)>=Math.abs(N)?g.type="horizontal":(g.type="vertical",l("grabbing"));let W=g.type==="horizontal"?"Time-shift clip":"Reorder layer";I.beginUndoBatch(W),g.batchOpen=!0,r()}else!g.batchOpen&&(g.type==="resize-left"||g.type==="resize-right")&&(I.beginUndoBatch("Resize clip"),g.batchOpen=!0)}let q=O*v(),H=Gn(q);if(g.type==="horizontal"){if(g.clipType==="group"&&g.origChildStarts){let z=Math.min(...Object.values(g.origChildStarts)),Y=Math.max(H,-z);I.timeShiftGroupSet(g.clipId,Y,g.origChildStarts);return}let W=g.origStart+q,U=g.origDuration||0,C=u([W,W+U]),L=Math.max(0,C?W+C.shift:g.origStart+H);_(C?C.edge:null),I.updateClip(g.clipId,{start:L});return}if(g.type==="resize-right"){let W=g.origStart+g.origDuration+q,U=u([W]),C=U?U.edge:g.origStart+g.origDuration+H;_(U?U.edge:null),I.updateClip(g.clipId,{duration:Math.max(100,C-g.origStart)});return}if(g.type==="resize-left"){let W=g.origStart+q,U=u([W]),C=Math.max(0,U?U.edge:g.origStart+H);_(U?U.edge:null);let L=C-g.origStart,z=Math.max(100,g.origDuration-L);I.updateClip(g.clipId,{start:C,duration:z});return}if(g.type==="vertical"||g.type==="vertical-locked"){let W=s();if(!W)return;let U=W.getBoundingClientRect(),C=t(),L=M.clientY-U.top,z=Math.max(0,Math.min(C.length,Math.round(L/mt)));z!==g.targetDisplayIdx&&(g.targetDisplayIdx=z,r())}},onUp:()=>{let M=R;if($){let O=$;if($=null,!O.moved){O.modKey||M.selectClips([],"set"),r();return}let N=Pa(O,t(),v());M.selectClips(N,O.modKey?"append":"set"),r();return}if(!g)return;let I=g;if(g=null,_(null),l(""),!I.moved){I.batchOpen&&M.commitUndoBatch(),M.selectClip(I.clipId,I.modKey?"toggle":"set"),r();return}if(I.type==="vertical"||I.type==="vertical-locked"){let O=e()?.layers||[],N=t(),q=n(),H=q.includes(I.clipId)&&q.length>1?q.slice():[I.clipId],W=_s(I.clipId,O);for(let C of H)W.add(C);let U=mn({rows:N,displayIdx:I.targetDisplayIdx,allLayers:O,sourceSet:W});W.size>1?M.moveLayers([...W],U):M.moveLayer(I.clipId,U)}I.batchOpen&&M.commitUndoBatch(),r()},cancel:()=>{g=null,$=null,_(null),l("")},dragInfo:()=>g,marqueeState:()=>$,marqueeRect:()=>{if(!$?.moved)return null;let M=Math.min($.startX,$.endX),I=Math.min($.startY,$.endY),O=Math.abs($.endX-$.startX),N=Math.abs($.endY-$.startY);return{x:M,y:I,w:O,h:N}}}};var dh={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},iu={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},ou=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,ru=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${n=>t.commitRename(e,n.target.value)}
    @keydown=${n=>{n.key==="Enter"?n.target.blur():n.key==="Escape"&&(t.cancelRename(),n.target.blur())}} />
`,yo=(e,{width:t,style:n,classes:s,tooltip:i,resizable:o,locked:r,filmstrip:l,fs:d,on:m})=>{let f=dh[e.type]||"other",v=iu[e.type]||"circle",g=e.type==="audio",$=!!l&&e.type==="video"&&!!e.src&&t>40,S=e.type==="group"?e.name||"Group":st(e),_=e.animations||[],w=_.some(p=>p.range==="in"),u=_.some(p=>p.range==="out");return a`
    <div class="tl-clip tl-clip-${f} ${s} ${r?"is-locked":""} ${$?"has-strip":""}" style=${n} title=${r?`${i} \xB7 locked`:i} data-clip=${e.id}
      @mousedown=${p=>m.clipDown(p,e)}
      @contextmenu=${p=>m.clipContextMenu(p,e)}>
      ${$?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${l.slug} .inMs=${e.in||0} .spanMs=${ou(e)}></studio-tl-filmstrip>
      `:""}
      ${g&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${d} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${o&&!r?a`<div class="tl-resize tl-resize-left" style="width:${Ct}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${v} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${S}</span>`:""}
      ${w?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${u?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${o&&!r?a`<div class="tl-resize tl-resize-right" style="width:${Ct}px;"></div>`:""}
    </div>
  `},uh=(e,t)=>{let{msPerPx:n,timelineWidth:s,selectedClipIds:i,renamingId:o,isVerticalDrag:r,dragInfo:l,timeline:d,on:m}=t,f=i?.includes(e.id),v=!!e.hidden,g=En(d,e.id),$=Math.max(0,g.end-g.start),S=g.start/Math.max(n,.001),_=Math.max(4,$/Math.max(n,.001)),w=(d?.layers||[]).filter(k=>k.parentId===e.id).length,u=e.name||"Group",p=o===e.id,h=r&&l?.clipId===e.id,y=!!e.locked;return a`
    <div class="tl-row tl-group-row ${h?"is-dragging":""}"
      style="height:${Tt}px;margin-bottom:${pt}px;">
      <div class="tl-label" style="width:${de}px;flex:0 0 ${de}px;">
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
        ${p?ru(e,m):a`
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
        ${w>0?yo(e,{width:_,style:`left:${S}px;width:${_}px;`,classes:`${f?"is-selected":""} ${v?"is-off":""}`,tooltip:`${u} \xB7 ${w} child${w===1?"":"ren"}`,resizable:!1,locked:y,filmstrip:null,fs:t.fs,on:m}):""}
      </div>
    </div>
  `},ph=(e,t,n)=>{let{msPerPx:s,timelineWidth:i,selectedClipIds:o,renamingId:r,isVerticalDrag:l,dragInfo:d,on:m}=n,f=o?.includes(e.id),v=iu[e.type]||"circle",g=ae[e.type],$=e.type==="audio",S=$?e.muted:e.hidden,_=$?S?"volume-x":"volume-2":S?"eye-off":"eye",w=st(e),u=e.start/Math.max(s,.001),p=Math.max(4,ou(e)/Math.max(s,.001)),h=e.animations||[],y=`${g?.label||e.type}${h.length?" \xB7 "+h.map(T=>T.presetId).join(", "):""}${S?$?" \xB7 muted":" \xB7 hidden":""}`,k=r===e.id,x=Me(n.timeline.layers||[],e),b=l&&d&&(d.clipId===e.id||o.length>1&&o.includes(d.clipId)&&o.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${b?"is-dragging":""}"
      style="height:${Tt}px;margin-bottom:${pt}px;">
      <div class="tl-label" style="width:${de}px;flex:0 0 ${de}px;padding-left:${t*Aa}px;">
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
        ${k?ru(e,m):a`
          <span class="tl-name" title=${w}
            @dblclick=${()=>m.startRename(e)}>${w}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${T=>m.openMenu(T,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${i}px;flex:0 0 ${i}px;">
        ${yo(e,{width:p,style:`left:${u}px;width:${p}px;`,classes:`${f?"is-selected":""} ${S?"is-off":""}`,tooltip:y,resizable:!0,locked:x,filmstrip:n.filmstrips?{slug:n.slug}:null,fs:n.fs,on:m})}
      </div>
    </div>
  `},au=(e,t)=>e.isGroup?uh(e.layer,t):ph(e.layer,e.depth,t),mh=(e,t)=>{let{msPerPx:n,selectedClipIds:s,on:i,timeline:o}=t,r=e.clip,l=s?.includes(r.id),d=e.startMs/Math.max(n,.001),m=Math.max(6,e.durationMs/Math.max(n,.001)),f=e.subRow*(Tt+2),v=r.type==="audio",g=e.isGroup?!!r.hidden:v?r.muted:r.hidden,$=e.isGroup?(o?.layers||[]).filter(w=>w.parentId===r.id).length:0,S=e.isGroup?r.name||"Group":st(r),_=Me(o.layers||[],r);return yo(r,{width:m,style:`left:${d}px;width:${m}px;top:${f}px;height:${Tt}px;`,classes:`tl-lane-clip ${l?"is-selected":""} ${g?"is-off":""}`,tooltip:e.isGroup?`${S} \xB7 ${$} child${$===1?"":"ren"}`:S,resizable:!e.isGroup,locked:_,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:i})},lu=(e,t)=>{let{timelineWidth:n,on:s}=t,i=e.subRowCount*(Tt+2)+pt,o=eu(e),r=e.id==="audio",l=r?o?"volume-x":"volume-2":o?"eye-off":"eye",d=r?o?"Unmute lane":"Mute lane":o?"Show lane":"Hide lane",m=tu(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${i}px;">
      <div class="tl-lane-label" style="width:${de}px;flex:0 0 ${de}px;">
        <button class="cr-row-eye ${o?"is-off":""}" data-lane-toggle title=${d}
          @click=${f=>s.toggleLane(f,e)}>
          <lc-icon name=${l} size="12"></lc-icon>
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
        ${e.items.map(f=>mh(f,t))}
      </div>
    </div>
  `};var fh=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],cu=({timelineStyle:e,zoom:t,hasSelection:n,canSplit:s,filmstrips:i,on:o})=>{let r=R;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${fh} value=${e} data-timeline-mode
        @change=${l=>{r.timelineStyle=l.detail.value}}></lc-segmented>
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
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=hi}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(hi)} max=${Math.log2(gi)} step="0.05" .value=${Math.log2(t)}
        @input=${l=>r.setTimelineZoom(2**l.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=gi}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>o.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var hh=16,du=P({tag:"studio-timeline-view",style:!0,props:{timeline:c.object(),selectedClipIds:c.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:c.object(),timelineStyle:c.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:c.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:c.boolean({defaultValue:!0,sync:"studioDoc"}),slug:c.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:c.object({reactive:!1,defaultValue:null}),_scrubRect:c.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=su({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:n=>{document.body.style.cursor=n},getPlayheadMs:()=>this.playheadMs,onSnapGuide:n=>{this.snapGuideMs=n??-1}});let e=n=>{this._scrubRect?this._scrubTo(n.clientX):this._dragCtl.onMove(n)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return Ia(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return An(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-de-hh;R.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),R.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let n=R;this.selectedClipIds.includes(t.id)||n.selectClip(t.id,"set"),ft(t,{x:e.clientX,y:e.clientY},{onRename:s=>this._startRename(s)})},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let n=e.currentTarget.getBoundingClientRect();ft(t,{x:n.left,y:n.bottom+4},{onRename:s=>this._startRename(s)})},_dropContext(e){return ed({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!Un(t))return;e.preventDefault(),t.dropEffect="copy";let n=this._dropContext(e);n&&(this.dropPreview=n)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=Hn(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let n=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let s=td({rows:this._displayRows(),displayIdx:n.displayIdx,allLayers:this.timeline?.layers||[]});R.addClipsAt(t,n.ms,s)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),Qe(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>R.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let n=this.timeline?.meta?.duration||0,s=Math.max(0,Math.min(n,Math.round((e-t.left)*this._msPerPx())));R.scrub(s)},_toggleVisibility(e,t){let n=R;e.stopPropagation(),e.preventDefault(),t.type==="audio"?n.updateClip(t.id,{muted:!t.muted}):n.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),R.setLaneLocked(t.items.map(n=>n.clip.id),!t.items.every(n=>n.clip.locked))},_toggleLane(e,t){let n=R;e.stopPropagation();let s=t.items.map(i=>i.clip.id);t.id==="audio"?n.setLaneMuted(s,!t.items.every(i=>i.clip.muted)):n.setLaneVisibility(s,t.items.every(i=>i.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let n=(t||"").trim();n!==(e.name||"")&&R.updateClip(e.id,{name:n||null})},_toggleGroupCollapse(e){e.type==="group"&&R.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:we(),on:{gripDown:(t,n)=>this._onGripDown(t,n),clipDown:(t,n)=>this._onClipDown(t,n),clipContextMenu:(t,n)=>this._onClipContextMenu(t,n),toggleVisibility:(t,n)=>this._toggleVisibility(t,n),toggleLock:(t,n)=>this._toggleLock(t,n),openMenu:(t,n)=>this._openRowMenu(t,n),startRename:t=>this._startRename(t),commitRename:(t,n)=>this._commitRename(t,n),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:n,playPx:s}){return a`
      <div class="tl-scale-row" style="height:${Ea}px;">
        <div class="tl-label-gutter" style="width:${de}px;flex:0 0 ${de}px;"></div>
        <div class="tl-scale" data-ruler style="width:${n}px;flex:0 0 ${n}px;"
          @mousedown=${i=>this._onScaleDown(i)}>
          ${e.minor.map(i=>a`<div class="tl-tick is-minor" style="left:${i.px}px;"></div>`)}
          ${e.major.map(i=>a`
            <div class="tl-tick" style="left:${i.px}px;"></div>
            <span class="tl-tick-label" style="left:${i.px+3}px;">${i.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(i=>a`
            <button class="tl-marker" data-marker=${i.id} style="left:${i.ms/t}px;"
              title=${i.label?`${i.label} \xB7 ${Rs(i.ms)}`:Rs(i.ms)}
              @mousedown=${o=>o.stopPropagation()}
              @click=${()=>R.scrub(i.ms)}
              @contextmenu=${o=>this._onMarkerContextMenu(o,i)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:n}){let s=this.playheadMs/t,i=de+n,o=Zd(this.timeline),r={msPerPx:t,timelineWidth:n,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:we(),timeline:this.timeline,on:{clipDown:(l,d)=>this._onClipDown(l,d),clipContextMenu:(l,d)=>this._onClipContextMenu(l,d),toggleLane:(l,d)=>this._toggleLane(l,d),toggleLaneLock:(l,d)=>this._toggleLaneLock(l,d)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${i}px;"
        @dragover=${l=>this._onAssetDragOver(l)}
        @dragleave=${l=>this._onAssetDragLeave(l)}
        @drop=${l=>this._onAssetDrop(l)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:n,playPx:s})}
        <div class="tl-rows tl-lanes" style="min-width:${i}px;">
          ${o.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${o.map(l=>lu(l,r))}
          <div class="tl-row-playhead" style="left:${de+s}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${de+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:n}){let s=this._displayRows(),i=this.playheadMs/t,o=de+n,r=this._dragCtl?.dragInfo?.(),l=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),d=l?r:null,m=l?r.targetDisplayIdx*mt-Math.floor(pt/2)-1:null,f=this.dropPreview,v=f?de+f.ms/t:null,g=f?f.displayIdx*mt-Math.floor(pt/2)-1:0,$=this._rowCtx({msPerPx:t,timelineWidth:n,isVerticalDrag:l,dragInfo:d}),S=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${o}px;"
        @dragover=${_=>this._onAssetDragOver(_)}
        @dragleave=${_=>this._onAssetDragLeave(_)}
        @drop=${_=>this._onAssetDrop(_)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:n,playPx:i})}
        <div class="tl-rows" style="min-width:${o}px;" @mousedown=${_=>this._onRowsDown(_)}>
          ${s.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${s.map(_=>au(_,$))}
          ${m!=null?a`<div class="tl-drop-indicator" style="top:${m}px;"></div>`:""}
          ${S?a`<div class="tl-marquee" style="left:${S.x}px;top:${S.y}px;width:${S.w}px;height:${S.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${de+i}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${de+this.snapGuideMs/t}px;"></div>`:""}
          ${v!=null?a`
            <div class="tl-drop-time" style="left:${v}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,g??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),n=this._timelineWidth(),i={ticks:nu({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:n};return a`
      ${cu({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(o=>R.canSplitLayer(o,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${o=>this._onWheel(o)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(i):this._renderLayers(i)}
      </div>
    `}});var uu=({timeline:e,tool:t,safeGuide:n,selectedClipIds:s,drillInId:i,playheadMs:o,canvas:r,assets:l,marquee:d,guides:m,on:f})=>{let v=()=>{let w=e?.meta;if(!n||!w?.width||!w?.height)return"";let u=w.height/w.width,p,h;if(u>=.99&&u<=1.4){let y=(1-w.width/w.height)/2*100;p={top:y,bottom:y,left:6,right:6},h="square-safe"}else if(u>1.6)p={top:7,bottom:20,left:5,right:12},h="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${p.top}%;bottom:${p.bottom}%;left:${p.left}%;right:${p.right}%;">
        <span class="safe-label">${h}</span>
      </div>
    `},g=()=>{let w=d;if(!w||!e)return"";let u=e.meta,p=Math.min(w.startX,w.endX),h=Math.min(w.startY,w.endY),y=Math.abs(w.endX-w.startX),k=Math.abs(w.endY-w.startY);return a`
      <div class="marquee" style="left:${p/u.width*100}%;top:${h/u.height*100}%;width:${y/u.width*100}%;height:${k/u.height*100}%;"></div>
    `},$=()=>{if(!m?.length||!e)return"";let w=e.meta;return a`
      <div class="sel-overlay">
        ${m.map(u=>u.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${u.pos/w.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${u.pos/w.height*100}%;"></div>`)}
      </div>
    `},S=()=>{if(t!=="select"||!e)return"";let w=e.meta,u=r?.getContext?.("2d"),p=new Set(s||[]),h=[];for(let y of e.layers||[]){if(!y||y.hidden||p.has(y.id)||y.type==="audio"||y.type==="color-bg"||y.type==="group"||o<(y.start||0)||o>=(y.start||0)+(y.duration||0))continue;let k=ct(y,w,u||null,l);if(!k)continue;(k.x+k.w<0||k.x>w.width||k.y+k.h<0||k.y>w.height)&&h.push({...k,id:y.id})}return h.length?a`
      <div class="sel-overlay">
        ${h.map(y=>a`
          <div class="offcanvas-box"
            style="left:${y.x/w.width*100}%;top:${y.y/w.height*100}%;width:${y.w/w.width*100}%;height:${y.h/w.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${k=>f.bodyDown(k,y.id)}></div>
        `)}
      </div>
    `:""},_=()=>{if(!s.length||!e)return"";let w=e.meta,u=r?.getContext?.("2d"),p=s.find(k=>li(e,k)?.type==="group");if(p&&!i){let x=(e.layers||[]).filter(O=>O.parentId===p).filter(O=>o>=(O.start||0)&&o<(O.start||0)+(O.duration||0)),b=Jt(x,w,u||null,l);if(!b)return"";let T=`${b.x/w.width*100}%`,j=`${b.y/w.height*100}%`,M=`${b.w/w.width*100}%`,I=`${b.h/w.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${T};top:${j};width:${M};height:${I};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${x.length}</div>
          </div>
        </div>
      `}let h=[];for(let k of s){let x=li(e,k);if(!x||x.type==="audio"||x.type==="color-bg"||x.type==="group"||o<x.start||o>=x.start+x.duration)continue;let b=ct(x,w,u,l);b&&h.push({...b,id:k,locked:Me(e.layers||[],x)})}if(!h.length)return"";let y=h.length===1;return a`
      <div class="sel-overlay">
        ${h.map(k=>{let x=`${k.x/w.width*100}%`,b=`${k.y/w.height*100}%`,T=`${k.w/w.width*100}%`,j=`${k.h/w.height*100}%`,M=k.rotation?`transform:rotate(${k.rotation}deg);`:"";return a`
            <div class="sel-box ${k.locked?"is-locked":""}" style="left:${x};top:${b};width:${T};height:${j};${M}"
              @mousedown=${I=>f.bodyDown(I,k.id)}>
              <div class="sel-badge">${Math.round(k.w)}×${Math.round(k.h)}${k.locked?" \xB7 Locked":""}</div>
              ${y&&!k.locked?a`
                <div class="sel-handle sel-handle-tl" @mousedown=${I=>f.handleDown(I,"tl",k.id)}></div>
                <div class="sel-handle sel-handle-tr" @mousedown=${I=>f.handleDown(I,"tr",k.id)}></div>
                <div class="sel-handle sel-handle-bl" @mousedown=${I=>f.handleDown(I,"bl",k.id)}></div>
                <div class="sel-handle sel-handle-br" @mousedown=${I=>f.handleDown(I,"br",k.id)}></div>
                <div class="sel-rot" @mousedown=${I=>f.handleDown(I,"rotate",k.id)}>
                  <lc-icon name="rotate-cw" size="10"></lc-icon>
                </div>
              `:""}
            </div>
          `})}
      </div>
    `};return[v(),_(),S(),g(),$()]};var gh=new Set(["done","error","cancelled"]),pu=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",mu=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),fu=e=>!!e&&!gh.has(e.stage);var bh=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],vo=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,Ft=(e,t,n)=>a`
  <button class="export-action" @click=${n}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,wo=e=>e.map(t=>({value:t.id,label:t.label})),yh=({meta:e,renderProgress:t,renderScaleId:n,renderFps:s,renderSpeed:i,renderNoAudio:o})=>{let r=R,l=mu(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${wo(fi(e||void 0))} .value=${n}
        @change=${d=>{r.renderScaleId=String(d.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${wo(wa(e||void 0))} .value=${s}
        @change=${d=>{r.renderFps=String(d.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${bh} .value=${i}
        @change=${d=>{r.renderSpeed=String(d.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${o}
        @change=${d=>{r.renderNoAudio=!!d.detail.checked}}></lc-switch>
    </div>
    ${fu(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${pu(t)}</div>
    ${l!=null?a`<lc-progress-bar size="sm" value=${l} max="100"></lc-progress-bar>`:""}
  `},vh=({project:e,pages:t,exportScaleId:n})=>{let s=R,i=e?.kind||"video";return i==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${wo(fi(t[0]?.meta))} .value=${n}
          @change=${o=>{s.exportScaleId=String(o.detail.value)}}></lc-select>
      </div>
      ${Ft("download","Download slides",()=>s.downloadEachCarousel())}
      ${Ft("file-archive","Download .zip",()=>s.downloadCarousel())}
    `:i==="image"?Ft("image-down","Export image\u2026",()=>s.openModal("image-export")):a`
    ${Ft("image-down","Export frame (PNG)",()=>s.exportPng())}
    ${Ft("file-output","Export .otio",()=>s.exportOtio())}
    ${Ft("monitor-dot","Record screen\u2026",()=>s.openModal("recorder"))}
  `},wh=({slug:e,renders:t,renderThumbs:n})=>{let s=R;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
    <div class="flex flex-col gap-1.5">
      ${t.map(i=>a`
        <div class="render-row">
          <div class="render-thumb ${i.kind==="png"?"is-png":"is-mp4"}"
            style=${n[i.id]?`background-image:url(${n[i.id]});background-size:cover;background-position:center;`:""}>
            ${n[i.id]?"":a`<lc-icon name=${i.kind==="png"?"image":"film"} size="16"></lc-icon>`}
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
              ${i.hasCover?a`
                <button class="row-action" title="Download cover.jpg (upload as the IG cover)"
                  @click=${()=>s.downloadUri(Br(e,i.id,"cover.jpg"),`${e}-${i.id}-cover.jpg`)}>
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
  `},hu=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?vo("Render",yh(e)):""}
        ${vo(t==="video"?"More":"Export",vh(e))}
        ${vo(e.renders.length?`History \xB7 ${e.renders.length}`:"History",wh(e))}
      </div>
    </lc-popover>
  `};var gu=({canUndo:e,canRedo:t,undoLabel:n,redoLabel:s})=>{let i=R;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${n}`:"Undo"} tooltipPosition="bottom" @click=${()=>i.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${s}`:"Redo"} tooltipPosition="bottom" @click=${()=>i.redo()}></lc-button>
  `},xh=e=>{let t=R,{template:n,saveLabel:s}=e;return a`
    <header class="project-header is-template" data-template-header>
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>t.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${n.name} .onSave=${i=>t.renameTemplateDoc(i)}></lc-editable>
      </div>
      <lc-tag size="xs" variant="primary">${n.kindName} template</lc-tag>
      <div class="save-state" data-save-state>${s?a`<span class="save-dot ${s.startsWith("Saved")?"is-saved":""}"></span>${s}`:""}</div>
      <div class="flex-1 min-w-0"></div>
      ${n.outputs.length>1?a`
        <lc-segmented size="sm" data-template-outputs .options=${n.outputs.map(i=>({value:i.name,label:i.label}))} value=${n.output}
          @change=${i=>t.openTemplateOutput(i.detail.value)}></lc-segmented>
      `:""}
      <lc-switch size="sm" label="Sample" data-template-preview ?checked=${e.templatePreviewOn}
        @change=${i=>t.setTemplatePreview(i.detail.checked)}></lc-switch>
      <div class="header-divider"></div>
      ${gu(e)}
    </header>
  `},bu=e=>{let{project:t,slug:n,template:s,saveLabel:i,canUndo:o,canRedo:r,undoLabel:l,redoLabel:d,exporting:m,exportIndex:f,exportTotal:v,exportPct:g,exportPanel:$,on:S}=e;if(s)return xh({...e,template:s});let _=R,w=[{label:"Rename",icon:"pencil",onClick:()=>S.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>_.duplicateProject()},...V.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>_.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>_.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>_.deleteProject()}],u=m?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${f}/${v}${g?` \xB7 ${g}%`:""}</div>`:a`<div class="save-state" data-save-state>${i?a`<span class="save-dot ${i.startsWith("Saved")?"is-saved":""}"></span>${i}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>_.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||n} .onSave=${p=>_.commitRename(p)}></lc-editable>
      </div>
      ${u}
      <div class="flex-1 min-w-0"></div>
      ${gu({canUndo:o,canRedo:r,undoLabel:l,redoLabel:d})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>_.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${p=>S.query("#pv-export-panel")?.toggle(p.currentTarget)}>Export</lc-button>
        ${hu($)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${p=>S.query("#pv-overflow-menu")?.toggle(p.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${w}></lc-dropdown>
      </div>
    </header>
  `};var yu=({tool:e,browserCollapsed:t,selectionLabel:n})=>{let s=R;return a`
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
      ${n?a`<span class="toolbar-selection">${n}</span>`:""}
    </div>
  `};var vu=e=>{let{meta:t,project:n,playing:s,loop:i,playheadMs:o,editingDuration:r,zoomLabel:l,safeGuide:d,phone:m=!1,on:f}=e,v=R,g=(n?.kind||"video")==="video",$=a`
    <span class="timecode">
      <span class="text-primary">${Ln(o)}</span><span class="text-muted"> / </span>${r?a`
        <input type="number" min="1" step="0.1"
          class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
          .value=${(t.duration/1e3).toFixed(1)}
          @keydown=${S=>{S.key==="Enter"&&v.commitDuration(S.target.value),S.key==="Escape"&&(v.editingDuration=!1)}}
          @blur=${S=>v.commitDuration(S.target.value)} />
      `:a`
        <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
          @click=${()=>v.editingDuration=!0}>${Ln(t.duration)}</span>
      `}
    </span>`;if(m){let S=[...g?[{label:i?"Loop off":"Loop on",icon:"repeat",onClick:()=>{v.loop=!i}},{label:"Fit duration to content",icon:"fold-horizontal",onClick:()=>v.fitToContent()},{label:n?.coverMs!=null?"Cover frame set":"Set cover frame",icon:"camera",onClick:()=>v.setCover()},{divider:!0}]:[],{label:"Zoom out",icon:"minus",onClick:()=>f.zoomOut()},{label:`Fit (${l})`,onClick:()=>f.zoomFit()},{label:"Zoom in",icon:"plus",onClick:()=>f.zoomIn()},{label:d?"Hide safe-zone guide":"Show safe-zone guide",icon:"scan",checked:d,onClick:()=>{v.safeGuide=!d}}];return a`
      <div class="transport is-phone" data-phone-transport>
        ${g?a`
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
    `}return a`
    <div class="transport">
      ${g?a`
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
          title=${n?.coverMs!=null?`Cover frame: ${Ln(n.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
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
          <span class="zoom-label">${l}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>f.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${d?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{v.safeGuide=!d}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var wu=({saving:e,dirty:t,savedAt:n,now:s=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!n)return"";let i=Math.max(0,s-n);return i<1e4?"Saved just now":i<6e4?`Saved ${Math.floor(i/1e3)} s ago`:i<36e5?`Saved ${Math.floor(i/6e4)} min ago`:i<864e5?`Saved ${Math.floor(i/36e5)} h ago`:"Saved earlier"};var xu=({getTimeline:e,getAssets:t,getPlayheadMs:n,getSelectedIds:s,getTool:i,getDrillInId:o,getCanvas:r,$requestUpdate:l})=>{let d=null,m=null,f=[],v=()=>m,g=()=>f,$=(x,b,T,j,M,I)=>{let O=T.width,N=T.height,q=[x.x,x.x+x.w/2,x.x+x.w],H=[x.y,x.y+x.h/2,x.y+x.h],W=[0,O/2,O],U=[0,N/2,N],C=n();for(let se of b.layers||[]){if(!se||M.has(se.id)||se.hidden||se.type==="color-bg"||se.type==="audio"||se.type==="group"||C<(se.start||0)||C>=(se.start||0)+(se.duration||0))continue;let le=ct(se,T,j,t());le&&(W.push(le.x,le.x+le.w/2,le.x+le.w),U.push(le.y,le.y+le.h/2,le.y+le.h))}let L=(se,le)=>{let et=null;for(let Se of se)for(let Ye of le){let Wt=Math.abs(Se-Ye);Wt<=I&&(!et||Wt<et.d)&&(et={d:Wt,delta:Ye-Se,pos:Ye})}return et},z=L(q,W),Y=L(H,U),J=[];return z&&J.push({axis:"x",pos:z.pos}),Y&&J.push({axis:"y",pos:Y.pos}),{dx:z?z.delta:0,dy:Y?Y.delta:0,guides:J}},S=x=>{let b=R,T=e();if(i()!=="select"||!T)return;let j=r();if(!j)return;let M=j.getBoundingClientRect();if(M.width===0||M.height===0)return;let I=T.meta,O={x:(x.clientX-M.left)*(I.width/M.width),y:(x.clientY-M.top)*(I.height/M.height)},N=j.getContext("2d"),q=n(),H=jn(T,N,t(),O,q),W=x.shiftKey||x.metaKey||x.ctrlKey,U=s(),C=W?null:U.find(L=>ot(T,L)?.type==="group"&&_(T,L,O,N));if(C){w(x,C,H?.parentId===C?H.id:"");return}if(H){if(W){b.selectClip(H.id,"toggle");return}let L=H.parentId&&U.includes(H.parentId);if(H.parentId&&!L){b.selectClip(H.parentId),w(x,H.parentId,"");return}b.setDrillInId(""),b.selectClip(H.id),w(x,H.id,"");return}m={startX:O.x,startY:O.y,endX:O.x,endY:O.y,modKey:x.shiftKey||x.metaKey||x.ctrlKey},l()},_=(x,b,T,j)=>{let M=n(),I=(x.layers||[]).filter(N=>N.parentId===b&&!N.hidden&&M>=(N.start||0)&&M<(N.start||0)+(N.duration||0)),O=Jt(I,x.meta,j,t());return!!O&&T.x>=O.x&&T.x<=O.x+O.w&&T.y>=O.y&&T.y<=O.y+O.h},w=(x,b,T)=>{let j=R,M=e();if(i()!=="select"||!M)return;x.preventDefault(),x.stopPropagation();let I=M.layers||[],O=s().slice();O.includes(b)||(j.selectClip(b),O=[b]),O=j.expandedSelectionIds(O,I).filter(q=>!Me(I,ot(M,q)));let N=O.map(q=>{let H=ot(M,q);return H?.box?{id:q,box:{...H.box}}:null}).filter(Boolean);!N.length&&!T||(j.beginUndoBatch("Move on canvas"),d={type:"body",startX:x.clientX,startY:x.clientY,snapshot:N,drillTo:T,moved:!1})};return{onCanvasDown:S,onBodyDown:(x,b)=>w(x,b,""),onHandleDown:(x,b,T)=>{let j=e();if(j&&Me(j.layers||[],ot(j,T))||!j)return;x.preventDefault(),x.stopPropagation();let M=ot(j,T);if(!M)return;let O=r()?.getContext?.("2d"),N=ct(M,j.meta,O,t());N&&(R.beginUndoBatch(b==="rotate"?"Rotate on canvas":"Resize on canvas"),d={type:b==="rotate"?"rotate":"scale",handle:b,clipId:T,startX:x.clientX,startY:x.clientY,centerX:N.x+N.w/2,centerY:N.y+N.h/2,origRotation:M.rotation||0,origScale:typeof M.scale=="number"?M.scale:1,origBox:{...M.box||{}},origFontSize:Number(M.fontSize)||64,origDiag:Math.max(20,Math.hypot(N.w,N.h))})},onMove:x=>{let b=R,T=e();if(!T)return;let j=r();if(!j)return;let M=j.getBoundingClientRect();if(M.width===0)return;let I=T.meta,O=I.width/M.width,N=I.height/M.height;if(m){m={...m,endX:(x.clientX-M.left)*O,endY:(x.clientY-M.top)*N},l();return}if(d){if(d.type==="body"){if(!d.moved&&Math.hypot(x.clientX-d.startX,x.clientY-d.startY)<3)return;d.moved=!0;let q=(x.clientX-d.startX)*O,H=(x.clientY-d.startY)*N,W=0,U=0;if(f=[],d.snapshot.length&&!x.altKey){let C=j.getContext("2d"),L=d.snapshot.flatMap(Y=>{let J=ot(T,Y.id);if(!J?.box)return[];let se=Y.box.x,le=Y.box.y;return[{...J,box:{...Y.box,x:(se??.5)+q/I.width,y:(le??.5)+H/I.height}}]}),z=Jt(L,I,C,t());if(z){let Y=$(z,T,I,C,new Set(d.snapshot.map(J=>J.id)),6*O);W=Y.dx,U=Y.dy,f=Y.guides}}for(let C of d.snapshot){let L=C.box.x,z=C.box.y,Y=(L??.5)+(q+W)/I.width,J=(z??.5)+(H+U)/I.height;b.updateClip(C.id,{box:{...C.box,x:Y,y:J}})}l();return}if(d.type==="scale"){let q=(x.clientX-M.left)*O,H=(x.clientY-M.top)*N,W=Math.hypot(q-d.centerX,H-d.centerY)*2,U=Math.max(.05,W/d.origDiag),C=ot(T,d.clipId);if(!C)return;if(C.type==="shape"){let L=d.origBox.w,z=d.origBox.h,Y=Math.max(10/I.width,(L??.2)*U),J=Math.max(10/I.height,(z??.2)*U);b.updateClip(C.id,{box:{...d.origBox,w:Y,h:J}})}else if(C.type==="image"||C.type==="video"){let L=Math.max(.1,d.origScale*U);b.updateClip(C.id,{scale:L})}else if(C.type==="text"||C.type==="captions"){let L=Math.max(8,Math.round(d.origFontSize*U));b.updateClip(C.id,{fontSize:L})}else{let L=Math.max(.1,d.origScale*U);b.updateClip(C.id,{scale:L})}l();return}if(d.type==="rotate"){let q=(x.clientX-M.left)*O,H=(x.clientY-M.top)*N,W=(d.startX-M.left)*O,U=(d.startY-M.top)*N,C=Math.atan2(U-d.centerY,W-d.centerX),L=Math.atan2(H-d.centerY,q-d.centerX),z=d.origRotation+(L-C)*180/Math.PI;x.shiftKey&&(z=Math.round(z/15)*15),z=z%360,z>180&&(z-=360),z<-180&&(z+=360),b.updateClip(d.clipId,{rotation:Math.round(z)}),l()}}},onUp:()=>{let x=R;if(d){let b=d.type==="body"&&!d.moved?d.drillTo:"";d=null,f=[],x.scheduleSave(),x.commitUndoBatch(),b&&(x.setDrillInId(b),x.selectClip(b)),l();return}if(m){let b=m;m=null;let T=Math.min(b.startX,b.endX),j=Math.min(b.startY,b.endY),M=Math.max(b.startX,b.endX),I=Math.max(b.startY,b.endY),O=M-T,N=I-j;if(O<4&&N<4){b.modKey||x.selectClip(""),l();return}let q=e(),W=r()?.getContext?.("2d"),U=q.meta,C=n(),L=[];for(let z of q.layers||[]){if(z.hidden||Me(q.layers||[],z)||z.type==="color-bg"||z.type==="audio"||z.type==="group"||C<z.start||C>=z.start+z.duration)continue;let Y=ct(z,U,W,t());Y&&Y.x<M&&Y.x+Y.w>T&&Y.y<I&&Y.y+Y.h>j&&L.push(z.id)}x.selectClips(L,b.modKey?"append":"set"),l()}},cancel:()=>{d=null,m=null,f=[]},marqueeState:v,alignGuides:g}};var $u=P({tag:"studio-project-view",mixins:[xs("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:c.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:c.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:c.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:c.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:c.number({defaultValue:0,sync:"studioDoc"}),assetsReady:c.boolean({defaultValue:!1,sync:"studioDoc"}),assets:c.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:c.array({defaultValue:[],sync:"studioDoc"}),selectedClip:c.object({defaultValue:null,sync:"studioDoc"}),playing:c.boolean({defaultValue:!1,sync:"studioDoc"}),loop:c.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:c.string({defaultValue:"",sync:"studioDoc"}),pages:c.array({defaultValue:[],sync:"studioDoc"}),activePage:c.number({defaultValue:0,sync:"studioDoc"}),exporting:c.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:c.number({defaultValue:0,sync:"studioDoc"}),exportTotal:c.number({defaultValue:0,sync:"studioDoc"}),exportPct:c.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:c.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:c.number({defaultValue:0,sync:"studioDoc"}),renderProgress:c.object({defaultValue:null,sync:"studioDoc"}),renders:c.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:c.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:c.string({defaultValue:"project",sync:"studioDoc"}),renderFps:c.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:c.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:c.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:c.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:c.boolean({defaultValue:!1,sync:"studioDoc"}),modal:c.string({defaultValue:"",sync:"studioDoc"}),modalPayload:c.object({defaultValue:{},sync:"studioDoc"}),tool:c.string({defaultValue:"select",sync:"studioDoc"}),zoom:c.number({defaultValue:0,sync:"studioDoc"}),safeGuide:c.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:c.boolean({defaultValue:!1,sync:"studioDoc"}),saving:c.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:c.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:c.number({defaultValue:0,sync:"studioDoc"}),canUndo:c.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:c.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:c.string({defaultValue:"",sync:"studioDoc"}),redoLabel:c.string({defaultValue:"",sync:"studioDoc"}),templateInfo:c.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:c.boolean({defaultValue:!0,sync:"studioDoc"}),phone:c.boolean({defaultValue:!1}),now:0,_clock:c.number({reactive:!1,defaultValue:0}),_canvasCtl:c.object({reactive:!1,defaultValue:null}),_io:c.object({reactive:!1,defaultValue:null})},async connected(){let e=R;this._canvasCtl=xu({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=s=>this._canvasCtl.onMove(s),n=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",n),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",n)]),this._io=new IntersectionObserver(s=>{s[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.phone=Ne.width<600,this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview()),Ne.subscribe(s=>{this.phone=s.width<600})]),!!(await Mt()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?xt(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let n=e.currentTarget.closest(".project-view-root");if(n===null)return;let s=`phone-${t}`,i=n.classList.contains(s);n.classList.toggle(s,!i)},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return R.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await R.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel()},_drawPreview(){let e=R;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),n=e.resolvedTimeline();!t||!n||(t.width=n.meta.width,t.height=n.meta.height,Xr(t.getContext("2d"),n,e.playheadNow(),e.assets))},_onAssetDragOver(e){Un(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=Hn(e.dataTransfer);t&&(e.preventDefault(),R.dropAssets(t))},_onRecorded(e){return R.addRecording(e.detail||{})},_onImageExport(e){return R.exportImage(e.detail||{})},_onKey(e){let t=R,n=e.target;if(n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let s=e.metaKey||e.ctrlKey;if(s&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(s&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!s&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let n=48,s=Math.max(0,e.clientWidth-n),i=Math.max(0,e.clientHeight-n);return s===0||i===0?1:Math.min(s/t.width,i/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,n){this._canvasCtl.onHandleDown(e,t,n)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=R,n=this.timeline,s=this.querySelector("canvas");if(!n||!s)return;let i=s.getBoundingClientRect();if(!i.width||!i.height)return;let o=n.meta,r={x:(e.clientX-i.left)*(o.width/i.width),y:(e.clientY-i.top)*(o.height/i.height)},l=jn(n,s.getContext("2d"),t.assets,r,t.playheadNow());l&&(e.preventDefault(),t.selectClip(l.id),ft(l,{x:e.clientX,y:e.clientY},{onRename:async d=>{let m=await te.prompt("Rename layer",{value:d.name||""});m!=null&&t.updateClip(d.id,{name:m.trim()||null})}}))},render(){let e=R;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:n}=t,s=xa(n.width,n.height),i=this.project?.kind||"video",o=i==="carousel",r=i==="image",l=r||o,d=this.zoom>0,m=d?`width:${n.width*this.zoom}px;height:${n.height*this.zoom}px;`:`aspect-ratio:${n.width}/${n.height};`;return a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${f=>this._togglePhonePanel(f,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${f=>this._togglePhonePanel(f,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${bu({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:wu({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:n,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:f=>this.querySelector(f)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${yu({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?st(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${d?"is-zoomed":""}"
                @mousedown=${f=>this._onCanvasDown(f)}
                @contextmenu=${f=>this._onCanvasContextMenu(f)}
                @dragover=${f=>this._onAssetDragOver(f)}
                @drop=${f=>this._onAssetDrop(f)}>
                <div class="canvas-frame" style=${m}>
                  <canvas style="background:${n.background||"#000"};"></canvas>
                  ${uu({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(f,v)=>this._onBodyDown(f,v),handleDown:(f,v,g)=>this._onHandleDown(f,v,g)}})}
                  <div class="canvas-badge">
                    <span class="text-primary">●</span> ${n.width}×${n.height} · ${s} · ${this._zoomLabel()}
                  </div>
                </div>
              </div>
              ${o?a`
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
              ${vu({meta:n,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:this.phone,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
            </div>
            <studio-inspector class="editor-inspector"></studio-inspector>
          </div>
          <div slot="secondary" class="editor-bottom">
            ${l?a`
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
            @recorded=${f=>this._onRecorded(f)}
            @close=${()=>e.closeModal()}>
          </studio-screen-recorder>
        `}

        ${r?a`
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
            @apply=${f=>e.applyPageDesign(f.detail.idx,f.detail.templateId,f.detail.inputs)}
            @close=${()=>e.closeModal()}>
          </studio-design-swap-modal>
        `:""}
      </div>
    `}});B("lc-badge",cl);B("lc-container",dl);B("lc-divider",ul);B("lc-draggable",pl);B("lc-droparea",ml);B("lc-flex",fl);B("lc-icon",kl);B("lc-card",_l);B("lc-color-picker",Ml);B("lc-dropdown",Al);B("lc-empty-state",Pl);B("lc-join",Rl);B("lc-label",jl);B("lc-form",Kl);B("lc-input",Yl);B("lc-list-row",Gl);B("lc-media-card",Xl);B("lc-modal",Ql);B("lc-number-input",Jl);B("lc-popover",Zl);B("lc-progress-bar",ec);B("lc-segmented",tc);B("lc-sidebar-section",nc);B("lc-slider",sc);B("lc-split-pane",ic);B("lc-switch",rc);B("lc-tabs",ac);B("lc-tag",lc);B("lc-select",cc);B("lc-textarea",dc);B("lc-tile",uc);B("lc-toolbar",pc);B("lc-tooltip",mc);B("lc-link",hc);B("lc-button",gc);B("lc-editable",bc);B("lc-tree",yc);B("lc-tree-item",vc);B("studio-captions-panel",Mc);B("studio-carousel-filmstrip",Tc);B("studio-design-swap-modal",Oc);B("studio-filter-strip",Lc);B("studio-filter-stack",zc);B("studio-font-picker",Fc);B("studio-image-export-modal",Nc);B("studio-insert-browser",Zc);B("studio-layer-panel",id);B("studio-projects-view",ad);B("studio-props-editor",yd);B("studio-save-snippet-modal",vd);B("studio-screen-recorder",wd);B("studio-snippet-fill-modal",xd);B("studio-template-fill-strip",$d);B("studio-inspector",Nd);B("studio-template-swap-modal",Vd);B("studio-templates-view",Hd);B("studio-tl-filmstrip",Jd);B("studio-timeline-view",du);B("studio-project-view",$u);Bl(e=>e==="lc-accordion"?import("./accordion-2O5RTPQ7.js").then(t=>B("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-2AZBYBKP.js").then(t=>B("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-D7BRJKWJ.js").then(t=>B("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-JV7DL42M.js").then(t=>B("lc-week-hours",t.default)):Promise.resolve());var _u=Symbol("light.jsonSchema"),$h=new Set(["string","number","integer","boolean","array","object","null"]),kh=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),_h=new Set([...kh,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),De=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),js=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Sh=(e,t)=>{switch(t){case"null":return e===null;case"object":return De(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},Os=(e,t)=>e?`${e}.${t}`:t,Mh=(e,t)=>`${e}[${t}]`,fe=(e,t,n)=>({code:t,message:e?`${e}: ${n}`:n}),Ds=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((o,r)=>Ds(o,t[r]));let n=e,s=t,i=Object.keys(n);return i.length!==Object.keys(s).length?!1:i.every(o=>js(s,o)&&Ds(n[o],s[o]))},ku=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},Th=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},Ch=e=>{switch(e){case"string":return c.string();case"number":case"integer":return c.number();case"boolean":return c.boolean();case"array":return c.array();case"object":return c.object();default:return c.any()}},hn=(e,t)=>{if(!De(e))return{problem:`schema must be an object at ${t}`};let n=e;for(let C of Object.keys(n))if(!_h.has(C))return{problem:`unsupported keyword ${C} at ${t}`};for(let C of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let L=n[C];if(L!==void 0&&!(typeof L=="number"&&Number.isFinite(L)))return{problem:`malformed ${C} at ${t}`}}if(typeof n.multipleOf=="number"&&n.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let C of["minLength","maxLength","minItems","maxItems"]){let L=n[C];if(L!==void 0&&!(typeof L=="number"&&Number.isInteger(L)&&L>=0))return{problem:`malformed ${C} at ${t}`}}let s=null;if(n.pattern!==void 0){if(typeof n.pattern!="string")return{problem:`malformed pattern at ${t}`};try{s=new RegExp(n.pattern)}catch(C){let L=C instanceof Error?C.message:String(C);return{problem:`pattern at ${t} does not compile: ${L}`}}}let i=null;if(n.type!==void 0){if(typeof n.type=="string")i=[n.type];else if(Array.isArray(n.type)){let C=n.type;if(!C.every(L=>typeof L=="string"))return{problem:`malformed type at ${t}`};i=C}else return{problem:`malformed type at ${t}`};if(i.length===0)return{problem:`malformed type at ${t}`};for(let C of i)if(!$h.has(C))return{problem:`unsupported type "${C}" at ${t}`}}let o=!1;if(n.nullable!==void 0){if(typeof n.nullable!="boolean")return{problem:`malformed nullable at ${t}`};o=n.nullable}let r=o||i!==null&&i.includes("null"),l=null,d;if(n.properties!==void 0){if(!De(n.properties))return{problem:`malformed properties at ${t}`};l=[],d={};for(let[C,L]of Object.entries(n.properties)){let z=hn(L,`${t}.properties.${C}`);if("problem"in z)return z;l.push([C,z]),d[C]=z.descriptor}}let m=null;if(n.required!==void 0){if(!Array.isArray(n.required))return{problem:`malformed required at ${t}`};let C=n.required;if(!C.every(L=>typeof L=="string"))return{problem:`malformed required at ${t}`};m=C}let f=null;if(n.enum!==void 0){if(!Array.isArray(n.enum))return{problem:`malformed enum at ${t}`};f=n.enum}let v=js(n,"const"),g=n.const,$=null;if(n.items!==void 0){if(Array.isArray(n.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!De(n.items))return{problem:`malformed items at ${t}`};let C=hn(n.items,`${t}.items`);if("problem"in C)return C;$=C}let S=null;if(n.additionalProperties!==void 0)if(typeof n.additionalProperties=="boolean")S=n.additionalProperties;else if(De(n.additionalProperties)){let C=hn(n.additionalProperties,`${t}.additionalProperties`);if("problem"in C)return C;S=C}else return{problem:`malformed additionalProperties at ${t}`};let _=C=>{let L=n[C];if(L===void 0)return{nodes:null,problem:null};if(!Array.isArray(L))return{nodes:null,problem:`malformed ${C} at ${t}`};let z=L,Y=[];for(let J=0;J<z.length;J+=1){let se=hn(z[J],`${t}.${C}[${J}]`);if("problem"in se)return{nodes:null,problem:se.problem};Y.push(se)}return{nodes:Y,problem:null}},w=_("anyOf");if(w.problem)return{problem:w.problem};let u=_("oneOf");if(u.problem)return{problem:u.problem};let p=_("allOf");if(p.problem)return{problem:p.problem};let h=n.minimum,y=n.maximum,k=n.exclusiveMinimum,x=n.exclusiveMaximum,b=n.multipleOf,T=n.minLength,j=n.maxLength,M=n.minItems,I=n.maxItems,O=new Set(l?l.map(([C])=>C):[]),N=(C,L)=>{if(i!==null&&!i.some(z=>Sh(C,z))&&!(o&&C===null))return fe(L,"type",`must be ${Th(i)}`);if(v&&!Ds(C,g))return fe(L,"const",`must equal ${ku(g)}`);if(f!==null&&!f.some(z=>Ds(C,z)))return fe(L,"enum",`must be one of ${ku(f)}`);if(typeof C=="string"){let z=[...C].length;if(T!==void 0&&z<T)return fe(L,"minLength",`must be at least ${T} characters`);if(j!==void 0&&z>j)return fe(L,"maxLength",`must be at most ${j} characters`);if(s!==null&&!s.test(C))return fe(L,"pattern",`must match ${s}`)}if(typeof C=="number"&&Number.isFinite(C)){if(h!==void 0&&C<h)return fe(L,"minimum",`must be at least ${h}`);if(y!==void 0&&C>y)return fe(L,"maximum",`must be at most ${y}`);if(k!==void 0&&C<=k)return fe(L,"exclusiveMinimum",`must be greater than ${k}`);if(x!==void 0&&C>=x)return fe(L,"exclusiveMaximum",`must be less than ${x}`);if(b!==void 0){let z=C/b;if(Math.abs(z-Math.round(z))>1e-9)return fe(L,"multipleOf",`must be a multiple of ${b}`)}}if(Array.isArray(C)){if(M!==void 0&&C.length<M)return fe(L,"minItems",`must have at least ${M} items`);if(I!==void 0&&C.length>I)return fe(L,"maxItems",`must have at most ${I} items`);if($!==null)for(let z=0;z<C.length;z+=1){let Y=$.check(C[z],Mh(L,z));if(Y)return Y}}if(De(C)){if(m!==null){for(let z of m)if(!js(C,z))return fe(Os(L,z),"required","required")}if(l!==null){for(let[z,Y]of l)if(js(C,z)){let J=Y.check(C[z],Os(L,z));if(J)return J}}if(S!==null&&S!==!0){for(let z of Object.keys(C))if(!O.has(z)){if(S===!1)return{code:"additionalProperties",message:L?`${L}: extra key: ${z}`:`extra key: ${z}`};let Y=S.check(C[z],Os(L,z));if(Y)return Y}}}if(w.nodes!==null&&!w.nodes.some(Y=>Y.check(C,L)===null))return fe(L,"anyOf","must match at least one schema in anyOf");if(u.nodes!==null){let z=u.nodes.filter(Y=>Y.check(C,L)===null).length;if(z!==1)return fe(L,"oneOf",`must match exactly one schema in oneOf (matched ${z})`)}if(p.nodes!==null)for(let z of p.nodes){let Y=z.check(C,L);if(Y)return Y}return null},H={nullable:r,customValidator:C=>{let L=N(C,"");return L?[L.code,L.message]:[null,C]}},W=i===null?null:i.filter(C=>C!=="null"),U;if(W===null||W.length===0)U=c.any(H);else if(W.length===1){let C=W[0];switch(C){case"string":U=c.string(H);break;case"number":case"integer":U=c.number({...H,...h!==void 0?{min:h}:{},...y!==void 0?{max:y}:{},...C==="integer"?{integer:!0}:{}});break;case"boolean":U=c.boolean(H);break;case"array":U=c.array({...H,...$!==null?{itemType:$.descriptor}:{}});break;case"object":U=c.object({...H,...d!==void 0?{props:d}:{}});break;default:U=c.any(H)}}else U=c.union({...H,types:W.map(C=>Ch(C))});return{descriptor:Eh(U,n),check:N}},Eh=(e,t)=>{let n=t;try{n=structuredClone(t)}catch{n=t}return Object.defineProperty(e,_u,{value:n,enumerable:!0,configurable:!0}),e},xo=e=>{let t=hn(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},Su=(e,t)=>{let n=xo(e);if("problem"in n)return{ok:!1,problem:n.problem};let s=n.type.validate(t);return s.valid?{ok:!0,value:s.value}:{ok:!1,problem:typeof s.details=="string"?s.details:s.error??"invalid"}},$o=e=>De(e)&&"$type"in e,Nt=e=>De(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,Ah=e=>{try{return structuredClone(e)}catch{return e}},Ih=(e,t)=>{let n={...e};return typeof t.title=="string"&&(n.title=t.title),typeof t.description=="string"&&(n.description=t.description),n},Ph=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,ko=(e,t)=>{let n={},s=[];for(let[i,o]of Object.entries(e)){let r=fr(o),l=Ls(r,Os(t,i));if(Nt(l))return{problem:l.problem};n[i]=l,r.required===!0&&s.push(i)}return{properties:n,required:s}},Rh=(e,t)=>{if($o(e))return Ls(e,t);if(De(e)){let n=ko(e,t);return Nt(n)?n:{type:"object",properties:n.properties,...n.required.length>0?{required:n.required}:{}}}return{problem:`malformed itemType at ${t}`}},Ls=(e,t)=>{if(!$o(e))return{problem:`descriptor must be an object at ${t}`};let n=e,s=n[_u];if(s!==void 0)return Ah(s);if(n.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(n.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(n.fieldType==="file"||n.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof n.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let i;switch(n.$type){case"any":i={};break;case"string":i={type:"string"},Array.isArray(n.enum)&&(i.enum=[...n.enum]);break;case"number":i={type:n.integer===!0?"integer":"number"},typeof n.min=="number"&&(i.minimum=n.min),typeof n.max=="number"&&(i.maximum=n.max);break;case"boolean":i={type:"boolean"};break;case"array":{if(i={type:"array"},n.itemType!==void 0){let r=Rh(n.itemType,`${t}.items`);if(Nt(r))return r;i.items=r}typeof n.minItems=="number"&&(i.minItems=n.minItems),typeof n.maxItems=="number"&&(i.maxItems=n.maxItems);break}case"object":{if(i={type:"object"},n.props!==void 0){if(!De(n.props))return{problem:`malformed props at ${t}`};let r=ko(n.props,`${t}.properties`);if(Nt(r))return r;i.properties=r.properties,r.required.length>0&&(i.required=r.required)}break}case"union":{let r=Array.isArray(n.types)?n.types:[],l=[];for(let d=0;d<r.length;d+=1){let m=Ls(r[d],`${t}.anyOf[${d}]`);if(Nt(m))return m;l.push(m)}i={anyOf:l};break}default:return{problem:`unsupported type "${String(n.$type)}" at ${t}`}}let o=Ih(i,n);return n.nullable===!0?Ph(o):o},Mu=e=>{if($o(e))return Ls(e,"$");if(De(e)){let t=ko(e,"$.properties");return Nt(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var jh=/^[A-Za-z0-9_.-]{1,128}$/,Oh=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),Au=globalThis,Vt=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Tu=e=>Vt(e)&&typeof e.$type=="string",Iu=e=>Vt(e)&&typeof e.registerTool=="function",Pu=e=>Vt(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,Dh=()=>{let e=Au.document;if(!Vt(e))return null;let t=e.modelContext;return Iu(t)?t:null},Lh=()=>{let e=Au.window;if(!Vt(e))return null;let t=e.toolManager;return Iu(t)?t:null},zh=()=>{let e=Lh();if(e!==null)return{kind:"v2",registerTool:(n,s)=>e.registerTool(n,s)};let t=Dh();return t!==null?{kind:"v1",registerTool:(n,s)=>t.registerTool(n,s)}:null};var Cu=(e,t,n)=>{let s=Mu(e);if(Pu(s))throw new Error(`webmcp: tool "${t}" has ${n} JSON Schema cannot express: ${s.problem}`);return s},Eu=(e,t,n)=>{if(Vt(e)&&!Tu(e)){let s=Object.keys(e),i=Object.values(e);if(!(i.some(Tu)||i.length>0&&!s.some(r=>Oh.has(r)))){let r=xo(e);if(Pu(r))throw new Error(`webmcp: tool "${t}" has ${n} schema that cannot be checked: ${r.problem}`);return Cu(r.type,t,n)}}return Cu(e,t,n)},Fh=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},Nh=e=>{if(typeof e.name!="string"||!jh.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=Eu(e.input,e.name,"an input"),n=e.output===void 0?void 0:Eu(e.output,e.name,"an output"),s=Fh(e.annotations),i=async(l,d)=>{let m=Su(t,l);if(!m.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${m.problem}`);return await e.execute(l,{signal:d?.signal??new AbortController().signal})},o={name:e.name,description:e.description,inputSchema:t,execute:i};e.title!==void 0&&(o.title=e.title),n!==void 0&&(o.outputSchema=n),s!==void 0&&(o.annotations=s);let r={description:e.description,inputSchema:t,outputSchema:n??{}};return e.title!==void 0&&(r.title=e.title),s!==void 0&&(r.annotations=s),{v1:o,v2:{name:e.name,naturalLanguageProperties:r,execute:i}}},Ru=(e,t={})=>{let n=zh();if(n===null)return()=>{};let s=e.map(r=>Nh(r)),i=s.map(()=>new AbortController),o=()=>{for(let r of i)r.abort()};t.signal?.aborted?o():t.signal?.addEventListener("abort",o,{once:!0});for(let r=0;r<s.length;r+=1){let l=i[r],d=n.kind==="v2"?s[r].v2:s[r].v1;l.signal.aborted||n.registerTool(d,{signal:l.signal})}return o};var _o=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),gt=e=>typeof e=="number"&&Number.isFinite(e),he=(e,t)=>{if(!_o(e)||!Array.isArray(e.layers))throw new Error(`${t}: timeline must be an object with a layers array`);return e},Te=(e,t)=>{if(!_o(e)||!Array.isArray(e.words))throw new Error(`${t}: transcript must be an object with a words array`);return e.words.forEach((n,s)=>{if(!_o(n)||typeof n.text!="string"||!gt(n.start)||!gt(n.end))throw new Error(`${t}: transcript.words[${s}] must have text, start and end`)}),e},ie=e=>{let t=e.meta&&typeof e.meta.duration=="number"?e.meta.duration:NaN;return Number.isFinite(t)&&t>=0?t:Xt(e)},Le=e=>{if(String(e.type||"")==="audio"){let n=Number.isFinite(Number(e.in))?Number(e.in):0;return e.out!=null&&Number.isFinite(Number(e.out))?Math.max(0,Number(e.out)-n):Number.isFinite(Number(e.duration))?Math.max(0,Number(e.duration)):0}return Number.isFinite(Number(e.duration))?Math.max(0,Number(e.duration)):e.out!=null?Math.max(0,Number(e.out)-(Number(e.in)||0)):0},Ue=e=>{let t=Number(e.speed);return Number.isFinite(t)&&t>0?t:1},bt=e=>e.layers,Ce=(e,t,n)=>{if(typeof t!="string"||t.length===0)throw new Error(`${n}: clipId must be a non-empty string`);let s=bt(e).find(i=>i.id===t);if(!s)throw new Error(`${n}: no clip with id "${t}"`);return s},qt=(e,t)=>{let n=t.replace(/-+$/,"")||"clip",s=2,i=`${n}-${s}`;for(;e.has(i);)s+=1,i=`${n}-${s}`;return e.add(i),i},gn=e=>new Set(bt(e).map(t=>String(t.id||""))),So=(e,t,n)=>[...(Array.isArray(e.keyframes)?e.keyframes:[]).filter(i=>i.prop!==t),{prop:t,channel:n}],zs=e=>e.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[^\p{L}\p{N}]+/gu,"");var He=(e,t,n)=>{if(!gt(t))throw new Error(`${e}: ${n} must be a finite number`);return t},Pe=(e,t,n)=>{let s=He(e,t,n);if(s<0)throw new Error(`${e}: ${n} must be zero or more`);return s},Fs=e=>{let t=e.filter(s=>gt(s.startMs)&&gt(s.endMs)&&s.endMs>s.startMs).map(s=>({startMs:s.startMs,endMs:s.endMs})).sort((s,i)=>s.startMs-i.startMs),n=[];for(let s of t){let i=n[n.length-1];i&&s.startMs<=i.endMs?i.endMs=Math.max(i.endMs,s.endMs):n.push(s)}return n};var ge=e=>structuredClone(e);var ju=(e,t,n)=>{let s=Ue(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i+n*s,e.out==null&&(t.out=Number(t.in)+Le(t)*s)):(e.type==="video"||e.in!=null||e.out!=null)&&(t.in=i+n*s)},Ou=(e,t,n)=>{let s=Ue(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i,t.out=i+n*s):e.out!=null&&(t.out=i+n*s)},Vh=(e,t,n,s,i)=>{let o=Number(e.start)||0,r=Le(e),l=o+r,d=o<t?o:o<n?t:o-s,m=l<=t?l:l<=n?t:l-s;if(m<=d)return[];let f=Array.isArray(e.pages)?e.pages:[],v=[];for(let $ of f){let S=[];for(let _ of $.words||[]){let w=o+_.start,u=o+_.end;if(u>t&&w<n)continue;let p=w>=n?w-s:w,h=u>=n?u-s:u;S.push({..._,start:p-d,end:h-d})}S.length&&v.push({...$,start:S[0].start,end:S[S.length-1].end,words:S})}if(!v.length)return[];let g=ge(e);return g.id=e.id||qt(i,"captions"),g.start=d,g.duration=m-d,g.pages=v,g.source&&(g.source={...g.source,windowMs:m-d}),[g]},qh=(e,t,n)=>{let s=n-t,i=structuredClone(e),o=gn(i),r=[];for(let l of bt(i)){let d=String(l.type||"");if(d==="group"){r.push(l);continue}let m=Number(l.start)||0,f=Le(l),v=m+f;if(v<=t){r.push(l);continue}if(m>=n){r.push({...l,start:m-s});continue}if(!(m>=t&&v<=n)){if(d==="captions"){r.push(...Vh(l,t,n,s,o));continue}if(m<t&&v>n){let g=t-m,$=v-n,S=ge(l),_=ge(l);_.duration=g,Ou(S,_,g);let w=ge(l);w.id=qt(o,String(l.id||"clip")),w.start=t,w.duration=$,ju(S,w,n-m),r.push(_,w);continue}if(m<t&&v<=n){let g=t-m;if(g<=0)continue;let $=ge(l);$.duration=g,Ou(l,$,g),r.push($);continue}if(m>=t&&m<n&&v>n){let g=v-n;if(g<=0)continue;let $=ge(l);$.start=t,$.duration=g,ju(l,$,n-m),r.push($);continue}r.push(l)}}return r},Ns=(e,t)=>{let n=he(e,"cutRange");if(!t||typeof t!="object")throw new Error("cutRange: range must have startMs and endMs");let s=Pe("cutRange",t.startMs,"startMs"),i=He("cutRange",t.endMs,"endMs");if(i<=s)throw new Error("cutRange: endMs must be greater than startMs");let o=ie(n);if(o<=0)throw new Error("cutRange: the timeline has no duration to cut");if(s>=o)throw new Error(`cutRange: startMs (${s}) must be before the timeline's end (${o})`);let r=Math.min(i,o),l=r-s;if(l<=0)throw new Error("cutRange: the range is empty inside the timeline");let d=structuredClone(n);d.layers=qh(d,s,r);let m=Math.max(0,o-l);return d.meta={...d.meta,duration:m},Array.isArray(d.markers)&&(d.markers=d.markers.filter(f=>!(f.ms>=s&&f.ms<r)).map(f=>f.ms>=r?{...f,ms:f.ms-l}:f)),{timeline:d,summary:{removedMs:l,before:o,after:m}}},Bh=(e,t,n)=>{let s=Number(t.start)||0;if(!gt(s))throw new Error("wordsToRanges: clip must have a numeric start");let i=Number(t.in)||0,o=Ue(t),r=[...new Set(n.filter(m=>Number.isInteger(m)&&m>=0&&m<e.words.length))].sort((m,f)=>m-f),l=[],d=-2;for(let m of r){let f=e.words[m],v=s+(f.start*1e3-i)/o,g=s+(f.end*1e3-i)/o;if(g<=0||(v=Math.round(Math.max(0,v)),g=Math.round(g),g<=v))continue;let $=l[l.length-1];$&&(m===d+1||v<=$.endMs)?$.endMs=Math.max($.endMs,g):l.push({startMs:v,endMs:g,index:m}),d=m}return l.map(({startMs:m,endMs:f})=>({startMs:m,endMs:f}))},Vs=(e,t,n)=>{let s=Te(e,"wordsToRanges");if(!t||typeof t!="object")throw new Error("wordsToRanges: clip must be an object with a start");if(!n||typeof n!="object")throw new Error("wordsToRanges: range must have from and to");let i=s.words.length;if(!Number.isInteger(n.from)||!Number.isInteger(n.to))throw new Error("wordsToRanges: from and to must be integer word indexes");if(n.from<0||n.to<0||n.from>=i||n.to>=i)throw new Error(`wordsToRanges: word indexes must be between 0 and ${Math.max(0,i-1)}`);if(n.from>n.to)throw new Error("wordsToRanges: from must not be after to");let o=t,r=[];for(let l=n.from;l<=n.to;l+=1)r.push(l);return Bh(s,o,r)},bn=(e,t)=>{let n=ie(e),s=Fs(t),i=e,o=0;for(let r=s.length-1;r>=0;r-=1){let l=Ns(i,s[r]);i=l.timeline,o+=l.summary.removedMs}return{timeline:i,summary:{removedMs:o,before:n,after:ie(i)}}},Mo=(e,t)=>{let n=he(e,"cutWords");if(!t||typeof t!="object")throw new Error("cutWords: options must include clipId, transcript, from and to");let s=Ce(n,t.clipId,"cutWords"),i=Te(t.transcript,"cutWords"),o=Vs(i,s,{from:t.from,to:t.to});if(!o.length)throw new Error("cutWords: no transcript words in that range fall inside the clip");let r=bn(n,o),l=i.words.slice(t.from,t.to+1).map(d=>d.text);return{timeline:r.timeline,summary:{...r.summary,words:l}}};var Uh=new Set(["um","uh","erm","hmm"]),Hh=new Set(["h\xE3","ahn","\xE9","n\xE9","tipo"]),Wh=e=>e.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,""),Kh=(e,t)=>{let n=e==null?"en":String(e).toLocaleLowerCase();if(n.startsWith("pt"))return"pt";if(n.startsWith("en"))return"en";throw new Error(`${t}: language "${String(e)}" is not supported (use "en" or "pt")`)},Yh=(e,t)=>t==="pt"?Hh.has(e):Uh.has(e),Du=(e,t={})=>{let n=Te(e,"findFillers");if(!t||typeof t!="object")throw new Error("findFillers: options must include language");let s=Kh(t.language,"findFillers"),i=[],o=n.words.map(r=>Wh(r.text));for(let r=0;r<o.length;r+=1){if(Yh(o[r],s)){i.push(r);continue}s==="en"&&o[r]==="you"&&o[r+1]==="know"&&(i.push(r,r+1),r+=1)}return i},To=(e,t)=>{let n=he(e,"removeFillers");if(!t||typeof t!="object")throw new Error("removeFillers: options must include clipId, transcript and language");let s=Ce(n,t.clipId,"removeFillers"),i=Te(t.transcript,"removeFillers"),o=Du(i,{language:t.language}),r=ie(n);if(!o.length)return{timeline:structuredClone(n),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let l=[],d=o[0],m=o[0],f=(S,_)=>{let w=Vs(i,s,{from:S,to:_});l.push(...w)};for(let S=1;S<o.length;S+=1){let _=o[S];if(_===m+1){m=_;continue}f(d,m),d=_,m=_}f(d,m);let v=Fs(l);if(!v.length)return{timeline:structuredClone(n),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let g=bn(n,v),$=o.map(S=>i.words[S].text);return{timeline:g.timeline,summary:{...g.summary,words:$,removed:$,indexes:o}}};var Lu=(e,t)=>{let n=Te(e,"findPauses");if(!t||typeof t!="object")throw new Error("findPauses: options must include longerThanMs");let s=Pe("findPauses",t.longerThanMs,"longerThanMs"),i=[];for(let o=0;o<n.words.length-1;o+=1){let r=n.words[o],l=n.words[o+1],d=Math.round(r.end*1e3),m=Math.round(l.start*1e3),f=m-d;f<=s||i.push({startMs:d,endMs:m,gapMs:f,beforeIndex:o,afterIndex:o+1,before:r.text,after:l.text,atMs:d})}return i},Co=(e,t)=>{let n=he(e,"tightenPauses");if(!t||typeof t!="object")throw new Error("tightenPauses: options must include clipId, transcript, longerThanMs and keepMs");let s=Ce(n,t.clipId,"tightenPauses"),i=Te(t.transcript,"tightenPauses"),o=Pe("tightenPauses",t.longerThanMs,"longerThanMs"),r=Pe("tightenPauses",t.keepMs,"keepMs");if(r>o)throw new Error("tightenPauses: keepMs must not be longer than longerThanMs");let l=ie(n),d=Number(s.start)||0,m=Number(s.in)||0,f=Ue(s),v=Lu(i,{longerThanMs:o}),g=[],$=[];for(let _ of v){let w=d+(_.startMs-m)/f,u=d+(_.endMs-m)/f;if(u<=0)continue;let p=Math.max(0,w),h=u-p;if(h<=o)continue;let y=Math.round(p+r/2),k=Math.round(u-r/2);if(k<=y)continue;let x=Math.round(p);g.push({startMs:y,endMs:k,at:x,beforeMs:Math.round(h),afterMs:r,beforeWord:_.before,afterWord:_.after}),$.push({at:x,beforeMs:Math.round(h),afterMs:r,before:_.before,after:_.after,beforeWord:_.before,afterWord:_.after,words:{before:_.before,after:_.after}})}if(!g.length)return{timeline:structuredClone(n),summary:{removedMs:0,before:l,after:l,pauses:[]}};let S=bn(n,g);return{timeline:S.timeline,summary:{...S.summary,pauses:$}}};var zu=e=>10**(e/20),Eo=(e,t)=>{let n=he(e,"duckUnderVoice");if(!t||typeof t!="object")throw new Error("duckUnderVoice: options must include musicClipId, voiceClipId, transcript and db");let s=Ce(n,t.musicClipId,"duckUnderVoice"),i=Ce(n,t.voiceClipId,"duckUnderVoice"),o=Te(t.transcript,"duckUnderVoice"),r=He("duckUnderVoice",t.db,"db"),l=Pe("duckUnderVoice",t.rampMs===void 0?150:t.rampMs,"rampMs"),d=ie(n),m=Number(i.start)||0,f=Number(i.in)||0,v=Ue(i),g=[];for(let b of o.words){let T=m+(b.start*1e3-f)/v,j=m+(b.end*1e3-f)/v;if(j<=0)continue;let M=Math.max(0,T);j>M&&g.push({startMs:M,endMs:j})}g.sort((b,T)=>b.startMs-T.startMs);let $=[];for(let b of g){let T=$[$.length-1];T&&b.startMs-T.endMs<400?T.endMs=Math.max(T.endMs,b.endMs):$.push({...b})}let S=Number(s.start)||0,_=Le(s),w=zu(-Math.abs(r)),u=1,p=new Map;_>0&&(p.set(0,u),p.set(Math.round(_),u));let h=[];for(let b of $){let T=Math.max(b.startMs,S),j=Math.min(b.endMs,S+_);if(j<=T)continue;let M=T-S,I=j-S;h.push({startMs:Math.round(M+S),endMs:Math.round(I+S)}),M<=0?p.set(0,w):(p.set(Math.round(Math.max(0,M-l)),u),p.set(Math.round(M),w)),I>=_?p.set(Math.round(_),w):(p.set(Math.round(I),w),p.set(Math.round(Math.min(_,I+l)),u))}let y=[...p.entries()].sort((b,T)=>b[0]-T[0]).map(([b,T])=>({t:b,value:T})),k=structuredClone(n),x=k.layers.findIndex(b=>b.id===s.id);if(x>=0){let b=ge(s);b.keyframes=So(b,"volume",y),k.layers=k.layers.map((T,j)=>j===x?b:T)}return{timeline:k,summary:{before:d,after:ie(k),spans:h,db:r,gain:w,keyframes:y.length}}},Ao=(e,t)=>{let n=he(e,"setVolume");if(!t||typeof t!="object")throw new Error("setVolume: options must include clipId and db");let s=Ce(n,t.clipId,"setVolume"),i=He("setVolume",t.db,"db"),o=zu(i),r=Le(s),l=r>0?[{t:0,value:o},{t:Math.round(r),value:o}]:[{t:0,value:o}],d=structuredClone(n),m=ge(s);m.keyframes=So(m,"volume",l),m.type==="audio"&&(m.gain=o),d.layers=d.layers.map(v=>v.id===s.id?m:v);let f=Number(s.gain??s.volume??1);return{timeline:d,summary:{clipId:String(s.id||t.clipId),db:i,gain:o,before:f,after:o}}};var Gh=(e,t,n)=>{let s=Number(e.start)||0,i=Le(e),o=t-s;if(o<=0||o>=i)return null;let r=Array.isArray(e.pages)?e.pages:[],l=[],d=[];for(let v of r){let g=[],$=[];for(let S of v.words||[])S.start<o&&g.push({...S,end:Math.min(S.end,o)}),S.end>o&&$.push({...S,start:Math.max(0,S.start-o),end:S.end-o});g.length&&l.push({...v,start:g[0].start,end:g[g.length-1].end,words:g}),$.length&&d.push({...v,start:$[0].start,end:$[$.length-1].end,words:$})}if(!l.length||!d.length)return null;let m=ge(e);m.duration=o,m.pages=l;let f=ge(e);return f.id=qt(n,String(e.id||"captions")),f.start=t,f.duration=i-o,f.pages=d,f.source&&(f.source={...f.source,inMs:(Number(f.source.inMs)||0)+o,windowMs:i-o}),[m,f]},Io=(e,t)=>{let n=he(e,"splitAt");if(!t||typeof t!="object")throw new Error("splitAt: options must include atMs");let s=Pe("splitAt",t.atMs,"atMs"),i=ie(n),o=structuredClone(n),r=gn(o),l=[];for(let d of bt(n)){let m=String(d.type||"");if(m==="group")continue;let f=Number(d.start)||0,v=Le(d);if(!(s>f&&s<f+v))continue;if(m==="captions"){let $=Gh(d,s,r);if(!$)continue;let[S,_]=$,w=String(d.id);o={...o,layers:o.layers.flatMap(u=>u.id===w?[S,_]:[u])},l.push({clipId:w,newClipId:String(_.id)});continue}let g=Ur(o,String(d.id),s);g.newId&&(o=g.timeline,r.add(g.newId),l.push({clipId:String(d.id),newClipId:g.newId}))}if(!l.length)throw new Error(`splitAt: no clip crosses ${s} ms`);return{timeline:o,summary:{atMs:s,before:i,after:ie(o),clips:l}}},Xh=(e,t,n,s,i)=>{let o=Ue(e),r=n-t;e.type==="audio"?(e.in=i+r*o,e.out=i+(s-t)*o):(e.type==="video"||e.in!=null||e.out!=null)&&((r!==0||e.in!=null)&&(e.in=i+r*o),e.out!=null&&(e.out=i+(s-t)*o))},Qh=(e,t,n)=>{let s=Array.isArray(e.pages)?e.pages:[],i=[];for(let r of s){let l=[];for(let d of r.words||[])d.end<=t||d.start>=t+n||l.push({...d,start:Math.max(0,d.start-t),end:Math.min(n,d.end-t)});l.length&&i.push({...r,start:l[0].start,end:l[l.length-1].end,words:l})}if(!i.length)return null;let o=ge(e);return o.pages=i,o.source&&(o.source={...o.source,windowMs:n}),o},Po=(e,t)=>{let n=he(e,"trimClip");if(!t||typeof t!="object")throw new Error("trimClip: options must include clipId and startMs or endMs");let s=Ce(n,t.clipId,"trimClip");if(t.startMs===void 0&&t.endMs===void 0)throw new Error("trimClip: give startMs, endMs, or both");let i=Number(s.start)||0,o=Le(s),r=i+o,l=t.startMs===void 0?i:He("trimClip",t.startMs,"startMs"),d=t.endMs===void 0?r:He("trimClip",t.endMs,"endMs");if(l<i||l>=r)throw new Error(`trimClip: startMs (${l}) must be within the clip (${i}..${r})`);if(d<=i||d>r)throw new Error(`trimClip: endMs (${d}) must be within the clip (${i}..${r})`);if(d<=l)throw new Error("trimClip: endMs must be greater than startMs");let m=d-l,f=ie(n),v=structuredClone(n),g=Number(s.in)||0,$=null;if(s.type==="captions"){let _=Qh(s,l-i,m);_&&(_.start=l,_.duration=m,$=_),v.layers=v.layers.filter(w=>w.id!==s.id||$!==null).map(w=>w.id===s.id&&$?$:w)}else{let _=ge(s);_.start=l,_.duration=m,Xh(_,i,l,d,g),$=_,v.layers=v.layers.map(w=>w.id===s.id?$:w)}let S=Xt(v);return v.meta={...v.meta,duration:S||f},{timeline:v,summary:{clipId:String(s.id),before:f,after:ie(v),startMs:l,endMs:d}}},Ro=(e,t)=>{let n=he(e,"moveClip");if(!t||typeof t!="object")throw new Error("moveClip: options must include clipId and toMs");let s=Ce(n,t.clipId,"moveClip"),i=Pe("moveClip",t.toMs,"toMs"),o;if(t.layerId!==void 0){if(typeof t.layerId!="string"||t.layerId.length===0)throw new Error("moveClip: layerId must be a non-empty string");let v=bt(n).find(g=>g.id===t.layerId);if(!v)throw new Error(`moveClip: no layer with id "${t.layerId}"`);if(v.type!=="group")throw new Error(`moveClip: layer "${t.layerId}" is not a group layer`);o=t.layerId}let r=ie(n),l=Number(s.start)||0,d=structuredClone(n),m=ge(s);m.start=i,o!==void 0&&(m.parentId=o),d.layers=d.layers.map(v=>v.id===s.id?m:v);let f=Xt(d);return d.meta={...d.meta,duration:Math.max(r,f)},{timeline:d,summary:{clipId:String(s.id),fromMs:l,toMs:i,layerId:o??null,before:r,after:ie(d)}}},jo=(e,t)=>{let n=he(e,"addText");if(!t||typeof t!="object")throw new Error("addText: options must include text, atMs and lengthMs");if(typeof t.text!="string"||t.text.trim().length===0)throw new Error("addText: text must be a non-empty string");let s=Pe("addText",t.atMs,"atMs"),i=He("addText",t.lengthMs,"lengthMs");if(i<=0)throw new Error("addText: lengthMs must be greater than zero");let o=ie(n),r=structuredClone(n),l=gn(r),d=qt(l,"text"),f={...ae.text.defaults(),id:d,start:s,duration:i,text:t.text};return r.layers=[...r.layers,f],r.meta={...r.meta,duration:Math.max(o,s+i)},{timeline:r,summary:{clipId:d,text:t.text,atMs:s,lengthMs:i,before:o,after:ie(r)}}},Oo=(e,t)=>{let n=he(e,"reframe");if(!t||typeof t!="object")throw new Error("reframe: options must include format");let s=String(t.format||""),i=ya.find(m=>m.hint===s&&m.kinds.includes("video"));if(!i||!["9:16","1:1","16:9"].includes(s))throw new Error(`reframe: unknown format "${s}" (use "9:16", "1:1" or "16:9")`);let o=Number(n.meta.width)||0,r=Number(n.meta.height)||0,l=ie(n),d=structuredClone(n);return d.meta={...d.meta,width:i.w,height:i.h},{timeline:d,summary:{format:s,width:i.w,height:i.h,from:{width:o,height:r},to:{width:i.w,height:i.h},before:l,after:ie(d)}}};var Fu=e=>/[.!?]["')\]]?$/.test(e.trim()),Jh=e=>{if(typeof e=="string")return e.split(/\s+/).map(zs).filter(Boolean);if(Array.isArray(e))return e.flatMap(t=>typeof t=="string"?t.split(/\s+/):[]).map(zs).filter(Boolean);throw new Error("findMoments: words must be a string or an array of strings")},Do=(e,t)=>{let n=Te(e,"findMoments"),s=Jh(t);if(!s.length)throw new Error("findMoments: words must not be empty");let i=n.words.map(r=>zs(r.text)),o=[];for(let r=0;r<=i.length-s.length;r+=1){let l=!0;for(let $=0;$<s.length;$+=1)if(i[r+$]!==s[$]){l=!1;break}if(!l)continue;let d=r+s.length-1,m=r;for(;m>0&&!Fu(n.words[m-1].text);)m-=1;let f=d;for(;f<n.words.length-1&&!Fu(n.words[f].text);)f+=1;let v=Math.round(n.words[r].start*1e3),g=Math.round(n.words[d].end*1e3);o.push({startMs:v,endMs:g,atMs:v,ms:v,startIndex:r,endIndex:d,text:n.words.slice(r,d+1).map($=>$.text).join(" "),sentence:n.words.slice(m,f+1).map($=>$.text).join(" ")}),r=d}return o};var Zh=null;var oe=e=>e!==null&&typeof e=="object"?e:{},Ee=(e,t)=>{let n=e[t];return typeof n=="string"?n:""},ee=(e,t)=>{let n=Ee(e,t).trim();if(n.length===0)throw new Error(`${t} is required`);return n},ze=(e,t)=>{let n=e[t];if(typeof n!="number"||!Number.isFinite(n))throw new Error(`${t} must be a number`);return n},qs=(e,t)=>{let n=e[t];if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw new Error(`${t} must be a number`);return n}},We=e=>Math.round(e*1e3),Nu=e=>{let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Vu=e=>{let t=e?.meta?.duration;return typeof t=="number"&&Number.isFinite(t)?t:0},eg=e=>(e?.layers??[]).map(t=>({id:t.id,type:t.type,start:t.start??0,duration:t.duration??0,...typeof t.text=="string"?{text:t.text}:{}})),tg=e=>({slug:e.slug,name:e.name,kind:e.kind||"video",updatedAt:e.updatedAt??null}),qu=(e,t)=>(e.layers??[]).find(n=>n&&n.id===t),Bu=(e,t={})=>{let n=t.history??zr,s=t.library??ha,i=t.projectFile??Vr,o=t.reverted??di,r=new Map,l=new Set,d=async w=>{let u=r.get(w);if(u!==void 0)return u;for(let p of await e.listProjects({kinds:["video"]})){let h=await e.renderStatus(p.slug);if(h.rendering===w||(h.renders??[]).some(y=>y.id===w))return p.slug}return null},m=async w=>{if(!l.has(w)){l.add(w);try{await n.loadHistory(i(w,"history.json"))}catch{}}},f=w=>i(w,"timeline.json"),v=w=>i(w,"history.json"),g=async w=>{let u=await e.readProject({slug:w});if(!u.timeline)throw new Error(`project "${w}" has no timeline`);return u.timeline},$=async w=>{let u=typeof w.src=="string"?w.src:"",p=u.length>0?s.libraryHashFromUri(u):null;if(!p)return{words:[]};let h=await s.readTranscript(p);return h&&Array.isArray(h.words)?{words:h.words.map(y=>({text:String(y.text),start:Number(y.start),end:Number(y.end)}))}:{words:[]}},S=async(w,u)=>{if(u.length>0){let p=qu(w,u);if(!p)throw new Error(`no clip with id "${u}"`);return{layer:p,transcript:await $(p)}}for(let p of w.layers??[]){if(!p||p.type!=="video"&&p.type!=="audio")continue;let h=await $(p);if(h.words.length>0)return{layer:p,transcript:h}}throw new Error("no clip with a transcript in this project")},_=async(w,u,p)=>{await m(w);let h=await g(w),y=Vu(h),k=await p(h),x=Vu(k.timeline),b=Zh,T=f(w);return await n.snapshot([T],u,()=>e.writeTimeline({slug:w,timeline:k.timeline}),{author:b!==null?"carlos":"tool",task:b,summary:k.summary}),await n.saveHistory(v(w)),o.emit({uri:T}),{changed:u,before:Nu(y),after:Nu(x),summary:k.summary}};return[{name:"list_projects",title:"List video projects",description:"List the person's video projects, newest first.",input:{},annotations:{readOnly:!0},execute:async()=>({projects:(await e.listProjects({kinds:["video"]})).map(tg)})},{name:"describe_project",title:"Describe a video project",description:"Read a video project's layers, duration and canvas size by its slug.",input:{slug:c.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=ee(oe(w),"slug");await m(u);let p=await e.readProject({slug:u}),h=p.timeline?.meta;return{slug:p.slug,name:p.project.name,kind:p.project.kind||"video",duration:h?.duration??0,size:{width:h?.width??0,height:h?.height??0},layers:eg(p.timeline)}}},{name:"make_project",title:"Make a video project",description:"Create a video project, blank or from a template, and answer its slug.",input:{name:c.string({required:!0}),template:c.string(),format:c.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=Ee(u,"template").trim(),h=Ee(u,"format").trim(),y=await e.createProject({name:Ee(u,"name").trim(),kind:"video",...p.length>0?{templateId:p}:{},...h.length>0?{format:h}:{}});return{slug:y.slug,kind:y.kind||"video",ok:y.ok!==!1}}},{name:"render",title:"Render a video",description:"Start rendering a video project in the app; it runs in the background and takes time. Answer its render id and poll render_status for completion.",input:{slug:c.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(oe(w),"slug");await m(u);let p=e.startProjectRender({slug:u});return r.set(p.id,u),{id:p.id,slug:u,started:p.started!==!1}}},{name:"render_status",title:"Render status",description:"Report whether a render has finished, and its entry once it has, by the id a render call answered.",input:{id:c.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=Ee(oe(w),"id").trim(),p=await d(u);if(p===null)return{id:u,slug:null,rendering:!1,render:null};await m(p);let h=await e.renderStatus(p);return{id:u,slug:p,rendering:h.rendering===u,render:(h.renders??[]).find(y=>y.id===u)??null}}},{name:"read_transcript",title:"Read a video's transcript",description:"Read the words of a clip's transcript, with their indexes and times in seconds.",input:{slug:c.string({required:!0}),clip:c.string()},annotations:{readOnly:!0},execute:async w=>{let u=oe(w),p=ee(u,"slug");await m(p);let h=await g(p),{layer:y,transcript:k}=await S(h,Ee(u,"clip").trim());return{slug:p,clip:y.id,words:k.words.map((x,b)=>({index:b,text:x.text,start:x.start,end:x.end}))}}},{name:"find_moments",title:"Find moments in a video",description:"Find where a word or phrase is said in the project's transcript, with each match's time and sentence.",input:{slug:c.string({required:!0}),words:c.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=u.words,y=Array.isArray(h)?h.filter(j=>typeof j=="string"):typeof h=="string"?h:"";if(Array.isArray(y)&&y.length===0||typeof y=="string"&&y.trim().length===0)throw new Error("words is required");await m(p);let k=await g(p),{layer:x,transcript:b}=await S(k,""),T=Do(b,y);return{slug:p,clip:x.id,moments:T.map(j=>({start:j.startMs/1e3,end:j.endMs/1e3,at:j.atMs/1e3,startIndex:j.startIndex,endIndex:j.endIndex,text:j.text,sentence:j.sentence}))}}},{name:"list_changes",title:"List a video's changes",description:"Read a project's history: each change, its id, label, who made it, its task, time and summary.",input:{slug:c.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=ee(oe(w),"slug");return await m(u),{slug:u,changes:n.steps().map(p=>({id:p.id,label:p.label,author:p.author,task:p.task,time:p.time,summary:p.summary}))}}},{name:"remove_fillers",title:"Remove filler words",description:"Cut the filler words (um, uh, tipo, n\xE9\u2026) from the clip's transcript and the same spans from the timeline.",input:{slug:c.string({required:!0}),language:c.string(),clip:c.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=Ee(u,"language").trim(),y=Ee(u,"clip").trim();return _(p,"remove_fillers",async k=>{let x=await S(k,y);return To(k,{clipId:String(x.layer.id),transcript:x.transcript,...h.length>0?{language:h}:{}})})}},{name:"tighten_pauses",title:"Tighten long pauses",description:"Shorten every pause longer than a length to a kept length, in seconds.",input:{slug:c.string({required:!0}),longer_than:c.number({required:!0}),keep:c.number({required:!0}),clip:c.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=We(ze(u,"longer_than")),y=We(ze(u,"keep")),k=Ee(u,"clip").trim();return _(p,"tighten_pauses",async x=>{let b=await S(x,k);return Co(x,{clipId:String(b.layer.id),transcript:b.transcript,longerThanMs:h,keepMs:y})})}},{name:"cut_words",title:"Cut words",description:"Cut the transcript words from one word index to another and their video; captions follow.",input:{slug:c.string({required:!0}),from:c.number({required:!0}),to:c.number({required:!0}),clip:c.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=ze(u,"from"),y=ze(u,"to");if(!Number.isInteger(h)||!Number.isInteger(y))throw new Error("from and to must be whole word indexes");let k=Ee(u,"clip").trim();return _(p,"cut_words",async x=>{let b=await S(x,k);return Mo(x,{clipId:String(b.layer.id),transcript:b.transcript,from:h,to:y})})}},{name:"cut_range",title:"Cut a span of time",description:"Cut a span of time from every layer and ripple what follows left.",input:{slug:c.string({required:!0}),start:c.number({required:!0}),end:c.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=We(ze(u,"start")),y=We(ze(u,"end"));return _(p,"cut_range",k=>Ns(k,{startMs:h,endMs:y}))}},{name:"duck_music",title:"Duck music under the voice",description:"Lower the music bed under the voice's words by decibels, ramping down before and up after each span.",input:{slug:c.string({required:!0}),db:c.number(),music:c.string(),clip:c.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=qs(u,"db")??12,y=Ee(u,"music").trim(),k=Ee(u,"clip").trim();return _(p,"duck_music",async x=>{let b=await S(x,k),T=String(b.layer.id),j;if(y.length>0){if(j=qu(x,y),!j)throw new Error(`no clip with id "${y}"`)}else if(j=(x.layers??[]).find(M=>M&&M.type==="audio"&&String(M.id)!==T),!j)throw new Error("no music layer in this project; give music");return Eo(x,{musicClipId:String(j.id),voiceClipId:T,transcript:b.transcript,db:h})})}},{name:"split_at",title:"Split at a time",description:"Split every clip crossing a time in two, keeping both halves on the same source frames.",input:{slug:c.string({required:!0}),time:c.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=We(ze(u,"time"));return _(p,"split_at",y=>Io(y,{atMs:h}))}},{name:"trim_clip",title:"Trim a clip",description:"Move a clip's start and/or end to new timeline times in seconds.",input:{slug:c.string({required:!0}),clip:c.string({required:!0}),start:c.number(),end:c.number()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=ee(u,"clip"),y=qs(u,"start"),k=qs(u,"end");if(y===void 0&&k===void 0)throw new Error("give start, end, or both");let x={clipId:h,...y!==void 0?{startMs:We(y)}:{},...k!==void 0?{endMs:We(k)}:{}};return _(p,"trim_clip",b=>Po(b,x))}},{name:"move_clip",title:"Move a clip",description:"Move a clip to a new start time in seconds.",input:{slug:c.string({required:!0}),clip:c.string({required:!0}),to:c.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=ee(u,"clip"),y=We(ze(u,"to"));return _(p,"move_clip",k=>Ro(k,{clipId:h,toMs:y}))}},{name:"set_volume",title:"Set a clip's volume",description:"Set a clip's volume in decibels.",input:{slug:c.string({required:!0}),clip:c.string({required:!0}),db:c.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=ee(u,"clip"),y=ze(u,"db");return _(p,"set_volume",k=>Ao(k,{clipId:h,db:y}))}},{name:"add_text",title:"Add a text layer",description:"Add a title or caption of its own at a time in seconds for a length in seconds.",input:{slug:c.string({required:!0}),text:c.string({required:!0}),at:c.number({required:!0}),length:c.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=ee(u,"text"),y=We(ze(u,"at")),k=We(ze(u,"length"));return _(p,"add_text",x=>jo(x,{text:h,atMs:y,lengthMs:k}))}},{name:"reframe",title:"Reframe the stage",description:"Change the video's format: 9:16, 1:1 or 16:9.",input:{slug:c.string({required:!0}),format:c.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=ee(u,"format");return _(p,"reframe",y=>Oo(y,{format:h}))}},{name:"undo",title:"Undo a video change",description:"Undo the project's last change and answer what was undone.",input:{slug:c.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(oe(w),"slug");await m(u);let p=n.steps(),h=await n.undo(),y=h?p[p.length-1]??null:null;return h&&(await n.saveHistory(v(u)),o.emit({uri:f(u)})),{slug:u,undone:y?y.label:null}}},{name:"redo",title:"Redo a video change",description:"Redo the last undone change of the project and answer what was redone.",input:{slug:c.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(oe(w),"slug");await m(u);let p=await n.redo(),h=p?n.steps():[],y=p?h[h.length-1]??null:null;return p&&(await n.saveHistory(v(u)),o.emit({uri:f(u)})),{slug:u,redone:y?y.label:null}}},{name:"undo_changes",title:"Undo several video changes",description:"Undo every change since a step id, or every change of Carlos's task, and answer how many were undone.",input:{slug:c.string({required:!0}),since:c.number(),task:c.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=oe(w),p=ee(u,"slug"),h=qs(u,"since"),y=Ee(u,"task").trim();if(h===void 0&&y.length===0)throw new Error("undo_changes: give since or task");if(h!==void 0&&y.length>0)throw new Error("undo_changes: give since or task, not both");await m(p);let k=h!==void 0?await n.undoSince(h):await n.undoTask(y);return k>0&&(await n.saveHistory(v(p)),o.emit({uri:f(p)})),{slug:p,undone:k}}},{name:"delete_project",title:"Delete a video project",description:"Delete a video project and its files. This asks the person first.",input:{slug:c.string({required:!0})},annotations:{readOnly:!1,consequential:!0},execute:async w=>{let u=ee(oe(w),"slug");return await m(u),await e.deleteProject(u),{slug:u,deleted:!0}}}]};var Uu=$r({name:"tools",connected(){this.$own(Ru(Bu(V)))}});var Hu={"/":{name:"video-projects",title:"Video",view:"video-projects-page"},"/project/:slug":{name:"video-project",title:"Video",view:"video-project-page"},"/templates":{name:"video-templates",title:"Video",view:"video-templates-page"}};var ng=()=>{let e=document.getElementById("video-dialogs");return e===null&&(e=document.createElement("div"),e.id="video-dialogs",document.body.append(e)),e},Wu=()=>{let e=ai.value,t=ng();if(e===null){t.replaceChildren();return}let n=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${n?"Confirm":"Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${n?"":'<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${n&&e.danger?"danger":"primary"}">${n?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let s=t.querySelector(".video-dialog-text");s!==null&&(s.textContent=e.text);let i=t.querySelector(".video-dialog-input");i!==null&&e.kind==="prompt"&&(i.value=e.value,i.placeholder=e.placeholder);let o=t.querySelector("lc-modal");o!==null&&(o.open=!0);let r=()=>{n?te.settle(!0):te.settle(i===null?e.value:i.value)},l=()=>te.settle(n?!1:null);t.querySelector(".video-dialog-cancel")?.addEventListener("click",l),t.querySelector(".video-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",l),i!==null&&i.addEventListener("keydown",d=>{d.key==="Enter"&&r()}),i?.focus()},Ku=!1,Yu=()=>{Ku||(Ku=!0,ai.subscribe(Wu),Wu())};Yu();var Lo=class extends re{render(){let t=kr.value,n=t?.name==="video-project",s=t?.name==="video-templates";return a`
      <main class="video-app ${n?"editing":"browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${()=>$n("/")}>Video</button>
          <span class="video-spacer"></span>
          ${n?a`<button class="video-link" @click=${()=>this._pick()}>Pick media</button>`:""}
          <button class="video-link ${s?"on":""}" @click=${()=>$n("/templates")}>Templates</button>
          <button class="video-link ${sg(t)?"on":""}" @click=${()=>$n("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
        <video-screen-recorder></video-screen-recorder>
      </main>
    `}async _pick(){let t=await ol();if(t.length===0){te.message("No media picked.",{kind:"info"});return}for(let n of t)await R.insertItem({id:`asset:${n.uri}`,kind:"asset",label:n.name,icon:"image",category:n.kind,asset:{uri:n.uri,kind:n.kind,ext:n.ext}})}};function sg(e){return e?.name==="video-projects"}re.register("app-root",Lo);var zo=class extends re.props({slug:c.string({defaultValue:""})}){render(){return a`<div class="video-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};re.register("video-project-page",zo);var Fo=class extends re{render(){return a`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`}};re.register("video-projects-page",Fo);var ig=[{value:"none",label:"No sound"},{value:"mic",label:"Microphone"},{value:"system",label:"System"}],og=e=>{let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},No=class extends re{render(){if(!X.open.value)return a``;let t=X.state.value,n=t?.state==="recording",s=X.unavailable.value,i=X.error.value,o=X.busy.value,r=t?.seconds??0;return a`
      <lc-modal size="md" ?open=${!0}
        .closeOnBackdropClick=${!n}
        .closeOnEscape=${!n}
        @modal-close=${()=>{n||Ci()}}>
        <div slot="header" class="video-recorder-title">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Record screen
        </div>

        <div class="video-recorder-body">
          ${s!==""?a`<p class="video-recorder-note">${s}</p>`:a`
              <lc-segmented size="sm" .options=${ig} .value=${X.audio.value} ?disabled=${n||o}
                @change=${l=>{X.audio.value=l.detail.value}}></lc-segmented>
              <p class="video-recorder-elapsed">${n?`Recording \xB7 ${og(r)}`:"Ready"}</p>
            `}
          ${i!==""?a`<p class="video-recorder-error">${i}</p>`:""}
        </div>

        <div slot="footer" class="video-recorder-actions">
          ${n?a`
              <lc-button class="video-recorder-stop" danger size="sm" ?disabled=${o}
                @click=${()=>il()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop
              </lc-button>
            `:a`
              <lc-button class="video-recorder-cancel" ghost size="sm" @click=${()=>Ci()}>Cancel</lc-button>
              <lc-button class="video-recorder-start" primary size="sm" ?disabled=${s!==""||o}
                @click=${()=>sl()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start
              </lc-button>
            `}
        </div>
      </lc-modal>
    `}};re.register("video-screen-recorder",No);var Vo=class extends re{render(){return a`<div class="video-page"><studio-templates-view></studio-templates-view></div>`}};re.register("video-templates-page",Vo);var rg={app:al,models:[],seeds:[],controllers:[{name:"studio-doc",controller:R},{name:"studio",controller:V},{name:"tools",controller:Uu}],routes:Hu,views:["app-root","dialogs","project-page","projects-page","screen-recorder","templates-page"]},Gu=rg;var ag=(e,t,n,s)=>import("./indexeddb-PI6QLI5X.js").then(async i=>{Mr("indexeddb")||_r("indexeddb",i.default);let o=Sr("indexeddb",{name:e,appStore:t,version:1,models:n,isDefaultAdapter:s});return await o.init(),o}),Bs=class extends Ar{name="indexeddb";open(t,n,s,i,o){return ag(s.length>0?s:o?t.name:t.name+":"+n,n,i,o)}};var qo="MODEL:GET",Bo="MODEL:QUERY",Uo="MODEL:COUNT",Ho="MODEL:EXISTS",Wo="MODEL:FACETS",Ko="MODEL:ADD",Yo="MODEL:ADD_MANY",Go="MODEL:EDIT",Xo="MODEL:REMOVE",Qo="MODEL:REMOVE_MANY";var lg="abcdefghijklmnopqrstuvwxyz0123456789",Xu=()=>{let e="";for(let t=0;t<15;t++)e+=lg[Math.floor(Math.random()*36)];return e},Qu=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},cg=Qu,Ju=Xu,Jo=(e={})=>{cg=e.request??Qu,Ju=e.makeId??Xu};var Zo=()=>Ju();var _e=e=>{let t={};for(let[n,s]of e)t[n]=s;return t},Us=(e,t)=>{let n=new Map;return Mn(e,(s,i)=>{i.relationship&&n.set(s,i)}),n.size===0?t:_e(Object.entries(t).flatMap(([s,i])=>{let o=n.get(s);return o===void 0?[[s,i]]:o.belongs?i===void 0?[[s,i]]:[[s,o.relationship==="belongs_many"&&Array.isArray(i)?i.map(nt):nt(i)]]:[]}))},dg=(e,t)=>{let n=[];return Mn(e,(s,i)=>{if(t[s]!==void 0||i.defaultValue===void 0||i.relationship&&!i.belongs)return;let o=i.defaultValue;n.push([s,typeof o=="function"?o():o&&typeof o=="object"?structuredClone(o):o])}),n.length===0?t:_e([...Object.entries(t),...n])},Zu=(e,t)=>{let n=new Set;return Mn(e,(s,i)=>{i.immutable&&s!=="id"&&n.add(s)}),n.size===0?t:_e(Object.entries(t).filter(([s])=>!n.has(s)))},ug=e=>(e?Sn(e,"id"):void 0)?.$type==="number",ep=(e,t,n=null)=>t.id!==void 0&&t.id!==null?t:n!==null?_e([...Object.entries(t),["id",n()]]):ug(e)?t:_e([...Object.entries(t),["id",Zo()]]),tp=(e,t,n)=>{let s=t in e?e[t]:void 0,i=dg(s,Us(s,n)),{valid:o,errors:r}=Cn(e,t,i,{operation:"add"});if(!o)throw new Tn(t,r);return i},np=(e,t,n,s,i)=>{let o=t in e?e[t]:void 0,r=Us(o,_e([...Object.entries(n),...Object.entries(s),["id",i]])),{valid:l,errors:d}=Cn(e,t,r,{operation:"edit"});if(!l)throw new Tn(t,d);return r};var sp=null;var pg=e=>typeof e=="string"&&e.startsWith("data:"),mg=e=>{let[t="",n=""]=e.split(","),s=t.match(/:(.*?);/)?.[1]||"application/octet-stream",i=atob(n),o=new Uint8Array(i.length);for(let r=0;r<i.length;r++)o[r]=i.charCodeAt(r);return new Blob([o],{type:s})},ip=async(e,t,n)=>{let s=pg(t)?mg(t):t;return s instanceof Blob?(await e.upload(s,n)).url:t},fg=(e,t,n)=>new Promise((s,i)=>{let o=[...t],r=t.length;r===0&&s(o),t.forEach((l,d)=>{ip(e,l,n).then(m=>{o[d]=m,r-=1,r===0&&s(o)},i)})}),er=async(e,t,n)=>{if(!sp||!e)return n;let s=sp,i=[];for(let o of Object.keys(e)){if(o.startsWith("$"))continue;let r=Sn(e,o).fieldType,l=n[o];r==="file"?i.push([o,await ip(s,l,{field:o,model:t})]):r==="files"&&Array.isArray(l)&&i.push([o,await fg(s,l,{field:o,model:t})])}return _e([...Object.entries(n),...i])};async function tr(e,t,n,s,i){if(i.length===0)return s;let o=qe(t,n);if(!o)return tt.emit({type:"model_not_found",model:n}),s;let r=[];for(let l of i){let d=ii(o,l);if(!d){tt.emit({type:"relationship_not_found",model:n,relationship:l});continue}if(!d.relationship){tt.emit({type:"not_a_relationship",model:n,field:l});continue}try{r.push([l,await gg(e,t,n,s,l,d)])}catch(m){_n.emit({type:"relationship_load_failed",model:n,relationship:l,error:m}),r.push([l,d.many?[]:null])}}return _e([...Object.entries(s),...r])}async function op(e,t,n,s,i){if(!i||i.length===0||!s||s.length===0)return s;let o=qe(t,n);if(!o)return s;let r=[],l=[];for(let m of i){let f=ii(o,m);f?.polymorphic&&f?.relationship==="belongs"?r.push(m):l.push(m)}let d=s.map(m=>_e(Object.entries(m)));if(l.length>0){let m=[];for(let f of d)m.push(tr(e,t,n,f,l));d=await Promise.all(m)}for(let m of r){let f=`${m}Type`,v=[];for(let $=0;$<d.length;$++)v.push(null);let g=new Map;for(let $=0;$<d.length;$++){let S=d[$],_=S[f],w=nt(S[m]);if(!_||!w||!qe(t,_))continue;let u=g.get(_);u===void 0&&(u=new Map,g.set(_,u));let p=String(w),h=u.get(p);h===void 0?u.set(p,[$]):h.push($)}await Promise.all([...g.entries()].map(async([$,S])=>{let _=await e.getAll($,{where:{id:{in:[...S.keys()]}}});for(let w of _)for(let u of S.get(String(w.id))??[])v[u]=w})),d=d.map(($,S)=>{let _=[m,v[S]];return _e([...Object.entries($),_])})}return d}async function gg(e,t,n,s,i,o){let{relationship:r,targetModel:l,many:d,polymorphic:m}=o;if(r==="belongs"&&m){let g=nt(s[i]);if(!g)return null;let $=`${i}Type`,S=s[$];return S?qe(t,S)?e.get(S,g):(tt.emit({type:"polymorphic_model_not_found",model:n,field:i,targetModel:S}),null):(tt.emit({type:"polymorphic_type_missing",model:n,field:i,typeField:$}),null)}let f=l;if(r==="belongs"){let g=nt(s[i]);return g?e.get(f,g):null}if(r==="belongs_many"){let g=s[i];return!Array.isArray(g)||g.length===0?[]:e.getAll(f,{where:{id:{in:g.map(nt)}}})}return r==="many"?e.getAll(f,{where:oi(n,s,o)}):r==="one"?(await e.getAll(f,{where:oi(n,s,o),limit:1}))[0]??null:(tt.emit({type:"unknown_relationship_type",relationship:o.relationship}),d?[]:null)}var Hs=e=>e===void 0?{}:e,Ws=e=>e,rp=e=>({[qo]:async({model:t,id:n,opts:s})=>{let i=Hs(s);return await e().get(t,n??i.where??null,i)},[Bo]:async({model:t,opts:n})=>await e().query(t,Hs(n)),[Uo]:async({model:t,opts:n})=>await e().count(t,Hs(n)),[Ho]:async({model:t,where:n})=>await e().exists(t,n),[Wo]:async({model:t,fields:n,opts:s})=>await e().facets(t,n,Hs(s)),[Ko]:async({model:t,row:n,opts:s})=>await e().add(t,n,Ws(s)),[Yo]:async({model:t,rows:n,opts:s})=>await e().addMany(t,n,Ws(s)),[Go]:async({model:t,id:n,patch:s,opts:i})=>await e().edit(t,n,s,Ws(i)),[Xo]:async({model:t,id:n,opts:s})=>await e().remove(t,n,Ws(s)),[Qo]:async({model:t,where:n})=>await e().removeAll(t,n)}),nr=e=>{let t=rp(()=>e);return(n,s,i={})=>t[n]({model:s,...i})};var bg=e=>typeof e=="string"||typeof e=="number",ap=e=>Object.fromEntries(Object.entries(e)),sr=(e,t,n,s)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(n,s)},lp=(e,t)=>{let n=e instanceof Error?e:new Error(String(e));return Reflect.set(n,"index",t),n},cp=(e,t)=>Object.fromEntries(Object.entries(e).filter(([n])=>n!==t)),Ks=e=>e===void 0?{}:e,Ys=e=>e===void 0?{}:e,yg=(...e)=>_e(e.flatMap(t=>Object.entries(t)));function dp({models:e,databases:t={},defaultAdapter:n="indexeddb",changed:s=i=>kn.emit(i)}){let i=s??(()=>{}),o=new Map,r=new Map,l=()=>{r.clear();for(let[h,y]of Object.entries(e)){if(h.startsWith("$"))continue;let k=y.$extension?`ext:${y.$extension}`:y.$store||n,x=qe(t,k);x||console.warn(`[store] no "${k}" database for model "${h}"; using "${n}"`),o.set(h,x?k:n)}},d=h=>{let y=o.get(h),k=y?qe(t,y):void 0;if(!k)throw new Error(`Model "${h}" is not mapped to any database. Registered models: ${[...o.keys()].join(", ")}`);return k},m=h=>{let y=v(h)?.$shadow;return y?qe(t,y)??null:null},f=h=>{let y=r.get(h);if(y)return y;let k=v(h),x=d(h);for(let b of Tr(k))x=b(x,{model:h,schema:k,store:p,shadow:m(h),changed:i});return r.set(h,x),x},v=h=>qe(e,h),g=(h,y)=>v(h)?.$hooks?.[y],$=(h,y,k)=>{i({model:h,action:y,row:k})},S=(h,y,k={})=>({model:h,store:p,operation:y,...k}),_=async(h,y,k,x)=>{let b=g(h,y);if(!b)return k;let T=await sr(y,b,k,x);return T??k},w=async(h,y,k,x)=>{let b=g(h,y);b&&await sr(y,b,k,x)},u=async(h,y,k)=>{let x=v(h),b=await _(h,"beforeAdd",ap(y),S(h,"add",{importing:!!k.importing})),T=f(h),j=T.nextId,M=ep(x,b,typeof j=="function"?()=>j.call(T,h,b):null);return er(x,h,tp(e,h,M))},p={models:e,databases:t,defaultAdapter:n,adapterFor:f,baseAdapterFor:d,shadowFor:m,addDatabase(h,y){t[h]=y,l()},addModels(h){for(let y of Object.keys(h))y in e||(e[y]=h[y]);l()},supportsOperator(h,y){let k=f(h),x=k.supportsOperator;return typeof x=="function"?x.call(k,y):!1},async get(h,y,k){let x=k===void 0?{}:k,b=f(h),T=null,j=x.locale?{locale:x.locale}:{};if(bg(y))T=await b.get(h,y,j);else if(y&&typeof y=="object"){let I={where:y,order:x.order,limit:1,total:!1};x.locale&&(I.locale=x.locale);let{rows:O}=await b.query(h,I),N=O[0]??null;T=N;let q=v(h)?.$heavy??[];N&&q.some(H=>!(H in N))&&(T=await b.get(h,N.id,j)??N)}if(!T)return null;let M=x.includes??[];return M.length&&(T=await tr(p,e,h,T,M)),x.fields?.length?Er([T],[...x.fields,...M])[0]:T},async query(h,y){let k=Ks(y);Cr(k);let{includes:x}=k,b=cp(k,"includes"),{rows:T,total:j}=await f(h).query(h,b);return{rows:x?.length?await op(p,e,h,T,x):T,total:j}},async getAll(h,y){let k=ap(Ks(y));return k.total=!1,(await p.query(h,k)).rows},async count(h,y){let k=Ks(y);return k.locale===void 0?f(h).count(h,k.where):f(h).count(h,k.where,{locale:k.locale})},async exists(h,y){let k=f(h),x=k.exists;return typeof x=="function"?x.call(k,h,y):await k.count(h,y)>0},async facets(h,y,k){let x=f(h),b=x.facets;return typeof b=="function"?b.call(x,h,y,Ks(k)):{}},async add(h,y,k){let x=Ys(k),b=await u(h,y,x),T=await f(h).insert(h,b,x);return $(h,"add",T),await w(h,"afterAdd",T,S(h,"add",{importing:!!x.importing})),T},async addMany(h,y,k){let x=Ys(k),b=f(h),T=[];for(let[O,N]of y.entries())try{T.push(await u(h,N,x))}catch(q){throw lp(q,O)}let j=[],M=b.insertMany;if(typeof M=="function")j=await M.call(b,h,T,x);else for(let[O,N]of T.entries())try{j.push(await b.insert(h,N,x))}catch(q){throw lp(q,O)}let I=S(h,"add",{importing:!!x.importing});for(let O of j)$(h,"add",O);for(let O of j)await w(h,"afterAdd",O,I);return j},async edit(h,y,k,x){let b=Ys(x),T=v(h),j=f(h),M=S(h,"edit",{id:y}),I=await _(h,"beforeEdit",yg(Us(T,Zu(T,k)),{id:y}),M),O=await j.get(h,y);if(!O)throw new Error(`Record ${y} not found in model "${h}"`);let N=await er(T,h,np(e,h,O,I,y)),q=cp(I,"id"),H;b.importing!==void 0?H=b.direct!==void 0?{importing:b.importing,direct:b.direct,patch:q}:{importing:b.importing,patch:q}:H=b.direct!==void 0?{direct:b.direct,patch:q}:{patch:q};let W=await j.update(h,N,H);return $(h,"edit",W),await w(h,"afterEdit",W,M),W},async remove(h,y,k){let x=Ys(k),b=f(h),T=S(h,"remove",{id:y}),j=g(h,"beforeRemove"),M=j||g(h,"afterRemove")?await b.get(h,y):null;return j&&await sr("beforeRemove",j,M,T)===!1?!1:(await b.delete(h,y,x),$(h,"remove",M??{id:y}),await w(h,"afterRemove",M,T),!0)},async removeAll(h,y){let k=await p.getAll(h,{where:y,fields:["id"]}),x=0;for(let b of k)await p.remove(h,b.id)&&(x+=1);return x},async truncate(h){let y=f(h),k=y.truncate;typeof k=="function"&&await k.call(y,h)},async runAfterAdd(h,y){await w(h,"afterAdd",y,S(h,"add"))},async exportData(){let h={};for(let y of o.keys())h[y]=(await d(y).query(y,{})).rows;return h},async importData(h){for(let[y,k]of Object.entries(h)){if(!o.has(y)){console.warn(`[store] import skips "${y}": no such model`);continue}Array.isArray(k)&&k.length&&await p.addMany(y,k,{importing:!0})}},async close(){for(let h of Object.values(t))await h.close()}};return l(),p}var up=async(e,t,n=!1)=>{let s=Ir(e),i={};for(let r of Pr(e,t,n))i[r.store]=await r.type.open(e.app,r.store,r.at,s,r.store==="main");let o=dp({models:s,databases:i,defaultAdapter:"main"});return Jo({request:nr(o)}),o};var Gs=class{open(t,n,s){return up(t,n,s)}};var pp=(e,t)=>{let n=[],s=0,i=0;for(let o=0;o<e.length;o++){let r=e[o];r==="["||r==="("?s++:r==="]"||r===")"?s--:r===t&&s===0&&(n.push(e.slice(i,o)),i=o+1)}return n.push(e.slice(i)),n},ir=e=>{if(typeof e!="string"||!e)return null;let t=pp(e,":"),n=[];for(let f of t){let v=n[n.length-1];v!==void 0&&v.includes("[")&&!vg(v)?n[n.length-1]=`${v}:${f}`:n.push(f)}let s=n.pop(),i=n;if(s===void 0||s==="")return null;let o=!1;s.startsWith("!")?(o=!0,s=s.slice(1)):s.endsWith("!")&&(o=!0,s=s.slice(0,-1));let r=!1;s.startsWith("-")&&s.length>1&&!s.startsWith("-[")&&(r=!0,s=s.slice(1));let l=s,d=null,m=pp(s,"/");if(m.length>1){let f=m[m.length-1];(/^\d+(?:\.\d+)?$/.test(f)||/^\[.*\]$/.test(f))&&(d=f.startsWith("[")?f.slice(1,-1):f,l=m.slice(0,-1).join("/"))}return{raw:e,variants:i,important:o,negative:r,base:s,stem:l,modifier:d}},vg=e=>{let t=0;for(let n of e)n==="["?t++:n==="]"&&t--;return t<=0},Bt=e=>{let t="",n=0;for(let s=0;s<e.length;s++){let i=e[s];e.slice(s,s+4).toLowerCase()==="url("&&n++,n>0&&i===")"&&n--,i==="\\"&&e[s+1]==="_"?(t+="_",s++):i==="_"&&n===0?t+=" ":t+=i}return wg(t)},wg=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,Q=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let n=/^([a-z-]+):(.+)$/.exec(t);return n&&!n[1].startsWith("--")&&xg.has(n[1])?{type:n[1],value:Bt(n[2])}:{type:null,value:Bt(t)}},xg=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var hp=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,$g=new Set(["transparent","currentColor","inherit"]),kg=e=>hp.test(e)||$g.has(e),_g=e=>hp.test(e),Ut=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Sg=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Mg=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let n=Number(t[1])/Number(t[2])*100;return`${Number(n.toFixed(6))}%`};function Je(e,t={},n={}){let{keywords:s={},fractions:i=!0,arbitraryTypes:o=["length","size","percentage"]}=n;if(s[e]!==void 0)return s[e];if(t[e]!==void 0)return t[e];let r=Sg(e);if(r!==null)return r;if(i){let d=Mg(e);if(d!==null)return d}let l=Q(e);return l&&(l.type===null||o.includes(l.type))?l.type===null&&_g(l.value)&&!l.value.startsWith("var(")?null:l.value:null}var yn=(e,t,n)=>{let s=t===void 0?{}:t;if(s[e]!==void 0)return s[e];let i=Q(e);return i?n!==null?n(i.value,i.type):i.value:null},mp=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},fp=(e,t)=>{if(e[t]!==void 0)return mp(e[t]);let n=t.split("-");for(let s=n.length-1;s>0;s--){let i=n.slice(0,s).join("-"),o=n.slice(s).join("-"),r=e[i];if(r&&typeof r=="object"&&r[o]!==void 0)return mp(r[o])}return null},or=(e,t)=>{if(t==null)return e;let n=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${n}, transparent)`},Xs=(e,t,n,s={})=>{let i=fp(s,e),o=i!==null?i:fp(n,e);if(o!==null)return or(o,t);let r=Q(e);return r&&(r.type==="color"||r.type===null&&kg(r.value))?or(r.value,t):null},Ht=(e,t={})=>{let n=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let i=Number(e);if(i<=n*2)return String(i/100)}let s=Q(e);return s&&(s.type===null||s.type==="number"||s.type==="percentage")?s.value:null};function Re(e,t={}){let n=t.keywords===void 0?{}:t.keywords;if(n[e]!==void 0)return n[e];if(/^\d+$/.test(e))return e;let s=Q(e);return s&&(s.type===null||s.type==="number")?s.value:null}var Ke=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Tg={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},Cg=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),Qs=e=>Array.isArray(e)?e.join(","):e,yt=(e,t)=>{let n=Qs(t);return e.map(s=>`${s}:${n}`)},vt=" > :not([hidden]) ~ :not([hidden])",Eg={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},Ag={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},rr=class{constructor(t,n){this.prefix=t,this.fn=n,this.order=0}},E=(e,t)=>new rr(e,t),gp=e=>{let t=(u,p)=>h=>{if(h.negative&&!p.negative)return null;let y=Je(h.restBase,e.spacing,p);return y===null?null:yt(u,h.negative?Ke(y):y)},n=(u,p)=>h=>{if(h.negative)return null;let y=Xs(h.restStem,h.modifier,e.colors,p);return y===null?null:yt(u,y)},s=(u,p,h,y)=>k=>{if(k.negative&&!h.negative)return null;let x=k.restBase===""?"DEFAULT":k.restBase,b=yn(x,p,y);return b===null?null:k.negative?typeof b=="string"?yt(u,Ke(b)):null:yt(u,b)},i=(u,p,h)=>[E(u,t([p],h)),E(`${u}x`,t([`${p}-left`,`${p}-right`],h)),E(`${u}y`,t([`${p}-top`,`${p}-bottom`],h)),E(`${u}t`,t([`${p}-top`],h)),E(`${u}r`,t([`${p}-right`],h)),E(`${u}b`,t([`${p}-bottom`],h)),E(`${u}l`,t([`${p}-left`],h))],o=u=>p=>{if(p.negative)return null;if(p.restBase==="")return yt(u,"1px");if(/^\d+(?:\.\d+)?$/.test(p.restBase))return yt(u,`${p.restBase}px`);let h=Q(p.restBase);return h&&(h.type==="length"||h.type==="line-width"||h.type===null&&Ut(h.value))?yt(u,h.value):null},r=(u,p,h)=>y=>{if(y.negative)return null;let k=h?Ht(y.restBase):Re(y.restBase);return k===null?null:[`${u}:${p}(${k})`]},l=(u,p)=>h=>{let y=null;if(/^\d+(?:\.\d+)?$/.test(h.restBase))y=`${h.restBase}deg`;else{let k=Q(h.restBase);k&&(k.type===null||k.type==="angle")&&(y=k.value)}return y===null?null:(h.negative&&(y=Ke(y)),p?[`${u}:${p}(${y})`]:[`${u}:${y}`])},d=u=>{let p=e.fontSize[u.restStem];if(p!==void 0){let y=Array.isArray(p)?p[0]:p,k=Array.isArray(p)?p[1]??null:null,b=(u.modifier!==null?Je(u.modifier,e.spacing):null)??k;return b?[`font-size:${y}`,`line-height:${b}`]:[`font-size:${y}`]}let h=Q(u.restBase);return h&&(h.type==="length"||h.type==="absolute-size"||h.type==="relative-size"||h.type===null&&Ut(h.value))?[`font-size:${h.value}`]:null},m=u=>p=>{if(p.negative)return null;let h=Xs(p.restStem,p.modifier,e.colors);return h===null?null:u==="from"?[`--tw-gradient-from:${h}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:u==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${h}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${h}`]},f=[E("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("z",u=>{let p=Re(u.restBase,{keywords:{auto:"auto",...e.zIndex}});return p===null?null:[`z-index:${u.negative?Ke(p):p}`]}),E("order",u=>{let p=Re(u.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return p===null?null:[`order:${u.negative?Ke(p):p}`]}),E("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),E("flex",u=>{let p=Q(u.restBase);return p?[`flex:${p.value}`]:null}),E("grow",u=>{let p=Re(u.restBase);return p===null?null:[`flex-grow:${p}`]}),E("shrink",u=>{let p=Re(u.restBase);return p===null?null:[`flex-shrink:${p}`]}),E("grid-cols",u=>{if(u.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-columns:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-columns:${p.value}`]:null}),E("grid-rows",u=>{if(u.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-rows:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-rows:${p.value}`]:null}),E("col-span",u=>u.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-column:span ${u.restBase} / span ${u.restBase}`]:null),E("col-start",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-start:${p}`]}),E("col-end",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-end:${p}`]}),E("col",u=>{if(u.restBase==="auto")return["grid-column:auto"];let p=Q(u.restBase);return p?[`grid-column:${p.value}`]:null}),E("row-span",u=>u.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-row:span ${u.restBase} / span ${u.restBase}`]:null),E("row-start",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-start:${p}`]}),E("row-end",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-end:${p}`]}),E("row",u=>{if(u.restBase==="auto")return["grid-row:auto"];let p=Q(u.restBase);return p?[`grid-row:${p.value}`]:null}),E("gap",t(["gap"],{})),E("gap-x",t(["column-gap"],{})),E("gap-y",t(["row-gap"],{})),E("space-x",u=>{let p=Je(u.restBase,e.spacing);return p===null?null:{decls:[`margin-left:${u.negative?Ke(p):p}`],childSelector:vt,keyframes:null}}),E("space-y",u=>{let p=Je(u.restBase,e.spacing);return p===null?null:{decls:[`margin-top:${u.negative?Ke(p):p}`],childSelector:vt,keyframes:null}}),E("divide-x",u=>u.restBase===""?{decls:["border-left-width:1px"],childSelector:vt,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-left-width:${u.restBase}px`],childSelector:vt,keyframes:null}:null),E("divide-y",u=>u.restBase===""?{decls:["border-top-width:1px"],childSelector:vt,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-top-width:${u.restBase}px`],childSelector:vt,keyframes:null}:null),E("divide",u=>{let p=Xs(u.restStem,u.modifier,e.colors,e.borderColor);return p===null?null:{decls:[`border-color:${p}`],childSelector:vt,keyframes:null}}),E("columns",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`columns:${p}`]})],v=[];for(let u of f)v.push(u);for(let u of i("p","padding",{}))v.push(u);for(let u of i("m","margin",{negative:!0,keywords:{auto:"auto"}}))v.push(u);let g=[E("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),E("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("max-w",u=>{if(u.negative)return null;let p=/^screen-(.+)$/.exec(u.restBase);if(p&&e.screens[p[1]])return[`max-width:${e.screens[p[1]]}`];let h=e.maxWidth[u.restBase];if(h!==void 0)return[`max-width:${h}`];let y=Je(u.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return y===null?null:[`max-width:${y}`]}),E("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("text",d),E("text",n(["color"],e.textColor)),E("font",s(["font-weight"],e.fontWeight,{},(u,p)=>p==="number"||p===null&&/^\d+$/.test(u)?u:null)),E("font",s(["font-family"],e.fontFamily,{},(u,p)=>p==="family-name"||p==="generic-name"||p===null?u:null)),E("leading",u=>{let p=e.lineHeight[u.restBase];if(p!==void 0)return[`line-height:${p}`];let h=Je(u.restBase,e.spacing,{fractions:!1});return h===null?null:[`line-height:${h}`]}),E("tracking",s(["letter-spacing"],e.letterSpacing,{negative:!0},null)),E("line-clamp",u=>{let p=Re(u.restBase);return p===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${p}`]}),E("indent",t(["text-indent"],{negative:!0})),E("decoration",n(["text-decoration-color"],{})),E("decoration",u=>{if(u.restBase==="auto")return["text-decoration-thickness:auto"];if(u.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(u.restBase))return[`text-decoration-thickness:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Ut(p.value))?[`text-decoration-thickness:${p.value}`]:null}),E("underline-offset",u=>{if(/^\d+$/.test(u.restBase))return[`text-underline-offset:${u.restBase}px`];let p=Q(u.restBase);return p?[`text-underline-offset:${p.value}`]:null}),E("bg",n(["background-color"],e.backgroundColor)),E("bg",u=>{let p=Q(u.restBase);return p?p.type==="url"||p.type==="image"||/^url\(/.test(p.value)?[`background-image:${p.value}`]:p.type==="length"||p.type==="size"?[`background-size:${p.value}`]:p.type==="position"?[`background-position:${p.value}`]:null:null}),E("from",m("from")),E("via",m("via")),E("to",m("to")),E("border",o(["border-width"])),E("border",n(["border-color"],e.borderColor)),E("border-x",o(["border-left-width","border-right-width"])),E("border-x",n(["border-left-color","border-right-color"],e.borderColor)),E("border-y",o(["border-top-width","border-bottom-width"])),E("border-y",n(["border-top-color","border-bottom-color"],e.borderColor)),E("border-t",o(["border-top-width"])),E("border-t",n(["border-top-color"],e.borderColor)),E("border-r",o(["border-right-width"])),E("border-r",n(["border-right-color"],e.borderColor)),E("border-b",o(["border-bottom-width"])),E("border-b",n(["border-bottom-color"],e.borderColor)),E("border-l",o(["border-left-width"])),E("border-l",n(["border-left-color"],e.borderColor)),E("border-spacing",t(["border-spacing"],{})),E("rounded",s(["border-radius"],e.borderRadius,{},null)),E("rounded-t",s(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),E("rounded-r",s(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-b",s(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-l",s(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-tl",s(["border-top-left-radius"],e.borderRadius,{},null)),E("rounded-tr",s(["border-top-right-radius"],e.borderRadius,{},null)),E("rounded-br",s(["border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-bl",s(["border-bottom-left-radius"],e.borderRadius,{},null)),E("outline",u=>{if(/^\d+$/.test(u.restBase))return[`outline-width:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Ut(p.value))?[`outline-width:${p.value}`]:null}),E("outline",n(["outline-color"],{})),E("outline-offset",u=>{let p=null;if(/^\d+$/.test(u.restBase))p=`${u.restBase}px`;else{let h=Q(u.restBase);h&&(p=h.value)}return p===null?null:[`outline-offset:${u.negative?Ke(p):p}`]}),E("shadow",s(["box-shadow"],e.boxShadow,{},(u,p)=>p===null||p==="shadow"?u:null)),E("ring",u=>{let p=null;return u.restBase===""?p="3px":/^\d+$/.test(u.restBase)&&(p=`${u.restBase}px`),p===null?null:[`box-shadow:0 0 0 ${p} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),E("ring",n(["--tw-ring-color"],{})),E("opacity",u=>{let p=Ht(u.restBase);return p===null?null:[`opacity:${p}`]}),E("blur",u=>{let p=yn(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`filter:blur(${Qs(p)})`]}),E("brightness",r("filter","brightness",!0)),E("contrast",r("filter","contrast",!0)),E("saturate",r("filter","saturate",!0)),E("hue-rotate",l("filter","hue-rotate")),E("drop-shadow",u=>{let p=yn(u.restBase===""?"DEFAULT":u.restBase,e.dropShadow,null);return p===null?null:[`filter:drop-shadow(${Qs(p)})`]}),E("backdrop-blur",u=>{let p=yn(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`backdrop-filter:blur(${Qs(p)})`]}),E("backdrop-brightness",r("backdrop-filter","brightness",!0)),E("backdrop-contrast",r("backdrop-filter","contrast",!0)),E("backdrop-saturate",r("backdrop-filter","saturate",!0)),E("backdrop-opacity",r("backdrop-filter","opacity",!0)),E("transition",u=>{let p=Ag[u.restBase===""?"DEFAULT":u.restBase];if(p===void 0){let h=Q(u.restBase);return h?[`transition-property:${h.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${p}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),E("duration",u=>{if(/^\d+$/.test(u.restBase))return[`transition-duration:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-duration:${p.value}`]:null}),E("delay",u=>{if(/^\d+$/.test(u.restBase))return[`transition-delay:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-delay:${p.value}`]:null}),E("ease",s(["transition-timing-function"],e.transitionTimingFunction,{},null)),E("animate",u=>{if(u.restBase==="none")return["animation:none"];let p=Eg[u.restBase];if(p)return{decls:[`animation:${p[0]}`],childSelector:null,keyframes:p[1]};let h=Q(u.restBase);return h?[`animation:${h.value}`]:null}),E("translate-x",u=>{let p=Je(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-x:${u.negative?Ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("translate-y",u=>{let p=Je(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-y:${u.negative?Ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("rotate",l("rotate",null)),E("scale",u=>{let p=Ht(u.restBase);return p===null?null:[`scale:${p}`]}),E("scale-x",u=>{let p=Ht(u.restBase);return p===null?null:[`scale:${p} 1`]}),E("scale-y",u=>{let p=Ht(u.restBase);return p===null?null:[`scale:1 ${p}`]}),E("skew-x",l("transform","skewX")),E("skew-y",l("transform","skewY")),E("cursor",u=>{if(Cg.has(u.restBase))return[`cursor:${u.restBase}`];let p=Q(u.restBase);return p?[`cursor:${p.value}`]:null}),E("will-change",u=>{let p=Q(u.restBase);return p?[`will-change:${p.value}`]:null}),E("caret",n(["caret-color"],{})),E("accent",n(["accent-color"],{})),E("placeholder",n(["color"],{})),E("fill",n(["fill"],{})),E("stroke",n(["stroke"],{})),E("stroke",u=>{if(/^\d+$/.test(u.restBase))return[`stroke-width:${u.restBase}`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type==="number"||p.type===null&&Ut(p.value))?[`stroke-width:${p.value}`]:null}),E("aspect",u=>{let p=Q(u.restBase);return p?[`aspect-ratio:${p.value}`]:null}),E("object",u=>{let p=Q(u.restBase);return p?[`object-position:${p.value}`]:null}),E("content",u=>{let p=Q(u.restBase);return p?[`content:${p.value}`]:null}),E("align",u=>{let p=Q(u.restBase);return p?[`vertical-align:${p.value}`]:null}),E("list",u=>{let p=Q(u.restBase);return p?[`list-style-type:${p.value}`]:null})];for(let u of g)v.push(u);let $=new Map,S=0;for(let[u,p]of Object.entries(Tg))$.set(u,{decls:p.split(";"),childSelector:null,keyframes:null,order:S++});for(let u of v)u.order=S++;let _=u=>{let p=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(u);return p?{decls:[`${p[1]}:${p[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:S}:null};return{match:u=>{if(!u.negative&&!u.modifier){let p=$.get(u.base);if(p)return p}for(let p of v){let h=null;if(u.base===p.prefix?h="":u.base.startsWith(`${p.prefix}-`)&&(h=u.base.slice(p.prefix.length+1)),h===null)continue;let y=u.stem===p.prefix?"":u.stem.startsWith(`${p.prefix}-`)?u.stem.slice(p.prefix.length+1):h,k=p.fn({raw:u.raw,variants:u.variants,important:u.important,negative:u.negative,base:u.base,stem:u.stem,modifier:u.modifier,restBase:h,restStem:y});if(k!==null)return Array.isArray(k)?{decls:k,childSelector:null,keyframes:null,order:p.order}:{decls:k.decls,childSelector:k.childSelector,keyframes:k.keyframes,order:p.order}}return u.base.startsWith("[")?_(u.base):null}}};var ar=e=>{let t="";for(let n=0;n<e.length;n++){let s=e[n];n===0&&/\d/.test(s)?t+=`\\3${s} `:/[a-zA-Z0-9_-]/.test(s)?t+=s:t+=`\\${s}`}return t},Js={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},bp={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},yp={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},vp=e=>{let t=n=>parseInt(e[n]??"",10)||0;return(n,s)=>{let i=[],o="",r=[],l=0;for(let f of n){if(Js[f]!==void 0){o+=Js[f];continue}if(bp[f]!==void 0){o+=bp[f];continue}if(e[f]!==void 0){r.push(`(min-width: ${e[f]})`),l=Math.max(l,t(f));continue}if(f.startsWith("max-")&&e[f.slice(4)]!==void 0){let v=f.slice(4);r.push(`(max-width: ${parseInt(e[v]??"",10)-.02}px)`),l=Math.max(l,1e5+(1e5-t(v)));continue}if(yp[f]!==void 0){let[v,g]=yp[f];r.push(v),l=Math.max(l,g);continue}if(f==="dark"){i.push(":root.dark");continue}if(f==="ltr"||f==="rtl"){i.push(`[dir="${f}"]`);continue}if(f.startsWith("group-")){let v=Js[f.slice(6)];if(v===void 0)return null;i.push(`.group${v}`);continue}if(f.startsWith("peer-")){let v=Js[f.slice(5)];if(v===void 0)return null;i.push(`.peer${v} ~`);continue}if(f.startsWith("aria-")){let v=f.slice(5);v.startsWith("[")&&v.endsWith("]")?o+=`[aria-${Bt(v.slice(1,-1))}]`:o+=`[aria-${v}="true"]`;continue}if(f.startsWith("data-")){let v=f.slice(5);v.startsWith("[")&&v.endsWith("]")?o+=`[data-${Bt(v.slice(1,-1))}]`:o+=`[data-${v}]`;continue}if(f.startsWith("[")&&f.endsWith("]")){let v=Bt(f.slice(1,-1));if(!v.includes("&"))return null;let g=`.${ar(s)}${o}`,$=v.replaceAll("&",g);return{selector:i.length?`${i.join(" ")} ${$}`:$,medias:r,weight:l}}return null}let d=`.${ar(s)}${o}`;return{selector:i.length?`${i.join(" ")} ${d}`:d,medias:r,weight:l}}};var Zs=e=>{let t=new Map,n=new Set;for(let o of e){o.keyframes&&n.add(o.keyframes);let r=o.medias.join(" and "),l=t.get(r);l||t.set(r,l={weight:o.weight,rules:[]}),l.weight=Math.max(l.weight,o.weight),l.rules.push(o)}let s=Array.from(t.entries()).sort((o,r)=>o[0]===""?-1:r[0]===""?1:o[1].weight-r[1].weight||(o[0]<r[0]?-1:1)),i=[...Array.from(n).sort()];for(let[o,r]of s){r.rules.sort((d,m)=>d.order-m.order||(d.cls<m.cls?-1:d.cls>m.cls?1:0));let l=r.rules.map(d=>{let m=d.important?d.decls.map(f=>`${f} !important`).join(";"):d.decls.join(";");return`${d.selector}{${m}}`});o===""?i.push(...l):i.push(`@media ${o}{${l.join("")}}`)}return i.join(`
`)};var Ig=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,ei=e=>typeof e=="string"&&Ig.test(e.trim()),lr=(e={})=>{let t={};for(let[n,s]of Object.entries(e?.color??{}))ei(s)&&(t[n]=`var(--color-${n})`);for(let[n,s]of Object.entries(e?.text??{}))n==="color"||t[n]||!ei(s)||(t[n]=`var(--text-${n})`);return t},Pg=e=>{let t={};for(let[n,s]of Object.entries(e??{}))typeof s=="string"&&/^[\d.]+(?:rem|px|em)$/.test(s.trim())&&(t[n]=`var(--text-${n})`);return t},Ze=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),wp={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:Ze("surface"),accent:Ze("accent"),inverse:Ze("inverse"),primary:Ze("primary"),secondary:Ze("secondary"),success:Ze("success"),danger:Ze("danger"),warning:Ze("warning"),info:Ze("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Rg={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},Fe={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Rg,...wp},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},vn=(e,t,n=()=>!0)=>{let s={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"&&n(i,o)&&(s[i]=`var(--${t}-${i})`);return s},jg=e=>{let t={};for(let[n,s]of Object.entries(e))typeof s=="string"&&!n.startsWith("on-")&&!e[`on-${n}`]&&(t[`on-${n}`]=`var(--color-on-${n})`);return t},Og=e=>{let t={};for(let[n,s]of Object.entries(e??{}))typeof s=="string"?t[n]=s:typeof s=="number"&&(t[n]=String(s));return t},wn=(e={},t={})=>{let n=t.palette===void 0?null:t.palette,s=lr(e),i=lr({color:e?.color}),o=n!==null?{...n,...Fe.colors}:{...Fe.colors};for(let[r,l]of Object.entries({...s,...jg(i)})){let d=o[r];o[r]=d&&typeof d=="object"?{...d,DEFAULT:l}:l}return{...Fe,screens:{...Fe.screens,...Og(e?.screens)},colors:o,spacing:{...Fe.spacing,...vn(e?.spacing,"spacing")},borderRadius:{...Fe.borderRadius,...vn(e?.radius,"radius")},boxShadow:{...Fe.boxShadow,...vn(e?.shadow,"shadow")},lineHeight:{...Fe.lineHeight,...vn(e?.leading,"leading")},fontSize:{...Fe.fontSize,...Pg(e?.text)},fontFamily:{...Fe.fontFamily,...vn(e?.font,"font",(r,l)=>r!=="google"&&r!=="size"&&!/^\d/.test(l)&&!ei(l))}}};var cr=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var xp=(e={})=>{let t=e.theme===void 0?wn():e.theme,n=e.safelist===void 0?[]:e.safelist,s=gp(t),i=vp(t.screens),o=new Map,r=m=>{if(o.has(m))return o.get(m)??null;let f=l(m);return o.set(m,f),f},l=m=>{let f=ir(m);if(!f)return null;let v=s.match(f);if(!v)return null;let g=i(f.variants,m);return g?{cls:m,selector:v.childSelector!==null?g.selector+v.childSelector:g.selector,medias:g.medias,weight:g.weight,decls:v.decls,order:v.order,important:f.important,keyframes:v.keyframes===null?void 0:v.keyframes}:null};return{compile:r,generate:(m=[])=>{let f=[],v=[],g=[],$=new Set;for(let S of[...n,...m]){if($.has(S))continue;$.add(S);let _=r(S);_?(f.push(S),g.push(_)):v.push(S)}return{css:Zs(g),matched:f,unknown:v}},stringify:Zs,theme:t}};var $p=(e,t={})=>{let n=t.doc??globalThis.document,s=t.raf??(b=>requestAnimationFrame(b)),i=t.preflight??!0,o=new Set,r=[],l=null,d=!1,m=null,f=()=>l||(l=n.querySelector("style[data-tw-runtime]"),l||(l=n.createElement("style"),l.setAttribute("data-tw-runtime",""),n.head.appendChild(l)),l),v=()=>{d=!1;let b=e.stringify(r),T=i?`${cr}
${b}`:b;f().textContent=T},g=()=>{d||(d=!0,s(v))},$=b=>{if(o.has(b))return;o.add(b);let T=e.compile(b);T?(r.push(T),g()):/[:[/]/.test(b)&&/[a-z]/i.test(b)&&!/^[a-z]+\/[a-z.+-]+$/.test(b)&&console.warn(`[tw] unknown class: ${b}`)},S=b=>{for(let T of b)$(T)},_=b=>{if(b.classList)for(let T of b.classList)$(T)},w=b=>{if(_(b),b.querySelectorAll)for(let T of b.querySelectorAll("[class]"))_(T)},u=b=>{for(let T of b)if(T.type==="attributes")_(T.target);else for(let j of T.addedNodes)j.nodeType===1&&w(j)},p={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},h=typeof WeakSet<"u"?new WeakSet:null,y=b=>{!b||h?.has(b)||(h?.add(b),w(b),m?.observe(b,p))};return{start:()=>{typeof MutationObserver<"u"&&(m=new MutationObserver(u)),y(n.documentElement),g()},stop:()=>{m?.disconnect(),m=null},addClasses:S,flush:v,seen:o,unknown:()=>[...o].filter(b=>!e.compile(b))}};var ti=class{runtime=null;start(t){if(this.runtime!==null)return;let n=xp({theme:wn(t)}),s=$p(n);s.start(),this.runtime=s}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await Rr(Gu,{adapters:[new Bs],stores:new Gs,utilities:new ti});
