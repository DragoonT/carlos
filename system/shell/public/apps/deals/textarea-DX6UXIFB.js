import{a as n}from"./chunk-J6ZLZQOT.js";import{d as a,n as e,q as i,w as l}from"./chunk-D5ZJ32HK.js";import"./chunk-HYY52EYC.js";var u=l({mixins:[n],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:a.number({defaultValue:null}),minlength:a.number({defaultValue:null}),resize:a.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(t){t.stopPropagation(),this.value=t.target.value,this.$emit("input",{value:this.value})},handleChange(t){t.stopPropagation(),this.value=t.target.value,this.$emit("change",{value:this.value})},render(){let t=this.getInputId();return i`
      ${this.label?i`<lc-label for=${t} text=${this.label} ?required=${this.required}></lc-label>`:""}
      <textarea
        id=${t}
        class="textarea"
        name=${this.name}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        rows=${this.rows}
        maxlength=${this.maxlength??e}
        minlength=${this.minlength??e}
        autocomplete=${this.autocomplete||e}
        autocapitalize=${this.autocapitalize||e}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      ></textarea>
    `}});export{u as default};
