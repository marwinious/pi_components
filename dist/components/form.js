import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import{register as r}from"../utils/registerWebComp.js";import{PiBaseFormElement as i}from"./baseFormElement.js";r(`pi-base-form-element`,i);var a=class extends n{static get properties(){return{formData:{type:Object},showReset:{type:Boolean},showSubmit:{type:Boolean}}}constructor(){super(),this.formData={},this.showReset=!1,this.showSubmit=!0}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,e=>this._handleFormElementChange(e)),this.addEventListener(`pi-submit`,e=>this._handleSubmit(e))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`change`,e=>this._handleFormElementChange(e)),this.removeEventListener(`pi-submit`,e=>this._handleSubmit(e))}render(){return t`
            <form @submit=${this._handleSubmit} @reset=${this._handleReset}>
                <slot @slotchange=${this._handleSlotChange}></slot>

                <div class="button_row">
                    
                    ${this.showSubmit?t`
                        <slot name="submitButton">
                            <button type="submit">Submit</button>
                        </slot>
                    `:null}
                        
                    ${this.showReset?t`
                        <slot name="resetButton">
                            <button type="reset">Reset</button>
                        </slot>
                    `:null}
                    
                </div>
                
            </form>
        `}_handleFormElementChange(e){e.detail?.group?(this.formData[e.detail.group]===void 0&&(this.formData[e.detail.group]={}),this.formData[e.detail.group][e.detail.name]=e.detail.value):this.formData={...this.formData,[e.detail.name]:e.detail.value};let t=new CustomEvent(`formDataUpdated`,{detail:this.formData,bubbles:!0,composed:!0});this.dispatchEvent(t)}_handleSubmit(e){e.preventDefault();let t=this._collectFormData(),n=new CustomEvent(`formSubmitted`,{detail:t,bubbles:!0,composed:!0});this.dispatchEvent(n)}_collectFormData(){let e=this.querySelectorAll(`[name]`),t={};return e.forEach(e=>{let n=e.closest(`pi-form-group`)?.name;if(n){t[n]||(t[n]={});let r=e.closest(`pi-base-form-element`)||e.closest(`pi-text-input`)||e.closest(`pi-select-input`)||e.closest(`pi-checkbox-input`)||e.closest(`pi-toggle-switch`)||e.closest(`pi-radio-input-group`)||e.closest(`pi-text-area-input`);r?r.tagName==`PI-RADIO-INPUT-GROUP`||(t[n][r.name]=r.getValue()):e.tagName!=`PI-FORM-GROUP`&&(t[n][e.name]=e.value)}else{let n=e.closest(`pi-base-form-element`)||e.closest(`pi-text-input`)||e.closest(`pi-select-input`)||e.closest(`pi-checkbox-input`)||e.closest(`pi-toggle-switch`)||e.closest(`pi-radio-input-group`)||e.closest(`pi-text-area-input`);n?n.tagName==`PI-RADIO-INPUT`||(t[n.name]=n.getValue()):t[e.name]=e.value}}),t}_handleReset(e){e.preventDefault(),this.querySelectorAll(`[name]`).forEach(e=>{let t=e.closest(`pi-base-form-element`)||e.closest(`pi-text-input`)||e.closest(`pi-select-input`)||e.closest(`pi-checkbox-input`)||e.closest(`pi-toggle-switch`)||e.closest(`pi-radio-input-group`)||e.closest(`pi-text-area-input`);t?t.setValue(``):(e.tagName===`PI-TEXT-INPUT`||e.tagName===`PI-SELECT-INPUT`||e.tagName===`PI-TEXT-AREA-INPUT`||e.tagName===`PI-TOGGLE-INPUT`||e.tagName===`PI-RADIO-INPUT`||e.tagName===`PI-CHECKBOX-INPUT`)&&(e.value=``)}),this.formData={}}_handleSlotChange(){let e=this._collectFormData();this.formData=e}static styles=[e`
            .button_row {
                margin: var(--pi-form-button-row-margin, 1rem 0);
            }
        `]};export{a as PiForm};
//# sourceMappingURL=form.js.map