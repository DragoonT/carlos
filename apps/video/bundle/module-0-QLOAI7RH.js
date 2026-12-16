import{a as Ha,b as Ie}from"./chunk-VN7HKSGO.js";import{a as G}from"./chunk-R54NYNV6.js";import{A as ki,B as R,a as we,b as ot,c as Ns,d as Da,e as La,f as za,g as Fa,h as Gs,i as Xs,j as Qs,k as vi,l as wi,m as Ct,n as pt,o as mt,p as Na,q as de,r as Et,s as xi,t as Va,u as qa,v as Js,w as Ba,x as Zs,y as Ua,z as $i}from"./chunk-UKJFIWBT.js";import{j as Ra,k as ja,l as Oa}from"./chunk-NITQFV2Q.js";import"./chunk-E6TYPEML.js";import{$ as fi,$a as Tt,Aa as ss,Ba as Ws,Ca as $a,Ea as ka,Fa as Ks,Ga as Ys,Ha as _a,Ia as Sa,S as la,W as ca,X as da,Xa as Ma,Y as ua,Ya as Ta,Z as ut,Za as Ca,_ as ve,a as Er,aa as Fs,ab as V,b as je,ba as pa,c as Ir,ca as hi,d as Ne,da as gi,e as Ar,ea as ma,f as Pr,g as Rr,h as jr,ha as fa,i as Ve,ia as ha,j as Ss,ja as ga,k as Or,ka as ba,l as Dr,m as Lr,n as zr,na as bi,o as Is,oa as ya,p as As,pa as Vs,q as ci,qa as qs,r as st,ra as Bs,s as Vr,t as qr,ta as Oe,u as Br,v as Ur,w as Xr,wa as va,x as zs,y as it,z as dt,za as Mt}from"./chunk-PXCJWQFP.js";import{a as Ms,b as Ts,c as tt,i as qe,j as li,k as Cs,l as Es,m as Fr,n as Nr}from"./chunk-HWQGQL4F.js";import{c as wa,d as xa,e as ts,g as Us,h as Hs,k as St,l as Ea,m as Ia,o as yi,p as Aa,q as Pa}from"./chunk-Q6HAU2TW.js";import{e as ai,h as Hr,j as Wr,o as di,p as Kr,q as Yr,s as Gr,t as ui,u as se}from"./chunk-POGLCZHN.js";import{a as Sr,d,j as D,m as a,o as Cr,r as re,s as P,t as pe}from"./chunk-RU6LJ6EQ.js";import{c as le,d as Mr,e as Tr}from"./chunk-W3AUBLU2.js";import{a as ae}from"./chunk-HYY52EYC.js";import{Aa as mi,Ba as _t,Ca as ia,Da as oa,Ea as Ds,Fa as ra,Ga as ct,Ha as Ls,I as Jt,Ia as es,Ja as ce,L as Zt,La as aa,M as ea,Q as pi,aa as nt,f as Qr,fa as Ps,ha as ta,ka as Rs,ma as Me,n as Jr,o as $t,r as Zr,ua as kt,wa as js,xa as sa,ya as na,za as Os}from"./chunk-37ZY6SUA.js";import"./chunk-LVRRAJ5F.js";import"./chunk-SQE76S5B.js";var _i=class{values={};string(t){let s=this.values[t];return typeof s=="string"?s:void 0}flag(t){return this.values[t]===!0}list(t){let s=this.values[t];return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}},Si=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new _i;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let s=t.locales??[];if(this.locales=s.length>0?[...s]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=ai(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let n={};n.main={};let i=t.stores??{};for(let r of Object.keys(i))n[r]=i[r]??{};this.stores=n,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let o=t.profiles??{};for(let r of Object.keys(o))if(!/^[a-z][a-z0-9-]*$/.test(r))throw new Error(`The profile name "${r}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=o,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},Wa=e=>new Si(e);var rt=(e,t,s)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,s),()=>e.removeEventListener?.(t,s);if(typeof e.on=="function"){let n=e.on(t,s);return typeof n=="function"?n:()=>{}}throw new TypeError("port has no addEventListener or on")};var Bp=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},n=JSON.parse(JSON.stringify(e)??"{}");if(typeof n=="object"&&n!==null&&!Array.isArray(n)){let i=n;for(let o of Object.keys(i))t[o]=i[o]}return t},Up=e=>{let t=new Error(e.message);t.name=e.name;for(let s of Object.keys(e))s!=="name"&&s!=="message"&&Reflect.set(t,s,e[s]);return t},en=e=>e.data,Ka=(e,t)=>({dispose:rt(e,"message",n=>{let i=en(n);if(typeof i!="object"||i===null)return;let o=i;if(o.kind!=="request"||typeof o.id!="string"||typeof o.name!="string")return;let r=o.id,l=o.name,c=o.payload,m=g=>e.postMessage(g),f=t[l];if(typeof f!="function"){m({kind:"response",id:r,ok:!1,error:{name:"Error",message:"unknown request"}});return}let y={progress:g=>e.postMessage({kind:"progress",id:r,value:g})};Promise.resolve().then(()=>f(c,y)).then(g=>m({kind:"response",id:r,ok:!0,value:g}),g=>m({kind:"response",id:r,ok:!1,error:Bp(g)}))})}),tn=(e,t={})=>{let s=t.timeoutMs??5e3,n=t.idPrefix??"",i=0,o=!1,r=new Map,l=_=>{let w=r.get(_);if(w)return r.delete(_),w.timer!==null&&clearTimeout(w.timer),w},c=rt(e,"message",_=>{let w=en(_);if(typeof w!="object"||w===null)return;let u=w;if(typeof u.id!="string")return;if(u.kind==="progress"){let h=r.get(u.id);h&&h.onProgress?.(u.value);return}if(u.kind!=="response")return;let p=l(u.id);p&&(u.ok?p.resolve(u.value):p.reject(Up(u.error??{name:"Error",message:"the request failed"})))}),m=()=>{if(o)return;o=!0;let _=[...r.values()];r.clear();for(let w of _)w.timer!==null&&clearTimeout(w.timer),w.reject(new Error(`rpc: closed with request "${w.name}" in flight`));c()},f=rt(e,"error",m),y=rt(e,"messageerror",m),g=(_,w,u={})=>{if(o)return Promise.reject(new Error(`rpc: request "${_}" sent after close`));let p=`${n}${i++}`,h=u.timeoutMs??s;return new Promise((v,k)=>{let $={name:_,resolve:v,reject:k,timer:null,onProgress:u.onProgress};h>0&&($.timer=setTimeout(()=>{let b=l(p);b&&b.reject(new Error(`rpc: request "${_}" timed out after ${h}ms`))},h)),r.set(p,$);try{e.postMessage({kind:"request",id:p,name:_,payload:w},u.transfer)}catch(b){let T=l(p);T&&T.reject(b instanceof Error?b:new Error(String(b)))}})},x=(_,w,u={})=>{e.postMessage({kind:"request",id:`${n}${i++}`,name:_,payload:w},u.transfer)},M=()=>{f(),y()};return{request:g,post:x,close:()=>{m(),M()}}},It=(e,t)=>{let s=[],n=new Map,i=!1,o=0;for(let l of Object.keys(t)){let c=t[l];c!==void 0&&(n.set(l,c),s.push(c.on(m=>{i||e.postMessage({kind:"event",event:l,value:m})})))}let r=rt(e,"message",l=>{let c=en(l);if(typeof c!="object"||c===null)return;let m=c;if(m.kind!=="event"||typeof m.event!="string")return;let f=n.get(m.event);if(!f){o++;return}i=!0;try{f.emit(m.value)}finally{i=!1}});return{dispose:()=>{r();for(let l of s)l()},ignored:()=>o}},ns=(e,t,s,n)=>{let i=n.owner,o=[],r=!0;i&&o.push(s.subscribe(c=>{if(r){r=!1;return}e.postMessage({kind:"mirror",signal:t,value:c})}));let l=rt(e,"message",c=>{let m=en(c);if(typeof m!="object"||m===null)return;let f=m;if(f.signal===t){if(i&&f.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:s.peek()});return}!i&&f.kind==="mirror"&&(s.value=f.value)}});return o.push(l),i||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let c of o)c()}}};var Hp=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","assistant.acting","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var Ya=new WeakMap,Ga=null,sn=(e=3e3)=>new Promise(t=>{let s=Date.now(),n=()=>{let i=globalThis.carlos;if(i!==void 0){let o=Ya.get(i);if(o!==void 0){Ga=o,t(o.carlos);return}let r=tn(i.port),l={};for(let g of Hp)l[g]=ae();It(i.port,l);let c=null,f={present:!0,ready:r.request("app.info",[]).then(g=>(g!==null&&typeof g=="object"&&(c=g),g)),can:g=>c!==null&&Array.isArray(c.capabilities)&&c.capabilities.includes(g),request:(g,x)=>r.request(g,x===void 0?[]:x),on:(g,x)=>l[g]?.on(x)??(()=>{}),port:i.port},y={port:i.port,carlos:f};Ya.set(i,y),Ga=y,t(f)}else Date.now()-s>e?t(null):setTimeout(n,20)};n()});var nn=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Wp=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),on=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(s=>s+s).join(""):null},Pt=(e,t,s)=>{let[n,i]=[nn(e),nn(t)];return Wp(n.map((o,r)=>o*s+i[r]*(1-s)))},Rt=e=>{let t=o=>{let r=o/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4},[s,n,i]=nn(e);return .2126*t(s)+.7152*t(n)+.0722*t(i)},At=(e,t)=>{let[s,n]=[Rt(e),Rt(t)].sort((i,o)=>o-i);return(s+.05)/(n+.05)};var Mi=(e,t,s)=>{for(let n=.5;n<=1;n+=.02){let i=Pt(e,t,n);if(At(i,t)>=s)return i}return e},Xa=(e,t)=>{let[s,n,i]=nn(e);return`rgba(${s}, ${n}, ${i}, ${t})`},Kp=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),Yp=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Ti=(e,t="calm")=>{let s=e.roles??{},n=s.ground??e.ground??"";if(t==="bold"){let i=s.text??e.ink??"",o=Rt(n)<.03?s.accent??e.accent??i:i;return{layer:o,layerText:n,layerText2:Mi(n,o,4.5),layerQuiet:Pt(n,o,.1),layerPrimary:n,onLayerPrimary:o}}return e.scheme==="light"||Rt(n)>.4?Yp:Kp},Qa=(e,t,s="calm")=>{let{ground:n,ink:i,accent:o,scheme:r}=e,l=f=>Pt(i,n,f),c=At(n,o)>=4.5?n:["#ffffff","#000000"].sort((f,y)=>At(y,o)-At(f,o))[0],m={ground:n,bar:l(.025),pane:l(.04),surface:l(.06),chrome:l(.09),raised:l(.11),field:Pt("#000000",n,r==="dark"?.12:.05),hover:l(.14),scrim:Xa(Pt("#000000",n,.7),.6),text:i,text2:Mi(i,n,4.5),text3:Mi(i,n,3),accent:o,onAccent:c,accentSoft:Xa(o,.2),accentText:At(o,n)>=4.5?o:i,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...m,...Ti({...e,roles:m},s)}};var is=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Ja="cobalt";var Za=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Gp=(e,t="calm")=>{let s=is[e.scheme==="dark"?"night":"day"].roles;return Qa(e,{secure:s.secure,warning:s.warning,danger:s.danger,shadow1:s.shadow1,shadow2:s.shadow2,shadow3:s.shadow3,shadow4:s.shadow4},t)},rn=(e,t={})=>{let s=(typeof e=="string"?is[e]:void 0)??is[Ja],n=t.layers==="bold"?"bold":"calm",i=on(t.ground),o=on(t.ink),r=on(t.accent);if(i===null&&o===null&&r===null)return{...s,roles:{...s.roles,...Ti(s,n)}};let l={scheme:i===null?s.scheme:Rt(i)>.35?"light":"dark",ground:i??s.ground,ink:o??s.ink,accent:r??o??s.accent};return{...s,...l,roles:Gp(l,n)}};var an=e=>{let t=e.roles,s=i=>t[i]??"",n=Object.fromEntries(Object.entries(Za).map(([i,o])=>["app-"+i,e.apps[o]??o]));return{name:"carlos-"+e.id,canvas:{background:s("ground"),backdrop:s("scrim")},text:{color:s("text"),secondary:s("text2"),muted:s("text3"),accent:s("accentText")},color:{primary:s("accent"),"on-primary":s("onAccent"),"primary-soft":s("accentSoft"),bar:s("bar"),pane:s("pane"),surface:s("surface"),chrome:s("chrome"),raised:s("raised"),field:s("field"),hover:s("hover"),layer:s("layer"),"layer-text":s("layerText"),"layer-text-secondary":s("layerText2"),"layer-quiet":s("layerQuiet"),"layer-primary":s("layerPrimary"),"on-layer-primary":s("onLayerPrimary"),success:s("secure"),warning:s("warning"),danger:s("danger"),...e.apps,...n},border:{color:s("hover"),width:"1px"},shadow:{1:s("shadow1"),2:s("shadow2"),3:s("shadow3"),4:s("shadow4"),field:"none",box:s("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":s("hover"),"checked-track-background":s("accent"),"thumb-background":s("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":s("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:s("text2"),"hover-color":s("text"),"hover-background":s("hover"),"selected-background":s("accent"),"selected-color":s("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":s("text3"),shadow:"none","focus-shadow":"none","focus-background":s("field"),transition:"none"},search:{background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","icon-color":s("text3"),placeholder:s("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:s("hover"),color:s("text"),"default-hover-background":s("chrome"),"primary-background":s("accent"),"primary-border-color":s("accent"),"primary-color":s("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":s("text"),"track-background":s("hover")},"empty-state":{gap:"0",padding:"16px",color:s("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:s("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":s("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":s("text3"),"hover-background":s("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:s("raised"),"border-width":"0","text-gap":"2px","label-color":s("text"),"description-color":s("text2"),"control-gap":"12px"}}}};var Pb=new Map(Object.entries(is.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Xp=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],Qp=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Jp=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Zp={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},el=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,n=e<600?"phone":"desktop",i=e<600?"compact":e<1200?"medium":"expanded";return{mode:n,size:i,width:e,height:t,input:{touch:s,keyboard:!s,pointer:!s}}},em={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},tm=rn("night"),sm={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},nm=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],im={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},om={present:!0,level:76,charging:"no"},rm=e=>{let t=e,s=new Set;return{get value(){return t},set value(n){if(!Object.is(t,n)){t=n;for(let i of[...s])i(t)}},peek:()=>t,subscribe:n=>(s.add(n),n(t),()=>s.delete(n))}},am=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",tl=({id:e,name:t,kind:s=am(e),answers:n={}})=>{let i=globalThis;if(i.carlos!==void 0||globalThis.top!==globalThis.self)return null;let r=typeof i.__carlosDev=="object"&&i.__carlosDev!==null?i.__carlosDev:{},l="carlos:game:"+e+":save",c="carlos:game:"+e+":progress",m=new Map,f=A=>{try{let N=globalThis.localStorage?.getItem(A);if(N!==void 0)return N}catch{}return m.get(A)??null},y=(A,N)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(A,N);return}}catch{}m.set(A,N)},g={id:e,name:t,version:"dev",capabilities:[],window:typeof r.window=="string"?r.window:"dev-window",resumed:r.resumed===!0},x={...em},M={layout:"lines",marks:"square"},_={top:44,bottom:62},w={name:"Alan"},u={messages:"names",task:"title",weather:!0,music:!0,live:!0},p=nm.map(A=>({...A})),h=JSON.parse(JSON.stringify(sm)),v=JSON.parse(JSON.stringify(im)),k={...om},$={online:!0,wifi:!0,cell:!0},b={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},T=b,j=A=>b.playing?b.position+(A-b.at)/1e3:b.position,S=()=>T===null?null:{...b},I=()=>({theme:{...x},options:{...M},insets:{..._},person:{...w},now:Date.now()}),O={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},z=()=>({...O,figures:O.figures.map(A=>({...A}))}),q=(A,N)=>{let K=Array.isArray(A)?A:[A];return String(K[N])},H=A=>(A==="pause"?O.state="paused":A==="resume"&&(O.state="recording"),z()),W=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],U=40,C=()=>W.map(A=>A.action===null?{...A}:{...A,action:{...A.action}}),L=(A,N)=>{let K=W[0];return K!==void 0&&K.action!==null&&A==="fitness"&&N==="count"&&(U+=20,K.text="6,240 steps \xB7 "+String(U)+" push-ups"),C()},F=[],J=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],ie=A=>({...A,tags:[...A.tags]}),ue=A=>({...ie(A),paths:[A.name],missing:!1}),et=[],Se=A=>{let N=Array.isArray(A)?A[0]:A;return typeof N=="object"&&N!==null&&!Array.isArray(N)?N:{}},Ye=new Map,Yt=A=>{if(typeof A!="string")throw new Error("nothing to write");let N=atob(A),K=new Uint8Array(N.length);for(let Z=0;Z<N.length;Z+=1)K[Z]=N.charCodeAt(Z);return K},Lp=A=>{let N="";for(let K of A)N+=String.fromCharCode(K);return btoa(N)};Ye.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Ye.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let zp={"app.info":()=>({...g}),"system.battery":()=>({...k}),"system.network":()=>({...$}),notify:()=>null,"lock.info":()=>({theme:{...x},privacy:{...u},pinRequired:!1,now:Date.now()}),"lock.lines":()=>p,"lock.glance":()=>h,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>S(),"lock.music.toggle":()=>{let A=Date.now();return Object.assign(b,{position:j(A),at:A,playing:!b.playing}),S()},"lock.music.next":()=>S(),"lock.music.previous":()=>S(),"lock.workout":()=>z(),"lock.workout.control":A=>H(q(A,0)),"lock.live":()=>C(),"lock.live.action":A=>L(q(A,0),q(A,1)),"home.info":()=>I(),"home.lines":()=>p,"home.apps":()=>v,"home.music":()=>S(),"home.music.toggle":()=>{let A=Date.now();return Object.assign(b,{position:j(A),at:A,playing:!b.playing}),S()},"home.music.next":()=>S(),"home.music.previous":()=>S(),"home.workout":()=>z(),"home.workout.control":A=>H(q(A,0)),"home.live":()=>C(),"home.live.action":A=>L(q(A,0),q(A,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":A=>(typeof document<"u"&&(document.title=String(A)),null),"games.save":A=>(y(l,JSON.stringify(A)),!0),"games.load":()=>{let A=f(l);if(A===null)return null;try{return{data:JSON.parse(A),intact:!0}}catch{return null}},"games.progress":A=>(y(c,JSON.stringify(A)),!0),"games.progressRead":()=>{let A=f(c);if(A===null)return null;try{return{progress:JSON.parse(A),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":A=>{let N={tap:10,drop:30,win:80},K=globalThis.navigator;return typeof K?.vibrate=="function"&&K.vibrate(N[String(A)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":A=>{let N=Se(A),K=String(N.path??""),Z=Ye.get(K);if(Z===void 0)throw new Error("no such file");return N.as==="bytes"?{data:Lp(Z)}:{text:new TextDecoder().decode(Z)}},"files.write":A=>{let N=Se(A),K=String(N.path??""),Z=typeof N.text=="string"?new TextEncoder().encode(N.text):Yt(N.data);return Ye.set(K,Z),!0},"files.stat":A=>{let N=String(Se(A).path??""),K=Ye.get(N);return K===void 0?N.length===0||N.endsWith("/Projects")||N.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:K.length,mtime:Date.now()}},"media.pick":()=>({items:J.slice(0,2).map(ie)}),"media.transcode":A=>{let N=Se(A),K=String(N.path??""),Z=typeof N.to=="string"?N.to:K.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>xt["media.transcode"].emit({input:K,output:Z,pct:100,state:"done"}),0),{path:Z}},"library.list":()=>({items:J.map(ie),total:J.length}),"library.search":A=>{let N=String(Se(A).query??"").toLowerCase();return J.filter(K=>K.title.toLowerCase().includes(N)||K.name.toLowerCase().includes(N)).map(ie)},"library.get":A=>{let N=Se(A),K=typeof N.path=="string"?N.path.split("/").pop()??"":"",Z=K.length>0?J.find(Ge=>Ge.name===K):J.find(Ge=>Ge.hash===String(N.hash??""));return Z===void 0?null:ue(Z)},"library.thumbs":()=>({thumbs:[]}),"library.update":A=>{let N=Se(A),K=J.find(Z=>Z.hash===String(N.hash??""));if(K===void 0)throw new Error("no such asset");return typeof N.title=="string"&&(K.title=N.title),Array.isArray(N.tags)&&(K.tags=N.tags.map(String)),typeof N.notes=="string"&&(K.notes=N.notes),ue(K)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":A=>{let N=String(Se(A).hash??""),K=J.find(Z=>Z.hash===N);return K!==void 0&&K.hasTranscript?{text:"A field recording."}:null},"library.transcribe":A=>{let N=String(Se(A).hash??"");if(J.find(qp=>qp.hash===N)===void 0)throw new Error("no such asset");let Z="dev-transcribe-"+String(et.length+1),Ge={id:Z,hash:N,state:"done",pct:100};return et.push(Ge),setTimeout(()=>xt["library.transcribe"].emit({...Ge}),0),{id:Z}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:et.map(A=>({...A}))}),"tasks.contribute":A=>{let N=Se(A).tasks;return F=Array.isArray(N)?N.filter(K=>typeof K=="object"&&K!==null).map(K=>({...K})):[],!0},"tasks.contributed":()=>({tasks:F.map(A=>({...A}))})},xr=s==="home"?Jp:s==="lockscreen"?Qp:["system.battery","system.theme","system.window"],Gt={},Fp={"lock.theme":x,"lock.lines":p,"lock.music":S(),"lock.workout":z(),"lock.live":C(),"lock.glance":h,"home.info":I(),"home.lines":p,"home.apps":v,"home.music":S(),"home.workout":z(),"home.live":C(),"system.battery":k,"system.theme":tm,"system.window":el()};for(let A of xr){let N=n[A];Gt[A]=rm(N===void 0?Fp[A]:N())}let $r={};for(let A of Xp){let N=n[A]??zp[A];$r[A]=(...K)=>{console.info("carlos (dev):",A);let Z=N===void 0?null:N(...K),Ge=Gt[Zp[A]??A];return Ge!==void 0&&(Ge.value=Z),Z}}let xt={"lock.pin":ae(),"lock.wake":ae(),"app.paused":ae(),"app.resumed":ae(),"library.changed":ae(),"library.transcribe":ae(),"media.transcode":ae(),"tasks.done":ae(),"assistant.acting":ae()},kr=new MessageChannel,Xt=kr.port1,_s=kr.port2,Qt=[Ka(Xt,$r)];for(let A of xr){let N=Gt[A];N!==void 0&&Qt.push(ns(Xt,A,N,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let A=()=>{let N=Gt["system.window"];N!==void 0&&(N.value=el())};globalThis.addEventListener("resize",A),Qt.push({dispose:()=>globalThis.removeEventListener("resize",A)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let A=()=>xt[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",A),Qt.push({dispose:()=>document.removeEventListener("visibilitychange",A)})}Qt.push(It(Xt,xt));let ri=tn(_s,{idPrefix:"dev:"}),Np=ri.request("app.info",[]);i.carlos={present:!0,ready:Np,can:()=>!0,request:(A,N)=>ri.request(A,N===void 0?[]:N),on:(A,N)=>xt[A]?.on(N)??(()=>{}),port:_s};let _r=(A,N)=>{let K=Gt[A];K!==void 0?K.value=N:xt[A]?.emit(N),A==="lock.theme"&&Object.assign(x,N)},Vp=()=>{for(let A of Qt)try{A.dispose()}catch{}ri.close(),typeof Xt.close=="function"&&Xt.close(),typeof _s.close=="function"&&_s.close(),Reflect.get(globalThis,"carlos")===i.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:_r}),{emit:_r,close:Vp}};var lm=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},cm=e=>an(e),sl=e=>{let t=le(null),s=()=>{let o=t.value;if(!lm(o))return;Ir(cm(o)),Ar(o.scheme);let r=globalThis.document?.documentElement;r!==void 0&&(r.dataset.scheme=o.scheme,r.dataset.colors=o.id)},n=Tr(s);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",s,{once:!0});let i=ns(e.port,"system.theme",t,{owner:!1});return()=>{n.dispose(),i.dispose()}};var Ci=e=>e.replace(/\/+$/,""),nl={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},il=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",os=class{entries=new Map;async read(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){this.entries.set(t,s)}async delete(t){let s=`${Ci(t)}/`;for(let n of[...this.entries.keys()])(n===t||n.startsWith(s))&&this.entries.delete(n)}async list(t){let s=Ci(t),n=s===""?"":`${s}/`,i=new Set;for(let r of this.entries.keys()){if(!r.startsWith(n))continue;let l=r.slice(n.length),c=l.indexOf("/");i.add(c<0?l:l.slice(0,c))}let o=[];for(let r of[...i].sort()){let l=`${s}/${r}`,c=this.entries.get(l);o.push({path:l,name:r,kind:c===void 0?"dir":"file",size:typeof c=="string"?c.length:c?.size??0,modified:0})}return o}async exists(t){if(this.entries.has(t))return!0;let s=`${Ci(t)}/`;for(let n of this.entries.keys())if(n.startsWith(s))return!0;return!1}};var ol=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",dm=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("").slice(0,24)},ln=class{constructor(t,s){this.files=t,this.root=s}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let s=ol(t.name??""),n=await dm(await t.arrayBuffer()),i=`${this.prefix(n)}.${s}`;return await this.files.exists(i)||await this.files.write(i,t),await this.files.write(`${this.prefix(n)}.md`,JSON.stringify({type:"asset",hash:n,ext:s,kind:il(s),mimeType:t.type||nl[s]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${n}.${s}`}libraryHashFromUri(t){let s=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return s?s[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),s=[];for(let n of t){if(n.kind!=="file"||/\.(md|json)$/i.test(n.name))continue;let[i]=n.name.split("."),o=ol(n.name);s.push({uri:`file:///media/_library/${n.name}`,hash:i,name:n.name,title:n.name,kind:il(o),ext:o,size:n.size,mimeType:nl[o]||"application/octet-stream"})}return s}async readTranscript(t){let s=this.newHashSource(t),n=await this.files.read(`${this.prefix(s)}.transcript.json`);if(n===null)return null;try{return JSON.parse(n)}catch{return null}}async removeFromLibrary(t){let s=this.newHashSource(t);if(s==="")return 0;let n=`${s}.`,i=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),o=0;for(let r of i)r.name.startsWith(n)&&(await this.files.delete(r.path),o+=1);return o}importerFor(t){return null}async runImporter(){return null}};var fe=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},me=e=>typeof e=="string"?e:"",rs=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",um=e=>{let t="";for(let s of e)t+=String.fromCharCode(s);return btoa(t)},Ei=e=>{let t=atob(e),s=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)s[n]=t.charCodeAt(n);return s},rl=async e=>{try{let s=fe(await e.ready).served;return typeof s=="number"?s:0}catch{return 0}},Ii=(e,t)=>{try{return e.can(t)}catch{return!1}},al=e=>({async read(t){try{let s=fe(await e.request("files.read",[{path:t,as:"text"}]));return typeof s.text=="string"?s.text:null}catch{return null}},async readBlob(t){try{let s=fe(await e.request("files.read",[{path:t,as:"bytes"}])),n=me(s.data);if(n==="")return null;let i=Ei(n);return new Blob([i.buffer],{type:Mt(rs(t))})}catch{return null}},async write(t,s){typeof s=="string"?await e.request("files.write",[{path:t,text:s}]):await e.request("files.write",[{path:t,data:um(new Uint8Array(await s.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let s=fe(await e.request("files.list",[t]));return(Array.isArray(s.entries)?s.entries:[]).map(i=>{let o=fe(i),r=me(o.name),l=o.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${r}`,name:r,kind:l?"dir":"file",size:typeof o.size=="number"?o.size:0,modified:typeof o.modified=="number"?o.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var pm=["project.json","timeline.json","assets/photo.png"],mm=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.text()},fm=async e=>{let t=await fetch(e);if(!t.ok)throw new Error(`The seed file ${e} answered ${String(t.status)}`);return await t.blob()},ll=async(e,t,s="demo")=>{let n=new URL(`../seed/${s}/`,import.meta.url);for(let i of pm){let o=new URL(i,n).href;await e.write(`${t}/Projects/${s}/${i}`,i.endsWith(".png")?await fm(o):await mm(o))}};var hm=4e3,cn=le(null),as=null,cl=(e,t=hm)=>{if(as!==null&&clearTimeout(as),as=null,cn.value=e,e===null)return;let s=setTimeout(()=>{as=null,cn.value=null},t);typeof s=="object"&&s!==null&&"unref"in s&&typeof s.unref=="function"&&s.unref(),as=s};var Ai=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),ft=e=>typeof e=="number"&&Number.isFinite(e),he=(e,t)=>{if(!Ai(e)||!Array.isArray(e.layers))throw new Error(`${t}: timeline must be an object with a layers array`);return e},Te=(e,t)=>{if(!Ai(e)||!Array.isArray(e.words))throw new Error(`${t}: transcript must be an object with a words array`);return e.words.forEach((s,n)=>{if(!Ai(s)||typeof s.text!="string"||!ft(s.start)||!ft(s.end))throw new Error(`${t}: transcript.words[${n}] must have text, start and end`)}),e},oe=e=>{let t=e.meta&&typeof e.meta.duration=="number"?e.meta.duration:NaN;return Number.isFinite(t)&&t>=0?t:Jt(e)},De=e=>{if(String(e.type||"")==="audio"){let s=Number.isFinite(Number(e.in))?Number(e.in):0;return e.out!=null&&Number.isFinite(Number(e.out))?Math.max(0,Number(e.out)-s):Number.isFinite(Number(e.duration))?Math.max(0,Number(e.duration)):0}return Number.isFinite(Number(e.duration))?Math.max(0,Number(e.duration)):e.out!=null?Math.max(0,Number(e.out)-(Number(e.in)||0)):0},Be=e=>{let t=Number(e.speed);return Number.isFinite(t)&&t>0?t:1},ht=e=>e.layers,Ce=(e,t,s)=>{if(typeof t!="string"||t.length===0)throw new Error(`${s}: clipId must be a non-empty string`);let n=ht(e).find(i=>i.id===t);if(!n)throw new Error(`${s}: no clip with id "${t}"`);return n},jt=(e,t)=>{let s=t.replace(/-+$/,"")||"clip",n=2,i=`${s}-${n}`;for(;e.has(i);)n+=1,i=`${s}-${n}`;return e.add(i),i},ls=e=>new Set(ht(e).map(t=>String(t.id||""))),Pi=(e,t,s)=>[...(Array.isArray(e.keyframes)?e.keyframes:[]).filter(i=>i.prop!==t),{prop:t,channel:s}],dn=e=>e.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[^\p{L}\p{N}]+/gu,"");var Ue=(e,t,s)=>{if(!ft(t))throw new Error(`${e}: ${s} must be a finite number`);return t},Ae=(e,t,s)=>{let n=Ue(e,t,s);if(n<0)throw new Error(`${e}: ${s} must be zero or more`);return n},un=e=>{let t=e.filter(n=>ft(n.startMs)&&ft(n.endMs)&&n.endMs>n.startMs).map(n=>({startMs:n.startMs,endMs:n.endMs})).sort((n,i)=>n.startMs-i.startMs),s=[];for(let n of t){let i=s[s.length-1];i&&n.startMs<=i.endMs?i.endMs=Math.max(i.endMs,n.endMs):s.push(n)}return s};var ge=e=>structuredClone(e);var dl=(e,t,s)=>{let n=Be(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i+s*n,e.out==null&&(t.out=Number(t.in)+De(t)*n)):(e.type==="video"||e.in!=null||e.out!=null)&&(t.in=i+s*n)},ul=(e,t,s)=>{let n=Be(e),i=Number(e.in)||0;e.type==="audio"?(t.in=i,t.out=i+s*n):e.out!=null&&(t.out=i+s*n)},gm=(e,t,s,n,i)=>{let o=Number(e.start)||0,r=De(e),l=o+r,c=o<t?o:o<s?t:o-n,m=l<=t?l:l<=s?t:l-n;if(m<=c)return[];let f=Array.isArray(e.pages)?e.pages:[],y=[];for(let x of f){let M=[];for(let _ of x.words||[]){let w=o+_.start,u=o+_.end;if(u>t&&w<s)continue;let p=w>=s?w-n:w,h=u>=s?u-n:u;M.push({..._,start:p-c,end:h-c})}M.length&&y.push({...x,start:M[0].start,end:M[M.length-1].end,words:M})}if(!y.length)return[];let g=ge(e);return g.id=e.id||jt(i,"captions"),g.start=c,g.duration=m-c,g.pages=y,g.source&&(g.source={...g.source,windowMs:m-c}),[g]},bm=(e,t,s)=>{let n=s-t,i=structuredClone(e),o=ls(i),r=[];for(let l of ht(i)){let c=String(l.type||"");if(c==="group"){r.push(l);continue}let m=Number(l.start)||0,f=De(l),y=m+f;if(y<=t){r.push(l);continue}if(m>=s){r.push({...l,start:m-n});continue}if(!(m>=t&&y<=s)){if(c==="captions"){r.push(...gm(l,t,s,n,o));continue}if(m<t&&y>s){let g=t-m,x=y-s,M=ge(l),_=ge(l);_.duration=g,ul(M,_,g);let w=ge(l);w.id=jt(o,String(l.id||"clip")),w.start=t,w.duration=x,dl(M,w,s-m),r.push(_,w);continue}if(m<t&&y<=s){let g=t-m;if(g<=0)continue;let x=ge(l);x.duration=g,ul(l,x,g),r.push(x);continue}if(m>=t&&m<s&&y>s){let g=y-s;if(g<=0)continue;let x=ge(l);x.start=t,x.duration=g,dl(l,x,s-m),r.push(x);continue}r.push(l)}}return r},pn=(e,t)=>{let s=he(e,"cutRange");if(!t||typeof t!="object")throw new Error("cutRange: range must have startMs and endMs");let n=Ae("cutRange",t.startMs,"startMs"),i=Ue("cutRange",t.endMs,"endMs");if(i<=n)throw new Error("cutRange: endMs must be greater than startMs");let o=oe(s);if(o<=0)throw new Error("cutRange: the timeline has no duration to cut");if(n>=o)throw new Error(`cutRange: startMs (${n}) must be before the timeline's end (${o})`);let r=Math.min(i,o),l=r-n;if(l<=0)throw new Error("cutRange: the range is empty inside the timeline");let c=structuredClone(s);c.layers=bm(c,n,r);let m=Math.max(0,o-l);return c.meta={...c.meta,duration:m},Array.isArray(c.markers)&&(c.markers=c.markers.filter(f=>!(f.ms>=n&&f.ms<r)).map(f=>f.ms>=r?{...f,ms:f.ms-l}:f)),{timeline:c,summary:{removedMs:l,before:o,after:m}}},ym=(e,t,s)=>{let n=Number(t.start)||0;if(!ft(n))throw new Error("wordsToRanges: clip must have a numeric start");let i=Number(t.in)||0,o=Be(t),r=[...new Set(s.filter(m=>Number.isInteger(m)&&m>=0&&m<e.words.length))].sort((m,f)=>m-f),l=[],c=-2;for(let m of r){let f=e.words[m],y=n+(f.start*1e3-i)/o,g=n+(f.end*1e3-i)/o;if(g<=0||(y=Math.round(Math.max(0,y)),g=Math.round(g),g<=y))continue;let x=l[l.length-1];x&&(m===c+1||y<=x.endMs)?x.endMs=Math.max(x.endMs,g):l.push({startMs:y,endMs:g,index:m}),c=m}return l.map(({startMs:m,endMs:f})=>({startMs:m,endMs:f}))},gt=(e,t,s)=>{let n=Te(e,"wordsToRanges");if(!t||typeof t!="object")throw new Error("wordsToRanges: clip must be an object with a start");if(!s||typeof s!="object")throw new Error("wordsToRanges: range must have from and to");let i=n.words.length;if(!Number.isInteger(s.from)||!Number.isInteger(s.to))throw new Error("wordsToRanges: from and to must be integer word indexes");if(s.from<0||s.to<0||s.from>=i||s.to>=i)throw new Error(`wordsToRanges: word indexes must be between 0 and ${Math.max(0,i-1)}`);if(s.from>s.to)throw new Error("wordsToRanges: from must not be after to");let o=t,r=[];for(let l=s.from;l<=s.to;l+=1)r.push(l);return ym(n,o,r)},cs=(e,t)=>{let s=oe(e),n=un(t),i=e,o=0;for(let r=n.length-1;r>=0;r-=1){let l=pn(i,n[r]);i=l.timeline,o+=l.summary.removedMs}return{timeline:i,summary:{removedMs:o,before:s,after:oe(i)}}},Ri=(e,t)=>{let s=he(e,"cutWords");if(!t||typeof t!="object")throw new Error("cutWords: options must include clipId, transcript, from and to");let n=Ce(s,t.clipId,"cutWords"),i=Te(t.transcript,"cutWords"),o=gt(i,n,{from:t.from,to:t.to});if(!o.length)throw new Error("cutWords: no transcript words in that range fall inside the clip");let r=cs(s,o),l=i.words.slice(t.from,t.to+1).map(c=>c.text);return{timeline:r.timeline,summary:{...r.summary,words:l}}};var vm=new Set(["um","uh","erm","hmm"]),wm=new Set(["h\xE3","ahn","\xE9","n\xE9","tipo"]),xm=e=>e.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,""),$m=(e,t)=>{let s=e==null?"en":String(e).toLocaleLowerCase();if(s.startsWith("pt"))return"pt";if(s.startsWith("en"))return"en";throw new Error(`${t}: language "${String(e)}" is not supported (use "en" or "pt")`)},km=(e,t)=>t==="pt"?wm.has(e):vm.has(e),pl=(e,t={})=>{let s=Te(e,"findFillers");if(!t||typeof t!="object")throw new Error("findFillers: options must include language");let n=$m(t.language,"findFillers"),i=[],o=s.words.map(r=>xm(r.text));for(let r=0;r<o.length;r+=1){if(km(o[r],n)){i.push(r);continue}n==="en"&&o[r]==="you"&&o[r+1]==="know"&&(i.push(r,r+1),r+=1)}return i},ji=(e,t)=>{let s=he(e,"removeFillers");if(!t||typeof t!="object")throw new Error("removeFillers: options must include clipId, transcript and language");let n=Ce(s,t.clipId,"removeFillers"),i=Te(t.transcript,"removeFillers"),o=pl(i,{language:t.language}),r=oe(s);if(!o.length)return{timeline:structuredClone(s),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let l=[],c=o[0],m=o[0],f=(M,_)=>{let w=gt(i,n,{from:M,to:_});l.push(...w)};for(let M=1;M<o.length;M+=1){let _=o[M];if(_===m+1){m=_;continue}f(c,m),c=_,m=_}f(c,m);let y=un(l);if(!y.length)return{timeline:structuredClone(s),summary:{removedMs:0,before:r,after:r,words:[],removed:[],indexes:[]}};let g=cs(s,y),x=o.map(M=>i.words[M].text);return{timeline:g.timeline,summary:{...g.summary,words:x,removed:x,indexes:o}}};var ml=(e,t)=>{let s=Te(e,"findPauses");if(!t||typeof t!="object")throw new Error("findPauses: options must include longerThanMs");let n=Ae("findPauses",t.longerThanMs,"longerThanMs"),i=[];for(let o=0;o<s.words.length-1;o+=1){let r=s.words[o],l=s.words[o+1],c=Math.round(r.end*1e3),m=Math.round(l.start*1e3),f=m-c;f<=n||i.push({startMs:c,endMs:m,gapMs:f,beforeIndex:o,afterIndex:o+1,before:r.text,after:l.text,atMs:c})}return i},Oi=(e,t)=>{let s=he(e,"tightenPauses");if(!t||typeof t!="object")throw new Error("tightenPauses: options must include clipId, transcript, longerThanMs and keepMs");let n=Ce(s,t.clipId,"tightenPauses"),i=Te(t.transcript,"tightenPauses"),o=Ae("tightenPauses",t.longerThanMs,"longerThanMs"),r=Ae("tightenPauses",t.keepMs,"keepMs");if(r>o)throw new Error("tightenPauses: keepMs must not be longer than longerThanMs");let l=oe(s),c=Number(n.start)||0,m=Number(n.in)||0,f=Be(n),y=ml(i,{longerThanMs:o}),g=[],x=[];for(let _ of y){let w=c+(_.startMs-m)/f,u=c+(_.endMs-m)/f;if(u<=0)continue;let p=Math.max(0,w),h=u-p;if(h<=o)continue;let v=Math.round(p+r/2),k=Math.round(u-r/2);if(k<=v)continue;let $=Math.round(p);g.push({startMs:v,endMs:k,at:$,beforeMs:Math.round(h),afterMs:r,beforeWord:_.before,afterWord:_.after}),x.push({at:$,beforeMs:Math.round(h),afterMs:r,before:_.before,after:_.after,beforeWord:_.before,afterWord:_.after,words:{before:_.before,after:_.after}})}if(!g.length)return{timeline:structuredClone(s),summary:{removedMs:0,before:l,after:l,pauses:[]}};let M=cs(s,g);return{timeline:M.timeline,summary:{...M.summary,pauses:x}}};var fl=e=>10**(e/20),Di=(e,t)=>{let s=he(e,"duckUnderVoice");if(!t||typeof t!="object")throw new Error("duckUnderVoice: options must include musicClipId, voiceClipId, transcript and db");let n=Ce(s,t.musicClipId,"duckUnderVoice"),i=Ce(s,t.voiceClipId,"duckUnderVoice"),o=Te(t.transcript,"duckUnderVoice"),r=Ue("duckUnderVoice",t.db,"db"),l=Ae("duckUnderVoice",t.rampMs===void 0?150:t.rampMs,"rampMs"),c=oe(s),m=Number(i.start)||0,f=Number(i.in)||0,y=Be(i),g=[];for(let b of o.words){let T=m+(b.start*1e3-f)/y,j=m+(b.end*1e3-f)/y;if(j<=0)continue;let S=Math.max(0,T);j>S&&g.push({startMs:S,endMs:j})}g.sort((b,T)=>b.startMs-T.startMs);let x=[];for(let b of g){let T=x[x.length-1];T&&b.startMs-T.endMs<400?T.endMs=Math.max(T.endMs,b.endMs):x.push({...b})}let M=Number(n.start)||0,_=De(n),w=fl(-Math.abs(r)),u=1,p=new Map;_>0&&(p.set(0,u),p.set(Math.round(_),u));let h=[];for(let b of x){let T=Math.max(b.startMs,M),j=Math.min(b.endMs,M+_);if(j<=T)continue;let S=T-M,I=j-M;h.push({startMs:Math.round(S+M),endMs:Math.round(I+M)}),S<=0?p.set(0,w):(p.set(Math.round(Math.max(0,S-l)),u),p.set(Math.round(S),w)),I>=_?p.set(Math.round(_),w):(p.set(Math.round(I),w),p.set(Math.round(Math.min(_,I+l)),u))}let v=[...p.entries()].sort((b,T)=>b[0]-T[0]).map(([b,T])=>({t:b,value:T})),k=structuredClone(s),$=k.layers.findIndex(b=>b.id===n.id);if($>=0){let b=ge(n);b.keyframes=Pi(b,"volume",v),k.layers=k.layers.map((T,j)=>j===$?b:T)}return{timeline:k,summary:{before:c,after:oe(k),spans:h,db:r,gain:w,keyframes:v.length}}},Li=(e,t)=>{let s=he(e,"setVolume");if(!t||typeof t!="object")throw new Error("setVolume: options must include clipId and db");let n=Ce(s,t.clipId,"setVolume"),i=Ue("setVolume",t.db,"db"),o=fl(i),r=De(n),l=r>0?[{t:0,value:o},{t:Math.round(r),value:o}]:[{t:0,value:o}],c=structuredClone(s),m=ge(n);m.keyframes=Pi(m,"volume",l),m.type==="audio"&&(m.gain=o),c.layers=c.layers.map(y=>y.id===n.id?m:y);let f=Number(n.gain??n.volume??1);return{timeline:c,summary:{clipId:String(n.id||t.clipId),db:i,gain:o,before:f,after:o}}};var _m=(e,t,s)=>{let n=Number(e.start)||0,i=De(e),o=t-n;if(o<=0||o>=i)return null;let r=Array.isArray(e.pages)?e.pages:[],l=[],c=[];for(let y of r){let g=[],x=[];for(let M of y.words||[])M.start<o&&g.push({...M,end:Math.min(M.end,o)}),M.end>o&&x.push({...M,start:Math.max(0,M.start-o),end:M.end-o});g.length&&l.push({...y,start:g[0].start,end:g[g.length-1].end,words:g}),x.length&&c.push({...y,start:x[0].start,end:x[x.length-1].end,words:x})}if(!l.length||!c.length)return null;let m=ge(e);m.duration=o,m.pages=l;let f=ge(e);return f.id=jt(s,String(e.id||"captions")),f.start=t,f.duration=i-o,f.pages=c,f.source&&(f.source={...f.source,inMs:(Number(f.source.inMs)||0)+o,windowMs:i-o}),[m,f]},zi=(e,t)=>{let s=he(e,"splitAt");if(!t||typeof t!="object")throw new Error("splitAt: options must include atMs");let n=Ae("splitAt",t.atMs,"atMs"),i=oe(s),o=structuredClone(s),r=ls(o),l=[];for(let c of ht(s)){let m=String(c.type||"");if(m==="group")continue;let f=Number(c.start)||0,y=De(c);if(!(n>f&&n<f+y))continue;if(m==="captions"){let x=_m(c,n,r);if(!x)continue;let[M,_]=x,w=String(c.id);o={...o,layers:o.layers.flatMap(u=>u.id===w?[M,_]:[u])},l.push({clipId:w,newClipId:String(_.id)});continue}let g=ta(o,String(c.id),n);g.newId&&(o=g.timeline,r.add(g.newId),l.push({clipId:String(c.id),newClipId:g.newId}))}if(!l.length)throw new Error(`splitAt: no clip crosses ${n} ms`);return{timeline:o,summary:{atMs:n,before:i,after:oe(o),clips:l}}},Sm=(e,t,s,n,i)=>{let o=Be(e),r=s-t;e.type==="audio"?(e.in=i+r*o,e.out=i+(n-t)*o):(e.type==="video"||e.in!=null||e.out!=null)&&((r!==0||e.in!=null)&&(e.in=i+r*o),e.out!=null&&(e.out=i+(n-t)*o))},Mm=(e,t,s)=>{let n=Array.isArray(e.pages)?e.pages:[],i=[];for(let r of n){let l=[];for(let c of r.words||[])c.end<=t||c.start>=t+s||l.push({...c,start:Math.max(0,c.start-t),end:Math.min(s,c.end-t)});l.length&&i.push({...r,start:l[0].start,end:l[l.length-1].end,words:l})}if(!i.length)return null;let o=ge(e);return o.pages=i,o.source&&(o.source={...o.source,windowMs:s}),o},Fi=(e,t)=>{let s=he(e,"trimClip");if(!t||typeof t!="object")throw new Error("trimClip: options must include clipId and startMs or endMs");let n=Ce(s,t.clipId,"trimClip");if(t.startMs===void 0&&t.endMs===void 0)throw new Error("trimClip: give startMs, endMs, or both");let i=Number(n.start)||0,o=De(n),r=i+o,l=t.startMs===void 0?i:Ue("trimClip",t.startMs,"startMs"),c=t.endMs===void 0?r:Ue("trimClip",t.endMs,"endMs");if(l<i||l>=r)throw new Error(`trimClip: startMs (${l}) must be within the clip (${i}..${r})`);if(c<=i||c>r)throw new Error(`trimClip: endMs (${c}) must be within the clip (${i}..${r})`);if(c<=l)throw new Error("trimClip: endMs must be greater than startMs");let m=c-l,f=oe(s),y=structuredClone(s),g=Number(n.in)||0,x=null;if(n.type==="captions"){let _=Mm(n,l-i,m);_&&(_.start=l,_.duration=m,x=_),y.layers=y.layers.filter(w=>w.id!==n.id||x!==null).map(w=>w.id===n.id&&x?x:w)}else{let _=ge(n);_.start=l,_.duration=m,Sm(_,i,l,c,g),x=_,y.layers=y.layers.map(w=>w.id===n.id?x:w)}let M=Jt(y);return y.meta={...y.meta,duration:M||f},{timeline:y,summary:{clipId:String(n.id),before:f,after:oe(y),startMs:l,endMs:c}}},Ni=(e,t)=>{let s=he(e,"moveClip");if(!t||typeof t!="object")throw new Error("moveClip: options must include clipId and toMs");let n=Ce(s,t.clipId,"moveClip"),i=Ae("moveClip",t.toMs,"toMs"),o;if(t.layerId!==void 0){if(typeof t.layerId!="string"||t.layerId.length===0)throw new Error("moveClip: layerId must be a non-empty string");let y=ht(s).find(g=>g.id===t.layerId);if(!y)throw new Error(`moveClip: no layer with id "${t.layerId}"`);if(y.type!=="group")throw new Error(`moveClip: layer "${t.layerId}" is not a group layer`);o=t.layerId}let r=oe(s),l=Number(n.start)||0,c=structuredClone(s),m=ge(n);m.start=i,o!==void 0&&(m.parentId=o),c.layers=c.layers.map(y=>y.id===n.id?m:y);let f=Jt(c);return c.meta={...c.meta,duration:Math.max(r,f)},{timeline:c,summary:{clipId:String(n.id),fromMs:l,toMs:i,layerId:o??null,before:r,after:oe(c)}}},Vi=(e,t)=>{let s=he(e,"addText");if(!t||typeof t!="object")throw new Error("addText: options must include text, atMs and lengthMs");if(typeof t.text!="string"||t.text.trim().length===0)throw new Error("addText: text must be a non-empty string");let n=Ae("addText",t.atMs,"atMs"),i=Ue("addText",t.lengthMs,"lengthMs");if(i<=0)throw new Error("addText: lengthMs must be greater than zero");let o=oe(s),r=structuredClone(s),l=ls(r),c=jt(l,"text"),f={...ce.text.defaults(),id:c,start:n,duration:i,text:t.text};return r.layers=[...r.layers,f],r.meta={...r.meta,duration:Math.max(o,n+i)},{timeline:r,summary:{clipId:c,text:t.text,atMs:n,lengthMs:i,before:o,after:oe(r)}}},qi=(e,t)=>{let s=he(e,"reframe");if(!t||typeof t!="object")throw new Error("reframe: options must include format");let n=String(t.format||""),i=Ea.find(m=>m.hint===n&&m.kinds.includes("video"));if(!i||!["9:16","1:1","16:9"].includes(n))throw new Error(`reframe: unknown format "${n}" (use "9:16", "1:1" or "16:9")`);let o=Number(s.meta.width)||0,r=Number(s.meta.height)||0,l=oe(s),c=structuredClone(s);return c.meta={...c.meta,width:i.w,height:i.h},{timeline:c,summary:{format:n,width:i.w,height:i.h,from:{width:o,height:r},to:{width:i.w,height:i.h},before:l,after:oe(c)}}};var hl=e=>/[.!?]["')\]]?$/.test(e.trim()),Tm=e=>{if(typeof e=="string")return e.split(/\s+/).map(dn).filter(Boolean);if(Array.isArray(e))return e.flatMap(t=>typeof t=="string"?t.split(/\s+/):[]).map(dn).filter(Boolean);throw new Error("findMoments: words must be a string or an array of strings")},Bi=(e,t)=>{let s=Te(e,"findMoments"),n=Tm(t);if(!n.length)throw new Error("findMoments: words must not be empty");let i=s.words.map(r=>dn(r.text)),o=[];for(let r=0;r<=i.length-n.length;r+=1){let l=!0;for(let x=0;x<n.length;x+=1)if(i[r+x]!==n[x]){l=!1;break}if(!l)continue;let c=r+n.length-1,m=r;for(;m>0&&!hl(s.words[m-1].text);)m-=1;let f=c;for(;f<s.words.length-1&&!hl(s.words[f].text);)f+=1;let y=Math.round(s.words[r].start*1e3),g=Math.round(s.words[c].end*1e3);o.push({startMs:y,endMs:g,atMs:y,ms:y,startIndex:r,endIndex:c,text:s.words.slice(r,c+1).map(x=>x.text).join(" "),sentence:s.words.slice(m,f+1).map(x=>x.text).join(" ")}),r=c}return o};var yl=null,vl=e=>{yl=e==null||e===""?null:String(e)},ee=e=>e!==null&&typeof e=="object"?e:{},Ee=(e,t)=>{let s=e[t];return typeof s=="string"?s:""},te=(e,t)=>{let s=Ee(e,t).trim();if(s.length===0)throw new Error(`${t} is required`);return s},Le=(e,t)=>{let s=e[t];if(typeof s!="number"||!Number.isFinite(s))throw new Error(`${t} must be a number`);return s},mn=(e,t)=>{let s=e[t];if(s!=null){if(typeof s!="number"||!Number.isFinite(s))throw new Error(`${t} must be a number`);return s}},He=e=>Math.round(e*1e3),gl=e=>{let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},bl=e=>{let t=e?.meta?.duration;return typeof t=="number"&&Number.isFinite(t)?t:0},Cm=e=>(e?.layers??[]).map(t=>({id:t.id,type:t.type,start:t.start??0,duration:t.duration??0,...typeof t.text=="string"?{text:t.text}:{}})),Em=e=>({slug:e.slug,name:e.name,kind:e.kind||"video",updatedAt:e.updatedAt??null}),ds=(e,t)=>(e.layers??[]).find(s=>s&&s.id===t),Im=120,Ui=e=>{if(!e)return[];let t=Number(e.start)||0,s=e.type==="audio"&&e.out!=null?Number(e.out)-(Number(e.in)||0):Number(e.duration)||0;return s>0?[{startMs:t,endMs:t+s}]:[]},Am=(e,t,s)=>{let n=ee(t);if(e==="tighten_pauses")return(Array.isArray(n.pauses)?n.pauses:[]).flatMap(o=>{let r=Number(ee(o).at);return Number.isFinite(r)?[{startMs:r,endMs:r+Im}]:[]});if(e==="split_at")return(Array.isArray(n.clips)?n.clips:[]).flatMap(o=>{let r=ee(o);return[r.clipId,r.newClipId].filter(c=>typeof c=="string").flatMap(c=>Ui(ds(s,String(c))))});if(e==="trim_clip"||e==="move_clip"||e==="set_volume"||e==="add_text"){let i=typeof n.clipId=="string"?n.clipId:"";return i?Ui(ds(s,i)):[]}return[]},Pm=(e,t,s)=>{let n=Array.isArray(s)?s.filter(l=>Number.isInteger(l)):[],i=[...new Set(n)].sort((l,c)=>l-c),o=[];for(let l=0;l<i.length;){let c=l;for(;c+1<i.length&&i[c+1]===i[c]+1;)c+=1;o.push(...gt(e,t,{from:i[l],to:i[c]})),l=c+1}o.sort((l,c)=>l.startMs-c.startMs);let r=[];for(let l of o){let c=r[r.length-1];c&&l.startMs<=c.endMs?c.endMs=Math.max(c.endMs,l.endMs):r.push({...l})}return r},wl=(e,t={})=>{let s=t.history??Gr,n=t.library??Ma,i=t.projectFile??Jr,o=t.reverted??fi,r=new Map,l=new Set,c=async w=>{let u=r.get(w);if(u!==void 0)return u;for(let p of await e.listProjects({kinds:["video"]})){let h=await e.renderStatus(p.slug);if(h.rendering===w||(h.renders??[]).some(v=>v.id===w))return p.slug}return null},m=async w=>{if(!l.has(w)){l.add(w);try{await s.loadHistory(i(w,"history.json"))}catch{}}},f=w=>i(w,"timeline.json"),y=w=>i(w,"history.json"),g=async w=>{let u=await e.readProject({slug:w});if(!u.timeline)throw new Error(`project "${w}" has no timeline`);return u.timeline},x=async w=>{let u=typeof w.src=="string"?w.src:"",p=u.length>0?n.libraryHashFromUri(u):null;if(!p)return{words:[]};let h=await n.readTranscript(p);return h&&Array.isArray(h.words)?{words:h.words.map(v=>({text:String(v.text),start:Number(v.start),end:Number(v.end)}))}:{words:[]}},M=async(w,u)=>{if(u.length>0){let p=ds(w,u);if(!p)throw new Error(`no clip with id "${u}"`);return{layer:p,transcript:await x(p)}}for(let p of w.layers??[]){if(!p||p.type!=="video"&&p.type!=="audio")continue;let h=await x(p);if(h.words.length>0)return{layer:p,transcript:h}}throw new Error("no clip with a transcript in this project")},_=async(w,u,p)=>{await m(w);let h=await g(w),v=bl(h),k=await p(h),$=bl(k.timeline),b=yl,T=b!==null?"carlos":"tool",j=f(w);await s.snapshot([j],u,()=>e.writeTimeline({slug:w,timeline:k.timeline}),{author:T,task:b,summary:k.summary}),await s.saveHistory(y(w)),o.emit({uri:j});let S=k.ranges??Am(u,k.summary,k.timeline);cl({ranges:S,label:u,by:T});let I=s.steps().at(-1),O=I===void 0?{}:{undo:{tool:"undo_changes",input:{slug:w,since:I.id}}};return{changed:u,before:gl(v),after:gl($),summary:k.summary,...O}};return[{name:"list_projects",title:"List video projects",description:"List the person's video projects, newest first.",input:{},annotations:{readOnly:!0},execute:async()=>({projects:(await e.listProjects({kinds:["video"]})).map(Em)})},{name:"describe_project",title:"Describe a video project",description:"Read a video project's layers, duration and canvas size by its slug.",input:{slug:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=await e.readProject({slug:u}),h=p.timeline?.meta;return{slug:p.slug,name:p.project.name,kind:p.project.kind||"video",duration:h?.duration??0,size:{width:h?.width??0,height:h?.height??0},layers:Cm(p.timeline)}}},{name:"make_project",title:"Make a video project",description:"Create a video project, blank or from a template, and answer its slug.",input:{name:d.string({required:!0}),template:d.string(),format:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=Ee(u,"template").trim(),h=Ee(u,"format").trim(),v=await e.createProject({name:Ee(u,"name").trim(),kind:"video",...p.length>0?{templateId:p}:{},...h.length>0?{format:h}:{}});return{slug:v.slug,kind:v.kind||"video",ok:v.ok!==!1}}},{name:"render",title:"Render a video",description:"Start rendering a video project in the app; it runs in the background and takes time. Answer its render id and poll render_status for completion.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=e.startProjectRender({slug:u});return r.set(p.id,u),{id:p.id,slug:u,started:p.started!==!1}}},{name:"render_status",title:"Render status",description:"Report whether a render has finished, and its entry once it has, by the id a render call answered.",input:{id:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=Ee(ee(w),"id").trim(),p=await c(u);if(p===null)return{id:u,slug:null,rendering:!1,render:null};await m(p);let h=await e.renderStatus(p);return{id:u,slug:p,rendering:h.rendering===u,render:(h.renders??[]).find(v=>v.id===u)??null}}},{name:"read_transcript",title:"Read a video's transcript",description:"Read the words of a clip's transcript, with their indexes and times in seconds.",input:{slug:d.string({required:!0}),clip:d.string()},annotations:{readOnly:!0},execute:async w=>{let u=ee(w),p=te(u,"slug");await m(p);let h=await g(p),{layer:v,transcript:k}=await M(h,Ee(u,"clip").trim());return{slug:p,clip:v.id,words:k.words.map(($,b)=>({index:b,text:$.text,start:$.start,end:$.end}))}}},{name:"find_moments",title:"Find moments in a video",description:"Find where a word or phrase is said in the project's transcript, with each match's time and sentence.",input:{slug:d.string({required:!0}),words:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=u.words,v=Array.isArray(h)?h.filter(j=>typeof j=="string"):typeof h=="string"?h:"";if(Array.isArray(v)&&v.length===0||typeof v=="string"&&v.trim().length===0)throw new Error("words is required");await m(p);let k=await g(p),{layer:$,transcript:b}=await M(k,""),T=Bi(b,v);return{slug:p,clip:$.id,moments:T.map(j=>({start:j.startMs/1e3,end:j.endMs/1e3,at:j.atMs/1e3,startIndex:j.startIndex,endIndex:j.endIndex,text:j.text,sentence:j.sentence}))}}},{name:"list_changes",title:"List a video's changes",description:"Read a project's history: each change, its id, label, who made it, its task, time and summary.",input:{slug:d.string({required:!0})},annotations:{readOnly:!0},execute:async w=>{let u=te(ee(w),"slug");return await m(u),{slug:u,changes:s.steps().map(p=>({id:p.id,label:p.label,author:p.author,task:p.task,time:p.time,summary:p.summary}))}}},{name:"remove_fillers",title:"Remove filler words",description:"Cut the filler words (um, uh, tipo, n\xE9\u2026) from the clip's transcript and the same spans from the timeline.",input:{slug:d.string({required:!0}),language:d.string(),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=Ee(u,"language").trim(),v=Ee(u,"clip").trim();return _(p,"remove_fillers",async k=>{let $=await M(k,v),b=ji(k,{clipId:String($.layer.id),transcript:$.transcript,...h.length>0?{language:h}:{}});return{...b,ranges:Pm($.transcript,$.layer,ee(b.summary).indexes)}})}},{name:"tighten_pauses",title:"Tighten long pauses",description:"Shorten every pause longer than a length to a kept length, in seconds.",input:{slug:d.string({required:!0}),longer_than:d.number({required:!0}),keep:d.number({required:!0}),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=He(Le(u,"longer_than")),v=He(Le(u,"keep")),k=Ee(u,"clip").trim();return _(p,"tighten_pauses",async $=>{let b=await M($,k);return Oi($,{clipId:String(b.layer.id),transcript:b.transcript,longerThanMs:h,keepMs:v})})}},{name:"cut_words",title:"Cut words",description:"Cut the transcript words from one word index to another and their video; captions follow.",input:{slug:d.string({required:!0}),from:d.number({required:!0}),to:d.number({required:!0}),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=Le(u,"from"),v=Le(u,"to");if(!Number.isInteger(h)||!Number.isInteger(v))throw new Error("from and to must be whole word indexes");let k=Ee(u,"clip").trim();return _(p,"cut_words",async $=>{let b=await M($,k);return{...Ri($,{clipId:String(b.layer.id),transcript:b.transcript,from:h,to:v}),ranges:gt(b.transcript,b.layer,{from:h,to:v})}})}},{name:"cut_range",title:"Cut a span of time",description:"Cut a span of time from every layer and ripple what follows left.",input:{slug:d.string({required:!0}),start:d.number({required:!0}),end:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=He(Le(u,"start")),v=He(Le(u,"end"));return _(p,"cut_range",k=>{let $=pn(k,{startMs:h,endMs:v});return{...$,ranges:[{startMs:h,endMs:Math.min(v,$.summary.before)}]}})}},{name:"duck_music",title:"Duck music under the voice",description:"Lower the music bed under the voice's words by decibels, ramping down before and up after each span.",input:{slug:d.string({required:!0}),db:d.number(),music:d.string(),clip:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=mn(u,"db")??12,v=Ee(u,"music").trim(),k=Ee(u,"clip").trim();return _(p,"duck_music",async $=>{let b=await M($,k),T=String(b.layer.id),j;if(v.length>0){if(!ds($,v))throw new Error(`no clip with id "${v}"`);j=[v]}else if(j=($.layers??[]).filter(O=>O&&O.type==="audio"&&String(O.id)!==T).map(O=>String(O.id)),j.length===0)throw new Error("no music layer in this project; give music");let S=$,I=null;for(let O of j){let z=Di(S,{musicClipId:O,voiceClipId:T,transcript:b.transcript,db:h});S=z.timeline,I=z.summary}return{timeline:S,summary:{...I??{},clips:j.length},ranges:j.flatMap(O=>Ui(ds(S,O)))}})}},{name:"split_at",title:"Split at a time",description:"Split every clip crossing a time in two, keeping both halves on the same source frames.",input:{slug:d.string({required:!0}),time:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=He(Le(u,"time"));return _(p,"split_at",v=>zi(v,{atMs:h}))}},{name:"trim_clip",title:"Trim a clip",description:"Move a clip's start and/or end to new timeline times in seconds.",input:{slug:d.string({required:!0}),clip:d.string({required:!0}),start:d.number(),end:d.number()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"clip"),v=mn(u,"start"),k=mn(u,"end");if(v===void 0&&k===void 0)throw new Error("give start, end, or both");let $={clipId:h,...v!==void 0?{startMs:He(v)}:{},...k!==void 0?{endMs:He(k)}:{}};return _(p,"trim_clip",b=>Fi(b,$))}},{name:"move_clip",title:"Move a clip",description:"Move a clip to a new start time in seconds.",input:{slug:d.string({required:!0}),clip:d.string({required:!0}),to:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"clip"),v=He(Le(u,"to"));return _(p,"move_clip",k=>Ni(k,{clipId:h,toMs:v}))}},{name:"set_volume",title:"Set a clip's volume",description:"Set a clip's volume in decibels.",input:{slug:d.string({required:!0}),clip:d.string({required:!0}),db:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"clip"),v=Le(u,"db");return _(p,"set_volume",k=>Li(k,{clipId:h,db:v}))}},{name:"add_text",title:"Add a text layer",description:"Add a title or caption of its own at a time in seconds for a length in seconds.",input:{slug:d.string({required:!0}),text:d.string({required:!0}),at:d.number({required:!0}),length:d.number({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"text"),v=He(Le(u,"at")),k=He(Le(u,"length"));return _(p,"add_text",$=>Vi($,{text:h,atMs:v,lengthMs:k}))}},{name:"reframe",title:"Reframe the stage",description:"Change the video's format: 9:16, 1:1 or 16:9.",input:{slug:d.string({required:!0}),format:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=te(u,"format");return _(p,"reframe",v=>qi(v,{format:h}))}},{name:"undo",title:"Undo a video change",description:"Undo the project's last change and answer what was undone.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=s.steps(),h=await s.undo(),v=h?p[p.length-1]??null:null;return h&&(await s.saveHistory(y(u)),o.emit({uri:f(u)})),{slug:u,undone:v?v.label:null}}},{name:"redo",title:"Redo a video change",description:"Redo the last undone change of the project and answer what was redone.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=te(ee(w),"slug");await m(u);let p=await s.redo(),h=p?s.steps():[],v=p?h[h.length-1]??null:null;return p&&(await s.saveHistory(y(u)),o.emit({uri:f(u)})),{slug:u,redone:v?v.label:null}}},{name:"undo_changes",title:"Undo several video changes",description:"Undo every change since a step id, or every change of Carlos's task, and answer how many were undone.",input:{slug:d.string({required:!0}),since:d.number(),task:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async w=>{let u=ee(w),p=te(u,"slug"),h=mn(u,"since"),v=Ee(u,"task").trim();if(h===void 0&&v.length===0)throw new Error("undo_changes: give since or task");if(h!==void 0&&v.length>0)throw new Error("undo_changes: give since or task, not both");await m(p);let k=h!==void 0?await s.undoSince(h):await s.undoTask(v);return k>0&&(await s.saveHistory(y(p)),o.emit({uri:f(p)})),{slug:p,undone:k}}},{name:"delete_project",title:"Delete a video project",description:"Delete a video project and its files. This asks the person first.",input:{slug:d.string({required:!0})},annotations:{readOnly:!1,consequential:!0},execute:async w=>{let u=te(ee(w),"slug");return await m(u),await e.deleteProject(u),{slug:u,deleted:!0}}}]};var at="Videos",fn="Projects",xl=6,We=null,X={open:le(!1),audio:le("none"),state:le(null),error:le(""),unavailable:le(""),busy:le(!1)},Xe=null,kl=ae();kl.on(e=>{X.state.value=e===null?null:fe(e)});var us=null,_l=ae();_l.on(e=>{if(us===null)return;let t=fe(e);if(me(t.output)!==us.output)return;let s=typeof t.pct=="number"?t.pct:0;us.onProgress(Math.max(0,Math.min(1,s/100)))});var Sl=ae();Sl.on(e=>{let t=fe(e),s=me(t.task),n=t.acting===!0;vl(n?s:null)});var Ml=e=>e instanceof Error?e.message:String(e),$l=(e,t,s)=>{let n=new ln(s,at),i=new Map,o=f=>{let y=i.get(f);if(y!==void 0)return y;let g=n.libraryHashFromUri(f);if(g!==null)return g;let x=/\/library\/([a-f0-9]+)\b/i.exec(f)??/\/media\/_library\/([a-f0-9]+)\b/i.exec(f);return x?x[1]:null},r=async()=>{if(e===null||!t)return[];try{let f=fe(await e.request("library.list",[{limit:200}]));return(Array.isArray(f.items)?f.items:[]).map(g=>{let x=fe(g),M=me(x.hash),_=me(x.url),w=me(x.name)||me(x.title)||M,u=rs(w);return i.set(_,M),{uri:_,hash:M,name:w,title:me(x.title)||w,kind:me(x.kind)||ss(u),ext:u,size:typeof x.size=="number"?x.size:0,mimeType:me(x.mime)||Mt(u),...typeof x.width=="number"?{width:x.width}:{},...typeof x.height=="number"?{height:x.height}:{},...typeof x.duration=="number"?{duration:x.duration}:{}}})}catch{return[]}},l=async f=>{let y=me(f.url),g=me(f.name)||me(f.title)||"asset";if(y==="")return null;try{let M=await(await fetch(y)).blob(),_=rs(g),w=new File([M],g.includes(".")?g:`${g}.${_}`,{type:M.type||Mt(_)});return{uri:await n.importToLibrary(w),kind:ss(_),ext:_,name:g}}catch{return null}};return{library:{importToLibrary:f=>n.importToLibrary(f),removeFromLibrary:f=>n.removeFromLibrary(f),async mediaItems(){let[f,y]=await Promise.all([r(),n.mediaItems()]);return[...f,...y]},libraryHashFromUri:o,async readTranscript(f){let y=o(f)??f;if(e!==null&&t&&Ii(e,"library:read"))try{let g=await e.request("library.transcript",[{hash:y}]);if(g!==null&&typeof g=="object")return g}catch{}return await n.readTranscript(f)},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null||!t)return[];try{let f=fe(await e.request("media.pick",[{kinds:["image","video","audio"]}])),y=Array.isArray(f.items)?f.items:[],g=[];for(let x of y){let M=await l(fe(x));M!==null&&g.push(M)}return g}catch{return[]}}}},Hi=async()=>{if(Xe!==null)try{let e=await Xe.request("capture.state",[]);X.state.value=e===null?null:fe(e)}catch{}},Rm=()=>{X.error.value="",X.state.value=null,X.open.value=!0,X.unavailable.value===""&&Hi()},Wi=()=>{X.open.value=!1},Tl=async()=>{if(!(Xe===null||X.unavailable.value!==""||X.busy.value)){X.error.value="",X.busy.value=!0;try{await Xe.request("capture.start",[{audio:X.audio.value}]),await Hi()}catch(e){X.error.value=Ml(e)}finally{X.busy.value=!1}}},jm=async(e,t)=>{if(e===""||Xe===null)throw new Error("the recording was not written");let s=fe(await Xe.request("files.read",[{path:e,as:"bytes"}])),n=me(s.data);if(n==="")throw new Error("the recording came back empty");let i=Ei(n),o=rs(e),r=new Blob([i.buffer],{type:Mt(o)});await R.addRecording({blob:r,durationMs:Math.max(1,Math.round(t*1e3)),ext:o})},Cl=async()=>{if(!(Xe===null||X.busy.value)){X.error.value="",X.busy.value=!0;try{let e=fe(await Xe.request("capture.stop",[])),t=me(e.path),s=typeof e.seconds=="number"?e.seconds:Number(e.seconds)||0;await jm(t,s),X.state.value=null,X.open.value=!1}catch(e){X.error.value=Ml(e)}finally{X.busy.value=!1}}},Om=(e,t)=>async(s,n)=>{let i="transcode-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),o=`${at}/${fn}/${i}.mp4`,r=`${at}/${fn}/${i}-aac.mp4`;us=n===void 0?null:{output:r,onProgress:n};try{await t.write(o,s),await e.request("media.transcode",[{path:o,to:r}]);let l=await t.readBlob(r);if(l===null)throw new Error("the transcoded file came back empty");return l}finally{us=null;try{await t.delete(o)}catch{}try{await t.delete(r)}catch{}}},Dm=async()=>{let e=new os,t=$l(null,!1,e);di({files:e,root:at,media:fn,config:{title:"Video",folders:[at]},library:t.library}),await ll(e,at);let s=await sn();if(Xr({openScreenRecorder:Rm}),s===null){X.unavailable.value="Screen recording needs carlOS.";return}let n=await rl(s);if(n<xl?X.unavailable.value="Screen recording needs carlOS API level 6.":(X.unavailable.value="",Xe=s,It(s.port,{"capture.state":kl,"media.transcode":_l,...n>=7?{"assistant.acting":Sl}:{}}),Hi()),n<xl||!Ii(s,"files:videos"))return;let i=al(s),o=$l(s,!0,i);di({files:i,root:at,media:fn,config:{title:"Video",folders:[at]},library:o.library,transcode:Om(s,i)}),We!==null&&(We.pick=o.pick)},Ki=()=>(We!==null||(We={ready:Promise.resolve(),pick:null},We.ready=Dm()),We.ready),El=async()=>(await Ki(),We?.pick===null||We===null?[]:await We.pick());var Il=typeof window>"u"?null:tl({id:"video",name:"Video"});Il!==null&&Reflect.set(window,"__dev",Il);typeof window<"u"&&await Ki();if(typeof window<"u"){let e=await sn();e!==null&&sl(e)}var Al=Wa({name:"video",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:an(rn("night"))});var Lm=e=>{let t=Object.entries(e);if(!t.some(([,n])=>n.sync))return e;let s=Object.fromEntries(t.map(([n,i])=>[n,i.sync?{...i,attribute:!1}:i]));return!s.dataPending&&t.some(([,n])=>n.sync&&n.query)&&(s.dataPending=d.boolean({defaultValue:!1})),s},Pl={name:"syncProps",props:Lm,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let s=e;e.$own(Object.entries(t.properties||{}).filter(([,n])=>n.sync).map(([n,i])=>Pr({store:e.$state,key:n,prop:i,host:s}).unbind))}}};re.use(Pl);var zm=e=>typeof e=="function"&&e.prototype instanceof re,B=(e,t)=>{if(zm(t)){re.register(e,t);return}re.define(t)};var Rl=P({tag:"carlos-sheet",style:!0,props:{open:!1,title:"",caption:"",grip:!1},events:{close:d.object({})},connected(){let e=null,t=i=>{!(i.target instanceof Element)||i.target.closest("[part~=carlos-sheet-grip]")===null||(e={id:i.pointerId,y:i.clientY})},s=i=>{if(e===null||i.pointerId!==e.id)return;let o=i.clientY-e.y;e=null,o>24&&this._close()},n=i=>{i.key!=="Escape"||!this.open||(i.preventDefault(),this._close())};this.addEventListener("pointerdown",t),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),document.addEventListener("keydown",n),this.$own(()=>{this.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),document.removeEventListener("keydown",n)})},_close(){this.open&&(this.open=!1,this.$emit("close",{}))},render(){return this.open?a`
      <div part="carlos-sheet-overlay">
        <div part="carlos-sheet-scrim" @click=${()=>this._close()}></div>
        <div class="on-layer" part="carlos-sheet-panel">
          ${this.grip===!0?a`<div part="carlos-sheet-grip"></div>`:D}
          ${this.title?a`<div part="carlos-sheet-title">${this.title.split(/(?=”)/).map(e=>e)}</div>`:D}
          ${this.caption?a`<div part="carlos-sheet-caption">${this.caption}</div>`:D}
          <slot part="carlos-sheet-body"></slot>
          <slot name="actions" part="carlos-sheet-actions"></slot>
        </div>
      </div>
    `:D}});var jl=P({tag:"lc-badge",props:{variant:"default",size:"md",outline:d.boolean(),soft:d.boolean(),dot:d.boolean(),corner:d.boolean(),place:d.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:d.boolean(),secondary:d.boolean(),success:d.boolean(),danger:d.boolean(),warning:d.boolean(),info:d.boolean()},style:!0});var Ol=P({tag:"lc-container",style:!0,props:{padding:d.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:d.string({enum:["visible","hidden","auto","scroll"]}),variant:d.string({enum:["default","filled","outlined","elevated"]})}});var hn=({handle:e,enabled:t,capture:s=!0,touchFallback:n=!1,mouse:i=!0,multiple:o=!1}={})=>pe({props:{_drag:d.object({reactive:!1,defaultValue:null}),_dragRaf:d.number({reactive:!1,defaultValue:0})},connected(){let r=this,l=$=>{if(!e)return!0;let b=$.composedPath(),T=b.indexOf(this);for(let j of T===-1?b:b.slice(0,T+1))if(j instanceof Element&&j.matches(e))return!0;return!1},c=new Map,m=new Set,f=()=>{let $=c.values().next();this._drag=$.done?null:$.value,$.done?this.removeAttribute("dragging"):this.setAttribute("dragging","")},y=$=>{if(!m.delete($))return;let b=c.get($);if(!b)return;let T={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:$,time:b.time};r.onDragMove?.(T)},g=()=>{this._dragRaf=0;for(let $ of m){let b=c.get($);if(!b)continue;let T={dx:b.dx,dy:b.dy,x:b.x,y:b.y,pointerId:$,time:b.time};r.onDragMove?.(T)}m.clear()},x=($,b,T,j)=>{let S={pointerId:$,startX:b,startY:T,x:b,y:T,dx:0,dy:0,time:j.timeStamp};c.set($,S),f();let I={x:b,y:T,event:j,pointerId:$,time:j.timeStamp};r.onDragStart?.(I)},M=($,b,T,j)=>{let S=c.get($);S&&(S.x=b,S.y=T,S.dx=b-S.startX,S.dy=T-S.startY,S.time=j,m.add($),!this._dragRaf&&(this._dragRaf=requestAnimationFrame(g)))},_=($,b,T,j,S)=>{let I=c.get($);if(!I)return;y($),c.delete($),m.size===0&&this._dragRaf&&(cancelAnimationFrame(this._dragRaf),this._dragRaf=0);let O=T??I.x,z=j??I.y,q=S??I.time;f();let H={dx:O-I.startX,dy:z-I.startY,x:O,y:z,cancelled:b,pointerId:$,time:q};r.onDragEnd?.(H)},w=null,u=()=>{w?.(),w=null},p=($,b,T)=>{let j=c.get($);return!!(j&&r.dragYields?.({dx:b-j.startX,dy:T-j.startY}))},h=($=>{let b=$;if(c.has(b.pointerId)){if(p(b.pointerId,b.clientX,b.clientY)){_(b.pointerId,!0),c.size===0&&u();return}M(b.pointerId,b.clientX,b.clientY,b.timeStamp)}}),v=($=>{let b=$;c.has(b.pointerId)&&(s&&this.hasPointerCapture(b.pointerId)&&this.releasePointerCapture(b.pointerId),_(b.pointerId,$.type==="pointercancel",b.clientX,b.clientY,b.timeStamp),c.size===0&&u())}),k=($=>{let b=$;!o&&c.size>0||c.has(b.pointerId)||t&&!this[t]||n&&b.pointerType==="touch"||b.pointerType==="mouse"&&(!i||b.button!==0)||l($)&&($.preventDefault(),s?this.setPointerCapture(b.pointerId):w||(document.addEventListener("pointermove",h),document.addEventListener("pointerup",v),document.addEventListener("pointercancel",v),w=()=>{document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",v),document.removeEventListener("pointercancel",v)}),x(b.pointerId,b.clientX,b.clientY,$))});if(this.addEventListener("pointerdown",k),this.$own(()=>this.removeEventListener("pointerdown",k)),s&&(this.addEventListener("pointermove",h),this.addEventListener("pointerup",v),this.addEventListener("pointercancel",v),this.$own(()=>{this.removeEventListener("pointermove",h),this.removeEventListener("pointerup",v),this.removeEventListener("pointercancel",v)})),n){let b=(S=>{let I=S;c.size||I.touches.length!==1||t&&!this[t]||l(S)&&x(-1,I.touches[0].clientX,I.touches[0].clientY,S)}),T=(S=>{let I=S;if(!c.has(-1))return;let{clientX:O,clientY:z}=I.touches[0];if(p(-1,O,z)){_(-1,!0);return}I.preventDefault(),M(-1,O,z,S.timeStamp)}),j=(S=>{let I=S;if(!c.has(-1))return;let O=I.changedTouches[0];O&&M(-1,O.clientX,O.clientY,S.timeStamp),_(-1,S.type==="touchcancel")});this.addEventListener("touchstart",b,{passive:!0}),this.addEventListener("touchmove",T,{passive:!1}),this.addEventListener("touchend",j),this.addEventListener("touchcancel",j),this.$own(()=>{this.removeEventListener("touchstart",b),this.removeEventListener("touchmove",T),this.removeEventListener("touchend",j),this.removeEventListener("touchcancel",j)})}this.$own(()=>{u(),this._dragRaf&&cancelAnimationFrame(this._dragRaf),this._dragRaf=0,c.clear(),m.clear(),this._drag=null})}});var Dl=P({mixins:[hn({enabled:"resizable"})],tag:"lc-divider",style:!0,props:{label:d.string(),vertical:d.boolean(),resizable:!1,key:d.string(),minPrev:0,minNext:0,maxPrev:0,maxNext:0,prevSize:d.number({sync:"local",scope:"key"}),nextSize:d.number({sync:"local",scope:"key"}),_prevElem:d.object({reactive:!1,defaultValue:null}),_nextElem:d.object({reactive:!1,defaultValue:null}),_start:d.object({reactive:!1,defaultValue:null})},firstUpdated(){this._restoreSizes()},_clamp(e,t,s){let n=Math.max(e,t||0);return s?Math.min(n,s):n},_restoreSizes(){if(!this.key)return;let e=this.previousElementSibling,t=this.nextElementSibling;e&&this.prevSize&&(e.style.flexBasis=`${this._clamp(this.prevSize,this.minPrev,this.maxPrev)}px`),t&&this.nextSize&&(t.style.flexBasis=`${this._clamp(this.nextSize,this.minNext,this.maxNext)}px`)},onDragStart(){let e=this.previousElementSibling,t=this.nextElementSibling;this._prevElem=e,this._nextElem=t,this._start={prevW:e?e.offsetWidth:0,nextW:t?t.offsetWidth:0,prevH:e?e.offsetHeight:0,nextH:t?t.offsetHeight:0}},onDragMove({dx:e,dy:t}){let s=this._start;if(!s||!this._prevElem||!this._nextElem)return;let n=this.vertical?e:t,i=(this.vertical?s.prevW:s.prevH)+(this.vertical?s.nextW:s.nextH),o=this._clamp((this.vertical?s.prevW:s.prevH)+n,this.minPrev,this.maxPrev),r=i-o;(r<(this.minNext||0)||this.maxNext&&r>this.maxNext)&&(r=this._clamp(r,this.minNext,this.maxNext),o=i-r),!(o<=0||r<=0)&&(this._prevElem.style.flexBasis=`${o}px`,this._nextElem.style.flexBasis=`${r}px`)},onDragEnd(){if(this.key){let e=this.vertical?"offsetWidth":"offsetHeight";this._prevElem&&(this.prevSize=this._prevElem[e]),this._nextElem&&(this.nextSize=this._nextElem[e])}this._start=null,this._prevElem=null,this._nextElem=null},render(){return this.label?a`<span>${this.label}</span>`:null}});var Ll=P({tag:"lc-draggable",style:!0,props:{"dragged-id":d.string(),handle:"",target:d.string(),onDragged:d.function(),_lastDownTarget:d.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(s=>this.handleDragStart(s)),t=(s=>this.handleDragEnd(s));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let s=(n=>{this._lastDownTarget=n.target});this.addEventListener("mousedown",s,!0),this.$own(()=>this.removeEventListener("mousedown",s,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var zl=P({tag:"lc-droparea",style:!0,props:{_dropIndex:d.number({reactive:!1,defaultValue:-1}),onDropped:d.function(),"droparea-id":d.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),s=this.handleDragEnter.bind(this),n=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",s),this.addEventListener("dragleave",n),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",s),this.removeEventListener("dragleave",n)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),s=this["droparea-id"],n={draggedId:t,targetId:s,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(n),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),s=this.direction==="horizontal",n=t.length;for(let l=0;l<t.length;l++){let c=t[l].getBoundingClientRect();if(s){let m=c.left+c.width/2;if(e<m){n=l;break}}else{let m=c.top+c.height/2;if(e<m){n=l;break}}}this._dropIndex=n;let i=this.getBoundingClientRect(),o;if(t.length===0)o=4;else if(n<t.length){let l=t[n].getBoundingClientRect();o=s?l.left-i.left:l.top-i.top}else{let c=t[t.length-1].getBoundingClientRect();o=s?c.right-i.left:c.bottom-i.top}let r=s?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(r,`${o}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Fl=P({tag:"lc-flex",style:!0,props:{direction:d.string({defaultValue:"row",enum:["row","column","row-reverse","column-reverse"]}),gap:d.string({enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:d.string({defaultValue:"stretch",enum:["start","center","end","stretch","baseline"]}),justify:d.string({defaultValue:"start",enum:["start","center","end","space-between","space-around","space-evenly"]}),wrap:d.string({defaultValue:"nowrap",enum:["wrap","nowrap","wrap-reverse"]})}});var Yi=/^[a-z][a-z0-9-]*$/,Fm=/stroke-width="[\d.]+"/g;var Nm=({body:e,width:t,height:s},{solid:n=!1,bold:i=!1}={})=>{let o=e.replaceAll("currentColor","#000"),r=n?o.replaceAll('fill="none"','fill="#000"'):o,l=i?r.replace(Fm,'stroke-width="2.5"'):r;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${s}">${l}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},Vm=({body:e})=>e.includes('fill="none"'),qm=({body:e})=>/stroke-width="[\d.]+"/.test(e),Nl=(e,t,{solid:s=!1,bold:n=!1}={})=>{if(!Yi.test(e)||s&&!Vm(t)||n&&!qm(t))return"";let i=`:where(.lc-icon,lc-icon)[name="${e}"]${s?"[solid]":""}${n?"[bold]":""}`,o=Nm(t,{solid:s,bold:n});return s||n?`${i}{--lc-icon-mask:url("${o}")}`:`${i}{--lc-icon-mask:url("${o}");--lc-icon-paint:currentColor}`};var Vl=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Gi=e=>typeof e=="string"&&Yi.test(e),ql=new Map,Qi=new Set,Bl=new Set,ps=null,gn="",Ul=e=>`@layer light-components {
${e}
}`,Hl=()=>{let e=globalThis.document;return ps||!e||typeof CSSStyleSheet>"u"||(ps=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,ps]),ps};var Bm=e=>{if(Bl.has(e))return;let t=Hl();t&&(Bl.add(e),gn+=`${Vl(e)}
`,t.replaceSync(Ul(gn)))},Um=e=>{let t=ql.get(e);return t||ql.set(e,t=kt.load?kt.load(e):Promise.resolve(null)),t},Xi=new Set,Hm=(e,t)=>{let s=globalThis.document;if(Xi.has(t)||!s||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let n=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Xi.has(t)||kt.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Xi.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});s.readyState==="complete"?n():globalThis.addEventListener("load",n,{once:!0})},Wl=(e,t)=>t?`${e}[${t}]`:e,Kl=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],Wm=async(e,t,s)=>{let n=await Um(e),i=Hl();if(!n||!i)return;let o="";for(let r of Kl(t,s)){let l=Wl(e,r);if(Qi.has(l))continue;Qi.add(l);let c=Nl(e,n,{solid:r==="solid",bold:r==="bold"});c&&(o+=`${c}
`)}o&&(gn+=o,i.replaceSync(Ul(gn)))},Yl=P({tag:"lc-icon",style:!0,props:{name:d.string(),solid:d.boolean(),bold:d.boolean(),size:d.string(),color:d.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,s=!1){if(Gi(e)&&!kt.load&&Hm(this,e),!(!Gi(e)||!kt.load||Kl(t,s).every(n=>Qi.has(Wl(e,n)))))return Cr(Wm(e,t,s),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},n=>console.error(`Error drawing icon: ${e}`,n))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&Bm(this.size)},render(){return this.name&&!Gi(this.name)?this.name:null}});var Gl=P({tag:"carlos-command-bar",style:!0,props:{items:d.array({defaultValue:[]}),notice:d.string({defaultValue:""}),variant:d.string({defaultValue:"bar",enum:["bar","band"]})},events:{command:d.object({id:d.string()})},_pick(e){e.disabled!==!0&&this.$emit("command",{id:e.id})},render(){let e=this.items.filter(s=>s.hidden!==!0),t=this.notice;return a`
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
    `}});var Xl=P({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:d.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:d.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:d.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:d.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:d.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:d.string(),heading:d.string(),ariaLabel:d.string()},_click(e){if(!this.href)return;let t=e.composedPath(),s=this.querySelector(":scope > a[part~=lc-card-link]"),n=s?t.indexOf(s):-1;if(t.slice(0,n===-1?t.length:n).some(o=>o instanceof Element&&o.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();je.click(e)},render(){let e=a`
      ${this.heading||this.icon?a`<div part="lc-card-header lc-card-header-row">
              ${this.icon?a`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?a`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:a`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?a`<a part="lc-card-link" href=${je.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var Km=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,xe=e=>{let t=String(e??"").trim().match(Km);if(!t)return{hex:"",alpha:null};let s=t[1].toLowerCase();s.length<=4&&(s=[...s].map(i=>i+i).join(""));let n=s.length===8?Math.round(parseInt(s.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${s.slice(0,6)}`,alpha:n}},Ot=(e,t,s)=>{let{hex:n}=xe(e);if(!n)return"";if(!s||t===null||t>=1)return n;let i=Math.max(0,Math.min(1,t));return`${n}${Math.round(i*255).toString(16).padStart(2,"0")}`},Ql=(e,t)=>{let s=xe(e),n=xe(t);return s.hex!==""&&s.hex===n.hex&&(s.alpha??1)===(n.alpha??1)};var Jl=P({mixins:[Ie],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:d.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(e,t){e!==this.value&&(this.value=e,this.$emit(t,{value:e}))},_locked(){return this.disabled||this.readonly},_onPicker(e){if(e.stopPropagation(),this._locked())return;let{alpha:t}=xe(this.value);this._commit(Ot(e.target.value,t,this.alpha),e.type==="input"?"input":"change")},_onHexInput(e){if(e.stopPropagation(),this._locked())return;this._draft=e.target.value;let t=xe(this._draft);if(!t.hex)return;let{alpha:s}=xe(this.value);this._commit(Ot(t.hex,t.alpha??s,this.alpha),"input")},_onHexDone(e){if(e instanceof KeyboardEvent&&e.key!=="Enter")return;e.stopPropagation();let t=xe(this._draft);if(t.hex){let{alpha:s}=xe(this.value);this._commit(Ot(t.hex,t.alpha??s,this.alpha),"change")}this._draft=""},_onAlpha(e){if(e.stopPropagation(),this._locked())return;let{hex:t}=xe(this.value),s=Number(e.target.value);this._commit(Ot(t||"#000000",s/100,!0),e.type==="input"?"input":"change")},_pickSwatch(e){if(this._locked())return;let t=xe(e);this._commit(Ot(t.hex,t.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:e,alpha:t}=xe(this.value),s=Math.round((t??1)*100),n=this._draft||this.value,i=this._locked();return a`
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
                aria-selected=${Ql(o,this.value)?"true":"false"}
                aria-label=${o}
                style="--lc-color-picker-value: ${xe(o).hex||"transparent"}; --lc-color-picker-opacity: ${xe(o).alpha??1}"
                ?disabled=${i}
                @click=${()=>this._pickSwatch(o)}
              ></button>
            `)}
          </div>
        `:D}
    `}});var bn=({events:e="click",capture:t=!0,defer:s=!0}={})=>pe({connected(){let n=Array.isArray(e)?e:[e],i=r=>{r.composedPath().includes(this)||this.onClickOutside?.(r)},o=()=>{if(!(typeof document>"u"))for(let r of n)document.addEventListener(r,i,{capture:t}),this.$own(()=>document.removeEventListener(r,i,{capture:t}))};if(s){let r=setTimeout(o,0);this.$own(()=>clearTimeout(r))}else o()}});var Ym=0,Zl=!1,Gm=e=>{if(e.key!=="Escape")return;let t=$e.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},ec=()=>{document.body.style.overflow=$e.stack.value.some(e=>e.lockScroll)?"hidden":""},$e={stack:le([]),open(e,{dismiss:t,dismissible:s=!0,lockScroll:n=!1,restoreFocus:i=!0}={}){Zl||(document.addEventListener("keydown",Gm,!0),Zl=!0);let o=document.activeElement,r=i&&o instanceof HTMLElement?o:null,l=`ov${Ym+=1}`;return $e.stack.value=[...$e.stack.value,{id:l,host:e,dismiss:t,dismissible:s,lockScroll:n,opener:r}],ec(),l},close(e){let t=$e.stack.value.find(s=>s.id===e);t&&($e.stack.value=$e.stack.value.filter(s=>s.id!==e),ec(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&$e.stack.value.at(-1)?.id===e},closeTop(){$e.close($e.stack.value.at(-1)?.id??null)}};var yn=({prop:e="open",lockScroll:t=!1,restoreFocus:s=!0,dismissible:n}={})=>pe({props:{_overlayId:d.string({attribute:!1,defaultValue:null})},updated({changedProps:i}){if(!i.has(e))return;let o=this;this[e]&&!this._overlayId?this._overlayId=$e.open(this,{lockScroll:t,restoreFocus:s,dismissible:n??typeof o.onEscape=="function",dismiss:()=>o.onEscape?.()}):!this[e]&&this._overlayId&&($e.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&($e.close(this._overlayId),this._overlayId=null)}});var Xm=["top","bottom","left","right"],vn=(e,t="center")=>{let[s,n]=String(e??"").split("-"),i=Xm.includes(s)?s:"bottom";return{side:i,align:n==="left"||n==="top"||n==="start"?"start":n==="right"||n==="bottom"||n==="end"?"end":i==="left"||i==="right"?"center":t}},tc=(e,t,s,n)=>{let i=e+t>s?s-t-n:e;return i<n?n:i},wn=({trigger:e,floating:t,side:s,align:n,offset:i=0,viewport:o,gutter:r=8})=>{let l=(f,y,g)=>n==="center"?f+y/2-g/2:n==="end"?f+y-g:f,c=0,m=0;return s==="top"||s==="bottom"?(c=s==="bottom"?e.bottom+i:e.top-t.height-i,m=l(e.left,e.width,t.width)):(m=s==="right"?e.right+i:e.left-t.width-i,c=l(e.top,e.height,t.height)),{left:tc(m,t.width,o.width,r),top:tc(c,t.height,o.height,r)}};var xn=pe({mixins:[bn(),yn()],props:{position:"bottom-left",open:!1,offset:4,_triggerElement:d.object({reactive:!1,defaultValue:null}),_reposition:d.object({reactive:!1,defaultValue:null})},connected(){this.open||(this.style.display="none"),this.$own(()=>this._stopPositionTracking())},_updatePosition(){let e=this._triggerElement;if(!e)return;let{side:t,align:s}=vn(this.position,"start"),{top:n,left:i}=wn({trigger:e.getBoundingClientRect(),floating:this.getBoundingClientRect(),side:t,align:s,offset:this.offset,viewport:{width:Ne.width,height:Ne.height}});this.style.top=`${n}px`,this.style.left=`${i}px`},_open(e){this.open||(this._triggerElement=e,this.open=!0,this.style.display="",this.setAttribute("data-open",""),this._startPositionTracking(),this.dispatchEvent(new CustomEvent("popover-open",{bubbles:!0})))},_close(){this.open&&(this.open=!1,this.style.display="none",this.removeAttribute("data-open"),this._stopPositionTracking(),this._triggerElement=null,this.dispatchEvent(new CustomEvent("popover-close",{bubbles:!0})))},close(){this._close()},toggle(e){this.open?this._close():this._open(e)},_startPositionTracking(){if(this._reposition)return;let e=()=>this._updatePosition(),t=Ne.subscribe(()=>this._updatePosition());this._updatePosition(),globalThis.addEventListener("scroll",e,!0),this._reposition=()=>{globalThis.removeEventListener("scroll",e,!0),t()}},_stopPositionTracking(){this._reposition?.(),this._reposition=null},onEscape(){this._close()},onClickOutside(e){this.open&&(this._triggerElement&&e.composedPath().includes(this._triggerElement)||this._close())}});var Dt=(e,t,s,{wrap:n=!1,orientation:i="vertical",homeEnd:o=!1}={})=>{if(s<=0)return null;if(o&&e==="Home")return t===0?null:0;if(o&&e==="End")return t===s-1?null:s-1;let r=i!=="horizontal",l=i!=="vertical",c=r&&e==="ArrowDown"||l&&e==="ArrowRight";if(!c&&!(r&&e==="ArrowUp"||l&&e==="ArrowLeft"))return null;if(t<0)return c?0:n?s-1:0;let f=c?1:-1,y=n?(t+f+s)%s:Math.min(s-1,Math.max(0,t+f));return y===t?null:y};var sc=P({mixins:[xn],style:!0,tag:"lc-dropdown",props:{autoClose:!0,items:d.array(),content:d.object({attribute:!1,defaultValue:null,hasChanged:()=>!1}),_slotContent:d.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("role","menu"),this._slotContent||(this._slotContent=[...this.childNodes]);let e=(i=>this._handleMenuClick(i)),t=(i=>this._handleKeydown(i)),s=()=>document.addEventListener("keydown",t,!0),n=()=>document.removeEventListener("keydown",t,!0);this.addEventListener("click",e),this.addEventListener("popover-open",s),this.addEventListener("popover-close",n),this.$own(()=>{this.removeEventListener("click",e),this.removeEventListener("popover-open",s),this.removeEventListener("popover-close",n),typeof document<"u"&&document.removeEventListener("keydown",t,!0)})},_rows(){return[...this.querySelectorAll("button.lc-dropdown-item:not([disabled]), [role=menuitem]:not([disabled])")]},_handleKeydown(e){if(!this.open||e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this._rows();if(!t.length)return;e.preventDefault();let s=document.activeElement,n=s instanceof HTMLElement?t.indexOf(s):-1,i=Dt(e.key,n,t.length,{wrap:!0});i!==null&&t[i].focus()},_handleMenuClick(e){if(!this.autoClose||this.items?.length)return;let s=e.target.closest("a, button");s&&!s.closest("[popovertarget]")&&this._close()},_pickItem(e,t){t.stopPropagation(),!e.disabled&&(e.onClick?.(t),this.autoClose&&!e.keepOpen&&this._close())},render(){if(this.content)return a`${this.content()}`;if(!this.items?.length)return a`${this._slotContent}`;let e=this.items.some(t=>t.checked!==void 0);return a`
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
    `}});var nc={sm:22,md:30,lg:40},ic=P({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:d.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return a`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?a`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${nc[this.size]||nc.md}></lc-icon></div>`:D}
        ${this.title?a`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?a`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var oc=P({tag:"lc-join",props:{orientation:d.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var rc=P({tag:"lc-label",props:{for:d.string(),text:d.string(),required:!1,inline:!1},style:!0,render(){return a`
      <label class="label" for=${this.for||""}>${this.text}${this.required?a`<span class="label-required">*</span>`:""}</label>
    `}});var $n=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Ji=(e,t)=>{let s=e;for(let n of $n(t)){if(s==null||typeof s!="object")return;s=s[n]}return s},ac=(e,t,s)=>{let n=$n(t);if(!n.length)return e;let i=e;for(let o=0;o<n.length-1;o++){let r=n[o],l=i[r];(l==null||typeof l!="object")&&(i[r]=typeof n[o+1]=="number"?[]:{}),i=i[r]}return i[n[n.length-1]]=s,e};var _n=e=>$n(e).join("."),Lt=new Map,lc={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},ne=(e,t)=>{Lt.set(e,t)},cc=e=>Lt.get(e);var dc=e=>{let t=new Set,s=n=>{let i=n.cmsType||n.type,o=lc[i]??(Lt.has(i)?[]:lc.text);for(let r of o)t.add(r);if(n.type==="object")for(let r of n.fields||[])s(r);if(n.type==="array"){n.itemField&&s(n.itemField);for(let r of n.itemFields||[])s(r)}};for(let n of e)s(n);return t},kn=(e,t,s=()=>{},n=a)=>(Lt.get(e.cmsType||e.type)||Lt.get("text"))(e,t,s,n),Pe=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let s=e.target;return s?.type==="checkbox"?!!s.checked:s?.value},eo=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Qm=(e,t="")=>((s,n,i,o)=>o`
    <lc-input
      @input=${r=>i(Pe(r))}
      @change=${r=>i(Pe(r))}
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
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])ne(e,Qm(e,t));ne("color",(e,t,s,n)=>n`
  <lc-color-picker
    @input=${i=>s(Pe(i))}
    @change=${i=>s(Pe(i))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${eo(e.options).map(i=>String(i.value))}
  ></lc-color-picker>
`);ne("week-hours",(e,t,s,n)=>n`
  <lc-week-hours
    @change=${i=>s(Pe(i))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);ne("textarea",(e,t,s,n)=>n`
  <lc-textarea
    @input=${i=>s(Pe(i))}
    @change=${i=>s(Pe(i))}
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
    @change=${i=>s(Pe(i))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||G("lc-select","placeholder")}
    .options=${eo(e.options)}
  ></lc-select>
`);ne("multi-select",(e,t,s,n)=>n`
  <lc-select
    @change=${i=>s(Pe(i))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${eo(e.options)}
  ></lc-select>
`);var uc=((e,t,s,n)=>n`
  <lc-checkbox
    @change=${i=>s(Pe(i))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);ne("checkbox",uc);ne("switch",uc);ne("file",(e,t,s,n)=>n`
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
    @input=${i=>s(Pe(i))}
    @change=${i=>s(Pe(i))}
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
`);var Zi=(e,t,s,n,i)=>{let o=e.errors??{},r=o[_n(t.name)],l={...t,errors:o};return r?i`
    <div class="form-field has-error">
      ${kn(l,s,n,i)}
      <span class="form-error" role="alert">${r}</span>
    </div>
  `:kn(l,s,n,i)};ne("object",(e,t,s,n)=>{let i=(e.fields||[]).map(o=>Zi(e,{...o,name:`${e.name}.${o.name}`},Ji(t,o.name),r=>s({...t&&typeof t=="object"?t:{},[o.name]:r}),n));return e.collapsible?n`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${i}</div>
      </lc-accordion>
    `:n`
    <fieldset class="lc-form-group">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${i}
    </fieldset>
  `});ne("array",(e,t,s,n)=>{let i=Array.isArray(t)?t:[],o=e.itemFields||[],r=!o.length&&e.itemField?e.itemField:null,l=()=>r?r.defaultValue??null:Object.fromEntries(o.map(g=>[g.name,g.defaultValue??null])),c=(g,x)=>s(i.map((M,_)=>_===g?x:M)),m=(g,x)=>{let M=g+x;if(M<0||M>=i.length)return;let _=[...i];[_[g],_[M]]=[_[M],_[g]],s(_)},f=e.max!=null&&i.length>=Number(e.max),y=e.emptyLabel??G("lc-field","nothingYet");return n`
    <fieldset class="lc-form-list">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${i.length===0&&y?n`<p class="lc-form-list-empty">${y}</p>`:""}
      ${i.map((g,x)=>n`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${r?Zi(e,{...r,name:`${e.name}[${x}]`,label:r.label||""},g,M=>s(i.map((_,w)=>w===x?M:_)),n):o.map(M=>Zi(e,{...M,name:`${e.name}[${x}].${M.name}`},Ji(g,M.name),_=>c(x,{...g&&typeof g=="object"?g:{},[M.name]:_}),n))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${x===0}
              @click=${()=>m(x,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${x===i.length-1}
              @click=${()=>m(x,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>s(i.filter((M,_)=>_!==x))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${f||e.disabled}
          @click=${()=>s([...i,l()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(g=>n`
          <lc-button size="sm" ghost icon=${g.icon||D} title=${g.title||g.label}
            ?disabled=${e.disabled}
            @click=${()=>g.onClick?.(i)}>${g.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var Jm=new Set(Lt.keys()),pc=e=>Jm.has(e.cmsType||e.type);var fc=null,hc=e=>{fc=e},mc=new Map,gc=e=>{let t=fc,s=globalThis.customElements;if(t===null||s===void 0)return null;let n=e.filter(i=>s.get(i)===void 0);return n.length===0?null:Promise.all(n.map(i=>{let o=mc.get(i);if(o!==void 0)return o;let r=t(i);return mc.set(i,r),r})).then(()=>{})};var to="lc-form",bc="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",ms=(e,t,s)=>{t.includes(".")||t.includes("[")?ac(e,t,s):e[t]=s},Sn=e=>String(e).padStart(2,"0"),Zm=/^\d{4}-\d{2}-\d{2}$/,ef=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,yc=(e,t=!1)=>{if(typeof e=="string"){if(Zm.test(e))return t?`${e}T00:00`:e;if(ef.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let s=new Date(e);if(Number.isNaN(s.getTime()))return e;let n=`${s.getFullYear()}-${Sn(s.getMonth()+1)}-${Sn(s.getDate())}`;return t?`${n}T${Sn(s.getHours())}:${Sn(s.getMinutes())}`:n},vc=P({tag:"lc-form",style:!0,props:{fields:d.array({defaultValue:[]}),data:d.object({defaultValue:{}}),loading:!1,typeHandlers:d.object({attribute:!1,defaultValue:{}}),errors:d.object({defaultValue:{}}),layout:d.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:d.object({attribute:!1,defaultValue:()=>({})}),_loads:d.object({reactive:!1,defaultValue:()=>new Map}),_refusing:d.boolean({reactive:!1,defaultValue:!1}),_pendingControls:d.boolean({reactive:!1,defaultValue:!1}),_controlLoad:d.number({reactive:!1,defaultValue:0})},events:{"field-change":d.object({name:d.string(),value:d.any(),values:d.object()}),"form-invalid":d.object({errors:d.object()}),"form-submit":d.object()},connected(){for(let s of this.fields||[])s.loadOptions&&this.loadFieldOptions(s);let e=s=>this._onControlEdit(s),t=s=>this._onControlInvalid(s);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=gc([...dc(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;if(!s)return;let n=this.getFieldConfig(s);n.name&&(this.errors={...this.errors,[s]:t.validationMessage||G(to,"required",{label:n.label||s})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let s of this.visibleFields()){if(!s.required)continue;let n=e[s.name];(n==null||n===""||Array.isArray(n)&&n.length===0)&&(t[s.name]=G(to,"required",{label:s.label||s.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${bc}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:s}=e;if(!s)return!0;let n=t??this.data;return typeof s=="function"?!!s(n):!!n[s]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let s=t.dependsOn;!s||!(Array.isArray(s)?s:[s]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let s=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:s,error:""}};try{let n=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:n||[],error:""}}}catch(n){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:n instanceof Error?n.message:G(to,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let s=this._options[e.name],n=s?.options??[],i=Array.isArray(t)?t:t===""||t==null?[]:[t],o=new Set(n.map(l=>typeof l=="object"?l.value:l)),r=i.filter(l=>!o.has(l)).map(l=>({value:l,label:String(l)}));return{...e,options:[...n,...r],disabled:e.disabled||!!s?.loading,...s?.error?{help:s.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},s=new Set(this.visibleFields().map(n=>n.name));for(let n of this.fields||[])s.has(n.name)&&(n.cmsType||n.type==="object"||n.type==="array"||this.typeHandlers[n.type]?.render)&&this.data[n.name]!==void 0&&(t[n.name]=this.data[n.name]);return e.forEach(n=>{let i=n.closest(bc);if(i&&i!==n)return;let o=n.getAttribute("name")||n.name;if(!o||!s.has(o))return;let r=n.tagName.toLowerCase(),l=this.getFieldConfig(o);if(r==="lc-checkbox"||r==="lc-switch"||n.type==="checkbox"){ms(t,o,n.checked===!0);return}if(n.type==="number"||n.getAttribute("type")==="number"){let f=n.value;ms(t,o,f!==""&&f!==null&&f!==void 0?parseFloat(String(f)):null);return}if(r==="lc-file-upload"){ms(t,o,n.value??(l.type==="files"?[]:null));return}if(n.multiple||n.hasAttribute("multiple")||l.type==="multi-select"){let f=n.value;ms(t,o,Array.isArray(f)?f:f&&f!==""?[f]:[]);return}let m=n.value;ms(t,o,m===""||m===void 0?null:m)}),t},serialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!=null&&!(s.type==="file"||s.type==="files")){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].serialize?.(n,s)??n;continue}switch(s.type){case"json":if(typeof n=="string")try{t[s.name]=JSON.parse(n)}catch{}break;case"textarea":if(s.name.includes("json")||typeof s.defaultValue=="object")try{t[s.name]=JSON.parse(n)}catch{}break;case"number":typeof n=="string"&&(t[s.name]=n===""?null:parseFloat(n)||0);break;case"switch":case"checkbox":typeof n=="string"&&(t[s.name]=n==="true"||n==="1");break}}}return t},deserialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!==void 0){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].deserialize?.(n,s)??n;continue}switch(s.type){case"json":typeof n!="string"&&(t[s.name]=JSON.stringify(n,null,2));break;case"textarea":(Array.isArray(n)||typeof n=="object"&&n!==null)&&(t[s.name]=JSON.stringify(n,null,2));break;case"date":n&&(t[s.name]=yc(n));break;case"datetime-local":n&&(t[s.name]=yc(n,!0));break}}}return t},_onControlEdit(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;!s||!this.getFieldConfig(s).name||queueMicrotask(()=>this._announceEdit(s))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let s=this.collectFormData(),n=this.serialize(s);this.$emit("form-submit",n)},renderField(e,t){let s=this.typeHandlers[e.type]?.render;if(s)return s(e,t,o=>this._fieldChanged(e,o));let i=e.type==="object"||e.type==="array"||!!(e.cmsType&&cc(e.cmsType))?o=>this._fieldChanged(e,o):()=>queueMicrotask(()=>this._announceEdit(e.name));return kn(e,t,i,a)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([s,n])=>[_n(s),String(n)]));return a`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(s=>{let n=e[s.name],i={...this._withOptions(s,n),errors:t},o=t[_n(i.name)],r=i.help||i.description;return a`
            <div class="form-field ${i.class||""} ${o?"has-error":""}">
              ${i.label&&!pc(i)?a`<lc-label text=${i.label} ?required=${i.required}></lc-label>`:""}
              ${this.renderField(i,n)}
              ${r?a`<small class="form-hint">${r}</small>`:""}
              ${o?a`<span class="form-error" role="alert">${o}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var wc=P({mixins:[Ie],tag:"lc-input",props:{type:d.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:d.string(),min:d.any({defaultValue:null}),max:d.any({defaultValue:null}),step:d.any({defaultValue:null}),prefix:"",ariaLabel:d.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=a`<input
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
    `}});var xc=P({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:d.boolean(),static:!1},events:{select:d.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&je.click(e),this.$emit("select",{href:this.href})},render(){let e=a`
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
      </slot>`;return this.static?a`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?a`<a part="lc-list-row-row" href=${je.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:a`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var $c=P({tag:"lc-media-card",style:!0,props:{src:d.string(),alt:d.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:d.boolean({attribute:!1})},events:{close:d.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(s=>s.nodeType===Node.ELEMENT_NODE||(s.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return a`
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
    `}});var kc=P({mixins:[yn({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:d.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:d.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:d.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let s=e.getBoundingClientRect();s.top<=t.clientY&&t.clientY<=s.top+s.height&&s.left<=t.clientX&&t.clientX<=s.left+s.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return a`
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
    `}});var tf=350,sf=45,_c=P({mixins:[Ie],tag:"lc-number-input",props:{_holdTimer:d.object({reactive:!1,defaultValue:null}),value:d.number({defaultValue:null}),min:d.number({defaultValue:null}),max:d.number({defaultValue:null}),step:1,showButtons:!0,stepper:!1,unit:"",display:"",editing:!1},style:!0,handleInput(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation();let t=e.target.value;this.value=t===""?null:parseFloat(t),this.$emit("change",{value:this.value})},nudge(e){if(this.disabled||this.readonly)return;let t=(this.value||0)+e;this.min!==null&&(t=Math.max(this.min,t)),this.max!==null&&(t=Math.min(this.max,t)),t=Number(t.toFixed(10)),t!==this.value&&(this.value=t,this.$emit("change",{value:this.value}))},increment(){this.nudge(this.step)},decrement(){this.nudge(-this.step)},_holdStart(e){if(this.disabled||this.readonly)return;let t=0,s=()=>{t+=1;let n=t<8?1:t<16?4:10;this.nudge(e*this.step*n),this._holdTimer=setTimeout(s,Math.max(sf,200-t*12))};this._holdTimer=setTimeout(s,tf)},_holdStop(){this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null},disconnected(){this._holdStop()},_startEdit(){this.disabled||this.readonly||this.display||(this.editing=!0)},_commitEdit(e){this.editing=!1;let t=parseFloat(e);if(Number.isNaN(t))return;let s=t;this.min!==null&&(s=Math.max(this.min,s)),this.max!==null&&(s=Math.min(this.max,s)),s=Number(s.toFixed(10)),s!==this.value&&(this.value=s,this.$emit("change",{value:this.value}))},updated({changedProps:e}){if(e.has("editing")&&this.editing){let t=this.querySelector(".stepper-edit");t&&(t.focus(),t.select?.())}},_renderStepper(){let e=this.value??0,t=this.min!==null&&e<=this.min,s=this.max!==null&&e>=this.max;return a`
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
    `}});var Sc=P({mixins:[xn],tag:"lc-popover",style:!0,props:{arrow:!0}});var Mc=P({tag:"lc-progress-bar",props:{value:0,max:100,variant:d.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return a`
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
    `}});var Tc=P({tag:"lc-segmented",props:{options:d.array({defaultValue:[]}),value:"",values:d.array({defaultValue:[]}),multiple:!1,disabled:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:d.object({value:d.string(),values:d.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let s=this._options().map(i=>i.value),n=[...s.filter(i=>t.has(i)),...[...t].filter(i=>!s.includes(i))];this.values=n,this.$emit("change",{value:e,values:n})},render(){let e=this._options(),t=this.multiple;return a`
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
      </div>`}});var Cc=P({tag:"lc-sidebar-section",style:!0,props:{label:"",count:d.number({defaultValue:null}),collapsed:!1,fill:!1,static:d.boolean(),icon:"",size:d.string({defaultValue:"sm",enum:["sm","md"]})},events:{toggle:d.object({collapsed:d.boolean()})},render(){let e=this.size==="md"?"16":"11",t=a`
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
    `}});var Ec=P({mixins:[Ie],tag:"lc-slider",props:{_dragging:d.boolean({reactive:!1,defaultValue:!1}),value:50,min:0,max:100,step:1,variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),nofill:!1,steppers:!1},style:!0,willUpdate(){let e=Math.min(this.max,Math.max(this.min,this.value));e!==this.value&&(this.value=e)},firstUpdated(){this._syncInput(!0),this._syncFill()},updated(){this._syncInput(!1),this._syncFill()},_syncFill(){let e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0;this.style.setProperty("--lc-slider-fill",`${e}%`)},_syncInput(e){if(this._dragging&&!e)return;let t=this.querySelector("input.slider"),s=this.value.toString();t&&t.value!==s&&(t.value=s)},_endDrag(){this._dragging=!1,this._syncInput(!0)},_commit(e,t){e.stopPropagation(),this.value=parseFloat(e.target.value),this.$emit(t,{value:this.value})},_nudge(e){let t=(String(this.step).split(".")[1]??"").length,s=this.value+e*this.step,n=Math.min(this.max,Math.max(this.min,Number(s.toFixed(t))));n!==this.value&&(this.value=n,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value}))},_stepper(e,t,s){let n=e<0?this.value<=this.min:this.value>=this.max;return a`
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
      </div>`:e}});var Ic=P({mixins:[hn({handle:"[part~=lc-split-pane-divider]",enabled:"resizable"})],tag:"lc-split-pane",props:{direction:"horizontal",initialSize:"50%",minSize:d.string(),maxSize:d.string(),minSecondary:"50px",primarySize:d.string({sync:"local",scope:"storageKey"}),dividerSize:2,storageKey:d.string(),resizable:!1,_primaryPanel:d.object({reactive:!1,defaultValue:null}),_secondaryPanel:d.object({reactive:!1,defaultValue:null}),_start:d.object({reactive:!1,defaultValue:null})},extends:"lc-flex",style:!0,connected(){this.primarySize||(this.primarySize=this.initialSize)},firstUpdated(){let e=this;this._primaryPanel=e.querySelector('[part="lc-split-pane-primary"]'),this._secondaryPanel=e.querySelector('[part="lc-split-pane-secondary"]')},_parseSize(e){if(!e)return null;let t=String(e).match(/^([\d.]+)(px|%)?$/);return t?{value:parseFloat(t[1]),unit:t[2]||"%"}:null},_toPixels(e,t){let s=this._parseSize(e);return s?s.unit==="px"?s.value:s.value/100*t:null},onDragStart(){let e=this.getBoundingClientRect(),t=this.direction==="horizontal"?e.width:e.height;this._start={containerSize:t,primaryPx:this._toPixels(this.primarySize,t)??0}},onDragMove({dx:e,dy:t}){let s=this._start;if(!s)return;let n=this.direction==="horizontal"?e:t,i=s.primaryPx+n,o=this._toPixels(this.minSize,s.containerSize),r=this._toPixels(this.maxSize,s.containerSize);o!==null&&(i=Math.max(o,i)),r!==null&&(i=Math.min(r,i)),i=Math.min(i,s.containerSize-(this._toPixels(this.minSecondary,s.containerSize)??50)),this._primaryPanel&&this._secondaryPanel&&(this._primaryPanel.style.flexBasis=`${i}px`,this._secondaryPanel.style.flexBasis=`${s.containerSize-i}px`),this.primarySize=`${i}px`},onDragEnd(){this._start=null},render(){let e=this._parseSize(this.primarySize),t=e?`flex-basis: ${e.value}${e.unit}`:"flex-basis: 50%";return a`<slot name="primary" part="lc-split-pane-primary" style="${t}"></slot>
      <div part="lc-split-pane-divider" style="--divider-size: ${this.dividerSize}px"></div>
      <slot part="lc-split-pane-secondary" name="secondary"></slot>`}});var Ac=["aria-label","aria-labelledby","aria-describedby"],Pc=P({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:d.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:Ac}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of Ac){let s=this.getAttribute(t);s===null?e.removeAttribute(t):e.setAttribute(t,s)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return a`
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
    `}});var nf="lc-tabs",Rc=P({tag:"lc-tabs",props:{_tabsBaseId:d.string({reactive:!1,defaultValue:""}),_raf:d.number({reactive:!1,defaultValue:0}),_suppressClick:d.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:d.array({attribute:!1,defaultValue:[],itemType:{id:d.string(),label:d.string(),icon:d.string(),badge:d.string(),closable:d.boolean(),disabled:d.boolean()}}),variant:d.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:d.boolean(),responsive:d.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":d.number(),"tab-close":d.object(),"tab-reorder":d.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let s=this._tabEls();if(!s.length)return;let i=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),o=t.composedPath(),r=s.find(m=>o.includes(m));if(i||!r)return;let l=s.indexOf(r);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(r)){t.preventDefault(),this._emitClose(l);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let m=this._reorderStep(t.key);if(m===0)return;let f=l+m;if(f<0||f>=s.length)return;t.preventDefault(),this._emitReorder(l,f);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let c=Dt(t.key,this.activeTab,s.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});c!==null&&(this.activeTab=c,this.updateActivePanels(),s[c].focus(),this.$emit("tab-change",c))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let s=e.closest("[data-lc-tab], [slot=tab]");return s instanceof HTMLElement?s:null},_indexFromPath(e,t){for(let s of e){let n=this._tabFromNode(s);if(n&&t.includes(n))return t.indexOf(n)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let s=this._tabEls();!s[e]||!s[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(s[e],e),toId:this._tabId(s[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(s=>{let n=s.getBoundingClientRect().width;n>t&&(t=n)}),!(t<=0)&&e.forEach(s=>{s.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],s=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||Ha("lc-tabs-"));let n=this._tabsBaseId;s.forEach((i,o)=>{let r=`${n}-tab-${o}`,l=`${n}-panel-${o}`;if(!i.hasAttribute("data-lc-tab")&&!i.dataset.lcId){let c=i.getAttribute("value")??i.getAttribute("data-id");c&&(i.dataset.lcId=c)}i.setAttribute("role","tab"),i.setAttribute("id",r),i.setAttribute("aria-selected",o===this.activeTab?"true":"false"),i.setAttribute("tabindex",o===this.activeTab?"0":"-1"),t[o]&&i.setAttribute("aria-controls",l),o===this.activeTab?i.setAttribute("active",""):i.removeAttribute("active")}),t.forEach((i,o)=>{let r=`${n}-panel-${o}`,l=`${n}-tab-${o}`;i.setAttribute("role","tabpanel"),i.setAttribute("id",r),s[o]&&i.setAttribute("aria-labelledby",l),t.length>1&&(o===this.activeTab?i.removeAttribute("hide"):i.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);if(s===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let n=t[s];n.hasAttribute("disabled")||n.disabled||s!==this.activeTab&&(this.activeTab=s,this.updateActivePanels(),this.$emit("tab-change",s))},_onTabListClick(e){let t=e.composedPath().find(s=>s instanceof Element&&s.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let s=this._tabEls(),n=t instanceof Element?this._tabFromNode(t):null,i=n?s.indexOf(n):-1;i!==-1&&this._emitClose(i);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);s===-1||!this._isClosable(t[s])||(e.preventDefault(),this._emitClose(s))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(g=>g instanceof Element&&g.matches?.("[part~=lc-tabs-close]")))return;let s=this._tabEls(),n=this._indexFromPath(t,s);if(n===-1)return;let i=s[n],o=i.closest("[part~=lc-tabs-item]")??i,r=e.clientX,l=e.clientY,c=null,m=!1,f=g=>{let x=g.clientX-r,M=g.clientY-l;if(!m&&Math.hypot(x,M)<6)return;m||(m=!0,o.setAttribute("dragging","")),o.style.transform=this.vertical?`translateY(${M}px)`:`translateX(${x}px)`;let _=document.elementFromPoint(g.clientX,g.clientY),w=this._tabFromNode(_),u=w&&s.includes(w)?w:null;c&&c!==u&&c.removeAttribute("drag-over"),u&&u!==i&&u.setAttribute("drag-over",""),c=u===i?null:u},y=()=>{if(window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",y),window.removeEventListener("pointercancel",y),o.removeAttribute("dragging"),o.style.transform="",c?.removeAttribute("drag-over"),!m||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!c||c===i))return;let g=s.indexOf(c);g!==-1&&g!==n&&this._emitReorder(n,g)};window.addEventListener("pointermove",f),window.addEventListener("pointerup",y),window.addEventListener("pointercancel",y)},_renderDataTab(e){return a`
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
              aria-label=${G(nf,"close",{label:e.label})}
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

    `}});var jc=P({tag:"lc-tag",props:{variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:d.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return a`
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
    `}});var Oc=P({mixins:[Ie,bn()],tag:"lc-select",style:!0,props:{options:d.array({defaultValue:[]}),multiple:d.boolean(),searchable:d.boolean(),max:0,open:d.boolean({attribute:!1}),search:d.string({attribute:!1,defaultValue:""}),highlightIndex:d.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(s=>{let n=this._optionOf(s);return n?this._getLabel(n):s}).join(", ");if(!this.value)return"";let e=this.options.find(s=>this._getValue(s)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],s=[];for(let n of this.options){let i=this._getLabel(n).toLowerCase();i.startsWith(e)||i.split(/[\s(/-]+/).some(o=>o.startsWith(e))?t.push(n):i.includes(e)&&s.push(n)}return[...t,...s]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let s=Dt(e.key,this.highlightIndex,t.length);s!==null&&(this.highlightIndex=s)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let s=this.selected;if(!s.includes(t)&&this._full())return;this._commit(s.includes(t)?s.filter(n=>n!==t):[...s,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(s=>s.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>a`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:s,label:n}=this,i=this.selectId,o=this.selected,r=this._full(),l=this._getFilteredOptions();return a`
      ${n?a`<div class="select-label-row"><lc-label for=${i} text=${n} ?required=${t}></lc-label>${this.max>0?a`<span class="select-count">${G("lc-select","count",{count:o.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${c=>{c.target===c.currentTarget&&(c.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${o.map(c=>{let m=this._optionOf(c),f=this._getLeading(m);return a`<lc-tag closable size="sm" class="select-tag" data-value=${c} ?disabled=${e}
            @close=${y=>{y.stopPropagation(),this._remove(c)}}>${f?a`<span slot="icon" class="select-leading">${f}</span>`:""}${m?this._getLabel(m):c}</lc-tag>`})}
        ${r?"":a`<input
          type="text"
          id=${i}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${s||G("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${c=>c.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!r?a`
          <div class="select-dropdown" role="listbox">
            ${l.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:l.map((c,m)=>{let f=this._getLeading(c);return a`<div
                  role="option"
                  data-value=${String(this._getValue(c))}
                  aria-selected=${this.isSelected(this._getValue(c))?"true":"false"}
                  class="select-option ${m===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(c))?"selected":""}"
                  @mousedown=${y=>{y.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=m}}
                >${f?a`<span class="select-leading">${f}</span>`:""}<span class="select-option-label">${this._getLabel(c)}</span>${this.isSelected(this._getValue(c))?a`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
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
          @change=${l=>l.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input"
        />
        <lc-icon name="chevron-down" class="select-arrow select-arrow-toggle"
          @mousedown=${this._toggleDropdown}></lc-icon>
        ${this.open?a`
          <div class="select-dropdown">
            ${o.length===0?a`<div class="select-option select-no-results">${G("lc-select","noResults")}</div>`:o.map((l,c)=>a`
                <div
                  class="select-option ${c===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(l))?"selected":""}"
                  @mousedown=${m=>{m.preventDefault(),this._selectOption(l)}}
                  @mouseenter=${()=>{this.highlightIndex=c}}
                >
                  ${this._getLeading(l)?a`<span class="select-leading">${this._getLeading(l)}</span>`:""}${this._getLabel(l)}
                </div>
              `)}
          </div>
        `:D}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:s,placeholder:n,name:i,label:o,options:r}=this,l=this.selectId;return a`
        ${o?a`<lc-label for=${l} text=${o} ?required=${s}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${l}
            name=${i||D}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${s}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${n&&!this.multiple&&!e&&!r.some(c=>String(this._getValue(c))==="")?a`<option value="" disabled selected hidden>
                  ${n}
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
    `}});var Dc=P({mixins:[Ie],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:d.number({defaultValue:null}),minlength:d.number({defaultValue:null}),resize:d.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return a`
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
    `}});var of=["1/1","9/16","16/9","4/5","auto"],Lc=P({tag:"lc-tile",style:!0,props:{src:"",alt:"",icon:"",label:"",meta:"",badge:"",aspect:d.string({defaultValue:"1/1",enum:of}),size:d.string({defaultValue:"md",enum:["sm","md","lg","fill"]}),selected:!1,disabled:!1,loading:!1,interactive:!1,closable:!1},events:{select:d.object({}),close:d.object({})},connected(){this._reflectInteractive()},firstUpdated(){this.addEventListener("click",e=>this._activate(e)),this.addEventListener("keydown",e=>this._activate(e))},updated({changedProps:e}){(e.has("interactive")||e.has("disabled"))&&this._reflectInteractive()},_reflectInteractive(){this.interactive&&!this.disabled?(this.setAttribute("role","button"),this.setAttribute("tabindex","0")):(this.removeAttribute("role"),this.removeAttribute("tabindex"))},_activate(e){if(!this.interactive||this.disabled)return;let t=e.target instanceof Element?e.target.closest("button, a, input, textarea, select"):null;if(!(t&&this.contains(t))){if(e instanceof KeyboardEvent){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}this.$emit("select",{})}},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){let e=this.loading?a`<span part="lc-tile-shimmer" class="shimmer"></span>`:this.src?a`<img part="lc-tile-image" src=${this.src} alt=${this.alt} loading="lazy" />`:this.icon?a`<lc-icon part="lc-tile-icon" class="icon" name=${this.icon} size="lg"></lc-icon>`:D;return a`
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
    `}});var zc=P({tag:"lc-toolbar",style:!0,props:{size:d.string({defaultValue:"sm",enum:["xs","sm","md"]}),variant:d.string({defaultValue:"default",enum:["default","floating","ghost"]}),align:d.string({defaultValue:"start",enum:["start","center","end","between"]}),vertical:!1,wrap:!1,scrollable:!1},connected(){this.setAttribute("role","toolbar"),this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")},updated({changedProps:e}){e.has("vertical")&&this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}});var rf=6,Fc=P({tag:"lc-tooltip",style:!0,props:{_parent:d.object({reactive:!1,defaultValue:null}),_showTimer:d.object({reactive:!1,defaultValue:null}),position:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:s}=vn(this.position),{top:n,left:i}=wn({trigger:e,floating:this.getBoundingClientRect(),side:t,align:s,offset:rf,viewport:{width:Ne.width,height:Ne.height}});this.style.top=`${n}px`,this.style.left=`${i}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),s=()=>this.hide();for(let n of["mouseenter","focusin"])e.addEventListener(n,t);for(let n of["mouseleave","focusout"])e.addEventListener(n,s);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let n of["mouseenter","focusin"])e.removeEventListener(n,t);for(let n of["mouseleave","focusout"])e.removeEventListener(n,s);this._parent=null})}});var Nc=(e,t,s=!1)=>t?s||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var Vc=P({tag:"lc-link",style:!0,props:{content:d.object(),external:d.boolean(),skipRoute:d.boolean(),hideLabel:d.boolean(),disabled:d.boolean(),name:d.string(),alt:d.string(),label:d.string(),type:d.string(),href:d.string(),rel:d.string(),related:d.string(),ref:d.string(),icon:d.string(),iconSize:"md",tooltip:d.string(),tooltipPosition:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:d.boolean(),activeMatch:d.string(),exact:d.boolean(),confirmation:d.string(),popovertarget:d.string(),popovertargetaction:d.string(),tabindex:d.string(),ariaLabel:d.string(),ariaPressed:d.string()},_isActive(){return Nc(je.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(Er.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(je.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let s=this,n=this.popovertargetaction||"toggle";return n==="toggle"?t.toggle(s):n==="show"?t._open(s):n==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&je.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=je.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=a`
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
    `}});var qc=P({tag:"lc-button",props:{variant:d.string(),primary:d.boolean(),secondary:d.boolean(),danger:d.boolean(),success:d.boolean(),ghost:d.boolean(),outline:d.boolean(),border:d.boolean(),flat:d.boolean(),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Bc=P({tag:"lc-editable",props:{isEditing:!1,value:d.string(),editingValue:d.string(),onSave:d.function(),size:d.string({defaultValue:"lg",enum:["sm","md","lg"]})},_textClass(){return this.size==="sm"?"text-sm font-medium":this.size==="md"?"text-base font-semibold":"text-xl font-semibold"},connected(){this.editingValue=this.value},startEditing(){this.isEditing=!0},updated({changedProps:e}){e.has("isEditing")&&this.isEditing&&this.querySelector("input")?.focus()},cancelEditing(){this.editingValue=this.value,this.isEditing=!1},async save(){this.onSave&&typeof this.onSave=="function"&&await this.onSave(this.editingValue),this.value=this.editingValue,this.isEditing=!1},render(){return this.isEditing?a`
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
            `}});var so=e=>e.querySelector(":scope > [part~=lc-tree-item-item-content]"),af=e=>{for(let t=e.parentElement;t&&t.tagName==="LC-TREE-ITEM";t=t.parentElement)if(!t.hasAttribute("expanded"))return!1;return!0},Uc=P({tag:"lc-tree",style:!0,_items(){return[...this.querySelectorAll("lc-tree-item")].filter(af)},_keydown(e){let t=this._items(),s=t.findIndex(o=>o===e.target);if(s===-1)return;let n=t[s],i=null;if(e.key==="ArrowDown")i=t[s+1]??null;else if(e.key==="ArrowUp")i=t[s-1]??null;else if(e.key==="Home")i=t[0];else if(e.key==="End")i=t[t.length-1];else if(e.key==="ArrowRight")n._hasChildren()&&!n.expanded?so(n)?.click():i=t[s+1]??null;else if(e.key==="ArrowLeft")n._hasChildren()&&n.expanded?so(n)?.click():i=n.parentElement?.closest("lc-tree-item");else if(e.key==="Enter"||e.key===" ")so(n)?.click();else return;e.preventDefault(),i&&(n.setAttribute("tabindex","-1"),i.setAttribute("tabindex","0"),i.focus())},connected(){this.setAttribute("role","tree");let e=(t=>this._keydown(t));this.addEventListener("keydown",e),this.$own(()=>this.removeEventListener("keydown",e))},firstUpdated(){let e=this._items()[0];e&&!this.querySelector('lc-tree-item[tabindex="0"]')&&e.setAttribute("tabindex","0")}});var lf=e=>/[^\x00-\x7F]/.test(e),Hc=P({tag:"lc-tree-item",props:{label:"",icon:"",expanded:d.boolean(),active:!1,modified:!1},events:{toggle:d.object(),select:d.object()},icons:["folder","folder-open"],style:!0,_hasChildren(){let e=this.querySelector(":scope > [part~=lc-tree-item-children] > slot");return[...e?e.children:this.children].some(t=>t.tagName==="LC-TREE-ITEM")},_activate(e){e.target.closest("[slot=actions]")||(this._hasChildren()?(this.expanded=!this.expanded,this.$emit("toggle",{expanded:this.expanded})):this.$emit("select",{label:this.label}))},_reflect(){this.setAttribute("role","treeitem"),this._hasChildren()?this.setAttribute("aria-expanded",String(!!this.expanded)):this.removeAttribute("aria-expanded"),this.setAttribute("aria-selected",String(!!this.active)),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")},firstUpdated(){this._reflect()},updated(){this._reflect()},render(){let e=this.icon||(this.expanded?"folder-open":"folder");return a`
      <div part="lc-tree-item-item-content" class="item-content" @click=${this._activate}>
        ${e?lf(e)?a`<span class="glyph">${e}</span>`:a`<lc-icon name="${e}"></lc-icon>`:""}
        <span class="label">${this.label}</span>
        ${this.modified?a`<span class="modified"></span>`:""}
        <span class="actions"><slot name="actions"></slot></span>
      </div>
      <div part="lc-tree-item-children" class="children">
        <slot></slot>
      </div>
    `}});var Mn=(e,t=2)=>String(e).padStart(t,"0"),Tn=(e,t)=>{let s=Math.floor(e/36e5),n=Math.floor(e%36e5/6e4),i=Math.floor(e%6e4/1e3);return`${Mn(s)}:${Mn(n)}:${Mn(i)}${t}${Mn(Math.floor(e%1e3),3)}`},Kc=e=>(e.words||[]).map(t=>t.text).join(" "),Yc=(e,t=0)=>(e||[]).map((s,n)=>`${n+1}
${Tn(t+s.start,",")} --> ${Tn(t+s.end,",")}
${Kc(s)}`).join(`

`)+`
`,Gc=(e,t=0)=>`WEBVTT

`+(e||[]).map(s=>`${Tn(t+s.start,".")} --> ${Tn(t+s.end,".")}
${Kc(s)}`).join(`

`)+`
`,cf=/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/,Wc=(e,t,s,n)=>Number(e)*36e5+Number(t)*6e4+Number(s)*1e3+Number(String(n).padEnd(3,"0")),Xc=e=>{let t=[],s=String(e||"").replace(/\r\n/g,`
`).split(/\n{2,}/);for(let n of s){let i=n.split(`
`).map(l=>l.trim()).filter(Boolean);if(!i.length)continue;/^\d+$/.test(i[0])&&i.shift();let o=i[0]&&cf.exec(i[0]);if(!o)continue;let r=i.slice(1).join(" ").replace(/<[^>]+>/g,"").trim();r&&t.push({startMs:Wc(o[1],o[2],o[3],o[4]),endMs:Wc(o[5],o[6],o[7],o[8]),text:r})}return t.sort((n,i)=>n.startMs-i.startMs)};var df=["#ffd60a","#7bf1a8","#7ab7ff","#ff725e"],uf=[{label:"S",value:.9},{label:"M",value:1.15},{label:"L",value:1.35}],no=e=>{let t=Math.floor(e/6e4),s=Math.floor(e%6e4/1e3),n=Math.floor(e%1e3/100);return`${t}:${String(s).padStart(2,"0")}.${n}`},Qc=e=>(e.words||[]).map(t=>t.text).join(" "),Jc=P({tag:"studio-captions-panel",style:!0,props:{clip:d.object(),slug:"",playheadMs:d.number({defaultValue:0,sync:"studioDoc"}),expandedIdx:-1,selWordIdx:-1,editingIdx:-1,draftText:"",_lastScrolledIdx:d.number({reactive:!1,defaultValue:-1})},updated({changedProps:e}){if(!e.has("playheadMs"))return;let t=this._activeIdx();t>=0&&t!==this._lastScrolledIdx&&(this._lastScrolledIdx=t,this.querySelector(`[data-page-idx="${t}"]`)?.scrollIntoView({block:"nearest"}))},_pages(){return this.clip?.pages||[]},_localT(){return this.playheadMs-(this.clip?.start||0)},_activeIdx(){let e=this._localT();return this._pages().findIndex(t=>e>=t.start&&e<t.end)},_patchPages(e){let t=this.clip;t?.id&&R.setCaptionPages(t.id,e)},_patchPage(e,t){let s=this._pages().map((n,i)=>i===e?{...n,...t}:n);this._patchPages(s)},_patchWord(e,t,s){let n=this._pages()[e];if(!n)return;let i=n.words.map((l,c)=>{if(c!==t)return l;let m={...l,...s};return s.emph===null&&delete m.emph,m}),o=Math.min(...i.map(l=>l.start)),r=Math.max(...i.map(l=>l.end));this._patchPage(e,{words:i,start:Math.min(n.start,o),end:Math.max(n.end,r)})},_seekTo(e){R.scrub((this.clip?.start||0)+e)},_commitText(e){let t=this._pages()[e],s=this.draftText.trim().split(/\s+/).filter(Boolean);if(this.editingIdx=-1,!t||!s.length)return;let n=s.length===t.words.length?t.words.map((i,o)=>({...i,text:s[o]})):ki(s,t.start,t.end);this._patchPage(e,{words:n})},_splitPage(e,t){let s=this._pages()[e];if(!s||t<=0||t>=s.words.length)return;let n=s.words.slice(0,t),i=s.words.slice(t),o=i[0].start,r=[...this._pages()];r.splice(e,1,{...s,words:n,end:o},{...s,words:i,start:o}),this._patchPages(r),this.selWordIdx=-1},_splitAtPlayhead(e){let t=this._pages()[e],s=this._localT();if(!t)return;let n=t.words.findIndex(i=>i.start>=s);this._splitPage(e,n)},_mergeWithNext(e){let t=this._pages(),s=t[e],n=t[e+1];if(!s||!n)return;let i={...s,words:[...s.words,...n.words],end:n.end},o=[...t];o.splice(e,2,i),this._patchPages(o)},_deletePage(e){this._patchPages(this._pages().filter((t,s)=>s!==e)),this.expandedIdx=-1},_addPageAtPlayhead(){let e=Math.max(0,this._localT()),t={start:e,end:e+1200,words:[{text:"word",start:e,end:e+800}]};this._patchPages([...this._pages(),t])},_exportSrt(){let e=this.clip;R.downloadBlob(new Blob([Yc(this._pages(),e?.start||0)],{type:"text/plain"}),`${this.slug||"captions"}.srt`)},_exportVtt(){let e=this.clip;R.downloadBlob(new Blob([Gc(this._pages(),e?.start||0)],{type:"text/vtt"}),`${this.slug||"captions"}.vtt`)},_importSrt(){let e=document.createElement("input");e.type="file",e.accept=".srt,.vtt,text/plain",e.onchange=async()=>{let t=e.files?.[0];if(!t)return;let s=this.clip,n=Xc(await t.text()),i=s?.start||0,o=n.map(r=>({start:r.startMs-i,end:r.endMs-i,text:r.text})).filter(r=>r.end>0).map(r=>{let l=Math.max(0,r.start);return{start:l,end:r.end,words:ki(r.text.split(/\s+/).filter(Boolean),l,r.end)}});if(!o.length)return void se.notify({title:"Import failed",body:"No cues found in that file.",kind:"warning"});this._patchPages(o),se.notify({title:"Captions imported",body:`${o.length} pages loaded from ${t.name}.`,kind:"info"})},e.click()},_renderWordEditor(e,t,s){let n=(i,o)=>this._patchWord(e,s,{[i]:Math.max(0,(t[i]||0)+o)});return a`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${()=>n("start",-100)}>−.1</button>
          <span class="cp-we-time">${no(t.start)}</span>
          <button class="cp-we-btn" @click=${()=>n("start",100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${()=>this._patchWord(e,s,{start:Math.max(0,this._localT())})}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${()=>n("end",-100)}>−.1</button>
          <span class="cp-we-time">${no(t.end)}</span>
          <button class="cp-we-btn" @click=${()=>n("end",100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${df.map(i=>a`
            <button class="cp-emph-swatch ${t.emph?.color===i?"is-on":""}" style="background:${i}"
              @click=${()=>this._patchWord(e,s,{emph:{...t.emph||{},color:i}})}></button>
          `)}
          ${uf.map(i=>a`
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
              <button class="cp-time" title="Jump here" @click=${()=>this._seekTo(n.start)}>${no(e.start+n.start)}</button>
              ${this.editingIdx===i?a`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${o=>this.draftText=o.target.value}
                  @keydown=${o=>{o.key==="Enter"&&this._commitText(i),o.key==="Escape"&&(this.editingIdx=-1)}}
                  @blur=${()=>this._commitText(i)} />
              `:a`
                <button class="cp-text" title="Click to edit"
                  @click=${()=>{this.editingIdx=i,this.draftText=Qc(n),this.expandedIdx=i,setTimeout(()=>this.querySelector(".cp-text-input")?.focus(),30)}}>
                  ${Qc(n)}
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
    `}});var pf=e=>{try{return`${e.layers?.length||0}:${JSON.stringify(e.layers).length}:${e.meta?.background||""}`}catch{return Math.random().toString(36)}},Zc=P({tag:"studio-carousel-filmstrip",style:!0,props:{pages:[],activePage:0,slug:"",thumbs:d.object({defaultValue:{}}),dragFrom:-1,dragOver:-1},connected(){this._refreshThumbs()},updated(){return this._refreshThumbs()},async _refreshThumbs(){let e=this.pages||[],t=we(),s=!1,n={...this.thumbs};for(let i=0;i<e.length;i++){let o=`${i}:${pf(e[i])}`;if(n[`p${i}`]?.key!==o)try{let r=await St(e[i],{format:"png",quality:.7,fs:t,slug:this.slug});r&&(n[`p${i}`]={key:o,url:URL.createObjectURL(r)},s=!0)}catch{}}for(let i of Object.keys(n))Number(i.slice(1))>=e.length&&(delete n[i],s=!0);s&&(this.thumbs=n)},_emit(e,t){this.$emit(e,t)},_onDragStart(e,t){this.dragFrom=t,e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(t))}catch{}},_onDragOver(e,t){e.preventDefault(),this.dragOver!==t&&(this.dragOver=t)},_onDrop(e,t){e.preventDefault();let s=this.dragFrom;this.dragFrom=-1,this.dragOver=-1,!(s<0||s===t)&&this._emit("move",{from:s,to:t})},_onDragEnd(){this.dragFrom=-1,this.dragOver=-1},render(){let e=this.pages||[];return a`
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
    `}});var io=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var ke=e=>e.id||e.key||"",fs=e=>e.defaultValue!==void 0?e.defaultValue:e.default,oo=(e=[])=>{let t={};for(let s of e){let n=ke(s);n&&(t[n]=fs(s))}return t},ff=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",hf=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),ed=(e,t)=>{let s=ke(e),n={name:s,label:e.label||io(s),type:ff(e),required:!!e.required};if(e.placeholder&&(n.placeholder=e.placeholder),e.help&&(n.help=e.help),e.options&&(n.options=hf(e.options)),fs(e)!==void 0&&(n.defaultValue=fs(e)),e.min!==void 0&&(n.min=e.min),e.step!==void 0&&(n.step=e.step),e.media&&(n.accept=e.media),e.type!=="list")return e.max!==void 0&&(n.max=e.max),n;n.itemFields=(e.itemSchema??[]).filter(r=>ke(r)).map(r=>ed(r,t)),n.addLabel=t.addLabel??"Add",n.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let i=e.dataImporter,o=t.onImportClick;return i!==void 0&&i.length>0&&o!==void 0&&(n.actions=[{label:"Import",icon:"import",title:`Import data from ${i}`,onClick:()=>o(i)}]),n},Cn=(e=[],t={})=>e.filter(s=>ke(s)).map(s=>ed(s,t));ne("media-uri",(e,t,s,n)=>n`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${i=>s(i.detail?.value)}
  ></library-uri-field>
`);var hs=e=>oo(e),be=(e,t,s,n={})=>a`
  <lc-form
    layout="stacked"
    .fields=${Cn(e,n)}
    .data=${t||{}}
    @field-change=${i=>s(i.detail.name,i.detail.value)}
  ></lc-form>
`;var td=e=>/^\d{1,2}$/.test(String(e.text||"").trim()),sd=e=>{let t=e.box;return typeof t?.h=="number"?t.h:0},nd=(e,t)=>{let s=e?.layers??[],n=null;for(let m of s)m.type==="text"&&!td(m)&&(!n||(m.fontSize||0)>(n.fontSize||0))&&(n=m);let i=s.filter(m=>(m.type==="image"||m.type==="gif")&&m.src),r=s.find(m=>m.type==="shape"&&m.shape==="rect"&&sd(m)>0&&sd(m)<.013&&m.color&&m.color!=="#000000")?.color||"#FABD2F";if(t==="cta")return{text:n?.text||"Follow for more \u{1F30D}",accent:r,photoUri:i[0]?.src||""};let l={title:n?.text||"",accent:r,photoUri:i[0]?.src||"",photos:i.map(m=>m.src)};if(t!=="item")return l;let c=s.find(m=>m.type==="text"&&td(m));return{...l,n:c?Number(c.text):1,detail:""}};var lt=e=>!!e&&typeof e=="object"&&!Array.isArray(e),ro=e=>lt(e)&&typeof e.over=="string";var co=e=>zs(e)?.path.split("||").map(t=>t.trim())??[],ao=e=>lt(e)?Object.values(e).flatMap(t=>it(t)):[],lo=e=>lt(e)?Object.values(e).flatMap(t=>co(typeof t=="string"?t:lt(t)&&typeof t.path=="string"?t.path:"")):[],id=e=>Array.isArray(e)?e.flatMap(t=>lt(t)?[...dt(t.if),...ao(t.set)]:[]):[],gf=e=>Array.isArray(e)?e.flatMap(t=>lt(t)?[...typeof t.match=="string"?co(t.match):[],...dt(t.if),...ao(t.style),...ao(t.set)]:[]):[],bf=e=>[...lo(e.bind),...id(e.when),...e.type==="text"?[...it(e.text),...(e.spans??[]).flatMap(t=>it(t.text)),...gf(e.highlight)]:[]];var od=e=>{let t=new Set,s=(n,i)=>{for(let o of n.split("||")){let r=o.trim().split(".")[0];!r||r.startsWith("$")||t.add(i?.get(r)??r)}};for(let n of Object.values(e.outputs??{}))for(let i of n.pages??[]){if(dt(i.showIf).forEach(r=>s(r)),lt(i.repeat)&&typeof i.repeat.over=="string"&&s(i.repeat.over),lo(i.meta?.bind).forEach(r=>s(r)),id(i.meta?.when).forEach(r=>s(r)),lt(i.template)&&!(i.layers??[]).length){let r=i.template;it(r.id).forEach(l=>s(l)),typeof r.inputs=="string"?co(r.inputs).forEach(l=>s(l)):lo(r.inputs).forEach(l=>s(l))}let o=new Map((i.layers??[]).map(r=>[r.id,r]));for(let r of i.layers??[]){let l=ro(r.repeat)?r:r.parentId?o.get(r.parentId):null,c=l&&ro(l.repeat)?l.repeat:null,m=c?new Map([[c.as||"item",c.over.split("||")[0].trim().split(".")[0]]]):void 0;ro(r.repeat)&&r.repeat.over.split("||").forEach(f=>s(f)),dt(r.showIf).forEach(f=>s(f,m)),bf(r).forEach(f=>s(f,m))}}return t};var En=({build:e,delay:t=200})=>pe({props:{previews:d.object({attribute:!1,defaultValue:{}}),previewsPending:!1,_previewTimer:d.number({reactive:!1,defaultValue:0}),_previewKey:d.string({reactive:!1,defaultValue:""}),_previewSeq:d.number({reactive:!1,defaultValue:0})},disconnected(){clearTimeout(this._previewTimer),this._previewSeq+=1,this.revokePreviews()},schedulePreviews(){clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this.drawPreviews(),t)},async drawPreviews(){let s=await this[e]();if(!s||s.key===this._previewKey)return;let n=++this._previewSeq;this._previewKey=s.key,this.previewsPending=!0;let i={};for(let o of s.items)try{let r=await St(o.scene,o.options);r&&(i[o.id]=URL.createObjectURL(r))}catch{}if(n!==this._previewSeq){for(let o of Object.values(i))URL.revokeObjectURL(o);return}this.revokePreviews(),this.previews=i,this.previewsPending=!1},revokePreviews(){for(let s of Object.values(this.previews||{}))try{URL.revokeObjectURL(s)}catch{}this.previews={}},resetPreviews(){this._previewKey="",this._previewSeq+=1,this.revokePreviews()}});var uo=e=>e.variables.filter(t=>t.type==="list"&&t.itemSchema?.length===1&&t.itemSchema[0].key==="uri").map(t=>String(t.key)),yf=(e,t)=>{let s={...e};for(let n of t)s[n]=(Array.isArray(e[n])?e[n]:[]).map(i=>typeof i=="string"?{uri:i}:i);return s},rd=(e,t)=>{let s={...e};for(let n of t)s[n]=(Array.isArray(e[n])?e[n]:[]).map(i=>i&&typeof i=="object"?i.uri:i).filter(Boolean);return s},ad=P({tag:"studio-design-swap-modal",style:!0,mixins:[En({build:"_previewJob"})],props:{open:!1,slug:"",page:d.object({defaultValue:null}),pageIdx:0,values:d.object({defaultValue:{}}),selectedId:"",kindId:"",entries:d.array({defaultValue:[]}),_docsSeq:d.number({reactive:!1,defaultValue:0}),_docs:d.object({reactive:!1,defaultValue:null}),_loadSeq:d.number({reactive:!1,defaultValue:0})},events:{apply:d.object({idx:d.number(),templateId:d.string(),inputs:d.object()}),close:d.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open&&this.page)return this._load()},_pageKind(){let e=V.projectTemplateKind({templateId:this.page?.template?.id??null});return e?.id.startsWith("slide-")?e.id:this.pageIdx===0?"slide-cover":"slide-item"},async _load(){let e=++this._loadSeq,t=this.page,s=this._pageKind(),n=V.templateKind(s),i=await V.templateEntries({kind:s}),o=await Promise.all(i.map(async c=>[c.id,await V.loadTemplate(c.id).catch(()=>null)]));if(e!==this._loadSeq||!n)return;this._docs=new Map(o.filter(([,c])=>c)),this.kindId=s,this.entries=i;let r=t.template?.id;this.selectedId=r&&this._docs.has(r)?r:i[0]?.id||"";let l=s.slice(6);this.values=yf({...nd(t,l),...t.template?.inputs||{}},uo(n)),this._docsSeq+=1,this.resetPreviews(),queueMicrotask(()=>this.schedulePreviews())},_kind(){return this.kindId?V.templateKind(this.kindId):null},_fields(){let e=this._kind(),t=this._docs?.get(this.selectedId);if(!e||!t)return[];let s=od(t);for(let n of e.computed??[])if(s.has(String(n.key))&&Array.isArray(n.from))for(let i of n.from)s.add(String(i));return e.variables.filter(n=>s.has(String(n.key)))},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_previewJob(){let e=this._kind();if(!this.open||!e||!this._docs)return null;let t=rd(this.values,uo(e)),s=pa(e,t),n=[];for(let i of this.entries){let o=this._docs.get(i.id),r=o?la(o,s,{kind:e,outputs:["slide"]}).outputs.slide?.pages[0]:null;r&&n.push({id:i.id,scene:r,options:{format:"jpg",quality:.7,scale:.22,fs:we(),slug:this.slug}})}return{key:JSON.stringify([this.kindId,this._docsSeq,t]),items:n}},_close(){this.open=!1,this.$emit("close")},_apply(){let e=this._kind();!this.selectedId||!e||(this.$emit("apply",{idx:this.pageIdx,templateId:this.selectedId,inputs:rd(this.values,uo(e))}),this._close())},async _edit(){let e=await V.customizeTemplate(this.selectedId);this._close(),e.outputs[0]&&await ve(e.outputs[0].uri)},async _reset(){let e=this.entries.find(t=>t.id===this.selectedId);!e?.edited||!e.builtin||await se.confirm(`Reset "${e.name}"?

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
            ${be(this._fields(),this.values,(t,s)=>this._onChange(t,s))}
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
    `}});var In=e=>pe({connected(){let t=s=>this[e](s);window.addEventListener("keydown",t),this.$own(()=>window.removeEventListener("keydown",t))}});var ld=e=>{let t=new Map;for(let s of ia)t.set(s.id,{label:s.label,items:[]});for(let s of Os()){if(s.appliesTo!=="any"&&e&&!s.appliesTo.includes(e))continue;let n=t.get(s.category);n&&n.items.push(s)}return[...t.values()].filter(s=>s.items.length>0)},cd=P({tag:"studio-filter-strip",mixins:[In("_onKey")],style:!0,props:{filters:d.array({defaultValue:[]}),clipType:"",mode:"add",focused:!1},events:{"filter-add":d.object({id:d.string()}),"filter-replace":d.object({id:d.string()})},_onKey(e){if(this.mode!=="cycle"||!this.focused)return;let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)||e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();let s=this._allFilterIds();if(!s.length)return;let n=this._activeFilterId(),i=n?s.indexOf(n):-1,o=e.key==="ArrowRight"?(i+1)%s.length:(i-1+s.length)%s.length;this._pick(s[o])},_allFilterIds(){return ld(this.clipType).flatMap(e=>e.items.map(t=>t.id))},_activeFilterId(){return this.filters.length&&this.filters[this.filters.length-1]?.id||null},_pick(e){this.mode==="cycle"?this.$emit("filter-replace",{id:e}):this.$emit("filter-add",{id:e})},render(){let e=ld(this.clipType),t=this.mode==="cycle"?this._activeFilterId():null;return a`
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
    `}});var po=(e,t,s)=>{let n=t??e.default,i=`${Number(n).toFixed(e.step>=1?0:2)}${e.suffix||""}`;return a`
    <label class="filter-param">
      <span class="filter-param-label">${e.label} <span class="filter-param-value">${i}</span></span>
      <input type="range" class="filter-param-slider"
        min=${e.min} max=${e.max} step=${e.step}
        .value=${String(n)}
        @input=${o=>s(Number(o.target.value))} />
    </label>
  `},gs=({icon:e,name:t,unknown:s,onRemove:n,body:i})=>s?a`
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
  `,dd=P({tag:"studio-filter-stack",style:!0,props:{filters:d.array({defaultValue:[]}),clipType:"any",emptyText:"No filters yet. Add a color tweak, look preset, or effect below."},events:{"filters-change":d.object({filters:d.array()})},_emitChange(e){this.$emit("filters-change",{filters:e})},_add(e){this._emitChange([...this.filters||[],{id:e,params:_t(e)}])},_replaceLast(e){let t=[...this.filters||[]],s={id:e,params:_t(e)};t.length===0?t.push(s):t[t.length-1]=s,this._emitChange(t)},_remove(e){let t=[...this.filters||[]];t.splice(e,1),this._emitChange(t)},_patchParams(e,t){this._emitChange((this.filters||[]).map((s,n)=>n===e?{...s,params:{...s.params||{},...t}}:s))},render(){let e=this.filters||[];return a`
      <div class="anim-section">
        ${e.length===0?a`<div class="anim-empty">${this.emptyText}</div>`:a`
            <div class="anim-list">
              ${e.map((t,s)=>{let n=mi(t.id);return gs({icon:n?.icon,name:n?.name,unknown:n?"":`Unknown filter: ${t.id}`,onRemove:()=>this._remove(s),body:n?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(n.params||[]).map(i=>po(i,t.params?.[i.key],o=>this._patchParams(s,{[i.key]:o})))}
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
    `}});var vf=[{id:"all",label:"All"},{id:"sans-serif",label:"Sans"},{id:"serif",label:"Serif"},{id:"display",label:"Display"},{id:"handwriting",label:"Script"},{id:"monospace",label:"Mono"}],ud=P({tag:"studio-font-picker",style:!0,props:{value:"",open:!1,fonts:[],brandFonts:[],category:"all",search:""},events:{pick:d.object({family:d.string(),value:d.string()})},async connected(){this.fonts=await wa(),this.value&&ts(this.value),this._loadBrand(),this.$own(Oe(ya,()=>this._loadBrand()))},async _loadBrand(){let e=await V.getBrandKit();this.brandFonts=Us(e).fonts.filter(t=>t.family);for(let t of this.brandFonts)ts(t.family,t.weights)},_filtered(){let e=this.fonts;if(this.category!=="all"&&(e=e.filter(t=>t.category===this.category)),this.search){let t=this.search.toLowerCase();e=e.filter(s=>s.family.toLowerCase().includes(t))}return e},_pick(e,t){ts(e),this.value=e,this.open=!1,this.$emit("pick",{family:e,value:t?`token:font.${t}|${e}`:e})},_onItemHover(e){ts(e)},render(){return a`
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
              ${vf.map(e=>a`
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
    `}});var mo=[{id:"png",mime:"image/png",ext:"png",label:"PNG",supportsAlpha:!0,supportsQuality:!1},{id:"jpg",mime:"image/jpeg",ext:"jpg",label:"JPG",supportsAlpha:!1,supportsQuality:!0},{id:"webp",mime:"image/webp",ext:"webp",label:"WebP",supportsAlpha:!0,supportsQuality:!0}],pd=P({tag:"studio-image-export-modal",style:!0,props:{open:!1,meta:d.object(),format:"png",quality:.92,transparent:!1,scale:1},events:{close:d.any(),export:d.object({props:{format:d.string(),quality:d.number(),transparent:d.boolean(),scale:d.number()}})},_formatDef(){return mo.find(e=>e.id===this.format)||mo[0]},_close(){this.open=!1,this.$emit("close")},_submit(){let e=this._formatDef();this.$emit("export",{format:e.id,quality:e.supportsQuality?this.quality:1,transparent:e.supportsAlpha&&this.transparent,scale:this.scale||1}),this.open=!1},render(){if(!this.open)return a``;let e=this._formatDef(),t=this.meta?.width||0,s=this.meta?.height||0;return a`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${mo.map(n=>a`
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
    `}});var wf=ae(),md=le([]),Jk=Mr(()=>Ve.value),An=le(0),xf=ae(),hd=le([]),gd=ae(),fo=(e,t)=>{let s=e.peek();return e.subscribe(n=>{n!==s&&(s=n,t(n))})};var fd=!1;Wr.subscribe(e=>{fd||e===null||(fd=!0,xf.emit({newMode:null}))});fo(Hr.changed,()=>{md.value=md.peek().slice(),wf.emit({})});fo(Kr,()=>{An.value=An.peek()+1});fo(Yr,()=>{An.value=An.peek()+1});var Pn=(e,t,{loading:s,empty:n,error:i,ensure:o=!0}={})=>()=>{o&&Promise.resolve(e.ensure()).catch(()=>{});let r=e.value.value;if(r!=null)return n&&Array.isArray(r)&&r.length===0?n():t(r);let l=e.error.value;return l?i?i(l):a`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${G("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,s?s():a`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var $f=320,ho=new Map,go=()=>({meta:{width:480,height:480,fps:30,duration:1e3,background:"#15152a"},layers:[{id:"bg",type:"color-bg",start:0,duration:1e3,gradient:{from:"#34346a",to:"#0e0e1c",angle:135}},{id:"green",type:"shape",shape:"rect",start:0,duration:1e3,x:.8,y:.8,width:200,height:200,color:"#22c55e",cornerRadius:16},{id:"circ",type:"shape",shape:"ellipse",start:0,duration:1e3,x:.34,y:.4,width:210,height:210,color:"#ff6b35"},{id:"rect",type:"shape",shape:"rect",start:0,duration:1e3,x:.62,y:.56,width:180,height:180,color:"#3b82f6",cornerRadius:28},{id:"txt",type:"text",start:0,duration:1e3,text:"Aa",x:.5,y:.48,fontFamily:"Anton",fontWeight:400,fontSize:150,color:"#ffffff",align:"center"}]}),bo=async(e,t)=>{try{let s=await St(e,{format:"webp",quality:.82,scale:$f/e.meta.width,t});return s?URL.createObjectURL(s):""}catch{return""}},yo=async(e,t)=>{if(ho.has(e))return ho.get(e);let s=await t();return ho.set(e,s),s},bd=e=>yo(`fx:${e}`,()=>{let t=go();return t.effects=[{id:e,params:ra(e)}],bo(t,0)}),yd=e=>yo(`flt:${e}`,()=>{let t=go();return t.filters=[{id:e,params:_t(e)}],bo(t,0)}),vd=e=>yo(`an:${e}`,()=>{let t=go(),s=na(e)||{},n=s.duration||400,i=t.layers.find(o=>o.id==="txt");return i&&(i.animations=[{presetId:e,range:"in",params:s}]),bo(t,Math.round(n*.45))});var kf=["youtube.com","youtu.be","instagram.com","tiktok.com","x.com","twitter.com","vimeo.com","facebook.com","fb.watch","reddit.com"],_f=e=>{if(!/^https?:\/\//i.test(String(e||"")))return!1;try{let t=new URL(String(e)).hostname.toLowerCase();return kf.some(s=>t===s||t.endsWith(`.${s}`))}catch{return!1}},zt=e=>/^https?:\/\//i.test(String(e||"").trim()),wd=e=>{let t=String(e||"").trim();return t?zt(t)?{kind:_f(t)?"social-url":"url",url:t}:{kind:"query",text:t}:{kind:"empty"}};var Ft=e=>{let t=Array.isArray(e)?e:[e];return pe({props:{_thumbObserver:d.object({reactive:!1,defaultValue:null})},connected(){this.$own(()=>{this._thumbObserver?.disconnect(),this._thumbObserver=null})},updated(){queueMicrotask(()=>this._observeThumbs())},_observeThumbs(){if(this.isConnected){this._thumbObserver?.disconnect(),this._thumbObserver=new IntersectionObserver(s=>{for(let n of s){if(!n.isIntersecting)continue;let i=n.target,o=t.find(r=>i.matches(r.selector));o&&this[o.load](i.dataset[o.key]||"")}},{rootMargin:t[0]?.rootMargin||"200px"});for(let s of t)for(let n of this.querySelectorAll(s.selector))this._thumbObserver.observe(n)}}})},xd=e=>pe({connected(){let t=new IntersectionObserver(s=>{s.some(n=>n.isIntersecting)&&this[e]()},{rootMargin:"100px"});t.observe(this),this.$own(()=>t.disconnect())}});var Sf={"project.json":"clapperboard"},Mf={json:"braces",md:"file-text"},Tf=e=>{let t=e.split(".").pop()?.toLowerCase()||"";return Sf[e]||Mf[t]||Ws(ss(t))},vo=Qr,$d=e=>e.replace(vo,"").replace(/\/+$/,""),bs=e=>ve($t($d(e))),Cf=e=>{if(e.endsWith("/project.json"))return bs(e.replace(/project\.json$/,""))},Ef=e=>e.replace(/\/+$/,"").split("/").pop()||"",wo=(e,t)=>{let s=t.tree[e];if(!s)return"";let n=Ef(e),i=!!t.expanded[e];if(s.type==="file")return a`
      <lc-tree-item label=${n} icon=${Tf(n)}
        @click=${c=>{c.stopPropagation(),Cf(e)}}>
      </lc-tree-item>
    `;let o=s.project,r=o&&o.name||n,l=o?o.kind==="image"?"image":"clapperboard":i?"folder-open":"folder";return a`
    <lc-tree-item label=${r} icon=${l} ?expanded=${i}
      @click=${c=>{c.stopPropagation(),t.on.toggle(e)}}>
      ${o?a`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${c=>{c.stopPropagation(),bs(e)}}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      `:""}
      ${i?(s.children||[]).map(c=>wo(c,t)):""}
    </lc-tree-item>
  `},If=(e,t)=>{let s=t.tree[e],n=s?.project;if(!n)return"";let i=n.kind==="image"?"image":n.kind==="carousel"?"layers":"clapperboard";return a`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${()=>bs(e)}>
        <lc-icon name=${i} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${n.name||$d(e)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${o=>t.on.showProjectMenu(o,e)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${t.expanded[e]?a`
      <div class="cs-project-files">
        <lc-tree>${(s.children||[]).map(o=>wo(o,t))}</lc-tree>
      </div>
    `:""}
  `},Af=e=>{let s=(e.tree[vo]?.children||[]).filter(o=>!o.replace(vo,"").split("/")[0].startsWith("_"));if(!s.length)return a`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;let n=s.filter(o=>e.tree[o]?.project),i=s.filter(o=>!e.tree[o]?.project);return a`
    <div class="px-1 py-1">
      ${n.map(o=>If(o,e))}
      ${i.length?a`<lc-tree>${i.map(o=>wo(o,e))}</lc-tree>`:""}
    </div>
  `},kd=e=>a`
  <lc-sidebar-section label="Media" .count=${e.projectCount} ?collapsed=${e.collapsed}
    @toggle=${t=>e.on.toggleCollapsed(t.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${t=>e.on.showNewProjectMenu(t)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${Pn(e.projects,()=>Af(e),{loading:()=>a`<div class="p-3 text-xs text-muted">Loading…</div>`})}
  </lc-sidebar-section>
`;var xo=null,Pf=()=>{if(xo?.isConnected)return xo;let e=document.createElement("lc-context-menu");return document.body.appendChild(e),xo=e,e},Qe=(e,{items:t,target:s,point:n,anchor:i,position:o="bottom-left"})=>{let r=n??(e?{x:e.clientX,y:e.clientY}:{x:0,y:0}),l=Pf(),c=i??(e?.currentTarget instanceof Element?e.currentTarget:null);c?l.openFor(c,{items:t,target:s,position:o}):l.openAt(r.x,r.y,{items:t,target:s})};var _d={renders:"render",needs:"project"},Rf=e=>_d[e]?{source:_d[e]}:{kind:e},jf=async e=>{if(!e)return{items:[],thumbs:{}};let t=await ga();return{items:t,thumbs:await Sa(t)}},Of=e=>({id:`asset:${e.uri}`,kind:"asset",label:e.name||e.title||"Asset",icon:Ws(e.kind),category:e.kind||"other",meta:e.source==="render"?"Render":e.kind||"",asset:{uri:e.uri,kind:String(e.kind||""),ext:String(e.ext||"")}}),Sd=P({tag:"studio-insert-browser",style:!0,mixins:[Ft({selector:"[data-insert]",key:"insert",load:"_ensureThumb"})],props:{mode:d.string({defaultValue:"insert",sync:"local"}),insertTab:d.string({defaultValue:"media",sync:"studioDoc"}),insertCategory:d.string({defaultValue:"all",sync:"studioDoc"}),recentInserts:d.array({defaultValue:[],sync:"studioDoc"}),project:d.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:d.object({defaultValue:null,sync:"studioDoc"}),query:"",importing:!1,library:d.array({defaultValue:[]}),thumbs:d.object({defaultValue:{}}),itemThumbs:d.object({defaultValue:{}}),tree:d.object({defaultValue:{}}),expanded:d.object({defaultValue:{}}),projectCount:0,_media:d.object({reactive:!1,defaultValue:null}),_projects:d.object({reactive:!1,defaultValue:null})},async connected(){this._media=bi(()=>jf(we()),{name:"studio:insert-media",invalidateOn:gd}),this._projects=bi(()=>{let e=we();return e?Zr({fs:e}):{tree:{},projectCount:0}},{name:"studio:insert-projects"}),this.$own([this._media.subscribe(e=>{this.library=e?.items??[],this.thumbs=e?.thumbs??{}}),hd.subscribe(()=>this._media.invalidate()),Oe(Vs,()=>{this._media.invalidate(),this._projects.invalidate()}),Oe(Bs,()=>this._media.invalidate()),va.on(()=>this._media.invalidate()),this._projects.subscribe(e=>{this.tree=e?.tree??{},this.projectCount=e?.projectCount??0}),this._media.dispose,this._projects.dispose]),await Promise.all([this._media.ensure(),this._projects.ensure()])},_kind(){return this.project?.kind||"video"},_category(){return za(this.insertTab,this.insertCategory,this._kind())},_assetItems(){let e=this._category(),t=this.insertTab==="audio"?"audio":e;return _a(this.library,Rf(t)).filter(s=>!s.disabled&&s.uri&&(this.insertTab!=="media"||s.kind!=="audio")).map(Of)},_selectionItems(){let e=this._category();return e==="filters"?Os().map(t=>({id:`filter:${t.id}`,kind:"filter",refId:t.id,label:t.name,icon:t.icon||"palette",category:e})):e==="effects"?Ds.map(t=>({id:`effect:${t.id}`,kind:"effect",refId:t.id,label:t.label,icon:t.icon||"wand-2",category:e})):e==="animations"?js(this.selectedClip?.type||"text").map(t=>({id:`preset:${t.id}`,kind:"preset",refId:t.id,label:t.label,icon:t.icon||"sparkles",category:e})):[]},_items(){let e=this.insertTab,t=this._category(),s=Fa(e,{kind:this._kind(),snippets:ua()});return e==="media"||e==="audio"?Xs([...Gs(s,t==="all"?"all":"capture"),...this._assetItems()],this.query):e==="effects"?Xs([...Gs(s,t),...this._selectionItems()],this.query):Xs(Gs(s,t),this.query)},async _ensureThumb(e){if(!e||this.itemThumbs[e]!==void 0)return;let[t,s]=[e.slice(0,e.indexOf(":")),e.slice(e.indexOf(":")+1)],n="";try{if(t==="snippet"){let i=ut(s);i&&i.build&&(n=await V.snippetPreview(i,hs(i.inputs||[])))}else if(t==="filter")n=await yd(s);else if(t==="effect")n=await bd(s);else if(t==="preset")n=await vd(s);else return}catch{n=""}this.itemThumbs={...this.itemThumbs,[e]:n}},async _onSearchKey(e){if(e.key!=="Enter"||!zt(this.query)||this.importing)return;let t=wd(this.query);if(!(t.kind!=="url"&&t.kind!=="social-url")){this.importing=!0;try{let s=await V.importFromUrl(t.url,{audioOnly:this.insertTab==="audio"});se.notify({title:"Added to the library",body:s.name,kind:"success"}),this.query=""}catch(s){se.notify({title:"Import failed",body:s instanceof Error?s.message:String(s),kind:"error"})}this.importing=!1}},_onDragStart(e,t){t.kind!=="asset"||!t.asset||!e.dataTransfer||ka(e.dataTransfer,t.asset)},_onContextMenu(e,t){let s=[{label:"Insert",icon:"plus",action:()=>R.insertItem(t)}];if(t.kind==="asset"&&t.asset&&s.push({label:"Remove from library",icon:"trash-2",action:()=>{ha(t.asset.uri)}}),t.kind==="snippet"&&t.userDefined&&t.snippetId){let n=t.snippetId;s.push({label:"Delete snippet",icon:"trash-2",action:()=>da(n)})}e.preventDefault(),Qe(null,{items:s,point:{x:e.clientX,y:e.clientY}})},_renderTile(e){let t=e.kind==="asset"&&e.asset?this.thumbs[String(e.asset.uri)]:this.itemThumbs[e.id];return a`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${e.id} title=${e.description||e.label}
        src=${t||""} icon=${t?"":e.icon} label=${e.label} meta=${e.meta||""} badge=${e.configurable?"Options":""}
        draggable=${e.kind==="asset"?"true":"false"}
        @dragstart=${s=>this._onDragStart(s,e)}
        @select=${()=>R.insertItem(e)}
        @contextmenu=${s=>this._onContextMenu(s,e)}></lc-tile>
    `},_renderInsert(){let e=R,t=this._kind(),s=this._category(),n=zt(this.query)?[]:this._items(),i=this.recentInserts.map(r=>n.find(l=>l.id===r)).filter(r=>!!r).slice(0,4),o=this.insertTab==="effects"&&s!=="transition"&&!this.selectedClip;return a`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing?"loader":zt(this.query)?"link":"search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${r=>{this.query=String(r.detail.value||"")}}
          @keydown=${r=>this._onSearchKey(r)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${Da.map(r=>a`
            <button class="ib-tab ${this.insertTab===r.id?"is-active":""}" role="tab" data-insert-tab=${r.id}
              aria-selected=${this.insertTab===r.id?"true":"false"} @click=${()=>e.openInsertBrowser(r.id)}>
              <lc-icon name=${r.icon} size="15"></lc-icon>
              <span>${r.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${La(this.insertTab,t).map(r=>a`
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
          ${this.insertTab==="media"||this.insertTab==="audio"?Pn(this._media,()=>this._renderGrid(n),{loading:()=>a`<div class="ib-hint">Loading…</div>`}):this._renderGrid(n)}
        </section>
      </div>
    `},_renderGrid(e){return e.length?a`<div class="ib-grid">${e.map(t=>this._renderTile(t))}</div>`:zt(this.query)?a`<div class="ib-empty">Press Enter to import this link into the library.</div>`:this.query?a`<div class="ib-empty">Nothing matches "${this.query}".</div>`:this.insertTab==="media"||this.insertTab==="audio"?a`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`:a`<div class="ib-empty">Nothing here for this project.</div>`},_renderProjects(){return kd({tree:this.tree,expanded:this.expanded,projectCount:this.projectCount,collapsed:!1,projects:this._projects,on:{toggleCollapsed:()=>{},showNewProjectMenu:()=>ve("templates://browse"),toggle:e=>{this.expanded={...this.expanded,[e]:!this.expanded[e]}},showProjectMenu:(e,t)=>{e.stopPropagation(),Qe(e,{items:[{label:"Open",icon:"arrow-up-right",action:()=>bs(t)}],anchor:e.currentTarget,position:"bottom-right"})}}})},render(){return a`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{value:"insert",label:"Insert"},{value:"projects",label:"Projects"}]} value=${this.mode}
            @change=${e=>{this.mode=e.detail.value}}></lc-segmented>
        </div>
        ${this.mode==="projects"?a`<div class="ib-body">${this._renderProjects()}</div>`:this._renderInsert()}
      </div>
    `}});var Md=({event:e,stripCol:t,rowsEl:s,msPerPx:n=Qs})=>{if(!t||!s||!e)return null;let i=t.getBoundingClientRect(),o=s.getBoundingClientRect(),r=Math.max(0,e.clientX-i.left),l=Math.max(0,e.clientY-o.top),c=Math.max(0,Js(r*n)),m=Math.max(0,Math.floor(l/mt));return{ms:c,displayIdx:m}},Rn=(e,t)=>{let s=new Set;if(!e)return s;if(s.add(e),(t||[]).find(i=>i.id===e)?.type==="group")for(let i of t)i.parentId===e&&s.add(i.id);return s},ys=({rows:e,displayIdx:t,allLayers:s,sourceSet:n})=>{let i=(s||[]).filter(r=>!n.has(r.id)),o=null;for(let r=t;r<(e||[]).length;r++){let l=e[r];if(l.depth===0&&!n.has(l.layer.id)){o=l.layer;break}}return o?i.findIndex(r=>r.id===o.id)+1:0},Td=({rows:e,displayIdx:t,allLayers:s})=>ys({rows:e,displayIdx:t,allLayers:s,sourceSet:new Set});var Df={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder"},Cd=(e,t)=>a`
  <input type="text" class="lp-rename" data-rename=${e.id}
    .value=${e.name||""}
    @click=${s=>s.stopPropagation()}
    @blur=${s=>t.commitRename(e,s.target.value)}
    @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(t.cancelRename(),s.target.blur())}} />
`,Lf=(e,t)=>{let{selectedClipIds:s,renamingId:n,timeline:i,dragPrefix:o,on:r}=t,l=s?.includes(e.id),c=!!e.hidden,m=(i?.layers||[]).filter(x=>x.parentId===e.id).length,f=e.name||"Group",y=n===e.id,g=!!e.locked;return a`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${l?"is-selected":""} ${c?"is-off":""} ${g?"is-locked":""}"
        title="${f} · ${m} child${m===1?"":"ren"}"
        @click=${x=>r.rowClick(x,e)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${c?"is-off":""}"
          title=${c?"Show group":"Hide group"}
          @click=${x=>r.toggleVisibility(x,e)}>
          <lc-icon name=${c?"eye-off":"eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${g?"is-on":""}" data-lock
          title=${g?"Unlock group":"Lock group"}
          @click=${x=>r.toggleLock(x,e)}>
          <lc-icon name=${g?"lock":"lock-open"} size="12"></lc-icon>
        </button>
        <button class="cr-row-caret"
          title=${e.collapsed?"Expand":"Collapse"}
          @click=${x=>{x.stopPropagation(),r.toggleGroupCollapse(e)}}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="12" class="lp-type cr-group-icon"></lc-icon>
        ${y?Cd(e,r):a`
          <span class="lp-name"
            @dblclick=${x=>{x.stopPropagation(),r.startRename(e)}}>${f}</span>
        `}
        <span class="lp-group-count">${m}</span>
        <button class="cr-row-kebab"
          title="More"
          @click=${x=>r.openMenu(x,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},zf=(e,t,s)=>{let{selectedClipIds:n,renamingId:i,dragPrefix:o,on:r}=s,l=n?.includes(e.id),c=e.hidden,m=Df[e.type]||"circle",f=ce[e.type],y=nt(e),g=Me(s.timeline.layers||[],e),x=`${f?.label||e.type}${c?" \xB7 hidden":""}${g?" \xB7 locked":""}`,M=i===e.id;return a`
    <lc-draggable dragged-id="${o}${e.id}" handle=".cr-row-grip">
      <div class="lp-row ${t?"lp-child-row":""} ${l?"is-selected":""} ${c?"is-off":""} ${g?"is-locked":""}"
        title=${x}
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
        ${M?Cd(e,r):a`
          <span class="lp-name"
            @dblclick=${_=>{_.stopPropagation(),r.startRename(e)}}>${y}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${_=>r.openMenu(_,e)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `},Ed=(e,t)=>e.isGroup?Lf(e.layer,t):zf(e.layer,e.depth,t);var Ff=new Map;var Nt=(e,t)=>{let s=Ff.get(e);if(s!==void 0)return s.run(t)};var $o=(e,t)=>{R.selectClip(e.id,"set"),setTimeout(()=>Nt(t),0)},Nf=(e,{onRename:t}={})=>{let s=R;if(e.type==="group")return[{label:"Rename group",icon:"pencil",group:"1",action:()=>t?.(e)},{label:e.locked?"Unlock group":"Lock group",icon:e.locked?"lock-open":"lock",group:"1",action:()=>s.toggleLock(e.id)},{label:"Save as snippet\u2026",icon:"bookmark-plus",group:"1",action:()=>s.saveGroupAsSnippet(e.id)},{label:"Ungroup",icon:"ungroup",group:"1",action:()=>s.ungroup(e.id)},{label:"Delete group + children",icon:"trash-2",group:"9",action:()=>s.deleteGroupCascade(e.id)}];let n=[{label:"Rename",icon:"pencil",group:"1",action:()=>t?.(e)},{label:"Duplicate",icon:"copy",group:"1",action:()=>s.duplicateLayer(e.id)},{label:e.locked?"Unlock":"Lock",icon:e.locked?"lock-open":"lock",group:"1",action:()=>s.toggleLock(e.id)},{label:"Split at playhead",icon:"scissors",group:"1",action:()=>s.splitLayers([e.id])}];return e.parentId&&n.push({label:"Remove from group",icon:"folder-minus",group:"2",action:()=>s.removeFromGroup(e.id)}),n.push({label:"Bring to front",icon:"chevrons-up",group:"3",action:()=>s.layerFront(e.id)},{label:"Bring forward",icon:"chevron-up",group:"3",action:()=>s.layerUp(e.id)},{label:"Send backward",icon:"chevron-down",group:"3",action:()=>s.layerDown(e.id)},{label:"Send to back",icon:"chevrons-down",group:"3",action:()=>s.layerBack(e.id)}),e.type==="image"&&n.push({label:"Replace image",icon:"image",group:"4",action:()=>$o(e,"studio.image.replace")},{label:"Remove background",icon:"scissors",group:"4",action:()=>$o(e,"studio.image.removeBg")},{label:"Remove object",icon:"eraser",group:"4",action:()=>$o(e,"studio.image.erase")}),n.push({label:"Delete",icon:"trash-2",group:"9",action:()=>s.deleteClip(e.id)}),n},bt=(e,t,s)=>{Qe(null,{items:Nf(e,s),target:e,point:t})};var ko="studio-layer:",Id=P({tag:"studio-layer-panel",style:!0,props:{timeline:d.object(),selectedClipIds:d.array({defaultValue:[]}),renamingId:""},_displayRows(){return Rs(this.timeline?.layers||[])},_toggleGroupCollapse(e){R.updateClip(e.id,{collapsed:!e.collapsed})},_toggleVisibility(e,t){e.stopPropagation(),e.preventDefault(),R.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_onRowClick(e,t){if(this.renamingId===t.id)return;let s=e.shiftKey||e.metaKey||e.ctrlKey?"toggle":"set";R.selectClip(t.id,s)},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let s=e.currentTarget.getBoundingClientRect();bt(t,{x:s.left,y:s.bottom+4},{onRename:n=>this._startRename(n)})},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let s=(t||"").trim();s!==(e.name||"")&&R.updateClip(e.id,{name:s||null})},_rowCtx(){return{timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,dragPrefix:ko,on:{rowClick:(e,t)=>this._onRowClick(e,t),toggleVisibility:(e,t)=>this._toggleVisibility(e,t),toggleLock:(e,t)=>this._toggleLock(e,t),openMenu:(e,t)=>this._openRowMenu(e,t),startRename:e=>this._startRename(e),commitRename:(e,t)=>this._commitRename(e,t),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:e=>this._toggleGroupCollapse(e)}}},_onLayerDrop(e){let t=R;if(!e?.draggedId?.startsWith?.(ko))return;let s=e.draggedId.slice(ko.length),n=this.timeline?.layers||[];if(!n.find(r=>r.id===s))return;let i=Rn(s,n),o=ys({rows:this._displayRows(),displayIdx:e.index??0,allLayers:n,sourceSet:i});i.size>1?t.moveLayers([...i],o):t.moveLayer(s,o)},render(){if(!this.timeline)return a``;let e=this._displayRows(),t=this._rowCtx();return a`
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
            ${e.map(s=>Ed(s,t))}
          </lc-droparea>
        `}
      </div>
    `}});var Vf=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],Ad=(e,t="en",s=Date.now())=>{let n=Date.parse(e||"");if(Number.isNaN(n))return"";let i=n-s;try{let o=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[r,l]of Vf)if(Math.abs(i)>=l)return o.format(Math.round(i/l),r);return o.format(0,"second")}catch{return""}};var qf=30*864e5,Bf=9,Uf=[{value:"",label:"All"},{value:"video",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],Hf={video:"clapperboard",image:"image",carousel:"layers",story:"smartphone"},Wf={video:"Reel",image:"Image",carousel:"Carousel",story:"Story"},Pd=e=>Ve.value.includes(e),_o=e=>{let t=e.kind||"video",s=Number(e.width)||0,n=Number(e.height)||0;return t==="image"&&s&&n/s>1.7?"story":t},Kf=()=>document.documentElement.lang||navigator.language||"en",Rd=P({tag:"studio-projects-view",style:!0,mixins:[Ft([{selector:"[data-cover]",key:"cover",load:"_ensureCover"},{selector:"[data-template]",key:"template",load:"_ensureTemplateThumb"}])],props:{uri:d.string(),projects:d.array({defaultValue:[]}),rendered:d.object({attribute:!1,defaultValue:{}}),covers:d.object({attribute:!1,defaultValue:{}}),templates:d.array({defaultValue:[]}),templateTotal:0,templateThumbs:d.object({attribute:!1,defaultValue:{}}),kind:"",kinds:d.array({defaultValue:[]}),show:"progress",loaded:!1,unavailable:""},async connected(){let e=await Tt();if(!e.ready){this.unavailable=e.error,this.loaded=!0;return}let t=()=>(this.covers={},this._loadProjects());return this.$own([Oe(Vs,t),Oe(Bs,t),Oe(qs,()=>this._loadTemplates())]),Promise.all([this._loadProjects(),this._loadTemplates()])},async _loadProjects(){let e=Array.isArray(this.kinds)&&this.kinds.length?this.kinds:void 0,t=await V.listProjects({kinds:e}).catch(()=>[]),s=await Promise.all(t.map(n=>V.listRenders(n.slug).then(i=>i.length).catch(()=>0)));this.rendered=Object.fromEntries(t.map((n,i)=>[n.slug,s[i]])),this.projects=t,this.loaded=!0},async _loadTemplates(){let t=(await V.templateEntries().catch(()=>[])).filter(s=>V.templateKind(s.kind)?.creates);this.templateTotal=t.length,this.templates=t.slice(0,4)},async _ensureCover(e){if(!e||this.covers[e]!==void 0)return;let t=this.projects.find(n=>n.slug===e);if(!t)return;this.covers={...this.covers,[e]:""};let s=await V.projectCover(t);this.covers={...this.covers,[e]:s||""}},async _ensureTemplateThumb(e){if(!e||this.templateThumbs[e]!==void 0)return;this.templateThumbs={...this.templateThumbs,[e]:""};let t=await V.templatePreview(e,{width:160}).catch(()=>null);this.templateThumbs={...this.templateThumbs,[e]:t||""}},_fromIdea(){if(Pd("planning"))return ve("planning://ideas");Nt("studio.newMedia",{kind:this.kind==="story"?"image":this.kind})},async _use(e){let t=V.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);await V.createFromTemplate({templateId:e.id,name:e.name,inputs:Fs(t,{}),open:!0})}},_status(e){return this.rendered[e.slug]?{label:"Rendered",variant:"success"}:e.updatedAt&&e.updatedAt!==e.createdAt?{label:"Editing",variant:"warning"}:{label:"Draft",variant:"default"}},_kindLine(e){let t=_o(e),s=[Wf[t]||t];t==="video"&&e.durationMs&&s.push(`${Math.round(Number(e.durationMs)/1e3)}s`);let n=e.updatedAt?Ad(e.updatedAt,Kf()):"";return n&&s.push(n),s.join(", ")},_visible(){let e=this.kind?this.projects.filter(n=>_o(n)===this.kind):this.projects;if(this.show==="all")return e;let t=Date.now()-qf,s=e.filter(n=>(Date.parse(n.updatedAt||"")||0)>=t);return(s.length?s:e).slice(0,Bf)},_renderProject(e){let t=this._status(e),s=this.covers[e.slug],n=()=>ve($t(e.slug));return a`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${!1} src=${s||""} alt=${e.name}
        data-cover=${e.slug} data-project=${e.slug}
        @click=${n} @keydown=${i=>{i.key==="Enter"&&n()}}>
        <lc-badge slot="top" soft dot size="sm" variant=${t.variant}>${t.label}</lc-badge>
        ${s?"":a`<lc-icon slot="bottom" class="pv-kind-icon" name=${Hf[_o(e)]||"clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${e.name}</span>
        <span class="pv-meta">${this._kindLine(e)}</span>
      </lc-media-card>
    `},_renderGrid(){let e=this._visible();return a`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{value:"progress",label:"In progress"},{value:"all",label:`All ${this.projects.length} projects`}]} value=${this.show}
            @change=${t=>{this.show=t.detail.value}}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${Uf} value=${this.kind}
            @change=${t=>{this.kind=t.detail.value}}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${e.map(t=>this._renderProject(t))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${()=>this._fromIdea()} @keydown=${t=>{t.key==="Enter"&&this._fromIdea()}}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${Pd("planning")?"Turn a scripted idea into a project.":"Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded&&!e.length?a`<p class="pv-none">No projects of this kind yet.</p>`:""}
      </section>
    `},_renderTemplates(){return this.templates.length?a`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${()=>ve("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
        ${this.templates.map(e=>{let t=V.templateKind(e.kind),s=this.templateThumbs[e.id];return a`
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
    `}});var Yf=e=>typeof e=="string"&&e.startsWith("token:color."),Gf=e=>typeof e=="string"&&e.startsWith("token:font."),Xf=e=>String(e).replace(/^token:color\./,"").split("|")[0],Qf=e=>String(e).replace(/^token:font\./,"").split("|")[0],So=e=>e.brandKit??null,Jf=[300,400,500,600,700,800],Zf=(e,t,s)=>{let n=e.brandColors||[];return n.length?s`
    <div class="brand-swatches">
      ${n.map(i=>s`
        <button class="brand-swatch" title=${`${i.name||i.value}${i.role?` (${i.role}, brand-linked)`:""}`}
          style="background:${i.value}"
          @click=${()=>t(i.role?`token:color.${i.role}|${i.value}`:i.value)}></button>
      `)}
    </div>
  `:""},jd=(e,t,s)=>s`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${e}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${t}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;ne("clip-color",(e,t,s,n)=>{let i=Yf(t),o=i?Hs(t,So(e))||"#000000":t||"#000000";return n`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${o} @input=${r=>s(r.target.value)} />
      ${i?jd(Xf(t),()=>s(o),n):n`<input type="text" class="field-input flex-1 font-mono" .value=${t??""}
            @input=${r=>s(r.target.value)} />`}
    </div>
    ${Zf(e,s,n)}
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
  `});ne("clip-font",(e,t,s,n)=>{let i=Gf(t),o=i?Hs(t,So(e))||"":t||"";return n`
    ${i?n`<div class="mb-1">${jd(Qf(t),()=>s(o),n)}</div>`:""}
    <studio-font-picker .value=${o}
      @pick=${r=>s(r.detail.value??r.detail.family)}></studio-font-picker>
  `});ne("clip-weight",(e,t,s,n)=>{let i=Hs(e.fontFamily,So(e)),o=(i?xa(i)?.variants:null)||Jf,r=Number(t)||400;return n`
    <div class="weight-row">
      ${o.map(l=>n`
        <button class="weight-chip ${r===l?"is-active":""}"
          @click=${()=>s(l)}>${l}</button>
      `)}
    </div>
  `});ne("clip-icon",(e,t,s,n)=>n`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${t??""} @input=${i=>s(i.target.value)} />
  </div>
`);ne("clip-markup",(e,t,s,n)=>{let i=e.spans,o=Array.isArray(i)&&i.length>0&&!Zs(i),r=!o&&Zs(i)?Ua(i):t??"";return n`
    <textarea rows="3" class="field-input field-textarea" .value=${r} ?disabled=${o}
      @input=${l=>s(l.target.value)}></textarea>
    ${o?n`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>`:""}
    ${!o&&Zs(i)?n`<span class="text-xs text-muted">==word== renders in the accent color.</span>`:""}
  `});ne("clip-file",(e,t,s,n)=>{let i=typeof t=="string"?t:"",{thumbUrl:o,onUpload:r,onReplace:l,onRemoveBg:c,onErase:m}=e,f=(e.accept||"image/*").includes("image");return n`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${o?`background-image:url(${o});`:""}>
        ${o?"":n`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${i}
          @input=${y=>s(y.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${e.accept||"image/*"}
              @change=${y=>{let g=y.target.files?.[0];g&&r(g),y.target.value=""}} />
          </label>
          ${i?n`<button class="file-clear-button" @click=${()=>s("")}>Clear</button>`:""}
          ${i&&f?n`
            ${l?n`<button class="file-clear-button" @click=${l}><lc-icon name="image" size="11"></lc-icon> Replace</button>`:""}
            ${c?n`<button class="file-clear-button" @click=${()=>c(i)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>`:""}
            ${m?n`<button class="file-clear-button" @click=${()=>m(i)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>`:""}
          `:""}
        </div>
      </div>
    </div>
  `});var Od=new Set(["box.x","box.y","rotation","opacity"]),eh=new Set(["color","gradient","pan","font","weight","icon"]),th=(e,t)=>{let s={name:e.key,label:e.label,type:"text"};return e.help&&(s.help=e.help),e.options&&(s.options=e.options),e.min!=null&&(s.min=e.min),e.max!=null&&(s.max=e.max),e.step!=null&&(s.step=e.step),e.type==="longtext"?e.key==="text"&&t?.type==="text"?{...s,cmsType:"clip-markup"}:{...s,type:"textarea",rows:3}:e.type==="boolean"?{...s,type:"checkbox",checkboxLabel:e.label}:e.type==="file"?{...s,cmsType:"clip-file",accept:e.accept||"image/*"}:eh.has(e.type)?{...s,cmsType:`clip-${e.type}`}:e.type==="select"||e.type==="number"?{...s,type:e.type}:s},jn=(e,t)=>e.filter(s=>!Od.has(s.key)).map(s=>th(s,t)),On=(e,t)=>e?.type==="number"?t===""||t==null?null:Number(t):e?.type==="checkbox"?!!t:t,Dd=(e,t)=>{if(!e.length)return[];let[s,...n]=e.map(i=>t(i));return s.filter(i=>!Od.has(i.key)&&i.type!=="file"&&n.every(o=>o.some(r=>r.key===i.key&&r.type===i.type)))},Ld=(e,t)=>{let s={};for(let n of t){let i=e.map(o=>o[n.key]);i.every(o=>o===i[0])&&(s[n.key]=i[0])}return s};var sh=[{value:"normal",label:"Normal"},{value:"multiply",label:"Multiply"},{value:"screen",label:"Screen"},{value:"overlay",label:"Overlay"},{value:"darken",label:"Darken"},{value:"lighten",label:"Lighten"},{value:"color-dodge",label:"Color dodge"},{value:"color-burn",label:"Color burn"},{value:"hard-light",label:"Hard light"},{value:"soft-light",label:"Soft light"},{value:"difference",label:"Difference"},{value:"exclusion",label:"Exclusion"},{value:"hue",label:"Hue"},{value:"saturation",label:"Saturation"},{value:"color",label:"Color"},{value:"luminosity",label:"Luminosity"}],nh=[{value:"alpha",label:"Alpha (transparency)"},{value:"luma",label:"Luma (brightness)"}],zd=({clip:e,on:t})=>{let s=R;return!e.type||e.type==="audio"||e.type==="color-bg"?"":a`
      <studio-filter-stack
        .filters=${e.filters||[]}
        .clipType=${e.type}
        @filters-change=${n=>s.updateClip(e.id,{filters:n.detail.filters})}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${()=>t.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `},Fd=({clip:e,layers:t,on:s})=>{let n=R;if(e.type==="audio"||e.type==="color-bg")return"";let i=e.effects||[],o=e.blend||"normal",r=e.mask||null,l=(t||[]).filter(c=>c.id&&c.id!==e.id&&c.type!=="group"&&c.type!=="audio");return a`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${c=>n.updateClip(e.id,{blend:c.target.value})}>
            ${sh.map(c=>a`<option value=${c.value} ?selected=${c.value===o}>${c.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${c=>{let m=c.target.value;n.updateClip(e.id,{mask:m?{type:r?.type||"alpha",source:m,invert:r?.invert||!1}:null})}}>
            <option value="" ?selected=${!r?.source}>None</option>
            ${l.map(c=>a`<option value=${c.id} ?selected=${r?.source===c.id}>${c.name||c.type} (${c.id})</option>`)}
          </select>
          ${r?.source?a`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${c=>n.updateClip(e.id,{mask:{...r,type:c.target.value}})}>
                ${nh.map(c=>a`<option value=${c.value} ?selected=${(r.type||"alpha")===c.value}>${c.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!r.invert} @change=${c=>n.updateClip(e.id,{mask:{...r,invert:c.target.checked}})} /> Invert
              </label>
            </div>`:D}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${i.length===0?a`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`:a`<div class="anim-list">
              ${i.map((c,m)=>{let f=oa(c.id);return gs({icon:f?.icon||"sparkles",name:f?.label,unknown:f?"":`Unknown effect: ${c.id}`,onRemove:()=>n.removeFromClipList(e.id,"effects",m),body:f?a`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(f.params||[]).map(y=>po(y,c.params?.[y.key],g=>n.patchClipListParams(e.id,"effects",m,{[y.key]:g})))}
                    </div>
                  `:null})})}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${()=>s.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${Ds.map(c=>a`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${c.label} @click=${()=>n.addEffect(e.id,c.id)}>
                <lc-icon name=${c.icon||"sparkles"} size="11"></lc-icon> ${c.label}
              </button>`)}
          </div>
        </div>
      </div>
    `};var ih=[{value:"in",label:"Intro (in)"},{value:"out",label:"Outro (out)"},{value:"ambient",label:"Ambient (full)"}],oh=["linear","easeIn","easeOut","easeInOut","easeOutBack","easeInOutBack","easeOutBounce","easeOutElastic"],Nd=({clip:e})=>{let t=R;if(e.type==="audio"||e.type==="color-bg")return"";let s=e.keyframes||[],n=new Set(s.map(o=>o.prop)),i=$i.filter(o=>!n.has(o.value)&&(o.value!=="textReveal"||e.type==="text"));return a`
      <div class="anim-section flex flex-col gap-3">
        ${s.length===0?a`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>`:D}
        ${s.map((o,r)=>{let l=$i.find(c=>c.value===o.prop);return a`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${l?.label||o.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${()=>t.removeKeyframeChannel(e.id,r)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${o.channel.map((c,m)=>a`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(c.t??0)} step="50" title="Time (ms)"
                      @change=${f=>t.patchKeyframe(e.id,r,m,{t:Number(f.target.value)})} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(c.value??0)} step=${l?.step||.05} title="Value"
                      @change=${f=>t.patchKeyframe(e.id,r,m,{value:Number(f.target.value)})} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${f=>t.patchKeyframe(e.id,r,m,{easing:f.target.value})}>
                      ${oh.map(f=>a`<option value=${f} ?selected=${(c.easing||"linear")===f}>${f}</option>`)}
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
    `},Vd=({clip:e,addAnimOpen:t,on:s})=>{let n=R;if(e.type==="audio")return"";let i=e.animations||[];return a`
      <div class="anim-section">

        ${i.length===0?a`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`:a`
            <div class="anim-list">
              ${i.map((o,r)=>{let l=sa(o.presetId),c=o.params?.duration??l?.defaultParams.duration??400;return gs({icon:l?.icon,name:l?.label,unknown:l?"":`Unknown preset: ${o.presetId}`,onRemove:()=>n.removeFromClipList(e.id,"animations",r),body:l?a`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${o.range||"in"}
                        @change=${m=>n.patchClipListItem(e.id,"animations",r,{range:m.target.value})}>
                        ${ih.map(m=>a`<option value=${m.value}>${m.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(c)}
                        @input=${m=>n.patchClipListParams(e.id,"animations",r,{duration:Number(m.target.value)})} />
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
              ${["in","out","ambient"].map(o=>{let r=js(e.type,o);return r.length?a`
                  <div class="anim-cat-label">${o}</div>
                  ${r.map(l=>a`
                    <button class="anim-cat-item" @click=${()=>{n.addAnimation(e.id,l.id,o),s.toggleAddAnimation()}}>
                      <lc-icon name=${l.icon||"circle"} size="11" class="text-primary"></lc-icon> ${l.label}
                    </button>
                  `)}
                `:""})}
            </div>
          `:""}
        </div>
      </div>
    `};var Mo=new Set(["text","image","video","shape","gif","lottie","scene","captions"]),rh=new Set(["shape","gif","lottie","scene"]),ah=[{axis:"x",value:0,icon:"align-start-vertical",title:"Align left"},{axis:"x",value:.5,icon:"align-center-vertical",title:"Align center horizontally"},{axis:"x",value:1,icon:"align-end-vertical",title:"Align right"},{axis:"y",value:0,icon:"align-start-horizontal",title:"Align top"},{axis:"y",value:.5,icon:"align-center-horizontal",title:"Align middle vertically"},{axis:"y",value:1,icon:"align-end-horizontal",title:"Align bottom"}],qd=({clip:e})=>{let t=R;if(!Mo.has(e.type))return"";let s=e.box||{},n=s.x??.5,i=s.y??.5,o=e.rotation||0,r=e.opacity!=null?e.opacity:1,l=rh.has(e.type);return a`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${ah.map(c=>a`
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
              <input type="number" step="0.01" class="field-input" .value=${String(n)}
                @input=${c=>t.setClipField(e.id,"box.x",c.target.value===""?null:Number(c.target.value))} />
            </label>
            <label class="xy-input">
              <span>Y</span>
              <input type="number" step="0.01" class="field-input" .value=${String(i)}
                @input=${c=>t.setClipField(e.id,"box.y",c.target.value===""?null:Number(c.target.value))} />
            </label>
          </div>
        </div>

        ${l?a`
          <div class="layout-subgroup">
            <div class="layout-sublabel">Dimensions (0–1)</div>
            <div class="grid grid-cols-2 gap-1.5">
              <label class="xy-input">
                <span>W</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(s.w??"")}
                  @input=${c=>t.setClipField(e.id,"box.w",c.target.value===""?null:Number(c.target.value))} />
              </label>
              <label class="xy-input">
                <span>H</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(s.h??"")}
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
    `};var lh=()=>R.takePendingTextFocus(),ch=e=>Us(e).colors.filter(t=>t.value),dh={effects:"effects",filters:"filters",presets:"animations"},Bd=e=>ba.items.value.find(t=>t.id===e)??null,uh=e=>({uri:e,hash:"",ext:"",size:0,mimeType:"",kind:"image",companions:{},tags:[],derivedFrom:[]}),Ud=P({tag:"studio-props-editor",style:!0,props:{clip:d.object(),fields:d.array({defaultValue:[]}),slug:"",thumbs:d.object({defaultValue:{}}),addAnimOpen:!1,section:"fields",brandKit:d.object({defaultValue:null,sync:"studioDoc"}),layers:[]},connected(){this._maybeFocusText()},updated(){this._maybeFocusText()},_maybeFocusText(){if(this.clip?.type!=="text")return;let e=lh();e&&e===this.clip.id&&this._focusTextField()},_focusTextField(e=0){let t=this.querySelector("textarea.field-textarea");if(t){t.focus(),t.select?.();return}e<8&&requestAnimationFrame(()=>this._focusTextField(e+1))},async willUpdate({changedProps:e}){if(this.section!=="fields"||!e.has("clip")&&!e.has("slug")||!this.clip||!this.slug)return;let t=(this.fields||[]).filter(i=>i.type==="file");if(t.length===0)return;let s={...this.thumbs},n=!1;for(let i of t){let o=this.clip[i.key],r=`${i.key}:${o}`;if(!o||s[r])continue;let l=await $a(Zt(this.slug,o));l&&(s[r]=l,n=!0)}n&&(this.thumbs=s)},async _onUpload(e,t){if(!t||!this.slug)return;let s=await fa(t);R.updateClip(this.clip.id,{[e]:s})},async _runGenerate(e,t,s){if(!s||!this.slug)return;let n=await e.run(uh(Zt(this.slug,s)));typeof n=="string"&&n&&R.updateClip(this.clip.id,{[t]:n})},_formFields(){let e=this.clip,t=i=>Ve.value.includes(i),s=Bd("bg-removal"),n=Bd("inpaint");return jn(this.fields||[],e).map(i=>i.cmsType==="clip-file"?{...i,thumbUrl:this.thumbs[`${i.name}:${this.clip?.[i.name]}`],onUpload:o=>this._onUpload(i.name,o),...t("library")?{onReplace:()=>Nt("studio.image.replace")}:{},...s?{onRemoveBg:o=>this._runGenerate(s,i.name,o)}:{},...n?{onErase:o=>this._runGenerate(n,i.name,o)}:{}}:i.cmsType==="clip-markup"?{...i,spans:e?.type==="text"?e.spans:null}:i.cmsType?.startsWith("clip-")?{...i,brandKit:this.brandKit,brandColors:ch(this.brandKit),fontFamily:this.clip?.fontFamily}:i)},render(){if(!this.clip)return a`<p class="text-xs text-muted">No clip selected.</p>`;let e={clip:this.clip,layers:this.layers||[],addAnimOpen:this.addAnimOpen,on:{openGallery:s=>R.openInsertBrowser("effects",dh[s]||"effects"),toggleAddAnimation:()=>{this.addAnimOpen=!this.addAnimOpen}}};if(this.section==="layout")return a`<div class="props-root flex flex-col gap-2.5">${qd(e)}</div>`;if(this.section==="style")return a`<div class="props-root flex flex-col gap-2.5">${zd(e)}${Fd(e)}</div>`;if(this.section==="motion")return a`<div class="props-root flex flex-col gap-2.5">${Vd(e)}${Nd(e)}</div>`;let t=this._formFields();return a`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${t} .data=${this.clip}
          @field-change=${s=>R.setClipField(this.clip.id,s.detail.name,On(t.find(n=>n.name===s.detail.name),s.detail.value))}>
        </lc-form>
      </div>
    `}});var Hd=P({tag:"studio-save-snippet-modal",props:{open:!1,groupId:"",timeline:d.object(),slug:"",name:"",description:"",saving:!1,error:""},events:{saved:d.object({id:d.string()}),close:d.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=(this.timeline?.layers||[]).find(s=>s.id===this.groupId);this.name=t?.name||"Untitled snippet",this.description="",this.error=""}},async _save(){let e=(this.name||"").trim();if(!e){this.error="Name is required.";return}if(!this.groupId||!this.timeline){this.error="No group selected.";return}this.saving=!0,this.error="";try{let t=await ca({timeline:this.timeline,groupId:this.groupId,name:e,description:this.description,slug:this.slug});if(!t?.id)throw new Error("Failed to save snippet.");se.notify({title:"Snippet saved",body:`"${e}" added to your snippets.`,kind:"success"}),this.$emit("saved",{id:t.id}),this._close()}catch(t){this.error=t instanceof Error?t.message:String(t)}this.saving=!1},_close(){this.open=!1,this.groupId="",this.$emit("close")},render(){return this.open?a`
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
    `:a``}});var ph=[{mime:"video/mp4;codecs=avc1.42E01E,mp4a.40.2",ext:"mp4"},{mime:"video/webm;codecs=vp9,opus",ext:"webm"},{mime:"video/webm;codecs=vp8,opus",ext:"webm"},{mime:"video/webm",ext:"webm"}],mh=()=>{if(typeof MediaRecorder>"u")return null;for(let e of ph)if(MediaRecorder.isTypeSupported(e.mime))return e;return{mime:"",ext:"webm"}},fh=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Wd=P({tag:"studio-screen-recorder",style:!0,props:{open:!1,audio:!0,recording:!1,elapsedMs:0,error:"",_chunks:d.array({reactive:!1,defaultValue:[]}),_startAt:d.number({reactive:!1,defaultValue:0}),_tick:d.number({reactive:!1,defaultValue:0}),_recorder:d.object({reactive:!1,defaultValue:null}),_stream:d.object({reactive:!1,defaultValue:null}),_mime:d.string({reactive:!1,defaultValue:""}),_ext:d.string({reactive:!1,defaultValue:""})},events:{close:d.any(),recorded:d.object({blob:d.any(),durationMs:d.number(),ext:d.string()})},disconnected(){this._cleanup()},updated({changedProps:e}){e.has("open")&&(this.open?this._reset():this._cleanup())},_reset(){this.recording=!1,this.elapsedMs=0,this.error="",this._chunks=[],this._startAt=0,this._tick=0},_cleanup(){this._tick&&(clearInterval(this._tick),this._tick=0);try{this._recorder?.state==="recording"&&this._recorder.stop()}catch{}try{this._stream?.getTracks?.().forEach(t=>t.stop())}catch{}this._recorder=null,this._stream=null;let e=this._previewEl();e&&(e.srcObject=null)},_previewEl(){return this.querySelector?.("video.preview")},async _start(){if(this.error="",!navigator.mediaDevices?.getDisplayMedia){this.error="Screen capture not supported in this browser.";return}let e=mh();if(!e){this.error="MediaRecorder unsupported.";return}let t;try{t=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:this.audio})}catch(i){i instanceof Error&&i.name==="NotAllowedError"?this.error="Screen-capture permission denied.":this.error=`Could not start capture: ${i instanceof Error?i.message:i}`;return}this._stream=t,this._chunks=[],this._mime=e.mime,this._ext=e.ext;let s=this._previewEl();s&&(s.srcObject=t,s.muted=!0,await s.play().catch(()=>{})),t.getVideoTracks()[0]?.addEventListener("ended",()=>{this.recording&&this._stop()});let n=new MediaRecorder(t,e.mime?{mimeType:e.mime}:void 0);n.ondataavailable=i=>{i.data?.size&&this._chunks.push(i.data)},n.onstop=()=>this._onStopped(),n.start(250),this._recorder=n,this._startAt=performance.now(),this.recording=!0,this._tick=window.setInterval(()=>{this.elapsedMs=performance.now()-this._startAt},100)},_stop(){if(this._recorder)try{this._recorder.state==="recording"&&this._recorder.stop()}catch{}},_onStopped(){this._tick&&(clearInterval(this._tick),this._tick=0);let e=new Blob(this._chunks,{type:this._mime||"video/webm"}),t=performance.now()-this._startAt;try{this._stream?.getTracks?.().forEach(s=>s.stop())}catch{}this._stream=null,this.recording=!1,this.$emit("recorded",{blob:e,durationMs:t,ext:this._ext||"webm"}),this.open=!1,this.$emit("close")},_cancel(){this._cleanup(),this.open=!1,this.$emit("close")},render(){return this.open?a`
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
              ${this.recording?a`<span class="rec-dot">●</span> Recording · <strong>${fh(this.elapsedMs)}</strong>`:a`<span class="text-muted">Idle</span>`}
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
    `:a``}});var hh=150,Kd=P({tag:"studio-snippet-fill-modal",style:!0,props:{open:!1,snippetId:"",values:d.object({defaultValue:{}}),previewUrl:"",rendering:!1,_previewTimer:d.number({reactive:!1,defaultValue:0})},events:{insert:d.object({snippetId:d.string(),inputs:d.any()}),close:d.any()},willUpdate({changedProps:e}){if(e.has?.("open")&&this.open){let t=ut(this.snippetId);this.values=hs(t?.inputs||[]),this.previewUrl="",queueMicrotask(()=>this._schedulePreview())}if(e.has?.("snippetId")&&this.open){let t=ut(this.snippetId);this.values=hs(t?.inputs||[]),this.previewUrl="",this._schedulePreview()}},disconnected(){this._previewTimer&&(clearTimeout(this._previewTimer),this._previewTimer=0)},_onChange(e,t){this.values={...this.values,[e]:t},this._schedulePreview()},_schedulePreview(){this._previewTimer&&clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>this._renderPreview(),hh)},async _renderPreview(){let e=ut(this.snippetId);if(typeof e?.build=="function"){this.rendering=!0;try{let t=await V.snippetPreview(e,this.values);this.previewUrl=t}catch(t){console.warn("[studio/snippet-preview] failed:",t instanceof Error?t.message:t)}this.rendering=!1}},_close(){this.open=!1,this.$emit("close")},_insert(){this.snippetId&&(this.$emit("insert",{snippetId:this.snippetId,inputs:this.values}),this._close())},render(){if(!this.open)return a``;let e=ut(this.snippetId);return e?a`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${()=>this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${e.icon||"sparkles"} size="16"></lc-icon>
          ${e.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${e.description?a`<div class="sf-desc">${e.description}</div>`:""}
            ${be(e.inputs||[],this.values,(t,s)=>this._onChange(t,s))}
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
    `:a``}});var Yd=P({tag:"studio-template-fill-strip",style:!0,props:{templateId:"",output:"",lengths:d.object({attribute:!1,defaultValue:null}),savedAt:0,_thumbs:d.array({defaultValue:[]}),_warnings:d.array({defaultValue:[]}),_pending:!1,_seq:d.number({reactive:!1,defaultValue:0})},updated({changedProps:e}){if(["templateId","output","lengths","savedAt"].some(t=>e.has(t)))return this._load()},async _load(){let e=++this._seq;if(!this.templateId||!this.output)return;this._pending=!0;let t=this.lengths??{},s=await V.loadTemplate(this.templateId).catch(()=>null),n=s?V.templateKind(s.manifest.kind):null,i=n?await V.fillTemplate({templateId:this.templateId,inputs:ma(n,t),outputs:[this.output]}).catch(()=>null):null;if(e!==this._seq)return;let o=i?.outputs[this.output]?.pages??[];this._warnings=i?.warnings??[];let r=await Promise.all(o.map((l,c)=>V.templatePreview(this.templateId,{output:this.output,page:c,lengths:t,width:120})));e===this._seq&&(this._thumbs=r,this._pending=!1)},render(){let e=this._thumbs.length;return a`
      <div class="tfs-head">
        <span>The sample fills ${e} ${e===1?"page":"pages"}</span>
        ${this._pending?a`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>`:""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((t,s)=>t?a`<img class="tfs-page" src=${t} alt=${`Page ${s+1}`} title=${`Page ${s+1}`}>`:a`<div class="tfs-page tfs-empty">${s+1}</div>`)}
      </div>
      ${this._warnings.map(t=>a`<div class="tfs-warning">${t}</div>`)}
    `}});var Dn=({id:e,icon:t,title:s,badge:n=null,actions:i="",collapsed:o,onToggle:r,onClose:l=null,body:c})=>a`
  <section class="insp-panel ${o?"is-collapsed":""}" data-panel=${e}>
    <header class="insp-panel-header" @click=${r}>
      <lc-icon name=${o?"chevron-right":"chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${t} size="12"></lc-icon>
      <span class="insp-panel-title">${s}</span>
      ${n!=null&&n>0?a`<span class="insp-panel-badge">${n}</span>`:""}
      <div class="insp-panel-actions" @click=${m=>m.stopPropagation()}>${i}</div>
      ${l?a`
        <button class="insp-panel-close" title="Close panel" @click=${m=>{m.stopPropagation(),l()}}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `:""}
    </header>
    ${o?"":a`<div class="insp-panel-body">${c}</div>`}
  </section>
`,Gd=({context:e="",items:t})=>a`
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
`;var Xd=(e,{timeline:t})=>{let s=R,n=(t?.layers||[]).filter(i=>i.parentId===e.id).length;return a`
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
  `},Qd=(e,{clip:t,slug:s,timeline:n})=>{if(e==="captions")return a`<studio-captions-panel .clip=${t} .slug=${s}></studio-captions-panel>`;let i=t?.type?ce[t.type]:null,o=e==="properties"?"fields":e;return a`<studio-props-editor .clip=${t} .fields=${i?.fields||[]} .layers=${n?.layers||[]} .slug=${s} section=${o}></studio-props-editor>`};var gh=e=>`${Math.max(0,Math.round((e||0)/100)/10).toFixed(1)}s`,bh=({w:e,h:t})=>{let s=e>=t?34:Math.round(34*e/t),n=e>=t?Math.round(34*t/e):34;return a`<div slot="media" class="insp-format-box" style="width:${s}px;height:${n}px;"></div>`},Jd=({project:e,meta:t,timeline:s})=>{let n=R;if(!t)return a`<div class="text-xs text-muted">No timeline loaded.</div>`;let i=e?.kind||"video",o=i==="video";return a`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${e?.name||""}
        @change=${r=>{let l=String(r.detail.value||"").trim();l&&l!==e?.name&&n.renameProject(l)}}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${Ia(e?.kind).map(r=>a`
        <lc-tile size="sm" aspect="auto" interactive label=${r.label} meta=${`${r.w}\xD7${r.h} \xB7 ${r.hint}`}
          ?selected=${t.width===r.w&&t.height===r.h}
          @select=${()=>n.patchMeta({width:r.w,height:r.h})}>
          ${bh(r)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" .value=${t.width}
        @change=${r=>{let l=Math.max(16,Math.round(Number(r.detail.value)||0));l&&n.patchMeta({width:l})}}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${!1} min="16" step="1" unit="px" .value=${t.height}
        @change=${r=>{let l=Math.max(16,Math.round(Number(r.detail.value)||0));l&&n.patchMeta({height:l})}}></lc-number-input>
    </div>
    ${o?a`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${!1} min="1" max="60" step="1" .value=${t.fps}
          @change=${r=>{let l=Math.min(60,Math.max(1,Math.round(Number(r.detail.value)||0)));l&&n.patchMeta({fps:l})}}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${!1} min="1" step="0.1" unit="s" .value=${Math.round(t.duration/100)/10}
          @change=${r=>{let l=Number(r.detail.value);Number.isFinite(l)&&l>=1&&n.patchMeta({duration:Math.round(l*1e3)})}}></lc-number-input>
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
          ${e?.coverMs!=null?`at ${gh(e.coverMs)}`:"not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${()=>n.setCover()}>Use current frame</lc-button>
      </div>
    `:""}
    ${i==="carousel"?a`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${Ra(s)?a`
          <lc-button border size="xs" @click=${()=>n.togglePlay()}>
            <lc-icon name=${n.playing?"pause":"play"} size="12"></lc-icon> ${n.playing?"Pause":"Play"}
          </lc-button>
          ${ja(s)?"":a`<lc-button border size="xs" @click=${()=>n.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        `:Oa(s)?a`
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
  `},Zd=({project:e})=>{let t=R,s=Ca(e?.objective),n=t.objectiveChecklist();return a`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!s} @click=${()=>t.setObjective(null)}>None</lc-tag>
      ${Ta.map(i=>a`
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
  `},eu=({timeline:e})=>a`
  <studio-filter-stack
    .filters=${e?.filters||[]}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${t=>R.updateScene({filters:t.detail.filters})}>
  </studio-filter-stack>
`,tu=({caption:e,perSlideCaptions:t,slideCaptions:s,activePage:n,pageCount:i})=>{let o=R,r=t?s[n]||"":e;return a`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${t?`Slide ${n+1} of ${i}`:"Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${t}
          @change=${l=>o.togglePerSlideCaptions(!!l.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${()=>o.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${t?`Caption for slide ${n+1}\u2026`:"One caption for the whole post\u2026"}
      .value=${r}
      @input=${l=>o.setActiveCaption(l.detail.value)}></lc-textarea>
    ${t?a`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>`:""}
  `};var yh=["opacity","box.x","box.y","rotation"],vh=["$n","$page","$pages","$rest","$total"],Co=e=>e.label||ke(e),Ln=e=>e.variables.filter(t=>t.type==="list"),Eo=e=>Array.isArray(e)?e.join(" & "):typeof e=="string"?e:"",Io=e=>{let t=String(e??"").split("&").map(s=>s.trim()).filter(Boolean);return t.length?t.length===1?t[0]:t:null},wh=e=>navigator.clipboard?.writeText(e).catch(()=>{}),To=e=>a`<lc-tag size="xs" clickable title="Copy {${e}}" @click=${()=>wh(`{${e}}`)}>{${e}}</lc-tag>`,xh=e=>a`
  <div class="insp-template-chips">
    ${e.variables.filter(t=>t.type!=="list").map(t=>To(ke(t)))}
    ${vh.map(To)}
  </div>
  ${Ln(e).map(t=>a`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${ke(t)}</span>
      <div class="insp-template-chips">${(t.itemSchema??[]).map(s=>To(ke(s)))}</div>
    </div>
  `)}
`,su=(e,{template:t,timeline:s})=>{let n=t?V.templateKind(t.kind):null;if(!n)return[];let i=hi(n),r=((e.parentId?s?.layers.find(f=>f.id===e.parentId):null)??e).repeat,l=r?.over?{as:r.as||"item",list:i.get(r.over.split(".")[0])??null}:null,c=Object.values(e.bind??{}).flatMap(f=>zs(typeof f=="string"?f:f.path??"")?.path.split("||").map(y=>y.trim())??[]),m=e.type==="text"?[...it(e.text),...(e.spans??[]).flatMap(f=>it(f.text))]:[];return[...new Set([...dt(e.showIf),...c,...m])].filter(f=>!gi(i,f,l))},nu=e=>e.length?a`<div class="insp-template-warn">Not in this template's data: ${e.join(", ")}</div>`:"",iu=({template:e})=>{if(!e)return"";let t=R,s=Ln(e),n=e.outputs.find(i=>i.name===e.output);return a`
    <div class="insp-template">
      <div class="text-xs text-muted">${e.kindName} template · ${n?.label??e.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${t.templatePreviewOn}
        @change=${i=>t.setTemplatePreview(i.detail.checked)}></lc-switch>
      ${!t.templatePageShown&&t.templatePreviewOn?a`<div class="insp-template-warn">This page does not show for the sample.</div>`:""}
      ${s.length?be(s.map(i=>({key:ke(i),label:`${Co(i)} in the sample`,type:"number",min:0,max:60})),t.templateLengths,(i,o)=>t.setTemplateLength(i,Number(o))):""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${xh(e)}
      <studio-template-fill-strip .templateId=${e.id} .output=${e.output}
        .lengths=${t.templateLengths} .savedAt=${t.savedAt}></studio-template-fill-strip>
    </div>
  `},ou=({template:e,timeline:t})=>{if(!e||!t)return"";let s=R,n=t,i={over:n.repeat?.over??"",per:n.repeat?.per??1,balance:n.repeat?.balance!==!1,showIf:Eo(n.showIf)},o=[{key:"over",label:"Repeat this page over",type:"select",options:[{label:"No repeat",value:""},...Ln(e).map(r=>({label:Co(r),value:ke(r)}))]},...i.over?[{key:"per",label:"Items per page",type:"number",min:1,max:30},{key:"balance",label:"Balance the pages",type:"boolean"}]:[],{key:"showIf",label:"Show this page when",type:"text",placeholder:"$multi",help:"Terms joined by &, such as items & !photo."}];return be(o,i,(r,l)=>{if(r==="showIf")return s.patchPageTemplate({showIf:Io(l)});let c={...i,[r]:l};s.patchPageTemplate({repeat:c.over?{over:c.over,per:Math.max(1,Math.floor(Number(c.per)||1)),balance:!!c.balance}:null})})},$h=e=>{let t=ce[e.type]?.fields??[];return[...t.map(n=>n.key),...yh].filter((n,i,o)=>o.indexOf(n)===i&&n!=="start"&&n!=="duration").map(n=>({label:t.find(i=>i.key===n)?.label??n,value:n}))},ru=e=>{let{clip:t}=e;if(!e.template||!t)return"";let s=R,n=t.bind??{},i=Object.entries(n).map(([r,l])=>({prop:r,from:typeof l=="string"?l:l.path??""})),o=[{key:"showIf",label:"Show when",type:"text",placeholder:"photo",help:"Terms joined by &: a path, !path, path=value."},{key:"bind",label:"Take props from the data",type:"list",itemSchema:[{key:"prop",label:"Prop",type:"select",options:$h(t)},{key:"from",label:"From",type:"text",placeholder:"item.color||accent"}]}];return a`
    ${be(o,{showIf:Eo(t.showIf),bind:i},(r,l)=>{if(r==="showIf")return s.updateClip(t.id,{showIf:Io(l)??void 0});let c=Object.fromEntries((l??[]).filter(m=>m.prop&&m.from).map(m=>{let f=n[m.prop];return[m.prop,f&&typeof f=="object"?{...f,path:m.from}:m.from]}));s.updateClip(t.id,{bind:Object.keys(c).length?c:void 0})},{addLabel:"Add a bind"})}
    ${nu(su(t,e))}
  `},au=(e,t)=>{if(!t.template)return"";let s=R,n=e.repeat,i=n?.place?.step??{},o={over:n?.over??"",as:n?.as??"",max:n?.max??"",columns:n?.place?.columns??"",stepX:i.x??0,stepY:i.y??0,showIf:Eo(e.showIf),keep:!!e.keep},r=[{key:"over",label:"Repeat over",type:"select",options:[{label:"No repeat",value:""},...Ln(t.template).map(l=>({label:Co(l),value:ke(l)}))]},...o.over?[{key:"as",label:"Item name",type:"text",placeholder:"item"},{key:"max",label:"At most",type:"number",min:0,help:"The rest count as {$rest}."},{key:"columns",label:"Columns",type:"number",min:0},{key:"stepX",label:"Step across",type:"number",step:.005},{key:"stepY",label:"Step down",type:"number",step:.005}]:[],{key:"showIf",label:"Show when",type:"text",placeholder:"items"},{key:"keep",label:"Keep as a group in the post",type:"boolean"}];return a`
    ${be(r,o,async(l,c)=>{if(l==="showIf")return s.updateClip(e.id,{showIf:Io(c)??void 0});if(l==="keep")return s.updateClip(e.id,{keep:c?!0:void 0});let m={...o,[l]:c},f=g=>g===""||g==null?void 0:Math.max(0,Math.floor(Number(g)||0)),y=m.over?{over:String(m.over),...m.as?{as:String(m.as)}:{},...f(m.max)!==void 0?{max:f(m.max)}:{},place:{step:{x:Number(m.stepX)||0,y:Number(m.stepY)||0},...f(m.columns)?{columns:f(m.columns)}:{}}}:void 0;await s.updateClip(e.id,{repeat:y}),y&&!n&&await s.fitRepeatStep(e.id)})}
    ${n?a`<lc-button size="xs" ghost icon="ruler" @click=${()=>s.fitRepeatStep(e.id)}>Fit the step to the row</lc-button>`:""}
    ${nu(su(e,t))}
  `},lu=({project:e})=>{if(!e?.templateId)return"";let t=R,s=e.templateKind?V.templateKind(e.templateKind):null;return s?a`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${s.name} template <strong>${e.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${()=>t.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${()=>t.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${()=>t.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `:a`<div class="insp-template-warn">Made from ${e.templateId}, a ${e.templateKind} template this app does not have.</div>`};var zn=[{id:"data",scope:"element",icon:"braces",title:"Data",applies:e=>!!e.template&&!!e.clip,badge:e=>Object.keys(e.clip?.bind??{}).length+(e.clip?.showIf?1:0)},{id:"properties",scope:"element",icon:"settings-2",title:"Properties",applies:e=>!!e.clip},{id:"captions",scope:"element",icon:"captions",title:"Captions",applies:e=>e.clip?.type==="captions",badge:e=>e.clip?.pages?.length||0},{id:"layout",scope:"element",icon:"layout",title:"Layout",applies:e=>!!e.clip&&Mo.has(e.clip.type)},{id:"motion",scope:"element",icon:"sparkles",title:"Motion",applies:e=>e.clip&&e.clip.type!=="audio",badge:e=>(e.clip?.animations?.length||0)+(e.clip?.type==="color-bg"?0:e.clip?.keyframes?.length||0)},{id:"repeat",scope:"group",icon:"repeat",title:"Repeat",applies:e=>!!e.template},{id:"style",scope:"element",icon:"palette",title:"Style",applies:e=>e.clip&&e.clip.type!=="audio"&&e.clip.type!=="color-bg",badge:e=>(e.clip?.filters?.length||0)+(e.clip?.effects?.length||0)+(e.clip?.mask?1:0)+(e.clip?.blend&&e.clip.blend!=="normal"?1:0)},{id:"template",scope:"project",icon:"layout-template",title:"Template",applies:e=>!!e.template},{id:"page",scope:"project",icon:"file",title:"Page",applies:e=>!!e.template&&e.project?.kind==="carousel"},{id:"instance",scope:"project",icon:"layout-template",title:"Template",applies:e=>!e.template&&!!e.project?.templateId&&!!e.project?.templateKind},{id:"project",scope:"project",icon:"clapperboard",title:"Project"},{id:"objective",scope:"project",icon:"target",title:"Objective",applies:e=>!e.template},{id:"scene-filters",scope:"project",icon:"palette",title:"Scene filters",badge:e=>e.timeline?.filters?.length||0},{id:"caption",scope:"project",icon:"captions",title:"Caption",applies:e=>e.project?.kind==="carousel"&&!e.template}],kh=(e,t)=>e==="template"?iu(t):e==="instance"?lu(t):e==="page"?ou(t):e==="data"?ru(t):e==="repeat"?t.selectedClip?au(t.selectedClip,t):"":e==="project"?Jd(t):e==="objective"?Zd(t):e==="scene-filters"?eu(t):e==="caption"?tu(t):Qd(e,t),Fn=(e,t)=>{let s=R;return zn.filter(n=>n.scope===e&&!s.isPanelClosed(n.id)&&(!n.applies||n.applies(t))).map(n=>{let i=s.isPanelCollapsed(n);return Dn({id:n.id,icon:n.icon,title:n.title,badge:n.badge?n.badge(t):null,collapsed:i,onToggle:()=>s.togglePanel(n),onClose:()=>s.togglePanelClosed(n.id),body:i?"":kh(n.id,t)})})},cu=e=>{let t=R,s=i=>({label:i.title,icon:i.icon,checked:!t.isPanelClosed(i.id),keepOpen:!0,onClick:()=>t.togglePanelClosed(i.id)}),n=[];return e.selectedClips.length>1?n.push({header:"Selection"},{label:`${e.selectedClips.length} clips selected`,icon:"layers",checked:!0,disabled:!0}):e.selectedClip?.type==="group"?n.push({header:"Selection"},{label:"Group",icon:"folder",checked:!0,disabled:!0},...zn.filter(i=>i.scope==="group"&&(!i.applies||i.applies(e))).map(s)):e.clip&&n.push({header:"Selection"},...zn.filter(i=>i.scope==="element"&&(!i.applies||i.applies(e))).map(s)),n.push({header:"Project"},...zn.filter(i=>i.scope==="project"&&(!i.applies||i.applies(e))).map(s)),n},du=e=>{if(e.selectedClips.length>1)return`${e.selectedClips.length} selected`;let t=e.selectedClip;return t?.type==="group"?t.name||"Group":e.clip?ce[e.clip.type]?.label||e.clip.type:e.project?.name||""},_h=e=>{let t=R,s=e.selectedClips.filter(r=>r.type!=="group"),n=Dd(s,r=>ce[r.type]?.fields||[]);if(!n.length)return a`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;let i=jn(n,null).filter(r=>!r.cmsType||r.cmsType==="clip-color"),o=s.map(r=>r.id);return a`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${i} .data=${Ld(s,n)}
        @field-change=${r=>t.updateClips(o,{[r.detail.name]:On(i.find(l=>l.name===r.detail.name),r.detail.value)})}>
      </lc-form>
    </div>
  `},uu=e=>{let t=R,s=e.selectedClip;if(s?.type==="group")return a`${Dn({id:"_group",icon:"folder",title:"Group",collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${()=>t.ungroup(s.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${()=>t.deleteGroupCascade(s.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:Xd(s,e)})}${Fn("group",e)}`;if(e.selectedClips.length>1)return Dn({id:"_multi",icon:"layers",title:`${e.selectedClips.length} clips selected`,collapsed:!1,onToggle:()=>{},onClose:null,actions:a`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${()=>t.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${()=>t.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,body:_h(e)});let n=e.clip;if(!n)return"";let i=ce[n.type],o=(n.type==="video"||n.type==="audio")&&!!n.src;return a`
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
    ${Fn("element",e)}
  `};var Sh=80,pu=P({tag:"studio-inspector",style:!0,props:{activeSlug:d.string({defaultValue:"",sync:"studioDoc"}),activeTimeline:d.object({defaultValue:null,sync:"studioDoc"}),project:d.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),selectedClip:d.object({defaultValue:null,sync:"studioDoc"}),selectedClips:d.array({defaultValue:[],sync:"studioDoc"}),panelScrollRequest:d.object({defaultValue:null,sync:"studioDoc"}),detachingAudio:d.boolean({defaultValue:!1,sync:"studioDoc"}),captionsBusy:d.boolean({defaultValue:!1,sync:"studioDoc"}),caption:d.string({defaultValue:"",sync:"studioDoc"}),perSlideCaptions:d.boolean({defaultValue:!1,sync:"studioDoc"}),slideCaptions:d.array({defaultValue:[],sync:"studioDoc"}),activePage:d.number({defaultValue:0,sync:"studioDoc"}),pages:d.array({defaultValue:[],sync:"studioDoc"}),inspectorPanelsState:d.object({defaultValue:{closed:{},collapsed:{}},sync:"studioDoc"}),sessionExpanded:d.array({defaultValue:[],sync:"studioDoc"}),templateInfo:d.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:d.boolean({defaultValue:!0,sync:"studioDoc"}),templateLengths:d.object({defaultValue:{},sync:"studioDoc"}),savedAt:d.number({defaultValue:0,sync:"studioDoc"}),_scrollTimer:d.number({reactive:!1,defaultValue:0})},connected(){this.$own(()=>clearTimeout(this._scrollTimer))},updated({changedProps:e}){e.has("panelScrollRequest")&&this.panelScrollRequest&&this._scrollToPanel(this.panelScrollRequest.id)},_scrollToPanel(e){clearTimeout(this._scrollTimer),this._scrollTimer=window.setTimeout(()=>{this.querySelector(`[data-panel="${e}"]`)?.scrollIntoView({behavior:"smooth",block:"nearest"})},Sh)},render(){let e=this.selectedClip,t={clip:e&&e.type!=="group"&&this.selectedClips.length<=1?e:null,selectedClip:e,selectedClips:this.selectedClips,timeline:this.activeTimeline,meta:this.activeTimeline?.meta??null,project:this.project,slug:this.activeSlug,hasSelection:R.hasSelection(),captionsBusy:this.captionsBusy,detachingAudio:this.detachingAudio,caption:this.caption,perSlideCaptions:this.perSlideCaptions,slideCaptions:this.slideCaptions,activePage:this.activePage,pageCount:this.pages.length,template:this.templateInfo};return a`
      <div class="rs-root text-default bg-surface">
        ${this.activeSlug?a`
            ${Gd({context:du(t),items:cu(t)})}
            ${uu(t)}
            ${Fn("project",t)}
          `:a`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `}
      </div>
    `}});var mu=P({tag:"studio-template-swap-modal",style:!0,mixins:[En({build:"_previewJob",delay:250})],props:{open:!1,slug:"",project:d.object({attribute:!1,defaultValue:null}),selectedId:"",values:d.object({attribute:!1,defaultValue:{}}),entries:d.array({defaultValue:[]}),applying:!1},events:{close:d.any()},willUpdate({changedProps:e}){if(e.has("open")&&this.open&&this.project)return this._start()},async _start(){let e=this.project;this.selectedId=e.templateId??"",this.values=structuredClone(e.templateInputs??{}),this.entries=await V.templateEntries({kind:e.templateKind}),this.resetPreviews(),this.schedulePreviews()},_kind(){return this.project?.templateKind?V.templateKind(this.project.templateKind):null},async _previewJob(){let e=this._kind();if(!this.open||!e||!this.project)return null;let t=this.project.templateOutput&&e.outputs[this.project.templateOutput]?this.project.templateOutput:Object.keys(e.outputs)[0],s=await V.templateData(e.id,this.values),n=await V.brandKit(),i=[];for(let o of this.entries){let l=(await V.fillTemplate({templateId:o.id,data:s,outputs:[t]}).catch(()=>null))?.outputs[t]?.pages[0];l&&i.push({id:o.id,scene:l,options:{format:"webp",quality:.8,scale:240/l.meta.width,fs:we(),brand:n}})}return{key:JSON.stringify([t,this.values,this.entries.map(o=>`${o.id}:${o.updatedAt??""}`)]),items:i}},_onChange(e,t){this.values={...this.values,[e]:t},this.schedulePreviews()},_close(){this.open=!1,this.$emit("close")},async _apply(){let e=this.project,t=this._kind();if(!(!this.selectedId||!e||!t||!await se.confirm(`Refill this project from the template?

Edits made by hand to its layers are replaced; undo brings them back.`))){this.applying=!0;try{t.manage?.change?await V.changeTemplate(this.slug,this.selectedId):await V.refillTemplate(this.slug,{templateId:this.selectedId,inputs:this.values}),this._close()}finally{this.applying=!1}}},render(){let e=this._kind();if(!this.open||!this.project||!e)return a``;let t=this.project.templateId;return a`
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
              ${be(e.variables,this.values,(s,n)=>this._onChange(s,n))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId||this.applying} @click=${()=>this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `}});var Nn=[{id:"all",label:"All"},{id:"reels",label:"Reels"},{id:"carousels",label:"Carousels"},{id:"stories",label:"Stories"},{id:"series",label:"Series"},{id:"yours",label:"Yours"}],Mh={video:"Reel",carousel:"Carousel",image:"Image"},Th=["coverTitle","title","headline","heading","placeName","hook","quote"],fu=e=>/[?&]kind=([^&]+)/.exec(e||"")?.[1]??"",Ch=e=>Ve.value.includes(e),gu=e=>{let t=Object.values(e.outputs)[0]?.meta;return e.id.includes("story")||!!t?.width&&!!t.height&&Math.abs(t.width/t.height-.5625)<.02&&e.creates!=="video"},Ao=e=>!!e.creates&&e.variables.some(t=>t.type==="list"),Eh=e=>gu(e)?"Story":Mh[e.creates||""]||"Building block",Ih=e=>{let t=Th.map(s=>e.sample?.[s]).find(s=>typeof s=="string"&&s.trim());return typeof t=="string"?t.replace(/\s+/g," ").trim():""},hu=(e,t,s)=>e==="reels"?s.creates==="video":e==="carousels"?s.creates==="carousel":e==="stories"?gu(s):e==="series"?Ao(s):e==="yours"?t.source==="workspace":!0,bu=P({tag:"studio-templates-view",style:!0,mixins:[Ft({selector:"[data-template]",key:"template",load:"_ensureThumb"})],props:{uri:"",entries:d.array({defaultValue:[]}),defaults:d.object({attribute:!1,defaultValue:{}}),thumbs:d.object({attribute:!1,defaultValue:{}}),filter:"",tab:d.string({defaultValue:"all",enum:Nn.map(e=>e.id)}),creates:d.array({defaultValue:[]}),myLook:!0,usage:d.object({attribute:!1,defaultValue:{}}),using:d.object({attribute:!1,defaultValue:null}),creating:d.object({attribute:!1,defaultValue:null}),busy:!1,_pending:d.object({reactive:!1,defaultValue:null})},async connected(){if(this._pending=new Set,!(await Tt()).ready)return;this.filter=fu(this.uri);let e=()=>(this._pending.clear(),this.thumbs={},this._load());this.$own(Oe(qs,e)),this.$own(Ve.subscribe(e));let t=V.social();if(t){let s=()=>this._loadUsage();this.$own(t.$state.subscribe("posts",s)),this.$own(t.$state.subscribe("scope",s)),this._loadUsage()}return this._load()},willUpdate({changedProps:e}){e.has("uri")&&(this.filter=fu(this.uri))},async _load(){this.entries=await V.templateEntries();let e={};for(let t of V.templateKinds())e[t.id]=await V.defaultTemplateId(t.id)??"";this.defaults=e},_loadUsage(){let e=V.social();if(!e)return;let t=e.scopedPosts(),s=e.kpis(t).avgViews,n=e.buildCuts(t),i={};for(let o of n.byTemplate)i[String(o.key)]={n:o.n,ratio:s&&o.avgViews?Math.round(o.avgViews/s*10)/10:null};this.usage=i},async _ensureThumb(e){if(!e||this.thumbs[e]||this._pending.has(e))return;this._pending.add(e);let t=this.myLook,s=await V.templatePreview(e,{width:360,brand:t});s&&t===this.myLook&&(this.thumbs={...this.thumbs,[e]:s})},_setMyLook(e){e!==this.myLook&&(this.myLook=e,this._pending.clear(),this.thumbs={})},_startSeries(e){return ve(`series://new?templateId=${encodeURIComponent(e.id)}`)},async _use(e){let t=V.templateKind(e.kind);if(t){if(t.manage?.use)return t.manage.use(e.id);this.using={entry:e,name:e.name,values:Fs(t,{})}}},async _createFromUse(){let e=this.using;if(!(!e||!e.name.trim())){this.busy=!0;try{await V.createFromTemplate({templateId:e.entry.id,name:e.name.trim(),inputs:e.values,open:!0}),this.using=null}finally{this.busy=!1}}},async _edit(e){let t=await V.customizeTemplate(e.id);t.outputs[0]&&await ve(t.outputs[0].uri)},_menu(e,t){e.stopPropagation();let s=[{label:"Edit",icon:"pencil",action:()=>this._edit(t)},{label:"Duplicate",icon:"copy",action:()=>V.duplicateTemplate(t.id)},{label:"Rename",icon:"text-cursor-input",action:async()=>{let n=await se.prompt("Rename template",{value:t.name});n?.trim()&&await V.renameTemplate(t.id,n.trim())}},{label:"Use for every new one",icon:"star",disabled:this.defaults[t.kind]===t.id,action:()=>V.setDefaultTemplate(t.kind,t.id)},...this._canStartSeries(t)?[{label:"Start a series",icon:"repeat",action:()=>this._startSeries(t)}]:[],{separator:!0},t.builtin?{label:"Reset to the built-in",icon:"rotate-ccw",disabled:!t.edited,action:async()=>{await se.confirm(`Reset "${t.name}"?

Your changes to it go; undo brings them back.`)&&await V.resetTemplate(t.id)}}:{label:"Delete",icon:"trash-2",group:"danger",action:async()=>{await se.confirm(`Delete "${t.name}"?

Projects made from it keep their pages.`)&&await V.deleteTemplate(t.id)}}];Qe(e,{items:s,anchor:e.currentTarget,position:"bottom-right"})},_startNew(){let e=V.templateKinds(),t=this.filter&&e.some(s=>s.id===this.filter)?this.filter:e[0]?.id??"";this.creating={kind:t,name:""}},async _createNew(){let e=this.creating;if(!(!e?.kind||!e.name.trim())){this.busy=!0;try{let t=await V.createTemplate({kind:e.kind,name:e.name.trim()});this.creating=null,t.outputs[0]&&await ve(t.outputs[0].uri)}finally{this.busy=!1}}},_canStartSeries(e){let t=V.templateKind(e.kind);return!!t&&Ao(t)&&Ch("series")},_usageLine(e,t){let s=this.usage[e.id];return[Eh(t),s?.n?`used ${s.n} ${s.n===1?"time":"times"}`:"",s?.ratio?`${s.ratio}x`:""].filter(Boolean).join(", ")},_renderCard(e,t){let s=Ih(t),n=this.thumbs[e.id]||"",i=this.defaults[t.id]===e.id;return a`
      <div class="tv-card" data-kind=${t.id}>
        <lc-media-card aspect="4/5" data-template=${e.id} src=${n} alt=${e.name} .scrim=${!!s}
          @click=${()=>this._use(e)}>
          ${n?"":a`<span slot="top" class="tv-card-placeholder"><lc-icon name=${t.icon||"layout-template"} size="16"></lc-icon></span>`}
          ${Ao(t)?a`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>`:""}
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
    `},_pairs(){let e=new Map(V.templateKinds().map(s=>[s.id,s])),t=Array.isArray(this.creates)&&this.creates.length?this.creates:null;return this.entries.filter(s=>!this.filter||s.kind===this.filter).map(s=>({entry:s,kind:e.get(s.kind)})).filter(s=>{if(!s.kind)return!1;if(!t)return!0;let n=s.kind.creates;return!!n&&t.includes(n)}).map(s=>s)},_renderUse(){let e=this.using;if(!e)return"";let t=V.templateKind(e.entry.kind);if(!t)return"";let s=t.variables.filter(o=>!o.advanced),n=t.variables.filter(o=>o.advanced),i=(o,r)=>{this.using={...e,values:{...e.values,[o]:r}}};return a`
      <lc-modal size="lg" open @modal-close=${()=>{this.using=null}}>
        <div slot="header" class="text-sm font-semibold">New from ${e.entry.name}</div>
        <div class="tv-use">
          ${be([{key:"name",label:"Project name",type:"text",required:!0}],{name:e.name},(o,r)=>{this.using={...e,name:String(r??"")}})}
          ${be(s,e.values,i)}
          ${n.length?a`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${be(n,e.values,i)}
            </details>
          `:""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.using=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy||!e.name.trim()} @click=${()=>this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `},_renderNew(){let e=this.creating;if(!e)return"";let s=[{key:"kind",label:"Kind",type:"select",options:V.templateKinds().map(n=>({label:n.name,value:n.id}))},{key:"name",label:"Name",type:"text",required:!0}];return a`
      <lc-modal size="md" open @modal-close=${()=>{this.creating=null}}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${be(s,e,(n,i)=>{this.creating={...e,[n]:String(i??"")}})}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${()=>{this.creating=null}}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy||!e.name.trim()||!e.kind} @click=${()=>this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `},render(){let e=V.templateKinds(),t=this._pairs(),s=t.filter(({entry:r,kind:l})=>hu(this.tab,r,l)),n=this.filter?e.find(r=>r.id===this.filter):null,i=Math.max(0,Nn.findIndex(r=>r.id===this.tab)),o=!(Array.isArray(this.creates)&&this.creates.length===1);return a`
      <div class="tv-root">
        <header class="tv-head">
          ${o?a`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${i}
              @tab-change=${r=>{this.tab=Nn[r.detail]?.id??"all"}}>
              ${Nn.map(r=>a`<button slot="tab" data-tab=${r.id}>${r.label} <span class="tv-tab-count">${t.filter(({entry:l,kind:c})=>hu(r.id,l,c)).length}</span></button>`)}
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
        ${e.length?s.length?a`<div class="tv-cards">${s.map(({entry:r,kind:l})=>this._renderCard(r,l))}</div>`:a`<lc-empty-state icon="layout-template" description=${this.tab==="yours"?"Templates you make or edit show here.":"No templates here yet."}></lc-empty-state>`:a`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `}});var yu=e=>pe({connected(){let t=new ResizeObserver(()=>this[e]());t.observe(this),this.$own(()=>t.disconnect()),this[e]()}});var Po=(e,t=12)=>{let s=Math.max(0,Number(e)||0),n=Math.max(1,Math.floor(t));return Array.from({length:n},(i,o)=>Math.round((o+.5)*s/n))},vu=(e,t,s=12)=>{let n=Math.max(1,Number(t)||0),i=Math.max(1,Math.floor(s)),o=Math.max(0,Number(e)||0);return Math.min(i-1,Math.max(0,Math.floor(o/n*i)))};var Ah=12,Ph=4,wu=1500,yt=new Map,Ro=0,xu=[],Rh=()=>new Promise(e=>{let t=()=>{Ro++,e(void 0)};Ro<Ph?t():xu.push(t)}),jh=()=>{Ro--,xu.shift()?.()},$u=(e,t)=>Promise.race([e,new Promise((s,n)=>setTimeout(()=>n(new Error("filmstrip: first frame over budget")),t))]),jo=(e,t,s)=>{let n=36/Math.max(1,s),i=document.createElement("canvas");return i.width=Math.max(1,Math.round(t*n)),i.height=36,i.getContext("2d")?.drawImage(e,0,0,i.width,i.height),i},Oh=async e=>{let{createDecodedVideoSource:t}=await import("./decoded-video-W4D7XG5N.js"),s=await t(e);if(!s)return null;try{let n=Math.round(s.duration*1e3),i=Po(n),o=await $u(s.frameAt("filmstrip",i[0]),wu);if(!o)return null;let r=s.width||o.width,l=s.height||o.height,c=[jo(o,r,l)];for(let m of i.slice(1)){let f=await s.frameAt("filmstrip",m);c.push(jo(f||o,r,l))}return{frames:c,durationMs:n,width:c[0].width,height:36}}finally{s.dispose()}},Dh=async e=>{let{createVideoSource:t,awaitFrameAt:s,disposeVideoSource:n}=await import("./video-sources-L4V2FL3K.js"),i=await $u(t(e),wu);try{let o=Math.round((i.duration||0)*1e3),r=[];for(let l of Po(o))await s(i,l),r.push(jo(i.videoEl,i.width,i.height));return{frames:r,durationMs:o,width:r[0]?.width||0,height:36}}finally{n(i)}},Lh=async(e,t,s)=>{let n=await e?.readFileAsBlob?.(Zt(t,s));if(!n)return null;await Rh();try{return await Oh(n)??await Dh(n)}catch(i){return console.warn("[studio] filmstrip unavailable:",i instanceof Error?i.message:i),null}finally{jh()}},ku=(e,t,s)=>{let n=`${t}:${s}`,i=yt.get(n);if(i)return yt.delete(n),yt.set(n,i),i;let o=Lh(e,t,s);for(yt.set(n,o);yt.size>Ah;){let r=yt.keys().next().value;if(r===void 0)break;yt.delete(r)}return o};var _u=P({tag:"studio-tl-filmstrip",mixins:[yu("_draw"),xd("_reveal")],props:{src:"",slug:"",inMs:0,spanMs:0,_visible:d.boolean({reactive:!1,defaultValue:!1}),_strip:d.object({reactive:!1,defaultValue:null})},updated({changedProps:e}){if((e.has("src")||e.has("slug"))&&(this._strip=null),e.has("src")||e.has("slug")||e.has("inMs")||e.has("spanMs"))return this._draw()},_reveal(){this._visible||(this._visible=!0,this._draw())},async _draw(){if(!this._visible||!this.src||!this.slug)return;let e=we();if(!e)return;this._strip||(this._strip=await ku(e,this.slug,this.src));let t=this._strip,s=this.querySelector("canvas");if(!t||!t.frames.length||!s||!s.clientWidth)return;let n=s.clientWidth,i=s.clientHeight||t.height;s.width=n,s.height=i;let o=s.getContext("2d");if(!o)return;let r=Math.max(8,Math.round(t.width/Math.max(1,t.height)*i)),l=this.spanMs||t.durationMs||1;for(let c=0;c<n;c+=r){let m=(this.inMs||0)+(c+r/2)/n*l,f=t.frames[vu(m,t.durationMs,t.frames.length)];f&&o.drawImage(f,c,0,r,i)}},render(){return a`<canvas style="width:100%;height:100%;display:block;"></canvas>`}});var Oo=[{id:"text",label:"Text",icon:ce.text?.icon||"type",types:["text"]},{id:"overlay",label:"Overlay",icon:"layers",types:["shape","scene","editor-ui"]},{id:"scenes",label:"Scenes",icon:"folder",types:["group"]},{id:"video",label:"Video",icon:ce.video?.icon||"film",types:["video","image"]},{id:"audio",label:"Audio",icon:ce.audio?.icon||"audio-lines",types:["audio"]},{id:"background",label:"Background",icon:ce["color-bg"]?.icon||"square",types:["color-bg"]}],zh=e=>Oo.find(t=>t.types.includes(e))?.id||"overlay",Fh=e=>e.type==="audio"?Math.max(0,(Number(e.out)||0)-(Number(e.in)||0)):Number(e.duration)||0,Nh=e=>{let t=[...e].sort((n,i)=>n.startMs-i.startMs),s=[];for(let n of t){let i=s.findIndex(o=>o<=n.startMs);i===-1&&(i=s.length,s.push(0)),n.subRow=i,s[i]=n.startMs+n.durationMs}return{items:t,subRowCount:Math.max(1,s.length)}},Su=e=>{let t=e?.layers||[],s=Object.fromEntries(Oo.map(i=>[i.id,[]]));for(let i of t){if(i.parentId)continue;if(i.type==="group"){let r=Ps(e,i.id);s.scenes.push({clip:i,isGroup:!0,startMs:r.start,durationMs:Math.max(0,r.end-r.start),subRow:0});continue}let o=zh(i.type);s[o].push({clip:i,startMs:Number(i.start)||0,durationMs:Fh(i),subRow:0})}let n=[];for(let i of Oo){let o=s[i.id];if(!o.length)continue;let r=Nh(o);n.push({id:i.id,label:i.label,icon:i.icon,items:r.items,subRowCount:r.subRowCount})}return n},Mu=e=>e.items.length>0&&e.items.every(t=>e.id==="audio"?!!t.clip.muted:!!t.clip.hidden),Tu=e=>e.items.length>0&&e.items.every(t=>!!t.clip.locked);var vs=[{major:100,minor:50},{major:250,minor:50},{major:500,minor:100},{major:1e3,minor:250},{major:2e3,minor:500},{major:5e3,minor:1e3},{major:1e4,minor:2e3},{major:15e3,minor:5e3},{major:3e4,minor:1e4},{major:6e4,minor:15e3},{major:12e4,minor:3e4},{major:3e5,minor:6e4}],Vh=2e3,qn=e=>{let t=Math.max(0,Number(e)||0);if(t>=6e4){let s=Math.floor(t/6e4),n=Math.round(t%6e4/1e3);return`${s}:${String(n).padStart(2,"0")}`}return`${(t/1e3).toFixed(2).replace(/\.?0+$/,"")}s`},Cu=({durationMs:e,msPerPx:t,minLabelPx:s=56})=>{let n=Math.max(Number(t)||0,.001),i=Math.max(0,Number(e)||0),o=vs.findIndex(m=>m.major/n>=s);for(o<0&&(o=vs.length-1);o<vs.length-1&&i/vs[o].minor>Vh;)o++;let r=vs[o],l=[],c=[];for(let m=0;m<=i;m+=r.minor){let f=m/n;m%r.major===0?l.push({ms:m,px:f,label:qn(m)}):c.push({ms:m,px:f})}return{step:r.major,minorStep:r.minor,major:l,minor:c}};var Eu=({getTimeline:e,getRows:t,getSelectedIds:s,getRowsEl:n,getMode:i,getMsPerPx:o,$requestUpdate:r,setCursor:l,getPlayheadMs:c,onSnapGuide:m})=>{let f=()=>i?.()==="tracks",y=()=>o?.()??Qs,g=null,x=null,M=null,_=S=>{S!==M&&(M=S,m?.(S))},w=S=>{let I=e(),O=new Set([0]);I?.meta?.duration&&O.add(I.meta.duration);let z=c?.();typeof z=="number"&&Number.isFinite(z)&&O.add(z);for(let q of I?.layers||[]){if(!q||S.has(q.id)||q.type==="group"||q.hidden)continue;let H=q.start||0,W=q.type==="audio"?Math.max(0,(q.out??0)-(q.in??0)):q.duration||0;O.add(H),W&&O.add(H+W)}return[...O]},u=S=>{if(!g?.snapEdges)return null;let I=null;for(let O of S)for(let z of g.snapEdges){let q=Math.abs(z-O);q<=10*y()&&(!I||q<I.dist)&&(I={dist:q,edge:z,shift:z-O})}return I};return{beginDrag:(S,I,O)=>{if(S.button!==0)return;if(S.preventDefault(),S.stopPropagation(),Me(e()?.layers||[],I)){R.selectClip(I.id,S.shiftKey||S.metaKey||S.ctrlKey?"toggle":"set");return}let z=O;if(z==="pending"&&I.type!=="group"){let U=S.currentTarget.getBoundingClientRect(),C=S.clientX-U.left;C<Et?z="resize-left":C>U.width-Et&&(z="resize-right")}let H=t().findIndex(U=>U.layer.id===I.id);if(g={type:z,clipId:I.id,clipType:I.type,startX:S.clientX,startY:S.clientY,origStart:I.start,origDuration:I.duration,sourceDisplayIdx:H,targetDisplayIdx:H,moved:!1,modKey:S.shiftKey||S.metaKey||S.ctrlKey,batchOpen:!1},I.type==="group"){let C=(e()?.layers||[]).filter(L=>L.parentId===I.id);g.origChildStarts=Object.fromEntries(C.map(L=>[L.id,Number(L.start)||0]))}let W=new Set([I.id]);if(g.origChildStarts)for(let U of Object.keys(g.origChildStarts))W.add(U);g.snapEdges=w(W),z==="vertical-locked"&&(l("grabbing"),R.beginUndoBatch("Reorder layer"),g.batchOpen=!0,r())},beginMarquee:S=>{if(S.button!==0)return;let O=S.target?.classList;if(!O?.contains?.("tl-strip-col")&&!O?.contains?.("tl-rows"))return;let z=n();if(!z)return;let q=z.getBoundingClientRect();S.preventDefault(),x={startX:S.clientX-q.left,startY:S.clientY-q.top,endX:S.clientX-q.left,endY:S.clientY-q.top,modKey:S.shiftKey||S.metaKey||S.ctrlKey,moved:!1},r()},onMove:S=>{let I=R;if(x){let W=n();if(!W)return;let U=W.getBoundingClientRect();x={...x,endX:S.clientX-U.left,endY:S.clientY-U.top,moved:!0},r();return}if(!g)return;let O=S.clientX-g.startX,z=S.clientY-g.startY;if(!g.moved){if(Math.abs(O)<xi&&Math.abs(z)<xi)return;if(g.moved=!0,g.type==="pending"){f()||Math.abs(O)>=Math.abs(z)?g.type="horizontal":(g.type="vertical",l("grabbing"));let W=g.type==="horizontal"?"Time-shift clip":"Reorder layer";I.beginUndoBatch(W),g.batchOpen=!0,r()}else!g.batchOpen&&(g.type==="resize-left"||g.type==="resize-right")&&(I.beginUndoBatch("Resize clip"),g.batchOpen=!0)}let q=O*y(),H=Js(q);if(g.type==="horizontal"){if(g.clipType==="group"&&g.origChildStarts){let F=Math.min(...Object.values(g.origChildStarts)),Y=Math.max(H,-F);I.timeShiftGroupSet(g.clipId,Y,g.origChildStarts);return}let W=g.origStart+q,U=g.origDuration||0,C=u([W,W+U]),L=Math.max(0,C?W+C.shift:g.origStart+H);_(C?C.edge:null),I.updateClip(g.clipId,{start:L});return}if(g.type==="resize-right"){let W=g.origStart+g.origDuration+q,U=u([W]),C=U?U.edge:g.origStart+g.origDuration+H;_(U?U.edge:null),I.updateClip(g.clipId,{duration:Math.max(100,C-g.origStart)});return}if(g.type==="resize-left"){let W=g.origStart+q,U=u([W]),C=Math.max(0,U?U.edge:g.origStart+H);_(U?U.edge:null);let L=C-g.origStart,F=Math.max(100,g.origDuration-L);I.updateClip(g.clipId,{start:C,duration:F});return}if(g.type==="vertical"||g.type==="vertical-locked"){let W=n();if(!W)return;let U=W.getBoundingClientRect(),C=t(),L=S.clientY-U.top,F=Math.max(0,Math.min(C.length,Math.round(L/mt)));F!==g.targetDisplayIdx&&(g.targetDisplayIdx=F,r())}},onUp:()=>{let S=R;if(x){let O=x;if(x=null,!O.moved){O.modKey||S.selectClips([],"set"),r();return}let z=Ba(O,t(),y());S.selectClips(z,O.modKey?"append":"set"),r();return}if(!g)return;let I=g;if(g=null,_(null),l(""),!I.moved){I.batchOpen&&S.commitUndoBatch(),S.selectClip(I.clipId,I.modKey?"toggle":"set"),r();return}if(I.type==="vertical"||I.type==="vertical-locked"){let O=e()?.layers||[],z=t(),q=s(),H=q.includes(I.clipId)&&q.length>1?q.slice():[I.clipId],W=Rn(I.clipId,O);for(let C of H)W.add(C);let U=ys({rows:z,displayIdx:I.targetDisplayIdx,allLayers:O,sourceSet:W});W.size>1?S.moveLayers([...W],U):S.moveLayer(I.clipId,U)}I.batchOpen&&S.commitUndoBatch(),r()},cancel:()=>{g=null,x=null,_(null),l("")},dragInfo:()=>g,marqueeState:()=>x,marqueeRect:()=>{if(!x?.moved)return null;let S=Math.min(x.startX,x.endX),I=Math.min(x.startY,x.endY),O=Math.abs(x.endX-x.startX),z=Math.abs(x.endY-x.startY);return{x:S,y:I,w:O,h:z}}}};var qh={"color-bg":"bg",image:"image",video:"video",text:"text",audio:"audio",shape:"shape",group:"group",captions:"text",gif:"image"},Iu={"color-bg":"square",image:"image",video:"film",text:"type",audio:"audio-lines",shape:"shapes",group:"folder",captions:"captions",gif:"sticker"},Au=e=>e.type==="audio"?(e.out??0)-(e.in??0):e.duration,Pu=(e,t)=>a`
  <input type="text" class="tl-rename" data-rename=${e.id}
    .value=${e.name||""}
    @blur=${s=>t.commitRename(e,s.target.value)}
    @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(t.cancelRename(),s.target.blur())}} />
`,Do=(e,{width:t,style:s,classes:n,tooltip:i,resizable:o,locked:r,filmstrip:l,fs:c,on:m})=>{let f=qh[e.type]||"other",y=Iu[e.type]||"circle",g=e.type==="audio",x=!!l&&e.type==="video"&&!!e.src&&t>40,M=e.type==="group"?e.name||"Group":nt(e),_=e.animations||[],w=_.some(p=>p.range==="in"),u=_.some(p=>p.range==="out");return a`
    <div class="tl-clip tl-clip-${f} ${n} ${r?"is-locked":""} ${x?"has-strip":""}" style=${s} title=${r?`${i} \xB7 locked`:i} data-clip=${e.id}
      @mousedown=${p=>m.clipDown(p,e)}
      @contextmenu=${p=>m.clipContextMenu(p,e)}>
      ${x?a`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${e.src} .slug=${l.slug} .inMs=${e.in||0} .spanMs=${Au(e)}></studio-tl-filmstrip>
      `:""}
      ${g&&e.src&&t>24?a`
        <asset-wave class="tl-wave" .fs=${c} .src=${e.src} .inMs=${e.in||0} .outMs=${e.out??0}></asset-wave>
      `:""}
      ${o&&!r?a`<div class="tl-resize tl-resize-left" style="width:${Et}px;"></div>`:""}
      ${r&&t>20?a`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>`:""}
      ${t>28?a`<lc-icon name=${y} size="11" class="tl-clip-icon"></lc-icon>`:""}
      ${t>48?a`<span class="tl-clip-label">${M}</span>`:""}
      ${w?a`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>`:""}
      ${u?a`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>`:""}
      ${o&&!r?a`<div class="tl-resize tl-resize-right" style="width:${Et}px;"></div>`:""}
    </div>
  `},Bh=(e,t)=>{let{msPerPx:s,timelineWidth:n,selectedClipIds:i,renamingId:o,isVerticalDrag:r,dragInfo:l,timeline:c,on:m}=t,f=i?.includes(e.id),y=!!e.hidden,g=Ps(c,e.id),x=Math.max(0,g.end-g.start),M=g.start/Math.max(s,.001),_=Math.max(4,x/Math.max(s,.001)),w=(c?.layers||[]).filter(k=>k.parentId===e.id).length,u=e.name||"Group",p=o===e.id,h=r&&l?.clipId===e.id,v=!!e.locked;return a`
    <div class="tl-row tl-group-row ${h?"is-dragging":""}"
      style="height:${Ct}px;margin-bottom:${pt}px;">
      <div class="tl-label" style="width:${de}px;flex:0 0 ${de}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${k=>m.gripDown(k,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${y?"is-off":""}"
          title=${y?"Show group":"Hide group"}
          @click=${k=>m.toggleVisibility(k,e)}>
          <lc-icon name=${y?"eye-off":"eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${v?"is-on":""}" data-lock
          title=${v?"Unlock group":"Lock group"}
          @click=${k=>m.toggleLock(k,e)}>
          <lc-icon name=${v?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${e.collapsed?"Expand":"Collapse"}
          @click=${()=>m.toggleGroupCollapse(e)}>
          <lc-icon name=${e.collapsed?"chevron-right":"chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${p?Pu(e,m):a`
          <span class="tl-name" title=${u}
            @dblclick=${()=>m.startRename(e)}>${u}</span>
        `}
        <span class="tl-group-count">${w}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${k=>m.openMenu(k,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${n}px;flex:0 0 ${n}px;">
        ${w>0?Do(e,{width:_,style:`left:${M}px;width:${_}px;`,classes:`${f?"is-selected":""} ${y?"is-off":""}`,tooltip:`${u} \xB7 ${w} child${w===1?"":"ren"}`,resizable:!1,locked:v,filmstrip:null,fs:t.fs,on:m}):""}
      </div>
    </div>
  `},Uh=(e,t,s)=>{let{msPerPx:n,timelineWidth:i,selectedClipIds:o,renamingId:r,isVerticalDrag:l,dragInfo:c,on:m}=s,f=o?.includes(e.id),y=Iu[e.type]||"circle",g=ce[e.type],x=e.type==="audio",M=x?e.muted:e.hidden,_=x?M?"volume-x":"volume-2":M?"eye-off":"eye",w=nt(e),u=e.start/Math.max(n,.001),p=Math.max(4,Au(e)/Math.max(n,.001)),h=e.animations||[],v=`${g?.label||e.type}${h.length?" \xB7 "+h.map(T=>T.presetId).join(", "):""}${M?x?" \xB7 muted":" \xB7 hidden":""}`,k=r===e.id,$=Me(s.timeline.layers||[],e),b=l&&c&&(c.clipId===e.id||o.length>1&&o.includes(c.clipId)&&o.includes(e.id));return a`
    <div class="tl-row ${t?"tl-child-row":""} ${b?"is-dragging":""}"
      style="height:${Ct}px;margin-bottom:${pt}px;">
      <div class="tl-label" style="width:${de}px;flex:0 0 ${de}px;padding-left:${t*Va}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${T=>m.gripDown(T,e)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${M?"is-off":""}"
          title=${x?M?"Unmute":"Mute":M?"Show":"Hide"}
          @click=${T=>m.toggleVisibility(T,e)}>
          <lc-icon name=${_} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${$?"is-on":""}" data-lock
          title=${$?"Unlock":"Lock"}
          @click=${T=>m.toggleLock(T,e)}>
          <lc-icon name=${$?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${y} size="11" class="tl-row-type"></lc-icon>
        ${k?Pu(e,m):a`
          <span class="tl-name" title=${w}
            @dblclick=${()=>m.startRename(e)}>${w}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${T=>m.openMenu(T,e)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${i}px;flex:0 0 ${i}px;">
        ${Do(e,{width:p,style:`left:${u}px;width:${p}px;`,classes:`${f?"is-selected":""} ${M?"is-off":""}`,tooltip:v,resizable:!0,locked:$,filmstrip:s.filmstrips?{slug:s.slug}:null,fs:s.fs,on:m})}
      </div>
    </div>
  `},Ru=(e,t)=>e.isGroup?Bh(e.layer,t):Uh(e.layer,e.depth,t),Hh=(e,t)=>{let{msPerPx:s,selectedClipIds:n,on:i,timeline:o}=t,r=e.clip,l=n?.includes(r.id),c=e.startMs/Math.max(s,.001),m=Math.max(6,e.durationMs/Math.max(s,.001)),f=e.subRow*(Ct+2),y=r.type==="audio",g=e.isGroup?!!r.hidden:y?r.muted:r.hidden,x=e.isGroup?(o?.layers||[]).filter(w=>w.parentId===r.id).length:0,M=e.isGroup?r.name||"Group":nt(r),_=Me(o.layers||[],r);return Do(r,{width:m,style:`left:${c}px;width:${m}px;top:${f}px;height:${Ct}px;`,classes:`tl-lane-clip ${l?"is-selected":""} ${g?"is-off":""}`,tooltip:e.isGroup?`${M} \xB7 ${x} child${x===1?"":"ren"}`:M,resizable:!e.isGroup,locked:_,filmstrip:t.filmstrips&&!e.isGroup?{slug:t.slug}:null,fs:t.fs,on:i})},ju=(e,t)=>{let{timelineWidth:s,on:n}=t,i=e.subRowCount*(Ct+2)+pt,o=Mu(e),r=e.id==="audio",l=r?o?"volume-x":"volume-2":o?"eye-off":"eye",c=r?o?"Unmute lane":"Mute lane":o?"Show lane":"Hide lane",m=Tu(e);return a`
    <div class="tl-lane" data-lane=${e.id} style="height:${i}px;">
      <div class="tl-lane-label" style="width:${de}px;flex:0 0 ${de}px;">
        <button class="cr-row-eye ${o?"is-off":""}" data-lane-toggle title=${c}
          @click=${f=>n.toggleLane(f,e)}>
          <lc-icon name=${l} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${m?"is-on":""}" data-lane-lock title=${m?"Unlock lane":"Lock lane"}
          @click=${f=>n.toggleLaneLock(f,e)}>
          <lc-icon name=${m?"lock":"lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${e.icon} size="12"></lc-icon>
        <span class="tl-lane-name">${e.label}</span>
        <span class="tl-lane-count">${e.items.length}</span>
      </div>
      <div class="tl-strip-col" style="width:${s}px;flex:0 0 ${s}px;">
        ${e.items.map(f=>Hh(f,t))}
      </div>
    </div>
  `};var Wh=[{value:"layers",label:"Layers"},{value:"tracks",label:"Tracks"}],Ou=({timelineStyle:e,zoom:t,hasSelection:s,canSplit:n,filmstrips:i,on:o})=>{let r=R;return a`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${Wh} value=${e} data-timeline-mode
        @change=${l=>{r.timelineStyle=l.detail.value}}></lc-segmented>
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
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${t<=vi}
        @click=${()=>r.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(vi)} max=${Math.log2(wi)} step="0.05" .value=${Math.log2(t)}
        @input=${l=>r.setTimelineZoom(2**l.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${t>=wi}
        @click=${()=>r.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${()=>o.fit()}>Fit</lc-button>
    </lc-toolbar>
  `};var Kh=16,Lo=(e,t)=>e/Math.max(t,.001),Du=P({tag:"studio-timeline-view",style:!0,props:{timeline:d.object(),selectedClipIds:d.array({defaultValue:[]}),playheadMs:0,renamingId:"",dropPreview:d.object(),timelineStyle:d.string({defaultValue:"layers",sync:"studioDoc"}),timelineZoom:d.number({defaultValue:1,sync:"studioDoc"}),timelineFilmstrips:d.boolean({defaultValue:!0,sync:"studioDoc"}),slug:d.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),snapGuideMs:-1,_dragCtl:d.object({reactive:!1,defaultValue:null}),_scrubRect:d.object({reactive:!1,defaultValue:null})},connected(){this._dragCtl=Eu({getTimeline:()=>this.timeline,getRows:()=>this._displayRows(),getSelectedIds:()=>this.selectedClipIds||[],getRowsEl:()=>this.querySelector(".tl-rows"),getMode:()=>this.timelineStyle,getMsPerPx:()=>this._msPerPx(),$requestUpdate:()=>this.$requestUpdate(),setCursor:s=>{document.body.style.cursor=s},getPlayheadMs:()=>this.playheadMs,onSnapGuide:s=>{this.snapGuideMs=s??-1}});let e=s=>{this._scrubRect?this._scrubTo(s.clientX):this._dragCtl.onMove(s)},t=()=>{this._scrubRect=null,this._dragCtl.onUp()};window.addEventListener("mousemove",e),window.addEventListener("mouseup",t),this.$own([()=>window.removeEventListener("mousemove",e),()=>window.removeEventListener("mouseup",t)])},disconnected(){document.body.style.cursor="",this._dragCtl?.cancel?.()},_msPerPx(){return qa(this.timelineZoom)},_timelineWidth(){return(this.timeline?.meta?.duration||1e3)/this._msPerPx()},_displayRows(){return Rs(this.timeline?.layers||[])},_fit(){let t=(this.querySelector(".tl-scroll")?.clientWidth||this.clientWidth)-de-Kh;R.fitTimeline(t)},_onWheel(e){(e.ctrlKey||e.metaKey)&&(e.preventDefault(),R.zoomTimeline(e.deltaY<0?1:-1))},_onClipDown(e,t){this._dragCtl.beginDrag(e,t,"pending")},_onGripDown(e,t){this._dragCtl.beginDrag(e,t,"vertical-locked")},_onRowsDown(e){this._dragCtl.beginMarquee(e)},_onClipContextMenu(e,t){e.preventDefault(),e.stopPropagation();let s=R;this.selectedClipIds.includes(t.id)||s.selectClip(t.id,"set"),bt(t,{x:e.clientX,y:e.clientY},{onRename:n=>this._startRename(n)})},_openRowMenu(e,t){e.stopPropagation(),R.selectClip(t.id,"set");let s=e.currentTarget.getBoundingClientRect();bt(t,{x:s.left,y:s.bottom+4},{onRename:n=>this._startRename(n)})},_dropContext(e){return Md({event:e,stripCol:this.querySelector(".tl-strip-col"),rowsEl:this.querySelector(".tl-rows"),msPerPx:this._msPerPx()})},_onAssetDragOver(e){let t=e.dataTransfer;if(!t||!Ks(t))return;e.preventDefault(),t.dropEffect="copy";let s=this._dropContext(e);s&&(this.dropPreview=s)},_onAssetDragLeave(e){let t=e.relatedTarget;t&&this.contains(t)||(this.dropPreview=null)},_onAssetDrop(e){let t=Ys(e.dataTransfer);if(!t)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation?.();let s=this._dropContext(e)||{ms:0,displayIdx:0};this.dropPreview=null;let n=Td({rows:this._displayRows(),displayIdx:s.displayIdx,allLayers:this.timeline?.layers||[]});R.addClipsAt(t,s.ms,n)},_onScaleDown(e){e.button===0&&(e.preventDefault(),this._scrubRect=e.currentTarget.getBoundingClientRect(),this._scrubTo(e.clientX))},_onMarkerContextMenu(e,t){e.preventDefault(),e.stopPropagation(),Qe(null,{items:[{label:"Remove marker",icon:"trash-2",action:()=>R.removeMarker(t.id)}],point:{x:e.clientX,y:e.clientY}})},_scrubTo(e){let t=this._scrubRect;if(!t)return;let s=this.timeline?.meta?.duration||0,n=Math.max(0,Math.min(s,Math.round((e-t.left)*this._msPerPx())));R.scrub(n)},_toggleVisibility(e,t){let s=R;e.stopPropagation(),e.preventDefault(),t.type==="audio"?s.updateClip(t.id,{muted:!t.muted}):s.updateClip(t.id,{hidden:!t.hidden})},_toggleLock(e,t){e.stopPropagation(),e.preventDefault(),R.toggleLock(t.id)},_toggleLaneLock(e,t){e.stopPropagation(),R.setLaneLocked(t.items.map(s=>s.clip.id),!t.items.every(s=>s.clip.locked))},_toggleLane(e,t){let s=R;e.stopPropagation();let n=t.items.map(i=>i.clip.id);t.id==="audio"?s.setLaneMuted(n,!t.items.every(i=>i.clip.muted)):s.setLaneVisibility(n,t.items.every(i=>i.clip.hidden))},_startRename(e){this.renamingId=e.id,setTimeout(()=>{let t=this.querySelector(`input[data-rename="${e.id}"]`);t?.focus(),t?.select()},0)},_commitRename(e,t){this.renamingId="";let s=(t||"").trim();s!==(e.name||"")&&R.updateClip(e.id,{name:s||null})},_toggleGroupCollapse(e){e.type==="group"&&R.updateClip(e.id,{collapsed:!e.collapsed})},_rowCtx(e){return{...e,timeline:this.timeline,selectedClipIds:this.selectedClipIds,renamingId:this.renamingId,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:we(),on:{gripDown:(t,s)=>this._onGripDown(t,s),clipDown:(t,s)=>this._onClipDown(t,s),clipContextMenu:(t,s)=>this._onClipContextMenu(t,s),toggleVisibility:(t,s)=>this._toggleVisibility(t,s),toggleLock:(t,s)=>this._toggleLock(t,s),openMenu:(t,s)=>this._openRowMenu(t,s),startRename:t=>this._startRename(t),commitRename:(t,s)=>this._commitRename(t,s),cancelRename:()=>{this.renamingId=""},toggleGroupCollapse:t=>this._toggleGroupCollapse(t)}}},_renderRuler({ticks:e,msPerPx:t,timelineWidth:s,playPx:n}){return a`
      <div class="tl-scale-row" style="height:${Na}px;">
        <div class="tl-label-gutter" style="width:${de}px;flex:0 0 ${de}px;"></div>
        <div class="tl-scale" data-ruler style="width:${s}px;flex:0 0 ${s}px;"
          @mousedown=${i=>this._onScaleDown(i)}>
          ${e.minor.map(i=>a`<div class="tl-tick is-minor" style="left:${i.px}px;"></div>`)}
          ${e.major.map(i=>a`
            <div class="tl-tick" style="left:${i.px}px;"></div>
            <span class="tl-tick-label" style="left:${i.px+3}px;">${i.label}</span>
          `)}
          ${(this.timeline.markers||[]).map(i=>a`
            <button class="tl-marker" data-marker=${i.id} style="left:${i.ms/t}px;"
              title=${i.label?`${i.label} \xB7 ${qn(i.ms)}`:qn(i.ms)}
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
    `},_renderEditMarks(e){let t=cn.value;if(!t||!Array.isArray(t.ranges)||t.ranges.length===0)return"";let s=Lo(t.ranges[0].startMs,e);return a`
      <div class="tl-edit-marks" style="left:${de}px;">
        ${t.ranges.map(n=>{let i=Lo(n.startMs,e),o=Math.max(2,Lo(n.endMs-n.startMs,e));return a`<div class="tl-edit-mark" style="transform:translateX(${i}px);width:${o}px;"></div>`})}
        ${t.by==="carlos"?a`<span class="tl-edit-mark-tag" style="transform:translateX(${s}px) translateY(-100%);">Carlos</span>`:""}
      </div>
    `},_renderTracks({ticks:e,msPerPx:t,timelineWidth:s}){let n=this.playheadMs/t,i=de+s,o=Su(this.timeline),r={msPerPx:t,timelineWidth:s,selectedClipIds:this.selectedClipIds,filmstrips:this.timelineFilmstrips,slug:this.slug,fs:we(),timeline:this.timeline,on:{clipDown:(l,c)=>this._onClipDown(l,c),clipContextMenu:(l,c)=>this._onClipContextMenu(l,c),toggleLane:(l,c)=>this._toggleLane(l,c),toggleLaneLock:(l,c)=>this._toggleLaneLock(l,c)}};return a`
      <div class="tl-root tl-root-tracks" style="min-width:${i}px;"
        @dragover=${l=>this._onAssetDragOver(l)}
        @dragleave=${l=>this._onAssetDragLeave(l)}
        @drop=${l=>this._onAssetDrop(l)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:s,playPx:n})}
        <div class="tl-rows tl-lanes" style="min-width:${i}px;">
          ${o.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${o.map(l=>ju(l,r))}
          ${this._renderEditMarks(t)}
          <div class="tl-row-playhead" style="left:${de+n}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${de+this.snapGuideMs/t}px;"></div>`:""}
        </div>
      </div>
    `},_renderLayers({ticks:e,msPerPx:t,timelineWidth:s}){let n=this._displayRows(),i=this.playheadMs/t,o=de+s,r=this._dragCtl?.dragInfo?.(),l=!!(r?.moved&&(r.type==="vertical"||r.type==="vertical-locked")),c=l?r:null,m=l?r.targetDisplayIdx*mt-Math.floor(pt/2)-1:null,f=this.dropPreview,y=f?de+f.ms/t:null,g=f?f.displayIdx*mt-Math.floor(pt/2)-1:0,x=this._rowCtx({msPerPx:t,timelineWidth:s,isVerticalDrag:l,dragInfo:c}),M=this._dragCtl?.marqueeRect?.();return a`
      <div class="tl-root" style="min-width:${o}px;"
        @dragover=${_=>this._onAssetDragOver(_)}
        @dragleave=${_=>this._onAssetDragLeave(_)}
        @drop=${_=>this._onAssetDrop(_)}>
        ${this._renderRuler({ticks:e,msPerPx:t,timelineWidth:s,playPx:i})}
        <div class="tl-rows" style="min-width:${o}px;" @mousedown=${_=>this._onRowsDown(_)}>
          ${n.length===0?a`<div class="tl-empty">No layers yet.</div>`:""}
          ${n.map(_=>Ru(_,x))}
          ${this._renderEditMarks(t)}
          ${m!=null?a`<div class="tl-drop-indicator" style="top:${m}px;"></div>`:""}
          ${M?a`<div class="tl-marquee" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${M.h}px;"></div>`:""}
          <div class="tl-row-playhead" style="left:${de+i}px;"></div>
          ${this.snapGuideMs>=0?a`<div class="tl-snap-guide" style="left:${de+this.snapGuideMs/t}px;"></div>`:""}
          ${y!=null?a`
            <div class="tl-drop-time" style="left:${y}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0,g??0)}px;"></div>
          `:""}
        </div>
      </div>
    `},render(){if(!this.timeline)return a``;let e=this.timeline.meta,t=this._msPerPx(),s=this._timelineWidth(),i={ticks:Cu({durationMs:e.duration,msPerPx:t}),msPerPx:t,timelineWidth:s};return a`
      ${Ou({timelineStyle:this.timelineStyle,zoom:this.timelineZoom,hasSelection:this.selectedClipIds.length>0,canSplit:this.selectedClipIds.some(o=>R.canSplitLayer(o,this.playheadMs)),filmstrips:this.timelineFilmstrips,on:{fit:()=>this._fit()}})}
      <div class="tl-scroll" @wheel=${o=>this._onWheel(o)}>
        ${this.timelineStyle==="tracks"?this._renderTracks(i):this._renderLayers(i)}
      </div>
    `}});var zo=({timeline:e,tool:t,safeGuide:s,selectedClipIds:n,drillInId:i,playheadMs:o,canvas:r,assets:l,marquee:c,guides:m,on:f})=>{let y=()=>{let w=e?.meta;if(!s||!w?.width||!w?.height)return"";let u=w.height/w.width,p,h;if(u>=.99&&u<=1.4){let v=(1-w.width/w.height)/2*100;p={top:v,bottom:v,left:6,right:6},h="square-safe"}else if(u>1.6)p={top:7,bottom:20,left:5,right:12},h="reels-safe";else return"";return a`
      <div class="safe-overlay" style="top:${p.top}%;bottom:${p.bottom}%;left:${p.left}%;right:${p.right}%;">
        <span class="safe-label">${h}</span>
      </div>
    `},g=()=>{let w=c;if(!w||!e)return"";let u=e.meta,p=Math.min(w.startX,w.endX),h=Math.min(w.startY,w.endY),v=Math.abs(w.endX-w.startX),k=Math.abs(w.endY-w.startY);return a`
      <div class="marquee" style="left:${p/u.width*100}%;top:${h/u.height*100}%;width:${v/u.width*100}%;height:${k/u.height*100}%;"></div>
    `},x=()=>{if(!m?.length||!e)return"";let w=e.meta;return a`
      <div class="sel-overlay">
        ${m.map(u=>u.axis==="x"?a`<div class="align-guide align-guide-v" style="left:${u.pos/w.width*100}%;"></div>`:a`<div class="align-guide align-guide-h" style="top:${u.pos/w.height*100}%;"></div>`)}
      </div>
    `},M=()=>{if(t!=="select"||!e)return"";let w=e.meta,u=r?.getContext?.("2d"),p=new Set(n||[]),h=[];for(let v of e.layers||[]){if(!v||v.hidden||p.has(v.id)||v.type==="audio"||v.type==="color-bg"||v.type==="group"||o<(v.start||0)||o>=(v.start||0)+(v.duration||0))continue;let k=ct(v,w,u||null,l);if(!k)continue;(k.x+k.w<0||k.x>w.width||k.y+k.h<0||k.y>w.height)&&h.push({...k,id:v.id})}return h.length?a`
      <div class="sel-overlay">
        ${h.map(v=>a`
          <div class="offcanvas-box"
            style="left:${v.x/w.width*100}%;top:${v.y/w.height*100}%;width:${v.w/w.width*100}%;height:${v.h/w.height*100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${k=>f.bodyDown(k,v.id)}></div>
        `)}
      </div>
    `:""},_=()=>{if(!n.length||!e)return"";let w=e.meta,u=r?.getContext?.("2d"),p=n.find(k=>pi(e,k)?.type==="group");if(p&&!i){let $=(e.layers||[]).filter(O=>O.parentId===p).filter(O=>o>=(O.start||0)&&o<(O.start||0)+(O.duration||0)),b=es($,w,u||null,l);if(!b)return"";let T=`${b.x/w.width*100}%`,j=`${b.y/w.height*100}%`,S=`${b.w/w.width*100}%`,I=`${b.h/w.height*100}%`;return a`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${T};top:${j};width:${S};height:${I};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${$.length}</div>
          </div>
        </div>
      `}let h=[];for(let k of n){let $=pi(e,k);if(!$||$.type==="audio"||$.type==="color-bg"||$.type==="group"||o<$.start||o>=$.start+$.duration)continue;let b=ct($,w,u,l);b&&h.push({...b,id:k,locked:Me(e.layers||[],$)})}if(!h.length)return"";let v=h.length===1;return a`
      <div class="sel-overlay">
        ${h.map(k=>{let $=`${k.x/w.width*100}%`,b=`${k.y/w.height*100}%`,T=`${k.w/w.width*100}%`,j=`${k.h/w.height*100}%`,S=k.rotation?`transform:rotate(${k.rotation}deg);`:"";return a`
            <div class="sel-box ${k.locked?"is-locked":""}" style="left:${$};top:${b};width:${T};height:${j};${S}"
              @mousedown=${I=>f.bodyDown(I,k.id)}>
              <div class="sel-badge">${Math.round(k.w)}×${Math.round(k.h)}${k.locked?" \xB7 Locked":""}</div>
              ${v&&!k.locked?a`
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
    `};return[y(),_(),M(),g(),x()]};var Yh=new Set(["done","error","cancelled"]),Lu=e=>e?e.stage==="decode"?`Decoding (${(e.index??0)+1}/${e.total??0})`:e.stage==="frame"?`Encoding frame ${(e.index??0)+1}/${e.total??0}`:e.stage==="mux"?"Muxing MP4\u2026":e.stage==="transcode"?`Transcoding audio to AAC (${e.index??0}%)\u2026`:e.stage==="done"?"Done":e.stage==="cancelled"?"Cancelled":e.stage==="error"?`Failed: ${e.error||"unknown"}`:e.stage==="init"?"Starting\u2026":e.stage:"Idle",zu=e=>!e||e.total==null||e.index==null?null:Math.round(e.index/e.total*100),Fu=e=>!!e&&!Yh.has(e.stage);var Gh=[{value:"normal",label:"Normal \xB7 2\xD7"},{value:"fast",label:"Fast \xB7 1\xD7"},{value:"quality",label:"Quality \xB7 4\xD7"},{value:"max",label:"Maximum \xB7 8\xD7"}],Fo=(e,t)=>a`
  <div class="export-section">
    <div class="export-title">${e}</div>
    ${t}
  </div>
`,Vt=(e,t,s)=>a`
  <button class="export-action" @click=${s}>
    <lc-icon name=${e} size="13"></lc-icon>
    <span>${t}</span>
  </button>
`,No=e=>e.map(t=>({value:t.id,label:t.label})),Xh=({meta:e,renderProgress:t,renderScaleId:s,renderFps:n,renderSpeed:i,renderNoAudio:o})=>{let r=R,l=zu(t);return a`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${No(yi(e||void 0))} .value=${s}
        @change=${c=>{r.renderScaleId=String(c.detail.value)}}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${No(Aa(e||void 0))} .value=${n}
        @change=${c=>{r.renderFps=String(c.detail.value)}}></lc-select>
      <label>Speed</label>
      <lc-select .options=${Gh} .value=${i}
        @change=${c=>{r.renderSpeed=String(c.detail.value)}}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${o}
        @change=${c=>{r.renderNoAudio=!!c.detail.checked}}></lc-switch>
    </div>
    ${Fu(t)?a`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${()=>r.cancelRender()}>Cancel</lc-button>`:a`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${()=>r.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${Lu(t)}</div>
    ${l!=null?a`<lc-progress-bar size="sm" value=${l} max="100"></lc-progress-bar>`:""}
  `},Qh=({project:e,pages:t,exportScaleId:s})=>{let n=R,i=e?.kind||"video";return i==="carousel"?a`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${No(yi(t[0]?.meta))} .value=${s}
          @change=${o=>{n.exportScaleId=String(o.detail.value)}}></lc-select>
      </div>
      ${Vt("download","Download slides",()=>n.downloadEachCarousel())}
      ${Vt("file-archive","Download .zip",()=>n.downloadCarousel())}
    `:i==="image"?Vt("image-down","Export image\u2026",()=>n.openModal("image-export")):a`
    ${Vt("image-down","Export frame (PNG)",()=>n.exportPng())}
    ${Vt("file-output","Export .otio",()=>n.exportOtio())}
    ${Vt("monitor-dot","Record screen\u2026",()=>n.openModal("recorder"))}
  `},Jh=({slug:e,renders:t,renderThumbs:s})=>{let n=R;return t.length===0?a`<div class="text-muted">No renders yet.</div>`:a`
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
                  @click=${()=>n.downloadUri(ea(e,i.id,"cover.jpg"),`${e}-${i.id}-cover.jpg`)}>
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
  `},Nu=e=>{let t=e.project?.kind||"video";return a`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${!1}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${t==="video"?Fo("Render",Xh(e)):""}
        ${Fo(t==="video"?"More":"Export",Qh(e))}
        ${Fo(e.renders.length?`History \xB7 ${e.renders.length}`:"History",Jh(e))}
      </div>
    </lc-popover>
  `};var Vu=({canUndo:e,canRedo:t,undoLabel:s,redoLabel:n})=>{let i=R;return a`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!e} tooltip=${e?`Undo ${s}`:"Undo"} tooltipPosition="bottom" @click=${()=>i.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!t} tooltip=${t?`Redo ${n}`:"Redo"} tooltipPosition="bottom" @click=${()=>i.redo()}></lc-button>
  `},Zh=e=>{let t=R,{template:s,saveLabel:n}=e;return a`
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
      ${Vu(e)}
    </header>
  `},Vo=e=>{let{project:t,slug:s,template:n,saveLabel:i,canUndo:o,canRedo:r,undoLabel:l,redoLabel:c,exporting:m,exportIndex:f,exportTotal:y,exportPct:g,exportPanel:x,on:M}=e;if(n)return Zh({...e,template:n});let _=R,w=[{label:"Rename",icon:"pencil",onClick:()=>M.query("lc-editable")?.startEditing?.()},{label:"Duplicate",icon:"copy",onClick:()=>_.duplicateProject()},...V.social()?[{label:"Create trial variants\u2026",icon:"flask-conical",onClick:()=>_.openModal("trial")}]:[],{label:"Project settings",icon:"settings-2",onClick:()=>_.openProjectSettings()},{divider:!0},{label:"Delete project",icon:"trash-2",danger:!0,onClick:()=>_.deleteProject()}],u=m?a`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${f}/${y}${g?` \xB7 ${g}%`:""}</div>`:a`<div class="save-state" data-save-state>${i?a`<span class="save-dot ${i.startsWith("Saved")?"is-saved":""}"></span>${i}`:""}</div>`;return a`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${()=>_.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${t?.name||s} .onSave=${p=>_.commitRename(p)}></lc-editable>
      </div>
      ${u}
      <div class="flex-1 min-w-0"></div>
      ${Vu({canUndo:o,canRedo:r,undoLabel:l,redoLabel:c})}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${()=>_.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${p=>M.query("#pv-export-panel")?.toggle(p.currentTarget)}>Export</lc-button>
        ${Nu(x)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${p=>M.query("#pv-overflow-menu")?.toggle(p.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${w}></lc-dropdown>
      </div>
    </header>
  `};var qu=({tool:e,browserCollapsed:t,selectionLabel:s})=>{let n=R;return a`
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
  `};var qo=e=>{let{meta:t,project:s,playing:n,loop:i,playheadMs:o,editingDuration:r,zoomLabel:l,safeGuide:c,phone:m=!1,canUndo:f=!1,canRedo:y=!1,on:g}=e,x=R,M=(s?.kind||"video")==="video",_=a`
    <span class="timecode">
      <span class="text-primary">${Ns(o)}</span><span class="text-muted"> / </span>${r?a`
        <input type="number" min="1" step="0.1"
          class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
          .value=${(t.duration/1e3).toFixed(1)}
          @keydown=${w=>{w.key==="Enter"&&x.commitDuration(w.target.value),w.key==="Escape"&&(x.editingDuration=!1)}}
          @blur=${w=>x.commitDuration(w.target.value)} />
      `:a`
        <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
          @click=${()=>x.editingDuration=!0}>${Ns(t.duration)}</span>
      `}
    </span>`;if(m){let w=[...M?[{label:i?"Loop off":"Loop on",icon:"repeat",onClick:()=>{x.loop=!i}},{label:"Fit duration to content",icon:"fold-horizontal",onClick:()=>x.fitToContent()},{label:s?.coverMs!=null?"Cover frame set":"Set cover frame",icon:"camera",onClick:()=>x.setCover()},{divider:!0}]:[],{label:"Zoom out",icon:"minus",onClick:()=>g.zoomOut()},{label:`Fit (${l})`,onClick:()=>g.zoomFit()},{label:"Zoom in",icon:"plus",onClick:()=>g.zoomIn()},{label:c?"Hide safe-zone guide":"Show safe-zone guide",icon:"scan",checked:c,onClick:()=>{x.safeGuide=!c}}];return a`
      <div class="transport is-phone" data-phone-transport>
        ${M?a`
          <button class="play-button ${n?"is-playing":""}"
            title=${n?"Pause (Space)":"Play (Space)"}
            @click=${()=>x.togglePlay()}>
            <lc-icon name=${n?"pause":"play"} size="16"></lc-icon>
          </button>
          ${_}
        `:""}
        <div class="transport-spacer"></div>
        <button class="loop-button compact-undo" title="Undo" aria-label="Undo" data-transport-undo
          ?disabled=${!f} @click=${()=>x.undo()}>
          <lc-icon name="undo-2" size="16"></lc-icon>
        </button>
        <button class="loop-button compact-redo" title="Redo" aria-label="Redo" data-transport-redo
          ?disabled=${!y} @click=${()=>x.redo()}>
          <lc-icon name="redo-2" size="16"></lc-icon>
        </button>
        <button class="loop-button" title="More" data-transport-more
          @click=${u=>u.currentTarget?.parentElement?.querySelector("#pv-transport-more")?.toggle(u.currentTarget)}>
          <lc-icon name="ellipsis-vertical" size="16"></lc-icon>
        </button>
        <lc-dropdown id="pv-transport-more" position="top-right" .items=${w}></lc-dropdown>
      </div>
    `}return a`
    <div class="transport">
      ${M?a`
        <button class="play-button ${n?"is-playing":""}"
          title=${n?"Pause (Space)":"Play (Space)"}
          @click=${()=>x.togglePlay()}>
          <lc-icon name=${n?"pause":"play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${i?"is-on":""}"
          title=${i?"Loop on":"Loop off"}
          @click=${()=>x.loop=!i}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        ${_}
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${()=>x.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${s?.coverMs!=null?"is-on":""}"
          title=${s?.coverMs!=null?`Cover frame: ${Ns(s.coverMs)}. Click to set to current frame.`:"Set current frame as the reel cover"}
          @click=${()=>x.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      `:""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${()=>g.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${()=>g.zoomFit()}>
          <span class="zoom-label">${l}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${()=>g.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${c?"is-on":""}" title="Safe-zone guide"
          @click=${()=>{x.safeGuide=!c}}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `};var Bu="(max-width: 599px)",qt=()=>typeof globalThis.matchMedia=="function"&&globalThis.matchMedia(Bu).matches?!0:Ne.width<600,Bo=le(qt()),Uu=e=>{let t=()=>{let i=qt();Bo.value!==i&&(Bo.value=i),e()},s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia(Bu):null,n=Ne.subscribe(t);return s?.addEventListener?.("change",t),Bo.value=qt(),()=>{n(),s?.removeEventListener?.("change",t)}};var Uo=({saving:e,dirty:t,savedAt:s,now:n=Date.now()})=>{if(e)return"Saving\u2026";if(t)return"Unsaved changes";if(!s)return"";let i=Math.max(0,n-s);return i<1e4?"Saved just now":i<6e4?`Saved ${Math.floor(i/1e3)} s ago`:i<36e5?`Saved ${Math.floor(i/6e4)} min ago`:i<864e5?`Saved ${Math.floor(i/36e5)} h ago`:"Saved earlier"};var Hu=({getTimeline:e,getAssets:t,getPlayheadMs:s,getSelectedIds:n,getTool:i,getDrillInId:o,getCanvas:r,$requestUpdate:l})=>{let c=null,m=null,f=[],y=()=>m,g=()=>f,x=($,b,T,j,S,I)=>{let O=T.width,z=T.height,q=[$.x,$.x+$.w/2,$.x+$.w],H=[$.y,$.y+$.h/2,$.y+$.h],W=[0,O/2,O],U=[0,z/2,z],C=s();for(let ie of b.layers||[]){if(!ie||S.has(ie.id)||ie.hidden||ie.type==="color-bg"||ie.type==="audio"||ie.type==="group"||C<(ie.start||0)||C>=(ie.start||0)+(ie.duration||0))continue;let ue=ct(ie,T,j,t());ue&&(W.push(ue.x,ue.x+ue.w/2,ue.x+ue.w),U.push(ue.y,ue.y+ue.h/2,ue.y+ue.h))}let L=(ie,ue)=>{let et=null;for(let Se of ie)for(let Ye of ue){let Yt=Math.abs(Se-Ye);Yt<=I&&(!et||Yt<et.d)&&(et={d:Yt,delta:Ye-Se,pos:Ye})}return et},F=L(q,W),Y=L(H,U),J=[];return F&&J.push({axis:"x",pos:F.pos}),Y&&J.push({axis:"y",pos:Y.pos}),{dx:F?F.delta:0,dy:Y?Y.delta:0,guides:J}},M=$=>{let b=R,T=e();if(i()!=="select"||!T)return;let j=r();if(!j)return;let S=j.getBoundingClientRect();if(S.width===0||S.height===0)return;let I=T.meta,O={x:($.clientX-S.left)*(I.width/S.width),y:($.clientY-S.top)*(I.height/S.height)},z=j.getContext("2d"),q=s(),H=Ls(T,z,t(),O,q),W=$.shiftKey||$.metaKey||$.ctrlKey,U=n(),C=W?null:U.find(L=>ot(T,L)?.type==="group"&&_(T,L,O,z));if(C){w($,C,H?.parentId===C?H.id:"");return}if(H){if(W){b.selectClip(H.id,"toggle");return}let L=H.parentId&&U.includes(H.parentId);if(H.parentId&&!L){b.selectClip(H.parentId),w($,H.parentId,"");return}b.setDrillInId(""),b.selectClip(H.id),w($,H.id,"");return}m={startX:O.x,startY:O.y,endX:O.x,endY:O.y,modKey:$.shiftKey||$.metaKey||$.ctrlKey},l()},_=($,b,T,j)=>{let S=s(),I=($.layers||[]).filter(z=>z.parentId===b&&!z.hidden&&S>=(z.start||0)&&S<(z.start||0)+(z.duration||0)),O=es(I,$.meta,j,t());return!!O&&T.x>=O.x&&T.x<=O.x+O.w&&T.y>=O.y&&T.y<=O.y+O.h},w=($,b,T)=>{let j=R,S=e();if(i()!=="select"||!S)return;$.preventDefault(),$.stopPropagation();let I=S.layers||[],O=n().slice();O.includes(b)||(j.selectClip(b),O=[b]),O=j.expandedSelectionIds(O,I).filter(q=>!Me(I,ot(S,q)));let z=O.map(q=>{let H=ot(S,q);return H?.box?{id:q,box:{...H.box}}:null}).filter(Boolean);!z.length&&!T||(j.beginUndoBatch("Move on canvas"),c={type:"body",startX:$.clientX,startY:$.clientY,snapshot:z,drillTo:T,moved:!1})};return{onCanvasDown:M,onBodyDown:($,b)=>w($,b,""),onHandleDown:($,b,T)=>{let j=e();if(j&&Me(j.layers||[],ot(j,T))||!j)return;$.preventDefault(),$.stopPropagation();let S=ot(j,T);if(!S)return;let O=r()?.getContext?.("2d"),z=ct(S,j.meta,O,t());z&&(R.beginUndoBatch(b==="rotate"?"Rotate on canvas":"Resize on canvas"),c={type:b==="rotate"?"rotate":"scale",handle:b,clipId:T,startX:$.clientX,startY:$.clientY,centerX:z.x+z.w/2,centerY:z.y+z.h/2,origRotation:S.rotation||0,origScale:typeof S.scale=="number"?S.scale:1,origBox:{...S.box||{}},origFontSize:Number(S.fontSize)||64,origDiag:Math.max(20,Math.hypot(z.w,z.h))})},onMove:$=>{let b=R,T=e();if(!T)return;let j=r();if(!j)return;let S=j.getBoundingClientRect();if(S.width===0)return;let I=T.meta,O=I.width/S.width,z=I.height/S.height;if(m){m={...m,endX:($.clientX-S.left)*O,endY:($.clientY-S.top)*z},l();return}if(c){if(c.type==="body"){if(!c.moved&&Math.hypot($.clientX-c.startX,$.clientY-c.startY)<3)return;c.moved=!0;let q=($.clientX-c.startX)*O,H=($.clientY-c.startY)*z,W=0,U=0;if(f=[],c.snapshot.length&&!$.altKey){let C=j.getContext("2d"),L=c.snapshot.flatMap(Y=>{let J=ot(T,Y.id);if(!J?.box)return[];let ie=Y.box.x,ue=Y.box.y;return[{...J,box:{...Y.box,x:(ie??.5)+q/I.width,y:(ue??.5)+H/I.height}}]}),F=es(L,I,C,t());if(F){let Y=x(F,T,I,C,new Set(c.snapshot.map(J=>J.id)),6*O);W=Y.dx,U=Y.dy,f=Y.guides}}for(let C of c.snapshot){let L=C.box.x,F=C.box.y,Y=(L??.5)+(q+W)/I.width,J=(F??.5)+(H+U)/I.height;b.updateClip(C.id,{box:{...C.box,x:Y,y:J}})}l();return}if(c.type==="scale"){let q=($.clientX-S.left)*O,H=($.clientY-S.top)*z,W=Math.hypot(q-c.centerX,H-c.centerY)*2,U=Math.max(.05,W/c.origDiag),C=ot(T,c.clipId);if(!C)return;if(C.type==="shape"){let L=c.origBox.w,F=c.origBox.h,Y=Math.max(10/I.width,(L??.2)*U),J=Math.max(10/I.height,(F??.2)*U);b.updateClip(C.id,{box:{...c.origBox,w:Y,h:J}})}else if(C.type==="image"||C.type==="video"){let L=Math.max(.1,c.origScale*U);b.updateClip(C.id,{scale:L})}else if(C.type==="text"||C.type==="captions"){let L=Math.max(8,Math.round(c.origFontSize*U));b.updateClip(C.id,{fontSize:L})}else{let L=Math.max(.1,c.origScale*U);b.updateClip(C.id,{scale:L})}l();return}if(c.type==="rotate"){let q=($.clientX-S.left)*O,H=($.clientY-S.top)*z,W=(c.startX-S.left)*O,U=(c.startY-S.top)*z,C=Math.atan2(U-c.centerY,W-c.centerX),L=Math.atan2(H-c.centerY,q-c.centerX),F=c.origRotation+(L-C)*180/Math.PI;$.shiftKey&&(F=Math.round(F/15)*15),F=F%360,F>180&&(F-=360),F<-180&&(F+=360),b.updateClip(c.clipId,{rotation:Math.round(F)}),l()}}},onUp:()=>{let $=R;if(c){let b=c.type==="body"&&!c.moved?c.drillTo:"";c=null,f=[],$.scheduleSave(),$.commitUndoBatch(),b&&($.setDrillInId(b),$.selectClip(b)),l();return}if(m){let b=m;m=null;let T=Math.min(b.startX,b.endX),j=Math.min(b.startY,b.endY),S=Math.max(b.startX,b.endX),I=Math.max(b.startY,b.endY),O=S-T,z=I-j;if(O<4&&z<4){b.modKey||$.selectClip(""),l();return}let q=e(),W=r()?.getContext?.("2d"),U=q.meta,C=s(),L=[];for(let F of q.layers||[]){if(F.hidden||Me(q.layers||[],F)||F.type==="color-bg"||F.type==="audio"||F.type==="group"||C<F.start||C>=F.start+F.duration)continue;let Y=ct(F,U,W,t());Y&&Y.x<S&&Y.x+Y.w>T&&Y.y<I&&Y.y+Y.h>j&&L.push(F.id)}$.selectClips(L,b.modKey?"append":"set"),l()}},cancel:()=>{c=null,m=null,f=[]},marqueeState:y,alignGuides:g}};var Wu=P({tag:"studio-project-view",mixins:[In("_onKey")],style:!0,props:{uri:"",slug:"",activeSlug:d.string({defaultValue:"",sync:"studioDoc",key:"activeSlug"}),project:d.object({defaultValue:null,sync:"studioDoc",key:"activeProject"}),timeline:d.object({defaultValue:null,sync:"studioDoc",key:"activeTimeline"}),loading:d.boolean({defaultValue:!1,sync:"studioDoc"}),playheadMs:d.number({defaultValue:0,sync:"studioDoc"}),assetsReady:d.boolean({defaultValue:!1,sync:"studioDoc"}),assets:d.object({defaultValue:null,sync:"studioDoc"}),selectedClipIds:d.array({defaultValue:[],sync:"studioDoc"}),selectedClip:d.object({defaultValue:null,sync:"studioDoc"}),playing:d.boolean({defaultValue:!1,sync:"studioDoc"}),loop:d.boolean({defaultValue:!0,sync:"studioDoc"}),drillInId:d.string({defaultValue:"",sync:"studioDoc"}),pages:d.array({defaultValue:[],sync:"studioDoc"}),activePage:d.number({defaultValue:0,sync:"studioDoc"}),exporting:d.boolean({defaultValue:!1,sync:"studioDoc"}),exportIndex:d.number({defaultValue:0,sync:"studioDoc"}),exportTotal:d.number({defaultValue:0,sync:"studioDoc"}),exportPct:d.number({defaultValue:0,sync:"studioDoc"}),exportScaleId:d.string({defaultValue:"2k",sync:"studioDoc"}),exportOpenRequest:d.number({defaultValue:0,sync:"studioDoc"}),renderProgress:d.object({defaultValue:null,sync:"studioDoc"}),renders:d.array({defaultValue:[],sync:"studioDoc"}),renderThumbs:d.object({defaultValue:{},sync:"studioDoc"}),renderScaleId:d.string({defaultValue:"project",sync:"studioDoc"}),renderFps:d.string({defaultValue:"project",sync:"studioDoc"}),renderSpeed:d.string({defaultValue:"quality",sync:"studioDoc"}),renderNoAudio:d.boolean({defaultValue:!1,sync:"studioDoc"}),editingName:d.boolean({defaultValue:!1,sync:"studioDoc"}),editingDuration:d.boolean({defaultValue:!1,sync:"studioDoc"}),modal:d.string({defaultValue:"",sync:"studioDoc"}),modalPayload:d.object({defaultValue:{},sync:"studioDoc"}),tool:d.string({defaultValue:"select",sync:"studioDoc"}),zoom:d.number({defaultValue:0,sync:"studioDoc"}),safeGuide:d.boolean({defaultValue:!0,sync:"studioDoc"}),browserCollapsed:d.boolean({defaultValue:!1,sync:"studioDoc"}),saving:d.boolean({defaultValue:!1,sync:"studioDoc"}),dirty:d.boolean({defaultValue:!1,sync:"studioDoc"}),savedAt:d.number({defaultValue:0,sync:"studioDoc"}),canUndo:d.boolean({defaultValue:!1,sync:"studioDoc"}),canRedo:d.boolean({defaultValue:!1,sync:"studioDoc"}),undoLabel:d.string({defaultValue:"",sync:"studioDoc"}),redoLabel:d.string({defaultValue:"",sync:"studioDoc"}),templateInfo:d.object({defaultValue:null,sync:"studioDoc"}),templatePreviewOn:d.boolean({defaultValue:!0,sync:"studioDoc"}),phone:d.boolean({defaultValue:!1}),compact:d.boolean({defaultValue:!1}),compactPivot:d.string({defaultValue:"words"}),compactMediaOpen:d.boolean({defaultValue:!1}),now:0,_clock:d.number({reactive:!1,defaultValue:0}),_canvasCtl:d.object({reactive:!1,defaultValue:null}),_io:d.object({reactive:!1,defaultValue:null})},async connected(){let e=R;this._canvasCtl=Hu({getTimeline:()=>this.timeline,getAssets:()=>e.assets,getPlayheadMs:()=>e.playheadNow(),getSelectedIds:()=>this.selectedClipIds,getTool:()=>this.tool,getDrillInId:()=>this.drillInId,getCanvas:()=>this.querySelector("canvas"),$requestUpdate:()=>this.$requestUpdate()});let t=n=>this._canvasCtl.onMove(n),s=()=>this._canvasCtl.onUp();if(window.addEventListener("mousemove",t),window.addEventListener("mouseup",s),this.$own([()=>window.removeEventListener("mousemove",t),()=>window.removeEventListener("mouseup",s)]),this._io=new IntersectionObserver(n=>{n[0]?.isIntersecting&&this._projectUri()&&e.open(this._projectUri())}),this._io.observe(this),this.now=Date.now(),this._clock=window.setInterval(()=>{this.now=Date.now()},3e4),this.compact=qt(),this.phone=this.compact,this._syncSizeClass(),this.$own([()=>this._io.disconnect(),()=>clearInterval(this._clock),e.onFrame(()=>this._drawPreview()),Uu(()=>{this.compact=qt(),this.phone=this.compact,this._syncSizeClass()})]),!!(await Tt()).ready)return e.open(this._projectUri())},_projectUri(){if(this.uri)return this.uri;let e=this._slug();return e?$t(e):""},_slug(){return this.slug||this.activeSlug},_togglePhonePanel(e,t){let s=e.currentTarget.closest(".project-view-root");if(s===null)return;let n=`phone-${t}`,i=s.classList.contains(n);s.classList.toggle(n,!i)},_syncSizeClass(){if(typeof document>"u")return;let e=this.compact?"compact":"expanded";document.documentElement.dataset.size!==e&&(document.documentElement.dataset.size=e)},_setCompactPivot(e){this.compactPivot=e},_onCompactCommand(e){let t=e.detail?.id;t==="split"?R.splitAtPlayhead():t==="delete"&&R.deleteSelection()},_openExportPanel(){let e=this.querySelector("#pv-export-panel"),t=this.querySelector("[data-export]");e&&t&&!e.open&&e.toggle?.(t)},disconnected(){return R.close(this._projectUri())},async willUpdate({changedProps:e}){(e.has("uri")||e.has("slug"))&&this._projectUri()&&await R.open(this._projectUri())},updated({changedProps:e}){["assetsReady","assets","timeline","pages","templatePreviewOn"].some(t=>e.has(t))&&this._drawPreview(),e.has("exportOpenRequest")&&this.exportOpenRequest>0&&this._openExportPanel(),this._syncSizeClass()},_drawPreview(){let e=R;if(!this.timeline||!this.assetsReady)return;let t=this.querySelector("canvas"),s=e.resolvedTimeline();!t||!s||(t.width=s.meta.width,t.height=s.meta.height,aa(t.getContext("2d"),s,e.playheadNow(),e.assets))},_onAssetDragOver(e){Ks(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))},_onAssetDrop(e){let t=Ys(e.dataTransfer);t&&(e.preventDefault(),R.dropAssets(t))},_onRecorded(e){return R.addRecording(e.detail||{})},_onImageExport(e){return R.exportImage(e.detail||{})},_onKey(e){let t=R,s=e.target;if(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable)||!this.isConnected)return;if(e.code==="Space"){e.preventDefault(),t.togglePlay();return}if((e.code==="Delete"||e.code==="Backspace")&&this.selectedClipIds.length){e.preventDefault(),t.deleteClips(this.selectedClipIds.slice());return}if(e.code==="Escape"&&this.drillInId){e.preventDefault(),this.drillInId="";return}if(e.code==="Escape"&&this.selectedClipIds.length){e.preventDefault(),t.selectClips([],"set");return}if(this.selectedClipIds.length&&(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="ArrowUp"||e.code==="ArrowDown")){e.preventDefault(),t.nudgeSelection(e.code,e.shiftKey?10:1);return}let n=e.metaKey||e.ctrlKey;if(n&&e.code==="KeyG"){e.preventDefault(),e.shiftKey?t.ungroupSelection():t.groupSelection();return}if(n&&e.code==="KeyB"){e.preventDefault(),t.splitAtPlayhead();return}!n&&!e.altKey&&e.code==="KeyM"&&(e.preventDefault(),t.addMarkerAtPlayhead())},_zoomFit(){this.zoom=0},_zoomIn(){let e=this.zoom||this._fitZoom();this.zoom=Math.min(4,Math.round((e+.25)*100)/100)},_zoomOut(){let e=this.zoom||this._fitZoom(),t=Math.max(.1,Math.round((e-.25)*100)/100);this.zoom=t},_zoomSet(e){this.zoom=e},_fitZoom(){let e=this.querySelector?.(".canvas-stage"),t=this.timeline?.meta;if(!e||!t)return 1;let s=48,n=Math.max(0,e.clientWidth-s),i=Math.max(0,e.clientHeight-s);return n===0||i===0?1:Math.min(n/t.width,i/t.height)},_zoomLabel(){return this.zoom?`${Math.round(this.zoom*100)}%`:"Fit"},_onBodyDown(e,t){this._canvasCtl.onBodyDown(e,t)},_onHandleDown(e,t,s){this._canvasCtl.onHandleDown(e,t,s)},_onCanvasDown(e){this._canvasCtl.onCanvasDown(e)},_onCanvasContextMenu(e){let t=R,s=this.timeline,n=this.querySelector("canvas");if(!s||!n)return;let i=n.getBoundingClientRect();if(!i.width||!i.height)return;let o=s.meta,r={x:(e.clientX-i.left)*(o.width/i.width),y:(e.clientY-i.top)*(o.height/i.height)},l=Ls(s,n.getContext("2d"),t.assets,r,t.playheadNow());l&&(e.preventDefault(),t.selectClip(l.id),bt(l,{x:e.clientX,y:e.clientY},{onRename:async c=>{let m=await se.prompt("Rename layer",{value:c.name||""});m!=null&&t.updateClip(c.id,{name:m.trim()||null})}}))},_compactCaptionsClip(e){return e.layers.find(s=>s.type==="captions")||{id:"",type:"captions",start:0,duration:0,pages:[]}},_renderCompact(e,t,s){let n=R,i=this.project?.kind||"video",o=i==="carousel",r=i==="image",l=["words","timeline","layers"],c=l.includes(this.compactPivot)?this.compactPivot:"words",m=this.selectedClipIds.length>0,f=[{id:"split",icon:"split",short:"Split",long:"Split"},{id:"delete",icon:"trash-2",short:"Delete",long:"Delete"}];return a`
      <div class="project-view-root is-compact flex flex-col h-full text-default" data-compact-editor>
        ${Vo({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:Uo({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:t,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:y=>this.querySelector(y)}})}
        <div class="canvas-stage compact-stage"
          @mousedown=${y=>this._onCanvasDown(y)}
          @contextmenu=${y=>this._onCanvasContextMenu(y)}
          @dragover=${y=>this._onAssetDragOver(y)}
          @drop=${y=>this._onAssetDrop(y)}>
          <div class="canvas-frame" style=${`aspect-ratio:${t.width}/${t.height};`}>
            <canvas style="background:${t.background||"#000"};max-width:100%;"></canvas>
            ${zo({timeline:e,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:n.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(y,g)=>this._onBodyDown(y,g),handleDown:(y,g,x)=>this._onHandleDown(y,g,x)}})}
            <div class="canvas-badge">
              <span class="text-primary">●</span> ${t.width}×${t.height} · ${s} · ${this._zoomLabel()}
            </div>
          </div>
        </div>
        ${qo({meta:t,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:!0,canUndo:this.canUndo,canRedo:this.canRedo,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
        <div class="compact-pivots" role="tablist">
          ${l.map(y=>a`
            <button type="button" role="tab" class="compact-pivot ${c===y?"is-active":""}"
              aria-selected=${c===y?"true":"false"} data-compact-pivot=${y}
              @click=${()=>this._setCompactPivot(y)}>${y}</button>
          `)}
        </div>
        <div class="compact-pivot-panel ${m?"has-selection":""}" data-compact-panel=${c}>
          ${c==="words"?a`
            <studio-captions-panel class="compact-words" .clip=${this._compactCaptionsClip(e)} .slug=${this._slug()}></studio-captions-panel>
          `:c==="timeline"?a`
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
        ${m?a`
          <carlos-command-bar class="compact-command-bar" .items=${f} @command=${y=>this._onCompactCommand(y)}></carlos-command-bar>
        `:""}
        <carlos-sheet class="compact-media-sheet" ?open=${this.compactMediaOpen} ?grip=${!0} title="Add media"
          @close=${()=>{this.compactMediaOpen=!1}}>
          <studio-insert-browser class="compact-insert-browser"></studio-insert-browser>
        </carlos-sheet>

        ${r?"":a`
          <studio-screen-recorder
            ?open=${this.modal==="recorder"}
            @recorded=${y=>this._onRecorded(y)}
            @close=${()=>n.closeModal()}>
          </studio-screen-recorder>
        `}
        ${r?a`
          <studio-image-export-modal
            ?open=${this.modal==="image-export"}
            .meta=${t}
            @export=${y=>this._onImageExport(y)}
            @close=${()=>n.closeModal()}>
          </studio-image-export-modal>
        `:""}
        <studio-snippet-fill-modal
          ?open=${this.modal==="snippet-fill"}
          .snippetId=${String(this.modalPayload.snippetId||"")}
          @insert=${y=>{n.applySnippet(y.detail.snippetId,void 0,y.detail.inputs)}}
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
            @apply=${y=>n.applyPageDesign(y.detail.idx,y.detail.templateId,y.detail.inputs)}
            @close=${()=>n.closeModal()}>
          </studio-design-swap-modal>
        `:""}
      </div>
    `},render(){let e=R;if(this.loading)return a`<div class="px-5 py-4 text-muted">Loading…</div>`;if(!this.timeline)return a`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;let t=this.timeline,{meta:s}=t,n=Pa(s.width,s.height),i=this.project?.kind||"video",o=i==="carousel",r=i==="image",l=r||o,c=this.zoom>0,m=c?`width:${s.width*this.zoom}px;height:${s.height*this.zoom}px;`:`aspect-ratio:${s.width}/${s.height};`;return this.compact?this._renderCompact(t,s,n):a`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${f=>this._togglePhonePanel(f,"browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${f=>this._togglePhonePanel(f,"inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${Vo({project:this.project,slug:this._slug(),template:this.templateInfo,templatePreviewOn:this.templatePreviewOn,saveLabel:Uo({saving:this.saving,dirty:this.dirty,savedAt:this.savedAt,now:this.now||Date.now()}),canUndo:this.canUndo,canRedo:this.canRedo,undoLabel:this.undoLabel,redoLabel:this.redoLabel,exporting:this.exporting,exportIndex:this.exportIndex,exportTotal:this.exportTotal,exportPct:this.exportPct,exportPanel:{project:this.project,meta:s,slug:this._slug(),pages:this.pages,exportScaleId:this.exportScaleId,renderProgress:this.renderProgress,renders:this.renders,renderThumbs:this.renderThumbs,renderScaleId:this.renderScaleId,renderFps:this.renderFps,renderSpeed:this.renderSpeed,renderNoAudio:this.renderNoAudio},on:{query:f=>this.querySelector(f)}})}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed?"browser-collapsed":""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${qu({tool:this.tool,browserCollapsed:this.browserCollapsed,selectionLabel:this.selectedClip&&this.selectedClipIds.length<=1?nt(this.selectedClip):this.selectedClipIds.length>1?`${this.selectedClipIds.length} selected`:""})}
              <div class="canvas-stage ${c?"is-zoomed":""}"
                @mousedown=${f=>this._onCanvasDown(f)}
                @contextmenu=${f=>this._onCanvasContextMenu(f)}
                @dragover=${f=>this._onAssetDragOver(f)}
                @drop=${f=>this._onAssetDrop(f)}>
                <div class="canvas-frame" style=${m}>
                  <canvas style="background:${s.background||"#000"};"></canvas>
                  ${zo({timeline:t,tool:this.tool,safeGuide:this.safeGuide,selectedClipIds:this.selectedClipIds,drillInId:this.drillInId,playheadMs:this.playheadMs,canvas:this.querySelector("canvas"),assets:e.assets,marquee:this._canvasCtl?.marqueeState?.(),guides:this._canvasCtl?.alignGuides?.(),on:{bodyDown:(f,y)=>this._onBodyDown(f,y),handleDown:(f,y,g)=>this._onHandleDown(f,y,g)}})}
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
                  @select=${f=>e.selectPage(f.detail.idx)}
                  @add=${()=>e.carouselPageOp({type:"add"})}
                  @duplicate=${f=>e.carouselPageOp({type:"duplicate",idx:f.detail.idx})}
                  @remove=${f=>e.carouselPageOp({type:"remove",idx:f.detail.idx})}
                  @move=${f=>e.carouselPageOp({type:"move",from:f.detail.from,to:f.detail.to})}
                  @design=${f=>e.openDesignSwap(f.detail.idx)}>
                </studio-carousel-filmstrip>
              `:""}
              ${qo({meta:s,project:this.project,playing:this.playing,loop:this.loop,playheadMs:this.playheadMs,editingDuration:this.editingDuration,zoomLabel:this._zoomLabel(),safeGuide:this.safeGuide,phone:this.phone,on:{zoomIn:()=>this._zoomIn(),zoomOut:()=>this._zoomOut(),zoomFit:()=>this._zoomFit()}})}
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
            .meta=${s}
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
    `}});B("carlos-sheet",Rl);B("lc-badge",jl);B("lc-container",Ol);B("lc-divider",Dl);B("lc-draggable",Ll);B("lc-droparea",zl);B("lc-flex",Fl);B("lc-icon",Yl);B("carlos-command-bar",Gl);B("lc-card",Xl);B("lc-color-picker",Jl);B("lc-dropdown",sc);B("lc-empty-state",ic);B("lc-join",oc);B("lc-label",rc);B("lc-form",vc);B("lc-input",wc);B("lc-list-row",xc);B("lc-media-card",$c);B("lc-modal",kc);B("lc-number-input",_c);B("lc-popover",Sc);B("lc-progress-bar",Mc);B("lc-segmented",Tc);B("lc-sidebar-section",Cc);B("lc-slider",Ec);B("lc-split-pane",Ic);B("lc-switch",Pc);B("lc-tabs",Rc);B("lc-tag",jc);B("lc-select",Oc);B("lc-textarea",Dc);B("lc-tile",Lc);B("lc-toolbar",zc);B("lc-tooltip",Fc);B("lc-link",Vc);B("lc-button",qc);B("lc-editable",Bc);B("lc-tree",Uc);B("lc-tree-item",Hc);B("studio-captions-panel",Jc);B("studio-carousel-filmstrip",Zc);B("studio-design-swap-modal",ad);B("studio-filter-strip",cd);B("studio-filter-stack",dd);B("studio-font-picker",ud);B("studio-image-export-modal",pd);B("studio-insert-browser",Sd);B("studio-layer-panel",Id);B("studio-projects-view",Rd);B("studio-props-editor",Ud);B("studio-save-snippet-modal",Hd);B("studio-screen-recorder",Wd);B("studio-snippet-fill-modal",Kd);B("studio-template-fill-strip",Yd);B("studio-inspector",pu);B("studio-template-swap-modal",mu);B("studio-templates-view",bu);B("studio-tl-filmstrip",_u);B("studio-timeline-view",Du);B("studio-project-view",Wu);hc(e=>e==="lc-accordion"?import("./accordion-2O5RTPQ7.js").then(t=>B("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-2AZBYBKP.js").then(t=>B("lc-checkbox",t.default)):e==="lc-file-upload"?import("./file-upload-D7BRJKWJ.js").then(t=>B("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-JV7DL42M.js").then(t=>B("lc-week-hours",t.default)):Promise.resolve());var Yu=Symbol("light.jsonSchema"),eg=new Set(["string","number","integer","boolean","array","object","null"]),tg=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),sg=new Set([...tg,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),ze=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Bn=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),ng=(e,t)=>{switch(t){case"null":return e===null;case"object":return ze(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},Un=(e,t)=>e?`${e}.${t}`:t,ig=(e,t)=>`${e}[${t}]`,ye=(e,t,s)=>({code:t,message:e?`${e}: ${s}`:s}),Hn=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((o,r)=>Hn(o,t[r]));let s=e,n=t,i=Object.keys(s);return i.length!==Object.keys(n).length?!1:i.every(o=>Bn(n,o)&&Hn(s[o],n[o]))},Ku=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},og=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},rg=e=>{switch(e){case"string":return d.string();case"number":case"integer":return d.number();case"boolean":return d.boolean();case"array":return d.array();case"object":return d.object();default:return d.any()}},ws=(e,t)=>{if(!ze(e))return{problem:`schema must be an object at ${t}`};let s=e;for(let C of Object.keys(s))if(!sg.has(C))return{problem:`unsupported keyword ${C} at ${t}`};for(let C of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let L=s[C];if(L!==void 0&&!(typeof L=="number"&&Number.isFinite(L)))return{problem:`malformed ${C} at ${t}`}}if(typeof s.multipleOf=="number"&&s.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let C of["minLength","maxLength","minItems","maxItems"]){let L=s[C];if(L!==void 0&&!(typeof L=="number"&&Number.isInteger(L)&&L>=0))return{problem:`malformed ${C} at ${t}`}}let n=null;if(s.pattern!==void 0){if(typeof s.pattern!="string")return{problem:`malformed pattern at ${t}`};try{n=new RegExp(s.pattern)}catch(C){let L=C instanceof Error?C.message:String(C);return{problem:`pattern at ${t} does not compile: ${L}`}}}let i=null;if(s.type!==void 0){if(typeof s.type=="string")i=[s.type];else if(Array.isArray(s.type)){let C=s.type;if(!C.every(L=>typeof L=="string"))return{problem:`malformed type at ${t}`};i=C}else return{problem:`malformed type at ${t}`};if(i.length===0)return{problem:`malformed type at ${t}`};for(let C of i)if(!eg.has(C))return{problem:`unsupported type "${C}" at ${t}`}}let o=!1;if(s.nullable!==void 0){if(typeof s.nullable!="boolean")return{problem:`malformed nullable at ${t}`};o=s.nullable}let r=o||i!==null&&i.includes("null"),l=null,c;if(s.properties!==void 0){if(!ze(s.properties))return{problem:`malformed properties at ${t}`};l=[],c={};for(let[C,L]of Object.entries(s.properties)){let F=ws(L,`${t}.properties.${C}`);if("problem"in F)return F;l.push([C,F]),c[C]=F.descriptor}}let m=null;if(s.required!==void 0){if(!Array.isArray(s.required))return{problem:`malformed required at ${t}`};let C=s.required;if(!C.every(L=>typeof L=="string"))return{problem:`malformed required at ${t}`};m=C}let f=null;if(s.enum!==void 0){if(!Array.isArray(s.enum))return{problem:`malformed enum at ${t}`};f=s.enum}let y=Bn(s,"const"),g=s.const,x=null;if(s.items!==void 0){if(Array.isArray(s.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!ze(s.items))return{problem:`malformed items at ${t}`};let C=ws(s.items,`${t}.items`);if("problem"in C)return C;x=C}let M=null;if(s.additionalProperties!==void 0)if(typeof s.additionalProperties=="boolean")M=s.additionalProperties;else if(ze(s.additionalProperties)){let C=ws(s.additionalProperties,`${t}.additionalProperties`);if("problem"in C)return C;M=C}else return{problem:`malformed additionalProperties at ${t}`};let _=C=>{let L=s[C];if(L===void 0)return{nodes:null,problem:null};if(!Array.isArray(L))return{nodes:null,problem:`malformed ${C} at ${t}`};let F=L,Y=[];for(let J=0;J<F.length;J+=1){let ie=ws(F[J],`${t}.${C}[${J}]`);if("problem"in ie)return{nodes:null,problem:ie.problem};Y.push(ie)}return{nodes:Y,problem:null}},w=_("anyOf");if(w.problem)return{problem:w.problem};let u=_("oneOf");if(u.problem)return{problem:u.problem};let p=_("allOf");if(p.problem)return{problem:p.problem};let h=s.minimum,v=s.maximum,k=s.exclusiveMinimum,$=s.exclusiveMaximum,b=s.multipleOf,T=s.minLength,j=s.maxLength,S=s.minItems,I=s.maxItems,O=new Set(l?l.map(([C])=>C):[]),z=(C,L)=>{if(i!==null&&!i.some(F=>ng(C,F))&&!(o&&C===null))return ye(L,"type",`must be ${og(i)}`);if(y&&!Hn(C,g))return ye(L,"const",`must equal ${Ku(g)}`);if(f!==null&&!f.some(F=>Hn(C,F)))return ye(L,"enum",`must be one of ${Ku(f)}`);if(typeof C=="string"){let F=[...C].length;if(T!==void 0&&F<T)return ye(L,"minLength",`must be at least ${T} characters`);if(j!==void 0&&F>j)return ye(L,"maxLength",`must be at most ${j} characters`);if(n!==null&&!n.test(C))return ye(L,"pattern",`must match ${n}`)}if(typeof C=="number"&&Number.isFinite(C)){if(h!==void 0&&C<h)return ye(L,"minimum",`must be at least ${h}`);if(v!==void 0&&C>v)return ye(L,"maximum",`must be at most ${v}`);if(k!==void 0&&C<=k)return ye(L,"exclusiveMinimum",`must be greater than ${k}`);if($!==void 0&&C>=$)return ye(L,"exclusiveMaximum",`must be less than ${$}`);if(b!==void 0){let F=C/b;if(Math.abs(F-Math.round(F))>1e-9)return ye(L,"multipleOf",`must be a multiple of ${b}`)}}if(Array.isArray(C)){if(S!==void 0&&C.length<S)return ye(L,"minItems",`must have at least ${S} items`);if(I!==void 0&&C.length>I)return ye(L,"maxItems",`must have at most ${I} items`);if(x!==null)for(let F=0;F<C.length;F+=1){let Y=x.check(C[F],ig(L,F));if(Y)return Y}}if(ze(C)){if(m!==null){for(let F of m)if(!Bn(C,F))return ye(Un(L,F),"required","required")}if(l!==null){for(let[F,Y]of l)if(Bn(C,F)){let J=Y.check(C[F],Un(L,F));if(J)return J}}if(M!==null&&M!==!0){for(let F of Object.keys(C))if(!O.has(F)){if(M===!1)return{code:"additionalProperties",message:L?`${L}: extra key: ${F}`:`extra key: ${F}`};let Y=M.check(C[F],Un(L,F));if(Y)return Y}}}if(w.nodes!==null&&!w.nodes.some(Y=>Y.check(C,L)===null))return ye(L,"anyOf","must match at least one schema in anyOf");if(u.nodes!==null){let F=u.nodes.filter(Y=>Y.check(C,L)===null).length;if(F!==1)return ye(L,"oneOf",`must match exactly one schema in oneOf (matched ${F})`)}if(p.nodes!==null)for(let F of p.nodes){let Y=F.check(C,L);if(Y)return Y}return null},H={nullable:r,customValidator:C=>{let L=z(C,"");return L?[L.code,L.message]:[null,C]}},W=i===null?null:i.filter(C=>C!=="null"),U;if(W===null||W.length===0)U=d.any(H);else if(W.length===1){let C=W[0];switch(C){case"string":U=d.string(H);break;case"number":case"integer":U=d.number({...H,...h!==void 0?{min:h}:{},...v!==void 0?{max:v}:{},...C==="integer"?{integer:!0}:{}});break;case"boolean":U=d.boolean(H);break;case"array":U=d.array({...H,...x!==null?{itemType:x.descriptor}:{}});break;case"object":U=d.object({...H,...c!==void 0?{props:c}:{}});break;default:U=d.any(H)}}else U=d.union({...H,types:W.map(C=>rg(C))});return{descriptor:ag(U,s),check:z}},ag=(e,t)=>{let s=t;try{s=structuredClone(t)}catch{s=t}return Object.defineProperty(e,Yu,{value:s,enumerable:!0,configurable:!0}),e},Ho=e=>{let t=ws(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},Gu=(e,t)=>{let s=Ho(e);if("problem"in s)return{ok:!1,problem:s.problem};let n=s.type.validate(t);return n.valid?{ok:!0,value:n.value}:{ok:!1,problem:typeof n.details=="string"?n.details:n.error??"invalid"}},Wo=e=>ze(e)&&"$type"in e,Bt=e=>ze(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,lg=e=>{try{return structuredClone(e)}catch{return e}},cg=(e,t)=>{let s={...e};return typeof t.title=="string"&&(s.title=t.title),typeof t.description=="string"&&(s.description=t.description),s},dg=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,Ko=(e,t)=>{let s={},n=[];for(let[i,o]of Object.entries(e)){let r=Sr(o),l=Wn(r,Un(t,i));if(Bt(l))return{problem:l.problem};s[i]=l,r.required===!0&&n.push(i)}return{properties:s,required:n}},ug=(e,t)=>{if(Wo(e))return Wn(e,t);if(ze(e)){let s=Ko(e,t);return Bt(s)?s:{type:"object",properties:s.properties,...s.required.length>0?{required:s.required}:{}}}return{problem:`malformed itemType at ${t}`}},Wn=(e,t)=>{if(!Wo(e))return{problem:`descriptor must be an object at ${t}`};let s=e,n=s[Yu];if(n!==void 0)return lg(n);if(s.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(s.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(s.fieldType==="file"||s.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof s.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let i;switch(s.$type){case"any":i={};break;case"string":i={type:"string"},Array.isArray(s.enum)&&(i.enum=[...s.enum]);break;case"number":i={type:s.integer===!0?"integer":"number"},typeof s.min=="number"&&(i.minimum=s.min),typeof s.max=="number"&&(i.maximum=s.max);break;case"boolean":i={type:"boolean"};break;case"array":{if(i={type:"array"},s.itemType!==void 0){let r=ug(s.itemType,`${t}.items`);if(Bt(r))return r;i.items=r}typeof s.minItems=="number"&&(i.minItems=s.minItems),typeof s.maxItems=="number"&&(i.maxItems=s.maxItems);break}case"object":{if(i={type:"object"},s.props!==void 0){if(!ze(s.props))return{problem:`malformed props at ${t}`};let r=Ko(s.props,`${t}.properties`);if(Bt(r))return r;i.properties=r.properties,r.required.length>0&&(i.required=r.required)}break}case"union":{let r=Array.isArray(s.types)?s.types:[],l=[];for(let c=0;c<r.length;c+=1){let m=Wn(r[c],`${t}.anyOf[${c}]`);if(Bt(m))return m;l.push(m)}i={anyOf:l};break}default:return{problem:`unsupported type "${String(s.$type)}" at ${t}`}}let o=cg(i,s);return s.nullable===!0?dg(o):o},Xu=e=>{if(Wo(e))return Wn(e,"$");if(ze(e)){let t=Ko(e,"$.properties");return Bt(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var pg=/^[A-Za-z0-9_.-]{1,128}$/,mg=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),ep=globalThis,Ut=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Qu=e=>Ut(e)&&typeof e.$type=="string",tp=e=>Ut(e)&&typeof e.registerTool=="function",sp=e=>Ut(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,fg=()=>{let e=ep.document;if(!Ut(e))return null;let t=e.modelContext;return tp(t)?t:null},hg=()=>{let e=ep.window;if(!Ut(e))return null;let t=e.toolManager;return tp(t)?t:null},gg=()=>{let e=hg();if(e!==null)return{kind:"v2",registerTool:(s,n)=>e.registerTool(s,n)};let t=fg();return t!==null?{kind:"v1",registerTool:(s,n)=>t.registerTool(s,n)}:null};var Ju=(e,t,s)=>{let n=Xu(e);if(sp(n))throw new Error(`webmcp: tool "${t}" has ${s} JSON Schema cannot express: ${n.problem}`);return n},Zu=(e,t,s)=>{if(Ut(e)&&!Qu(e)){let n=Object.keys(e),i=Object.values(e);if(!(i.some(Qu)||i.length>0&&!n.some(r=>mg.has(r)))){let r=Ho(e);if(sp(r))throw new Error(`webmcp: tool "${t}" has ${s} schema that cannot be checked: ${r.problem}`);return Ju(r.type,t,s)}}return Ju(e,t,s)},bg=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},yg=e=>{if(typeof e.name!="string"||!pg.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=Zu(e.input,e.name,"an input"),s=e.output===void 0?void 0:Zu(e.output,e.name,"an output"),n=bg(e.annotations),i=async(l,c)=>{let m=Gu(t,l);if(!m.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${m.problem}`);return await e.execute(l,{signal:c?.signal??new AbortController().signal})},o={name:e.name,description:e.description,inputSchema:t,execute:i};e.title!==void 0&&(o.title=e.title),s!==void 0&&(o.outputSchema=s),n!==void 0&&(o.annotations=n);let r={description:e.description,inputSchema:t,outputSchema:s??{}};return e.title!==void 0&&(r.title=e.title),n!==void 0&&(r.annotations=n),{v1:o,v2:{name:e.name,naturalLanguageProperties:r,execute:i}}},np=(e,t={})=>{let s=gg();if(s===null)return()=>{};let n=e.map(r=>yg(r)),i=n.map(()=>new AbortController),o=()=>{for(let r of i)r.abort()};t.signal?.aborted?o():t.signal?.addEventListener("abort",o,{once:!0});for(let r=0;r<n.length;r+=1){let l=i[r],c=s.kind==="v2"?n[r].v2:n[r].v1;l.signal.aborted||s.registerTool(c,{signal:l.signal})}return o};var ip=Rr({name:"tools",connected(){this.$own(np(wl(V)))}});var op={"/":{name:"video-projects",title:"Video",view:"video-projects-page"},"/project/:slug":{name:"video-project",title:"Video",view:"video-project-page"},"/templates":{name:"video-templates",title:"Video",view:"video-templates-page"}};var vg=()=>{let e=document.getElementById("video-dialogs");return e===null&&(e=document.createElement("div"),e.id="video-dialogs",document.body.append(e)),e},rp=()=>{let e=ui.value,t=vg();if(e===null){t.replaceChildren();return}let s=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${s?"Confirm":"Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${s?"":'<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${s&&e.danger?"danger":"primary"}">${s?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let n=t.querySelector(".video-dialog-text");n!==null&&(n.textContent=e.text);let i=t.querySelector(".video-dialog-input");i!==null&&e.kind==="prompt"&&(i.value=e.value,i.placeholder=e.placeholder);let o=t.querySelector("lc-modal");o!==null&&(o.open=!0);let r=()=>{s?se.settle(!0):se.settle(i===null?e.value:i.value)},l=()=>se.settle(s?!1:null);t.querySelector(".video-dialog-cancel")?.addEventListener("click",l),t.querySelector(".video-dialog-confirm")?.addEventListener("click",r),t.querySelector("lc-modal")?.addEventListener("modal-close",l),i!==null&&i.addEventListener("keydown",c=>{c.key==="Enter"&&r()}),i?.focus()},ap=!1,lp=()=>{ap||(ap=!0,ui.subscribe(rp),rp())};lp();var Yo=class extends re{render(){let t=jr.value,s=t?.name==="video-project",n=t?.name==="video-templates";return a`
      <main class="video-app ${s?"editing":"browsing"}">
        <header class="video-bar">
          <button class="video-title" aria-label="Projects" @click=${()=>Ss("/")}>Video</button>
          <span class="video-spacer"></span>
          ${s?a`<button class="video-link" @click=${()=>this._pick()}>Pick media</button>`:""}
          <button class="video-link ${n?"on":""}" @click=${()=>Ss("/templates")}>Templates</button>
          <button class="video-link ${wg(t)?"on":""}" @click=${()=>Ss("/")}>Projects</button>
        </header>
        <section class="video-body"><app-container></app-container></section>
        <video-screen-recorder></video-screen-recorder>
      </main>
    `}async _pick(){let t=await El();if(t.length===0){se.message("No media picked.",{kind:"info"});return}for(let s of t)await R.insertItem({id:`asset:${s.uri}`,kind:"asset",label:s.name,icon:"image",category:s.kind,asset:{uri:s.uri,kind:s.kind,ext:s.ext}})}};function wg(e){return e?.name==="video-projects"}re.register("app-root",Yo);var Go=class extends re.props({slug:d.string({defaultValue:""})}){render(){return a`<div class="video-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`}};re.register("video-project-page",Go);var Xo=class extends re{render(){return a`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`}};re.register("video-projects-page",Xo);var xg=[{value:"none",label:"No sound"},{value:"mic",label:"Microphone"},{value:"system",label:"System"}],$g=e=>{let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Qo=class extends re{render(){if(!X.open.value)return a``;let t=X.state.value,s=t?.state==="recording",n=X.unavailable.value,i=X.error.value,o=X.busy.value,r=t?.seconds??0;return a`
      <lc-modal size="md" ?open=${!0}
        .closeOnBackdropClick=${!s}
        .closeOnEscape=${!s}
        @modal-close=${()=>{s||Wi()}}>
        <div slot="header" class="video-recorder-title">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Record screen
        </div>

        <div class="video-recorder-body">
          ${n!==""?a`<p class="video-recorder-note">${n}</p>`:a`
              <lc-segmented size="sm" .options=${xg} .value=${X.audio.value} ?disabled=${s||o}
                @change=${l=>{X.audio.value=l.detail.value}}></lc-segmented>
              <p class="video-recorder-elapsed">${s?`Recording \xB7 ${$g(r)}`:"Ready"}</p>
            `}
          ${i!==""?a`<p class="video-recorder-error">${i}</p>`:""}
        </div>

        <div slot="footer" class="video-recorder-actions">
          ${s?a`
              <lc-button class="video-recorder-stop" danger size="sm" ?disabled=${o}
                @click=${()=>Cl()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop
              </lc-button>
            `:a`
              <lc-button class="video-recorder-cancel" ghost size="sm" @click=${()=>Wi()}>Cancel</lc-button>
              <lc-button class="video-recorder-start" primary size="sm" ?disabled=${n!==""||o}
                @click=${()=>Tl()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start
              </lc-button>
            `}
        </div>
      </lc-modal>
    `}};re.register("video-screen-recorder",Qo);var Jo=class extends re{render(){return a`<div class="video-page"><studio-templates-view></studio-templates-view></div>`}};re.register("video-templates-page",Jo);var kg={app:Al,models:[],seeds:[],controllers:[{name:"studio-doc",controller:R},{name:"studio",controller:V},{name:"tools",controller:ip}],routes:op,views:["app-root","dialogs","project-page","projects-page","screen-recorder","templates-page"]},cp=kg;var _g=(e,t,s,n)=>import("./indexeddb-PI6QLI5X.js").then(async i=>{Lr("indexeddb")||Or("indexeddb",i.default);let o=Dr("indexeddb",{name:e,appStore:t,version:1,models:s,isDefaultAdapter:n});return await o.init(),o}),Kn=class extends Vr{name="indexeddb";open(t,s,n,i,o){return _g(n.length>0?n:o?t.name:t.name+":"+s,s,i,o)}};var Zo="MODEL:GET",er="MODEL:QUERY",tr="MODEL:COUNT",sr="MODEL:EXISTS",nr="MODEL:FACETS",ir="MODEL:ADD",or="MODEL:ADD_MANY",rr="MODEL:EDIT",ar="MODEL:REMOVE",lr="MODEL:REMOVE_MANY";var Sg="abcdefghijklmnopqrstuvwxyz0123456789",dp=()=>{let e="";for(let t=0;t<15;t++)e+=Sg[Math.floor(Math.random()*36)];return e},up=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},Mg=up,pp=dp,cr=(e={})=>{Mg=e.request??up,pp=e.makeId??dp};var dr=()=>pp();var _e=e=>{let t={};for(let[s,n]of e)t[s]=n;return t},Yn=(e,t)=>{let s=new Map;return Es(e,(n,i)=>{i.relationship&&s.set(n,i)}),s.size===0?t:_e(Object.entries(t).flatMap(([n,i])=>{let o=s.get(n);return o===void 0?[[n,i]]:o.belongs?i===void 0?[[n,i]]:[[n,o.relationship==="belongs_many"&&Array.isArray(i)?i.map(st):st(i)]]:[]}))},Tg=(e,t)=>{let s=[];return Es(e,(n,i)=>{if(t[n]!==void 0||i.defaultValue===void 0||i.relationship&&!i.belongs)return;let o=i.defaultValue;s.push([n,typeof o=="function"?o():o&&typeof o=="object"?structuredClone(o):o])}),s.length===0?t:_e([...Object.entries(t),...s])},mp=(e,t)=>{let s=new Set;return Es(e,(n,i)=>{i.immutable&&n!=="id"&&s.add(n)}),s.size===0?t:_e(Object.entries(t).filter(([n])=>!s.has(n)))},Cg=e=>(e?Cs(e,"id"):void 0)?.$type==="number",fp=(e,t,s=null)=>t.id!==void 0&&t.id!==null?t:s!==null?_e([...Object.entries(t),["id",s()]]):Cg(e)?t:_e([...Object.entries(t),["id",dr()]]),hp=(e,t,s)=>{let n=t in e?e[t]:void 0,i=Tg(n,Yn(n,s)),{valid:o,errors:r}=As(e,t,i,{operation:"add"});if(!o)throw new Is(t,r);return i},gp=(e,t,s,n,i)=>{let o=t in e?e[t]:void 0,r=Yn(o,_e([...Object.entries(s),...Object.entries(n),["id",i]])),{valid:l,errors:c}=As(e,t,r,{operation:"edit"});if(!l)throw new Is(t,c);return r};var bp=null;var Eg=e=>typeof e=="string"&&e.startsWith("data:"),Ig=e=>{let[t="",s=""]=e.split(","),n=t.match(/:(.*?);/)?.[1]||"application/octet-stream",i=atob(s),o=new Uint8Array(i.length);for(let r=0;r<i.length;r++)o[r]=i.charCodeAt(r);return new Blob([o],{type:n})},yp=async(e,t,s)=>{let n=Eg(t)?Ig(t):t;return n instanceof Blob?(await e.upload(n,s)).url:t},Ag=(e,t,s)=>new Promise((n,i)=>{let o=[...t],r=t.length;r===0&&n(o),t.forEach((l,c)=>{yp(e,l,s).then(m=>{o[c]=m,r-=1,r===0&&n(o)},i)})}),ur=async(e,t,s)=>{if(!bp||!e)return s;let n=bp,i=[];for(let o of Object.keys(e)){if(o.startsWith("$"))continue;let r=Cs(e,o).fieldType,l=s[o];r==="file"?i.push([o,await yp(n,l,{field:o,model:t})]):r==="files"&&Array.isArray(l)&&i.push([o,await Ag(n,l,{field:o,model:t})])}return _e([...Object.entries(s),...i])};async function pr(e,t,s,n,i){if(i.length===0)return n;let o=qe(t,s);if(!o)return tt.emit({type:"model_not_found",model:s}),n;let r=[];for(let l of i){let c=li(o,l);if(!c){tt.emit({type:"relationship_not_found",model:s,relationship:l});continue}if(!c.relationship){tt.emit({type:"not_a_relationship",model:s,field:l});continue}try{r.push([l,await Rg(e,t,s,n,l,c)])}catch(m){Ts.emit({type:"relationship_load_failed",model:s,relationship:l,error:m}),r.push([l,c.many?[]:null])}}return _e([...Object.entries(n),...r])}async function vp(e,t,s,n,i){if(!i||i.length===0||!n||n.length===0)return n;let o=qe(t,s);if(!o)return n;let r=[],l=[];for(let m of i){let f=li(o,m);f?.polymorphic&&f?.relationship==="belongs"?r.push(m):l.push(m)}let c=n.map(m=>_e(Object.entries(m)));if(l.length>0){let m=[];for(let f of c)m.push(pr(e,t,s,f,l));c=await Promise.all(m)}for(let m of r){let f=`${m}Type`,y=[];for(let x=0;x<c.length;x++)y.push(null);let g=new Map;for(let x=0;x<c.length;x++){let M=c[x],_=M[f],w=st(M[m]);if(!_||!w||!qe(t,_))continue;let u=g.get(_);u===void 0&&(u=new Map,g.set(_,u));let p=String(w),h=u.get(p);h===void 0?u.set(p,[x]):h.push(x)}await Promise.all([...g.entries()].map(async([x,M])=>{let _=await e.getAll(x,{where:{id:{in:[...M.keys()]}}});for(let w of _)for(let u of M.get(String(w.id))??[])y[u]=w})),c=c.map((x,M)=>{let _=[m,y[M]];return _e([...Object.entries(x),_])})}return c}async function Rg(e,t,s,n,i,o){let{relationship:r,targetModel:l,many:c,polymorphic:m}=o;if(r==="belongs"&&m){let g=st(n[i]);if(!g)return null;let x=`${i}Type`,M=n[x];return M?qe(t,M)?e.get(M,g):(tt.emit({type:"polymorphic_model_not_found",model:s,field:i,targetModel:M}),null):(tt.emit({type:"polymorphic_type_missing",model:s,field:i,typeField:x}),null)}let f=l;if(r==="belongs"){let g=st(n[i]);return g?e.get(f,g):null}if(r==="belongs_many"){let g=n[i];return!Array.isArray(g)||g.length===0?[]:e.getAll(f,{where:{id:{in:g.map(st)}}})}return r==="many"?e.getAll(f,{where:ci(s,n,o)}):r==="one"?(await e.getAll(f,{where:ci(s,n,o),limit:1}))[0]??null:(tt.emit({type:"unknown_relationship_type",relationship:o.relationship}),c?[]:null)}var Gn=e=>e===void 0?{}:e,Xn=e=>e,wp=e=>({[Zo]:async({model:t,id:s,opts:n})=>{let i=Gn(n);return await e().get(t,s??i.where??null,i)},[er]:async({model:t,opts:s})=>await e().query(t,Gn(s)),[tr]:async({model:t,opts:s})=>await e().count(t,Gn(s)),[sr]:async({model:t,where:s})=>await e().exists(t,s),[nr]:async({model:t,fields:s,opts:n})=>await e().facets(t,s,Gn(n)),[ir]:async({model:t,row:s,opts:n})=>await e().add(t,s,Xn(n)),[or]:async({model:t,rows:s,opts:n})=>await e().addMany(t,s,Xn(n)),[rr]:async({model:t,id:s,patch:n,opts:i})=>await e().edit(t,s,n,Xn(i)),[ar]:async({model:t,id:s,opts:n})=>await e().remove(t,s,Xn(n)),[lr]:async({model:t,where:s})=>await e().removeAll(t,s)}),mr=e=>{let t=wp(()=>e);return(s,n,i={})=>t[s]({model:n,...i})};var jg=e=>typeof e=="string"||typeof e=="number",xp=e=>Object.fromEntries(Object.entries(e)),fr=(e,t,s,n)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(s,n)},$p=(e,t)=>{let s=e instanceof Error?e:new Error(String(e));return Reflect.set(s,"index",t),s},kp=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),Qn=e=>e===void 0?{}:e,Jn=e=>e===void 0?{}:e,Og=(...e)=>_e(e.flatMap(t=>Object.entries(t)));function _p({models:e,databases:t={},defaultAdapter:s="indexeddb",changed:n=i=>Ms.emit(i)}){let i=n??(()=>{}),o=new Map,r=new Map,l=()=>{r.clear();for(let[h,v]of Object.entries(e)){if(h.startsWith("$"))continue;let k=v.$extension?`ext:${v.$extension}`:v.$store||s,$=qe(t,k);$||console.warn(`[store] no "${k}" database for model "${h}"; using "${s}"`),o.set(h,$?k:s)}},c=h=>{let v=o.get(h),k=v?qe(t,v):void 0;if(!k)throw new Error(`Model "${h}" is not mapped to any database. Registered models: ${[...o.keys()].join(", ")}`);return k},m=h=>{let v=y(h)?.$shadow;return v?qe(t,v)??null:null},f=h=>{let v=r.get(h);if(v)return v;let k=y(h),$=c(h);for(let b of zr(k))$=b($,{model:h,schema:k,store:p,shadow:m(h),changed:i});return r.set(h,$),$},y=h=>qe(e,h),g=(h,v)=>y(h)?.$hooks?.[v],x=(h,v,k)=>{i({model:h,action:v,row:k})},M=(h,v,k={})=>({model:h,store:p,operation:v,...k}),_=async(h,v,k,$)=>{let b=g(h,v);if(!b)return k;let T=await fr(v,b,k,$);return T??k},w=async(h,v,k,$)=>{let b=g(h,v);b&&await fr(v,b,k,$)},u=async(h,v,k)=>{let $=y(h),b=await _(h,"beforeAdd",xp(v),M(h,"add",{importing:!!k.importing})),T=f(h),j=T.nextId,S=fp($,b,typeof j=="function"?()=>j.call(T,h,b):null);return ur($,h,hp(e,h,S))},p={models:e,databases:t,defaultAdapter:s,adapterFor:f,baseAdapterFor:c,shadowFor:m,addDatabase(h,v){t[h]=v,l()},addModels(h){for(let v of Object.keys(h))v in e||(e[v]=h[v]);l()},supportsOperator(h,v){let k=f(h),$=k.supportsOperator;return typeof $=="function"?$.call(k,v):!1},async get(h,v,k){let $=k===void 0?{}:k,b=f(h),T=null,j=$.locale?{locale:$.locale}:{};if(jg(v))T=await b.get(h,v,j);else if(v&&typeof v=="object"){let I={where:v,order:$.order,limit:1,total:!1};$.locale&&(I.locale=$.locale);let{rows:O}=await b.query(h,I),z=O[0]??null;T=z;let q=y(h)?.$heavy??[];z&&q.some(H=>!(H in z))&&(T=await b.get(h,z.id,j)??z)}if(!T)return null;let S=$.includes??[];return S.length&&(T=await pr(p,e,h,T,S)),$.fields?.length?Nr([T],[...$.fields,...S])[0]:T},async query(h,v){let k=Qn(v);Fr(k);let{includes:$}=k,b=kp(k,"includes"),{rows:T,total:j}=await f(h).query(h,b);return{rows:$?.length?await vp(p,e,h,T,$):T,total:j}},async getAll(h,v){let k=xp(Qn(v));return k.total=!1,(await p.query(h,k)).rows},async count(h,v){let k=Qn(v);return k.locale===void 0?f(h).count(h,k.where):f(h).count(h,k.where,{locale:k.locale})},async exists(h,v){let k=f(h),$=k.exists;return typeof $=="function"?$.call(k,h,v):await k.count(h,v)>0},async facets(h,v,k){let $=f(h),b=$.facets;return typeof b=="function"?b.call($,h,v,Qn(k)):{}},async add(h,v,k){let $=Jn(k),b=await u(h,v,$),T=await f(h).insert(h,b,$);return x(h,"add",T),await w(h,"afterAdd",T,M(h,"add",{importing:!!$.importing})),T},async addMany(h,v,k){let $=Jn(k),b=f(h),T=[];for(let[O,z]of v.entries())try{T.push(await u(h,z,$))}catch(q){throw $p(q,O)}let j=[],S=b.insertMany;if(typeof S=="function")j=await S.call(b,h,T,$);else for(let[O,z]of T.entries())try{j.push(await b.insert(h,z,$))}catch(q){throw $p(q,O)}let I=M(h,"add",{importing:!!$.importing});for(let O of j)x(h,"add",O);for(let O of j)await w(h,"afterAdd",O,I);return j},async edit(h,v,k,$){let b=Jn($),T=y(h),j=f(h),S=M(h,"edit",{id:v}),I=await _(h,"beforeEdit",Og(Yn(T,mp(T,k)),{id:v}),S),O=await j.get(h,v);if(!O)throw new Error(`Record ${v} not found in model "${h}"`);let z=await ur(T,h,gp(e,h,O,I,v)),q=kp(I,"id"),H;b.importing!==void 0?H=b.direct!==void 0?{importing:b.importing,direct:b.direct,patch:q}:{importing:b.importing,patch:q}:H=b.direct!==void 0?{direct:b.direct,patch:q}:{patch:q};let W=await j.update(h,z,H);return x(h,"edit",W),await w(h,"afterEdit",W,S),W},async remove(h,v,k){let $=Jn(k),b=f(h),T=M(h,"remove",{id:v}),j=g(h,"beforeRemove"),S=j||g(h,"afterRemove")?await b.get(h,v):null;return j&&await fr("beforeRemove",j,S,T)===!1?!1:(await b.delete(h,v,$),x(h,"remove",S??{id:v}),await w(h,"afterRemove",S,T),!0)},async removeAll(h,v){let k=await p.getAll(h,{where:v,fields:["id"]}),$=0;for(let b of k)await p.remove(h,b.id)&&($+=1);return $},async truncate(h){let v=f(h),k=v.truncate;typeof k=="function"&&await k.call(v,h)},async runAfterAdd(h,v){await w(h,"afterAdd",v,M(h,"add"))},async exportData(){let h={};for(let v of o.keys())h[v]=(await c(v).query(v,{})).rows;return h},async importData(h){for(let[v,k]of Object.entries(h)){if(!o.has(v)){console.warn(`[store] import skips "${v}": no such model`);continue}Array.isArray(k)&&k.length&&await p.addMany(v,k,{importing:!0})}},async close(){for(let h of Object.values(t))await h.close()}};return l(),p}var Sp=async(e,t,s=!1)=>{let n=qr(e),i={};for(let r of Br(e,t,s))i[r.store]=await r.type.open(e.app,r.store,r.at,n,r.store==="main");let o=_p({models:n,databases:i,defaultAdapter:"main"});return cr({request:mr(o)}),o};var Zn=class{open(t,s,n){return Sp(t,s,n)}};var Mp=(e,t)=>{let s=[],n=0,i=0;for(let o=0;o<e.length;o++){let r=e[o];r==="["||r==="("?n++:r==="]"||r===")"?n--:r===t&&n===0&&(s.push(e.slice(i,o)),i=o+1)}return s.push(e.slice(i)),s},hr=e=>{if(typeof e!="string"||!e)return null;let t=Mp(e,":"),s=[];for(let f of t){let y=s[s.length-1];y!==void 0&&y.includes("[")&&!Dg(y)?s[s.length-1]=`${y}:${f}`:s.push(f)}let n=s.pop(),i=s;if(n===void 0||n==="")return null;let o=!1;n.startsWith("!")?(o=!0,n=n.slice(1)):n.endsWith("!")&&(o=!0,n=n.slice(0,-1));let r=!1;n.startsWith("-")&&n.length>1&&!n.startsWith("-[")&&(r=!0,n=n.slice(1));let l=n,c=null,m=Mp(n,"/");if(m.length>1){let f=m[m.length-1];(/^\d+(?:\.\d+)?$/.test(f)||/^\[.*\]$/.test(f))&&(c=f.startsWith("[")?f.slice(1,-1):f,l=m.slice(0,-1).join("/"))}return{raw:e,variants:i,important:o,negative:r,base:n,stem:l,modifier:c}},Dg=e=>{let t=0;for(let s of e)s==="["?t++:s==="]"&&t--;return t<=0},Ht=e=>{let t="",s=0;for(let n=0;n<e.length;n++){let i=e[n];e.slice(n,n+4).toLowerCase()==="url("&&s++,s>0&&i===")"&&s--,i==="\\"&&e[n+1]==="_"?(t+="_",n++):i==="_"&&s===0?t+=" ":t+=i}return Lg(t)},Lg=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,Q=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let s=/^([a-z-]+):(.+)$/.exec(t);return s&&!s[1].startsWith("--")&&zg.has(s[1])?{type:s[1],value:Ht(s[2])}:{type:null,value:Ht(t)}},zg=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var Ep=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,Fg=new Set(["transparent","currentColor","inherit"]),Ng=e=>Ep.test(e)||Fg.has(e),Vg=e=>Ep.test(e),Wt=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",qg=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Bg=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let s=Number(t[1])/Number(t[2])*100;return`${Number(s.toFixed(6))}%`};function Je(e,t={},s={}){let{keywords:n={},fractions:i=!0,arbitraryTypes:o=["length","size","percentage"]}=s;if(n[e]!==void 0)return n[e];if(t[e]!==void 0)return t[e];let r=qg(e);if(r!==null)return r;if(i){let c=Bg(e);if(c!==null)return c}let l=Q(e);return l&&(l.type===null||o.includes(l.type))?l.type===null&&Vg(l.value)&&!l.value.startsWith("var(")?null:l.value:null}var xs=(e,t,s)=>{let n=t===void 0?{}:t;if(n[e]!==void 0)return n[e];let i=Q(e);return i?s!==null?s(i.value,i.type):i.value:null},Tp=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},Cp=(e,t)=>{if(e[t]!==void 0)return Tp(e[t]);let s=t.split("-");for(let n=s.length-1;n>0;n--){let i=s.slice(0,n).join("-"),o=s.slice(n).join("-"),r=e[i];if(r&&typeof r=="object"&&r[o]!==void 0)return Tp(r[o])}return null},gr=(e,t)=>{if(t==null)return e;let s=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${s}, transparent)`},ei=(e,t,s,n={})=>{let i=Cp(n,e),o=i!==null?i:Cp(s,e);if(o!==null)return gr(o,t);let r=Q(e);return r&&(r.type==="color"||r.type===null&&Ng(r.value))?gr(r.value,t):null},Kt=(e,t={})=>{let s=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let i=Number(e);if(i<=s*2)return String(i/100)}let n=Q(e);return n&&(n.type===null||n.type==="number"||n.type==="percentage")?n.value:null};function Re(e,t={}){let s=t.keywords===void 0?{}:t.keywords;if(s[e]!==void 0)return s[e];if(/^\d+$/.test(e))return e;let n=Q(e);return n&&(n.type===null||n.type==="number")?n.value:null}var Ke=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Ug={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},Hg=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),ti=e=>Array.isArray(e)?e.join(","):e,vt=(e,t)=>{let s=ti(t);return e.map(n=>`${n}:${s}`)},wt=" > :not([hidden]) ~ :not([hidden])",Wg={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},Kg={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},br=class{constructor(t,s){this.prefix=t,this.fn=s,this.order=0}},E=(e,t)=>new br(e,t),Ip=e=>{let t=(u,p)=>h=>{if(h.negative&&!p.negative)return null;let v=Je(h.restBase,e.spacing,p);return v===null?null:vt(u,h.negative?Ke(v):v)},s=(u,p)=>h=>{if(h.negative)return null;let v=ei(h.restStem,h.modifier,e.colors,p);return v===null?null:vt(u,v)},n=(u,p,h,v)=>k=>{if(k.negative&&!h.negative)return null;let $=k.restBase===""?"DEFAULT":k.restBase,b=xs($,p,v);return b===null?null:k.negative?typeof b=="string"?vt(u,Ke(b)):null:vt(u,b)},i=(u,p,h)=>[E(u,t([p],h)),E(`${u}x`,t([`${p}-left`,`${p}-right`],h)),E(`${u}y`,t([`${p}-top`,`${p}-bottom`],h)),E(`${u}t`,t([`${p}-top`],h)),E(`${u}r`,t([`${p}-right`],h)),E(`${u}b`,t([`${p}-bottom`],h)),E(`${u}l`,t([`${p}-left`],h))],o=u=>p=>{if(p.negative)return null;if(p.restBase==="")return vt(u,"1px");if(/^\d+(?:\.\d+)?$/.test(p.restBase))return vt(u,`${p.restBase}px`);let h=Q(p.restBase);return h&&(h.type==="length"||h.type==="line-width"||h.type===null&&Wt(h.value))?vt(u,h.value):null},r=(u,p,h)=>v=>{if(v.negative)return null;let k=h?Kt(v.restBase):Re(v.restBase);return k===null?null:[`${u}:${p}(${k})`]},l=(u,p)=>h=>{let v=null;if(/^\d+(?:\.\d+)?$/.test(h.restBase))v=`${h.restBase}deg`;else{let k=Q(h.restBase);k&&(k.type===null||k.type==="angle")&&(v=k.value)}return v===null?null:(h.negative&&(v=Ke(v)),p?[`${u}:${p}(${v})`]:[`${u}:${v}`])},c=u=>{let p=e.fontSize[u.restStem];if(p!==void 0){let v=Array.isArray(p)?p[0]:p,k=Array.isArray(p)?p[1]??null:null,b=(u.modifier!==null?Je(u.modifier,e.spacing):null)??k;return b?[`font-size:${v}`,`line-height:${b}`]:[`font-size:${v}`]}let h=Q(u.restBase);return h&&(h.type==="length"||h.type==="absolute-size"||h.type==="relative-size"||h.type===null&&Wt(h.value))?[`font-size:${h.value}`]:null},m=u=>p=>{if(p.negative)return null;let h=ei(p.restStem,p.modifier,e.colors);return h===null?null:u==="from"?[`--tw-gradient-from:${h}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:u==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${h}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${h}`]},f=[E("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),E("z",u=>{let p=Re(u.restBase,{keywords:{auto:"auto",...e.zIndex}});return p===null?null:[`z-index:${u.negative?Ke(p):p}`]}),E("order",u=>{let p=Re(u.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return p===null?null:[`order:${u.negative?Ke(p):p}`]}),E("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),E("flex",u=>{let p=Q(u.restBase);return p?[`flex:${p.value}`]:null}),E("grow",u=>{let p=Re(u.restBase);return p===null?null:[`flex-grow:${p}`]}),E("shrink",u=>{let p=Re(u.restBase);return p===null?null:[`flex-shrink:${p}`]}),E("grid-cols",u=>{if(u.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-columns:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-columns:${p.value}`]:null}),E("grid-rows",u=>{if(u.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(u.restBase))return[`grid-template-rows:repeat(${u.restBase}, minmax(0, 1fr))`];let p=Q(u.restBase);return p?[`grid-template-rows:${p.value}`]:null}),E("col-span",u=>u.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-column:span ${u.restBase} / span ${u.restBase}`]:null),E("col-start",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-start:${p}`]}),E("col-end",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-column-end:${p}`]}),E("col",u=>{if(u.restBase==="auto")return["grid-column:auto"];let p=Q(u.restBase);return p?[`grid-column:${p.value}`]:null}),E("row-span",u=>u.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(u.restBase)?[`grid-row:span ${u.restBase} / span ${u.restBase}`]:null),E("row-start",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-start:${p}`]}),E("row-end",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`grid-row-end:${p}`]}),E("row",u=>{if(u.restBase==="auto")return["grid-row:auto"];let p=Q(u.restBase);return p?[`grid-row:${p.value}`]:null}),E("gap",t(["gap"],{})),E("gap-x",t(["column-gap"],{})),E("gap-y",t(["row-gap"],{})),E("space-x",u=>{let p=Je(u.restBase,e.spacing);return p===null?null:{decls:[`margin-left:${u.negative?Ke(p):p}`],childSelector:wt,keyframes:null}}),E("space-y",u=>{let p=Je(u.restBase,e.spacing);return p===null?null:{decls:[`margin-top:${u.negative?Ke(p):p}`],childSelector:wt,keyframes:null}}),E("divide-x",u=>u.restBase===""?{decls:["border-left-width:1px"],childSelector:wt,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-left-width:${u.restBase}px`],childSelector:wt,keyframes:null}:null),E("divide-y",u=>u.restBase===""?{decls:["border-top-width:1px"],childSelector:wt,keyframes:null}:/^\d+$/.test(u.restBase)?{decls:[`border-top-width:${u.restBase}px`],childSelector:wt,keyframes:null}:null),E("divide",u=>{let p=ei(u.restStem,u.modifier,e.colors,e.borderColor);return p===null?null:{decls:[`border-color:${p}`],childSelector:wt,keyframes:null}}),E("columns",u=>{let p=Re(u.restBase,{keywords:{auto:"auto"}});return p===null?null:[`columns:${p}`]})],y=[];for(let u of f)y.push(u);for(let u of i("p","padding",{}))y.push(u);for(let u of i("m","margin",{negative:!0,keywords:{auto:"auto"}}))y.push(u);let g=[E("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),E("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),E("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("max-w",u=>{if(u.negative)return null;let p=/^screen-(.+)$/.exec(u.restBase);if(p&&e.screens[p[1]])return[`max-width:${e.screens[p[1]]}`];let h=e.maxWidth[u.restBase];if(h!==void 0)return[`max-width:${h}`];let v=Je(u.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return v===null?null:[`max-width:${v}`]}),E("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),E("text",c),E("text",s(["color"],e.textColor)),E("font",n(["font-weight"],e.fontWeight,{},(u,p)=>p==="number"||p===null&&/^\d+$/.test(u)?u:null)),E("font",n(["font-family"],e.fontFamily,{},(u,p)=>p==="family-name"||p==="generic-name"||p===null?u:null)),E("leading",u=>{let p=e.lineHeight[u.restBase];if(p!==void 0)return[`line-height:${p}`];let h=Je(u.restBase,e.spacing,{fractions:!1});return h===null?null:[`line-height:${h}`]}),E("tracking",n(["letter-spacing"],e.letterSpacing,{negative:!0},null)),E("line-clamp",u=>{let p=Re(u.restBase);return p===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${p}`]}),E("indent",t(["text-indent"],{negative:!0})),E("decoration",s(["text-decoration-color"],{})),E("decoration",u=>{if(u.restBase==="auto")return["text-decoration-thickness:auto"];if(u.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(u.restBase))return[`text-decoration-thickness:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Wt(p.value))?[`text-decoration-thickness:${p.value}`]:null}),E("underline-offset",u=>{if(/^\d+$/.test(u.restBase))return[`text-underline-offset:${u.restBase}px`];let p=Q(u.restBase);return p?[`text-underline-offset:${p.value}`]:null}),E("bg",s(["background-color"],e.backgroundColor)),E("bg",u=>{let p=Q(u.restBase);return p?p.type==="url"||p.type==="image"||/^url\(/.test(p.value)?[`background-image:${p.value}`]:p.type==="length"||p.type==="size"?[`background-size:${p.value}`]:p.type==="position"?[`background-position:${p.value}`]:null:null}),E("from",m("from")),E("via",m("via")),E("to",m("to")),E("border",o(["border-width"])),E("border",s(["border-color"],e.borderColor)),E("border-x",o(["border-left-width","border-right-width"])),E("border-x",s(["border-left-color","border-right-color"],e.borderColor)),E("border-y",o(["border-top-width","border-bottom-width"])),E("border-y",s(["border-top-color","border-bottom-color"],e.borderColor)),E("border-t",o(["border-top-width"])),E("border-t",s(["border-top-color"],e.borderColor)),E("border-r",o(["border-right-width"])),E("border-r",s(["border-right-color"],e.borderColor)),E("border-b",o(["border-bottom-width"])),E("border-b",s(["border-bottom-color"],e.borderColor)),E("border-l",o(["border-left-width"])),E("border-l",s(["border-left-color"],e.borderColor)),E("border-spacing",t(["border-spacing"],{})),E("rounded",n(["border-radius"],e.borderRadius,{},null)),E("rounded-t",n(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),E("rounded-r",n(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-b",n(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-l",n(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),E("rounded-tl",n(["border-top-left-radius"],e.borderRadius,{},null)),E("rounded-tr",n(["border-top-right-radius"],e.borderRadius,{},null)),E("rounded-br",n(["border-bottom-right-radius"],e.borderRadius,{},null)),E("rounded-bl",n(["border-bottom-left-radius"],e.borderRadius,{},null)),E("outline",u=>{if(/^\d+$/.test(u.restBase))return[`outline-width:${u.restBase}px`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type===null&&Wt(p.value))?[`outline-width:${p.value}`]:null}),E("outline",s(["outline-color"],{})),E("outline-offset",u=>{let p=null;if(/^\d+$/.test(u.restBase))p=`${u.restBase}px`;else{let h=Q(u.restBase);h&&(p=h.value)}return p===null?null:[`outline-offset:${u.negative?Ke(p):p}`]}),E("shadow",n(["box-shadow"],e.boxShadow,{},(u,p)=>p===null||p==="shadow"?u:null)),E("ring",u=>{let p=null;return u.restBase===""?p="3px":/^\d+$/.test(u.restBase)&&(p=`${u.restBase}px`),p===null?null:[`box-shadow:0 0 0 ${p} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),E("ring",s(["--tw-ring-color"],{})),E("opacity",u=>{let p=Kt(u.restBase);return p===null?null:[`opacity:${p}`]}),E("blur",u=>{let p=xs(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`filter:blur(${ti(p)})`]}),E("brightness",r("filter","brightness",!0)),E("contrast",r("filter","contrast",!0)),E("saturate",r("filter","saturate",!0)),E("hue-rotate",l("filter","hue-rotate")),E("drop-shadow",u=>{let p=xs(u.restBase===""?"DEFAULT":u.restBase,e.dropShadow,null);return p===null?null:[`filter:drop-shadow(${ti(p)})`]}),E("backdrop-blur",u=>{let p=xs(u.restBase===""?"DEFAULT":u.restBase,e.blur,null);return p===null?null:[`backdrop-filter:blur(${ti(p)})`]}),E("backdrop-brightness",r("backdrop-filter","brightness",!0)),E("backdrop-contrast",r("backdrop-filter","contrast",!0)),E("backdrop-saturate",r("backdrop-filter","saturate",!0)),E("backdrop-opacity",r("backdrop-filter","opacity",!0)),E("transition",u=>{let p=Kg[u.restBase===""?"DEFAULT":u.restBase];if(p===void 0){let h=Q(u.restBase);return h?[`transition-property:${h.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${p}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),E("duration",u=>{if(/^\d+$/.test(u.restBase))return[`transition-duration:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-duration:${p.value}`]:null}),E("delay",u=>{if(/^\d+$/.test(u.restBase))return[`transition-delay:${u.restBase}ms`];let p=Q(u.restBase);return p?[`transition-delay:${p.value}`]:null}),E("ease",n(["transition-timing-function"],e.transitionTimingFunction,{},null)),E("animate",u=>{if(u.restBase==="none")return["animation:none"];let p=Wg[u.restBase];if(p)return{decls:[`animation:${p[0]}`],childSelector:null,keyframes:p[1]};let h=Q(u.restBase);return h?[`animation:${h.value}`]:null}),E("translate-x",u=>{let p=Je(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-x:${u.negative?Ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("translate-y",u=>{let p=Je(u.restBase,e.spacing,{keywords:{full:"100%"}});return p===null?null:[`--tw-translate-y:${u.negative?Ke(p):p}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),E("rotate",l("rotate",null)),E("scale",u=>{let p=Kt(u.restBase);return p===null?null:[`scale:${p}`]}),E("scale-x",u=>{let p=Kt(u.restBase);return p===null?null:[`scale:${p} 1`]}),E("scale-y",u=>{let p=Kt(u.restBase);return p===null?null:[`scale:1 ${p}`]}),E("skew-x",l("transform","skewX")),E("skew-y",l("transform","skewY")),E("cursor",u=>{if(Hg.has(u.restBase))return[`cursor:${u.restBase}`];let p=Q(u.restBase);return p?[`cursor:${p.value}`]:null}),E("will-change",u=>{let p=Q(u.restBase);return p?[`will-change:${p.value}`]:null}),E("caret",s(["caret-color"],{})),E("accent",s(["accent-color"],{})),E("placeholder",s(["color"],{})),E("fill",s(["fill"],{})),E("stroke",s(["stroke"],{})),E("stroke",u=>{if(/^\d+$/.test(u.restBase))return[`stroke-width:${u.restBase}`];let p=Q(u.restBase);return p&&(p.type==="length"||p.type==="number"||p.type===null&&Wt(p.value))?[`stroke-width:${p.value}`]:null}),E("aspect",u=>{let p=Q(u.restBase);return p?[`aspect-ratio:${p.value}`]:null}),E("object",u=>{let p=Q(u.restBase);return p?[`object-position:${p.value}`]:null}),E("content",u=>{let p=Q(u.restBase);return p?[`content:${p.value}`]:null}),E("align",u=>{let p=Q(u.restBase);return p?[`vertical-align:${p.value}`]:null}),E("list",u=>{let p=Q(u.restBase);return p?[`list-style-type:${p.value}`]:null})];for(let u of g)y.push(u);let x=new Map,M=0;for(let[u,p]of Object.entries(Ug))x.set(u,{decls:p.split(";"),childSelector:null,keyframes:null,order:M++});for(let u of y)u.order=M++;let _=u=>{let p=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(u);return p?{decls:[`${p[1]}:${p[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:M}:null};return{match:u=>{if(!u.negative&&!u.modifier){let p=x.get(u.base);if(p)return p}for(let p of y){let h=null;if(u.base===p.prefix?h="":u.base.startsWith(`${p.prefix}-`)&&(h=u.base.slice(p.prefix.length+1)),h===null)continue;let v=u.stem===p.prefix?"":u.stem.startsWith(`${p.prefix}-`)?u.stem.slice(p.prefix.length+1):h,k=p.fn({raw:u.raw,variants:u.variants,important:u.important,negative:u.negative,base:u.base,stem:u.stem,modifier:u.modifier,restBase:h,restStem:v});if(k!==null)return Array.isArray(k)?{decls:k,childSelector:null,keyframes:null,order:p.order}:{decls:k.decls,childSelector:k.childSelector,keyframes:k.keyframes,order:p.order}}return u.base.startsWith("[")?_(u.base):null}}};var yr=e=>{let t="";for(let s=0;s<e.length;s++){let n=e[s];s===0&&/\d/.test(n)?t+=`\\3${n} `:/[a-zA-Z0-9_-]/.test(n)?t+=n:t+=`\\${n}`}return t},si={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},Ap={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},Pp={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},Rp=e=>{let t=s=>parseInt(e[s]??"",10)||0;return(s,n)=>{let i=[],o="",r=[],l=0;for(let f of s){if(si[f]!==void 0){o+=si[f];continue}if(Ap[f]!==void 0){o+=Ap[f];continue}if(e[f]!==void 0){r.push(`(min-width: ${e[f]})`),l=Math.max(l,t(f));continue}if(f.startsWith("max-")&&e[f.slice(4)]!==void 0){let y=f.slice(4);r.push(`(max-width: ${parseInt(e[y]??"",10)-.02}px)`),l=Math.max(l,1e5+(1e5-t(y)));continue}if(Pp[f]!==void 0){let[y,g]=Pp[f];r.push(y),l=Math.max(l,g);continue}if(f==="dark"){i.push(":root.dark");continue}if(f==="ltr"||f==="rtl"){i.push(`[dir="${f}"]`);continue}if(f.startsWith("group-")){let y=si[f.slice(6)];if(y===void 0)return null;i.push(`.group${y}`);continue}if(f.startsWith("peer-")){let y=si[f.slice(5)];if(y===void 0)return null;i.push(`.peer${y} ~`);continue}if(f.startsWith("aria-")){let y=f.slice(5);y.startsWith("[")&&y.endsWith("]")?o+=`[aria-${Ht(y.slice(1,-1))}]`:o+=`[aria-${y}="true"]`;continue}if(f.startsWith("data-")){let y=f.slice(5);y.startsWith("[")&&y.endsWith("]")?o+=`[data-${Ht(y.slice(1,-1))}]`:o+=`[data-${y}]`;continue}if(f.startsWith("[")&&f.endsWith("]")){let y=Ht(f.slice(1,-1));if(!y.includes("&"))return null;let g=`.${yr(n)}${o}`,x=y.replaceAll("&",g);return{selector:i.length?`${i.join(" ")} ${x}`:x,medias:r,weight:l}}return null}let c=`.${yr(n)}${o}`;return{selector:i.length?`${i.join(" ")} ${c}`:c,medias:r,weight:l}}};var ni=e=>{let t=new Map,s=new Set;for(let o of e){o.keyframes&&s.add(o.keyframes);let r=o.medias.join(" and "),l=t.get(r);l||t.set(r,l={weight:o.weight,rules:[]}),l.weight=Math.max(l.weight,o.weight),l.rules.push(o)}let n=Array.from(t.entries()).sort((o,r)=>o[0]===""?-1:r[0]===""?1:o[1].weight-r[1].weight||(o[0]<r[0]?-1:1)),i=[...Array.from(s).sort()];for(let[o,r]of n){r.rules.sort((c,m)=>c.order-m.order||(c.cls<m.cls?-1:c.cls>m.cls?1:0));let l=r.rules.map(c=>{let m=c.important?c.decls.map(f=>`${f} !important`).join(";"):c.decls.join(";");return`${c.selector}{${m}}`});o===""?i.push(...l):i.push(`@media ${o}{${l.join("")}}`)}return i.join(`
`)};var Yg=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,ii=e=>typeof e=="string"&&Yg.test(e.trim()),vr=(e={})=>{let t={};for(let[s,n]of Object.entries(e?.color??{}))ii(n)&&(t[s]=`var(--color-${s})`);for(let[s,n]of Object.entries(e?.text??{}))s==="color"||t[s]||!ii(n)||(t[s]=`var(--text-${s})`);return t},Gg=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"&&/^[\d.]+(?:rem|px|em)$/.test(n.trim())&&(t[s]=`var(--text-${s})`);return t},Ze=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),jp={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:Ze("surface"),accent:Ze("accent"),inverse:Ze("inverse"),primary:Ze("primary"),secondary:Ze("secondary"),success:Ze("success"),danger:Ze("danger"),warning:Ze("warning"),info:Ze("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Xg={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},Fe={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Xg,...jp},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},$s=(e,t,s=()=>!0)=>{let n={};for(let[i,o]of Object.entries(e??{}))typeof o=="string"&&s(i,o)&&(n[i]=`var(--${t}-${i})`);return n},Qg=e=>{let t={};for(let[s,n]of Object.entries(e))typeof n=="string"&&!s.startsWith("on-")&&!e[`on-${s}`]&&(t[`on-${s}`]=`var(--color-on-${s})`);return t},Jg=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"?t[s]=n:typeof n=="number"&&(t[s]=String(n));return t},ks=(e={},t={})=>{let s=t.palette===void 0?null:t.palette,n=vr(e),i=vr({color:e?.color}),o=s!==null?{...s,...Fe.colors}:{...Fe.colors};for(let[r,l]of Object.entries({...n,...Qg(i)})){let c=o[r];o[r]=c&&typeof c=="object"?{...c,DEFAULT:l}:l}return{...Fe,screens:{...Fe.screens,...Jg(e?.screens)},colors:o,spacing:{...Fe.spacing,...$s(e?.spacing,"spacing")},borderRadius:{...Fe.borderRadius,...$s(e?.radius,"radius")},boxShadow:{...Fe.boxShadow,...$s(e?.shadow,"shadow")},lineHeight:{...Fe.lineHeight,...$s(e?.leading,"leading")},fontSize:{...Fe.fontSize,...Gg(e?.text)},fontFamily:{...Fe.fontFamily,...$s(e?.font,"font",(r,l)=>r!=="google"&&r!=="size"&&!/^\d/.test(l)&&!ii(l))}}};var wr=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var Op=(e={})=>{let t=e.theme===void 0?ks():e.theme,s=e.safelist===void 0?[]:e.safelist,n=Ip(t),i=Rp(t.screens),o=new Map,r=m=>{if(o.has(m))return o.get(m)??null;let f=l(m);return o.set(m,f),f},l=m=>{let f=hr(m);if(!f)return null;let y=n.match(f);if(!y)return null;let g=i(f.variants,m);return g?{cls:m,selector:y.childSelector!==null?g.selector+y.childSelector:g.selector,medias:g.medias,weight:g.weight,decls:y.decls,order:y.order,important:f.important,keyframes:y.keyframes===null?void 0:y.keyframes}:null};return{compile:r,generate:(m=[])=>{let f=[],y=[],g=[],x=new Set;for(let M of[...s,...m]){if(x.has(M))continue;x.add(M);let _=r(M);_?(f.push(M),g.push(_)):y.push(M)}return{css:ni(g),matched:f,unknown:y}},stringify:ni,theme:t}};var Dp=(e,t={})=>{let s=t.doc??globalThis.document,n=t.raf??(b=>requestAnimationFrame(b)),i=t.preflight??!0,o=new Set,r=[],l=null,c=!1,m=null,f=()=>l||(l=s.querySelector("style[data-tw-runtime]"),l||(l=s.createElement("style"),l.setAttribute("data-tw-runtime",""),s.head.appendChild(l)),l),y=()=>{c=!1;let b=e.stringify(r),T=i?`${wr}
${b}`:b;f().textContent=T},g=()=>{c||(c=!0,n(y))},x=b=>{if(o.has(b))return;o.add(b);let T=e.compile(b);T?(r.push(T),g()):/[:[/]/.test(b)&&/[a-z]/i.test(b)&&!/^[a-z]+\/[a-z.+-]+$/.test(b)&&console.warn(`[tw] unknown class: ${b}`)},M=b=>{for(let T of b)x(T)},_=b=>{if(b.classList)for(let T of b.classList)x(T)},w=b=>{if(_(b),b.querySelectorAll)for(let T of b.querySelectorAll("[class]"))_(T)},u=b=>{for(let T of b)if(T.type==="attributes")_(T.target);else for(let j of T.addedNodes)j.nodeType===1&&w(j)},p={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},h=typeof WeakSet<"u"?new WeakSet:null,v=b=>{!b||h?.has(b)||(h?.add(b),w(b),m?.observe(b,p))};return{start:()=>{typeof MutationObserver<"u"&&(m=new MutationObserver(u)),v(s.documentElement),g()},stop:()=>{m?.disconnect(),m=null},addClasses:M,flush:y,seen:o,unknown:()=>[...o].filter(b=>!e.compile(b))}};var oi=class{runtime=null;start(t){if(this.runtime!==null)return;let s=Op({theme:ks(t)}),n=Dp(s);n.start(),this.runtime=n}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await Ur(cp,{adapters:[new Kn],stores:new Zn,utilities:new oi});
