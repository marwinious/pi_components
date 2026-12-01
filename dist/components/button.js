import{css as e,unsafeCSS as t}from"./css-tag.js";import{html as n}from"./lit-html.js";import{LitElement as r}from"./lit-element.js";import"./index2.js";import i from"./common.css.js";import{classMap as a}from"lit/directives/class-map.js";import o from"./buttonSeverityCss.js";import s from"./buttonVariantCss.js";import c from"./buttonIconsCss.js";import l from"./buttonBadgeCss.js";import{PiBadge as u}from"./badge.js";import{register as d}from"../utils/registerWebComp.js";d(`pi-badge`,u);var f=class extends r{static get properties(){return{disabled:{type:Boolean},hasIcon:{type:Boolean},severity:{type:String},raised:{type:Boolean},rounded:{type:Boolean},squared:{type:Boolean},variant:{type:String},badge:{type:String},type:{type:String}}}updated(e){super.updated(e),e.has(`hasIcon`)&&(this.hasIcon?this.setAttribute(`has-icon`,``):this.removeAttribute(`has-icon`))}constructor(){super(),this.disabled=!1,this.hasIcon=!1,this.severity=``,this.raised=!1,this.rounded=!1,this.squared=!1,this.variant=!1,this.badge=null,this.type=`button`}render(){let e={[`btn_severity_${this.severity}`]:!0,[`btn_variant_${this.variant}`]:!0,raised:this.raised===!0,rounded:this.rounded===!0,squared:this.squared===!0};return n`
            <button 
            type="${this.type}"
            class=${a(e)}
            ?disabled=${this.disabled}
            @click=${this._handleClick}
            >

                <span class="button_content_container">
                    <!-- Optional icon -->
                    <span class="button_icon_container">
                        <slot name="icon" @slotchange=${this._handleIconSlotChange}></slot>
                    </span>

                    <!-- Button text -->
                    ${this.variant==`iconOnly`?null:n`
                        <slot></slot>
                    `}
                    

                    <!-- Optional Badge -->
                    <pi-badge>${this.badge}</pi-badge>
                </span>
                
            </button>
        `}_handleClick(e){e.stopPropagation(),this.type===`submit`?this.dispatchEvent(new CustomEvent(`pi-submit`,{detail:e,composed:!0,bubbles:!0})):this.dispatchEvent(new CustomEvent(`click`,{detail:e}))}_handleIconSlotChange(e){let t=e.target.assignedNodes({flatten:!0});this.hasIcon=t.length>0}static styles=[o,s,c,l,t(i),e`
            :host {
                display: inline-flex;
                align-items: flex-start;
                justify-content: center;
            }

            :host([fullWidth]) {
                width: 100%;
            }

            button {
                display: block;
                height: 100%;
                width: 100%;
                padding: 0;
                border-radius: var(--pi-button-border-radius, 5px);
                font-weight: var(--pi-button-font-weight, bold);
                font-size: var(--pi-button-font-size, 16px);
                cursor: var(--pi-button-cursor, pointer);
                user-select: none; 
                transition: background-color 0.2s ease, border 0.2s ease, color 0.2s ease;
                background: var(--pi-button-bg-color, #333);
                border: var(--pi-button-border, solid 1px #333);
                color: var(--pi-button-text-color, #FFF);

                &:hover {
                    background: var(--pi-button-hover-bg-color, #666);
                    border-color: var(--pi-button-hover-border-color, #666);
                    color: var(--pi-button-hover-text-color, #FFF);
                }

                &:active {
                    background: var(--pi-button-active-bg-color, #FFF);
                    color: var(--pi-button-active-text-color, #000);
                    border-color: var(--pi-button-active-border-color, #000);
                }

                &:disabled, &[disabled] {
                    background: var(--pi-button-disabled-bg-color, #bbb);
                    border-color: var(--pi-button-disabled-border-color, #bbb);
                    color: var(--pi-button-disabled-text-color, #fff);
                    cursor: not-allowed;
                    pointer-events: none;
                }
            }

            .button_content_container {
                display: flex;
                align-items: center;
                gap: var(--pi-button-content-gap, 5px);
                padding: var(--pi-button-padding, 7px 12px);
                justify-content: center;
            }

            :host([icon]:not([variant="iconOnly"])) .button_content_container,
            :host([badge]:not([variant="iconOnly"])) .button_content_container {
                gap: var(--pi-button-content-gap, 5px);
            }

            :host([icon][variant="iconOnly"]) .button_content_container {
                padding: 0.5rem;
            }

            :host([icon][variant="iconOnly"][rounded]) .button_content_container {
                padding: 0.14rem;
            }

            .button_icon_container {
                display: none;
                align-items: center;
                justify-content: center;
                /* width: var(--pi-button-icon-width, 15px); */
                height: var(--pi-button-icon-height, 15px);
                fill: var(--pi-button-icon-fill-color, #FFF);
            }

            /* If any element is slotted into the "icon" slot... */
            :host([has-icon]) .button_icon_container {
                 display: inline-flex; /* Show the container */
                 width: var(--pi-button-icon-width, 15px); 
                 height: var(--pi-button-icon-height, 15px);
            }

            pi-badge { 
                display: none;
            }

            :host([badge]) pi-badge {
                display: inline-flex;
            }

        `]};export{f as PiButton};
//# sourceMappingURL=button.js.map