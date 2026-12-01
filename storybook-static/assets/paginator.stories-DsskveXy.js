import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{W as t,X as n,Y as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{n as s,t as c}from"./paginator-BNY2S2vY.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),i(),o(),s(),n(),{fn:l}=__STORYBOOK_MODULE_TEST__,a(`pi-paginator`,c),u={title:`Components/Paginator`,component:`pi-paginator`,tags:[`autodocs`],argTypes:{rows:{control:`number`,name:`rows`,description:`Rows per page`,table:{type:{summary:`string`},defaultValue:{summary:``}}},totalRecords:{control:`number`,name:`totalRecords`,description:`Total number of rows/records in dataset`,table:{type:{summary:`string`},defaultValue:{summary:``}}},useStartEndLinks:{control:`boolean`,name:`useStartEndLinks`,description:`Show start/end jump link buttons`,table:{type:{summary:`string`},defaultValue:{summary:``}}},useNextPrevLinks:{control:`boolean`,name:`useNextPrevLinks`,description:`Show next/prev page link buttons`,table:{type:{summary:`string`},defaultValue:{summary:``}}},useNumericLinks:{control:`boolean`,name:`useNumericLinks`,description:`Show numbered page link buttons`,table:{type:{summary:`string`},defaultValue:{summary:``}}},onNavClick:{table:{disable:!0}}},args:{rows:10,totalRecords:100,useStartEndLinks:!0,useNextPrevLinks:!0,useNumericLinks:!0,onNavClick:l().mockName(`Pager nav clicked`)}},d=({rows:e,totalRecords:n,useStartEndLinks:r,useNextPrevLinks:i,useNumericLinks:a,onNavClick:o})=>t`
    <pi-paginator 
        rows=${e}
        totalRecords=${n}
        @navClick=${e=>o(e.detail)}
        .useStartEndLinks=${r} 
        .useNextPrevLinks=${i}
        .useNumericLinks=${a}
    ></pi-paginator>
`,f={render:d},p={render:d,args:{useStartEndLinks:!1,useNextPrevLinks:!1}},m={render:d,args:{useStartEndLinks:!1,useNextPrevLinks:!0,useNumericLinks:!1}},h={render:d,args:{useStartEndLinks:!0,useNextPrevLinks:!1,useNumericLinks:!1}},g=[`Default`,`NumberOnly`,`NextPrevOnly`,`StartEndOnly`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    render: Template
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        useStartEndLinks: false,
        useNextPrevLinks: false
    }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        useStartEndLinks: false,
        useNextPrevLinks: true,
        useNumericLinks: false
    }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: Template,
    args: {
        useStartEndLinks: true,
        useNextPrevLinks: false,
        useNumericLinks: false
    }
}`,...h.parameters?.docs?.source}}}})))()}_();export{f as Default,m as NextPrevOnly,p as NumberOnly,h as StartEndOnly,g as __namedExportsOrder,u as default};