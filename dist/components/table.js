import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import{register as r}from"../utils/registerWebComp.js";import{classMap as i}from"lit/directives/class-map.js";import{repeat as a}from"lit/directives/repeat.js";import{PiTableRow as o}from"./tableRow.js";import{PiTableColumn as s}from"./tableColumn.js";import{PiTablePaginator as c}from"./tablePaginator.js";import l from"./defaultCss.js";import{sortArrayOfObjects as u}from"./sorters.js";r(`pi-table-row`,o),r(`pi-table-column`,s),r(`pi-table-paginator`,c);var d=class extends n{static get properties(){return{rows:{type:Array},sortedRows:{type:Array},activeRows:{type:Array},columns:{type:Array},striped:{type:Boolean},compact:{type:Boolean},gridlines:{type:Boolean},defaultSortKey:{type:String},defaultSortDirection:{type:String},paginate:{type:Boolean},rowsPerPage:{type:Number|String}}}connectedCallback(){super.connectedCallback(),this.initTable(),this.addEventListener(`sortRequested`,e=>this.handleSortRequest(e.detail.key,e.detail.newSortDirection))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`sortRequested`,e=>this.handleSortRequest(e.detail.key,e.detail.newSortDirection))}firstUpdated(){this.handleDefaultSort()}constructor(){super(),this.rows=[],this.sortedRows=[],this.activeRows=[],this.columns=void 0,this.striped=!1,this.compact=!1,this.gridlines=!1,this.defaultSortKey=null,this.defaultSortDirection=null,this.paginate=!1,this.rowsPerPage=5}initTable(){this.activeRows=[...this.rows],this.sortedRows=[...this.rows]}resolveColumns(){return this.columns&&this.columns.length>0?this.columns:this.rows&&this.rows.length>0?Object.keys(this.rows[0]).map(e=>({key:e,header:e.charAt(0).toUpperCase()+e.slice(1).replace(/([A-Z])/g,` $1`)})):[]}handleSortRequest(e,t){this.sortedRows=u(this.rows,e,t),this.updateColumnSorters(e,t),this.paginate||(this.activeRows=[...this.sortedRows])}handleDefaultSort(){this.defaultSortKey!=null&&this.defaultSortDirection!=null&&this.handleSortRequest(this.defaultSortKey,this.defaultSortDirection)}updateColumnSorters(e,t){this.shadowRoot.querySelectorAll(`pi-table-column`).forEach(n=>{n.dispatchEvent(new CustomEvent(`updateSorter`,{detail:{sortKey:e,sortDirection:t},bubbles:!0,composed:!0}))})}handleUpdatedPageRows(e){this.activeRows=[...e]}render(){let e=this.resolveColumns(),n={striped:this.striped,gridlines:this.gridlines};return!this.rows||this.rows.length===0?t`<div class="empty_table_message">No data to display.</div>`:t`
            <table role="table" aria-label="Customizable Data Table">
                <thead role="rowgroup">
                    <tr role="row">
                        ${a(e,e=>e.key,e=>t`
                            <pi-table-column
                            ?sortable=${e.sortable&&e.sortKey}
                            .label=${e.header}
                            .key=${e.key}
                            .sortKey=${e.sortKey}
                            >${e.header}</pi-table-column>
                        `)}
                    </tr>
                </thead>
                <tbody role="rowgroup">
                    ${a(this.activeRows,(e,t)=>e.id||t,(r,a)=>t`
                        <pi-table-row
                        class=${i(n)}
                        .item=${r}
                        .columns=${e}
                        .rowIndex=${a}
                        ></pi-table-row>
                    `)}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan=10000>
                            <slot name="tfoot"></slot>
                        </td>
                    </tr>
                </tfoot>
            </table>

            ${this.paginate?t`
                <pi-table-paginator
                .rows=${this.sortedRows}
                .rowsPerPage=${this.rowsPerPage}
                @updatedPageRows=${e=>this.handleUpdatedPageRows(e.detail.rows)}
                ></pi-table-paginator>
            `:null}
        `}static styles=[l,e`
            :host {
                display: block;
            }

            table {
                overflow-x: var(--pi-table-overflow-x, auto);
                overflow-y: var(--pi-table-overflow-y, visible);
                width: var(--pi-table-width, 100%);
                border-collapse: var(--pi-table-border-collapse, collapse);
                text-align: var(--pi-table-text-align, left);
                white-space: var(--pi-table-white-space, nowrap);
            }

            tfoot {
                white-space: wrap;
            }

            .striped:nth-child(even) {
                background-color: var(--pi-table-row-bg-color-striped-even, #f8f8f8);
            }

            .striped:nth-child(odd) {
                background-color: var(--pi-table-row-bg-color-striped-odd, #fff);
            }

            .gridlines {
                --pi-table-cell-border-right: var(--pi-table-cell-border-top, 1px solid #ddd);
                --pi-table-cell-border-left: var(--pi-table-cell-border-top, 1px solid #ddd);
            }

            pi-table-row,
            pi-table-row.striped,
            pi-table-row.gridlines {
                &:hover {
                    background: var(--pi-table-row-bg-color-hover, #eee);
                }
            }

            /* For empty state */
            .empty_table_message {
                text-align: center;
                padding: 40px;
                color: #666;
                font-style: italic;
            }
        `]};export{d as PiTable};
//# sourceMappingURL=table.js.map