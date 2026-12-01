import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";var r=class extends n{static get properties(){return{selectedTab:{type:String},tabList:{type:Array}}}constructor(){super(),this.selectedTab=``,this.tabList=[]}render(){return t`
            <slot @slotchange=${this.updateTabList}></slot>
        `}handleTabClick(e){this.selectedTab=e.getAttribute(`value`),this.updateSelectedTab()}updateSelectedTab(){this.tabList.forEach(e=>{e.getAttribute(`value`)===this.selectedTab?e.setAttribute(`selected`,!0):e.removeAttribute(`selected`)});let e=new CustomEvent(`tabSelected`,{detail:this.selectedTab,bubbles:!0,composed:!0});this.dispatchEvent(e)}updateTabList(){this.shadowRoot.querySelector(`slot`).assignedElements().forEach(e=>{e.tagName==`PI-TAB`&&(this.tabList.push(e),this.assignTabListener(e))}),this.initSelectedTab()}initSelectedTab(){!this.selectedTab&&this.tabList.length>0&&(this.selectedTab=this.tabList[0].getAttribute(`value`),this.updateSelectedTab())}assignTabListener(e){e.addEventListener(`click`,()=>this.handleTabClick(e))}static styles=[e`
            :host {
                display: flex;
                border-top: var(--pi-tabs-tab-header-border-top, none);
                border-right: var(--pi-tabs-tab-header-border-right, none);
                border-bottom: var(--pi-tabs-tab-header-border-bottom, 1px solid #ddd);
                border-left: var(--pi-tabs-tab-header-border-left, none);
            }
        `]};export{r as PiTabList};
//# sourceMappingURL=tabList.js.map