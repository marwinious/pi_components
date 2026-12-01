import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{W as t,X as n,Y as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{r as s,t as c}from"./if-defined-CwjIndWH.js";import{n as l,t as u}from"./selectInput-D12KQOEC.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{r(),i(),o(),c(),l(),n(),{fn:d}=__STORYBOOK_MODULE_TEST__,a(`pi-select-input`,u),f=[{name:`Alice`,age:30,country:`USA`,income:`$100,000`,rawIncome:`100000`},{name:`Bob`,age:25,country:`UK`,income:`$50,000`,rawIncome:`50000`},{name:`Charlie`,age:35,country:`Canada`,income:`$200,000`,rawIncome:`200000`},{name:`David`,age:32,country:`Spain`,income:`$70,000`,rawIncome:`70000`},{name:`Edward`,age:27,country:`New Zealand`,income:`$150,000`,rawIncome:`150000`}],p={title:`Components/Inputs/Select`,component:`pi-select-input`,tags:[`autodocs`],argTypes:{label:{control:`text`,name:`label (optional)`,description:`Label for the field`,table:{type:{summary:`string`},defaultValue:{summary:``}}},options:{control:`array`,name:`options`,description:`Data array to populate options`,table:{type:{summary:`array`},defaultValue:{summary:``}}},labelKey:{control:`text`,name:`labelKey`,description:`Key from objects in options array for select label`,table:{type:{summary:`string`},defaultValue:{summary:``}}},valueKey:{control:`text`,name:`valueKey`,description:`Key from objects in options array for value of selected item`,table:{type:{summary:`string`},defaultValue:{summary:``}}},defaultText:{control:`text`,name:`defaultText`,description:`Placeholder text for no selected items in select box`,table:{type:{summary:`string`},defaultValue:{summary:``}}},selectedObject:{control:`object`,name:`selectedObject`,description:`Object from options array to auto-select from select`,table:{type:{summary:`string`},defaultValue:{summary:``}}},disabled:{control:`boolean`,description:`Disables field`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},preventDefaultSelection:{control:`boolean`,description:`Prevents initial default option from being re-selected`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},onChange:{table:{disable:!0}}},args:{label:``,options:f,disabled:!1,selectedObject:{},labelKey:`country`,valueKey:`country`,preventDefaultSelection:!1,onChange:d().mockName(`Selection changed`)}},m=({label:e,options:n,labelKey:r,valueKey:i,defaultText:a,selectedObject:o,disabled:c,preventDefaultSelection:l,onChange:u})=>t`
    <pi-select-input
        name="piSelect"
        .options=${n}
        label=${s(e==``?void 0:e)}
        labelKey=${s(r==``?void 0:r)}
        valueKey=${s(i==``?void 0:i)}
        defaultText=${s(a==``?void 0:a)}
        .selectedObject=${o||null}
        ?disabled=${c}
        ?preventDefaultSelection=${l}
        @change=${e=>u(e.detail)}
    ></pi-select-input>
`,h={render:m},g={render:m,args:{label:`Country`}},_={render:m,args:{label:`Country`,defaultText:`Choose a country`}},v={render:m,args:{label:`Country`,defaultText:`Choose a country`,selectedObject:f[2]}},y={render:m,args:{label:`Country`,defaultText:`Choose a country`,disabled:!0}},b=[`Default`,`Label`,`Placeholder`,`PreSelected`,`Disabled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: Template
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Country'
    }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Country',
        defaultText: 'Choose a country'
    }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Country',
        defaultText: 'Choose a country',
        selectedObject: sampleData[2]
    }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        label: 'Country',
        defaultText: 'Choose a country',
        disabled: true
    }
}`,...y.parameters?.docs?.source}}}})))()}x();export{h as Default,y as Disabled,g as Label,_ as Placeholder,v as PreSelected,b as __namedExportsOrder,p as default};