import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import{register as r}from"../utils/registerWebComp.js";import{classMap as i}from"lit/directives/class-map.js";import{PiTableSortIcon as a}from"./tableSortIcon.js";r(`pi-table-sort-icon`,a);var o=class extends n{static get properties(){return{sortable:{type:Boolean},sortDirection:{type:String},key:{type:String},label:{type:String}}}constructor(){super(),this.sortable=!1,this.sortDirection=``,this.key=``,this.label=``}connectedCallback(){super.connectedCallback(),this.addEventListener(`updateSorter`,e=>this.handleUpdateSorter(e.detail))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`updateSorter`,e=>this.handleUpdateSorter(e.detail))}render(){let e={isSortable:this.sortable};return t`
            <div 
            class="table_th ${i(e)}"
            @click=${this.handleSortClick}
            >
                ${this.label}
                ${this.sortable?t`
                    <pi-table-sort-icon
                    .sortDirection=${this.sortDirection}
                    ></pi-table-sort-icon>
                `:null}
            </div>
            
        `}handleUpdateSorter(e){this.sortDirection=e.sortKey==this.key?e.sortDirection:``}handleSortClick(e){if(this.sortable==1){let e=this.sortDirection,t=e==`asc`?`desc`:`asc`,n=new CustomEvent(`sortRequested`,{detail:{key:this.key,label:this.label,currentSortDirection:e,newSortDirection:t},bubbles:!0,composed:!0});this.dispatchEvent(n),this.sortDirection=t}}static styles=[e`
            :host {
                display: table-cell;
                padding: var(--pi-table-th-padding, 0.75em);
                border-top: var(--pi-table-th-border-top, 1px solid #ddd);
                border-right: var(--pi-table-th-border-right, 1px solid #ddd);
                border-bottom: var(--pi-table-th-border-bottom, 1px solid #ddd);
                border-left: var(--pi-table-th-border-left, 1px solid #ddd);
                background-color: var(--pi-table-th-bg-color, #f4f4f4);
                color: var(--pi-table-th-text-color, #555);
                text-align: var(--pi-table-th-text-align, left);
                position: relative;
                font-weight: var(--pi-table-th-font-weight, bold);
                transition: var(--pi-table-th-transition, background-color 0.5s ease, border 0.5s ease, color 0.5s ease);

                &[data-active="true"] {
                    background-color: var(--pi-table-th-bg-color-active, color-mix(in srgb, var(--pi-table-th-bg-color, #f4f4f4), black 20%));
                }
            }

            .table_th {
                &.isSortable {
                    cursor: pointer;
                }
            }

            @media (max-width: 768px) {
                :host {
                    font-size: var(--pi-table-th-font-size-sm, 0.9em);
                }
            }
        `]};export{o as PiTableColumn};
//# sourceMappingURL=tableColumn.js.map