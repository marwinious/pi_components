import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,K as n,W as r,z as i}from"./iframe-C3HCFzFZ.js";import{n as a,t as o}from"./registerWebComp-n8spzcMk.js";import{n as s,t as c}from"./defaultCss-DSQ0WG3B.js";import{t as l}from"./class-map-BjJc7O0n.js";var u;function d(){return(d=e((()=>{i(),u=class extends t{static get properties(){return{disabled:{type:Boolean},value:{type:String}}}constructor(){super(),this.disabled=!1,this.value=``}render(){return r`
            <slot>${this.value}</slot>
        `}static styles=[n`
            :host {
                display: block;
                padding: var(--pi-paginator-nav-item-padding, 5px 10px);
                cursor: pointer;
                color: var(--pi-paginator-nav-item-text-color, #777);
                user-select: none;

                &:hover {
                    color: var(--pi-paginator-nav-item-text-color-hover, #000);
                }
            }

            :host([disabled]) {
                pointer-events: none;
                opacity: 0.6;
            }

            :host([active]) {
                color: var(--pi-paginator-nav-item-text-color-active, #000);
                font-weight: var(--pi-paginator-nav-item-font-weight-active, bold);
            }
        `]}})))()}var f;function p(){return(p=e((()=>{i(),o(),l(),s(),d(),a(`pi-paginator-nav-item`,u),f=class extends t{static get properties(){return{rows:{type:Number},totalRecords:{type:Number},totalPages:{type:Number},rowsPerPageOptions:{type:Array},currentPage:{type:Number,attribute:!1},pagerNavNumberStart:{type:Number,attribute:!1},pagerNavNumberStop:{type:Number,attribute:!1},pagerNavNumberCount:{type:Number,attribute:!1},useStartEndLinks:{type:Boolean},useNextPrevLinks:{type:Boolean},useNumericLinks:{type:Boolean},template:{type:Object,attribute:!1}}}constructor(){super(),this.rows=0,this.totalRecords=0,this.totalPages=0,this.rowsPerPageOptions=[],this.currentPage=0,this.pagerNavNumberStart=0,this.pagerNavNumberStop=3,this.pagerNavNumberCount=3,this.useStartEndLinks=!0,this.useNextPrevLinks=!0,this.useNumericLinks=!0,this.template={}}connectedCallback(){super.connectedCallback(),this.updatePagerNav(),this.generateTemplate()}updatePagerNav(){let e=this.currentPage>0?this.currentPage-1:0,t=e+this.pagerNavNumberCount,n=Math.ceil(this.totalRecords/this.rows);this.pagerNavNumberStart=e,this.pagerNavNumberStop=t,this.totalPages=n}handlePageNavNumberClick(e){e<0&&(e=0),e>this.pageCount&&(e=this.pageCount),this.currentPage=e,this.updatePagerNav(),this.generateTemplate();let t=new CustomEvent(`navClick`,{detail:{navIndex:e,pageNumber:e+1},bubbles:!0,composed:!0});this.dispatchEvent(t)}generateTemplate(){let e=[];if(this.useStartEndLinks&&e.push(r`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(0)}"
                ?disabled=${this.currentPage==0}
                value="&lt;&lt;"
                ></pi-paginator-nav-item>
            `),this.useNextPrevLinks&&e.push(r`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(this.currentPage-1)}"
                ?disabled=${this.currentPage-1<0}
                value="&lt;"
                ></pi-paginator-nav-item>
            `),this.useNumericLinks)for(let t=this.pagerNavNumberStart,n=this.pagerNavNumberStop;t<n;t++)t<this.totalPages&&e.push(r`
                        <pi-paginator-nav-item 
                        @click="${()=>this.handlePageNavNumberClick(t)}"
                        ?active=${t===this.currentPage}
                        value=${t+1}
                        ></pi-paginator-nav-item>
                    `);this.useNextPrevLinks&&e.push(r`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(this.currentPage+1)}"
                ?disabled=${this.currentPage+1>=this.totalPages}
                value="&gt;"
                ></pi-paginator-nav-item>
            `),this.useStartEndLinks&&e.push(r`
                <pi-paginator-nav-item 
                @click="${()=>this.handlePageNavNumberClick(this.totalPages-1)}"
                ?disabled=${this.currentPage+1>=this.totalPages}
                value="&gt;&gt;"
                ></pi-paginator-nav-item>
            `),this.template=e}render(){return r`
            ${this.template}
        `}static styles=[c,n`
            :host {
                display: flex;
                width: 100%;
                justify-content: center;
                margin: var(--pi-paginator-margin, 1rem 0 0 0);
                gap: var(--pi-paginator-gap, 10px);
            }
        `]}})))()}export{p as n,f as t};