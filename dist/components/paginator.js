import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import{register as r}from"../utils/registerWebComp.js";import"lit/directives/class-map.js";import i from"./defaultCss.js";import{PiPaginatorNavItem as a}from"./paginatorNavItem.js";r(`pi-paginator-nav-item`,a);var o=class extends n{static get properties(){return{rows:{type:Number},totalRecords:{type:Number},totalPages:{type:Number},rowsPerPageOptions:{type:Array},currentPage:{type:Number,attribute:!1},pagerNavNumberStart:{type:Number,attribute:!1},pagerNavNumberStop:{type:Number,attribute:!1},pagerNavNumberCount:{type:Number,attribute:!1},useStartEndLinks:{type:Boolean},useNextPrevLinks:{type:Boolean},useNumericLinks:{type:Boolean},template:{type:Object,attribute:!1}}}constructor(){super(),this.rows=0,this.totalRecords=0,this.totalPages=0,this.rowsPerPageOptions=[],this.currentPage=0,this.pagerNavNumberStart=0,this.pagerNavNumberStop=3,this.pagerNavNumberCount=3,this.useStartEndLinks=!0,this.useNextPrevLinks=!0,this.useNumericLinks=!0,this.template={}}connectedCallback(){super.connectedCallback(),this.updatePagerNav(),this.generateTemplate()}updatePagerNav(){let e=this.currentPage>0?this.currentPage-1:0,t=e+this.pagerNavNumberCount,n=Math.ceil(this.totalRecords/this.rows);this.pagerNavNumberStart=e,this.pagerNavNumberStop=t,this.totalPages=n}handlePageNavNumberClick(e){e<0&&(e=0),e>this.pageCount&&(e=this.pageCount),this.currentPage=e,this.updatePagerNav(),this.generateTemplate();let t=new CustomEvent(`navClick`,{detail:{navIndex:e,pageNumber:e+1},bubbles:!0,composed:!0});this.dispatchEvent(t)}generateTemplate(){let e=[];if(this.useStartEndLinks&&e.push(t`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(0)}"
                ?disabled=${this.currentPage==0}
                value="&lt;&lt;"
                ></pi-paginator-nav-item>
            `),this.useNextPrevLinks&&e.push(t`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(this.currentPage-1)}"
                ?disabled=${this.currentPage-1<0}
                value="&lt;"
                ></pi-paginator-nav-item>
            `),this.useNumericLinks)for(let n=this.pagerNavNumberStart,r=this.pagerNavNumberStop;n<r;n++)n<this.totalPages&&e.push(t`
                        <pi-paginator-nav-item 
                        @click="${()=>this.handlePageNavNumberClick(n)}"
                        ?active=${n===this.currentPage}
                        value=${n+1}
                        ></pi-paginator-nav-item>
                    `);this.useNextPrevLinks&&e.push(t`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(this.currentPage+1)}"
                ?disabled=${this.currentPage+1>=this.totalPages}
                value="&gt;"
                ></pi-paginator-nav-item>
            `),this.useStartEndLinks&&e.push(t`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(this.totalPages-1)}"
                ?disabled=${this.currentPage+1>=this.totalPages}
                value="&gt;&gt;"
                ></pi-paginator-nav-item>
            `),this.template=e}render(){return t`
            ${this.template}
        `}static styles=[i,e`
            :host {
                display: flex;
                width: 100%;
                justify-content: center;
                margin: var(--pi-paginator-margin, 1rem 0 0 0);
                gap: var(--pi-paginator-gap, 10px);
            }
        `]};export{o as PiPaginator};
//# sourceMappingURL=paginator.js.map