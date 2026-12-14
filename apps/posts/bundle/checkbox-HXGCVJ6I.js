import{b as s}from"./chunk-OHFVLBGN.js";import{d as t,j as n,m as i,t as a}from"./chunk-LRVWTZ2R.js";import"./chunk-W3AUBLU2.js";import"./chunk-HYY52EYC.js";import"./chunk-SQE76S5B.js";var o=a({mixins:[s],tag:"lc-checkbox",props:{checked:!1,indeterminate:!1,variant:t.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),shape:t.string({defaultValue:"square",enum:["square","round"]})},style:!0,updated({changedProps:e}){if(e.has("indeterminate")){let r=this.querySelector("input");r&&(r.indeterminate=this.indeterminate)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.indeterminate=!1,this.$emit("change",{checked:this.checked,value:this.value})},render(){let e=this.getInputId();return i`
      <input
        type="checkbox"
        id=${e}
        class="checkbox"
        ?checked=${this.checked}
        .indeterminate=${this.indeterminate}
        value=${this.value||n}
        name=${this.name}
        ?disabled=${this.disabled}
        ?required=${this.required}
        @change=${this.handleChange.bind(this)}
      />
      ${this.label?i`<lc-label inline for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
    `}});export{o as default};
