import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,K as n,W as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{t as s}from"./if-defined-CwjIndWH.js";import{n as c,t as l}from"./defaultCss-DSQ0WG3B.js";var u;function d(){return(d=e((()=>{i(),u=class extends t{static properties={};constructor(){super()}render(){return r`<slot></slot>`}static styles=n`
        :host {
            display: inline-block;
            padding: var(--pi-tabs-tab-padding, 0.5em 1em);
            cursor: var(--pi-tabs-tab-cursor, pointer);
            color: var(--pi-tabs-tab-text-color, #000);
            font-weight: var(--pi-tabs-tab-font-weight, normal);
            border-bottom: var(--pi-tabs-tab-border-bottom 2px solid transparent);
            background-color: var(--pi-tabs-tab-bg-color, #FFF);
            transition: background-color 0.5s ease, border 0.5s ease, color 0.5s ease;
            user-select: none;
        }

        :host([selected]) {
            font-weight: var(--pi-tabs-tab-font-weight-selected, normal);
            color: var(--pi-tabs-tab-text-color-selected, #000);
            background-color: var(--pi-tabs-tab-bg-color-selected, #DDD);
            border-bottom: var(--pi-tabs-tab-border-bottom-selected, #000);
        }
    `}})))()}var f;function p(){return(p=e((()=>{i(),f=class extends t{static get properties(){return{selectedTab:{type:String},tabList:{type:Array}}}constructor(){super(),this.selectedTab=``,this.tabList=[]}render(){return r`
            <slot @slotchange=${this.updateTabList}></slot>
        `}handleTabClick(e){this.selectedTab=e.getAttribute(`value`),this.updateSelectedTab()}updateSelectedTab(){this.tabList.forEach(e=>{e.getAttribute(`value`)===this.selectedTab?e.setAttribute(`selected`,!0):e.removeAttribute(`selected`)});let e=new CustomEvent(`tabSelected`,{detail:this.selectedTab,bubbles:!0,composed:!0});this.dispatchEvent(e)}updateTabList(){this.shadowRoot.querySelector(`slot`).assignedElements().forEach(e=>{e.tagName==`PI-TAB`&&(this.tabList.push(e),this.assignTabListener(e))}),this.initSelectedTab()}initSelectedTab(){!this.selectedTab&&this.tabList.length>0&&(this.selectedTab=this.tabList[0].getAttribute(`value`),this.updateSelectedTab())}assignTabListener(e){e.addEventListener(`click`,()=>this.handleTabClick(e))}static styles=[n`
            :host {
                display: flex;
                border-top: var(--pi-tabs-tab-header-border-top, none);
                border-right: var(--pi-tabs-tab-header-border-right, none);
                border-bottom: var(--pi-tabs-tab-header-border-bottom, 1px solid #ddd);
                border-left: var(--pi-tabs-tab-header-border-left, none);
            }
        `]}})))()}var m;function h(){return(h=e((()=>{i(),m=class extends t{static properties={};constructor(){super()}render(){return r`<slot></slot>`}static styles=n`
        :host {
            display: none;
            color: var(--pi-tabs-panel-text-color, inherit);
            background-color: var(--pi-tabs-panel-bg-color, inherit);
            padding: var(--pi-tabs-panel-padding, 1rem);
            border-style: var(--pi-tabs-panel-border-style, solid);
            border-width: var(--pi-tabs-panel-border-width, 1px);
            border-color: var(--pi-tabs-panel-border-color, #ddd);
        }
        
        :host([active]) {
            display: block;
        }
    `}})))()}var g;function _(){return(_=e((()=>{i(),g=class extends t{static get properties(){return{selectedTab:{type:String},panelList:{type:Array}}}constructor(){super(),this.selectedTab=``,this.panelList=[]}render(){return r`
            <slot @slotchange=${this.updatePanelList}></slot>
        `}updateSelectedTab(e){this.selectedTab=e,this.setActivePanel(this.selectedTab)}setActivePanel(e){this.panelList.forEach(t=>{t.getAttribute(`value`)===e?t.setAttribute(`active`,!0):t.removeAttribute(`active`)})}updatePanelList(){this.shadowRoot.querySelector(`slot`).assignedElements().forEach(e=>{e.tagName==`PI-TAB-PANEL`&&this.panelList.push(e)}),this.setActivePanel(this.selectedTab)}static styles=[n`
            
        `]}})))()}var v;function y(){return(y=e((()=>{i(),c(),v=class extends t{static get properties(){return{selectedTab:{type:String},tabListEl:{type:Object},panelListEl:{type:Object}}}constructor(){super(),this.selectedTab=``,this.tabListEl={},this.panelListEl={}}render(){return r`
            <slot @slotchange=${this.handleSlotChange}></slot>
        `}handleTabListSelection(e){this.selectedTab=e.detail,this.panelListEl.updateSelectedTab(this.selectedTab)}handleSlotChange(){this.shadowRoot.querySelector(`slot`).assignedElements({flatten:!0}).forEach(e=>{e.tagName==`PI-TAB-LIST`&&(e.addEventListener(`tabSelected`,e=>this.handleTabListSelection(e)),this.tabListEl=e),e.tagName==`PI-TAB-PANELS`&&(this.panelListEl=e)})}static styles=[l,n`
            :host {
                display: block;
            }
        `]}})))()}var b,x,S,C;function w(){return(w=e((()=>{i(),o(),s(),d(),p(),y(),_(),h(),a(`pi-tab`,u),a(`pi-tab-list`,f),a(`pi-tabs`,v),a(`pi-tab-panels`,g),a(`pi-tab-panel`,m),b={title:`Components/Tabs`,component:`pi-tabs`,tags:[`autodocs`],argTypes:{},args:{}},x=({})=>r`
    <pi-tabs>
        <pi-tab-list>
            <pi-tab value="tab1">Tab 1</pi-tab>
            <pi-tab value="tab2">Tab 2</pi-tab>
            <pi-tab value="tab3">Tab 3</pi-tab>
        </pi-tab-list>
        <pi-tab-panels>
            <pi-tab-panel value="tab1">
                <p>Content for tab 1</p>
            </pi-tab-panel>
            <pi-tab-panel value="tab2">
                <ul>
                    <li>Content</li>
                    <li>for</li>
                    <li>tab</li>
                    <li>2</li>
                </ul>
            </pi-tab-panel>
            <pi-tab-panel value="tab3">
                <h5>Content for tab 3</h5>
            </pi-tab-panel>
        </pi-tab-panels>
    </pi-tabs>
`,S=x.bind(),S.args={},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`({}) => html\`
    <pi-tabs>
        <pi-tab-list>
            <pi-tab value="tab1">Tab 1</pi-tab>
            <pi-tab value="tab2">Tab 2</pi-tab>
            <pi-tab value="tab3">Tab 3</pi-tab>
        </pi-tab-list>
        <pi-tab-panels>
            <pi-tab-panel value="tab1">
                <p>Content for tab 1</p>
            </pi-tab-panel>
            <pi-tab-panel value="tab2">
                <ul>
                    <li>Content</li>
                    <li>for</li>
                    <li>tab</li>
                    <li>2</li>
                </ul>
            </pi-tab-panel>
            <pi-tab-panel value="tab3">
                <h5>Content for tab 3</h5>
            </pi-tab-panel>
        </pi-tab-panels>
    </pi-tabs>
\``,...S.parameters?.docs?.source}}}})))()}w();export{S as Default,C as __namedExportsOrder,b as default};