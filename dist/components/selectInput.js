import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import"./index2.js";import{register as n}from"../utils/registerWebComp.js";import r from"./defaultCss.js";import{PiBaseFormElement as i}from"./baseFormElement.js";import{PiLabel as a}from"./label.js";n(`pi-base-form-element`,i),n(`pi-label`,a);var o=class extends i{static get properties(){return{options:{type:Array},selectedIndex:{type:Number},defaultText:{type:String},labelKey:{type:String},valueKey:{type:String},selectedObject:{type:Object},disabled:{type:Boolean},value:{type:String},label:{type:String},preventDefaultSelection:{type:Boolean}}}constructor(){super(),this.defaultText=`Choose an option`,this.options=[],this.selectedIndex=-1,this.labelKey=``,this.valueKey=``,this.selectedObject={},this.disabled=!1,this.value=``,this.label=``,this.preventDefaultSelection=!1}willUpdate(e){e.has(`selectedObject`)&&(this.selectedIndex=this.determineDefaultSelectedIndex(this.options,this.selectedObject))}renderInput(){return t`
            <pi-label 
            text=${this.label}
            ?hidden=${this.label==``}
            ></pi-label>

            <select 
            @change=${this._handleInputChange} 
            value="${this.selectedIndex}"
            ?disabled="${this.disabled}"
            >
                ${this.defaultText==``?t``:t`
                    <option 
                    value=""
                    ?disabled="${this.preventDefaultSelection}"
                    ?selected="${this.value==``}">${this.defaultText}</option>
                `}
                    
                ${this.options.length>0?t`
                    ${this.options.map((e,n)=>t`
                        <option 
                        value="${n}" 
                        ?selected="${this.selectedIndex===n}">${e[this.labelKey]}</option>
                    `)}
                `:t``}
            </select>
        `}determineDefaultSelectedIndex(e,t){if(e.length>0&&t){let n=this.labelKey,r=this.valueKey,i=-1;return e.some((e,a)=>{if(e[n]==t[n]&&e[r]==t[r])return i=a,!0}),i}return-1}_handleInputChange(e){let t=e.target.value;this.value=this.valueKey==``?this.options[t]:this.options[t]===void 0?``:this.options[t][this.valueKey],this._dispatchChangeEvent(this.value)}static styles=[r,e`
            :host {
                width: var(--pi-select-input-width, 100%);
                display: var(--pi-select-input-display, inline-block);
            }

            select {
                font-size: var(--pi-select-input-font-size, 16px);
                padding: var(--pi-select-input-padding, 5px 7px);
                background-color: var(--pi-select-input-bg-color, #fff);
                border-radius: var(--pi-select-input-border-radius, 5px);
                border-style: var(--pi-select-input-border-style, solid);
                border-width: var(--pi-select-input-border-width, 1px);
                border-color: var(--pi-select-input-border-color, #aaa);
                color: var(--pi-select-input-text-color, #555);
                box-shadow: var(--pi-select-input-box-shadow, none);
                width: var(--pi-select-input-width, 100%);
                transition: background 0.3s ease, 
                            box-shadow 0.3s ease,
                            border-color 0.3s ease;

                &:disabled {
                    background-color: var(--pi-select-input-bg-color-disabled, #eee);
                    color: var(--pi-select-input-text-color-disabled, #888);
                }

                &:focus {
                    background: var(--pi-select-input-bg-color-focus, #f2fcff);
                    outline: none;
                    border-style: var(--pi-select-input-border-style-focus, solid);
                    border-width: var(--pi-select-input-border-width-focus, 1px);
                    border-color: var(--pi-select-input-border-color-focus, #aaa);
                    box-shadow: var(--pi-select-input-box-shadow-focus, 1px 1px 1px #ddd);
                }
            }
        `]};export{o as PiSelectInput};
//# sourceMappingURL=selectInput.js.map