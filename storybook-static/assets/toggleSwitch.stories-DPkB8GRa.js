import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{W as t,X as n,Y as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{r as s,t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./toggleSwitch-CZOcDNhK.js";var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),i(),o(),c(),l(),n(),{fn:d}=__STORYBOOK_MODULE_TEST__,a(`pi-toggle-switch`,u),f={title:`Components/Inputs/Toggle Switch`,component:`pi-toggle-switch`,tags:[`autodocs`],argTypes:{label:{control:`text`,name:`label (optional)`,description:`Label for the text field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},checked:{control:`boolean`,name:`checked`,description:`Toggled on or off (true or false)`,table:{type:{summary:`string`},defaultValue:{summary:``}}},disabled:{control:`boolean`,name:`disabled (optional)`,description:`Disables the field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},onChange:{table:{disable:!0}}},args:{label:``,checked:!1,disabled:!1,onChange:d().mockName(`Switch toggled`)}},p=({label:e,checked:n,disabled:r,onChange:i})=>t`
    <pi-toggle-switch
        name="piToggleSwitch"
        label=${s(e==``?void 0:e)}
        ?checked=${n}
        ?disabled=${r}
        @change=${e=>i(e.detail)}
    ></pi-toggle-switch>
`,m={render:p},h={render:p,args:{label:`Enable something`}},g={render:p,args:{label:`Pre-selected to "on"`,checked:!0}},_={render:p,args:{disabled:!0}},v=[`Default`,`Label`,`Checked`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    render: Template
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Enable something'
    }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Pre-selected to "on"',
        checked: true
    }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        disabled: true
    }
}`,..._.parameters?.docs?.source}}}})))()}y();export{g as Checked,m as Default,_ as Disabled,h as Label,v as __namedExportsOrder,f as default};