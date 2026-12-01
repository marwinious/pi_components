import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,K as n,W as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{r as s,t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./defaultCss-DSQ0WG3B.js";import{a as d,i as f,n as p,o as m,r as h,t as g}from"./iconBase-DkdnndjB.js";var _;function v(){return(v=e((()=>{i(),l(),_=class extends t{static get properties(){return{sticky:{type:Boolean},showNavIcon:{type:Boolean},title:{type:String}}}constructor(){super(),this.sticky=!1,this.showNavIcon=!1,this.title=``}connectedCallback(){super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback()}render(){return r`
            <div class="prepend_container">
                <slot name="prepend">
                    ${this.showNavIcon?r`
                        <div 
                        class="nav_icon"
                        @click=${this.handleNavIconClick}
                        >
                            <slot name="menuIcon"></slot>
                        </div>
                    `:null}
                </slot>
            </div>

            <div class="header_content">
                <div class="header_title">
                    <slot name="title">${this.title}</slot>
                </div>

                <slot name="headerContent"></slot>
            </div>

            <div class="append_container">
                <slot name="append"></slot>
            </div>
        `}handleNavIconClick(){let e=new CustomEvent(`navIconClick`,{detail:!1,bubbles:!0,composed:!0});this.dispatchEvent(e)}static styles=[u,n`
            :host {
                box-sizing: border-box;
                display: flex;
                align-items: center;
                /* border: solid 1px blue; */
                padding: var(--pi-header-bar-padding, 0.8rem);
                box-shadow: var(--pi-header-bar-box-shadow, 0px 1px 2px #666);
                gap: var(--pi-header-bar-gap, 1.2rem);
                background-color: var(--pi-header-bar-background-color, #fff);
                width: 100%;
                z-index: 9999;
            }

            :host([sticky]) {
                position: fixed;
                top: 0;
                left: 0;
            }

            .nav_icon {
                width: var(--pi-header-bar-nav-icon-width, 25px);
                height: var(--pi-header-bar-nav-icon-height, 25px);
                cursor: var(--pi-header-bar-nav-icon-cursor, pointer);
                border-radius: var(--pi-header-bar-nav-icon-border-radius, 50%);
                padding: var(--pi-header-bar-nav-icon-padding, 5px);
                transition: var(--pi-header-bar-nav-icon-transition, all 0.25s ease-in-out);
                fill: var(--pi-header-bar-nav-icon-color, #333);
                color: var(--pi-header-bar-nav-icon-color, #333);

                &:hover {
                    background: var(--pi-header-bar-nav-icon-hover-bg-color, rgba(0,0,0,0.1));
                    fill: var(--pi-header-bar-nav-icon-hover-color, #333);
                }
            }

            .header_content {
                display: flex;
                flex-direction: row;
                gap: var(--pi-header-bar-content-gap, 1rem);
                flex-grow: 1;
                align-items: var(--pi-header-bar-content-align-items, center);
            }

            .header_title,
            slot[name="headerContent"] {
                flex-shrink: 0;
            }

            .header_title {
                font-size: var(--pi-header-bar-title-font-size, 1.4rem);
                color: var(--pi-header-bar-title-text-color, #333);
                font-weight: var(--pi-header-bar-title-font-weight, normal);
            }

            slot[name="headerContent"] {
                color: var(--pi-header-bar-content-text-color, #333);
                font-size: var(--pi-header-bar-content-font-size, 1.0rem);
                font-weight: var(--pi-header-bar-content-font-weight, normal);
            }
        `]}})))()}var y;function b(){return(b=e((()=>{i(),h(),g(),f(`pi-icon-base`,p),y=class extends t{static get properties(){return{pathData:{type:String}}}constructor(){super(),this.pathData=`m22 16.75c0-.414-.336-.75-.75-.75h-18.5c-.414 0-.75.336-.75.75s.336.75.75.75h18.5c.414 0 .75-.336.75-.75zm0-5c0-.414-.336-.75-.75-.75h-18.5c-.414 0-.75.336-.75.75s.336.75.75.75h18.5c.414 0 .75-.336.75-.75zm0-5c0-.414-.336-.75-.75-.75h-18.5c-.414 0-.75.336-.75.75s.336.75.75.75h18.5c.414 0 .75-.336.75-.75z`}render(){return r`
            <pi-icon-base 
            pathData=${this.pathData}
            clipRule="evenodd"
            fillRule="evenodd"
            strokeLineJoin="round"
            strokeMiterLimit="2"
            ></pi-icon-base>
        `}static styles=[n`
            
        `]}})))()}var x,S,C,w;function T(){return(T=e((()=>{i(),o(),c(),v(),d(),b(),a(`pi-icon-handler`,m),a(`pi-icon-menu-hamburger-rounded`,y),a(`pi-header-bar`,_),x={title:`Components/Headers/Header Bar`,component:`pi-header-bar`,tags:[`autodocs`],argTypes:{title:{control:`text`,name:`title (optional)`,description:`Title for bar`,table:{type:{summary:`string`},defaultValue:{summary:``}}},sticky:{control:`boolean`,name:`sticky (optional)`,description:`Enables sticky mode`,table:{type:{summary:`boolean`},defaultValue:{summary:``}}},showNavIcon:{control:`boolean`,name:`showNavIcon (optional)`,description:`Shows the nav icon at front of bar`,table:{type:{summary:`string`},defaultValue:{summary:``}}}},args:{title:`Header Bar Title`,sticky:!1,showNavIcon:!0}},S=({title:e,sticky:t,showNavIcon:n})=>r`
    <pi-header-bar
    title=${s(e==``?void 0:e)}
    ?sticky=${t}
    ?showNavIcon=${n}
    >
        <pi-icon-handler icon="menu-hamburger-rounded" slot="menuIcon"></pi-icon-handler>

        <div slot="headerContent">Testing header content</div>
    </pi-header-bar>
`,C=S.bind(),C.args={},w=[`Default`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`({ title, sticky, showNavIcon }) => html\`
    <pi-header-bar
    title=\${ifDefined(title != '' ? title : undefined)}
    ?sticky=\${sticky}
    ?showNavIcon=\${showNavIcon}
    >
        <pi-icon-handler icon="menu-hamburger-rounded" slot="menuIcon"></pi-icon-handler>

        <div slot="headerContent">Testing header content</div>
    </pi-header-bar>
\``,...C.parameters?.docs?.source}}}})))()}T();export{C as Default,w as __namedExportsOrder,x as default};