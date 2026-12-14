import{a as m}from"./chunk-R54NYNV6.js";import{d as p,m as i,s as f}from"./chunk-RU6LJ6EQ.js";import"./chunk-W3AUBLU2.js";import"./chunk-HYY52EYC.js";import"./chunk-SQE76S5B.js";var k=/^([01]\d|2[0-3]):[0-5]\d$/,l=e=>typeof e=="string"&&k.test(e),d=(e=1)=>Array.from({length:7},(t,s)=>(e%7+7+s)%7),g=d(1),u=e=>{let t=Array(7).fill(null);if(!Array.isArray(e))return t;for(let s of e){if(!s||typeof s!="object")continue;let{open:o,close:a,days:n}=s;if(!(!l(o)||!l(a)||!Array.isArray(n)))for(let r of n)typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<=6&&(t[r]={open:o,close:a})}return t},y=e=>{let t=new Map;for(let s of g){let o=e[s];if(!o||!l(o.open)||!l(o.close))continue;let a=`${o.open}-${o.close}`,n=t.get(a);n?n.days.push(s):t.set(a,{days:[s],open:o.open,close:o.close})}return[...t.values()]},$=e=>e.close<=e.open;var b="lc-week-hours",w=Date.UTC(2023,0,1),_=864e5,v={open:"09:00",close:"18:00"},c=(e,t)=>m(b,e,t),F=f({tag:"lc-week-hours",style:!0,props:{value:p.array({defaultValue:[]}),name:"",label:"",locale:"",firstDay:1,disabled:!1},events:{change:p.object({value:p.array()})},_weekday(e){return new Intl.DateTimeFormat(this.locale||void 0,{weekday:"long",timeZone:"UTC"}).format(w+e*_)},_commit(e){this.value=y(e),this.$emit("change",{value:this.value})},_hoursFor(e,t){let s=d(this.firstDay),o=s.indexOf(t),a=s.slice(0,o).reverse().find(h=>e[h]),n=s.find(h=>e[h]),r=e[a??n??-1];return r?{...r}:{...v}},_toggle(e,t){let s=u(this.value);s[e]=t?s[e]||this._hoursFor(s,e):null,this._commit(s)},_time(e,t,s){let o=u(this.value),a=o[e];!a||!l(s)||a[t]===s||(o[e]={...a,[t]:s},this._commit(o))},_times(e,t,s){let o=n=>r=>{r.stopPropagation(),this._time(e,n,r.target.value)},a=n=>n.stopPropagation();return i`
      <span class="week-hours-times">
        <input type="time" class="week-hours-time" data-open aria-label=${c("opens",{day:s})}
          .value=${t.open} ?disabled=${this.disabled} @input=${a} @change=${o("open")} />
        <span class="week-hours-to">${c("to")}</span>
        <input type="time" class="week-hours-time" data-close aria-label=${c("closes",{day:s})}
          .value=${t.close} ?disabled=${this.disabled} @input=${a} @change=${o("close")} />
        ${$(t)?i`<span class="week-hours-next" data-next-day>${c("nextDay")}</span>`:""}
      </span>`},render(){let e=u(this.value);return i`
      ${this.label?i`<span class="week-hours-label">${this.label}</span>`:""}
      <div class="week-hours-days" role="group" aria-label=${this.label||c("label")}>
        ${d(this.firstDay).map(t=>{let s=e[t],o=this._weekday(t);return i`
            <div class="week-hours-day${s?" is-open":""}" data-day=${t}>
              <lc-switch size="sm" label=${o} ?checked=${!!s} ?disabled=${this.disabled}
                @change=${a=>{a.stopPropagation(),this._toggle(t,a.detail.checked)}}></lc-switch>
              ${s?this._times(t,s,o):i`<span class="week-hours-closed">${c("closed")}</span>`}
            </div>`})}
      </div>`}});export{F as default};
