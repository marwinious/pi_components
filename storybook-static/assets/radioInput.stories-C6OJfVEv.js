import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{W as t,X as n,Y as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{r as s,t as c}from"./if-defined-CwjIndWH.js";import{i as l,n as u,r as d,t as f}from"./radioInputGroup-BIm5Dslq.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{r(),i(),o(),c(),l(),u(),n(),{fn:p}=__STORYBOOK_MODULE_TEST__,a(`pi-radio-input`,d),a(`pi-radio-input-group`,f),m={title:`Components/Inputs/Radio`,component:`pi-radio-input`,tags:[`autodocs`],argTypes:{label:{control:`text`,name:`label (optional)`,description:`Label for the text field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},checked:{control:`boolean`,name:`checked`,description:`Show pre-selected radio option`,table:{type:{summary:`string`},defaultValue:{summary:``}}},disabled:{control:`boolean`,name:`disabled (optional)`,description:`Disables the field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},onChange:{table:{disable:!0}}},args:{label:``,checked:!1,disabled:!1,onChange:p().mockName(`Radio option selected`)}},h=({label:e,checked:n,disabled:r,onChange:i})=>t`
    <pi-radio-input-group
        name="ageRange"
        label=${s(e==``?void 0:e)}
        ?disabled=${r}
        @change=${e=>i(e.detail)}
    >

        <pi-radio-input
            label="18-24"
            value="18_24"
        ></pi-radio-input>

        <pi-radio-input
            label="25-29"
            value="25_29"
            ?checked=${n}
        ></pi-radio-input>

        <pi-radio-input
            label="30-35"
            value="30_35"
        ></pi-radio-input>

    </pi-radio-input-group>
`,g={render:h},_={render:h,args:{label:`Select an age range`}},v={render:h,args:{label:`Pre-selected a radio item`,checked:!0}},y={render:h,args:{disabled:!0}},b=[`Default`,`Label`,`Checked`,`Disabled`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: Template
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Select an age range'
    }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Pre-selected a radio item',
        checked: true
    }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        disabled: true
    }
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as Checked,g as Default,y as Disabled,_ as Label,b as __namedExportsOrder,m as default};