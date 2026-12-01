import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{W as t,X as n,Y as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{r as s,t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./textInput-DYCLowr7.js";var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),i(),o(),c(),l(),n(),{fn:d}=__STORYBOOK_MODULE_TEST__,a(`pi-text-input`,u),f={title:`Components/Inputs/Text`,component:`pi-text-input`,tags:[`autodocs`],argTypes:{label:{control:`text`,name:`label (optional)`,description:`Label for the text field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},placeholder:{control:`text`,name:`placeholder (optional)`,description:`Hint for input`,table:{type:{summary:`string`},defaultValue:{summary:``}}},value:{control:`text`,name:`value (optional)`,description:`Initial value for field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},disabled:{control:`boolean`,name:`disabled (optional)`,description:`Disables the field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},onChange:{table:{disable:!0}}},args:{placeholder:``,label:``,value:``,disabled:!1,onChange:d().mockName(`Text input changed`)}},p=({label:e,placeholder:n,value:r,disabled:i,onChange:a})=>t`
    <pi-text-input 
        name="firstName"
        label=${s(e==``?void 0:e)}
        placeholder=${s(n==``?void 0:n)}
        value=${s(r==``?void 0:r)}
        ?disabled=${i}
        @change=${e=>a(e.detail)}
    ></pi-text-input>
`,m={render:p},h={render:p,args:{label:`First Name`}},g={render:p,args:{placeholder:`Type here to start`}},_={render:p,args:{value:`John Doe`}},v={render:p,args:{disabled:!0}},y=[`Default`,`Label`,`Placeholder`,`Value`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    render: Template
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'First Name'
    }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        placeholder: 'Type here to start'
    }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        value: 'John Doe'
    }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        disabled: true
    }
}`,...v.parameters?.docs?.source}}}})))()}b();export{m as Default,v as Disabled,h as Label,g as Placeholder,_ as Value,y as __namedExportsOrder,f as default};