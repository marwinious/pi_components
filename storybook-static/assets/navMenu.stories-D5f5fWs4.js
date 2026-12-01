import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,K as r,W as i,z as a}from"./iframe-C3HCFzFZ.js";import{n as o,t as s}from"./registerWebComp-n8spzcMk.js";import{t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./defaultCss-DSQ0WG3B.js";import{n as d,t as f}from"./repeat-QmhmGMNt.js";var p;function m(){return(m=e((()=>{a(),f(),l(),p=class extends n{static get properties(){return{items:{type:Array},vertical:{type:Boolean}}}connectedCallback(){super.connectedCallback()}constructor(){super(),this.items=[],this.vertical=!1}createSubnav(){}render(){return i`
            <ul class="nav_menu ${this.vertical?`vertical`:`horizontal`}">
                ${d(this.items,e=>e.label,e=>i`
                    <li class="menu_item">
                        <a href=${e.href}>${e.label}</a>

                        ${e.children?i`
                            <ul class="sub_nav_menu">
                                ${d(e.children,e=>e.label,e=>i`
                                    <li class="menu_item">
                                        <a href=${e.href}>${e.label}</a>

                                        ${e.children?i`
                                            <ul class="sub_nav_menu">
                                                ${d(e.children,e=>e.label,e=>i`
                                                    <li class="menu_item">
                                                        <a href=${e.href}>${e.label}</a>
                                                    </li>
                                                `)}
                                            </ul>
                                        `:null}
                                    </li>
                                `)}
                            </ul>
                        `:null}
                    </li>
                `)}
            </ul>
        `}static styles=[u,r`
            :host {
                display: block;

            }

            .nav_menu {
                list-style: none;
                padding: 0;
                margin: 0;
            }

            /* HORIZONTAL ROOT MENU */
            .nav_menu.horizontal {
                display: flex; /* Lays out top-level items side-by-side */
            }

            .menu_item {
                position: relative;
            }

            .nav_menu > .menu_item {
                position: relative;
                display: block;
            }

            .nav_menu > .menu_item a {
                padding: var(--pi-nav-menu-item-padding, 10px 15px);
                background: var(--pi-nav-menu-item-background, transparent);
                color: var(--pi-nav-menu-item-text-color, blue);
                display: block;
                text-decoration: var(--pi-nav-menu-item-text-decoration, none);
            }

            .nav_menu > .menu_item a:hover {
                background: var(--pi-nav-menu-item-hover-background, #ddd);
                color: var(--pi-nav-menu-item-text-hover-color, inherit);
            }

            /* GLOBAL SUB NAV MENU */
            .sub_nav_menu {
                list-style: none;
                padding: 0;
                margin: 0;
                visibility: hidden;
                opacity: 0;
                position: absolute; /* Allows it to 'fly out' over content */
                top: var(--pi-nav-menu-sub-nav-top, 100%); /* Positions it right below the parent item */
                left: var(--pi-nav-menu-sub-nav-left, 0);
                background: var(--pi-nav-menu-sub-nav-background, #f9f9f9);
                border: var(--pi-nav-menu-sub-nav-border, 1px solid #ccc);
                min-width: var(--pi-nav-menu-sub-nav-min-width, 150px);
                z-index: var(--pi-nav-menu-sub-nav-z-index, 10);
                transition: var(--pi-nav-menu-sub-nav-transition, opacity 0.5s);
            }

            .menu_item:hover > .sub_nav_menu {
                visibility: visible;
                opacity: 1;
            }

            .sub_nav_menu > .menu_item:hover > .sub_nav_menu {
                top: var(--pi-nav-menu-sub-sub-nav-top, 0);
                left: var(--pi-nav-menu-sub-sub-nav-left, 100%);
            }

            /* VERTICAL MENU */
            .nav_menu.vertical,
            .nav_menu.vertical > .menu_item a {
                display: inline-block;
            }

            .nav_menu.vertical .menu_item:hover > .sub_nav_menu {
                top: var(--pi-nav-menu-vertical-sub-nav-top, 0); /* Align with parent sub-item */
                left: var(--pi-nav-menu-vertical-sub-nav-left, 100%); /* Fly out to the right */
            }
        `]}})))()}var h=t({Default:()=>y,__namedExportsOrder:()=>b,default:()=>_}),g,_,v,y,b;function x(){return(x=e((()=>{a(),s(),c(),m(),o(`pi-nav-menu-test`,p),g=[{label:`Home`,href:`/`},{label:`Products`,href:`/products`,children:[{label:`Software`,href:`/products/software`},{label:`Hardware`,href:`/products/hardware`,children:[{label:`Drivers`,href:`/drivers`},{label:`Documentation`,href:`/docs`}]}]},{label:`Contact`,href:`/contact`}],_={title:`Components/Navigation/Nav Menu`,component:`pi-nav-menu-test`,tags:[`autodocs`],argTypes:{vertical:{control:`boolean`,name:`vertical`,description:`Changes to vertical menu`,table:{type:{summary:`string`},defaultValue:{summary:``}}}},args:{vertical:!1}},v=({vertical:e})=>i`
    <pi-nav-menu-test
    .items=${g}
    ?vertical=${e}
    ></pi-nav-menu-test>
`,y=v.bind(),y.args={},b=[`Default`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`({ vertical }) => html\`
    <pi-nav-menu-test
    .items=\${menuData}
    ?vertical=\${vertical}
    ></pi-nav-menu-test>
\``,...y.parameters?.docs?.source}}}})))()}export{h as n,x as t};