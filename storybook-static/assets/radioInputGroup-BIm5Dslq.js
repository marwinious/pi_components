import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{K as t,W as n,z as r}from"./iframe-C3HCFzFZ.js";import{n as i,t as a}from"./registerWebComp-n8spzcMk.js";import{n as o,t as s}from"./defaultCss-DSQ0WG3B.js";import{i as c,n as l,r as u,t as d}from"./baseFormElement-CzFQj03U.js";var f;function p(){return(p=e((()=>{r(),a(),o(),l(),c(),i(`pi-base-form-element`,d),i(`pi-label`,u),f=class extends d{static get properties(){return{placeholder:{type:String},showLabel:{type:Boolean,attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String},checked:{type:Boolean,reflect:!0},name:{type:String}}}constructor(){super(),this.placeholder=``,this.showLabel=!1,this.value=``,this.disabled=!1,this.label=``,this.checked=!1,this._group=[],this.name=``}connectedCallback(){super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback()}render(){return n`
            <div class="container">
                <input 
                type="radio" 
                placeholder=${this.placeholder} 
                @input=${this._handleInputChange}
                .value=${this.value}
                ?disabled=${this.disabled}
                tabindex="0"
                .checked=${this.checked}
                aria-checked=${this.checked}
                role="radio"
                >
                <div class="radio_indicator"></div>
                <!-- <label>${this.label}</label> -->
                <pi-label 
                text=${this.label} 
                no-padding 
                no-margin
                ></pi-label>
            </div>
            
        `}_handleInputChange(e){this.value=e.target.value,this.checked=!this.checked;let t=new CustomEvent(`radio-change`,{detail:{name:this.name,value:this.value,group:null},bubbles:!0,composed:!0});this.dispatchEvent(t)}static styles=[s,t`
            :host {
                display: inline-block;
                position: relative;
                cursor: pointer;
                box-sizing: border-box;
                -webkit-tap-highlight-color: transparent; /* Remove mobile tap highlight */
            }

            :host([block]) {
                display: block;

                .container {
                    margin-right: 0;
                }
            }

            .container {
                display: flex;
                align-items: center;
                margin-right: 0.75rem;
            }

            input {
                opacity: 0; /* Hide the default radio button */
                position: absolute;
                margin: 0;
                height: 20px;
                width: 20px;
                cursor: pointer;
            }

            .radio_indicator { /* The custom radio indicator */
                cursor: pointer;
                width: 18px;
                height: 18px;
                border-radius: 50%; /* Make it round */
                border: 2px solid var(--pi-radio-input-border-color, #ccc); /* Use a CSS variable for easy styling */
                background-color: var(--pi-radio-input-background-color, #fff);
                margin-right: var(--pi-radio-input-margin-right, 8px); /* Space between indicator and label */
                box-sizing: border-box; /* Include border in size */
                transition: background-color 0.4s ease, 
                            border-color 0.4s ease; /* Smooth transitions */
            }

            input:checked + .radio_indicator {
                background-color: var(--pi-radio-input-color-checked, #2196f3); /* Checked color */
                border-color: var(--pi-radio-input-color-checked, #2196f3);
            }

            input:checked + .radio_indicator::after { /* The inner circle when checked */
                content: '';
                display: block;
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background-color: var(--pi-radio-input-background-color-checked, #FFF); /* Or use a CSS variable */
                position: absolute;
                top: 12px;
                left: 11px;
                transform: translate(-80%, -80%);
            }

            :host([disabled]) {
                input {
                    cursor: default;
                }

                .radio_indicator {
                    background-color: var(--pi-input-bg-color-disabled);
                }
            }

        `]}})))()}var m;function h(){return(h=e((()=>{r(),a(),o(),l(),c(),i(`pi-base-form-element`,d),i(`pi-label`,u),m=class extends d{static get properties(){return{label:{type:String},name:{type:String},value:{type:String},radios:{type:Array},disabled:{type:Boolean}}}constructor(){super(),this.label=``,this.name=``,this.value=``,this.radios=[],this.disabled=!1}connectedCallback(){super.connectedCallback(),this.addEventListener(`radio-change`,e=>this._handleRadioElementChange(e))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`radio-change`,e=>this._handleRadioElementChange(e))}render(){return n`
            <pi-label 
            text=${this.label}
            block
            no-padding
            ?hidden=${this.label==``}
            ></pi-label>
            
            <slot @slotchange=${this._handleSlotChange}></slot>
        `}_handleRadioElementChange(e){this.disabled||(e.detail?.value!==void 0&&(this.value=e.detail.value,this._dispatchChangeEvent(e.detail.value)),this.syncCheckedRadio())}syncCheckedRadio(){this.radios.forEach(e=>{e.value!==this.value&&(e.checked=!1)})}_collectRadioData(){let e=this.querySelectorAll(`[name]`),t=``;return e.forEach(e=>{let n=e.closest(`pi-radio-input`);n?n.checked&&(t=n.getValue()):t=e.value}),t}_handleSlotChange(){this.radios=this.querySelectorAll(`pi-radio-input`),this.disabled&&this.radios.forEach(e=>{e.disabled=!0});let e=this._collectRadioData();this.value=e}static styles=[s,t`
            :host {
                display: block;
                position: relative;
                box-sizing: border-box;
            }
        `]}})))()}export{p as i,h as n,f as r,m as t};