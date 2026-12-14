import{a as g}from"./chunk-K2RMCXVZ.js";import{a as _}from"./chunk-7K6GLFES.js";import{c as d,m as f,p as l,v as m,w as $}from"./chunk-RKI2ZN2M.js";import"./chunk-HYY52EYC.js";var v=(e,t,s,{wrap:n=!1,orientation:r="vertical",homeEnd:o=!1}={})=>{if(s<=0)return null;if(o&&e==="Home")return t===0?null:0;if(o&&e==="End")return t===s-1?null:s-1;let a=r!=="horizontal",h=r!=="vertical",i=a&&e==="ArrowDown"||h&&e==="ArrowRight";if(!i&&!(a&&e==="ArrowUp"||h&&e==="ArrowLeft"))return null;if(t<0)return i?0:n?s-1:0;let u=i?1:-1,p=n?(t+u+s)%s:Math.min(s-1,Math.max(0,t+u));return p===t?null:p};var b=({events:e="click",capture:t=!0,defer:s=!0}={})=>$({connected(){let n=Array.isArray(e)?e:[e],r=a=>{a.composedPath().includes(this)||this.onClickOutside?.(a)},o=()=>{if(!(typeof document>"u"))for(let a of n)document.addEventListener(a,r,{capture:t}),this.$own(()=>document.removeEventListener(a,r,{capture:t}))};if(s){let a=setTimeout(o,0);this.$own(()=>clearTimeout(a))}else o()}});var D=m({mixins:[_,b()],tag:"lc-select",style:!0,props:{options:d.array({defaultValue:[]}),multiple:d.boolean(),searchable:d.boolean(),max:0,open:d.boolean({attribute:!1}),search:d.string({attribute:!1,defaultValue:""}),highlightIndex:d.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(s=>{let n=this._optionOf(s);return n?this._getLabel(n):s}).join(", ");if(!this.value)return"";let e=this.options.find(s=>this._getValue(s)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],s=[];for(let n of this.options){let r=this._getLabel(n).toLowerCase();r.startsWith(e)||r.split(/[\s(/-]+/).some(o=>o.startsWith(e))?t.push(n):r.includes(e)&&s.push(n)}return[...t,...s]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let s=v(e.key,this.highlightIndex,t.length);s!==null&&(this.highlightIndex=s)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let s=this.selected;if(!s.includes(t)&&this._full())return;this._commit(s.includes(t)?s.filter(n=>n!==t):[...s,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(s=>s.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>l`<input type="hidden" name=${this.name} .value=${String(t)} />`):f},renderTags(){let{disabled:e,required:t,placeholder:s,label:n}=this,r=this.selectId,o=this.selected,a=this._full(),h=this._getFilteredOptions();return l`
      ${n?l`<div class="select-label-row"><lc-label for=${r} text=${n} ?required=${t}></lc-label>${this.max>0?l`<span class="select-count">${g("lc-select","count",{count:o.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${i=>{i.target===i.currentTarget&&(i.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${o.map(i=>{let c=this._optionOf(i),u=this._getLeading(c);return l`<lc-tag closable size="sm" class="select-tag" data-value=${i} ?disabled=${e}
            @close=${p=>{p.stopPropagation(),this._remove(i)}}>${u?l`<span slot="icon" class="select-leading">${u}</span>`:""}${c?this._getLabel(c):i}</lc-tag>`})}
        ${a?"":l`<input
          type="text"
          id=${r}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${s||g("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${i=>i.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!a?l`
          <div class="select-dropdown" role="listbox">
            ${h.length===0?l`<div class="select-option select-no-results">${g("lc-select","noResults")}</div>`:h.map((i,c)=>{let u=this._getLeading(i);return l`<div
                  role="option"
                  data-value=${String(this._getValue(i))}
                  aria-selected=${this.isSelected(this._getValue(i))?"true":"false"}
                  class="select-option ${c===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(i))?"selected":""}"
                  @mousedown=${p=>{p.preventDefault(),this._selectOption(i)}}
                  @mouseenter=${()=>{this.highlightIndex=c}}
                >${u?l`<span class="select-leading">${u}</span>`:""}<span class="select-option-label">${this._getLabel(i)}</span>${this.isSelected(this._getValue(i))?l`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:f}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:s,label:n}=this,r=this.selectId,o=this._getFilteredOptions(),a=this.open?this.search:this._getSelectedLabel();return l`
      ${n?l`<lc-label for=${r} text=${n} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${r}
          .value=${a}
          ?disabled=${e}
          placeholder=${s||g("lc-select","search")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${h=>h.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input"
        />
        <lc-icon name="chevron-down" class="select-arrow select-arrow-toggle"
          @mousedown=${this._toggleDropdown}></lc-icon>
        ${this.open?l`
          <div class="select-dropdown">
            ${o.length===0?l`<div class="select-option select-no-results">${g("lc-select","noResults")}</div>`:o.map((h,i)=>l`
                <div
                  class="select-option ${i===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(h))?"selected":""}"
                  @mousedown=${c=>{c.preventDefault(),this._selectOption(h)}}
                  @mouseenter=${()=>{this.highlightIndex=i}}
                >
                  ${this._getLeading(h)?l`<span class="select-leading">${this._getLeading(h)}</span>`:""}${this._getLabel(h)}
                </div>
              `)}
          </div>
        `:f}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:s,placeholder:n,name:r,label:o,options:a}=this,h=this.selectId;return l`
        ${o?l`<lc-label for=${h} text=${o} ?required=${s}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${h}
            name=${r||f}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${s}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${n&&!this.multiple&&!e&&!a.some(i=>String(this._getValue(i))==="")?l`<option value="" disabled selected hidden>
                  ${n}
                </option>`:""}
            ${a.map(i=>l`
                <option
                  value=${i.value??i}
                  ?selected=${this.isSelected(i.value??i)}
                >
                  ${i.label??i}
                </option>
              `)}
          </select>
          <lc-icon name="chevron-down" class="select-arrow"></lc-icon>
        </div>
    `}});export{D as default};
