import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";var r=class extends n{static get properties(){return{selectedTab:{type:String},panelList:{type:Array}}}constructor(){super(),this.selectedTab=``,this.panelList=[]}render(){return t`
            <slot @slotchange=${this.updatePanelList}></slot>
        `}updateSelectedTab(e){this.selectedTab=e,this.setActivePanel(this.selectedTab)}setActivePanel(e){this.panelList.forEach(t=>{t.getAttribute(`value`)===e?t.setAttribute(`active`,!0):t.removeAttribute(`active`)})}updatePanelList(){this.shadowRoot.querySelector(`slot`).assignedElements().forEach(e=>{e.tagName==`PI-TAB-PANEL`&&this.panelList.push(e)}),this.setActivePanel(this.selectedTab)}static styles=[e`
            
        `]};export{r as PiTabPanels};
//# sourceMappingURL=tabPanels.js.map