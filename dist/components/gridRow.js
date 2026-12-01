import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";var r=class extends n{static get properties(){return{}}constructor(){super()}render(){return t`
            <slot></slot>
        `}static styles=[e`
            :host {
                display: grid;
                grid-template-columns: var(--pi-grid-template-columns, repeat(12, 1fr)); /* 12-column layout */
                /* gap: 16px; Space between columns */
                width: 100%;
                box-sizing: border-box;
            }

            @media (max-width: 768px) {
                :host {
                    grid-template-columns: var(--pi-grid-template-columns-mw-768, repeat(6, 1fr)); /* Switch to 6 columns */
                }
            }

            @media (max-width: 480px) {
                :host {
                    grid-template-columns: var(--pi-grid-template-columns-mw-480, repeat(2, 1fr)); /* Switch to 6 columns */
                }
            }
        `]};export{r as PiGridRow};
//# sourceMappingURL=gridRow.js.map