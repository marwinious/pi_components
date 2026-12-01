import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,K as n,W as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{r as s,t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./defaultCss-DSQ0WG3B.js";var d;function f(){return(f=e((()=>{i(),l(),d=class extends t{static get properties(){return{value:{type:Number},fillColor:{type:String,attribute:`fill-color`},trackColor:{type:String,attribute:`track-color`},textColor:{type:String,attribute:`text-color`},height:{type:String},showLabel:{type:Boolean,attribute:`show-label`},labelPosition:{type:String,attribute:`label-position`},decimals:{type:Number}}}constructor(){super(),this.value=0,this.fillColor=`#3b82f6`,this.trackColor=`#e5e7eb`,this.textColor=``,this.height=`16px`,this.showLabel=!1,this.labelPosition=`after`,this.decimals=0}get _clampedValue(){let e=Number(this.value);return Number.isNaN(e)?0:Math.min(100,Math.max(0,e))}get _formattedLabel(){return`${this._clampedValue.toFixed(this.decimals)}%`}_renderLabel(){if(!this.showLabel)return``;let e=this.textColor||(this.labelPosition===`inside`?`#ffffff`:`inherit`);return r`
            <span
                class="progress-label ${this.labelPosition===`inside`?`inside`:``}"
                style="color: ${e};"
            >
                ${this._formattedLabel}
            </span>
        `}render(){let e=this.labelPosition,t=this.showLabel&&(e===`above`||e===`before`),n=this.showLabel&&(e===`below`||e===`after`),i=this.showLabel&&e===`inside`;return r`
            <div class="wrapper layout-${e}">
                ${t?this._renderLabel():``}

                <div
                    class="track"
                    role="progressbar"
                    aria-valuenow="${this._clampedValue}"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    style="height: ${this.height}; background-color: ${this.trackColor};"
                >
                    <div
                        class="fill"
                        style="width: ${this._clampedValue}%; background-color: ${this.fillColor};"
                    >
                        ${i?this._renderLabel():``}
                    </div>
                </div>

                ${n?this._renderLabel():``}
            </div>
        `}static styles=[u,n`
            :host {
                display: block;
                width: 100%;
            }

            .wrapper {
                display: flex;
                width: 100%;
                gap: var(--pi-progress-bar-gap, 8px);
            }

            .layout-above,
            .layout-below {
                flex-direction: column;
            }

            .layout-before,
            .layout-after,
            .layout-inside {
                flex-direction: row;
                align-items: center;
            }

            .track {
                flex: 1 1 auto;
                width: 100%;
                border-radius: var(--pi-progress-bar-track-border-radius, 9999px);
                overflow: hidden;
                position: relative;
            }

            .fill {
                height: 100%;
                border-radius: var(--pi-progress-bar-fill-border-radius, 9999px);
                transition: var(--pi-progress-bar-fill-transition, width 0.4s ease-in-out, background-color 0.3s ease);
                display: flex;
                align-items: center;
                justify-content: flex-end;
                overflow: hidden;
            }

            .progress-label {
                font-size: var(--pi-progress-bar-label-font-size, 0.875rem);
                font-weight: var(--pi-progress-bar-label-font-weight, 600);
                line-height: var(--pi-progress-bar-label-line-height, 1);
                white-space: nowrap;
                user-select: none;
            }

            .progress-label.inside {
                padding: var(--pi-progress-bar-label-inside-padding, 0 8px);
                font-size: var(--pi-progress-bar-label-inside-font-size, 0.75rem);
            }
        `]}})))()}var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{i(),o(),c(),f(),a(`pi-progress-bar`,d),p={title:`Components/Progress Bar`,component:`pi-progress-bar`,tags:[`autodocs`],argTypes:{value:{control:{type:`range`,min:0,max:100,step:1},name:`value`,description:`Current progress percentage (clamped between 0 and 100)`,table:{type:{summary:`number`},defaultValue:{summary:`0`}}},fillColor:{control:`color`,name:`fill-color (optional)`,description:`Background color of the filled progress portion`,table:{type:{summary:`string`},defaultValue:{summary:`#3b82f6`}}},trackColor:{control:`color`,name:`track-color (optional)`,description:`Background color of the progress bar track`,table:{type:{summary:`string`},defaultValue:{summary:`#e5e7eb`}}},textColor:{control:`color`,name:`text-color (optional)`,description:`Color of the percentage label (defaults to #ffffff when inside, or inherits otherwise)`,table:{type:{summary:`string`},defaultValue:{summary:``}}},height:{control:`text`,name:`height (optional)`,description:`CSS height of the progress track`,table:{type:{summary:`string`},defaultValue:{summary:`16px`}}},showLabel:{control:`boolean`,name:`show-label (optional)`,description:`Displays the formatted percentage label`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},labelPosition:{control:`select`,options:[`inside`,`above`,`below`,`before`,`after`],name:`label-position (optional)`,description:`Position of the percentage label relative to the bar`,table:{type:{summary:`'inside' | 'above' | 'below' | 'before' | 'after'`},defaultValue:{summary:`after`}}},decimals:{control:`number`,name:`decimals (optional)`,description:`Number of decimal places displayed in the percentage label`,table:{type:{summary:`number`},defaultValue:{summary:`0`}}}},args:{value:65,fillColor:`#3b82f6`,trackColor:`#e5e7eb`,textColor:``,height:`16px`,showLabel:!1,labelPosition:`after`,decimals:0}},m=({value:e,fillColor:t,trackColor:n,textColor:i,height:a,showLabel:o,labelPosition:c,decimals:l})=>r`
    <pi-progress-bar
        value=${e}
        fill-color=${s(t==``?void 0:t)}
        track-color=${s(n==``?void 0:n)}
        text-color=${s(i==``?void 0:i)}
        height=${s(a==``?void 0:a)}
        ?show-label=${o}
        label-position=${s(c==``?void 0:c)}
        decimals=${l}
    ></pi-progress-bar>
`,h={render:m},g={render:m,args:{value:88,showLabel:!0,labelPosition:`after`}},_={render:m,args:{value:72,height:`24px`,fillColor:`#10b981`,showLabel:!0,labelPosition:`inside`}},v={render:m,args:{value:43.5,decimals:1,height:`10px`,fillColor:`#8b5cf6`,textColor:`#6d28d9`,showLabel:!0,labelPosition:`above`}},y={render:m,args:{value:50,showLabel:!0,labelPosition:`below`}},b={render:m,args:{value:30,showLabel:!0,labelPosition:`before`}},x={render:m,args:{value:100,fillColor:`#10b981`,showLabel:!0,labelPosition:`after`}},S=[`Default`,`WithLabelAfter`,`LabelInside`,`LabelAboveWithDecimals`,`LabelBelow`,`LabelBefore`,`Complete`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: Template
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        value: 88,
        showLabel: true,
        labelPosition: 'after'
    }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        value: 72,
        height: '24px',
        fillColor: '#10b981',
        showLabel: true,
        labelPosition: 'inside'
    }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        value: 43.5,
        decimals: 1,
        height: '10px',
        fillColor: '#8b5cf6',
        textColor: '#6d28d9',
        showLabel: true,
        labelPosition: 'above'
    }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        value: 50,
        showLabel: true,
        labelPosition: 'below'
    }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        value: 30,
        showLabel: true,
        labelPosition: 'before'
    }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        value: 100,
        fillColor: '#10b981',
        showLabel: true,
        labelPosition: 'after'
    }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Complete,h as Default,v as LabelAboveWithDecimals,b as LabelBefore,y as LabelBelow,_ as LabelInside,g as WithLabelAfter,S as __namedExportsOrder,p as default};