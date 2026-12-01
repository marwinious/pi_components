import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";var r=class extends n{static get properties(){return{}}constructor(){super()}render(){return t`
            <slot></slot>
        `}static styles=[e`
            :host {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: var(--pi-badge-width, 10px);
                height: var(--pi-badge-height, 10px);
                font-size: var(--pi-badge-font-size, 0.75rem);
                border-radius: var(--pi-badge-border-radius, 50%);
                background: var(--pi-badge-background-color, rgba(0,0,0,0.25));
                padding: var(--pi-badge-padding, 0.27rem);
                color: var(--pi-badge-text-color, #FFF);
            }
        `]};export{r as PiBadge};
//# sourceMappingURL=badge.js.map