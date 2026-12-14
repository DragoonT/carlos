import{a as h}from"./chunk-JHNMGWIY.js";import{b as d}from"./chunk-OHFVLBGN.js";import{d as p,j as n,m as r,t as u}from"./chunk-LRVWTZ2R.js";import"./chunk-W3AUBLU2.js";import"./chunk-HYY52EYC.js";import"./chunk-SQE76S5B.js";var $=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,i=t=>{let e=String(t??"").trim().match($);if(!e)return{hex:"",alpha:null};let a=e[1].toLowerCase();a.length<=4&&(a=[...a].map(o=>o+o).join(""));let l=a.length===8?Math.round(parseInt(a.slice(6),16)/255*1e3)/1e3:null;return{hex:`#${a.slice(0,6)}`,alpha:l}},c=(t,e,a)=>{let{hex:l}=i(t);if(!l)return"";if(!a||e===null||e>=1)return l;let o=Math.max(0,Math.min(1,e));return`${l}${Math.round(o*255).toString(16).padStart(2,"0")}`},m=(t,e)=>{let a=i(t),l=i(e);return a.hex!==""&&a.hex===l.hex&&(a.alpha??1)===(l.alpha??1)};var y=u({mixins:[d],tag:"lc-color-picker",style:!0,props:{value:"",alpha:!1,swatches:p.array({defaultValue:[]}),allowClear:!1,_draft:""},_commit(t,e){t!==this.value&&(this.value=t,this.$emit(e,{value:t}))},_locked(){return this.disabled||this.readonly},_onPicker(t){if(t.stopPropagation(),this._locked())return;let{alpha:e}=i(this.value);this._commit(c(t.target.value,e,this.alpha),t.type==="input"?"input":"change")},_onHexInput(t){if(t.stopPropagation(),this._locked())return;this._draft=t.target.value;let e=i(this._draft);if(!e.hex)return;let{alpha:a}=i(this.value);this._commit(c(e.hex,e.alpha??a,this.alpha),"input")},_onHexDone(t){if(t instanceof KeyboardEvent&&t.key!=="Enter")return;t.stopPropagation();let e=i(this._draft);if(e.hex){let{alpha:a}=i(this.value);this._commit(c(e.hex,e.alpha??a,this.alpha),"change")}this._draft=""},_onAlpha(t){if(t.stopPropagation(),this._locked())return;let{hex:e}=i(this.value),a=Number(t.target.value);this._commit(c(e||"#000000",a/100,!0),t.type==="input"?"input":"change")},_pickSwatch(t){if(this._locked())return;let e=i(t);this._commit(c(e.hex,e.alpha,this.alpha),"change")},_clear(){this._locked()||this._commit("","change")},render(){let{hex:t,alpha:e}=i(this.value),a=Math.round((e??1)*100),l=this._draft||this.value,o=this._locked();return r`
      <div class="lc-color-picker-row">
        <span class="lc-color-picker-swatch" style="--lc-color-picker-value: ${t||"transparent"}; --lc-color-picker-opacity: ${e??1}">
          <input
            type="color"
            class="lc-color-picker-native"
            .value=${t||"#000000"}
            ?disabled=${o}
            aria-label=${h("lc-color-picker","pick")}
            @input=${this._onPicker}
            @change=${this._onPicker}
          />
        </span>
        <input
          type="text"
          class="lc-color-picker-hex"
          id=${this.getInputId()}
          name=${this.name||n}
          .value=${l}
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
        ${this.alpha?r`
            <input
              type="range"
              class="lc-color-picker-alpha"
              min="0"
              max="100"
              step="1"
              .value=${String(a)}
              ?disabled=${o}
              aria-label=${h("lc-color-picker","opacity")}
              @input=${this._onAlpha}
              @change=${this._onAlpha}
            />
            <span class="lc-color-picker-percent">${a}%</span>
          `:n}
        ${this.allowClear&&this.value?r`<button type="button" class="lc-color-picker-clear" aria-label=${h("lc-color-picker","clear")} ?disabled=${o} @click=${this._clear}><lc-icon name="x" size="12"></lc-icon></button>`:n}
      </div>
      ${this.swatches.length?r`
          <div class="lc-color-picker-swatches" role="listbox" aria-label=${h("lc-color-picker","swatches")}>
            ${this.swatches.map(s=>r`
              <button
                type="button"
                role="option"
                class="lc-color-picker-chip"
                aria-selected=${m(s,this.value)?"true":"false"}
                aria-label=${s}
                style="--lc-color-picker-value: ${i(s).hex||"transparent"}; --lc-color-picker-opacity: ${i(s).alpha??1}"
                ?disabled=${o}
                @click=${()=>this._pickSwatch(s)}
              ></button>
            `)}
          </div>
        `:n}
    `}});export{y as default};
