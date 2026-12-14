import{a as L}from"./chunk-XHBKEZFK.js";import{a as fl}from"./chunk-PQLN4WFH.js";import{D as kn,U as ml,V as hl,a as $n,b as yi,c as xt,d as al,e as fe,n as ye,na as Se,o as Ce,oa as et,pa as pt,q as ne,qa as vi,ra as gl,s as ll,sa as bl,ta as yl,ua as U,x as cl}from"./chunk-QQZORAX5.js";import"./chunk-CHXKOOYW.js";import{a as Le,b as J,c as ve,d as vl,e as Xt,f as es,g as mt,h as ts,i as Ps,j as _n,k as ss,m as Sn,n as An}from"./chunk-QKSUKRBA.js";import{A as nl,B as fi,D as rl,E as gi,F as il,G as ol,I as he,J as bi,K as z,L as xn,M as O,O as dl,P as ul,Q as pl,a as Va,b as qe,c as Ua,d as vt,e as Ba,f as qa,h as Ze,i as Cs,j as Qt,k as Jt,l as Wa,m as Ha,n as Ka,o as Ya,p as vn,q as wn,r as mi,s as wt,t as Za,u as Xa,v as el,w as hi,x as tl,y as sl}from"./chunk-RFL4HUUX.js";import{a as Ms,b as Os,c as ut,i as Xe,j as pi,k as bn,l as yn,m as Ga,n as Qa,o as Ja}from"./chunk-YBI3YIHO.js";import{e as ui}from"./chunk-OFOOFRPD.js";import{a as Tn,b as ns}from"./chunk-VR6YN223.js";import{a as ja,d,e as Re,f as za,g as di,n as D,q as l,r as Es,t as Fa,w as j,x as k,y as Gt}from"./chunk-JYYIOWKR.js";import{a as _e}from"./chunk-HYY52EYC.js";import{ia as Ot,oa as Zt}from"./chunk-EMLM7U7G.js";import"./chunk-SQE76S5B.js";var wi=class{values={};string(t){let s=this.values[t];return typeof s=="string"?s:void 0}flag(t){return this.values[t]===!0}list(t){let s=this.values[t];return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}},xi=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new wi;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let s=t.locales??[];if(this.locales=s.length>0?[...s]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=ui(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let n={};n.main={};let r=t.stores??{};for(let o of Object.keys(r))n[o]=r[o]??{};this.stores=n,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let i=t.profiles??{};for(let o of Object.keys(i))if(!/^[a-z][a-z0-9-]*$/.test(o))throw new Error(`The profile name "${o}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=i,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},wl=e=>new xi(e);var $t=(e,t,s)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,s),()=>e.removeEventListener?.(t,s);if(typeof e.on=="function"){let n=e.on(t,s);return typeof n=="function"?n:()=>{}}throw new TypeError("port has no addEventListener or on")};var ef=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},n=JSON.parse(JSON.stringify(e)??"{}");if(typeof n=="object"&&n!==null&&!Array.isArray(n)){let r=n;for(let i of Object.keys(r))t[i]=r[i]}return t},tf=e=>{let t=new Error(e.message);t.name=e.name;for(let s of Object.keys(e))s!=="name"&&s!=="message"&&Reflect.set(t,s,e[s]);return t},In=e=>e.data,xl=(e,t)=>({dispose:$t(e,"message",n=>{let r=In(n);if(typeof r!="object"||r===null)return;let i=r;if(i.kind!=="request"||typeof i.id!="string"||typeof i.name!="string")return;let o=i.id,a=i.name,c=i.payload,u=f=>e.postMessage(f),p=t[a];if(typeof p!="function"){u({kind:"response",id:o,ok:!1,error:{name:"Error",message:"unknown request"}});return}let b={progress:f=>e.postMessage({kind:"progress",id:o,value:f})};Promise.resolve().then(()=>p(c,b)).then(f=>u({kind:"response",id:o,ok:!0,value:f}),f=>u({kind:"response",id:o,ok:!1,error:ef(f)}))})}),Dn=(e,t={})=>{let s=t.timeoutMs??5e3,n=t.idPrefix??"",r=0,i=!1,o=new Map,a=A=>{let I=o.get(A);if(I)return o.delete(A),I.timer!==null&&clearTimeout(I.timer),I},c=$t(e,"message",A=>{let I=In(A);if(typeof I!="object"||I===null)return;let m=I;if(typeof m.id!="string")return;if(m.kind==="progress"){let g=o.get(m.id);g&&g.onProgress?.(m.value);return}if(m.kind!=="response")return;let h=a(m.id);h&&(m.ok?h.resolve(m.value):h.reject(tf(m.error??{name:"Error",message:"the request failed"})))}),u=()=>{if(i)return;i=!0;let A=[...o.values()];o.clear();for(let I of A)I.timer!==null&&clearTimeout(I.timer),I.reject(new Error(`rpc: closed with request "${I.name}" in flight`));c()},p=$t(e,"error",u),b=$t(e,"messageerror",u),f=(A,I,m={})=>{if(i)return Promise.reject(new Error(`rpc: request "${A}" sent after close`));let h=`${n}${r++}`,g=m.timeoutMs??s;return new Promise((x,T)=>{let C={name:A,resolve:x,reject:T,timer:null,onProgress:m.onProgress};g>0&&(C.timer=setTimeout(()=>{let S=a(h);S&&S.reject(new Error(`rpc: request "${A}" timed out after ${g}ms`))},g)),o.set(h,C);try{e.postMessage({kind:"request",id:h,name:A,payload:I},m.transfer)}catch(S){let R=a(h);R&&R.reject(S instanceof Error?S:new Error(String(S)))}})},y=(A,I,m={})=>{e.postMessage({kind:"request",id:`${n}${r++}`,name:A,payload:I},m.transfer)},w=()=>{p(),b()};return{request:f,post:y,close:()=>{u(),w()}}},En=(e,t)=>{let s=[],n=new Map,r=!1,i=0;for(let a of Object.keys(t)){let c=t[a];c!==void 0&&(n.set(a,c),s.push(c.on(u=>{r||e.postMessage({kind:"event",event:a,value:u})})))}let o=$t(e,"message",a=>{let c=In(a);if(typeof c!="object"||c===null)return;let u=c;if(u.kind!=="event"||typeof u.event!="string")return;let p=n.get(u.event);if(!p){i++;return}r=!0;try{p.emit(u.value)}finally{r=!1}});return{dispose:()=>{o();for(let a of s)a()},ignored:()=>i}},Rs=(e,t,s,n)=>{let r=n.owner,i=[],o=!0;r&&i.push(s.subscribe(c=>{if(o){o=!1;return}e.postMessage({kind:"mirror",signal:t,value:c})}));let a=$t(e,"message",c=>{let u=In(c);if(typeof u!="object"||u===null)return;let p=u;if(p.signal===t){if(r&&p.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:s.peek()});return}!r&&p.kind==="mirror"&&(s.value=p.value)}});return i.push(a),r||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let c of i)c()}}};var sf=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","messages.onSend","stores.event","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var $l=new WeakMap,kl=null,Cn=(e=3e3)=>new Promise(t=>{let s=Date.now(),n=()=>{let r=globalThis.carlos;if(r!==void 0){let i=$l.get(r);if(i!==void 0){kl=i,t(i.carlos);return}let o=Dn(r.port),a={};for(let f of sf)a[f]=_e();En(r.port,a);let c=null,p={present:!0,ready:o.request("app.info",[]).then(f=>(f!==null&&typeof f=="object"&&(c=f),f)),can:f=>c!==null&&Array.isArray(c.capabilities)&&c.capabilities.includes(f),request:(f,y)=>o.request(f,y===void 0?[]:y),on:(f,y)=>a[f]?.on(y)??(()=>{}),port:r.port},b={port:r.port,carlos:p};$l.set(r,b),kl=b,t(p)}else Date.now()-s>e?t(null):setTimeout(n,20)};n()});var Mn=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},nf=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),On=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(s=>s+s).join(""):null},is=(e,t,s)=>{let[n,r]=[Mn(e),Mn(t)];return nf(n.map((i,o)=>i*s+r[o]*(1-s)))},os=e=>{let t=i=>{let o=i/255;return o<=.03928?o/12.92:((o+.055)/1.055)**2.4},[s,n,r]=Mn(e);return .2126*t(s)+.7152*t(n)+.0722*t(r)},rs=(e,t)=>{let[s,n]=[os(e),os(t)].sort((r,i)=>i-r);return(s+.05)/(n+.05)};var $i=(e,t,s)=>{for(let n=.5;n<=1;n+=.02){let r=is(e,t,n);if(rs(r,t)>=s)return r}return e},_l=(e,t)=>{let[s,n,r]=Mn(e);return`rgba(${s}, ${n}, ${r}, ${t})`},rf=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),of=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),ki=(e,t="calm")=>{let s=e.roles??{},n=s.ground??e.ground??"";if(t==="bold"){let r=s.text??e.ink??"",i=os(n)<.03?s.accent??e.accent??r:r;return{layer:i,layerText:n,layerText2:$i(n,i,4.5),layerQuiet:is(n,i,.1),layerPrimary:n,onLayerPrimary:i}}return e.scheme==="light"||os(n)>.4?of:rf},Sl=(e,t,s="calm")=>{let{ground:n,ink:r,accent:i,scheme:o}=e,a=p=>is(r,n,p),c=rs(n,i)>=4.5?n:["#ffffff","#000000"].sort((p,b)=>rs(b,i)-rs(p,i))[0],u={ground:n,bar:a(.025),pane:a(.04),surface:a(.06),chrome:a(.09),raised:a(.11),field:is("#000000",n,o==="dark"?.12:.05),hover:a(.14),scrim:_l(is("#000000",n,.7),.6),text:r,text2:$i(r,n,4.5),text3:$i(r,n,3),accent:i,onAccent:c,accentSoft:_l(i,.2),accentText:rs(i,n)>=4.5?i:r,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...u,...ki({...e,roles:u},s)}};var Ls=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),Al="cobalt";var Tl=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var af=(e,t="calm")=>{let s=Ls[e.scheme==="dark"?"night":"day"].roles;return Sl(e,{secure:s.secure,warning:s.warning,danger:s.danger,shadow1:s.shadow1,shadow2:s.shadow2,shadow3:s.shadow3,shadow4:s.shadow4},t)},Pn=(e,t={})=>{let s=(typeof e=="string"?Ls[e]:void 0)??Ls[Al],n=t.layers==="bold"?"bold":"calm",r=On(t.ground),i=On(t.ink),o=On(t.accent);if(r===null&&i===null&&o===null)return{...s,roles:{...s.roles,...ki(s,n)}};let a={scheme:r===null?s.scheme:os(r)>.35?"light":"dark",ground:r??s.ground,ink:i??s.ink,accent:o??i??s.accent};return{...s,...a,roles:af(a,n)}};var Rn=e=>{let t=e.roles,s=r=>t[r]??"",n=Object.fromEntries(Object.entries(Tl).map(([r,i])=>["app-"+r,e.apps[i]??i]));return{name:"carlos-"+e.id,canvas:{background:s("ground"),backdrop:s("scrim")},text:{color:s("text"),secondary:s("text2"),muted:s("text3"),accent:s("accentText")},color:{primary:s("accent"),"on-primary":s("onAccent"),"primary-soft":s("accentSoft"),bar:s("bar"),pane:s("pane"),surface:s("surface"),chrome:s("chrome"),raised:s("raised"),field:s("field"),hover:s("hover"),layer:s("layer"),"layer-text":s("layerText"),"layer-text-secondary":s("layerText2"),"layer-quiet":s("layerQuiet"),"layer-primary":s("layerPrimary"),"on-layer-primary":s("onLayerPrimary"),success:s("secure"),warning:s("warning"),danger:s("danger"),...e.apps,...n},border:{color:s("hover"),width:"1px"},shadow:{1:s("shadow1"),2:s("shadow2"),3:s("shadow3"),4:s("shadow4"),field:"none",box:s("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":s("hover"),"checked-track-background":s("accent"),"thumb-background":s("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":s("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:s("text2"),"hover-color":s("text"),"hover-background":s("hover"),"selected-background":s("accent"),"selected-color":s("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":s("text3"),shadow:"none","focus-shadow":"none","focus-background":s("field"),transition:"none"},search:{background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","icon-color":s("text3"),placeholder:s("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:s("hover"),color:s("text"),"default-hover-background":s("chrome"),"primary-background":s("accent"),"primary-border-color":s("accent"),"primary-color":s("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":s("text"),"track-background":s("hover")},"empty-state":{gap:"0",padding:"16px",color:s("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:s("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":s("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":s("text3"),"hover-background":s("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:s("raised"),"border-width":"0","text-gap":"2px","label-color":s("text"),"description-color":s("text2"),"control-gap":"12px"}}}};var $x=new Map(Object.entries(Ls.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var lf=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],cf=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],df=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],uf={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},Il=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,n=e<600?"phone":"desktop",r=e<600?"compact":e<1200?"medium":"expanded";return{mode:n,size:r,width:e,height:t,input:{touch:s,keyboard:!s,pointer:!s}}},pf={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},mf=Pn("night"),hf={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},ff=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],gf={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},bf={present:!0,level:76,charging:"no"},yf=e=>{let t=e,s=new Set;return{get value(){return t},set value(n){if(!Object.is(t,n)){t=n;for(let r of[...s])r(t)}},peek:()=>t,subscribe:n=>(s.add(n),n(t),()=>s.delete(n))}},vf=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",Dl=({id:e,name:t,kind:s=vf(e),answers:n={}})=>{let r=globalThis;if(r.carlos!==void 0||globalThis.top!==globalThis.self)return null;let o=typeof r.__carlosDev=="object"&&r.__carlosDev!==null?r.__carlosDev:{},a="carlos:game:"+e+":save",c="carlos:game:"+e+":progress",u=new Map,p=$=>{try{let M=globalThis.localStorage?.getItem($);if(M!==void 0)return M}catch{}return u.get($)??null},b=($,M)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem($,M);return}}catch{}u.set($,M)},f={id:e,name:t,version:"dev",capabilities:[],window:typeof o.window=="string"?o.window:"dev-window",resumed:o.resumed===!0},y={...pf},w={layout:"lines",marks:"square"},A={top:44,bottom:62},I={name:"Alan"},m={messages:"names",task:"title",weather:!0,music:!0,live:!0},h=ff.map($=>({...$})),g=JSON.parse(JSON.stringify(hf)),x=JSON.parse(JSON.stringify(gf)),T={...bf},C={online:!0,wifi:!0,cell:!0},S={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},R=S,W=$=>S.playing?S.position+($-S.at)/1e3:S.position,q=()=>R===null?null:{...S},ke=()=>({theme:{...y},options:{...w},insets:{...A},person:{...I},now:Date.now()}),se={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},ee=()=>({...se,figures:se.figures.map($=>({...$}))}),re=($,M)=>{let F=Array.isArray($)?$:[$];return String(F[M])},le=$=>($==="pause"?se.state="paused":$==="resume"&&(se.state="recording"),ee()),Oe=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],Pe=40,E=()=>Oe.map($=>$.action===null?{...$}:{...$,action:{...$.action}}),N=($,M)=>{let F=Oe[0];return F!==void 0&&F.action!==null&&$==="fitness"&&M==="count"&&(Pe+=20,F.text="6,240 steps \xB7 "+String(Pe)+" push-ups"),E()},V=[],ce=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],yt=$=>({...$,tags:[...$.tags]}),Oa=$=>({...yt($),paths:[$.name],missing:!1}),li=[],ct=$=>{let M=Array.isArray($)?$[0]:$;return typeof M=="object"&&M!==null&&!Array.isArray(M)?M:{}},Ss=new Map,Kh=$=>{if(typeof $!="string")throw new Error("nothing to write");let M=atob($),F=new Uint8Array(M.length);for(let X=0;X<M.length;X+=1)F[X]=M.charCodeAt(X);return F},Yh=$=>{let M="";for(let F of $)M+=String.fromCharCode(F);return btoa(M)};Ss.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Ss.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let Gh={"app.info":()=>({...f}),"system.battery":()=>({...T}),"system.network":()=>({...C}),notify:()=>null,"lock.info":()=>({theme:{...y},privacy:{...m},pinRequired:!1,now:Date.now()}),"lock.lines":()=>h,"lock.glance":()=>g,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>q(),"lock.music.toggle":()=>{let $=Date.now();return Object.assign(S,{position:W($),at:$,playing:!S.playing}),q()},"lock.music.next":()=>q(),"lock.music.previous":()=>q(),"lock.workout":()=>ee(),"lock.workout.control":$=>le(re($,0)),"lock.live":()=>E(),"lock.live.action":$=>N(re($,0),re($,1)),"home.info":()=>ke(),"home.lines":()=>h,"home.apps":()=>x,"home.music":()=>q(),"home.music.toggle":()=>{let $=Date.now();return Object.assign(S,{position:W($),at:$,playing:!S.playing}),q()},"home.music.next":()=>q(),"home.music.previous":()=>q(),"home.workout":()=>ee(),"home.workout.control":$=>le(re($,0)),"home.live":()=>E(),"home.live.action":$=>N(re($,0),re($,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":$=>(typeof document<"u"&&(document.title=String($)),null),"games.save":$=>(b(a,JSON.stringify($)),!0),"games.load":()=>{let $=p(a);if($===null)return null;try{return{data:JSON.parse($),intact:!0}}catch{return null}},"games.progress":$=>(b(c,JSON.stringify($)),!0),"games.progressRead":()=>{let $=p(c);if($===null)return null;try{return{progress:JSON.parse($),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":$=>{let M={tap:10,drop:30,win:80},F=globalThis.navigator;return typeof F?.vibrate=="function"&&F.vibrate(M[String($)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":$=>{let M=ct($),F=String(M.path??""),X=Ss.get(F);if(X===void 0)throw new Error("no such file");return M.as==="bytes"?{data:Yh(X)}:{text:new TextDecoder().decode(X)}},"files.write":$=>{let M=ct($),F=String(M.path??""),X=typeof M.text=="string"?new TextEncoder().encode(M.text):Kh(M.data);return Ss.set(F,X),!0},"files.stat":$=>{let M=String(ct($).path??""),F=Ss.get(M);return F===void 0?M.length===0||M.endsWith("/Projects")||M.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:F.length,mtime:Date.now()}},"media.pick":()=>({items:ce.slice(0,2).map(yt)}),"library.list":()=>({items:ce.map(yt),total:ce.length}),"library.search":$=>{let M=String(ct($).query??"").toLowerCase();return ce.filter(F=>F.title.toLowerCase().includes(M)||F.name.toLowerCase().includes(M)).map(yt)},"library.get":$=>{let M=ct($),F=typeof M.path=="string"?M.path.split("/").pop()??"":"",X=F.length>0?ce.find(dt=>dt.name===F):ce.find(dt=>dt.hash===String(M.hash??""));return X===void 0?null:Oa(X)},"library.thumbs":()=>({thumbs:[]}),"library.update":$=>{let M=ct($),F=ce.find(X=>X.hash===String(M.hash??""));if(F===void 0)throw new Error("no such asset");return typeof M.title=="string"&&(F.title=M.title),Array.isArray(M.tags)&&(F.tags=M.tags.map(String)),typeof M.notes=="string"&&(F.notes=M.notes),Oa(F)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":$=>{let M=String(ct($).hash??""),F=ce.find(X=>X.hash===M);return F!==void 0&&F.hasTranscript?{text:"A field recording."}:null},"library.transcribe":$=>{let M=String(ct($).hash??"");if(ce.find(Xh=>Xh.hash===M)===void 0)throw new Error("no such asset");let X="dev-transcribe-"+String(li.length+1),dt={id:X,hash:M,state:"done",pct:100};return li.push(dt),setTimeout(()=>Ts["library.transcribe"].emit({...dt}),0),{id:X}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:li.map($=>({...$}))}),"tasks.contribute":$=>{let M=ct($).tasks;return V=Array.isArray(M)?M.filter(F=>typeof F=="object"&&F!==null).map(F=>({...F})):[],!0},"tasks.contributed":()=>({tasks:V.map($=>({...$}))})},Pa=s==="home"?df:s==="lockscreen"?cf:["system.battery","system.theme","system.window"],As={},Qh={"lock.theme":y,"lock.lines":h,"lock.music":q(),"lock.workout":ee(),"lock.live":E(),"lock.glance":g,"home.info":ke(),"home.lines":h,"home.apps":x,"home.music":q(),"home.workout":ee(),"home.live":E(),"system.battery":T,"system.theme":mf,"system.window":Il()};for(let $ of Pa){let M=n[$];As[$]=yf(M===void 0?Qh[$]:M())}let Ra={};for(let $ of lf){let M=n[$]??Gh[$];Ra[$]=(...F)=>{console.info("carlos (dev):",$);let X=M===void 0?null:M(...F),dt=As[uf[$]??$];return dt!==void 0&&(dt.value=X),X}}let Ts={"lock.pin":_e(),"lock.wake":_e(),"app.paused":_e(),"app.resumed":_e(),"library.changed":_e(),"library.transcribe":_e(),"tasks.done":_e()},La=new MessageChannel,Is=La.port1,gn=La.port2,Ds=[xl(Is,Ra)];for(let $ of Pa){let M=As[$];M!==void 0&&Ds.push(Rs(Is,$,M,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let $=()=>{let M=As["system.window"];M!==void 0&&(M.value=Il())};globalThis.addEventListener("resize",$),Ds.push({dispose:()=>globalThis.removeEventListener("resize",$)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let $=()=>Ts[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",$),Ds.push({dispose:()=>document.removeEventListener("visibilitychange",$)})}Ds.push(En(Is,Ts));let ci=Dn(gn,{idPrefix:"dev:"}),Jh=ci.request("app.info",[]);r.carlos={present:!0,ready:Jh,can:()=>!0,request:($,M)=>ci.request($,M===void 0?[]:M),on:($,M)=>Ts[$]?.on(M)??(()=>{}),port:gn};let Na=($,M)=>{let F=As[$];F!==void 0?F.value=M:Ts[$]?.emit(M),$==="lock.theme"&&Object.assign(y,M)},Zh=()=>{for(let $ of Ds)try{$.dispose()}catch{}ci.close(),typeof Is.close=="function"&&Is.close(),typeof gn.close=="function"&&gn.close(),Reflect.get(globalThis,"carlos")===r.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:Na}),{emit:Na,close:Zh}};var wf=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},xf=e=>Rn(e),El=e=>{let t=Re(null),s=()=>{let i=t.value;if(!wf(i))return;Ua(xf(i)),Ba(i.scheme);let o=globalThis.document?.documentElement;o!==void 0&&(o.dataset.scheme=i.scheme,o.dataset.colors=i.id)},n=di(s);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",s,{once:!0});let r=Rs(e.port,"system.theme",t,{owner:!1});return()=>{n.dispose(),r.dispose()}};var _i=e=>e.replace(/\/+$/,""),Cl={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},Ml=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",Ln=class{entries=new Map;async read(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){this.entries.set(t,s)}async delete(t){let s=`${_i(t)}/`;for(let n of[...this.entries.keys()])(n===t||n.startsWith(s))&&this.entries.delete(n)}async list(t){let s=_i(t),n=s===""?"":`${s}/`,r=new Set;for(let o of this.entries.keys()){if(!o.startsWith(n))continue;let a=o.slice(n.length),c=a.indexOf("/");r.add(c<0?a:a.slice(0,c))}let i=[];for(let o of[...r].sort()){let a=`${s}/${o}`,c=this.entries.get(a);i.push({path:a,name:o,kind:c===void 0?"dir":"file",size:typeof c=="string"?c.length:c?.size??0,modified:0})}return i}async exists(t){if(this.entries.has(t))return!0;let s=`${_i(t)}/`;for(let n of this.entries.keys())if(n.startsWith(s))return!0;return!1}};var Ol=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",$f=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("").slice(0,24)},Nn=class{constructor(t,s){this.files=t,this.root=s}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let s=Ol(t.name??""),n=await $f(await t.arrayBuffer()),r=`${this.prefix(n)}.${s}`;return await this.files.exists(r)||await this.files.write(r,t),await this.files.write(`${this.prefix(n)}.md`,JSON.stringify({type:"asset",hash:n,ext:s,kind:Ml(s),mimeType:t.type||Cl[s]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${n}.${s}`}libraryHashFromUri(t){let s=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return s?s[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),s=[];for(let n of t){if(n.kind!=="file"||/\.(md|json)$/i.test(n.name))continue;let[r]=n.name.split("."),i=Ol(n.name);s.push({uri:`file:///media/_library/${n.name}`,hash:r,name:n.name,title:n.name,kind:Ml(i),ext:i,size:n.size,mimeType:Cl[i]||"application/octet-stream"})}return s}async readTranscript(t){let s=this.newHashSource(t),n=await this.files.read(`${this.prefix(s)}.transcript.json`);if(n===null)return null;try{return JSON.parse(n)}catch{return null}}async removeFromLibrary(t){let s=this.newHashSource(t);if(s==="")return 0;let n=`${s}.`,r=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),i=0;for(let o of r)o.name.startsWith(n)&&(await this.files.delete(o.path),i+=1);return i}importerFor(t){return null}async runImporter(){return null}};var tt=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},Ae=e=>typeof e=="string"?e:"",jn=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",kf=e=>{let t="";for(let s of e)t+=String.fromCharCode(s);return btoa(t)},_f=e=>{let t=atob(e),s=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)s[n]=t.charCodeAt(n);return s},Pl=async e=>{try{let s=tt(await e.ready).served;return typeof s=="number"?s:0}catch{return 0}},Rl=(e,t)=>{try{return e.can(t)}catch{return!1}},Ll=e=>({async read(t){try{let s=tt(await e.request("files.read",[{path:t,as:"text"}]));return typeof s.text=="string"?s.text:null}catch{return null}},async readBlob(t){try{let s=tt(await e.request("files.read",[{path:t,as:"bytes"}])),n=Ae(s.data);if(n==="")return null;let r=_f(n);return new Blob([r.buffer],{type:$n(jn(t))})}catch{return null}},async write(t,s){typeof s=="string"?await e.request("files.write",[{path:t,text:s}]):await e.request("files.write",[{path:t,data:kf(new Uint8Array(await s.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let s=tt(await e.request("files.list",[t]));return(Array.isArray(s.entries)?s.entries:[]).map(r=>{let i=tt(r),o=Ae(i.name),a=i.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${o}`,name:o,kind:a?"dir":"file",size:typeof i.size=="number"?i.size:0,modified:typeof i.modified=="number"?i.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var Sf=e=>e.split(".").pop()?.replace(/-/g," ")??e,Nl=new Map,oe=(e,t,s={})=>(Nl.set(e,{id:e,title:s.title??Sf(e),...s.icon===void 0?{}:{icon:s.icon},palette:s.palette===!0,run:t}),()=>Nl.delete(e));var we=_e(),Te=Re([]),zl=za(()=>Qt.value),zn=Re(0),Si=_e(),Ux=Re([]),Bx=_e(),de=(e,t)=>{let s=e.peek();return e.subscribe(n=>{n!==s&&(s=n,t(n))})};var jl=!1;nl.subscribe(e=>{jl||e===null||(jl=!0,Si.emit({newMode:null}))});de(sl.changed,()=>{Te.value=Te.peek().slice(),we.emit({})});de(il,()=>{zn.value=zn.peek()+1});de(ol,()=>{zn.value=zn.peek()+1});var ht=new Map,Af=(e,t)=>`${e}/${t}`,Fn=async()=>{ht.clear();for(let[e,t]of[[Ps,"social-post"],[_n,"social-profile"],[ss,"social-experiment"]])for(let s of await mt(e)){if(s.kind!=="file"||!s.name.endsWith(".md"))continue;let n=await J(`${e}/${s.name}`);if(n===null)continue;let r=ye(n);r.type===t&&ht.set(Af(e,s.name.replace(/\.md$/,"")),r)}},Ai=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,Fl=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),Ti=e=>[...ht.entries()].find(([,t])=>t.type==="social-post"&&t.id===e)?.[0]??null,Tf=async(e,t)=>{let s=Fl(e)||t,n=`${Ps}/${s}`,r=2;for(;await Ns(n);)n=`${Ps}/${s}-${r++}`;return n},Ii=e=>[...ht.entries()].find(([,t])=>t.type==="social-profile"&&t.id===e)?.[0]??null,If=async(e,t,s)=>{let n=`${_n}/${Fl(e)||t}`;if(n===s)return n;let r=n,i=2;for(;;){let o=await Ns(r);if(!o||o.id===t)return r;r=`${n}-${i++}`}},Pt=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Ns=async e=>{let t=await J(`${e}.md`);return t===null?null:ye(t)},Di=async(e,t,s="Save social record")=>{await he.snapshot([Le(`${e}.md`)],s,()=>ve(`${e}.md`,Ce(t))),ht.set(e,{...t})},js=async(e,t="Delete social record")=>{await he.snapshot([Le(`${e}.md`)],t,()=>es(`${e}.md`)),ht.delete(e)};var Ei=e=>({id:e.id,type:e.type,title:e.title||"",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:Pt(e.postedUrls)?e.postedUrls:{},captions:Pt(e.captions)?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:Pt(e.publications)?e.publications:{},remoteMedia:Pt(e.remoteMedia)?e.remoteMedia:null,about:Array.isArray(e.about)?e.about.filter(t=>typeof t=="string"&&t):[],createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),Vn=e=>({id:e.id,type:e.type,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),We=()=>{let e=[...ht.entries()].filter(([t])=>t.startsWith(`${Ps}/`)).map(([t,s])=>({...Ei(s),slug:t}));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},ue=()=>{let e=[...ht.entries()].filter(([t])=>t.startsWith(`${_n}/`)).map(([t,s])=>({...Vn(s),slug:t}));return e.sort((t,s)=>(t.displayName||t.handle||"").localeCompare(s.displayName||s.handle||"")),e},Un=async()=>{let e=ue();if(!e.length)return null;let{getSettings:t}=await import("./settings-C6IFJRIB.js"),s=await t();return e.find(n=>n.id===s.defaultProfileId)||e[0]},Ne=async e=>{let t=Ti(e);if(!t)return null;let s=await Ns(t);return s?{...Ei(s),body:String(s.body||""),slug:t}:null},st=async e=>{let t=Ii(e);if(!t)return null;let s=await Ns(t);return s?{...Vn(s),body:String(s.body||""),slug:t}:null},Df=e=>(String(e||"").split(`
`).map(s=>s.trim()).find(Boolean)||"").slice(0,80)||null,kt=async e=>{if(!e?.id)throw new Error("Post id required");let t=new Date().toISOString(),s={type:"social-post",id:e.id,title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:e.postedUrls||{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},...e.perSlideCaptions?{perSlideCaptions:!0}:{},...Array.isArray(e.slideCaptions)&&e.slideCaptions.some(r=>r)?{slideCaptions:e.slideCaptions}:{},tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||Df(e.body),templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],...e.placement==="reel"||e.placement==="story"?{placement:e.placement}:{},...Pt(e.publications)&&Object.keys(e.publications).length?{publications:e.publications}:{},...e.remoteMedia?{remoteMedia:e.remoteMedia}:{},...e.about?.length?{about:e.about}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},n=e.slug||Ti(e.id)||await Tf(String(s.title),e.id);return await Di(n,s,`Save post ${s.title}`),{...Ei(s),body:String(s.body),slug:n}},_t=async e=>{if(!e?.id)throw new Error("Profile id required");let t=new Date().toISOString(),s={type:"social-profile",id:e.id,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],...e.instagramAccountId?{instagramAccountId:e.instagramAccountId}:{},...e.connectedAt?{connectedAt:e.connectedAt}:{},...e.insightsPulledAt?{insightsPulledAt:e.insightsPulledAt}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},n=Ii(e.id),r=await If(String(s.handle),e.id,n);return await Di(r,s,`Save account ${s.handle||s.displayName}`),n&&n!==r&&await js(n,"Move account record"),{...Vn(s),body:String(s.body),slug:r}},Vl=async(e,t)=>{let s=await st(e);if(!s)return null;let n=[...s.followerSnapshots||[],{at:new Date().toISOString(),count:Number(t)||0}];return _t({...s,followerSnapshots:n})},Ul=async e=>{let t=Ti(e);t&&await js(t,"Delete post")},Bn=async e=>{let t=Ii(e);t&&await js(t,"Delete account")},Bl=async()=>{let e=[];try{e=await mt(`${ts}/profiles`)}catch{return}for(let t of e){if(t.kind!=="file"||!t.name.endsWith(".md"))continue;let s=await J(`${ts}/profiles/${t.name}`);if(s===null)continue;let n=ye(s);n.type!=="social-profile"||!n.id||(await _t({...Vn(n),body:String(n.body||"")}),await js(`${ts}/profiles/${t.name.replace(/\.md$/,"")}`,"Move account record"))}},St=(e,t)=>{if(!e||e.status===t)return e;let s=new Date,n={status:t,updatedAt:s.toISOString()};if(t==="posted"&&!e.postedAt&&(n.postedAt=s.toISOString()),t==="scheduled"&&!e.scheduledAt){let r=Se(),[i,o,a]=(pt(s.toISOString(),r).date||"").split("-").map(Number),c=new Date(Date.UTC(i,o-1,a));c.setUTCDate(c.getUTCDate()+1);let u=b=>String(b).padStart(2,"0"),p=`${c.getUTCFullYear()}-${u(c.getUTCMonth()+1)}-${u(c.getUTCDate())}`;n.scheduledAt=et(p,"09:00",r)}return{...e,...n}},At=(e={})=>({id:Ai("post"),type:"social-post",title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:e.profileIds||[],assets:e.assets||[],coverUri:e.coverUri||null,postedUrls:Pt(e.postedUrls)?e.postedUrls:{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:e.tags||[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:Pt(e.publications)?e.publications:{},remoteMedia:e.remoteMedia||null,about:e.about??[],body:e.body||""}),ql=(e,t)=>e?.captions&&e.captions[t]||e?.body||"",Wl=(e,t)=>e?.perSlideCaptions&&Array.isArray(e.slideCaptions)&&e.slideCaptions[t]||"",Ci=[{id:"keep",label:"Keep",icon:"check",variant:"success",hint:"It works. Make it part of the playbook."},{id:"kill",label:"Kill",icon:"x",variant:"danger",hint:"It didn't move the numbers. Stop doing it."},{id:"scale",label:"Scale",icon:"trending-up",variant:"info",hint:"It works big. Double down next week."}],Hl=e=>Ci.find(t=>t.id===e)||null,Ef=3,Mi=e=>{let t=Math.floor(Number(e));return Number.isFinite(t)&&t>0?t:Ef},Oi=e=>{let t=e.decision;return{id:e.id,type:e.type,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:Mi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:t&&["keep","kill","scale"].includes(t.verdict||"")?{verdict:t.verdict,notes:t.notes||"",at:t.at||null}:null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}},Pi=()=>{let e=[...ht.entries()].filter(([t])=>t.startsWith(`${ss}/`)).map(([,t])=>Oi(t));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},Kl=async e=>{let t=await Ns(`${ss}/${e}`);return t?{...Oi(t),body:String(t.body||"")}:null},qn=async e=>{if(!e?.id)throw new Error("Experiment id required");let t=new Date().toISOString(),s={type:"social-experiment",id:e.id,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:Mi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:e.decision&&["keep","kill","scale"].includes(e.decision.verdict)?{verdict:e.decision.verdict,notes:e.decision.notes||"",at:e.decision.at||t}:null,createdAt:e.createdAt||t,updatedAt:t,body:e.body||""};return await Di(`${ss}/${e.id}`,s,`Save experiment ${s.title}`),Oi(s)},Yl=async e=>{await js(`${ss}/${e}`,"Delete experiment")},Wn=(e={})=>({id:Ai("exp"),type:"social-experiment",title:e.title||"New experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:e.variants||["A","B"],durationWeeks:Mi(e.durationWeeks),status:"running",conclusion:"",decision:null,body:""}),Gl=e=>We().find(t=>t.carouselSlug===e)||null,Rt=(e={})=>({id:Ai("prof"),type:"social-profile",platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:e.defaultHashtags||[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null,body:e.body||""});var Hn=864e5,Cf=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],B=e=>{let t=e?.metrics;return Array.isArray(t)&&t.length?t[t.length-1]:null},He=e=>{if(!e)return 0;let t=Number(e.views)||0;return t?((Number(e.likes)||0)+(Number(e.comments)||0)+(Number(e.saves)||0)+(Number(e.shares)||0))/t:0},je=(e,t=Date.now())=>{if(e?.status!=="posted"||!e.postedAt)return null;let s=new Date(e.postedAt).getTime();if(!Number.isFinite(s))return null;let n=t-s,r=Array.isArray(e.metrics)?e.metrics:[];return r.length?!r.some(o=>{let a=new Date(o.at).getTime();return Number.isFinite(a)&&a-s>=6*Hn})&&n>=7*Hn&&n<=21*Hn?"7d":null:n>=Hn?"24h":null},Fs=e=>{if(e?.format==="carousel")return"carousel";let t=e?.assets?.[0]||"";return!t&&e?.remoteMedia?e.remoteMedia.mediaType==="VIDEO"?"video":"image":/\.(mp4|webm|mov|mkv)$/i.test(t)?"video":"image"},Mf=e=>{if(!e.length)return 0;let t=[...e].sort((n,r)=>n-r),s=Math.floor(t.length/2);return t.length%2?t[s]:(t[s-1]+t[s])/2},Jl=(e,t,s)=>{let n=s.map(i=>Number(B(i)?.views)||0),r=s.map(i=>He(B(i)));return{key:e,label:t,n:s.length,avgViews:n.length?Math.round(n.reduce((i,o)=>i+o,0)/n.length):0,medianViews:Math.round(Mf(n)),avgER:r.length?r.reduce((i,o)=>i+o,0)/r.length:0}},zs=(e,t,s=n=>String(n))=>{let n=new Map;for(let r of e){let i=t(r);i!=null&&(n.has(i)||n.set(i,[]),n.get(i).push(r))}return[...n.entries()].map(([r,i])=>Jl(r,s(r),i))},Ql=[[0,"00\u201303"],[3,"03\u201306"],[6,"06\u201309"],[9,"09\u201312"],[12,"12\u201315"],[15,"15\u201318"],[18,"18\u201321"],[21,"21\u201324"]],Vs=(e,t)=>{let s=(e||[]).filter(i=>i.status==="posted"&&i.postedAt&&B(i)),n=i=>bl(i.postedAt,t),r=i=>{let o=gl(i.postedAt,t);return Ql.reduce((a,[c])=>o>=c?c:a,0)};return{byDay:zs(s,n,i=>Cf[i]||String(i)).sort((i,o)=>Number(i.key)-Number(o.key)),byHour:zs(s,r,i=>Ql.find(([o])=>o===i)?.[1]||String(i)).sort((i,o)=>Number(i.key)-Number(o.key)),byKind:zs(s,Fs).sort((i,o)=>o.avgViews-i.avgViews),bySeries:zs(s,i=>i.series||null).sort((i,o)=>o.avgViews-i.avgViews),byTemplate:zs(s,i=>i.templateId||null).sort((i,o)=>o.avgViews-i.avgViews)}},Zl=(e,t)=>{let s=(t||[]).filter(o=>o.experimentId===e.id),n=(e.variants||[]).map(o=>{let a=s.filter(c=>c.variant===o);return{...Jl(o,o,a),posts:a}}),r=new Set(e.variants||[]),i=s.filter(o=>!o.variant||!r.has(o.variant));return{variants:n,unassigned:i,total:s.length}},Kn=(e,t)=>{let s=(e||[]).filter(c=>c.status==="posted"),n=s.filter(c=>B(c)),r=n.map(c=>Number(B(c)?.views)||0),i=n.map(c=>He(B(c))),o=Vs(e,t),a=c=>c.length?c.reduce((u,p)=>p.avgViews>u.avgViews?p:u):null;return{published:s.length,withMetrics:n.length,avgViews:r.length?Math.round(r.reduce((c,u)=>c+u,0)/r.length):0,avgER:i.length?i.reduce((c,u)=>c+u,0)/i.length:0,bestDay:a(o.byDay),bestHour:a(o.byHour)}},Q=e=>{let t=Number(e)||0;return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,"")}M`:t>=1e3?`${(t/1e3).toFixed(1).replace(/\.0$/,"")}K`:String(t)},ft=e=>`${((Number(e)||0)*100).toFixed(1)}%`,Lt=e=>{let t=hl(e?.objective);if(!t)return null;let s=B(e);if(!s)return null;let{key:n,label:r}=t.primaryMetric,i=n==="engagementRate"?ft(He(s)):Q(s[n]);return{key:n,label:r,icon:t.icon,formatted:i}};var nt=[{id:"instagram",label:"Instagram",icon:"instagram",captionLimit:2200,hashtagLimit:30,defaultHashtags:[]},{id:"x",label:"X (Twitter)",icon:"twitter",captionLimit:280,hashtagLimit:5,defaultHashtags:[]},{id:"tiktok",label:"TikTok",icon:"music-2",captionLimit:2200,hashtagLimit:8,defaultHashtags:[]},{id:"youtube",label:"YouTube",icon:"youtube",captionLimit:5e3,hashtagLimit:15,defaultHashtags:[]},{id:"linkedin",label:"LinkedIn",icon:"linkedin",captionLimit:3e3,hashtagLimit:5,defaultHashtags:[]},{id:"threads",label:"Threads",icon:"at-sign",captionLimit:500,hashtagLimit:10,defaultHashtags:[]},{id:"facebook",label:"Facebook",icon:"facebook",captionLimit:63206,hashtagLimit:30,defaultHashtags:[]},{id:"custom",label:"Custom",icon:"globe",captionLimit:0,hashtagLimit:0,defaultHashtags:[]}],Xl=new Map(nt.map(e=>[e.id,e])),Z=e=>Xl.get(e)||Xl.get("custom")||nt[nt.length-1],rt=[{id:"draft",label:"Draft",variant:"default",icon:"pencil",color:"var(--text-muted)"},{id:"scheduled",label:"Scheduled",variant:"warning",icon:"clock",color:"#f59e0b"},{id:"posted",label:"Posted",variant:"success",icon:"circle-check",color:"#10b981"},{id:"failed",label:"Failed",variant:"danger",icon:"circle-x",color:"#ef4444"},{id:"archived",label:"Archived",variant:"default",icon:"archive",color:"var(--text-muted)"}],ec=new Map(rt.map(e=>[e.id,e])),Nt=e=>ec.get(e)||ec.get("draft")||rt[0],tc=[{id:"feed",label:"Feed"},{id:"reel",label:"Reel"},{id:"story",label:"Story"}];var sc=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),Of=e=>Date.parse(String(e||"")),Ri=(e,t)=>`${e}:${t}`,nc=(e,t)=>{let s=e.from;if(s?.id&&t.instagramAccountId&&s.id===t.instagramAccountId)return!0;let n=sc(s?.username||e.username);return!!n&&n===sc(t.handle)},Pf=(e,t)=>(e.replies?.data||[]).some(s=>nc(s,t)),rc=(e,t,{privateReplies:s={}}={})=>{let n=[];for(let{post:i,profile:o}of e)for(let a of t[Ri(i.id,o.id)]||[])nc(a,o)||n.push({postId:i.id,profileId:o.id,post:i,profile:o,comment:a,answered:Pf(a,o)||!!(a.id&&s[a.id]),hidden:!!a.hidden});let r=i=>Of(i.comment.timestamp)||0;return n.sort((i,o)=>r(o)-r(i))},Rf=e=>!e.answered&&!e.hidden,ic=e=>{let t=e.filter(Rf);return{items:e,unanswered:t.length,hidden:e.filter(s=>s.hidden).length,posts:new Set(t.map(s=>s.postId)).size}};var oc=20,ac=2,lc=10,Lf=/\.(mp4|mov|webm)$/i,Nf=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,jf=/(?<![\p{L}\p{N}_.@])@[A-Za-z0-9._]+/gu,zf={expired:"The Instagram connection expired. Reconnect the account.",revoked:"Instagram access was removed for this account. Reconnect it."},Ff={converting:"hosting",hosting:"hosting","creating-children":"container","waiting-children":"container","creating-container":"container","waiting-container":"processing",publishing:"publishing","fetching-permalink":"publishing",releasing:"publishing",done:"done"};var Li=e=>e.match(Nf)||[],Vf=e=>e.match(jf)||[],Uf=e=>`#${String(e).replace(/\s+/g,"").replace(/^#+/,"")}`,Bf=(e,t)=>e.perSlideCaptions&&e.slideCaptions[t]||"",qf=e=>{let t=Date.parse(e);return Number.isFinite(t)?new Date(t).toISOString():e},cc=e=>{let t=String(e||"").trim();return/instagram\.com\/(?:[^/?#]+\/)?(?:p|reels?|tv)\/([\w-]+)/i.exec(t)?.[1]||t.replace(/[?#].*$/,"").replace(/\/+$/,"")},Yn=e=>{if(e.format==="carousel"||e.assets.length>1)return"carousel";let t=e.placement==="story";return Lf.test(e.assets[0]||"")?t?"story":"reel":t?"story":"image"},dc=(e,t)=>{let{captionLimit:s,hashtagLimit:n}=Z("instagram"),r=String(e.captions.instagram||e.body||"").trim(),i=new Set(Li(r).map(c=>c.toLowerCase())),o=Li(r).length,a=[];for(let c of t.defaultHashtags.map(Uf)){let u=c.toLowerCase();if(c.length<2||i.has(u))continue;let p=[r,[...a,c].join(" ")].filter(Boolean).join(`
`);if(o+1>n||p.length>s)break;i.add(u),a.push(c),o++}return[r,a.join(" ")].filter(Boolean).join(`
`).trim()},Wf=e=>{let{captionLimit:t,hashtagLimit:s}=Z("instagram"),n=String(e||""),r=Li(n).length,i=Vf(n).length,o=[];return n.length>t&&o.push(`The caption has ${n.length} characters. Instagram allows ${t}.`),r>s&&o.push(`The caption has ${r} hashtags. Instagram allows ${s}.`),i>oc&&o.push(`The caption mentions ${i} accounts. Instagram allows ${oc}.`),o},Ni=({post:e,profile:t,account:s,quota:n})=>{let r=[];t.platform!=="instagram"&&r.push("This profile is not an Instagram account."),s?s.status!=="active"&&r.push(zf[s.status]||"The Instagram account is not active. Reconnect it."):r.push("Connect the Instagram account first.");let i=e.assets.length,o=Yn(e);return!i&&!e.remoteMedia&&r.push("Add an image or a video to the post."),e.placement==="story"&&o==="carousel"?r.push("A story takes one image or one video, not a carousel."):o==="carousel"&&i&&(i<ac||i>lc)&&r.push(`A carousel takes ${ac} to ${lc} items. This one has ${i}.`),e.placement!=="story"&&r.push(...Wf(dc(e,t))),n&&n.used>=n.total&&r.push(`The account used its ${n.total} posts for the last 24 hours. Try again later.`),r},ji=({post:e,profile:t,account:s,items:n,cover:r})=>{let i=Yn(e),o={};return r&&(o.cover=r),i==="reel"&&(o.shareToFeed=e.placement!=="reel"),{accountId:s.id,kind:i,items:n.map((a,c)=>{let u=a.alt||Bf(e,c);return u?{...a,alt:u}:a}),caption:i==="story"?"":dc(e,t),options:o}},uc=e=>Ff[e]||"hosting",Hf=e=>e.media_product_type==="STORY"?"story":e.media_product_type==="REELS"?"reel":e.media_type==="CAROUSEL_ALBUM"?"carousel":e.media_type==="VIDEO"?"reel":"image",pc=(e,t,s=new Date().toISOString())=>{let n=String(e.caption||""),r=e.timestamp?qf(e.timestamp):s,i=e.permalink||"",o=n.split(`
`).map(p=>p.trim()).find(Boolean)||"",a=e.children?.data[0],c=e.media_product_type==="REELS"?"reel":e.media_product_type==="STORY"?"story":"feed",u={mediaId:e.id,...i?{permalink:i}:{},publishedAt:r,kind:Hf(e)};return{title:o.slice(0,80)||`Instagram ${r.slice(0,10)}`,body:n,status:"posted",postedAt:r,format:e.media_type==="CAROUSEL_ALBUM"?"carousel":"single",placement:c,profileIds:[t.id],assets:[],remoteMedia:{id:e.id,mediaType:e.media_type||"",thumbnailUrl:e.thumbnail_url||e.media_url||a?.thumbnail_url||a?.media_url||"",permalink:i,...e.media_url?{mediaUrl:e.media_url}:{},fetchedAt:s},postedUrls:i?{[t.id]:i}:{},publications:{[t.id]:u},tags:["instagram-sync"]}},mc=(e,t)=>{let s=e.find(r=>Object.values(r.publications).some(i=>i.mediaId===t.id));if(s)return s;if(!t.permalink)return null;let n=cc(t.permalink);return e.find(r=>Object.values(r.postedUrls).some(i=>i&&cc(i)===n))||null};var hc=e=>{let t={};for(let s of e){let n=String(s.day).slice(0,10),r=t[n]||{reach:0,views:0,accountsEngaged:0};s.reach!=null&&(r.reach=Number(s.reach)),s.views!=null&&(r.views=Number(s.views)),s.accounts_engaged!=null&&(r.accountsEngaged=Number(s.accounts_engaged)),s.follower_count!=null&&(r.followers=Number(s.follower_count)),t[n]=r}return t},Kf=e=>e.replies?.data||[],zi=(e,t)=>{let s=Date.parse(t||""),n=[],r=i=>{for(let o of i)(!Number.isFinite(s)||Date.parse(o.timestamp||"")>s)&&n.push(o),r(Kf(o))};return r(e),n};var gc=e=>`${ts}/insights/${e}.json`,fc=e=>({profileId:e,pulledAt:null,days:{}}),Us=async e=>{let t=gc(e);try{if(!await vl(t))return fc(e);let s=await J(t),n=s===null?null:JSON.parse(s),r=n?.days;return{profileId:e,pulledAt:typeof n?.pulledAt=="string"?n.pulledAt:null,days:r&&typeof r=="object"&&!Array.isArray(r)?r:{}}}catch{return fc(e)}},bc=async(e,t,s=new Date().toISOString())=>{let r={...(await Us(e)).days};for(let[o,a]of Object.entries(t))r[o]={...r[o],...a};let i={profileId:e,pulledAt:s,days:Object.fromEntries(Object.entries(r).sort(([o],[a])=>o.localeCompare(a)))};return await ve(gc(e),JSON.stringify(i,null,2)),i};var yc=null;var Yf=()=>rl()?.providers?.instagram??null,vc=async()=>{if(!yc)try{return Yf()}catch{return null}try{return(await yc()).instagram}catch{return null}};var Qf=300,_c=36e5,Vi=24*_c,wc=6*_c,Jf=30*Vi,Zf=90*Vi,Xf=15*6e4,eg=10*6e4,tg=500,xc="The scheduled time passed before the post was queued. Publish it now or schedule it again.",Bs="The Instagram tool does not expose comment replies, hiding or deleting yet.",Gn=(e,t)=>`${e}:${t}`,jt=e=>e instanceof Error?e.message:String(e),sg=(e,t)=>Date.parse(e)===Date.parse(t),$c=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),ng=e=>decodeURIComponent(e.split("/").pop()||e),kc=(e,t)=>{let s=/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"";return $n(s==="jpeg"?"jpg":s,t.type||void 0)},rg=e=>{let t=Number.NEGATIVE_INFINITY;for(let s of zi(e,null))t=Math.max(t,Date.parse(s.timestamp||""));return Number.isFinite(t)?new Date(t).toISOString():null},Fi=()=>({enqueued:0,cancelled:0,failed:0,published:0}),Sc={props:{publishing:{},insightsPulledAt:"",commentsSeen:{},commentsUnread:0,privateReplies:{},instagramSyncedAt:{},syncingInstagram:!1,instagramAvailable:!1,instagramAccounts:[]},sync:{insightsPulledAt:{to:"local",key:"social_insights_pulled_at"},commentsSeen:{to:"local",key:"social_comments_seen"},privateReplies:{to:"local",key:"social_private_replies"},instagramSyncedAt:{to:"local",key:"social_instagram_synced_at"}},_instagram:null,_commentResources:new Map,_commentsInbox:null,_syncing:null,_inboxWatch:new Map,_editFlushers:new Map,_reconciling:null,_reconcileAgain:!1,_reconcileTimer:0,_autoPullAt:0,async connected(){this.$own([()=>{clearTimeout(this._reconcileTimer);for(let t of this._inboxWatch.values())t();this._inboxWatch.clear(),this._commentsInbox?.dispose();for(let t of this._commentResources.values())t.dispose()},this.$state.subscribe("scope",()=>this._commentsInbox?.invalidate())]);let e=await vc();e&&(this._instagram=e,await e.$ready.catch(()=>{}),e.available&&(this.instagramAvailable=!0,this.instagramAccounts=[...e.accounts],this.$own([e.$state.subscribe("available",t=>{this.instagramAvailable=!!t}),e.$state.subscribe("accounts",t=>{this.instagramAccounts=Array.isArray(t)?[...t]:[],this._queueReconcile()}),e.$state.subscribe("queue",()=>this._queueReconcile())]),this._queueReconcile()))},available(){return this.instagramAvailable&&!!this._instagram},_requireInstagram(){if(!this.available()||!this._instagram)throw new Error("This app does not include Instagram publishing.");return this._instagram},accountFor(e){return!e?.instagramAccountId||!this.available()||!this._instagram?null:this._instagram.account(e.instagramAccountId)},connection(e){let t=this.accountFor(e);return t?t.status==="active"?"connected":t.status:"none"},hasConnectedProfiles(){return this.available()&&ue().some(e=>this.connection(e)==="connected")},_connectedProfile(e){let t=ue().find(s=>s.id===e);if(!t)throw new Error("Profile not found.");if(!t.instagramAccountId||this.connection(t)!=="connected")throw new Error("This profile is not connected to Instagram.");return{profile:t,accountId:t.instagramAccountId}},async connectInstagram({profileId:e=null}={}){let t=this._requireInstagram();return this.linkProfile(e,await t.connect())},async connectInstagramWithToken(e,t){let s=this._requireInstagram();return this.linkProfile(e,await s.connectWithToken(t))},async replaceInstagramToken(e,t){let s=this._requireInstagram(),n=ue().find(r=>r.id===e);if(!n?.instagramAccountId)throw new Error("This account is not connected to Instagram yet.");return this.linkProfile(e,await s.connectWithToken(t,{accountId:n.instagramAccountId}))},async linkProfile(e,t){let s=ue(),n=$c(t.username),r=s.find(u=>u.id===e)??s.find(u=>u.instagramAccountId===t.id)??s.find(u=>u.platform==="instagram"&&$c(u.handle)===n)??null,i=r&&await st(r.id)||Rt({platform:"instagram"}),o=new Date().toISOString(),a=t.followersCount,c=await this.saveProfile({...i,platform:"instagram",handle:t.username,displayName:t.name||i.displayName||t.username,avatar:t.profilePictureUrl||i.avatar,instagramAccountId:t.id,connectedAt:o,...typeof a=="number"?{followerSnapshots:[...i.followerSnapshots??[],{at:o,count:a}]}:{}});return this._queueReconcile(),c},async refreshProfile(e){let t=this._requireInstagram(),{accountId:s}=this._connectedProfile(e);return this._recordProfile(e,await t.refreshAccount(s))},async _recordProfile(e,t,s={},n=null){let r=n??await st(e);if(!r)return null;let i=t?.followersCount;return this.saveProfile({...r,...t?.profilePictureUrl?{avatar:t.profilePictureUrl}:{},...typeof i=="number"?{followerSnapshots:[...r.followerSnapshots,{at:new Date().toISOString(),count:i}]}:{},...s})},async disconnectInstagram(e){let t=this._requireInstagram(),s=await st(e);if(!s)throw new Error("Profile not found.");let n=s.instagramAccountId,r=ue().some(o=>o.id!==e&&o.instagramAccountId===n);n&&!r&&t.account(n)&&await t.disconnect(n);let i=await this.saveProfile({...s,instagramAccountId:null,connectedAt:null});return this._queueReconcile(),i},async enableMessages(e){let t=this._requireInstagram(),s=await t.enableMessages(e);return s||(this.instagramAccounts=[...t.accounts]),s},holdPostEdits(e,t){return this._editFlushers.set(e,t),()=>{this._editFlushers.get(e)===t&&this._editFlushers.delete(e)}},async flushPostEdits(e){await this._editFlushers.get(e)?.()},async schedulePost(e){await this.flushPostEdits(e);let t=await Ne(e);if(!t)throw new Error("Post not found.");if(t.status==="posted")throw new Error("This post is already published.");let s=St(t,"scheduled");if(Date.parse(s.scheduledAt||"")<Date.now())throw new Error("The time under When has passed. Pick a later one.");return s===t?t:this.savePost(s)},blockers(e,t){let s=ue().find(n=>n.id===t);return s?Ni({post:e,profile:s,account:this.accountFor(s)}):["The account is not in this workspace."]},quota(e){return fe((async()=>{throw new Error("The publishing limit is unavailable through the Instagram tool.")}),{name:`social:quota:${e}`,ready:!1})},async _loadMedia(e){let t=[];for(let r of e.assets){let i=await Xt(r);if(!i)throw new Error(`Could not read ${ng(r)}.`);t.push({blob:i,mime:kc(r,i)})}let s=Yn(e)==="reel"?e.coverUri:null,n=s?await Xt(s):null;return{items:t,cover:s&&n?{blob:n,mime:kc(s,n)}:null}},_trackPublish(e,t){let s={...this.publishing};t?s[e]=t:delete s[e],this.publishing=s},async publishPost(e,{profileIds:t,onProgress:s}={}){let n=this._requireInstagram();await this.flushPostEdits(e);let r=await Ne(e);if(!r)throw new Error("Post not found.");let i=ue(),o=!!t?.length,a=t?.length?t:r.profileIds.filter(f=>!r.publications[f]?.mediaId),c=[];for(let f of a){let y=i.find(I=>I.id===f);if(!y||!o&&this.connection(y)!=="connected")continue;let w=this.blockers(r,y.id);if(w.length)throw new Error(w[0]);let A=this.accountFor(y);if(!A)throw new Error("Connect the Instagram account first.");if(n.queue.some(I=>I.id===Gn(r.id,A.id)&&I.status==="publishing"))throw new Error("This post is publishing on schedule right now.");c.push({profile:y,account:A})}if(!c.length)throw new Error("Connect an Instagram account to this post first.");let u=await this._loadMedia(r),p={},b=[];try{for(let{profile:f,account:y}of c){this._trackPublish(r.id,{profileId:f.id,stage:"hosting"});try{let w=n.queue.find(g=>g.id===Gn(r.id,y.id)&&g.status==="queued");w&&await n.cancel(w.id);let A=ji({post:r,profile:f,account:y,...u}),I=await n.publishNow(A),m=uc("done");s?.({step:"done",profileId:f.id,stage:m});let h=await this.writePublication(r.id,f.id,{mediaId:I.mediaId,permalink:I.permalink,publishedAt:new Date().toISOString(),kind:A.kind});h&&(p[f.id]=h),this._notify("success","Published on Instagram",`${r.title} on @${f.handle}.`)}catch(w){b.push(w);let A=await this.writePublication(r.id,f.id,{error:jt(w)});A&&(p[f.id]=A),this._notify("error","Publishing failed",`${r.title} on @${f.handle}: ${jt(w)}`)}}}finally{this._trackPublish(r.id,null)}if(b.length)throw b[0];return p},async writePublication(e,t,s){let n=await Ne(e);if(!n)return null;let r={...n.publications[t],...s},i={...n,publications:{...n.publications},postedUrls:{...n.postedUrls}};s.mediaId?(Object.assign(r,{jobId:null,dueAt:null,error:null}),i.status="posted",i.postedAt=n.postedAt||s.publishedAt||new Date().toISOString(),s.permalink&&(i.postedUrls[t]=s.permalink)):s.error&&(Object.assign(r,{jobId:null,dueAt:null}),Object.entries(n.publications).some(([a,c])=>a!==t&&c.mediaId)||(i.status="failed"));let o=Object.fromEntries(Object.entries(r).filter(([,a])=>a!=null));return Object.keys(o).length?i.publications[t]=o:delete i.publications[t],await this.savePost(i),i.publications[t]??null},_queueReconcile(){clearTimeout(this._reconcileTimer),this._reconcileTimer=globalThis.setTimeout(()=>{this._reconcileTimer=0,this.reconcileJobs().catch(e=>console.warn("[social] syncing posts with the Instagram queue failed:",jt(e))).then(()=>this._autoPullInsights())},Qf)},reconcileJobs(){if(!this.available())return Promise.resolve(Fi());if(this._reconciling)return this._reconcileAgain=!0,this._reconciling;let e=async()=>{try{let t=Fi();do{this._reconcileAgain=!1;let s=await this._reconcilePass();for(let n of Object.keys(t))t[n]+=s[n]}while(this._reconcileAgain);return t}finally{this._reconciling=null}};return this._reconciling=e(),this._reconciling},async _reconcilePass(){let e=this._requireInstagram(),t=Fi(),s=Date.now(),n=new Map(e.queue.map(c=>[c.id,c])),r=new Map(ue().map(c=>[c.id,c])),i=We(),o=new Set;for(let c of i)for(let u of c.profileIds){let p=r.get(u),b=c.publications[u]||{};if(!p||p.platform!=="instagram"||b.mediaId)continue;let{keep:f,change:y}=await this._reconcileTarget(c,p,b,n,s);f&&o.add(f),y&&t[y]++}let a=new Set(i.map(c=>c.id));for(let c of e.queue)c.status==="queued"&&c.ref&&a.has(c.ref)&&c.id===Gn(c.ref,c.accountId)&&!o.has(c.id)&&(await e.cancel(c.id),t.cancelled++);return t},async _reconcileTarget(e,t,s,n,r){let i=this._requireInstagram(),o=this.accountFor(t),a=o?Gn(e.id,o.id):null,c=s.jobId&&n.get(s.jobId)||a&&n.get(a)||null,u=!!c&&c?.id===s.jobId;if(c?.status==="published"&&c.result)return await this.writePublication(e.id,t.id,{mediaId:c.result.mediaId,permalink:c.result.permalink,publishedAt:c.updatedAt,kind:c.request.kind}),{change:"published"};if(c?.status==="publishing")return{keep:c.id};let p=!!c&&u&&c?.status==="failed"&&c.lastError?.kind==="expired-media";if(c&&u&&c.status==="failed"&&!p)return await this.writePublication(e.id,t.id,{error:c.lastError?.message||"Publishing failed."}),{change:"failed"};let b=e.status==="scheduled"?Date.parse(e.scheduledAt||""):Number.NaN;if(!Number.isFinite(b))return(s.jobId||s.dueAt)&&await this.writePublication(e.id,t.id,{jobId:null,dueAt:null}),{};if(!a||!o||o.status!=="active")return{};let f=new Date(b).toISOString(),y=u&&s.dueAt?s.dueAt:c?.dueAt;if(c?.status==="queued"&&c.id===a&&y&&sg(y,f))return(s.jobId!==a||s.dueAt!==f||s.error)&&await this.writePublication(e.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a};for(let w of new Set([s.jobId,a])){let A=w?n.get(w):null;A&&(A.status==="queued"&&await i.cancel(A.id),await i.remove(A.id))}if(!p&&b<r-(s.jobId&&!c?0:eg))return await this.writePublication(e.id,t.id,{error:xc}),this._notify("error","Scheduled post missed",`${e.title} on @${t.handle}. ${xc}`),{change:"failed"};try{let w=await Ne(e.id);if(!w)return{};let A=Ni({post:w,profile:t,account:o});if(A.length)throw new Error(A[0]);let I=ji({post:w,profile:t,account:o,...await this._loadMedia(w)}),m=p?new Date(Math.max(b,r)).toISOString():f;return await i.schedule(I,m,{id:a,ref:w.id}),await this.writePublication(w.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a,change:"enqueued"}}catch(w){return await this.writePublication(e.id,t.id,{error:jt(w)}),this._notify("error","Could not schedule the post",`${e.title} on @${t.handle}: ${jt(w)}`),{change:"failed"}}},async syncInstagram(e=null,{limit:t=200}={}){let s=this._requireInstagram(),n=e?[this._connectedProfile(e)]:ue().filter(o=>this.connection(o)==="connected").map(o=>this._connectedProfile(o.id)),r=0,i=0;for(let{profile:o,accountId:a}of n){let c=We(),u,p=0;do{let b=await s.media(a,{limit:Math.min(t-p,50),...u?{after:u}:{}});for(let f of b.data){let y=pc(f,o),w=mc(c,f);if(!w){c=[...c,await this.savePost(At(y))],r++;continue}i++;let A=y.publications?.[o.id];A&&!Object.values(w.publications).some(I=>I.mediaId===f.id)&&await this.writePublication(w.id,o.id,A)}p+=b.data.length,u=b.after??void 0}while(u&&p<t)}return{created:r,matched:i}},syncRecent({force:e=!1,limit:t=50}={}){if(this._syncing)return this._syncing;let s=Date.now(),n=this.available()?this.scopedProfiles().filter(i=>this.connection(i)==="connected"&&(e||!(s-Date.parse(this.instagramSyncedAt[i.id]||"")<Xf))):[];if(!n.length)return Promise.resolve({created:0,matched:0});this.syncingInstagram=!0;let r=async()=>{let i=0,o=0;try{for(let a of n){let c=await this.syncInstagram(a.id,{limit:t});i+=c.created,o+=c.matched,this.instagramSyncedAt={...this.instagramSyncedAt,[a.id]:new Date().toISOString()}}}finally{this.syncingInstagram=!1,this._syncing=null,this._commentsInbox?.invalidate()}return{created:i,matched:o}};return this._syncing=r(),this._syncing},async pullInsights({profileIds:e}={}){let t=this._requireInstagram(),s=Date.now(),n=new Date(s).toISOString(),r=e?.length?new Set(e):null,i=ue().filter(c=>(!r||r.has(c.id))&&this.connection(c)==="connected"),o=[],a=0;for(let c of i){let u=c.instagramAccountId;try{let p=await Us(c.id),b=Date.parse(p.pulledAt||""),f=new Date(Math.max(Number.isFinite(b)?b-Vi:0,s-Jf)),y=await t.insights(u,{since:f});await bc(c.id,hc(y),n),await this._recordProfile(c.id,t.account(u),{insightsPulledAt:n},c),a++}catch(p){o.push(p),console.warn(`[social] pulling insights for @${c.handle} failed:`,jt(p))}}if(!a&&o.length)throw o[0];return a&&(this.insightsPulledAt=n),{posts:0,profiles:a}},async _autoPullInsights(){let e=Date.now(),t=Date.parse(this.insightsPulledAt||"");if(Number.isFinite(t)&&e-t<wc||e-this._autoPullAt<wc||!this.hasConnectedProfiles())return null;this._autoPullAt=e;try{return await this.pullInsights()}catch(s){return console.warn("[social] pulling Instagram insights failed:",jt(s)),null}},_commentTarget(e,t){let s=We().find(r=>r.id===e)?.publications[t]?.mediaId,n=ue().find(r=>r.id===t)?.instagramAccountId;return s&&n?{mediaId:s,accountId:n}:null},comments(e,t){let s=this._commentTarget(e,t);if(!s)return null;let n=this._commentResources.get(s.mediaId);if(n)return n;let r=fe(async()=>{let i=this._requireInstagram(),o=[],a;do{let c=await i.comments(s.mediaId,a?{after:a}:{},s.accountId);o.push(...c.data),a=c.after??void 0}while(a&&o.length<tg);return o},{name:`social:comments:${s.mediaId}`,ready:!1,eager:!1});return this._commentResources.set(s.mediaId,r),r},async replyComment(e,t,s,n){throw new Error(Bs)},async createComment(e,t,s){throw new Error(Bs)},async hideComment(e,t,s,n=!0){throw new Error(Bs)},async deleteComment(e,t,s){throw new Error(Bs)},async setCommentsEnabled(e,t,s){throw new Error(Bs)},async replyPrivately(e,t,s,n){let r=this._requireInstagram(),i=this._commentTarget(e,t);if(!i)throw new Error("This post is not published on that account.");let o=await r.sendMessage(i.accountId,{comment_id:s},n);return this.privateReplies={...this.privateReplies,[s]:new Date().toISOString()},this._commentsInbox?.invalidate(),o},commentTargets(){if(!this.available())return[];let e=Date.now(),t=new Map(ue().filter(n=>this.connection(n)==="connected").map(n=>[n.id,n])),s=[];for(let n of We())if(this.inScope(n))for(let[r,i]of Object.entries(n.publications)){let o=t.get(r),a=Date.parse(i.publishedAt||n.postedAt||"");!o||!i.mediaId||this.scope!=="all"&&r!==this.scope||Number.isFinite(a)&&e-a<=Zf&&s.push({post:n,profile:o})}return s},commentsInbox(){if(this._commentsInbox)return this._commentsInbox;let e=fe(()=>this._loadCommentsInbox(),{name:"social:comments-inbox",ready:!1});return this._commentsInbox=e,e},async _loadCommentsInbox(){let e=this.commentTargets(),t={},s=[];if(await Promise.all(e.map(async({post:r,profile:i})=>{let o=this.comments(r.id,i.id);if(o){this._watchComments(o);try{t[Ri(r.id,i.id)]=await o.ensure()}catch(a){s.push(a)}}})),s.length&&s.length===e.length)throw s[0];let n=ic(rc(e,t,{privateReplies:this.privateReplies}));return this.commentsUnread=n.unanswered,n},_watchComments(e){if(this._inboxWatch.has(e))return;let t={first:!0};this._inboxWatch.set(e,e.subscribe(()=>{t.first?t.first=!1:this._commentsInbox?.invalidate()}))},async refreshCommentsInbox(){let e=this.commentsInbox();return await Promise.allSettled(this.commentTargets().map(({post:t,profile:s})=>this.comments(t.id,s.id)?.refresh())),e.refresh()},async checkComments(e,t){this._requireInstagram();let s=this._commentTarget(e,t),n=this.comments(e,t);if(!s||!n)return[];let r=await n.refresh(),i=this.commentsSeen[s.mediaId]||null,o=zi(r,i),a=rg(r);if(a&&a!==i&&(this.commentsSeen={...this.commentsSeen,[s.mediaId]:a}),i&&o.length){let c=We().find(u=>u.id===e)?.title||"A post";this._notify("info",o.length===1?"1 new comment":`${o.length} new comments`,c)}return o},_notify(e,t,s){z.notify({title:t,body:s,kind:e==="warn"?"warning":e})}};var zt=e=>Date.parse(String(e||"").replace(/([+-]\d{2})(\d{2})$/,"$1:$2")),as=e=>[...e?.messages?.data??[]].sort((t,s)=>(zt(t.created_time)||0)-(zt(s.created_time)||0)),Ui=(e,t)=>!!e.from?.id&&e.from?.id!==t,Bi=(e,t,s=Date.now())=>{let n=Number.NEGATIVE_INFINITY;for(let i of e)Ui(i,t)&&(n=Math.max(n,zt(i.created_time)||Number.NEGATIVE_INFINITY));if(!Number.isFinite(n))return{open:!1,closesAt:null};let r=n+864e5;return{open:s<r,closesAt:new Date(r).toISOString()}};var Ac=e=>{if(!e)return"";if(e.message)return e.message;let t=e.attachments?.data[0];return t?t.video_data?"Video":t.image_data?"Photo":"Attachment":""};var ig=(e,t,s="")=>{let n=s.replace(/^@+/,"").toLowerCase(),r=o=>!!o?.id&&o?.id!==t&&(!n||String(o?.username||"").toLowerCase()!==n),i=(e?.participants?.data??[]).find(r)??as(e).map(o=>o.from).find(r);return{id:i?.id??"",username:i?.username??""}},og=(e,t,s="")=>{let n=s.replace(/^@+/,"").toLowerCase();return(n?e?.participants?.data.find(i=>String(i.username||"").toLowerCase()===n):void 0)?.id||t},qs=e=>zt(e.updated_time)||zt(as(e).at(-1)?.created_time)||0,Tc=e=>[...e].sort((t,s)=>qs(s)-qs(t));var Ic=({profile:e,accountId:t,conversation:s,done:n,now:r=Date.now()})=>{let i=og(s,t,e.handle),o=as(s),a=o.at(-1)??null;return{profileId:e.id,profile:e,selfId:i,conversation:s,other:ig(s,i,e.handle),last:a,inbound:!!(a&&Ui(a,i)),window:Bi(o,i,r),done:n}},qi=(e,t)=>{let s=new Set(t),n=e.map(r=>r.done===s.has(r.conversation.id)?r:{...r,done:s.has(r.conversation.id)});return{items:n,open:n.filter(r=>!r.done).length}},Dc=(e,t,s)=>{let n=s?zt(s):Number.NEGATIVE_INFINITY;return e.filter(r=>Ui(r,t)&&zt(r.created_time)>n)};var Ec=50,ag="id,updated_time,participants,messages.limit(10){id,created_time,from,to,message,attachments}",lg="The reply window closed 24 hours after their last message. Instagram lets you answer once they write again.",cg=e=>e instanceof Error?e.message:String(e),Cc=(e,t)=>`${e}:${t}`,Mc={props:{messagesDone:[],messagesSeen:{},messagesOpen:0},sync:{messagesDone:{to:"local",key:"social_messages_done"},messagesSeen:{to:"local",key:"social_messages_seen"}},_conversationResources:new Map,_threadResources:new Map,_inbox:null,_inboxKey:"",async connected(){this.$own([()=>{for(let e of[...this._conversationResources.values(),...this._threadResources.values()])e.dispose();this._inbox?.dispose()},this.$state.subscribe("scope",()=>this._watchInbox()),this.$state.subscribe("profiles",()=>this._watchInbox()),this.$state.subscribe("instagramAccounts",()=>this._watchInbox())])},_watchInbox(){let e=this.messagingProfiles().map(t=>`${t.id}:${t.instagramAccountId}`).join(",");e!==this._inboxKey&&(this._inboxKey=e,this._inbox?.invalidate())},messagesAvailable(e){return!e?.instagramAccountId||this.connection(e)!=="connected"?!1:this._instagram?.canMessage(e.instagramAccountId)??!1},messagingProfiles(){return this.available()?this.scopedProfiles().filter(e=>this.messagesAvailable(e)):[]},conversations(e){let t=this._conversationResources.get(e);if(t)return t;let s=fe(async()=>{let n=this._requireInstagram(),{accountId:r}=this._connectedProfile(e),i=[],o;do{let a=await n.messages(r,{fields:ag,...o?{after:o}:{}});i.push(...a.data),o=a.after??void 0}while(o&&i.length<Ec);return Tc(i.slice(0,Ec))},{name:`social:conversations:${e}`,ready:!1});return this._conversationResources.set(e,s),s},conversation(e,t){let s=Cc(e,t),n=this._threadResources.get(s);if(n)return n;let r=fe(async()=>{let i=this._requireInstagram(),{accountId:o}=this._connectedProfile(e);return await i.conversation(o,t)},{name:`social:conversation:${s}`,ready:!1});return this._threadResources.set(s,r),r},messagesInbox(){if(this._inbox)return this._inbox;let e=fe(async()=>{let t=Date.now(),s=[],n=[];for(let i of this.messagingProfiles())try{let o=await this.conversations(i.id).refresh(),a=String(i.instagramAccountId);for(let c of o)s.push(Ic({profile:i,accountId:a,conversation:c,done:!1,now:t}))}catch(o){n.push({profileId:i.id,handle:i.handle,message:cg(o)})}s.sort((i,o)=>qs(o.conversation)-qs(i.conversation));let r=qi(s,this.messagesDone);return this.messagesOpen=r.open,{...r,errors:n}},{name:"social:messages",ready:!1});return this._inbox=e,e},async refreshMessages(){for(let e of this._threadResources.values())e.invalidate();await this.messagesInbox().refresh()},async sendMessage(e,t,s){let n=this._requireInstagram(),r=s.trim();if(!r)throw new Error("Write a message to send.");let{accountId:i}=this._connectedProfile(e),o=this._inbox?.peek()?.items.find(u=>u.profileId===e&&u.other.id===t)??null,a=o?this._threadResources.get(Cc(e,o.conversation.id))?.peek():void 0;if(o&&!Bi(as(a??o.conversation),o.selfId).open)throw new Error(lg);let c=await n.sendMessage(i,t,r);return o&&await this.conversation(e,o.conversation.id).refresh(),await this.messagesInbox().refresh(),c},markConversationDone(e){this.messagesDone.includes(e)||(this.messagesDone=[...this.messagesDone,e]),this._applyDone()},reopenConversation(e){this.messagesDone=this.messagesDone.filter(t=>t!==e),this._applyDone()},_applyDone(){let e=this._inbox,t=e?.peek();if(!e||!t)return;let s=qi(t.items,this.messagesDone);this.messagesOpen=s.open,e.mutate(()=>({...t,...s}))},async checkMessages(){if(!this.available())return[];await this.refreshMessages();let e=this.messagesInbox().peek();if(!e)return[];let t=!Object.keys(this.messagesSeen).length,s={...this.messagesSeen},n=[],r=[];for(let i of e.items){let o=i.conversation.id,a=Dc(as(i.conversation),i.selfId,s[o]),c=a.at(-1);if(c?.created_time&&(s[o]=c.created_time,!t)){for(let u of a)n.push({handle:i.other.username,message:u});i.done&&r.push(o)}}if(Object.keys(s).some(i=>s[i]!==this.messagesSeen[i])&&(this.messagesSeen=s),r.length&&(this.messagesDone=this.messagesDone.filter(i=>!r.includes(i)),this._applyDone()),n.length){let i=[...new Set(n.map(c=>c.handle).filter(Boolean))],o=n[n.length-1],a=i.length===1?`@${i[0]}: ${Ac(o.message)}`:`From ${i.map(c=>`@${c}`).join(", ")}`;this._notify("info",n.length===1?"1 new message":`${n.length} new messages`,a)}return n.map(i=>i.message)}};var Oc="file:///media/_social/";var dg=Ze({name:"social",mixins:[Sc,Mc],props:{posts:[],profiles:[],experiments:[],scope:"all",savedReplies:[]},sync:{scope:{to:"local",key:"social_scope"}},async connected(){this.$own([we.on(()=>this.refresh()),de(Te,()=>this.refresh()),this.$state.subscribe("profiles",()=>{this.profiles.length&&!this.scopeProfile()&&(this.scope="all")})])},setScope(e){return this.scope=e!=="all"&&this.profiles.some(t=>t.id===e)?e:"all",this.scope},scopeProfile(){return this.scope==="all"?null:this.profiles.find(e=>e.id===this.scope)??null},inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},scopedPosts(){return this.posts.filter(e=>this.inScope(e))},scopedProfiles(){let e=this.scopeProfile();return e?[e]:this.profiles},scopedExperiments(){if(this.scope==="all")return this.experiments;let e=new Set(this.scopedPosts().map(t=>t.experimentId).filter(Boolean));return this.experiments.filter(t=>e.has(t.id))},async saveReply({id:e,title:t,text:s}){let n=await this.getSettings(),r={id:e||`reply_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,title:t,text:s},o=n.savedReplies.some(a=>a.id===r.id)?n.savedReplies.map(a=>a.id===r.id?r:a):[...n.savedReplies,r];return await this.saveSettings({...n,savedReplies:o}),this.savedReplies=o,r},async removeReply(e){let t=await this.getSettings(),s=t.savedReplies.filter(n=>n.id!==e);await this.saveSettings({...t,savedReplies:s}),this.savedReplies=s},async refresh(){if(!(await ne()).ready)return this.posts;await Fn(),this.posts=We(),this.profiles=ue(),this.experiments=Pi();let e=await this.getSettings();return this.savedReplies=e.savedReplies,this.posts},listPosts(){return We()},listProfiles(){return ue()},listExperiments(){return Pi()},getPost(e){return Ne(e)},getProfile(e){return st(e)},getExperiment(e){return Kl(e)},newPost(e){return At(e)},newProfile(e){return Rt(e)},newExperiment(e){return Wn(e)},async savePost(e){let t=await kt(e);return await this.refresh(),t},async saveProfile(e){let t=await _t(e);return await this.refresh(),t},async saveExperiment(e){let t=await qn(e);return await this.refresh(),t},async deletePost(e){await Ul(e),await this.refresh()},async deleteProfile(e){await Bn(e),await this.refresh()},async deleteExperiment(e){await Yl(e),await this.refresh()},setPostStatus(e,t){return St(e,t)},async logFollowerCount(e,t){let s=await Vl(e,t);return await this.refresh(),s},getActiveProfile(){return Un()},findPostByCarousel(e){return Gl(e)},postsAbout(e){return We().filter(t=>t.about.includes(e))},captionForPlatform(e,t){return ql(e,t)},slideCaption(e,t){return Wl(e,t)},migrateProfilesToAccounts(){return Bl()},platforms(){return nt},platform(e){return Z(e)},statusList(){return rt},status(e){return Nt(e)},verdicts(){return Ci},verdictMeta(e){return Hl(e)},latestSnapshot(e){return B(e)},engagementRate(e){return He(e)},metricsDue(e,t){return je(e,t)},contentKind(e){return Fs(e)},buildCuts(e){return Vs(e,Se())},experimentSummary(e,t){return Zl(e,t)},kpis(e){return Kn(e,Se())},compactNumber(e){return Q(e)},formatER(e){return ft(e)},objectiveMetric(e){return Lt(e)},getSettings(){return Sn()},async saveSettings(e){return An(e)},resolveCta(e,t){return pl(e,t)},defaultSettings(){return ul},defaultElementToggles(){return dl},createTrialVariants(){return Promise.resolve(null)},async fetchPostStats(e,t){return{}},async importerAvailable(e){return!1},socialRoot(){return Oc}}),_=dg;var Ki=864e5,ug=36e5,pg="2024-01-01",mg="16:00",hg=500,Yi=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Lc=e=>{let[t,s,n]=e.split("-").map(Number);return Math.round(Date.UTC(t,s-1,n)/Ki)},Pc=e=>new Date(e*Ki).toISOString().slice(0,10),Rc=e=>new Date(e*Ki).getUTCDay(),fg=(e,t)=>new Date(Date.UTC(e,t+1,0)).getUTCDate(),gg=e=>e.tz||Intl.DateTimeFormat().resolvedOptions().timeZone,Wi=e=>/^\d{1,2}:\d{2}$/.test(e.time||"")?e.time:mg,Hi=e=>{let t=Number(e.weekday);return Number.isInteger(t)&&t>=0&&t<=6?t:5},bg=(e,t)=>{if(Rc(t)!==Hi(e))return!1;if(e.every!=="2-weeks")return!0;let s=Lc(e.anchor||pg),n=s+(Hi(e)-Rc(s)+7)%7;return t>=n&&(t-n)%14===0},yg=(e,t,s)=>{let n=fg(t,s);if(e.day==="last")return n;let r=Number(e.day);return Math.min(Number.isInteger(r)&&r>=1?r:1,n)},Ws=(e,t)=>{if(!e||e.every==="after-event")return null;let s=Date.parse(t),n=gg(e),r=Wi(e),i=Lc(pt(new Date(s).toISOString(),n).date);if(e.every==="month"){let[o,a]=Pc(i).split("-").map(Number);for(let c=0;c<14;c++){let u=o+Math.floor((a-1+c)/12),p=(a-1+c)%12,b=`${u}-${String(p+1).padStart(2,"0")}-${String(yg(e,u,p)).padStart(2,"0")}`,f=et(b,r,n);if(f&&Date.parse(f)>s)return f}return null}for(let o=i-1;o<=i+15;o++){if(!bg(e,o))continue;let a=et(Pc(o),r,n);if(a&&Date.parse(a)>s)return a}return null},Gi=(e,t,s)=>{let n=Date.parse(s),r=[],i=Ws(e,new Date(Date.parse(t)-1).toISOString());for(;i&&Date.parse(i)<n&&r.length<hg;)r.push(i),i=Ws(e,i);return r},Nc=(e,t)=>new Date(Date.parse(e)-(Number(t)||0)*ug).toISOString(),vg=e=>{let t=e%100;return t>=11&&t<=13?`${e}th`:`${e}${["th","st","nd","rd"][e%10]||"th"}`},jc=e=>{if(!e)return"";if(e.every==="after-event")return"After each event";if(e.every==="month")return e.day==="last"?"Monthly on the last day":`Monthly on the ${vg(Number(e.day)||1)}`;let t=Yi[Hi(e)];return e.every==="2-weeks"?`Every other ${t} ${Wi(e)}`:`Every ${t} ${Wi(e)}`},zc=(e,t)=>pt(e,t||Intl.DateTimeFormat().resolvedOptions().timeZone).date;var Fc={complete:{from:["listed"],to:"filled"},incomplete:{from:["filled"],to:"listed"},start:{from:["listed","filled"],to:"rendering"},defer:{from:["rendering"],to:"listed"},render:{from:["rendering"],to:"rendered"},auto:{from:["rendering"],to:"approved"},approve:{from:["rendered"],to:"approved"},unapprove:{from:["approved"],to:"rendered"},publish:{from:["approved"],to:"published"},skip:{from:["listed","filled"],to:"skipped"},fail:{from:["rendering"],to:"failed"},retry:{from:["failed"],to:"rendering"},refill:{from:["rendered","approved"],to:"rendering"}},Vc=["listed","filled","rendering","rendered","approved","published","skipped","failed"],Uc=(e,t)=>!!Fc[t]?.from.includes(e),ze=(e,t,s={})=>{let n=Fc[t];if(!n)throw new Error(`unknown edition event "${t}"`);if(!n.from.includes(e.status))throw new Error(`an edition that is ${e.status} cannot ${t}`);return{...e,...s,status:n.to,updatedAt:s.updatedAt||new Date().toISOString()}},Ft=(e,t={})=>({at:e,ideaId:t.ideaId??null,inputs:t.inputs??{},projects:[],renders:{},postId:null,status:"listed",startedAt:null,notifiedAt:null,error:null,updatedAt:t.updatedAt||new Date().toISOString()}),Qn=e=>e!=="published"&&e!=="skipped",Bc=e=>e.status==="rendered"||e.status==="failed"||e.status==="listed"&&!!e.notifiedAt,qc={listed:{label:"Listed",variant:"default"},filled:{label:"Ready",variant:"info"},rendering:{label:"Rendering",variant:"info"},rendered:{label:"To review",variant:"warning"},approved:{label:"Approved",variant:"success"},published:{label:"Published",variant:"success"},skipped:{label:"Skipped",variant:"default"},failed:{label:"Failed",variant:"danger"}};var Jn="series",Wc="series",wg=["week","2-weeks","month","after-event"],ls=new Map,Hc=e=>`series://${e}`,xg=()=>`ser_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,$g=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48),Zi=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Zn=(e,t)=>e===""||e==null||!Number.isFinite(Number(e))?t:Number(e),kg=e=>{let t=Zi(e)?e:{};return{every:wg.includes(String(t.every))?t.every:"week",weekday:Math.min(6,Math.max(0,Math.trunc(Zn(t.weekday,5)))),day:t.day==="last"?"last":Math.min(31,Math.max(1,Math.trunc(Zn(t.day,1)))),time:/^\d{1,2}:\d{2}$/.test(String(t.time||""))?String(t.time):"16:00",tz:String(t.tz||"")||Intl.DateTimeFormat().resolvedOptions().timeZone,anchor:/^\d{4}-\d{2}-\d{2}$/.test(String(t.anchor||""))?String(t.anchor):""}},pe=e=>typeof e=="string"&&e?e:null,Hs=e=>Zi(e)?e:{},_g=e=>Vc.includes(e),Sg=e=>{let t=Hs(e),s=Ft(new Date(String(t.at)).toISOString(),{updatedAt:pe(t.updatedAt)||void 0}),n=Array.isArray(t.projects)?t.projects.map(Hs).filter(r=>pe(r.slug)):[];return{...s,ideaId:pe(t.ideaId),inputs:Hs(t.inputs),projects:n.map(r=>({output:String(r.output||""),slug:String(r.slug)})),renders:Hs(t.renders),postId:pe(t.postId),status:_g(t.status)?t.status:"listed",startedAt:pe(t.startedAt),notifiedAt:pe(t.notifiedAt),error:pe(t.error)}},Ag=e=>[...e].sort((t,s)=>Date.parse(t.at)-Date.parse(s.at)),Tt=(e,t)=>({id:String(e.id||""),type:Wc,title:pe(e.title)||"Untitled series",accountId:pe(e.accountId),templateId:pe(e.templateId),kind:pe(e.kind),sourceId:pe(e.sourceId)||"list",sourceOptions:Hs(e.sourceOptions),cadence:kg(e.cadence),mode:e.mode==="auto"?"auto":"review",leadTimeHours:Zn(e.leadTimeHours,20),enabled:e.enabled!==!1,minItems:Math.max(0,Math.trunc(Zn(e.minItems,0))),nextAt:pe(e.nextAt),lastAt:pe(e.lastAt),editions:Ag(Array.isArray(e.editions)?e.editions.filter(s=>Zi(s)&&!Number.isNaN(Date.parse(String(s.at)))).map(Sg):[]),createdAt:pe(e.createdAt),updatedAt:pe(e.updatedAt),body:String(e.body||""),slug:t||pe(e.slug)||""}),Qi=e=>{let{slug:t,...s}=Tt(e);return s},Xi=async()=>{ls.clear();for(let e of await mt(Jn)){if(e.kind!=="file"||!e.name.endsWith(".md"))continue;let t=await J(`${Jn}/${e.name}`);if(t===null)continue;let s=ye(t);s.type===Wc&&ls.set(`${Jn}/${e.name.replace(/\.md$/,"")}`,s)}},Ks=()=>{let e=[...ls.entries()].map(([t,s])=>Tt(s,t));return e.sort((t,s)=>t.title.localeCompare(s.title)),e},Xn=e=>[...ls.entries()].find(([,t])=>t.id===e)?.[0]??null,Ys=async e=>{let t=Xn(e);if(!t)return null;let s=await J(`${t}.md`);return s===null?null:Tt(ye(s),t)},Tg=async(e,t)=>{let s=`${Jn}/${$g(e)||t.replace(/_/g,"-")}`,n=s,r=2;for(;await J(`${n}.md`);)n=`${s}-${r++}`;return n},Kc=(e={})=>Tt({minItems:3,...e,id:e.id||xg()}),Ji=(e,t)=>ls.set(e,t),Ig=e=>ls.delete(e),Yc=async e=>{if(!e?.id)throw new Error("series id required");let t=Xn(e.id),s=new Date().toISOString();if(t){let i=Le(`${t}.md`),o=await he.snapshot([i],`Edit ${e.title}`,async()=>{let a=Qi(e);return await ve(`${t}.md`,Ce(a)),a});return Ji(t,o),Tt(o,t)}let n=await Tg(e.title,e.id),r={...Qi(e),createdAt:e.createdAt||s,updatedAt:s};return await ve(`${n}.md`,Ce(r)),Ji(n,r),Tt(r,n)},Fe=async(e,t,s)=>{let n=Xn(e);if(!n)throw new Error(`unknown series "${e}"`);let r=Le(`${n}.md`),i=await he.snapshot([r],t,async()=>{let o=await J(`${n}.md`),a=Tt(o===null?{}:ye(o),n),c=Qi(await s(a));return await ve(`${n}.md`,Ce(c)),c});return Ji(n,i),Tt(i,n)},Gc=async e=>{let t=Xn(e);t&&(await he.snapshot([Le(`${t}.md`)],"Delete series",()=>es(`${t}.md`)),Ig(t))};var eo=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var Ke=e=>e.id||e.key||"",er=e=>e.defaultValue!==void 0?e.defaultValue:e.default;var Cg=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Mg=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),Qc=(e,t)=>{let s=Ke(e),n={name:s,label:e.label||eo(s),type:Cg(e),required:!!e.required};if(e.placeholder&&(n.placeholder=e.placeholder),e.help&&(n.help=e.help),e.options&&(n.options=Mg(e.options)),er(e)!==void 0&&(n.defaultValue=er(e)),e.min!==void 0&&(n.min=e.min),e.step!==void 0&&(n.step=e.step),e.media&&(n.accept=e.media),e.type!=="list")return e.max!==void 0&&(n.max=e.max),n;n.itemFields=(e.itemSchema??[]).filter(o=>Ke(o)).map(o=>Qc(o,t)),n.addLabel=t.addLabel??"Add",n.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let r=e.dataImporter,i=t.onImportClick;return r!==void 0&&r.length>0&&i!==void 0&&(n.actions=[{label:"Import",icon:"import",title:`Import data from ${r}`,onClick:()=>i(r)}]),n},tr=(e=[],t={})=>e.filter(s=>Ke(s)).map(s=>Qc(s,t));var sr=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),to=(e,t)=>{let s=e;for(let n of sr(t)){if(s==null||typeof s!="object")return;s=s[n]}return s},Jc=(e,t,s)=>{let n=sr(t);if(!n.length)return e;let r=e;for(let i=0;i<n.length-1;i++){let o=n[i],a=r[o];(a==null||typeof a!="object")&&(r[o]=typeof n[i+1]=="number"?[]:{}),r=r[o]}return r[n[n.length-1]]=s,e};var rr=e=>sr(e).join("."),cs=new Map,Zc={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},xe=(e,t)=>{cs.set(e,t)},Xc=e=>cs.get(e);var ed=e=>{let t=new Set,s=n=>{let r=n.cmsType||n.type,i=Zc[r]??(cs.has(r)?[]:Zc.text);for(let o of i)t.add(o);if(n.type==="object")for(let o of n.fields||[])s(o);if(n.type==="array"){n.itemField&&s(n.itemField);for(let o of n.itemFields||[])s(o)}};for(let n of e)s(n);return t},nr=(e,t,s=()=>{},n=l)=>(cs.get(e.cmsType||e.type)||cs.get("text"))(e,t,s,n),Ve=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let s=e.target;return s?.type==="checkbox"?!!s.checked:s?.value},no=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Pg=(e,t="")=>((s,n,r,i)=>i`
    <lc-input
      @input=${o=>r(Ve(o))}
      @change=${o=>r(Ve(o))}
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
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])xe(e,Pg(e,t));xe("color",(e,t,s,n)=>n`
  <lc-color-picker
    @input=${r=>s(Ve(r))}
    @change=${r=>s(Ve(r))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${no(e.options).map(r=>String(r.value))}
  ></lc-color-picker>
`);xe("week-hours",(e,t,s,n)=>n`
  <lc-week-hours
    @change=${r=>s(Ve(r))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);xe("textarea",(e,t,s,n)=>n`
  <lc-textarea
    @input=${r=>s(Ve(r))}
    @change=${r=>s(Ve(r))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);xe("select",(e,t,s,n)=>n`
  <lc-select
    @change=${r=>s(Ve(r))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||L("lc-select","placeholder")}
    .options=${no(e.options)}
  ></lc-select>
`);xe("multi-select",(e,t,s,n)=>n`
  <lc-select
    @change=${r=>s(Ve(r))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${no(e.options)}
  ></lc-select>
`);var td=((e,t,s,n)=>n`
  <lc-checkbox
    @change=${r=>s(Ve(r))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);xe("checkbox",td);xe("switch",td);xe("file",(e,t,s,n)=>n`
  <lc-file-upload
    @change=${r=>s(r.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);xe("files",(e,t,s,n)=>n`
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
`);xe("json",(e,t,s,n)=>n`
  <lc-textarea
    @input=${r=>s(Ve(r))}
    @change=${r=>s(Ve(r))}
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
`);var so=(e,t,s,n,r)=>{let i=e.errors??{},o=i[rr(t.name)],a={...t,errors:i};return o?r`
    <div class="form-field has-error">
      ${nr(a,s,n,r)}
      <span class="form-error" role="alert">${o}</span>
    </div>
  `:nr(a,s,n,r)};xe("object",(e,t,s,n)=>{let r=(e.fields||[]).map(i=>so(e,{...i,name:`${e.name}.${i.name}`},to(t,i.name),o=>s({...t&&typeof t=="object"?t:{},[i.name]:o}),n));return e.collapsible?n`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${r}</div>
      </lc-accordion>
    `:n`
    <fieldset class="lc-form-group">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${r}
    </fieldset>
  `});xe("array",(e,t,s,n)=>{let r=Array.isArray(t)?t:[],i=e.itemFields||[],o=!i.length&&e.itemField?e.itemField:null,a=()=>o?o.defaultValue??null:Object.fromEntries(i.map(f=>[f.name,f.defaultValue??null])),c=(f,y)=>s(r.map((w,A)=>A===f?y:w)),u=(f,y)=>{let w=f+y;if(w<0||w>=r.length)return;let A=[...r];[A[f],A[w]]=[A[w],A[f]],s(A)},p=e.max!=null&&r.length>=Number(e.max),b=e.emptyLabel??L("lc-field","nothingYet");return n`
    <fieldset class="lc-form-list">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${r.length===0&&b?n`<p class="lc-form-list-empty">${b}</p>`:""}
      ${r.map((f,y)=>n`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${o?so(e,{...o,name:`${e.name}[${y}]`,label:o.label||""},f,w=>s(r.map((A,I)=>I===y?w:A)),n):i.map(w=>so(e,{...w,name:`${e.name}[${y}].${w.name}`},to(f,w.name),A=>c(y,{...f&&typeof f=="object"?f:{},[w.name]:A}),n))}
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
  `});var Rg=new Set(cs.keys()),sd=e=>Rg.has(e.cmsType||e.type);xe("media-uri",(e,t,s,n)=>n`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${r=>s(r.detail?.value)}
  ></library-uri-field>
`);var nd=(e,t,s,n={})=>l`
  <lc-form
    layout="stacked"
    .fields=${tr(e,n)}
    .data=${t||{}}
    @field-change=${r=>s(r.detail.name,r.detail.value)}
  ></lc-form>
`;var Lg=["coverTitle","title"],rd=e=>e.creates?e.variables.find(t=>t.type==="list"&&Ke(t))??null:null,Ng=()=>U.templateKinds().filter(e=>rd(e)),id=e=>e.kind?U.templateKind(e.kind):null,ir=e=>{let t=id(e);return t?rd(t):null},od=(e,t)=>{let s=e?t.inputs[Ke(e)]:null;return Array.isArray(s)?s:[]},ad=(e,t)=>{let s=e?.itemSchema?.map(Ke).find(Boolean);return s?String(t?.[s]??"").trim()!=="":t!=null&&Object.values(t).some(n=>String(n??"").trim()!=="")},jg=(e,t)=>{let s=ir(e);return od(s,t).filter(n=>ad(s,n)).length},zg=e=>String(ir(e)?.label||"entries").toLowerCase(),Fg={id:"list",label:"A list per edition",description:"Type in each edition's title and its entries: places, tips, picks.",icon:"list-ordered",kinds:()=>Ng().map(e=>e.id),fields(e){let t=ir(e),s=[{key:"title",label:"Edition title",type:"text",required:!0,placeholder:"5 bars in Copacabana"}];return t?[...s,{...t,default:[],itemSchema:(t.itemSchema||[]).filter(n=>!n.advanced)}]:s},editionLabel(e,t){return String(t.inputs.title||"").trim()||e.title},async ready(e,t){let s=Math.max(1,e.minItems||0),n=jg(e,t);return n>=s?{ok:!0}:{ok:!1,missing:`${n} of ${s} ${zg(e)} filled`}},async inputs(e,t){let s=id(e),n=ir(e),{title:r,...i}=t.inputs,o={...i};n&&(o[Ke(n)]=od(n,t).filter(c=>ad(n,c)));let a=s?Lg.find(c=>s.variables.some(u=>Ke(u)===c)):null;return a&&String(r||"").trim()&&(o[a]=String(r).trim()),o}},ld=Fg;var cd=hi("studio.series.sources");var dd=36e5,Vg=24*dd,Ug=30*6e4,Bg=3,qg=100*Vg,ae=e=>new Date(e).toISOString(),ud=e=>e instanceof Error?e.message:String(e),it=e=>console.warn("[series]",ud(e)),Wg=e=>/^\/?series\//.test(String(e?.path||"")),Ye=(e,t)=>e.editions.find(s=>Date.parse(s.at)===Date.parse(t))??null,It=(e,t,s)=>{if(!Ye(e,t))throw new Error(`"${e.title}" has no edition at ${t}`);return{...e,editions:e.editions.map(n=>Date.parse(n.at)===Date.parse(t)?s(n):n)}},or=(e,t)=>{let s=Date.parse(t);return e.editions.filter(r=>Qn(r.status)&&Date.parse(r.at)>s).sort((r,i)=>Date.parse(r.at)-Date.parse(i.at))[0]?.at??Ws(e.cadence,t)},Hg=e=>!!e&&(e.status==="posted"||Object.values(e.publications||{}).some(t=>!!t?.mediaId)),ro=()=>_.listPosts(),Kg=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),Yg=(e,t)=>{let s={startedAt:t,error:null};if(e.status==="rendering"){if(Date.parse(t)-Date.parse(e.startedAt||t)<Ug)throw new Error("this edition is already rendering");return ze(ze(e,"fail",{error:"the last render stalled"}),"retry",s)}return ze(e,{listed:"start",filled:"start",failed:"retry",rendered:"refill",approved:"refill"}[e.status]??"start",s)},Gg=Ze({name:"series",props:{series:[],busy:{},lastTickAt:""},sync:{lastTickAt:{to:"local",key:"series_tick_at"}},_list:null,_timer:0,async connected(){this._list=fe(async()=>(await Xi(),Ks()),{name:"series:index",ready:!1,invalidateOn:we,filter:(t,s)=>s!==we||Wg(t)});let e=globalThis.navigator?.webdriver===!0;e||(this._timer=window.setInterval(()=>this.tick().catch(it),dd)),this.$own([this._list.subscribe(t=>{this.series=t??[]}),de(Te,()=>this._list.refresh().catch(it)),Si.on(()=>{this._list.refresh().then(()=>e?void 0:this.tick()).catch(it)}),()=>clearInterval(this._timer),()=>this._list.dispose()]),(await ne()).ready&&(await this._list.ensure(),await _.$ready,e||await this.tick().catch(it))},async refresh(){return(await ne()).ready?(await Xi(),await this._list.refresh()??[]):this.series},listSeries(){return Ks()},getSeries(e){return Ys(e)},newSeries(e={}){return Kc({...e,cadence:{tz:U.audienceTz(),...e.cadence||{}}})},async saveSeries(e){let t=e.templateId&&!e.kind?await this._kindOf(e):e.kind,s=new Date().toISOString(),n=await Yc({...e,kind:t,nextAt:or(e,s)});return await this.refresh(),n},async deleteSeries(e){await Gc(e),await this.refresh()},sources(){return[ld,...cd.items.value]},source(e){return this.sources().find(t=>t.id===e)??null},sourceKinds(e){return e?typeof e.kinds=="function"?e.kinds():e.kinds:[]},sourceFields(e){let t=this.source(e.sourceId)?.fields;return t?typeof t=="function"?t(e):t:[]},editionLabel(e,t){return this.source(e.sourceId)?.editionLabel(e,t)||e.title},describeCadence(e){return jc(e)},nextEdition(e,t=Date.now()){let s=Date.parse(ae(t)),n=e.editions.filter(i=>Qn(i.status)&&Date.parse(i.at)>s);if(n.length)return n[0];let r=Ws(e.cadence,ae(t));return r?Ft(r):null},async ensureUpcoming(e,t=Date.now()){let s=ae(t),n=ae(Date.parse(s)+qg),r=this.source(e.sourceId),i=e.cadence.every==="after-event"?await r?.occurrences?.(e,s,n)??[]:Gi(e.cadence,s,n),o=new Set(e.editions.map(u=>Date.parse(u.at))),a=i.slice(0,Bg).map(ae).filter(u=>!o.has(Date.parse(u)));if(!a.length)return e;let c=await Fe(e.id,"List upcoming editions",u=>{let p=new Set(u.editions.map(y=>Date.parse(y.at))),b=a.filter(y=>!p.has(Date.parse(y))).map(y=>Ft(y,r?.defaults?.(u,y)??{})),f=[...u.editions,...b].sort((y,w)=>Date.parse(y.at)-Date.parse(w.at));return{...u,editions:f,nextAt:or({...u,editions:f},s)}});return await this.refresh(),c},async edition(e,t){let s=await Ys(e);return s?Ye(s,ae(t)):null},async setEdition(e,t,s){let n=ae(t),r={...s};delete r.status,delete r.at;let i=new Date().toISOString(),o=await this._settle(await Fe(e,"Edit edition",a=>It(a,n,c=>({...c,...r,updatedAt:i}))),n);return await this.refresh(),Ye(o,n)},async addEdition(e,t,s={}){let n=ae(t),r=await Ys(e);if(!r)throw new Error(`unknown series "${e}"`);if(Ye(r,n))return this.setEdition(e,n,s.inputs?{inputs:s.inputs}:{});let i=this.source(r.sourceId),o=new Date().toISOString(),a=await Fe(e,"Add edition",u=>{let p=Ft(n,{...i?.defaults?.(u,n)??{},...s}),b=[...u.editions,p].sort((f,y)=>Date.parse(f.at)-Date.parse(y.at));return{...u,editions:b,nextAt:or({...u,editions:b},o)}}),c=await this._settle(a,n);return await this.refresh(),Ye(c,n)},async _settle(e,t){let s=Ye(e,t),n=this.source(e.sourceId);if(!s||!n||s.status!=="listed"&&s.status!=="filled")return e;let{ok:r}=await n.ready(e,s),i=r&&s.status==="listed"?"complete":!r&&s.status==="filled"?"incomplete":null;return i?Fe(e.id,r?"Edition ready":"Edition incomplete",o=>It(o,t,a=>Uc(a.status,i)?ze(a,i):a)):e},async _kindOf(e){return e.kind?e.kind:e.templateId?(await U.templateEntries()).find(t=>t.id===e.templateId)?.kind??null:null},_notify(e,t,s,n){let r=s==="warn"?"warning":s==="error"?"error":"info";z.notify({title:e,body:t,kind:r}),console.info(`[series] ${e} (${n}): ${t}`)},async fillEdition(e,t){let s=ae(t);if(this.busy[e])throw new Error(`this series is already filling the edition of ${this.busy[e]}`);this.busy={...this.busy,[e]:s};let n=!1;try{let r=new Date().toISOString(),i=await Fe(e,"Fill edition",T=>It(T,s,C=>Yg(C,r)));n=!0,await this.refresh();let o=Ye(i,s),a=this.source(i.sourceId);if(!a)throw new Error(`no source "${i.sourceId}" is installed`);let c=await a.ready(i,o);if(!c.ok){let T=a.editionLabel(i,o)||i.title;return i=await Fe(e,"Edition waits for input",C=>It(C,s,S=>ze(S,"defer",{startedAt:null,notifiedAt:S.notifiedAt||r}))),o.notifiedAt||this._notify(`${i.title} needs input`,`${T}: ${c.missing||"the edition is not complete"}.`,"warn",e),{ok:!1,missing:c.missing,edition:Ye(i,s)??void 0}}if(!i.templateId)throw new Error("the series has no template");let u=await a.inputs(i,o),p=a.editionLabel(i,o)||i.title,b=await a.caption?.(i,o,u)||p,f=o.projects;if(f.length)for(let T of f)await U.refillTemplate(T.slug,{templateId:i.templateId,inputs:u});else f=(await U.createFromTemplate({templateId:i.templateId,inputs:u,name:p,slug:`${i.slug}/${zc(s,i.cadence.tz)}`,open:!1})).projects.map(({output:C,slug:S})=>({output:C,slug:S})),await Fe(e,"Record edition projects",C=>It(C,s,S=>({...S,projects:f})));let y={},w=[];for(let[T,C]of f.entries()){let S=await U.renderProject({slug:C.slug});if(!S.outputs)throw new Error("the render was cancelled");let R=o.renders[C.output];R&&R!==S.id&&await U.deleteRender(C.slug,R).catch(()=>{}),y[C.output]=S.id;let W=U.projectRenderUri(C.slug,S.id,"");T===0&&(w=S.outputs.map(q=>q.uri).filter(q=>q.startsWith(W)))}let I=U.templateKind(await this._kindOf(i)||"")?.creates==="carousel",m=i.mode==="auto",g=(o.postId?await _.getPost(o.postId):null)??_.newPost({profileIds:i.accountId?[i.accountId]:[]}),x=await _.savePost({...g,profileIds:i.accountId?[i.accountId]:g.profileIds,title:p,body:b,format:I?"carousel":"single",carouselSlug:I?f[0].slug:null,assets:w,coverUri:w[0]||null,series:i.id,templateId:i.templateId,scheduledAt:s,status:m?"scheduled":"draft"});return i=await Fe(e,m?"Schedule edition":"Edition ready to review",T=>{let C=It(T,s,S=>ze(S,m?"auto":"render",{projects:f,renders:y,postId:x.id,error:null,notifiedAt:null}));return{...C,lastAt:r,nextAt:or(C,r)}}),m&&_.reconcileJobs().catch(it),{ok:!0,edition:Ye(i,s)??void 0,postId:x.id}}catch(r){if(!n)throw r;let i=ud(r);await Fe(e,"Edition failed",a=>It(a,s,c=>c.status==="rendering"?ze(c,"fail",{error:i}):{...c,error:i})).catch(it);let o=this.series.find(a=>a.id===e);return this._notify(`${o?.title||"A series"} could not make its edition`,i,"error",e),{ok:!1,error:i}}finally{this.busy=Kg(this.busy,e),await this.refresh().catch(it)}},async _move(e,t,s,n,r={}){let i=ae(t),o=await Fe(e,n,a=>It(a,i,c=>ze(c,s,r)));return await this.refresh(),Ye(o,i)},async _post(e,t){let s=await this.edition(e,t);if(!s)throw new Error(`no edition at ${t}`);return{edition:s,post:s.postId?await _.getPost(s.postId):null}},async approveEdition(e,t){let s=ae(t),{edition:n,post:r}=await this._post(e,s);ze(n,"approve"),r&&await _.savePost({..._.setPostStatus(r,"scheduled"),scheduledAt:s});let i=await this._move(e,s,"approve","Approve edition");return _.reconcileJobs().catch(it),i},async unapproveEdition(e,t){let s=ae(t),{edition:n,post:r}=await this._post(e,s);ze(n,"unapprove"),r&&await _.savePost(_.setPostStatus(r,"draft"));let i=await this._move(e,s,"unapprove","Unapprove edition");return _.reconcileJobs().catch(it),i},skipEdition(e,t){return this._move(e,t,"skip","Skip edition")},async retryEdition(e,t){if((await this.edition(e,t))?.status!=="failed")throw new Error("only a failed edition is retried");return this.fillEdition(e,t)},async runNow(e,{at:t,inputs:s}={}){let n=await Ys(e);if(!n)throw new Error(`unknown series "${e}"`);let r=t?ae(t):this.nextEdition(n)?.at;if(!r)throw new Error("this series has no next edition; name one with at");return Ye(n,r)?s&&await this.setEdition(e,r,{inputs:s}):await this.addEdition(e,r,s?{inputs:s}:{}),this.fillEdition(e,r)},tick(e=Date.now()){let t=globalThis.navigator?.locks;return t?t.request("series:tick",{ifAvailable:!0},s=>s?this._tick(e):null):this._tick(e)},async _tick(e){let t=ae(e),s=Date.parse(t),n=0;for(let i of Ks()){if(!i.enabled)continue;let o=await this.ensureUpcoming(i,t),a=this.source(o.sourceId);for(let c of o.editions){if(c.status!=="listed"&&c.status!=="filled"||Date.parse(Nc(c.at,o.leadTimeHours))>s||s>=Date.parse(c.at)||this.busy[o.id]||c.notifiedAt&&a&&!(await a.ready(o,c)).ok)continue;(await this.fillEdition(o.id,c.at).catch(p=>(it(p),{ok:!1}))).ok&&n++}}let r=await this.mirrorPublished();return this.lastTickAt=new Date().toISOString(),{filled:n,published:r}},async mirrorPublished(){let e=new Map(ro().map(s=>[s.id,s])),t=0;for(let s of Ks()){let n=s.editions.filter(i=>i.status==="approved"&&i.postId&&Hg(e.get(i.postId)));if(!n.length)continue;let r=new Set(n.map(i=>Date.parse(i.at)));await Fe(s.id,"Mark editions published",i=>({...i,editions:i.editions.map(o=>r.has(Date.parse(o.at))&&o.status==="approved"?ze(o,"publish"):o)})),t+=n.length}return t&&await this.refresh(),t},forecast(e,t,{scope:s="all"}={}){let n=Date.parse(ae(e)),r=Date.parse(ae(t)),i=new Map(ro().map(a=>[a.id,a])),o=[];for(let a of this.series){if(!a.enabled||s&&s!=="all"&&a.accountId!==s)continue;let c=p=>({seriesId:a.id,title:a.title,at:p.at,status:p.status,mode:a.mode,label:this.editionLabel(a,p),postId:p.postId,accountId:a.accountId}),u=new Set(a.editions.map(p=>Date.parse(p.at)));for(let p of a.editions){let b=Date.parse(p.at);b<n||b>=r||!Qn(p.status)||p.postId&&i.get(p.postId)?.status==="scheduled"||o.push(c(p))}for(let p of Gi(a.cadence,ae(n),ae(r)))u.has(Date.parse(p))||o.push(c(Ft(p)))}return o.sort((a,c)=>Date.parse(a.at)-Date.parse(c.at))},pastEditions(e){let t=ro(),s=new Map(t.map(o=>[o.id,o])),n=o=>{let a=_.latestSnapshot(o),c=Number(a?.reach);return Number.isFinite(c)&&c>0?c:null},r=t.filter(o=>o.status==="posted"&&(!e.accountId||o.profileIds.includes(e.accountId))).map(n).filter(o=>o!=null),i=r.length?r.reduce((o,a)=>o+a,0)/r.length:null;return e.editions.filter(o=>o.status==="published").sort((o,a)=>Date.parse(a.at)-Date.parse(o.at)).map(o=>{let a=o.postId?s.get(o.postId):null,c=n(a);return{at:o.at,label:this.editionLabel(e,o),postId:o.postId,publishedAt:a?.postedAt||null,reach:c,vsAvg:c!=null&&i?c/i:null}})},waitingCount(){return this.series.filter(e=>e.enabled).reduce((e,t)=>e+t.editions.filter(Bc).length,0)},uri(e){return Hc(e)}}),Y=Gg;var pd=e=>String(e?.id||""),md=async e=>{try{return await e()}catch(t){return z.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},Qg=()=>[oe("series.new",()=>O("series://new"),{title:"New series",icon:"plus"}),oe("series.list",()=>O("series://list"),{title:"Show series",icon:"repeat"}),oe("series.open",e=>O(`series://${pd(e)}`),{title:"Open series",icon:"repeat"}),oe("series.edit",e=>O(`series://edit/${pd(e)}`),{title:"Edit series",icon:"pencil"}),oe("series.runNow",e=>md(async()=>{let t=e,s=await Y.runNow(t.id,{at:t.at});return s.ok?z.message("The edition is rendered and its post is ready.",{kind:"info"}):z.message(s.missing||s.error||"The edition was not made.",{kind:s.missing?"warning":"error"}),s}),{title:"Run series now",icon:"play"}),oe("series.approve",e=>md(()=>{let t=e;return Y.approveEdition(t.id,t.at)}),{title:"Approve edition",icon:"check"})],hd={name:"series",routes:{"/series":{view:"series-list-view"},"/series/new":{view:"series-editor"},"/series/edit/:id":{view:"series-editor"},"/series/:id":{view:"series-list-view"}},sections:[{id:"series",title:"Series",icon:"repeat",path:"/series",order:30}],addresses:{fixed:[{uri:"series://list",path:"/series"},{uri:"series://new",path:"/series/new"}],parameterized:[{scheme:"series://edit/",route:"/series/edit/",param:"id"},{scheme:"series://",route:"/series/",param:"id"}]},controllers:[Y],register(){return Qg()}};var G=e=>typeof e=="string"?e:e==null?"":String(e),ar=(e,t,s)=>e.includes(t)?t:s,fd=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,io=e=>G(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),Gs=async e=>{let t=await J(`${e}.md`);return t===null?null:ye(t)},ds=(e,t)=>ve(`${e}.md`,Ce(t)),gd=e=>es(`${e}.md`),lr=async(e,t)=>{let s=[];for(let n of await mt(e)){if(n.kind!=="file"||!n.name.endsWith(".md"))continue;let r=`${e}/${n.name.replace(/\.md$/,"")}`,i=await J(`${r}.md`);if(i===null)continue;let o=ye(i);o.type===t&&s.push({slug:r,frontmatter:o})}return s},bd=async(e,t,s)=>{let n=io(t)||io(s)||"record",r=`${e}/${n}`,i=2;for(;await J(`${r}.md`);)r=`${e}/${n}-${i++}`;return r},us=e=>Le(`${e}.md`);var xd="ideas",$d="idea",ps=["captured","scripted","filming","studio","done"],Jg=["reel","carousel","image","story",""],Zg=["manual","inbox","hook","series"],Vt=new Map;var Xg=e=>Array.isArray(e)?e.map(t=>typeof t=="string"?{text:t,done:!1}:{text:G(t?.text),done:!!t?.done}).filter(t=>t.text.trim()):[],cr=(e={})=>{let t=Number(e.score);return{id:G(e.id),type:$d,...e.slug?{slug:G(e.slug)}:{},title:G(e.title).trim()||"Untitled idea",stage:ar(ps,e.stage,"captured"),hook:G(e.hook),topic:G(e.topic),accountId:G(e.accountId),format:ar(Jg,e.format,""),scriptId:G(e.scriptId),shotList:Xg(e.shotList),projectSlug:G(e.projectSlug),postId:G(e.postId),seriesId:G(e.seriesId),editionAt:G(e.editionAt),source:ar(Zg,e.source,"manual"),thoughtId:G(e.thoughtId),score:e.score===null||e.score===void 0||e.score===""||!Number.isFinite(t)?null:t,createdAt:e.createdAt?G(e.createdAt):null,updatedAt:e.updatedAt?G(e.updatedAt):null,body:G(e.body)}},yd=e=>ps.indexOf(e),kd=(e,t)=>t?.postedAt?"done":e.projectSlug&&yd(e.stage)<yd("studio")?"studio":e.stage,_d=e=>e.filter(t=>t.stage==="scripted"&&!t.projectSlug),vd=e=>G(e).slice(0,10),Sd=(e,t,s)=>e.find(n=>n.seriesId===t&&!!n.editionAt&&vd(n.editionAt)===vd(s))??null,wd=e=>new Set(G(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(t=>t.length>2)),eb=(e,t)=>{let s=wd(e),n=wd(t);if(!s.size||!n.size)return 0;let r=0;for(let i of s)n.has(i)&&r++;return r/Math.max(s.size,n.size)},tb=.3,Ad=(e,t)=>{if(!e.hook.trim())return null;let s=null,n=0;for(let i of t){let o=eb(e.hook,i.hook);o>n&&(s=i,n=o)}if(!s||n<tb)return null;if(s.verdict==="kill")return 1;let r=s.verdict==="keep"||s.verdict==="scale"?1:0;return Math.max(1,Math.min(10,Math.round((s.reach??1)*5*n+r)))},Td=async()=>{Vt.clear();for(let{slug:e,frontmatter:t}of await lr(xd,$d))Vt.set(e,t)},oo=()=>[...Vt.entries()].map(([e,t])=>cr({...t,slug:e})).sort((e,t)=>(t.updatedAt||"")<(e.updatedAt||"")?-1:1),ao=e=>[...Vt.entries()].find(([,t])=>t.id===e)?.[0]??null,lo=async e=>{let t=ao(e);if(!t)return null;let s=await Gs(t);return s?cr({...s,slug:t}):null},Id=(e={})=>cr({source:"manual",stage:"captured",...e,id:fd("idea")}),Dd=async e=>{if(!e?.id)throw new Error("Idea id required");let t=new Date().toISOString(),{slug:s,...n}=cr({...e}),r={...n,createdAt:n.createdAt||t,updatedAt:t},i=s||ao(e.id);if(i)return await he.snapshot([us(i)],`Edit ${r.title}`,()=>ds(i,r)),Vt.set(i,r),{...r,slug:i};let o=await bd(xd,r.title,e.id);return await ds(o,r),Vt.set(o,r),{...r,slug:o}},Ed=async e=>{let t=ao(e);t&&(await he.snapshot([us(t)],"Delete idea",()=>gd(t)),Vt.delete(t))};var sb=/^\s*[-*]\s+["“](.+?)["”]\s*(.*)$/,nb=new Set(["keep","kill","scale"]),ms=e=>e.trim().toLowerCase(),Cd=e=>Math.round(e*100)/100,rb=(e,t)=>{let s=/posts:\s*(\d+)/i.exec(t),n=/reach:\s*(\d+(?:\.\d+)?)\s*x?/i.exec(t),r=t.split("|").map(o=>o.trim().toLowerCase()).find(o=>nb.has(o))??"",i=/^\(from\s/i.test(t.trim());return{hook:e.trim(),posts:s?Number(s[1]):i?1:0,reach:n?Number(n[1]):null,verdict:r}},co=e=>{let t=new Map;for(let s of String(e||"").split(`
`)){let n=sb.exec(s);if(!n||!n[1].trim())continue;let r=rb(n[1],n[2]),i=t.get(ms(r.hook));if(!i){t.set(ms(r.hook),r);continue}i.posts+=r.posts,r.reach!==null&&(i.reach=r.reach),r.verdict&&(i.verdict=r.verdict)}return[...t.values()]},ib=e=>e.map(t=>[`- "${t.hook}"`,`posts: ${t.posts}`,t.reach===null?"":`reach: ${Cd(t.reach)}x`,t.verdict].filter(Boolean).join(" | ")).join(`
`),Md=(e,t)=>{let s=ib([t]),n=!1,r=String(e||"").split(`
`).flatMap(o=>{let a=co(o)[0];return!a||ms(a.hook)!==ms(t.hook)?[o]:n?[]:(n=!0,[s])});if(n)return r.join(`
`);let i=String(e||"").trimEnd();return`${i?`${i}
`:""}${s}
`},Od=(e,t,s)=>{let n=o=>{let a=s(o),c=Number(a?.reach??a?.views);return Number.isFinite(c)&&c>0?c:null},r=o=>{let a=o.filter(c=>c!==null);return a.length?a.reduce((c,u)=>c+u,0)/a.length:null},i=r(t.map(n));return e.map(o=>{let a=t.filter(u=>typeof u.hook=="string"&&ms(u.hook)===ms(o.hook)),c=r(a.map(n));return{...o,posts:a.length||o.posts,reach:c!==null&&i?Cd(c/i):o.reach,avgReach:c===null?null:Math.round(c)}})},Pd=e=>e.filter(t=>t.verdict!=="kill"&&t.reach!==null).reduce((t,s)=>{if(!t)return s;let n=s.reach,r=t.reach;return n>r||n===r&&s.posts>t.posts?s:t},null);var Dt="strategy",Qs="strategy",ik=`${Dt}/hooks-library`,Js=new Map,uo=(e,t)=>{let s=e.metadata&&typeof e.metadata=="object"?e.metadata:{};return{id:G(e.id)||t.split("/").pop()||"strategy",slug:t,type:G(e.type)||Qs,title:G(e.title)||"Untitled strategy",tags:Array.isArray(e.tags)?e.tags.map(G).filter(Boolean):[],template:G(s.template),body:G(e.body)}},Rd=async()=>{Js.clear();for(let{slug:e,frontmatter:t}of await lr(Dt,Qs))Js.set(e,t)},Ld=()=>[...Js.entries()].map(([e,t])=>uo(t,e)).sort((e,t)=>e.title.localeCompare(t.title)),po=async e=>{let t=e.startsWith(`${Dt}/`)?e:`${Dt}/${e}`,s=await Gs(t);return s?uo(s,t):null},Nd=async e=>{let t=e.slug.startsWith(`${Dt}/`)?e.slug:`${Dt}/${e.slug}`,s={id:e.id||t.split("/").pop()||"strategy",slug:t.split("/").pop()||"strategy",type:Qs,title:e.title,tags:e.tags,metadata:{template:e.template||t.split("/").pop()||"strategy"},body:e.body};return await he.snapshot([us(t)],`Edit ${e.title}`,()=>ds(t,s)),Js.set(t,s),uo(s,t)},jd=async(e,t,s)=>{let n=e.startsWith(`${Dt}/`)?e:`${Dt}/${e}`;return he.snapshot([us(n)],t,async()=>{let i=await Gs(n)||{type:Qs,tags:[Qs]};return s(i),await ds(n,i),Js.set(n,i),i})};var ob=["board","hooks"],ab={reel:"video",carousel:"carousel",image:"image",story:"image"},zd=()=>_.listPosts(),Fd=e=>console.warn("[planning]",e instanceof Error?e.message:String(e)),lb=Ze({name:"planning",props:{ideas:[],ideasMode:"board",hooks:[],strategyDocs:[]},sync:{ideasMode:{to:"local",key:"planning_ideas_mode"}},_list:null,_hooks:null,_docs:null,async connected(){this._list=fe(()=>this._load(),{name:"planning:ideas",ready:!1,eager:!0}),this._hooks=fe(()=>this.hookLibrary(),{name:"planning:hooks",ready:!1,invalidateOn:we,filter:e=>e.path===kn}),this._docs=fe(async()=>(await Rd(),Ld()),{name:"planning:strategy",ready:!1}),this.$own([this._list.subscribe(()=>{this.ideas=this._list.peek()||[]}),this._hooks.subscribe(()=>{this.hooks=this._hooks.peek()||[]}),this._docs.subscribe(()=>{this.strategyDocs=this._docs.peek()||[]}),de(Te,()=>this._list.refresh().catch(Fd)),we.on(()=>this._list.refresh().catch(Fd)),()=>this._list.dispose(),()=>this._hooks.dispose(),()=>this._docs.dispose()]),(await ne()).ready&&await Promise.all([this._list.ensure(),this._hooks.ensure(),this._docs.ensure()])},async _load(){await Td();let e=zd(),t=new Map(e.map(s=>[s.id,s]));return oo().map(s=>({...s,stage:kd(s,s.postId?t.get(s.postId):null)}))},refresh(){return this._list.refresh()},listIdeas(){return oo()},getIdea(e){return lo(e)},newIdea(e){return Id(e)},async saveIdea(e){let t=await Dd(e);return await this._list.refresh(),t},async deleteIdea(e){await Ed(e),await this._list.refresh()},async _require(e){let t=await lo(e);if(!t)throw new Error(`unknown idea "${e}"`);return t},async moveIdea(e,t){if(!ps.includes(t))throw new Error(`unknown stage "${t}"`);let s=await this._require(e);return this.saveIdea({...s,stage:t})},async scriptIdea(e){let t=await this._require(e),s=ps.indexOf(t.stage)<ps.indexOf("scripted")?"scripted":t.stage;return this.saveIdea({...t,stage:s})},async startProject(e,{templateId:t}={}){let s=await this._require(e),n=s.format?ab[s.format]:"video",r=await U.createProject({name:s.title,templateId:t,kind:n});return this.saveIdea({...s,projectSlug:r.slug,stage:"studio"})},ideasReady(){return _d(this.ideas)},ideaForSeries(e,t){return Sd(this.ideas,e,t)},setIdeasMode(e){if(!ob.includes(e))throw new Error(`unknown ideas mode "${e}"`);return this.ideasMode=e,e},loadHooks(){return this._hooks.ensure()},async writeHook(e,t){return await jd(kn,e,s=>{s.title||="Hooks Library",s.type||="strategy",s.tags||=["strategy"],s.body=Md(String(s.body||""),t)}),this._hooks.refresh()},async hookLibrary(){let e=await po(kn).catch(()=>null);return co(String(e?.body||""))},saveHookToLibrary(e,t){return U.saveHookToLibrary(e,t)},async hookStats(){return Od(await this.hookLibrary(),zd(),B)},async bestHook(){return Pd(await this.hookStats())},async scoreIdea(e){return Ad(e,await this.hookStats())},async refreshStrategy(){return await this._docs.refresh()??[]},getStrategyDoc(e){return po(e)},async saveStrategyDoc(e){let t=await Nd(e);return await this._docs.refresh(),t}}),K=lb;var cb=async e=>{try{return await e()}catch(t){return z.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},db=()=>[oe("planning.openIdeas",()=>O("planning://ideas"),{title:"Show ideas",icon:"lightbulb",palette:!0}),oe("planning.newIdea",()=>cb(async()=>{let e=await K.saveIdea(K.newIdea());return await O(`planning://idea/${e.id}`),e}),{title:"New idea",icon:"plus",palette:!0}),oe("planning.openHooks",()=>O("planning://hooks"),{title:"Open the hook library",icon:"zap"}),oe("planning.openStrategy",()=>O("planning://strategy"),{title:"Open strategy docs",icon:"compass",palette:!0})],Vd={name:"planning",routes:{"/planning":{view:"planning-ideas-view"},"/planning/idea/:id":{view:"planning-idea-editor"},"/planning/hooks":{view:"planning-ideas-view"},"/planning/strategy":{view:"planning-strategy-view"},"/planning/strategy/:id":{view:"planning-strategy-view"}},sections:[{id:"planning",title:"Planning",icon:"lightbulb",path:"/planning",order:33}],addresses:{fixed:[{uri:"planning://ideas",path:"/planning"},{uri:"planning://hooks",path:"/planning/hooks"},{uri:"planning://strategy",path:"/planning/strategy"}],parameterized:[{scheme:"planning://idea/",route:"/planning/idea/",param:"id"},{scheme:"planning://strategy/",route:"/planning/strategy/",param:"id"}]},controllers:[K],register(){return db()}};var ub="media/_social",mo="reviews",Zs=e=>`${ub}/${e}`;var pb=Zs("progression.json"),Ud={followers:[1e3,5e3,1e4,5e4,1e5],posts:[10,25,50,100,250],bestViews:[1e4,1e5,1e6],totalViews:[5e4,5e5,5e6],streakWeeks:[4,8,12,26,52]},mb=10,dr={creator:{id:"creator",levels:[{name:"Rookie",icon:"sprout",points:0},{name:"Creator",icon:"pencil-line",points:30},{name:"Storyteller",icon:"clapperboard",points:80},{name:"Influencer",icon:"flame",points:150},{name:"Icon",icon:"crown",points:230}],ladders:Ud,categories:{followers:{label:"Followers",icon:"users",description:"Total followers across profiles"},posts:{label:"Posts published",icon:"send",description:"Content shipped"},bestViews:{label:"Best post views",icon:"trending-up",description:"Your biggest hit"},totalViews:{label:"Total views",icon:"eye",description:"All-time reach"},streakWeeks:{label:"Posting streak",icon:"flame",description:"Consecutive weeks with a post"}}},travel:{id:"travel",levels:[{name:"Wanderer",icon:"footprints",points:0},{name:"Explorer",icon:"compass",points:30},{name:"Globetrotter",icon:"earth",points:80},{name:"Jetsetter",icon:"plane",points:150},{name:"Legend",icon:"mountain-snow",points:230}],ladders:Ud,categories:{followers:{label:"Followers",icon:"users",description:"Total followers"},posts:{label:"Posts",icon:"send",description:"Posts published"},bestViews:{label:"Best post",icon:"trending-up",description:"Views on your biggest post"},totalViews:{label:"Total views",icon:"eye",description:"Views across all posts"},streakWeeks:{label:"Streak",icon:"flame",description:"Consecutive weeks posting"}}}},hb=e=>{if(!e||typeof e!="object")return null;let t=e,n=(typeof t.preset=="string"?dr[t.preset]:null)||dr.creator;return{id:typeof t.id=="string"?t.id:n.id,levels:Array.isArray(t.levels)&&t.levels.length?t.levels:n.levels,ladders:{...n.ladders,...t.ladders&&typeof t.ladders=="object"?t.ladders:{}},categories:{...n.categories,...t.categories&&typeof t.categories=="object"?t.categories:{}}}},Bd=async(e="creator")=>{try{let t=await J(pb);if(t!==null){let s=hb(JSON.parse(t));if(s)return s}}catch{}return dr[e]||dr.creator},qd=mb;var Wd=Zs("goals.json"),Hd=Zs("achievements.json"),Kd=async(e,t)=>{try{let s=await J(e);return s===null?t:JSON.parse(s)??t}catch{return t}},Yd=(e,t)=>ve(e,JSON.stringify(t,null,2)),Gd=async()=>{let e=await Kd(Wd,[]);return Array.isArray(e)?e:[]},ho=e=>Yd(Wd,e),Qd=({metric:e="posts",target:t=3,period:s="week",profileId:n=null,note:r=""}={})=>({id:`goal_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,metric:e,target:t,period:s,profileId:n,note:r,createdAt:new Date().toISOString()}),Jd=async()=>Kd(Hd,{unlocked:{}}),Zd=e=>Yd(Hd,e);var bo=e=>{let t=e?.followerSnapshots||[];return t.length&&Number(t[t.length-1].count)||0},Xd=(e,t=null)=>(e||[]).filter(s=>!t||s.id===t).reduce((s,n)=>s+bo(n),0);var ur=e=>{let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),s=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-s);let n=new Date(Date.UTC(t.getUTCFullYear(),0,1)),r=Math.ceil(((t.getTime()-n.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(r).padStart(2,"0")}`},fo=(e,t)=>new Date(e.getTime()+t*7*864e5),fb=(e,t)=>{let s=new Date(t);if(e==="week"){let n=s.getDay()||7;return new Date(s.getFullYear(),s.getMonth(),s.getDate()-(n-1)).getTime()}return e==="month"?new Date(s.getFullYear(),s.getMonth(),1).getTime():0},go=(e,t,s)=>{let n=fb(t,s);return(e||[]).filter(r=>{if(!r.postedAt)return!1;let i=new Date(r.postedAt).getTime();return Number.isFinite(i)&&i>=n&&i<=s})},eu=e=>e.reduce((t,s)=>t+(Number(B(s)?.views)||0),0),tu=(e,{posts:t,profiles:s,now:n=Date.now()})=>{let r=e.profileId?(t||[]).filter(a=>(a.profileIds||[]).includes(e.profileId)):t||[],i=0;if(e.metric==="followers")i=Xd(s,e.profileId);else if(e.metric==="posts")i=go(r,e.period,n).length;else if(e.metric==="views")i=eu(go(r,e.period,n));else if(e.metric==="er"){let a=go(r,e.period,n).filter(u=>B(u)),c=a.reduce((u,p)=>u+He(B(p)),0);i=a.length?c/a.length*100:0}let o=Number(e.target)||0;return{current:i,target:o,pct:o>0?Math.min(1,i/o):0}},gb=(e,t=Date.now())=>{let s=new Set((e||[]).filter(f=>f.postedAt).map(f=>ur(new Date(f.postedAt)))),n=new Date(t),r=ur(n),i=s.has(r),o=0,a=i?n:fo(n,-1);for(;s.has(ur(a));)o+=1,a=fo(a,-1);let c=0,u=[...s].sort(),p=0,b=null;for(let f of u){if(b){let[y,w]=b.split("-W").map(Number),A=fo(new Date(Date.UTC(y,0,4+(w-1)*7)),1);p=ur(A)===f?p+1:1}else p=1;c=Math.max(c,p),b=f}return{current:o,best:c,postedThisWeek:i}},su=(e,{posts:t,profiles:s,now:n=Date.now()})=>{let r=(t||[]).filter(c=>c.postedAt),i=gb(t,n),o={followers:Xd(s),posts:r.length,bestViews:r.reduce((c,u)=>Math.max(c,Number(B(u)?.views)||0),0),totalViews:eu(r),streakWeeks:i.best},a=Object.entries(e.ladders).map(([c,u])=>{let p=e.categories[c]||{label:c,icon:"circle",description:""},b=o[c]||0,f=u.map(w=>({id:`${c}-${w}`,value:w,achieved:b>=w})),y=u.find(w=>b<w)??null;return{category:c,...p,rungs:f,current:b,next:y}});return{values:o,ladders:a,streak:i}},nu=(e,t)=>{let s=t?.unlocked||{},n=[];for(let r of e.ladders)for(let i of r.rungs)i.achieved&&!s[i.id]&&n.push({id:i.id,category:r.category,label:`${r.label} \xB7 ${i.value.toLocaleString()}`,icon:r.icon});return n},ru=(e,t)=>{let s=Object.keys(t?.unlocked||{}).length*qd,n=e.levels||[],r=n[0]||{name:"Level 1",icon:"sprout",points:0};for(let a of n)s>=a.points&&(r=a);let i=n.find(a=>a.points>s)||null,o=i?i.points-r.points:1;return{points:s,level:r,next:i,pctToNext:i?Math.min(1,(s-r.points)/o):1}};var bb=["January","February","March","April","May","June","July","August","September","October","November","December"],hs=[{key:"worked",heading:"What worked"},{key:"didNot",heading:"What did not"},{key:"change",heading:"One change for next week"}],pr=e=>/^##\s+(.*)$/.exec(e.trim())?.[1]?.trim()??null,yb=e=>{let t=e.trim();return/^-\s*$/.test(t)?"":t},iu=e=>{let t=String(e||"").split(`
`),s={worked:"",didNot:"",change:""};for(let{key:n,heading:r}of hs){let i=t.findIndex(a=>pr(a)===r);if(i===-1)continue;let o=t.length;for(let a=i+1;a<t.length;a++)if(pr(t[a])!=null){o=a;break}s[n]=yb(t.slice(i+1,o).join(`
`))}return{worked:s.worked,didNot:s.didNot,change:s.change}},ou=(e,t)=>{let s=String(e||"").split(`
`);for(let{key:n,heading:r}of hs){let i=t[n];if(i==null)continue;let o=["",i.trim()||"-",""],a=s.findIndex(u=>pr(u)===r);if(a===-1){for(;s.length&&!s[s.length-1].trim();)s.pop();s=[...s,...s.length?[""]:[],`## ${r}`,...o];continue}let c=s.length;for(let u=a+1;u<s.length;u++)if(pr(s[u])!=null){c=u;break}s=[...s.slice(0,a+1),...o,...s.slice(c)]}for(;s.length>1&&!s[s.length-1].trim()&&!s[s.length-2].trim();)s.pop();return s.join(`
`)},yo=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),Xs=e=>{let t=new Date(Date.parse(`${yo(e,3)}T00:00:00Z`)),s=new Date(t.getTime()+(3-(t.getUTCDay()+6)%7)*864e5),n=Date.UTC(s.getUTCFullYear(),0,1);return Math.floor((s.getTime()-n)/864e5/7)+1},fs=e=>{let t=yo(e,6),s=r=>Number(r.slice(8)),n=r=>bb[Number(r.slice(5,7))-1];return n(e)===n(t)?`${s(e)} to ${s(t)} ${n(t)}`:`${s(e)} ${n(e)} to ${s(t)} ${n(t)}`},au=(e,t)=>{if(typeof e.week=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e.week))return e.week;let s=/(\d{4}-\d{2}-\d{2})/.exec(e.path)?.[1];return s?t(s):null},lu=(e,t,s=6)=>Array.from({length:s},(n,r)=>{let i=yo(t,-7*r),o=e.find(a=>a.week===i)??null;return{start:i,number:Xs(i),state:r===0?"now":o?"done":"skipped",review:o}}),cu=e=>{let t=e.review?.sections.change.split(`
`).map(s=>s.replace(/^[-*]\s*/,"").trim()).find(Boolean);return t||(e.state==="now"?e.review?"Review started":"Numbers ready":e.review?"No change written":"No review")};var mr=async(e,t=12)=>{let s=(await mt(mo)).filter(r=>r.kind==="file"&&r.name.endsWith(".md")).sort((r,i)=>r.name<i.name?1:-1).slice(0,t),n=[];for(let r of s){let i=`${mo}/${r.name.replace(/\.md$/,"")}`,o=await J(`${i}.md`);if(o===null)continue;let a=ye(o);a.type==="review"&&n.push({path:i,title:typeof a.title=="string"?a.title:r.name.replace(/\.md$/,""),updatedAt:typeof a.updatedAt=="string"?a.updatedAt:null,week:au({week:a.week,path:i},e),sections:iu(String(a.body||""))})}return n};var mu=864e5,vb=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],wb={video:"Reels",carousel:"Carousels",image:"Images"},xb=new Set(["instagram-sync"]),$b=["7","30","90"],_o=e=>$b.includes(String(e))?Number(e):30,hu=e=>new Date(e).toISOString().slice(0,10),br=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},gr=e=>e.length?e.reduce((t,s)=>t+s,0)/e.length:0,Ge=e=>e.reduce((t,s)=>t+s,0),fu=e=>Number(e?.reach)||Number(e?.views)||0,gu=e=>e.status==="posted"&&br(e.postedAt)!=null,bu=e=>(e.followerSnapshots||[]).map(t=>({at:br(t.at),count:Number(t.count)||0})).filter(t=>t.at!=null).map(t=>({at:t.at,count:t.count})).sort((t,s)=>t.at-s.at),Ut=(e,t)=>Ge(e.map(s=>{let n=bu(s);return n.length?(n.filter(i=>i.at<=t).at(-1)??n[0]).count:0})),yu=e=>e.some(t=>bu(t).length>0),du=(e,t)=>Array.from({length:t},(s,n)=>hu(e-(t-1-n)*mu)),hr=(e,t,s)=>Ge(e.map(n=>Number(n[t]?.[s])||0)),So=(e,t)=>Ge(t.map(s=>hr(e,s,"reach"))),ko=(e,t,s)=>e.filter(n=>{let r=br(n.postedAt);return gu(n)&&r!=null&&r>=t&&r<s}),gs=(e,t,s)=>{let n=e-t,r=n>0?"up":n<0?"down":"flat",i=n>0?"+":n<0?"-":"";return s==="percent"?t?{delta:`${i}${Math.round(Math.abs(n/t)*100)}%`,trend:r}:null:s==="points"?{delta:`${i}${Math.abs(n*100).toFixed(1)}`,trend:r}:{delta:`${i}${Math.abs(Math.round(n)).toLocaleString("en-US")}`,trend:r}},vo=(e,t,s)=>{let n=new Map;for(let r of e){let i=hu(br(r.postedAt));n.set(i,[...n.get(i)||[],r])}return t.map(r=>s(n.get(r)||[]))},fr=e=>e.filter(t=>B(t)),wo=e=>gr(fr(e).map(t=>He(B(t)))),xo=e=>Ge(e.map(t=>Number(B(t)?.saves)||0)),uu=e=>Ge(e.map(t=>fu(B(t)))),vu=({posts:e,profiles:t,accounts:s,days:n,now:r})=>{let i=n*mu,o=du(r,n),a=du(r-i,n),c=ko(e,r-i,r+1),u=ko(e,r-2*i,r-i),p=s.some(g=>Object.keys(g).length>0),b=Ut(t,r),f=Ut(t,r-i),y=p?o.map(g=>hr(s,g,"reach")):vo(c,o,uu),w=Ge(y),A=p?Ge(a.map(g=>hr(s,g,"reach"))):uu(u),I=Ge(p?o.map(g=>hr(s,g,"views")):c.map(g=>Number(B(g)?.views)||0)),m=wo(c),h=xo(c);return{days:n,followers:{value:b,known:yu(t),change:gs(b,f,"count"),series:o.map(g=>Ut(t,Date.parse(`${g}T23:59:59Z`)))},reach:{value:w,views:I,change:gs(w,A,"percent"),series:y},engagement:{value:m,change:fr(c).length&&fr(u).length?gs(m,wo(u),"points"):null,series:vo(c,o,wo)},saves:{value:h,change:fr(u).length?gs(h,xo(u),"count"):null,series:vo(c,o,xo)}}},wu=(e,t,s=6)=>{if(!yu(e))return[];let n=new Date(t);return Array.from({length:s},(r,i)=>{let o=s-1-i,a=n.getUTCFullYear(),c=n.getUTCMonth()-o,u=o===0?t:Date.UTC(a,c+1,1)-1;return{label:vb[(c%12+12)%12],value:Ut(e,u)}})},$o=e=>{let t=String(e).replace(/[-_]+/g," ").trim();return t?t[0].toUpperCase()+t.slice(1):""},kb=e=>{let t=Ge(e.map(s=>s.n));return t?{n:t,avgViews:Ge(e.map(s=>s.avgViews*s.n))/t}:null},pu=e=>e.length?e.reduce((t,s)=>s.avgViews>t.avgViews?s:t):null,xu=(e,{limit:t=6,templateLabel:s=$o,tz:n}={})=>{let r=Vs(e,n),i=e.filter(f=>gu(f)&&B(f)),o=gr(i.map(f=>Number(B(f)?.views)||0));if(!o)return[];let a=[],c=pu(r.byHour);c&&a.push({label:`After ${String(c.key).padStart(2,"0")}:00`,n:c.n,avgViews:c.avgViews});for(let f of r.byKind)a.push({label:wb[String(f.key)]||$o(String(f.key)),n:f.n,avgViews:f.avgViews});let u=kb(r.bySeries);u&&a.push({label:"Series",...u});let p=pu(r.byTemplate);p&&a.push({label:s(String(p.key)),n:p.n,avgViews:p.avgViews});let b=new Map;for(let f of i){let y=Number(B(f)?.views)||0,w=f.topic,A=new Set([...f.tags||[],...typeof w=="string"&&w?[w]:[]].map(I=>String(I).toLowerCase()));for(let I of A)xb.has(I)||b.set(I,[...b.get(I)||[],y])}for(let[f,y]of b)y.length>=2&&a.push({label:$o(f),n:y.length,avgViews:gr(y)});return a.filter(f=>f.n>0).map(f=>({label:f.label,n:f.n,ratio:Math.round(f.avgViews/o*10)/10})).sort((f,y)=>y.ratio-f.ratio).slice(0,t)},yr=(e,t,s)=>{let n=ko(e,t,s).filter(i=>B(i)).map(i=>{let o=B(i);return{post:i,reach:fu(o),views:Number(o?.views)||0,likes:Number(o?.likes)||0,saves:Number(o?.saves)||0}}),r=gr(n.map(i=>i.reach));return n.map(i=>({...i,vsAvg:r?i.reach/r:0})).sort((i,o)=>o.reach-i.reach)},Ao=e=>`${(Math.round(e*10)/10).toFixed(1)}x`;var ku=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],_b=/^\d{4}-\d{2}-\d{2}$/,_u=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Sb={reel:"Reel",video:"Reel",carousel:"Carousel",image:"Image",story:"Story"},Ab={posted:{tone:"success",note:"Posted"},scheduled:{tone:"info",note:"Scheduled"},draft:{tone:"warning",note:"Draft"}},Bt=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},vr=(e,t)=>{let s={},n=i=>new Intl.DateTimeFormat("en-US",{timeZone:i,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),r;try{r=n(t||void 0)}catch{r=n(void 0)}for(let i of r.formatToParts(new Date(e)))s[i.type]=i.value;return s},Ue=(e,t)=>{let s=vr(e,t);return`${s.year}-${s.month}-${s.day}`},bs=(e,t)=>{let s=vr(e,t);return`${String(Number(s.hour)%24).padStart(2,"0")}:${s.minute}`},Et=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),To=e=>new Date(`${e}T00:00:00Z`).getUTCDay(),en=(e,t,s)=>{let[n,r,i]=e.split("-").map(Number),[o,a]=String(t||"00:00").split(":").map(Number),c=Date.UTC(n,r-1,i,o||0,a||0),u=vr(c,s),p=Date.UTC(+u.year,+u.month-1,+u.day,+u.hour%24,+u.minute,+u.second)-c;return new Date(c-p).toISOString()},Tb=(e,t,s=Date.now())=>{if(_b.test(e))return e;let n=Bt(e);return Ue(n??s,t)},ge=(e,t,s=0,n=Date.now())=>{let r=Tb(e,t,n),i=Et(r,-((To(r)-s+7)%7)),o=Ue(n,t),a=Array.from({length:7},(c,u)=>{let p=Et(i,u);return{date:p,label:String(Number(p.slice(8))),weekday:ku[To(p)],isToday:p===o}});return{start:i,end:a[6].date,from:en(i,"00:00",t),to:en(Et(i,7),"00:00",t),days:a}},Ib=e=>{let t=String(e??"").trim().toLowerCase();return/^[0-6]$/.test(t)?Number(t):ku.findIndex(n=>n.toLowerCase().startsWith(t.slice(0,3))&&t.length>=2)},Db=e=>new Set((e?.days||[]).map(Ib).filter(t=>t>=0)),Su=e=>(e?.times||[]).map(t=>_u.exec(String(t).trim())).filter(t=>!!t).map(t=>`${String(Number(t?.[1])).padStart(2,"0")}:${t?.[2]}`).sort(),Eb=e=>Math.max(0,Math.floor(Number(e?.postsPerWeek)||0)),$u=e=>{let[t,s]=e.split(":").map(Number);return(t||0)*60+(s||0)},Cb=e=>{let t=Array.isArray(e.metrics)?e.metrics:[],s=t[t.length-1],n=Number(s?.views);return Number.isFinite(n)&&n>0?n:null},Io=e=>`${String(e%24).padStart(2,"0")}:00`,Mb=(e,t)=>{let s=new Map;for(let i of e||[]){let o=i.status==="posted"?Bt(i.postedAt):null,a=Cb(i);if(o==null||a==null)continue;let c=Math.floor(Number(vr(o,t).hour)%24/3)*3;s.set(c,[...s.get(c)||[],a])}let n=null,r=0;for(let[i,o]of[...s.entries()].sort((a,c)=>a[0]-c[0])){let a=o.reduce((c,u)=>c+u,0)/o.length;a>r&&(n=i,r=a)}return n==null?null:{start:n,end:n+3,label:`${Io(n)} to ${Io(n+3)}`}},wr=({posts:e=[],editions:t=[],cadence:s,now:n,tz:r,day:i,weekStart:o=0})=>{let a=ge(i||new Date(n).toISOString(),r,o,n),c=Date.parse(a.from),u=Date.parse(a.to),p=A=>{let I=Bt(A);return I!=null&&I>=c&&I<u},b=e.filter(A=>A.status==="posted"&&p(A.postedAt)).length,f=e.filter(A=>A.status==="scheduled"&&p(A.scheduledAt)).length,y=t.filter(A=>p(A.at)).length,w=Eb(s);return{posted:b,scheduled:f,editions:y,target:w,openSlots:Math.max(0,w-b-f-y),bestHours:Mb(e,r),streak:Ob(e,w,n,r,o)}},Ob=(e,t,s,n,r=0)=>{if(!t)return 0;let i=new Map;for(let c of e||[]){let u=c.status==="posted"?Bt(c.postedAt):null;if(u==null||u>s)continue;let p=ge(Ue(u,n),n,r,s).start;i.set(p,(i.get(p)||0)+1)}let o=ge(Ue(s,n),n,r,s).start,a=0;for((i.get(o)||0)>=t&&a++;;){if(o=Et(o,-7),(i.get(o)||0)<t)return a;a++}},Do=(e,t,s,{bestHours:n=null}={})=>{let r=Db(s);if(r.size&&!r.has(To(e)))return[];let i=(t||[]).filter(a=>a.date===e).map(a=>a.time).filter(a=>_u.test(a)),o=Su(s);return o.length?o.filter(a=>!i.some(c=>Math.abs($u(c)-$u(a))<60)):(t||[]).some(a=>a.date===e)?[]:[n?Io(n.start):"12:00"]},Pb=e=>typeof e.body=="string"&&!e.body.trim()&&!Object.values(e.captions||{}).some(t=>!!String(t||"").trim()),Au=(e,t)=>{let s=e.status==="posted"&&e.postedAt||e.scheduledAt,n=Bt(s);if(n==null||!s)return null;let r=Ab[e.status]??{tone:"default",note:e.status?e.status[0].toUpperCase()+e.status.slice(1):"Draft"},i=e.status==="scheduled"&&Pb(e),o=Sb[e.format]||"";return{id:`post:${e.id}`,date:Ue(n,t),time:bs(n,t),at:s,title:e.title||"Untitled post",detail:[o,r.note.toLowerCase()].filter(Boolean).join(", "),kind:"post",accountId:e.profileIds?.[0]||null,status:e.status,tone:i?"danger":r.tone,note:i?"Caption missing":r.note,thumb:e.coverUri||e.remoteMedia?.thumbnailUrl||null,uri:`social://post/${e.id}`,postId:e.id,seriesId:typeof e.series=="string"&&e.series?e.series:null}},Tu=(e,t,s="")=>{let n=Bt(e.at)??0,r=e.mode==="auto";return{id:`edition:${e.seriesId}:${e.at}`,date:Ue(n,t),time:bs(n,t),at:e.at,title:e.label||e.title,detail:`${e.title} series, ${r?"auto-publish":"review first"}`,kind:"edition",accountId:e.accountId||null,status:e.status,tone:r?"info":"warning",note:r?"Auto":"Review",thumb:null,uri:e.postId?`social://post/${e.postId}`:s,postId:e.postId||null,seriesId:e.seriesId}},Iu=(e,{source:t,space:s,kind:n,tz:r})=>{let i=Bt(e.at)??0;return{id:`${t}:${e.id}`,date:Ue(i,r),time:bs(i,r),at:e.at,title:e.title,detail:e.detail||"",kind:"entry",accountId:null,status:"",tone:"default",note:n?.label||e.kind,thumb:e.thumb||null,uri:e.uri||"",postId:null,seriesId:null,space:s,icon:n?.icon||"calendar",color:n?.color||""}},Du=({days:e,events:t,cadence:s=null,openSlots:n,bestHours:r=null,today:i})=>{if(!n)return[];let o=Su(s),a=e.filter(u=>u.date>=i).map(u=>Do(u.date,t,s,{bestHours:r}).map(p=>({date:u.date,time:p}))),c=[];for(let u=0;c.length<n&&a.some(p=>p.length>u);u++)for(let p of a)p[u]&&c.length<n&&c.push(p[u]);return c.map(({date:u,time:p})=>({id:`slot:${u}:${p}`,date:u,time:p,title:"Open slot",kind:"slot",reason:o.includes(p)?`${p} is free`:r?`${p} suggested from your best hours`:`${p} is open`}))};var Rb=(e,t)=>{let s=U.audienceTz(),n=ge(t||new Date().toISOString(),s),r=Date.parse(n.from),i=Date.parse(n.to),o=(e||[]).filter(f=>{let y=Date.parse(f.postedAt||"");return f.status==="posted"&&y>=r&&y<i}),a=Kn(e||[],s),c=U.positioningCached()?.cadence?.postsPerWeek,u=o.map(f=>{let y=B(f),w=y?`${Q(y.views)} views`:"no metrics yet",A=Lt(f);return A&&A.key!=="views"&&(w+=`, ${A.formatted} ${A.label.toLowerCase()}`),`- ${f.title||"Untitled"} (${w})`}).join(`
`),p=c?` of ${c} planned`:"",b=hs.map(({heading:f})=>`## ${f}

-
`).join(`
`);return`## This week

- Posts published: ${o.length}${p}
- All-time average: ${Q(a.avgViews)} views and ${ft(a.avgER)} engagement over ${a.withMetrics} measured posts

### Published this week

${u||"- Nothing published this week."}

${b}`},xr=e=>ge(e||new Date().toISOString(),U.audienceTz()).start,Eo=async({week:e=xr()}={})=>{let s=(await mr(a=>ge(a,U.audienceTz()).start)).find(a=>a.week===e);if(s)return{path:s.path,week:e,created:!1};let n=`reviews/${e}-weekly`,r=n,i=2;for(;await J(`${r}.md`)!==null;)r=`${n}-${i++}`;let o={id:r.split("/").pop(),type:"review",title:`Week ${Xs(e)}, ${fs(e)}`,week:e,tags:["review"],body:Rb(_.listPosts(),e)};return await he.snapshot([Le(`${r}.md`)],"Start the weekly review",()=>ve(`${r}.md`,Ce(o))),{path:r,week:e,created:!0}},Lb=async e=>{let t=await J(`${e}.md`);return t===null?null:ye(t)},Eu=async(e,t)=>{let s=await Lb(e);if(!s)throw new Error(`The review "${e}" is missing.`);let n={...s,body:t(String(s.body||""))};await he.snapshot([Le(`${e}.md`)],"Save the review",()=>ve(`${e}.md`,Ce(n)))};var Nb=["series","planning","insights"];var Cu=()=>Nb;var Co=864e5,jb=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*Co).toISOString().slice(0,10),zb=e=>e.length===1?`@${String(e[0].handle||e[0].displayName).replace(/^@+/,"")}`:e.length===2?"both accounts":e.length?"all accounts":"no accounts yet",Fb=e=>e instanceof Error?e.message:String(e),Vb=()=>{let e=fi("studio").insights;return typeof e?.preset=="string"?e.preset:"creator"},Ub=Ze({name:"insights",props:{posts:[],profiles:[],experiments:[],period:"30",accountDays:{},reviews:[],selectedWeek:"",goals:[],achievements:{unlocked:{}},theme:null,growthState:null,progression:null},sync:{period:{to:"local",key:"insights_period"}},_inflight:null,_restart:!1,connected(){let e=()=>this.refresh().catch(()=>{});return this.$own([we.on(e),de(Te,e),_.$state.subscribe("profiles",e)]),e()},refresh(){return this._inflight?(this._restart=!0,this._inflight):(this._inflight=(async()=>{if((await ne()).ready)do this._restart=!1,await this._load();while(this._restart)})().finally(()=>{this._inflight=null}),this._inflight)},async _load(){let e=_.listPosts(),t=_.listProfiles(),[s,n,r,i,o]=await Promise.all([Bd(Vb()),Gd(),Jd(),Promise.all(t.map(u=>Us(u.id))),mr(u=>xr(u))]),a=su(s,{posts:e,profiles:t}),c=nu(a,r);if(c.length){let u=new Date().toISOString();for(let p of c)r.unlocked[p.id]=u;await Zd(r);for(let p of c)z.notify({title:`Milestone reached: ${p.label}`,body:"Logged on your achievements wall.",kind:"info"})}this.posts=e,this.profiles=t,this.experiments=_.listExperiments(),this.accountDays=Object.fromEntries(i.map(u=>[u.profileId,u.days])),this.reviews=o,this.goals=n,this.achievements=r,this.theme=s,this.growthState=a,this.progression=ru(s,r)},periodDays(){return _o(this.period)},setPeriod(e){return this.period=String(_o(e)),this.period},_scoped(){let e=_.scopeProfile(),t=this.posts.filter(n=>_.inScope(n)),s=e?this.profiles.filter(n=>n.id===e.id):this.profiles;return{posts:t,profiles:s,accounts:s.map(n=>this.accountDays[n.id]||{})}},results(e=Date.now()){let{posts:t,profiles:s,accounts:n}=this._scoped(),r=this.periodDays();return{stats:vu({posts:t,profiles:s,accounts:n,days:r,now:e}),months:wu(s,e),works:xu(t,{tz:U.audienceTz()}),posts:yr(t,e-r*Co,e+1)}},currentWeek(){return xr()},selectWeek(e){this.selectedWeek=e},weekSummary(e,t=Date.now()){let{posts:s,profiles:n,accounts:r}=this._scoped(),i=U.audienceTz(),o=ge(e,i,0,t),a=Date.parse(o.from),c=Date.parse(o.to),u=wr({posts:s,cadence:U.positioningCached()?.cadence??null,now:t,tz:i,day:o.start}),p=o.days.map(I=>I.date),b=p.map(I=>jb(I,-7)),f=yr(s,a,c),y=r.some(I=>Object.keys(I).length>0),w=y?So(r,p):f.reduce((I,m)=>I+m.reach,0),A=y?So(r,b):yr(s,a-7*Co,a).reduce((I,m)=>I+m.reach,0);return{start:o.start,number:Xs(o.start),range:fs(o.start),accounts:zb(n),posted:u.posted,target:u.target,followers:Ut(n,Math.min(c,t))-Ut(n,a),reach:w,reachChange:gs(w,A,"percent"),bestPost:f[0]?.post??null,bestReach:f[0]?.reach??0,hookPost:f.find(I=>String(I.post.hook||"").trim())?.post??null,editions:this._editions(a,c)}},_editions(e,t){return Cu().includes("series")?Y.listSeries().filter(s=>_.scope==="all"||s.accountId===_.scope).flatMap(s=>Y.pastEditions(s)).filter(s=>{let n=Date.parse(s.publishedAt||s.at);return n>=e&&n<t}).length:null},async saveReview(e,t){let{path:s}=await Eo({week:e});return await Eu(s,n=>ou(n,t)),await this.refresh(),s},async startWeeklyReview(){let e=await Eo();return this.selectWeek(e.week),O("insights://reviews"),e},async addGoal(e){try{await ho([...this.goals,Qd(e)]),await this.refresh()}catch(t){z.message(Fb(t),{kind:"error"})}},async removeGoal(e){await ho(this.goals.filter(t=>t.id!==e)),await this.refresh()}}),te=Ub;var Bb=e=>z.message(e instanceof Error?e.message:String(e),{kind:"error"}),qb=()=>[oe("insights.openResults",()=>O("insights://results"),{title:"Open results",icon:"chart-bar",palette:!0}),oe("insights.openReviews",()=>O("insights://reviews"),{title:"Open reviews",icon:"refresh-cw",palette:!0}),oe("insights.openGoals",()=>O("insights://goals"),{title:"Open goals",icon:"target"}),oe("insights.openLog",()=>O("insights://log"),{title:"Log metrics",icon:"clipboard-list"}),oe("insights.startWeeklyReview",()=>te.startWeeklyReview().catch(Bb),{title:"Start weekly review",icon:"plus",palette:!0})],Mu={name:"insights",routes:{"/insights":{view:"insights-results-view"},"/insights/results":{view:"insights-results-view"},"/insights/reviews":{view:"insights-reviews-view"},"/insights/goals":{view:"insights-goals-view"},"/insights/log":{view:"insights-journal-view"}},sections:[{id:"insights",title:"Insights",icon:"chart-line",path:"/insights",order:34}],addresses:{fixed:[{uri:"insights://results",path:"/insights/results"},{uri:"insights://dashboard",path:"/insights/results"},{uri:"insights://reviews",path:"/insights/reviews"},{uri:"insights://goals",path:"/insights/goals"},{uri:"insights://log",path:"/insights/log"}]},controllers:[te],register(){return qb()}};var Wb="posts",ot="files",Hb=1,Mo=e=>new Promise((t,s)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>s(e.error)}),Oo=class{#s=null;#t(){return this.#s??=new Promise((t,s)=>{let n=indexedDB.open(Wb,Hb);n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(ot)||n.result.createObjectStore(ot)},n.onsuccess=()=>t(n.result),n.onerror=()=>s(n.error)}),this.#s}async#e(t){let s=await this.#t();return await Mo(t(s.transaction(ot,"readonly").objectStore(ot)))}async read(t){let s=await this.#e(n=>n.get(t));return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=await this.#e(n=>n.get(t));return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){let n=await this.#t();await Mo(n.transaction(ot,"readwrite").objectStore(ot).put(s,t))}async delete(t){let s=await this.#t(),n=`${t.replace(/\/+$/,"")}/`,r=await Mo(s.transaction(ot,"readonly").objectStore(ot).getAllKeys()),i=s.transaction(ot,"readwrite");for(let o of r)typeof o=="string"&&(o===t||o.startsWith(n))&&i.objectStore(ot).delete(o);await new Promise(o=>{i.oncomplete=()=>o(void 0),i.onerror=()=>o(void 0)})}async list(t){let s=t.replace(/\/+$/,""),n=s===""?"":`${s}/`,r=await this.#e(a=>a.getAllKeys()),i=new Set;for(let a of r){if(typeof a!="string"||!a.startsWith(n))continue;let c=a.slice(n.length),u=c.indexOf("/");c!==""&&i.add(u<0?c:c.slice(0,u))}let o=[];for(let a of[...i].sort()){let c=s===""?a:`${s}/${a}`,u=await this.readBlob(c);o.push({path:c,name:a,kind:u===null?"dir":"file",size:u?.size??0,modified:0})}return o}async exists(t){if(await this.#e(i=>i.get(t))!==void 0)return!0;let n=await this.#e(i=>i.getAllKeys()),r=`${t.replace(/\/+$/,"")}/`;return n.some(i=>typeof i=="string"&&i.startsWith(r))}},Pu=()=>typeof indexedDB>"u"?new Ln:new Oo,Po=(e,t,s)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900"><rect width="720" height="900" fill="${t}"/><rect y="560" width="720" height="340" fill="${s}"/><text x="360" y="780" text-anchor="middle" font-family="sans-serif" font-size="56" font-weight="700" fill="#ffffff">${e}</text></svg>`)}`,me=(e,t)=>{let s=new Date;return s.setUTCDate(s.getUTCDate()+e),s.setUTCHours(t,0,0,0),s.toISOString()},tn=Po("Sunrise run","#f97316","#d80073"),Ou=Po("The beaches","#0ea5e9","#22c55e"),Ru=async(e,t)=>{if((await e.list(`${t}/posts`)).length>0)return;let n=new Date().toISOString(),r=(i,o)=>e.write(`${t}/${i}.md`,Ce(o));await r("accounts/maya-makes",{type:"social-profile",id:"prof_maya",platform:"instagram",handle:"maya.makes",displayName:"Maya Makes",followerSnapshots:[{at:me(-30,12),count:1820},{at:me(-1,12),count:1974}],createdAt:me(-90,12),updatedAt:n,body:"Weekend trips around Rio, made at home."}),await r("posts/sunrise-run",{type:"social-post",id:"post_sunrise",title:"Sunrise run at Ipanema",status:"posted",format:"single",postedAt:me(-1,18),profileIds:["prof_maya"],assets:[tn],coverUri:tn,tags:["rio","running"],series:"Weekend agenda",metrics:[{at:me(0,8),views:12800,likes:940,comments:61,saves:120,reach:15200}],createdAt:me(-4,12),updatedAt:me(-1,18),body:"Six kilometres before the beach filled up. The light at six is the whole point."}),await r("posts/beaches-carousel",{type:"social-post",id:"post_beaches",title:"The three beaches locals go to",status:"posted",format:"carousel",carouselSlug:"beaches",postedAt:me(0,9),profileIds:["prof_maya"],assets:[Ou,tn,Po("Carousel 3","#22c55e","#0ea5e9")],coverUri:Ou,tags:["rio","beaches"],series:"Weekend agenda",metrics:[{at:me(0,10),views:21400,likes:1680,comments:133,saves:410,reach:24800}],createdAt:me(-6,12),updatedAt:me(-3,12),body:"A carousel made in Carousel, framed and handed to Posts as three slides."}),await r("posts/friday-costs",{type:"social-post",id:"post_friday",title:"What a Friday costs",status:"scheduled",format:"single",scheduledAt:me(3,9),profileIds:["prof_maya"],assets:[tn],coverUri:tn,tags:["rio"],metrics:[],createdAt:me(-1,9),updatedAt:me(-1,9),body:"The receipts from one Friday: transport, food, the beach kiosk."}),await r("series/weekend-agenda",{type:"series",id:"ser_weekend",title:"Weekend agenda",accountId:"prof_maya",sourceId:"list",sourceOptions:{},cadence:{every:"week",weekday:5,time:"18:00",tz:"America/Sao_Paulo",day:1,anchor:""},mode:"review",leadTimeHours:20,enabled:!0,minItems:3,editions:[],createdAt:me(-20,12),updatedAt:n,body:"Three places worth the trip, every Friday."}),await r("ideas/sunrise-swim",{type:"idea",id:"idea_sunrise_swim",title:"Sunrise swim at Diabo",stage:"scripted",hook:"The beach before the city wakes",topic:"Rio mornings",accountId:"prof_maya",format:"reel",shotList:[{text:"Wide of the sand",done:!1},{text:"Close on the water",done:!1}],source:"manual",score:7,createdAt:me(-2,8),updatedAt:me(-2,8),body:"Open on the empty sand, cut to the first swimmer."})};var $r="Posts",Kb="media",Ro="Documents/Posts",Yb="Media",Gb=6;xn(hd.addresses??{});xn(Vd.addresses??{});xn(Mu.addresses??{});var at=null,Lu=(e,t,s)=>{let n=new Nn(t,s),r=new Map,i=u=>{let p=r.get(u);if(p!==void 0)return p;try{let f=n.libraryHashFromUri(u);if(f!==null)return f}catch{}let b=/\/library\/([a-f0-9]+)\b/i.exec(u);return b?b[1]:null},o=async()=>{if(e===null)return[];try{let u=tt(await e.request("library.list",[{limit:300}]));return(Array.isArray(u.items)?u.items:[]).map(b=>{let f=tt(b),y=Ae(f.hash),w=Ae(f.url),A=Ae(f.name)||Ae(f.title)||y,I=jn(A);return r.set(w,y),{uri:w,hash:y,name:A,title:Ae(f.title)||A,kind:Ae(f.kind)||yi(I),ext:I,size:typeof f.size=="number"?f.size:0,mimeType:Ae(f.mime),...typeof f.width=="number"?{width:f.width}:{},...typeof f.height=="number"?{height:f.height}:{},...typeof f.duration=="number"?{duration:f.duration}:{}}})}catch{return[]}};return{library:{importToLibrary:u=>n.importToLibrary(u),removeFromLibrary:u=>n.removeFromLibrary(u),async mediaItems(){let[u,p]=await Promise.all([o(),n.mediaItems()]);return[...u,...p]},libraryHashFromUri:i,async readTranscript(){return null},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null)return[];try{let u=tt(await e.request("media.pick",[{kinds:["image","video"]}])),p=Array.isArray(u.items)?u.items:[],b=[];for(let f of p){let y=tt(f),w=Ae(y.url);if(w==="")continue;let A=Ae(y.name)||Ae(y.title)||"asset",I=jn(A);b.push({uri:w,kind:Ae(y.kind)||yi(I),ext:I,name:A})}return b}catch{return[]}}}},Qb=async()=>{let e=Pu(),t=Lu(null,e,$r);gi({files:e,root:$r,media:Kb,config:{title:"Posts",folders:[$r]},library:t.library}),await Ru(e,$r);let s=await Cn();if(s===null||await Pl(s)<Gb||!Rl(s,"files:documents"))return;let n=Ll(s),r=Lu(s,n,Ro);gi({files:n,root:Ro,media:Yb,config:{title:"Posts",folders:[Ro]},library:r.library}),at!==null&&(at.pick=r.pick)},Lo=()=>(at!==null||(at={ready:Promise.resolve(),pick:null},at.ready=Qb()),at.ready),Nu=async()=>(await Lo(),at===null||at.pick===null?[]:await at.pick());var ju=typeof window>"u"?null:Dl({id:"posts",name:"Posts"});ju!==null&&Reflect.set(window,"__dev",ju);typeof window<"u"&&await Lo();if(typeof window<"u"){let e=await Cn();e!==null&&El(e)}var zu=wl({name:"posts",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:Rn(Pn("night"))});var Jb=e=>{let t=Object.entries(e);if(!t.some(([,n])=>n.sync))return e;let s=Object.fromEntries(t.map(([n,r])=>[n,r.sync?{...r,attribute:!1}:r]));return!s.dataPending&&t.some(([,n])=>n.sync&&n.query)&&(s.dataPending=d.boolean({defaultValue:!1})),s},Fu={name:"syncProps",props:Jb,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let s=e;e.$own(Object.entries(t.properties||{}).filter(([,n])=>n.sync).map(([n,r])=>qa({store:e.$state,key:n,prop:r,host:s}).unbind))}}};j.use(Fu);var Zb=e=>typeof e=="function"&&e.prototype instanceof j,P=(e,t)=>{if(Zb(t)){j.register(e,t);return}j.define(t)};var Vu=k({tag:"lc-badge",props:{variant:"default",size:"md",outline:d.boolean(),soft:d.boolean(),dot:d.boolean(),corner:d.boolean(),place:d.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:d.boolean(),secondary:d.boolean(),success:d.boolean(),danger:d.boolean(),warning:d.boolean(),info:d.boolean()},style:!0});var Xb=[[1e12,"T"],[1e9,"B"],[1e6,"M"],[1e3,"K"]],Bu=e=>{let t=Math.abs(e);for(let[s,n]of Xb)if(t>=s)return`${Uu(e/s)}${n}`;return Uu(e)},Uu=e=>String(Number(e.toFixed(Math.abs(e)>=100?0:1))),qu=(e,t=4)=>{if(!(e>0))return t;let s=e/t,n=10**Math.floor(Math.log10(s));return([1,2,2.5,5,10].map(i=>i*n).find(i=>i>=s-1e-9)??10*n)*t};var Wu=k({tag:"lc-bar-chart",style:!0,props:{data:d.array({defaultValue:[]}),height:200,variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error","info"]}),showLabels:!0,showValues:!1,horizontal:!1,gap:4,currentIndex:-1,showAxis:d.boolean(),formatValue:d.object({attribute:!1,defaultValue:null}),callout:d.string()},_format(e){return this.formatValue?this.formatValue(e):Bu(e)},_bars(e,t){return this.data.map((s,n)=>{let r=s.value||0,i=n===this.currentIndex,o=i?"current":r?"filled":"empty",a=`${r/e*100}%`,c=i&&this.callout&&!this.horizontal;return this.horizontal?l`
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
        </div>`})},render(){if(!this.data.length)return l`<div class="bar-chart-empty">${L("lc-chart","noData")}</div>`;let e=Math.max(...this.data.map(i=>i.value||0),1),t=`bar-chart bar-chart-${this.variant}${this.horizontal?" is-horizontal":""}`,s=this.callout&&!this.horizontal&&this.data[this.currentIndex]?" has-callout":"";if(!this.showAxis||this.horizontal)return l`
        <div
          class=${t+s}
          style="height:${this.horizontal?"auto":`${this.height}px`};gap:${this.gap}px"
        >
          ${this._bars(e,this.showLabels)}
        </div>`;let n=qu(e),r=[0,1,2,3,4].map(i=>({value:n*i/4,at:i*25}));return l`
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
          </div>`:""}`}});var ey=(e,t,s)=>{if(!e.isRecurring)return[];let n=[],r=new Date(t),i=new Date(s),o=e.recurrenceEndDate?new Date(e.recurrenceEndDate):new Date(r.getTime()+31536e6),a=new Date(e.date),c=(p,b,f)=>{switch(b.recurrencePattern){case"daily":return!0;case"weekly":return p.getDay()===f.getDay();case"monthly":return p.getDate()===f.getDate();case"custom":return b.recurrenceDays?.includes(p.getDay());default:return!1}},u=(p,b)=>{switch(b){case"daily":p.setDate(p.getDate()+1);break;case"weekly":p.setDate(p.getDate()+7);break;case"monthly":p.setMonth(p.getMonth()+1);break;case"custom":p.setDate(p.getDate()+1);break}};for(;r<=i&&r<=o;)c(r,e,a)&&n.push({...e,id:`${e.id}-${$e(r)}`,date:$e(r),recurrenceParentId:e.id,isRecurring:!1}),u(r,e.recurrencePattern);return n},zo=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate(),$e=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,_r=e=>{let[t,s,n]=String(e).split("-").map(Number);return new Date(t,(s||1)-1,n||1)},kr=e=>/^\d{4}-\d{2}-\d{2}$/.test(e)?_r(e):new Date(e),Fo=e=>$e(kr(e.date)),No=e=>{let t=new Date(e.getFullYear(),e.getMonth(),e.getDate()-e.getDay());return Array.from({length:7},(s,n)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+n))},ty=e=>{let t=new Date,s=new Date(t.getTime()+6048e5);return e>=t&&e<=s},sy=(e,t)=>{let s=_r(e),n=new Date;n.setHours(0,0,0,0);let r=new Date(n);return r.setDate(r.getDate()+1),zo(s,n)?"TODAY":zo(s,r)?"TOMORROW":ty(s)?s.toLocaleDateString(t,{weekday:"long"}).toUpperCase():s.toLocaleDateString(t,{month:"short",day:"numeric"}).toUpperCase()},Hu=e=>e.reduce((t,s)=>({...t,[Fo(s)]:[...t[Fo(s)]||[],s]}),{}),jo=(e,t,s)=>{let n=new Date(e);n.setHours(0,0,0,0);let r=new Date(t);r.setHours(23,59,59,999);let i=[];return s.forEach(o=>{if(o.isRecurring)i.push(...ey(o,n,r));else{let a=kr(o.date);a>=n&&a<=r&&i.push(o)}}),i.sort((o,a)=>kr(o.date).getTime()-kr(a.date).getTime())},ny=(e,t,s)=>new Date(t,e,1).toLocaleDateString(s,{month:"long",year:"numeric"}).toUpperCase(),ry=(e,t,s)=>{let n=[],r=new Date(e,t,1),i=new Date(e,t+1,0),o=r.getDay(),a=i.getDate(),c=new Date;c.setHours(0,0,0,0);let u=Hu(s);for(let b=o-1;b>=0;b--){let f=new Date(e,t,-b),y=$e(f);n.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:u[y]||[]})}for(let b=1;b<=a;b++){let f=new Date(e,t,b),y=$e(f);f.setHours(0,0,0,0),n.push({date:f,day:b,isCurrentMonth:!0,isToday:f.getTime()===c.getTime(),events:u[y]||[]})}let p=42-n.length;for(let b=1;b<=p;b++){let f=new Date(e,t+1,b),y=$e(f);n.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:u[y]||[]})}return n},Ku=k({tag:"lc-calendar",style:!0,props:{events:d.array({defaultValue:[]}),viewMode:d.string({defaultValue:"month",enum:["list","month","week"]}),currentMonth:d.number(new Date().getMonth()),currentYear:d.number(new Date().getFullYear()),selectedDate:"",showDayPanel:!1,dayPanel:!0,showViewToggle:!0,showNavigation:!0,showTodayButton:!0,locale:"en",monthsAhead:3,renderEvent:d.function(),onDayDrop:d.function()},_handleDayDrop(e,t){t.preventDefault();let s=t.dataTransfer?.getData("text/plain");if(!s)return;let n=$e(e.date);this.onDayDrop?.(n,s,t)},getEventsForCalendar(){if(this.viewMode==="list"){let s=new Date,n=new Date(s);return n.setMonth(n.getMonth()+this.monthsAhead),jo(s,n,this.events)}if(this.viewMode==="week"){let s=No(this._weekAnchor());return jo(s[0],s[6],this.events)}let e=new Date(this.currentYear,this.currentMonth-this.monthsAhead,1),t=new Date(this.currentYear,this.currentMonth+this.monthsAhead+1,0);return jo(e,t,this.events)},handleNav(e){e===-1?this.currentMonth===0?(this.currentMonth=11,this.currentYear--):this.currentMonth--:this.currentMonth===11?(this.currentMonth=0,this.currentYear++):this.currentMonth++,this.showDayPanel=!1,this.$emit("month-change",{month:this.currentMonth,year:this.currentYear})},_weekAnchor(){return this.selectedDate?_r(this.selectedDate):new Date},handleWeekNav(e){let t=this._weekAnchor();t.setDate(t.getDate()+e*7),this.selectedDate=$e(t);let s=No(t);this.$emit("week-change",{start:$e(s[0]),end:$e(s[6])})},handleWeekDayClick(e){let t=$e(e.date);this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleTodayClick(){let e=new Date;this.viewMode==="week"&&(this.selectedDate=$e(e)),this.currentMonth=e.getMonth(),this.currentYear=e.getFullYear(),this.showDayPanel=!1},handleViewToggle(e){this.viewMode=e},handleDayClick(e){let t=$e(e.date),s=e.events.length>0;this.dayPanel?this.selectedDate===t?this.showDayPanel=!this.showDayPanel&&s:(this.selectedDate=t,this.showDayPanel=s):this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleClosePanel(){this.showDayPanel=!1},handleEventClick(e,t){t?.stopPropagation(),this.$emit("event-click",{event:e})},getEventsForSelectedDay(){return this.selectedDate?this.getEventsForCalendar().filter(e=>Fo(e)===this.selectedDate):[]},render(){let e=this.getEventsForCalendar(),t=Hu(e);return l`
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
              ${L("lc-calendar",e)}
            </button>
          `)}
      </div>
    `},renderWeekView(e){let t=new Date,s=No(this._weekAnchor()),n=new Intl.DateTimeFormat(this.locale,{month:"short",day:"numeric",year:"numeric"}).formatRange(s[0],s[6]),r=!!this.onDayDrop;return l`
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
        ${s.map(i=>{let o=$e(i),a={date:i,day:i.getDate(),isCurrentMonth:!0,isToday:zo(i,t),events:e[o]||[]},c=this.selectedDate===o;return l`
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
          <p class="empty-text">${L("lc-calendar","noneScheduled")}</p>
        </div>
      `:l`
      <div class="list-view" part="lc-calendar-list">
        ${t.map(s=>{let n=e[s],r=sy(s,this.locale);return l`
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
    `},renderGridView(e){let t=ry(this.currentYear,this.currentMonth,e),s=ny(this.currentMonth,this.currentYear,this.locale),n=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];return l`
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
            ${t.map(r=>{let i=this.selectedDate===$e(r.date),o=r.events.length>0,a=!!this.onDayDrop;return l`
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
    `},renderDayDetailPanel(){let e=this.getEventsForSelectedDay(),s=_r(this.selectedDate).toLocaleDateString(this.locale,{weekday:"long",month:"short",day:"numeric"}).toUpperCase();return l`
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
          ${e.length===0?l`<p class="panel-empty" part="lc-calendar-panel-empty">${L("lc-calendar","noneThisDay")}</p>`:e.map(n=>l`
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
    `}});var Yu=k({tag:"lc-container",style:!0,props:{padding:d.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:d.string({enum:["visible","hidden","auto","scroll"]}),variant:d.string({enum:["default","filled","outlined","elevated"]})}});var Gu=k({tag:"lc-device",props:{device:d.string({defaultValue:"iphone",enum:["iphone","android","ipad","desktop"]}),width:"375px",height:"812px",scale:"1",showNotch:!0,showControls:!0},style:!0,updated(){this.style.setProperty("--device-width",this.width),this.style.setProperty("--device-height",this.height),this.style.setProperty("--device-scale",this.scale)},render(){return l`

      <div part="lc-device-container" class="device-container">
        <div part="lc-device-screen" class="device-screen">
          ${this.showNotch&&this.device==="iphone"?l`<div part="lc-device-notch" class="device-notch"></div>`:""}

          <slot></slot>

          ${this.showControls&&this.device==="iphone"?l`<div part="lc-device-home-indicator" class="device-home-indicator"></div>`:""}
        </div>
      </div>
    `}});var Qu=k({tag:"lc-draggable",style:!0,props:{"dragged-id":d.string(),handle:"",target:d.string(),onDragged:d.function(),_lastDownTarget:d.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(s=>this.handleDragStart(s)),t=(s=>this.handleDragEnd(s));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let s=(n=>{this._lastDownTarget=n.target});this.addEventListener("mousedown",s,!0),this.$own(()=>this.removeEventListener("mousedown",s,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var Ju=k({tag:"lc-droparea",style:!0,props:{_dropIndex:d.number({reactive:!1,defaultValue:-1}),onDropped:d.function(),"droparea-id":d.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),s=this.handleDragEnter.bind(this),n=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",s),this.addEventListener("dragleave",n),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",s),this.removeEventListener("dragleave",n)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),s=this["droparea-id"],n={draggedId:t,targetId:s,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(n),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),s=this.direction==="horizontal",n=t.length;for(let a=0;a<t.length;a++){let c=t[a].getBoundingClientRect();if(s){let u=c.left+c.width/2;if(e<u){n=a;break}}else{let u=c.top+c.height/2;if(e<u){n=a;break}}}this._dropIndex=n;let r=this.getBoundingClientRect(),i;if(t.length===0)i=4;else if(n<t.length){let a=t[n].getBoundingClientRect();i=s?a.left-r.left:a.top-r.top}else{let c=t[t.length-1].getBoundingClientRect();i=s?c.right-r.left:c.bottom-r.top}let o=s?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(o,`${i}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var Zu=(e,t,s=["xs","sm","md","lg","xl","xxl"])=>{let n=vt.breakpoint,r=s.indexOf(n);for(let i=r;i>=0;i--){let o=s[i],a=o==="xs"?t:`${t}-${o}`;if(e.hasAttribute(a))return e.getAttribute(a);if(e[a]!==void 0&&e[a]!==null)return e[a]}return null};var Xu=k({tag:"lc-grid",props:{columns:"auto-fit",minColumnWidth:"250px",cols:d.string(),rows:d.string(),gap:d.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:d.string({defaultValue:"stretch",enum:["start","center","end","stretch"]}),justify:d.string({defaultValue:"start",enum:["start","center","end","stretch"]}),_effectiveCols:d.string({attribute:!1}),_breakpoint:d.string({reactive:!1,defaultValue:""})},style:!0,connected(){this._breakpoint=vt.breakpoint,this._updateResponsiveCols(),this.$own(vt.subscribe(({breakpoint:e})=>{e!==this._breakpoint&&(this._breakpoint=e,this._updateResponsiveCols())}))},_updateResponsiveCols(){let e=Zu(this,"columns");this._effectiveCols=e?String(e):this.columns},render(){let e=this._effectiveCols||this.columns,t=[],s=/^\d+$/.test(e);this.cols?t.push(`--lc-grid-cols: repeat(${this.cols}, 1fr)`):s&&t.push(`--lc-grid-cols: repeat(${e}, 1fr)`),this.rows&&t.push(`--lc-grid-rows: ${this.rows}`),this.minColumnWidth&&t.push(`--lc-grid-min-column-width: ${this.minColumnWidth}`);let n=t.length>0?t.join("; "):"";return l`
      <div part="lc-grid-container" class="grid" style=${n}>
        <slot></slot>
      </div>
    `}});var Vo=/^[a-z][a-z0-9-]*$/,iy=/stroke-width="[\d.]+"/g;var oy=({body:e,width:t,height:s},{solid:n=!1,bold:r=!1}={})=>{let i=e.replaceAll("currentColor","#000"),o=n?i.replaceAll('fill="none"','fill="#000"'):i,a=r?o.replace(iy,'stroke-width="2.5"'):o;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${s}">${a}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},ay=({body:e})=>e.includes('fill="none"'),ly=({body:e})=>/stroke-width="[\d.]+"/.test(e),ep=(e,t,{solid:s=!1,bold:n=!1}={})=>{if(!Vo.test(e)||s&&!ay(t)||n&&!ly(t))return"";let r=`:where(.lc-icon,lc-icon)[name="${e}"]${s?"[solid]":""}${n?"[bold]":""}`,i=oy(t,{solid:s,bold:n});return s||n?`${r}{--lc-icon-mask:url("${i}")}`:`${r}{--lc-icon-mask:url("${i}");--lc-icon-paint:currentColor}`};var tp=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Uo=e=>typeof e=="string"&&Vo.test(e),sp=new Map,qo=new Set,np=new Set,sn=null,Sr="",rp=()=>{let e=globalThis.document;return sn||!e||typeof CSSStyleSheet>"u"||(sn=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,sn]),sn};var cy=e=>{if(np.has(e))return;let t=rp();t&&(np.add(e),Sr+=`${tp(e)}
`,t.replaceSync(Sr))},dy=e=>{let t=sp.get(e);return t||sp.set(e,t=Zt.load?Zt.load(e):Promise.resolve(null)),t},Bo=new Set,uy=(e,t)=>{let s=globalThis.document;if(Bo.has(t)||!s||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let n=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Bo.has(t)||Zt.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Bo.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});s.readyState==="complete"?n():globalThis.addEventListener("load",n,{once:!0})},ip=(e,t)=>t?`${e}[${t}]`:e,op=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],py=async(e,t,s)=>{let n=await dy(e),r=rp();if(!n||!r)return;let i="";for(let o of op(t,s)){let a=ip(e,o);if(qo.has(a))continue;qo.add(a);let c=ep(e,n,{solid:o==="solid",bold:o==="bold"});c&&(i+=`${c}
`)}i&&(Sr+=i,r.replaceSync(Sr))},ap=k({tag:"lc-icon",style:!0,props:{name:d.string(),solid:d.boolean(),bold:d.boolean(),size:d.string(),color:d.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,s=!1){if(Uo(e)&&!Zt.load&&uy(this,e),!(!Uo(e)||!Zt.load||op(t,s).every(n=>qo.has(ip(e,n)))))return Fa(py(e,t,s),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},n=>console.error(`Error drawing icon: ${e}`,n))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&cy(this.size)},render(){return this.name&&!Uo(this.name)?this.name:null}});var lp=k({tag:"lc-alert",icons:["circle-check","circle-x","triangle-alert","info","sticky-note","lightbulb"],style:!0,props:{variant:d.string({defaultValue:"default",enum:["default","success","warning","error","info","note","tip"]}),icon:"",title:""},_getIcon(e){let t={success:"circle-check",error:"circle-x",warning:"triangle-alert",info:"info",note:"sticky-note",tip:"lightbulb",default:"info"};return this.icon||t[e]||t.default},render(){return l`
			<div part="lc-alert-alert" class="alert alert-${this.variant}" role="alert">
				<div part="lc-alert-icon" class="alert-icon">
					<lc-icon name=${this._getIcon(this.variant)}></lc-icon>
				</div>
				<div part="lc-alert-content" class="alert-content">
					${this.title?l`<div part="lc-alert-title" class="alert-title">${this.title}</div>`:""}
					<slot></slot>
				</div>
			</div>
		`}});var cp=8,dp=k({tag:"lc-avatar",props:{src:d.string(),name:d.string(),seed:d.string(),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),shape:d.string({defaultValue:"circle",enum:["circle","square","rounded"]}),status:d.string({enum:["online","offline","busy","away"]}),ring:d.string({defaultValue:"",enum:["","muted","primary","secondary","highlight","bar"]}),icon:"user",_failed:d.boolean({attribute:!1,defaultValue:!1})},style:!0,willUpdate({changedProps:e}){e.has("src")&&(this._failed=!1)},updated({changedProps:e}){if(!(e.has("seed")||e.has("name")||e.has("src")||e.has("_failed")))return;let t=this.seed||this.name;if(!t||this.src&&!this._failed)return this.style.removeProperty("--lc-avatar-fill");let s=[...String(t)].reduce((r,i)=>r+i.charCodeAt(0),0)%cp,n=Math.round(s*360/cp);this.style.setProperty("--lc-avatar-fill",`var(--lc-avatar-swatch-${s}, hsl(${n} 60% 85%))`)},getInitials(e){if(!e)return null;let t=e.trim().split(/\s+/);return t.length===1?t[0].substring(0,2).toUpperCase():(t[0][0]+t[t.length-1][0]).toUpperCase()},render(){let e=this.getInitials(this.name);return l`
      ${this.src&&!this._failed?l`<img src="${this.src}" alt="${this.name||L("lc-avatar","alt")}" @error=${()=>{this._failed=!0}} />`:e?l`<span class="initials">${e}</span>`:l`<lc-icon name=${this.icon}></lc-icon>`}
      ${this.status?l`<span class="status status--${this.status}"></span>`:""}
    `}});var up=k({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:d.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:d.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:d.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:d.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:d.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:d.string(),heading:d.string(),ariaLabel:d.string()},_click(e){if(!this.href)return;let t=e.composedPath(),s=this.querySelector(":scope > a[part~=lc-card-link]"),n=s?t.indexOf(s):-1;if(t.slice(0,n===-1?t.length:n).some(i=>i instanceof Element&&i.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();qe.click(e)},render(){let e=l`
      ${this.heading||this.icon?l`<div part="lc-card-header lc-card-header-row">
              ${this.icon?l`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:D}
              ${this.heading?l`<span part="lc-card-heading">${this.heading}</span>`:D}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:l`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?l`<a part="lc-card-link" href=${qe.href(this.href)} aria-label=${this.ariaLabel||D} @click=${t=>this._click(t)}>${e}</a>`:e}});var pp={sm:22,md:30,lg:40},mp=k({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:d.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return l`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?l`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${pp[this.size]||pp.md}></lc-icon></div>`:D}
        ${this.title?l`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:D}
        ${this.description?l`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:D}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var hp=k({tag:"lc-join",props:{orientation:d.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var fp=k({tag:"lc-kanban",style:!0,props:{rows:d.array({defaultValue:[]}),columns:d.array({defaultValue:[]}),groupByField:"section",addable:!1,nestable:!1,addPlaceholder:"",onMove:d.function(),onAdd:d.function(),onSelect:d.function(),renderItem:d.function(),renderColumnActions:d.function(),newTitles:d.object({defaultValue:{}}),dropTarget:d.object({defaultValue:null})},_resolvedColumns(){if(this.columns.length)return this.columns;let e=new Set;for(let t of this.rows||[]){let s=t?.[this.groupByField];s!=null&&e.add(String(s))}return[...e].map(t=>({name:t}))},_rowsForColumn(e){return(this.rows||[]).filter(t=>String(t[this.groupByField]??"")===e)},_handleColumnDrop(e,t){if(e.defaultPrevented)return;let s=e.dataTransfer?.getData("text/plain");s&&(this.dropTarget=null,this.onMove?.(s,t,{beforeId:null,afterId:null,nestUnderId:null}))},_handleCardDragOver(e,t,s){e.preventDefault(),e.stopPropagation(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");let n=e.currentTarget.getBoundingClientRect(),i=(e.clientY-n.top)/n.height,o;this.nestable&&i>=.33&&i<=.67?o="on":i<.5?o="above":o="below";let a=String(t);(this.dropTarget?.cardId!==a||this.dropTarget?.zone!==o||this.dropTarget?.column!==s)&&(this.dropTarget={cardId:a,zone:o,column:s})},_handleCardDragLeave(e,t){e.relatedTarget&&e.currentTarget.contains(e.relatedTarget)||this.dropTarget?.cardId===String(t)&&(this.dropTarget=null)},_handleCardDrop(e,t,s){e.preventDefault(),e.stopPropagation();let n=e.dataTransfer?.getData("text/plain"),r=this.dropTarget?.zone||"below";this.dropTarget=null,n&&(String(t)===n&&r!=="on"||this.onMove?.(n,s,{beforeId:r==="above"?t:null,afterId:r==="below"?t:null,nestUnderId:r==="on"?t:null}))},_submitAdd(e){let t=(this.newTitles[e]||"").trim();t&&(this.onAdd?.(e,t),this.newTitles={...this.newTitles,[e]:""})},_defaultCard(e){let t=e.title||e.name||`#${e.id}`;return l`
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
                        placeholder=${this.addPlaceholder||L("lc-kanban","addPlaceholder")}
                        .value=${this.newTitles[t.name]||""}
                        @input=${n=>{this.newTitles={...this.newTitles,[t.name]:n.target.value}}}
                        @keydown=${n=>{n.key==="Enter"&&this._submitAdd(t.name)}}
                      />
                    </div>
                  `:""}
            </div>
          `})}
      </div>
    `}});var gp=k({tag:"lc-label",props:{for:d.string(),text:d.string(),required:!1,inline:!1},style:!0,render(){return l`
      <label class="label" for=${this.for||""}>${this.text}${this.required?l`<span class="label-required">*</span>`:""}</label>
    `}});var yp=null,vp=e=>{yp=e},bp=new Map,wp=e=>{let t=yp,s=globalThis.customElements;if(t===null||s===void 0)return null;let n=e.filter(r=>s.get(r)===void 0);return n.length===0?null:Promise.all(n.map(r=>{let i=bp.get(r);if(i!==void 0)return i;let o=t(r);return bp.set(r,o),o})).then(()=>{})};var Wo="lc-form",xp="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",nn=(e,t,s)=>{t.includes(".")||t.includes("[")?Jc(e,t,s):e[t]=s},Ar=e=>String(e).padStart(2,"0"),my=/^\d{4}-\d{2}-\d{2}$/,hy=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,$p=(e,t=!1)=>{if(typeof e=="string"){if(my.test(e))return t?`${e}T00:00`:e;if(hy.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let s=new Date(e);if(Number.isNaN(s.getTime()))return e;let n=`${s.getFullYear()}-${Ar(s.getMonth()+1)}-${Ar(s.getDate())}`;return t?`${n}T${Ar(s.getHours())}:${Ar(s.getMinutes())}`:n},kp=k({tag:"lc-form",style:!0,props:{fields:d.array({defaultValue:[]}),data:d.object({defaultValue:{}}),loading:!1,typeHandlers:d.object({attribute:!1,defaultValue:{}}),errors:d.object({defaultValue:{}}),layout:d.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:d.object({attribute:!1,defaultValue:()=>({})}),_loads:d.object({reactive:!1,defaultValue:()=>new Map}),_refusing:d.boolean({reactive:!1,defaultValue:!1}),_pendingControls:d.boolean({reactive:!1,defaultValue:!1}),_controlLoad:d.number({reactive:!1,defaultValue:0})},events:{"field-change":d.object({name:d.string(),value:d.any(),values:d.object()}),"form-invalid":d.object({errors:d.object()}),"form-submit":d.object()},connected(){for(let s of this.fields||[])s.loadOptions&&this.loadFieldOptions(s);let e=s=>this._onControlEdit(s),t=s=>this._onControlInvalid(s);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=wp([...ed(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;if(!s)return;let n=this.getFieldConfig(s);n.name&&(this.errors={...this.errors,[s]:t.validationMessage||L(Wo,"required",{label:n.label||s})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let s of this.visibleFields()){if(!s.required)continue;let n=e[s.name];(n==null||n===""||Array.isArray(n)&&n.length===0)&&(t[s.name]=L(Wo,"required",{label:s.label||s.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${xp}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:s}=e;if(!s)return!0;let n=t??this.data;return typeof s=="function"?!!s(n):!!n[s]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let s=t.dependsOn;!s||!(Array.isArray(s)?s:[s]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let s=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:s,error:""}};try{let n=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:n||[],error:""}}}catch(n){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:n instanceof Error?n.message:L(Wo,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let s=this._options[e.name],n=s?.options??[],r=Array.isArray(t)?t:t===""||t==null?[]:[t],i=new Set(n.map(a=>typeof a=="object"?a.value:a)),o=r.filter(a=>!i.has(a)).map(a=>({value:a,label:String(a)}));return{...e,options:[...n,...o],disabled:e.disabled||!!s?.loading,...s?.error?{help:s.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},s=new Set(this.visibleFields().map(n=>n.name));for(let n of this.fields||[])s.has(n.name)&&(n.cmsType||n.type==="object"||n.type==="array"||this.typeHandlers[n.type]?.render)&&this.data[n.name]!==void 0&&(t[n.name]=this.data[n.name]);return e.forEach(n=>{let r=n.closest(xp);if(r&&r!==n)return;let i=n.getAttribute("name")||n.name;if(!i||!s.has(i))return;let o=n.tagName.toLowerCase(),a=this.getFieldConfig(i);if(o==="lc-checkbox"||o==="lc-switch"||n.type==="checkbox"){nn(t,i,n.checked===!0);return}if(n.type==="number"||n.getAttribute("type")==="number"){let p=n.value;nn(t,i,p!==""&&p!==null&&p!==void 0?parseFloat(String(p)):null);return}if(o==="lc-file-upload"){nn(t,i,n.value??(a.type==="files"?[]:null));return}if(n.multiple||n.hasAttribute("multiple")||a.type==="multi-select"){let p=n.value;nn(t,i,Array.isArray(p)?p:p&&p!==""?[p]:[]);return}let u=n.value;nn(t,i,u===""||u===void 0?null:u)}),t},serialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!=null&&!(s.type==="file"||s.type==="files")){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].serialize?.(n,s)??n;continue}switch(s.type){case"json":if(typeof n=="string")try{t[s.name]=JSON.parse(n)}catch{}break;case"textarea":if(s.name.includes("json")||typeof s.defaultValue=="object")try{t[s.name]=JSON.parse(n)}catch{}break;case"number":typeof n=="string"&&(t[s.name]=n===""?null:parseFloat(n)||0);break;case"switch":case"checkbox":typeof n=="string"&&(t[s.name]=n==="true"||n==="1");break}}}return t},deserialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!==void 0){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].deserialize?.(n,s)??n;continue}switch(s.type){case"json":typeof n!="string"&&(t[s.name]=JSON.stringify(n,null,2));break;case"textarea":(Array.isArray(n)||typeof n=="object"&&n!==null)&&(t[s.name]=JSON.stringify(n,null,2));break;case"date":n&&(t[s.name]=$p(n));break;case"datetime-local":n&&(t[s.name]=$p(n,!0));break}}}return t},_onControlEdit(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;!s||!this.getFieldConfig(s).name||queueMicrotask(()=>this._announceEdit(s))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let s=this.collectFormData(),n=this.serialize(s);this.$emit("form-submit",n)},renderField(e,t){let s=this.typeHandlers[e.type]?.render;if(s)return s(e,t,i=>this._fieldChanged(e,i));let r=e.type==="object"||e.type==="array"||!!(e.cmsType&&Xc(e.cmsType))?i=>this._fieldChanged(e,i):()=>queueMicrotask(()=>this._announceEdit(e.name));return nr(e,t,r,l)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([s,n])=>[rr(s),String(n)]));return l`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(s=>{let n=e[s.name],r={...this._withOptions(s,n),errors:t},i=t[rr(r.name)],o=r.help||r.description;return l`
            <div class="form-field ${r.class||""} ${i?"has-error":""}">
              ${r.label&&!sd(r)?l`<lc-label text=${r.label} ?required=${r.required}></lc-label>`:""}
              ${this.renderField(r,n)}
              ${o?l`<small class="form-hint">${o}</small>`:""}
              ${i?l`<span class="form-error" role="alert">${i}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var _p=k({mixins:[ns],tag:"lc-input",props:{type:d.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:d.string(),min:d.any({defaultValue:null}),max:d.any({defaultValue:null}),step:d.any({defaultValue:null}),prefix:"",ariaLabel:d.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=l`<input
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
    `}});var Sp=k({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:d.boolean(),static:!1},events:{select:d.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&qe.click(e),this.$emit("select",{href:this.href})},render(){let e=l`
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
      </slot>`;return this.static?l`<div part="lc-list-row-row" aria-current=${this.selected?"true":D}>${e}</div>`:this.href?l`<a part="lc-list-row-row" href=${qe.href(this.href)} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</a>`:l`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":D} @click=${t=>this._click(t)}>${e}</button>`}});var Ap=k({tag:"lc-media-card",style:!0,props:{src:d.string(),alt:d.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:d.boolean({attribute:!1})},events:{close:d.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(s=>s.nodeType===Node.ELEMENT_NODE||(s.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return l`
      <div part="lc-media-card-media" class="media" style="aspect-ratio:${this.aspect}">
        ${this.src?l`<img part="lc-media-card-image" src=${this.src} alt=${this.alt||""} loading="lazy" />`:D}
        ${this.scrim?l`<div part="lc-media-card-scrim" class="scrim"></div>`:D}
        <div part="lc-media-card-top" class="top"><slot name="top"></slot></div>
        ${this.closable?l`<button
              type="button"
              part="lc-media-card-close"
              class="close"
              aria-label=${L("lc-media-card","close",{label:this.alt})}
              @click=${this._close}
            ><lc-icon name="x" size="xs"></lc-icon></button>`:D}
        <div part="lc-media-card-bottom" class="bottom"><slot name="bottom"></slot></div>
      </div>
      <div part="lc-media-card-body" class="body" ?hidden=${!this._hasBody}><slot @slotchange=${e=>this._onBodyChange(e)}></slot></div>
    `}});var fy=0,Tp=!1,gy=e=>{if(e.key!=="Escape")return;let t=Ie.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},Ip=()=>{document.body.style.overflow=Ie.stack.value.some(e=>e.lockScroll)?"hidden":""},Ie={stack:Re([]),open(e,{dismiss:t,dismissible:s=!0,lockScroll:n=!1,restoreFocus:r=!0}={}){Tp||(document.addEventListener("keydown",gy,!0),Tp=!0);let i=document.activeElement,o=r&&i instanceof HTMLElement?i:null,a=`ov${fy+=1}`;return Ie.stack.value=[...Ie.stack.value,{id:a,host:e,dismiss:t,dismissible:s,lockScroll:n,opener:o}],Ip(),a},close(e){let t=Ie.stack.value.find(s=>s.id===e);t&&(Ie.stack.value=Ie.stack.value.filter(s=>s.id!==e),Ip(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&Ie.stack.value.at(-1)?.id===e},closeTop(){Ie.close(Ie.stack.value.at(-1)?.id??null)}};var Dp=({prop:e="open",lockScroll:t=!1,restoreFocus:s=!0,dismissible:n}={})=>Gt({props:{_overlayId:d.string({attribute:!1,defaultValue:null})},updated({changedProps:r}){if(!r.has(e))return;let i=this;this[e]&&!this._overlayId?this._overlayId=Ie.open(this,{lockScroll:t,restoreFocus:s,dismissible:n??typeof i.onEscape=="function",dismiss:()=>i.onEscape?.()}):!this[e]&&this._overlayId&&(Ie.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(Ie.close(this._overlayId),this._overlayId=null)}});var Ep=k({mixins:[Dp({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:d.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:d.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:d.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let s=e.getBoundingClientRect();s.top<=t.clientY&&t.clientY<=s.top+s.height&&s.left<=t.clientX&&t.clientX<=s.left+s.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return l`
      <slot name="trigger" @click=${this.showModal.bind(this)}></slot>
      <dialog part="lc-modal-dialog">
        <div part="lc-modal-header" class="modal-header">
          <slot name="header"></slot>
          <button type="button"
            part="lc-modal-close-button"
            class="modal-close-button"
            @click=${()=>this.close()}
            aria-label=${L("lc-modal","close")}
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
    `}});var Cp=k({tag:"lc-pie-chart",style:!0,props:{data:d.array({defaultValue:[]}),size:200,donut:!1,donutWidth:40,showLabels:!1,showLegend:!0,centerLabel:d.string(),centerSub:d.string()},_colors:["var(--color-primary)","var(--color-secondary)","var(--color-success)","var(--color-warning)","var(--color-danger)","var(--color-info, #3b82f6)","#8b5cf6","#ec4899","#14b8a6","#f97316"],render(){if(!this.data||this.data.length===0)return l`<div class="pie-chart-empty">${L("lc-chart","noData")}</div>`;let e=this.data.reduce((o,a)=>o+(a.value||0),0);if(e===0)return l`<div class="pie-chart-empty">${L("lc-chart","noData")}</div>`;let t=this.size/2,s=t-10,n=this.donut?s-this.donutWidth:0,r=-90,i=this.data.map((o,a)=>{let c=(o.value||0)/e,u=c*360,p=r,b=r+u;return r=b,{...o,percentage:c,startAngle:p,endAngle:b,color:o.color||this._colors[a%this._colors.length]}});return l`
			<div class="pie-chart">
				<div class="pie-figure">
				<svg
					class="pie-chart-svg"
					width="${this.size}"
					height="${this.size}"
					viewBox="0 0 ${this.size} ${this.size}"
				>
					${i.map(o=>{let a=this._createSlicePath(t,s,n,o.startAngle,o.endAngle);return Es`
							<path
								class="pie-slice"
								d="${a}"
								fill="${o.color}"
							>
								<title>${o.label}: ${o.value} (${Math.round(o.percentage*100)}%)</title>
							</path>
						`})}

					${this.donut?Es`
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
		`}});var Mp=k({tag:"lc-progress-bar",props:{value:0,max:100,variant:d.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return l`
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
    `}});var Op=k({tag:"lc-segmented",props:{options:d.array({defaultValue:[]}),value:"",values:d.array({defaultValue:[]}),multiple:!1,disabled:!1,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:d.object({value:d.string(),values:d.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let s=this._options().map(r=>r.value),n=[...s.filter(r=>t.has(r)),...[...t].filter(r=>!s.includes(r))];this.values=n,this.$emit("change",{value:e,values:n})},render(){let e=this._options(),t=this.multiple;return l`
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
      </div>`}});var Pp=k({tag:"lc-sparkline",style:!0,props:{data:d.array({defaultValue:[]}),width:80,height:24,variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),showArea:!1,smooth:!0,_gradientId:d.string({reactive:!1,defaultValue:""})},render(){let e=this._normalizeData();if(e.length===0)return l`<span class="sparkline-empty">–</span>`;let t=Math.max(...e,1),s=Math.min(...e,0),n=t-s||1,r=2,i=this.width-r*2,o=this.height-r*2,a=e.length>1?i/(e.length-1):0,c=e.map((b,f)=>{let y=r+f*a,w=(b-s)/n,A=r+o-w*o;return{x:y,y:A,value:b}}),u=this._createPath(c),p=this._createAreaPath(c,this.height-r);return l`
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
		`},_normalizeData(){return!this.data||this.data.length===0?[]:this.data.map(e=>typeof e=="number"?e:e.value||0)},_area(e){return this._gradientId||=Tn("sparkline-area-"),Es`
			<defs>
				<linearGradient id=${this._gradientId} x1="0" y1="0" x2="0" y2="1">
					<stop class="sparkline-area-top" offset="0"></stop>
					<stop class="sparkline-area-bottom" offset="1"></stop>
				</linearGradient>
			</defs>
			<path class="sparkline-area" d="${e}" fill="url(#${this._gradientId})"></path>
		`},_createPath(e){return e.length===0?"":e.length===1?`M ${e[0].x} ${e[0].y}`:this.smooth&&e.length>2?this._createSmoothPath(e):e.map((t,s)=>`${s===0?"M":"L"} ${t.x} ${t.y}`).join(" ")},_createSmoothPath(e){let t=`M ${e[0].x} ${e[0].y}`;for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],o=(r.x+i.x)/2;t+=` Q ${r.x} ${r.y}, ${o} ${(r.y+i.y)/2}`}let s=e[e.length-1];return t+=` T ${s.x} ${s.y}`,t},_createAreaPath(e,t){if(e.length===0)return"";let s=this._createPath(e),n=e[0],r=e[e.length-1];return`${s} L ${r.x} ${t} L ${n.x} ${t} Z`}});var Rp=k({tag:"lc-spinner",props:{variant:d.string({defaultValue:"circular",enum:["circular","dots","bars"]}),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),primary:d.boolean(),secondary:d.boolean(),success:d.boolean(),danger:d.boolean(),warning:d.boolean(),info:d.boolean()},style:!0,render(){return this.variant==="circular"?l``:this.variant==="dots"?l`
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      `:this.variant==="bars"?l`
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      `:l``}});var Lp=k({tag:"lc-stat",props:{title:"",value:d.any(""),desc:"",size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","danger","warning","info"]}),centered:!1,delta:d.string(),trend:d.string({enum:["up","down","flat"],defaultValue:"flat"})},style:!0,render(){return l`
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
    `}});var by=(e,t,s)=>t===-1?s==="done"?"done":"pending":e<t?"done":e>t?"pending":s==="idle"?"active":s,yy=(e,t,s)=>e==="done"?l`<lc-icon name="check"></lc-icon>`:e==="failed"?l`<lc-icon name="x"></lc-icon>`:s?D:e==="running"?l`<lc-spinner size="xs"></lc-spinner>`:String(t),Np=k({tag:"lc-stepper",style:!0,props:{steps:d.array({defaultValue:[]}),current:"",state:d.string({defaultValue:"idle",enum:["idle","running","done","failed"]}),error:"",size:d.string({defaultValue:"md",enum:["sm","md"]}),vertical:d.boolean()},render(){let e=this.steps.findIndex(t=>t.id===this.current);return l`
      <ol class="stepper-steps" part="lc-stepper-steps">
        ${this.steps.map((t,s)=>{let n=t.done?"done":by(s,e,this.state);return l`
            <li
              class="stepper-step"
              part="lc-stepper-step"
              data-step=${t.id}
              data-state=${n}
              aria-current=${s===e?"step":D}
            >
              <span class="stepper-dot" part="lc-stepper-dot">${yy(n,s+1,this.vertical)}</span>
              ${this.vertical?l`<span class="stepper-text" part="lc-stepper-text">
                      <span class="stepper-label" part="lc-stepper-label">${t.label}</span>
                      ${t.description?l`<span class="stepper-description" part="lc-stepper-description">${t.description}</span>`:D}
                    </span>`:l`<span class="stepper-label" part="lc-stepper-label">${t.label}</span>`}
            </li>
          `})}
      </ol>
      ${this.state==="failed"&&this.error?l`<p class="stepper-error" part="lc-stepper-error" role="alert">${this.error}</p>`:""}
    `}});var jp=["aria-label","aria-labelledby","aria-describedby"],zp=k({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:d.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:d.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:jp}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of jp){let s=this.getAttribute(t);s===null?e.removeAttribute(t):e.setAttribute(t,s)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return l`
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
    `}});var Tr=e=>typeof e=="string"?e:e.name,vy=(e,t)=>{if(typeof t=="object"&&t.sortValue)return t.sortValue(e);let s=e[Tr(t)];if(s!==void 0||typeof t!="object"||!t.render)return s;let n=t.render(void 0,e);return typeof n=="string"||typeof n=="number"?n:void 0},wy=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),Fp=e=>e==null||e===""||typeof e=="number"&&Number.isNaN(e),xy=(e,t)=>typeof e=="number"&&typeof t=="number"?e-t:typeof e=="boolean"||typeof t=="boolean"?Number(e)-Number(t):wy.compare(String(e),String(t)),Vp=(e,t,s,n)=>{let r=s?t.find(o=>Tr(o)===s):null;if(!r)return e;let i=n==="desc"?-1:1;return e.map((o,a)=>({row:o,i:a,value:vy(o,r)})).sort((o,a)=>{let c=Fp(o.value),u=Fp(a.value);return c||u?c===u?o.i-a.i:c?1:-1:xy(o.value,a.value)*i||o.i-a.i}).map(({row:o})=>o)},Ho=(e,t)=>Math.max(1,Math.ceil(e/Math.max(1,t))),Ir=(e,t,s)=>Math.min(Math.max(1,Math.floor(e)||1),Ho(t,s)),Up=(e,t,s)=>e.slice((t-1)*s,t*s),Bp=(e,t,s)=>s>0?{from:(e-1)*t+1,to:Math.min(s,e*t),total:s}:{from:0,to:0,total:0};var $y={boolean:e=>e?l`<lc-icon name="check"></lc-icon>`:null},ky=e=>typeof e=="string"&&/^https?:\/\//.test(e),qp=Tr,Wp=e=>typeof e=="object"?e.align:null,_y=(e,t,s)=>{if(typeof t=="object"&&typeof t.render=="function")return t.render(e,s);let n=typeof t=="string"?"string":t.type??"string",r=$y[n];return r?r.call(null,e)??e:ky(e)?l`<a class="lc-table-link" href=${e} target="_blank" rel="noopener noreferrer" @click=${i=>i.stopPropagation()}>${e}</a>`:e},Hp=k({tag:"lc-table",style:!0,dataQuery:!0,props:{columns:d.array({defaultValue:[]}),rows:d.array({defaultValue:[]}),selectRow:d.function(),isSelected:d.function(),sortable:!1,sortBy:d.string(),sortDir:"asc",emptyMessage:""},handleSort(e){this.sortDir=this.sortBy===e&&this.sortDir==="asc"?"desc":"asc",this.sortBy=e,this.dispatchEvent(new CustomEvent("sort",{detail:{sortBy:this.sortBy,sortDir:this.sortDir},bubbles:!0,composed:!0}))},renderHead(e){let t=qp(e),s=typeof e=="string"?e:e.label||e.name||"",n=this.sortable&&(typeof e=="object"?e.sortable!==!1:!0),r=n?this.sortBy===t?this.sortDir==="desc"?"descending":"ascending":"none":null;return l`
      <th align=${Wp(e)??null} aria-sort=${r??null}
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
                  ${this.columns.map(n=>l`<td align=${Wp(n)??null}>${_y(t[qp(n)],n,t)}</td>`)}
                </tr>`})}
          </tbody>
        </table>
      </div>
      ${e?"":l`<div class="lc-table-empty">${this.emptyMessage||L("lc-table","noData")}</div>`}
    `}});var Dr=(e,t,s,{wrap:n=!1,orientation:r="vertical",homeEnd:i=!1}={})=>{if(s<=0)return null;if(i&&e==="Home")return t===0?null:0;if(i&&e==="End")return t===s-1?null:s-1;let o=r!=="horizontal",a=r!=="vertical",c=o&&e==="ArrowDown"||a&&e==="ArrowRight";if(!c&&!(o&&e==="ArrowUp"||a&&e==="ArrowLeft"))return null;if(t<0)return c?0:n?s-1:0;let p=c?1:-1,b=n?(t+p+s)%s:Math.min(s-1,Math.max(0,t+p));return b===t?null:b};var Sy="lc-tabs",Kp=k({tag:"lc-tabs",props:{_tabsBaseId:d.string({reactive:!1,defaultValue:""}),_raf:d.number({reactive:!1,defaultValue:0}),_suppressClick:d.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:d.array({attribute:!1,defaultValue:[],itemType:{id:d.string(),label:d.string(),icon:d.string(),badge:d.string(),closable:d.boolean(),disabled:d.boolean()}}),variant:d.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:d.boolean(),responsive:d.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":d.number(),"tab-close":d.object(),"tab-reorder":d.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let s=this._tabEls();if(!s.length)return;let r=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),i=t.composedPath(),o=s.find(u=>i.includes(u));if(r||!o)return;let a=s.indexOf(o);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(o)){t.preventDefault(),this._emitClose(a);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let u=this._reorderStep(t.key);if(u===0)return;let p=a+u;if(p<0||p>=s.length)return;t.preventDefault(),this._emitReorder(a,p);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let c=Dr(t.key,this.activeTab,s.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});c!==null&&(this.activeTab=c,this.updateActivePanels(),s[c].focus(),this.$emit("tab-change",c))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let s=e.closest("[data-lc-tab], [slot=tab]");return s instanceof HTMLElement?s:null},_indexFromPath(e,t){for(let s of e){let n=this._tabFromNode(s);if(n&&t.includes(n))return t.indexOf(n)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let s=this._tabEls();!s[e]||!s[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(s[e],e),toId:this._tabId(s[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(s=>{let n=s.getBoundingClientRect().width;n>t&&(t=n)}),!(t<=0)&&e.forEach(s=>{s.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],s=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||Tn("lc-tabs-"));let n=this._tabsBaseId;s.forEach((r,i)=>{let o=`${n}-tab-${i}`,a=`${n}-panel-${i}`;if(!r.hasAttribute("data-lc-tab")&&!r.dataset.lcId){let c=r.getAttribute("value")??r.getAttribute("data-id");c&&(r.dataset.lcId=c)}r.setAttribute("role","tab"),r.setAttribute("id",o),r.setAttribute("aria-selected",i===this.activeTab?"true":"false"),r.setAttribute("tabindex",i===this.activeTab?"0":"-1"),t[i]&&r.setAttribute("aria-controls",a),i===this.activeTab?r.setAttribute("active",""):r.removeAttribute("active")}),t.forEach((r,i)=>{let o=`${n}-panel-${i}`,a=`${n}-tab-${i}`;r.setAttribute("role","tabpanel"),r.setAttribute("id",o),s[i]&&r.setAttribute("aria-labelledby",a),t.length>1&&(i===this.activeTab?r.removeAttribute("hide"):r.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);if(s===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let n=t[s];n.hasAttribute("disabled")||n.disabled||s!==this.activeTab&&(this.activeTab=s,this.updateActivePanels(),this.$emit("tab-change",s))},_onTabListClick(e){let t=e.composedPath().find(s=>s instanceof Element&&s.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let s=this._tabEls(),n=t instanceof Element?this._tabFromNode(t):null,r=n?s.indexOf(n):-1;r!==-1&&this._emitClose(r);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);s===-1||!this._isClosable(t[s])||(e.preventDefault(),this._emitClose(s))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(f=>f instanceof Element&&f.matches?.("[part~=lc-tabs-close]")))return;let s=this._tabEls(),n=this._indexFromPath(t,s);if(n===-1)return;let r=s[n],i=r.closest("[part~=lc-tabs-item]")??r,o=e.clientX,a=e.clientY,c=null,u=!1,p=f=>{let y=f.clientX-o,w=f.clientY-a;if(!u&&Math.hypot(y,w)<6)return;u||(u=!0,i.setAttribute("dragging","")),i.style.transform=this.vertical?`translateY(${w}px)`:`translateX(${y}px)`;let A=document.elementFromPoint(f.clientX,f.clientY),I=this._tabFromNode(A),m=I&&s.includes(I)?I:null;c&&c!==m&&c.removeAttribute("drag-over"),m&&m!==r&&m.setAttribute("drag-over",""),c=m===r?null:m},b=()=>{if(window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),i.removeAttribute("dragging"),i.style.transform="",c?.removeAttribute("drag-over"),!u||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!c||c===r))return;let f=s.indexOf(c);f!==-1&&f!==n&&this._emitReorder(n,f)};window.addEventListener("pointermove",p),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",b)},_renderDataTab(e){return l`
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
              aria-label=${L(Sy,"close",{label:e.label})}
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

    `}});var Yp=k({tag:"lc-tag",props:{variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:d.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return l`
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
                aria-label=${L("lc-tag","remove")}
              >
                <lc-icon name="x" size="xs"></lc-icon>
              </button>
            `:""}
      </span>
    `}});var Gp=({events:e="click",capture:t=!0,defer:s=!0}={})=>Gt({connected(){let n=Array.isArray(e)?e:[e],r=o=>{o.composedPath().includes(this)||this.onClickOutside?.(o)},i=()=>{if(!(typeof document>"u"))for(let o of n)document.addEventListener(o,r,{capture:t}),this.$own(()=>document.removeEventListener(o,r,{capture:t}))};if(s){let o=setTimeout(i,0);this.$own(()=>clearTimeout(o))}else i()}});var Qp=k({mixins:[ns,Gp()],tag:"lc-select",style:!0,props:{options:d.array({defaultValue:[]}),multiple:d.boolean(),searchable:d.boolean(),max:0,open:d.boolean({attribute:!1}),search:d.string({attribute:!1,defaultValue:""}),highlightIndex:d.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(s=>{let n=this._optionOf(s);return n?this._getLabel(n):s}).join(", ");if(!this.value)return"";let e=this.options.find(s=>this._getValue(s)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],s=[];for(let n of this.options){let r=this._getLabel(n).toLowerCase();r.startsWith(e)||r.split(/[\s(/-]+/).some(i=>i.startsWith(e))?t.push(n):r.includes(e)&&s.push(n)}return[...t,...s]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let s=Dr(e.key,this.highlightIndex,t.length);s!==null&&(this.highlightIndex=s)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let s=this.selected;if(!s.includes(t)&&this._full())return;this._commit(s.includes(t)?s.filter(n=>n!==t):[...s,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(s=>s.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>l`<input type="hidden" name=${this.name} .value=${String(t)} />`):D},renderTags(){let{disabled:e,required:t,placeholder:s,label:n}=this,r=this.selectId,i=this.selected,o=this._full(),a=this._getFilteredOptions();return l`
      ${n?l`<div class="select-label-row"><lc-label for=${r} text=${n} ?required=${t}></lc-label>${this.max>0?l`<span class="select-count">${L("lc-select","count",{count:i.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${c=>{c.target===c.currentTarget&&(c.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${i.map(c=>{let u=this._optionOf(c),p=this._getLeading(u);return l`<lc-tag closable size="sm" class="select-tag" data-value=${c} ?disabled=${e}
            @close=${b=>{b.stopPropagation(),this._remove(c)}}>${p?l`<span slot="icon" class="select-leading">${p}</span>`:""}${u?this._getLabel(u):c}</lc-tag>`})}
        ${o?"":l`<input
          type="text"
          id=${r}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${s||L("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${c=>c.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!o?l`
          <div class="select-dropdown" role="listbox">
            ${a.length===0?l`<div class="select-option select-no-results">${L("lc-select","noResults")}</div>`:a.map((c,u)=>{let p=this._getLeading(c);return l`<div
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
          placeholder=${s||L("lc-select","search")}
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
            ${i.length===0?l`<div class="select-option select-no-results">${L("lc-select","noResults")}</div>`:i.map((a,c)=>l`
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
    `}});var Jp=k({mixins:[ns],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:d.number({defaultValue:null}),minlength:d.number({defaultValue:null}),resize:d.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return l`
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
    `}});var Ay=["top","bottom","left","right"],Xp=(e,t="center")=>{let[s,n]=String(e??"").split("-"),r=Ay.includes(s)?s:"bottom";return{side:r,align:n==="left"||n==="top"||n==="start"?"start":n==="right"||n==="bottom"||n==="end"?"end":r==="left"||r==="right"?"center":t}},Zp=(e,t,s,n)=>{let r=e+t>s?s-t-n:e;return r<n?n:r},em=({trigger:e,floating:t,side:s,align:n,offset:r=0,viewport:i,gutter:o=8})=>{let a=(p,b,f)=>n==="center"?p+b/2-f/2:n==="end"?p+b-f:p,c=0,u=0;return s==="top"||s==="bottom"?(c=s==="bottom"?e.bottom+r:e.top-t.height-r,u=a(e.left,e.width,t.width)):(u=s==="right"?e.right+r:e.left-t.width-r,c=a(e.top,e.height,t.height)),{left:Zp(u,t.width,i.width,o),top:Zp(c,t.height,i.height,o)}};var Ty=6,tm=k({tag:"lc-tooltip",style:!0,props:{_parent:d.object({reactive:!1,defaultValue:null}),_showTimer:d.object({reactive:!1,defaultValue:null}),position:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:d.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:s}=Xp(this.position),{top:n,left:r}=em({trigger:e,floating:this.getBoundingClientRect(),side:t,align:s,offset:Ty,viewport:{width:vt.width,height:vt.height}});this.style.top=`${n}px`,this.style.left=`${r}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),s=()=>this.hide();for(let n of["mouseenter","focusin"])e.addEventListener(n,t);for(let n of["mouseleave","focusout"])e.addEventListener(n,s);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let n of["mouseenter","focusin"])e.removeEventListener(n,t);for(let n of["mouseleave","focusout"])e.removeEventListener(n,s);this._parent=null})}});var sm=(e,t,s=!1)=>t?s||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var nm=k({tag:"lc-link",style:!0,props:{content:d.object(),external:d.boolean(),skipRoute:d.boolean(),hideLabel:d.boolean(),disabled:d.boolean(),name:d.string(),alt:d.string(),label:d.string(),type:d.string(),href:d.string(),rel:d.string(),related:d.string(),ref:d.string(),icon:d.string(),iconSize:"md",tooltip:d.string(),tooltipPosition:d.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:d.boolean(),activeMatch:d.string(),exact:d.boolean(),confirmation:d.string(),popovertarget:d.string(),popovertargetaction:d.string(),tabindex:d.string(),ariaLabel:d.string(),ariaPressed:d.string()},_isActive(){return sm(qe.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(Va.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(qe.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let s=this,n=this.popovertargetaction||"toggle";return n==="toggle"?t.toggle(s):n==="show"?t._open(s):n==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&qe.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=qe.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=l`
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
    `}});var rm=k({tag:"lc-button",props:{variant:d.string(),primary:d.boolean(),secondary:d.boolean(),danger:d.boolean(),success:d.boolean(),ghost:d.boolean(),outline:d.boolean(),border:d.boolean(),flat:d.boolean(),size:d.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var im=[{id:"posts",label:"Posts published",unit:"posts"},{id:"followers",label:"Followers",unit:"followers"},{id:"views",label:"Views",unit:"views"},{id:"er",label:"Engagement rate",unit:"%"}],om=[{id:"week",label:"per week"},{id:"month",label:"per month"},{id:"total",label:"total"}],Iy=e=>im.find(t=>t.id===e)?.label||e,Dy=e=>om.find(t=>t.id===e)?.label||e,am=k({tag:"insights-goals-view",props:{uri:"",posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),goals:d.array({defaultValue:[],sync:"insights"}),achievements:d.object({defaultValue:{unlocked:{}},sync:"insights"}),theme:d.object({sync:"insights"}),growthState:d.object({sync:"insights"}),progression:d.object({sync:"insights"}),formOpen:!1,formMetric:"posts",formTarget:"3",formPeriod:"week"},async _addGoal(){let e=Number(this.formTarget);!Number.isFinite(e)||e<=0||(await te.addGoal({metric:this.formMetric,target:e,period:this.formPeriod}),this.formOpen=!1)},async _removeGoal(e){await te.removeGoal(e)},_renderLevelHeader(){let e=this.progression;return e?.level?l`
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
                ${im.map(t=>l`<option value=${t.id} ?selected=${this.formMetric===t.id}>${t.label}</option>`)}
              </select>
              <input type="number" min="1" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
                .value=${this.formTarget}
                @input=${t=>this.formTarget=t.target.value} />
              <select class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
                .value=${this.formPeriod}
                @change=${t=>this.formPeriod=t.target.value}>
                ${om.map(t=>l`<option value=${t.id} ?selected=${this.formPeriod===t.id}>${t.label}</option>`)}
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
        ${e.map(t=>{let s=tu(t,{posts:this.posts,profiles:this.profiles}),n=t.metric==="er"?`${s.current.toFixed(1)}%`:Q(s.current);return l`
            <lc-card padding="sm" gap="sm">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold flex-1">${Iy(t.metric)} · ${Q(t.target)} ${Dy(t.period)}</span>
                <span class="text-xs ${s.pct>=1?"text-success font-semibold":"text-muted"}">${n} / ${Q(t.target)}</span>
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
                <span class="text-xs text-muted">${Q(t.current)}${t.next?` / next ${Q(t.next)}`:" \xB7 complete"}</span>
              </div>
              <div class="flex items-center gap-1">
                ${t.rungs.map(s=>l`
                  <div class="flex-1 flex flex-col items-center gap-1" title=${`${t.label} ${s.value.toLocaleString()}`}>
                    <div class="w-full h-1.5 rounded-full" style="background: ${s.achieved?"var(--color-primary)":"var(--color-surface-light)"};"></div>
                    <span class="text-[9px] ${s.achieved?"text-primary font-semibold":"text-muted"}">${Q(s.value)}</span>
                  </div>
                `)}
              </div>
            </lc-card>
          `)}
        </div>
      </section>
    `:""},_renderAchievements(){let e=this.growthState,t=this.achievements.unlocked||{};if(!e?.ladders)return"";let s=e.ladders.flatMap(n=>n.rungs.map(r=>({...r,label:`${n.label} \xB7 ${Q(r.value)}`,icon:n.icon})));return l`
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
    `}});var Ey=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],Ct=(e,t="en",s=Date.now())=>{let n=Date.parse(e||"");if(Number.isNaN(n))return"";let r=n-s;try{let i=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[o,a]of Ey)if(Math.abs(r)>=a)return i.format(Math.round(r/a),o);return i.format(0,"second")}catch{return""}};var Ko=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],Cy=e=>{if(!e)return"";let t=Date.now()-new Date(e).getTime();if(!Number.isFinite(t))return"";let s=Math.floor(t/864e5);return s<1?`${Math.max(1,Math.floor(t/36e5))}h ago`:`${s}d ago`},My=e=>_.platforms().find(t=>t.id===e)?.icon||"globe",lm=e=>Object.values(e.publications||{}).some(t=>t.mediaId),cm=(e,t)=>`${e} ${t}${e===1?"":"s"}`,dm=k({tag:"insights-journal-view",props:{uri:"",posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),drafts:d.object({defaultValue:{}}),followerDrafts:d.object({defaultValue:{}}),savingAll:!1,canFetchStats:!1,fetchingId:"",statsError:"",insightsPulledAt:d.string({defaultValue:"",sync:"social"}),pulling:!1},connected(){_.importerAvailable("yt-dlp").then(e=>{this.canFetchStats=e}).catch(()=>{})},_openPost(e){O(`social://post/${e.id}`)},_logRows(){return this.posts.filter(t=>t.status==="posted"&&t.postedAt).sort((t,s)=>{let n=je(t)?0:1,r=je(s)?0:1;return n!==r?n-r:(s.postedAt||"")<(t.postedAt||"")?-1:1})},_setDraft(e,t,s){let n=this.drafts;this.drafts={...n,[e]:{...n[e]||{},[t]:s}}},_draftHasEdits(e){let t=this.drafts[e];return t&&Object.values(t).some(s=>s!==""&&s!=null)},async _logRow(e){let t=this.drafts[e.id]||{},s=B(e)||{},n={at:new Date().toISOString()};for(let[i]of Ko)n[i]=t[i]!==void 0&&t[i]!==""?Number(t[i])||0:Number(s[i])||0;await _.savePost({...e,metrics:[...e.metrics||[],n]});let r={...this.drafts};delete r[e.id],this.drafts=r},async _logAll(){if(!this.savingAll){this.savingAll=!0;try{let e=this._logRows().filter(t=>this._draftHasEdits(t.id));for(let t of e)await this._logRow(t);e.length&&z.notify({title:"Metrics logged",body:`${e.length} post${e.length===1?"":"s"} updated`,kind:"info"})}finally{this.savingAll=!1}}},async _logFollowers(e){let t=this.followerDrafts[e.id];t===void 0||t===""||(await _.logFollowerCount(e.id,Number(t)),this.followerDrafts={...this.followerDrafts,[e.id]:""},te.refresh())},_postUrl(e){return Object.values(e.postedUrls||{}).find(Boolean)||""},async _fetchRow(e){let t=this._postUrl(e);if(!t)return!1;this.fetchingId=e.id;try{let s=await _.fetchPostStats(t),n=this.drafts,r={...n[e.id]||{}},i=!1;for(let o of["views","likes","comments"])s?.[o]!=null&&(r[o]=String(s[o]),i=!0);return this.drafts={...n,[e.id]:r},i}catch(s){return this.statsError=s?.message||String(s),!1}finally{this.fetchingId=""}},async _pullInstagram(){if(!this.pulling){this.pulling=!0;try{let{posts:e,profiles:t}=await _.pullInsights();await te.refresh(),z.notify({title:"Insights pulled",body:`${cm(t,"account")} and ${cm(e,"post")} updated from Instagram.`,kind:"info"})}catch(e){z.notify({title:"Pulling insights failed",body:e instanceof Error?e.message:String(e),kind:"error"})}finally{this.pulling=!1}}},async _fetchAllDue(){this.statsError="";let e=this._logRows().filter(t=>je(t)&&this._postUrl(t)&&!lm(t));for(let t of e)await this._fetchRow(t)},_renderProfilesSection(){let e=this.profiles;return e.length?l`
      <lc-card padding="sm" gap="sm">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">Follower counts</div>
        <div class="flex flex-col gap-1.5">
          ${e.map(t=>{let s=bo(t),n=t.followerSnapshots||[];return l`
              <div class="flex items-center gap-2">
                <lc-icon name=${My(t.platform)} size="13" class="text-primary flex-shrink-0"></lc-icon>
                <span class="text-xs truncate flex-1">${t.displayName||t.handle}</span>
                ${n.length>1?l`<lc-sparkline .data=${n.map(r=>Number(r.count)||0)} width="60" height="16"></lc-sparkline>`:""}
                <span class="text-xs text-muted w-16 text-right">${s?Q(s):"-"}</span>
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
              ${this.insightsPulledAt?l`<span class="text-[11px] text-muted">Last pulled ${Ct(this.insightsPulledAt)}</span>`:""}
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
                    ${Ko.map(([,s])=>l`<th class="font-medium text-right pr-1">${s}</th>`)}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${e.map(s=>{let n=je(s),r=B(s)||{},i=this.drafts[s.id]||{},o=s.metrics||[];return l`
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
                        <td class="pr-2 text-muted whitespace-nowrap">${Cy(s.postedAt)}</td>
                        <td class="pr-2">
                          ${o.length>1?l`<lc-sparkline .data=${o.map(a=>Number(a.views)||0)} width="60" height="18"></lc-sparkline>`:l`<span class="text-[10px] text-muted">${o.length?Q(r.views):"-"}</span>`}
                        </td>
                        ${Ko.map(([a])=>l`
                          <td class="text-right pr-1">
                            <input type="number" min="0"
                              class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[64px] text-right"
                              placeholder=${String(r[a]??0)}
                              .value=${i[a]??""}
                              @input=${c=>this._setDraft(s.id,a,c.target.value)} />
                          </td>
                        `)}
                        <td class="pl-1 whitespace-nowrap">
                          ${lm(s)?l`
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
    `}});var Yo=5,Oy=/\.(png|jpe?g|webp|gif|avif)$/i,Py={video:"Reel",carousel:"Carousel",image:"Image"},qt=e=>Math.round(e).toLocaleString("en-US"),Go=e=>e.coverUri||e.assets.find(t=>Oy.test(t))||"",Ry=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";let s=t.toLocaleDateString("en-GB",{day:"numeric",month:"short"}),n=t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return`${s} ${n}`},Ly=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),um=k({tag:"insights-results-view",style:!0,props:{uri:"",scope:d.string({defaultValue:"all",sync:"social"}),posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),accountDays:d.object({defaultValue:{},sync:"insights"}),period:d.string({defaultValue:"30",sync:"insights"}),_all:!1,_thumbs:d.object({defaultValue:{}})},connected(){return this._loadThumbs()},updated({changedProps:e}){if(e.has("posts"))return this._loadThumbs()},async _loadThumbs(){let e=this.posts.filter(n=>!(n.id in this._thumbs)&&(Go(n)||n.remoteMedia?.thumbnailUrl));if(!e.length)return;let t=await xt(e.map(Go).filter(Boolean)),s={...this._thumbs};for(let n of e)s[n.id]=t[Go(n)]||n.remoteMedia?.thumbnailUrl||"";this._thumbs=s},_renderStats(e){let t=e.days,s=r=>r?`vs previous ${t} days`:`last ${t} days`,n=(r,i,o,a,c,u="")=>l`
      <lc-card class="rv-stat" padding="md" gap="sm" data-stat=${r}>
        <lc-stat title=${i} value=${o} delta=${a?.delta??""} trend=${a?.trend??"flat"} desc=${s(a)}></lc-stat>
        <lc-sparkline class="rv-spark" .data=${c} width="220" height="36" show-area></lc-sparkline>
        ${u}
      </lc-card>
    `;return l`
      <lc-grid class="rv-stats" min-column-width="200px" gap="md">
        ${n("followers","Followers",e.followers.known?qt(e.followers.value):"0",e.followers.known?e.followers.change:null,e.followers.series,e.followers.known?"":l`<span class="rv-muted">No follower counts yet.</span>`)}
        ${n("reach","Reach",qt(e.reach.value),e.reach.change,e.reach.series,l`<span class="rv-muted">${Q(e.reach.views)} views</span>`)}
        ${n("engagement","Engagement",ft(e.engagement.value),e.engagement.change,e.engagement.series)}
        ${n("saves","Saves",qt(e.saves.value),e.saves.change,e.saves.series)}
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
                <span class="rv-work-value" ?data-up=${s.ratio>=1}>${Ao(s.ratio)}</span>
              </div>
            `):l`<lc-empty-state size="sm" icon="sparkles" description="Posts with numbers show what works here."></lc-empty-state>`}
      </lc-card>
    `},_renderPosts(e){let t=this.scope==="all"&&this.profiles.length>1,s=this._all?e:e.slice(0,Yo),n=new Map(s.map(a=>[a.post.id,a.post])),r=a=>{let c=this.profiles.find(u=>a.profileIds.includes(u.id));return t&&c?l`<lc-badge soft dot size="xs">@${Ly(c)}</lc-badge>`:""},i=[{name:"Post",render:(a,c)=>{let u=n.get(String(c.id));if(!u)return"";let p=this._thumbs[u.id];return l`
            <span class="rv-post">
              <span class="rv-thumb">${p?l`<img src=${p} alt="" />`:l`<lc-icon name="image" size="14"></lc-icon>`}</span>
              <span class="rv-post-text">
                <span class="rv-post-title">${u.title||"Untitled"}</span>
                <span class="rv-post-meta">${r(u)} ${Py[Fs(u)]||"Post"}, ${Ry(u.postedAt)}</span>
              </span>
            </span>
          `}},{name:"Reach",align:"right"},{name:"Views",align:"right"},{name:"Likes",align:"right"},{name:"Saves",align:"right"},{name:"vs avg",align:"right",render:(a,c)=>l`<span class="rv-ratio" ?data-up=${!!c.up}>${a}</span>`}],o=s.map(a=>({id:a.post.id,Reach:qt(a.reach),Views:qt(a.views),Likes:qt(a.likes),Saves:qt(a.saves),"vs avg":Ao(a.vsAvg),up:a.vsAvg>=1}));return l`
      <lc-card class="rv-posts" icon="send" heading="Posts" padding="none">
        ${e.length>Yo?l`<lc-button slot="actions" size="xs" ghost data-all @click=${()=>{this._all=!this._all}}>
              ${this._all?`Top ${Yo}`:`All ${e.length} posts`}
            </lc-button>`:""}
        ${e.length?l`<lc-table .columns=${i} .rows=${o}
              .selectRow=${a=>O(`social://post/${String(a.id)}`)}></lc-table>`:l`<lc-empty-state size="sm" icon="send" description="No measured posts in this period."></lc-empty-state>`}
      </lc-card>
    `},render(){let e=te.results();return l`
      <div class="rv-inner">
        ${this._renderStats(e.stats)}
        <div class="rv-row">
          ${this._renderFollowers(e.months)}
          ${this._renderWorks(e.works)}
        </div>
        ${this._renderPosts(e.posts)}
      </div>
    `}});var Ny={worked:"",didNot:"",change:""},pm={now:{label:"Now",variant:"info"},done:{label:"Done",variant:"success"},skipped:{label:"Skipped",variant:"default"}},jy={worked:"The posts, times and hooks that pulled their weight, and why.",didNot:"What missed, and what it cost.",change:"One thing to do differently next week."},zy=e=>e instanceof Error?e.message:String(e),mm=k({tag:"insights-reviews-view",style:!0,props:{uri:"",scope:d.string({defaultValue:"all",sync:"social"}),posts:d.array({defaultValue:[],sync:"insights"}),profiles:d.array({defaultValue:[],sync:"insights"}),accountDays:d.object({defaultValue:{},sync:"insights"}),reviews:d.array({defaultValue:[],sync:"insights"}),selectedWeek:d.string({defaultValue:"",sync:"insights"}),_drafts:d.object({defaultValue:null}),_busy:""},willUpdate({changedProps:e}){e.has("selectedWeek")&&(this._drafts=null)},_selected(){return this.selectedWeek||te.currentWeek()},_values(e){return this._drafts??e?.sections??Ny},_edit(e,t,s){this._drafts={...this._values(e),[t]:s}},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return z.message(zy(s),{kind:"error"}),null}finally{this._busy=""}},async _save(e,t){let s=this._values(t);await this._run("save",()=>te.saveReview(e,s))&&(this._drafts=null,z.message("Review saved.",{kind:"info"}))},_promote(e){let t=e.hookPost;return t?this._run("promote",()=>U.saveHookToLibrary(t,{views:Q(e.bestReach)})):null},_renderWeeks(e,t){return l`
      <lc-card class="rvw-weeks" icon="calendar" heading="Weeks" padding="none">
        ${e.map(s=>l`
          <lc-list-row flat class="rvw-week" data-week=${s.start} ?selected=${s.start===t}
            label=${s.state==="now"?`Week ${s.number}, ${fs(s.start)}`:`Week ${s.number}`}
            hint=${cu(s)}
            @click=${()=>te.selectWeek(s.start)}>
            <lc-badge slot="trailing" soft size="sm" variant=${pm[s.state].variant} data-state=${s.state}>${pm[s.state].label}</lc-badge>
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
        ${hs.map(({key:r,heading:i})=>l`
          <div class="rvw-field" data-section=${r}>
            <span class="rvw-label">${i}</span>
            <lc-textarea rows="3" fullWidth resize="vertical" placeholder=${jy[r]} .value=${s[r]}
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
    `},render(){let e=this._selected(),t=lu(this.reviews,te.currentWeek()),s=this.reviews.find(n=>n.week===e)??null;return l`
      <div class="rvw-inner">
        ${this._renderWeeks(t,e)}
        ${this._renderCard(te.weekSummary(e),s)}
      </div>
    `}});var Fy=/^[a-z][a-z\d+.-]*:/i,Vy=(e,t)=>{let s=new Date(e);if(Number.isNaN(s.getTime()))return"";try{return s.toLocaleString(t,{dateStyle:"medium",timeStyle:"short"})}catch{return s.toISOString()}},hm=k({tag:"lc-comment",style:!0,props:{author:"",avatar:"",at:"",body:"",concealed:!1,href:"",actions:d.function({defaultValue:null})},render(){let e=typeof document>"u"?"en":document.documentElement.lang||"en",t=Ct(this.at,e);return l`
      <lc-avatar class="comment-avatar" part="lc-comment-avatar" size="sm" src=${this.avatar} name=${this.author}></lc-avatar>
      <div class="comment-main" part="lc-comment-main">
        <div class="comment-header" part="lc-comment-header">
          ${this.href?l`<lc-link
                class="comment-author"
                part="lc-comment-author"
                href=${this.href}
                label=${this.author}
                ?external=${Fy.test(this.href)}
              ></lc-link>`:l`<span class="comment-author" part="lc-comment-author">${this.author}</span>`}
          ${t?l`<time class="comment-time" part="lc-comment-time" datetime=${this.at} title=${Vy(this.at,e)}>${t}</time>`:""}
          ${this.concealed?l`<lc-badge class="comment-hidden" part="lc-comment-hidden" size="xs">${L("lc-comment","hidden")}</lc-badge>`:""}
        </div>
        ${this.body?l`<p class="comment-body" part="lc-comment-body">${this.body}</p>`:""}
        ${this.actions?l`<div class="comment-actions" part="lc-comment-actions">${this.actions()}</div>`:""}
      </div>
    `}});var Me="lc-pagination",fm=k({tag:"lc-pagination",props:{current:1,total:1,siblings:1,showFirst:!0,showLast:!0,showPrevNext:!0,size:d.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:d.string({defaultValue:"default",enum:["default","simple","loadmore","pager"]}),previousLink:d.object({attribute:!1,defaultValue:null}),nextLink:d.object({attribute:!1,defaultValue:null}),loadmoreText:"",hasMore:!0,hrefFor:d.function()},style:!0,goToPage(e){e<1||e>this.total||e===this.current||(this.current=e,this.$emit("change",{page:this.current}))},next(){this.goToPage(this.current+1)},prev(){this.goToPage(this.current-1)},_loadMore(){this.$emit("loadmore")},_getPageNumbers(){let e=[],t=Math.max(1,this.current-this.siblings),s=Math.min(this.total,this.current+this.siblings);this.showFirst&&t>1&&(e.push(1),t>2&&e.push("..."));for(let n=t;n<=s;n++)e.push(n);return this.showLast&&s<this.total&&(s<this.total-1&&e.push("..."),e.push(this.total)),e},_ctrl(e,{cls:t="",label:s,content:n,disabled:r=!1}){let i=e===this.current,o=`pagination-button ${t} ${i?"active":""} ${r?"disabled":""}`.replace(/\s+/g," ").trim();return this.hrefFor?r?l`<span class=${o} aria-label=${s} aria-disabled="true">${n}</span>`:l`<lc-link class=${o} href=${this.hrefFor(e)} aria-label=${s} aria-current=${i?"page":D}>${n}</lc-link>`:l`<button type="button" class=${o} ?disabled=${r} @click=${()=>this.goToPage(e)} aria-label=${s} aria-current=${i?"page":"false"}>${n}</button>`},renderDefault(){let e=this._getPageNumbers(),t=this.current>1,s=this.current<this.total;return l`
      <nav class="pagination" role="navigation" aria-label=${L(Me,"nav")}>
        <ul class="pagination-list">
          ${this.showPrevNext?l`<li>${this._ctrl(this.current-1,{cls:"prev",label:L(Me,"prevPage"),disabled:!t,content:l`<lc-icon name="chevron-left" size="14"></lc-icon>`})}</li>`:D}

          ${e.map(n=>n==="..."?l`<li><span class="pagination-ellipsis">&hellip;</span></li>`:l`<li>${this._ctrl(n,{label:L(Me,"page",{page:n}),content:n})}</li>`)}

          ${this.showPrevNext?l`<li>${this._ctrl(this.current+1,{cls:"next",label:L(Me,"nextPage"),disabled:!s,content:l`<lc-icon name="chevron-right" size="14"></lc-icon>`})}</li>`:D}
        </ul>
      </nav>
    `},renderSimple(){let e=this.current>1,t=this.current<this.total;return l`
      <nav class="pagination" role="navigation" aria-label=${L(Me,"nav")}>
        <div class="pagination-simple">
          ${this._ctrl(this.current-1,{cls:"prev",label:L(Me,"prevPage"),disabled:!e,content:l`<lc-icon name="chevron-left" size="14"></lc-icon><span>${L(Me,"prev")}</span>`})}
          <span class="pagination-info">${L(Me,"pageOf",{current:this.current,total:this.total})}</span>
          ${this._ctrl(this.current+1,{cls:"next",label:L(Me,"nextPage"),disabled:!t,content:l`<span>${L(Me,"next")}</span><lc-icon name="chevron-right" size="14"></lc-icon>`})}
        </div>
      </nav>
    `},renderLoadmore(){return l`
      <div class="pagination-loadmore">
        <button type="button"
          class="pagination-button loadmore"
          ?disabled=${!this.hasMore}
          @click=${this._loadMore}
        >
          ${this.loadmoreText||L(Me,"loadMore")}
        </button>
      </div>
    `},_pagerLink(e,t){let s=t==="previous"?"chevron-left":"chevron-right",n=L(Me,t==="previous"?"prevPage":"nextPage");return e?l`
      <lc-link class="pagination-pager-link ${t}" href=${e.href} aria-label=${`${n}: ${e.label}`}>
        ${t==="previous"?l`<lc-icon name=${s} size="16"></lc-icon>`:D}
        <span class="pagination-pager-text">
          <span class="pagination-pager-hint">${e.hint||n}</span>
          <span class="pagination-pager-label">${e.label}</span>
        </span>
        ${t==="next"?l`<lc-icon name=${s} size="16"></lc-icon>`:D}
      </lc-link>
    `:l`<span class="pagination-pager-link ${t}" aria-disabled="true"></span>`},renderPager(){return l`
      <nav class="pagination pagination-pager" role="navigation" aria-label=${L(Me,"nav")}>
        ${this._pagerLink(this.previousLink,"previous")}
        ${this._pagerLink(this.nextLink,"next")}
      </nav>
    `},render(){return this.variant==="pager"?this.renderPager():this.variant==="simple"?this.renderSimple():this.variant==="loadmore"?this.renderLoadmore():this.renderDefault()}});var rn="MODEL:GET",on="MODEL:QUERY",Er="MODEL:COUNT",Cr="MODEL:EXISTS",Mr="MODEL:FACETS",Or="MODEL:ADD",Pr="MODEL:ADD_MANY",an="MODEL:EDIT",Rr="MODEL:REMOVE",Lr="MODEL:REMOVE_MANY";var Uy=[];var gm=e=>{let t=e.opts;for(let s of[...Uy])t=s({...e,opts:t})??t;return t};var By="abcdefghijklmnopqrstuvwxyz0123456789",bm=()=>{let e="";for(let t=0;t<15;t++)e+=By[Math.floor(Math.random()*36)];return e},ym=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},vm=ym,wm=bm,Qo=(e={})=>{vm=e.request??ym,wm=e.makeId??bm},Jo=()=>vm,Zo=()=>wm();var De=e=>{let t={};for(let[s,n]of e)t[s]=n;return t},Nr=(e,t)=>{let s=new Map;return yn(e,(n,r)=>{r.relationship&&s.set(n,r)}),s.size===0?t:De(Object.entries(t).flatMap(([n,r])=>{let i=s.get(n);return i===void 0?[[n,r]]:i.belongs?r===void 0?[[n,r]]:[[n,i.relationship==="belongs_many"&&Array.isArray(r)?r.map(wt):wt(r)]]:[]}))},qy=(e,t)=>{let s=[];return yn(e,(n,r)=>{if(t[n]!==void 0||r.defaultValue===void 0||r.relationship&&!r.belongs)return;let i=r.defaultValue;s.push([n,typeof i=="function"?i():i&&typeof i=="object"?structuredClone(i):i])}),s.length===0?t:De([...Object.entries(t),...s])},xm=(e,t)=>{let s=new Set;return yn(e,(n,r)=>{r.immutable&&n!=="id"&&s.add(n)}),s.size===0?t:De(Object.entries(t).filter(([n])=>!s.has(n)))},Wy=e=>(e?bn(e,"id"):void 0)?.$type==="number",$m=(e,t,s=null)=>t.id!==void 0&&t.id!==null?t:s!==null?De([...Object.entries(t),["id",s()]]):Wy(e)?t:De([...Object.entries(t),["id",Zo()]]),km=(e,t,s)=>{let n=t in e?e[t]:void 0,r=qy(n,Nr(n,s)),{valid:i,errors:o}=wn(e,t,r,{operation:"add"});if(!i)throw new vn(t,o);return r},_m=(e,t,s,n,r)=>{let i=t in e?e[t]:void 0,o=Nr(i,De([...Object.entries(s),...Object.entries(n),["id",r]])),{valid:a,errors:c}=wn(e,t,o,{operation:"edit"});if(!a)throw new vn(t,c);return o};var Sm=null;var Hy=e=>typeof e=="string"&&e.startsWith("data:"),Ky=e=>{let[t="",s=""]=e.split(","),n=t.match(/:(.*?);/)?.[1]||"application/octet-stream",r=atob(s),i=new Uint8Array(r.length);for(let o=0;o<r.length;o++)i[o]=r.charCodeAt(o);return new Blob([i],{type:n})},Am=async(e,t,s)=>{let n=Hy(t)?Ky(t):t;return n instanceof Blob?(await e.upload(n,s)).url:t},Yy=(e,t,s)=>new Promise((n,r)=>{let i=[...t],o=t.length;o===0&&n(i),t.forEach((a,c)=>{Am(e,a,s).then(u=>{i[c]=u,o-=1,o===0&&n(i)},r)})}),Xo=async(e,t,s)=>{if(!Sm||!e)return s;let n=Sm,r=[];for(let i of Object.keys(e)){if(i.startsWith("$"))continue;let o=bn(e,i).fieldType,a=s[i];o==="file"?r.push([i,await Am(n,a,{field:i,model:t})]):o==="files"&&Array.isArray(a)&&r.push([i,await Yy(n,a,{field:i,model:t})])}return De([...Object.entries(s),...r])};var jr=new Map,Tm=!1,Gy=e=>{let t=jr.get(e.model);if(t){for(let{match:s,cb:n}of[...t])if(e.action==="remove"||e.action==="sync"||s(e.row))try{n(e)}catch(r){Os.emit({type:"change_callback_failed",model:e.model,error:r})}}},Qy=()=>{Tm||(Tm=!0,Ms.on(Gy))},zr=(e,t,s)=>{Qy();let n={match:Qa(t),cb:s},r=jr.get(e);return r||jr.set(e,r=new Set),r.add(n),()=>{r.delete(n),r.size===0&&jr.delete(e)}};var Im=Symbol.for("lightstart.model.api"),ea=e=>(typeof e=="object"||typeof e=="function")&&e!==null&&Reflect.get(e,Im)===!0,Jy=e=>typeof e=="string"||typeof e=="number",ln=(e,t)=>t?{...e,opts:t}:e,Dm=(e,t)=>{let s=(i,o)=>Jo()(i,e,o),n=i=>gm({model:e,schema:t(),opts:i});return{[Im]:!0,name:e,get schema(){return t()},get(i,o){return Jy(i)?s(rn,{id:i,opts:n(o??{})}):s(rn,{opts:n(i??{})})},async getAll(i){let a=i?Object.fromEntries(Object.entries(i)):{};return a.total=!1,(await s(on,{opts:n(a)})).rows},query(i){return s(on,{opts:n(i??{})})},count(i){return s(Er,{opts:n(i??{})})},exists(i){return s(Cr,{where:i??{}})},facets(i,o){return s(Mr,{fields:i,opts:o??{}})},add:(i,o)=>s(Or,ln({row:i},o)),addMany:(i,o)=>s(Pr,ln({rows:i},o)),edit(i,o,a){let c=p=>s(an,ln({id:p,patch:o??{}},a));if(typeof i=="string"||typeof i=="number")return c(i);let u=i;return s(an,ln({id:u.id,patch:{...u}},o))},remove:(i,o)=>s(Rr,ln({id:i},o)),removeAll:(i={})=>s(Lr,{where:i})}};var Zy=(e,t)=>{let s=e.schema?.[t]?.targetModel;return Array.isArray(s)?s:typeof s=="string"&&s!=="*"?[s]:[]},Xy=e=>{let t={};for(let[s,n]of Object.entries(e))t[s]=n;return t},ev=(e,t,{name:s,eager:n,ready:r})=>{let i=0,o=!1,a=!1,c=!1,u=()=>{if(!o){a=!0;return}c||(c=!0,queueMicrotask(()=>{c=!1,p.refresh().catch(()=>{})}))},p=fe(async()=>{a=!1;let b=await e.query(t);return i=b.total,o=!0,a&&queueMicrotask(u),b.rows},{name:`query:${s}`,eager:n,ready:r});p.own(zr(e.name,void 0,u));for(let b of t.includes??[])for(let f of Zy(e,b))p.own(zr(f,void 0,u));return{name:p.name,value:p.value,pending:p.pending,error:p.error,ensure:()=>p.ensure(),refresh:()=>p.refresh(),invalidate:()=>p.invalidate(),mutate:b=>p.mutate(b),peek:()=>p.peek(),subscribe:b=>p.subscribe(b),own:b=>p.own(b),dispose:()=>p.dispose(),get total(){return i}}},Em=(e,t={})=>{let{name:s=e.name,eager:n=!0,ready:r,...i}=t;return ev(e,Xy(i),{name:s,eager:n,ready:r})};var Fr="lc-data-table",Cm=k({tag:"lc-data-table",style:!0,props:{columns:d.array({defaultValue:[]}),rows:d.array({defaultValue:[]}),query:d.object({attribute:!1,defaultValue:null}),pageSize:25,pageSizes:d.array({defaultValue:[25,50,100]}),page:1,sortBy:"",sortDir:d.string({defaultValue:"asc",enum:["asc","desc"]}),sortable:!0,selectRow:d.function(),isSelected:d.function(),emptyMessage:"",compact:!1,_queryKey:d.string({reactive:!1,defaultValue:""}),_resource:d.object({reactive:!1,defaultValue:null}),_queryOffs:d.array({reactive:!1,defaultValue:[]})},events:{"page-change":d.object({page:d.number(),pageSize:d.number()}),sort:d.object({sortBy:d.string(),sortDir:d.string()})},connected(){this._syncQuery(),this.$own(()=>this._disposeQuery())},willUpdate({changedProps:e}){let t=e.get("rows"),s=e.has("rows")&&t!==void 0&&t.length!==this.rows.length,n=["sortBy","sortDir","pageSize"].some(i=>e.has(i)&&e.get(i)!==void 0),r=e.has("query")&&e.get("query")!==void 0&&JSON.stringify(e.get("query"))!==JSON.stringify(this.query);(s||n||r)&&(this.page=1),this._syncQuery()},_syncQuery(){let e=this.query;if(!e?.model){this._resource!==null&&(this._disposeQuery(),this._queryKey="");return}let t=typeof e.model=="string"?Dm(e.model,()=>{}):e.model;if(!ea(t))return;let s=JSON.stringify([t.name,e.where??null,e.includes??null,this.page,this.pageSize,this.sortBy,this.sortDir]);if(s===this._queryKey&&this._resource!==null)return;this._queryKey=s,this._disposeQuery();let n=Em(t,{where:e.where,includes:e.includes,order:this.sortBy?this.sortDir==="desc"?`-${this.sortBy}`:this.sortBy:void 0,limit:this.pageSize,offset:(this.page-1)*this.pageSize}),r=()=>this.$requestUpdate();this._resource=n,this._queryOffs=[n.value.subscribe(r),n.pending.subscribe(r),n.error.subscribe(r)],n.ensure().catch(()=>{})},_disposeQuery(){let e=this._queryOffs;this._queryOffs=[];for(let s of e)s();let t=this._resource;this._resource=null,t?.dispose()},_count(){if(this.query?.model){let e=this._resource;return e!==null?e.total:0}return this.rows.length},_queryRows(){let e=this._resource,t=e!==null?e.value.value:void 0;return Array.isArray(t)?t:[]},_emptyMessage(){let e=this._resource;return e===null?this.emptyMessage:e.error.value?L(Fr,"failed"):e.pending.value&&this._queryRows().length===0?L(Fr,"loading"):this.emptyMessage},_go(e){let t=Ir(e,this._count(),this.pageSize);t!==this.page&&(this.page=t,this.$emit("page-change",{page:t,pageSize:this.pageSize}))},_resize(e){!(e>0)||e===this.pageSize||(this.pageSize=e,this.$emit("page-change",{page:1,pageSize:e}))},_sort(e){e.stopPropagation(),this.sortBy=e.detail.sortBy,this.sortDir=e.detail.sortDir,this.$emit("sort",{sortBy:this.sortBy,sortDir:this.sortDir})},_renderFooter(){let e=this._count();if(!e)return"";let t=Ho(e,this.pageSize),s=Ir(this.page,e,this.pageSize),n=this.pageSizes.filter(r=>r>0);return l`
      <div class="lc-data-table-footer" data-range>
        <span class="lc-data-table-range">${L(Fr,"range",Bp(s,this.pageSize,e))}</span>
        ${n.length>1&&e>Math.min(...n)?l`
          <label class="lc-data-table-size">
            <span>${L(Fr,"perPage")}</span>
            <lc-select size="sm" data-page-size .value=${String(this.pageSize)} .options=${n.map(r=>({value:String(r),label:String(r)}))}
              @change=${r=>this._resize(Number(r.detail.value))}></lc-select>
          </label>
        `:""}
        ${t>1?l`<lc-pagination size="sm" .current=${s} .total=${t} @change=${r=>this._go(r.detail.page)}></lc-pagination>`:""}
      </div>
    `},render(){let e=r=>this._sort(r),t=!!this.query?.model,s=Ir(this.page,this._count(),this.pageSize),n=t?this._queryRows():Up(Vp(this.rows,this.columns,this.sortBy,this.sortDir),s,this.pageSize);return l`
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
    `}});var tv=400,sv=[{value:"",label:"Not decided"},{value:"reel",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],nv=[{value:"captured",label:"Captured"},{value:"scripted",label:"Scripted"},{value:"filming",label:"Filming"},{value:"studio",label:"In the studio"},{value:"done",label:"Done"}],Mm=k({tag:"planning-idea-editor",style:!0,props:{id:"",idea:d.object({attribute:!1,defaultValue:null}),niches:d.array({attribute:!1,defaultValue:[]}),missing:!1,busy:!1,_current:d.object({reactive:!1,defaultValue:null}),_dirty:d.boolean({reactive:!1,defaultValue:!1}),_timer:d.number({reactive:!1,defaultValue:0})},connected(){return this.$own(_.$state.subscribe("profiles",()=>this.$requestUpdate())),this.$own(()=>{this.flush()}),Promise.all([this._load(),U.getPositioning().then(e=>{this.niches=e?.niches??[]}).catch(()=>{})])},willUpdate({changedProps:e}){if(e.has("id")&&this.id!==this.idea?.id)return this._load()},async _load(){await this.flush();let e=this.id?await K.getIdea(this.id):null;this._current=e,this.idea=e,this.missing=!e},_fields(){let e=this.idea,t=[...new Set([...this.niches,e?.topic||""].filter(Boolean))],s=_.profiles;return[{name:"title",label:"Title",type:"text",required:!0},{name:"hook",label:"Hook",type:"text",placeholder:"The first line they hear"},{name:"topic",label:"Topic",type:"select",options:[{value:"",label:"No topic"},...t.map(n=>({value:n,label:n}))]},{name:"accountId",label:"Account",type:"select",options:[{value:"",label:"Any account"},...s.map(n=>({value:n.id,label:`@${String(n.handle||n.displayName||"").replace(/^@+/,"")}`}))]},{name:"format",label:"Format",type:"select",options:sv},{name:"stage",label:"Stage",type:"select",options:nv},{name:"shotList",label:"Shot list",type:"array",addLabel:"Add a shot",emptyLabel:"No shots listed yet.",itemFields:[{name:"text",label:"Shot",type:"text"},{name:"done",label:"Done",type:"checkbox"}]},{name:"body",label:"Script",type:"textarea",rows:10,placeholder:"What you say, beat by beat"}]},edit(e,t){this._current&&(this._current={...this._current,[e]:t},this._dirty=!0,clearTimeout(this._timer),this._timer=window.setTimeout(()=>this.flush(),tv))},async flush(){clearTimeout(this._timer);let e=this._current;return!e||!this._dirty?e:(this._dirty=!1,K.saveIdea(e))},async _run(e){let t=this.idea;if(!t||this.busy)return null;this.busy=!0;try{await this.flush();let s=await e(t.id);return this._current=s,this.idea=s,s}finally{this.busy=!1}},_script(){return this._run(e=>K.scriptIdea(e))},async _startProject(){let e=await this._run(t=>K.startProject(t));e?.projectSlug&&await O(`studio://project/${e.projectSlug}`)},async _delete(){let e=this._current;e&&await z.confirm(`Delete "${e.title}"?`,{confirmLabel:"Delete"})&&(clearTimeout(this._timer),this._dirty=!1,await K.deleteIdea(e.id),this._current=null,this.idea=null,await O("planning://ideas"))},render(){let e=this.idea;return e?l`
      <div class="idea-editor-page">
        <div class="idea-editor-actions">
          <lc-button size="sm" ghost icon="arrow-left" @click=${()=>O("planning://ideas")}>Ideas</lc-button>
          <span class="idea-editor-spacer"></span>
          <lc-button size="sm" icon="file-text" data-script ?disabled=${this.busy} @click=${()=>this._script()}>Script it</lc-button>
          ${e.projectSlug?l`<lc-button size="sm" primary icon="clapperboard" @click=${()=>O(`studio://project/${e.projectSlug}`)}>Open in Projects</lc-button>`:l`<lc-button size="sm" primary icon="clapperboard" data-start ?disabled=${this.busy} @click=${()=>this._startProject()}>Start a project</lc-button>`}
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
            <lc-button size="sm" @click=${()=>O("planning://ideas")}>Back to ideas</lc-button>
          </lc-empty-state>`:""}
        </div>
      `}});var Om=[{name:"captured",label:"Captured",icon:"lightbulb"},{name:"scripted",label:"Scripted",icon:"file-text"},{name:"filming",label:"Filming",icon:"video"},{name:"studio",label:"In the studio",icon:"clapperboard"}],rv=Om.map(e=>e.name),iv={reel:"Reel",carousel:"Carousel",image:"Image",story:"Story"},ov=(e,t)=>{let s=e.postId?_.posts.find(n=>n.id===e.postId):null;return s?.scheduledAt&&vi(s.scheduledAt,U.audienceTz())===t?{label:"Today",variant:"warning"}:e.seriesId?{label:"Series",variant:"info"}:e.projectSlug?{label:"Editing",variant:"primary"}:e.stage==="scripted"?{label:"Ready",variant:"success"}:e.score!=null?{label:`Hook ${Math.round(e.score)}/10`,variant:"success"}:null},av=e=>e.projectSlug?{label:"Open in Projects",uri:`studio://project/${e.projectSlug}`}:e.stage==="captured"?{label:"Script it",uri:`planning://idea/${e.id}`}:{label:"Continue",uri:`planning://idea/${e.id}`},lv=e=>{let t=e.shotList.length?`shot list ${e.shotList.filter(s=>s.done).length} of ${e.shotList.length}`:"";return[iv[e.format]||"",t,e.topic].filter(Boolean).join(", ")},Pm=k({tag:"planning-ideas-view",style:!0,props:{id:"",ideas:d.array({defaultValue:[],sync:"planning"}),ideasMode:d.string({defaultValue:"board",sync:"planning"}),topic:"",draft:"",niches:d.array({attribute:!1,defaultValue:[]}),covers:d.object({attribute:!1,defaultValue:{}}),best:d.object({attribute:!1,defaultValue:null}),busy:!1,_covering:d.object({reactive:!1,defaultValue:null})},connected(){this._covering=new Set;let e=()=>this.$requestUpdate();return this.$own([_.$state.subscribe("scope",e),_.$state.subscribe("profiles",e)]),this.$own(cl(ll,()=>this._loadNiches())),this._loadCovers(),Promise.all([this._loadNiches(),this._loadBest()])},updated({changedProps:e}){if(e.has("ideas"))return this._loadCovers()},focusCapture(){requestAnimationFrame(()=>this.querySelector("[data-capture] input")?.focus())},async _loadNiches(){let e=await U.getPositioning().catch(()=>null);this.niches=e?.niches??[]},async _loadBest(){this.best=await K.bestHook().catch(()=>null)},async _loadCovers(){let e=this.ideas.filter(t=>t.projectSlug&&!this._covering.has(t.projectSlug));for(let t of e){this._covering.add(t.projectSlug);let s=await U.projectCover({slug:t.projectSlug,name:t.title}).catch(()=>null);s&&(this.covers={...this.covers,[t.projectSlug]:s})}},_scope(){return _.scope},_visible(){let e=this._scope(),t=this.topic.toLowerCase();return this.ideas.filter(s=>s.stage!=="done"&&(e==="all"||!s.accountId||s.accountId===e)&&(!t||s.topic.toLowerCase()===t))},async capture(){let e=this.draft.trim();if(!e||this.busy)return null;let t=this._scope();this.busy=!0;try{let s=await K.saveIdea(K.newIdea({title:e,topic:this.topic,source:"manual",accountId:t==="all"?"":t}));return this.draft="",s}finally{this.busy=!1}},async _useHook(){let e=this.best;if(!e)return;let t=this._scope(),s=await K.saveIdea(K.newIdea({title:e.hook,hook:e.hook,topic:this.topic,source:"hook",accountId:t==="all"?"":t}));await O(`planning://idea/${s.id}`)},async _move(e,t){let s=this.ideas.find(n=>n.id===e);!s||s.stage===t||!rv.includes(t)||await K.moveIdea(e,t)},_pickTopic(e){this.topic=this.topic===e?"":e},_renderAccount(e){let t=e?_.profiles.find(s=>s.id===e):null;return t?l`<span class="ideas-account"><span class="ideas-dot" style="background:${Ot(t.id)}"></span>@${String(t.handle||t.displayName||"").replace(/^@+/,"")}</span>`:""},_renderCard(e,t){let s=ov(e,t),n=av(e),r=e.projectSlug?this.covers[e.projectSlug]:"",i=lv(e),o=l`
      ${r?"":s?l`<lc-badge soft size="sm" variant=${s.variant} data-tag>${s.label}</lc-badge>`:""}
      <span class="ideas-card-title">${e.title}</span>
      ${this._renderAccount(e.accountId)||i?l`<span class="ideas-card-meta">${this._renderAccount(e.accountId)}<span>${i}</span></span>`:""}
      <lc-button size="xs" ghost class="ideas-card-action" data-action
        @click=${a=>{a.stopPropagation(),O(n.uri)}}>${n.label}</lc-button>
    `;return r?l`
        <lc-media-card class="ideas-card" aspect="16/9" src=${r} data-idea=${e.id} @click=${()=>O(`planning://idea/${e.id}`)}>
          ${s?l`<lc-badge slot="top" soft size="sm" variant=${s.variant} data-tag>${s.label}</lc-badge>`:""}
          <div class="ideas-card-body">${o}</div>
        </lc-media-card>
      `:l`
        <lc-card class="ideas-card" hover padding="sm" data-idea=${e.id} @click=${()=>O(`planning://idea/${e.id}`)}>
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
    `},render(){if(this.ideasMode==="hooks")return l`<div class="ideas-page"><planning-hooks-view></planning-hooks-view></div>`;let e=vi(new Date().toISOString(),U.audienceTz())||"";return l`
      <div class="ideas-page">
        ${this._renderTopics()}
        ${this._renderCapture()}
        <lc-kanban class="ideas-board"
          .rows=${this._visible()}
          .columns=${Om}
          group-by-field="stage"
          .renderItem=${t=>this._renderCard(t,e)}
          .onMove=${(t,s)=>this._move(t,s)}></lc-kanban>
        ${this._renderHookNotice()}
      </div>
    `}});var Rm=k({tag:"planning-strategy-view",style:!0,props:{id:"",strategyDocs:d.array({defaultValue:[],sync:"planning"}),doc:d.object({attribute:!1,defaultValue:null})},connected(){return this._load()},willUpdate({changedProps:e}){if(e.has("id"))return this._load()},async _load(){let e=this.id||this.strategyDocs[0]?.slug||"";this.doc=e?await K.getStrategyDoc(e):null},_select(e){O(`planning://strategy/${e.slug.split("/").pop()}`)},render(){let e=this.strategyDocs;if(!e.length)return l`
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
    `}});var cv=[{value:"week",label:"Every week"},{value:"2-weeks",label:"Every other week"},{value:"month",label:"Every month"},{value:"after-event",label:"After each event"}],dv=[...Array.from({length:28},(e,t)=>({value:String(t+1),label:String(t+1)})),{value:"last",label:"Last day"}],uv=e=>({title:e.title,accountId:e.accountId||"",sourceId:e.sourceId,templateId:e.templateId||"",every:e.cadence.every,weekday:String(e.cadence.weekday),day:String(e.cadence.day),time:e.cadence.time,tz:e.cadence.tz,anchor:e.cadence.anchor,mode:e.mode,leadTimeHours:e.leadTimeHours,minItems:e.minItems,enabled:e.enabled}),pv=(e,t,s)=>{let n=String(t.templateId||"")||null,r={every:t.every||"week",weekday:Number(t.weekday),day:t.day==="last"?"last":Number(t.day)||1,time:String(t.time||"16:00"),tz:String(t.tz||e.cadence.tz),anchor:String(t.anchor||"")};return{...e,title:String(t.title||"").trim()||"Untitled series",accountId:String(t.accountId||"")||null,sourceId:String(t.sourceId||"list"),templateId:n,kind:s.find(i=>i.id===n)?.kind??(n===e.templateId?e.kind:null),cadence:r,mode:t.mode==="auto"?"auto":"review",leadTimeHours:Number(t.leadTimeHours)||0,minItems:Number(t.minItems)||0,enabled:t.enabled!==!1}},Lm=k({tag:"series-editor",style:!0,props:{id:"",profiles:d.array({defaultValue:[],sync:"social"}),scope:d.string({defaultValue:"all",sync:"social"}),_base:d.object({defaultValue:null}),_values:d.object({defaultValue:{}}),_templates:d.array({defaultValue:[]}),_saving:!1},connected(){this._load()},_editingId(){return decodeURIComponent(String(this.id||""))},async _load(){let e=this._editingId(),t=this.scope!=="all"?this.scope:this.profiles[0]?.id,s=e?await Y.getSeries(e):Y.newSeries({accountId:t||null});s&&(this._base=s,this._values=uv(s),this._templates=await U.templateEntries().catch(()=>[]))},_spec(){let e=this._values,t=Y.sources(),s=Y.source(String(e.sourceId||"list")),n=new Set(Y.sourceKinds(s)),r=this._templates.filter(a=>n.has(a.kind)),i=String(e.every||"week"),o=[{key:"title",label:"Title",type:"text",required:!0,placeholder:"Top 5 in Rio"},{key:"accountId",label:"Account",type:"select",options:this.profiles.map(a=>({value:a.id,label:`@${a.handle||a.displayName}`}))},{key:"sourceId",label:"Editions come from",type:"select",options:t.map(a=>({value:a.id,label:a.label}))},{key:"templateId",label:"Template",type:"select",required:!0,options:r.map(a=>({value:a.id,label:a.name}))},{key:"every",label:"Cadence",type:"select",options:cv}];return(i==="week"||i==="2-weeks")&&o.push({key:"weekday",label:"Day",type:"select",options:Yi.map((a,c)=>({value:String(c),label:a}))}),i==="month"&&o.push({key:"day",label:"Day of the month",type:"select",options:dv}),i==="2-weeks"&&o.push({key:"anchor",label:"Starting from",type:"date",help:"The first edition goes out on the chosen day on or after this date."}),i!=="after-event"&&o.push({key:"time",label:"Time",type:"time"}),o.push({key:"tz",label:"Timezone",type:"text",placeholder:"America/Sao_Paulo"},{key:"mode",label:"Mode",type:"select",options:[{value:"review",label:"Review first: each edition waits for your approval"},{value:"auto",label:"Auto-publish: each edition is scheduled as soon as it renders"}]},{key:"leadTimeHours",label:"Make each edition this many hours ahead",type:"number",min:1,step:1},{key:"minItems",label:"Fewest entries an edition goes out with",type:"number",min:1,step:1},{key:"enabled",label:"Make editions on their own",type:"boolean"}),o},async _save(){let e=this._base;if(!(!e||this._saving)){this._saving=!0;try{let t=await Y.saveSeries(pv(e,this._values,this._templates));O(`series://${t.id}`)}catch(t){z.message(t instanceof Error?t.message:String(t),{kind:"error"})}finally{this._saving=!1}}},async _delete(){let e=this._base;!e||!await z.confirm(`Delete "${e.title}"? Its posts and projects stay.`,{confirmLabel:"Delete"})||(await Y.deleteSeries(e.id),O("series://list"))},render(){if(!this._base)return l`<lc-empty-state icon="repeat" title="Loading"></lc-empty-state>`;let e=!!this._editingId();return l`
      <div class="series-editor">
        <lc-card icon="repeat" heading=${e?"Edit series":"New series"} padding="md">
          ${nd(this._spec(),this._values,(t,s)=>{this._values={...this._values,[t]:s}})}
          <div slot="footer" class="series-editor-actions">
            ${e?l`<lc-button variant="ghost" @click=${()=>this._delete()}>Delete</lc-button>`:D}
            <lc-button variant="primary" ?disabled=${this._saving||!String(this._values.templateId||"")} @click=${()=>this._save()}>
              ${e?"Save":"Create series"}
            </lc-button>
          </div>
        </lc-card>
      </div>`}});var mv=(e,t,s)=>{let n={};for(let r of new Intl.DateTimeFormat("en-US",{...s,timeZone:t||void 0}).formatToParts(new Date(e)))n[r.type]=r.value;return n};var Nm=(e,t)=>{let s=mv(e,t,{weekday:"short",day:"numeric",month:"short"});return`${s.weekday} ${s.day} ${s.month}`};var jm=k({tag:"series-list-view",style:!0,props:{id:"",series:d.array({defaultValue:[],sync:"series"}),busy:d.object({defaultValue:{},sync:"series"}),scope:d.string({defaultValue:"all",sync:"social"}),profiles:d.array({defaultValue:[],sync:"social"}),selected:"",_templateNames:d.object({defaultValue:{}})},connected(){U.templateEntries().then(e=>{this._templateNames=Object.fromEntries(e.map(t=>[t.id,t.name]))}).catch(()=>{})},willUpdate({changedProps:e}){e.has("id")&&(this.selected=this.id)},_inScope(){let e=this.scope==="all"?this.series:this.series.filter(s=>s.accountId===this.scope),t=this.series.find(s=>s.id===this.selected);return t&&!e.includes(t)?[t,...e]:e},_renderAccount(e){let t=this.profiles.find(s=>s.id===e.accountId);return t?l`<span class="series-card-account"><span class="series-card-dot" style="background:${Ot(t.id)}"></span>@${String(t.handle||t.displayName).replace(/^@/,"")}</span>`:l`<span class="series-card-muted">No account</span>`},_template(e){return e.templateId?this._templateNames[e.templateId]||e.templateId:"No template"},_nextLine(e){if(this.busy[e.id])return"Rendering now";let t=Y.nextEdition(e);if(!t)return"Waits for the next event";let s=Y.editionLabel(e,t),n=Nm(t.at,e.cadence.tz),r=t.status==="listed"?"":`, ${qc[t.status].label.toLowerCase()}`;return`${s===e.title?n:`${s}, ${n}`}${r}`},_renderCard(e,t){let s=e.mode==="auto";return l`
      <lc-card class=${t?"series-card series-card-active":"series-card"} icon="repeat" heading=${e.title} padding="md" hover
        data-series=${e.id} @click=${()=>{O(`series://${e.id}`)}}>
        <lc-badge slot="actions" soft dot data-mode-pill variant=${s?"success":"warning"}>${s?"Auto-publish":"Review first"}</lc-badge>
        <div class="series-card-lines">
          <span data-cadence>${Y.describeCadence(e.cadence)}${e.enabled?"":" (paused)"}</span>
          <span class="series-card-muted">${this._renderAccount(e)} · ${this._template(e)}</span>
          <span data-next><span class="series-card-muted">Next</span> ${this._nextLine(e)}</span>
        </div>
      </lc-card>`},render(){let e=this._inScope();if(!e.length)return l`
      <div class="series-list-empty">
        <lc-empty-state icon="repeat" title="No series yet" description="A series is a post that comes back on a cadence. Each edition fills one template and lands on your calendar.">
          <lc-button variant="primary" @click=${()=>O("series://new")}>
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
      </div>`}});var ys=Gt({props:{accounts:d.array({defaultValue:[]})},connected(){this.accounts=_.instagramAccounts,this.$own(_.$state.subscribe("instagramAccounts",e=>{this.accounts=e}))}});var hv=nt.map(e=>({value:e.id,label:e.label})),fv={connected:{label:"Connected",variant:"success"},expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},gv=e=>e instanceof Error?e.message:String(e),ta=(e,t)=>`${e} ${t}${e===1?"":"s"}`,bv=e=>{let t=new Date(e||"");return Number.isNaN(t.getTime())?"":t.toLocaleDateString(void 0,{dateStyle:"medium"})},yv=e=>({instagramAccountId:e.instagramAccountId,connectedAt:e.connectedAt,insightsPulledAt:e.insightsPulledAt,followerSnapshots:e.followerSnapshots}),vv=[{term:"Profile and media",detail:"posts, reach, views"},{term:"Publishing",detail:"reels, carousels, images, stories"},{term:"Comments",detail:"read, reply, hide"},{term:"Messages",detail:"reply within 24 hours"}],cn=e=>{let t=String(e||"").match(/^social:\/\/account\/([^?]+)/);return t?decodeURIComponent(t[1]):"new"},zm=k({tag:"social-account-view",style:!0,mixins:[ys],props:{_loadedUri:d.object({reactive:!1,defaultValue:null}),uri:"",account:d.object(),profiles:d.array({defaultValue:[],sync:"social"}),loading:!0,saving:!1,_busy:"",_tokenOpen:!1,_token:"",_isDefault:!1,_byHand:!1},async connected(){(await ne()).ready&&(this._loadedUri=this.uri,await this._load())},updated(){if(this.uri!==this._loadedUri)return this._loadedUri=this.uri,this._load()},async _load(){this.loading=!0;let e=cn(this.uri);this.account=e==="new"?Rt({platform:"instagram"}):await st(e)||Rt({platform:"instagram"}),this._isDefault=e!=="new"&&(await _.getSettings()).defaultProfileId===this.account.id,this.loading=!1},async _setDefault(e){let t=await _.getSettings(),s=e?this.account.id:t.defaultProfileId===this.account.id?"":t.defaultProfileId;await _.saveSettings({...t,defaultProfileId:s}),this._isDefault=s===this.account.id},_patch(e){this.account={...this.account,...e}},async _save(){if(!this.account?.handle?.trim()||this.saving)return;this.saving=!0;let e=cn(this.uri)==="new",t=e?null:await st(this.account.id),s=await _t(t?{...this.account,...yv(t)}:this.account);this.saving=!1,this.account={...this.account,...s},e&&O(`social://account/${s.id}`)},_stored(){let e=this.profiles.find(t=>t.id===this.account.id);return e&&(e.updatedAt||"")>=(this.account.updatedAt||"")?e:this.account},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return z.message(gv(s),{kind:"error"}),null}finally{this._busy=""}},_linked(e){if(this._token="",this._tokenOpen=!1,cn(this.uri)!=="new"){this.account={...this.account,...e};return}O(`social://account/${e.id}`)},_profileIdForLink(){return cn(this.uri)==="new"?null:this.account.id},async _connect(){let e=await this._run("connect",()=>_.connectInstagram({profileId:this._profileIdForLink()}));e&&this._linked(e)},async _connectWithToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>_.connectInstagramWithToken(this._profileIdForLink(),e));t&&this._linked(t)},async _replaceToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>_.replaceInstagramToken(this.account.id,e));t&&(this._linked(t),z.message("The new token is in place.",{kind:"info"}))},async _disconnect(){let t=`Disconnect @${String(this.account.handle||"").replace(/^@+/,"")} from Instagram? Posts queued for it are cancelled.`;if(!await z.confirm(t,{confirmLabel:"Disconnect"}))return;let s=await this._run("disconnect",()=>_.disconnectInstagram(this.account.id));s&&(this.account={...this.account,...s})},async _sync(){let e=await this._run("sync",()=>_.syncInstagram(this.account.id));e&&z.message(`Added ${ta(e.created,"post")} from Instagram. Matched ${ta(e.matched,"existing post")}.`,{kind:"info"})},async _pull(){let e=await this._run("pull",()=>_.pullInsights({profileIds:[this.account.id]}));e&&z.message(`Updated insights for ${ta(e.posts,"post")}.`,{kind:"info"})},async _enableMessages(e){let t=await this._run("messages",()=>_.enableMessages(e));t&&z.message(t,{kind:"error"})},_renderMessages(e,t){return _.messagesAvailable(e)?l`
        <div class="sa-section">
          <span class="sa-note">Direct messages are on for this account.</span>
          <lc-button size="sm" ghost icon="message-circle" @click=${()=>O("social://messages")}>Open messages</lc-button>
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
    `},_renderConnection(){let e=this._stored(),t=_.connection(e),s=fv[t],n=t==="connected",r=this.accounts.find(a=>a.id===e.instagramAccountId)||null,i=!!this._busy,o=document.documentElement.lang||"en";return l`
      <lc-card class="sa-card" icon="instagram" heading="Instagram connection" data-card="connection">
        <lc-badge slot="actions" soft size="xs" variant=${s.variant}>${s.label}</lc-badge>
        ${n?l`
          ${r?.expiresAt||e.insightsPulledAt?l`
            <div class="sa-facts">
              ${r?.expiresAt?l`<span>Token valid until ${bv(r.expiresAt)}.</span>`:""}
              ${e.insightsPulledAt?l`<span>Last pulled ${Ct(e.insightsPulledAt,o)}.</span>`:""}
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
    `},async _delete(){this.account?.id&&await z.confirm(`Delete account "${this.account.displayName||this.account.handle}"?`)&&(await Bn(this.account.id),O("social://accounts"))},_field(e,t,s,n=""){return l`
      <lc-input type="text" size="sm" fullWidth label=${e} placeholder=${n}
        .value=${t||""}
        @input=${r=>this._patch({[s]:r.detail.value})}></lc-input>
    `},_renderDetails(e){let t=this.account,s=Z(t.platform);return l`
      <lc-card class="sa-card" icon="at-sign" heading="Details" data-card="details">
        <div class="sa-fields">
          <lc-select size="sm" fullWidth label="Platform" .value=${t.platform} .options=${hv}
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
            ${vv.map(({term:e,detail:t})=>l`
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
    `:l`<div class="sa-grid" data-layout="new">${this._renderDetails(!0)}</div>`},_renderAccount(){let e=this.account,t=Z(e.platform),s=String(e.handle||"").replace(/^@+/,""),n=e.platform==="instagram"&&_.available();return l`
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
        ${cn(this.uri)==="new"?this._renderNew():this._renderAccount()}
      </div>
    `}});var Fm=e=>{let t={};for(let s of e||[])for(let n of s.profileIds||[])t[n]=(t[n]||0)+1;return t},Vm=e=>{let t=[];for(let s of e||[])typeof s.series=="string"&&s.series&&!t.includes(s.series)&&t.push(s.series);return t};var wv={connected:{label:"Connected",variant:"success"},none:{label:"Not connected",variant:"default"},expired:{label:"Expired",variant:"warning"}},Um=k({tag:"social-accounts-view",style:!0,mixins:[ys],props:{uri:"",profiles:d.array({defaultValue:[],sync:"social"}),posts:d.array({defaultValue:[],sync:"social"}),instagramSyncedAt:d.object({defaultValue:{},sync:"social"})},async connected(){if((await ne()).ready)return _.refresh()},_connection(e){if(e.platform!=="instagram"||!_.available())return null;let t=_.connection(e);return wv[t]??{label:t,variant:"warning"}},_columns(){let e=Fm(this.posts);return[{name:"Account",sortValue:t=>t.handle,render:(t,s)=>l`
          <span class="sav-account">
            <span class="sav-avatar" style=${s.avatar?`background-image:url(${s.avatar})`:""}>
              ${s.avatar?"":l`<lc-icon name=${Z(s.platform).icon} size="16"></lc-icon>`}
            </span>
            <span class="sav-names">
              <strong>@${s.handle}</strong>
              ${s.displayName?l`<span>${s.displayName}</span>`:""}
            </span>
          </span>`},{name:"Platform",sortValue:t=>t.platform,render:(t,s)=>Z(s.platform).label},{name:"Instagram",sortValue:t=>this._connection(t)?.label??"",render:(t,s)=>{let n=this._connection(s);return n?l`<lc-badge size="sm" soft variant=${n.variant}>${n.label}</lc-badge>`:""}},{name:"Messages",sortValue:t=>_.available()&&_.messagesAvailable(t)?1:0,render:(t,s)=>this._connection(s)?.label==="Connected"?_.messagesAvailable(s)?"On":"Off":""},{name:"Synced",sortValue:t=>this.instagramSyncedAt[t.id]??"",render:(t,s)=>this.instagramSyncedAt[s.id]?Ct(this.instagramSyncedAt[s.id]):""},{name:"Posts",align:"right",sortValue:t=>e[t.id]??0,render:(t,s)=>String(e[s.id]??0)}]},render(){return l`
      <div class="sav-page">
        <lc-data-table
          data-social-accounts
          .columns=${this._columns()}
          .rows=${this.profiles}
          .selectRow=${e=>O(`social://account/${e.id}`)}
          emptyMessage="No accounts yet."
        ></lc-data-table>
      </div>
    `}});var xv={danger:"danger",warning:"warning",success:"success",info:"info"},Bm=k({tag:"social-calendar-event",style:!0,props:{event:d.object({attribute:!1,defaultValue:null}),profile:d.object({attribute:!1,defaultValue:null}),thumb:"",compact:!1},_dragStart(e){let t=this.event;t&&(e.stopPropagation(),e.dataTransfer?.setData("text/plain",t.id),e.dataTransfer&&(e.dataTransfer.effectAllowed="move"))},_renderAccount(){let e=this.profile;if(!e)return"";let t=`@${String(e.handle||e.displayName||"").replace(/^@+/,"")}`;return l`<span class="social-cal-account"><span class="social-cal-dot" style="background:${Ot(e.id)}"></span>${t}</span>`},render(){let e=this.event;if(!e)return"";if(e.kind==="slot")return l`
        <div class="social-cal-slot" data-slot=${e.date} data-time=${e.time}>
          <lc-icon name="plus" size="14"></lc-icon>
          <span>Open slot, ${e.reason}</span>
        </div>
      `;let t=e.color||(this.profile?Ot(this.profile.id):"var(--color-surface-darker, var(--border-color))"),s=e.kind==="entry"?e.icon||"calendar":e.kind==="edition"?"repeat":"",n=e.kind==="post"&&e.status!=="posted",r=n?i=>this._dragStart(i):null;return this.compact?l`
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
        <lc-badge soft dot size="sm" variant=${xv[e.tone]||"default"} data-note>${e.note}</lc-badge>
      </div>
    `}});var qm=Re(0),KE=Re(0),Wm=(e,t)=>()=>{};var Gm=[{value:"day",label:"Day"},{value:"week",label:"Week"},{value:"month",label:"Month"}],sa=Gm.map(e=>e.value),Hm="Social",$v=new Set(["series","planning","insights","studio","library"]),dn=e=>$v.has(e)||Qt.value.includes(e),kv=e=>new URLSearchParams(String(e||"").split("?")[1]||""),Km=e=>/^\d{4}-\d{2}-\d{2}$/.test(e),Ym=(e,t)=>{let[s,n]=e.split("-").map(Number);return new Date(Date.UTC(s,n-1+t,1)).toISOString().slice(0,10)},Vr=(e,t)=>new Intl.DateTimeFormat("en",{...t,timeZone:"UTC"}).format(new Date(`${e}T00:00:00Z`)),_v=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Sv=["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"],Av=e=>Sv[e]??String(e),Qm=k({tag:"social-calendar-view",style:!0,props:{uri:"",posts:d.array({defaultValue:[],sync:"social"}),profiles:d.array({defaultValue:[],sync:"social"}),scope:d.string({defaultValue:"all",sync:"social"}),mode:d.string({defaultValue:"week",enum:sa}),anchor:"",positioning:d.object({attribute:!1,defaultValue:null}),thumbs:d.object({attribute:!1,defaultValue:{}}),space:"all",sourced:d.array({attribute:!1,defaultValue:[]}),_sourcedKey:d.string({reactive:!1,defaultValue:""}),_thumbing:d.object({reactive:!1,defaultValue:null})},async connected(){if(!(await ne()).ready)return;this._thumbing=new Set,await _.refresh(),this._applyUri();let e=()=>this.$requestUpdate();return this.$own(Wm(qm,()=>this._loadPositioning())),dn("series")&&this.$own(Y.$state.subscribe("series",e)),dn("planning")&&this.$own(K.$state.subscribe("ideas",e)),this.$own(de(zl,()=>(this._sourcedKey="",this._loadSourced()))),this._loadThumbs(),this._loadPositioning().then(()=>this._loadSourced())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUri()},updated({changedProps:e}){if(e.has("anchor")||e.has("mode"))return Promise.all([this._loadThumbs(),this._loadSourced()]);if(e.has("posts"))return this._loadThumbs()},_sources(){return[]},_spaces(){return[Hm,...new Set(this._sources().map(e=>e.space))]},async _loadSourced(){let e=this._sources(),{from:t,to:s}=this._range(),n=`${e.map(o=>o.id).join(",")}|${t}|${s}`;if(n===this._sourcedKey)return;this._sourcedKey=n;let r=this._tz(),i=await Promise.all(e.map(async o=>{let a=await o.entries(t,s).catch(()=>[]),c=new Map(o.kinds.map(u=>[u.id,u]));return a.map(u=>Iu(u,{source:o.id,space:o.space,kind:c.get(u.kind),tz:r}))}));n===this._sourcedKey&&(this.sourced=i.flat())},_inSpace(e){return this.space==="all"?!0:e.kind==="entry"?e.space===this.space:this.space===Hm},_applyUri(){let e=kv(this.uri),t=e.get("view")||"",s=e.get("date")||"";sa.includes(t)&&(this.mode=t),Km(s)&&(this.anchor=s)},async _loadPositioning(){this.positioning=null},_tz(){return this.positioning?.timezone||Se()},_today(){return Ue(Date.now(),this._tz())},_day(){return Km(this.anchor)?this.anchor:this._today()},_inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},_scopedPosts(){return this.posts.filter(e=>this._inScope(e))},_profile(e){return this.profiles.find(t=>t.id===e)??null},_range(){let e=this._tz(),t=this._day();if(this.mode==="month"){let n=`${t.slice(0,7)}-01`;return{from:en(Et(n,-7),"00:00",e),to:en(Et(Ym(n,1),14),"00:00",e)}}let s=ge(t,e);return{from:s.from,to:s.to}},_forecast(e,t){return dn("series")?Y.forecast(e,t,{scope:this.scope}):[]},_events(){let e=this._tz(),t=this._scopedPosts().map(o=>Au(o,e)).filter(o=>!!o),s=new Set(t.map(o=>o.postId)),{from:n,to:r}=this._range(),i=this._forecast(n,r).filter(o=>!o.postId||!s.has(o.postId)).map(o=>Tu(o,e,Y.uri(o.seriesId)));return[...t,...i].sort((o,a)=>o.date===a.date?o.time.localeCompare(a.time):o.date.localeCompare(a.date))},_stats(){let e=this._tz(),t=ge(this._day(),e);return wr({posts:this._scopedPosts(),editions:this._forecast(t.from,t.to),cadence:this.positioning?.cadence??null,now:Date.now(),tz:e,day:this._day()})},_slots(e,t){return this.mode==="month"?[]:Du({days:ge(this._day(),this._tz()).days,events:e,cadence:this.positioning?.cadence??null,openSlots:t.openSlots,bestHours:t.bestHours,today:this._today()})},async _loadThumbs(){let e=this._scopedPosts().filter(r=>!this._thumbing.has(r.id)&&(r.coverUri||r.carouselSlug)&&!r.remoteMedia?.thumbnailUrl);if(!e.length)return;for(let r of e)this._thumbing.add(r.id);let t=e.map(r=>r.coverUri).filter(r=>!!r&&!/\.(mp4|webm|mov|mkv)$/i.test(r)),s=t.length?await xt(t).catch(()=>({})):{},n={};for(let r of e){let i=r.coverUri?s[r.coverUri]:null;if(i)n[r.id]=i;else if(r.carouselSlug&&dn("studio")){let o=await U.projectCover({slug:r.carouselSlug,name:r.title}).catch(()=>null);o&&(n[r.id]=o)}}Object.keys(n).length&&(this.thumbs={...this.thumbs,...n})},_thumbOf(e){return e.kind==="entry"?e.thumb||"":e.kind!=="post"||!e.postId?"":this.thumbs[e.postId]||(e.thumb&&/^https?:/.test(e.thumb)?e.thumb:"")},async _dropOnDay(e,t){if(!t?.startsWith("post:"))return;let s=this.posts.find(o=>o.id===t.slice(5));if(!s||s.status==="posted")return;let n=this._tz(),r=s.scheduledAt&&pt(s.scheduledAt,n).time||"12:00",i=et(e,r,n);!i||i===s.scheduledAt||await _.savePost({...s,scheduledAt:i})},async _newPost(e,t){let s=e?et(e,t||"12:00",this._tz()):null,n=_.newPost({title:"New post",scheduledAt:s,profileIds:this.scope==="all"?[]:[this.scope]}),r=await _.savePost(n);await O(`social://post/${r.id}`)},_open(e){if(e.kind==="slot")return this._newPost(e.date,e.time);if(e.uri)return O(e.uri)},_step(e){let t=this._day();this.anchor=this.mode==="month"?Ym(t,e):Et(t,e*(this.mode==="day"?1:7))},_setMode(e){sa.includes(e)&&(this.mode=e)},_renderEvent(e,t=!1){let s=e.kind!=="slot"&&e.accountId?this._profile(e.accountId):null,n=e.kind==="slot"?"":this._thumbOf(e);return l`<social-calendar-event .event=${e} .profile=${s} thumb=${n} ?compact=${t}></social-calendar-event>`},_renderTopStrip(){let e=this._day(),t=this.mode==="day"?Vr(e,{weekday:"long",month:"long",day:"numeric",year:"numeric"}):Vr(e,{month:"long",year:"numeric"});return l`
      <div class="social-cal-strip">
        <div class="social-cal-switch">
          <lc-button size="sm" ghost iconOnly icon="chevron-left" tooltip="Previous" data-nav="prev" @click=${()=>this._step(-1)}></lc-button>
          <button class="social-cal-label" type="button" title="Back to today" data-month-label @click=${()=>{this.anchor=""}}>${t}</button>
          <lc-button size="sm" ghost iconOnly icon="chevron-right" tooltip="Next" data-nav="next" @click=${()=>this._step(1)}></lc-button>
        </div>
        <lc-segmented size="sm" .options=${Gm} value=${this.mode}
          @change=${s=>this._setMode(s.detail.value)}></lc-segmented>
        <lc-button size="sm" primary icon="plus" data-new-post @click=${()=>this._newPost()}>New post</lc-button>
      </div>
    `},_renderWeekCard(e){let t=ge(this._day(),this._tz()),n=t.days.some(i=>i.isToday)?"This week":`Week of ${Vr(t.start,{month:"short",day:"numeric"})}`,r=[{id:"posted",label:"Posted",value:String(e.posted)},{id:"scheduled",label:"Scheduled",value:String(e.scheduled)},{id:"editions",label:"Series editions",value:String(e.editions)},{id:"open",label:"Open slots",value:e.target?String(e.openSlots):"No target"},{id:"best",label:"Best hours",value:e.bestHours?.label||"Not measured yet"},{id:"streak",label:"Streak",value:_v(e.streak,"week")}];return l`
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
    `},_renderNotice(e,t){let s=t[0],n=dn("planning")?K.ideasReady().length:0;if(!s&&!n)return"";let r=s&&e.bestHours&&Number(s.time.slice(0,2))>=e.bestHours.start&&Number(s.time.slice(0,2))<e.bestHours.end,i=[s?`${Vr(s.date,{weekday:"long"})} ${s.time} is open${r?" and it is your best hour.":"."}`:"",n?`${Av(n)} ${n===1?"idea is":"ideas are"} scripted.`:""].filter(Boolean);return l`
      <lc-alert variant="tip" data-notice>
        <span>${i.join(" ")}</span>
        <div class="social-cal-notice-actions">
          ${s?l`<lc-button size="xs" @click=${()=>this._newPost(s.date,s.time)}>Plan a post</lc-button>`:""}
          ${n?l`<lc-button size="xs" ghost @click=${()=>O("planning://ideas")}>Open ideas</lc-button>`:""}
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
    `}});var Ur=(e,t,{loading:s,empty:n,error:r,ensure:i=!0}={})=>()=>{i&&Promise.resolve(e.ensure()).catch(()=>{});let o=e.value.value;if(o!=null)return n&&Array.isArray(o)&&o.length===0?n():t(o);let a=e.error.value;return a?r?r(a):l`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${L("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,s?s():l`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var Jm=e=>e instanceof Error?e.message:String(e),Zm=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),na=e=>e.username||e.from?.username||"",ra=e=>`new:${e}`,Xm=k({tag:"social-post-comments-panel",props:{post:d.object({attribute:!1,defaultValue:null}),profiles:d.array({attribute:!1,defaultValue:[]}),_active:"",_commentsEnabled:d.object({defaultValue:{}}),_reply:d.object({defaultValue:{open:"",drafts:{}}}),_busy:"",_checked:d.object({reactive:!1,defaultValue:()=>new Set})},updated(){let e=this.post,t=this._activeTarget();if(!e||!t)return;let s=`${e.id}:${t.mediaId}`;if(!this._checked.has(s))return this._checked.add(s),_.checkComments(e.id,t.profileId).catch(()=>[])},_targets(){let e=this.post;if(!e||!_.available())return[];let t=[];for(let[s,n]of Object.entries(e.publications)){let r=this.profiles.find(i=>i.id===s);n.mediaId&&r&&t.push({profileId:s,mediaId:n.mediaId,profile:r})}return t},_activeTarget(){let e=this._targets();return e.find(t=>t.profileId===this._active)||e[0]||null},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return z.message(Jm(s),{kind:"error"}),null}finally{this._busy=""}},_setDraft(e,t){this._reply={...this._reply,drafts:{...this._reply.drafts,[e]:t}}},_clearDraft(e){let t=Object.fromEntries(Object.entries(this._reply.drafts).filter(([s])=>s!==e));this._reply={open:this._reply.open===e?"":this._reply.open,drafts:t}},_toggleReply(e){this._reply={...this._reply,open:this._reply.open===e?"":e}},async _setEnabled(e,t){let s=this.post;if(!s)return;let n=this._commentsEnabled[e.mediaId]??!0;this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:t},await this._run(`toggle:${e.mediaId}`,()=>_.setCommentsEnabled(s.id,e.profileId,t))||(this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:n})},async _refresh(e){let t=this.post;t&&await this._run(`refresh:${e.mediaId}`,()=>_.checkComments(t.id,e.profileId))},async _comment(e){let t=this.post,s=ra(e.mediaId),n=(this._reply.drafts[s]||"").trim();if(!t||!n)return;await this._run(`comment:${e.mediaId}`,()=>_.createComment(t.id,e.profileId,n))&&this._clearDraft(s)},async _sendReply(e,t){let s=this.post,n=(this._reply.drafts[t.id]||"").trim();if(!s||!n)return;await this._run(`reply:${t.id}`,()=>_.replyComment(s.id,e.profileId,t.id,n))&&this._clearDraft(t.id)},async _hide(e,t){let s=this.post;s&&await this._run(`hide:${t.id}`,()=>_.hideComment(s.id,e.profileId,t.id,!t.hidden))},async _delete(e,t){let s=this.post;if(!s)return;let n=na(t),r=n?`Delete the comment from @${n}? This cannot be undone.`:"Delete this comment? This cannot be undone.";await z.confirm(r,{confirmLabel:"Delete"})&&await this._run(`delete:${t.id}`,()=>_.deleteComment(s.id,e.profileId,t.id))},_renderCommentActions(e,t,s){let n=!!this._busy;return l`
      ${s?l`<lc-button size="xs" variant="ghost" @click=${()=>this._toggleReply(t.id)}>Reply</lc-button>`:""}
      <lc-button size="xs" variant="ghost" ?disabled=${n} @click=${()=>this._hide(e,t)}>${t.hidden?"Unhide":"Hide"}</lc-button>
      <lc-button size="xs" variant="ghost" ?disabled=${n} @click=${()=>this._delete(e,t)}>Delete</lc-button>
    `},_renderComment(e,t,s){let n=na(t);return l`
      <lc-comment
        author=${n||"Instagram user"}
        at=${t.timestamp||""}
        body=${t.text||""}
        href=${n?`https://www.instagram.com/${n}`:""}
        ?concealed=${!!t.hidden}
        .actions=${()=>this._renderCommentActions(e,t,s)}
      ></lc-comment>
    `},_renderReplyComposer(e,t){let s=this._reply.drafts[t.id]||"",n=na(t);return l`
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
    `},_renderPanel(e){let t=this.post,s=_.comments(t.id,e.profileId),n=this._commentsEnabled[e.mediaId]??!0,r=!!this._busy,i=this._reply.drafts[ra(e.mediaId)]||"",o=l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <lc-switch size="sm" label="Comments enabled" ?checked=${n} ?disabled=${!s||r}
          @change=${a=>this._setEnabled(e,a.detail.checked)}></lc-switch>
        <lc-button size="sm" variant="ghost" ?disabled=${!s||r} @click=${()=>this._refresh(e)}>
          <lc-icon name="refresh-cw" size="13"></lc-icon> Refresh
        </lc-button>
      </div>
    `;return s?l`
      ${o}
      ${Ur(s,a=>l`<div class="flex flex-col gap-3">${a.map(c=>this._renderThread(e,c))}</div>`,{empty:()=>l`<lc-empty-state size="sm" icon="message-circle" description="No comments yet."></lc-empty-state>`,loading:()=>l`<div class="flex justify-center py-4"><lc-spinner size="sm"></lc-spinner></div>`,error:a=>l`<lc-alert variant="error">${Jm(a)}</lc-alert>`})}
      <div class="flex flex-col gap-1.5">
        <lc-textarea rows="2" fullWidth placeholder="Add a comment"
          .value=${i}
          @input=${a=>this._setDraft(ra(e.mediaId),a.detail.value)}></lc-textarea>
        <lc-button size="sm" variant="primary" class="self-end" ?disabled=${!i.trim()||r}
          @click=${()=>this._comment(e)}>Comment</lc-button>
      </div>
    `:l`
        ${o}
        <span class="text-[11px] text-muted">Connect @${Zm(e.profile)} to read the comments.</span>
      `},render(){let e=this._targets(),t=this._activeTarget();if(!t)return"";let s=e.indexOf(t);return l`
      <div class="flex flex-col gap-3">
        ${e.length>1?l`
            <lc-tabs variant="underline" .activeTab=${s}
              @tab-change=${n=>{this._active=e[n.detail]?.profileId||""}}>
              ${e.map(n=>l`<button slot="tab">@${Zm(n.profile)}</button>`)}
              <div slot="panel" class="flex flex-col gap-3 pt-3">${this._renderPanel(t)}</div>
            </lc-tabs>
          `:l`<div class="flex flex-col gap-3">${this._renderPanel(t)}</div>`}
      </div>
    `}});var th=/\.(mp4|mov|webm)$/i,Tv={expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},Iv={connected:"Instagram, connected",expired:"Instagram, the connection expired",revoked:"Instagram, access removed",none:"Instagram, not connected"},Dv={feed:"Reel, shared to feed",reel:"Reel only",story:"Story"},Ev=e=>e instanceof Error?e.message:String(e),Cv=e=>e?.platform==="instagram",Mv=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),eh=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:Se()})}catch{return t.toLocaleString()}},Ov=e=>e.format==="carousel"||e.assets.length>1?["feed"]:e.assets.length&&!th.test(e.assets[0])?["feed","story"]:["feed","reel","story"],sh=k({tag:"social-post-publish-panel",mixins:[ys],props:{post:d.object({attribute:!1,defaultValue:null}),profiles:d.array({attribute:!1,defaultValue:[]}),publishing:d.object({defaultValue:{},sync:"social"}),_pending:"",_errors:d.object({defaultValue:{}})},events:{"placement-change":d.object({placement:d.string()})},_setPlacement(e){!this.post||e===this.post.placement||this.$emit("placement-change",{placement:e})},async _publish(e){let t=this.post;if(!t||this._pending)return;let s=`${t.id}:${e}`;this._errors=Object.fromEntries(Object.entries(this._errors).filter(([n])=>n!==s)),this._pending=e;try{await _.publishPost(t.id,{profileIds:[e]})}catch(n){this._errors={...this._errors,[s]:Ev(n)}}finally{this._pending=""}},_status(e,t,{running:s,error:n}){let r=e.publications[t.id];return s?{label:"Publishing",variant:"info"}:r?.mediaId?{label:"Published",variant:"success"}:n?{label:"Failed",variant:"danger"}:r?.jobId?{label:"Queued",variant:"warning"}:Tv[_.connection(t)]||{label:"Not published",variant:"default"}},_renderPlacement(e){let t=Ov(e),s=th.test(e.assets[0]||"")&&e.assets.length===1,n=tc.filter(r=>t.includes(r.id)).map(r=>({value:r.id,label:s&&Dv[r.id]||r.label}));return l`
      <div class="flex flex-col gap-1.5">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Placement</span>
        <lc-segmented size="sm" block data-placement .value=${e.placement} .options=${n}
          @change=${r=>this._setPlacement(r.detail.value)}></lc-segmented>
      </div>
    `},_renderPublished(e){return l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] text-muted">${e.publishedAt?`Published ${eh(e.publishedAt)}`:"Published"}</span>
        ${e.permalink?l`<lc-link class="text-[11px]" href=${e.permalink} external label="View on Instagram"></lc-link>`:""}
      </div>
    `},_renderActions(e,t,s,n){let r=_.blockers(e,t.id),i=!!this._pending||!!this.publishing[e.id],o=_.connection(t)==="connected";return l`
      <div class="flex items-center gap-2 flex-wrap">
        ${n?l`<lc-badge soft size="xs" data-quota variant=${n.used>=n.total?"danger":"success"}>${n.used} of ${n.total} today</lc-badge>`:""}
        <span class="flex-1"></span>
        ${o?l`<lc-button size="xs" ghost title=${r[0]||""} ?disabled=${r.length>0||i}
              @click=${()=>this._publish(t.id)}>
              <lc-icon name=${s?"rotate-ccw":"send"} size="12"></lc-icon> ${s?"Retry":"Publish to this account"}
            </lc-button>`:l`<lc-button size="xs" ghost @click=${()=>O(`social://account/${t.id}`)}>Open account</lc-button>`}
      </div>
    `},_renderQuotaActions(e,t,s){let n=_.connection(t)==="connected"?_.accountFor(t):null;if(!n)return this._renderActions(e,t,s,null);let r=()=>this._renderActions(e,t,s,null);return Ur(_.quota(n.id),i=>this._renderActions(e,t,s,i),{loading:r,error:r})},_renderTarget(e,t){let s=e.publications[t.id]||{},n=this.publishing[e.id],r=n?.profileId===t.id?n:this._pending===t.id?{profileId:t.id,stage:"hosting"}:null,i=s.error||this._errors[`${e.id}:${t.id}`]||"",o=this._status(e,t,{running:r,error:i});return l`
      <div class="flex flex-col gap-2" data-profile=${t.id}>
        <div class="flex items-center gap-2 min-w-0">
          <lc-avatar size="sm" name=${t.displayName||t.handle} src=${t.avatar||""}></lc-avatar>
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-xs font-medium text-default truncate">@${Mv(t)}</span>
            <span class="text-[11px] text-muted truncate">${Iv[_.connection(t)]||""}</span>
          </div>
          <lc-badge soft dot size="xs" variant=${o.variant}>${o.label}</lc-badge>
        </div>
        ${s.mediaId&&!r?this._renderPublished(s):l`
            ${i&&!r?l`<lc-alert variant="error">${i}</lc-alert>`:""}
            ${s.jobId?l`<span class="text-[11px] text-muted">Queued for ${eh(s.dueAt)}</span>`:""}
            ${r?"":this._renderQuotaActions(e,t,i)}
          `}
      </div>
    `},render(){let e=this.post;if(!e)return"";let t=e.profileIds.map(n=>this.profiles.find(r=>r.id===n)).filter(Cv);if(!t.length)return"";let s=t.some(n=>!e.publications[n.id]?.mediaId);return l`
      <div class="flex flex-col gap-3">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Account</span>
        ${t.map(n=>this._renderTarget(e,n))}
        ${_.available()?"":l`<span class="text-[11px] text-muted">Publishing needs the host\u2019s Instagram provider; none is connected yet.</span>`}
        ${s?this._renderPlacement(e):""}
      </div>
    `}});var Pv=(e,t)=>_.fetchPostStats(e,t),Rv=e=>_.importerAvailable(e),Lv=new Set(["series","planning","insights","studio","library"]),Mt=e=>Lv.has(e),Nv=rt.map(e=>({value:e.id,label:e.label})),un=/\.(mp4|webm|mov|mkv)$/i,jv=/\.(png|jpe?g|webp|gif|avif)$/i,zv=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,Fv=/^(The caption|Add an image or a video)/,Vv=[["9:16",9/16],["4:5",4/5],["1:1",1],["16:9",16/9],["3:4",3/4],["4:3",4/3],["1.91:1",1.91]],Uv=[{id:"hosting",label:"Hosted"},{id:"container",label:"Container created"},{id:"processing",label:"Instagram is processing the media"},{id:"publishing",label:"Published"}],Bv=(e,t)=>{let s=e/t,n=Vv.find(([,r])=>Math.abs(r-s)/r<.02);return n?n[0]:`${e}x${t}`},nh=e=>(String(e||"").match(zv)||[]).length,Br=e=>e.toLocaleString("en-US"),qv=e=>pt(e||"",Se()),Wv=(e,t)=>e?et(e,t||"",Se()):null,ia=e=>e!==void 0,Hv=(e,t)=>{if(!t)return e;let s=n=>Object.entries(t.publications).some(([r,i])=>i[n]&&i[n]!==e.publications[r]?.[n]);return{...e,publications:t.publications,remoteMedia:t.remoteMedia,...s("mediaId")||s("error")?{status:t.status,postedAt:t.postedAt,postedUrls:{...e.postedUrls,...t.postedUrls}}:{}}},rh=e=>new URLSearchParams(String(e||"").split("?")[1]||"").get("tab")||"",Kv=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:Se()})}catch{return t.toLocaleString()}},ih=k({tag:"social-post-editor-view",props:{_saveTimer:d.object({reactive:!1,defaultValue:null}),_inflightSave:d.object({reactive:!1,defaultValue:null}),_focusTab:d.string({reactive:!1,defaultValue:""}),_reloadSeq:d.number({reactive:!1,defaultValue:0}),uri:"",id:"",postId:"",post:d.object(),profiles:d.array({defaultValue:[],sync:"social"}),pickerOpen:!1,saving:!1,savedAt:0,error:"",slideIndex:0,dragFrom:-1,downloading:!1,experiments:d.array({defaultValue:[],sync:"social"}),posts:d.array({defaultValue:[],sync:"social"}),metricsDraft:d.object({defaultValue:{}}),fetchingStats:!1,statsError:"",canFetchStats:!1,assetUrls:d.object({defaultValue:{}}),settings:d.object({defaultValue:{}}),activeProfile:d.object(),tagDraft:"",seoDraft:"",activeChannel:"base",publishing:d.object({defaultValue:{},sync:"social"}),_pickMode:"add",_mediaFacts:d.object({defaultValue:null}),_releaseEdits:d.object({reactive:!1,defaultValue:null}),_connecting:d.object({reactive:!1,defaultValue:!0})},_assetUrl(e){return this.assetUrls[e]||""},async _refreshAssetUrls(){let e=this.post,t=[...e?.assets||[],...e?.coverUri?[e.coverUri]:[]];if(!t.length){this.assetUrls={};return}this.assetUrls=await xt(t),await this._probeMedia()},async _probeMedia(){let e=this.post?.assets[0]||"";if(!e){this._mediaFacts=null;return}if(this._mediaFacts?.uri===e)return;let t=await Xt(e),s=t?await al(t,un.test(e)?"video":"image"):{};this.post?.assets[0]===e&&(this._mediaFacts={uri:e,...s})},_holdEdits(){this._releaseEdits?.(),this._releaseEdits=this.postId?_.holdPostEdits(this.postId,()=>this._flushSave()):null},async connected(){if(this._connecting=!0,!(await ne()).ready)return;await _.refresh();let e=this._postUri();this.postId=this._idFromUri(e),this._focusTab=rh(e),await this._load(),this._connecting=!1,Rv("yt-dlp").then(t=>{this.canFetchStats=t}).catch(()=>{}),this.$own([we.on(()=>this._reload())]),this.$own(de(Te,()=>this._reload()))},_postUri(){return this.uri?this.uri:this.id?`social://post/${this.id}`:""},disconnected(){this._saveTimer&&clearTimeout(this._saveTimer),this._releaseEdits?.(),this._releaseEdits=null},willUpdate({changedProps:e}){if(e.has("uri")||e.has("id")){let t=this._postUri();this._focusTab=rh(t);let s=this._idFromUri(t);s!==this.postId&&(this.postId=s,this._connecting||_.refresh().then(()=>this._load()).catch(()=>this._load()))}},updated(){if(this._focusTab!=="comments")return;let e=this.querySelector("[data-section=comments]");e&&(this._focusTab="",e.scrollIntoView({block:"start",behavior:"smooth"}))},_idFromUri(e){let t=String(e||"").match(/social:\/\/post\/([^?]+)/);return t?decodeURIComponent(t[1]):""},async _load(){if(this.error="",this.activeChannel="base",await Fn(),this.settings=await Sn(),this.activeProfile=await Un()||null,!this.postId||this.postId==="new"){let t=At({title:"New post"});await kt(t),this.postId=t.id,this._holdEdits(),O(`social://post/${t.id}`),this.post=await Ne(t.id),this._refreshAssetUrls();return}this._holdEdits();let e=await Ne(this.postId);if(!e){this.error=`Post ${this.postId} not found.`;return}this.post=e,this._refreshAssetUrls()},async _reload(){if(!this.postId)return;let e=++this._reloadSeq,t=await Ne(this.postId);e===this._reloadSeq&&(t&&(this.post=t),this._refreshAssetUrls())},_patch(e){this.post={...this.post||{},...e},this._scheduleSave()},_scheduleSave(){this._saveTimer&&clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>{this._saveTimer=null,this._save()},600)},async _save(){let e=this.post;if(!e?.id)return;this.saving=!0;let t=Ne(e.id).then(s=>kt(Hv(e,s)));this._inflightSave=t;try{await t,this.savedAt=Date.now()}catch(s){this.error=s?.message||String(s)}this._inflightSave===t&&(this._inflightSave=null),this.saving=!1},async _flushSave(){if(this._saveTimer)return clearTimeout(this._saveTimer),this._saveTimer=null,this._save();this._inflightSave&&await this._inflightSave.catch(()=>null)},async _delete(){let e=this.post;e?.id&&await z.confirm(`Delete post "${e.title}"? This cannot be undone.`)&&(await _.deletePost(e.id),O("social://posts"))},async _saveHookToLibrary(){let e=this.post;if(e)try{await U.saveHookToLibrary(e)}catch(t){this.error=t?.message||String(t)}},_toggleProfile(e){let t=this.post,s=new Set(t?.profileIds||[]);s.has(e)?s.delete(e):s.add(e),this._patch({profileIds:[...s]})},_removeAsset(e){let t=this.post;this._patch({assets:(t?.assets||[]).filter(s=>s!==e)})},_openPicker(e){this._pickMode=e,this.pickerOpen=!0},_addAssetsFromPick(e){let t=this.post,s=Array.isArray(e?.uris)?e.uris:e?.uri?[e.uri]:[];if(this._pickMode==="cover"||this._pickMode==="replace"){s.length&&this._patch(this._pickMode==="cover"?{coverUri:s[0]}:{assets:s}),this.pickerOpen=!1,this._pickMode="add";return}let n=t?.assets||[],r=[...n];for(let i of s)i&&!r.includes(i)&&r.push(i);r.length!==n.length&&this._patch({assets:r}),this.pickerOpen=!1},_addAsset(e){let t=this.post;if(!e||(t?.assets||[]).includes(e)){this.pickerOpen=!1;return}this._patch({assets:[...t?.assets||[],e]}),this.pickerOpen=!1},_setStatus(e){let t=this.post;if(!t)return;let s=St(t,e);this._patch({status:s.status,postedAt:s.postedAt,scheduledAt:e==="scheduled"?s.scheduledAt:null})},_setPlacement(e){if(!(!this.post||this.post.placement===e))return this._patch({placement:e}),this._flushSave()},_hasInstagramTarget(e){return e.profileIds.some(t=>this.profiles.find(s=>s.id===t)?.platform==="instagram")},_hasPublishedMedia(e){return _.available()&&Object.values(e.publications).some(t=>t.mediaId)},_handleOf(e){let t=this.profiles.find(s=>s.id===e);return String(t?.handle||t?.displayName||e).replace(/^@+/,"")},_remoteThumb(){let e=this.post;return e&&!e.assets.length&&e.remoteMedia?.thumbnailUrl||""},_setScheduledDateTime(e,t){this._patch({scheduledAt:Wv(e,t)})},_setPostedUrl(e,t){let s=this.post;this._patch({postedUrls:{...s?.postedUrls||{},[e]:t}})},_captionLimits(){let e=this.post,t=this.profiles,s=(e?.profileIds||[]).map(n=>t.find(r=>r.id===n)).filter(Boolean).map(n=>Z(n.platform).captionLimit).filter(n=>n>0);return s.length?Math.min(...s):null},_channels(){let e=this.post,t=this.profiles||[],s=(e?.profileIds||[]).map(i=>t.find(o=>o.id===i)).filter(ia).map(i=>i.platform),n=new Set([...s,...Object.keys(e?.captions||{})]);return["base",...nt.map(i=>i.id).filter(i=>n.has(i))]},_activeCaptionGet(){let e=this.post;return this.activeChannel==="base"?e?.body||"":e?.captions&&e.captions[this.activeChannel]||""},_activeCaptionSet(e){if(this.activeChannel==="base"){this._patch({body:e});return}let t={...this.post?.captions||{}};e?t[this.activeChannel]=e:delete t[this.activeChannel],this._patch({captions:t})},_setChannel(e){if(e&&e!=="base"){let t={...this.post?.captions||{}};t[e]==null&&(t[e]=this.post?.body||"",this._patch({captions:t}))}this.activeChannel=e},_limitForChannel(){if(this.activeChannel==="base")return this._captionLimits();let e=Z(this.activeChannel).captionLimit;return e>0?e:null},_renderChannelTabs(){let e=this.post,t=this._channels(),s=r=>(r==="base"?e?.body||"":(e?.captions||{})[r]||"").length,n=nt.filter(r=>r.captionLimit!==0&&r.id!=="custom"&&!t.includes(r.id));return l`
      <div class="flex items-center gap-1 flex-wrap">
        ${t.map(r=>{let i=this.activeChannel===r,o=r==="base"?{label:"Base",icon:"layers"}:Z(r);return l`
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
    `},_renderHeader(){let e=this.post,t=Nt(e.status);return l`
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
    `},_instagramCaption(){let e=this.post;return String(e.captions.instagram||e.body||"")},async _useHook(){let e=this.post;if(!e)return;let t=String(e.hook||"").trim();if(!t&&Mt("planning")&&(t=String((await K.bestHook())?.hook||"").trim()),!t){z.message("Write a hook under Strategy first.",{kind:"warning"});return}let s=this._activeCaptionGet(),[n="",...r]=s.split(`
`);n.trim()!==t&&this._activeCaptionSet(n.trim()?`${t}
${s}`:[t,...r].join(`
`))},_useDefaultHashtags(){let e=this.post,t=this.profiles.find(r=>e.profileIds.includes(r.id)&&r.defaultHashtags.length)||this.activeProfile,s=(t?.defaultHashtags||[]).map(r=>`#${String(r).replace(/^#+/,"")}`).filter(r=>!this._captionHas(r));if(!s.length){z.message(t?.defaultHashtags.length?"The default hashtags are already in.":"Set default hashtags on the account first.",{kind:"info"});return}let n=this._activeCaptionGet();this._activeCaptionSet(`${n.trimEnd()}${n.trim()?`

`:""}${s.join(" ")}`)},_renderCaption(){let e=this._limitForChannel()||Z("instagram").captionLimit,t=Z(this.activeChannel==="base"?"instagram":this.activeChannel).hashtagLimit||Z("instagram").hashtagLimit,s=this._activeCaptionGet(),n=s.length,r=nh(s),i=this.activeChannel==="base",o=i?"":Z(this.activeChannel).label;return l`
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
          <span class="text-[11px] tabular-nums ${n>e?"text-danger":"text-muted"}" data-count="chars">${Br(n)} of ${Br(e)}</span>
          <span class="text-[11px] tabular-nums ${r>t?"text-danger":"text-muted"}" data-count="hashtags">${r} of ${t} hashtags</span>
          <span class="flex-1"></span>
          <lc-button size="xs" @click=${()=>this._useHook()}>Use the hook</lc-button>
          <lc-button size="xs" @click=${()=>this._useDefaultHashtags()}>Default hashtags</lc-button>
        </div>
        ${i?"":l`<span class="text-[10px] text-muted">Leave empty to fall back to the Base caption when posting to ${o}.</span>`}
        ${this._renderCaptionTools()}
      </div>
    `},_captionHas(e){let t=String(e||"").trim();if(!t)return!1;let s=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(^|\\s)${s}(?=\\s|$)`,"i").test(this._activeCaptionGet())},_toggleCaptionToken(e){let t=String(e||"").trim();if(!t)return;let s=this._activeCaptionGet(),n;if(this._captionHas(t)){let r=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=s.replace(new RegExp(`\\s*${r}(?=\\s|$)`,"i"),"")}else n=s.trimEnd()+(s.trim()?" ":"")+t;n=n.replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,`

`),this._activeCaptionSet(n)},async _addHashtag(){let e=String(this.tagDraft||"").trim().replace(/^#/,"");if(!e)return;let t=e.replace(/\s+/g,""),s=this.activeProfile;if(!s?.id)return;let n=Array.isArray(s.defaultHashtags)?s.defaultHashtags:[];if(!n.some(r=>r.replace(/^#/,"").toLowerCase()===t.toLowerCase())){let r={...s,defaultHashtags:[...n,t]};this.activeProfile=r,await _t(r)}this.tagDraft="",this._toggleCaptionToken(`#${t}`)},async _addSeoKeyword(){let e=String(this.seoDraft||"").trim();if(!e)return;let t=this.settings||{},s=Array.isArray(t.seoKeywords)?t.seoKeywords:[];s.some(n=>n.toLowerCase()===e.toLowerCase())||(this.settings={...t,seoKeywords:[...s,e]},await An(this.settings)),this.seoDraft="",this._toggleCaptionToken(e)},_renderChip(e,t){let s=this._captionHas(e);return l`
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
    `},_isCarousel(){let e=this.post;return e?.format==="carousel"||(e?.assets||[]).length>1},_moveAsset(e,t){let s=[...this.post.assets||[]];if(e<0||t<0||e>=s.length||t>=s.length||e===t)return;let[n]=s.splice(e,1);s.splice(t,0,n),this._patch({assets:s})},async _collectSlideFiles(){let t=this.post.assets||[],s=[],n=0;for(let r of t){n++;let i=await Xt(r);if(!i)continue;let o=(r.split(".").pop()||"png").toLowerCase();s.push({name:`${String(n).padStart(2,"0")}.${o}`,blob:i})}return s},_slug(){return(this.post.title||"carousel").replace(/[^a-z0-9]+/gi,"-").toLowerCase()},_triggerDownload(e,t){let s=document.createElement("a");s.href=URL.createObjectURL(e),s.download=t,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3)},async _downloadEachSlide(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();for(let t of e)this._triggerDownload(t.blob,`${this._slug()}-${t.name}`),await new Promise(s=>setTimeout(s,250))}finally{this.downloading=!1}}},async _downloadZip(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();if(!e.length)return;this._triggerDownload(await fl(e),`${this._slug()}.zip`)}finally{this.downloading=!1}}},_renderAssets(){let e=this.post,t=e.assets||[];return this._isCarousel()?this._renderCarousel(t):l`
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
          ${Mt("library")?l`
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
              <lc-button size="xs" variant="ghost" @click=${()=>O(`studio://project/${t.carouselSlug}`)}>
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
          ${Mt("library")?l`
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
            @click=${()=>O("social://account/new")}>Add one</a>
        </div>
      </div>
    `;let e=this.post,t=new Set(e.profileIds||[]);return l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Channels (${t.size})</label>
        <div class="flex flex-wrap gap-1.5">
          ${this.profiles.map(s=>{let n=t.has(s.id),r=Z(s.platform);return l`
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
    `},_renderSchedule(){let e=this.post,{date:t,time:s}=qv(e.scheduledAt),n=Object.entries(e.publications).filter(([,r])=>r.jobId);return l`
      <div class="flex flex-col gap-1.5" data-section="when">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">When <span class="text-muted/70 normal-case">(${yl(Se())})</span></label>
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
              <span class="text-[11px] text-muted">Queued for ${Kv(i.dueAt)} on @${this._handleOf(r)}</span>
            `)}
            <lc-button size="xs" variant="ghost" class="self-start" @click=${()=>this._setStatus("draft")}>
              <lc-icon name="calendar-x" size="12"></lc-icon> Unschedule
            </lc-button>
          </div>
        `:l`<span class="text-[11px] text-muted">Schedule puts the post in the queue for this time.</span>`}
      </div>
    `},_renderPostedUrls(){let e=this.post,t=this.profiles,s=(e.profileIds||[]).map(n=>t.find(r=>r.id===n)).filter(ia);return s.length?l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Posted URLs</label>
        <div class="flex flex-col gap-2">
          ${s.map(n=>{let r=Z(n.platform);return l`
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
    `:""},_seriesOptions(){return Vm(this.posts)},_seriesSelectOptions(){let e=String(this.post?.series||""),t=[{value:"",label:"None"},...Y.listSeries().map(s=>({value:s.id,label:s.title}))];return e&&!t.some(s=>s.value===e)&&t.push({value:e,label:e}),t},async _createExperiment(){let e=this.post,t=Wn({title:e.series?`${e.series} experiment`:"New experiment"});await qn(t),this._patch({experimentId:t.id,variant:t.variants?.[0]||null}),O(`social://experiment/${t.id}`)},_renderStrategy(){let e=this.post,t=this.experiments.filter(i=>i.status==="running"),s=this.experiments.find(i=>i.id===e.experimentId),n=[{value:"",label:"None"},...t.map(i=>({value:i.id,label:i.title}))];e.experimentId&&!t.some(i=>i.id===e.experimentId)&&s&&n.push({value:s.id,label:`${s.title} (concluded)`});let r=s?[{value:"",label:"-"},...(s.variants||[]).map(i=>({value:i,label:i}))]:[];return l`
      <div class="flex flex-col gap-2.5">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] text-muted">Series</span>
          ${Mt("series")?l`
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
            ${e.hook&&Mt("insights")?l`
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
            .options=${[{value:"",label:"None"},...ml.map(i=>({value:i.id,label:i.label}))]}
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
              @click=${()=>O(`social://experiment/${s.id}`)}>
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
    `},_logSnapshot(){let e=this.post,t=this.metricsDraft||{},s={at:new Date().toISOString(),views:Number(t.views)||0,likes:Number(t.likes)||0,comments:Number(t.comments)||0,saves:Number(t.saves)||0,shares:Number(t.shares)||0,follows:Number(t.follows)||0};this._patch({metrics:[...e.metrics||[],s]}),this.metricsDraft={}},async _fetchStats(){let e=this.post,t=Object.values(e.postedUrls||{}).find(Boolean);if(!t){this.statsError="Add a posted URL first.";return}this.statsError="",this.fetchingStats=!0;try{let s=await Pv(t),n={...this.metricsDraft};for(let r of["views","likes","comments"])s[r]!=null&&(n[r]=String(s[r]));this.metricsDraft=n,s.views==null&&s.likes==null&&s.comments==null&&(this.statsError="Fetched, but the platform exposed no counts. Enter manually.")}catch(s){this.statsError=s?.message||String(s)}finally{this.fetchingStats=!1}},_renderMetrics(){let e=this.post,t=e.metrics||[],s=B(e),n=this.metricsDraft||{},r=Object.values(e.postedUrls||{}).find(Boolean),i=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],o=(a,c)=>{this.metricsDraft={...n,[a]:c}};return l`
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
                <span class="text-default">${Q(a.views)} views · ${ft(He(a))} ER</span>
              </div>
            `)}
          </div>
        `:l`<div class="text-[10px] text-muted">No snapshots yet. Log views at ~24h and ~7d.</div>`}
      </div>
    `},_instagramTargets(){return this.post.profileIds.map(t=>this.profiles.find(s=>s.id===t)).filter(ia).filter(t=>t.platform==="instagram")},_renderPreview(){let e=this.post,t=e.assets[0]||"",s=un.test(t),n=e.coverUri&&this._assetUrl(e.coverUri)||(t&&!s?this._assetUrl(t):"")||e.remoteMedia?.thumbnailUrl||"",r=this._instagramTargets()[0]||this.profiles.find(a=>e.profileIds.includes(a.id))||null,i=this._instagramCaption().trim(),o=Mt("library");return l`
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
        ${e.carouselSlug?l`<lc-button size="sm" @click=${()=>O(`studio://project/${e.carouselSlug}`)}>Edit in Projects</lc-button>`:""}
      </div>
    `},_renderCover(){let e=this.post,t=[...new Set([e.coverUri,...e.assets.filter(n=>jv.test(n))].filter(Boolean))],s=un.test(e.assets[0]||"");return l`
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
          ${Mt("library")?l`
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
            .options=${Nv}
            @change=${t=>this._setStatus(t.detail.value)}></lc-select>
        </div>
      </lc-card>
    `},_mediaStep(){let e=this.post,t=e.assets.length;if(!t&&!e.remoteMedia)return{id:"media",label:"Add an image or a video",done:!1};if(this._isCarousel())return{id:"media",label:`${t} slides`,done:!0};let s=this._mediaFacts?.uri===e.assets[0]?this._mediaFacts:null,n=un.test(e.assets[0]||""),r=s?.width&&s.height?Bv(s.width,s.height):"",i=s?.duration?Math.round(s.duration/1e3):0;return n?{id:"media",label:[r?`Render is ${r}`:"Render added",i?`${i} seconds`:""].filter(Boolean).join(", "),done:!0}:{id:"media",label:r?`Image is ${r}`:"Image added",done:!0}},_readiness(){let e=this.post,{captionLimit:t,hashtagLimit:s}=Z("instagram"),n=[this._mediaStep()];if(un.test(e.assets[0]||"")&&n.push({id:"cover",label:"Cover chosen",description:e.coverUri?"":"Pick one under Cover.",done:!!e.coverUri}),e.placement!=="story"){let i=this._instagramCaption(),o=nh(i);n.push({id:"caption",label:"Caption",description:i.trim()?`${Br(i.length)} of ${Br(t)} characters`:"Write the caption.",done:!!i.trim()&&i.length<=t}),n.push({id:"hashtags",label:`Hashtags within ${s}`,description:`${o} of ${s}`,done:o<=s})}if(!_.available())return n;let r=this._instagramTargets();r.length||n.push({id:"account",label:"Pick an Instagram account",description:"Choose one under Publish.",done:!1});for(let i of r)_.blockers(e,i.id).filter(o=>!Fv.test(o)).forEach((o,a)=>n.push({id:`${i.id}:${a}`,label:o,description:r.length>1?`@${this._handleOf(i.id)}`:"",done:!1}));return n},_renderStages(e){let t=e.stage==="done",s=Uv.map(n=>n.id===e.stage&&e.total&&e.total>1&&e.index!=null?{...n,description:`Item ${e.index+1} of ${e.total}`}:n);return l`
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

        ${Mt("library")?l`
          <library-asset-picker-modal
            ?open=${this.pickerOpen}
            ?multi=${this._pickMode==="add"&&this._isCarousel()}
            @pick=${s=>this._addAssetsFromPick(s.detail)}
            @close=${()=>{this.pickerOpen=!1,this._pickMode="add"}}>
          </library-asset-picker-modal>
        `:""}
      </div>
    `}});var Yv=[{id:"all",label:"All"},...rt.map(e=>({id:e.id,label:e.label})),{id:"needs-metrics",label:"Needs metrics"}],Gv=[{value:"updated",label:"Last updated"},{value:"scheduled",label:"Scheduled date"},{value:"title",label:"Title"}],Qv=["grid","kanban"],Jv=[{value:"here",label:"Made here"},{value:"instagram",label:"On Instagram"}],Zv="instagram-sync",oh=e=>Object.values(e.publications).map(t=>t.publishedAt||"").sort().pop()||e.postedAt||"",Xv=[{id:"grid",icon:"layout-grid",label:"Grid"},{id:"kanban",icon:"square-kanban",label:"Kanban"}],Wt=e=>{if(!e)return"";let t=new Date(e).getTime();if(!Number.isFinite(t))return"";let s=t-Date.now(),n=Math.abs(s),r=s<0?"ago":"in";return n<6e4?s<0?"just now":"soon":n<36e5?`${r==="ago"?"":"in "}${Math.round(n/6e4)}m${r==="ago"?" ago":""}`:n<864e5?`${r==="ago"?"":"in "}${Math.round(n/36e5)}h${r==="ago"?" ago":""}`:n<30*864e5?`${r==="ago"?"":"in "}${Math.round(n/864e5)}d${r==="ago"?" ago":""}`:new Date(e).toLocaleDateString()},ah=k({tag:"social-posts-list-view",props:{uri:"",posts:d.array({defaultValue:[],sync:"social"}),profiles:d.array({defaultValue:[],sync:"social"}),scope:d.string({defaultValue:"all",sync:"social"}),instagramSyncedAt:d.object({defaultValue:{},sync:"social"}),syncingInstagram:d.boolean({defaultValue:!1,sync:"social"}),source:"here",statusFilter:"all",search:"",sortBy:"updated",viewMode:"grid",thumbs:d.object({defaultValue:{}})},async connected(){(await ne()).ready&&(await _.refresh(),this._refresh(),this.$own(we.on(()=>this._refresh())),this.$own(de(Te,()=>this._refresh())),this._applyUriParams())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUriParams()},_applyUriParams(){try{let e=this.uri.split("?")[1];if(!e)return;let t=new URLSearchParams(e);t.get("status")&&(this.statusFilter=t.get("status")||""),t.get("q")&&(this.search=t.get("q")||""),t.get("source")==="instagram"&&this._setSource("instagram");let s=t.get("view");if(s==="calendar"){let n=t.get("date");O(n&&/^\d{4}-\d{2}-\d{2}$/.test(n)?`social://calendar?date=${n}`:"social://calendar");return}s&&Qv.includes(s)&&(this.viewMode=s)}catch{}},_refresh(){this._refreshThumbs()},async _refreshThumbs(){let e=this.posts.map(t=>t.coverUri||t.assets?.[0]).filter(t=>t&&!/\.(mp4|webm|mov|mkv)$/i.test(t));e.length&&(this.thumbs={...this.thumbs,...await xt(e)})},_setSource(e){this.source=e==="instagram"?"instagram":"here",this.source==="instagram"&&this._sync()},_sync(e){return _.syncRecent(e).catch(t=>z.message(`Instagram: ${t?.message||t}`,{kind:"error"}))},_onInstagram(e){return Object.entries(e.publications).some(([t,s])=>!!s.mediaId&&(this.scope==="all"||t===this.scope))},_inSource(){return this.posts.filter(e=>(this.scope==="all"||e.profileIds.includes(this.scope))&&(this.source==="instagram"?this._onInstagram(e):!e.tags.includes(Zv)))},_connectedInScope(){return _.available()?_.scopedProfiles().filter(e=>_.connection(e)==="connected"):[]},_filtered(){let e=this.search.trim().toLowerCase(),t=this.source==="instagram";return this._inSource().filter(s=>t||this.statusFilter==="all"?!0:this.statusFilter==="needs-metrics"?!!je(s):s.status===this.statusFilter).filter(s=>e?(s.title||"").toLowerCase().includes(e)||(s.body||"").toLowerCase().includes(e)||(s.tags||[]).some(n=>n.toLowerCase().includes(e)):!0).sort((s,n)=>t?oh(n).localeCompare(oh(s)):this.sortBy==="title"?(s.title||"").localeCompare(n.title||""):this.sortBy==="scheduled"?(s.scheduledAt||"9999")<(n.scheduledAt||"9999")?-1:1:(n.updatedAt||"")<(s.updatedAt||"")?-1:1)},_statusCounts(){let e=this._inSource(),t={all:e.length,"needs-metrics":0};for(let s of rt)t[s.id]=0;for(let s of e)t[s.status||""]!=null&&t[s.status||""]++,je(s)&&t["needs-metrics"]++;return t},_profileById(e){return this.profiles.find(t=>t.id===e)},async _create(){let e=At({title:"New post",profileIds:this.scope==="all"?[]:[this.scope]});await kt(e),O(`social://post/${e.id}`)},_open(e){O(`social://post/${e.id}`)},_switchView(e){if(this.viewMode===e)return;this.viewMode=e;let t=(this.uri||"social://posts").split("?")[0],s=new URLSearchParams;e!=="grid"&&s.set("view",e),this.statusFilter&&this.statusFilter!=="all"&&s.set("status",this.statusFilter),this.search&&s.set("q",this.search);let n=s.toString();O(n?`${t}?${n}`:t)},_renderStatusPill(e){let t=Nt(e||"");return l`
      <lc-tag size="sm" variant=${t.variant==="default"?"outlined":t.variant}>
        <lc-icon name=${t.icon} size="10"></lc-icon> ${t.label}
      </lc-tag>
    `},_renderProfileChips(e,t=3){return e?.length?l`
      <div class="flex items-center gap-1 flex-wrap">
        ${e.slice(0,t).map(s=>{let n=this._profileById(s);if(!n)return l`<span class="text-[10px] text-muted">@unknown</span>`;let r=Z(n.platform);return l`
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
              ${(()=>{let c=B(e),u=je(e),p=Lt(e);return l`
                  ${e.series?l`<span class="px-1.5 py-0.5 rounded bg-surface-light">${e.series}</span>`:""}
                  ${p?l`<span class="inline-flex items-center gap-0.5 text-default" title=${p.label}><lc-icon name=${p.icon} size="10"></lc-icon>${p.formatted}</span>`:c?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${Q(c.views)}</span>`:""}
                  ${u?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics snapshot due (${u})"></span>`:""}
                `})()}
              ${e.status==="scheduled"&&e.scheduledAt?Wt(e.scheduledAt):e.status==="posted"&&e.postedAt?Wt(e.postedAt):Wt(e.updatedAt)}
            </span>
          </div>
        </div>
      </lc-card>
    `},_renderKanbanCard(e){let t=e.coverUri||e.assets?.[0],s=t&&/\.(mp4|webm|mov|mkv)$/i.test(t),n=t?this.thumbs[t]:"",r=Nt(e.status),i=e.status==="scheduled"&&e.scheduledAt?Wt(e.scheduledAt):e.status==="posted"&&e.postedAt?Wt(e.postedAt):Wt(e.updatedAt);return l`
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
              ${(()=>{let o=B(e),a=je(e),c=Lt(e);return l`
                  ${c?l`<span class="inline-flex items-center gap-0.5 text-default" title=${c.label}><lc-icon name=${c.icon} size="10"></lc-icon>${c.formatted}</span>`:o?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${Q(o.views)}</span>`:""}
                  ${a?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics due (${a})"></span>`:""}
                `})()}
              ${i}
            </span>
          </div>
        </div>
      </lc-card>
    `},async _handleKanbanMove(e,t){let s=this.posts.find(r=>r.id===e);if(!s||s.status===t)return;let n=St(s,t);await kt(n)},_renderKanban(e){let t=rt.map(s=>({name:s.id,label:s.label,icon:s.icon,color:s.color}));return l`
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
        ${Xv.map(e=>l`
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
                  <span class="text-muted">${this.instagramSyncedAt[t.id]?`Synced ${Wt(this.instagramSyncedAt[t.id])}`:"Not synced yet"}</span>
                </div>
              `)}
            </div>
            <lc-button size="sm" variant="ghost" icon="refresh-cw" ?disabled=${this.syncingInstagram} @click=${()=>this._sync({force:!0})}>
              ${this.syncingInstagram?"Syncing":"Sync now"}
            </lc-button>`:l`
            <span class="text-xs text-muted">No Instagram account connected here.</span>
            <lc-button size="sm" variant="ghost" icon="user-plus" @click=${()=>O("social://account/new")}>Connect account</lc-button>`}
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
              <lc-segmented size="sm" data-posts-source .value=${this.source} .options=${Jv}
                @change=${i=>this._setSource(i.detail.value)}></lc-segmented>
              ${s?"":this._renderViewToggle()}
              <lc-button size="sm" variant="ghost"
                @click=${()=>O("social://account/new")}>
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
                      ${Yv.map(i=>l`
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
                  ${s?"":l`<lc-select size="sm" .value=${this.sortBy} .options=${Gv}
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
    `}});P("lc-badge",Vu);P("lc-bar-chart",Wu);P("lc-calendar",Ku);P("lc-container",Yu);P("lc-device",Gu);P("lc-draggable",Qu);P("lc-droparea",Ju);P("lc-grid",Xu);P("lc-icon",ap);P("lc-alert",lp);P("lc-avatar",dp);P("lc-card",up);P("lc-empty-state",mp);P("lc-join",hp);P("lc-kanban",fp);P("lc-label",gp);P("lc-form",kp);P("lc-input",_p);P("lc-list-row",Sp);P("lc-media-card",Ap);P("lc-modal",Ep);P("lc-pie-chart",Cp);P("lc-progress-bar",Mp);P("lc-segmented",Op);P("lc-sparkline",Pp);P("lc-spinner",Rp);P("lc-stat",Lp);P("lc-stepper",Np);P("lc-switch",zp);P("lc-table",Hp);P("lc-tabs",Kp);P("lc-tag",Yp);P("lc-select",Qp);P("lc-textarea",Jp);P("lc-tooltip",tm);P("lc-link",nm);P("lc-button",rm);P("insights-goals-view",am);P("insights-journal-view",dm);P("insights-results-view",um);P("insights-reviews-view",mm);P("lc-comment",hm);P("lc-pagination",fm);P("lc-data-table",Cm);P("planning-idea-editor",Mm);P("planning-ideas-view",Pm);P("planning-strategy-view",Rm);P("series-editor",Lm);P("series-list-view",jm);P("social-account-view",zm);P("social-accounts-view",Um);P("social-calendar-event",Bm);P("social-calendar-view",Qm);P("social-post-comments-panel",Xm);P("social-post-publish-panel",sh);P("social-post-editor-view",ih);P("social-posts-list-view",ah);vp(e=>e==="lc-accordion"?import("./accordion-PBDAT7HP.js").then(t=>P("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-LP6R3FUD.js").then(t=>P("lc-checkbox",t.default)):e==="lc-color-picker"?import("./color-picker-245HRXZL.js").then(t=>P("lc-color-picker",t.default)):e==="lc-file-upload"?import("./file-upload-Z2N5CHW5.js").then(t=>P("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-TCKPTSZQ.js").then(t=>P("lc-week-hours",t.default)):Promise.resolve());var ch=Symbol("light.jsonSchema"),ew=new Set(["string","number","integer","boolean","array","object","null"]),tw=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),sw=new Set([...tw,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),Qe=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),qr=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),nw=(e,t)=>{switch(t){case"null":return e===null;case"object":return Qe(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},Wr=(e,t)=>e?`${e}.${t}`:t,rw=(e,t)=>`${e}[${t}]`,be=(e,t,s)=>({code:t,message:e?`${e}: ${s}`:s}),Hr=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((i,o)=>Hr(i,t[o]));let s=e,n=t,r=Object.keys(s);return r.length!==Object.keys(n).length?!1:r.every(i=>qr(n,i)&&Hr(s[i],n[i]))},lh=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},iw=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},ow=e=>{switch(e){case"string":return d.string();case"number":case"integer":return d.number();case"boolean":return d.boolean();case"array":return d.array();case"object":return d.object();default:return d.any()}},pn=(e,t)=>{if(!Qe(e))return{problem:`schema must be an object at ${t}`};let s=e;for(let E of Object.keys(s))if(!sw.has(E))return{problem:`unsupported keyword ${E} at ${t}`};for(let E of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let N=s[E];if(N!==void 0&&!(typeof N=="number"&&Number.isFinite(N)))return{problem:`malformed ${E} at ${t}`}}if(typeof s.multipleOf=="number"&&s.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let E of["minLength","maxLength","minItems","maxItems"]){let N=s[E];if(N!==void 0&&!(typeof N=="number"&&Number.isInteger(N)&&N>=0))return{problem:`malformed ${E} at ${t}`}}let n=null;if(s.pattern!==void 0){if(typeof s.pattern!="string")return{problem:`malformed pattern at ${t}`};try{n=new RegExp(s.pattern)}catch(E){let N=E instanceof Error?E.message:String(E);return{problem:`pattern at ${t} does not compile: ${N}`}}}let r=null;if(s.type!==void 0){if(typeof s.type=="string")r=[s.type];else if(Array.isArray(s.type)){let E=s.type;if(!E.every(N=>typeof N=="string"))return{problem:`malformed type at ${t}`};r=E}else return{problem:`malformed type at ${t}`};if(r.length===0)return{problem:`malformed type at ${t}`};for(let E of r)if(!ew.has(E))return{problem:`unsupported type "${E}" at ${t}`}}let i=!1;if(s.nullable!==void 0){if(typeof s.nullable!="boolean")return{problem:`malformed nullable at ${t}`};i=s.nullable}let o=i||r!==null&&r.includes("null"),a=null,c;if(s.properties!==void 0){if(!Qe(s.properties))return{problem:`malformed properties at ${t}`};a=[],c={};for(let[E,N]of Object.entries(s.properties)){let V=pn(N,`${t}.properties.${E}`);if("problem"in V)return V;a.push([E,V]),c[E]=V.descriptor}}let u=null;if(s.required!==void 0){if(!Array.isArray(s.required))return{problem:`malformed required at ${t}`};let E=s.required;if(!E.every(N=>typeof N=="string"))return{problem:`malformed required at ${t}`};u=E}let p=null;if(s.enum!==void 0){if(!Array.isArray(s.enum))return{problem:`malformed enum at ${t}`};p=s.enum}let b=qr(s,"const"),f=s.const,y=null;if(s.items!==void 0){if(Array.isArray(s.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!Qe(s.items))return{problem:`malformed items at ${t}`};let E=pn(s.items,`${t}.items`);if("problem"in E)return E;y=E}let w=null;if(s.additionalProperties!==void 0)if(typeof s.additionalProperties=="boolean")w=s.additionalProperties;else if(Qe(s.additionalProperties)){let E=pn(s.additionalProperties,`${t}.additionalProperties`);if("problem"in E)return E;w=E}else return{problem:`malformed additionalProperties at ${t}`};let A=E=>{let N=s[E];if(N===void 0)return{nodes:null,problem:null};if(!Array.isArray(N))return{nodes:null,problem:`malformed ${E} at ${t}`};let V=N,ie=[];for(let ce=0;ce<V.length;ce+=1){let yt=pn(V[ce],`${t}.${E}[${ce}]`);if("problem"in yt)return{nodes:null,problem:yt.problem};ie.push(yt)}return{nodes:ie,problem:null}},I=A("anyOf");if(I.problem)return{problem:I.problem};let m=A("oneOf");if(m.problem)return{problem:m.problem};let h=A("allOf");if(h.problem)return{problem:h.problem};let g=s.minimum,x=s.maximum,T=s.exclusiveMinimum,C=s.exclusiveMaximum,S=s.multipleOf,R=s.minLength,W=s.maxLength,q=s.minItems,ke=s.maxItems,se=new Set(a?a.map(([E])=>E):[]),ee=(E,N)=>{if(r!==null&&!r.some(V=>nw(E,V))&&!(i&&E===null))return be(N,"type",`must be ${iw(r)}`);if(b&&!Hr(E,f))return be(N,"const",`must equal ${lh(f)}`);if(p!==null&&!p.some(V=>Hr(E,V)))return be(N,"enum",`must be one of ${lh(p)}`);if(typeof E=="string"){let V=[...E].length;if(R!==void 0&&V<R)return be(N,"minLength",`must be at least ${R} characters`);if(W!==void 0&&V>W)return be(N,"maxLength",`must be at most ${W} characters`);if(n!==null&&!n.test(E))return be(N,"pattern",`must match ${n}`)}if(typeof E=="number"&&Number.isFinite(E)){if(g!==void 0&&E<g)return be(N,"minimum",`must be at least ${g}`);if(x!==void 0&&E>x)return be(N,"maximum",`must be at most ${x}`);if(T!==void 0&&E<=T)return be(N,"exclusiveMinimum",`must be greater than ${T}`);if(C!==void 0&&E>=C)return be(N,"exclusiveMaximum",`must be less than ${C}`);if(S!==void 0){let V=E/S;if(Math.abs(V-Math.round(V))>1e-9)return be(N,"multipleOf",`must be a multiple of ${S}`)}}if(Array.isArray(E)){if(q!==void 0&&E.length<q)return be(N,"minItems",`must have at least ${q} items`);if(ke!==void 0&&E.length>ke)return be(N,"maxItems",`must have at most ${ke} items`);if(y!==null)for(let V=0;V<E.length;V+=1){let ie=y.check(E[V],rw(N,V));if(ie)return ie}}if(Qe(E)){if(u!==null){for(let V of u)if(!qr(E,V))return be(Wr(N,V),"required","required")}if(a!==null){for(let[V,ie]of a)if(qr(E,V)){let ce=ie.check(E[V],Wr(N,V));if(ce)return ce}}if(w!==null&&w!==!0){for(let V of Object.keys(E))if(!se.has(V)){if(w===!1)return{code:"additionalProperties",message:N?`${N}: extra key: ${V}`:`extra key: ${V}`};let ie=w.check(E[V],Wr(N,V));if(ie)return ie}}}if(I.nodes!==null&&!I.nodes.some(ie=>ie.check(E,N)===null))return be(N,"anyOf","must match at least one schema in anyOf");if(m.nodes!==null){let V=m.nodes.filter(ie=>ie.check(E,N)===null).length;if(V!==1)return be(N,"oneOf",`must match exactly one schema in oneOf (matched ${V})`)}if(h.nodes!==null)for(let V of h.nodes){let ie=V.check(E,N);if(ie)return ie}return null},le={nullable:o,customValidator:E=>{let N=ee(E,"");return N?[N.code,N.message]:[null,E]}},Oe=r===null?null:r.filter(E=>E!=="null"),Pe;if(Oe===null||Oe.length===0)Pe=d.any(le);else if(Oe.length===1){let E=Oe[0];switch(E){case"string":Pe=d.string(le);break;case"number":case"integer":Pe=d.number({...le,...g!==void 0?{min:g}:{},...x!==void 0?{max:x}:{},...E==="integer"?{integer:!0}:{}});break;case"boolean":Pe=d.boolean(le);break;case"array":Pe=d.array({...le,...y!==null?{itemType:y.descriptor}:{}});break;case"object":Pe=d.object({...le,...c!==void 0?{props:c}:{}});break;default:Pe=d.any(le)}}else Pe=d.union({...le,types:Oe.map(E=>ow(E))});return{descriptor:aw(Pe,s),check:ee}},aw=(e,t)=>{let s=t;try{s=structuredClone(t)}catch{s=t}return Object.defineProperty(e,ch,{value:s,enumerable:!0,configurable:!0}),e},oa=e=>{let t=pn(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},dh=(e,t)=>{let s=oa(e);if("problem"in s)return{ok:!1,problem:s.problem};let n=s.type.validate(t);return n.valid?{ok:!0,value:n.value}:{ok:!1,problem:typeof n.details=="string"?n.details:n.error??"invalid"}},aa=e=>Qe(e)&&"$type"in e,vs=e=>Qe(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,lw=e=>{try{return structuredClone(e)}catch{return e}},cw=(e,t)=>{let s={...e};return typeof t.title=="string"&&(s.title=t.title),typeof t.description=="string"&&(s.description=t.description),s},dw=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,la=(e,t)=>{let s={},n=[];for(let[r,i]of Object.entries(e)){let o=ja(i),a=Kr(o,Wr(t,r));if(vs(a))return{problem:a.problem};s[r]=a,o.required===!0&&n.push(r)}return{properties:s,required:n}},uw=(e,t)=>{if(aa(e))return Kr(e,t);if(Qe(e)){let s=la(e,t);return vs(s)?s:{type:"object",properties:s.properties,...s.required.length>0?{required:s.required}:{}}}return{problem:`malformed itemType at ${t}`}},Kr=(e,t)=>{if(!aa(e))return{problem:`descriptor must be an object at ${t}`};let s=e,n=s[ch];if(n!==void 0)return lw(n);if(s.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(s.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(s.fieldType==="file"||s.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof s.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let r;switch(s.$type){case"any":r={};break;case"string":r={type:"string"},Array.isArray(s.enum)&&(r.enum=[...s.enum]);break;case"number":r={type:s.integer===!0?"integer":"number"},typeof s.min=="number"&&(r.minimum=s.min),typeof s.max=="number"&&(r.maximum=s.max);break;case"boolean":r={type:"boolean"};break;case"array":{if(r={type:"array"},s.itemType!==void 0){let o=uw(s.itemType,`${t}.items`);if(vs(o))return o;r.items=o}typeof s.minItems=="number"&&(r.minItems=s.minItems),typeof s.maxItems=="number"&&(r.maxItems=s.maxItems);break}case"object":{if(r={type:"object"},s.props!==void 0){if(!Qe(s.props))return{problem:`malformed props at ${t}`};let o=la(s.props,`${t}.properties`);if(vs(o))return o;r.properties=o.properties,o.required.length>0&&(r.required=o.required)}break}case"union":{let o=Array.isArray(s.types)?s.types:[],a=[];for(let c=0;c<o.length;c+=1){let u=Kr(o[c],`${t}.anyOf[${c}]`);if(vs(u))return u;a.push(u)}r={anyOf:a};break}default:return{problem:`unsupported type "${String(s.$type)}" at ${t}`}}let i=cw(r,s);return s.nullable===!0?dw(i):i},uh=e=>{if(aa(e))return Kr(e,"$");if(Qe(e)){let t=la(e,"$.properties");return vs(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var pw=/^[A-Za-z0-9_.-]{1,128}$/,mw=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),fh=globalThis,ws=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),ph=e=>ws(e)&&typeof e.$type=="string",gh=e=>ws(e)&&typeof e.registerTool=="function",bh=e=>ws(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,hw=()=>{let e=fh.document;if(!ws(e))return null;let t=e.modelContext;return gh(t)?t:null},fw=()=>{let e=fh.window;if(!ws(e))return null;let t=e.toolManager;return gh(t)?t:null},gw=()=>{let e=fw();if(e!==null)return{kind:"v2",registerTool:(s,n)=>e.registerTool(s,n)};let t=hw();return t!==null?{kind:"v1",registerTool:(s,n)=>t.registerTool(s,n)}:null};var mh=(e,t,s)=>{let n=uh(e);if(bh(n))throw new Error(`webmcp: tool "${t}" has ${s} JSON Schema cannot express: ${n.problem}`);return n},hh=(e,t,s)=>{if(ws(e)&&!ph(e)){let n=Object.keys(e),r=Object.values(e);if(!(r.some(ph)||r.length>0&&!n.some(o=>mw.has(o)))){let o=oa(e);if(bh(o))throw new Error(`webmcp: tool "${t}" has ${s} schema that cannot be checked: ${o.problem}`);return mh(o.type,t,s)}}return mh(e,t,s)},bw=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},yw=e=>{if(typeof e.name!="string"||!pw.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=hh(e.input,e.name,"an input"),s=e.output===void 0?void 0:hh(e.output,e.name,"an output"),n=bw(e.annotations),r=async(a,c)=>{let u=dh(t,a);if(!u.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${u.problem}`);return await e.execute(a,{signal:c?.signal??new AbortController().signal})},i={name:e.name,description:e.description,inputSchema:t,execute:r};e.title!==void 0&&(i.title=e.title),s!==void 0&&(i.outputSchema=s),n!==void 0&&(i.annotations=n);let o={description:e.description,inputSchema:t,outputSchema:s??{}};return e.title!==void 0&&(o.title=e.title),n!==void 0&&(o.annotations=n),{v1:i,v2:{name:e.name,naturalLanguageProperties:o,execute:r}}},yh=(e,t={})=>{let s=gw();if(s===null)return()=>{};let n=e.map(o=>yw(o)),r=n.map(()=>new AbortController),i=()=>{for(let o of r)o.abort()};t.signal?.aborted?i():t.signal?.addEventListener("abort",i,{once:!0});for(let o=0;o<n.length;o+=1){let a=r[o],c=s.kind==="v2"?n[o].v2:n[o].v1;a.signal.aborted||s.registerTool(c,{signal:a.signal})}return i};var vw=20,Yr=e=>e!==null&&typeof e=="object"?e:{},Ht=(e,t)=>{let s=e[t];return typeof s=="string"?s:""},ww=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],Gr=e=>e.status==="posted"&&e.postedAt||e.scheduledAt,vh=e=>({id:e.id,title:e.title,status:e.status,format:e.format,at:Gr(e),profileIds:e.profileIds}),wh=(e,t,s=Date.now())=>[{name:"week",title:"The week",description:"The current week's posts and its open posting slots.",input:{},annotations:{readOnly:!0},execute:()=>{let n=ge(new Date(s).toISOString()),r=Date.parse(n.from),i=Date.parse(n.to),o=e.posts.filter(u=>{let p=Gr(u),b=p===null?Number.NaN:Date.parse(p);return Number.isFinite(b)&&b>=r&&b<i}),a=o.map(u=>{let p=Date.parse(Gr(u));return{date:Ue(p),time:bs(p)}}),c=n.days.flatMap(u=>Do(u.date,a,null).map(p=>({date:u.date,time:p})));return{start:n.start,end:n.end,days:n.days,posts:o.map(u=>{let p=Date.parse(Gr(u));return{...vh(u),date:Ue(p),time:bs(p)}}),slots:c}}},{name:"find_posts",title:"Find posts",description:"Search the person's posts by title, caption or tag.",input:{query:d.string({required:!0})},annotations:{readOnly:!0},execute:n=>{let r=Ht(Yr(n),"query").trim().toLowerCase();return{posts:e.posts.filter(o=>{let a=[o.title,o.body??"",...o.tags??[]].join(" ").toLowerCase();return r.length===0||a.includes(r)}).slice(0,vw).map(vh)}}},{name:"draft_post",title:"Draft a post",description:"Create a draft post with a caption, optional media and an optional scheduled time.",input:{caption:d.string({required:!0}),media:d.array({itemType:d.string()}),at:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async n=>{let r=Yr(n),i=Ht(r,"caption"),o=Ht(r,"at").trim(),a=i.split(`
`).map(p=>p.trim()).find(Boolean)?.slice(0,80)||"Untitled post",c=e.newPost({title:a,body:i,assets:ww(r.media),status:"draft",...o.length>0?{scheduledAt:o}:{}}),u=await e.savePost(c);return{id:u.id,status:u.status,at:u.scheduledAt??null}}},{name:"schedule_post",title:"Schedule a post",description:"Schedule an existing post at a time.",input:{id:d.string({required:!0}),at:d.string({required:!0})},annotations:{readOnly:!1,consequential:!0},execute:async n=>{let r=Yr(n),i=Ht(r,"id").trim(),o=Ht(r,"at").trim(),a=e.posts.find(u=>u.id===i);if(a===void 0)throw new Error(`Posts has no post "${i}".`);let c=await e.savePost({...a,status:"scheduled",scheduledAt:o});return{id:c.id,status:c.status,at:c.scheduledAt??o}}},{name:"add_idea",title:"Add an idea",description:"Add an idea to the planning board, with an optional note.",input:{title:d.string({required:!0}),note:d.string()},annotations:{readOnly:!1,consequential:!1},execute:async n=>{let r=Yr(n),i=t.newIdea({title:Ht(r,"title").trim(),body:Ht(r,"note")}),o=await t.saveIdea(i);return{id:o.id,title:o.title,stage:o.stage}}}];var xh=Ze({name:"tools",connected(){this.$own(yh(wh(_,K)))}});var $h={"/":{name:"posts-home",title:"Posts",view:"posts-page"},"/social":{name:"posts",title:"Posts",view:"posts-page"},"/social/calendar":{name:"posts-calendar",title:"Calendar",view:"calendar-page"},"/social/accounts":{name:"posts-accounts",title:"Accounts",view:"accounts-page"},"/social/account/:id":{name:"posts-account",title:"Account",view:"account-page"},"/social/post/:id":{name:"posts-post",title:"Post",view:"post-page"},"/planning":{name:"posts-ideas",title:"Ideas",view:"ideas-page"},"/planning/idea/:id":{name:"posts-idea",title:"Idea",view:"idea-page"},"/planning/hooks":{name:"posts-hooks",title:"Ideas",view:"ideas-page"},"/planning/strategy":{name:"posts-strategy",title:"Strategy",view:"strategy-page"},"/planning/strategy/:id":{name:"posts-strategy-doc",title:"Strategy",view:"strategy-page"},"/series":{name:"posts-series",title:"Series",view:"series-page"},"/series/new":{name:"posts-series-new",title:"Series",view:"series-editor-page"},"/series/edit/:id":{name:"posts-series-editor",title:"Series",view:"series-editor-page"},"/series/:id":{name:"posts-series-detail",title:"Series",view:"series-page"},"/insights":{name:"posts-insights",title:"Results",view:"results-page"},"/insights/results":{name:"posts-results",title:"Results",view:"results-page"},"/insights/reviews":{name:"posts-reviews",title:"Reviews",view:"reviews-page"},"/insights/goals":{name:"posts-goals",title:"Goals",view:"goals-page"},"/insights/log":{name:"posts-log",title:"Log metrics",view:"log-page"}};var ca=class extends j.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-account-view .uri=${`social://account/${this.id}`}></social-account-view></div>`}};j.register("account-page",ca);var Ee=()=>{let e=Cs.value;if(e===null)return"";let t=new URLSearchParams(e.query).toString();return t===""?e.path:`${e.path}?${t}`};var da=class extends j{render(){return l`<div class="posts-page"><social-accounts-view .uri=${Ee()}></social-accounts-view></div>`}};j.register("accounts-page",da);var xw=()=>{let e=document.getElementById("posts-dialogs");return e===null&&(e=document.createElement("div"),e.id="posts-dialogs",document.body.append(e)),e},kh=()=>{let e=bi.value,t=xw();if(e===null){t.replaceChildren();return}let s=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="posts-dialog-title">${s?"Confirm":"Enter a value"}</h2>
      <p class="posts-dialog-text"></p>
      ${s?"":'<input class="posts-dialog-input" type="text" />'}
      <div slot="footer" class="posts-dialog-actions">
        <lc-button class="posts-dialog-cancel">Cancel</lc-button>
        <lc-button class="posts-dialog-confirm" variant="${s&&e.danger?"danger":"primary"}">${s?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let n=t.querySelector(".posts-dialog-text");n!==null&&(n.textContent=e.text);let r=t.querySelector(".posts-dialog-input");r!==null&&e.kind==="prompt"&&(r.value=e.value,r.placeholder=e.placeholder);let i=t.querySelector("lc-modal");i!==null&&(i.open=!0);let o=()=>{s?z.settle(!0):z.settle(r===null?e.value:r.value)},a=()=>z.settle(s?!1:null);t.querySelector(".posts-dialog-cancel")?.addEventListener("click",a),t.querySelector(".posts-dialog-confirm")?.addEventListener("click",o),t.querySelector("lc-modal")?.addEventListener("modal-close",a),r!==null&&r.addEventListener("keydown",c=>{c.key==="Enter"&&o()}),r?.focus()},_h=!1,Sh=()=>{_h||(_h=!0,bi.subscribe(kh),kh())};Sh();var Ah=[{path:"/social/calendar",name:"Calendar",icon:"calendar-days"},{path:"/social",name:"Posts",icon:"send",match:["/social/post"]},{path:"/planning",name:"Ideas",icon:"lightbulb",match:["/planning"]},{path:"/series",name:"Series",icon:"repeat",match:["/series"]},{path:"/insights/results",name:"Results",icon:"chart-line",match:["/insights"]},{path:"/social/accounts",name:"Accounts",icon:"at-sign"}],xs=e=>typeof e?.name=="string"?e.name:"",Th=(e,t=[])=>{let s=Cs.value?.path??"";return s===e||e==="/social"&&s==="/"?!0:t.some(n=>s===n||s.startsWith(`${n}/`))},ua=class extends j{render(){let t=Cs.value,s=xs(t).startsWith("posts-post")||xs(t).startsWith("posts-idea")||xs(t).startsWith("posts-series-editor")||xs(t).startsWith("posts-series-new")||xs(t).startsWith("posts-account")||xs(t).startsWith("posts-strategy");return l`
      <main class="posts-app ${s?"editing":"browsing"}">
        <aside class="posts-nav" aria-label="Posts">
          <div class="posts-brand">Posts</div>
          <nav class="posts-places">
            ${Ah.map(n=>l`
              <button class="posts-place ${Th(n.path,n.match)?"on":""}" @click=${()=>Jt(n.path)}>
                <lc-icon name=${n.icon} size="16"></lc-icon>
                <span>${n.name}</span>
              </button>`)}
          </nav>
        </aside>
        <header class="posts-bar">
          <button class="posts-title" aria-label="Posts" @click=${()=>Jt("/social")}>Posts</button>
          <span class="posts-spacer"></span>
          <button class="posts-link" @click=${()=>Jt("/social")}>Posts</button>
          <button class="posts-link" @click=${()=>Jt("/social/calendar")}>Calendar</button>
        </header>
        <section class="posts-body"><app-container></app-container></section>
        <nav class="posts-tabs" aria-label="Posts">
          ${Ah.map(n=>l`
            <button class="posts-tab ${Th(n.path,n.match)?"on":""}" @click=${()=>Jt(n.path)}>
              <lc-icon name=${n.icon} size="18"></lc-icon>
              <span>${n.name}</span>
            </button>`)}
        </nav>
      </main>
    `}};j.register("app-root",ua);var pa=class extends j{render(){return l`<div class="posts-page"><social-calendar-view .uri=${Ee()}></social-calendar-view></div>`}};j.register("calendar-page",pa);var ma=class extends j{render(){return l`<div class="posts-page"><insights-goals-view .uri=${Ee()}></insights-goals-view></div>`}};j.register("goals-page",ma);var ha=class extends j.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-idea-editor .id=${this.id}></planning-idea-editor></div>`}};j.register("idea-page",ha);var fa=class extends j{render(){return l`<div class="posts-page"><planning-ideas-view></planning-ideas-view></div>`}};j.register("ideas-page",fa);var y2=k({tag:"library-asset-picker-modal",props:{open:d.boolean({defaultValue:!1}),multi:d.boolean({defaultValue:!1}),_busy:!1},events:{pick:d.object({uri:d.string(),uris:d.array()}),close:d.object({})},updated({changedProps:e}){if(e.has("open")&&this.open)return this._choose()},async _choose(){if(!this._busy){this._busy=!0;try{let e=await Nu();if(e.length===0){this.$emit("close",{});return}this.$emit("pick",this.multi?{uris:e.map(t=>t.uri)}:{uri:e[0].uri})}finally{this._busy=!1}}},render(){return l`<lc-modal ?open=${this.open} variant="sheet" size="sm" @close=${()=>this.$emit("close",{})}>
      <h2 slot="header">Choose media</h2>
      <p>${this._busy?"Choosing from the library\u2026":"The library is not connected."}</p>
    </lc-modal>`}});var ga=class extends j{render(){return l`<div class="posts-page"><insights-journal-view .uri=${Ee()}></insights-journal-view></div>`}};j.register("log-page",ga);var ba=class extends j.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-post-editor-view .uri=${`social://post/${this.id}`}></social-post-editor-view></div>`}};j.register("post-page",ba);var ya=class extends j{render(){return l`<div class="posts-page"><social-posts-list-view .uri=${Ee()}></social-posts-list-view></div>`}};j.register("posts-page",ya);var va=class extends j{render(){return l`<div class="posts-page"><insights-results-view .uri=${Ee()}></insights-results-view></div>`}};j.register("results-page",va);var wa=class extends j{render(){return l`<div class="posts-page"><insights-reviews-view .uri=${Ee()}></insights-reviews-view></div>`}};j.register("reviews-page",wa);var xa=class extends j.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-editor .id=${this.id}></series-editor></div>`}};j.register("series-editor-page",xa);var $a=class extends j.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-list-view .id=${this.id}></series-list-view></div>`}};j.register("series-page",$a);var ka=class extends j.props({id:d.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-strategy-view .id=${this.id}></planning-strategy-view></div>`}};j.register("strategy-page",ka);var $w={app:zu,models:[],seeds:[],controllers:[{name:"insights",controller:te},{name:"planning",controller:K},{name:"series",controller:Y},{name:"social",controller:_},{name:"studio",controller:U},{name:"tools",controller:xh}],routes:$h,views:["account-page","accounts-page","app-root","calendar-page","dialogs","goals-page","idea-page","ideas-page","library-picker","log-page","post-page","posts-page","results-page","reviews-page","series-editor-page","series-page","strategy-page"]},Ih=$w;var kw=(e,t,s,n)=>import("./indexeddb-P4NXBGVB.js").then(async r=>{Ka("indexeddb")||Wa("indexeddb",r.default);let i=Ha("indexeddb",{name:e,appStore:t,version:1,models:s,isDefaultAdapter:n});return await i.init(),i}),Qr=class extends Za{name="indexeddb";open(t,s,n,r,i){return kw(n.length>0?n:i?t.name:t.name+":"+s,s,r,i)}};async function _a(e,t,s,n,r){if(r.length===0)return n;let i=Xe(t,s);if(!i)return ut.emit({type:"model_not_found",model:s}),n;let o=[];for(let a of r){let c=pi(i,a);if(!c){ut.emit({type:"relationship_not_found",model:s,relationship:a});continue}if(!c.relationship){ut.emit({type:"not_a_relationship",model:s,field:a});continue}try{o.push([a,await _w(e,t,s,n,a,c)])}catch(u){Os.emit({type:"relationship_load_failed",model:s,relationship:a,error:u}),o.push([a,c.many?[]:null])}}return De([...Object.entries(n),...o])}async function Dh(e,t,s,n,r){if(!r||r.length===0||!n||n.length===0)return n;let i=Xe(t,s);if(!i)return n;let o=[],a=[];for(let u of r){let p=pi(i,u);p?.polymorphic&&p?.relationship==="belongs"?o.push(u):a.push(u)}let c=n.map(u=>De(Object.entries(u)));if(a.length>0){let u=[];for(let p of c)u.push(_a(e,t,s,p,a));c=await Promise.all(u)}for(let u of o){let p=`${u}Type`,b=[];for(let y=0;y<c.length;y++)b.push(null);let f=new Map;for(let y=0;y<c.length;y++){let w=c[y],A=w[p],I=wt(w[u]);if(!A||!I||!Xe(t,A))continue;let m=f.get(A);m===void 0&&(m=new Map,f.set(A,m));let h=String(I),g=m.get(h);g===void 0?m.set(h,[y]):g.push(y)}await Promise.all([...f.entries()].map(async([y,w])=>{let A=await e.getAll(y,{where:{id:{in:[...w.keys()]}}});for(let I of A)for(let m of w.get(String(I.id))??[])b[m]=I})),c=c.map((y,w)=>{let A=[u,b[w]];return De([...Object.entries(y),A])})}return c}async function _w(e,t,s,n,r,i){let{relationship:o,targetModel:a,many:c,polymorphic:u}=i;if(o==="belongs"&&u){let f=wt(n[r]);if(!f)return null;let y=`${r}Type`,w=n[y];return w?Xe(t,w)?e.get(w,f):(ut.emit({type:"polymorphic_model_not_found",model:s,field:r,targetModel:w}),null):(ut.emit({type:"polymorphic_type_missing",model:s,field:r,typeField:y}),null)}let p=a;if(o==="belongs"){let f=wt(n[r]);return f?e.get(p,f):null}if(o==="belongs_many"){let f=n[r];return!Array.isArray(f)||f.length===0?[]:e.getAll(p,{where:{id:{in:f.map(wt)}}})}return o==="many"?e.getAll(p,{where:mi(s,n,i)}):o==="one"?(await e.getAll(p,{where:mi(s,n,i),limit:1}))[0]??null:(ut.emit({type:"unknown_relationship_type",relationship:i.relationship}),c?[]:null)}var Jr=e=>e===void 0?{}:e,Zr=e=>e,Eh=e=>({[rn]:async({model:t,id:s,opts:n})=>{let r=Jr(n);return await e().get(t,s??r.where??null,r)},[on]:async({model:t,opts:s})=>await e().query(t,Jr(s)),[Er]:async({model:t,opts:s})=>await e().count(t,Jr(s)),[Cr]:async({model:t,where:s})=>await e().exists(t,s),[Mr]:async({model:t,fields:s,opts:n})=>await e().facets(t,s,Jr(n)),[Or]:async({model:t,row:s,opts:n})=>await e().add(t,s,Zr(n)),[Pr]:async({model:t,rows:s,opts:n})=>await e().addMany(t,s,Zr(n)),[an]:async({model:t,id:s,patch:n,opts:r})=>await e().edit(t,s,n,Zr(r)),[Rr]:async({model:t,id:s,opts:n})=>await e().remove(t,s,Zr(n)),[Lr]:async({model:t,where:s})=>await e().removeAll(t,s)}),Sa=e=>{let t=Eh(()=>e);return(s,n,r={})=>t[s]({model:n,...r})};var Sw=e=>typeof e=="string"||typeof e=="number",Ch=e=>Object.fromEntries(Object.entries(e)),Aa=(e,t,s,n)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(s,n)},Mh=(e,t)=>{let s=e instanceof Error?e:new Error(String(e));return Reflect.set(s,"index",t),s},Oh=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),Xr=e=>e===void 0?{}:e,ei=e=>e===void 0?{}:e,Aw=(...e)=>De(e.flatMap(t=>Object.entries(t)));function Ph({models:e,databases:t={},defaultAdapter:s="indexeddb",changed:n=r=>Ms.emit(r)}){let r=n??(()=>{}),i=new Map,o=new Map,a=()=>{o.clear();for(let[g,x]of Object.entries(e)){if(g.startsWith("$"))continue;let T=x.$extension?`ext:${x.$extension}`:x.$store||s,C=Xe(t,T);C||console.warn(`[store] no "${T}" database for model "${g}"; using "${s}"`),i.set(g,C?T:s)}},c=g=>{let x=i.get(g),T=x?Xe(t,x):void 0;if(!T)throw new Error(`Model "${g}" is not mapped to any database. Registered models: ${[...i.keys()].join(", ")}`);return T},u=g=>{let x=b(g)?.$shadow;return x?Xe(t,x)??null:null},p=g=>{let x=o.get(g);if(x)return x;let T=b(g),C=c(g);for(let S of Ya(T))C=S(C,{model:g,schema:T,store:h,shadow:u(g),changed:r});return o.set(g,C),C},b=g=>Xe(e,g),f=(g,x)=>b(g)?.$hooks?.[x],y=(g,x,T)=>{r({model:g,action:x,row:T})},w=(g,x,T={})=>({model:g,store:h,operation:x,...T}),A=async(g,x,T,C)=>{let S=f(g,x);if(!S)return T;let R=await Aa(x,S,T,C);return R??T},I=async(g,x,T,C)=>{let S=f(g,x);S&&await Aa(x,S,T,C)},m=async(g,x,T)=>{let C=b(g),S=await A(g,"beforeAdd",Ch(x),w(g,"add",{importing:!!T.importing})),R=p(g),W=R.nextId,q=$m(C,S,typeof W=="function"?()=>W.call(R,g,S):null);return Xo(C,g,km(e,g,q))},h={models:e,databases:t,defaultAdapter:s,adapterFor:p,baseAdapterFor:c,shadowFor:u,addDatabase(g,x){t[g]=x,a()},addModels(g){for(let x of Object.keys(g))x in e||(e[x]=g[x]);a()},supportsOperator(g,x){let T=p(g),C=T.supportsOperator;return typeof C=="function"?C.call(T,x):!1},async get(g,x,T){let C=T===void 0?{}:T,S=p(g),R=null,W=C.locale?{locale:C.locale}:{};if(Sw(x))R=await S.get(g,x,W);else if(x&&typeof x=="object"){let ke={where:x,order:C.order,limit:1,total:!1};C.locale&&(ke.locale=C.locale);let{rows:se}=await S.query(g,ke),ee=se[0]??null;R=ee;let re=b(g)?.$heavy??[];ee&&re.some(le=>!(le in ee))&&(R=await S.get(g,ee.id,W)??ee)}if(!R)return null;let q=C.includes??[];return q.length&&(R=await _a(h,e,g,R,q)),C.fields?.length?Ja([R],[...C.fields,...q])[0]:R},async query(g,x){let T=Xr(x);Ga(T);let{includes:C}=T,S=Oh(T,"includes"),{rows:R,total:W}=await p(g).query(g,S);return{rows:C?.length?await Dh(h,e,g,R,C):R,total:W}},async getAll(g,x){let T=Ch(Xr(x));return T.total=!1,(await h.query(g,T)).rows},async count(g,x){let T=Xr(x);return T.locale===void 0?p(g).count(g,T.where):p(g).count(g,T.where,{locale:T.locale})},async exists(g,x){let T=p(g),C=T.exists;return typeof C=="function"?C.call(T,g,x):await T.count(g,x)>0},async facets(g,x,T){let C=p(g),S=C.facets;return typeof S=="function"?S.call(C,g,x,Xr(T)):{}},async add(g,x,T){let C=ei(T),S=await m(g,x,C),R=await p(g).insert(g,S,C);return y(g,"add",R),await I(g,"afterAdd",R,w(g,"add",{importing:!!C.importing})),R},async addMany(g,x,T){let C=ei(T),S=p(g),R=[];for(let[se,ee]of x.entries())try{R.push(await m(g,ee,C))}catch(re){throw Mh(re,se)}let W=[],q=S.insertMany;if(typeof q=="function")W=await q.call(S,g,R,C);else for(let[se,ee]of R.entries())try{W.push(await S.insert(g,ee,C))}catch(re){throw Mh(re,se)}let ke=w(g,"add",{importing:!!C.importing});for(let se of W)y(g,"add",se);for(let se of W)await I(g,"afterAdd",se,ke);return W},async edit(g,x,T,C){let S=ei(C),R=b(g),W=p(g),q=w(g,"edit",{id:x}),ke=await A(g,"beforeEdit",Aw(Nr(R,xm(R,T)),{id:x}),q),se=await W.get(g,x);if(!se)throw new Error(`Record ${x} not found in model "${g}"`);let ee=await Xo(R,g,_m(e,g,se,ke,x)),re=Oh(ke,"id"),le;S.importing!==void 0?le=S.direct!==void 0?{importing:S.importing,direct:S.direct,patch:re}:{importing:S.importing,patch:re}:le=S.direct!==void 0?{direct:S.direct,patch:re}:{patch:re};let Oe=await W.update(g,ee,le);return y(g,"edit",Oe),await I(g,"afterEdit",Oe,q),Oe},async remove(g,x,T){let C=ei(T),S=p(g),R=w(g,"remove",{id:x}),W=f(g,"beforeRemove"),q=W||f(g,"afterRemove")?await S.get(g,x):null;return W&&await Aa("beforeRemove",W,q,R)===!1?!1:(await S.delete(g,x,C),y(g,"remove",q??{id:x}),await I(g,"afterRemove",q,R),!0)},async removeAll(g,x){let T=await h.getAll(g,{where:x,fields:["id"]}),C=0;for(let S of T)await h.remove(g,S.id)&&(C+=1);return C},async truncate(g){let x=p(g),T=x.truncate;typeof T=="function"&&await T.call(x,g)},async runAfterAdd(g,x){await I(g,"afterAdd",x,w(g,"add"))},async exportData(){let g={};for(let x of i.keys())g[x]=(await c(x).query(x,{})).rows;return g},async importData(g){for(let[x,T]of Object.entries(g)){if(!i.has(x)){console.warn(`[store] import skips "${x}": no such model`);continue}Array.isArray(T)&&T.length&&await h.addMany(x,T,{importing:!0})}},async close(){for(let g of Object.values(t))await g.close()}};return a(),h}var Rh=async(e,t,s=!1)=>{let n=Xa(e),r={};for(let o of el(e,t,s))r[o.store]=await o.type.open(e.app,o.store,o.at,n,o.store==="main");let i=Ph({models:n,databases:r,defaultAdapter:"main"});return Qo({request:Sa(i)}),i};var ti=class{open(t,s,n){return Rh(t,s,n)}};var Lh=(e,t)=>{let s=[],n=0,r=0;for(let i=0;i<e.length;i++){let o=e[i];o==="["||o==="("?n++:o==="]"||o===")"?n--:o===t&&n===0&&(s.push(e.slice(r,i)),r=i+1)}return s.push(e.slice(r)),s},Ta=e=>{if(typeof e!="string"||!e)return null;let t=Lh(e,":"),s=[];for(let p of t){let b=s[s.length-1];b!==void 0&&b.includes("[")&&!Tw(b)?s[s.length-1]=`${b}:${p}`:s.push(p)}let n=s.pop(),r=s;if(n===void 0||n==="")return null;let i=!1;n.startsWith("!")?(i=!0,n=n.slice(1)):n.endsWith("!")&&(i=!0,n=n.slice(0,-1));let o=!1;n.startsWith("-")&&n.length>1&&!n.startsWith("-[")&&(o=!0,n=n.slice(1));let a=n,c=null,u=Lh(n,"/");if(u.length>1){let p=u[u.length-1];(/^\d+(?:\.\d+)?$/.test(p)||/^\[.*\]$/.test(p))&&(c=p.startsWith("[")?p.slice(1,-1):p,a=u.slice(0,-1).join("/"))}return{raw:e,variants:r,important:i,negative:o,base:n,stem:a,modifier:c}},Tw=e=>{let t=0;for(let s of e)s==="["?t++:s==="]"&&t--;return t<=0},$s=e=>{let t="",s=0;for(let n=0;n<e.length;n++){let r=e[n];e.slice(n,n+4).toLowerCase()==="url("&&s++,s>0&&r===")"&&s--,r==="\\"&&e[n+1]==="_"?(t+="_",n++):r==="_"&&s===0?t+=" ":t+=r}return Iw(t)},Iw=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,H=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let s=/^([a-z-]+):(.+)$/.exec(t);return s&&!s[1].startsWith("--")&&Dw.has(s[1])?{type:s[1],value:$s(s[2])}:{type:null,value:$s(t)}},Dw=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var zh=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,Ew=new Set(["transparent","currentColor","inherit"]),Cw=e=>zh.test(e)||Ew.has(e),Mw=e=>zh.test(e),ks=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",Ow=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Pw=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let s=Number(t[1])/Number(t[2])*100;return`${Number(s.toFixed(6))}%`};function gt(e,t={},s={}){let{keywords:n={},fractions:r=!0,arbitraryTypes:i=["length","size","percentage"]}=s;if(n[e]!==void 0)return n[e];if(t[e]!==void 0)return t[e];let o=Ow(e);if(o!==null)return o;if(r){let c=Pw(e);if(c!==null)return c}let a=H(e);return a&&(a.type===null||i.includes(a.type))?a.type===null&&Mw(a.value)&&!a.value.startsWith("var(")?null:a.value:null}var mn=(e,t,s)=>{let n=t===void 0?{}:t;if(n[e]!==void 0)return n[e];let r=H(e);return r?s!==null?s(r.value,r.type):r.value:null},Nh=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},jh=(e,t)=>{if(e[t]!==void 0)return Nh(e[t]);let s=t.split("-");for(let n=s.length-1;n>0;n--){let r=s.slice(0,n).join("-"),i=s.slice(n).join("-"),o=e[r];if(o&&typeof o=="object"&&o[i]!==void 0)return Nh(o[i])}return null},Ia=(e,t)=>{if(t==null)return e;let s=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${s}, transparent)`},si=(e,t,s,n={})=>{let r=jh(n,e),i=r!==null?r:jh(s,e);if(i!==null)return Ia(i,t);let o=H(e);return o&&(o.type==="color"||o.type===null&&Cw(o.value))?Ia(o.value,t):null},_s=(e,t={})=>{let s=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let r=Number(e);if(r<=s*2)return String(r/100)}let n=H(e);return n&&(n.type===null||n.type==="number"||n.type==="percentage")?n.value:null};function Be(e,t={}){let s=t.keywords===void 0?{}:t.keywords;if(s[e]!==void 0)return s[e];if(/^\d+$/.test(e))return e;let n=H(e);return n&&(n.type===null||n.type==="number")?n.value:null}var lt=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,Rw={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},Lw=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),ni=e=>Array.isArray(e)?e.join(","):e,Kt=(e,t)=>{let s=ni(t);return e.map(n=>`${n}:${s}`)},Yt=" > :not([hidden]) ~ :not([hidden])",Nw={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},jw={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},Da=class{constructor(t,s){this.prefix=t,this.fn=s,this.order=0}},v=(e,t)=>new Da(e,t),Fh=e=>{let t=(m,h)=>g=>{if(g.negative&&!h.negative)return null;let x=gt(g.restBase,e.spacing,h);return x===null?null:Kt(m,g.negative?lt(x):x)},s=(m,h)=>g=>{if(g.negative)return null;let x=si(g.restStem,g.modifier,e.colors,h);return x===null?null:Kt(m,x)},n=(m,h,g,x)=>T=>{if(T.negative&&!g.negative)return null;let C=T.restBase===""?"DEFAULT":T.restBase,S=mn(C,h,x);return S===null?null:T.negative?typeof S=="string"?Kt(m,lt(S)):null:Kt(m,S)},r=(m,h,g)=>[v(m,t([h],g)),v(`${m}x`,t([`${h}-left`,`${h}-right`],g)),v(`${m}y`,t([`${h}-top`,`${h}-bottom`],g)),v(`${m}t`,t([`${h}-top`],g)),v(`${m}r`,t([`${h}-right`],g)),v(`${m}b`,t([`${h}-bottom`],g)),v(`${m}l`,t([`${h}-left`],g))],i=m=>h=>{if(h.negative)return null;if(h.restBase==="")return Kt(m,"1px");if(/^\d+(?:\.\d+)?$/.test(h.restBase))return Kt(m,`${h.restBase}px`);let g=H(h.restBase);return g&&(g.type==="length"||g.type==="line-width"||g.type===null&&ks(g.value))?Kt(m,g.value):null},o=(m,h,g)=>x=>{if(x.negative)return null;let T=g?_s(x.restBase):Be(x.restBase);return T===null?null:[`${m}:${h}(${T})`]},a=(m,h)=>g=>{let x=null;if(/^\d+(?:\.\d+)?$/.test(g.restBase))x=`${g.restBase}deg`;else{let T=H(g.restBase);T&&(T.type===null||T.type==="angle")&&(x=T.value)}return x===null?null:(g.negative&&(x=lt(x)),h?[`${m}:${h}(${x})`]:[`${m}:${x}`])},c=m=>{let h=e.fontSize[m.restStem];if(h!==void 0){let x=Array.isArray(h)?h[0]:h,T=Array.isArray(h)?h[1]??null:null,S=(m.modifier!==null?gt(m.modifier,e.spacing):null)??T;return S?[`font-size:${x}`,`line-height:${S}`]:[`font-size:${x}`]}let g=H(m.restBase);return g&&(g.type==="length"||g.type==="absolute-size"||g.type==="relative-size"||g.type===null&&ks(g.value))?[`font-size:${g.value}`]:null},u=m=>h=>{if(h.negative)return null;let g=si(h.restStem,h.modifier,e.colors);return g===null?null:m==="from"?[`--tw-gradient-from:${g}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:m==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${g}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${g}`]},p=[v("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),v("z",m=>{let h=Be(m.restBase,{keywords:{auto:"auto",...e.zIndex}});return h===null?null:[`z-index:${m.negative?lt(h):h}`]}),v("order",m=>{let h=Be(m.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return h===null?null:[`order:${m.negative?lt(h):h}`]}),v("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),v("flex",m=>{let h=H(m.restBase);return h?[`flex:${h.value}`]:null}),v("grow",m=>{let h=Be(m.restBase);return h===null?null:[`flex-grow:${h}`]}),v("shrink",m=>{let h=Be(m.restBase);return h===null?null:[`flex-shrink:${h}`]}),v("grid-cols",m=>{if(m.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(m.restBase))return[`grid-template-columns:repeat(${m.restBase}, minmax(0, 1fr))`];let h=H(m.restBase);return h?[`grid-template-columns:${h.value}`]:null}),v("grid-rows",m=>{if(m.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(m.restBase))return[`grid-template-rows:repeat(${m.restBase}, minmax(0, 1fr))`];let h=H(m.restBase);return h?[`grid-template-rows:${h.value}`]:null}),v("col-span",m=>m.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(m.restBase)?[`grid-column:span ${m.restBase} / span ${m.restBase}`]:null),v("col-start",m=>{let h=Be(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-column-start:${h}`]}),v("col-end",m=>{let h=Be(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-column-end:${h}`]}),v("col",m=>{if(m.restBase==="auto")return["grid-column:auto"];let h=H(m.restBase);return h?[`grid-column:${h.value}`]:null}),v("row-span",m=>m.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(m.restBase)?[`grid-row:span ${m.restBase} / span ${m.restBase}`]:null),v("row-start",m=>{let h=Be(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-row-start:${h}`]}),v("row-end",m=>{let h=Be(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-row-end:${h}`]}),v("row",m=>{if(m.restBase==="auto")return["grid-row:auto"];let h=H(m.restBase);return h?[`grid-row:${h.value}`]:null}),v("gap",t(["gap"],{})),v("gap-x",t(["column-gap"],{})),v("gap-y",t(["row-gap"],{})),v("space-x",m=>{let h=gt(m.restBase,e.spacing);return h===null?null:{decls:[`margin-left:${m.negative?lt(h):h}`],childSelector:Yt,keyframes:null}}),v("space-y",m=>{let h=gt(m.restBase,e.spacing);return h===null?null:{decls:[`margin-top:${m.negative?lt(h):h}`],childSelector:Yt,keyframes:null}}),v("divide-x",m=>m.restBase===""?{decls:["border-left-width:1px"],childSelector:Yt,keyframes:null}:/^\d+$/.test(m.restBase)?{decls:[`border-left-width:${m.restBase}px`],childSelector:Yt,keyframes:null}:null),v("divide-y",m=>m.restBase===""?{decls:["border-top-width:1px"],childSelector:Yt,keyframes:null}:/^\d+$/.test(m.restBase)?{decls:[`border-top-width:${m.restBase}px`],childSelector:Yt,keyframes:null}:null),v("divide",m=>{let h=si(m.restStem,m.modifier,e.colors,e.borderColor);return h===null?null:{decls:[`border-color:${h}`],childSelector:Yt,keyframes:null}}),v("columns",m=>{let h=Be(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`columns:${h}`]})],b=[];for(let m of p)b.push(m);for(let m of r("p","padding",{}))b.push(m);for(let m of r("m","margin",{negative:!0,keywords:{auto:"auto"}}))b.push(m);let f=[v("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),v("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),v("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),v("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),v("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),v("max-w",m=>{if(m.negative)return null;let h=/^screen-(.+)$/.exec(m.restBase);if(h&&e.screens[h[1]])return[`max-width:${e.screens[h[1]]}`];let g=e.maxWidth[m.restBase];if(g!==void 0)return[`max-width:${g}`];let x=gt(m.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return x===null?null:[`max-width:${x}`]}),v("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),v("text",c),v("text",s(["color"],e.textColor)),v("font",n(["font-weight"],e.fontWeight,{},(m,h)=>h==="number"||h===null&&/^\d+$/.test(m)?m:null)),v("font",n(["font-family"],e.fontFamily,{},(m,h)=>h==="family-name"||h==="generic-name"||h===null?m:null)),v("leading",m=>{let h=e.lineHeight[m.restBase];if(h!==void 0)return[`line-height:${h}`];let g=gt(m.restBase,e.spacing,{fractions:!1});return g===null?null:[`line-height:${g}`]}),v("tracking",n(["letter-spacing"],e.letterSpacing,{negative:!0},null)),v("line-clamp",m=>{let h=Be(m.restBase);return h===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${h}`]}),v("indent",t(["text-indent"],{negative:!0})),v("decoration",s(["text-decoration-color"],{})),v("decoration",m=>{if(m.restBase==="auto")return["text-decoration-thickness:auto"];if(m.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(m.restBase))return[`text-decoration-thickness:${m.restBase}px`];let h=H(m.restBase);return h&&(h.type==="length"||h.type===null&&ks(h.value))?[`text-decoration-thickness:${h.value}`]:null}),v("underline-offset",m=>{if(/^\d+$/.test(m.restBase))return[`text-underline-offset:${m.restBase}px`];let h=H(m.restBase);return h?[`text-underline-offset:${h.value}`]:null}),v("bg",s(["background-color"],e.backgroundColor)),v("bg",m=>{let h=H(m.restBase);return h?h.type==="url"||h.type==="image"||/^url\(/.test(h.value)?[`background-image:${h.value}`]:h.type==="length"||h.type==="size"?[`background-size:${h.value}`]:h.type==="position"?[`background-position:${h.value}`]:null:null}),v("from",u("from")),v("via",u("via")),v("to",u("to")),v("border",i(["border-width"])),v("border",s(["border-color"],e.borderColor)),v("border-x",i(["border-left-width","border-right-width"])),v("border-x",s(["border-left-color","border-right-color"],e.borderColor)),v("border-y",i(["border-top-width","border-bottom-width"])),v("border-y",s(["border-top-color","border-bottom-color"],e.borderColor)),v("border-t",i(["border-top-width"])),v("border-t",s(["border-top-color"],e.borderColor)),v("border-r",i(["border-right-width"])),v("border-r",s(["border-right-color"],e.borderColor)),v("border-b",i(["border-bottom-width"])),v("border-b",s(["border-bottom-color"],e.borderColor)),v("border-l",i(["border-left-width"])),v("border-l",s(["border-left-color"],e.borderColor)),v("border-spacing",t(["border-spacing"],{})),v("rounded",n(["border-radius"],e.borderRadius,{},null)),v("rounded-t",n(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),v("rounded-r",n(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),v("rounded-b",n(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),v("rounded-l",n(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),v("rounded-tl",n(["border-top-left-radius"],e.borderRadius,{},null)),v("rounded-tr",n(["border-top-right-radius"],e.borderRadius,{},null)),v("rounded-br",n(["border-bottom-right-radius"],e.borderRadius,{},null)),v("rounded-bl",n(["border-bottom-left-radius"],e.borderRadius,{},null)),v("outline",m=>{if(/^\d+$/.test(m.restBase))return[`outline-width:${m.restBase}px`];let h=H(m.restBase);return h&&(h.type==="length"||h.type===null&&ks(h.value))?[`outline-width:${h.value}`]:null}),v("outline",s(["outline-color"],{})),v("outline-offset",m=>{let h=null;if(/^\d+$/.test(m.restBase))h=`${m.restBase}px`;else{let g=H(m.restBase);g&&(h=g.value)}return h===null?null:[`outline-offset:${m.negative?lt(h):h}`]}),v("shadow",n(["box-shadow"],e.boxShadow,{},(m,h)=>h===null||h==="shadow"?m:null)),v("ring",m=>{let h=null;return m.restBase===""?h="3px":/^\d+$/.test(m.restBase)&&(h=`${m.restBase}px`),h===null?null:[`box-shadow:0 0 0 ${h} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),v("ring",s(["--tw-ring-color"],{})),v("opacity",m=>{let h=_s(m.restBase);return h===null?null:[`opacity:${h}`]}),v("blur",m=>{let h=mn(m.restBase===""?"DEFAULT":m.restBase,e.blur,null);return h===null?null:[`filter:blur(${ni(h)})`]}),v("brightness",o("filter","brightness",!0)),v("contrast",o("filter","contrast",!0)),v("saturate",o("filter","saturate",!0)),v("hue-rotate",a("filter","hue-rotate")),v("drop-shadow",m=>{let h=mn(m.restBase===""?"DEFAULT":m.restBase,e.dropShadow,null);return h===null?null:[`filter:drop-shadow(${ni(h)})`]}),v("backdrop-blur",m=>{let h=mn(m.restBase===""?"DEFAULT":m.restBase,e.blur,null);return h===null?null:[`backdrop-filter:blur(${ni(h)})`]}),v("backdrop-brightness",o("backdrop-filter","brightness",!0)),v("backdrop-contrast",o("backdrop-filter","contrast",!0)),v("backdrop-saturate",o("backdrop-filter","saturate",!0)),v("backdrop-opacity",o("backdrop-filter","opacity",!0)),v("transition",m=>{let h=jw[m.restBase===""?"DEFAULT":m.restBase];if(h===void 0){let g=H(m.restBase);return g?[`transition-property:${g.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${h}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),v("duration",m=>{if(/^\d+$/.test(m.restBase))return[`transition-duration:${m.restBase}ms`];let h=H(m.restBase);return h?[`transition-duration:${h.value}`]:null}),v("delay",m=>{if(/^\d+$/.test(m.restBase))return[`transition-delay:${m.restBase}ms`];let h=H(m.restBase);return h?[`transition-delay:${h.value}`]:null}),v("ease",n(["transition-timing-function"],e.transitionTimingFunction,{},null)),v("animate",m=>{if(m.restBase==="none")return["animation:none"];let h=Nw[m.restBase];if(h)return{decls:[`animation:${h[0]}`],childSelector:null,keyframes:h[1]};let g=H(m.restBase);return g?[`animation:${g.value}`]:null}),v("translate-x",m=>{let h=gt(m.restBase,e.spacing,{keywords:{full:"100%"}});return h===null?null:[`--tw-translate-x:${m.negative?lt(h):h}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),v("translate-y",m=>{let h=gt(m.restBase,e.spacing,{keywords:{full:"100%"}});return h===null?null:[`--tw-translate-y:${m.negative?lt(h):h}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),v("rotate",a("rotate",null)),v("scale",m=>{let h=_s(m.restBase);return h===null?null:[`scale:${h}`]}),v("scale-x",m=>{let h=_s(m.restBase);return h===null?null:[`scale:${h} 1`]}),v("scale-y",m=>{let h=_s(m.restBase);return h===null?null:[`scale:1 ${h}`]}),v("skew-x",a("transform","skewX")),v("skew-y",a("transform","skewY")),v("cursor",m=>{if(Lw.has(m.restBase))return[`cursor:${m.restBase}`];let h=H(m.restBase);return h?[`cursor:${h.value}`]:null}),v("will-change",m=>{let h=H(m.restBase);return h?[`will-change:${h.value}`]:null}),v("caret",s(["caret-color"],{})),v("accent",s(["accent-color"],{})),v("placeholder",s(["color"],{})),v("fill",s(["fill"],{})),v("stroke",s(["stroke"],{})),v("stroke",m=>{if(/^\d+$/.test(m.restBase))return[`stroke-width:${m.restBase}`];let h=H(m.restBase);return h&&(h.type==="length"||h.type==="number"||h.type===null&&ks(h.value))?[`stroke-width:${h.value}`]:null}),v("aspect",m=>{let h=H(m.restBase);return h?[`aspect-ratio:${h.value}`]:null}),v("object",m=>{let h=H(m.restBase);return h?[`object-position:${h.value}`]:null}),v("content",m=>{let h=H(m.restBase);return h?[`content:${h.value}`]:null}),v("align",m=>{let h=H(m.restBase);return h?[`vertical-align:${h.value}`]:null}),v("list",m=>{let h=H(m.restBase);return h?[`list-style-type:${h.value}`]:null})];for(let m of f)b.push(m);let y=new Map,w=0;for(let[m,h]of Object.entries(Rw))y.set(m,{decls:h.split(";"),childSelector:null,keyframes:null,order:w++});for(let m of b)m.order=w++;let A=m=>{let h=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(m);return h?{decls:[`${h[1]}:${h[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:w}:null};return{match:m=>{if(!m.negative&&!m.modifier){let h=y.get(m.base);if(h)return h}for(let h of b){let g=null;if(m.base===h.prefix?g="":m.base.startsWith(`${h.prefix}-`)&&(g=m.base.slice(h.prefix.length+1)),g===null)continue;let x=m.stem===h.prefix?"":m.stem.startsWith(`${h.prefix}-`)?m.stem.slice(h.prefix.length+1):g,T=h.fn({raw:m.raw,variants:m.variants,important:m.important,negative:m.negative,base:m.base,stem:m.stem,modifier:m.modifier,restBase:g,restStem:x});if(T!==null)return Array.isArray(T)?{decls:T,childSelector:null,keyframes:null,order:h.order}:{decls:T.decls,childSelector:T.childSelector,keyframes:T.keyframes,order:h.order}}return m.base.startsWith("[")?A(m.base):null}}};var Ea=e=>{let t="";for(let s=0;s<e.length;s++){let n=e[s];s===0&&/\d/.test(n)?t+=`\\3${n} `:/[a-zA-Z0-9_-]/.test(n)?t+=n:t+=`\\${n}`}return t},ri={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},Vh={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},Uh={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},Bh=e=>{let t=s=>parseInt(e[s]??"",10)||0;return(s,n)=>{let r=[],i="",o=[],a=0;for(let p of s){if(ri[p]!==void 0){i+=ri[p];continue}if(Vh[p]!==void 0){i+=Vh[p];continue}if(e[p]!==void 0){o.push(`(min-width: ${e[p]})`),a=Math.max(a,t(p));continue}if(p.startsWith("max-")&&e[p.slice(4)]!==void 0){let b=p.slice(4);o.push(`(max-width: ${parseInt(e[b]??"",10)-.02}px)`),a=Math.max(a,1e5+(1e5-t(b)));continue}if(Uh[p]!==void 0){let[b,f]=Uh[p];o.push(b),a=Math.max(a,f);continue}if(p==="dark"){r.push(":root.dark");continue}if(p==="ltr"||p==="rtl"){r.push(`[dir="${p}"]`);continue}if(p.startsWith("group-")){let b=ri[p.slice(6)];if(b===void 0)return null;r.push(`.group${b}`);continue}if(p.startsWith("peer-")){let b=ri[p.slice(5)];if(b===void 0)return null;r.push(`.peer${b} ~`);continue}if(p.startsWith("aria-")){let b=p.slice(5);b.startsWith("[")&&b.endsWith("]")?i+=`[aria-${$s(b.slice(1,-1))}]`:i+=`[aria-${b}="true"]`;continue}if(p.startsWith("data-")){let b=p.slice(5);b.startsWith("[")&&b.endsWith("]")?i+=`[data-${$s(b.slice(1,-1))}]`:i+=`[data-${b}]`;continue}if(p.startsWith("[")&&p.endsWith("]")){let b=$s(p.slice(1,-1));if(!b.includes("&"))return null;let f=`.${Ea(n)}${i}`,y=b.replaceAll("&",f);return{selector:r.length?`${r.join(" ")} ${y}`:y,medias:o,weight:a}}return null}let c=`.${Ea(n)}${i}`;return{selector:r.length?`${r.join(" ")} ${c}`:c,medias:o,weight:a}}};var ii=e=>{let t=new Map,s=new Set;for(let i of e){i.keyframes&&s.add(i.keyframes);let o=i.medias.join(" and "),a=t.get(o);a||t.set(o,a={weight:i.weight,rules:[]}),a.weight=Math.max(a.weight,i.weight),a.rules.push(i)}let n=Array.from(t.entries()).sort((i,o)=>i[0]===""?-1:o[0]===""?1:i[1].weight-o[1].weight||(i[0]<o[0]?-1:1)),r=[...Array.from(s).sort()];for(let[i,o]of n){o.rules.sort((c,u)=>c.order-u.order||(c.cls<u.cls?-1:c.cls>u.cls?1:0));let a=o.rules.map(c=>{let u=c.important?c.decls.map(p=>`${p} !important`).join(";"):c.decls.join(";");return`${c.selector}{${u}}`});i===""?r.push(...a):r.push(`@media ${i}{${a.join("")}}`)}return r.join(`
`)};var zw=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,oi=e=>typeof e=="string"&&zw.test(e.trim()),Ca=(e={})=>{let t={};for(let[s,n]of Object.entries(e?.color??{}))oi(n)&&(t[s]=`var(--color-${s})`);for(let[s,n]of Object.entries(e?.text??{}))s==="color"||t[s]||!oi(n)||(t[s]=`var(--text-${s})`);return t},Fw=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"&&/^[\d.]+(?:rem|px|em)$/.test(n.trim())&&(t[s]=`var(--text-${s})`);return t},bt=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),qh={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:bt("surface"),accent:bt("accent"),inverse:bt("inverse"),primary:bt("primary"),secondary:bt("secondary"),success:bt("success"),danger:bt("danger"),warning:bt("warning"),info:bt("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},Vw={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},Je={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...Vw,...qh},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},hn=(e,t,s=()=>!0)=>{let n={};for(let[r,i]of Object.entries(e??{}))typeof i=="string"&&s(r,i)&&(n[r]=`var(--${t}-${r})`);return n},Uw=e=>{let t={};for(let[s,n]of Object.entries(e))typeof n=="string"&&!s.startsWith("on-")&&!e[`on-${s}`]&&(t[`on-${s}`]=`var(--color-on-${s})`);return t},Bw=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"?t[s]=n:typeof n=="number"&&(t[s]=String(n));return t},fn=(e={},t={})=>{let s=t.palette===void 0?null:t.palette,n=Ca(e),r=Ca({color:e?.color}),i=s!==null?{...s,...Je.colors}:{...Je.colors};for(let[o,a]of Object.entries({...n,...Uw(r)})){let c=i[o];i[o]=c&&typeof c=="object"?{...c,DEFAULT:a}:a}return{...Je,screens:{...Je.screens,...Bw(e?.screens)},colors:i,spacing:{...Je.spacing,...hn(e?.spacing,"spacing")},borderRadius:{...Je.borderRadius,...hn(e?.radius,"radius")},boxShadow:{...Je.boxShadow,...hn(e?.shadow,"shadow")},lineHeight:{...Je.lineHeight,...hn(e?.leading,"leading")},fontSize:{...Je.fontSize,...Fw(e?.text)},fontFamily:{...Je.fontFamily,...hn(e?.font,"font",(o,a)=>o!=="google"&&o!=="size"&&!/^\d/.test(a)&&!oi(a))}}};var Ma=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var Wh=(e={})=>{let t=e.theme===void 0?fn():e.theme,s=e.safelist===void 0?[]:e.safelist,n=Fh(t),r=Bh(t.screens),i=new Map,o=u=>{if(i.has(u))return i.get(u)??null;let p=a(u);return i.set(u,p),p},a=u=>{let p=Ta(u);if(!p)return null;let b=n.match(p);if(!b)return null;let f=r(p.variants,u);return f?{cls:u,selector:b.childSelector!==null?f.selector+b.childSelector:f.selector,medias:f.medias,weight:f.weight,decls:b.decls,order:b.order,important:p.important,keyframes:b.keyframes===null?void 0:b.keyframes}:null};return{compile:o,generate:(u=[])=>{let p=[],b=[],f=[],y=new Set;for(let w of[...s,...u]){if(y.has(w))continue;y.add(w);let A=o(w);A?(p.push(w),f.push(A)):b.push(w)}return{css:ii(f),matched:p,unknown:b}},stringify:ii,theme:t}};var Hh=(e,t={})=>{let s=t.doc??globalThis.document,n=t.raf??(S=>requestAnimationFrame(S)),r=t.preflight??!0,i=new Set,o=[],a=null,c=!1,u=null,p=()=>a||(a=s.querySelector("style[data-tw-runtime]"),a||(a=s.createElement("style"),a.setAttribute("data-tw-runtime",""),s.head.appendChild(a)),a),b=()=>{c=!1;let S=e.stringify(o),R=r?`${Ma}
${S}`:S;p().textContent=R},f=()=>{c||(c=!0,n(b))},y=S=>{if(i.has(S))return;i.add(S);let R=e.compile(S);R?(o.push(R),f()):/[:[/]/.test(S)&&/[a-z]/i.test(S)&&!/^[a-z]+\/[a-z.+-]+$/.test(S)&&console.warn(`[tw] unknown class: ${S}`)},w=S=>{for(let R of S)y(R)},A=S=>{if(S.classList)for(let R of S.classList)y(R)},I=S=>{if(A(S),S.querySelectorAll)for(let R of S.querySelectorAll("[class]"))A(R)},m=S=>{for(let R of S)if(R.type==="attributes")A(R.target);else for(let W of R.addedNodes)W.nodeType===1&&I(W)},h={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},g=typeof WeakSet<"u"?new WeakSet:null,x=S=>{!S||g?.has(S)||(g?.add(S),I(S),u?.observe(S,h))};return{start:()=>{typeof MutationObserver<"u"&&(u=new MutationObserver(m)),x(s.documentElement),f()},stop:()=>{u?.disconnect(),u=null},addClasses:w,flush:b,seen:i,unknown:()=>[...i].filter(S=>!e.compile(S))}};var ai=class{runtime=null;start(t){if(this.runtime!==null)return;let s=Wh({theme:fn(t)}),n=Hh(s);n.start(),this.runtime=n}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await tl(Ih,{adapters:[new Qr],stores:new ti,utilities:new ai});
