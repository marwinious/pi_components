import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";var r=class extends n{static get properties(){return{sortDirection:{type:String}}}constructor(){super(),this.sortDirection=``}render(){return t`
            ${this.sortDirection===`asc`?`▲`:this.sortDirection===`desc`?`▼`:`↕`}
        `}static styles=[e`
            :host {
                margin: var(--pi-table-sort-icon-margin, 0 0 0 0.5em);
                font-size: var(--pi-table-sort-icon-font-size, 0.8em);
                color: var(--pi-table-sort-icon-color, #666);
            }

            :host([data-active="true"]) {
                color: var(--pi-table-sort-icon-active-color, #000);
            }
        `]};export{r as PiTableSortIcon};
//# sourceMappingURL=tableSortIcon.js.map