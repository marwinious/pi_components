import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import r from"./defaultCss.js";var i=class extends n{static get properties(){return{selectedTab:{type:String},tabListEl:{type:Object},panelListEl:{type:Object}}}constructor(){super(),this.selectedTab=``,this.tabListEl={},this.panelListEl={}}render(){return t`
            <slot @slotchange=${this.handleSlotChange}></slot>
        `}handleTabListSelection(e){this.selectedTab=e.detail,this.panelListEl.updateSelectedTab(this.selectedTab)}handleSlotChange(){this.shadowRoot.querySelector(`slot`).assignedElements({flatten:!0}).forEach(e=>{e.tagName==`PI-TAB-LIST`&&(e.addEventListener(`tabSelected`,e=>this.handleTabListSelection(e)),this.tabListEl=e),e.tagName==`PI-TAB-PANELS`&&(this.panelListEl=e)})}static styles=[r,e`
            :host {
                display: block;
            }
        `]};export{i as PiTabs};
//# sourceMappingURL=tabs.js.map