import{a as P}from"./chunk-HKEGQL6S.js";import{a as Qa}from"./chunk-PQLN4WFH.js";import{D as pn,U as Ya,V as Ga,a as un,b as ti,c as pt,d as Ua,e as ce,n as de,na as fe,o as ke,oa as Ue,pa as et,q as Z,qa as si,ra as Ja,s as Ba,sa as Za,ta as Xa,ua as z,x as qa}from"./chunk-MYCGF2OP.js";import"./chunk-CHXKOOYW.js";import{a as Ae,b as Y,c as ue,d as el,e as qt,f as Wt,g as tt,h as Ht,i as ks,j as hn,k as Kt,m as mn,n as fn}from"./chunk-IGZQ5TLR.js";import{A as za,B as Zr,D as ja,E as Xr,F as Fa,G as Va,I as le,J as ei,K as N,L as dn,M,O as Wa,P as Ha,Q as Ka,a as $a,b as Oe,c as ka,d as ct,e as _a,f as Sa,h as dt,i as ws,j as Vt,k as Ut,l as Aa,m as Ta,n as Ia,o as Da,p as ln,q as cn,r as Qr,s as ut,t as Oa,u as Pa,v as Ra,w as Jr,x as La,y as Na}from"./chunk-3G4OEWAD.js";import{a as xs,b as $s,c as Xe,i as Ve,j as Gr,k as on,l as an,m as Ea,n as Ca,o as Ma}from"./chunk-YBI3YIHO.js";import{e as Yr}from"./chunk-OFOOFRPD.js";import{a as gn,b as Yt}from"./chunk-HW2GJMCU.js";import{c as d,d as Se,e as wa,f as Kr,m as D,p as l,q as vs,s as xa,v as L,w as k,x as Ft}from"./chunk-32YCZNR2.js";import{a as $e}from"./chunk-HYY52EYC.js";import{ia as _t,oa as Bt}from"./chunk-EMLM7U7G.js";var ni=class{values={};string(t){let s=this.values[t];return typeof s=="string"?s:void 0}flag(t){return this.values[t]===!0}list(t){let s=this.values[t];return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}},ri=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new ni;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let s=t.locales??[];if(this.locales=s.length>0?[...s]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=Yr(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let n={};n.main={};let r=t.stores??{};for(let o of Object.keys(r))n[o]=r[o]??{};this.stores=n,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let i=t.profiles??{};for(let o of Object.keys(i))if(!/^[a-z][a-z0-9-]*$/.test(o))throw new Error(`The profile name "${o}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=i,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},tl=e=>new ri(e);var ht=(e,t,s)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,s),()=>e.removeEventListener?.(t,s);if(typeof e.on=="function"){let n=e.on(t,s);return typeof n=="function"?n:()=>{}}throw new TypeError("port has no addEventListener or on")};var xm=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},n=JSON.parse(JSON.stringify(e)??"{}");if(typeof n=="object"&&n!==null&&!Array.isArray(n)){let r=n;for(let i of Object.keys(r))t[i]=r[i]}return t},$m=e=>{let t=new Error(e.message);t.name=e.name;for(let s of Object.keys(e))s!=="name"&&s!=="message"&&Reflect.set(t,s,e[s]);return t},bn=e=>e.data,sl=(e,t)=>({dispose:ht(e,"message",n=>{let r=bn(n);if(typeof r!="object"||r===null)return;let i=r;if(i.kind!=="request"||typeof i.id!="string"||typeof i.name!="string")return;let o=i.id,a=i.name,c=i.payload,u=f=>e.postMessage(f),p=t[a];if(typeof p!="function"){u({kind:"response",id:o,ok:!1,error:{name:"Error",message:"unknown request"}});return}let b={progress:f=>e.postMessage({kind:"progress",id:o,value:f})};Promise.resolve().then(()=>p(c,b)).then(f=>u({kind:"response",id:o,ok:!0,value:f}),f=>u({kind:"response",id:o,ok:!1,error:xm(f)}))})}),yn=(e,t={})=>{let s=t.timeoutMs??5e3,n=t.idPrefix??"",r=0,i=!1,o=new Map,a=A=>{let I=o.get(A);if(I)return o.delete(A),I.timer!==null&&clearTimeout(I.timer),I},c=ht(e,"message",A=>{let I=bn(A);if(typeof I!="object"||I===null)return;let h=I;if(typeof h.id!="string")return;if(h.kind==="progress"){let g=o.get(h.id);g&&g.onProgress?.(h.value);return}if(h.kind!=="response")return;let m=a(h.id);m&&(h.ok?m.resolve(h.value):m.reject($m(h.error??{name:"Error",message:"the request failed"})))}),u=()=>{if(i)return;i=!0;let A=[...o.values()];o.clear();for(let I of A)I.timer!==null&&clearTimeout(I.timer),I.reject(new Error(`rpc: closed with request "${I.name}" in flight`));c()},p=ht(e,"error",u),b=ht(e,"messageerror",u),f=(A,I,h={})=>{if(i)return Promise.reject(new Error(`rpc: request "${A}" sent after close`));let m=`${n}${r++}`,g=h.timeoutMs??s;return new Promise((x,T)=>{let E={name:A,resolve:x,reject:T,timer:null,onProgress:h.onProgress};g>0&&(E.timer=setTimeout(()=>{let S=a(m);S&&S.reject(new Error(`rpc: request "${A}" timed out after ${g}ms`))},g)),o.set(m,E);try{e.postMessage({kind:"request",id:m,name:A,payload:I},h.transfer)}catch(S){let R=a(m);R&&R.reject(S instanceof Error?S:new Error(String(S)))}})},y=(A,I,h={})=>{e.postMessage({kind:"request",id:`${n}${r++}`,name:A,payload:I},h.transfer)},w=()=>{p(),b()};return{request:f,post:y,close:()=>{u(),w()}}},vn=(e,t)=>{let s=[],n=new Map,r=!1,i=0;for(let a of Object.keys(t)){let c=t[a];c!==void 0&&(n.set(a,c),s.push(c.on(u=>{r||e.postMessage({kind:"event",event:a,value:u})})))}let o=ht(e,"message",a=>{let c=bn(a);if(typeof c!="object"||c===null)return;let u=c;if(u.kind!=="event"||typeof u.event!="string")return;let p=n.get(u.event);if(!p){i++;return}r=!0;try{p.emit(u.value)}finally{r=!1}});return{dispose:()=>{o();for(let a of s)a()},ignored:()=>i}},_s=(e,t,s,n)=>{let r=n.owner,i=[],o=!0;r&&i.push(s.subscribe(c=>{if(o){o=!1;return}e.postMessage({kind:"mirror",signal:t,value:c})}));let a=ht(e,"message",c=>{let u=bn(c);if(typeof u!="object"||u===null)return;let p=u;if(p.signal===t){if(r&&p.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:s.peek()});return}!r&&p.kind==="mirror"&&(s.value=p.value)}});return i.push(a),r||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let c of i)c()}}};var km=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","messages.onSend","stores.event","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var nl=new WeakMap,rl=null,wn=(e=3e3)=>new Promise(t=>{let s=Date.now(),n=()=>{let r=globalThis.carlos;if(r!==void 0){let i=nl.get(r);if(i!==void 0){rl=i,t(i.carlos);return}let o=yn(r.port),a={};for(let f of km)a[f]=$e();vn(r.port,a);let c=null,p={present:!0,ready:o.request("app.info",[]).then(f=>(f!==null&&typeof f=="object"&&(c=f),f)),can:f=>c!==null&&Array.isArray(c.capabilities)&&c.capabilities.includes(f),request:(f,y)=>o.request(f,y===void 0?[]:y),on:(f,y)=>a[f]?.on(y)??(()=>{}),port:r.port},b={port:r.port,carlos:p};nl.set(r,b),rl=b,t(p)}else Date.now()-s>e?t(null):setTimeout(n,20)};n()});var xn=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},_m=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),$n=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(s=>s+s).join(""):null},Qt=(e,t,s)=>{let[n,r]=[xn(e),xn(t)];return _m(n.map((i,o)=>i*s+r[o]*(1-s)))},Jt=e=>{let t=i=>{let o=i/255;return o<=.03928?o/12.92:((o+.055)/1.055)**2.4},[s,n,r]=xn(e);return .2126*t(s)+.7152*t(n)+.0722*t(r)},Gt=(e,t)=>{let[s,n]=[Jt(e),Jt(t)].sort((r,i)=>i-r);return(s+.05)/(n+.05)};var ii=(e,t,s)=>{for(let n=.5;n<=1;n+=.02){let r=Qt(e,t,n);if(Gt(r,t)>=s)return r}return e},il=(e,t)=>{let[s,n,r]=xn(e);return`rgba(${s}, ${n}, ${r}, ${t})`},Sm=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),Am=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),oi=(e,t="calm")=>{let s=e.roles??{},n=s.ground??e.ground??"";if(t==="bold"){let r=s.text??e.ink??"",i=Jt(n)<.03?s.accent??e.accent??r:r;return{layer:i,layerText:n,layerText2:ii(n,i,4.5),layerQuiet:Qt(n,i,.1),layerPrimary:n,onLayerPrimary:i}}return e.scheme==="light"||Jt(n)>.4?Am:Sm},ol=(e,t,s="calm")=>{let{ground:n,ink:r,accent:i,scheme:o}=e,a=p=>Qt(r,n,p),c=Gt(n,i)>=4.5?n:["#ffffff","#000000"].sort((p,b)=>Gt(b,i)-Gt(p,i))[0],u={ground:n,bar:a(.025),pane:a(.04),surface:a(.06),chrome:a(.09),raised:a(.11),field:Qt("#000000",n,o==="dark"?.12:.05),hover:a(.14),scrim:il(Qt("#000000",n,.7),.6),text:r,text2:ii(r,n,4.5),text3:ii(r,n,3),accent:i,onAccent:c,accentSoft:il(i,.2),accentText:Gt(i,n)>=4.5?i:r,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...u,...oi({...e,roles:u},s)}};var Ss=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),al="cobalt";var ll=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Tm=(e,t="calm")=>{let s=Ss[e.scheme==="dark"?"night":"day"].roles;return ol(e,{secure:s.secure,warning:s.warning,danger:s.danger,shadow1:s.shadow1,shadow2:s.shadow2,shadow3:s.shadow3,shadow4:s.shadow4},t)},kn=(e,t={})=>{let s=(typeof e=="string"?Ss[e]:void 0)??Ss[al],n=t.layers==="bold"?"bold":"calm",r=$n(t.ground),i=$n(t.ink),o=$n(t.accent);if(r===null&&i===null&&o===null)return{...s,roles:{...s.roles,...oi(s,n)}};let a={scheme:r===null?s.scheme:Jt(r)>.35?"light":"dark",ground:r??s.ground,ink:i??s.ink,accent:o??i??s.accent};return{...s,...a,roles:Tm(a,n)}};var _n=e=>{let t=e.roles,s=r=>t[r]??"",n=Object.fromEntries(Object.entries(ll).map(([r,i])=>["app-"+r,e.apps[i]??i]));return{name:"carlos-"+e.id,canvas:{background:s("ground"),backdrop:s("scrim")},text:{color:s("text"),secondary:s("text2"),muted:s("text3"),accent:s("accentText")},color:{primary:s("accent"),"on-primary":s("onAccent"),"primary-soft":s("accentSoft"),bar:s("bar"),pane:s("pane"),surface:s("surface"),chrome:s("chrome"),raised:s("raised"),field:s("field"),hover:s("hover"),layer:s("layer"),"layer-text":s("layerText"),"layer-text-secondary":s("layerText2"),"layer-quiet":s("layerQuiet"),"layer-primary":s("layerPrimary"),"on-layer-primary":s("onLayerPrimary"),success:s("secure"),warning:s("warning"),danger:s("danger"),...e.apps,...n},border:{color:s("hover"),width:"1px"},shadow:{1:s("shadow1"),2:s("shadow2"),3:s("shadow3"),4:s("shadow4"),field:"none",box:s("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":s("hover"),"checked-track-background":s("accent"),"thumb-background":s("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":s("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:s("text2"),"hover-color":s("text"),"hover-background":s("hover"),"selected-background":s("accent"),"selected-color":s("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":s("text3"),shadow:"none","focus-shadow":"none","focus-background":s("field"),transition:"none"},search:{background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","icon-color":s("text3"),placeholder:s("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:s("hover"),color:s("text"),"default-hover-background":s("chrome"),"primary-background":s("accent"),"primary-border-color":s("accent"),"primary-color":s("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":s("text"),"track-background":s("hover")},"empty-state":{gap:"0",padding:"16px",color:s("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:s("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":s("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":s("text3"),"hover-background":s("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:s("raised"),"border-width":"0","text-gap":"2px","label-color":s("text"),"description-color":s("text2"),"control-gap":"12px"}}}};var _w=new Map(Object.entries(Ss.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Im=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState"],Dm=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Em=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Cm={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},cl=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,n=e<600?"phone":"desktop",r=e<600?"compact":e<1200?"medium":"expanded";return{mode:n,size:r,width:e,height:t,input:{touch:s,keyboard:!s,pointer:!s}}},Mm={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},Om=kn("night"),Pm={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Rm=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Lm={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},Nm={present:!0,level:76,charging:"no"},zm=e=>{let t=e,s=new Set;return{get value(){return t},set value(n){if(!Object.is(t,n)){t=n;for(let r of[...s])r(t)}},peek:()=>t,subscribe:n=>(s.add(n),n(t),()=>s.delete(n))}},jm=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",dl=({id:e,name:t,kind:s=jm(e),answers:n={}})=>{let r=globalThis;if(r.carlos!==void 0||globalThis.top!==globalThis.self)return null;let o=typeof r.__carlosDev=="object"&&r.__carlosDev!==null?r.__carlosDev:{},a="carlos:game:"+e+":save",c="carlos:game:"+e+":progress",u=new Map,p=$=>{try{let C=globalThis.localStorage?.getItem($);if(C!==void 0)return C}catch{}return u.get($)??null},b=($,C)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem($,C);return}}catch{}u.set($,C)},f={id:e,name:t,version:"dev",capabilities:[],window:typeof o.window=="string"?o.window:"dev-window",resumed:o.resumed===!0},y={...Mm},w={layout:"lines",marks:"square"},A={top:44,bottom:62},I={name:"Alan"},h={messages:"names",task:"title",weather:!0,music:!0,live:!0},m=Rm.map($=>({...$})),g=JSON.parse(JSON.stringify(Pm)),x=JSON.parse(JSON.stringify(Lm)),T={...Nm},E={online:!0,wifi:!0,cell:!0},S={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},R=S,B=$=>S.playing?S.position+($-S.at)/1e3:S.position,U=()=>R===null?null:{...S},Fe=()=>({theme:{...y},options:{...w},insets:{...A},person:{...I},now:Date.now()}),te={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},se=()=>({...te,figures:te.figures.map($=>({...$}))}),ne=($,C)=>{let j=Array.isArray($)?$:[$];return String(j[C])},at=$=>($==="pause"?te.state="paused":$==="resume"&&(te.state="recording"),se()),jt=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],ha=40,hs=()=>jt.map($=>$.action===null?{...$}:{...$,action:{...$.action}}),ma=($,C)=>{let j=jt[0];return j!==void 0&&j.action!==null&&$==="fitness"&&C==="count"&&(ha+=20,j.text="6,240 steps \xB7 "+String(ha)+" push-ups"),hs()},Je=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],nn=$=>({...$,tags:[...$.tags]}),fa=$=>({...nn($),paths:[$.name],missing:!1}),Wr=[],lt=$=>{let C=Array.isArray($)?$[0]:$;return typeof C=="object"&&C!==null&&!Array.isArray(C)?C:{}},ms=new Map,mm=$=>{if(typeof $!="string")throw new Error("nothing to write");let C=atob($),j=new Uint8Array(C.length);for(let Q=0;Q<C.length;Q+=1)j[Q]=C.charCodeAt(Q);return j},fm=$=>{let C="";for(let j of $)C+=String.fromCharCode(j);return btoa(C)};ms.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),ms.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let gm={"app.info":()=>({...f}),"system.battery":()=>({...T}),"system.network":()=>({...E}),notify:()=>null,"lock.info":()=>({theme:{...y},privacy:{...h},pinRequired:!1,now:Date.now()}),"lock.lines":()=>m,"lock.glance":()=>g,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>U(),"lock.music.toggle":()=>{let $=Date.now();return Object.assign(S,{position:B($),at:$,playing:!S.playing}),U()},"lock.music.next":()=>U(),"lock.music.previous":()=>U(),"lock.workout":()=>se(),"lock.workout.control":$=>at(ne($,0)),"lock.live":()=>hs(),"lock.live.action":$=>ma(ne($,0),ne($,1)),"home.info":()=>Fe(),"home.lines":()=>m,"home.apps":()=>x,"home.music":()=>U(),"home.music.toggle":()=>{let $=Date.now();return Object.assign(S,{position:B($),at:$,playing:!S.playing}),U()},"home.music.next":()=>U(),"home.music.previous":()=>U(),"home.workout":()=>se(),"home.workout.control":$=>at(ne($,0)),"home.live":()=>hs(),"home.live.action":$=>ma(ne($,0),ne($,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":$=>(typeof document<"u"&&(document.title=String($)),null),"games.save":$=>(b(a,JSON.stringify($)),!0),"games.load":()=>{let $=p(a);if($===null)return null;try{return{data:JSON.parse($),intact:!0}}catch{return null}},"games.progress":$=>(b(c,JSON.stringify($)),!0),"games.progressRead":()=>{let $=p(c);if($===null)return null;try{return{progress:JSON.parse($),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":$=>{let C={tap:10,drop:30,win:80},j=globalThis.navigator;return typeof j?.vibrate=="function"&&j.vibrate(C[String($)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":$=>{let C=lt($),j=String(C.path??""),Q=ms.get(j);if(Q===void 0)throw new Error("no such file");return C.as==="bytes"?{data:fm(Q)}:{text:new TextDecoder().decode(Q)}},"files.write":$=>{let C=lt($),j=String(C.path??""),Q=typeof C.text=="string"?new TextEncoder().encode(C.text):mm(C.data);return ms.set(j,Q),!0},"files.stat":$=>{let C=String(lt($).path??""),j=ms.get(C);return j===void 0?C.length===0||C.endsWith("/Projects")||C.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:j.length,mtime:Date.now()}},"media.pick":()=>({items:Je.slice(0,2).map(nn)}),"library.list":()=>({items:Je.map(nn),total:Je.length}),"library.search":$=>{let C=String(lt($).query??"").toLowerCase();return Je.filter(j=>j.title.toLowerCase().includes(C)||j.name.toLowerCase().includes(C)).map(nn)},"library.get":$=>{let C=lt($),j=typeof C.path=="string"?C.path.split("/").pop()??"":"",Q=j.length>0?Je.find(Ze=>Ze.name===j):Je.find(Ze=>Ze.hash===String(C.hash??""));return Q===void 0?null:fa(Q)},"library.thumbs":()=>({thumbs:[]}),"library.update":$=>{let C=lt($),j=Je.find(Q=>Q.hash===String(C.hash??""));if(j===void 0)throw new Error("no such asset");return typeof C.title=="string"&&(j.title=C.title),Array.isArray(C.tags)&&(j.tags=C.tags.map(String)),typeof C.notes=="string"&&(j.notes=C.notes),fa(j)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":$=>{let C=String(lt($).hash??""),j=Je.find(Q=>Q.hash===C);return j!==void 0&&j.hasTranscript?{text:"A field recording."}:null},"library.transcribe":$=>{let C=String(lt($).hash??"");if(Je.find(wm=>wm.hash===C)===void 0)throw new Error("no such asset");let Q="dev-transcribe-"+String(Wr.length+1),Ze={id:Q,hash:C,state:"done",pct:100};return Wr.push(Ze),setTimeout(()=>gs["library.transcribe"].emit({...Ze}),0),{id:Q}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:Wr.map($=>({...$}))})},ga=s==="home"?Em:s==="lockscreen"?Dm:["system.battery","system.theme","system.window"],fs={},bm={"lock.theme":y,"lock.lines":m,"lock.music":U(),"lock.workout":se(),"lock.live":hs(),"lock.glance":g,"home.info":Fe(),"home.lines":m,"home.apps":x,"home.music":U(),"home.workout":se(),"home.live":hs(),"system.battery":T,"system.theme":Om,"system.window":cl()};for(let $ of ga){let C=n[$];fs[$]=zm(C===void 0?bm[$]:C())}let ba={};for(let $ of Im){let C=n[$]??gm[$];ba[$]=(...j)=>{console.info("carlos (dev):",$);let Q=C===void 0?null:C(...j),Ze=fs[Cm[$]??$];return Ze!==void 0&&(Ze.value=Q),Q}}let gs={"lock.pin":$e(),"lock.wake":$e(),"app.paused":$e(),"app.resumed":$e(),"library.changed":$e(),"library.transcribe":$e()},ya=new MessageChannel,bs=ya.port1,rn=ya.port2,ys=[sl(bs,ba)];for(let $ of ga){let C=fs[$];C!==void 0&&ys.push(_s(bs,$,C,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let $=()=>{let C=fs["system.window"];C!==void 0&&(C.value=cl())};globalThis.addEventListener("resize",$),ys.push({dispose:()=>globalThis.removeEventListener("resize",$)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let $=()=>gs[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",$),ys.push({dispose:()=>document.removeEventListener("visibilitychange",$)})}ys.push(vn(bs,gs));let Hr=yn(rn,{idPrefix:"dev:"}),ym=Hr.request("app.info",[]);r.carlos={present:!0,ready:ym,can:()=>!0,request:($,C)=>Hr.request($,C===void 0?[]:C),on:($,C)=>gs[$]?.on(C)??(()=>{}),port:rn};let va=($,C)=>{let j=fs[$];j!==void 0?j.value=C:gs[$]?.emit(C),$==="lock.theme"&&Object.assign(y,C)},vm=()=>{for(let $ of ys)try{$.dispose()}catch{}Hr.close(),typeof bs.close=="function"&&bs.close(),typeof rn.close=="function"&&rn.close(),Reflect.get(globalThis,"carlos")===r.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:va}),{emit:va,close:vm}};var Fm=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},Vm=e=>_n(e),ul=e=>{let t=Se(null),s=()=>{let i=t.value;if(!Fm(i))return;ka(Vm(i)),_a(i.scheme);let o=globalThis.document?.documentElement;o!==void 0&&(o.dataset.scheme=i.scheme,o.dataset.colors=i.id)},n=Kr(s);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",s,{once:!0});let r=_s(e.port,"system.theme",t,{owner:!1});return()=>{n.dispose(),r.dispose()}};var ai=e=>e.replace(/\/+$/,""),pl={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},hl=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",Sn=class{entries=new Map;async read(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){this.entries.set(t,s)}async delete(t){let s=`${ai(t)}/`;for(let n of[...this.entries.keys()])(n===t||n.startsWith(s))&&this.entries.delete(n)}async list(t){let s=ai(t),n=s===""?"":`${s}/`,r=new Set;for(let o of this.entries.keys()){if(!o.startsWith(n))continue;let a=o.slice(n.length),c=a.indexOf("/");r.add(c<0?a:a.slice(0,c))}let i=[];for(let o of[...r].sort()){let a=`${s}/${o}`,c=this.entries.get(a);i.push({path:a,name:o,kind:c===void 0?"dir":"file",size:typeof c=="string"?c.length:c?.size??0,modified:0})}return i}async exists(t){if(this.entries.has(t))return!0;let s=`${ai(t)}/`;for(let n of this.entries.keys())if(n.startsWith(s))return!0;return!1}};var ml=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Um=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("").slice(0,24)},An=class{constructor(t,s){this.files=t,this.root=s}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let s=ml(t.name??""),n=await Um(await t.arrayBuffer()),r=`${this.prefix(n)}.${s}`;return await this.files.exists(r)||await this.files.write(r,t),await this.files.write(`${this.prefix(n)}.md`,JSON.stringify({type:"asset",hash:n,ext:s,kind:hl(s),mimeType:t.type||pl[s]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${n}.${s}`}libraryHashFromUri(t){let s=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return s?s[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),s=[];for(let n of t){if(n.kind!=="file"||/\.(md|json)$/i.test(n.name))continue;let[r]=n.name.split("."),i=ml(n.name);s.push({uri:`file:///media/_library/${n.name}`,hash:r,name:n.name,title:n.name,kind:hl(i),ext:i,size:n.size,mimeType:pl[i]||"application/octet-stream"})}return s}async readTranscript(t){let s=this.newHashSource(t),n=await this.files.read(`${this.prefix(s)}.transcript.json`);if(n===null)return null;try{return JSON.parse(n)}catch{return null}}async removeFromLibrary(t){let s=this.newHashSource(t);if(s==="")return 0;let n=`${s}.`,r=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),i=0;for(let o of r)o.name.startsWith(n)&&(await this.files.delete(o.path),i+=1);return i}importerFor(t){return null}async runImporter(){return null}};var Be=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},ge=e=>typeof e=="string"?e:"",Tn=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Bm=e=>{let t="";for(let s of e)t+=String.fromCharCode(s);return btoa(t)},qm=e=>{let t=atob(e),s=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)s[n]=t.charCodeAt(n);return s},fl=async e=>{try{let s=Be(await e.ready).served;return typeof s=="number"?s:0}catch{return 0}},gl=(e,t)=>{try{return e.can(t)}catch{return!1}},bl=e=>({async read(t){try{let s=Be(await e.request("files.read",[{path:t,as:"text"}]));return typeof s.text=="string"?s.text:null}catch{return null}},async readBlob(t){try{let s=Be(await e.request("files.read",[{path:t,as:"bytes"}])),n=ge(s.data);if(n==="")return null;let r=qm(n);return new Blob([r.buffer],{type:un(Tn(t))})}catch{return null}},async write(t,s){typeof s=="string"?await e.request("files.write",[{path:t,text:s}]):await e.request("files.write",[{path:t,data:Bm(new Uint8Array(await s.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let s=Be(await e.request("files.list",[t]));return(Array.isArray(s.entries)?s.entries:[]).map(r=>{let i=Be(r),o=ge(i.name),a=i.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${o}`,name:o,kind:a?"dir":"file",size:typeof i.size=="number"?i.size:0,modified:typeof i.modified=="number"?i.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var Wm=e=>e.split(".").pop()?.replace(/-/g," ")??e,yl=new Map,X=(e,t,s={})=>(yl.set(e,{id:e,title:s.title??Wm(e),...s.icon===void 0?{}:{icon:s.icon},palette:s.palette===!0,run:t}),()=>yl.delete(e));var pe=$e(),be=Se([]),wl=wa(()=>Vt.value),In=Se(0),li=$e(),qw=Se([]),Ww=$e(),re=(e,t)=>{let s=e.peek();return e.subscribe(n=>{n!==s&&(s=n,t(n))})};var vl=!1;za.subscribe(e=>{vl||e===null||(vl=!0,li.emit({newMode:null}))});re(Na.changed,()=>{be.value=be.peek().slice(),pe.emit({})});re(Fa,()=>{In.value=In.peek()+1});re(Va,()=>{In.value=In.peek()+1});var st=new Map,Hm=(e,t)=>`${e}/${t}`,Dn=async()=>{st.clear();for(let[e,t]of[[ks,"social-post"],[hn,"social-profile"],[Kt,"social-experiment"]])for(let s of await tt(e)){if(s.kind!=="file"||!s.name.endsWith(".md"))continue;let n=await Y(`${e}/${s.name}`);if(n===null)continue;let r=de(n);r.type===t&&st.set(Hm(e,s.name.replace(/\.md$/,"")),r)}},ci=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,xl=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),di=e=>[...st.entries()].find(([,t])=>t.type==="social-post"&&t.id===e)?.[0]??null,Km=async(e,t)=>{let s=xl(e)||t,n=`${ks}/${s}`,r=2;for(;await As(n);)n=`${ks}/${s}-${r++}`;return n},ui=e=>[...st.entries()].find(([,t])=>t.type==="social-profile"&&t.id===e)?.[0]??null,Ym=async(e,t,s)=>{let n=`${hn}/${xl(e)||t}`;if(n===s)return n;let r=n,i=2;for(;;){let o=await As(r);if(!o||o.id===t)return r;r=`${n}-${i++}`}},St=e=>!!e&&typeof e=="object"&&!Array.isArray(e),As=async e=>{let t=await Y(`${e}.md`);return t===null?null:de(t)},pi=async(e,t,s="Save social record")=>{await le.snapshot([Ae(`${e}.md`)],s,()=>ue(`${e}.md`,ke(t))),st.set(e,{...t})},Ts=async(e,t="Delete social record")=>{await le.snapshot([Ae(`${e}.md`)],t,()=>Wt(`${e}.md`)),st.delete(e)};var hi=e=>({id:e.id,type:e.type,title:e.title||"",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:St(e.postedUrls)?e.postedUrls:{},captions:St(e.captions)?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:St(e.publications)?e.publications:{},remoteMedia:St(e.remoteMedia)?e.remoteMedia:null,about:Array.isArray(e.about)?e.about.filter(t=>typeof t=="string"&&t):[],createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),En=e=>({id:e.id,type:e.type,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),Pe=()=>{let e=[...st.entries()].filter(([t])=>t.startsWith(`${ks}/`)).map(([t,s])=>({...hi(s),slug:t}));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},ie=()=>{let e=[...st.entries()].filter(([t])=>t.startsWith(`${hn}/`)).map(([t,s])=>({...En(s),slug:t}));return e.sort((t,s)=>(t.displayName||t.handle||"").localeCompare(s.displayName||s.handle||"")),e},Cn=async()=>{let e=ie();if(!e.length)return null;let{getSettings:t}=await import("./settings-NZ3J6WKV.js"),s=await t();return e.find(n=>n.id===s.defaultProfileId)||e[0]},Te=async e=>{let t=di(e);if(!t)return null;let s=await As(t);return s?{...hi(s),body:String(s.body||""),slug:t}:null},qe=async e=>{let t=ui(e);if(!t)return null;let s=await As(t);return s?{...En(s),body:String(s.body||""),slug:t}:null},Gm=e=>(String(e||"").split(`
`).map(s=>s.trim()).find(Boolean)||"").slice(0,80)||null,mt=async e=>{if(!e?.id)throw new Error("Post id required");let t=new Date().toISOString(),s={type:"social-post",id:e.id,title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:e.postedUrls||{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},...e.perSlideCaptions?{perSlideCaptions:!0}:{},...Array.isArray(e.slideCaptions)&&e.slideCaptions.some(r=>r)?{slideCaptions:e.slideCaptions}:{},tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||Gm(e.body),templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],...e.placement==="reel"||e.placement==="story"?{placement:e.placement}:{},...St(e.publications)&&Object.keys(e.publications).length?{publications:e.publications}:{},...e.remoteMedia?{remoteMedia:e.remoteMedia}:{},...e.about?.length?{about:e.about}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},n=e.slug||di(e.id)||await Km(String(s.title),e.id);return await pi(n,s,`Save post ${s.title}`),{...hi(s),body:String(s.body),slug:n}},ft=async e=>{if(!e?.id)throw new Error("Profile id required");let t=new Date().toISOString(),s={type:"social-profile",id:e.id,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],...e.instagramAccountId?{instagramAccountId:e.instagramAccountId}:{},...e.connectedAt?{connectedAt:e.connectedAt}:{},...e.insightsPulledAt?{insightsPulledAt:e.insightsPulledAt}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},n=ui(e.id),r=await Ym(String(s.handle),e.id,n);return await pi(r,s,`Save account ${s.handle||s.displayName}`),n&&n!==r&&await Ts(n,"Move account record"),{...En(s),body:String(s.body),slug:r}},$l=async(e,t)=>{let s=await qe(e);if(!s)return null;let n=[...s.followerSnapshots||[],{at:new Date().toISOString(),count:Number(t)||0}];return ft({...s,followerSnapshots:n})},kl=async e=>{let t=di(e);t&&await Ts(t,"Delete post")},Mn=async e=>{let t=ui(e);t&&await Ts(t,"Delete account")},_l=async()=>{let e=[];try{e=await tt(`${Ht}/profiles`)}catch{return}for(let t of e){if(t.kind!=="file"||!t.name.endsWith(".md"))continue;let s=await Y(`${Ht}/profiles/${t.name}`);if(s===null)continue;let n=de(s);n.type!=="social-profile"||!n.id||(await ft({...En(n),body:String(n.body||"")}),await Ts(`${Ht}/profiles/${t.name.replace(/\.md$/,"")}`,"Move account record"))}},gt=(e,t)=>{if(!e||e.status===t)return e;let s=new Date,n={status:t,updatedAt:s.toISOString()};if(t==="posted"&&!e.postedAt&&(n.postedAt=s.toISOString()),t==="scheduled"&&!e.scheduledAt){let r=fe(),[i,o,a]=(et(s.toISOString(),r).date||"").split("-").map(Number),c=new Date(Date.UTC(i,o-1,a));c.setUTCDate(c.getUTCDate()+1);let u=b=>String(b).padStart(2,"0"),p=`${c.getUTCFullYear()}-${u(c.getUTCMonth()+1)}-${u(c.getUTCDate())}`;n.scheduledAt=Ue(p,"09:00",r)}return{...e,...n}},bt=(e={})=>({id:ci("post"),type:"social-post",title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:e.profileIds||[],assets:e.assets||[],coverUri:e.coverUri||null,postedUrls:St(e.postedUrls)?e.postedUrls:{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:e.tags||[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:St(e.publications)?e.publications:{},remoteMedia:e.remoteMedia||null,about:e.about??[],body:e.body||""}),Sl=(e,t)=>e?.captions&&e.captions[t]||e?.body||"",Al=(e,t)=>e?.perSlideCaptions&&Array.isArray(e.slideCaptions)&&e.slideCaptions[t]||"",mi=[{id:"keep",label:"Keep",icon:"check",variant:"success",hint:"It works. Make it part of the playbook."},{id:"kill",label:"Kill",icon:"x",variant:"danger",hint:"It didn't move the numbers. Stop doing it."},{id:"scale",label:"Scale",icon:"trending-up",variant:"info",hint:"It works big. Double down next week."}],Tl=e=>mi.find(t=>t.id===e)||null,Qm=3,fi=e=>{let t=Math.floor(Number(e));return Number.isFinite(t)&&t>0?t:Qm},gi=e=>{let t=e.decision;return{id:e.id,type:e.type,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:fi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:t&&["keep","kill","scale"].includes(t.verdict||"")?{verdict:t.verdict,notes:t.notes||"",at:t.at||null}:null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}},bi=()=>{let e=[...st.entries()].filter(([t])=>t.startsWith(`${Kt}/`)).map(([,t])=>gi(t));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},Il=async e=>{let t=await As(`${Kt}/${e}`);return t?{...gi(t),body:String(t.body||"")}:null},On=async e=>{if(!e?.id)throw new Error("Experiment id required");let t=new Date().toISOString(),s={type:"social-experiment",id:e.id,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:fi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:e.decision&&["keep","kill","scale"].includes(e.decision.verdict)?{verdict:e.decision.verdict,notes:e.decision.notes||"",at:e.decision.at||t}:null,createdAt:e.createdAt||t,updatedAt:t,body:e.body||""};return await pi(`${Kt}/${e.id}`,s,`Save experiment ${s.title}`),gi(s)},Dl=async e=>{await Ts(`${Kt}/${e}`,"Delete experiment")},Pn=(e={})=>({id:ci("exp"),type:"social-experiment",title:e.title||"New experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:e.variants||["A","B"],durationWeeks:fi(e.durationWeeks),status:"running",conclusion:"",decision:null,body:""}),El=e=>Pe().find(t=>t.carouselSlug===e)||null,At=(e={})=>({id:ci("prof"),type:"social-profile",platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:e.defaultHashtags||[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null,body:e.body||""});var Rn=864e5,Jm=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],F=e=>{let t=e?.metrics;return Array.isArray(t)&&t.length?t[t.length-1]:null},Re=e=>{if(!e)return 0;let t=Number(e.views)||0;return t?((Number(e.likes)||0)+(Number(e.comments)||0)+(Number(e.saves)||0)+(Number(e.shares)||0))/t:0},Ie=(e,t=Date.now())=>{if(e?.status!=="posted"||!e.postedAt)return null;let s=new Date(e.postedAt).getTime();if(!Number.isFinite(s))return null;let n=t-s,r=Array.isArray(e.metrics)?e.metrics:[];return r.length?!r.some(o=>{let a=new Date(o.at).getTime();return Number.isFinite(a)&&a-s>=6*Rn})&&n>=7*Rn&&n<=21*Rn?"7d":null:n>=Rn?"24h":null},Ds=e=>{if(e?.format==="carousel")return"carousel";let t=e?.assets?.[0]||"";return!t&&e?.remoteMedia?e.remoteMedia.mediaType==="VIDEO"?"video":"image":/\.(mp4|webm|mov|mkv)$/i.test(t)?"video":"image"},Zm=e=>{if(!e.length)return 0;let t=[...e].sort((n,r)=>n-r),s=Math.floor(t.length/2);return t.length%2?t[s]:(t[s-1]+t[s])/2},Ml=(e,t,s)=>{let n=s.map(i=>Number(F(i)?.views)||0),r=s.map(i=>Re(F(i)));return{key:e,label:t,n:s.length,avgViews:n.length?Math.round(n.reduce((i,o)=>i+o,0)/n.length):0,medianViews:Math.round(Zm(n)),avgER:r.length?r.reduce((i,o)=>i+o,0)/r.length:0}},Is=(e,t,s=n=>String(n))=>{let n=new Map;for(let r of e){let i=t(r);i!=null&&(n.has(i)||n.set(i,[]),n.get(i).push(r))}return[...n.entries()].map(([r,i])=>Ml(r,s(r),i))},Cl=[[0,"00\u201303"],[3,"03\u201306"],[6,"06\u201309"],[9,"09\u201312"],[12,"12\u201315"],[15,"15\u201318"],[18,"18\u201321"],[21,"21\u201324"]],Es=(e,t)=>{let s=(e||[]).filter(i=>i.status==="posted"&&i.postedAt&&F(i)),n=i=>Za(i.postedAt,t),r=i=>{let o=Ja(i.postedAt,t);return Cl.reduce((a,[c])=>o>=c?c:a,0)};return{byDay:Is(s,n,i=>Jm[i]||String(i)).sort((i,o)=>Number(i.key)-Number(o.key)),byHour:Is(s,r,i=>Cl.find(([o])=>o===i)?.[1]||String(i)).sort((i,o)=>Number(i.key)-Number(o.key)),byKind:Is(s,Ds).sort((i,o)=>o.avgViews-i.avgViews),bySeries:Is(s,i=>i.series||null).sort((i,o)=>o.avgViews-i.avgViews),byTemplate:Is(s,i=>i.templateId||null).sort((i,o)=>o.avgViews-i.avgViews)}},Ol=(e,t)=>{let s=(t||[]).filter(o=>o.experimentId===e.id),n=(e.variants||[]).map(o=>{let a=s.filter(c=>c.variant===o);return{...Ml(o,o,a),posts:a}}),r=new Set(e.variants||[]),i=s.filter(o=>!o.variant||!r.has(o.variant));return{variants:n,unassigned:i,total:s.length}},Ln=(e,t)=>{let s=(e||[]).filter(c=>c.status==="posted"),n=s.filter(c=>F(c)),r=n.map(c=>Number(F(c)?.views)||0),i=n.map(c=>Re(F(c))),o=Es(e,t),a=c=>c.length?c.reduce((u,p)=>p.avgViews>u.avgViews?p:u):null;return{published:s.length,withMetrics:n.length,avgViews:r.length?Math.round(r.reduce((c,u)=>c+u,0)/r.length):0,avgER:i.length?i.reduce((c,u)=>c+u,0)/i.length:0,bestDay:a(o.byDay),bestHour:a(o.byHour)}},K=e=>{let t=Number(e)||0;return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,"")}M`:t>=1e3?`${(t/1e3).toFixed(1).replace(/\.0$/,"")}K`:String(t)},nt=e=>`${((Number(e)||0)*100).toFixed(1)}%`,Tt=e=>{let t=Ga(e?.objective);if(!t)return null;let s=F(e);if(!s)return null;let{key:n,label:r}=t.primaryMetric,i=n==="engagementRate"?nt(Re(s)):K(s[n]);return{key:n,label:r,icon:t.icon,formatted:i}};var We=[{id:"instagram",label:"Instagram",icon:"instagram",captionLimit:2200,hashtagLimit:30,defaultHashtags:[]},{id:"x",label:"X (Twitter)",icon:"twitter",captionLimit:280,hashtagLimit:5,defaultHashtags:[]},{id:"tiktok",label:"TikTok",icon:"music-2",captionLimit:2200,hashtagLimit:8,defaultHashtags:[]},{id:"youtube",label:"YouTube",icon:"youtube",captionLimit:5e3,hashtagLimit:15,defaultHashtags:[]},{id:"linkedin",label:"LinkedIn",icon:"linkedin",captionLimit:3e3,hashtagLimit:5,defaultHashtags:[]},{id:"threads",label:"Threads",icon:"at-sign",captionLimit:500,hashtagLimit:10,defaultHashtags:[]},{id:"facebook",label:"Facebook",icon:"facebook",captionLimit:63206,hashtagLimit:30,defaultHashtags:[]},{id:"custom",label:"Custom",icon:"globe",captionLimit:0,hashtagLimit:0,defaultHashtags:[]}],Pl=new Map(We.map(e=>[e.id,e])),G=e=>Pl.get(e)||Pl.get("custom")||We[We.length-1],He=[{id:"draft",label:"Draft",variant:"default",icon:"pencil",color:"var(--text-muted)"},{id:"scheduled",label:"Scheduled",variant:"warning",icon:"clock",color:"#f59e0b"},{id:"posted",label:"Posted",variant:"success",icon:"circle-check",color:"#10b981"},{id:"failed",label:"Failed",variant:"danger",icon:"circle-x",color:"#ef4444"},{id:"archived",label:"Archived",variant:"default",icon:"archive",color:"var(--text-muted)"}],Rl=new Map(He.map(e=>[e.id,e])),It=e=>Rl.get(e)||Rl.get("draft")||He[0],Ll=[{id:"feed",label:"Feed"},{id:"reel",label:"Reel"},{id:"story",label:"Story"}];var Nl=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),Xm=e=>Date.parse(String(e||"")),yi=(e,t)=>`${e}:${t}`,zl=(e,t)=>{let s=e.from;if(s?.id&&t.instagramAccountId&&s.id===t.instagramAccountId)return!0;let n=Nl(s?.username||e.username);return!!n&&n===Nl(t.handle)},ef=(e,t)=>(e.replies?.data||[]).some(s=>zl(s,t)),jl=(e,t,{privateReplies:s={}}={})=>{let n=[];for(let{post:i,profile:o}of e)for(let a of t[yi(i.id,o.id)]||[])zl(a,o)||n.push({postId:i.id,profileId:o.id,post:i,profile:o,comment:a,answered:ef(a,o)||!!(a.id&&s[a.id]),hidden:!!a.hidden});let r=i=>Xm(i.comment.timestamp)||0;return n.sort((i,o)=>r(o)-r(i))},tf=e=>!e.answered&&!e.hidden,Fl=e=>{let t=e.filter(tf);return{items:e,unanswered:t.length,hidden:e.filter(s=>s.hidden).length,posts:new Set(t.map(s=>s.postId)).size}};var Vl=20,Ul=2,Bl=10,sf=/\.(mp4|mov|webm)$/i,nf=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,rf=/(?<![\p{L}\p{N}_.@])@[A-Za-z0-9._]+/gu,of={expired:"The Instagram connection expired. Reconnect the account.",revoked:"Instagram access was removed for this account. Reconnect it."},af={converting:"hosting",hosting:"hosting","creating-children":"container","waiting-children":"container","creating-container":"container","waiting-container":"processing",publishing:"publishing","fetching-permalink":"publishing",releasing:"publishing",done:"done"};var vi=e=>e.match(nf)||[],lf=e=>e.match(rf)||[],cf=e=>`#${String(e).replace(/\s+/g,"").replace(/^#+/,"")}`,df=(e,t)=>e.perSlideCaptions&&e.slideCaptions[t]||"",uf=e=>{let t=Date.parse(e);return Number.isFinite(t)?new Date(t).toISOString():e},ql=e=>{let t=String(e||"").trim();return/instagram\.com\/(?:[^/?#]+\/)?(?:p|reels?|tv)\/([\w-]+)/i.exec(t)?.[1]||t.replace(/[?#].*$/,"").replace(/\/+$/,"")},Nn=e=>{if(e.format==="carousel"||e.assets.length>1)return"carousel";let t=e.placement==="story";return sf.test(e.assets[0]||"")?t?"story":"reel":t?"story":"image"},Wl=(e,t)=>{let{captionLimit:s,hashtagLimit:n}=G("instagram"),r=String(e.captions.instagram||e.body||"").trim(),i=new Set(vi(r).map(c=>c.toLowerCase())),o=vi(r).length,a=[];for(let c of t.defaultHashtags.map(cf)){let u=c.toLowerCase();if(c.length<2||i.has(u))continue;let p=[r,[...a,c].join(" ")].filter(Boolean).join(`
`);if(o+1>n||p.length>s)break;i.add(u),a.push(c),o++}return[r,a.join(" ")].filter(Boolean).join(`
`).trim()},pf=e=>{let{captionLimit:t,hashtagLimit:s}=G("instagram"),n=String(e||""),r=vi(n).length,i=lf(n).length,o=[];return n.length>t&&o.push(`The caption has ${n.length} characters. Instagram allows ${t}.`),r>s&&o.push(`The caption has ${r} hashtags. Instagram allows ${s}.`),i>Vl&&o.push(`The caption mentions ${i} accounts. Instagram allows ${Vl}.`),o},wi=({post:e,profile:t,account:s,quota:n})=>{let r=[];t.platform!=="instagram"&&r.push("This profile is not an Instagram account."),s?s.status!=="active"&&r.push(of[s.status]||"The Instagram account is not active. Reconnect it."):r.push("Connect the Instagram account first.");let i=e.assets.length,o=Nn(e);return!i&&!e.remoteMedia&&r.push("Add an image or a video to the post."),e.placement==="story"&&o==="carousel"?r.push("A story takes one image or one video, not a carousel."):o==="carousel"&&i&&(i<Ul||i>Bl)&&r.push(`A carousel takes ${Ul} to ${Bl} items. This one has ${i}.`),e.placement!=="story"&&r.push(...pf(Wl(e,t))),n&&n.used>=n.total&&r.push(`The account used its ${n.total} posts for the last 24 hours. Try again later.`),r},xi=({post:e,profile:t,account:s,items:n,cover:r})=>{let i=Nn(e),o={};return r&&(o.cover=r),i==="reel"&&(o.shareToFeed=e.placement!=="reel"),{accountId:s.id,kind:i,items:n.map((a,c)=>{let u=a.alt||df(e,c);return u?{...a,alt:u}:a}),caption:i==="story"?"":Wl(e,t),options:o}},Hl=e=>af[e]||"hosting",hf=e=>e.media_product_type==="STORY"?"story":e.media_product_type==="REELS"?"reel":e.media_type==="CAROUSEL_ALBUM"?"carousel":e.media_type==="VIDEO"?"reel":"image",Kl=(e,t,s=new Date().toISOString())=>{let n=String(e.caption||""),r=e.timestamp?uf(e.timestamp):s,i=e.permalink||"",o=n.split(`
`).map(p=>p.trim()).find(Boolean)||"",a=e.children?.data[0],c=e.media_product_type==="REELS"?"reel":e.media_product_type==="STORY"?"story":"feed",u={mediaId:e.id,...i?{permalink:i}:{},publishedAt:r,kind:hf(e)};return{title:o.slice(0,80)||`Instagram ${r.slice(0,10)}`,body:n,status:"posted",postedAt:r,format:e.media_type==="CAROUSEL_ALBUM"?"carousel":"single",placement:c,profileIds:[t.id],assets:[],remoteMedia:{id:e.id,mediaType:e.media_type||"",thumbnailUrl:e.thumbnail_url||e.media_url||a?.thumbnail_url||a?.media_url||"",permalink:i,...e.media_url?{mediaUrl:e.media_url}:{},fetchedAt:s},postedUrls:i?{[t.id]:i}:{},publications:{[t.id]:u},tags:["instagram-sync"]}},Yl=(e,t)=>{let s=e.find(r=>Object.values(r.publications).some(i=>i.mediaId===t.id));if(s)return s;if(!t.permalink)return null;let n=ql(t.permalink);return e.find(r=>Object.values(r.postedUrls).some(i=>i&&ql(i)===n))||null};var Gl=e=>{let t={};for(let s of e){let n=String(s.day).slice(0,10),r=t[n]||{reach:0,views:0,accountsEngaged:0};s.reach!=null&&(r.reach=Number(s.reach)),s.views!=null&&(r.views=Number(s.views)),s.accounts_engaged!=null&&(r.accountsEngaged=Number(s.accounts_engaged)),s.follower_count!=null&&(r.followers=Number(s.follower_count)),t[n]=r}return t},mf=e=>e.replies?.data||[],$i=(e,t)=>{let s=Date.parse(t||""),n=[],r=i=>{for(let o of i)(!Number.isFinite(s)||Date.parse(o.timestamp||"")>s)&&n.push(o),r(mf(o))};return r(e),n};var Jl=e=>`${Ht}/insights/${e}.json`,Ql=e=>({profileId:e,pulledAt:null,days:{}}),Cs=async e=>{let t=Jl(e);try{if(!await el(t))return Ql(e);let s=await Y(t),n=s===null?null:JSON.parse(s),r=n?.days;return{profileId:e,pulledAt:typeof n?.pulledAt=="string"?n.pulledAt:null,days:r&&typeof r=="object"&&!Array.isArray(r)?r:{}}}catch{return Ql(e)}},Zl=async(e,t,s=new Date().toISOString())=>{let r={...(await Cs(e)).days};for(let[o,a]of Object.entries(t))r[o]={...r[o],...a};let i={profileId:e,pulledAt:s,days:Object.fromEntries(Object.entries(r).sort(([o],[a])=>o.localeCompare(a)))};return await ue(Jl(e),JSON.stringify(i,null,2)),i};var Xl=null;var ff=()=>ja()?.providers?.instagram??null,ec=async()=>{if(!Xl)try{return ff()}catch{return null}try{return(await Xl()).instagram}catch{return null}};var bf=300,ic=36e5,_i=24*ic,tc=6*ic,yf=30*_i,vf=90*_i,wf=15*6e4,xf=10*6e4,$f=500,sc="The scheduled time passed before the post was queued. Publish it now or schedule it again.",Ms="The Instagram tool does not expose comment replies, hiding or deleting yet.",zn=(e,t)=>`${e}:${t}`,Dt=e=>e instanceof Error?e.message:String(e),kf=(e,t)=>Date.parse(e)===Date.parse(t),nc=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),_f=e=>decodeURIComponent(e.split("/").pop()||e),rc=(e,t)=>{let s=/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"";return un(s==="jpeg"?"jpg":s,t.type||void 0)},Sf=e=>{let t=Number.NEGATIVE_INFINITY;for(let s of $i(e,null))t=Math.max(t,Date.parse(s.timestamp||""));return Number.isFinite(t)?new Date(t).toISOString():null},ki=()=>({enqueued:0,cancelled:0,failed:0,published:0}),oc={props:{publishing:{},insightsPulledAt:"",commentsSeen:{},commentsUnread:0,privateReplies:{},instagramSyncedAt:{},syncingInstagram:!1,instagramAvailable:!1,instagramAccounts:[]},sync:{insightsPulledAt:{to:"local",key:"social_insights_pulled_at"},commentsSeen:{to:"local",key:"social_comments_seen"},privateReplies:{to:"local",key:"social_private_replies"},instagramSyncedAt:{to:"local",key:"social_instagram_synced_at"}},_instagram:null,_commentResources:new Map,_commentsInbox:null,_syncing:null,_inboxWatch:new Map,_editFlushers:new Map,_reconciling:null,_reconcileAgain:!1,_reconcileTimer:0,_autoPullAt:0,async connected(){this.$own([()=>{clearTimeout(this._reconcileTimer);for(let t of this._inboxWatch.values())t();this._inboxWatch.clear(),this._commentsInbox?.dispose();for(let t of this._commentResources.values())t.dispose()},this.$state.subscribe("scope",()=>this._commentsInbox?.invalidate())]);let e=await ec();e&&(this._instagram=e,await e.$ready.catch(()=>{}),e.available&&(this.instagramAvailable=!0,this.instagramAccounts=[...e.accounts],this.$own([e.$state.subscribe("available",t=>{this.instagramAvailable=!!t}),e.$state.subscribe("accounts",t=>{this.instagramAccounts=Array.isArray(t)?[...t]:[],this._queueReconcile()}),e.$state.subscribe("queue",()=>this._queueReconcile())]),this._queueReconcile()))},available(){return this.instagramAvailable&&!!this._instagram},_requireInstagram(){if(!this.available()||!this._instagram)throw new Error("This app does not include Instagram publishing.");return this._instagram},accountFor(e){return!e?.instagramAccountId||!this.available()||!this._instagram?null:this._instagram.account(e.instagramAccountId)},connection(e){let t=this.accountFor(e);return t?t.status==="active"?"connected":t.status:"none"},hasConnectedProfiles(){return this.available()&&ie().some(e=>this.connection(e)==="connected")},_connectedProfile(e){let t=ie().find(s=>s.id===e);if(!t)throw new Error("Profile not found.");if(!t.instagramAccountId||this.connection(t)!=="connected")throw new Error("This profile is not connected to Instagram.");return{profile:t,accountId:t.instagramAccountId}},async connectInstagram({profileId:e=null}={}){let t=this._requireInstagram();return this.linkProfile(e,await t.connect())},async connectInstagramWithToken(e,t){let s=this._requireInstagram();return this.linkProfile(e,await s.connectWithToken(t))},async replaceInstagramToken(e,t){let s=this._requireInstagram(),n=ie().find(r=>r.id===e);if(!n?.instagramAccountId)throw new Error("This account is not connected to Instagram yet.");return this.linkProfile(e,await s.connectWithToken(t,{accountId:n.instagramAccountId}))},async linkProfile(e,t){let s=ie(),n=nc(t.username),r=s.find(u=>u.id===e)??s.find(u=>u.instagramAccountId===t.id)??s.find(u=>u.platform==="instagram"&&nc(u.handle)===n)??null,i=r&&await qe(r.id)||At({platform:"instagram"}),o=new Date().toISOString(),a=t.followersCount,c=await this.saveProfile({...i,platform:"instagram",handle:t.username,displayName:t.name||i.displayName||t.username,avatar:t.profilePictureUrl||i.avatar,instagramAccountId:t.id,connectedAt:o,...typeof a=="number"?{followerSnapshots:[...i.followerSnapshots??[],{at:o,count:a}]}:{}});return this._queueReconcile(),c},async refreshProfile(e){let t=this._requireInstagram(),{accountId:s}=this._connectedProfile(e);return this._recordProfile(e,await t.refreshAccount(s))},async _recordProfile(e,t,s={},n=null){let r=n??await qe(e);if(!r)return null;let i=t?.followersCount;return this.saveProfile({...r,...t?.profilePictureUrl?{avatar:t.profilePictureUrl}:{},...typeof i=="number"?{followerSnapshots:[...r.followerSnapshots,{at:new Date().toISOString(),count:i}]}:{},...s})},async disconnectInstagram(e){let t=this._requireInstagram(),s=await qe(e);if(!s)throw new Error("Profile not found.");let n=s.instagramAccountId,r=ie().some(o=>o.id!==e&&o.instagramAccountId===n);n&&!r&&t.account(n)&&await t.disconnect(n);let i=await this.saveProfile({...s,instagramAccountId:null,connectedAt:null});return this._queueReconcile(),i},async enableMessages(e){let t=this._requireInstagram(),s=await t.enableMessages(e);return s||(this.instagramAccounts=[...t.accounts]),s},holdPostEdits(e,t){return this._editFlushers.set(e,t),()=>{this._editFlushers.get(e)===t&&this._editFlushers.delete(e)}},async flushPostEdits(e){await this._editFlushers.get(e)?.()},async schedulePost(e){await this.flushPostEdits(e);let t=await Te(e);if(!t)throw new Error("Post not found.");if(t.status==="posted")throw new Error("This post is already published.");let s=gt(t,"scheduled");if(Date.parse(s.scheduledAt||"")<Date.now())throw new Error("The time under When has passed. Pick a later one.");return s===t?t:this.savePost(s)},blockers(e,t){let s=ie().find(n=>n.id===t);return s?wi({post:e,profile:s,account:this.accountFor(s)}):["The account is not in this workspace."]},quota(e){return ce((async()=>{throw new Error("The publishing limit is unavailable through the Instagram tool.")}),{name:`social:quota:${e}`,ready:!1})},async _loadMedia(e){let t=[];for(let r of e.assets){let i=await qt(r);if(!i)throw new Error(`Could not read ${_f(r)}.`);t.push({blob:i,mime:rc(r,i)})}let s=Nn(e)==="reel"?e.coverUri:null,n=s?await qt(s):null;return{items:t,cover:s&&n?{blob:n,mime:rc(s,n)}:null}},_trackPublish(e,t){let s={...this.publishing};t?s[e]=t:delete s[e],this.publishing=s},async publishPost(e,{profileIds:t,onProgress:s}={}){let n=this._requireInstagram();await this.flushPostEdits(e);let r=await Te(e);if(!r)throw new Error("Post not found.");let i=ie(),o=!!t?.length,a=t?.length?t:r.profileIds.filter(f=>!r.publications[f]?.mediaId),c=[];for(let f of a){let y=i.find(I=>I.id===f);if(!y||!o&&this.connection(y)!=="connected")continue;let w=this.blockers(r,y.id);if(w.length)throw new Error(w[0]);let A=this.accountFor(y);if(!A)throw new Error("Connect the Instagram account first.");if(n.queue.some(I=>I.id===zn(r.id,A.id)&&I.status==="publishing"))throw new Error("This post is publishing on schedule right now.");c.push({profile:y,account:A})}if(!c.length)throw new Error("Connect an Instagram account to this post first.");let u=await this._loadMedia(r),p={},b=[];try{for(let{profile:f,account:y}of c){this._trackPublish(r.id,{profileId:f.id,stage:"hosting"});try{let w=n.queue.find(g=>g.id===zn(r.id,y.id)&&g.status==="queued");w&&await n.cancel(w.id);let A=xi({post:r,profile:f,account:y,...u}),I=await n.publishNow(A),h=Hl("done");s?.({step:"done",profileId:f.id,stage:h});let m=await this.writePublication(r.id,f.id,{mediaId:I.mediaId,permalink:I.permalink,publishedAt:new Date().toISOString(),kind:A.kind});m&&(p[f.id]=m),this._notify("success","Published on Instagram",`${r.title} on @${f.handle}.`)}catch(w){b.push(w);let A=await this.writePublication(r.id,f.id,{error:Dt(w)});A&&(p[f.id]=A),this._notify("error","Publishing failed",`${r.title} on @${f.handle}: ${Dt(w)}`)}}}finally{this._trackPublish(r.id,null)}if(b.length)throw b[0];return p},async writePublication(e,t,s){let n=await Te(e);if(!n)return null;let r={...n.publications[t],...s},i={...n,publications:{...n.publications},postedUrls:{...n.postedUrls}};s.mediaId?(Object.assign(r,{jobId:null,dueAt:null,error:null}),i.status="posted",i.postedAt=n.postedAt||s.publishedAt||new Date().toISOString(),s.permalink&&(i.postedUrls[t]=s.permalink)):s.error&&(Object.assign(r,{jobId:null,dueAt:null}),Object.entries(n.publications).some(([a,c])=>a!==t&&c.mediaId)||(i.status="failed"));let o=Object.fromEntries(Object.entries(r).filter(([,a])=>a!=null));return Object.keys(o).length?i.publications[t]=o:delete i.publications[t],await this.savePost(i),i.publications[t]??null},_queueReconcile(){clearTimeout(this._reconcileTimer),this._reconcileTimer=globalThis.setTimeout(()=>{this._reconcileTimer=0,this.reconcileJobs().catch(e=>console.warn("[social] syncing posts with the Instagram queue failed:",Dt(e))).then(()=>this._autoPullInsights())},bf)},reconcileJobs(){if(!this.available())return Promise.resolve(ki());if(this._reconciling)return this._reconcileAgain=!0,this._reconciling;let e=async()=>{try{let t=ki();do{this._reconcileAgain=!1;let s=await this._reconcilePass();for(let n of Object.keys(t))t[n]+=s[n]}while(this._reconcileAgain);return t}finally{this._reconciling=null}};return this._reconciling=e(),this._reconciling},async _reconcilePass(){let e=this._requireInstagram(),t=ki(),s=Date.now(),n=new Map(e.queue.map(c=>[c.id,c])),r=new Map(ie().map(c=>[c.id,c])),i=Pe(),o=new Set;for(let c of i)for(let u of c.profileIds){let p=r.get(u),b=c.publications[u]||{};if(!p||p.platform!=="instagram"||b.mediaId)continue;let{keep:f,change:y}=await this._reconcileTarget(c,p,b,n,s);f&&o.add(f),y&&t[y]++}let a=new Set(i.map(c=>c.id));for(let c of e.queue)c.status==="queued"&&c.ref&&a.has(c.ref)&&c.id===zn(c.ref,c.accountId)&&!o.has(c.id)&&(await e.cancel(c.id),t.cancelled++);return t},async _reconcileTarget(e,t,s,n,r){let i=this._requireInstagram(),o=this.accountFor(t),a=o?zn(e.id,o.id):null,c=s.jobId&&n.get(s.jobId)||a&&n.get(a)||null,u=!!c&&c?.id===s.jobId;if(c?.status==="published"&&c.result)return await this.writePublication(e.id,t.id,{mediaId:c.result.mediaId,permalink:c.result.permalink,publishedAt:c.updatedAt,kind:c.request.kind}),{change:"published"};if(c?.status==="publishing")return{keep:c.id};let p=!!c&&u&&c?.status==="failed"&&c.lastError?.kind==="expired-media";if(c&&u&&c.status==="failed"&&!p)return await this.writePublication(e.id,t.id,{error:c.lastError?.message||"Publishing failed."}),{change:"failed"};let b=e.status==="scheduled"?Date.parse(e.scheduledAt||""):Number.NaN;if(!Number.isFinite(b))return(s.jobId||s.dueAt)&&await this.writePublication(e.id,t.id,{jobId:null,dueAt:null}),{};if(!a||!o||o.status!=="active")return{};let f=new Date(b).toISOString(),y=u&&s.dueAt?s.dueAt:c?.dueAt;if(c?.status==="queued"&&c.id===a&&y&&kf(y,f))return(s.jobId!==a||s.dueAt!==f||s.error)&&await this.writePublication(e.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a};for(let w of new Set([s.jobId,a])){let A=w?n.get(w):null;A&&(A.status==="queued"&&await i.cancel(A.id),await i.remove(A.id))}if(!p&&b<r-(s.jobId&&!c?0:xf))return await this.writePublication(e.id,t.id,{error:sc}),this._notify("error","Scheduled post missed",`${e.title} on @${t.handle}. ${sc}`),{change:"failed"};try{let w=await Te(e.id);if(!w)return{};let A=wi({post:w,profile:t,account:o});if(A.length)throw new Error(A[0]);let I=xi({post:w,profile:t,account:o,...await this._loadMedia(w)}),h=p?new Date(Math.max(b,r)).toISOString():f;return await i.schedule(I,h,{id:a,ref:w.id}),await this.writePublication(w.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a,change:"enqueued"}}catch(w){return await this.writePublication(e.id,t.id,{error:Dt(w)}),this._notify("error","Could not schedule the post",`${e.title} on @${t.handle}: ${Dt(w)}`),{change:"failed"}}},async syncInstagram(e=null,{limit:t=200}={}){let s=this._requireInstagram(),n=e?[this._connectedProfile(e)]:ie().filter(o=>this.connection(o)==="connected").map(o=>this._connectedProfile(o.id)),r=0,i=0;for(let{profile:o,accountId:a}of n){let c=Pe(),u,p=0;do{let b=await s.media(a,{limit:Math.min(t-p,50),...u?{after:u}:{}});for(let f of b.data){let y=Kl(f,o),w=Yl(c,f);if(!w){c=[...c,await this.savePost(bt(y))],r++;continue}i++;let A=y.publications?.[o.id];A&&!Object.values(w.publications).some(I=>I.mediaId===f.id)&&await this.writePublication(w.id,o.id,A)}p+=b.data.length,u=b.after??void 0}while(u&&p<t)}return{created:r,matched:i}},syncRecent({force:e=!1,limit:t=50}={}){if(this._syncing)return this._syncing;let s=Date.now(),n=this.available()?this.scopedProfiles().filter(i=>this.connection(i)==="connected"&&(e||!(s-Date.parse(this.instagramSyncedAt[i.id]||"")<wf))):[];if(!n.length)return Promise.resolve({created:0,matched:0});this.syncingInstagram=!0;let r=async()=>{let i=0,o=0;try{for(let a of n){let c=await this.syncInstagram(a.id,{limit:t});i+=c.created,o+=c.matched,this.instagramSyncedAt={...this.instagramSyncedAt,[a.id]:new Date().toISOString()}}}finally{this.syncingInstagram=!1,this._syncing=null,this._commentsInbox?.invalidate()}return{created:i,matched:o}};return this._syncing=r(),this._syncing},async pullInsights({profileIds:e}={}){let t=this._requireInstagram(),s=Date.now(),n=new Date(s).toISOString(),r=e?.length?new Set(e):null,i=ie().filter(c=>(!r||r.has(c.id))&&this.connection(c)==="connected"),o=[],a=0;for(let c of i){let u=c.instagramAccountId;try{let p=await Cs(c.id),b=Date.parse(p.pulledAt||""),f=new Date(Math.max(Number.isFinite(b)?b-_i:0,s-yf)),y=await t.insights(u,{since:f});await Zl(c.id,Gl(y),n),await this._recordProfile(c.id,t.account(u),{insightsPulledAt:n},c),a++}catch(p){o.push(p),console.warn(`[social] pulling insights for @${c.handle} failed:`,Dt(p))}}if(!a&&o.length)throw o[0];return a&&(this.insightsPulledAt=n),{posts:0,profiles:a}},async _autoPullInsights(){let e=Date.now(),t=Date.parse(this.insightsPulledAt||"");if(Number.isFinite(t)&&e-t<tc||e-this._autoPullAt<tc||!this.hasConnectedProfiles())return null;this._autoPullAt=e;try{return await this.pullInsights()}catch(s){return console.warn("[social] pulling Instagram insights failed:",Dt(s)),null}},_commentTarget(e,t){let s=Pe().find(r=>r.id===e)?.publications[t]?.mediaId,n=ie().find(r=>r.id===t)?.instagramAccountId;return s&&n?{mediaId:s,accountId:n}:null},comments(e,t){let s=this._commentTarget(e,t);if(!s)return null;let n=this._commentResources.get(s.mediaId);if(n)return n;let r=ce(async()=>{let i=this._requireInstagram(),o=[],a;do{let c=await i.comments(s.mediaId,a?{after:a}:{},s.accountId);o.push(...c.data),a=c.after??void 0}while(a&&o.length<$f);return o},{name:`social:comments:${s.mediaId}`,ready:!1,eager:!1});return this._commentResources.set(s.mediaId,r),r},async replyComment(e,t,s,n){throw new Error(Ms)},async createComment(e,t,s){throw new Error(Ms)},async hideComment(e,t,s,n=!0){throw new Error(Ms)},async deleteComment(e,t,s){throw new Error(Ms)},async setCommentsEnabled(e,t,s){throw new Error(Ms)},async replyPrivately(e,t,s,n){let r=this._requireInstagram(),i=this._commentTarget(e,t);if(!i)throw new Error("This post is not published on that account.");let o=await r.sendMessage(i.accountId,{comment_id:s},n);return this.privateReplies={...this.privateReplies,[s]:new Date().toISOString()},this._commentsInbox?.invalidate(),o},commentTargets(){if(!this.available())return[];let e=Date.now(),t=new Map(ie().filter(n=>this.connection(n)==="connected").map(n=>[n.id,n])),s=[];for(let n of Pe())if(this.inScope(n))for(let[r,i]of Object.entries(n.publications)){let o=t.get(r),a=Date.parse(i.publishedAt||n.postedAt||"");!o||!i.mediaId||this.scope!=="all"&&r!==this.scope||Number.isFinite(a)&&e-a<=vf&&s.push({post:n,profile:o})}return s},commentsInbox(){if(this._commentsInbox)return this._commentsInbox;let e=ce(()=>this._loadCommentsInbox(),{name:"social:comments-inbox",ready:!1});return this._commentsInbox=e,e},async _loadCommentsInbox(){let e=this.commentTargets(),t={},s=[];if(await Promise.all(e.map(async({post:r,profile:i})=>{let o=this.comments(r.id,i.id);if(o){this._watchComments(o);try{t[yi(r.id,i.id)]=await o.ensure()}catch(a){s.push(a)}}})),s.length&&s.length===e.length)throw s[0];let n=Fl(jl(e,t,{privateReplies:this.privateReplies}));return this.commentsUnread=n.unanswered,n},_watchComments(e){if(this._inboxWatch.has(e))return;let t={first:!0};this._inboxWatch.set(e,e.subscribe(()=>{t.first?t.first=!1:this._commentsInbox?.invalidate()}))},async refreshCommentsInbox(){let e=this.commentsInbox();return await Promise.allSettled(this.commentTargets().map(({post:t,profile:s})=>this.comments(t.id,s.id)?.refresh())),e.refresh()},async checkComments(e,t){this._requireInstagram();let s=this._commentTarget(e,t),n=this.comments(e,t);if(!s||!n)return[];let r=await n.refresh(),i=this.commentsSeen[s.mediaId]||null,o=$i(r,i),a=Sf(r);if(a&&a!==i&&(this.commentsSeen={...this.commentsSeen,[s.mediaId]:a}),i&&o.length){let c=Pe().find(u=>u.id===e)?.title||"A post";this._notify("info",o.length===1?"1 new comment":`${o.length} new comments`,c)}return o},_notify(e,t,s){N.notify({title:t,body:s,kind:e==="warn"?"warning":e})}};var Et=e=>Date.parse(String(e||"").replace(/([+-]\d{2})(\d{2})$/,"$1:$2")),Zt=e=>[...e?.messages?.data??[]].sort((t,s)=>(Et(t.created_time)||0)-(Et(s.created_time)||0)),Si=(e,t)=>!!e.from?.id&&e.from?.id!==t,Ai=(e,t,s=Date.now())=>{let n=Number.NEGATIVE_INFINITY;for(let i of e)Si(i,t)&&(n=Math.max(n,Et(i.created_time)||Number.NEGATIVE_INFINITY));if(!Number.isFinite(n))return{open:!1,closesAt:null};let r=n+864e5;return{open:s<r,closesAt:new Date(r).toISOString()}};var ac=e=>{if(!e)return"";if(e.message)return e.message;let t=e.attachments?.data[0];return t?t.video_data?"Video":t.image_data?"Photo":"Attachment":""};var Af=(e,t,s="")=>{let n=s.replace(/^@+/,"").toLowerCase(),r=o=>!!o?.id&&o?.id!==t&&(!n||String(o?.username||"").toLowerCase()!==n),i=(e?.participants?.data??[]).find(r)??Zt(e).map(o=>o.from).find(r);return{id:i?.id??"",username:i?.username??""}},Tf=(e,t,s="")=>{let n=s.replace(/^@+/,"").toLowerCase();return(n?e?.participants?.data.find(i=>String(i.username||"").toLowerCase()===n):void 0)?.id||t},Os=e=>Et(e.updated_time)||Et(Zt(e).at(-1)?.created_time)||0,lc=e=>[...e].sort((t,s)=>Os(s)-Os(t));var cc=({profile:e,accountId:t,conversation:s,done:n,now:r=Date.now()})=>{let i=Tf(s,t,e.handle),o=Zt(s),a=o.at(-1)??null;return{profileId:e.id,profile:e,selfId:i,conversation:s,other:Af(s,i,e.handle),last:a,inbound:!!(a&&Si(a,i)),window:Ai(o,i,r),done:n}},Ti=(e,t)=>{let s=new Set(t),n=e.map(r=>r.done===s.has(r.conversation.id)?r:{...r,done:s.has(r.conversation.id)});return{items:n,open:n.filter(r=>!r.done).length}},dc=(e,t,s)=>{let n=s?Et(s):Number.NEGATIVE_INFINITY;return e.filter(r=>Si(r,t)&&Et(r.created_time)>n)};var uc=50,If="id,updated_time,participants,messages.limit(10){id,created_time,from,to,message,attachments}",Df="The reply window closed 24 hours after their last message. Instagram lets you answer once they write again.",Ef=e=>e instanceof Error?e.message:String(e),pc=(e,t)=>`${e}:${t}`,hc={props:{messagesDone:[],messagesSeen:{},messagesOpen:0},sync:{messagesDone:{to:"local",key:"social_messages_done"},messagesSeen:{to:"local",key:"social_messages_seen"}},_conversationResources:new Map,_threadResources:new Map,_inbox:null,_inboxKey:"",async connected(){this.$own([()=>{for(let e of[...this._conversationResources.values(),...this._threadResources.values()])e.dispose();this._inbox?.dispose()},this.$state.subscribe("scope",()=>this._watchInbox()),this.$state.subscribe("profiles",()=>this._watchInbox()),this.$state.subscribe("instagramAccounts",()=>this._watchInbox())])},_watchInbox(){let e=this.messagingProfiles().map(t=>`${t.id}:${t.instagramAccountId}`).join(",");e!==this._inboxKey&&(this._inboxKey=e,this._inbox?.invalidate())},messagesAvailable(e){return!e?.instagramAccountId||this.connection(e)!=="connected"?!1:this._instagram?.canMessage(e.instagramAccountId)??!1},messagingProfiles(){return this.available()?this.scopedProfiles().filter(e=>this.messagesAvailable(e)):[]},conversations(e){let t=this._conversationResources.get(e);if(t)return t;let s=ce(async()=>{let n=this._requireInstagram(),{accountId:r}=this._connectedProfile(e),i=[],o;do{let a=await n.messages(r,{fields:If,...o?{after:o}:{}});i.push(...a.data),o=a.after??void 0}while(o&&i.length<uc);return lc(i.slice(0,uc))},{name:`social:conversations:${e}`,ready:!1});return this._conversationResources.set(e,s),s},conversation(e,t){let s=pc(e,t),n=this._threadResources.get(s);if(n)return n;let r=ce(async()=>{let i=this._requireInstagram(),{accountId:o}=this._connectedProfile(e);return await i.conversation(o,t)},{name:`social:conversation:${s}`,ready:!1});return this._threadResources.set(s,r),r},messagesInbox(){if(this._inbox)return this._inbox;let e=ce(async()=>{let t=Date.now(),s=[],n=[];for(let i of this.messagingProfiles())try{let o=await this.conversations(i.id).refresh(),a=String(i.instagramAccountId);for(let c of o)s.push(cc({profile:i,accountId:a,conversation:c,done:!1,now:t}))}catch(o){n.push({profileId:i.id,handle:i.handle,message:Ef(o)})}s.sort((i,o)=>Os(o.conversation)-Os(i.conversation));let r=Ti(s,this.messagesDone);return this.messagesOpen=r.open,{...r,errors:n}},{name:"social:messages",ready:!1});return this._inbox=e,e},async refreshMessages(){for(let e of this._threadResources.values())e.invalidate();await this.messagesInbox().refresh()},async sendMessage(e,t,s){let n=this._requireInstagram(),r=s.trim();if(!r)throw new Error("Write a message to send.");let{accountId:i}=this._connectedProfile(e),o=this._inbox?.peek()?.items.find(u=>u.profileId===e&&u.other.id===t)??null,a=o?this._threadResources.get(pc(e,o.conversation.id))?.peek():void 0;if(o&&!Ai(Zt(a??o.conversation),o.selfId).open)throw new Error(Df);let c=await n.sendMessage(i,t,r);return o&&await this.conversation(e,o.conversation.id).refresh(),await this.messagesInbox().refresh(),c},markConversationDone(e){this.messagesDone.includes(e)||(this.messagesDone=[...this.messagesDone,e]),this._applyDone()},reopenConversation(e){this.messagesDone=this.messagesDone.filter(t=>t!==e),this._applyDone()},_applyDone(){let e=this._inbox,t=e?.peek();if(!e||!t)return;let s=Ti(t.items,this.messagesDone);this.messagesOpen=s.open,e.mutate(()=>({...t,...s}))},async checkMessages(){if(!this.available())return[];await this.refreshMessages();let e=this.messagesInbox().peek();if(!e)return[];let t=!Object.keys(this.messagesSeen).length,s={...this.messagesSeen},n=[],r=[];for(let i of e.items){let o=i.conversation.id,a=dc(Zt(i.conversation),i.selfId,s[o]),c=a.at(-1);if(c?.created_time&&(s[o]=c.created_time,!t)){for(let u of a)n.push({handle:i.other.username,message:u});i.done&&r.push(o)}}if(Object.keys(s).some(i=>s[i]!==this.messagesSeen[i])&&(this.messagesSeen=s),r.length&&(this.messagesDone=this.messagesDone.filter(i=>!r.includes(i)),this._applyDone()),n.length){let i=[...new Set(n.map(c=>c.handle).filter(Boolean))],o=n[n.length-1],a=i.length===1?`@${i[0]}: ${ac(o.message)}`:`From ${i.map(c=>`@${c}`).join(", ")}`;this._notify("info",n.length===1?"1 new message":`${n.length} new messages`,a)}return n.map(i=>i.message)}};var mc="file:///media/_social/";var Cf=dt({name:"social",mixins:[oc,hc],props:{posts:[],profiles:[],experiments:[],scope:"all",savedReplies:[]},sync:{scope:{to:"local",key:"social_scope"}},async connected(){this.$own([pe.on(()=>this.refresh()),re(be,()=>this.refresh()),this.$state.subscribe("profiles",()=>{this.profiles.length&&!this.scopeProfile()&&(this.scope="all")})])},setScope(e){return this.scope=e!=="all"&&this.profiles.some(t=>t.id===e)?e:"all",this.scope},scopeProfile(){return this.scope==="all"?null:this.profiles.find(e=>e.id===this.scope)??null},inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},scopedPosts(){return this.posts.filter(e=>this.inScope(e))},scopedProfiles(){let e=this.scopeProfile();return e?[e]:this.profiles},scopedExperiments(){if(this.scope==="all")return this.experiments;let e=new Set(this.scopedPosts().map(t=>t.experimentId).filter(Boolean));return this.experiments.filter(t=>e.has(t.id))},async saveReply({id:e,title:t,text:s}){let n=await this.getSettings(),r={id:e||`reply_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,title:t,text:s},o=n.savedReplies.some(a=>a.id===r.id)?n.savedReplies.map(a=>a.id===r.id?r:a):[...n.savedReplies,r];return await this.saveSettings({...n,savedReplies:o}),this.savedReplies=o,r},async removeReply(e){let t=await this.getSettings(),s=t.savedReplies.filter(n=>n.id!==e);await this.saveSettings({...t,savedReplies:s}),this.savedReplies=s},async refresh(){if(!(await Z()).ready)return this.posts;await Dn(),this.posts=Pe(),this.profiles=ie(),this.experiments=bi();let e=await this.getSettings();return this.savedReplies=e.savedReplies,this.posts},listPosts(){return Pe()},listProfiles(){return ie()},listExperiments(){return bi()},getPost(e){return Te(e)},getProfile(e){return qe(e)},getExperiment(e){return Il(e)},newPost(e){return bt(e)},newProfile(e){return At(e)},newExperiment(e){return Pn(e)},async savePost(e){let t=await mt(e);return await this.refresh(),t},async saveProfile(e){let t=await ft(e);return await this.refresh(),t},async saveExperiment(e){let t=await On(e);return await this.refresh(),t},async deletePost(e){await kl(e),await this.refresh()},async deleteProfile(e){await Mn(e),await this.refresh()},async deleteExperiment(e){await Dl(e),await this.refresh()},setPostStatus(e,t){return gt(e,t)},async logFollowerCount(e,t){let s=await $l(e,t);return await this.refresh(),s},getActiveProfile(){return Cn()},findPostByCarousel(e){return El(e)},postsAbout(e){return Pe().filter(t=>t.about.includes(e))},captionForPlatform(e,t){return Sl(e,t)},slideCaption(e,t){return Al(e,t)},migrateProfilesToAccounts(){return _l()},platforms(){return We},platform(e){return G(e)},statusList(){return He},status(e){return It(e)},verdicts(){return mi},verdictMeta(e){return Tl(e)},latestSnapshot(e){return F(e)},engagementRate(e){return Re(e)},metricsDue(e,t){return Ie(e,t)},contentKind(e){return Ds(e)},buildCuts(e){return Es(e,fe())},experimentSummary(e,t){return Ol(e,t)},kpis(e){return Ln(e,fe())},compactNumber(e){return K(e)},formatER(e){return nt(e)},objectiveMetric(e){return Tt(e)},getSettings(){return mn()},async saveSettings(e){return fn(e)},resolveCta(e,t){return Ka(e,t)},defaultSettings(){return Ha},defaultElementToggles(){return Wa},createTrialVariants(){return Promise.resolve(null)},async fetchPostStats(e,t){return{}},async importerAvailable(e){return!1},socialRoot(){return mc}}),_=Cf;var Ei=864e5,Mf=36e5,Of="2024-01-01",Pf="16:00",Rf=500,Ci=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],bc=e=>{let[t,s,n]=e.split("-").map(Number);return Math.round(Date.UTC(t,s-1,n)/Ei)},fc=e=>new Date(e*Ei).toISOString().slice(0,10),gc=e=>new Date(e*Ei).getUTCDay(),Lf=(e,t)=>new Date(Date.UTC(e,t+1,0)).getUTCDate(),Nf=e=>e.tz||Intl.DateTimeFormat().resolvedOptions().timeZone,Ii=e=>/^\d{1,2}:\d{2}$/.test(e.time||"")?e.time:Pf,Di=e=>{let t=Number(e.weekday);return Number.isInteger(t)&&t>=0&&t<=6?t:5},zf=(e,t)=>{if(gc(t)!==Di(e))return!1;if(e.every!=="2-weeks")return!0;let s=bc(e.anchor||Of),n=s+(Di(e)-gc(s)+7)%7;return t>=n&&(t-n)%14===0},jf=(e,t,s)=>{let n=Lf(t,s);if(e.day==="last")return n;let r=Number(e.day);return Math.min(Number.isInteger(r)&&r>=1?r:1,n)},Ps=(e,t)=>{if(!e||e.every==="after-event")return null;let s=Date.parse(t),n=Nf(e),r=Ii(e),i=bc(et(new Date(s).toISOString(),n).date);if(e.every==="month"){let[o,a]=fc(i).split("-").map(Number);for(let c=0;c<14;c++){let u=o+Math.floor((a-1+c)/12),p=(a-1+c)%12,b=`${u}-${String(p+1).padStart(2,"0")}-${String(jf(e,u,p)).padStart(2,"0")}`,f=Ue(b,r,n);if(f&&Date.parse(f)>s)return f}return null}for(let o=i-1;o<=i+15;o++){if(!zf(e,o))continue;let a=Ue(fc(o),r,n);if(a&&Date.parse(a)>s)return a}return null},Mi=(e,t,s)=>{let n=Date.parse(s),r=[],i=Ps(e,new Date(Date.parse(t)-1).toISOString());for(;i&&Date.parse(i)<n&&r.length<Rf;)r.push(i),i=Ps(e,i);return r},yc=(e,t)=>new Date(Date.parse(e)-(Number(t)||0)*Mf).toISOString(),Ff=e=>{let t=e%100;return t>=11&&t<=13?`${e}th`:`${e}${["th","st","nd","rd"][e%10]||"th"}`},vc=e=>{if(!e)return"";if(e.every==="after-event")return"After each event";if(e.every==="month")return e.day==="last"?"Monthly on the last day":`Monthly on the ${Ff(Number(e.day)||1)}`;let t=Ci[Di(e)];return e.every==="2-weeks"?`Every other ${t} ${Ii(e)}`:`Every ${t} ${Ii(e)}`},wc=(e,t)=>et(e,t||Intl.DateTimeFormat().resolvedOptions().timeZone).date;var xc={complete:{from:["listed"],to:"filled"},incomplete:{from:["filled"],to:"listed"},start:{from:["listed","filled"],to:"rendering"},defer:{from:["rendering"],to:"listed"},render:{from:["rendering"],to:"rendered"},auto:{from:["rendering"],to:"approved"},approve:{from:["rendered"],to:"approved"},unapprove:{from:["approved"],to:"rendered"},publish:{from:["approved"],to:"published"},skip:{from:["listed","filled"],to:"skipped"},fail:{from:["rendering"],to:"failed"},retry:{from:["failed"],to:"rendering"},refill:{from:["rendered","approved"],to:"rendering"}},$c=["listed","filled","rendering","rendered","approved","published","skipped","failed"],kc=(e,t)=>!!xc[t]?.from.includes(e),De=(e,t,s={})=>{let n=xc[t];if(!n)throw new Error(`unknown edition event "${t}"`);if(!n.from.includes(e.status))throw new Error(`an edition that is ${e.status} cannot ${t}`);return{...e,...s,status:n.to,updatedAt:s.updatedAt||new Date().toISOString()}},Ct=(e,t={})=>({at:e,ideaId:t.ideaId??null,inputs:t.inputs??{},projects:[],renders:{},postId:null,status:"listed",startedAt:null,notifiedAt:null,error:null,updatedAt:t.updatedAt||new Date().toISOString()}),jn=e=>e!=="published"&&e!=="skipped",_c=e=>e.status==="rendered"||e.status==="failed"||e.status==="listed"&&!!e.notifiedAt,Sc={listed:{label:"Listed",variant:"default"},filled:{label:"Ready",variant:"info"},rendering:{label:"Rendering",variant:"info"},rendered:{label:"To review",variant:"warning"},approved:{label:"Approved",variant:"success"},published:{label:"Published",variant:"success"},skipped:{label:"Skipped",variant:"default"},failed:{label:"Failed",variant:"danger"}};var Fn="series",Ac="series",Vf=["week","2-weeks","month","after-event"],Xt=new Map,Tc=e=>`series://${e}`,Uf=()=>`ser_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,Bf=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48),Ri=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Vn=(e,t)=>e===""||e==null||!Number.isFinite(Number(e))?t:Number(e),qf=e=>{let t=Ri(e)?e:{};return{every:Vf.includes(String(t.every))?t.every:"week",weekday:Math.min(6,Math.max(0,Math.trunc(Vn(t.weekday,5)))),day:t.day==="last"?"last":Math.min(31,Math.max(1,Math.trunc(Vn(t.day,1)))),time:/^\d{1,2}:\d{2}$/.test(String(t.time||""))?String(t.time):"16:00",tz:String(t.tz||"")||Intl.DateTimeFormat().resolvedOptions().timeZone,anchor:/^\d{4}-\d{2}-\d{2}$/.test(String(t.anchor||""))?String(t.anchor):""}},oe=e=>typeof e=="string"&&e?e:null,Rs=e=>Ri(e)?e:{},Wf=e=>$c.includes(e),Hf=e=>{let t=Rs(e),s=Ct(new Date(String(t.at)).toISOString(),{updatedAt:oe(t.updatedAt)||void 0}),n=Array.isArray(t.projects)?t.projects.map(Rs).filter(r=>oe(r.slug)):[];return{...s,ideaId:oe(t.ideaId),inputs:Rs(t.inputs),projects:n.map(r=>({output:String(r.output||""),slug:String(r.slug)})),renders:Rs(t.renders),postId:oe(t.postId),status:Wf(t.status)?t.status:"listed",startedAt:oe(t.startedAt),notifiedAt:oe(t.notifiedAt),error:oe(t.error)}},Kf=e=>[...e].sort((t,s)=>Date.parse(t.at)-Date.parse(s.at)),yt=(e,t)=>({id:String(e.id||""),type:Ac,title:oe(e.title)||"Untitled series",accountId:oe(e.accountId),templateId:oe(e.templateId),kind:oe(e.kind),sourceId:oe(e.sourceId)||"list",sourceOptions:Rs(e.sourceOptions),cadence:qf(e.cadence),mode:e.mode==="auto"?"auto":"review",leadTimeHours:Vn(e.leadTimeHours,20),enabled:e.enabled!==!1,minItems:Math.max(0,Math.trunc(Vn(e.minItems,0))),nextAt:oe(e.nextAt),lastAt:oe(e.lastAt),editions:Kf(Array.isArray(e.editions)?e.editions.filter(s=>Ri(s)&&!Number.isNaN(Date.parse(String(s.at)))).map(Hf):[]),createdAt:oe(e.createdAt),updatedAt:oe(e.updatedAt),body:String(e.body||""),slug:t||oe(e.slug)||""}),Oi=e=>{let{slug:t,...s}=yt(e);return s},Li=async()=>{Xt.clear();for(let e of await tt(Fn)){if(e.kind!=="file"||!e.name.endsWith(".md"))continue;let t=await Y(`${Fn}/${e.name}`);if(t===null)continue;let s=de(t);s.type===Ac&&Xt.set(`${Fn}/${e.name.replace(/\.md$/,"")}`,s)}},Ls=()=>{let e=[...Xt.entries()].map(([t,s])=>yt(s,t));return e.sort((t,s)=>t.title.localeCompare(s.title)),e},Un=e=>[...Xt.entries()].find(([,t])=>t.id===e)?.[0]??null,Ns=async e=>{let t=Un(e);if(!t)return null;let s=await Y(`${t}.md`);return s===null?null:yt(de(s),t)},Yf=async(e,t)=>{let s=`${Fn}/${Bf(e)||t.replace(/_/g,"-")}`,n=s,r=2;for(;await Y(`${n}.md`);)n=`${s}-${r++}`;return n},Ic=(e={})=>yt({minItems:3,...e,id:e.id||Uf()}),Pi=(e,t)=>Xt.set(e,t),Gf=e=>Xt.delete(e),Dc=async e=>{if(!e?.id)throw new Error("series id required");let t=Un(e.id),s=new Date().toISOString();if(t){let i=Ae(`${t}.md`),o=await le.snapshot([i],`Edit ${e.title}`,async()=>{let a=Oi(e);return await ue(`${t}.md`,ke(a)),a});return Pi(t,o),yt(o,t)}let n=await Yf(e.title,e.id),r={...Oi(e),createdAt:e.createdAt||s,updatedAt:s};return await ue(`${n}.md`,ke(r)),Pi(n,r),yt(r,n)},Ee=async(e,t,s)=>{let n=Un(e);if(!n)throw new Error(`unknown series "${e}"`);let r=Ae(`${n}.md`),i=await le.snapshot([r],t,async()=>{let o=await Y(`${n}.md`),a=yt(o===null?{}:de(o),n),c=Oi(await s(a));return await ue(`${n}.md`,ke(c)),c});return Pi(n,i),yt(i,n)},Ec=async e=>{let t=Un(e);t&&(await le.snapshot([Ae(`${t}.md`)],"Delete series",()=>Wt(`${t}.md`)),Gf(t))};var Ni=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var Le=e=>e.id||e.key||"",Bn=e=>e.defaultValue!==void 0?e.defaultValue:e.default;var Zf=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Xf=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),Cc=(e,t)=>{let s=Le(e),n={name:s,label:e.label||Ni(s),type:Zf(e),required:!!e.required};if(e.placeholder&&(n.placeholder=e.placeholder),e.help&&(n.help=e.help),e.options&&(n.options=Xf(e.options)),Bn(e)!==void 0&&(n.defaultValue=Bn(e)),e.min!==void 0&&(n.min=e.min),e.step!==void 0&&(n.step=e.step),e.media&&(n.accept=e.media),e.type!=="list")return e.max!==void 0&&(n.max=e.max),n;n.itemFields=(e.itemSchema??[]).filter(o=>Le(o)).map(o=>Cc(o,t)),n.addLabel=t.addLabel??"Add",n.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let r=e.dataImporter,i=t.onImportClick;return r!==void 0&&r.length>0&&i!==void 0&&(n.actions=[{label:"Import",icon:"import",title:`Import data from ${r}`,onClick:()=>i(r)}]),n},qn=(e=[],t={})=>e.filter(s=>Le(s)).map(s=>Cc(s,t));var Wn=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),zi=(e,t)=>{let s=e;for(let n of Wn(t)){if(s==null||typeof s!="object")return;s=s[n]}return s},Mc=(e,t,s)=>{let n=Wn(t);if(!n.length)return e;let r=e;for(let i=0;i<n.length-1;i++){let o=n[i],a=r[o];(a==null||typeof a!="object")&&(r[o]=typeof n[i+1]=="number"?[]:{}),r=r[o]}return r[n[n.length-1]]=s,e};var Kn=e=>Wn(e).join("."),es=new Map,Oc={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},he=(e,t)=>{es.set(e,t)},Pc=e=>es.get(e);var Rc=e=>{let t=new Set,s=n=>{let r=n.cmsType||n.type,i=Oc[r]??(es.has(r)?[]:Oc.text);for(let o of i)t.add(o);if(n.type==="object")for(let o of n.fields||[])s(o);if(n.type==="array"){n.itemField&&s(n.itemField);for(let o of n.itemFields||[])s(o)}};for(let n of e)s(n);return t},Hn=(e,t,s=()=>{},n=l)=>(es.get(e.cmsType||e.type)||es.get("text"))(e,t,s,n),Ce=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let s=e.target;return s?.type==="checkbox"?!!s.checked:s?.value},Fi=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],tg=(e,t="")=>((s,n,r,i)=>i`
    <lc-input
      @input=${o=>r(Ce(o))}
      @change=${o=>r(Ce(o))}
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
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])he(e,tg(e,t));he("color",(e,t,s,n)=>n`
  <lc-color-picker
    @input=${r=>s(Ce(r))}
    @change=${r=>s(Ce(r))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Fi(e.options).map(r=>String(r.value))}
  ></lc-color-picker>
`);he("week-hours",(e,t,s,n)=>n`
  <lc-week-hours
    @change=${r=>s(Ce(r))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);he("textarea",(e,t,s,n)=>n`
  <lc-textarea
    @input=${r=>s(Ce(r))}
    @change=${r=>s(Ce(r))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);he("select",(e,t,s,n)=>n`
  <lc-select
    @change=${r=>s(Ce(r))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||P("lc-select","placeholder")}
    .options=${Fi(e.options)}
  ></lc-select>
`);he("multi-select",(e,t,s,n)=>n`
  <lc-select
    @change=${r=>s(Ce(r))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Fi(e.options)}
  ></lc-select>
`);var Lc=((e,t,s,n)=>n`
  <lc-checkbox
    @change=${r=>s(Ce(r))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);he("checkbox",Lc);he("switch",Lc);he("file",(e,t,s,n)=>n`
  <lc-file-upload
    @change=${r=>s(r.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);he("files",(e,t,s,n)=>n`
  <lc-file-upload
    @change=${r=>s(r.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    multiple
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${Array.isArray(t)?t:t==null?[]:[t]}
  ></lc-file-upload>
`);he("json",(e,t,s,n)=>n`
  <lc-textarea
    @input=${r=>s(Ce(r))}
    @change=${r=>s(Ce(r))}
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
`);var ji=(e,t,s,n,r)=>{let i=e.errors??{},o=i[Kn(t.name)],a={...t,errors:i};return o?r`
    <div class="form-field has-error">
      ${Hn(a,s,n,r)}
      <span class="form-error" role="alert">${o}</span>
    </div>
  `:Hn(a,s,n,r)};he("object",(e,t,s,n)=>{let r=(e.fields||[]).map(i=>ji(e,{...i,name:`${e.name}.${i.name}`},zi(t,i.name),o=>s({...t&&typeof t=="object"?t:{},[i.name]:o}),n));return e.collapsible?n`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${r}</div>
      </lc-accordion>
    `:n`
    <fieldset class="lc-form-group">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${r}
    </fieldset>
  `});he("array",(e,t,s,n)=>{let r=Array.isArray(t)?t:[],i=e.itemFields||[],o=!i.length&&e.itemField?e.itemField:null,a=()=>o?o.defaultValue??null:Object.fromEntries(i.map(f=>[f.name,f.defaultValue??null])),c=(f,y)=>s(r.map((w,A)=>A===f?y:w)),u=(f,y)=>{let w=f+y;if(w<0||w>=r.length)return;let A=[...r];[A[f],A[w]]=[A[w],A[f]],s(A)},p=e.max!=null&&r.length>=Number(e.max),b=e.emptyLabel??P("lc-field","nothingYet");return n`
    <fieldset class="lc-form-list">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${r.length===0&&b?n`<p class="lc-form-list-empty">${b}</p>`:""}
      ${r.map((f,y)=>n`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${o?ji(e,{...o,name:`${e.name}[${y}]`,label:o.label||""},f,w=>s(r.map((A,I)=>I===y?w:A)),n):i.map(w=>ji(e,{...w,name:`${e.name}[${y}].${w.name}`},zi(f,w.name),A=>c(y,{...f&&typeof f=="object"?f:{},[w.name]:A}),n))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${y===0}
              @click=${()=>u(y,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${y===r.length-1}
              @click=${()=>u(y,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>s(r.filter((w,A)=>A!==y))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${p||e.disabled}
          @click=${()=>s([...r,a()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(f=>n`
          <lc-button size="sm" ghost icon=${f.icon||D} title=${f.title||f.label}
            ?disabled=${e.disabled}
            @click=${()=>f.onClick?.(r)}>${f.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var sg=new Set(es.keys()),Nc=e=>sg.has(e.cmsType||e.type);he("media-uri",(e,t,s,n)=>n`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${r=>s(r.detail?.value)}
  ></library-uri-field>
`);var zc=(e,t,s,n={})=>l`
  <lc-form
    layout="stacked"
    .fields=${qn(e,n)}
    .data=${t||{}}
    @field-change=${r=>s(r.detail.name,r.detail.value)}
  ></lc-form>
`;var ng=["coverTitle","title"],jc=e=>e.creates?e.variables.find(t=>t.type==="list"&&Le(t))??null:null,rg=()=>z.templateKinds().filter(e=>jc(e)),Fc=e=>e.kind?z.templateKind(e.kind):null,Yn=e=>{let t=Fc(e);return t?jc(t):null},Vc=(e,t)=>{let s=e?t.inputs[Le(e)]:null;return Array.isArray(s)?s:[]},Uc=(e,t)=>{let s=e?.itemSchema?.map(Le).find(Boolean);return s?String(t?.[s]??"").trim()!=="":t!=null&&Object.values(t).some(n=>String(n??"").trim()!=="")},ig=(e,t)=>{let s=Yn(e);return Vc(s,t).filter(n=>Uc(s,n)).length},og=e=>String(Yn(e)?.label||"entries").toLowerCase(),ag={id:"list",label:"A list per edition",description:"Type in each edition's title and its entries: places, tips, picks.",icon:"list-ordered",kinds:()=>rg().map(e=>e.id),fields(e){let t=Yn(e),s=[{key:"title",label:"Edition title",type:"text",required:!0,placeholder:"5 bars in Copacabana"}];return t?[...s,{...t,default:[],itemSchema:(t.itemSchema||[]).filter(n=>!n.advanced)}]:s},editionLabel(e,t){return String(t.inputs.title||"").trim()||e.title},async ready(e,t){let s=Math.max(1,e.minItems||0),n=ig(e,t);return n>=s?{ok:!0}:{ok:!1,missing:`${n} of ${s} ${og(e)} filled`}},async inputs(e,t){let s=Fc(e),n=Yn(e),{title:r,...i}=t.inputs,o={...i};n&&(o[Le(n)]=Vc(n,t).filter(c=>Uc(n,c)));let a=s?ng.find(c=>s.variables.some(u=>Le(u)===c)):null;return a&&String(r||"").trim()&&(o[a]=String(r).trim()),o}},Bc=ag;var qc=Jr("studio.series.sources");var Wc=36e5,lg=24*Wc,cg=30*6e4,dg=3,ug=100*lg,ee=e=>new Date(e).toISOString(),Hc=e=>e instanceof Error?e.message:String(e),Ke=e=>console.warn("[series]",Hc(e)),pg=e=>/^\/?series\//.test(String(e?.path||"")),Ne=(e,t)=>e.editions.find(s=>Date.parse(s.at)===Date.parse(t))??null,vt=(e,t,s)=>{if(!Ne(e,t))throw new Error(`"${e.title}" has no edition at ${t}`);return{...e,editions:e.editions.map(n=>Date.parse(n.at)===Date.parse(t)?s(n):n)}},Gn=(e,t)=>{let s=Date.parse(t);return e.editions.filter(r=>jn(r.status)&&Date.parse(r.at)>s).sort((r,i)=>Date.parse(r.at)-Date.parse(i.at))[0]?.at??Ps(e.cadence,t)},hg=e=>!!e&&(e.status==="posted"||Object.values(e.publications||{}).some(t=>!!t?.mediaId)),Vi=()=>_.listPosts(),mg=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),fg=(e,t)=>{let s={startedAt:t,error:null};if(e.status==="rendering"){if(Date.parse(t)-Date.parse(e.startedAt||t)<cg)throw new Error("this edition is already rendering");return De(De(e,"fail",{error:"the last render stalled"}),"retry",s)}return De(e,{listed:"start",filled:"start",failed:"retry",rendered:"refill",approved:"refill"}[e.status]??"start",s)},gg=dt({name:"series",props:{series:[],busy:{},lastTickAt:""},sync:{lastTickAt:{to:"local",key:"series_tick_at"}},_list:null,_timer:0,async connected(){this._list=ce(async()=>(await Li(),Ls()),{name:"series:index",ready:!1,invalidateOn:pe,filter:(t,s)=>s!==pe||pg(t)});let e=globalThis.navigator?.webdriver===!0;e||(this._timer=window.setInterval(()=>this.tick().catch(Ke),Wc)),this.$own([this._list.subscribe(t=>{this.series=t??[]}),re(be,()=>this._list.refresh().catch(Ke)),li.on(()=>{this._list.refresh().then(()=>e?void 0:this.tick()).catch(Ke)}),()=>clearInterval(this._timer),()=>this._list.dispose()]),(await Z()).ready&&(await this._list.ensure(),await _.$ready,e||await this.tick().catch(Ke))},async refresh(){return(await Z()).ready?(await Li(),await this._list.refresh()??[]):this.series},listSeries(){return Ls()},getSeries(e){return Ns(e)},newSeries(e={}){return Ic({...e,cadence:{tz:z.audienceTz(),...e.cadence||{}}})},async saveSeries(e){let t=e.templateId&&!e.kind?await this._kindOf(e):e.kind,s=new Date().toISOString(),n=await Dc({...e,kind:t,nextAt:Gn(e,s)});return await this.refresh(),n},async deleteSeries(e){await Ec(e),await this.refresh()},sources(){return[Bc,...qc.items.value]},source(e){return this.sources().find(t=>t.id===e)??null},sourceKinds(e){return e?typeof e.kinds=="function"?e.kinds():e.kinds:[]},sourceFields(e){let t=this.source(e.sourceId)?.fields;return t?typeof t=="function"?t(e):t:[]},editionLabel(e,t){return this.source(e.sourceId)?.editionLabel(e,t)||e.title},describeCadence(e){return vc(e)},nextEdition(e,t=Date.now()){let s=Date.parse(ee(t)),n=e.editions.filter(i=>jn(i.status)&&Date.parse(i.at)>s);if(n.length)return n[0];let r=Ps(e.cadence,ee(t));return r?Ct(r):null},async ensureUpcoming(e,t=Date.now()){let s=ee(t),n=ee(Date.parse(s)+ug),r=this.source(e.sourceId),i=e.cadence.every==="after-event"?await r?.occurrences?.(e,s,n)??[]:Mi(e.cadence,s,n),o=new Set(e.editions.map(u=>Date.parse(u.at))),a=i.slice(0,dg).map(ee).filter(u=>!o.has(Date.parse(u)));if(!a.length)return e;let c=await Ee(e.id,"List upcoming editions",u=>{let p=new Set(u.editions.map(y=>Date.parse(y.at))),b=a.filter(y=>!p.has(Date.parse(y))).map(y=>Ct(y,r?.defaults?.(u,y)??{})),f=[...u.editions,...b].sort((y,w)=>Date.parse(y.at)-Date.parse(w.at));return{...u,editions:f,nextAt:Gn({...u,editions:f},s)}});return await this.refresh(),c},async edition(e,t){let s=await Ns(e);return s?Ne(s,ee(t)):null},async setEdition(e,t,s){let n=ee(t),r={...s};delete r.status,delete r.at;let i=new Date().toISOString(),o=await this._settle(await Ee(e,"Edit edition",a=>vt(a,n,c=>({...c,...r,updatedAt:i}))),n);return await this.refresh(),Ne(o,n)},async addEdition(e,t,s={}){let n=ee(t),r=await Ns(e);if(!r)throw new Error(`unknown series "${e}"`);if(Ne(r,n))return this.setEdition(e,n,s.inputs?{inputs:s.inputs}:{});let i=this.source(r.sourceId),o=new Date().toISOString(),a=await Ee(e,"Add edition",u=>{let p=Ct(n,{...i?.defaults?.(u,n)??{},...s}),b=[...u.editions,p].sort((f,y)=>Date.parse(f.at)-Date.parse(y.at));return{...u,editions:b,nextAt:Gn({...u,editions:b},o)}}),c=await this._settle(a,n);return await this.refresh(),Ne(c,n)},async _settle(e,t){let s=Ne(e,t),n=this.source(e.sourceId);if(!s||!n||s.status!=="listed"&&s.status!=="filled")return e;let{ok:r}=await n.ready(e,s),i=r&&s.status==="listed"?"complete":!r&&s.status==="filled"?"incomplete":null;return i?Ee(e.id,r?"Edition ready":"Edition incomplete",o=>vt(o,t,a=>kc(a.status,i)?De(a,i):a)):e},async _kindOf(e){return e.kind?e.kind:e.templateId?(await z.templateEntries()).find(t=>t.id===e.templateId)?.kind??null:null},_notify(e,t,s,n){let r=s==="warn"?"warning":s==="error"?"error":"info";N.notify({title:e,body:t,kind:r}),console.info(`[series] ${e} (${n}): ${t}`)},async fillEdition(e,t){let s=ee(t);if(this.busy[e])throw new Error(`this series is already filling the edition of ${this.busy[e]}`);this.busy={...this.busy,[e]:s};let n=!1;try{let r=new Date().toISOString(),i=await Ee(e,"Fill edition",T=>vt(T,s,E=>fg(E,r)));n=!0,await this.refresh();let o=Ne(i,s),a=this.source(i.sourceId);if(!a)throw new Error(`no source "${i.sourceId}" is installed`);let c=await a.ready(i,o);if(!c.ok){let T=a.editionLabel(i,o)||i.title;return i=await Ee(e,"Edition waits for input",E=>vt(E,s,S=>De(S,"defer",{startedAt:null,notifiedAt:S.notifiedAt||r}))),o.notifiedAt||this._notify(`${i.title} needs input`,`${T}: ${c.missing||"the edition is not complete"}.`,"warn",e),{ok:!1,missing:c.missing,edition:Ne(i,s)??void 0}}if(!i.templateId)throw new Error("the series has no template");let u=await a.inputs(i,o),p=a.editionLabel(i,o)||i.title,b=await a.caption?.(i,o,u)||p,f=o.projects;if(f.length)for(let T of f)await z.refillTemplate(T.slug,{templateId:i.templateId,inputs:u});else f=(await z.createFromTemplate({templateId:i.templateId,inputs:u,name:p,slug:`${i.slug}/${wc(s,i.cadence.tz)}`,open:!1})).projects.map(({output:E,slug:S})=>({output:E,slug:S})),await Ee(e,"Record edition projects",E=>vt(E,s,S=>({...S,projects:f})));let y={},w=[];for(let[T,E]of f.entries()){let S=await z.renderProject({slug:E.slug});if(!S.outputs)throw new Error("the render was cancelled");let R=o.renders[E.output];R&&R!==S.id&&await z.deleteRender(E.slug,R).catch(()=>{}),y[E.output]=S.id;let B=z.projectRenderUri(E.slug,S.id,"");T===0&&(w=S.outputs.map(U=>U.uri).filter(U=>U.startsWith(B)))}let I=z.templateKind(await this._kindOf(i)||"")?.creates==="carousel",h=i.mode==="auto",g=(o.postId?await _.getPost(o.postId):null)??_.newPost({profileIds:i.accountId?[i.accountId]:[]}),x=await _.savePost({...g,profileIds:i.accountId?[i.accountId]:g.profileIds,title:p,body:b,format:I?"carousel":"single",carouselSlug:I?f[0].slug:null,assets:w,coverUri:w[0]||null,series:i.id,templateId:i.templateId,scheduledAt:s,status:h?"scheduled":"draft"});return i=await Ee(e,h?"Schedule edition":"Edition ready to review",T=>{let E=vt(T,s,S=>De(S,h?"auto":"render",{projects:f,renders:y,postId:x.id,error:null,notifiedAt:null}));return{...E,lastAt:r,nextAt:Gn(E,r)}}),h&&_.reconcileJobs().catch(Ke),{ok:!0,edition:Ne(i,s)??void 0,postId:x.id}}catch(r){if(!n)throw r;let i=Hc(r);await Ee(e,"Edition failed",a=>vt(a,s,c=>c.status==="rendering"?De(c,"fail",{error:i}):{...c,error:i})).catch(Ke);let o=this.series.find(a=>a.id===e);return this._notify(`${o?.title||"A series"} could not make its edition`,i,"error",e),{ok:!1,error:i}}finally{this.busy=mg(this.busy,e),await this.refresh().catch(Ke)}},async _move(e,t,s,n,r={}){let i=ee(t),o=await Ee(e,n,a=>vt(a,i,c=>De(c,s,r)));return await this.refresh(),Ne(o,i)},async _post(e,t){let s=await this.edition(e,t);if(!s)throw new Error(`no edition at ${t}`);return{edition:s,post:s.postId?await _.getPost(s.postId):null}},async approveEdition(e,t){let s=ee(t),{edition:n,post:r}=await this._post(e,s);De(n,"approve"),r&&await _.savePost({..._.setPostStatus(r,"scheduled"),scheduledAt:s});let i=await this._move(e,s,"approve","Approve edition");return _.reconcileJobs().catch(Ke),i},async unapproveEdition(e,t){let s=ee(t),{edition:n,post:r}=await this._post(e,s);De(n,"unapprove"),r&&await _.savePost(_.setPostStatus(r,"draft"));let i=await this._move(e,s,"unapprove","Unapprove edition");return _.reconcileJobs().catch(Ke),i},skipEdition(e,t){return this._move(e,t,"skip","Skip edition")},async retryEdition(e,t){if((await this.edition(e,t))?.status!=="failed")throw new Error("only a failed edition is retried");return this.fillEdition(e,t)},async runNow(e,{at:t,inputs:s}={}){let n=await Ns(e);if(!n)throw new Error(`unknown series "${e}"`);let r=t?ee(t):this.nextEdition(n)?.at;if(!r)throw new Error("this series has no next edition; name one with at");return Ne(n,r)?s&&await this.setEdition(e,r,{inputs:s}):await this.addEdition(e,r,s?{inputs:s}:{}),this.fillEdition(e,r)},tick(e=Date.now()){let t=globalThis.navigator?.locks;return t?t.request("series:tick",{ifAvailable:!0},s=>s?this._tick(e):null):this._tick(e)},async _tick(e){let t=ee(e),s=Date.parse(t),n=0;for(let i of Ls()){if(!i.enabled)continue;let o=await this.ensureUpcoming(i,t),a=this.source(o.sourceId);for(let c of o.editions){if(c.status!=="listed"&&c.status!=="filled"||Date.parse(yc(c.at,o.leadTimeHours))>s||s>=Date.parse(c.at)||this.busy[o.id]||c.notifiedAt&&a&&!(await a.ready(o,c)).ok)continue;(await this.fillEdition(o.id,c.at).catch(p=>(Ke(p),{ok:!1}))).ok&&n++}}let r=await this.mirrorPublished();return this.lastTickAt=new Date().toISOString(),{filled:n,published:r}},async mirrorPublished(){let e=new Map(Vi().map(s=>[s.id,s])),t=0;for(let s of Ls()){let n=s.editions.filter(i=>i.status==="approved"&&i.postId&&hg(e.get(i.postId)));if(!n.length)continue;let r=new Set(n.map(i=>Date.parse(i.at)));await Ee(s.id,"Mark editions published",i=>({...i,editions:i.editions.map(o=>r.has(Date.parse(o.at))&&o.status==="approved"?De(o,"publish"):o)})),t+=n.length}return t&&await this.refresh(),t},forecast(e,t,{scope:s="all"}={}){let n=Date.parse(ee(e)),r=Date.parse(ee(t)),i=new Map(Vi().map(a=>[a.id,a])),o=[];for(let a of this.series){if(!a.enabled||s&&s!=="all"&&a.accountId!==s)continue;let c=p=>({seriesId:a.id,title:a.title,at:p.at,status:p.status,mode:a.mode,label:this.editionLabel(a,p),postId:p.postId,accountId:a.accountId}),u=new Set(a.editions.map(p=>Date.parse(p.at)));for(let p of a.editions){let b=Date.parse(p.at);b<n||b>=r||!jn(p.status)||p.postId&&i.get(p.postId)?.status==="scheduled"||o.push(c(p))}for(let p of Mi(a.cadence,ee(n),ee(r)))u.has(Date.parse(p))||o.push(c(Ct(p)))}return o.sort((a,c)=>Date.parse(a.at)-Date.parse(c.at))},pastEditions(e){let t=Vi(),s=new Map(t.map(o=>[o.id,o])),n=o=>{let a=_.latestSnapshot(o),c=Number(a?.reach);return Number.isFinite(c)&&c>0?c:null},r=t.filter(o=>o.status==="posted"&&(!e.accountId||o.profileIds.includes(e.accountId))).map(n).filter(o=>o!=null),i=r.length?r.reduce((o,a)=>o+a,0)/r.length:null;return e.editions.filter(o=>o.status==="published").sort((o,a)=>Date.parse(a.at)-Date.parse(o.at)).map(o=>{let a=o.postId?s.get(o.postId):null,c=n(a);return{at:o.at,label:this.editionLabel(e,o),postId:o.postId,publishedAt:a?.postedAt||null,reach:c,vsAvg:c!=null&&i?c/i:null}})},waitingCount(){return this.series.filter(e=>e.enabled).reduce((e,t)=>e+t.editions.filter(_c).length,0)},uri(e){return Tc(e)}}),q=gg;var Kc=e=>String(e?.id||""),Yc=async e=>{try{return await e()}catch(t){return N.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},bg=()=>[X("series.new",()=>M("series://new"),{title:"New series",icon:"plus"}),X("series.list",()=>M("series://list"),{title:"Show series",icon:"repeat"}),X("series.open",e=>M(`series://${Kc(e)}`),{title:"Open series",icon:"repeat"}),X("series.edit",e=>M(`series://edit/${Kc(e)}`),{title:"Edit series",icon:"pencil"}),X("series.runNow",e=>Yc(async()=>{let t=e,s=await q.runNow(t.id,{at:t.at});return s.ok?N.message("The edition is rendered and its post is ready.",{kind:"info"}):N.message(s.missing||s.error||"The edition was not made.",{kind:s.missing?"warning":"error"}),s}),{title:"Run series now",icon:"play"}),X("series.approve",e=>Yc(()=>{let t=e;return q.approveEdition(t.id,t.at)}),{title:"Approve edition",icon:"check"})],Gc={name:"series",routes:{"/series":{view:"series-list-view"},"/series/new":{view:"series-editor"},"/series/edit/:id":{view:"series-editor"},"/series/:id":{view:"series-list-view"}},sections:[{id:"series",title:"Series",icon:"repeat",path:"/series",order:30}],addresses:{fixed:[{uri:"series://list",path:"/series"},{uri:"series://new",path:"/series/new"}],parameterized:[{scheme:"series://edit/",route:"/series/edit/",param:"id"},{scheme:"series://",route:"/series/",param:"id"}]},controllers:[q],register(){return bg()}};var W=e=>typeof e=="string"?e:e==null?"":String(e),Qn=(e,t,s)=>e.includes(t)?t:s,Qc=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,Ui=e=>W(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),zs=async e=>{let t=await Y(`${e}.md`);return t===null?null:de(t)},ts=(e,t)=>ue(`${e}.md`,ke(t)),Jc=e=>Wt(`${e}.md`),Jn=async(e,t)=>{let s=[];for(let n of await tt(e)){if(n.kind!=="file"||!n.name.endsWith(".md"))continue;let r=`${e}/${n.name.replace(/\.md$/,"")}`,i=await Y(`${r}.md`);if(i===null)continue;let o=de(i);o.type===t&&s.push({slug:r,frontmatter:o})}return s},Zc=async(e,t,s)=>{let n=Ui(t)||Ui(s)||"record",r=`${e}/${n}`,i=2;for(;await Y(`${r}.md`);)r=`${e}/${n}-${i++}`;return r},ss=e=>Ae(`${e}.md`);var sd="ideas",nd="idea",ns=["captured","scripted","filming","studio","done"],yg=["reel","carousel","image","story",""],vg=["manual","inbox","hook","series"],Mt=new Map;var wg=e=>Array.isArray(e)?e.map(t=>typeof t=="string"?{text:t,done:!1}:{text:W(t?.text),done:!!t?.done}).filter(t=>t.text.trim()):[],Zn=(e={})=>{let t=Number(e.score);return{id:W(e.id),type:nd,...e.slug?{slug:W(e.slug)}:{},title:W(e.title).trim()||"Untitled idea",stage:Qn(ns,e.stage,"captured"),hook:W(e.hook),topic:W(e.topic),accountId:W(e.accountId),format:Qn(yg,e.format,""),scriptId:W(e.scriptId),shotList:wg(e.shotList),projectSlug:W(e.projectSlug),postId:W(e.postId),seriesId:W(e.seriesId),editionAt:W(e.editionAt),source:Qn(vg,e.source,"manual"),thoughtId:W(e.thoughtId),score:e.score===null||e.score===void 0||e.score===""||!Number.isFinite(t)?null:t,createdAt:e.createdAt?W(e.createdAt):null,updatedAt:e.updatedAt?W(e.updatedAt):null,body:W(e.body)}},Xc=e=>ns.indexOf(e),rd=(e,t)=>t?.postedAt?"done":e.projectSlug&&Xc(e.stage)<Xc("studio")?"studio":e.stage,id=e=>e.filter(t=>t.stage==="scripted"&&!t.projectSlug),ed=e=>W(e).slice(0,10),od=(e,t,s)=>e.find(n=>n.seriesId===t&&!!n.editionAt&&ed(n.editionAt)===ed(s))??null,td=e=>new Set(W(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(t=>t.length>2)),xg=(e,t)=>{let s=td(e),n=td(t);if(!s.size||!n.size)return 0;let r=0;for(let i of s)n.has(i)&&r++;return r/Math.max(s.size,n.size)},$g=.3,ad=(e,t)=>{if(!e.hook.trim())return null;let s=null,n=0;for(let i of t){let o=xg(e.hook,i.hook);o>n&&(s=i,n=o)}if(!s||n<$g)return null;if(s.verdict==="kill")return 1;let r=s.verdict==="keep"||s.verdict==="scale"?1:0;return Math.max(1,Math.min(10,Math.round((s.reach??1)*5*n+r)))},ld=async()=>{Mt.clear();for(let{slug:e,frontmatter:t}of await Jn(sd,nd))Mt.set(e,t)},Bi=()=>[...Mt.entries()].map(([e,t])=>Zn({...t,slug:e})).sort((e,t)=>(t.updatedAt||"")<(e.updatedAt||"")?-1:1),qi=e=>[...Mt.entries()].find(([,t])=>t.id===e)?.[0]??null,Wi=async e=>{let t=qi(e);if(!t)return null;let s=await zs(t);return s?Zn({...s,slug:t}):null},cd=(e={})=>Zn({source:"manual",stage:"captured",...e,id:Qc("idea")}),dd=async e=>{if(!e?.id)throw new Error("Idea id required");let t=new Date().toISOString(),{slug:s,...n}=Zn({...e}),r={...n,createdAt:n.createdAt||t,updatedAt:t},i=s||qi(e.id);if(i)return await le.snapshot([ss(i)],`Edit ${r.title}`,()=>ts(i,r)),Mt.set(i,r),{...r,slug:i};let o=await Zc(sd,r.title,e.id);return await ts(o,r),Mt.set(o,r),{...r,slug:o}},ud=async e=>{let t=qi(e);t&&(await le.snapshot([ss(t)],"Delete idea",()=>Jc(t)),Mt.delete(t))};var kg=/^\s*[-*]\s+["“](.+?)["”]\s*(.*)$/,_g=new Set(["keep","kill","scale"]),rs=e=>e.trim().toLowerCase(),pd=e=>Math.round(e*100)/100,Sg=(e,t)=>{let s=/posts:\s*(\d+)/i.exec(t),n=/reach:\s*(\d+(?:\.\d+)?)\s*x?/i.exec(t),r=t.split("|").map(o=>o.trim().toLowerCase()).find(o=>_g.has(o))??"",i=/^\(from\s/i.test(t.trim());return{hook:e.trim(),posts:s?Number(s[1]):i?1:0,reach:n?Number(n[1]):null,verdict:r}},Hi=e=>{let t=new Map;for(let s of String(e||"").split(`
`)){let n=kg.exec(s);if(!n||!n[1].trim())continue;let r=Sg(n[1],n[2]),i=t.get(rs(r.hook));if(!i){t.set(rs(r.hook),r);continue}i.posts+=r.posts,r.reach!==null&&(i.reach=r.reach),r.verdict&&(i.verdict=r.verdict)}return[...t.values()]},Ag=e=>e.map(t=>[`- "${t.hook}"`,`posts: ${t.posts}`,t.reach===null?"":`reach: ${pd(t.reach)}x`,t.verdict].filter(Boolean).join(" | ")).join(`
`),hd=(e,t)=>{let s=Ag([t]),n=!1,r=String(e||"").split(`
`).flatMap(o=>{let a=Hi(o)[0];return!a||rs(a.hook)!==rs(t.hook)?[o]:n?[]:(n=!0,[s])});if(n)return r.join(`
`);let i=String(e||"").trimEnd();return`${i?`${i}
`:""}${s}
`},md=(e,t,s)=>{let n=o=>{let a=s(o),c=Number(a?.reach??a?.views);return Number.isFinite(c)&&c>0?c:null},r=o=>{let a=o.filter(c=>c!==null);return a.length?a.reduce((c,u)=>c+u,0)/a.length:null},i=r(t.map(n));return e.map(o=>{let a=t.filter(u=>typeof u.hook=="string"&&rs(u.hook)===rs(o.hook)),c=r(a.map(n));return{...o,posts:a.length||o.posts,reach:c!==null&&i?pd(c/i):o.reach,avgReach:c===null?null:Math.round(c)}})},fd=e=>e.filter(t=>t.verdict!=="kill"&&t.reach!==null).reduce((t,s)=>{if(!t)return s;let n=s.reach,r=t.reach;return n>r||n===r&&s.posts>t.posts?s:t},null);var wt="strategy",js="strategy",a0=`${wt}/hooks-library`,Fs=new Map,Ki=(e,t)=>{let s=e.metadata&&typeof e.metadata=="object"?e.metadata:{};return{id:W(e.id)||t.split("/").pop()||"strategy",slug:t,type:W(e.type)||js,title:W(e.title)||"Untitled strategy",tags:Array.isArray(e.tags)?e.tags.map(W).filter(Boolean):[],template:W(s.template),body:W(e.body)}},gd=async()=>{Fs.clear();for(let{slug:e,frontmatter:t}of await Jn(wt,js))Fs.set(e,t)},bd=()=>[...Fs.entries()].map(([e,t])=>Ki(t,e)).sort((e,t)=>e.title.localeCompare(t.title)),Yi=async e=>{let t=e.startsWith(`${wt}/`)?e:`${wt}/${e}`,s=await zs(t);return s?Ki(s,t):null},yd=async e=>{let t=e.slug.startsWith(`${wt}/`)?e.slug:`${wt}/${e.slug}`,s={id:e.id||t.split("/").pop()||"strategy",slug:t.split("/").pop()||"strategy",type:js,title:e.title,tags:e.tags,metadata:{template:e.template||t.split("/").pop()||"strategy"},body:e.body};return await le.snapshot([ss(t)],`Edit ${e.title}`,()=>ts(t,s)),Fs.set(t,s),Ki(s,t)},vd=async(e,t,s)=>{let n=e.startsWith(`${wt}/`)?e:`${wt}/${e}`;return le.snapshot([ss(n)],t,async()=>{let i=await zs(n)||{type:js,tags:[js]};return s(i),await ts(n,i),Fs.set(n,i),i})};var Tg=["board","hooks"],Ig={reel:"video",carousel:"carousel",image:"image",story:"image"},wd=()=>_.listPosts(),xd=e=>console.warn("[planning]",e instanceof Error?e.message:String(e)),Dg=dt({name:"planning",props:{ideas:[],ideasMode:"board",hooks:[],strategyDocs:[]},sync:{ideasMode:{to:"local",key:"planning_ideas_mode"}},_list:null,_hooks:null,_docs:null,async connected(){this._list=ce(()=>this._load(),{name:"planning:ideas",ready:!1,eager:!0}),this._hooks=ce(()=>this.hookLibrary(),{name:"planning:hooks",ready:!1,invalidateOn:pe,filter:e=>e.path===pn}),this._docs=ce(async()=>(await gd(),bd()),{name:"planning:strategy",ready:!1}),this.$own([this._list.subscribe(()=>{this.ideas=this._list.peek()||[]}),this._hooks.subscribe(()=>{this.hooks=this._hooks.peek()||[]}),this._docs.subscribe(()=>{this.strategyDocs=this._docs.peek()||[]}),re(be,()=>this._list.refresh().catch(xd)),pe.on(()=>this._list.refresh().catch(xd)),()=>this._list.dispose(),()=>this._hooks.dispose(),()=>this._docs.dispose()]),(await Z()).ready&&await Promise.all([this._list.ensure(),this._hooks.ensure(),this._docs.ensure()])},async _load(){await ld();let e=wd(),t=new Map(e.map(s=>[s.id,s]));return Bi().map(s=>({...s,stage:rd(s,s.postId?t.get(s.postId):null)}))},refresh(){return this._list.refresh()},listIdeas(){return Bi()},getIdea(e){return Wi(e)},newIdea(e){return cd(e)},async saveIdea(e){let t=await dd(e);return await this._list.refresh(),t},async deleteIdea(e){await ud(e),await this._list.refresh()},async _require(e){let t=await Wi(e);if(!t)throw new Error(`unknown idea "${e}"`);return t},async moveIdea(e,t){if(!ns.includes(t))throw new Error(`unknown stage "${t}"`);let s=await this._require(e);return this.saveIdea({...s,stage:t})},async scriptIdea(e){let t=await this._require(e),s=ns.indexOf(t.stage)<ns.indexOf("scripted")?"scripted":t.stage;return this.saveIdea({...t,stage:s})},async startProject(e,{templateId:t}={}){let s=await this._require(e),n=s.format?Ig[s.format]:"video",r=await z.createProject({name:s.title,templateId:t,kind:n});return this.saveIdea({...s,projectSlug:r.slug,stage:"studio"})},ideasReady(){return id(this.ideas)},ideaForSeries(e,t){return od(this.ideas,e,t)},setIdeasMode(e){if(!Tg.includes(e))throw new Error(`unknown ideas mode "${e}"`);return this.ideasMode=e,e},loadHooks(){return this._hooks.ensure()},async writeHook(e,t){return await vd(pn,e,s=>{s.title||="Hooks Library",s.type||="strategy",s.tags||=["strategy"],s.body=hd(String(s.body||""),t)}),this._hooks.refresh()},async hookLibrary(){let e=await Yi(pn).catch(()=>null);return Hi(String(e?.body||""))},saveHookToLibrary(e,t){return z.saveHookToLibrary(e,t)},async hookStats(){return md(await this.hookLibrary(),wd(),F)},async bestHook(){return fd(await this.hookStats())},async scoreIdea(e){return ad(e,await this.hookStats())},async refreshStrategy(){return await this._docs.refresh()??[]},getStrategyDoc(e){return Yi(e)},async saveStrategyDoc(e){let t=await yd(e);return await this._docs.refresh(),t}}),H=Dg;var Eg=async e=>{try{return await e()}catch(t){return N.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},Cg=()=>[X("planning.openIdeas",()=>M("planning://ideas"),{title:"Show ideas",icon:"lightbulb",palette:!0}),X("planning.newIdea",()=>Eg(async()=>{let e=await H.saveIdea(H.newIdea());return await M(`planning://idea/${e.id}`),e}),{title:"New idea",icon:"plus",palette:!0}),X("planning.openHooks",()=>M("planning://hooks"),{title:"Open the hook library",icon:"zap"}),X("planning.openStrategy",()=>M("planning://strategy"),{title:"Open strategy docs",icon:"compass",palette:!0})],$d={name:"planning",routes:{"/planning":{view:"planning-ideas-view"},"/planning/idea/:id":{view:"planning-idea-editor"},"/planning/hooks":{view:"planning-ideas-view"},"/planning/strategy":{view:"planning-strategy-view"},"/planning/strategy/:id":{view:"planning-strategy-view"}},sections:[{id:"planning",title:"Planning",icon:"lightbulb",path:"/planning",order:33}],addresses:{fixed:[{uri:"planning://ideas",path:"/planning"},{uri:"planning://hooks",path:"/planning/hooks"},{uri:"planning://strategy",path:"/planning/strategy"}],parameterized:[{scheme:"planning://idea/",route:"/planning/idea/",param:"id"},{scheme:"planning://strategy/",route:"/planning/strategy/",param:"id"}]},controllers:[H],register(){return Cg()}};var Mg="media/_social",Gi="reviews",Vs=e=>`${Mg}/${e}`;var Og=Vs("progression.json"),kd={followers:[1e3,5e3,1e4,5e4,1e5],posts:[10,25,50,100,250],bestViews:[1e4,1e5,1e6],totalViews:[5e4,5e5,5e6],streakWeeks:[4,8,12,26,52]},Pg=10,Xn={creator:{id:"creator",levels:[{name:"Rookie",icon:"sprout",points:0},{name:"Creator",icon:"pencil-line",points:30},{name:"Storyteller",icon:"clapperboard",points:80},{name:"Influencer",icon:"flame",points:150},{name:"Icon",icon:"crown",points:230}],ladders:kd,categories:{followers:{label:"Followers",icon:"users",description:"Total followers across profiles"},posts:{label:"Posts published",icon:"send",description:"Content shipped"},bestViews:{label:"Best post views",icon:"trending-up",description:"Your biggest hit"},totalViews:{label:"Total views",icon:"eye",description:"All-time reach"},streakWeeks:{label:"Posting streak",icon:"flame",description:"Consecutive weeks with a post"}}},travel:{id:"travel",levels:[{name:"Wanderer",icon:"footprints",points:0},{name:"Explorer",icon:"compass",points:30},{name:"Globetrotter",icon:"earth",points:80},{name:"Jetsetter",icon:"plane",points:150},{name:"Legend",icon:"mountain-snow",points:230}],ladders:kd,categories:{followers:{label:"Followers",icon:"users",description:"Total followers"},posts:{label:"Posts",icon:"send",description:"Posts published"},bestViews:{label:"Best post",icon:"trending-up",description:"Views on your biggest post"},totalViews:{label:"Total views",icon:"eye",description:"Views across all posts"},streakWeeks:{label:"Streak",icon:"flame",description:"Consecutive weeks posting"}}}},Rg=e=>{if(!e||typeof e!="object")return null;let t=e,n=(typeof t.preset=="string"?Xn[t.preset]:null)||Xn.creator;return{id:typeof t.id=="string"?t.id:n.id,levels:Array.isArray(t.levels)&&t.levels.length?t.levels:n.levels,ladders:{...n.ladders,...t.ladders&&typeof t.ladders=="object"?t.ladders:{}},categories:{...n.categories,...t.categories&&typeof t.categories=="object"?t.categories:{}}}},_d=async(e="creator")=>{try{let t=await Y(Og);if(t!==null){let s=Rg(JSON.parse(t));if(s)return s}}catch{}return Xn[e]||Xn.creator},Sd=Pg;var Ad=Vs("goals.json"),Td=Vs("achievements.json"),Id=async(e,t)=>{try{let s=await Y(e);return s===null?t:JSON.parse(s)??t}catch{return t}},Dd=(e,t)=>ue(e,JSON.stringify(t,null,2)),Ed=async()=>{let e=await Id(Ad,[]);return Array.isArray(e)?e:[]},Qi=e=>Dd(Ad,e),Cd=({metric:e="posts",target:t=3,period:s="week",profileId:n=null,note:r=""}={})=>({id:`goal_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,metric:e,target:t,period:s,profileId:n,note:r,createdAt:new Date().toISOString()}),Md=async()=>Id(Td,{unlocked:{}}),Od=e=>Dd(Td,e);var Xi=e=>{let t=e?.followerSnapshots||[];return t.length&&Number(t[t.length-1].count)||0},Pd=(e,t=null)=>(e||[]).filter(s=>!t||s.id===t).reduce((s,n)=>s+Xi(n),0);var er=e=>{let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),s=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-s);let n=new Date(Date.UTC(t.getUTCFullYear(),0,1)),r=Math.ceil(((t.getTime()-n.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(r).padStart(2,"0")}`},Ji=(e,t)=>new Date(e.getTime()+t*7*864e5),Lg=(e,t)=>{let s=new Date(t);if(e==="week"){let n=s.getDay()||7;return new Date(s.getFullYear(),s.getMonth(),s.getDate()-(n-1)).getTime()}return e==="month"?new Date(s.getFullYear(),s.getMonth(),1).getTime():0},Zi=(e,t,s)=>{let n=Lg(t,s);return(e||[]).filter(r=>{if(!r.postedAt)return!1;let i=new Date(r.postedAt).getTime();return Number.isFinite(i)&&i>=n&&i<=s})},Rd=e=>e.reduce((t,s)=>t+(Number(F(s)?.views)||0),0),Ld=(e,{posts:t,profiles:s,now:n=Date.now()})=>{let r=e.profileId?(t||[]).filter(a=>(a.profileIds||[]).includes(e.profileId)):t||[],i=0;if(e.metric==="followers")i=Pd(s,e.profileId);else if(e.metric==="posts")i=Zi(r,e.period,n).length;else if(e.metric==="views")i=Rd(Zi(r,e.period,n));else if(e.metric==="er"){let a=Zi(r,e.period,n).filter(u=>F(u)),c=a.reduce((u,p)=>u+Re(F(p)),0);i=a.length?c/a.length*100:0}let o=Number(e.target)||0;return{current:i,target:o,pct:o>0?Math.min(1,i/o):0}},Ng=(e,t=Date.now())=>{let s=new Set((e||[]).filter(f=>f.postedAt).map(f=>er(new Date(f.postedAt)))),n=new Date(t),r=er(n),i=s.has(r),o=0,a=i?n:Ji(n,-1);for(;s.has(er(a));)o+=1,a=Ji(a,-1);let c=0,u=[...s].sort(),p=0,b=null;for(let f of u){if(b){let[y,w]=b.split("-W").map(Number),A=Ji(new Date(Date.UTC(y,0,4+(w-1)*7)),1);p=er(A)===f?p+1:1}else p=1;c=Math.max(c,p),b=f}return{current:o,best:c,postedThisWeek:i}},Nd=(e,{posts:t,profiles:s,now:n=Date.now()})=>{let r=(t||[]).filter(c=>c.postedAt),i=Ng(t,n),o={followers:Pd(s),posts:r.length,bestViews:r.reduce((c,u)=>Math.max(c,Number(F(u)?.views)||0),0),totalViews:Rd(r),streakWeeks:i.best},a=Object.entries(e.ladders).map(([c,u])=>{let p=e.categories[c]||{label:c,icon:"circle",description:""},b=o[c]||0,f=u.map(w=>({id:`${c}-${w}`,value:w,achieved:b>=w})),y=u.find(w=>b<w)??null;return{category:c,...p,rungs:f,current:b,next:y}});return{values:o,ladders:a,streak:i}},zd=(e,t)=>{let s=t?.unlocked||{},n=[];for(let r of e.ladders)for(let i of r.rungs)i.achieved&&!s[i.id]&&n.push({id:i.id,category:r.category,label:`${r.label} \xB7 ${i.value.toLocaleString()}`,icon:r.icon});return n},jd=(e,t)=>{let s=Object.keys(t?.unlocked||{}).length*Sd,n=e.levels||[],r=n[0]||{name:"Level 1",icon:"sprout",points:0};for(let a of n)s>=a.points&&(r=a);let i=n.find(a=>a.points>s)||null,o=i?i.points-r.points:1;return{points:s,level:r,next:i,pctToNext:i?Math.min(1,(s-r.points)/o):1}};var zg=["January","February","March","April","May","June","July","August","September","October","November","December"],is=[{key:"worked",heading:"What worked"},{key:"didNot",heading:"What did not"},{key:"change",heading:"One change for next week"}],tr=e=>/^##\s+(.*)$/.exec(e.trim())?.[1]?.trim()??null,jg=e=>{let t=e.trim();return/^-\s*$/.test(t)?"":t},Fd=e=>{let t=String(e||"").split(`
`),s={worked:"",didNot:"",change:""};for(let{key:n,heading:r}of is){let i=t.findIndex(a=>tr(a)===r);if(i===-1)continue;let o=t.length;for(let a=i+1;a<t.length;a++)if(tr(t[a])!=null){o=a;break}s[n]=jg(t.slice(i+1,o).join(`
`))}return{worked:s.worked,didNot:s.didNot,change:s.change}},Vd=(e,t)=>{let s=String(e||"").split(`
`);for(let{key:n,heading:r}of is){let i=t[n];if(i==null)continue;let o=["",i.trim()||"-",""],a=s.findIndex(u=>tr(u)===r);if(a===-1){for(;s.length&&!s[s.length-1].trim();)s.pop();s=[...s,...s.length?[""]:[],`## ${r}`,...o];continue}let c=s.length;for(let u=a+1;u<s.length;u++)if(tr(s[u])!=null){c=u;break}s=[...s.slice(0,a+1),...o,...s.slice(c)]}for(;s.length>1&&!s[s.length-1].trim()&&!s[s.length-2].trim();)s.pop();return s.join(`
`)},eo=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),Us=e=>{let t=new Date(Date.parse(`${eo(e,3)}T00:00:00Z`)),s=new Date(t.getTime()+(3-(t.getUTCDay()+6)%7)*864e5),n=Date.UTC(s.getUTCFullYear(),0,1);return Math.floor((s.getTime()-n)/864e5/7)+1},os=e=>{let t=eo(e,6),s=r=>Number(r.slice(8)),n=r=>zg[Number(r.slice(5,7))-1];return n(e)===n(t)?`${s(e)} to ${s(t)} ${n(t)}`:`${s(e)} ${n(e)} to ${s(t)} ${n(t)}`},Ud=(e,t)=>{if(typeof e.week=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e.week))return e.week;let s=/(\d{4}-\d{2}-\d{2})/.exec(e.path)?.[1];return s?t(s):null},Bd=(e,t,s=6)=>Array.from({length:s},(n,r)=>{let i=eo(t,-7*r),o=e.find(a=>a.week===i)??null;return{start:i,number:Us(i),state:r===0?"now":o?"done":"skipped",review:o}}),qd=e=>{let t=e.review?.sections.change.split(`
`).map(s=>s.replace(/^[-*]\s*/,"").trim()).find(Boolean);return t||(e.state==="now"?e.review?"Review started":"Numbers ready":e.review?"No change written":"No review")};var sr=async(e,t=12)=>{let s=(await tt(Gi)).filter(r=>r.kind==="file"&&r.name.endsWith(".md")).sort((r,i)=>r.name<i.name?1:-1).slice(0,t),n=[];for(let r of s){let i=`${Gi}/${r.name.replace(/\.md$/,"")}`,o=await Y(`${i}.md`);if(o===null)continue;let a=de(o);a.type==="review"&&n.push({path:i,title:typeof a.title=="string"?a.title:r.name.replace(/\.md$/,""),updatedAt:typeof a.updatedAt=="string"?a.updatedAt:null,week:Ud({week:a.week,path:i},e),sections:Fd(String(a.body||""))})}return n};var Yd=864e5,Fg=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Vg={video:"Reels",carousel:"Carousels",image:"Images"},Ug=new Set(["instagram-sync"]),Bg=["7","30","90"],oo=e=>Bg.includes(String(e))?Number(e):30,Gd=e=>new Date(e).toISOString().slice(0,10),or=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},ir=e=>e.length?e.reduce((t,s)=>t+s,0)/e.length:0,ze=e=>e.reduce((t,s)=>t+s,0),Qd=e=>Number(e?.reach)||Number(e?.views)||0,Jd=e=>e.status==="posted"&&or(e.postedAt)!=null,Zd=e=>(e.followerSnapshots||[]).map(t=>({at:or(t.at),count:Number(t.count)||0})).filter(t=>t.at!=null).map(t=>({at:t.at,count:t.count})).sort((t,s)=>t.at-s.at),Ot=(e,t)=>ze(e.map(s=>{let n=Zd(s);return n.length?(n.filter(i=>i.at<=t).at(-1)??n[0]).count:0})),Xd=e=>e.some(t=>Zd(t).length>0),Wd=(e,t)=>Array.from({length:t},(s,n)=>Gd(e-(t-1-n)*Yd)),nr=(e,t,s)=>ze(e.map(n=>Number(n[t]?.[s])||0)),ao=(e,t)=>ze(t.map(s=>nr(e,s,"reach"))),io=(e,t,s)=>e.filter(n=>{let r=or(n.postedAt);return Jd(n)&&r!=null&&r>=t&&r<s}),as=(e,t,s)=>{let n=e-t,r=n>0?"up":n<0?"down":"flat",i=n>0?"+":n<0?"-":"";return s==="percent"?t?{delta:`${i}${Math.round(Math.abs(n/t)*100)}%`,trend:r}:null:s==="points"?{delta:`${i}${Math.abs(n*100).toFixed(1)}`,trend:r}:{delta:`${i}${Math.abs(Math.round(n)).toLocaleString("en-US")}`,trend:r}},to=(e,t,s)=>{let n=new Map;for(let r of e){let i=Gd(or(r.postedAt));n.set(i,[...n.get(i)||[],r])}return t.map(r=>s(n.get(r)||[]))},rr=e=>e.filter(t=>F(t)),so=e=>ir(rr(e).map(t=>Re(F(t)))),no=e=>ze(e.map(t=>Number(F(t)?.saves)||0)),Hd=e=>ze(e.map(t=>Qd(F(t)))),eu=({posts:e,profiles:t,accounts:s,days:n,now:r})=>{let i=n*Yd,o=Wd(r,n),a=Wd(r-i,n),c=io(e,r-i,r+1),u=io(e,r-2*i,r-i),p=s.some(g=>Object.keys(g).length>0),b=Ot(t,r),f=Ot(t,r-i),y=p?o.map(g=>nr(s,g,"reach")):to(c,o,Hd),w=ze(y),A=p?ze(a.map(g=>nr(s,g,"reach"))):Hd(u),I=ze(p?o.map(g=>nr(s,g,"views")):c.map(g=>Number(F(g)?.views)||0)),h=so(c),m=no(c);return{days:n,followers:{value:b,known:Xd(t),change:as(b,f,"count"),series:o.map(g=>Ot(t,Date.parse(`${g}T23:59:59Z`)))},reach:{value:w,views:I,change:as(w,A,"percent"),series:y},engagement:{value:h,change:rr(c).length&&rr(u).length?as(h,so(u),"points"):null,series:to(c,o,so)},saves:{value:m,change:rr(u).length?as(m,no(u),"count"):null,series:to(c,o,no)}}},tu=(e,t,s=6)=>{if(!Xd(e))return[];let n=new Date(t);return Array.from({length:s},(r,i)=>{let o=s-1-i,a=n.getUTCFullYear(),c=n.getUTCMonth()-o,u=o===0?t:Date.UTC(a,c+1,1)-1;return{label:Fg[(c%12+12)%12],value:Ot(e,u)}})},ro=e=>{let t=String(e).replace(/[-_]+/g," ").trim();return t?t[0].toUpperCase()+t.slice(1):""},qg=e=>{let t=ze(e.map(s=>s.n));return t?{n:t,avgViews:ze(e.map(s=>s.avgViews*s.n))/t}:null},Kd=e=>e.length?e.reduce((t,s)=>s.avgViews>t.avgViews?s:t):null,su=(e,{limit:t=6,templateLabel:s=ro,tz:n}={})=>{let r=Es(e,n),i=e.filter(f=>Jd(f)&&F(f)),o=ir(i.map(f=>Number(F(f)?.views)||0));if(!o)return[];let a=[],c=Kd(r.byHour);c&&a.push({label:`After ${String(c.key).padStart(2,"0")}:00`,n:c.n,avgViews:c.avgViews});for(let f of r.byKind)a.push({label:Vg[String(f.key)]||ro(String(f.key)),n:f.n,avgViews:f.avgViews});let u=qg(r.bySeries);u&&a.push({label:"Series",...u});let p=Kd(r.byTemplate);p&&a.push({label:s(String(p.key)),n:p.n,avgViews:p.avgViews});let b=new Map;for(let f of i){let y=Number(F(f)?.views)||0,w=f.topic,A=new Set([...f.tags||[],...typeof w=="string"&&w?[w]:[]].map(I=>String(I).toLowerCase()));for(let I of A)Ug.has(I)||b.set(I,[...b.get(I)||[],y])}for(let[f,y]of b)y.length>=2&&a.push({label:ro(f),n:y.length,avgViews:ir(y)});return a.filter(f=>f.n>0).map(f=>({label:f.label,n:f.n,ratio:Math.round(f.avgViews/o*10)/10})).sort((f,y)=>y.ratio-f.ratio).slice(0,t)},ar=(e,t,s)=>{let n=io(e,t,s).filter(i=>F(i)).map(i=>{let o=F(i);return{post:i,reach:Qd(o),views:Number(o?.views)||0,likes:Number(o?.likes)||0,saves:Number(o?.saves)||0}}),r=ir(n.map(i=>i.reach));return n.map(i=>({...i,vsAvg:r?i.reach/r:0})).sort((i,o)=>o.reach-i.reach)},lo=e=>`${(Math.round(e*10)/10).toFixed(1)}x`;var ru=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Wg=/^\d{4}-\d{2}-\d{2}$/,iu=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Hg={reel:"Reel",video:"Reel",carousel:"Carousel",image:"Image",story:"Story"},Kg={posted:{tone:"success",note:"Posted"},scheduled:{tone:"info",note:"Scheduled"},draft:{tone:"warning",note:"Draft"}},Pt=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},lr=(e,t)=>{let s={},n=i=>new Intl.DateTimeFormat("en-US",{timeZone:i,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),r;try{r=n(t||void 0)}catch{r=n(void 0)}for(let i of r.formatToParts(new Date(e)))s[i.type]=i.value;return s},rt=(e,t)=>{let s=lr(e,t);return`${s.year}-${s.month}-${s.day}`},po=(e,t)=>{let s=lr(e,t);return`${String(Number(s.hour)%24).padStart(2,"0")}:${s.minute}`},xt=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),co=e=>new Date(`${e}T00:00:00Z`).getUTCDay(),Bs=(e,t,s)=>{let[n,r,i]=e.split("-").map(Number),[o,a]=String(t||"00:00").split(":").map(Number),c=Date.UTC(n,r-1,i,o||0,a||0),u=lr(c,s),p=Date.UTC(+u.year,+u.month-1,+u.day,+u.hour%24,+u.minute,+u.second)-c;return new Date(c-p).toISOString()},Yg=(e,t,s=Date.now())=>{if(Wg.test(e))return e;let n=Pt(e);return rt(n??s,t)},ye=(e,t,s=0,n=Date.now())=>{let r=Yg(e,t,n),i=xt(r,-((co(r)-s+7)%7)),o=rt(n,t),a=Array.from({length:7},(c,u)=>{let p=xt(i,u);return{date:p,label:String(Number(p.slice(8))),weekday:ru[co(p)],isToday:p===o}});return{start:i,end:a[6].date,from:Bs(i,"00:00",t),to:Bs(xt(i,7),"00:00",t),days:a}},Gg=e=>{let t=String(e??"").trim().toLowerCase();return/^[0-6]$/.test(t)?Number(t):ru.findIndex(n=>n.toLowerCase().startsWith(t.slice(0,3))&&t.length>=2)},Qg=e=>new Set((e?.days||[]).map(Gg).filter(t=>t>=0)),ou=e=>(e?.times||[]).map(t=>iu.exec(String(t).trim())).filter(t=>!!t).map(t=>`${String(Number(t?.[1])).padStart(2,"0")}:${t?.[2]}`).sort(),Jg=e=>Math.max(0,Math.floor(Number(e?.postsPerWeek)||0)),nu=e=>{let[t,s]=e.split(":").map(Number);return(t||0)*60+(s||0)},Zg=e=>{let t=Array.isArray(e.metrics)?e.metrics:[],s=t[t.length-1],n=Number(s?.views);return Number.isFinite(n)&&n>0?n:null},uo=e=>`${String(e%24).padStart(2,"0")}:00`,Xg=(e,t)=>{let s=new Map;for(let i of e||[]){let o=i.status==="posted"?Pt(i.postedAt):null,a=Zg(i);if(o==null||a==null)continue;let c=Math.floor(Number(lr(o,t).hour)%24/3)*3;s.set(c,[...s.get(c)||[],a])}let n=null,r=0;for(let[i,o]of[...s.entries()].sort((a,c)=>a[0]-c[0])){let a=o.reduce((c,u)=>c+u,0)/o.length;a>r&&(n=i,r=a)}return n==null?null:{start:n,end:n+3,label:`${uo(n)} to ${uo(n+3)}`}},cr=({posts:e=[],editions:t=[],cadence:s,now:n,tz:r,day:i,weekStart:o=0})=>{let a=ye(i||new Date(n).toISOString(),r,o,n),c=Date.parse(a.from),u=Date.parse(a.to),p=A=>{let I=Pt(A);return I!=null&&I>=c&&I<u},b=e.filter(A=>A.status==="posted"&&p(A.postedAt)).length,f=e.filter(A=>A.status==="scheduled"&&p(A.scheduledAt)).length,y=t.filter(A=>p(A.at)).length,w=Jg(s);return{posted:b,scheduled:f,editions:y,target:w,openSlots:Math.max(0,w-b-f-y),bestHours:Xg(e,r),streak:eb(e,w,n,r,o)}},eb=(e,t,s,n,r=0)=>{if(!t)return 0;let i=new Map;for(let c of e||[]){let u=c.status==="posted"?Pt(c.postedAt):null;if(u==null||u>s)continue;let p=ye(rt(u,n),n,r,s).start;i.set(p,(i.get(p)||0)+1)}let o=ye(rt(s,n),n,r,s).start,a=0;for((i.get(o)||0)>=t&&a++;;){if(o=xt(o,-7),(i.get(o)||0)<t)return a;a++}},tb=(e,t,s,{bestHours:n=null}={})=>{let r=Qg(s);if(r.size&&!r.has(co(e)))return[];let i=(t||[]).filter(a=>a.date===e).map(a=>a.time).filter(a=>iu.test(a)),o=ou(s);return o.length?o.filter(a=>!i.some(c=>Math.abs(nu(c)-nu(a))<60)):(t||[]).some(a=>a.date===e)?[]:[n?uo(n.start):"12:00"]},sb=e=>typeof e.body=="string"&&!e.body.trim()&&!Object.values(e.captions||{}).some(t=>!!String(t||"").trim()),au=(e,t)=>{let s=e.status==="posted"&&e.postedAt||e.scheduledAt,n=Pt(s);if(n==null||!s)return null;let r=Kg[e.status]??{tone:"default",note:e.status?e.status[0].toUpperCase()+e.status.slice(1):"Draft"},i=e.status==="scheduled"&&sb(e),o=Hg[e.format]||"";return{id:`post:${e.id}`,date:rt(n,t),time:po(n,t),at:s,title:e.title||"Untitled post",detail:[o,r.note.toLowerCase()].filter(Boolean).join(", "),kind:"post",accountId:e.profileIds?.[0]||null,status:e.status,tone:i?"danger":r.tone,note:i?"Caption missing":r.note,thumb:e.coverUri||e.remoteMedia?.thumbnailUrl||null,uri:`social://post/${e.id}`,postId:e.id,seriesId:typeof e.series=="string"&&e.series?e.series:null}},lu=(e,t,s="")=>{let n=Pt(e.at)??0,r=e.mode==="auto";return{id:`edition:${e.seriesId}:${e.at}`,date:rt(n,t),time:po(n,t),at:e.at,title:e.label||e.title,detail:`${e.title} series, ${r?"auto-publish":"review first"}`,kind:"edition",accountId:e.accountId||null,status:e.status,tone:r?"info":"warning",note:r?"Auto":"Review",thumb:null,uri:e.postId?`social://post/${e.postId}`:s,postId:e.postId||null,seriesId:e.seriesId}},cu=(e,{source:t,space:s,kind:n,tz:r})=>{let i=Pt(e.at)??0;return{id:`${t}:${e.id}`,date:rt(i,r),time:po(i,r),at:e.at,title:e.title,detail:e.detail||"",kind:"entry",accountId:null,status:"",tone:"default",note:n?.label||e.kind,thumb:e.thumb||null,uri:e.uri||"",postId:null,seriesId:null,space:s,icon:n?.icon||"calendar",color:n?.color||""}},du=({days:e,events:t,cadence:s=null,openSlots:n,bestHours:r=null,today:i})=>{if(!n)return[];let o=ou(s),a=e.filter(u=>u.date>=i).map(u=>tb(u.date,t,s,{bestHours:r}).map(p=>({date:u.date,time:p}))),c=[];for(let u=0;c.length<n&&a.some(p=>p.length>u);u++)for(let p of a)p[u]&&c.length<n&&c.push(p[u]);return c.map(({date:u,time:p})=>({id:`slot:${u}:${p}`,date:u,time:p,title:"Open slot",kind:"slot",reason:o.includes(p)?`${p} is free`:r?`${p} suggested from your best hours`:`${p} is open`}))};var nb=(e,t)=>{let s=z.audienceTz(),n=ye(t||new Date().toISOString(),s),r=Date.parse(n.from),i=Date.parse(n.to),o=(e||[]).filter(f=>{let y=Date.parse(f.postedAt||"");return f.status==="posted"&&y>=r&&y<i}),a=Ln(e||[],s),c=z.positioningCached()?.cadence?.postsPerWeek,u=o.map(f=>{let y=F(f),w=y?`${K(y.views)} views`:"no metrics yet",A=Tt(f);return A&&A.key!=="views"&&(w+=`, ${A.formatted} ${A.label.toLowerCase()}`),`- ${f.title||"Untitled"} (${w})`}).join(`
`),p=c?` of ${c} planned`:"",b=is.map(({heading:f})=>`## ${f}

-
`).join(`
`);return`## This week

- Posts published: ${o.length}${p}
- All-time average: ${K(a.avgViews)} views and ${nt(a.avgER)} engagement over ${a.withMetrics} measured posts

### Published this week

${u||"- Nothing published this week."}

${b}`},dr=e=>ye(e||new Date().toISOString(),z.audienceTz()).start,ho=async({week:e=dr()}={})=>{let s=(await sr(a=>ye(a,z.audienceTz()).start)).find(a=>a.week===e);if(s)return{path:s.path,week:e,created:!1};let n=`reviews/${e}-weekly`,r=n,i=2;for(;await Y(`${r}.md`)!==null;)r=`${n}-${i++}`;let o={id:r.split("/").pop(),type:"review",title:`Week ${Us(e)}, ${os(e)}`,week:e,tags:["review"],body:nb(_.listPosts(),e)};return await le.snapshot([Ae(`${r}.md`)],"Start the weekly review",()=>ue(`${r}.md`,ke(o))),{path:r,week:e,created:!0}},rb=async e=>{let t=await Y(`${e}.md`);return t===null?null:de(t)},uu=async(e,t)=>{let s=await rb(e);if(!s)throw new Error(`The review "${e}" is missing.`);let n={...s,body:t(String(s.body||""))};await le.snapshot([Ae(`${e}.md`)],"Save the review",()=>ue(`${e}.md`,ke(n)))};var ib=["series","planning","insights"];var pu=()=>ib;var mo=864e5,ob=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*mo).toISOString().slice(0,10),ab=e=>e.length===1?`@${String(e[0].handle||e[0].displayName).replace(/^@+/,"")}`:e.length===2?"both accounts":e.length?"all accounts":"no accounts yet",lb=e=>e instanceof Error?e.message:String(e),cb=()=>{let e=Zr("studio").insights;return typeof e?.preset=="string"?e.preset:"creator"},db=dt({name:"insights",props:{posts:[],profiles:[],experiments:[],period:"30",accountDays:{},reviews:[],selectedWeek:"",goals:[],achievements:{unlocked:{}},theme:null,growthState:null,progression:null},sync:{period:{to:"local",key:"insights_period"}},_inflight:null,_restart:!1,connected(){let e=()=>this.refresh().catch(()=>{});return this.$own([pe.on(e),re(be,e),_.$state.subscribe("profiles",e)]),e()},refresh(){return this._inflight?(this._restart=!0,this._inflight):(this._inflight=(async()=>{if((await Z()).ready)do this._restart=!1,await this._load();while(this._restart)})().finally(()=>{this._inflight=null}),this._inflight)},async _load(){let e=_.listPosts(),t=_.listProfiles(),[s,n,r,i,o]=await Promise.all([_d(cb()),Ed(),Md(),Promise.all(t.map(u=>Cs(u.id))),sr(u=>dr(u))]),a=Nd(s,{posts:e,profiles:t}),c=zd(a,r);if(c.length){let u=new Date().toISOString();for(let p of c)r.unlocked[p.id]=u;await Od(r);for(let p of c)N.notify({title:`Milestone reached: ${p.label}`,body:"Logged on your achievements wall.",kind:"info"})}this.posts=e,this.profiles=t,this.experiments=_.listExperiments(),this.accountDays=Object.fromEntries(i.map(u=>[u.profileId,u.days])),this.reviews=o,this.goals=n,this.achievements=r,this.theme=s,this.growthState=a,this.progression=jd(s,r)},periodDays(){return oo(this.period)},setPeriod(e){return this.period=String(oo(e)),this.period},_scoped(){let e=_.scopeProfile(),t=this.posts.filter(n=>_.inScope(n)),s=e?this.profiles.filter(n=>n.id===e.id):this.profiles;return{posts:t,profiles:s,accounts:s.map(n=>this.accountDays[n.id]||{})}},results(e=Date.now()){let{posts:t,profiles:s,accounts:n}=this._scoped(),r=this.periodDays();return{stats:eu({posts:t,profiles:s,accounts:n,days:r,now:e}),months:tu(s,e),works:su(t,{tz:z.audienceTz()}),posts:ar(t,e-r*mo,e+1)}},currentWeek(){return dr()},selectWeek(e){this.selectedWeek=e},weekSummary(e,t=Date.now()){let{posts:s,profiles:n,accounts:r}=this._scoped(),i=z.audienceTz(),o=ye(e,i,0,t),a=Date.parse(o.from),c=Date.parse(o.to),u=cr({posts:s,cadence:z.positioningCached()?.cadence??null,now:t,tz:i,day:o.start}),p=o.days.map(I=>I.date),b=p.map(I=>ob(I,-7)),f=ar(s,a,c),y=r.some(I=>Object.keys(I).length>0),w=y?ao(r,p):f.reduce((I,h)=>I+h.reach,0),A=y?ao(r,b):ar(s,a-7*mo,a).reduce((I,h)=>I+h.reach,0);return{start:o.start,number:Us(o.start),range:os(o.start),accounts:ab(n),posted:u.posted,target:u.target,followers:Ot(n,Math.min(c,t))-Ot(n,a),reach:w,reachChange:as(w,A,"percent"),bestPost:f[0]?.post??null,bestReach:f[0]?.reach??0,hookPost:f.find(I=>String(I.post.hook||"").trim())?.post??null,editions:this._editions(a,c)}},_editions(e,t){return pu().includes("series")?q.listSeries().filter(s=>_.scope==="all"||s.accountId===_.scope).flatMap(s=>q.pastEditions(s)).filter(s=>{let n=Date.parse(s.publishedAt||s.at);return n>=e&&n<t}).length:null},async saveReview(e,t){let{path:s}=await ho({week:e});return await uu(s,n=>Vd(n,t)),await this.refresh(),s},async startWeeklyReview(){let e=await ho();return this.selectWeek(e.week),M("insights://reviews"),e},async addGoal(e){try{await Qi([...this.goals,Cd(e)]),await this.refresh()}catch(t){N.message(lb(t),{kind:"error"})}},async removeGoal(e){await Qi(this.goals.filter(t=>t.id!==e)),await this.refresh()}}),J=db;var ub=e=>N.message(e instanceof Error?e.message:String(e),{kind:"error"}),pb=()=>[X("insights.openResults",()=>M("insights://results"),{title:"Open results",icon:"chart-bar",palette:!0}),X("insights.openReviews",()=>M("insights://reviews"),{title:"Open reviews",icon:"refresh-cw",palette:!0}),X("insights.openGoals",()=>M("insights://goals"),{title:"Open goals",icon:"target"}),X("insights.openLog",()=>M("insights://log"),{title:"Log metrics",icon:"clipboard-list"}),X("insights.startWeeklyReview",()=>J.startWeeklyReview().catch(ub),{title:"Start weekly review",icon:"plus",palette:!0})],hu={name:"insights",routes:{"/insights":{view:"insights-results-view"},"/insights/results":{view:"insights-results-view"},"/insights/reviews":{view:"insights-reviews-view"},"/insights/goals":{view:"insights-goals-view"},"/insights/log":{view:"insights-journal-view"}},sections:[{id:"insights",title:"Insights",icon:"chart-line",path:"/insights",order:34}],addresses:{fixed:[{uri:"insights://results",path:"/insights/results"},{uri:"insights://dashboard",path:"/insights/results"},{uri:"insights://reviews",path:"/insights/reviews"},{uri:"insights://goals",path:"/insights/goals"},{uri:"insights://log",path:"/insights/log"}]},controllers:[J],register(){return pb()}};var hb="posts",Ye="files",mb=1,fo=e=>new Promise((t,s)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>s(e.error)}),go=class{#s=null;#t(){return this.#s??=new Promise((t,s)=>{let n=indexedDB.open(hb,mb);n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(Ye)||n.result.createObjectStore(Ye)},n.onsuccess=()=>t(n.result),n.onerror=()=>s(n.error)}),this.#s}async#e(t){let s=await this.#t();return await fo(t(s.transaction(Ye,"readonly").objectStore(Ye)))}async read(t){let s=await this.#e(n=>n.get(t));return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=await this.#e(n=>n.get(t));return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){let n=await this.#t();await fo(n.transaction(Ye,"readwrite").objectStore(Ye).put(s,t))}async delete(t){let s=await this.#t(),n=`${t.replace(/\/+$/,"")}/`,r=await fo(s.transaction(Ye,"readonly").objectStore(Ye).getAllKeys()),i=s.transaction(Ye,"readwrite");for(let o of r)typeof o=="string"&&(o===t||o.startsWith(n))&&i.objectStore(Ye).delete(o);await new Promise(o=>{i.oncomplete=()=>o(void 0),i.onerror=()=>o(void 0)})}async list(t){let s=t.replace(/\/+$/,""),n=s===""?"":`${s}/`,r=await this.#e(a=>a.getAllKeys()),i=new Set;for(let a of r){if(typeof a!="string"||!a.startsWith(n))continue;let c=a.slice(n.length),u=c.indexOf("/");c!==""&&i.add(u<0?c:c.slice(0,u))}let o=[];for(let a of[...i].sort()){let c=s===""?a:`${s}/${a}`,u=await this.readBlob(c);o.push({path:c,name:a,kind:u===null?"dir":"file",size:u?.size??0,modified:0})}return o}async exists(t){if(await this.#e(i=>i.get(t))!==void 0)return!0;let n=await this.#e(i=>i.getAllKeys()),r=`${t.replace(/\/+$/,"")}/`;return n.some(i=>typeof i=="string"&&i.startsWith(r))}},fu=()=>typeof indexedDB>"u"?new Sn:new go,bo=(e,t,s)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900"><rect width="720" height="900" fill="${t}"/><rect y="560" width="720" height="340" fill="${s}"/><text x="360" y="780" text-anchor="middle" font-family="sans-serif" font-size="56" font-weight="700" fill="#ffffff">${e}</text></svg>`)}`,ae=(e,t)=>{let s=new Date;return s.setUTCDate(s.getUTCDate()+e),s.setUTCHours(t,0,0,0),s.toISOString()},qs=bo("Sunrise run","#f97316","#d80073"),mu=bo("The beaches","#0ea5e9","#22c55e"),gu=async(e,t)=>{if((await e.list(`${t}/posts`)).length>0)return;let n=new Date().toISOString(),r=(i,o)=>e.write(`${t}/${i}.md`,ke(o));await r("accounts/maya-makes",{type:"social-profile",id:"prof_maya",platform:"instagram",handle:"maya.makes",displayName:"Maya Makes",followerSnapshots:[{at:ae(-30,12),count:1820},{at:ae(-1,12),count:1974}],createdAt:ae(-90,12),updatedAt:n,body:"Weekend trips around Rio, made at home."}),await r("posts/sunrise-run",{type:"social-post",id:"post_sunrise",title:"Sunrise run at Ipanema",status:"posted",format:"single",postedAt:ae(-1,18),profileIds:["prof_maya"],assets:[qs],coverUri:qs,tags:["rio","running"],series:"Weekend agenda",metrics:[{at:ae(0,8),views:12800,likes:940,comments:61,saves:120,reach:15200}],createdAt:ae(-4,12),updatedAt:ae(-1,18),body:"Six kilometres before the beach filled up. The light at six is the whole point."}),await r("posts/beaches-carousel",{type:"social-post",id:"post_beaches",title:"The three beaches locals go to",status:"posted",format:"carousel",carouselSlug:"beaches",postedAt:ae(0,9),profileIds:["prof_maya"],assets:[mu,qs,bo("Carousel 3","#22c55e","#0ea5e9")],coverUri:mu,tags:["rio","beaches"],series:"Weekend agenda",metrics:[{at:ae(0,10),views:21400,likes:1680,comments:133,saves:410,reach:24800}],createdAt:ae(-6,12),updatedAt:ae(-3,12),body:"A carousel made in Carousel, framed and handed to Posts as three slides."}),await r("posts/friday-costs",{type:"social-post",id:"post_friday",title:"What a Friday costs",status:"scheduled",format:"single",scheduledAt:ae(3,9),profileIds:["prof_maya"],assets:[qs],coverUri:qs,tags:["rio"],metrics:[],createdAt:ae(-1,9),updatedAt:ae(-1,9),body:"The receipts from one Friday: transport, food, the beach kiosk."}),await r("series/weekend-agenda",{type:"series",id:"ser_weekend",title:"Weekend agenda",accountId:"prof_maya",sourceId:"list",sourceOptions:{},cadence:{every:"week",weekday:5,time:"18:00",tz:"America/Sao_Paulo",day:1,anchor:""},mode:"review",leadTimeHours:20,enabled:!0,minItems:3,editions:[],createdAt:ae(-20,12),updatedAt:n,body:"Three places worth the trip, every Friday."}),await r("ideas/sunrise-swim",{type:"idea",id:"idea_sunrise_swim",title:"Sunrise swim at Diabo",stage:"scripted",hook:"The beach before the city wakes",topic:"Rio mornings",accountId:"prof_maya",format:"reel",shotList:[{text:"Wide of the sand",done:!1},{text:"Close on the water",done:!1}],source:"manual",score:7,createdAt:ae(-2,8),updatedAt:ae(-2,8),body:"Open on the empty sand, cut to the first swimmer."})};var ur="Posts",fb="media",yo="Documents/Posts",gb="Media",bb=6;dn(Gc.addresses??{});dn($d.addresses??{});dn(hu.addresses??{});var Ge=null,bu=(e,t,s)=>{let n=new An(t,s),r=new Map,i=u=>{let p=r.get(u);if(p!==void 0)return p;try{let f=n.libraryHashFromUri(u);if(f!==null)return f}catch{}let b=/\/library\/([a-f0-9]+)\b/i.exec(u);return b?b[1]:null},o=async()=>{if(e===null)return[];try{let u=Be(await e.request("library.list",[{limit:300}]));return(Array.isArray(u.items)?u.items:[]).map(b=>{let f=Be(b),y=ge(f.hash),w=ge(f.url),A=ge(f.name)||ge(f.title)||y,I=Tn(A);return r.set(w,y),{uri:w,hash:y,name:A,title:ge(f.title)||A,kind:ge(f.kind)||ti(I),ext:I,size:typeof f.size=="number"?f.size:0,mimeType:ge(f.mime),...typeof f.width=="number"?{width:f.width}:{},...typeof f.height=="number"?{height:f.height}:{},...typeof f.duration=="number"?{duration:f.duration}:{}}})}catch{return[]}};return{library:{importToLibrary:u=>n.importToLibrary(u),removeFromLibrary:u=>n.removeFromLibrary(u),async mediaItems(){let[u,p]=await Promise.all([o(),n.mediaItems()]);return[...u,...p]},libraryHashFromUri:i,async readTranscript(){return null},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null)return[];try{let u=Be(await e.request("media.pick",[{kinds:["image","video"]}])),p=Array.isArray(u.items)?u.items:[],b=[];for(let f of p){let y=Be(f),w=ge(y.url);if(w==="")continue;let A=ge(y.name)||ge(y.title)||"asset",I=Tn(A);b.push({uri:w,kind:ge(y.kind)||ti(I),ext:I,name:A})}return b}catch{return[]}}}},yb=async()=>{let e=fu(),t=bu(null,e,ur);Xr({files:e,root:ur,media:fb,config:{title:"Posts",folders:[ur]},library:t.library}),await gu(e,ur);let s=await wn();if(s===null||await fl(s)<bb||!gl(s,"files:documents"))return;let n=bl(s),r=bu(s,n,yo);Xr({files:n,root:yo,media:gb,config:{title:"Posts",folders:[yo]},library:r.library}),Ge!==null&&(Ge.pick=r.pick)},vo=()=>(Ge!==null||(Ge={ready:Promise.resolve(),pick:null},Ge.ready=yb()),Ge.ready),yu=async()=>(await vo(),Ge===null||Ge.pick===null?[]:await Ge.pick());var vu=typeof window>"u"?null:dl({id:"posts",name:"Posts"});vu!==null&&Reflect.set(window,"__dev",vu);typeof window<"u"&&await vo();if(typeof window<"u"){let e=await wn();e!==null&&ul(e)}var wu=tl({name:"posts",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:_n(kn("night"))});var vb=e=>{let t=Object.entries(e);if(!t.some(([,n])=>n.sync))return e;let s=Object.fromEntries(t.map(([n,r])=>[n,r.sync?{...r,attribute:!1}:r]));return!s.dataPending&&t.some(([,n])=>n.sync&&n.query)&&(s.dataPending=d.boolean({defaultValue:!1})),s},xu={name:"syncProps",props:vb,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let s=e;e.$own(Object.entries(t.properties||{}).filter(([,n])=>n.sync).map(([n,r])=>Sa({store:e.$state,key:n,prop:r,host:s}).unbind))}}};L.use(xu);var wb=e=>typeof e=="function"&&e.prototype instanceof L,O=(e,t)=>{if(wb(t)){L.register(e,t);return}L.define(t)};var $u=k({tag:"lc-badge",props:{variant:"default",size:"md",outline:d.boolean(),soft:d.boolean(),dot:d.boolean(),corner:d.boolean(),place:d.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:d.boolean(),secondary:d.boolean(),success:d.boolean(),danger:d.boolean(),warning:d.boolean(),info:d.boolean()},style:!0});var xb=[[1e12,"T"],[1e9,"B"],[1e6,"M"],[1e3,"K"]],_u=e=>{let t=Math.abs(e);for(let[s,n]of xb)if(t>=s)return`${ku(e/s)}${n}`;return ku(e)},ku=e=>String(Number(e.toFixed(Math.abs(e)>=100?0:1))),Su=(e,t=4)=>{if(!(e>0))return t;let s=e/t,n=10**Math.floor(Math.log10(s));return([1,2,2.5,5,10].map(i=>i*n).find(i=>i>=s-1e-9)??10*n)*t};var Au=k({tag:"lc-bar-chart",style:!0,props:{data:d.array({defaultValue:[]}),height:200,variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error","info"]}),showLabels:!0,showValues:!1,horizontal:!1,gap:4,currentIndex:-1,showAxis:d.boolean(),formatValue:d.object({attribute:!1,defaultValue:null}),callout:d.string()},_format(e){return this.formatValue?this.formatValue(e):_u(e)},_bars(e,t){return this.data.map((s,n)=>{let r=s.value||0,i=n===this.currentIndex,o=i?"current":r?"filled":"empty",a=`${r/e*100}%`,c=i&&this.callout&&!this.horizontal;return this.horizontal?l`
          <div class="bar-group" data-state=${o}>
            ${t?l`<span class="bar-label" title=${s.label}>${s.label}</span>`:""}
            <div class="bar-track"><div class="bar" style=${`width:${a}`} title="${s.label}: ${r}"></div></div>
            ${this.showValues||i?l`<span class="bar-value">${r}</span>`:""}
          </div>`:l`
        <div class="bar-group" data-state=${o}>
          ${(this.showValues||i)&&!c?l`<span class="bar-value">${r}</span>`:""}
          <div
            class="bar"
            style=${`height:${a}`}
            title="${s.label}: ${r}"
          >${c?l`<span class="bar-callout">${this.callout}</span>`:""}</div>
          ${t?l`<span class="bar-label" title=${s.label}>${s.label}</span>`:""}
        </div>`})},render(){if(!this.data.length)return l`<div class="bar-chart-empty">${P("lc-chart","noData")}</div>`;let e=Math.max(...this.data.map(i=>i.value||0),1),t=`bar-chart bar-chart-${this.variant}${this.horizontal?" is-horizontal":""}`,s=this.callout&&!this.horizontal&&this.data[this.currentIndex]?" has-callout":"";if(!this.showAxis||this.horizontal)return l`
        <div
          class=${t+s}
          style="height:${this.horizontal?"auto":`${this.height}px`};gap:${this.gap}px"
        >
          ${this._bars(e,this.showLabels)}
        </div>`;let n=Su(e),r=[0,1,2,3,4].map(i=>({value:n*i/4,at:i*25}));return l`
      <div class="bar-chart-frame${s}" style="height:${this.height}px">
        <div class="bar-axis">
          ${r.map(i=>l`<span class="bar-tick" style="bottom:${i.at}%">${this._format(i.value)}</span>`)}
        </div>
        <div class="bar-plot">
          ${r.map(i=>l`<span class="bar-gridline" style="bottom:${i.at}%"></span>`)}
          <div class=${t} style="height:100%;gap:${this.gap}px">
            ${this._bars(n,!1)}
          </div>
        </div>
      </div>
      ${this.showLabels?l`<div class="bar-chart-labels" style="gap:${this.gap}px">
            ${this.data.map((i,o)=>l`<span class="bar-label" data-state=${o===this.currentIndex?"current":""} title=${i.label}>${i.label}</span>`)}
          </div>`:""}`}});var $b=(e,t,s)=>{if(!e.isRecurring)return[];let n=[],r=new Date(t),i=new Date(s),o=e.recurrenceEndDate?new Date(e.recurrenceEndDate):new Date(r.getTime()+31536e6),a=new Date(e.date),c=(p,b,f)=>{switch(b.recurrencePattern){case"daily":return!0;case"weekly":return p.getDay()===f.getDay();case"monthly":return p.getDate()===f.getDate();case"custom":return b.recurrenceDays?.includes(p.getDay());default:return!1}},u=(p,b)=>{switch(b){case"daily":p.setDate(p.getDate()+1);break;case"weekly":p.setDate(p.getDate()+7);break;case"monthly":p.setMonth(p.getMonth()+1);break;case"custom":p.setDate(p.getDate()+1);break}};for(;r<=i&&r<=o;)c(r,e,a)&&n.push({...e,id:`${e.id}-${me(r)}`,date:me(r),recurrenceParentId:e.id,isRecurring:!1}),u(r,e.recurrencePattern);return n},$o=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate(),me=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,hr=e=>{let[t,s,n]=String(e).split("-").map(Number);return new Date(t,(s||1)-1,n||1)},pr=e=>/^\d{4}-\d{2}-\d{2}$/.test(e)?hr(e):new Date(e),ko=e=>me(pr(e.date)),wo=e=>{let t=new Date(e.getFullYear(),e.getMonth(),e.getDate()-e.getDay());return Array.from({length:7},(s,n)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+n))},kb=e=>{let t=new Date,s=new Date(t.getTime()+6048e5);return e>=t&&e<=s},_b=(e,t)=>{let s=hr(e),n=new Date;n.setHours(0,0,0,0);let r=new Date(n);return r.setDate(r.getDate()+1),$o(s,n)?"TODAY":$o(s,r)?"TOMORROW":kb(s)?s.toLocaleDateString(t,{weekday:"long"}).toUpperCase():s.toLocaleDateString(t,{month:"short",day:"numeric"}).toUpperCase()},Tu=e=>e.reduce((t,s)=>({...t,[ko(s)]:[...t[ko(s)]||[],s]}),{}),xo=(e,t,s)=>{let n=new Date(e);n.setHours(0,0,0,0);let r=new Date(t);r.setHours(23,59,59,999);let i=[];return s.forEach(o=>{if(o.isRecurring)i.push(...$b(o,n,r));else{let a=pr(o.date);a>=n&&a<=r&&i.push(o)}}),i.sort((o,a)=>pr(o.date).getTime()-pr(a.date).getTime())},Sb=(e,t,s)=>new Date(t,e,1).toLocaleDateString(s,{month:"long",year:"numeric"}).toUpperCase(),Ab=(e,t,s)=>{let n=[],r=new Date(e,t,1),i=new Date(e,t+1,0),o=r.getDay(),a=i.getDate(),c=new Date;c.setHours(0,0,0,0);let u=Tu(s);for(let b=o-1;b>=0;b--){let f=new Date(e,t,-b),y=me(f);n.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:u[y]||[]})}for(let b=1;b<=a;b++){let f=new Date(e,t,b),y=me(f);f.setHours(0,0,0,0),n.push({date:f,day:b,isCurrentMonth:!0,isToday:f.getTime()===c.getTime(),events:u[y]||[]})}let p=42-n.length;for(let b=1;b<=p;b++){let f=new Date(e,t+1,b),y=me(f);n.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:u[y]||[]})}return n},Iu=k({tag:"lc-calendar",style:!0,props:{events:d.array({defaultValue:[]}),viewMode:d.string({defaultValue:"month",enum:["list","month","week"]}),currentMonth:d.number(new Date().getMonth()),currentYear:d.number(new Date().getFullYear()),selectedDate:"",showDayPanel:!1,dayPanel:!0,showViewToggle:!0,showNavigation:!0,showTodayButton:!0,locale:"en",monthsAhead:3,renderEvent:d.function(),onDayDrop:d.function()},_handleDayDrop(e,t){t.preventDefault();let s=t.dataTransfer?.getData("text/plain");if(!s)return;let n=me(e.date);this.onDayDrop?.(n,s,t)},getEventsForCalendar(){if(this.viewMode==="list"){let s=new Date,n=new Date(s);return n.setMonth(n.getMonth()+this.monthsAhead),xo(s,n,this.events)}if(this.viewMode==="week"){let s=wo(this._weekAnchor());return xo(s[0],s[6],this.events)}let e=new Date(this.currentYear,this.currentMonth-this.monthsAhead,1),t=new Date(this.currentYear,this.currentMonth+this.monthsAhead+1,0);return xo(e,t,this.events)},handleNav(e){e===-1?this.currentMonth===0?(this.currentMonth=11,this.currentYear--):this.currentMonth--:this.currentMonth===11?(this.currentMonth=0,this.currentYear++):this.currentMonth++,this.showDayPanel=!1,this.$emit("month-change",{month:this.currentMonth,year:this.currentYear})},_weekAnchor(){return this.selectedDate?hr(this.selectedDate):new Date},handleWeekNav(e){let t=this._weekAnchor();t.setDate(t.getDate()+e*7),this.selectedDate=me(t);let s=wo(t);this.$emit("week-change",{start:me(s[0]),end:me(s[6])})},handleWeekDayClick(e){let t=me(e.date);this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleTodayClick(){let e=new Date;this.viewMode==="week"&&(this.selectedDate=me(e)),this.currentMonth=e.getMonth(),this.currentYear=e.getFullYear(),this.showDayPanel=!1},handleViewToggle(e){this.viewMode=e},handleDayClick(e){let t=me(e.date),s=e.events.length>0;this.dayPanel?this.selectedDate===t?this.showDayPanel=!this.showDayPanel&&s:(this.selectedDate=t,this.showDayPanel=s):this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleClosePanel(){this.showDayPanel=!1},handleEventClick(e,t){t?.stopPropagation(),this.$emit("event-click",{event:e})},getEventsForSelectedDay(){return this.selectedDate?this.getEventsForCalendar().filter(e=>ko(e)===this.selectedDate):[]},render(){let e=this.getEventsForCalendar(),t=Tu(e);return l`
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
              ${P("lc-calendar",e)}
            </button>
          `)}
      </div>
    `},renderWeekView(e){let t=new Date,s=wo(this._weekAnchor()),n=new Intl.DateTimeFormat(this.locale,{month:"short",day:"numeric",year:"numeric"}).formatRange(s[0],s[6]),r=!!this.onDayDrop;return l`
      <div class="week-view" part="lc-calendar-week-view">
        ${this.showNavigation?l`
          <div class="grid-header" part="lc-calendar-header">
            <button type="button" @click=${()=>this.handleWeekNav(-1)} class="nav-btn" part="lc-calendar-nav-btn lc-calendar-nav-btn-prev">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <h2 class="month-label" part="lc-calendar-month-label lc-calendar-week-label">${n}</h2>
            <button type="button" @click=${()=>this.handleWeekNav(1)} class="nav-btn" part="lc-calendar-nav-btn lc-calendar-nav-btn-next">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        `:null}
        ${s.map(i=>{let o=me(i),a={date:i,day:i.getDate(),isCurrentMonth:!0,isToday:$o(i,t),events:e[o]||[]},c=this.selectedDate===o;return l`
            <div
              class="week-day"
              part="lc-calendar-week-day ${a.isToday?"lc-calendar-week-day-today":""} ${c?"lc-calendar-week-day-selected":""}"
              data-date=${o}
              @click=${()=>this.handleWeekDayClick(a)}
              @dragover=${r?u=>{u.preventDefault(),u.dataTransfer&&(u.dataTransfer.dropEffect="move")}:null}
              @drop=${r?u=>this._handleDayDrop(a,u):null}
            >
              <div class="week-day-label" part="lc-calendar-week-day-label">
                <span part="lc-calendar-day-number lc-calendar-week-day-number ${a.isToday?"lc-calendar-week-day-number-today":""}">${a.day}</span>
                <span part="lc-calendar-weekday-name">${i.toLocaleDateString(this.locale,{weekday:"long"})}</span>
              </div>
              <div class="week-events" part="lc-calendar-week-events">
                ${a.events.map(u=>l`
                    <div
                      class="week-event"
                      part="lc-calendar-week-event"
                      data-category="${u.category||""}"
                      @click=${p=>this.handleEventClick(u,p)}
                    >
                      ${this.renderEvent?this.renderEvent(u):l`
                              <div part="lc-calendar-week-event-card">
                                ${u.time?l`<span part="lc-calendar-week-event-time">${u.time}</span>`:null}
                                <span part="lc-calendar-week-event-title">${u.title}</span>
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
          <p class="empty-text">${P("lc-calendar","noneScheduled")}</p>
        </div>
      `:l`
      <div class="list-view" part="lc-calendar-list">
        ${t.map(s=>{let n=e[s],r=_b(s,this.locale);return l`
            <div class="list-section" part="lc-calendar-list-section">
              <h2 class="list-section-title" part="lc-calendar-list-section-title">${r}</h2>
              <div class="list-items">
                ${n.map(i=>l`
                    <div
                      @click=${o=>this.handleEventClick(i,o)}
                      class="list-item"
                      part="lc-calendar-list-item"
                      data-category="${i.category||""}"
                    >
                      ${i.image?l`<img
                            src="${i.image}"
                            alt="${i.title}"
                            class="list-item-image"
                            part="lc-calendar-list-item-image"
                          />`:null}
                      <div class="list-item-content" part="lc-calendar-list-item-content">
                        <div class="list-item-header">
                          <h3 class="list-item-title" part="lc-calendar-list-item-title">${i.title}</h3>
                          ${i.recurrenceParentId?l`<span class="recurring-badge" part="lc-calendar-recurring-badge">🔁</span>`:null}
                        </div>
                        <p class="list-item-meta" part="lc-calendar-list-item-meta">
                          ${i.time||""} ${i.venue||i.address?`\u2022 ${i.venue||i.address}`:""}
                        </p>
                        <slot name="list-item-extra" .event=${i}></slot>
                      </div>
                    </div>
                  `)}
              </div>
            </div>
          `})}
      </div>
    `},renderGridView(e){let t=Ab(this.currentYear,this.currentMonth,e),s=Sb(this.currentMonth,this.currentYear,this.locale),n=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];return l`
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
            ${n.map(r=>l`<div class="weekday" part="lc-calendar-weekday">${r}</div>`)}
          </div>
          <div class="days-grid" part="lc-calendar-days-grid">
            ${t.map(r=>{let i=this.selectedDate===me(r.date),o=r.events.length>0,a=!!this.onDayDrop;return l`
                <div
                  @click=${()=>this.handleDayClick(r)}
                  @dragover=${a?c=>{c.preventDefault(),c.dataTransfer&&(c.dataTransfer.dropEffect="move")}:null}
                  @drop=${a?c=>this._handleDayDrop(r,c):null}
                  class="day-cell ${r.isToday?"today":""} ${i?"selected":""} ${r.isCurrentMonth?"":"other-month"} ${o?"has-events":""}"
                  part="lc-calendar-day ${r.isToday?"lc-calendar-day-today":""} ${i?"lc-calendar-day-selected":""} ${r.isCurrentMonth?"":"lc-calendar-day-other-month"}"
                >
                  <span class="day-number" part="lc-calendar-day-number">${r.day}</span>
                  ${o?l`
                        <div class="day-events" part="lc-calendar-day-events">
                          ${r.events.slice(0,2).map(c=>this.renderEvent?this.renderEvent(c):l`
                                  <div
                                    class="event-indicator"
                                    part="lc-calendar-event"
                                    data-category="${c.category||""}"
                                  >
                                    ${c.title.length>12?c.title.substring(0,12)+"...":c.title}
                                  </div>
                                `)}
                          ${r.events.length>2?l`<div class="more-events" part="lc-calendar-more-events">+${r.events.length-2} more</div>`:null}
                        </div>
                      `:null}
                </div>
              `})}
          </div>
        </div>

        ${this.showDayPanel?this.renderDayDetailPanel():null}
      </div>
    `},renderDayDetailPanel(){let e=this.getEventsForSelectedDay(),s=hr(this.selectedDate).toLocaleDateString(this.locale,{weekday:"long",month:"short",day:"numeric"}).toUpperCase();return l`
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
          ${e.length===0?l`<p class="panel-empty" part="lc-calendar-panel-empty">${P("lc-calendar","noneThisDay")}</p>`:e.map(n=>l`
                  <div
                    @click=${r=>this.handleEventClick(n,r)}
                    class="panel-item"
                    part="lc-calendar-panel-item"
                    data-category="${n.category||""}"
                  >
                    ${n.image?l`<img
                          src="${n.image}"
                          alt="${n.title}"
                          class="panel-item-image"
                          part="lc-calendar-panel-item-image"
                        />`:null}
                    <div class="panel-item-content" part="lc-calendar-panel-item-content">
                      <div class="panel-item-header">
                        <h4 class="panel-item-title" part="lc-calendar-panel-item-title">${n.title}</h4>
                        ${n.recurrenceParentId?l`<span class="recurring-badge" part="lc-calendar-recurring-badge">🔁</span>`:null}
                      </div>
                      <p class="panel-item-meta" part="lc-calendar-panel-item-meta">
                        ${n.time||""} ${n.venue||n.address?`\u2022 ${n.venue||n.address}`:""}
                      </p>
                    </div>
                  </div>
                `)}
        </div>
      </div>
    `}});var Du=k({tag:"lc-container",style:!0,props:{padding:d.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:d.string({enum:["visible","hidden","auto","scroll"]}),variant:d.string({enum:["default","filled","outlined","elevated"]})}});var Eu=k({tag:"lc-device",props:{device:d.string({defaultValue:"iphone",enum:["iphone","android","ipad","desktop"]}),width:"375px",height:"812px",scale:"1",showNotch:!0,showControls:!0},style:!0,updated(){this.style.setProperty("--device-width",this.width),this.style.setProperty("--device-height",this.height),this.style.setProperty("--device-scale",this.scale)},render(){return l`

      <div part="lc-device-container" class="device-container">
        <div part="lc-device-screen" class="device-screen">
          ${this.showNotch&&this.device==="iphone"?l`<div part="lc-device-notch" class="device-notch"></div>`:""}

          <slot></slot>

          ${this.showControls&&this.device==="iphone"?l`<div part="lc-device-home-indicator" class="device-home-indicator"></div>`:""}
        </div>
      </div>
    `}});var Cu=k({tag:"lc-draggable",style:!0,props:{"dragged-id":d.string(),handle:"",target:d.string(),onDragged:d.function(),_lastDownTarget:d.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(s=>this.handleDragStart(s)),t=(s=>this.handleDragEnd(s));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let s=(n=>{this._lastDownTarget=n.target});this.addEventListener("mousedown",s,!0),this.$own(()=>this.removeEventListener("mousedown",s,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Mu=k({tag:"lc-droparea",style:!0,props:{_dropIndex:d.number({reactive:!1,defaultValue:-1}),onDropped:d.function(),"droparea-id":d.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),s=this.handleDragEnter.bind(this),n=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",s),this.addEventListener("dragleave",n),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",s),this.removeEventListener("dragleave",n)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),s=this["droparea-id"],n={draggedId:t,targetId:s,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(n),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),s=this.direction==="horizontal",n=t.length;for(let a=0;a<t.length;a++){let c=t[a].getBoundingClientRect();if(s){let u=c.left+c.width/2;if(e<u){n=a;break}}else{let u=c.top+c.height/2;if(e<u){n=a;break}}}this._dropIndex=n;let r=this.getBoundingClientRect(),i;if(t.length===0)i=4;else if(n<t.length){let a=t[n].getBoundingClientRect();i=s?a.left-r.left:a.top-r.top}else{let c=t[t.length-1].getBoundingClientRect();i=s?c.right-r.left:c.bottom-r.top}let o=s?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(o,`${i}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Ou=(e,t,s=["xs","sm","md","lg","xl","xxl"])=>{let n=ct.breakpoint,r=s.indexOf(n);for(let i=r;i>=0;i--){let o=s[i],a=o==="xs"?t:`${t}-${o}`;if(e.hasAttribute(a))return e.getAttribute(a);if(e[a]!==void 0&&e[a]!==null)return e[a]}return null};var Pu=k({tag:"lc-grid",props:{columns:"auto-fit",minColumnWidth:"250px",cols:d.string(),rows:d.string(),gap:d.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:d.string({defaultValue:"stretch",enum:["start","center","end","stretch"]}),justify:d.string({defaultValue:"start",enum:["start","center","end","stretch"]}),_effectiveCols:d.string({attribute:!1}),_breakpoint:d.string({reactive:!1,defaultValue:""})},style:!0,connected(){this._breakpoint=ct.breakpoint,this._updateResponsiveCols(),this.$own(ct.subscribe(({breakpoint:e})=>{e!==this._breakpoint&&(this._breakpoint=e,this._updateResponsiveCols())}))},_updateResponsiveCols(){let e=Ou(this,"columns");this._effectiveCols=e?String(e):this.columns},render(){let e=this._effectiveCols||this.columns,t=[],s=/^\d+$/.test(e);this.cols?t.push(`--lc-grid-cols: repeat(${this.cols}, 1fr)`):s&&t.push(`--lc-grid-cols: repeat(${e}, 1fr)`),this.rows&&t.push(`--lc-grid-rows: ${this.rows}`),this.minColumnWidth&&t.push(`--lc-grid-min-column-width: ${this.minColumnWidth}`);let n=t.length>0?t.join("; "):"";return l`
      <div part="lc-grid-container" class="grid" style=${n}>
        <slot></slot>
      </div>
    `}});var _o=/^[a-z][a-z0-9-]*$/,Tb=/stroke-width="[\d.]+"/g;var Ib=({body:e,width:t,height:s},{solid:n=!1,bold:r=!1}={})=>{let i=e.replaceAll("currentColor","#000"),o=n?i.replaceAll('fill="none"','fill="#000"'):i,a=r?o.replace(Tb,'stroke-width="2.5"'):o;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${s}">${a}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},Db=({body:e})=>e.includes('fill="none"'),Eb=({body:e})=>/stroke-width="[\d.]+"/.test(e),Ru=(e,t,{solid:s=!1,bold:n=!1}={})=>{if(!_o.test(e)||s&&!Db(t)||n&&!Eb(t))return"";let r=`:where(.lc-icon,lc-icon)[name="${e}"]${s?"[solid]":""}${n?"[bold]":""}`,i=Ib(t,{solid:s,bold:n});return s||n?`${r}{--lc-icon-mask:url("${i}")}`:`${r}{--lc-icon-mask:url("${i}");--lc-icon-paint:currentColor}`};var Lu=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var So=e=>typeof e=="string"&&_o.test(e),Nu=new Map,To=new Set,zu=new Set,Ws=null,mr="",ju=()=>{let e=globalThis.document;return Ws||!e||typeof CSSStyleSheet>"u"||(Ws=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,Ws]),Ws};var Cb=e=>{if(zu.has(e))return;let t=ju();t&&(zu.add(e),mr+=`${Lu(e)}
`,t.replaceSync(mr))},Mb=e=>{let t=Nu.get(e);return t||Nu.set(e,t=Bt.load?Bt.load(e):Promise.resolve(null)),t},Ao=new Set,Ob=(e,t)=>{let s=globalThis.document;if(Ao.has(t)||!s||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let n=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Ao.has(t)||Bt.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Ao.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});s.readyState==="complete"?n():globalThis.addEventListener("load",n,{once:!0})},Fu=(e,t)=>t?`${e}[${t}]`:e,Vu=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],Pb=async(e,t,s)=>{let n=await Mb(e),r=ju();if(!n||!r)return;let i="";for(let o of Vu(t,s)){let a=Fu(e,o);if(To.has(a))continue;To.add(a);let c=Ru(e,n,{solid:o==="solid",bold:o==="bold"});c&&(i+=`${c}
`)}i&&(mr+=i,r.replaceSync(mr))},Uu=k({tag:"lc-icon",style:!0,props:{name:d.string(),solid:d.boolean(),bold:d.boolean(),size:d.string(),color:d.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,s=!1){if(So(e)&&!Bt.load&&Ob(this,e),!(!So(e)||!Bt.load||Vu(t,s).every(n=>To.has(Fu(e,n)))))return xa(Pb(e,t,s),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},n=>console.error(`Error drawing icon: ${e}`,n))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&Cb(this.size)},render(){return this.name&&!So(this.name)?this.name:null}});var Bu=k({tag:"lc-alert",icons:["circle-check","circle-x","triangle-alert","info","sticky-note","lightbulb"],style:!0,props:{variant:d.string({defaultValue:"default",enum:["default","success","warning","error","info","note","tip"]}),icon:"",title:""},_getIcon(e){let t={success:"circle-check",error:"circle-x",warning:"triangle-alert",info:"info",note:"sticky-note",tip:"lightbulb",default:"info"};return this.icon||t[e]||t.default},render(){return l`
			<div part="lc-alert-alert" class="alert alert-${this.variant}" role="alert">
				<div part="lc-alert-icon" class="alert-icon">
					<lc-icon name=${this._getIcon(this.variant)}></lc-icon>
				</div>
				<div part="lc-alert-content" class="alert-content">
					${this.title?l`<div part="lc-alert-title" class="alert-title">${this.title}</div>`:""}
					<slot></slot>
				</div>
			</div>
		`}});var qu=8,Wu=k({tag:"lc-avatar",props:{src:d.string(),name:d.string(),seed:d.string(),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),shape:d.string({defaultValue:"circle",enum:["circle","square","rounded"]}),status:d.string({enum:["online","offline","busy","away"]}),ring:d.string({defaultValue:"",enum:["","muted","primary","secondary","highlight","bar"]}),icon:"user",_failed:d.boolean({attribute:!1,defaultValue:!1})},style:!0,willUpdate({changedProps:e}){e.has("src")&&(this._failed=!1)},updated({changedProps:e}){if(!(e.has("seed")||e.has("name")||e.has("src")||e.has("_failed")))return;let t=this.seed||this.name;if(!t||this.src&&!this._failed)return this.style.removeProperty("--lc-avatar-fill");let s=[...String(t)].reduce((r,i)=>r+i.charCodeAt(0),0)%qu,n=Math.round(s*360/qu);this.style.setProperty("--lc-avatar-fill",`var(--lc-avatar-swatch-${s}, hsl(${n} 60% 85%))`)},getInitials(e){if(!e)return null;let t=e.trim().split(/\s+/);return t.length===1?t[0].substring(0,2).toUpperCase():(t[0][0]+t[t.length-1][0]).toUpperCase()},render(){let e=this.getInitials(this.name);return l`
      ${this.src&&!this._failed?l`<img src="${this.src}" alt="${this.name||P("lc-avatar","alt")}" @error=${()=>{this._failed=!0}} />`:e?l`<span class="initials">${e}</span>`:l`<lc-icon name=${this.icon}></lc-icon>`}
      ${this.status?l`<span class="status status--${this.status}"></span>`:""}
    `}});var Hu=k({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:d.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:d.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:d.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:d.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:d.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:d.string(),heading:d.string(),ariaLabel:d.string()},_click(e){if(!this.href)return;let t=e.composedPath(),s=this.querySelector(":scope > a[part~=lc-card-link]"),n=s?t.indexOf(s):-1;if(t.slice(0,n===-1?t.length:n).some(i=>i instanceof Element&&i.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();Oe.click(e)},render(){let e=l`
      ${this.heading||this.icon?l`<div part="lc-card-header lc-card-header-row">
              ${this.icon?l`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?l`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:l`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?l`<a part="lc-card-link" href=${Oe.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var Ku={sm:22,md:30,lg:40},Yu=k({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:d.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return l`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?l`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${Ku[this.size]||Ku.md}></lc-icon></div>`:D}
        ${this.title?l`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?l`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var Gu=k({tag:"lc-join",props:{orientation:d.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var Qu=k({tag:"lc-kanban",style:!0,props:{rows:d.array({defaultValue:[]}),columns:d.array({defaultValue:[]}),groupByField:"section",addable:!1,nestable:!1,addPlaceholder:"",onMove:d.function(),onAdd:d.function(),onSelect:d.function(),renderItem:d.function(),renderColumnActions:d.function(),newTitles:d.object({defaultValue:{}}),dropTarget:d.object({defaultValue:null})},_resolvedColumns(){if(this.columns.length)return this.columns;let e=new Set;for(let t of this.rows||[]){let s=t?.[this.groupByField];s!=null&&e.add(String(s))}return[...e].map(t=>({name:t}))},_rowsForColumn(e){return(this.rows||[]).filter(t=>String(t[this.groupByField]??"")===e)},_handleColumnDrop(e,t){if(e.defaultPrevented)return;let s=e.dataTransfer?.getData("text/plain");s&&(this.dropTarget=null,this.onMove?.(s,t,{beforeId:null,afterId:null,nestUnderId:null}))},_handleCardDragOver(e,t,s){e.preventDefault(),e.stopPropagation(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");let n=e.currentTarget.getBoundingClientRect(),i=(e.clientY-n.top)/n.height,o;this.nestable&&i>=.33&&i<=.67?o="on":i<.5?o="above":o="below";let a=String(t);(this.dropTarget?.cardId!==a||this.dropTarget?.zone!==o||this.dropTarget?.column!==s)&&(this.dropTarget={cardId:a,zone:o,column:s})},_handleCardDragLeave(e,t){e.relatedTarget&&e.currentTarget.contains(e.relatedTarget)||this.dropTarget?.cardId===String(t)&&(this.dropTarget=null)},_handleCardDrop(e,t,s){e.preventDefault(),e.stopPropagation();let n=e.dataTransfer?.getData("text/plain"),r=this.dropTarget?.zone||"below";this.dropTarget=null,n&&(String(t)===n&&r!=="on"||this.onMove?.(n,s,{beforeId:r==="above"?t:null,afterId:r==="below"?t:null,nestUnderId:r==="on"?t:null}))},_submitAdd(e){let t=(this.newTitles[e]||"").trim();t&&(this.onAdd?.(e,t),this.newTitles={...this.newTitles,[e]:""})},_defaultCard(e){let t=e.title||e.name||`#${e.id}`;return l`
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
                .ondrop=${n=>this._handleColumnDrop(n,t.name)}
              >
                ${s.map(n=>l`
                    <lc-draggable
                      dragged-id=${n.id}
                      class=${this._cardWrapperClass(n.id,t.name)}
                      @dragover=${r=>this._handleCardDragOver(r,n.id,t.name)}
                      @dragleave=${r=>this._handleCardDragLeave(r,n.id)}
                      @drop=${r=>this._handleCardDrop(r,n.id,t.name)}
                    >
                      ${this.renderItem?this.renderItem(n):this._defaultCard(n)}
                    </lc-draggable>
                  `)}
              </lc-droparea>
              ${this.addable?l`
                    <div class="lc-kanban-footer">
                      <lc-icon name="plus" size="12"></lc-icon>
                      <input
                        type="text"
                        placeholder=${this.addPlaceholder||P("lc-kanban","addPlaceholder")}
                        .value=${this.newTitles[t.name]||""}
                        @input=${n=>{this.newTitles={...this.newTitles,[t.name]:n.target.value}}}
                        @keydown=${n=>{n.key==="Enter"&&this._submitAdd(t.name)}}
                      />
                    </div>
                  `:""}
            </div>
          `})}
      </div>
    `}});var Ju=k({tag:"lc-label",props:{for:d.string(),text:d.string(),required:!1,inline:!1},style:!0,render(){return l`
      <label class="label" for=${this.for||""}>${this.text}${this.required?l`<span class="label-required">*</span>`:""}</label>
    `}});var Xu=null,ep=e=>{Xu=e},Zu=new Map,tp=e=>{let t=Xu,s=globalThis.customElements;if(t===null||s===void 0)return null;let n=e.filter(r=>s.get(r)===void 0);return n.length===0?null:Promise.all(n.map(r=>{let i=Zu.get(r);if(i!==void 0)return i;let o=t(r);return Zu.set(r,o),o})).then(()=>{})};var Io="lc-form",sp="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",Hs=(e,t,s)=>{t.includes(".")||t.includes("[")?Mc(e,t,s):e[t]=s},fr=e=>String(e).padStart(2,"0"),Rb=/^\d{4}-\d{2}-\d{2}$/,Lb=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,np=(e,t=!1)=>{if(typeof e=="string"){if(Rb.test(e))return t?`${e}T00:00`:e;if(Lb.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let s=new Date(e);if(Number.isNaN(s.getTime()))return e;let n=`${s.getFullYear()}-${fr(s.getMonth()+1)}-${fr(s.getDate())}`;return t?`${n}T${fr(s.getHours())}:${fr(s.getMinutes())}`:n},rp=k({tag:"lc-form",style:!0,props:{fields:d.array({defaultValue:[]}),data:d.object({defaultValue:{}}),loading:!1,typeHandlers:d.object({attribute:!1,defaultValue:{}}),errors:d.object({defaultValue:{}}),layout:d.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:d.object({attribute:!1,defaultValue:()=>({})}),_loads:d.object({reactive:!1,defaultValue:()=>new Map}),_refusing:d.boolean({reactive:!1,defaultValue:!1}),_pendingControls:d.boolean({reactive:!1,defaultValue:!1}),_controlLoad:d.number({reactive:!1,defaultValue:0})},events:{"field-change":d.object({name:d.string(),value:d.any(),values:d.object()}),"form-invalid":d.object({errors:d.object()}),"form-submit":d.object()},connected(){for(let s of this.fields||[])s.loadOptions&&this.loadFieldOptions(s);let e=s=>this._onControlEdit(s),t=s=>this._onControlInvalid(s);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=tp([...Rc(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;if(!s)return;let n=this.getFieldConfig(s);n.name&&(this.errors={...this.errors,[s]:t.validationMessage||P(Io,"required",{label:n.label||s})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let s of this.visibleFields()){if(!s.required)continue;let n=e[s.name];(n==null||n===""||Array.isArray(n)&&n.length===0)&&(t[s.name]=P(Io,"required",{label:s.label||s.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${sp}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:s}=e;if(!s)return!0;let n=t??this.data;return typeof s=="function"?!!s(n):!!n[s]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let s=t.dependsOn;!s||!(Array.isArray(s)?s:[s]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let s=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:s,error:""}};try{let n=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:n||[],error:""}}}catch(n){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:n instanceof Error?n.message:P(Io,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let s=this._options[e.name],n=s?.options??[],r=Array.isArray(t)?t:t===""||t==null?[]:[t],i=new Set(n.map(a=>typeof a=="object"?a.value:a)),o=r.filter(a=>!i.has(a)).map(a=>({value:a,label:String(a)}));return{...e,options:[...n,...o],disabled:e.disabled||!!s?.loading,...s?.error?{help:s.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},s=new Set(this.visibleFields().map(n=>n.name));for(let n of this.fields||[])s.has(n.name)&&(n.cmsType||n.type==="object"||n.type==="array"||this.typeHandlers[n.type]?.render)&&this.data[n.name]!==void 0&&(t[n.name]=this.data[n.name]);return e.forEach(n=>{let r=n.closest(sp);if(r&&r!==n)return;let i=n.getAttribute("name")||n.name;if(!i||!s.has(i))return;let o=n.tagName.toLowerCase(),a=this.getFieldConfig(i);if(o==="lc-checkbox"||o==="lc-switch"||n.type==="checkbox"){Hs(t,i,n.checked===!0);return}if(n.type==="number"||n.getAttribute("type")==="number"){let p=n.value;Hs(t,i,p!==""&&p!==null&&p!==void 0?parseFloat(String(p)):null);return}if(o==="lc-file-upload"){Hs(t,i,n.value??(a.type==="files"?[]:null));return}if(n.multiple||n.hasAttribute("multiple")||a.type==="multi-select"){let p=n.value;Hs(t,i,Array.isArray(p)?p:p&&p!==""?[p]:[]);return}let u=n.value;Hs(t,i,u===""||u===void 0?null:u)}),t},serialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!=null&&!(s.type==="file"||s.type==="files")){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].serialize?.(n,s)??n;continue}switch(s.type){case"json":if(typeof n=="string")try{t[s.name]=JSON.parse(n)}catch{}break;case"textarea":if(s.name.includes("json")||typeof s.defaultValue=="object")try{t[s.name]=JSON.parse(n)}catch{}break;case"number":typeof n=="string"&&(t[s.name]=n===""?null:parseFloat(n)||0);break;case"switch":case"checkbox":typeof n=="string"&&(t[s.name]=n==="true"||n==="1");break}}}return t},deserialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!==void 0){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].deserialize?.(n,s)??n;continue}switch(s.type){case"json":typeof n!="string"&&(t[s.name]=JSON.stringify(n,null,2));break;case"textarea":(Array.isArray(n)||typeof n=="object"&&n!==null)&&(t[s.name]=JSON.stringify(n,null,2));break;case"date":n&&(t[s.name]=np(n));break;case"datetime-local":n&&(t[s.name]=np(n,!0));break}}}return t},_onControlEdit(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;!s||!this.getFieldConfig(s).name||queueMicrotask(()=>this._announceEdit(s))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let s=this.collectFormData(),n=this.serialize(s);this.$emit("form-submit",n)},renderField(e,t){let s=this.typeHandlers[e.type]?.render;if(s)return s(e,t,i=>this._fieldChanged(e,i));let r=e.type==="object"||e.type==="array"||!!(e.cmsType&&Pc(e.cmsType))?i=>this._fieldChanged(e,i):()=>queueMicrotask(()=>this._announceEdit(e.name));return Hn(e,t,r,l)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([s,n])=>[Kn(s),String(n)]));return l`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(s=>{let n=e[s.name],r={...this._withOptions(s,n),errors:t},i=t[Kn(r.name)],o=r.help||r.description;return l`
            <div class="form-field ${r.class||""} ${i?"has-error":""}">
              ${r.label&&!Nc(r)?l`<lc-label text=${r.label} ?required=${r.required}></lc-label>`:""}
              ${this.renderField(r,n)}
              ${o?l`<small class="form-hint">${o}</small>`:""}
              ${i?l`<span class="form-error" role="alert">${i}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var ip=k({mixins:[Yt],tag:"lc-input",props:{type:d.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:d.string(),min:d.any({defaultValue:null}),max:d.any({defaultValue:null}),step:d.any({defaultValue:null}),prefix:"",ariaLabel:d.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=l`<input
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
    `}});var op=k({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:d.boolean(),static:!1},events:{select:d.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&Oe.click(e),this.$emit("select",{href:this.href})},render(){let e=l`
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
      </slot>`;return this.static?l`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?l`<a part="lc-list-row-row" href=${Oe.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:l`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var ap=k({tag:"lc-media-card",style:!0,props:{src:d.string(),alt:d.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:d.boolean({attribute:!1})},events:{close:d.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(s=>s.nodeType===Node.ELEMENT_NODE||(s.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return l`
      <div part="lc-media-card-media" class="media" style="aspect-ratio:${this.aspect}">
        ${this.src?l`<img part="lc-media-card-image" src=${this.src} alt=${this.alt||""} loading="lazy" />`:D}
        ${this.scrim?l`<div part="lc-media-card-scrim" class="scrim"></div>`:D}
        <div part="lc-media-card-top" class="top"><slot name="top"></slot></div>
        ${this.closable?l`<button
              type="button"
              part="lc-media-card-close"
              class="close"
              aria-label=${P("lc-media-card","close",{label:this.alt})}
              @click=${this._close}
            ><lc-icon name="x" size="xs"></lc-icon></button>`:D}
        <div part="lc-media-card-bottom" class="bottom"><slot name="bottom"></slot></div>
      </div>
      <div part="lc-media-card-body" class="body" ?hidden=${!this._hasBody}><slot @slotchange=${e=>this._onBodyChange(e)}></slot></div>
    `}});var Nb=0,lp=!1,zb=e=>{if(e.key!=="Escape")return;let t=ve.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},cp=()=>{document.body.style.overflow=ve.stack.value.some(e=>e.lockScroll)?"hidden":""},ve={stack:Se([]),open(e,{dismiss:t,dismissible:s=!0,lockScroll:n=!1,restoreFocus:r=!0}={}){lp||(document.addEventListener("keydown",zb,!0),lp=!0);let i=document.activeElement,o=r&&i instanceof HTMLElement?i:null,a=`ov${Nb+=1}`;return ve.stack.value=[...ve.stack.value,{id:a,host:e,dismiss:t,dismissible:s,lockScroll:n,opener:o}],cp(),a},close(e){let t=ve.stack.value.find(s=>s.id===e);t&&(ve.stack.value=ve.stack.value.filter(s=>s.id!==e),cp(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&ve.stack.value.at(-1)?.id===e},closeTop(){ve.close(ve.stack.value.at(-1)?.id??null)}};var dp=({prop:e="open",lockScroll:t=!1,restoreFocus:s=!0,dismissible:n}={})=>Ft({props:{_overlayId:d.string({attribute:!1,defaultValue:null})},updated({changedProps:r}){if(!r.has(e))return;let i=this;this[e]&&!this._overlayId?this._overlayId=ve.open(this,{lockScroll:t,restoreFocus:s,dismissible:n??typeof i.onEscape=="function",dismiss:()=>i.onEscape?.()}):!this[e]&&this._overlayId&&(ve.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(ve.close(this._overlayId),this._overlayId=null)}});var up=k({mixins:[dp({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:d.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:d.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:d.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let s=e.getBoundingClientRect();s.top<=t.clientY&&t.clientY<=s.top+s.height&&s.left<=t.clientX&&t.clientX<=s.left+s.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return l`
      <slot name="trigger" @click=${this.showModal.bind(this)}></slot>
      <dialog part="lc-modal-dialog">
        <div part="lc-modal-header" class="modal-header">
          <slot name="header"></slot>
          <button type="button"
            part="lc-modal-close-button"
            class="modal-close-button"
            @click=${()=>this.close()}
            aria-label=${P("lc-modal","close")}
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
    `}});var pp=k({tag:"lc-pie-chart",style:!0,props:{data:d.array({defaultValue:[]}),size:200,donut:!1,donutWidth:40,showLabels:!1,showLegend:!0,centerLabel:d.string(),centerSub:d.string()},_colors:["var(--color-primary)","var(--color-secondary)","var(--color-success)","var(--color-warning)","var(--color-danger)","var(--color-info, #3b82f6)","#8b5cf6","#ec4899","#14b8a6","#f97316"],render(){if(!this.data||this.data.length===0)return l`<div class="pie-chart-empty">${P("lc-chart","noData")}</div>`;let e=this.data.reduce((o,a)=>o+(a.value||0),0);if(e===0)return l`<div class="pie-chart-empty">${P("lc-chart","noData")}</div>`;let t=this.size/2,s=t-10,n=this.donut?s-this.donutWidth:0,r=-90,i=this.data.map((o,a)=>{let c=(o.value||0)/e,u=c*360,p=r,b=r+u;return r=b,{...o,percentage:c,startAngle:p,endAngle:b,color:o.color||this._colors[a%this._colors.length]}});return l`
			<div class="pie-chart">
				<div class="pie-figure">
				<svg
					class="pie-chart-svg"
					width="${this.size}"
					height="${this.size}"
					viewBox="0 0 ${this.size} ${this.size}"
				>
					${i.map(o=>{let a=this._createSlicePath(t,s,n,o.startAngle,o.endAngle);return vs`
							<path
								class="pie-slice"
								d="${a}"
								fill="${o.color}"
							>
								<title>${o.label}: ${o.value} (${Math.round(o.percentage*100)}%)</title>
							</path>
						`})}

					${this.donut?vs`
						<circle
							class="pie-center"
							cx="${t}"
							cy="${t}"
							r="${n-2}"
							fill="var(--color-surface)"
						></circle>
					`:""}
				</svg>
				${this.donut&&(this.centerLabel||this.centerSub)?l`
					<div class="pie-center-text" style="max-width:${Math.max(n*1.6,0)}px">
						${this.centerLabel?l`<span class="pie-center-label">${this.centerLabel}</span>`:""}
						${this.centerSub?l`<span class="pie-center-sub">${this.centerSub}</span>`:""}
					</div>
				`:""}
				</div>

				${this.showLegend?l`
					<div class="pie-legend">
						${i.map(o=>l`
							<div class="pie-legend-item">
								<span class="pie-legend-color" style="background: ${o.color}"></span>
								<span class="pie-legend-label">${o.label}</span>
								<span class="pie-legend-value">${Math.round(o.percentage*100)}%</span>
							</div>
						`)}
					</div>
				`:""}
			</div>
		`},_createSlicePath(e,t,s,n,r){let i=n*Math.PI/180,o=r*Math.PI/180,a=e+t*Math.cos(i),c=e+t*Math.sin(i),u=e+t*Math.cos(o),p=e+t*Math.sin(o),b=r-n>180?1:0;if(s>0){let f=e+s*Math.cos(o),y=e+s*Math.sin(o),w=e+s*Math.cos(i),A=e+s*Math.sin(i);return`
				M ${a} ${c}
				A ${t} ${t} 0 ${b} 1 ${u} ${p}
				L ${f} ${y}
				A ${s} ${s} 0 ${b} 0 ${w} ${A}
				Z
			`}return`
			M ${e} ${e}
			L ${a} ${c}
			A ${t} ${t} 0 ${b} 1 ${u} ${p}
			Z
		`}});var hp=k({tag:"lc-progress-bar",props:{value:0,max:100,variant:d.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return l`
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
    `}});var mp=k({tag:"lc-segmented",props:{options:d.array({defaultValue:[]}),value:"",values:d.array({defaultValue:[]}),multiple:!1,disabled:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:d.object({value:d.string(),values:d.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let s=this._options().map(r=>r.value),n=[...s.filter(r=>t.has(r)),...[...t].filter(r=>!s.includes(r))];this.values=n,this.$emit("change",{value:e,values:n})},render(){let e=this._options(),t=this.multiple;return l`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||D} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(s=>{let n=this._isOn(s.value);return l`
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
          >${s.icon?l`<lc-icon name=${s.icon} size="14"></lc-icon>`:s.label??s.value}${s.count?l`<span class="segmented-count">${s.count}</span>`:D}</button>`})}
      </div>`}});var fp=k({tag:"lc-sparkline",style:!0,props:{data:d.array({defaultValue:[]}),width:80,height:24,variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),showArea:!1,smooth:!0,_gradientId:d.string({reactive:!1,defaultValue:""})},render(){let e=this._normalizeData();if(e.length===0)return l`<span class="sparkline-empty">–</span>`;let t=Math.max(...e,1),s=Math.min(...e,0),n=t-s||1,r=2,i=this.width-r*2,o=this.height-r*2,a=e.length>1?i/(e.length-1):0,c=e.map((b,f)=>{let y=r+f*a,w=(b-s)/n,A=r+o-w*o;return{x:y,y:A,value:b}}),u=this._createPath(c),p=this._createAreaPath(c,this.height-r);return l`
			<svg
				class="sparkline sparkline-${this.variant}"
				width="${this.width}"
				height="${this.height}"
				viewBox="0 0 ${this.width} ${this.height}"
			>
				${this.showArea?this._area(p):""}
				<path
					class="sparkline-line"
					d="${u}"
					fill="none"
					stroke-linecap="round"
					stroke-linejoin="round"
				></path>
			</svg>
		`},_normalizeData(){return!this.data||this.data.length===0?[]:this.data.map(e=>typeof e=="number"?e:e.value||0)},_area(e){return this._gradientId||=gn("sparkline-area-"),vs`
			<defs>
				<linearGradient id=${this._gradientId} x1="0" y1="0" x2="0" y2="1">
					<stop class="sparkline-area-top" offset="0"></stop>
					<stop class="sparkline-area-bottom" offset="1"></stop>
				</linearGradient>
			</defs>
			<path class="sparkline-area" d="${e}" fill="url(#${this._gradientId})"></path>
		`},_createPath(e){return e.length===0?"":e.length===1?`M ${e[0].x} ${e[0].y}`:this.smooth&&e.length>2?this._createSmoothPath(e):e.map((t,s)=>`${s===0?"M":"L"} ${t.x} ${t.y}`).join(" ")},_createSmoothPath(e){let t=`M ${e[0].x} ${e[0].y}`;for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],o=(r.x+i.x)/2;t+=` Q ${r.x} ${r.y}, ${o} ${(r.y+i.y)/2}`}let s=e[e.length-1];return t+=` T ${s.x} ${s.y}`,t},_createAreaPath(e,t){if(e.length===0)return"";let s=this._createPath(e),n=e[0],r=e[e.length-1];return`${s} L ${r.x} ${t} L ${n.x} ${t} Z`}});var gp=k({tag:"lc-spinner",props:{variant:d.string({defaultValue:"circular",enum:["circular","dots","bars"]}),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),primary:d.boolean(),secondary:d.boolean(),success:d.boolean(),danger:d.boolean(),warning:d.boolean(),info:d.boolean()},style:!0,render(){return this.variant==="circular"?l``:this.variant==="dots"?l`
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      `:this.variant==="bars"?l`
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      `:l``}});var bp=k({tag:"lc-stat",props:{title:"",value:d.any(""),desc:"",size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","danger","warning","info"]}),centered:!1,delta:d.string(),trend:d.string({enum:["up","down","flat"],defaultValue:"flat"})},style:!0,render(){return l`
      <div part="lc-stat-figure">
        <slot name="figure"></slot>
      </div>
      <div part="lc-stat-body">
        ${this.title?l`<div part="lc-stat-title">${this.title}</div>`:D}
        ${this.delta?l`<div part="lc-stat-headline">
                ${this.value!==""?l`<div part="lc-stat-value">${this.value}</div>`:D}
                <span part=${`lc-stat-delta lc-stat-delta-${this.trend}`}>
                  ${this.trend==="flat"?D:l`<lc-icon name=${this.trend==="up"?"arrow-up-right":"arrow-down-right"} size="12" aria-hidden="true"></lc-icon>`}${this.delta}
                </span>
              </div>`:this.value!==""?l`<div part="lc-stat-value">${this.value}</div>`:D}
        <div part="lc-stat-desc">
          ${this.desc?this.desc:l`<slot></slot>`}
        </div>
      </div>
    `}});var jb=(e,t,s)=>t===-1?s==="done"?"done":"pending":e<t?"done":e>t?"pending":s==="idle"?"active":s,Fb=(e,t,s)=>e==="done"?l`<lc-icon name="check"></lc-icon>`:e==="failed"?l`<lc-icon name="x"></lc-icon>`:s?D:e==="running"?l`<lc-spinner size="xs"></lc-spinner>`:String(t),yp=k({tag:"lc-stepper",style:!0,props:{steps:d.array({defaultValue:[]}),current:"",state:d.string({defaultValue:"idle",enum:["idle","running","done","failed"]}),error:"",size:d.string({defaultValue:"md",enum:["sm","md"]}),vertical:d.boolean()},render(){let e=this.steps.findIndex(t=>t.id===this.current);return l`
      <ol class="stepper-steps" part="lc-stepper-steps">
        ${this.steps.map((t,s)=>{let n=t.done?"done":jb(s,e,this.state);return l`
            <li
              class="stepper-step"
              part="lc-stepper-step"
              data-step=${t.id}
              data-state=${n}
              aria-current=${s===e?"step":D}
            >
              <span class="stepper-dot" part="lc-stepper-dot">${Fb(n,s+1,this.vertical)}</span>
              ${this.vertical?l`<span class="stepper-text" part="lc-stepper-text">
                      <span class="stepper-label" part="lc-stepper-label">${t.label}</span>
                      ${t.description?l`<span class="stepper-description" part="lc-stepper-description">${t.description}</span>`:D}
                    </span>`:l`<span class="stepper-label" part="lc-stepper-label">${t.label}</span>`}
            </li>
          `})}
      </ol>
      ${this.state==="failed"&&this.error?l`<p class="stepper-error" part="lc-stepper-error" role="alert">${this.error}</p>`:""}
    `}});var vp=["aria-label","aria-labelledby","aria-describedby"],wp=k({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:d.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:vp}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of vp){let s=this.getAttribute(t);s===null?e.removeAttribute(t):e.setAttribute(t,s)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return l`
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
    `}});var gr=e=>typeof e=="string"?e:e.name,Vb=(e,t)=>{if(typeof t=="object"&&t.sortValue)return t.sortValue(e);let s=e[gr(t)];if(s!==void 0||typeof t!="object"||!t.render)return s;let n=t.render(void 0,e);return typeof n=="string"||typeof n=="number"?n:void 0},Ub=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),xp=e=>e==null||e===""||typeof e=="number"&&Number.isNaN(e),Bb=(e,t)=>typeof e=="number"&&typeof t=="number"?e-t:typeof e=="boolean"||typeof t=="boolean"?Number(e)-Number(t):Ub.compare(String(e),String(t)),$p=(e,t,s,n)=>{let r=s?t.find(o=>gr(o)===s):null;if(!r)return e;let i=n==="desc"?-1:1;return e.map((o,a)=>({row:o,i:a,value:Vb(o,r)})).sort((o,a)=>{let c=xp(o.value),u=xp(a.value);return c||u?c===u?o.i-a.i:c?1:-1:Bb(o.value,a.value)*i||o.i-a.i}).map(({row:o})=>o)},Do=(e,t)=>Math.max(1,Math.ceil(e/Math.max(1,t))),br=(e,t,s)=>Math.min(Math.max(1,Math.floor(e)||1),Do(t,s)),kp=(e,t,s)=>e.slice((t-1)*s,t*s),_p=(e,t,s)=>s>0?{from:(e-1)*t+1,to:Math.min(s,e*t),total:s}:{from:0,to:0,total:0};var qb={boolean:e=>e?l`<lc-icon name="check"></lc-icon>`:null},Wb=e=>typeof e=="string"&&/^https?:\/\//.test(e),Sp=gr,Ap=e=>typeof e=="object"?e.align:null,Hb=(e,t,s)=>{if(typeof t=="object"&&typeof t.render=="function")return t.render(e,s);let n=typeof t=="string"?"string":t.type??"string",r=qb[n];return r?r.call(null,e)??e:Wb(e)?l`<a class="lc-table-link" href=${e} target="_blank" rel="noopener noreferrer" @click=${i=>i.stopPropagation()}>${e}</a>`:e},Tp=k({tag:"lc-table",style:!0,dataQuery:!0,props:{columns:d.array({defaultValue:[]}),rows:d.array({defaultValue:[]}),selectRow:d.function(),isSelected:d.function(),sortable:!1,sortBy:d.string(),sortDir:"asc",emptyMessage:""},handleSort(e){this.sortDir=this.sortBy===e&&this.sortDir==="asc"?"desc":"asc",this.sortBy=e,this.dispatchEvent(new CustomEvent("sort",{detail:{sortBy:this.sortBy,sortDir:this.sortDir},bubbles:!0,composed:!0}))},renderHead(e){let t=Sp(e),s=typeof e=="string"?e:e.label||e.name||"",n=this.sortable&&(typeof e=="object"?e.sortable!==!1:!0),r=n?this.sortBy===t?this.sortDir==="desc"?"descending":"ascending":"none":null;return l`
      <th align=${Ap(e)??null} aria-sort=${r??null}
        @click=${n?()=>this.handleSort(t):null}>
        ${s}${n?l`<lc-icon class="lc-table-sort" name="chevron-up" size="14"></lc-icon>`:""}
      </th>`},render(){let e=this.rows.length>0;return l`
      <div class="lc-table-scroll">
        <table>
          <thead>
            <tr>${this.columns.map(t=>this.renderHead(t))}</tr>
          </thead>
          <tbody>
            ${this.rows.map(t=>{let s=this.selectRow;return l`
                <tr class=${[s?"clickable":"",this.isSelected?.(t)?"is-selected":""].filter(Boolean).join(" ")}
                  @click=${s?n=>s(t,n):null}>
                  ${this.columns.map(n=>l`<td align=${Ap(n)??null}>${Hb(t[Sp(n)],n,t)}</td>`)}
                </tr>`})}
          </tbody>
        </table>
      </div>
      ${e?"":l`<div class="lc-table-empty">${this.emptyMessage||P("lc-table","noData")}</div>`}
    `}});var yr=(e,t,s,{wrap:n=!1,orientation:r="vertical",homeEnd:i=!1}={})=>{if(s<=0)return null;if(i&&e==="Home")return t===0?null:0;if(i&&e==="End")return t===s-1?null:s-1;let o=r!=="horizontal",a=r!=="vertical",c=o&&e==="ArrowDown"||a&&e==="ArrowRight";if(!c&&!(o&&e==="ArrowUp"||a&&e==="ArrowLeft"))return null;if(t<0)return c?0:n?s-1:0;let p=c?1:-1,b=n?(t+p+s)%s:Math.min(s-1,Math.max(0,t+p));return b===t?null:b};var Kb="lc-tabs",Ip=k({tag:"lc-tabs",props:{_tabsBaseId:d.string({reactive:!1,defaultValue:""}),_raf:d.number({reactive:!1,defaultValue:0}),_suppressClick:d.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:d.array({attribute:!1,defaultValue:[],itemType:{id:d.string(),label:d.string(),icon:d.string(),badge:d.string(),closable:d.boolean(),disabled:d.boolean()}}),variant:d.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:d.boolean(),responsive:d.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":d.number(),"tab-close":d.object(),"tab-reorder":d.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let s=this._tabEls();if(!s.length)return;let r=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),i=t.composedPath(),o=s.find(u=>i.includes(u));if(r||!o)return;let a=s.indexOf(o);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(o)){t.preventDefault(),this._emitClose(a);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let u=this._reorderStep(t.key);if(u===0)return;let p=a+u;if(p<0||p>=s.length)return;t.preventDefault(),this._emitReorder(a,p);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let c=yr(t.key,this.activeTab,s.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});c!==null&&(this.activeTab=c,this.updateActivePanels(),s[c].focus(),this.$emit("tab-change",c))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let s=e.closest("[data-lc-tab], [slot=tab]");return s instanceof HTMLElement?s:null},_indexFromPath(e,t){for(let s of e){let n=this._tabFromNode(s);if(n&&t.includes(n))return t.indexOf(n)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let s=this._tabEls();!s[e]||!s[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(s[e],e),toId:this._tabId(s[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(s=>{let n=s.getBoundingClientRect().width;n>t&&(t=n)}),!(t<=0)&&e.forEach(s=>{s.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],s=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||gn("lc-tabs-"));let n=this._tabsBaseId;s.forEach((r,i)=>{let o=`${n}-tab-${i}`,a=`${n}-panel-${i}`;if(!r.hasAttribute("data-lc-tab")&&!r.dataset.lcId){let c=r.getAttribute("value")??r.getAttribute("data-id");c&&(r.dataset.lcId=c)}r.setAttribute("role","tab"),r.setAttribute("id",o),r.setAttribute("aria-selected",i===this.activeTab?"true":"false"),r.setAttribute("tabindex",i===this.activeTab?"0":"-1"),t[i]&&r.setAttribute("aria-controls",a),i===this.activeTab?r.setAttribute("active",""):r.removeAttribute("active")}),t.forEach((r,i)=>{let o=`${n}-panel-${i}`,a=`${n}-tab-${i}`;r.setAttribute("role","tabpanel"),r.setAttribute("id",o),s[i]&&r.setAttribute("aria-labelledby",a),t.length>1&&(i===this.activeTab?r.removeAttribute("hide"):r.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);if(s===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let n=t[s];n.hasAttribute("disabled")||n.disabled||s!==this.activeTab&&(this.activeTab=s,this.updateActivePanels(),this.$emit("tab-change",s))},_onTabListClick(e){let t=e.composedPath().find(s=>s instanceof Element&&s.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let s=this._tabEls(),n=t instanceof Element?this._tabFromNode(t):null,r=n?s.indexOf(n):-1;r!==-1&&this._emitClose(r);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);s===-1||!this._isClosable(t[s])||(e.preventDefault(),this._emitClose(s))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(f=>f instanceof Element&&f.matches?.("[part~=lc-tabs-close]")))return;let s=this._tabEls(),n=this._indexFromPath(t,s);if(n===-1)return;let r=s[n],i=r.closest("[part~=lc-tabs-item]")??r,o=e.clientX,a=e.clientY,c=null,u=!1,p=f=>{let y=f.clientX-o,w=f.clientY-a;if(!u&&Math.hypot(y,w)<6)return;u||(u=!0,i.setAttribute("dragging","")),i.style.transform=this.vertical?`translateY(${w}px)`:`translateX(${y}px)`;let A=document.elementFromPoint(f.clientX,f.clientY),I=this._tabFromNode(A),h=I&&s.includes(I)?I:null;c&&c!==h&&c.removeAttribute("drag-over"),h&&h!==r&&h.setAttribute("drag-over",""),c=h===r?null:h},b=()=>{if(window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),i.removeAttribute("dragging"),i.style.transform="",c?.removeAttribute("drag-over"),!u||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!c||c===r))return;let f=s.indexOf(c);f!==-1&&f!==n&&this._emitReorder(n,f)};window.addEventListener("pointermove",p),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",b)},_renderDataTab(e){return l`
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
              aria-label=${P(Kb,"close",{label:e.label})}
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

    `}});var Dp=k({tag:"lc-tag",props:{variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:d.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return l`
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
                aria-label=${P("lc-tag","remove")}
              >
                <lc-icon name="x" size="xs"></lc-icon>
              </button>
            `:""}
      </span>
    `}});var Ep=({events:e="click",capture:t=!0,defer:s=!0}={})=>Ft({connected(){let n=Array.isArray(e)?e:[e],r=o=>{o.composedPath().includes(this)||this.onClickOutside?.(o)},i=()=>{if(!(typeof document>"u"))for(let o of n)document.addEventListener(o,r,{capture:t}),this.$own(()=>document.removeEventListener(o,r,{capture:t}))};if(s){let o=setTimeout(i,0);this.$own(()=>clearTimeout(o))}else i()}});var Cp=k({mixins:[Yt,Ep()],tag:"lc-select",style:!0,props:{options:d.array({defaultValue:[]}),multiple:d.boolean(),searchable:d.boolean(),max:0,open:d.boolean({attribute:!1}),search:d.string({attribute:!1,defaultValue:""}),highlightIndex:d.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(s=>{let n=this._optionOf(s);return n?this._getLabel(n):s}).join(", ");if(!this.value)return"";let e=this.options.find(s=>this._getValue(s)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],s=[];for(let n of this.options){let r=this._getLabel(n).toLowerCase();r.startsWith(e)||r.split(/[\s(/-]+/).some(i=>i.startsWith(e))?t.push(n):r.includes(e)&&s.push(n)}return[...t,...s]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let s=yr(e.key,this.highlightIndex,t.length);s!==null&&(this.highlightIndex=s)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let s=this.selected;if(!s.includes(t)&&this._full())return;this._commit(s.includes(t)?s.filter(n=>n!==t):[...s,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(s=>s.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>l`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:s,label:n}=this,r=this.selectId,i=this.selected,o=this._full(),a=this._getFilteredOptions();return l`
      ${n?l`<div class="select-label-row"><lc-label for=${r} text=${n} ?required=${t}></lc-label>${this.max>0?l`<span class="select-count">${P("lc-select","count",{count:i.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${c=>{c.target===c.currentTarget&&(c.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${i.map(c=>{let u=this._optionOf(c),p=this._getLeading(u);return l`<lc-tag closable size="sm" class="select-tag" data-value=${c} ?disabled=${e}
            @close=${b=>{b.stopPropagation(),this._remove(c)}}>${p?l`<span slot="icon" class="select-leading">${p}</span>`:""}${u?this._getLabel(u):c}</lc-tag>`})}
        ${o?"":l`<input
          type="text"
          id=${r}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${s||P("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${c=>c.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!o?l`
          <div class="select-dropdown" role="listbox">
            ${a.length===0?l`<div class="select-option select-no-results">${P("lc-select","noResults")}</div>`:a.map((c,u)=>{let p=this._getLeading(c);return l`<div
                  role="option"
                  data-value=${String(this._getValue(c))}
                  aria-selected=${this.isSelected(this._getValue(c))?"true":"false"}
                  class="select-option ${u===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(c))?"selected":""}"
                  @mousedown=${b=>{b.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=u}}
                >${p?l`<span class="select-leading">${p}</span>`:""}<span class="select-option-label">${this._getLabel(c)}</span>${this.isSelected(this._getValue(c))?l`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:D}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:s,label:n}=this,r=this.selectId,i=this._getFilteredOptions(),o=this.open?this.search:this._getSelectedLabel();return l`
      ${n?l`<lc-label for=${r} text=${n} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${r}
          .value=${o}
          ?disabled=${e}
          placeholder=${s||P("lc-select","search")}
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
            ${i.length===0?l`<div class="select-option select-no-results">${P("lc-select","noResults")}</div>`:i.map((a,c)=>l`
                <div
                  class="select-option ${c===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(a))?"selected":""}"
                  @mousedown=${u=>{u.preventDefault(),this._selectOption(a)}}
                  @mouseenter=${()=>{this.highlightIndex=c}}
                >
                  ${this._getLeading(a)?l`<span class="select-leading">${this._getLeading(a)}</span>`:""}${this._getLabel(a)}
                </div>
              `)}
          </div>
        `:D}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:s,placeholder:n,name:r,label:i,options:o}=this,a=this.selectId;return l`
        ${i?l`<lc-label for=${a} text=${i} ?required=${s}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${a}
            name=${r||D}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${s}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${n&&!this.multiple&&!e&&!o.some(c=>String(this._getValue(c))==="")?l`<option value="" disabled selected hidden>
                  ${n}
                </option>`:""}
            ${o.map(c=>l`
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
    `}});var Mp=k({mixins:[Yt],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:d.number({defaultValue:null}),minlength:d.number({defaultValue:null}),resize:d.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return l`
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
    `}});var Yb=["top","bottom","left","right"],Pp=(e,t="center")=>{let[s,n]=String(e??"").split("-"),r=Yb.includes(s)?s:"bottom";return{side:r,align:n==="left"||n==="top"||n==="start"?"start":n==="right"||n==="bottom"||n==="end"?"end":r==="left"||r==="right"?"center":t}},Op=(e,t,s,n)=>{let r=e+t>s?s-t-n:e;return r<n?n:r},Rp=({trigger:e,floating:t,side:s,align:n,offset:r=0,viewport:i,gutter:o=8})=>{let a=(p,b,f)=>n==="center"?p+b/2-f/2:n==="end"?p+b-f:p,c=0,u=0;return s==="top"||s==="bottom"?(c=s==="bottom"?e.bottom+r:e.top-t.height-r,u=a(e.left,e.width,t.width)):(u=s==="right"?e.right+r:e.left-t.width-r,c=a(e.top,e.height,t.height)),{left:Op(u,t.width,i.width,o),top:Op(c,t.height,i.height,o)}};var Gb=6,Lp=k({tag:"lc-tooltip",style:!0,props:{_parent:d.object({reactive:!1,defaultValue:null}),_showTimer:d.object({reactive:!1,defaultValue:null}),position:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:s}=Pp(this.position),{top:n,left:r}=Rp({trigger:e,floating:this.getBoundingClientRect(),side:t,align:s,offset:Gb,viewport:{width:ct.width,height:ct.height}});this.style.top=`${n}px`,this.style.left=`${r}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),s=()=>this.hide();for(let n of["mouseenter","focusin"])e.addEventListener(n,t);for(let n of["mouseleave","focusout"])e.addEventListener(n,s);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let n of["mouseenter","focusin"])e.removeEventListener(n,t);for(let n of["mouseleave","focusout"])e.removeEventListener(n,s);this._parent=null})}});var Np=(e,t,s=!1)=>t?s||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var zp=k({tag:"lc-link",style:!0,props:{content:d.object(),external:d.boolean(),skipRoute:d.boolean(),hideLabel:d.boolean(),disabled:d.boolean(),name:d.string(),alt:d.string(),label:d.string(),type:d.string(),href:d.string(),rel:d.string(),related:d.string(),ref:d.string(),icon:d.string(),iconSize:"md",tooltip:d.string(),tooltipPosition:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:d.boolean(),activeMatch:d.string(),exact:d.boolean(),confirmation:d.string(),popovertarget:d.string(),popovertargetaction:d.string(),tabindex:d.string(),ariaLabel:d.string(),ariaPressed:d.string()},_isActive(){return Np(Oe.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own($a.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(Oe.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let s=this,n=this.popovertargetaction||"toggle";return n==="toggle"?t.toggle(s):n==="show"?t._open(s):n==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&Oe.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=Oe.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=l`
      ${this.icon?l`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?l`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,s=this.tabindex!=null?"-1":D,n=this.ariaLabel||this.alt||this.label||D;if(t)return l`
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
      `;let r=this._getHref();return l`
      <a
        part="lc-link-anchor"
        href=${this.disabled?D:r||"#"}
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
    `}});var jp=k({tag:"lc-button",props:{variant:d.string(),primary:d.boolean(),secondary:d.boolean(),danger:d.boolean(),success:d.boolean(),ghost:d.boolean(),outline:d.boolean(),border:d.boolean(),flat:d.boolean(),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Fp=[{id:"posts",label:"Posts published",unit:"posts"},{id:"followers",label:"Followers",unit:"followers"},{id:"views",label:"Views",unit:"views"},{id:"er",label:"Engagement rate",unit:"%"}],Vp=[{id:"week",label:"per week"},{id:"month",label:"per month"},{id:"total",label:"total"}],Qb=e=>Fp.find(t=>t.id===e)?.label||e,Jb=e=>Vp.find(t=>t.id===e)?.label||e,Up=k({tag:"insights-goals-view",props:{uri:"",posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),goals:d.array({defaultValue:[],sync:"insights"}),achievements:d.object({defaultValue:{unlocked:{}},sync:"insights"}),theme:d.object({sync:"insights"}),growthState:d.object({sync:"insights"}),progression:d.object({sync:"insights"}),formOpen:!1,formMetric:"posts",formTarget:"3",formPeriod:"week"},async _addGoal(){let e=Number(this.formTarget);!Number.isFinite(e)||e<=0||(await J.addGoal({metric:this.formMetric,target:e,period:this.formPeriod}),this.formOpen=!1)},async _removeGoal(e){await J.removeGoal(e)},_renderLevelHeader(){let e=this.progression;return e?.level?l`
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
                ${Fp.map(t=>l`<option value=${t.id} ?selected=${this.formMetric===t.id}>${t.label}</option>`)}
              </select>
              <input type="number" min="1" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
                .value=${this.formTarget}
                @input=${t=>this.formTarget=t.target.value} />
              <select class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
                .value=${this.formPeriod}
                @change=${t=>this.formPeriod=t.target.value}>
                ${Vp.map(t=>l`<option value=${t.id} ?selected=${this.formPeriod===t.id}>${t.label}</option>`)}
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
        ${e.map(t=>{let s=Ld(t,{posts:this.posts,profiles:this.profiles}),n=t.metric==="er"?`${s.current.toFixed(1)}%`:K(s.current);return l`
            <lc-card padding="sm" gap="sm">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold flex-1">${Qb(t.metric)} · ${K(t.target)} ${Jb(t.period)}</span>
                <span class="text-xs ${s.pct>=1?"text-success font-semibold":"text-muted"}">${n} / ${K(t.target)}</span>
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
                <span class="text-xs text-muted">${K(t.current)}${t.next?` / next ${K(t.next)}`:" \xB7 complete"}</span>
              </div>
              <div class="flex items-center gap-1">
                ${t.rungs.map(s=>l`
                  <div class="flex-1 flex flex-col items-center gap-1" title=${`${t.label} ${s.value.toLocaleString()}`}>
                    <div class="w-full h-1.5 rounded-full" style="background: ${s.achieved?"var(--color-primary)":"var(--color-surface-light)"};"></div>
                    <span class="text-[9px] ${s.achieved?"text-primary font-semibold":"text-muted"}">${K(s.value)}</span>
                  </div>
                `)}
              </div>
            </lc-card>
          `)}
        </div>
      </section>
    `:""},_renderAchievements(){let e=this.growthState,t=this.achievements.unlocked||{};if(!e?.ladders)return"";let s=e.ladders.flatMap(n=>n.rungs.map(r=>({...r,label:`${n.label} \xB7 ${K(r.value)}`,icon:n.icon})));return l`
      <section class="flex flex-col gap-2">
        <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Achievements</h2>
        <div class="grid grid-cols-4 gap-2 max-md:grid-cols-2">
          ${s.map(n=>{let r=t[n.id];return l`
              <div class="flex flex-col items-center gap-1 px-2 py-3 rounded border text-center ${r?"":"opacity-35"}"
                style="border-color: ${r?"color-mix(in srgb, var(--color-primary) 40%, transparent)":"var(--border-color)"}; background: var(--color-surface-darker);">
                <lc-icon name=${n.icon} size="18" class=${r?"text-primary":"text-muted"}></lc-icon>
                <span class="text-[10px] font-semibold leading-tight">${n.label}</span>
                <span class="text-[9px] text-muted">${r?new Date(r).toLocaleDateString():"locked"}</span>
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
    `}});var Zb=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],$t=(e,t="en",s=Date.now())=>{let n=Date.parse(e||"");if(Number.isNaN(n))return"";let r=n-s;try{let i=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[o,a]of Zb)if(Math.abs(r)>=a)return i.format(Math.round(r/a),o);return i.format(0,"second")}catch{return""}};var Eo=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],Xb=e=>{if(!e)return"";let t=Date.now()-new Date(e).getTime();if(!Number.isFinite(t))return"";let s=Math.floor(t/864e5);return s<1?`${Math.max(1,Math.floor(t/36e5))}h ago`:`${s}d ago`},ey=e=>_.platforms().find(t=>t.id===e)?.icon||"globe",Bp=e=>Object.values(e.publications||{}).some(t=>t.mediaId),qp=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Wp=k({tag:"insights-journal-view",props:{uri:"",posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),drafts:d.object({defaultValue:{}}),followerDrafts:d.object({defaultValue:{}}),savingAll:!1,canFetchStats:!1,fetchingId:"",statsError:"",insightsPulledAt:d.string({defaultValue:"",sync:"social"}),pulling:!1},connected(){_.importerAvailable("yt-dlp").then(e=>{this.canFetchStats=e}).catch(()=>{})},_openPost(e){M(`social://post/${e.id}`)},_logRows(){return this.posts.filter(t=>t.status==="posted"&&t.postedAt).sort((t,s)=>{let n=Ie(t)?0:1,r=Ie(s)?0:1;return n!==r?n-r:(s.postedAt||"")<(t.postedAt||"")?-1:1})},_setDraft(e,t,s){let n=this.drafts;this.drafts={...n,[e]:{...n[e]||{},[t]:s}}},_draftHasEdits(e){let t=this.drafts[e];return t&&Object.values(t).some(s=>s!==""&&s!=null)},async _logRow(e){let t=this.drafts[e.id]||{},s=F(e)||{},n={at:new Date().toISOString()};for(let[i]of Eo)n[i]=t[i]!==void 0&&t[i]!==""?Number(t[i])||0:Number(s[i])||0;await _.savePost({...e,metrics:[...e.metrics||[],n]});let r={...this.drafts};delete r[e.id],this.drafts=r},async _logAll(){if(!this.savingAll){this.savingAll=!0;try{let e=this._logRows().filter(t=>this._draftHasEdits(t.id));for(let t of e)await this._logRow(t);e.length&&N.notify({title:"Metrics logged",body:`${e.length} post${e.length===1?"":"s"} updated`,kind:"info"})}finally{this.savingAll=!1}}},async _logFollowers(e){let t=this.followerDrafts[e.id];t===void 0||t===""||(await _.logFollowerCount(e.id,Number(t)),this.followerDrafts={...this.followerDrafts,[e.id]:""},J.refresh())},_postUrl(e){return Object.values(e.postedUrls||{}).find(Boolean)||""},async _fetchRow(e){let t=this._postUrl(e);if(!t)return!1;this.fetchingId=e.id;try{let s=await _.fetchPostStats(t),n=this.drafts,r={...n[e.id]||{}},i=!1;for(let o of["views","likes","comments"])s?.[o]!=null&&(r[o]=String(s[o]),i=!0);return this.drafts={...n,[e.id]:r},i}catch(s){return this.statsError=s?.message||String(s),!1}finally{this.fetchingId=""}},async _pullInstagram(){if(!this.pulling){this.pulling=!0;try{let{posts:e,profiles:t}=await _.pullInsights();await J.refresh(),N.notify({title:"Insights pulled",body:`${qp(t,"account")} and ${qp(e,"post")} updated from Instagram.`,kind:"info"})}catch(e){N.notify({title:"Pulling insights failed",body:e instanceof Error?e.message:String(e),kind:"error"})}finally{this.pulling=!1}}},async _fetchAllDue(){this.statsError="";let e=this._logRows().filter(t=>Ie(t)&&this._postUrl(t)&&!Bp(t));for(let t of e)await this._fetchRow(t)},_renderProfilesSection(){let e=this.profiles;return e.length?l`
      <lc-card padding="sm" gap="sm">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">Follower counts</div>
        <div class="flex flex-col gap-1.5">
          ${e.map(t=>{let s=Xi(t),n=t.followerSnapshots||[];return l`
              <div class="flex items-center gap-2">
                <lc-icon name=${ey(t.platform)} size="13" class="text-primary flex-shrink-0"></lc-icon>
                <span class="text-xs truncate flex-1">${t.displayName||t.handle}</span>
                ${n.length>1?l`<lc-sparkline .data=${n.map(r=>Number(r.count)||0)} width="60" height="16"></lc-sparkline>`:""}
                <span class="text-xs text-muted w-16 text-right">${s?K(s):"-"}</span>
                <input type="number" min="0"
                  class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[88px] text-right"
                  placeholder="new count"
                  .value=${this.followerDrafts[t.id]??""}
                  @input=${r=>this.followerDrafts={...this.followerDrafts,[t.id]:r.target.value}}
                  @keydown=${r=>{r.key==="Enter"&&this._logFollowers(t)}} />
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
              ${this.insightsPulledAt?l`<span class="text-[11px] text-muted">Last pulled ${$t(this.insightsPulledAt)}</span>`:""}
              ${_.hasConnectedProfiles()?l`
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
                    ${Eo.map(([,s])=>l`<th class="font-medium text-right pr-1">${s}</th>`)}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${e.map(s=>{let n=Ie(s),r=F(s)||{},i=this.drafts[s.id]||{},o=s.metrics||[];return l`
                      <tr class="border-t border-dim align-middle">
                        <td class="py-1.5 pr-2 max-w-[220px]">
                          <div class="flex items-center gap-1.5">
                            ${n?l`<span class="w-1.5 h-1.5 rounded-full bg-warning flex-shrink-0" title="Snapshot due (${n})"></span>`:""}
                            <a class="truncate text-default hover:text-primary cursor-pointer" @click=${()=>this._openPost(s)}>
                              ${s.title||"Untitled"}
                            </a>
                            ${n?l`<lc-tag size="sm" variant="warning">${n}</lc-tag>`:""}
                          </div>
                        </td>
                        <td class="pr-2 text-muted whitespace-nowrap">${Xb(s.postedAt)}</td>
                        <td class="pr-2">
                          ${o.length>1?l`<lc-sparkline .data=${o.map(a=>Number(a.views)||0)} width="60" height="18"></lc-sparkline>`:l`<span class="text-[10px] text-muted">${o.length?K(r.views):"-"}</span>`}
                        </td>
                        ${Eo.map(([a])=>l`
                          <td class="text-right pr-1">
                            <input type="number" min="0"
                              class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[64px] text-right"
                              placeholder=${String(r[a]??0)}
                              .value=${i[a]??""}
                              @input=${c=>this._setDraft(s.id,a,c.target.value)} />
                          </td>
                        `)}
                        <td class="pl-1 whitespace-nowrap">
                          ${Bp(s)?l`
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
    `}});var Co=5,ty=/\.(png|jpe?g|webp|gif|avif)$/i,sy={video:"Reel",carousel:"Carousel",image:"Image"},Rt=e=>Math.round(e).toLocaleString("en-US"),Mo=e=>e.coverUri||e.assets.find(t=>ty.test(t))||"",ny=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";let s=t.toLocaleDateString("en-GB",{day:"numeric",month:"short"}),n=t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return`${s} ${n}`},ry=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),Hp=k({tag:"insights-results-view",style:!0,props:{uri:"",scope:d.string({defaultValue:"all",sync:"social"}),posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),accountDays:d.object({defaultValue:{},sync:"insights"}),period:d.string({defaultValue:"30",sync:"insights"}),_all:!1,_thumbs:d.object({defaultValue:{}})},connected(){return this._loadThumbs()},updated({changedProps:e}){if(e.has("posts"))return this._loadThumbs()},async _loadThumbs(){let e=this.posts.filter(n=>!(n.id in this._thumbs)&&(Mo(n)||n.remoteMedia?.thumbnailUrl));if(!e.length)return;let t=await pt(e.map(Mo).filter(Boolean)),s={...this._thumbs};for(let n of e)s[n.id]=t[Mo(n)]||n.remoteMedia?.thumbnailUrl||"";this._thumbs=s},_renderStats(e){let t=e.days,s=r=>r?`vs previous ${t} days`:`last ${t} days`,n=(r,i,o,a,c,u="")=>l`
      <lc-card class="rv-stat" padding="md" gap="sm" data-stat=${r}>
        <lc-stat title=${i} value=${o} delta=${a?.delta??""} trend=${a?.trend??"flat"} desc=${s(a)}></lc-stat>
        <lc-sparkline class="rv-spark" .data=${c} width="220" height="36" show-area></lc-sparkline>
        ${u}
      </lc-card>
    `;return l`
      <lc-grid class="rv-stats" min-column-width="200px" gap="md">
        ${n("followers","Followers",e.followers.known?Rt(e.followers.value):"0",e.followers.known?e.followers.change:null,e.followers.series,e.followers.known?"":l`<span class="rv-muted">No follower counts yet.</span>`)}
        ${n("reach","Reach",Rt(e.reach.value),e.reach.change,e.reach.series,l`<span class="rv-muted">${K(e.reach.views)} views</span>`)}
        ${n("engagement","Engagement",nt(e.engagement.value),e.engagement.change,e.engagement.series)}
        ${n("saves","Saves",Rt(e.saves.value),e.saves.change,e.saves.series)}
      </lc-grid>
    `},_renderFollowers(e){let t=e.at(-1)?.value??0,s=e.at(-2)?.value??t,n=t-s,r=`${n>0?"+":n<0?"-":""}${Math.abs(n).toLocaleString("en-US")} followers`;return l`
      <lc-card class="rv-followers" icon="users" heading="Followers" padding="md">
        <span slot="actions" class="rv-muted">${e.length} months</span>
        ${e.length?l`<lc-bar-chart .data=${e} height="180" show-axis .currentIndex=${e.length-1} callout=${r}></lc-bar-chart>`:l`<lc-empty-state size="sm" icon="users" description="Pull insights or connect an account to track followers."></lc-empty-state>`}
      </lc-card>
    `},_renderWorks(e){let t=Math.max(...e.map(s=>s.ratio),1);return l`
      <lc-card class="rv-works" icon="sparkles" heading="What works" padding="md">
        <span slot="actions" class="rv-muted">Views vs your average</span>
        ${e.length?e.map(s=>l`
              <div class="rv-work" data-work=${s.label}>
                <span class="rv-work-label" title=${`${s.n} posts`}>${s.label}</span>
                <lc-progress-bar class="rv-work-bar" size="sm" .value=${s.ratio} .max=${t} variant=${s.ratio>=1?"success":"default"}></lc-progress-bar>
                <span class="rv-work-value" ?data-up=${s.ratio>=1}>${lo(s.ratio)}</span>
              </div>
            `):l`<lc-empty-state size="sm" icon="sparkles" description="Posts with numbers show what works here."></lc-empty-state>`}
      </lc-card>
    `},_renderPosts(e){let t=this.scope==="all"&&this.profiles.length>1,s=this._all?e:e.slice(0,Co),n=new Map(s.map(a=>[a.post.id,a.post])),r=a=>{let c=this.profiles.find(u=>a.profileIds.includes(u.id));return t&&c?l`<lc-badge soft dot size="xs">@${ry(c)}</lc-badge>`:""},i=[{name:"Post",render:(a,c)=>{let u=n.get(String(c.id));if(!u)return"";let p=this._thumbs[u.id];return l`
            <span class="rv-post">
              <span class="rv-thumb">${p?l`<img src=${p} alt="" />`:l`<lc-icon name="image" size="14"></lc-icon>`}</span>
              <span class="rv-post-text">
                <span class="rv-post-title">${u.title||"Untitled"}</span>
                <span class="rv-post-meta">${r(u)} ${sy[Ds(u)]||"Post"}, ${ny(u.postedAt)}</span>
              </span>
            </span>
          `}},{name:"Reach",align:"right"},{name:"Views",align:"right"},{name:"Likes",align:"right"},{name:"Saves",align:"right"},{name:"vs avg",align:"right",render:(a,c)=>l`<span class="rv-ratio" ?data-up=${!!c.up}>${a}</span>`}],o=s.map(a=>({id:a.post.id,Reach:Rt(a.reach),Views:Rt(a.views),Likes:Rt(a.likes),Saves:Rt(a.saves),"vs avg":lo(a.vsAvg),up:a.vsAvg>=1}));return l`
      <lc-card class="rv-posts" icon="send" heading="Posts" padding="none">
        ${e.length>Co?l`<lc-button slot="actions" size="xs" ghost data-all @click=${()=>{this._all=!this._all}}>
              ${this._all?`Top ${Co}`:`All ${e.length} posts`}
            </lc-button>`:""}
        ${e.length?l`<lc-table .columns=${i} .rows=${o}
              .selectRow=${a=>M(`social://post/${String(a.id)}`)}></lc-table>`:l`<lc-empty-state size="sm" icon="send" description="No measured posts in this period."></lc-empty-state>`}
      </lc-card>
    `},render(){let e=J.results();return l`
      <div class="rv-inner">
        ${this._renderStats(e.stats)}
        <div class="rv-row">
          ${this._renderFollowers(e.months)}
          ${this._renderWorks(e.works)}
        </div>
        ${this._renderPosts(e.posts)}
      </div>
    `}});var iy={worked:"",didNot:"",change:""},Kp={now:{label:"Now",variant:"info"},done:{label:"Done",variant:"success"},skipped:{label:"Skipped",variant:"default"}},oy={worked:"The posts, times and hooks that pulled their weight, and why.",didNot:"What missed, and what it cost.",change:"One thing to do differently next week."},ay=e=>e instanceof Error?e.message:String(e),Yp=k({tag:"insights-reviews-view",style:!0,props:{uri:"",scope:d.string({defaultValue:"all",sync:"social"}),posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),accountDays:d.object({defaultValue:{},sync:"insights"}),reviews:d.array({defaultValue:[],sync:"insights"}),selectedWeek:d.string({defaultValue:"",sync:"insights"}),_drafts:d.object({defaultValue:null}),_busy:""},willUpdate({changedProps:e}){e.has("selectedWeek")&&(this._drafts=null)},_selected(){return this.selectedWeek||J.currentWeek()},_values(e){return this._drafts??e?.sections??iy},_edit(e,t,s){this._drafts={...this._values(e),[t]:s}},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return N.message(ay(s),{kind:"error"}),null}finally{this._busy=""}},async _save(e,t){let s=this._values(t);await this._run("save",()=>J.saveReview(e,s))&&(this._drafts=null,N.message("Review saved.",{kind:"info"}))},_promote(e){let t=e.hookPost;return t?this._run("promote",()=>z.saveHookToLibrary(t,{views:K(e.bestReach)})):null},_renderWeeks(e,t){return l`
      <lc-card class="rvw-weeks" icon="calendar" heading="Weeks" padding="none">
        ${e.map(s=>l`
          <lc-list-row flat class="rvw-week" data-week=${s.start} ?selected=${s.start===t}
            label=${s.state==="now"?`Week ${s.number}, ${os(s.start)}`:`Week ${s.number}`}
            hint=${qd(s)}
            @click=${()=>J.selectWeek(s.start)}>
            <lc-badge slot="trailing" soft size="sm" variant=${Kp[s.state].variant} data-state=${s.state}>${Kp[s.state].label}</lc-badge>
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
    `},_renderCard(e,t){let s=this._values(t),n=!!this._busy;return l`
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
        ${is.map(({key:r,heading:i})=>l`
          <div class="rvw-field" data-section=${r}>
            <span class="rvw-label">${i}</span>
            <lc-textarea rows="3" fullWidth resize="vertical" placeholder=${oy[r]} .value=${s[r]}
              @input=${o=>this._edit(t,r,o.detail.value)}></lc-textarea>
          </div>
        `)}
        <div class="rvw-actions">
          <lc-button size="sm" primary data-save ?disabled=${n} @click=${()=>this._save(e.start,t)}>Save the review</lc-button>
          <lc-button size="sm" ghost data-promote ?disabled=${n||!e.hookPost}
            title=${e.hookPost?`From ${e.hookPost.title||"the best post"}`:"No post of this week has a hook"}
            @click=${()=>this._promote(e)}>Promote the hook to the library</lc-button>
        </div>
      </lc-card>
    `},render(){let e=this._selected(),t=Bd(this.reviews,J.currentWeek()),s=this.reviews.find(n=>n.week===e)??null;return l`
      <div class="rvw-inner">
        ${this._renderWeeks(t,e)}
        ${this._renderCard(J.weekSummary(e),s)}
      </div>
    `}});var ly=/^[a-z][a-z\d+.-]*:/i,cy=(e,t)=>{let s=new Date(e);if(Number.isNaN(s.getTime()))return"";try{return s.toLocaleString(t,{dateStyle:"medium",timeStyle:"short"})}catch{return s.toISOString()}},Gp=k({tag:"lc-comment",style:!0,props:{author:"",avatar:"",at:"",body:"",concealed:!1,href:"",actions:d.function({defaultValue:null})},render(){let e=typeof document>"u"?"en":document.documentElement.lang||"en",t=$t(this.at,e);return l`
      <lc-avatar class="comment-avatar" part="lc-comment-avatar" size="sm" src=${this.avatar} name=${this.author}></lc-avatar>
      <div class="comment-main" part="lc-comment-main">
        <div class="comment-header" part="lc-comment-header">
          ${this.href?l`<lc-link
                class="comment-author"
                part="lc-comment-author"
                href=${this.href}
                label=${this.author}
                ?external=${ly.test(this.href)}
              ></lc-link>`:l`<span class="comment-author" part="lc-comment-author">${this.author}</span>`}
          ${t?l`<time class="comment-time" part="lc-comment-time" datetime=${this.at} title=${cy(this.at,e)}>${t}</time>`:""}
          ${this.concealed?l`<lc-badge class="comment-hidden" part="lc-comment-hidden" size="xs">${P("lc-comment","hidden")}</lc-badge>`:""}
        </div>
        ${this.body?l`<p class="comment-body" part="lc-comment-body">${this.body}</p>`:""}
        ${this.actions?l`<div class="comment-actions" part="lc-comment-actions">${this.actions()}</div>`:""}
      </div>
    `}});var _e="lc-pagination",Qp=k({tag:"lc-pagination",props:{current:1,total:1,siblings:1,showFirst:!0,showLast:!0,showPrevNext:!0,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:d.string({defaultValue:"default",enum:["default","simple","loadmore","pager"]}),previousLink:d.object({attribute:!1,defaultValue:null}),nextLink:d.object({attribute:!1,defaultValue:null}),loadmoreText:"",hasMore:!0,hrefFor:d.function()},style:!0,goToPage(e){e<1||e>this.total||e===this.current||(this.current=e,this.$emit("change",{page:this.current}))},next(){this.goToPage(this.current+1)},prev(){this.goToPage(this.current-1)},_loadMore(){this.$emit("loadmore")},_getPageNumbers(){let e=[],t=Math.max(1,this.current-this.siblings),s=Math.min(this.total,this.current+this.siblings);this.showFirst&&t>1&&(e.push(1),t>2&&e.push("..."));for(let n=t;n<=s;n++)e.push(n);return this.showLast&&s<this.total&&(s<this.total-1&&e.push("..."),e.push(this.total)),e},_ctrl(e,{cls:t="",label:s,content:n,disabled:r=!1}){let i=e===this.current,o=`pagination-button ${t} ${i?"active":""} ${r?"disabled":""}`.replace(/\s+/g," ").trim();return this.hrefFor?r?l`<span class=${o} aria-label=${s} aria-disabled="true">${n}</span>`:l`<lc-link class=${o} href=${this.hrefFor(e)} aria-label=${s} aria-current=${i?"page":D}>${n}</lc-link>`:l`<button type="button" class=${o} ?disabled=${r} @click=${()=>this.goToPage(e)} aria-label=${s} aria-current=${i?"page":"false"}>${n}</button>`},renderDefault(){let e=this._getPageNumbers(),t=this.current>1,s=this.current<this.total;return l`
      <nav class="pagination" role="navigation" aria-label=${P(_e,"nav")}>
        <ul class="pagination-list">
          ${this.showPrevNext?l`<li>${this._ctrl(this.current-1,{cls:"prev",label:P(_e,"prevPage"),disabled:!t,content:l`<lc-icon name="chevron-left" size="14"></lc-icon>`})}</li>`:D}

          ${e.map(n=>n==="..."?l`<li><span class="pagination-ellipsis">&hellip;</span></li>`:l`<li>${this._ctrl(n,{label:P(_e,"page",{page:n}),content:n})}</li>`)}

          ${this.showPrevNext?l`<li>${this._ctrl(this.current+1,{cls:"next",label:P(_e,"nextPage"),disabled:!s,content:l`<lc-icon name="chevron-right" size="14"></lc-icon>`})}</li>`:D}
        </ul>
      </nav>
    `},renderSimple(){let e=this.current>1,t=this.current<this.total;return l`
      <nav class="pagination" role="navigation" aria-label=${P(_e,"nav")}>
        <div class="pagination-simple">
          ${this._ctrl(this.current-1,{cls:"prev",label:P(_e,"prevPage"),disabled:!e,content:l`<lc-icon name="chevron-left" size="14"></lc-icon><span>${P(_e,"prev")}</span>`})}
          <span class="pagination-info">${P(_e,"pageOf",{current:this.current,total:this.total})}</span>
          ${this._ctrl(this.current+1,{cls:"next",label:P(_e,"nextPage"),disabled:!t,content:l`<span>${P(_e,"next")}</span><lc-icon name="chevron-right" size="14"></lc-icon>`})}
        </div>
      </nav>
    `},renderLoadmore(){return l`
      <div class="pagination-loadmore">
        <button type="button"
          class="pagination-button loadmore"
          ?disabled=${!this.hasMore}
          @click=${this._loadMore}
        >
          ${this.loadmoreText||P(_e,"loadMore")}
        </button>
      </div>
    `},_pagerLink(e,t){let s=t==="previous"?"chevron-left":"chevron-right",n=P(_e,t==="previous"?"prevPage":"nextPage");return e?l`
      <lc-link class="pagination-pager-link ${t}" href=${e.href} aria-label=${`${n}: ${e.label}`}>
        ${t==="previous"?l`<lc-icon name=${s} size="16"></lc-icon>`:D}
        <span class="pagination-pager-text">
          <span class="pagination-pager-hint">${e.hint||n}</span>
          <span class="pagination-pager-label">${e.label}</span>
        </span>
        ${t==="next"?l`<lc-icon name=${s} size="16"></lc-icon>`:D}
      </lc-link>
    `:l`<span class="pagination-pager-link ${t}" aria-disabled="true"></span>`},renderPager(){return l`
      <nav class="pagination pagination-pager" role="navigation" aria-label=${P(_e,"nav")}>
        ${this._pagerLink(this.previousLink,"previous")}
        ${this._pagerLink(this.nextLink,"next")}
      </nav>
    `},render(){return this.variant==="pager"?this.renderPager():this.variant==="simple"?this.renderSimple():this.variant==="loadmore"?this.renderLoadmore():this.renderDefault()}});var Ks="MODEL:GET",Ys="MODEL:QUERY",vr="MODEL:COUNT",wr="MODEL:EXISTS",xr="MODEL:FACETS",$r="MODEL:ADD",kr="MODEL:ADD_MANY",Gs="MODEL:EDIT",_r="MODEL:REMOVE",Sr="MODEL:REMOVE_MANY";var dy=[];var Jp=e=>{let t=e.opts;for(let s of[...dy])t=s({...e,opts:t})??t;return t};var uy="abcdefghijklmnopqrstuvwxyz0123456789",Zp=()=>{let e="";for(let t=0;t<15;t++)e+=uy[Math.floor(Math.random()*36)];return e},Xp=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},eh=Xp,th=Zp,Oo=(e={})=>{eh=e.request??Xp,th=e.makeId??Zp},Po=()=>eh,Ro=()=>th();var we=e=>{let t={};for(let[s,n]of e)t[s]=n;return t},Ar=(e,t)=>{let s=new Map;return an(e,(n,r)=>{r.relationship&&s.set(n,r)}),s.size===0?t:we(Object.entries(t).flatMap(([n,r])=>{let i=s.get(n);return i===void 0?[[n,r]]:i.belongs?r===void 0?[[n,r]]:[[n,i.relationship==="belongs_many"&&Array.isArray(r)?r.map(ut):ut(r)]]:[]}))},py=(e,t)=>{let s=[];return an(e,(n,r)=>{if(t[n]!==void 0||r.defaultValue===void 0||r.relationship&&!r.belongs)return;let i=r.defaultValue;s.push([n,typeof i=="function"?i():i&&typeof i=="object"?structuredClone(i):i])}),s.length===0?t:we([...Object.entries(t),...s])},sh=(e,t)=>{let s=new Set;return an(e,(n,r)=>{r.immutable&&n!=="id"&&s.add(n)}),s.size===0?t:we(Object.entries(t).filter(([n])=>!s.has(n)))},hy=e=>(e?on(e,"id"):void 0)?.$type==="number",nh=(e,t,s=null)=>t.id!==void 0&&t.id!==null?t:s!==null?we([...Object.entries(t),["id",s()]]):hy(e)?t:we([...Object.entries(t),["id",Ro()]]),rh=(e,t,s)=>{let n=t in e?e[t]:void 0,r=py(n,Ar(n,s)),{valid:i,errors:o}=cn(e,t,r,{operation:"add"});if(!i)throw new ln(t,o);return r},ih=(e,t,s,n,r)=>{let i=t in e?e[t]:void 0,o=Ar(i,we([...Object.entries(s),...Object.entries(n),["id",r]])),{valid:a,errors:c}=cn(e,t,o,{operation:"edit"});if(!a)throw new ln(t,c);return o};var oh=null;var my=e=>typeof e=="string"&&e.startsWith("data:"),fy=e=>{let[t="",s=""]=e.split(","),n=t.match(/:(.*?);/)?.[1]||"application/octet-stream",r=atob(s),i=new Uint8Array(r.length);for(let o=0;o<r.length;o++)i[o]=r.charCodeAt(o);return new Blob([i],{type:n})},ah=async(e,t,s)=>{let n=my(t)?fy(t):t;return n instanceof Blob?(await e.upload(n,s)).url:t},gy=(e,t,s)=>new Promise((n,r)=>{let i=[...t],o=t.length;o===0&&n(i),t.forEach((a,c)=>{ah(e,a,s).then(u=>{i[c]=u,o-=1,o===0&&n(i)},r)})}),Lo=async(e,t,s)=>{if(!oh||!e)return s;let n=oh,r=[];for(let i of Object.keys(e)){if(i.startsWith("$"))continue;let o=on(e,i).fieldType,a=s[i];o==="file"?r.push([i,await ah(n,a,{field:i,model:t})]):o==="files"&&Array.isArray(a)&&r.push([i,await gy(n,a,{field:i,model:t})])}return we([...Object.entries(s),...r])};var Tr=new Map,lh=!1,by=e=>{let t=Tr.get(e.model);if(t){for(let{match:s,cb:n}of[...t])if(e.action==="remove"||e.action==="sync"||s(e.row))try{n(e)}catch(r){$s.emit({type:"change_callback_failed",model:e.model,error:r})}}},yy=()=>{lh||(lh=!0,xs.on(by))},Ir=(e,t,s)=>{yy();let n={match:Ca(t),cb:s},r=Tr.get(e);return r||Tr.set(e,r=new Set),r.add(n),()=>{r.delete(n),r.size===0&&Tr.delete(e)}};var ch=Symbol.for("lightstart.model.api"),No=e=>(typeof e=="object"||typeof e=="function")&&e!==null&&Reflect.get(e,ch)===!0,vy=e=>typeof e=="string"||typeof e=="number",Qs=(e,t)=>t?{...e,opts:t}:e,dh=(e,t)=>{let s=(i,o)=>Po()(i,e,o),n=i=>Jp({model:e,schema:t(),opts:i});return{[ch]:!0,name:e,get schema(){return t()},get(i,o){return vy(i)?s(Ks,{id:i,opts:n(o??{})}):s(Ks,{opts:n(i??{})})},async getAll(i){let a=i?Object.fromEntries(Object.entries(i)):{};return a.total=!1,(await s(Ys,{opts:n(a)})).rows},query(i){return s(Ys,{opts:n(i??{})})},count(i){return s(vr,{opts:n(i??{})})},exists(i){return s(wr,{where:i??{}})},facets(i,o){return s(xr,{fields:i,opts:o??{}})},add:(i,o)=>s($r,Qs({row:i},o)),addMany:(i,o)=>s(kr,Qs({rows:i},o)),edit(i,o,a){let c=p=>s(Gs,Qs({id:p,patch:o??{}},a));if(typeof i=="string"||typeof i=="number")return c(i);let u=i;return s(Gs,Qs({id:u.id,patch:{...u}},o))},remove:(i,o)=>s(_r,Qs({id:i},o)),removeAll:(i={})=>s(Sr,{where:i})}};var wy=(e,t)=>{let s=e.schema?.[t]?.targetModel;return Array.isArray(s)?s:typeof s=="string"&&s!=="*"?[s]:[]},xy=e=>{let t={};for(let[s,n]of Object.entries(e))t[s]=n;return t},$y=(e,t,{name:s,eager:n,ready:r})=>{let i=0,o=!1,a=!1,c=!1,u=()=>{if(!o){a=!0;return}c||(c=!0,queueMicrotask(()=>{c=!1,p.refresh().catch(()=>{})}))},p=ce(async()=>{a=!1;let b=await e.query(t);return i=b.total,o=!0,a&&queueMicrotask(u),b.rows},{name:`query:${s}`,eager:n,ready:r});p.own(Ir(e.name,void 0,u));for(let b of t.includes??[])for(let f of wy(e,b))p.own(Ir(f,void 0,u));return{name:p.name,value:p.value,pending:p.pending,error:p.error,ensure:()=>p.ensure(),refresh:()=>p.refresh(),invalidate:()=>p.invalidate(),mutate:b=>p.mutate(b),peek:()=>p.peek(),subscribe:b=>p.subscribe(b),own:b=>p.own(b),dispose:()=>p.dispose(),get total(){return i}}},uh=(e,t={})=>{let{name:s=e.name,eager:n=!0,ready:r,...i}=t;return $y(e,xy(i),{name:s,eager:n,ready:r})};var Dr="lc-data-table",ph=k({tag:"lc-data-table",style:!0,props:{columns:d.array({defaultValue:[]}),rows:d.array({defaultValue:[]}),query:d.object({attribute:!1,defaultValue:null}),pageSize:25,pageSizes:d.array({defaultValue:[25,50,100]}),page:1,sortBy:"",sortDir:d.string({defaultValue:"asc",enum:["asc","desc"]}),sortable:!0,selectRow:d.function(),isSelected:d.function(),emptyMessage:"",compact:!1,_queryKey:d.string({reactive:!1,defaultValue:""}),_resource:d.object({reactive:!1,defaultValue:null}),_queryOffs:d.array({reactive:!1,defaultValue:[]})},events:{"page-change":d.object({page:d.number(),pageSize:d.number()}),sort:d.object({sortBy:d.string(),sortDir:d.string()})},connected(){this._syncQuery(),this.$own(()=>this._disposeQuery())},willUpdate({changedProps:e}){let t=e.get("rows"),s=e.has("rows")&&t!==void 0&&t.length!==this.rows.length,n=["sortBy","sortDir","pageSize"].some(i=>e.has(i)&&e.get(i)!==void 0),r=e.has("query")&&e.get("query")!==void 0&&JSON.stringify(e.get("query"))!==JSON.stringify(this.query);(s||n||r)&&(this.page=1),this._syncQuery()},_syncQuery(){let e=this.query;if(!e?.model){this._resource!==null&&(this._disposeQuery(),this._queryKey="");return}let t=typeof e.model=="string"?dh(e.model,()=>{}):e.model;if(!No(t))return;let s=JSON.stringify([t.name,e.where??null,e.includes??null,this.page,this.pageSize,this.sortBy,this.sortDir]);if(s===this._queryKey&&this._resource!==null)return;this._queryKey=s,this._disposeQuery();let n=uh(t,{where:e.where,includes:e.includes,order:this.sortBy?this.sortDir==="desc"?`-${this.sortBy}`:this.sortBy:void 0,limit:this.pageSize,offset:(this.page-1)*this.pageSize}),r=()=>this.$requestUpdate();this._resource=n,this._queryOffs=[n.value.subscribe(r),n.pending.subscribe(r),n.error.subscribe(r)],n.ensure().catch(()=>{})},_disposeQuery(){let e=this._queryOffs;this._queryOffs=[];for(let s of e)s();let t=this._resource;this._resource=null,t?.dispose()},_count(){if(this.query?.model){let e=this._resource;return e!==null?e.total:0}return this.rows.length},_queryRows(){let e=this._resource,t=e!==null?e.value.value:void 0;return Array.isArray(t)?t:[]},_emptyMessage(){let e=this._resource;return e===null?this.emptyMessage:e.error.value?P(Dr,"failed"):e.pending.value&&this._queryRows().length===0?P(Dr,"loading"):this.emptyMessage},_go(e){let t=br(e,this._count(),this.pageSize);t!==this.page&&(this.page=t,this.$emit("page-change",{page:t,pageSize:this.pageSize}))},_resize(e){!(e>0)||e===this.pageSize||(this.pageSize=e,this.$emit("page-change",{page:1,pageSize:e}))},_sort(e){e.stopPropagation(),this.sortBy=e.detail.sortBy,this.sortDir=e.detail.sortDir,this.$emit("sort",{sortBy:this.sortBy,sortDir:this.sortDir})},_renderFooter(){let e=this._count();if(!e)return"";let t=Do(e,this.pageSize),s=br(this.page,e,this.pageSize),n=this.pageSizes.filter(r=>r>0);return l`
      <div class="lc-data-table-footer" data-range>
        <span class="lc-data-table-range">${P(Dr,"range",_p(s,this.pageSize,e))}</span>
        ${n.length>1&&e>Math.min(...n)?l`
          <label class="lc-data-table-size">
            <span>${P(Dr,"perPage")}</span>
            <lc-select size="sm" data-page-size .value=${String(this.pageSize)} .options=${n.map(r=>({value:String(r),label:String(r)}))}
              @change=${r=>this._resize(Number(r.detail.value))}></lc-select>
          </label>
        `:""}
        ${t>1?l`<lc-pagination size="sm" .current=${s} .total=${t} @change=${r=>this._go(r.detail.page)}></lc-pagination>`:""}
      </div>
    `},render(){let e=r=>this._sort(r),t=!!this.query?.model,s=br(this.page,this._count(),this.pageSize),n=t?this._queryRows():kp($p(this.rows,this.columns,this.sortBy,this.sortDir),s,this.pageSize);return l`
      <lc-table
        .columns=${this.columns}
        .rows=${n}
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
    `}});var ky=400,_y=[{value:"",label:"Not decided"},{value:"reel",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],Sy=[{value:"captured",label:"Captured"},{value:"scripted",label:"Scripted"},{value:"filming",label:"Filming"},{value:"studio",label:"In the studio"},{value:"done",label:"Done"}],hh=k({tag:"planning-idea-editor",style:!0,props:{id:"",idea:d.object({attribute:!1,defaultValue:null}),niches:d.array({attribute:!1,defaultValue:[]}),missing:!1,busy:!1,_current:d.object({reactive:!1,defaultValue:null}),_dirty:d.boolean({reactive:!1,defaultValue:!1}),_timer:d.number({reactive:!1,defaultValue:0})},connected(){return this.$own(_.$state.subscribe("profiles",()=>this.$requestUpdate())),this.$own(()=>{this.flush()}),Promise.all([this._load(),z.getPositioning().then(e=>{this.niches=e?.niches??[]}).catch(()=>{})])},willUpdate({changedProps:e}){if(e.has("id")&&this.id!==this.idea?.id)return this._load()},async _load(){await this.flush();let e=this.id?await H.getIdea(this.id):null;this._current=e,this.idea=e,this.missing=!e},_fields(){let e=this.idea,t=[...new Set([...this.niches,e?.topic||""].filter(Boolean))],s=_.profiles;return[{name:"title",label:"Title",type:"text",required:!0},{name:"hook",label:"Hook",type:"text",placeholder:"The first line they hear"},{name:"topic",label:"Topic",type:"select",options:[{value:"",label:"No topic"},...t.map(n=>({value:n,label:n}))]},{name:"accountId",label:"Account",type:"select",options:[{value:"",label:"Any account"},...s.map(n=>({value:n.id,label:`@${String(n.handle||n.displayName||"").replace(/^@+/,"")}`}))]},{name:"format",label:"Format",type:"select",options:_y},{name:"stage",label:"Stage",type:"select",options:Sy},{name:"shotList",label:"Shot list",type:"array",addLabel:"Add a shot",emptyLabel:"No shots listed yet.",itemFields:[{name:"text",label:"Shot",type:"text"},{name:"done",label:"Done",type:"checkbox"}]},{name:"body",label:"Script",type:"textarea",rows:10,placeholder:"What you say, beat by beat"}]},edit(e,t){this._current&&(this._current={...this._current,[e]:t},this._dirty=!0,clearTimeout(this._timer),this._timer=window.setTimeout(()=>this.flush(),ky))},async flush(){clearTimeout(this._timer);let e=this._current;return!e||!this._dirty?e:(this._dirty=!1,H.saveIdea(e))},async _run(e){let t=this.idea;if(!t||this.busy)return null;this.busy=!0;try{await this.flush();let s=await e(t.id);return this._current=s,this.idea=s,s}finally{this.busy=!1}},_script(){return this._run(e=>H.scriptIdea(e))},async _startProject(){let e=await this._run(t=>H.startProject(t));e?.projectSlug&&await M(`studio://project/${e.projectSlug}`)},async _delete(){let e=this._current;e&&await N.confirm(`Delete "${e.title}"?`,{confirmLabel:"Delete"})&&(clearTimeout(this._timer),this._dirty=!1,await H.deleteIdea(e.id),this._current=null,this.idea=null,await M("planning://ideas"))},render(){let e=this.idea;return e?l`
      <div class="idea-editor-page">
        <div class="idea-editor-actions">
          <lc-button size="sm" ghost icon="arrow-left" @click=${()=>M("planning://ideas")}>Ideas</lc-button>
          <span class="idea-editor-spacer"></span>
          <lc-button size="sm" icon="file-text" data-script ?disabled=${this.busy} @click=${()=>this._script()}>Script it</lc-button>
          ${e.projectSlug?l`<lc-button size="sm" primary icon="clapperboard" @click=${()=>M(`studio://project/${e.projectSlug}`)}>Open in Projects</lc-button>`:l`<lc-button size="sm" primary icon="clapperboard" data-start ?disabled=${this.busy} @click=${()=>this._startProject()}>Start a project</lc-button>`}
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
            <lc-button size="sm" @click=${()=>M("planning://ideas")}>Back to ideas</lc-button>
          </lc-empty-state>`:""}
        </div>
      `}});var mh=[{name:"captured",label:"Captured",icon:"lightbulb"},{name:"scripted",label:"Scripted",icon:"file-text"},{name:"filming",label:"Filming",icon:"video"},{name:"studio",label:"In the studio",icon:"clapperboard"}],Ay=mh.map(e=>e.name),Ty={reel:"Reel",carousel:"Carousel",image:"Image",story:"Story"},Iy=(e,t)=>{let s=e.postId?_.posts.find(n=>n.id===e.postId):null;return s?.scheduledAt&&si(s.scheduledAt,z.audienceTz())===t?{label:"Today",variant:"warning"}:e.seriesId?{label:"Series",variant:"info"}:e.projectSlug?{label:"Editing",variant:"primary"}:e.stage==="scripted"?{label:"Ready",variant:"success"}:e.score!=null?{label:`Hook ${Math.round(e.score)}/10`,variant:"success"}:null},Dy=e=>e.projectSlug?{label:"Open in Projects",uri:`studio://project/${e.projectSlug}`}:e.stage==="captured"?{label:"Script it",uri:`planning://idea/${e.id}`}:{label:"Continue",uri:`planning://idea/${e.id}`},Ey=e=>{let t=e.shotList.length?`shot list ${e.shotList.filter(s=>s.done).length} of ${e.shotList.length}`:"";return[Ty[e.format]||"",t,e.topic].filter(Boolean).join(", ")},fh=k({tag:"planning-ideas-view",style:!0,props:{id:"",ideas:d.array({defaultValue:[],sync:"planning"}),ideasMode:d.string({defaultValue:"board",sync:"planning"}),topic:"",draft:"",niches:d.array({attribute:!1,defaultValue:[]}),covers:d.object({attribute:!1,defaultValue:{}}),best:d.object({attribute:!1,defaultValue:null}),busy:!1,_covering:d.object({reactive:!1,defaultValue:null})},connected(){this._covering=new Set;let e=()=>this.$requestUpdate();return this.$own([_.$state.subscribe("scope",e),_.$state.subscribe("profiles",e)]),this.$own(qa(Ba,()=>this._loadNiches())),this._loadCovers(),Promise.all([this._loadNiches(),this._loadBest()])},updated({changedProps:e}){if(e.has("ideas"))return this._loadCovers()},focusCapture(){requestAnimationFrame(()=>this.querySelector("[data-capture] input")?.focus())},async _loadNiches(){let e=await z.getPositioning().catch(()=>null);this.niches=e?.niches??[]},async _loadBest(){this.best=await H.bestHook().catch(()=>null)},async _loadCovers(){let e=this.ideas.filter(t=>t.projectSlug&&!this._covering.has(t.projectSlug));for(let t of e){this._covering.add(t.projectSlug);let s=await z.projectCover({slug:t.projectSlug,name:t.title}).catch(()=>null);s&&(this.covers={...this.covers,[t.projectSlug]:s})}},_scope(){return _.scope},_visible(){let e=this._scope(),t=this.topic.toLowerCase();return this.ideas.filter(s=>s.stage!=="done"&&(e==="all"||!s.accountId||s.accountId===e)&&(!t||s.topic.toLowerCase()===t))},async capture(){let e=this.draft.trim();if(!e||this.busy)return null;let t=this._scope();this.busy=!0;try{let s=await H.saveIdea(H.newIdea({title:e,topic:this.topic,source:"manual",accountId:t==="all"?"":t}));return this.draft="",s}finally{this.busy=!1}},async _useHook(){let e=this.best;if(!e)return;let t=this._scope(),s=await H.saveIdea(H.newIdea({title:e.hook,hook:e.hook,topic:this.topic,source:"hook",accountId:t==="all"?"":t}));await M(`planning://idea/${s.id}`)},async _move(e,t){let s=this.ideas.find(n=>n.id===e);!s||s.stage===t||!Ay.includes(t)||await H.moveIdea(e,t)},_pickTopic(e){this.topic=this.topic===e?"":e},_renderAccount(e){let t=e?_.profiles.find(s=>s.id===e):null;return t?l`<span class="ideas-account"><span class="ideas-dot" style="background:${_t(t.id)}"></span>@${String(t.handle||t.displayName||"").replace(/^@+/,"")}</span>`:""},_renderCard(e,t){let s=Iy(e,t),n=Dy(e),r=e.projectSlug?this.covers[e.projectSlug]:"",i=Ey(e),o=l`
      ${r?"":s?l`<lc-badge soft size="sm" variant=${s.variant} data-tag>${s.label}</lc-badge>`:""}
      <span class="ideas-card-title">${e.title}</span>
      ${this._renderAccount(e.accountId)||i?l`<span class="ideas-card-meta">${this._renderAccount(e.accountId)}<span>${i}</span></span>`:""}
      <lc-button size="xs" ghost class="ideas-card-action" data-action
        @click=${a=>{a.stopPropagation(),M(n.uri)}}>${n.label}</lc-button>
    `;return r?l`
        <lc-media-card class="ideas-card" aspect="16/9" src=${r} data-idea=${e.id} @click=${()=>M(`planning://idea/${e.id}`)}>
          ${s?l`<lc-badge slot="top" soft size="sm" variant=${s.variant} data-tag>${s.label}</lc-badge>`:""}
          <div class="ideas-card-body">${o}</div>
        </lc-media-card>
      `:l`
        <lc-card class="ideas-card" hover padding="sm" data-idea=${e.id} @click=${()=>M(`planning://idea/${e.id}`)}>
          <div class="ideas-card-body">${o}</div>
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
    `},render(){if(this.ideasMode==="hooks")return l`<div class="ideas-page"><planning-hooks-view></planning-hooks-view></div>`;let e=si(new Date().toISOString(),z.audienceTz())||"";return l`
      <div class="ideas-page">
        ${this._renderTopics()}
        ${this._renderCapture()}
        <lc-kanban class="ideas-board"
          .rows=${this._visible()}
          .columns=${mh}
          group-by-field="stage"
          .renderItem=${t=>this._renderCard(t,e)}
          .onMove=${(t,s)=>this._move(t,s)}></lc-kanban>
        ${this._renderHookNotice()}
      </div>
    `}});var gh=k({tag:"planning-strategy-view",style:!0,props:{id:"",strategyDocs:d.array({defaultValue:[],sync:"planning"}),doc:d.object({attribute:!1,defaultValue:null})},connected(){return this._load()},willUpdate({changedProps:e}){if(e.has("id"))return this._load()},async _load(){let e=this.id||this.strategyDocs[0]?.slug||"";this.doc=e?await H.getStrategyDoc(e):null},_select(e){M(`planning://strategy/${e.slug.split("/").pop()}`)},render(){let e=this.strategyDocs;if(!e.length)return l`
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
          `:D}
      </div>
    `}});var Cy=[{value:"week",label:"Every week"},{value:"2-weeks",label:"Every other week"},{value:"month",label:"Every month"},{value:"after-event",label:"After each event"}],My=[...Array.from({length:28},(e,t)=>({value:String(t+1),label:String(t+1)})),{value:"last",label:"Last day"}],Oy=e=>({title:e.title,accountId:e.accountId||"",sourceId:e.sourceId,templateId:e.templateId||"",every:e.cadence.every,weekday:String(e.cadence.weekday),day:String(e.cadence.day),time:e.cadence.time,tz:e.cadence.tz,anchor:e.cadence.anchor,mode:e.mode,leadTimeHours:e.leadTimeHours,minItems:e.minItems,enabled:e.enabled}),Py=(e,t,s)=>{let n=String(t.templateId||"")||null,r={every:t.every||"week",weekday:Number(t.weekday),day:t.day==="last"?"last":Number(t.day)||1,time:String(t.time||"16:00"),tz:String(t.tz||e.cadence.tz),anchor:String(t.anchor||"")};return{...e,title:String(t.title||"").trim()||"Untitled series",accountId:String(t.accountId||"")||null,sourceId:String(t.sourceId||"list"),templateId:n,kind:s.find(i=>i.id===n)?.kind??(n===e.templateId?e.kind:null),cadence:r,mode:t.mode==="auto"?"auto":"review",leadTimeHours:Number(t.leadTimeHours)||0,minItems:Number(t.minItems)||0,enabled:t.enabled!==!1}},bh=k({tag:"series-editor",style:!0,props:{id:"",profiles:d.array({defaultValue:[],sync:"social"}),scope:d.string({defaultValue:"all",sync:"social"}),_base:d.object({defaultValue:null}),_values:d.object({defaultValue:{}}),_templates:d.array({defaultValue:[]}),_saving:!1},connected(){this._load()},_editingId(){return decodeURIComponent(String(this.id||""))},async _load(){let e=this._editingId(),t=this.scope!=="all"?this.scope:this.profiles[0]?.id,s=e?await q.getSeries(e):q.newSeries({accountId:t||null});s&&(this._base=s,this._values=Oy(s),this._templates=await z.templateEntries().catch(()=>[]))},_spec(){let e=this._values,t=q.sources(),s=q.source(String(e.sourceId||"list")),n=new Set(q.sourceKinds(s)),r=this._templates.filter(a=>n.has(a.kind)),i=String(e.every||"week"),o=[{key:"title",label:"Title",type:"text",required:!0,placeholder:"Top 5 in Rio"},{key:"accountId",label:"Account",type:"select",options:this.profiles.map(a=>({value:a.id,label:`@${a.handle||a.displayName}`}))},{key:"sourceId",label:"Editions come from",type:"select",options:t.map(a=>({value:a.id,label:a.label}))},{key:"templateId",label:"Template",type:"select",required:!0,options:r.map(a=>({value:a.id,label:a.name}))},{key:"every",label:"Cadence",type:"select",options:Cy}];return(i==="week"||i==="2-weeks")&&o.push({key:"weekday",label:"Day",type:"select",options:Ci.map((a,c)=>({value:String(c),label:a}))}),i==="month"&&o.push({key:"day",label:"Day of the month",type:"select",options:My}),i==="2-weeks"&&o.push({key:"anchor",label:"Starting from",type:"date",help:"The first edition goes out on the chosen day on or after this date."}),i!=="after-event"&&o.push({key:"time",label:"Time",type:"time"}),o.push({key:"tz",label:"Timezone",type:"text",placeholder:"America/Sao_Paulo"},{key:"mode",label:"Mode",type:"select",options:[{value:"review",label:"Review first: each edition waits for your approval"},{value:"auto",label:"Auto-publish: each edition is scheduled as soon as it renders"}]},{key:"leadTimeHours",label:"Make each edition this many hours ahead",type:"number",min:1,step:1},{key:"minItems",label:"Fewest entries an edition goes out with",type:"number",min:1,step:1},{key:"enabled",label:"Make editions on their own",type:"boolean"}),o},async _save(){let e=this._base;if(!(!e||this._saving)){this._saving=!0;try{let t=await q.saveSeries(Py(e,this._values,this._templates));M(`series://${t.id}`)}catch(t){N.message(t instanceof Error?t.message:String(t),{kind:"error"})}finally{this._saving=!1}}},async _delete(){let e=this._base;!e||!await N.confirm(`Delete "${e.title}"? Its posts and projects stay.`,{confirmLabel:"Delete"})||(await q.deleteSeries(e.id),M("series://list"))},render(){if(!this._base)return l`<lc-empty-state icon="repeat" title="Loading"></lc-empty-state>`;let e=!!this._editingId();return l`
      <div class="series-editor">
        <lc-card icon="repeat" heading=${e?"Edit series":"New series"} padding="md">
          ${zc(this._spec(),this._values,(t,s)=>{this._values={...this._values,[t]:s}})}
          <div slot="footer" class="series-editor-actions">
            ${e?l`<lc-button variant="ghost" @click=${()=>this._delete()}>Delete</lc-button>`:D}
            <lc-button variant="primary" ?disabled=${this._saving||!String(this._values.templateId||"")} @click=${()=>this._save()}>
              ${e?"Save":"Create series"}
            </lc-button>
          </div>
        </lc-card>
      </div>`}});var Ry=(e,t,s)=>{let n={};for(let r of new Intl.DateTimeFormat("en-US",{...s,timeZone:t||void 0}).formatToParts(new Date(e)))n[r.type]=r.value;return n};var yh=(e,t)=>{let s=Ry(e,t,{weekday:"short",day:"numeric",month:"short"});return`${s.weekday} ${s.day} ${s.month}`};var vh=k({tag:"series-list-view",style:!0,props:{id:"",series:d.array({defaultValue:[],sync:"series"}),busy:d.object({defaultValue:{},sync:"series"}),scope:d.string({defaultValue:"all",sync:"social"}),profiles:d.array({defaultValue:[],sync:"social"}),selected:"",_templateNames:d.object({defaultValue:{}})},connected(){z.templateEntries().then(e=>{this._templateNames=Object.fromEntries(e.map(t=>[t.id,t.name]))}).catch(()=>{})},willUpdate({changedProps:e}){e.has("id")&&(this.selected=this.id)},_inScope(){let e=this.scope==="all"?this.series:this.series.filter(s=>s.accountId===this.scope),t=this.series.find(s=>s.id===this.selected);return t&&!e.includes(t)?[t,...e]:e},_renderAccount(e){let t=this.profiles.find(s=>s.id===e.accountId);return t?l`<span class="series-card-account"><span class="series-card-dot" style="background:${_t(t.id)}"></span>@${String(t.handle||t.displayName).replace(/^@/,"")}</span>`:l`<span class="series-card-muted">No account</span>`},_template(e){return e.templateId?this._templateNames[e.templateId]||e.templateId:"No template"},_nextLine(e){if(this.busy[e.id])return"Rendering now";let t=q.nextEdition(e);if(!t)return"Waits for the next event";let s=q.editionLabel(e,t),n=yh(t.at,e.cadence.tz),r=t.status==="listed"?"":`, ${Sc[t.status].label.toLowerCase()}`;return`${s===e.title?n:`${s}, ${n}`}${r}`},_renderCard(e,t){let s=e.mode==="auto";return l`
      <lc-card class=${t?"series-card series-card-active":"series-card"} icon="repeat" heading=${e.title} padding="md" hover
        data-series=${e.id} @click=${()=>{M(`series://${e.id}`)}}>
        <lc-badge slot="actions" soft dot data-mode-pill variant=${s?"success":"warning"}>${s?"Auto-publish":"Review first"}</lc-badge>
        <div class="series-card-lines">
          <span data-cadence>${q.describeCadence(e.cadence)}${e.enabled?"":" (paused)"}</span>
          <span class="series-card-muted">${this._renderAccount(e)} · ${this._template(e)}</span>
          <span data-next><span class="series-card-muted">Next</span> ${this._nextLine(e)}</span>
        </div>
      </lc-card>`},render(){let e=this._inScope();if(!e.length)return l`
      <div class="series-list-empty">
        <lc-empty-state icon="repeat" title="No series yet" description="A series is a post that comes back on a cadence. Each edition fills one template and lands on your calendar.">
          <lc-button variant="primary" @click=${()=>M("series://new")}>
            <lc-icon name="plus" size="14"></lc-icon> New series
          </lc-button>
        </lc-empty-state>
      </div>`;let t=e.find(s=>s.id===this.selected)??e[0];return l`
      <div class="series-list-page">
        <div class="series-list-column">
          ${e.map(s=>this._renderCard(s,s.id===t.id))}
          <lc-alert variant="info" class="series-list-note">A series publishes through the same queue as a scheduled post, so an edition you approve goes out on time without you.</lc-alert>
        </div>
        ${t?l`<series-detail-view class="series-list-detail" .seriesId=${t.id}></series-detail-view>`:D}
      </div>`}});var ls=Ft({props:{accounts:d.array({defaultValue:[]})},connected(){this.accounts=_.instagramAccounts,this.$own(_.$state.subscribe("instagramAccounts",e=>{this.accounts=e}))}});var Ly=We.map(e=>({value:e.id,label:e.label})),Ny={connected:{label:"Connected",variant:"success"},expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},zy=e=>e instanceof Error?e.message:String(e),zo=(e,t)=>`${e} ${t}${e===1?"":"s"}`,jy=e=>{let t=new Date(e||"");return Number.isNaN(t.getTime())?"":t.toLocaleDateString(void 0,{dateStyle:"medium"})},Fy=e=>({instagramAccountId:e.instagramAccountId,connectedAt:e.connectedAt,insightsPulledAt:e.insightsPulledAt,followerSnapshots:e.followerSnapshots}),Vy=[{term:"Profile and media",detail:"posts, reach, views"},{term:"Publishing",detail:"reels, carousels, images, stories"},{term:"Comments",detail:"read, reply, hide"},{term:"Messages",detail:"reply within 24 hours"}],Js=e=>{let t=String(e||"").match(/^social:\/\/account\/([^?]+)/);return t?decodeURIComponent(t[1]):"new"},wh=k({tag:"social-account-view",style:!0,mixins:[ls],props:{_loadedUri:d.object({reactive:!1,defaultValue:null}),uri:"",account:d.object(),profiles:d.array({defaultValue:[],sync:"social"}),loading:!0,saving:!1,_busy:"",_tokenOpen:!1,_token:"",_isDefault:!1,_byHand:!1},async connected(){(await Z()).ready&&(this._loadedUri=this.uri,await this._load())},updated(){if(this.uri!==this._loadedUri)return this._loadedUri=this.uri,this._load()},async _load(){this.loading=!0;let e=Js(this.uri);this.account=e==="new"?At({platform:"instagram"}):await qe(e)||At({platform:"instagram"}),this._isDefault=e!=="new"&&(await _.getSettings()).defaultProfileId===this.account.id,this.loading=!1},async _setDefault(e){let t=await _.getSettings(),s=e?this.account.id:t.defaultProfileId===this.account.id?"":t.defaultProfileId;await _.saveSettings({...t,defaultProfileId:s}),this._isDefault=s===this.account.id},_patch(e){this.account={...this.account,...e}},async _save(){if(!this.account?.handle?.trim()||this.saving)return;this.saving=!0;let e=Js(this.uri)==="new",t=e?null:await qe(this.account.id),s=await ft(t?{...this.account,...Fy(t)}:this.account);this.saving=!1,this.account={...this.account,...s},e&&M(`social://account/${s.id}`)},_stored(){let e=this.profiles.find(t=>t.id===this.account.id);return e&&(e.updatedAt||"")>=(this.account.updatedAt||"")?e:this.account},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return N.message(zy(s),{kind:"error"}),null}finally{this._busy=""}},_linked(e){if(this._token="",this._tokenOpen=!1,Js(this.uri)!=="new"){this.account={...this.account,...e};return}M(`social://account/${e.id}`)},_profileIdForLink(){return Js(this.uri)==="new"?null:this.account.id},async _connect(){let e=await this._run("connect",()=>_.connectInstagram({profileId:this._profileIdForLink()}));e&&this._linked(e)},async _connectWithToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>_.connectInstagramWithToken(this._profileIdForLink(),e));t&&this._linked(t)},async _replaceToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>_.replaceInstagramToken(this.account.id,e));t&&(this._linked(t),N.message("The new token is in place.",{kind:"info"}))},async _disconnect(){let t=`Disconnect @${String(this.account.handle||"").replace(/^@+/,"")} from Instagram? Posts queued for it are cancelled.`;if(!await N.confirm(t,{confirmLabel:"Disconnect"}))return;let s=await this._run("disconnect",()=>_.disconnectInstagram(this.account.id));s&&(this.account={...this.account,...s})},async _sync(){let e=await this._run("sync",()=>_.syncInstagram(this.account.id));e&&N.message(`Added ${zo(e.created,"post")} from Instagram. Matched ${zo(e.matched,"existing post")}.`,{kind:"info"})},async _pull(){let e=await this._run("pull",()=>_.pullInsights({profileIds:[this.account.id]}));e&&N.message(`Updated insights for ${zo(e.posts,"post")}.`,{kind:"info"})},async _enableMessages(e){let t=await this._run("messages",()=>_.enableMessages(e));t&&N.message(t,{kind:"error"})},_renderMessages(e,t){return _.messagesAvailable(e)?l`
        <div class="sa-section">
          <span class="sa-note">Direct messages are on for this account.</span>
          <lc-button size="sm" ghost icon="message-circle" @click=${()=>M("social://messages")}>Open messages</lc-button>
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
    `},_renderConnection(){let e=this._stored(),t=_.connection(e),s=Ny[t],n=t==="connected",r=this.accounts.find(a=>a.id===e.instagramAccountId)||null,i=!!this._busy,o=document.documentElement.lang||"en";return l`
      <lc-card class="sa-card" icon="instagram" heading="Instagram connection" data-card="connection">
        <lc-badge slot="actions" soft size="xs" variant=${s.variant}>${s.label}</lc-badge>
        ${n?l`
          ${r?.expiresAt||e.insightsPulledAt?l`
            <div class="sa-facts">
              ${r?.expiresAt?l`<span>Token valid until ${jy(r.expiresAt)}.</span>`:""}
              ${e.insightsPulledAt?l`<span>Last pulled ${$t(e.insightsPulledAt,o)}.</span>`:""}
            </div>
          `:""}
          <div class="sa-buttons">
            <lc-button size="sm" icon="refresh-cw" ?disabled=${i} @click=${()=>this._sync()}>
              ${this._busy==="sync"?"Syncing\u2026":"Sync media"}
            </lc-button>
            <lc-button size="sm" icon="chart-line" ?disabled=${i} @click=${()=>this._pull()}>
              ${this._busy==="pull"?"Pulling\u2026":"Pull insights"}
            </lc-button>
          </div>
          ${e.instagramAccountId?this._renderMessages(e,e.instagramAccountId):""}
          ${this._renderTokenForm({replace:!0})}
        `:l`
          <div class="sa-buttons">
            <lc-button size="sm" primary icon="instagram" ?disabled=${i} @click=${()=>this._connect()}>
              ${this._busy==="connect"?"Connecting\u2026":t==="none"?"Connect Instagram":"Reconnect"}
            </lc-button>
          </div>
          ${this._renderTokenForm()}
        `}
        ${e.instagramAccountId?l`
          <div class="sa-section">
            <lc-button size="sm" ghost icon="unlink" ?disabled=${i} @click=${()=>this._disconnect()}>Disconnect</lc-button>
          </div>
        `:""}
      </lc-card>
    `},async _delete(){this.account?.id&&await N.confirm(`Delete account "${this.account.displayName||this.account.handle}"?`)&&(await Mn(this.account.id),M("social://accounts"))},_field(e,t,s,n=""){return l`
      <lc-input type="text" size="sm" fullWidth label=${e} placeholder=${n}
        .value=${t||""}
        @input=${r=>this._patch({[s]:r.detail.value})}></lc-input>
    `},_renderDetails(e){let t=this.account,s=G(t.platform);return l`
      <lc-card class="sa-card" icon="at-sign" heading="Details" data-card="details">
        <div class="sa-fields">
          <lc-select size="sm" fullWidth label="Platform" .value=${t.platform} .options=${Ly}
            @change=${n=>this._patch({platform:n.detail.value})}></lc-select>
          ${this._field("Handle",t.handle,"handle","@yourhandle")}
          ${this._field("Display name",t.displayName,"displayName","Your Brand")}
          ${this._field("Avatar URL",t.avatar,"avatar","https://\u2026 or a library asset URI")}
          <lc-input class="sa-wide" type="text" size="sm" fullWidth label="Default hashtags" placeholder="#brand, #creator"
            .value=${(t.defaultHashtags||[]).join(", ")}
            @input=${n=>this._patch({defaultHashtags:n.detail.value.split(",").map(r=>r.trim()).filter(Boolean)})}></lc-input>
        </div>
        ${s.captionLimit?l`
          <span class="sa-note">${s.label} captions: up to ${s.captionLimit.toLocaleString()} chars, ${s.hashtagLimit} hashtags max.</span>
        `:""}
        <div class="sa-save">
          ${e?"":l`
            <lc-switch size="sm" label="Use as default" ?checked=${this._isDefault}
              @change=${n=>this._setDefault(!!n.detail.checked)}></lc-switch>
          `}
          <lc-button size="sm" primary icon="check" ?disabled=${!t.handle?.trim()||this.saving} @click=${()=>this._save()}>
            ${this.saving?"Saving\u2026":"Save"}
          </lc-button>
        </div>
      </lc-card>
    `},_renderNew(){return _.available()?l`
      <div class="sa-grid" data-layout="new">
        <lc-card class="sa-card" icon="instagram" heading="Log in with Instagram" data-card="login">
          <lc-badge slot="actions" soft size="xs" variant="success">Recommended</lc-badge>
          <p class="sa-lead">Instagram asks for these permissions once.</p>
          <ul class="sa-perms">
            ${Vy.map(({term:e,detail:t})=>l`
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
    `:l`<div class="sa-grid" data-layout="new">${this._renderDetails(!0)}</div>`},_renderAccount(){let e=this.account,t=G(e.platform),s=String(e.handle||"").replace(/^@+/,""),n=e.platform==="instagram"&&_.available();return l`
      <header class="sa-head">
        <lc-avatar size="lg" src=${e.avatar||""} name=${e.displayName||s}></lc-avatar>
        <div class="sa-head-text">
          <h1 class="sa-title">${s?`@${s}`:"Account"}</h1>
          <span class="sa-sub">${t.label} account</span>
        </div>
      </header>
      <div class="sa-grid" data-layout=${n?"account":"single"}>
        ${n?this._renderConnection():""}
        ${this._renderDetails(!1)}
      </div>
      <lc-button size="sm" ghost class="sa-delete" icon="trash-2" @click=${()=>this._delete()}>Delete</lc-button>
    `},render(){return this.loading||!this.account?l`<div class="sa-page"><span class="sa-note">Loading…</span></div>`:l`
      <div class="sa-page">
        ${Js(this.uri)==="new"?this._renderNew():this._renderAccount()}
      </div>
    `}});var xh=e=>{let t={};for(let s of e||[])for(let n of s.profileIds||[])t[n]=(t[n]||0)+1;return t},$h=e=>{let t=[];for(let s of e||[])typeof s.series=="string"&&s.series&&!t.includes(s.series)&&t.push(s.series);return t};var Uy={connected:{label:"Connected",variant:"success"},none:{label:"Not connected",variant:"default"},expired:{label:"Expired",variant:"warning"}},kh=k({tag:"social-accounts-view",style:!0,mixins:[ls],props:{uri:"",profiles:d.array({defaultValue:[],sync:"social"}),posts:d.array({defaultValue:[],sync:"social"}),instagramSyncedAt:d.object({defaultValue:{},sync:"social"})},async connected(){if((await Z()).ready)return _.refresh()},_connection(e){if(e.platform!=="instagram"||!_.available())return null;let t=_.connection(e);return Uy[t]??{label:t,variant:"warning"}},_columns(){let e=xh(this.posts);return[{name:"Account",sortValue:t=>t.handle,render:(t,s)=>l`
          <span class="sav-account">
            <span class="sav-avatar" style=${s.avatar?`background-image:url(${s.avatar})`:""}>
              ${s.avatar?"":l`<lc-icon name=${G(s.platform).icon} size="16"></lc-icon>`}
            </span>
            <span class="sav-names">
              <strong>@${s.handle}</strong>
              ${s.displayName?l`<span>${s.displayName}</span>`:""}
            </span>
          </span>`},{name:"Platform",sortValue:t=>t.platform,render:(t,s)=>G(s.platform).label},{name:"Instagram",sortValue:t=>this._connection(t)?.label??"",render:(t,s)=>{let n=this._connection(s);return n?l`<lc-badge size="sm" soft variant=${n.variant}>${n.label}</lc-badge>`:""}},{name:"Messages",sortValue:t=>_.available()&&_.messagesAvailable(t)?1:0,render:(t,s)=>this._connection(s)?.label==="Connected"?_.messagesAvailable(s)?"On":"Off":""},{name:"Synced",sortValue:t=>this.instagramSyncedAt[t.id]??"",render:(t,s)=>this.instagramSyncedAt[s.id]?$t(this.instagramSyncedAt[s.id]):""},{name:"Posts",align:"right",sortValue:t=>e[t.id]??0,render:(t,s)=>String(e[s.id]??0)}]},render(){return l`
      <div class="sav-page">
        <lc-data-table
          data-social-accounts
          .columns=${this._columns()}
          .rows=${this.profiles}
          .selectRow=${e=>M(`social://account/${e.id}`)}
          emptyMessage="No accounts yet."
        ></lc-data-table>
      </div>
    `}});var By={danger:"danger",warning:"warning",success:"success",info:"info"},_h=k({tag:"social-calendar-event",style:!0,props:{event:d.object({attribute:!1,defaultValue:null}),profile:d.object({attribute:!1,defaultValue:null}),thumb:"",compact:!1},_dragStart(e){let t=this.event;t&&(e.stopPropagation(),e.dataTransfer?.setData("text/plain",t.id),e.dataTransfer&&(e.dataTransfer.effectAllowed="move"))},_renderAccount(){let e=this.profile;if(!e)return"";let t=`@${String(e.handle||e.displayName||"").replace(/^@+/,"")}`;return l`<span class="social-cal-account"><span class="social-cal-dot" style="background:${_t(e.id)}"></span>${t}</span>`},render(){let e=this.event;if(!e)return"";if(e.kind==="slot")return l`
        <div class="social-cal-slot" data-slot=${e.date} data-time=${e.time}>
          <lc-icon name="plus" size="14"></lc-icon>
          <span>Open slot, ${e.reason}</span>
        </div>
      `;let t=e.color||(this.profile?_t(this.profile.id):"var(--color-surface-darker, var(--border-color))"),s=e.kind==="entry"?e.icon||"calendar":e.kind==="edition"?"repeat":"",n=e.kind==="post"&&e.status!=="posted",r=n?i=>this._dragStart(i):null;return this.compact?l`
        <div class="social-cal-chip" data-event=${e.id} data-kind=${e.kind} style="--social-cal-edge:${t}"
          draggable=${n?"true":"false"} @dragstart=${r}>
          ${s?l`<lc-icon name=${s} size="10"></lc-icon>`:""}
          <span class="social-cal-chip-time">${e.time}</span>
          <span class="social-cal-chip-title">${e.title}</span>
        </div>
      `:l`
      <div class="social-cal-event" data-event=${e.id} data-kind=${e.kind} style="--social-cal-edge:${t}"
        draggable=${n?"true":"false"} @dragstart=${r}>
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
        <lc-badge soft dot size="sm" variant=${By[e.tone]||"default"} data-note>${e.note}</lc-badge>
      </div>
    `}});var Sh=Se(0),GD=Se(0),Ah=(e,t)=>()=>{};var Eh=[{value:"day",label:"Day"},{value:"week",label:"Week"},{value:"month",label:"Month"}],jo=Eh.map(e=>e.value),Th="Social",qy=new Set(["series","planning","insights","studio","library"]),Zs=e=>qy.has(e)||Vt.value.includes(e),Wy=e=>new URLSearchParams(String(e||"").split("?")[1]||""),Ih=e=>/^\d{4}-\d{2}-\d{2}$/.test(e),Dh=(e,t)=>{let[s,n]=e.split("-").map(Number);return new Date(Date.UTC(s,n-1+t,1)).toISOString().slice(0,10)},Er=(e,t)=>new Intl.DateTimeFormat("en",{...t,timeZone:"UTC"}).format(new Date(`${e}T00:00:00Z`)),Hy=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Ky=["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"],Yy=e=>Ky[e]??String(e),Ch=k({tag:"social-calendar-view",style:!0,props:{uri:"",posts:d.array({defaultValue:[],sync:"social"}),profiles:d.array({defaultValue:[],sync:"social"}),scope:d.string({defaultValue:"all",sync:"social"}),mode:d.string({defaultValue:"week",enum:jo}),anchor:"",positioning:d.object({attribute:!1,defaultValue:null}),thumbs:d.object({attribute:!1,defaultValue:{}}),space:"all",sourced:d.array({attribute:!1,defaultValue:[]}),_sourcedKey:d.string({reactive:!1,defaultValue:""}),_thumbing:d.object({reactive:!1,defaultValue:null})},async connected(){if(!(await Z()).ready)return;this._thumbing=new Set,await _.refresh(),this._applyUri();let e=()=>this.$requestUpdate();return this.$own(Ah(Sh,()=>this._loadPositioning())),Zs("series")&&this.$own(q.$state.subscribe("series",e)),Zs("planning")&&this.$own(H.$state.subscribe("ideas",e)),this.$own(re(wl,()=>(this._sourcedKey="",this._loadSourced()))),this._loadThumbs(),this._loadPositioning().then(()=>this._loadSourced())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUri()},updated({changedProps:e}){if(e.has("anchor")||e.has("mode"))return Promise.all([this._loadThumbs(),this._loadSourced()]);if(e.has("posts"))return this._loadThumbs()},_sources(){return[]},_spaces(){return[Th,...new Set(this._sources().map(e=>e.space))]},async _loadSourced(){let e=this._sources(),{from:t,to:s}=this._range(),n=`${e.map(o=>o.id).join(",")}|${t}|${s}`;if(n===this._sourcedKey)return;this._sourcedKey=n;let r=this._tz(),i=await Promise.all(e.map(async o=>{let a=await o.entries(t,s).catch(()=>[]),c=new Map(o.kinds.map(u=>[u.id,u]));return a.map(u=>cu(u,{source:o.id,space:o.space,kind:c.get(u.kind),tz:r}))}));n===this._sourcedKey&&(this.sourced=i.flat())},_inSpace(e){return this.space==="all"?!0:e.kind==="entry"?e.space===this.space:this.space===Th},_applyUri(){let e=Wy(this.uri),t=e.get("view")||"",s=e.get("date")||"";jo.includes(t)&&(this.mode=t),Ih(s)&&(this.anchor=s)},async _loadPositioning(){this.positioning=null},_tz(){return this.positioning?.timezone||fe()},_today(){return rt(Date.now(),this._tz())},_day(){return Ih(this.anchor)?this.anchor:this._today()},_inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},_scopedPosts(){return this.posts.filter(e=>this._inScope(e))},_profile(e){return this.profiles.find(t=>t.id===e)??null},_range(){let e=this._tz(),t=this._day();if(this.mode==="month"){let n=`${t.slice(0,7)}-01`;return{from:Bs(xt(n,-7),"00:00",e),to:Bs(xt(Dh(n,1),14),"00:00",e)}}let s=ye(t,e);return{from:s.from,to:s.to}},_forecast(e,t){return Zs("series")?q.forecast(e,t,{scope:this.scope}):[]},_events(){let e=this._tz(),t=this._scopedPosts().map(o=>au(o,e)).filter(o=>!!o),s=new Set(t.map(o=>o.postId)),{from:n,to:r}=this._range(),i=this._forecast(n,r).filter(o=>!o.postId||!s.has(o.postId)).map(o=>lu(o,e,q.uri(o.seriesId)));return[...t,...i].sort((o,a)=>o.date===a.date?o.time.localeCompare(a.time):o.date.localeCompare(a.date))},_stats(){let e=this._tz(),t=ye(this._day(),e);return cr({posts:this._scopedPosts(),editions:this._forecast(t.from,t.to),cadence:this.positioning?.cadence??null,now:Date.now(),tz:e,day:this._day()})},_slots(e,t){return this.mode==="month"?[]:du({days:ye(this._day(),this._tz()).days,events:e,cadence:this.positioning?.cadence??null,openSlots:t.openSlots,bestHours:t.bestHours,today:this._today()})},async _loadThumbs(){let e=this._scopedPosts().filter(r=>!this._thumbing.has(r.id)&&(r.coverUri||r.carouselSlug)&&!r.remoteMedia?.thumbnailUrl);if(!e.length)return;for(let r of e)this._thumbing.add(r.id);let t=e.map(r=>r.coverUri).filter(r=>!!r&&!/\.(mp4|webm|mov|mkv)$/i.test(r)),s=t.length?await pt(t).catch(()=>({})):{},n={};for(let r of e){let i=r.coverUri?s[r.coverUri]:null;if(i)n[r.id]=i;else if(r.carouselSlug&&Zs("studio")){let o=await z.projectCover({slug:r.carouselSlug,name:r.title}).catch(()=>null);o&&(n[r.id]=o)}}Object.keys(n).length&&(this.thumbs={...this.thumbs,...n})},_thumbOf(e){return e.kind==="entry"?e.thumb||"":e.kind!=="post"||!e.postId?"":this.thumbs[e.postId]||(e.thumb&&/^https?:/.test(e.thumb)?e.thumb:"")},async _dropOnDay(e,t){if(!t?.startsWith("post:"))return;let s=this.posts.find(o=>o.id===t.slice(5));if(!s||s.status==="posted")return;let n=this._tz(),r=s.scheduledAt&&et(s.scheduledAt,n).time||"12:00",i=Ue(e,r,n);!i||i===s.scheduledAt||await _.savePost({...s,scheduledAt:i})},async _newPost(e,t){let s=e?Ue(e,t||"12:00",this._tz()):null,n=_.newPost({title:"New post",scheduledAt:s,profileIds:this.scope==="all"?[]:[this.scope]}),r=await _.savePost(n);await M(`social://post/${r.id}`)},_open(e){if(e.kind==="slot")return this._newPost(e.date,e.time);if(e.uri)return M(e.uri)},_step(e){let t=this._day();this.anchor=this.mode==="month"?Dh(t,e):xt(t,e*(this.mode==="day"?1:7))},_setMode(e){jo.includes(e)&&(this.mode=e)},_renderEvent(e,t=!1){let s=e.kind!=="slot"&&e.accountId?this._profile(e.accountId):null,n=e.kind==="slot"?"":this._thumbOf(e);return l`<social-calendar-event .event=${e} .profile=${s} thumb=${n} ?compact=${t}></social-calendar-event>`},_renderTopStrip(){let e=this._day(),t=this.mode==="day"?Er(e,{weekday:"long",month:"long",day:"numeric",year:"numeric"}):Er(e,{month:"long",year:"numeric"});return l`
      <div class="social-cal-strip">
        <div class="social-cal-switch">
          <lc-button size="sm" ghost iconOnly icon="chevron-left" tooltip="Previous" data-nav="prev" @click=${()=>this._step(-1)}></lc-button>
          <button class="social-cal-label" type="button" title="Back to today" data-month-label @click=${()=>{this.anchor=""}}>${t}</button>
          <lc-button size="sm" ghost iconOnly icon="chevron-right" tooltip="Next" data-nav="next" @click=${()=>this._step(1)}></lc-button>
        </div>
        <lc-segmented size="sm" .options=${Eh} value=${this.mode}
          @change=${s=>this._setMode(s.detail.value)}></lc-segmented>
        <lc-button size="sm" primary icon="plus" data-new-post @click=${()=>this._newPost()}>New post</lc-button>
      </div>
    `},_renderWeekCard(e){let t=ye(this._day(),this._tz()),n=t.days.some(i=>i.isToday)?"This week":`Week of ${Er(t.start,{month:"short",day:"numeric"})}`,r=[{id:"posted",label:"Posted",value:String(e.posted)},{id:"scheduled",label:"Scheduled",value:String(e.scheduled)},{id:"editions",label:"Series editions",value:String(e.editions)},{id:"open",label:"Open slots",value:e.target?String(e.openSlots):"No target"},{id:"best",label:"Best hours",value:e.bestHours?.label||"Not measured yet"},{id:"streak",label:"Streak",value:Hy(e.streak,"week")}];return l`
      <lc-card class="social-cal-week-card" icon="calendar-check" heading=${n} data-week-card>
        <dl class="social-cal-stats">
          ${r.map(i=>l`
            <div class="social-cal-stat" data-stat=${i.id}>
              <dt>${i.label}</dt>
              <dd data-value>${i.value}</dd>
            </div>
          `)}
        </dl>
      </lc-card>
    `},_renderNotice(e,t){let s=t[0],n=Zs("planning")?H.ideasReady().length:0;if(!s&&!n)return"";let r=s&&e.bestHours&&Number(s.time.slice(0,2))>=e.bestHours.start&&Number(s.time.slice(0,2))<e.bestHours.end,i=[s?`${Er(s.date,{weekday:"long"})} ${s.time} is open${r?" and it is your best hour.":"."}`:"",n?`${Yy(n)} ${n===1?"idea is":"ideas are"} scripted.`:""].filter(Boolean);return l`
      <lc-alert variant="tip" data-notice>
        <span>${i.join(" ")}</span>
        <div class="social-cal-notice-actions">
          ${s?l`<lc-button size="xs" @click=${()=>this._newPost(s.date,s.time)}>Plan a post</lc-button>`:""}
          ${n?l`<lc-button size="xs" ghost @click=${()=>M("planning://ideas")}>Open ideas</lc-button>`:""}
        </div>
      </lc-alert>
    `},_renderMini(){let e=this._day(),[t,s]=e.split("-").map(Number);return l`
      <lc-card class="social-cal-mini-card" padding="sm">
        <lc-calendar class="social-cal-mini" view-mode="month"
          .showViewToggle=${!1} .showNavigation=${!1} .showTodayButton=${!1} .dayPanel=${!1}
          .currentMonth=${s-1} .currentYear=${t} .selectedDate=${e}
          @day-click=${n=>{this.anchor=n.detail.date}}></lc-calendar>
      </lc-card>
    `},_renderDay(e){let t=this._day(),s=e.filter(n=>n.date===t);return l`
      <lc-card class="social-cal-day" padding="sm" data-day=${t}>
        ${s.length?s.map(n=>l`<div class="social-cal-day-row" @click=${()=>this._open(n)}>${this._renderEvent(n)}</div>`):l`<lc-empty-state size="sm" icon="calendar" description="Nothing on this day."></lc-empty-state>`}
      </lc-card>
    `},_renderCalendar(e){let t=this._day(),[s,n]=t.split("-").map(Number),r=this.mode==="month";return l`
      <lc-calendar class=${r?"social-cal-month":"social-cal-week"} view-mode=${r?"month":"week"}
        .showViewToggle=${!1} .showNavigation=${!1} .showTodayButton=${!1} .dayPanel=${!1}
        .currentMonth=${n-1} .currentYear=${s} .selectedDate=${t}
        .events=${e}
        .renderEvent=${i=>this._renderEvent(i,r)}
        .onDayDrop=${(i,o)=>this._dropOnDay(i,o)}
        @day-click=${i=>{this.anchor=i.detail.date}}
        @event-click=${i=>this._open(i.detail.event)}></lc-calendar>
    `},_renderSpaces(){let e=this._spaces();if(e.length<2)return"";let t=[{value:"all",label:e.length===2?"Both":"All"},...e.map(n=>({value:n,label:n}))],s=this._sources().flatMap(n=>n.kinds.map(r=>({...r,space:n.space})));return l`
      <div class="social-cal-spaces">
        <lc-segmented size="sm" data-cal-spaces .options=${t} value=${this.space}
          @change=${n=>{this.space=n.detail.value}}></lc-segmented>
        <span class="social-cal-legend" data-cal-legend>
          ${s.map(n=>l`<span class="social-cal-legend-item" data-kind=${n.id}><span class="social-cal-dot" style="background:${n.color}"></span>${n.label}<span class="social-cal-legend-space">${n.space}</span></span>`)}
        </span>
      </div>
    `},render(){let e=this._events(),t=this._stats(),s=this._slots(e,t),n=[...e,...this.sourced,...s].filter(r=>this._inSpace(r)).sort((r,i)=>r.date===i.date?r.time.localeCompare(i.time):r.date.localeCompare(i.date));return l`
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
            ${this.mode==="day"?this._renderDay(n):this._renderCalendar(n)}
            ${this.mode==="month"?l`<p class="social-cal-hint">Drag a post to another day to move it.</p>`:""}
          </main>
        </div>
      </div>
    `}});var Cr=(e,t,{loading:s,empty:n,error:r,ensure:i=!0}={})=>()=>{i&&Promise.resolve(e.ensure()).catch(()=>{});let o=e.value.value;if(o!=null)return n&&Array.isArray(o)&&o.length===0?n():t(o);let a=e.error.value;return a?r?r(a):l`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${P("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,s?s():l`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var Mh=e=>e instanceof Error?e.message:String(e),Oh=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),Fo=e=>e.username||e.from?.username||"",Vo=e=>`new:${e}`,Ph=k({tag:"social-post-comments-panel",props:{post:d.object({attribute:!1,defaultValue:null}),profiles:d.array({attribute:!1,defaultValue:[]}),_active:"",_commentsEnabled:d.object({defaultValue:{}}),_reply:d.object({defaultValue:{open:"",drafts:{}}}),_busy:"",_checked:d.object({reactive:!1,defaultValue:()=>new Set})},updated(){let e=this.post,t=this._activeTarget();if(!e||!t)return;let s=`${e.id}:${t.mediaId}`;if(!this._checked.has(s))return this._checked.add(s),_.checkComments(e.id,t.profileId).catch(()=>[])},_targets(){let e=this.post;if(!e||!_.available())return[];let t=[];for(let[s,n]of Object.entries(e.publications)){let r=this.profiles.find(i=>i.id===s);n.mediaId&&r&&t.push({profileId:s,mediaId:n.mediaId,profile:r})}return t},_activeTarget(){let e=this._targets();return e.find(t=>t.profileId===this._active)||e[0]||null},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return N.message(Mh(s),{kind:"error"}),null}finally{this._busy=""}},_setDraft(e,t){this._reply={...this._reply,drafts:{...this._reply.drafts,[e]:t}}},_clearDraft(e){let t=Object.fromEntries(Object.entries(this._reply.drafts).filter(([s])=>s!==e));this._reply={open:this._reply.open===e?"":this._reply.open,drafts:t}},_toggleReply(e){this._reply={...this._reply,open:this._reply.open===e?"":e}},async _setEnabled(e,t){let s=this.post;if(!s)return;let n=this._commentsEnabled[e.mediaId]??!0;this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:t},await this._run(`toggle:${e.mediaId}`,()=>_.setCommentsEnabled(s.id,e.profileId,t))||(this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:n})},async _refresh(e){let t=this.post;t&&await this._run(`refresh:${e.mediaId}`,()=>_.checkComments(t.id,e.profileId))},async _comment(e){let t=this.post,s=Vo(e.mediaId),n=(this._reply.drafts[s]||"").trim();if(!t||!n)return;await this._run(`comment:${e.mediaId}`,()=>_.createComment(t.id,e.profileId,n))&&this._clearDraft(s)},async _sendReply(e,t){let s=this.post,n=(this._reply.drafts[t.id]||"").trim();if(!s||!n)return;await this._run(`reply:${t.id}`,()=>_.replyComment(s.id,e.profileId,t.id,n))&&this._clearDraft(t.id)},async _hide(e,t){let s=this.post;s&&await this._run(`hide:${t.id}`,()=>_.hideComment(s.id,e.profileId,t.id,!t.hidden))},async _delete(e,t){let s=this.post;if(!s)return;let n=Fo(t),r=n?`Delete the comment from @${n}? This cannot be undone.`:"Delete this comment? This cannot be undone.";await N.confirm(r,{confirmLabel:"Delete"})&&await this._run(`delete:${t.id}`,()=>_.deleteComment(s.id,e.profileId,t.id))},_renderCommentActions(e,t,s){let n=!!this._busy;return l`
      ${s?l`<lc-button size="xs" variant="ghost" @click=${()=>this._toggleReply(t.id)}>Reply</lc-button>`:""}
      <lc-button size="xs" variant="ghost" ?disabled=${n} @click=${()=>this._hide(e,t)}>${t.hidden?"Unhide":"Hide"}</lc-button>
      <lc-button size="xs" variant="ghost" ?disabled=${n} @click=${()=>this._delete(e,t)}>Delete</lc-button>
    `},_renderComment(e,t,s){let n=Fo(t);return l`
      <lc-comment
        author=${n||"Instagram user"}
        at=${t.timestamp||""}
        body=${t.text||""}
        href=${n?`https://www.instagram.com/${n}`:""}
        ?concealed=${!!t.hidden}
        .actions=${()=>this._renderCommentActions(e,t,s)}
      ></lc-comment>
    `},_renderReplyComposer(e,t){let s=this._reply.drafts[t.id]||"",n=Fo(t);return l`
      <div class="flex flex-col gap-1.5 pl-10">
        <lc-textarea rows="2" fullWidth placeholder=${n?`Reply to @${n}`:"Reply"}
          .value=${s}
          @input=${r=>this._setDraft(t.id,r.detail.value)}></lc-textarea>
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
        ${s.length?l`<div class="flex flex-col gap-2 pl-10">${s.map(n=>this._renderComment(e,n,!1))}</div>`:""}
      </div>
    `},_renderPanel(e){let t=this.post,s=_.comments(t.id,e.profileId),n=this._commentsEnabled[e.mediaId]??!0,r=!!this._busy,i=this._reply.drafts[Vo(e.mediaId)]||"",o=l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <lc-switch size="sm" label="Comments enabled" ?checked=${n} ?disabled=${!s||r}
          @change=${a=>this._setEnabled(e,a.detail.checked)}></lc-switch>
        <lc-button size="sm" variant="ghost" ?disabled=${!s||r} @click=${()=>this._refresh(e)}>
          <lc-icon name="refresh-cw" size="13"></lc-icon> Refresh
        </lc-button>
      </div>
    `;return s?l`
      ${o}
      ${Cr(s,a=>l`<div class="flex flex-col gap-3">${a.map(c=>this._renderThread(e,c))}</div>`,{empty:()=>l`<lc-empty-state size="sm" icon="message-circle" description="No comments yet."></lc-empty-state>`,loading:()=>l`<div class="flex justify-center py-4"><lc-spinner size="sm"></lc-spinner></div>`,error:a=>l`<lc-alert variant="error">${Mh(a)}</lc-alert>`})}
      <div class="flex flex-col gap-1.5">
        <lc-textarea rows="2" fullWidth placeholder="Add a comment"
          .value=${i}
          @input=${a=>this._setDraft(Vo(e.mediaId),a.detail.value)}></lc-textarea>
        <lc-button size="sm" variant="primary" class="self-end" ?disabled=${!i.trim()||r}
          @click=${()=>this._comment(e)}>Comment</lc-button>
      </div>
    `:l`
        ${o}
        <span class="text-[11px] text-muted">Connect @${Oh(e.profile)} to read the comments.</span>
      `},render(){let e=this._targets(),t=this._activeTarget();if(!t)return"";let s=e.indexOf(t);return l`
      <div class="flex flex-col gap-3">
        ${e.length>1?l`
            <lc-tabs variant="underline" .activeTab=${s}
              @tab-change=${n=>{this._active=e[n.detail]?.profileId||""}}>
              ${e.map(n=>l`<button slot="tab">@${Oh(n.profile)}</button>`)}
              <div slot="panel" class="flex flex-col gap-3 pt-3">${this._renderPanel(t)}</div>
            </lc-tabs>
          `:l`<div class="flex flex-col gap-3">${this._renderPanel(t)}</div>`}
      </div>
    `}});var Lh=/\.(mp4|mov|webm)$/i,Gy={expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},Qy={connected:"Instagram, connected",expired:"Instagram, the connection expired",revoked:"Instagram, access removed",none:"Instagram, not connected"},Jy={feed:"Reel, shared to feed",reel:"Reel only",story:"Story"},Zy=e=>e instanceof Error?e.message:String(e),Xy=e=>e?.platform==="instagram",ev=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),Rh=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:fe()})}catch{return t.toLocaleString()}},tv=e=>e.format==="carousel"||e.assets.length>1?["feed"]:e.assets.length&&!Lh.test(e.assets[0])?["feed","story"]:["feed","reel","story"],Nh=k({tag:"social-post-publish-panel",mixins:[ls],props:{post:d.object({attribute:!1,defaultValue:null}),profiles:d.array({attribute:!1,defaultValue:[]}),publishing:d.object({defaultValue:{},sync:"social"}),_pending:"",_errors:d.object({defaultValue:{}})},events:{"placement-change":d.object({placement:d.string()})},_setPlacement(e){!this.post||e===this.post.placement||this.$emit("placement-change",{placement:e})},async _publish(e){let t=this.post;if(!t||this._pending)return;let s=`${t.id}:${e}`;this._errors=Object.fromEntries(Object.entries(this._errors).filter(([n])=>n!==s)),this._pending=e;try{await _.publishPost(t.id,{profileIds:[e]})}catch(n){this._errors={...this._errors,[s]:Zy(n)}}finally{this._pending=""}},_status(e,t,{running:s,error:n}){let r=e.publications[t.id];return s?{label:"Publishing",variant:"info"}:r?.mediaId?{label:"Published",variant:"success"}:n?{label:"Failed",variant:"danger"}:r?.jobId?{label:"Queued",variant:"warning"}:Gy[_.connection(t)]||{label:"Not published",variant:"default"}},_renderPlacement(e){let t=tv(e),s=Lh.test(e.assets[0]||"")&&e.assets.length===1,n=Ll.filter(r=>t.includes(r.id)).map(r=>({value:r.id,label:s&&Jy[r.id]||r.label}));return l`
      <div class="flex flex-col gap-1.5">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Placement</span>
        <lc-segmented size="sm" block data-placement .value=${e.placement} .options=${n}
          @change=${r=>this._setPlacement(r.detail.value)}></lc-segmented>
      </div>
    `},_renderPublished(e){return l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] text-muted">${e.publishedAt?`Published ${Rh(e.publishedAt)}`:"Published"}</span>
        ${e.permalink?l`<lc-link class="text-[11px]" href=${e.permalink} external label="View on Instagram"></lc-link>`:""}
      </div>
    `},_renderActions(e,t,s,n){let r=_.blockers(e,t.id),i=!!this._pending||!!this.publishing[e.id],o=_.connection(t)==="connected";return l`
      <div class="flex items-center gap-2 flex-wrap">
        ${n?l`<lc-badge soft size="xs" data-quota variant=${n.used>=n.total?"danger":"success"}>${n.used} of ${n.total} today</lc-badge>`:""}
        <span class="flex-1"></span>
        ${o?l`<lc-button size="xs" ghost title=${r[0]||""} ?disabled=${r.length>0||i}
              @click=${()=>this._publish(t.id)}>
              <lc-icon name=${s?"rotate-ccw":"send"} size="12"></lc-icon> ${s?"Retry":"Publish to this account"}
            </lc-button>`:l`<lc-button size="xs" ghost @click=${()=>M(`social://account/${t.id}`)}>Open account</lc-button>`}
      </div>
    `},_renderQuotaActions(e,t,s){let n=_.connection(t)==="connected"?_.accountFor(t):null;if(!n)return this._renderActions(e,t,s,null);let r=()=>this._renderActions(e,t,s,null);return Cr(_.quota(n.id),i=>this._renderActions(e,t,s,i),{loading:r,error:r})},_renderTarget(e,t){let s=e.publications[t.id]||{},n=this.publishing[e.id],r=n?.profileId===t.id?n:this._pending===t.id?{profileId:t.id,stage:"hosting"}:null,i=s.error||this._errors[`${e.id}:${t.id}`]||"",o=this._status(e,t,{running:r,error:i});return l`
      <div class="flex flex-col gap-2" data-profile=${t.id}>
        <div class="flex items-center gap-2 min-w-0">
          <lc-avatar size="sm" name=${t.displayName||t.handle} src=${t.avatar||""}></lc-avatar>
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-xs font-medium text-default truncate">@${ev(t)}</span>
            <span class="text-[11px] text-muted truncate">${Qy[_.connection(t)]||""}</span>
          </div>
          <lc-badge soft dot size="xs" variant=${o.variant}>${o.label}</lc-badge>
        </div>
        ${s.mediaId&&!r?this._renderPublished(s):l`
            ${i&&!r?l`<lc-alert variant="error">${i}</lc-alert>`:""}
            ${s.jobId?l`<span class="text-[11px] text-muted">Queued for ${Rh(s.dueAt)}</span>`:""}
            ${r?"":this._renderQuotaActions(e,t,i)}
          `}
      </div>
    `},render(){let e=this.post;if(!e)return"";let t=e.profileIds.map(n=>this.profiles.find(r=>r.id===n)).filter(Xy);if(!t.length)return"";let s=t.some(n=>!e.publications[n.id]?.mediaId);return l`
      <div class="flex flex-col gap-3">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Account</span>
        ${t.map(n=>this._renderTarget(e,n))}
        ${_.available()?"":l`<span class="text-[11px] text-muted">Publishing needs the host\u2019s Instagram provider; none is connected yet.</span>`}
        ${s?this._renderPlacement(e):""}
      </div>
    `}});var sv=(e,t)=>_.fetchPostStats(e,t),nv=e=>_.importerAvailable(e),rv=new Set(["series","planning","insights","studio","library"]),kt=e=>rv.has(e),iv=He.map(e=>({value:e.id,label:e.label})),Xs=/\.(mp4|webm|mov|mkv)$/i,ov=/\.(png|jpe?g|webp|gif|avif)$/i,av=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,lv=/^(The caption|Add an image or a video)/,cv=[["9:16",9/16],["4:5",4/5],["1:1",1],["16:9",16/9],["3:4",3/4],["4:3",4/3],["1.91:1",1.91]],dv=[{id:"hosting",label:"Hosted"},{id:"container",label:"Container created"},{id:"processing",label:"Instagram is processing the media"},{id:"publishing",label:"Published"}],uv=(e,t)=>{let s=e/t,n=cv.find(([,r])=>Math.abs(r-s)/r<.02);return n?n[0]:`${e}x${t}`},zh=e=>(String(e||"").match(av)||[]).length,Mr=e=>e.toLocaleString("en-US"),pv=e=>et(e||"",fe()),hv=(e,t)=>e?Ue(e,t||"",fe()):null,Uo=e=>e!==void 0,mv=(e,t)=>{if(!t)return e;let s=n=>Object.entries(t.publications).some(([r,i])=>i[n]&&i[n]!==e.publications[r]?.[n]);return{...e,publications:t.publications,remoteMedia:t.remoteMedia,...s("mediaId")||s("error")?{status:t.status,postedAt:t.postedAt,postedUrls:{...e.postedUrls,...t.postedUrls}}:{}}},jh=e=>new URLSearchParams(String(e||"").split("?")[1]||"").get("tab")||"",fv=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:fe()})}catch{return t.toLocaleString()}},Fh=k({tag:"social-post-editor-view",props:{_saveTimer:d.object({reactive:!1,defaultValue:null}),_inflightSave:d.object({reactive:!1,defaultValue:null}),_focusTab:d.string({reactive:!1,defaultValue:""}),_reloadSeq:d.number({reactive:!1,defaultValue:0}),uri:"",id:"",postId:"",post:d.object(),profiles:d.array({defaultValue:[],sync:"social"}),pickerOpen:!1,saving:!1,savedAt:0,error:"",slideIndex:0,dragFrom:-1,downloading:!1,experiments:d.array({defaultValue:[],sync:"social"}),posts:d.array({defaultValue:[],sync:"social"}),metricsDraft:d.object({defaultValue:{}}),fetchingStats:!1,statsError:"",canFetchStats:!1,assetUrls:d.object({defaultValue:{}}),settings:d.object({defaultValue:{}}),activeProfile:d.object(),tagDraft:"",seoDraft:"",activeChannel:"base",publishing:d.object({defaultValue:{},sync:"social"}),_pickMode:"add",_mediaFacts:d.object({defaultValue:null}),_releaseEdits:d.object({reactive:!1,defaultValue:null}),_connecting:d.object({reactive:!1,defaultValue:!0})},_assetUrl(e){return this.assetUrls[e]||""},async _refreshAssetUrls(){let e=this.post,t=[...e?.assets||[],...e?.coverUri?[e.coverUri]:[]];if(!t.length){this.assetUrls={};return}this.assetUrls=await pt(t),await this._probeMedia()},async _probeMedia(){let e=this.post?.assets[0]||"";if(!e){this._mediaFacts=null;return}if(this._mediaFacts?.uri===e)return;let t=await qt(e),s=t?await Ua(t,Xs.test(e)?"video":"image"):{};this.post?.assets[0]===e&&(this._mediaFacts={uri:e,...s})},_holdEdits(){this._releaseEdits?.(),this._releaseEdits=this.postId?_.holdPostEdits(this.postId,()=>this._flushSave()):null},async connected(){if(this._connecting=!0,!(await Z()).ready)return;await _.refresh();let e=this._postUri();this.postId=this._idFromUri(e),this._focusTab=jh(e),await this._load(),this._connecting=!1,nv("yt-dlp").then(t=>{this.canFetchStats=t}).catch(()=>{}),this.$own([pe.on(()=>this._reload())]),this.$own(re(be,()=>this._reload()))},_postUri(){return this.uri?this.uri:this.id?`social://post/${this.id}`:""},disconnected(){this._saveTimer&&clearTimeout(this._saveTimer),this._releaseEdits?.(),this._releaseEdits=null},willUpdate({changedProps:e}){if(e.has("uri")||e.has("id")){let t=this._postUri();this._focusTab=jh(t);let s=this._idFromUri(t);s!==this.postId&&(this.postId=s,this._connecting||_.refresh().then(()=>this._load()).catch(()=>this._load()))}},updated(){if(this._focusTab!=="comments")return;let e=this.querySelector("[data-section=comments]");e&&(this._focusTab="",e.scrollIntoView({block:"start",behavior:"smooth"}))},_idFromUri(e){let t=String(e||"").match(/social:\/\/post\/([^?]+)/);return t?decodeURIComponent(t[1]):""},async _load(){if(this.error="",this.activeChannel="base",await Dn(),this.settings=await mn(),this.activeProfile=await Cn()||null,!this.postId||this.postId==="new"){let t=bt({title:"New post"});await mt(t),this.postId=t.id,this._holdEdits(),M(`social://post/${t.id}`),this.post=await Te(t.id),this._refreshAssetUrls();return}this._holdEdits();let e=await Te(this.postId);if(!e){this.error=`Post ${this.postId} not found.`;return}this.post=e,this._refreshAssetUrls()},async _reload(){if(!this.postId)return;let e=++this._reloadSeq,t=await Te(this.postId);e===this._reloadSeq&&(t&&(this.post=t),this._refreshAssetUrls())},_patch(e){this.post={...this.post||{},...e},this._scheduleSave()},_scheduleSave(){this._saveTimer&&clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>{this._saveTimer=null,this._save()},600)},async _save(){let e=this.post;if(!e?.id)return;this.saving=!0;let t=Te(e.id).then(s=>mt(mv(e,s)));this._inflightSave=t;try{await t,this.savedAt=Date.now()}catch(s){this.error=s?.message||String(s)}this._inflightSave===t&&(this._inflightSave=null),this.saving=!1},async _flushSave(){if(this._saveTimer)return clearTimeout(this._saveTimer),this._saveTimer=null,this._save();this._inflightSave&&await this._inflightSave.catch(()=>null)},async _delete(){let e=this.post;e?.id&&await N.confirm(`Delete post "${e.title}"? This cannot be undone.`)&&(await _.deletePost(e.id),M("social://posts"))},async _saveHookToLibrary(){let e=this.post;if(e)try{await z.saveHookToLibrary(e)}catch(t){this.error=t?.message||String(t)}},_toggleProfile(e){let t=this.post,s=new Set(t?.profileIds||[]);s.has(e)?s.delete(e):s.add(e),this._patch({profileIds:[...s]})},_removeAsset(e){let t=this.post;this._patch({assets:(t?.assets||[]).filter(s=>s!==e)})},_openPicker(e){this._pickMode=e,this.pickerOpen=!0},_addAssetsFromPick(e){let t=this.post,s=Array.isArray(e?.uris)?e.uris:e?.uri?[e.uri]:[];if(this._pickMode==="cover"||this._pickMode==="replace"){s.length&&this._patch(this._pickMode==="cover"?{coverUri:s[0]}:{assets:s}),this.pickerOpen=!1,this._pickMode="add";return}let n=t?.assets||[],r=[...n];for(let i of s)i&&!r.includes(i)&&r.push(i);r.length!==n.length&&this._patch({assets:r}),this.pickerOpen=!1},_addAsset(e){let t=this.post;if(!e||(t?.assets||[]).includes(e)){this.pickerOpen=!1;return}this._patch({assets:[...t?.assets||[],e]}),this.pickerOpen=!1},_setStatus(e){let t=this.post;if(!t)return;let s=gt(t,e);this._patch({status:s.status,postedAt:s.postedAt,scheduledAt:e==="scheduled"?s.scheduledAt:null})},_setPlacement(e){if(!(!this.post||this.post.placement===e))return this._patch({placement:e}),this._flushSave()},_hasInstagramTarget(e){return e.profileIds.some(t=>this.profiles.find(s=>s.id===t)?.platform==="instagram")},_hasPublishedMedia(e){return _.available()&&Object.values(e.publications).some(t=>t.mediaId)},_handleOf(e){let t=this.profiles.find(s=>s.id===e);return String(t?.handle||t?.displayName||e).replace(/^@+/,"")},_remoteThumb(){let e=this.post;return e&&!e.assets.length&&e.remoteMedia?.thumbnailUrl||""},_setScheduledDateTime(e,t){this._patch({scheduledAt:hv(e,t)})},_setPostedUrl(e,t){let s=this.post;this._patch({postedUrls:{...s?.postedUrls||{},[e]:t}})},_captionLimits(){let e=this.post,t=this.profiles,s=(e?.profileIds||[]).map(n=>t.find(r=>r.id===n)).filter(Boolean).map(n=>G(n.platform).captionLimit).filter(n=>n>0);return s.length?Math.min(...s):null},_channels(){let e=this.post,t=this.profiles||[],s=(e?.profileIds||[]).map(i=>t.find(o=>o.id===i)).filter(Uo).map(i=>i.platform),n=new Set([...s,...Object.keys(e?.captions||{})]);return["base",...We.map(i=>i.id).filter(i=>n.has(i))]},_activeCaptionGet(){let e=this.post;return this.activeChannel==="base"?e?.body||"":e?.captions&&e.captions[this.activeChannel]||""},_activeCaptionSet(e){if(this.activeChannel==="base"){this._patch({body:e});return}let t={...this.post?.captions||{}};e?t[this.activeChannel]=e:delete t[this.activeChannel],this._patch({captions:t})},_setChannel(e){if(e&&e!=="base"){let t={...this.post?.captions||{}};t[e]==null&&(t[e]=this.post?.body||"",this._patch({captions:t}))}this.activeChannel=e},_limitForChannel(){if(this.activeChannel==="base")return this._captionLimits();let e=G(this.activeChannel).captionLimit;return e>0?e:null},_renderChannelTabs(){let e=this.post,t=this._channels(),s=r=>(r==="base"?e?.body||"":(e?.captions||{})[r]||"").length,n=We.filter(r=>r.captionLimit!==0&&r.id!=="custom"&&!t.includes(r.id));return l`
      <div class="flex items-center gap-1 flex-wrap">
        ${t.map(r=>{let i=this.activeChannel===r,o=r==="base"?{label:"Base",icon:"layers"}:G(r);return l`
            <button class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${i?"bg-primary text-inverse border-primary":"bg-surface-darker text-muted border-dim hover:text-default"}"
              @click=${()=>this._setChannel(r)}>
              <lc-icon name=${o.icon} size="12"></lc-icon>
              <span>${o.label}</span>
              <span class="opacity-60 tabular-nums">${s(r)}</span>
            </button>
          `})}
        ${n.length?l`
          <lc-select size="sm" placeholder="+ platform" .value=${""}
            .options=${n.map(r=>({label:r.label,value:r.id}))}
            @change=${r=>{r.detail.value&&this._setChannel(r.detail.value)}}></lc-select>
        `:""}
      </div>
    `},_renderHeader(){let e=this.post,t=It(e.status);return l`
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
    `},_instagramCaption(){let e=this.post;return String(e.captions.instagram||e.body||"")},async _useHook(){let e=this.post;if(!e)return;let t=String(e.hook||"").trim();if(!t&&kt("planning")&&(t=String((await H.bestHook())?.hook||"").trim()),!t){N.message("Write a hook under Strategy first.",{kind:"warning"});return}let s=this._activeCaptionGet(),[n="",...r]=s.split(`
`);n.trim()!==t&&this._activeCaptionSet(n.trim()?`${t}
${s}`:[t,...r].join(`
`))},_useDefaultHashtags(){let e=this.post,t=this.profiles.find(r=>e.profileIds.includes(r.id)&&r.defaultHashtags.length)||this.activeProfile,s=(t?.defaultHashtags||[]).map(r=>`#${String(r).replace(/^#+/,"")}`).filter(r=>!this._captionHas(r));if(!s.length){N.message(t?.defaultHashtags.length?"The default hashtags are already in.":"Set default hashtags on the account first.",{kind:"info"});return}let n=this._activeCaptionGet();this._activeCaptionSet(`${n.trimEnd()}${n.trim()?`

`:""}${s.join(" ")}`)},_renderCaption(){let e=this._limitForChannel()||G("instagram").captionLimit,t=G(this.activeChannel==="base"?"instagram":this.activeChannel).hashtagLimit||G("instagram").hashtagLimit,s=this._activeCaptionGet(),n=s.length,r=zh(s),i=this.activeChannel==="base",o=i?"":G(this.activeChannel).label;return l`
      <div class="flex flex-col gap-2">
        ${this._renderChannelTabs()}
        <lc-textarea
          rows="10"
          fullWidth
          resize="vertical"
          data-caption
          placeholder=${i?"Write your caption. Use #hashtags inline.":`Caption for ${o}; swap in this platform's handles and tags.`}
          .value=${s}
          @input=${a=>this._activeCaptionSet(a.detail.value)}></lc-textarea>
        <div class="flex items-center gap-3 flex-wrap">
          <span class="text-[11px] tabular-nums ${n>e?"text-danger":"text-muted"}" data-count="chars">${Mr(n)} of ${Mr(e)}</span>
          <span class="text-[11px] tabular-nums ${r>t?"text-danger":"text-muted"}" data-count="hashtags">${r} of ${t} hashtags</span>
          <span class="flex-1"></span>
          <lc-button size="xs" @click=${()=>this._useHook()}>Use the hook</lc-button>
          <lc-button size="xs" @click=${()=>this._useDefaultHashtags()}>Default hashtags</lc-button>
        </div>
        ${i?"":l`<span class="text-[10px] text-muted">Leave empty to fall back to the Base caption when posting to ${o}.</span>`}
        ${this._renderCaptionTools()}
      </div>
    `},_captionHas(e){let t=String(e||"").trim();if(!t)return!1;let s=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(^|\\s)${s}(?=\\s|$)`,"i").test(this._activeCaptionGet())},_toggleCaptionToken(e){let t=String(e||"").trim();if(!t)return;let s=this._activeCaptionGet(),n;if(this._captionHas(t)){let r=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=s.replace(new RegExp(`\\s*${r}(?=\\s|$)`,"i"),"")}else n=s.trimEnd()+(s.trim()?" ":"")+t;n=n.replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,`

`),this._activeCaptionSet(n)},async _addHashtag(){let e=String(this.tagDraft||"").trim().replace(/^#/,"");if(!e)return;let t=e.replace(/\s+/g,""),s=this.activeProfile;if(!s?.id)return;let n=Array.isArray(s.defaultHashtags)?s.defaultHashtags:[];if(!n.some(r=>r.replace(/^#/,"").toLowerCase()===t.toLowerCase())){let r={...s,defaultHashtags:[...n,t]};this.activeProfile=r,await ft(r)}this.tagDraft="",this._toggleCaptionToken(`#${t}`)},async _addSeoKeyword(){let e=String(this.seoDraft||"").trim();if(!e)return;let t=this.settings||{},s=Array.isArray(t.seoKeywords)?t.seoKeywords:[];s.some(n=>n.toLowerCase()===e.toLowerCase())||(this.settings={...t,seoKeywords:[...s,e]},await fn(this.settings)),this.seoDraft="",this._toggleCaptionToken(e)},_renderChip(e,t){let s=this._captionHas(e);return l`
      <button
        class="text-[11px] px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${s?"bg-accent text-accent-fg border-accent":"bg-surface-darker text-muted border-dim hover:text-default"}"
        @click=${()=>this._toggleCaptionToken(e)}>${t}</button>
    `},_renderCaptionTools(){let e=this.activeProfile,t=this.settings||{},s=(Array.isArray(e?.defaultHashtags)?e.defaultHashtags:[]).map(r=>`#${String(r).replace(/^#/,"")}`),n=Array.isArray(t.seoKeywords)?t.seoKeywords:[];return l`
      <div class="flex flex-col gap-2 mt-1 rounded-md border border-dim bg-surface-darker/40 p-2">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">Hashtags</span>
          <div class="flex flex-wrap items-center gap-1">
            ${s.length?s.map(r=>this._renderChip(r,r)):l`<span class="text-[11px] text-muted">No profile hashtags yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add tag"
              class="w-24"
              .value=${this.tagDraft||""}
              @input=${r=>{this.tagDraft=r.detail.value}}
              @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._addHashtag())}}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${()=>this._addHashtag()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">SEO keywords</span>
          <div class="flex flex-wrap items-center gap-1">
            ${n.length?n.map(r=>this._renderChip(r,r)):l`<span class="text-[11px] text-muted">No SEO keywords yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add keyword"
              class="w-32"
              .value=${this.seoDraft||""}
              @input=${r=>{this.seoDraft=r.detail.value}}
              @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._addSeoKeyword())}}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${()=>this._addSeoKeyword()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
      </div>
    `},_isCarousel(){let e=this.post;return e?.format==="carousel"||(e?.assets||[]).length>1},_moveAsset(e,t){let s=[...this.post.assets||[]];if(e<0||t<0||e>=s.length||t>=s.length||e===t)return;let[n]=s.splice(e,1);s.splice(t,0,n),this._patch({assets:s})},async _collectSlideFiles(){let t=this.post.assets||[],s=[],n=0;for(let r of t){n++;let i=await qt(r);if(!i)continue;let o=(r.split(".").pop()||"png").toLowerCase();s.push({name:`${String(n).padStart(2,"0")}.${o}`,blob:i})}return s},_slug(){return(this.post.title||"carousel").replace(/[^a-z0-9]+/gi,"-").toLowerCase()},_triggerDownload(e,t){let s=document.createElement("a");s.href=URL.createObjectURL(e),s.download=t,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3)},async _downloadEachSlide(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();for(let t of e)this._triggerDownload(t.blob,`${this._slug()}-${t.name}`),await new Promise(s=>setTimeout(s,250))}finally{this.downloading=!1}}},async _downloadZip(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();if(!e.length)return;this._triggerDownload(await Qa(e),`${this._slug()}.zip`)}finally{this.downloading=!1}}},_renderAssets(){let e=this.post,t=e.assets||[];return this._isCarousel()?this._renderCarousel(t):l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Assets (${t.length})</label>
        <div class="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2">
          ${this._remoteThumb()?l`
            <div class="relative rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
              <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${e.title||""} loading="lazy" />
            </div>
          `:""}
          ${t.map(s=>{let n=/\.(mp4|webm|mov|mkv)$/i.test(s);return l`
              <div class="relative group rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
                ${n?l`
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
          ${kt("library")?l`
            <button class="flex flex-col items-center justify-center gap-1 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="aspect-ratio:1/1;"
              @click=${()=>this._openPicker("add")}>
              <lc-icon name="plus" size="22"></lc-icon>
              <span class="text-[10px]">Add asset</span>
            </button>
          `:""}
        </div>
      </div>
    `},_renderCarousel(e){let t=this.post,s=Math.max(0,Math.min(this.slideIndex,e.length-1)),n=e[s],r=n&&/\.(mp4|webm|mov|mkv)$/i.test(n);return l`
      <div class="flex flex-col gap-2.5">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Carousel · ${e.length} slide${e.length===1?"":"s"}</label>
          <div class="flex items-center gap-1.5">
            ${t.carouselSlug?l`
              <lc-button size="xs" variant="ghost" @click=${()=>M(`studio://project/${t.carouselSlug}`)}>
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
          ${n&&!r?l`
            <div class="absolute inset-0" style="background-image:url(${this._assetUrl(n)});background-size:cover;background-position:center;"></div>
          `:!n&&this._remoteThumb()?l`
            <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${t.title||""} loading="lazy" />
          `:l`
            <div class="absolute inset-0 flex items-center justify-center text-muted">
              <lc-icon name=${r?"film":"image"} size="36" class="opacity-40"></lc-icon>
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
            ${e.map((i,o)=>l`
              <span class="w-1.5 h-1.5 rounded-full ${o===s?"bg-primary":"bg-surface-light"}"
                @click=${()=>this.slideIndex=o}></span>
            `)}
          </div>
        `:""}

        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          ${e.map((i,o)=>{let a=/\.(mp4|webm|mov|mkv)$/i.test(i);return l`
              <div class="relative group flex-shrink-0 rounded-md overflow-hidden border-2 ${o===s?"border-primary":"border-dim"} bg-surface-darker cursor-pointer"
                style="width:54px;height:67px;" draggable="true"
                @click=${()=>this.slideIndex=o}
                @dragstart=${()=>this.dragFrom=o}
                @dragover=${c=>c.preventDefault()}
                @drop=${c=>{c.preventDefault(),this._moveAsset(this.dragFrom,o),this.dragFrom=-1}}>
                ${a?l`<div class="absolute inset-0 flex items-center justify-center text-muted"><lc-icon name="film" size="18"></lc-icon></div>`:l`<div class="absolute inset-0" style="background-image:url(${this._assetUrl(i)});background-size:cover;background-position:center;"></div>`}
                <span class="absolute top-0.5 left-0.5 text-[8px] text-white bg-black/60 px-1 rounded">${o===0?"\u2605":o+1}</span>
                ${t.perSlideCaptions&&(t.slideCaptions||[])[o]?l`<span class="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-primary text-inverse flex items-center justify-center"><lc-icon name="pencil" size="8"></lc-icon></span>`:""}
                <button class="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100"
                  @click=${c=>{c.stopPropagation(),this._removeAsset(i)}}>
                  <lc-icon name="x" size="9"></lc-icon>
                </button>
              </div>
            `})}
          ${kt("library")?l`
            <button class="flex-shrink-0 flex flex-col items-center justify-center gap-0.5 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="width:54px;height:67px;" @click=${()=>this._openPicker("add")}>
              <lc-icon name="plus" size="16"></lc-icon>
            </button>
          `:""}
        </div>

        ${this._renderSlideCaptions(s,e.length)}
      </div>
    `},_togglePerSlide(e){this._patch({perSlideCaptions:!!e})},_setSlideCaption(e,t){let s=this.post,n=Array.isArray(s?.slideCaptions)?[...s.slideCaptions]:[];for(;n.length<=e;)n.push("");n[e]=t,this._patch({slideCaptions:n})},_renderSlideCaptions(e,t){let s=this.post,n=!!s?.perSlideCaptions,r=(Array.isArray(s?.slideCaptions)?s.slideCaptions[e]:"")||"";return l`
      <div class="flex flex-col gap-2 mt-1 pt-2.5 border-t border-dim">
        <label class="flex items-center justify-between cursor-pointer">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Per-slide captions</span>
          <input type="checkbox" .checked=${n}
            @change=${i=>this._togglePerSlide(i.target.checked)} />
        </label>
        ${n?l`
          <div class="flex items-center justify-between">
            <span class="text-[11px] text-muted">Caption · Slide ${e+1}/${t}</span>
            <span class="text-[10px] text-muted">${r.length} chars</span>
          </div>
          <lc-textarea rows="4" fullWidth resize="vertical"
            placeholder=${`Caption for slide ${e+1}\u2026 Instagram shows this under this image.`}
            .value=${r}
            @input=${i=>this._setSlideCaption(e,i.detail.value)}></lc-textarea>
          <span class="text-[10px] text-muted">Navigate the slides above to caption each one. Empty slides fall back to the main caption.</span>
        `:""}
      </div>
    `},_renderProfiles(){if(!this.profiles.length)return l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Profiles</label>
        <div class="text-[11px] text-muted p-3 border border-dim border-dashed rounded">
          No profiles yet.
          <a class="text-primary cursor-pointer hover:underline"
            @click=${()=>M("social://account/new")}>Add one</a>
        </div>
      </div>
    `;let e=this.post,t=new Set(e.profileIds||[]);return l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Channels (${t.size})</label>
        <div class="flex flex-wrap gap-1.5">
          ${this.profiles.map(s=>{let n=t.has(s.id),r=G(s.platform);return l`
              <button class="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full border text-xs font-medium ${n?"bg-primary text-inverse border-primary":"bg-surface-darker text-default border-dim hover:border-primary"}"
                title=${r.label}
                @click=${()=>this._toggleProfile(s.id)}>
                <lc-avatar size="xs" name=${s.displayName||s.handle} src=${s.avatar||""}></lc-avatar>
                <lc-icon name=${r.icon} size="11"></lc-icon>
                <span>${s.handle||s.displayName}</span>
              </button>
            `})}
        </div>
      </div>
    `},_renderSchedule(){let e=this.post,{date:t,time:s}=pv(e.scheduledAt),n=Object.entries(e.publications).filter(([,r])=>r.jobId);return l`
      <div class="flex flex-col gap-1.5" data-section="when">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">When <span class="text-muted/70 normal-case">(${Xa(fe())})</span></label>
        <div class="flex items-center gap-2">
          <input type="date" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default flex-1"
            .value=${t}
            @change=${r=>this._setScheduledDateTime(r.target.value,s)} />
          <input type="time" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
            .value=${s}
            @change=${r=>this._setScheduledDateTime(t,r.target.value)} />
        </div>
        ${e.status==="scheduled"?l`
          <div class="flex flex-col gap-1">
            ${n.map(([r,i])=>l`
              <span class="text-[11px] text-muted">Queued for ${fv(i.dueAt)} on @${this._handleOf(r)}</span>
            `)}
            <lc-button size="xs" variant="ghost" class="self-start" @click=${()=>this._setStatus("draft")}>
              <lc-icon name="calendar-x" size="12"></lc-icon> Unschedule
            </lc-button>
          </div>
        `:l`<span class="text-[11px] text-muted">Schedule puts the post in the queue for this time.</span>`}
      </div>
    `},_renderPostedUrls(){let e=this.post,t=this.profiles,s=(e.profileIds||[]).map(n=>t.find(r=>r.id===n)).filter(Uo);return s.length?l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Posted URLs</label>
        <div class="flex flex-col gap-2">
          ${s.map(n=>{let r=G(n.platform);return l`
              <div class="flex flex-col gap-1">
                <div class="inline-flex items-center gap-1 text-[11px] text-muted">
                  <lc-icon name=${r.icon} size="11"></lc-icon>
                  <span class="truncate">${n.handle||n.displayName}</span>
                </div>
                <lc-input type="url" size="sm" fullWidth
                  placeholder="https://…"
                  .value=${(e.postedUrls||{})[n.id]||""}
                  @input=${i=>this._setPostedUrl(n.id,i.detail.value)}></lc-input>
              </div>
            `})}
        </div>
      </div>
    `:""},_seriesOptions(){return $h(this.posts)},_seriesSelectOptions(){let e=String(this.post?.series||""),t=[{value:"",label:"None"},...q.listSeries().map(s=>({value:s.id,label:s.title}))];return e&&!t.some(s=>s.value===e)&&t.push({value:e,label:e}),t},async _createExperiment(){let e=this.post,t=Pn({title:e.series?`${e.series} experiment`:"New experiment"});await On(t),this._patch({experimentId:t.id,variant:t.variants?.[0]||null}),M(`social://experiment/${t.id}`)},_renderStrategy(){let e=this.post,t=this.experiments.filter(i=>i.status==="running"),s=this.experiments.find(i=>i.id===e.experimentId),n=[{value:"",label:"None"},...t.map(i=>({value:i.id,label:i.title}))];e.experimentId&&!t.some(i=>i.id===e.experimentId)&&s&&n.push({value:s.id,label:`${s.title} (concluded)`});let r=s?[{value:"",label:"-"},...(s.variants||[]).map(i=>({value:i,label:i}))]:[];return l`
      <div class="flex flex-col gap-2.5">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] text-muted">Series</span>
          ${kt("series")?l`
            <lc-select size="sm" fullWidth .value=${String(e.series||"")} .options=${this._seriesSelectOptions()}
              @change=${i=>this._patch({series:i.detail.value||null})}></lc-select>
          `:l`
            <input type="text" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
              list="series-options" placeholder="e.g. places-pt"
              .value=${e.series||""}
              @change=${i=>this._patch({series:i.target.value.trim()||null})} />
            <datalist id="series-options">
              ${this._seriesOptions().map(i=>l`<option value=${i}></option>`)}
            </datalist>
          `}
        </div>
        <div class="flex flex-col gap-1">
          <div class="flex items-center justify-between">
            <span class="text-[10px] text-muted">Hook</span>
            ${e.hook&&kt("insights")?l`
              <button class="text-[10px] text-primary hover:underline inline-flex items-center gap-0.5"
                @click=${()=>this._saveHookToLibrary()}>
                <lc-icon name="bookmark-plus" size="10"></lc-icon> Save to library
              </button>
            `:""}
          </div>
          <input type="text" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
            placeholder="Auto-derived from caption"
            .value=${e.hook||""}
            @change=${i=>this._patch({hook:i.target.value.trim()||null})} />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[10px] text-muted">Objective</span>
          <lc-select size="sm" fullWidth .value=${e.objective||""}
            .options=${[{value:"",label:"None"},...Ya.map(i=>({value:i.id,label:i.label}))]}
            @change=${i=>this._patch({objective:i.detail.value||null})}></lc-select>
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
            .options=${n}
            @change=${i=>this._patch({experimentId:i.detail.value||null,variant:null})}></lc-select>
          ${s?l`
            <a class="text-[10px] text-muted hover:text-primary hover:underline mt-0.5"
              @click=${()=>M(`social://experiment/${s.id}`)}>
              Edit hypothesis & variants ↗
            </a>
          `:""}
        </div>
        ${s?l`
          <div class="flex flex-col gap-1">
            <span class="text-[10px] text-muted">Variant</span>
            <lc-select size="sm" fullWidth .value=${e.variant||""}
              .options=${r}
              @change=${i=>this._patch({variant:i.detail.value||null})}></lc-select>
          </div>
        `:""}
      </div>
    `},_logSnapshot(){let e=this.post,t=this.metricsDraft||{},s={at:new Date().toISOString(),views:Number(t.views)||0,likes:Number(t.likes)||0,comments:Number(t.comments)||0,saves:Number(t.saves)||0,shares:Number(t.shares)||0,follows:Number(t.follows)||0};this._patch({metrics:[...e.metrics||[],s]}),this.metricsDraft={}},async _fetchStats(){let e=this.post,t=Object.values(e.postedUrls||{}).find(Boolean);if(!t){this.statsError="Add a posted URL first.";return}this.statsError="",this.fetchingStats=!0;try{let s=await sv(t),n={...this.metricsDraft};for(let r of["views","likes","comments"])s[r]!=null&&(n[r]=String(s[r]));this.metricsDraft=n,s.views==null&&s.likes==null&&s.comments==null&&(this.statsError="Fetched, but the platform exposed no counts. Enter manually.")}catch(s){this.statsError=s?.message||String(s)}finally{this.fetchingStats=!1}},_renderMetrics(){let e=this.post,t=e.metrics||[],s=F(e),n=this.metricsDraft||{},r=Object.values(e.postedUrls||{}).find(Boolean),i=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],o=(a,c)=>{this.metricsDraft={...n,[a]:c}};return l`
      <div class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Metrics</label>
          ${r?l`
            <a class="text-[10px] text-primary hover:underline" href=${r} target="_blank" rel="noopener">open ↗</a>
          `:""}
        </div>
        ${this.canFetchStats&&r?l`
          <lc-button size="xs" variant="ghost" fullWidth ?disabled=${this.fetchingStats} @click=${()=>this._fetchStats()}>
            <lc-icon name=${this.fetchingStats?"loader":"download"} size="12"></lc-icon>
            ${this.fetchingStats?"Fetching\u2026":"Fetch views/likes/comments"}
          </lc-button>
        `:""}
        ${this.statsError?l`<div class="text-[10px] text-warning leading-snug">${this.statsError}</div>`:""}
        <div class="grid grid-cols-3 gap-1.5">
          ${i.map(([a,c])=>l`
            <div class="flex flex-col gap-0.5">
              <span class="text-[9px] text-muted">${c}</span>
              <input type="number" min="0" class="bg-surface-darker border border-dim rounded px-1.5 py-1 text-xs text-default w-full"
                placeholder=${s?String(s[a]??0):"0"}
                .value=${n[a]??""}
                @input=${u=>o(a,u.target.value)} />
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
                <span class="text-default">${K(a.views)} views · ${nt(Re(a))} ER</span>
              </div>
            `)}
          </div>
        `:l`<div class="text-[10px] text-muted">No snapshots yet. Log views at ~24h and ~7d.</div>`}
      </div>
    `},_instagramTargets(){return this.post.profileIds.map(t=>this.profiles.find(s=>s.id===t)).filter(Uo).filter(t=>t.platform==="instagram")},_renderPreview(){let e=this.post,t=e.assets[0]||"",s=Xs.test(t),n=e.coverUri&&this._assetUrl(e.coverUri)||(t&&!s?this._assetUrl(t):"")||e.remoteMedia?.thumbnailUrl||"",r=this._instagramTargets()[0]||this.profiles.find(a=>e.profileIds.includes(a.id))||null,i=this._instagramCaption().trim(),o=kt("library");return l`
      <lc-device width="264px" height="540px" data-preview>
        <lc-media-card src=${n} alt=${e.title||""} aspect="240/516">
          ${n?"":l`<lc-icon slot="top" name=${s?"film":"image"} size="28"></lc-icon>`}
          <span slot="bottom" class="flex flex-col gap-1">
            <span class="text-xs font-semibold">@${r?this._handleOf(r.id):"account"}</span>
            <span class="text-[11px] leading-snug whitespace-pre-line line-clamp-5" data-preview-caption>${i||"Your caption shows here as it will read on Instagram."}</span>
          </span>
        </lc-media-card>
      </lc-device>
      <div class="flex items-center justify-center gap-2 flex-wrap">
        ${o?l`<lc-button size="sm" @click=${()=>this._openPicker("replace")}>Change the render</lc-button>`:""}
        ${e.carouselSlug?l`<lc-button size="sm" @click=${()=>M(`studio://project/${e.carouselSlug}`)}>Edit in Projects</lc-button>`:""}
      </div>
    `},_renderCover(){let e=this.post,t=[...new Set([e.coverUri,...e.assets.filter(n=>ov.test(n))].filter(Boolean))],s=Xs.test(e.assets[0]||"");return l`
      <lc-card icon="image" heading="Cover" data-section="cover">
        ${e.coverUri&&this._assetUrl(e.coverUri)?l`<a slot="actions" class="text-[11px] text-primary hover:underline" href=${this._assetUrl(e.coverUri)} download="cover.jpg">Download</a>`:""}
        <div class="flex flex-wrap gap-2">
          ${t.map(n=>l`
            <button class="relative w-[72px] rounded-md overflow-hidden border-2 cursor-pointer bg-surface-darker ${n===e.coverUri?"border-primary":"border-dim"}"
              style="aspect-ratio:9/16;" title=${n.split("/").pop()||""} data-cover=${n}
              @click=${()=>this._patch({coverUri:n===e.coverUri?null:n})}>
              <div class="absolute inset-0" style="background-image:url(${this._assetUrl(n)});background-size:cover;background-position:center;"></div>
            </button>
          `)}
          ${kt("library")?l`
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
            .options=${iv}
            @change=${t=>this._setStatus(t.detail.value)}></lc-select>
        </div>
      </lc-card>
    `},_mediaStep(){let e=this.post,t=e.assets.length;if(!t&&!e.remoteMedia)return{id:"media",label:"Add an image or a video",done:!1};if(this._isCarousel())return{id:"media",label:`${t} slides`,done:!0};let s=this._mediaFacts?.uri===e.assets[0]?this._mediaFacts:null,n=Xs.test(e.assets[0]||""),r=s?.width&&s.height?uv(s.width,s.height):"",i=s?.duration?Math.round(s.duration/1e3):0;return n?{id:"media",label:[r?`Render is ${r}`:"Render added",i?`${i} seconds`:""].filter(Boolean).join(", "),done:!0}:{id:"media",label:r?`Image is ${r}`:"Image added",done:!0}},_readiness(){let e=this.post,{captionLimit:t,hashtagLimit:s}=G("instagram"),n=[this._mediaStep()];if(Xs.test(e.assets[0]||"")&&n.push({id:"cover",label:"Cover chosen",description:e.coverUri?"":"Pick one under Cover.",done:!!e.coverUri}),e.placement!=="story"){let i=this._instagramCaption(),o=zh(i);n.push({id:"caption",label:"Caption",description:i.trim()?`${Mr(i.length)} of ${Mr(t)} characters`:"Write the caption.",done:!!i.trim()&&i.length<=t}),n.push({id:"hashtags",label:`Hashtags within ${s}`,description:`${o} of ${s}`,done:o<=s})}if(!_.available())return n;let r=this._instagramTargets();r.length||n.push({id:"account",label:"Pick an Instagram account",description:"Choose one under Publish.",done:!1});for(let i of r)_.blockers(e,i.id).filter(o=>!lv.test(o)).forEach((o,a)=>n.push({id:`${i.id}:${a}`,label:o,description:r.length>1?`@${this._handleOf(i.id)}`:"",done:!1}));return n},_renderStages(e){let t=e.stage==="done",s=dv.map(n=>n.id===e.stage&&e.total&&e.total>1&&e.index!=null?{...n,description:`Item ${e.index+1} of ${e.total}`}:n);return l`
      <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Publishing${this._instagramTargets().length>1?` to @${this._handleOf(e.profileId)}`:""}</label>
      <lc-stepper vertical size="sm" data-stages .steps=${s} current=${t?"":e.stage} state=${t?"done":"running"}></lc-stepper>
    `},_renderChecklist(){let e=this.post,t=this._readiness(),s=t.find(r=>!r.done),n=this.publishing[e.id];return l`
      <lc-card icon="list-checks" heading="Before it goes out" data-section="checklist">
        <lc-stepper vertical size="sm" data-checklist .steps=${t} current=${s?.id||""} state=${s?"idle":"done"}></lc-stepper>
        ${n?this._renderStages(n):""}
      </lc-card>
    `},_renderExperiment(){let e=this.post;if(!e.experimentId)return"";let t=this.experiments.find(r=>r.id===e.experimentId),s=t?t.title:"an experiment",n=e.variant?`, variant ${e.variant}`:"";return l`<lc-alert variant="info" data-experiment>Part of ${s}${n}. Its numbers land in Results after 48 hours.</lc-alert>`},_renderStrategyCard(){let e=this.post;return l`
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

        ${kt("library")?l`
          <library-asset-picker-modal
            ?open=${this.pickerOpen}
            ?multi=${this._pickMode==="add"&&this._isCarousel()}
            @pick=${s=>this._addAssetsFromPick(s.detail)}
            @close=${()=>{this.pickerOpen=!1,this._pickMode="add"}}>
          </library-asset-picker-modal>
        `:""}
      </div>
    `}});var gv=[{id:"all",label:"All"},...He.map(e=>({id:e.id,label:e.label})),{id:"needs-metrics",label:"Needs metrics"}],bv=[{value:"updated",label:"Last updated"},{value:"scheduled",label:"Scheduled date"},{value:"title",label:"Title"}],yv=["grid","kanban"],vv=[{value:"here",label:"Made here"},{value:"instagram",label:"On Instagram"}],wv="instagram-sync",Vh=e=>Object.values(e.publications).map(t=>t.publishedAt||"").sort().pop()||e.postedAt||"",xv=[{id:"grid",icon:"layout-grid",label:"Grid"},{id:"kanban",icon:"square-kanban",label:"Kanban"}],Lt=e=>{if(!e)return"";let t=new Date(e).getTime();if(!Number.isFinite(t))return"";let s=t-Date.now(),n=Math.abs(s),r=s<0?"ago":"in";return n<6e4?s<0?"just now":"soon":n<36e5?`${r==="ago"?"":"in "}${Math.round(n/6e4)}m${r==="ago"?" ago":""}`:n<864e5?`${r==="ago"?"":"in "}${Math.round(n/36e5)}h${r==="ago"?" ago":""}`:n<30*864e5?`${r==="ago"?"":"in "}${Math.round(n/864e5)}d${r==="ago"?" ago":""}`:new Date(e).toLocaleDateString()},Uh=k({tag:"social-posts-list-view",props:{uri:"",posts:d.array({defaultValue:[],sync:"social"}),profiles:d.array({defaultValue:[],sync:"social"}),scope:d.string({defaultValue:"all",sync:"social"}),instagramSyncedAt:d.object({defaultValue:{},sync:"social"}),syncingInstagram:d.boolean({defaultValue:!1,sync:"social"}),source:"here",statusFilter:"all",search:"",sortBy:"updated",viewMode:"grid",thumbs:d.object({defaultValue:{}})},async connected(){(await Z()).ready&&(await _.refresh(),this._refresh(),this.$own(pe.on(()=>this._refresh())),this.$own(re(be,()=>this._refresh())),this._applyUriParams())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUriParams()},_applyUriParams(){try{let e=this.uri.split("?")[1];if(!e)return;let t=new URLSearchParams(e);t.get("status")&&(this.statusFilter=t.get("status")||""),t.get("q")&&(this.search=t.get("q")||""),t.get("source")==="instagram"&&this._setSource("instagram");let s=t.get("view");if(s==="calendar"){let n=t.get("date");M(n&&/^\d{4}-\d{2}-\d{2}$/.test(n)?`social://calendar?date=${n}`:"social://calendar");return}s&&yv.includes(s)&&(this.viewMode=s)}catch{}},_refresh(){this._refreshThumbs()},async _refreshThumbs(){let e=this.posts.map(t=>t.coverUri||t.assets?.[0]).filter(t=>t&&!/\.(mp4|webm|mov|mkv)$/i.test(t));e.length&&(this.thumbs={...this.thumbs,...await pt(e)})},_setSource(e){this.source=e==="instagram"?"instagram":"here",this.source==="instagram"&&this._sync()},_sync(e){return _.syncRecent(e).catch(t=>N.message(`Instagram: ${t?.message||t}`,{kind:"error"}))},_onInstagram(e){return Object.entries(e.publications).some(([t,s])=>!!s.mediaId&&(this.scope==="all"||t===this.scope))},_inSource(){return this.posts.filter(e=>(this.scope==="all"||e.profileIds.includes(this.scope))&&(this.source==="instagram"?this._onInstagram(e):!e.tags.includes(wv)))},_connectedInScope(){return _.available()?_.scopedProfiles().filter(e=>_.connection(e)==="connected"):[]},_filtered(){let e=this.search.trim().toLowerCase(),t=this.source==="instagram";return this._inSource().filter(s=>t||this.statusFilter==="all"?!0:this.statusFilter==="needs-metrics"?!!Ie(s):s.status===this.statusFilter).filter(s=>e?(s.title||"").toLowerCase().includes(e)||(s.body||"").toLowerCase().includes(e)||(s.tags||[]).some(n=>n.toLowerCase().includes(e)):!0).sort((s,n)=>t?Vh(n).localeCompare(Vh(s)):this.sortBy==="title"?(s.title||"").localeCompare(n.title||""):this.sortBy==="scheduled"?(s.scheduledAt||"9999")<(n.scheduledAt||"9999")?-1:1:(n.updatedAt||"")<(s.updatedAt||"")?-1:1)},_statusCounts(){let e=this._inSource(),t={all:e.length,"needs-metrics":0};for(let s of He)t[s.id]=0;for(let s of e)t[s.status||""]!=null&&t[s.status||""]++,Ie(s)&&t["needs-metrics"]++;return t},_profileById(e){return this.profiles.find(t=>t.id===e)},async _create(){let e=bt({title:"New post",profileIds:this.scope==="all"?[]:[this.scope]});await mt(e),M(`social://post/${e.id}`)},_open(e){M(`social://post/${e.id}`)},_switchView(e){if(this.viewMode===e)return;this.viewMode=e;let t=(this.uri||"social://posts").split("?")[0],s=new URLSearchParams;e!=="grid"&&s.set("view",e),this.statusFilter&&this.statusFilter!=="all"&&s.set("status",this.statusFilter),this.search&&s.set("q",this.search);let n=s.toString();M(n?`${t}?${n}`:t)},_renderStatusPill(e){let t=It(e||"");return l`
      <lc-tag size="sm" variant=${t.variant==="default"?"outlined":t.variant}>
        <lc-icon name=${t.icon} size="10"></lc-icon> ${t.label}
      </lc-tag>
    `},_renderProfileChips(e,t=3){return e?.length?l`
      <div class="flex items-center gap-1 flex-wrap">
        ${e.slice(0,t).map(s=>{let n=this._profileById(s);if(!n)return l`<span class="text-[10px] text-muted">@unknown</span>`;let r=G(n.platform);return l`
            <span class="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-surface-light text-muted">
              <lc-icon name=${r.icon} size="10"></lc-icon>${n.handle||n.displayName}
            </span>
          `})}
        ${e.length>t?l`<span class="text-[10px] text-muted">+${e.length-t}</span>`:""}
      </div>
    `:""},_renderCard(e){let t=e.coverUri||e.assets?.[0],s=t&&/\.(mp4|webm|mov|mkv)$/i.test(t),n=t?this.thumbs[t]:"",r=t?"":e.remoteMedia?.thumbnailUrl||"",i=Object.values(e.publications).some(c=>c.mediaId),o=e.format==="carousel"||(e.assets||[]).length>1,a=(e.assets||[]).length;return l`
      <lc-card class="cursor-pointer overflow-hidden" hover gap="none" @click=${()=>this._open(e)}>
        <div class="relative w-full bg-surface-darker ${o?"carousel-cover":""}" style="aspect-ratio:16/9;">
          ${n&&!s?l`
            <div class="absolute inset-0" style="background-image:url(${n});background-size:cover;background-position:center;"></div>
          `:""}
          ${r?l`<img class="absolute inset-0 w-full h-full object-cover" src=${r} alt=${e.title||""} loading="lazy" />`:""}
          ${(!n||s)&&!r?l`
            <div class="absolute inset-0 flex items-center justify-center text-muted">
              <lc-icon name=${s?"film":"image"} size="32" class="opacity-30"></lc-icon>
            </div>
          `:""}
          <div class="absolute top-1.5 left-1.5">${this._renderStatusPill(e.status)}</div>
          ${o&&a?l`
            <div class="absolute top-1.5 right-1.5 inline-flex items-center gap-1 text-[10px] text-white bg-black/65 px-1.5 py-0.5 rounded-full">
              <lc-icon name="layers" size="10"></lc-icon> ${a}
            </div>
          `:""}
          ${i?l`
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
              ${(()=>{let c=F(e),u=Ie(e),p=Tt(e);return l`
                  ${e.series?l`<span class="px-1.5 py-0.5 rounded bg-surface-light">${e.series}</span>`:""}
                  ${p?l`<span class="inline-flex items-center gap-0.5 text-default" title=${p.label}><lc-icon name=${p.icon} size="10"></lc-icon>${p.formatted}</span>`:c?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${K(c.views)}</span>`:""}
                  ${u?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics snapshot due (${u})"></span>`:""}
                `})()}
              ${e.status==="scheduled"&&e.scheduledAt?Lt(e.scheduledAt):e.status==="posted"&&e.postedAt?Lt(e.postedAt):Lt(e.updatedAt)}
            </span>
          </div>
        </div>
      </lc-card>
    `},_renderKanbanCard(e){let t=e.coverUri||e.assets?.[0],s=t&&/\.(mp4|webm|mov|mkv)$/i.test(t),n=t?this.thumbs[t]:"",r=It(e.status),i=e.status==="scheduled"&&e.scheduledAt?Lt(e.scheduledAt):e.status==="posted"&&e.postedAt?Lt(e.postedAt):Lt(e.updatedAt);return l`
      <lc-card hover gap="none" class="cursor-pointer overflow-hidden" @click=${()=>this._open(e)}>
        ${n&&!s?l`
          <div class="w-full h-[80px] bg-surface-darker" style="background-image:url(${n});background-size:cover;background-position:center;"></div>
        `:l`
          <div class="w-full h-[6px]" style="background:${r.color};"></div>
        `}
        <div class="p-2 flex flex-col gap-1">
          <div class="text-[13px] font-semibold text-default leading-tight" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
            ${e.title||"Untitled"}
          </div>
          <div class="flex items-center justify-between gap-2">
            ${this._renderProfileChips(e.profileIds,2)}
            <span class="inline-flex items-center gap-1.5 text-[10px] text-muted whitespace-nowrap">
              ${(()=>{let o=F(e),a=Ie(e),c=Tt(e);return l`
                  ${c?l`<span class="inline-flex items-center gap-0.5 text-default" title=${c.label}><lc-icon name=${c.icon} size="10"></lc-icon>${c.formatted}</span>`:o?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${K(o.views)}</span>`:""}
                  ${a?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics due (${a})"></span>`:""}
                `})()}
              ${i}
            </span>
          </div>
        </div>
      </lc-card>
    `},async _handleKanbanMove(e,t){let s=this.posts.find(r=>r.id===e);if(!s||s.status===t)return;let n=gt(s,t);await mt(n)},_renderKanban(e){let t=He.map(s=>({name:s.id,label:s.label,icon:s.icon,color:s.color}));return l`
      <div class="studio-posts-kanban">
        <lc-kanban
          .rows=${e}
          .columns=${t}
          groupByField="status"
          .renderItem=${s=>this._renderKanbanCard(s)}
          .onMove=${(s,n)=>this._handleKanbanMove(s,n)}
          .onSelect=${s=>this._open(s)}
        ></lc-kanban>
      </div>
    `},_renderViewToggle(){return l`
      <div class="inline-flex items-center rounded border border-muted bg-surface overflow-hidden">
        ${xv.map(e=>l`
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
                  <span class="text-muted">${this.instagramSyncedAt[t.id]?`Synced ${Lt(this.instagramSyncedAt[t.id])}`:"Not synced yet"}</span>
                </div>
              `)}
            </div>
            <lc-button size="sm" variant="ghost" icon="refresh-cw" ?disabled=${this.syncingInstagram} @click=${()=>this._sync({force:!0})}>
              ${this.syncingInstagram?"Syncing":"Sync now"}
            </lc-button>`:l`
            <span class="text-xs text-muted">No Instagram account connected here.</span>
            <lc-button size="sm" variant="ghost" icon="user-plus" @click=${()=>M("social://account/new")}>Connect account</lc-button>`}
      </lc-card>
    `},_renderInstagramEmpty(){return this._connectedInScope().length?this.syncingInstagram?l`<lc-empty-state icon="refresh-cw" description="Reading the posts on Instagram."></lc-empty-state>`:l`<lc-empty-state icon="instagram" description="Nothing on Instagram yet."></lc-empty-state>`:l`<lc-empty-state icon="instagram" description="Connect an Instagram account to see its posts here."></lc-empty-state>`},render(){let e=this._filtered(),t=this._statusCounts(),s=this.source==="instagram",n=this.viewMode==="kanban"&&!s,r=!n;return l`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="mx-auto px-8 pt-6 pb-16 ${n?"max-w-none":"max-w-[1200px]"}">
          <header class="mb-5 flex items-start justify-between gap-4 flex-wrap">
            <div class="flex flex-col gap-0.5">
              <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Posts</h1>
              <p class="m-0 text-[13px] text-muted">Plan, schedule, and track everything you publish.</p>
            </div>
            <div class="flex items-center gap-2">
              <lc-segmented size="sm" data-posts-source .value=${this.source} .options=${vv}
                @change=${i=>this._setSource(i.detail.value)}></lc-segmented>
              ${s?"":this._renderViewToggle()}
              <lc-button size="sm" variant="ghost"
                @click=${()=>M("social://account/new")}>
                <lc-icon name="user-plus" size="13"></lc-icon> Connect account
              </lc-button>
              <lc-button size="sm" variant="primary" @click=${()=>this._create()}>
                <lc-icon name="plus" size="13"></lc-icon> New post
              </lc-button>
            </div>
          </header>

          ${r?l`
            <div class="grid grid-cols-[220px_minmax(0,1fr)] gap-6 items-start max-md:grid-cols-1">
              <aside class="sticky top-0">
                ${s?this._renderInstagramAside():l`
                <lc-card gap="md">
                  <div class="flex flex-col gap-2">
                    <div class="text-[10px] font-semibold tracking-wider uppercase text-muted">Status</div>
                    <div class="flex flex-col gap-1">
                      ${gv.map(i=>l`
                        <button class="flex items-center justify-between gap-2 px-2 py-1 rounded text-xs ${this.statusFilter===i.id?"bg-primary text-inverse":"hover:bg-surface-light text-default"}"
                          @click=${()=>this.statusFilter=i.id}>
                          <span>${i.label}</span>
                          <span class="text-[10px] opacity-70 px-1.5 ${this.statusFilter===i.id?"":"bg-surface-light"} rounded-full">${t[i.id]||0}</span>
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
                      @input=${i=>this.search=i.detail.value}></lc-input>
                  </div>
                  <span class="text-xs text-muted">${e.length} ${e.length===1?"post":"posts"}</span>
                  ${s?"":l`<lc-select size="sm" .value=${this.sortBy} .options=${bv}
                    @change=${i=>this.sortBy=i.detail.value}></lc-select>`}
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
                    ${e.map(i=>this._renderCard(i))}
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
                    @input=${i=>this.search=i.detail.value}></lc-input>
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
    `}});O("lc-badge",$u);O("lc-bar-chart",Au);O("lc-calendar",Iu);O("lc-container",Du);O("lc-device",Eu);O("lc-draggable",Cu);O("lc-droparea",Mu);O("lc-grid",Pu);O("lc-icon",Uu);O("lc-alert",Bu);O("lc-avatar",Wu);O("lc-card",Hu);O("lc-empty-state",Yu);O("lc-join",Gu);O("lc-kanban",Qu);O("lc-label",Ju);O("lc-form",rp);O("lc-input",ip);O("lc-list-row",op);O("lc-media-card",ap);O("lc-modal",up);O("lc-pie-chart",pp);O("lc-progress-bar",hp);O("lc-segmented",mp);O("lc-sparkline",fp);O("lc-spinner",gp);O("lc-stat",bp);O("lc-stepper",yp);O("lc-switch",wp);O("lc-table",Tp);O("lc-tabs",Ip);O("lc-tag",Dp);O("lc-select",Cp);O("lc-textarea",Mp);O("lc-tooltip",Lp);O("lc-link",zp);O("lc-button",jp);O("insights-goals-view",Up);O("insights-journal-view",Wp);O("insights-results-view",Hp);O("insights-reviews-view",Yp);O("lc-comment",Gp);O("lc-pagination",Qp);O("lc-data-table",ph);O("planning-idea-editor",hh);O("planning-ideas-view",fh);O("planning-strategy-view",gh);O("series-editor",bh);O("series-list-view",vh);O("social-account-view",wh);O("social-accounts-view",kh);O("social-calendar-event",_h);O("social-calendar-view",Ch);O("social-post-comments-panel",Ph);O("social-post-publish-panel",Nh);O("social-post-editor-view",Fh);O("social-posts-list-view",Uh);ep(e=>e==="lc-accordion"?import("./accordion-UGXOTDRW.js").then(t=>O("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-QYFLK766.js").then(t=>O("lc-checkbox",t.default)):e==="lc-color-picker"?import("./color-picker-HR5EMQMN.js").then(t=>O("lc-color-picker",t.default)):e==="lc-file-upload"?import("./file-upload-QSSSSYWI.js").then(t=>O("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-V3C7RAPY.js").then(t=>O("lc-week-hours",t.default)):Promise.resolve());var Bh={"/":{name:"posts-home",title:"Posts",view:"posts-page"},"/social":{name:"posts",title:"Posts",view:"posts-page"},"/social/calendar":{name:"posts-calendar",title:"Calendar",view:"calendar-page"},"/social/accounts":{name:"posts-accounts",title:"Accounts",view:"accounts-page"},"/social/account/:id":{name:"posts-account",title:"Account",view:"account-page"},"/social/post/:id":{name:"posts-post",title:"Post",view:"post-page"},"/planning":{name:"posts-ideas",title:"Ideas",view:"ideas-page"},"/planning/idea/:id":{name:"posts-idea",title:"Idea",view:"idea-page"},"/planning/hooks":{name:"posts-hooks",title:"Ideas",view:"ideas-page"},"/planning/strategy":{name:"posts-strategy",title:"Strategy",view:"strategy-page"},"/planning/strategy/:id":{name:"posts-strategy-doc",title:"Strategy",view:"strategy-page"},"/series":{name:"posts-series",title:"Series",view:"series-page"},"/series/new":{name:"posts-series-new",title:"Series",view:"series-editor-page"},"/series/edit/:id":{name:"posts-series-editor",title:"Series",view:"series-editor-page"},"/series/:id":{name:"posts-series-detail",title:"Series",view:"series-page"},"/insights":{name:"posts-insights",title:"Results",view:"results-page"},"/insights/results":{name:"posts-results",title:"Results",view:"results-page"},"/insights/reviews":{name:"posts-reviews",title:"Reviews",view:"reviews-page"},"/insights/goals":{name:"posts-goals",title:"Goals",view:"goals-page"},"/insights/log":{name:"posts-log",title:"Log metrics",view:"log-page"}};var Bo=class extends L.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-account-view .uri=${`social://account/${this.id}`}></social-account-view></div>`}};L.register("account-page",Bo);var xe=()=>{let e=ws.value;if(e===null)return"";let t=new URLSearchParams(e.query).toString();return t===""?e.path:`${e.path}?${t}`};var qo=class extends L{render(){return l`<div class="posts-page"><social-accounts-view .uri=${xe()}></social-accounts-view></div>`}};L.register("accounts-page",qo);var $v=()=>{let e=document.getElementById("posts-dialogs");return e===null&&(e=document.createElement("div"),e.id="posts-dialogs",document.body.append(e)),e},qh=()=>{let e=ei.value,t=$v();if(e===null){t.replaceChildren();return}let s=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="posts-dialog-title">${s?"Confirm":"Enter a value"}</h2>
      <p class="posts-dialog-text"></p>
      ${s?"":'<input class="posts-dialog-input" type="text" />'}
      <div slot="footer" class="posts-dialog-actions">
        <lc-button class="posts-dialog-cancel">Cancel</lc-button>
        <lc-button class="posts-dialog-confirm" variant="${s&&e.danger?"danger":"primary"}">${s?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let n=t.querySelector(".posts-dialog-text");n!==null&&(n.textContent=e.text);let r=t.querySelector(".posts-dialog-input");r!==null&&e.kind==="prompt"&&(r.value=e.value,r.placeholder=e.placeholder);let i=t.querySelector("lc-modal");i!==null&&(i.open=!0);let o=()=>{s?N.settle(!0):N.settle(r===null?e.value:r.value)},a=()=>N.settle(s?!1:null);t.querySelector(".posts-dialog-cancel")?.addEventListener("click",a),t.querySelector(".posts-dialog-confirm")?.addEventListener("click",o),t.querySelector("lc-modal")?.addEventListener("modal-close",a),r!==null&&r.addEventListener("keydown",c=>{c.key==="Enter"&&o()}),r?.focus()},Wh=!1,Hh=()=>{Wh||(Wh=!0,ei.subscribe(qh),qh())};Hh();var Kh=[{path:"/social/calendar",name:"Calendar",icon:"calendar-days"},{path:"/social",name:"Posts",icon:"send",match:["/social/post"]},{path:"/planning",name:"Ideas",icon:"lightbulb",match:["/planning"]},{path:"/series",name:"Series",icon:"repeat",match:["/series"]},{path:"/insights/results",name:"Results",icon:"chart-line",match:["/insights"]},{path:"/social/accounts",name:"Accounts",icon:"at-sign"}],cs=e=>typeof e?.name=="string"?e.name:"",Yh=(e,t=[])=>{let s=ws.value?.path??"";return s===e||e==="/social"&&s==="/"?!0:t.some(n=>s===n||s.startsWith(`${n}/`))},Wo=class extends L{render(){let t=ws.value,s=cs(t).startsWith("posts-post")||cs(t).startsWith("posts-idea")||cs(t).startsWith("posts-series-editor")||cs(t).startsWith("posts-series-new")||cs(t).startsWith("posts-account")||cs(t).startsWith("posts-strategy");return l`
      <main class="posts-app ${s?"editing":"browsing"}">
        <aside class="posts-nav" aria-label="Posts">
          <div class="posts-brand">Posts</div>
          <nav class="posts-places">
            ${Kh.map(n=>l`
              <button class="posts-place ${Yh(n.path,n.match)?"on":""}" @click=${()=>Ut(n.path)}>
                <lc-icon name=${n.icon} size="16"></lc-icon>
                <span>${n.name}</span>
              </button>`)}
          </nav>
        </aside>
        <header class="posts-bar">
          <button class="posts-title" aria-label="Posts" @click=${()=>Ut("/social")}>Posts</button>
          <span class="posts-spacer"></span>
          <button class="posts-link" @click=${()=>Ut("/social")}>Posts</button>
          <button class="posts-link" @click=${()=>Ut("/social/calendar")}>Calendar</button>
        </header>
        <section class="posts-body"><app-container></app-container></section>
        <nav class="posts-tabs" aria-label="Posts">
          ${Kh.map(n=>l`
            <button class="posts-tab ${Yh(n.path,n.match)?"on":""}" @click=${()=>Ut(n.path)}>
              <lc-icon name=${n.icon} size="18"></lc-icon>
              <span>${n.name}</span>
            </button>`)}
        </nav>
      </main>
    `}};L.register("app-root",Wo);var Ho=class extends L{render(){return l`<div class="posts-page"><social-calendar-view .uri=${xe()}></social-calendar-view></div>`}};L.register("calendar-page",Ho);var Ko=class extends L{render(){return l`<div class="posts-page"><insights-goals-view .uri=${xe()}></insights-goals-view></div>`}};L.register("goals-page",Ko);var Yo=class extends L.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-idea-editor .id=${this.id}></planning-idea-editor></div>`}};L.register("idea-page",Yo);var Go=class extends L{render(){return l`<div class="posts-page"><planning-ideas-view></planning-ideas-view></div>`}};L.register("ideas-page",Go);var aM=k({tag:"library-asset-picker-modal",props:{open:d.boolean({defaultValue:!1}),multi:d.boolean({defaultValue:!1}),_busy:!1},events:{pick:d.object({uri:d.string(),uris:d.array()}),close:d.object({})},updated({changedProps:e}){if(e.has("open")&&this.open)return this._choose()},async _choose(){if(!this._busy){this._busy=!0;try{let e=await yu();if(e.length===0){this.$emit("close",{});return}this.$emit("pick",this.multi?{uris:e.map(t=>t.uri)}:{uri:e[0].uri})}finally{this._busy=!1}}},render(){return l`<lc-modal ?open=${this.open} variant="sheet" size="sm" @close=${()=>this.$emit("close",{})}>
      <h2 slot="header">Choose media</h2>
      <p>${this._busy?"Choosing from the library\u2026":"The library is not connected."}</p>
    </lc-modal>`}});var Qo=class extends L{render(){return l`<div class="posts-page"><insights-journal-view .uri=${xe()}></insights-journal-view></div>`}};L.register("log-page",Qo);var Jo=class extends L.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-post-editor-view .uri=${`social://post/${this.id}`}></social-post-editor-view></div>`}};L.register("post-page",Jo);var Zo=class extends L{render(){return l`<div class="posts-page"><social-posts-list-view .uri=${xe()}></social-posts-list-view></div>`}};L.register("posts-page",Zo);var Xo=class extends L{render(){return l`<div class="posts-page"><insights-results-view .uri=${xe()}></insights-results-view></div>`}};L.register("results-page",Xo);var ea=class extends L{render(){return l`<div class="posts-page"><insights-reviews-view .uri=${xe()}></insights-reviews-view></div>`}};L.register("reviews-page",ea);var ta=class extends L.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-editor .id=${this.id}></series-editor></div>`}};L.register("series-editor-page",ta);var sa=class extends L.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-list-view .id=${this.id}></series-list-view></div>`}};L.register("series-page",sa);var na=class extends L.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-strategy-view .id=${this.id}></planning-strategy-view></div>`}};L.register("strategy-page",na);var kv={app:wu,models:[],seeds:[],controllers:[{name:"insights",controller:J},{name:"planning",controller:H},{name:"series",controller:q},{name:"social",controller:_},{name:"studio",controller:z}],routes:Bh,views:["account-page","accounts-page","app-root","calendar-page","dialogs","goals-page","idea-page","ideas-page","library-picker","log-page","post-page","posts-page","results-page","reviews-page","series-editor-page","series-page","strategy-page"]},Gh=kv;var _v=(e,t,s,n)=>import("./indexeddb-X4PHN7E7.js").then(async r=>{Ia("indexeddb")||Aa("indexeddb",r.default);let i=Ta("indexeddb",{name:e,appStore:t,version:1,models:s,isDefaultAdapter:n});return await i.init(),i}),Or=class extends Oa{name="indexeddb";open(t,s,n,r,i){return _v(n.length>0?n:i?t.name:t.name+":"+s,s,r,i)}};async function ra(e,t,s,n,r){if(r.length===0)return n;let i=Ve(t,s);if(!i)return Xe.emit({type:"model_not_found",model:s}),n;let o=[];for(let a of r){let c=Gr(i,a);if(!c){Xe.emit({type:"relationship_not_found",model:s,relationship:a});continue}if(!c.relationship){Xe.emit({type:"not_a_relationship",model:s,field:a});continue}try{o.push([a,await Sv(e,t,s,n,a,c)])}catch(u){$s.emit({type:"relationship_load_failed",model:s,relationship:a,error:u}),o.push([a,c.many?[]:null])}}return we([...Object.entries(n),...o])}async function Qh(e,t,s,n,r){if(!r||r.length===0||!n||n.length===0)return n;let i=Ve(t,s);if(!i)return n;let o=[],a=[];for(let u of r){let p=Gr(i,u);p?.polymorphic&&p?.relationship==="belongs"?o.push(u):a.push(u)}let c=n.map(u=>we(Object.entries(u)));if(a.length>0){let u=[];for(let p of c)u.push(ra(e,t,s,p,a));c=await Promise.all(u)}for(let u of o){let p=`${u}Type`,b=[];for(let y=0;y<c.length;y++)b.push(null);let f=new Map;for(let y=0;y<c.length;y++){let w=c[y],A=w[p],I=ut(w[u]);if(!A||!I||!Ve(t,A))continue;let h=f.get(A);h===void 0&&(h=new Map,f.set(A,h));let m=String(I),g=h.get(m);g===void 0?h.set(m,[y]):g.push(y)}await Promise.all([...f.entries()].map(async([y,w])=>{let A=await e.getAll(y,{where:{id:{in:[...w.keys()]}}});for(let I of A)for(let h of w.get(String(I.id))??[])b[h]=I})),c=c.map((y,w)=>{let A=[u,b[w]];return we([...Object.entries(y),A])})}return c}async function Sv(e,t,s,n,r,i){let{relationship:o,targetModel:a,many:c,polymorphic:u}=i;if(o==="belongs"&&u){let f=ut(n[r]);if(!f)return null;let y=`${r}Type`,w=n[y];return w?Ve(t,w)?e.get(w,f):(Xe.emit({type:"polymorphic_model_not_found",model:s,field:r,targetModel:w}),null):(Xe.emit({type:"polymorphic_type_missing",model:s,field:r,typeField:y}),null)}let p=a;if(o==="belongs"){let f=ut(n[r]);return f?e.get(p,f):null}if(o==="belongs_many"){let f=n[r];return!Array.isArray(f)||f.length===0?[]:e.getAll(p,{where:{id:{in:f.map(ut)}}})}return o==="many"?e.getAll(p,{where:Qr(s,n,i)}):o==="one"?(await e.getAll(p,{where:Qr(s,n,i),limit:1}))[0]??null:(Xe.emit({type:"unknown_relationship_type",relationship:i.relationship}),c?[]:null)}var Pr=e=>e===void 0?{}:e,Rr=e=>e,Jh=e=>({[Ks]:async({model:t,id:s,opts:n})=>{let r=Pr(n);return await e().get(t,s??r.where??null,r)},[Ys]:async({model:t,opts:s})=>await e().query(t,Pr(s)),[vr]:async({model:t,opts:s})=>await e().count(t,Pr(s)),[wr]:async({model:t,where:s})=>await e().exists(t,s),[xr]:async({model:t,fields:s,opts:n})=>await e().facets(t,s,Pr(n)),[$r]:async({model:t,row:s,opts:n})=>await e().add(t,s,Rr(n)),[kr]:async({model:t,rows:s,opts:n})=>await e().addMany(t,s,Rr(n)),[Gs]:async({model:t,id:s,patch:n,opts:r})=>await e().edit(t,s,n,Rr(r)),[_r]:async({model:t,id:s,opts:n})=>await e().remove(t,s,Rr(n)),[Sr]:async({model:t,where:s})=>await e().removeAll(t,s)}),ia=e=>{let t=Jh(()=>e);return(s,n,r={})=>t[s]({model:n,...r})};var Av=e=>typeof e=="string"||typeof e=="number",Zh=e=>Object.fromEntries(Object.entries(e)),oa=(e,t,s,n)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(s,n)},Xh=(e,t)=>{let s=e instanceof Error?e:new Error(String(e));return Reflect.set(s,"index",t),s},em=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),Lr=e=>e===void 0?{}:e,Nr=e=>e===void 0?{}:e,Tv=(...e)=>we(e.flatMap(t=>Object.entries(t)));function tm({models:e,databases:t={},defaultAdapter:s="indexeddb",changed:n=r=>xs.emit(r)}){let r=n??(()=>{}),i=new Map,o=new Map,a=()=>{o.clear();for(let[g,x]of Object.entries(e)){if(g.startsWith("$"))continue;let T=x.$extension?`ext:${x.$extension}`:x.$store||s,E=Ve(t,T);E||console.warn(`[store] no "${T}" database for model "${g}"; using "${s}"`),i.set(g,E?T:s)}},c=g=>{let x=i.get(g),T=x?Ve(t,x):void 0;if(!T)throw new Error(`Model "${g}" is not mapped to any database. Registered models: ${[...i.keys()].join(", ")}`);return T},u=g=>{let x=b(g)?.$shadow;return x?Ve(t,x)??null:null},p=g=>{let x=o.get(g);if(x)return x;let T=b(g),E=c(g);for(let S of Da(T))E=S(E,{model:g,schema:T,store:m,shadow:u(g),changed:r});return o.set(g,E),E},b=g=>Ve(e,g),f=(g,x)=>b(g)?.$hooks?.[x],y=(g,x,T)=>{r({model:g,action:x,row:T})},w=(g,x,T={})=>({model:g,store:m,operation:x,...T}),A=async(g,x,T,E)=>{let S=f(g,x);if(!S)return T;let R=await oa(x,S,T,E);return R??T},I=async(g,x,T,E)=>{let S=f(g,x);S&&await oa(x,S,T,E)},h=async(g,x,T)=>{let E=b(g),S=await A(g,"beforeAdd",Zh(x),w(g,"add",{importing:!!T.importing})),R=p(g),B=R.nextId,U=nh(E,S,typeof B=="function"?()=>B.call(R,g,S):null);return Lo(E,g,rh(e,g,U))},m={models:e,databases:t,defaultAdapter:s,adapterFor:p,baseAdapterFor:c,shadowFor:u,addDatabase(g,x){t[g]=x,a()},addModels(g){for(let x of Object.keys(g))x in e||(e[x]=g[x]);a()},supportsOperator(g,x){let T=p(g),E=T.supportsOperator;return typeof E=="function"?E.call(T,x):!1},async get(g,x,T){let E=T===void 0?{}:T,S=p(g),R=null,B=E.locale?{locale:E.locale}:{};if(Av(x))R=await S.get(g,x,B);else if(x&&typeof x=="object"){let Fe={where:x,order:E.order,limit:1,total:!1};E.locale&&(Fe.locale=E.locale);let{rows:te}=await S.query(g,Fe),se=te[0]??null;R=se;let ne=b(g)?.$heavy??[];se&&ne.some(at=>!(at in se))&&(R=await S.get(g,se.id,B)??se)}if(!R)return null;let U=E.includes??[];return U.length&&(R=await ra(m,e,g,R,U)),E.fields?.length?Ma([R],[...E.fields,...U])[0]:R},async query(g,x){let T=Lr(x);Ea(T);let{includes:E}=T,S=em(T,"includes"),{rows:R,total:B}=await p(g).query(g,S);return{rows:E?.length?await Qh(m,e,g,R,E):R,total:B}},async getAll(g,x){let T=Zh(Lr(x));return T.total=!1,(await m.query(g,T)).rows},async count(g,x){let T=Lr(x);return T.locale===void 0?p(g).count(g,T.where):p(g).count(g,T.where,{locale:T.locale})},async exists(g,x){let T=p(g),E=T.exists;return typeof E=="function"?E.call(T,g,x):await T.count(g,x)>0},async facets(g,x,T){let E=p(g),S=E.facets;return typeof S=="function"?S.call(E,g,x,Lr(T)):{}},async add(g,x,T){let E=Nr(T),S=await h(g,x,E),R=await p(g).insert(g,S,E);return y(g,"add",R),await I(g,"afterAdd",R,w(g,"add",{importing:!!E.importing})),R},async addMany(g,x,T){let E=Nr(T),S=p(g),R=[];for(let[te,se]of x.entries())try{R.push(await h(g,se,E))}catch(ne){throw Xh(ne,te)}let B=[],U=S.insertMany;if(typeof U=="function")B=await U.call(S,g,R,E);else for(let[te,se]of R.entries())try{B.push(await S.insert(g,se,E))}catch(ne){throw Xh(ne,te)}let Fe=w(g,"add",{importing:!!E.importing});for(let te of B)y(g,"add",te);for(let te of B)await I(g,"afterAdd",te,Fe);return B},async edit(g,x,T,E){let S=Nr(E),R=b(g),B=p(g),U=w(g,"edit",{id:x}),Fe=await A(g,"beforeEdit",Tv(Ar(R,sh(R,T)),{id:x}),U),te=await B.get(g,x);if(!te)throw new Error(`Record ${x} not found in model "${g}"`);let se=await Lo(R,g,ih(e,g,te,Fe,x)),ne=em(Fe,"id"),at;S.importing!==void 0?at=S.direct!==void 0?{importing:S.importing,direct:S.direct,patch:ne}:{importing:S.importing,patch:ne}:at=S.direct!==void 0?{direct:S.direct,patch:ne}:{patch:ne};let jt=await B.update(g,se,at);return y(g,"edit",jt),await I(g,"afterEdit",jt,U),jt},async remove(g,x,T){let E=Nr(T),S=p(g),R=w(g,"remove",{id:x}),B=f(g,"beforeRemove"),U=B||f(g,"afterRemove")?await S.get(g,x):null;return B&&await oa("beforeRemove",B,U,R)===!1?!1:(await S.delete(g,x,E),y(g,"remove",U??{id:x}),await I(g,"afterRemove",U,R),!0)},async removeAll(g,x){let T=await m.getAll(g,{where:x,fields:["id"]}),E=0;for(let S of T)await m.remove(g,S.id)&&(E+=1);return E},async truncate(g){let x=p(g),T=x.truncate;typeof T=="function"&&await T.call(x,g)},async runAfterAdd(g,x){await I(g,"afterAdd",x,w(g,"add"))},async exportData(){let g={};for(let x of i.keys())g[x]=(await c(x).query(x,{})).rows;return g},async importData(g){for(let[x,T]of Object.entries(g)){if(!i.has(x)){console.warn(`[store] import skips "${x}": no such model`);continue}Array.isArray(T)&&T.length&&await m.addMany(x,T,{importing:!0})}},async close(){for(let g of Object.values(t))await g.close()}};return a(),m}var sm=async(e,t,s=!1)=>{let n=Pa(e),r={};for(let o of Ra(e,t,s))r[o.store]=await o.type.open(e.app,o.store,o.at,n,o.store==="main");let i=tm({models:n,databases:r,defaultAdapter:"main"});return Oo({request:ia(i)}),i};var zr=class{open(t,s,n){return sm(t,s,n)}};var nm=(e,t)=>{let s=[],n=0,r=0;for(let i=0;i<e.length;i++){let o=e[i];o==="["||o==="("?n++:o==="]"||o===")"?n--:o===t&&n===0&&(s.push(e.slice(r,i)),r=i+1)}return s.push(e.slice(r)),s},aa=e=>{if(typeof e!="string"||!e)return null;let t=nm(e,":"),s=[];for(let p of t){let b=s[s.length-1];b!==void 0&&b.includes("[")&&!Iv(b)?s[s.length-1]=`${b}:${p}`:s.push(p)}let n=s.pop(),r=s;if(n===void 0||n==="")return null;let i=!1;n.startsWith("!")?(i=!0,n=n.slice(1)):n.endsWith("!")&&(i=!0,n=n.slice(0,-1));let o=!1;n.startsWith("-")&&n.length>1&&!n.startsWith("-[")&&(o=!0,n=n.slice(1));let a=n,c=null,u=nm(n,"/");if(u.length>1){let p=u[u.length-1];(/^\d+(?:\.\d+)?$/.test(p)||/^\[.*\]$/.test(p))&&(c=p.startsWith("[")?p.slice(1,-1):p,a=u.slice(0,-1).join("/"))}return{raw:e,variants:r,important:i,negative:o,base:n,stem:a,modifier:c}},Iv=e=>{let t=0;for(let s of e)s==="["?t++:s==="]"&&t--;return t<=0},ds=e=>{let t="",s=0;for(let n=0;n<e.length;n++){let r=e[n];e.slice(n,n+4).toLowerCase()==="url("&&s++,s>0&&r===")"&&s--,r==="\\"&&e[n+1]==="_"?(t+="_",n++):r==="_"&&s===0?t+=" ":t+=r}return Dv(t)},Dv=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,V=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let s=/^([a-z-]+):(.+)$/.exec(t);return s&&!s[1].startsWith("--")&&Ev.has(s[1])?{type:s[1],value:ds(s[2])}:{type:null,value:ds(t)}},Ev=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var om=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,Cv=new Set(["transparent","currentColor","inherit"]),Mv=e=>om.test(e)||Cv.has(e),Ov=e=>om.test(e),us=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Pv=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Rv=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let s=Number(t[1])/Number(t[2])*100;return`${Number(s.toFixed(6))}%`};function it(e,t={},s={}){let{keywords:n={},fractions:r=!0,arbitraryTypes:i=["length","size","percentage"]}=s;if(n[e]!==void 0)return n[e];if(t[e]!==void 0)return t[e];let o=Pv(e);if(o!==null)return o;if(r){let c=Rv(e);if(c!==null)return c}let a=V(e);return a&&(a.type===null||i.includes(a.type))?a.type===null&&Ov(a.value)&&!a.value.startsWith("var(")?null:a.value:null}var en=(e,t,s)=>{let n=t===void 0?{}:t;if(n[e]!==void 0)return n[e];let r=V(e);return r?s!==null?s(r.value,r.type):r.value:null},rm=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},im=(e,t)=>{if(e[t]!==void 0)return rm(e[t]);let s=t.split("-");for(let n=s.length-1;n>0;n--){let r=s.slice(0,n).join("-"),i=s.slice(n).join("-"),o=e[r];if(o&&typeof o=="object"&&o[i]!==void 0)return rm(o[i])}return null},la=(e,t)=>{if(t==null)return e;let s=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${s}, transparent)`},jr=(e,t,s,n={})=>{let r=im(n,e),i=r!==null?r:im(s,e);if(i!==null)return la(i,t);let o=V(e);return o&&(o.type==="color"||o.type===null&&Mv(o.value))?la(o.value,t):null},ps=(e,t={})=>{let s=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let r=Number(e);if(r<=s*2)return String(r/100)}let n=V(e);return n&&(n.type===null||n.type==="number"||n.type==="percentage")?n.value:null};function Me(e,t={}){let s=t.keywords===void 0?{}:t.keywords;if(s[e]!==void 0)return s[e];if(/^\d+$/.test(e))return e;let n=V(e);return n&&(n.type===null||n.type==="number")?n.value:null}var Qe=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Lv={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},Nv=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),Fr=e=>Array.isArray(e)?e.join(","):e,Nt=(e,t)=>{let s=Fr(t);return e.map(n=>`${n}:${s}`)},zt=" > :not([hidden]) ~ :not([hidden])",zv={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},jv={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},ca=class{constructor(t,s){this.prefix=t,this.fn=s,this.order=0}},v=(e,t)=>new ca(e,t),am=e=>{let t=(h,m)=>g=>{if(g.negative&&!m.negative)return null;let x=it(g.restBase,e.spacing,m);return x===null?null:Nt(h,g.negative?Qe(x):x)},s=(h,m)=>g=>{if(g.negative)return null;let x=jr(g.restStem,g.modifier,e.colors,m);return x===null?null:Nt(h,x)},n=(h,m,g,x)=>T=>{if(T.negative&&!g.negative)return null;let E=T.restBase===""?"DEFAULT":T.restBase,S=en(E,m,x);return S===null?null:T.negative?typeof S=="string"?Nt(h,Qe(S)):null:Nt(h,S)},r=(h,m,g)=>[v(h,t([m],g)),v(`${h}x`,t([`${m}-left`,`${m}-right`],g)),v(`${h}y`,t([`${m}-top`,`${m}-bottom`],g)),v(`${h}t`,t([`${m}-top`],g)),v(`${h}r`,t([`${m}-right`],g)),v(`${h}b`,t([`${m}-bottom`],g)),v(`${h}l`,t([`${m}-left`],g))],i=h=>m=>{if(m.negative)return null;if(m.restBase==="")return Nt(h,"1px");if(/^\d+(?:\.\d+)?$/.test(m.restBase))return Nt(h,`${m.restBase}px`);let g=V(m.restBase);return g&&(g.type==="length"||g.type==="line-width"||g.type===null&&us(g.value))?Nt(h,g.value):null},o=(h,m,g)=>x=>{if(x.negative)return null;let T=g?ps(x.restBase):Me(x.restBase);return T===null?null:[`${h}:${m}(${T})`]},a=(h,m)=>g=>{let x=null;if(/^\d+(?:\.\d+)?$/.test(g.restBase))x=`${g.restBase}deg`;else{let T=V(g.restBase);T&&(T.type===null||T.type==="angle")&&(x=T.value)}return x===null?null:(g.negative&&(x=Qe(x)),m?[`${h}:${m}(${x})`]:[`${h}:${x}`])},c=h=>{let m=e.fontSize[h.restStem];if(m!==void 0){let x=Array.isArray(m)?m[0]:m,T=Array.isArray(m)?m[1]??null:null,S=(h.modifier!==null?it(h.modifier,e.spacing):null)??T;return S?[`font-size:${x}`,`line-height:${S}`]:[`font-size:${x}`]}let g=V(h.restBase);return g&&(g.type==="length"||g.type==="absolute-size"||g.type==="relative-size"||g.type===null&&us(g.value))?[`font-size:${g.value}`]:null},u=h=>m=>{if(m.negative)return null;let g=jr(m.restStem,m.modifier,e.colors);return g===null?null:h==="from"?[`--tw-gradient-from:${g}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:h==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${g}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${g}`]},p=[v("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("z",h=>{let m=Me(h.restBase,{keywords:{auto:"auto",...e.zIndex}});return m===null?null:[`z-index:${h.negative?Qe(m):m}`]}),v("order",h=>{let m=Me(h.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return m===null?null:[`order:${h.negative?Qe(m):m}`]}),v("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),v("flex",h=>{let m=V(h.restBase);return m?[`flex:${m.value}`]:null}),v("grow",h=>{let m=Me(h.restBase);return m===null?null:[`flex-grow:${m}`]}),v("shrink",h=>{let m=Me(h.restBase);return m===null?null:[`flex-shrink:${m}`]}),v("grid-cols",h=>{if(h.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(h.restBase))return[`grid-template-columns:repeat(${h.restBase}, minmax(0, 1fr))`];let m=V(h.restBase);return m?[`grid-template-columns:${m.value}`]:null}),v("grid-rows",h=>{if(h.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(h.restBase))return[`grid-template-rows:repeat(${h.restBase}, minmax(0, 1fr))`];let m=V(h.restBase);return m?[`grid-template-rows:${m.value}`]:null}),v("col-span",h=>h.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(h.restBase)?[`grid-column:span ${h.restBase} / span ${h.restBase}`]:null),v("col-start",h=>{let m=Me(h.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-column-start:${m}`]}),v("col-end",h=>{let m=Me(h.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-column-end:${m}`]}),v("col",h=>{if(h.restBase==="auto")return["grid-column:auto"];let m=V(h.restBase);return m?[`grid-column:${m.value}`]:null}),v("row-span",h=>h.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(h.restBase)?[`grid-row:span ${h.restBase} / span ${h.restBase}`]:null),v("row-start",h=>{let m=Me(h.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-row-start:${m}`]}),v("row-end",h=>{let m=Me(h.restBase,{keywords:{auto:"auto"}});return m===null?null:[`grid-row-end:${m}`]}),v("row",h=>{if(h.restBase==="auto")return["grid-row:auto"];let m=V(h.restBase);return m?[`grid-row:${m.value}`]:null}),v("gap",t(["gap"],{})),v("gap-x",t(["column-gap"],{})),v("gap-y",t(["row-gap"],{})),v("space-x",h=>{let m=it(h.restBase,e.spacing);return m===null?null:{decls:[`margin-left:${h.negative?Qe(m):m}`],childSelector:zt,keyframes:null}}),v("space-y",h=>{let m=it(h.restBase,e.spacing);return m===null?null:{decls:[`margin-top:${h.negative?Qe(m):m}`],childSelector:zt,keyframes:null}}),v("divide-x",h=>h.restBase===""?{decls:["border-left-width:1px"],childSelector:zt,keyframes:null}:/^\d+$/.test(h.restBase)?{decls:[`border-left-width:${h.restBase}px`],childSelector:zt,keyframes:null}:null),v("divide-y",h=>h.restBase===""?{decls:["border-top-width:1px"],childSelector:zt,keyframes:null}:/^\d+$/.test(h.restBase)?{decls:[`border-top-width:${h.restBase}px`],childSelector:zt,keyframes:null}:null),v("divide",h=>{let m=jr(h.restStem,h.modifier,e.colors,e.borderColor);return m===null?null:{decls:[`border-color:${m}`],childSelector:zt,keyframes:null}}),v("columns",h=>{let m=Me(h.restBase,{keywords:{auto:"auto"}});return m===null?null:[`columns:${m}`]})],b=[];for(let h of p)b.push(h);for(let h of r("p","padding",{}))b.push(h);for(let h of r("m","margin",{negative:!0,keywords:{auto:"auto"}}))b.push(h);let f=[v("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),v("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),v("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),v("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),v("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),v("max-w",h=>{if(h.negative)return null;let m=/^screen-(.+)$/.exec(h.restBase);if(m&&e.screens[m[1]])return[`max-width:${e.screens[m[1]]}`];let g=e.maxWidth[h.restBase];if(g!==void 0)return[`max-width:${g}`];let x=it(h.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return x===null?null:[`max-width:${x}`]}),v("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),v("text",c),v("text",s(["color"],e.textColor)),v("font",n(["font-weight"],e.fontWeight,{},(h,m)=>m==="number"||m===null&&/^\d+$/.test(h)?h:null)),v("font",n(["font-family"],e.fontFamily,{},(h,m)=>m==="family-name"||m==="generic-name"||m===null?h:null)),v("leading",h=>{let m=e.lineHeight[h.restBase];if(m!==void 0)return[`line-height:${m}`];let g=it(h.restBase,e.spacing,{fractions:!1});return g===null?null:[`line-height:${g}`]}),v("tracking",n(["letter-spacing"],e.letterSpacing,{negative:!0},null)),v("line-clamp",h=>{let m=Me(h.restBase);return m===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${m}`]}),v("indent",t(["text-indent"],{negative:!0})),v("decoration",s(["text-decoration-color"],{})),v("decoration",h=>{if(h.restBase==="auto")return["text-decoration-thickness:auto"];if(h.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(h.restBase))return[`text-decoration-thickness:${h.restBase}px`];let m=V(h.restBase);return m&&(m.type==="length"||m.type===null&&us(m.value))?[`text-decoration-thickness:${m.value}`]:null}),v("underline-offset",h=>{if(/^\d+$/.test(h.restBase))return[`text-underline-offset:${h.restBase}px`];let m=V(h.restBase);return m?[`text-underline-offset:${m.value}`]:null}),v("bg",s(["background-color"],e.backgroundColor)),v("bg",h=>{let m=V(h.restBase);return m?m.type==="url"||m.type==="image"||/^url\(/.test(m.value)?[`background-image:${m.value}`]:m.type==="length"||m.type==="size"?[`background-size:${m.value}`]:m.type==="position"?[`background-position:${m.value}`]:null:null}),v("from",u("from")),v("via",u("via")),v("to",u("to")),v("border",i(["border-width"])),v("border",s(["border-color"],e.borderColor)),v("border-x",i(["border-left-width","border-right-width"])),v("border-x",s(["border-left-color","border-right-color"],e.borderColor)),v("border-y",i(["border-top-width","border-bottom-width"])),v("border-y",s(["border-top-color","border-bottom-color"],e.borderColor)),v("border-t",i(["border-top-width"])),v("border-t",s(["border-top-color"],e.borderColor)),v("border-r",i(["border-right-width"])),v("border-r",s(["border-right-color"],e.borderColor)),v("border-b",i(["border-bottom-width"])),v("border-b",s(["border-bottom-color"],e.borderColor)),v("border-l",i(["border-left-width"])),v("border-l",s(["border-left-color"],e.borderColor)),v("border-spacing",t(["border-spacing"],{})),v("rounded",n(["border-radius"],e.borderRadius,{},null)),v("rounded-t",n(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),v("rounded-r",n(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),v("rounded-b",n(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),v("rounded-l",n(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),v("rounded-tl",n(["border-top-left-radius"],e.borderRadius,{},null)),v("rounded-tr",n(["border-top-right-radius"],e.borderRadius,{},null)),v("rounded-br",n(["border-bottom-right-radius"],e.borderRadius,{},null)),v("rounded-bl",n(["border-bottom-left-radius"],e.borderRadius,{},null)),v("outline",h=>{if(/^\d+$/.test(h.restBase))return[`outline-width:${h.restBase}px`];let m=V(h.restBase);return m&&(m.type==="length"||m.type===null&&us(m.value))?[`outline-width:${m.value}`]:null}),v("outline",s(["outline-color"],{})),v("outline-offset",h=>{let m=null;if(/^\d+$/.test(h.restBase))m=`${h.restBase}px`;else{let g=V(h.restBase);g&&(m=g.value)}return m===null?null:[`outline-offset:${h.negative?Qe(m):m}`]}),v("shadow",n(["box-shadow"],e.boxShadow,{},(h,m)=>m===null||m==="shadow"?h:null)),v("ring",h=>{let m=null;return h.restBase===""?m="3px":/^\d+$/.test(h.restBase)&&(m=`${h.restBase}px`),m===null?null:[`box-shadow:0 0 0 ${m} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),v("ring",s(["--tw-ring-color"],{})),v("opacity",h=>{let m=ps(h.restBase);return m===null?null:[`opacity:${m}`]}),v("blur",h=>{let m=en(h.restBase===""?"DEFAULT":h.restBase,e.blur,null);return m===null?null:[`filter:blur(${Fr(m)})`]}),v("brightness",o("filter","brightness",!0)),v("contrast",o("filter","contrast",!0)),v("saturate",o("filter","saturate",!0)),v("hue-rotate",a("filter","hue-rotate")),v("drop-shadow",h=>{let m=en(h.restBase===""?"DEFAULT":h.restBase,e.dropShadow,null);return m===null?null:[`filter:drop-shadow(${Fr(m)})`]}),v("backdrop-blur",h=>{let m=en(h.restBase===""?"DEFAULT":h.restBase,e.blur,null);return m===null?null:[`backdrop-filter:blur(${Fr(m)})`]}),v("backdrop-brightness",o("backdrop-filter","brightness",!0)),v("backdrop-contrast",o("backdrop-filter","contrast",!0)),v("backdrop-saturate",o("backdrop-filter","saturate",!0)),v("backdrop-opacity",o("backdrop-filter","opacity",!0)),v("transition",h=>{let m=jv[h.restBase===""?"DEFAULT":h.restBase];if(m===void 0){let g=V(h.restBase);return g?[`transition-property:${g.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${m}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),v("duration",h=>{if(/^\d+$/.test(h.restBase))return[`transition-duration:${h.restBase}ms`];let m=V(h.restBase);return m?[`transition-duration:${m.value}`]:null}),v("delay",h=>{if(/^\d+$/.test(h.restBase))return[`transition-delay:${h.restBase}ms`];let m=V(h.restBase);return m?[`transition-delay:${m.value}`]:null}),v("ease",n(["transition-timing-function"],e.transitionTimingFunction,{},null)),v("animate",h=>{if(h.restBase==="none")return["animation:none"];let m=zv[h.restBase];if(m)return{decls:[`animation:${m[0]}`],childSelector:null,keyframes:m[1]};let g=V(h.restBase);return g?[`animation:${g.value}`]:null}),v("translate-x",h=>{let m=it(h.restBase,e.spacing,{keywords:{full:"100%"}});return m===null?null:[`--tw-translate-x:${h.negative?Qe(m):m}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),v("translate-y",h=>{let m=it(h.restBase,e.spacing,{keywords:{full:"100%"}});return m===null?null:[`--tw-translate-y:${h.negative?Qe(m):m}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),v("rotate",a("rotate",null)),v("scale",h=>{let m=ps(h.restBase);return m===null?null:[`scale:${m}`]}),v("scale-x",h=>{let m=ps(h.restBase);return m===null?null:[`scale:${m} 1`]}),v("scale-y",h=>{let m=ps(h.restBase);return m===null?null:[`scale:1 ${m}`]}),v("skew-x",a("transform","skewX")),v("skew-y",a("transform","skewY")),v("cursor",h=>{if(Nv.has(h.restBase))return[`cursor:${h.restBase}`];let m=V(h.restBase);return m?[`cursor:${m.value}`]:null}),v("will-change",h=>{let m=V(h.restBase);return m?[`will-change:${m.value}`]:null}),v("caret",s(["caret-color"],{})),v("accent",s(["accent-color"],{})),v("placeholder",s(["color"],{})),v("fill",s(["fill"],{})),v("stroke",s(["stroke"],{})),v("stroke",h=>{if(/^\d+$/.test(h.restBase))return[`stroke-width:${h.restBase}`];let m=V(h.restBase);return m&&(m.type==="length"||m.type==="number"||m.type===null&&us(m.value))?[`stroke-width:${m.value}`]:null}),v("aspect",h=>{let m=V(h.restBase);return m?[`aspect-ratio:${m.value}`]:null}),v("object",h=>{let m=V(h.restBase);return m?[`object-position:${m.value}`]:null}),v("content",h=>{let m=V(h.restBase);return m?[`content:${m.value}`]:null}),v("align",h=>{let m=V(h.restBase);return m?[`vertical-align:${m.value}`]:null}),v("list",h=>{let m=V(h.restBase);return m?[`list-style-type:${m.value}`]:null})];for(let h of f)b.push(h);let y=new Map,w=0;for(let[h,m]of Object.entries(Lv))y.set(h,{decls:m.split(";"),childSelector:null,keyframes:null,order:w++});for(let h of b)h.order=w++;let A=h=>{let m=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(h);return m?{decls:[`${m[1]}:${m[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:w}:null};return{match:h=>{if(!h.negative&&!h.modifier){let m=y.get(h.base);if(m)return m}for(let m of b){let g=null;if(h.base===m.prefix?g="":h.base.startsWith(`${m.prefix}-`)&&(g=h.base.slice(m.prefix.length+1)),g===null)continue;let x=h.stem===m.prefix?"":h.stem.startsWith(`${m.prefix}-`)?h.stem.slice(m.prefix.length+1):g,T=m.fn({raw:h.raw,variants:h.variants,important:h.important,negative:h.negative,base:h.base,stem:h.stem,modifier:h.modifier,restBase:g,restStem:x});if(T!==null)return Array.isArray(T)?{decls:T,childSelector:null,keyframes:null,order:m.order}:{decls:T.decls,childSelector:T.childSelector,keyframes:T.keyframes,order:m.order}}return h.base.startsWith("[")?A(h.base):null}}};var da=e=>{let t="";for(let s=0;s<e.length;s++){let n=e[s];s===0&&/\d/.test(n)?t+=`\\3${n} `:/[a-zA-Z0-9_-]/.test(n)?t+=n:t+=`\\${n}`}return t},Vr={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},lm={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},cm={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},dm=e=>{let t=s=>parseInt(e[s]??"",10)||0;return(s,n)=>{let r=[],i="",o=[],a=0;for(let p of s){if(Vr[p]!==void 0){i+=Vr[p];continue}if(lm[p]!==void 0){i+=lm[p];continue}if(e[p]!==void 0){o.push(`(min-width: ${e[p]})`),a=Math.max(a,t(p));continue}if(p.startsWith("max-")&&e[p.slice(4)]!==void 0){let b=p.slice(4);o.push(`(max-width: ${parseInt(e[b]??"",10)-.02}px)`),a=Math.max(a,1e5+(1e5-t(b)));continue}if(cm[p]!==void 0){let[b,f]=cm[p];o.push(b),a=Math.max(a,f);continue}if(p==="dark"){r.push(":root.dark");continue}if(p==="ltr"||p==="rtl"){r.push(`[dir="${p}"]`);continue}if(p.startsWith("group-")){let b=Vr[p.slice(6)];if(b===void 0)return null;r.push(`.group${b}`);continue}if(p.startsWith("peer-")){let b=Vr[p.slice(5)];if(b===void 0)return null;r.push(`.peer${b} ~`);continue}if(p.startsWith("aria-")){let b=p.slice(5);b.startsWith("[")&&b.endsWith("]")?i+=`[aria-${ds(b.slice(1,-1))}]`:i+=`[aria-${b}="true"]`;continue}if(p.startsWith("data-")){let b=p.slice(5);b.startsWith("[")&&b.endsWith("]")?i+=`[data-${ds(b.slice(1,-1))}]`:i+=`[data-${b}]`;continue}if(p.startsWith("[")&&p.endsWith("]")){let b=ds(p.slice(1,-1));if(!b.includes("&"))return null;let f=`.${da(n)}${i}`,y=b.replaceAll("&",f);return{selector:r.length?`${r.join(" ")} ${y}`:y,medias:o,weight:a}}return null}let c=`.${da(n)}${i}`;return{selector:r.length?`${r.join(" ")} ${c}`:c,medias:o,weight:a}}};var Ur=e=>{let t=new Map,s=new Set;for(let i of e){i.keyframes&&s.add(i.keyframes);let o=i.medias.join(" and "),a=t.get(o);a||t.set(o,a={weight:i.weight,rules:[]}),a.weight=Math.max(a.weight,i.weight),a.rules.push(i)}let n=Array.from(t.entries()).sort((i,o)=>i[0]===""?-1:o[0]===""?1:i[1].weight-o[1].weight||(i[0]<o[0]?-1:1)),r=[...Array.from(s).sort()];for(let[i,o]of n){o.rules.sort((c,u)=>c.order-u.order||(c.cls<u.cls?-1:c.cls>u.cls?1:0));let a=o.rules.map(c=>{let u=c.important?c.decls.map(p=>`${p} !important`).join(";"):c.decls.join(";");return`${c.selector}{${u}}`});i===""?r.push(...a):r.push(`@media ${i}{${a.join("")}}`)}return r.join(`
`)};var Fv=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,Br=e=>typeof e=="string"&&Fv.test(e.trim()),ua=(e={})=>{let t={};for(let[s,n]of Object.entries(e?.color??{}))Br(n)&&(t[s]=`var(--color-${s})`);for(let[s,n]of Object.entries(e?.text??{}))s==="color"||t[s]||!Br(n)||(t[s]=`var(--text-${s})`);return t},Vv=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"&&/^[\d.]+(?:rem|px|em)$/.test(n.trim())&&(t[s]=`var(--text-${s})`);return t},ot=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),um={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:ot("surface"),accent:ot("accent"),inverse:ot("inverse"),primary:ot("primary"),secondary:ot("secondary"),success:ot("success"),danger:ot("danger"),warning:ot("warning"),info:ot("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Uv={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},je={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Uv,...um},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},tn=(e,t,s=()=>!0)=>{let n={};for(let[r,i]of Object.entries(e??{}))typeof i=="string"&&s(r,i)&&(n[r]=`var(--${t}-${r})`);return n},Bv=e=>{let t={};for(let[s,n]of Object.entries(e))typeof n=="string"&&!s.startsWith("on-")&&!e[`on-${s}`]&&(t[`on-${s}`]=`var(--color-on-${s})`);return t},qv=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"?t[s]=n:typeof n=="number"&&(t[s]=String(n));return t},sn=(e={},t={})=>{let s=t.palette===void 0?null:t.palette,n=ua(e),r=ua({color:e?.color}),i=s!==null?{...s,...je.colors}:{...je.colors};for(let[o,a]of Object.entries({...n,...Bv(r)})){let c=i[o];i[o]=c&&typeof c=="object"?{...c,DEFAULT:a}:a}return{...je,screens:{...je.screens,...qv(e?.screens)},colors:i,spacing:{...je.spacing,...tn(e?.spacing,"spacing")},borderRadius:{...je.borderRadius,...tn(e?.radius,"radius")},boxShadow:{...je.boxShadow,...tn(e?.shadow,"shadow")},lineHeight:{...je.lineHeight,...tn(e?.leading,"leading")},fontSize:{...je.fontSize,...Vv(e?.text)},fontFamily:{...je.fontFamily,...tn(e?.font,"font",(o,a)=>o!=="google"&&o!=="size"&&!/^\d/.test(a)&&!Br(a))}}};var pa=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var pm=(e={})=>{let t=e.theme===void 0?sn():e.theme,s=e.safelist===void 0?[]:e.safelist,n=am(t),r=dm(t.screens),i=new Map,o=u=>{if(i.has(u))return i.get(u)??null;let p=a(u);return i.set(u,p),p},a=u=>{let p=aa(u);if(!p)return null;let b=n.match(p);if(!b)return null;let f=r(p.variants,u);return f?{cls:u,selector:b.childSelector!==null?f.selector+b.childSelector:f.selector,medias:f.medias,weight:f.weight,decls:b.decls,order:b.order,important:p.important,keyframes:b.keyframes===null?void 0:b.keyframes}:null};return{compile:o,generate:(u=[])=>{let p=[],b=[],f=[],y=new Set;for(let w of[...s,...u]){if(y.has(w))continue;y.add(w);let A=o(w);A?(p.push(w),f.push(A)):b.push(w)}return{css:Ur(f),matched:p,unknown:b}},stringify:Ur,theme:t}};var hm=(e,t={})=>{let s=t.doc??globalThis.document,n=t.raf??(S=>requestAnimationFrame(S)),r=t.preflight??!0,i=new Set,o=[],a=null,c=!1,u=null,p=()=>a||(a=s.querySelector("style[data-tw-runtime]"),a||(a=s.createElement("style"),a.setAttribute("data-tw-runtime",""),s.head.appendChild(a)),a),b=()=>{c=!1;let S=e.stringify(o),R=r?`${pa}
${S}`:S;p().textContent=R},f=()=>{c||(c=!0,n(b))},y=S=>{if(i.has(S))return;i.add(S);let R=e.compile(S);R?(o.push(R),f()):/[:[/]/.test(S)&&/[a-z]/i.test(S)&&!/^[a-z]+\/[a-z.+-]+$/.test(S)&&console.warn(`[tw] unknown class: ${S}`)},w=S=>{for(let R of S)y(R)},A=S=>{if(S.classList)for(let R of S.classList)y(R)},I=S=>{if(A(S),S.querySelectorAll)for(let R of S.querySelectorAll("[class]"))A(R)},h=S=>{for(let R of S)if(R.type==="attributes")A(R.target);else for(let B of R.addedNodes)B.nodeType===1&&I(B)},m={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},g=typeof WeakSet<"u"?new WeakSet:null,x=S=>{!S||g?.has(S)||(g?.add(S),I(S),u?.observe(S,m))};return{start:()=>{typeof MutationObserver<"u"&&(u=new MutationObserver(h)),x(s.documentElement),f()},stop:()=>{u?.disconnect(),u=null},addClasses:w,flush:b,seen:i,unknown:()=>[...i].filter(S=>!e.compile(S))}};var qr=class{runtime=null;start(t){if(this.runtime!==null)return;let s=pm({theme:sn(t)}),n=hm(s);n.start(),this.runtime=n}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await La(Gh,{adapters:[new Or],stores:new zr,utilities:new qr});
