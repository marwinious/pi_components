import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import{unsafeHTML as r}from"lit/directives/unsafe-html.js";var i=class extends n{static get properties(){return{icon:{type:String}}}constructor(){super(),this.icon=``}render(){return t`
            <div class="icon">${r(`<pi-icon-`+this.icon+`></pi-icon-`+this.icon)}</div>
        `}static styles=[e`
            :host {
                display: var(--pi-icons-display, inline-flex);
                align-items: var(--pi-icons-align-items, center);
                justify-content: var(--pi-icons-justify-content, center);
                height: var(--pi-icons-height, 100%);
            }

            .icon {
                display: var(--pi-icons-display, inline-flex);
                height: var(--pi-icons-height, 100%);

                * {
                    display: var(--pi-icons-display, inline-flex);
                    height: var(--pi-icons-height, 100%);
                }
            }
        `]};export{i as PiIconHandler};
//# sourceMappingURL=iconHandler.js.map