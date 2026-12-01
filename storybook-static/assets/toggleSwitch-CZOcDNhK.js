import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{K as t,W as n,z as r}from"./iframe-C3HCFzFZ.js";import{n as i,t as a}from"./registerWebComp-n8spzcMk.js";import{n as o,t as s}from"./defaultCss-DSQ0WG3B.js";import{i as c,n as l,r as u,t as d}from"./baseFormElement-CzFQj03U.js";var f;function p(){return(p=e((()=>{r(),a(),o(),l(),c(),i(`pi-base-form-element`,d),i(`pi-label`,u),f=class extends d{static get properties(){return{checked:{type:Boolean,reflect:!0},value:{type:Boolean},label:{type:String}}}constructor(){super(),this.checked=!1,this.value=!1,this.label=``}connectedCallback(){super.connectedCallback(),this.addEventListener(`click`,this._handleInputChange),this.checked&&(this.value=this.checked)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`click`,this._handleInputChange)}renderInput(){return n`
            <div 
            class="toggle_container" 
            >
                <div class="slider"></div>
            </div>

            <pi-label
            text=${this.label}
            ?hidden=${this.label==``}
            no-margin
            ></pi-label>
        `}_handleInputChange(){this.disabled||(this.checked=!this.checked,this.value=this.checked,this._dispatchChangeEvent(this.value))}static styles=[s,t`
            :host {
                display: inline-flex;
                align-items: center;
                cursor: pointer;
            }

            :host([checked]) .toggle_container {
                background-color: var(--pi-checkbox-input-fill-color-true, #74c1d6); 
            }

            .toggle_container {
                display: inline-block;
                width: 40px;
                height: 20px;
                border-radius: 10px;
                background-color: var(--pi-toggle-switch-input-fill-color-false, #aaa);
                position: relative;
            }

            .slider {
                position: absolute;
                top: 4px;
                left: 4px;
                right: 4px;
                bottom: 4px;
                border-radius: 9px;
                width: 13px;
                /* height: 15px; */
                background-color: var(--pi-toggle-switch-input-slider-color, #fff);
                transition: transform 0.3s ease-in-out;
            }

            :host([checked]) .slider {
                transform: translateX(19px); 
            }

            :host([disabled]) {
                cursor: default;
                user-select: none;
                
                .toggle_container {
                    background-color: var(--pi-input-bg-color-disabled)
                }
            }
        `]}})))()}export{p as n,f as t};