import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";var r=class extends n{static get properties(){return{disabled:{type:Boolean},name:{type:String}}}constructor(){super(),this.disabled=!1,this.name=``}render(){return t`${this.renderInput()}`}renderInput(){throw Error(`renderInput() must be implemented in child class`)}_dispatchChangeEvent(e){let t=new CustomEvent(`change`,{detail:{name:this.name,value:e,group:this.closest(`pi-form-group`)?.name||null},bubbles:!0,composed:!0});this.dispatchEvent(t)}_handleInputChange(e){this.value=e.target.value,this._dispatchChangeEvent(this.value)}getValue(){return this.value}setValue(e){this.value=e,this._dispatchChangeEvent(this.value)}static styles=[e`
            :host { 
                display: inline-block;
            }
        `]};export{r as PiBaseFormElement};
//# sourceMappingURL=baseFormElement.js.map