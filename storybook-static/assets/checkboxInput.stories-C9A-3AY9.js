import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{W as t,X as n,Y as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{r as s,t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./checkboxInput-I_nytSVy.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),i(),o(),c(),l(),n(),{fn:d}=__STORYBOOK_MODULE_TEST__,a(`pi-checkbox-input`,u),f={title:`Components/Inputs/Checkbox`,component:`pi-checkbox-input`,tags:[`autodocs`],argTypes:{label:{control:`text`,name:`label (optional)`,description:`Label for the text field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},checked:{control:`boolean`,name:`checked`,description:`Toggled on or off (true or false)`,table:{type:{summary:`string`},defaultValue:{summary:``}}},disabled:{control:`boolean`,name:`disabled (optional)`,description:`Disables the field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},onChange:{table:{disable:!0}}},args:{label:`Check me out`,checked:!1,disabled:!1,onChange:d().mockName(`Checkbox clicked`)}},p=({label:e,checked:n,disabled:r,onChange:i})=>t`
    <pi-checkbox-input
        name="piCheckbox"
        label=${s(e==``?void 0:e)}
        ?checked=${n}
        ?disabled=${r}
        @change=${e=>i(e.detail)}
    ></pi-checkbox-input>
`,m={render:p},h={render:p,args:{checked:!0}},g={render:p,args:{disabled:!0}},_=[`Default`,`Checked`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    render: Template
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        checked: true
    }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        disabled: true
    }
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Checked,m as Default,g as Disabled,_ as __namedExportsOrder,f as default};