import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import r from"./defaultCss.js";var i=class extends n{static get properties(){return{showDrawer:{type:Boolean,reflect:!0}}}constructor(){super(),this.showDrawer=!1}render(){return t`
            <div class="close_container">
                <span @click="${this.closeDrawer}">x</span>
            </div>

            <div class="content_container">
                <slot>
                    <p>
                        The drawer is controlled by the showDrawer boolean attribute on this component. Change that value from the parent to control the drawer's visbility. 
                    </p>
                    <p>
                        Alternatively, you may select this component from a querySelector and call closeDrawer(), openDrawer(), or toggleDrawer() on that element.
                    </p>
                    <p>
                        There is an default slot in the drawer where you can pass in content to override this message.
                    </p>
                </slot>
            </div>
        `}closeDrawer(){this.showDrawer=!1;let e=new CustomEvent(`drawerClosed`,{detail:this.showDrawer,bubbles:!0,composed:!0});this.dispatchEvent(e)}openDrawer(){this.showDrawer=!0;let e=new CustomEvent(`drawerOpened`,{detail:this.showDrawer,bubbles:!0,composed:!0});this.dispatchEvent(e)}toggleDrawer(){this.showDrawer?this.closeDrawer():this.openDrawer()}static styles=[r,e`
            :host {
                box-sizing: border-box;
                position: fixed;
                top: 0;
                left: 0;
                z-index: 10000;
                height: 100%;
                width: 256px;
                min-width: 256px;
                transform: translateX(-260px);
                transition: all 0.25s ease-in-out;
                background: var(--pi-nav-drawer-bg-color, #FFF);
                box-shadow: var(--pi-nav-drawer-box-shadow, 1px 1px 2px #666);
                padding: var(--pi-nav-drawer-padding, 1.2rem);
            }

            :host([showDrawer]) {
                transform: translateX(0px);
            }

            .close_container {
                box-sizing: border-box;
                position: absolute;
                top: 0px;
                right: 0px;
                cursor: pointer;
                font-size: 1.4rem;
                user-select: none;
                padding: var(--pi-nav-drawer-padding, 0.2rem 0.4rem);
                color: var(--pi-nav-drawer-close-color, #333);
            }
        `]};export{i as PiNavDrawer};
//# sourceMappingURL=navDrawer.js.map