import{css as e,unsafeCSS as t}from"./css-tag.js";import{html as n}from"./lit-html.js";import{LitElement as r}from"./lit-element.js";import"./index2.js";import i from"./defaultCss.js";import a from"./common.css.js";var o=class extends r{static get properties(){return{label:{type:String},removable:{type:Boolean},isVisible:{type:Boolean}}}constructor(){super(),this.label=``,this.removable=!1,this.isVisible=!0}render(){return n`
            <!-- <div class="icon"></div> -->
            <!-- <div class="image"></div> -->
            <div class="label">${this.label}</div>

            ${this.removable?n`
                <div class="remove_icon" @click=${this.closeChip}>X</div>
            `:null}
        `}closeChip(){this.isVisible=!1,this.toggleAttribute(`hidden`,!this.isVisible)}static styles=[i,t(a),e`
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
        `]};export{o as PiChip};
//# sourceMappingURL=chip.js.map