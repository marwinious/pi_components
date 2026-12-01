import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,K as n,W as r,z as i}from"./iframe-C3HCFzFZ.js";var a;function o(){return(o=e((()=>{i(),a=class extends t{static get properties(){return{text:{type:String}}}constructor(){super(),this.text=``}render(){return r`
            ${this.text}
        `}static styles=[n`
            :host {
                display: inline-block;
                box-sizing: border-box;
                font-size: var(--pi-label-font-size, 1rem);
                text-transform: var(--pi-label-transform, none);
                color: var(--pi-label-color, #888);
                font-weight: var(--pi-label-font-weight, normal);
                padding: var(--pi-label-padding, 0 0 0 0.5rem);
                margin: var(--pi-label-margin, 0 0 0.25rem 0);
            }

            :host([block]) {
                display: block;
            }

            :host([no-padding]) {
                padding: 0;
            }

            :host([no-margin]) {
                margin: 0;
            }
        `]}})))()}var s;function c(){return(c=e((()=>{i(),s=class extends t{static get properties(){return{disabled:{type:Boolean},name:{type:String}}}constructor(){super(),this.disabled=!1,this.name=``}render(){return r`${this.renderInput()}`}renderInput(){throw Error(`renderInput() must be implemented in child class`)}_dispatchChangeEvent(e){let t=new CustomEvent(`change`,{detail:{name:this.name,value:e,group:this.closest(`pi-form-group`)?.name||null},bubbles:!0,composed:!0});this.dispatchEvent(t)}_handleInputChange(e){this.value=e.target.value,this._dispatchChangeEvent(this.value)}getValue(){return this.value}setValue(e){this.value=e,this._dispatchChangeEvent(this.value)}static styles=[n`
            :host { 
                display: inline-block;
            }
        `]}})))()}export{o as i,c as n,a as r,s as t};