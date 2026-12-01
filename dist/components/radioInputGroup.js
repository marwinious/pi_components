import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import"./index2.js";import{register as n}from"../utils/registerWebComp.js";import r from"./defaultCss.js";import{PiBaseFormElement as i}from"./baseFormElement.js";import{PiLabel as a}from"./label.js";n(`pi-base-form-element`,i),n(`pi-label`,a);var o=class extends i{static get properties(){return{label:{type:String},name:{type:String},value:{type:String},radios:{type:Array},disabled:{type:Boolean}}}constructor(){super(),this.label=``,this.name=``,this.value=``,this.radios=[],this.disabled=!1}connectedCallback(){super.connectedCallback(),this.addEventListener(`radio-change`,e=>this._handleRadioElementChange(e))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`radio-change`,e=>this._handleRadioElementChange(e))}render(){return t`
            <pi-label 
            text=${this.label}
            block
            no-padding
            ?hidden=${this.label==``}
            ></pi-label>
            
            <slot @slotchange=${this._handleSlotChange}></slot>
        `}_handleRadioElementChange(e){this.disabled||(e.detail?.value!==void 0&&(this.value=e.detail.value,this._dispatchChangeEvent(e.detail.value)),this.syncCheckedRadio())}syncCheckedRadio(){this.radios.forEach(e=>{e.value!==this.value&&(e.checked=!1)})}_collectRadioData(){let e=this.querySelectorAll(`[name]`),t=``;return e.forEach(e=>{let n=e.closest(`pi-radio-input`);n?n.checked&&(t=n.getValue()):t=e.value}),t}_handleSlotChange(){this.radios=this.querySelectorAll(`pi-radio-input`),this.disabled&&this.radios.forEach(e=>{e.disabled=!0});let e=this._collectRadioData();this.value=e}static styles=[r,e`
            :host {
                display: block;
                position: relative;
                box-sizing: border-box;
            }
        `]};export{o as PiRadioInputGroup};
//# sourceMappingURL=radioInputGroup.js.map