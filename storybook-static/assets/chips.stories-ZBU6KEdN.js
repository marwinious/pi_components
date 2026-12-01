import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,J as n,K as r,W as i,z as a}from"./iframe-C3HCFzFZ.js";import{n as o,t as s}from"./registerWebComp-n8spzcMk.js";import{t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./defaultCss-DSQ0WG3B.js";import{n as d,t as f}from"./common-ClSclhav.js";var p;function m(){return(m=e((()=>{a(),l(),d(),p=class extends t{static get properties(){return{label:{type:String},removable:{type:Boolean},isVisible:{type:Boolean}}}constructor(){super(),this.label=``,this.removable=!1,this.isVisible=!0}render(){return i`
            <!-- <div class="icon"></div> -->
            <!-- <div class="image"></div> -->
            <div class="label">${this.label}</div>

            ${this.removable?i`
                <div class="remove_icon" @click=${this.closeChip}>X</div>
            `:null}
        `}closeChip(){this.isVisible=!1,this.toggleAttribute(`hidden`,!this.isVisible)}static styles=[u,n(f),r`
            :host {
                display: inline-flex;
                background: #eee;
                border-radius: 16px;
                padding: 0.5rem 0.75rem;
                align-items: center;
                gap: 0.5rem;
            }

            :host([hidden]) {
                display: none;
            }

            .label {
                color: #444;
                font-size: 14px;
            }

            .remove_icon {
                border: solid 1px #444;
                border-radius: 50%;
                font-size: 8px;
                padding: 0.15rem 0.25rem;
                cursor: pointer;
                user-select: none;
            }
        `]}})))()}var h,g,_,v;function y(){return(y=e((()=>{a(),s(),c(),m(),o(`pi-chip`,p),h={title:`Components/Chips`,component:`pi-chip`,tags:[`autodocs`],argTypes:{label:{control:`text`,name:`label`,description:`Label for chip`,table:{type:{summary:`string`},defaultValue:{summary:``}}},removable:{control:`boolean`,name:`Removable`,description:`Allows chip to be removed`,table:{type:{summary:`string`},defaultValue:{summary:``}}}},args:{label:`Chip label`,removable:!1}},g=({label:e,removable:t})=>i`
    <pi-chip 
    label=${e}
    ?removable=${t}
    ></pi-chip>
`,_=g.bind(),_.args={},v=[`Default`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`({ label, removable }) => html\`
    <pi-chip 
    label=\${label}
    ?removable=\${removable}
    ></pi-chip>
\``,..._.parameters?.docs?.source}}}})))()}y();export{_ as Default,v as __namedExportsOrder,h as default};