import{a as c}from"./chunk-JHNMGWIY.js";import{d as o,m as r,t as h}from"./chunk-LRVWTZ2R.js";import"./chunk-W3AUBLU2.js";import"./chunk-HYY52EYC.js";import"./chunk-SQE76S5B.js";var n=e=>{if(!e)return"0 B";let t=["B","KB","MB","GB","TB"],i=Math.min(Math.floor(Math.log(e)/Math.log(1024)),t.length-1);return`${(e/1024**i).toFixed(1)} ${t[i]}`};var f=/\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i,p=(e,t)=>{let i=(t??"").split(",").map(a=>a.trim().toLowerCase()).filter(Boolean);if(i.length===0)return!0;let s=e.name.toLowerCase(),l=e.type.toLowerCase();return i.some(a=>{if(a.startsWith("."))return s.endsWith(a);let[d,u]=a.split("/");return u==="*"?l.startsWith(`${d}/`):l===a})},z=h({tag:"lc-file-upload",props:{_internals:o.object({reactive:!1,defaultValue:null}),name:"",accept:"",multiple:!1,disabled:!1,required:!1,maxSize:o.number({defaultValue:null}),showPreview:!0,variant:o.string({defaultValue:"default",enum:["default","dropzone"]}),value:o.any({attribute:!1,defaultValue:null}),dragOver:!1,error:"",_objectUrls:o.object({reactive:!1,defaultValue:()=>new Map})},style:!0,formAssociated:!0,connected(){this._internals||(this._internals=this.attachInternals()),this.$own(()=>this._revokeAll())},get entries(){return this.value==null?[]:Array.isArray(this.value)?this.value:[this.value]},get files(){return this.entries.filter(e=>e instanceof File)},_previewUrl(e){let t=this._objectUrls.get(e);return t||(t=URL.createObjectURL(e),this._objectUrls.set(e,t)),t},_revokeGone(e){let t=new Set(e);for(let[i,s]of this._objectUrls)t.has(i)||(URL.revokeObjectURL(s),this._objectUrls.delete(i))},_revokeAll(){for(let e of this._objectUrls.values())URL.revokeObjectURL(e);this._objectUrls.clear()},_commit(e){this._revokeGone(e),this.value=this.multiple?e:e[0]??null,this._internals?.setFormValue(this._formData()),this.$emit("change",{value:this.value,files:this.files})},handleFileSelect(e){e.stopPropagation();let t=Array.from(e.target.files||[]);this._processFiles(t)},handleDrop(e){if(e.preventDefault(),this.dragOver=!1,this.disabled)return;let t=Array.from(e.dataTransfer.files||[]);this._processFiles(t)},handleDragOver(e){e.preventDefault(),this.disabled||(this.dragOver=!0)},handleDragLeave(e){e.preventDefault(),this.dragOver=!1},_processFiles(e){if(this.error="",!this.multiple&&e.length>1){this.error="Only one file is allowed",this.$emit("error",{error:this.error});return}let t=e.find(s=>!p(s,this.accept));if(t){this.error=`File ${t.name} is not an accepted type`,this.$emit("error",{error:this.error});return}let i=this.maxSize;if(i){let s=e.find(l=>l.size>i);if(s){this.error=`File ${s.name} exceeds maximum size of ${n(i)}`,this.$emit("error",{error:this.error});return}}this._commit(this.multiple?[...this.entries,...e]:e)},_formData(){let e=new FormData;for(let t of this.entries)e.append(this.name||"files",t);return e},removeFile(e){this._commit(this.entries.filter((t,i)=>i!==e))},_isImage(e){return e.type.startsWith("image/")},_describe(e){if(e instanceof File)return{name:e.name,size:n(e.size),preview:this._isImage(e)?this._previewUrl(e):null};let t=String(e);return{name:t.split("/").pop()||t,size:"stored",preview:f.test(t)?t:null}},render(){return this.variant==="dropzone"?this._renderDropzone():this._renderDefault()},_renderDefault(){return r`
      <div class="file-upload">
        <label class="file-upload-label">
          <input
            type="file"
            class="file-upload-input"
            accept=${this.accept}
            ?multiple=${this.multiple}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @change=${this.handleFileSelect}
          />
          <lc-button variant="secondary">
            <lc-icon name="upload"></lc-icon>
            Choose ${this.multiple?"Files":"File"}
          </lc-button>
        </label>

        ${this.error?r`<div class="file-upload-error">${this.error}</div>`:""}
        ${this.showPreview&&this.entries.length>0?this._renderFileList():""}
      </div>
    `},_renderDropzone(){return r`
      <div
        class="file-dropzone ${this.dragOver?"dragover":""} ${this.disabled?"disabled":""}"
        @drop=${this.handleDrop}
        @dragover=${this.handleDragOver}
        @dragleave=${this.handleDragLeave}
      >
        <label class="file-dropzone-label">
          <input
            type="file"
            class="file-upload-input"
            accept=${this.accept}
            ?multiple=${this.multiple}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @change=${this.handleFileSelect}
          />
          <div class="file-dropzone-content">
            <lc-icon name="cloud-upload" size="xl"></lc-icon>
            <p class="file-dropzone-text">
              <strong>${c("lc-file-upload","click")}</strong> ${c("lc-file-upload","drag")}
            </p>
            ${this.accept?r`<p class="file-dropzone-hint">${this.accept}</p>`:""}
            ${this.maxSize?r`<p class="file-dropzone-hint">Max size: ${n(this.maxSize)}</p>`:""}
          </div>
        </label>

        ${this.error?r`<div class="file-upload-error">${this.error}</div>`:""}
        ${this.showPreview&&this.entries.length>0?this._renderFileList():""}
      </div>
    `},_renderFileList(){return r`
      <div class="file-list">
        ${this.entries.map((e,t)=>{let{name:i,size:s,preview:l}=this._describe(e);return r`
            <div class="file-item">
              ${l&&this.showPreview?r`<img class="file-preview" src=${l} alt=${i} />`:r`<lc-icon name="file" class="file-icon"></lc-icon>`}
              <div class="file-info">
                <div class="file-name">${i}</div>
                <div class="file-size">${s}</div>
              </div>
              <button
                type="button"
                class="file-remove"
                @click=${()=>this.removeFile(t)}
                ?disabled=${this.disabled}
              >
                <lc-icon name="x"></lc-icon>
              </button>
            </div>
          `})}
      </div>
    `}});export{z as default};
