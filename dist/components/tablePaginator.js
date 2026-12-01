import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import{register as r}from"../utils/registerWebComp.js";import{chunkArray as i}from"./arrays.js";import{PiPaginator as a}from"./paginator.js";r(`pi-paginator`,a);var o=class extends n{static get properties(){return{rows:{type:Array},rowsPerPage:{type:[Number,String]},activeRows:{type:Array,attribute:!1},pages:{type:Array,attribute:!1},activePageIndex:{type:Number,attribute:!1}}}constructor(){super(),this.rows=[],this.rowsPerPage=-1,this.activeRows=[],this.pages=[],this.activePageIndex=0}willUpdate(e){e.has(`rows`)&&this.initPagination()}render(){return t`
            <pi-paginator
            .rows=${this.rowsPerPage}
            .totalRecords=${this.rows.length}
            @navClick=${e=>this.handlePagerNavClick(e.detail)}
            ></pi-paginator>
        `}initPagination(){if(this.rowsPerPage>0){let e=i(this.rows,this.rowsPerPage);this.pages=e,this.handlePaginationChange()}}handlePaginationChange(){this.emitPageRows(this.pages[this.activePageIndex])}emitPageRows(e){let t=new CustomEvent(`updatedPageRows`,{detail:{rows:e},bubbles:!0,composed:!0});this.dispatchEvent(t)}handlePagerNavClick(e){Number(e.navIndex*this.rowsPerPage)+Number(this.rowsPerPage),this.activePageIndex=e.navIndex,this.handlePaginationChange()}static styles=[e`
            :host {
                display: block;
                width: 100%;
            }
        `]};export{o as PiTablePaginator};
//# sourceMappingURL=tablePaginator.js.map