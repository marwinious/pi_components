import{css as e,unsafeCSS as t}from"./css-tag.js";import"./index2.js";var n=[`primary`,`secondary`,`success`,`info`,`warn`,`help`,`danger`],r=e`

    ${t((()=>n.map(e=>`
    .btn_severity_${e} {
        --pi-button-bg-color: var(--pi-button-bg-color-${e});
        --pi-button-text-color: var(--pi-button-text-color-${e});
        --pi-button-border: var(--pi-button-border-${e});
        --pi-button-hover-bg-color: var(--pi-button-hover-bg-color-${e});
        --pi-button-hover-text-color: var(--pi-button-hover-text-color-${e}, #FFF);
        --pi-button-hover-border-color: var(--pi-button-hover-border-color-${e});
        --pi-button-active-bg-color: var(--pi-button-active-bg-color-${e});
        --pi-button-active-text-color: var(--pi-button-active-text-color-${e});
        --pi-button-active-border-color: var(--pi-button-active-border-color-${e});
    }
`).join(``))(`text`))}


`;export{r as default};
//# sourceMappingURL=buttonSeverityCss.js.map