import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";var r=class extends n{static get properties(){return{cols:{type:Number}}}constructor(){super(),this.cols=0}render(){return this.cols>0&&(this.style.gridColumn=`span ${this.cols}`),t`
            <slot></slot>
        `}static styles=[e`
            :host {
                display: block;
                grid-column: auto;
                width: 100%;
                min-width: 0;
                box-sizing: border-box;
            }
        `]};export{r as PiGridColumn};
//# sourceMappingURL=gridColumn.js.map