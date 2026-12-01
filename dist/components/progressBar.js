import{css as e}from"./css-tag.js";import{html as t}from"./lit-html.js";import{LitElement as n}from"./lit-element.js";import"./index2.js";import r from"./defaultCss.js";var i=class extends n{static get properties(){return{value:{type:Number},fillColor:{type:String,attribute:`fill-color`},trackColor:{type:String,attribute:`track-color`},textColor:{type:String,attribute:`text-color`},height:{type:String},showLabel:{type:Boolean,attribute:`show-label`},labelPosition:{type:String,attribute:`label-position`},decimals:{type:Number}}}constructor(){super(),this.value=0,this.fillColor=`#3b82f6`,this.trackColor=`#e5e7eb`,this.textColor=``,this.height=`16px`,this.showLabel=!1,this.labelPosition=`after`,this.decimals=0}get _clampedValue(){let e=Number(this.value);return Number.isNaN(e)?0:Math.min(100,Math.max(0,e))}get _formattedLabel(){return`${this._clampedValue.toFixed(this.decimals)}%`}_renderLabel(){if(!this.showLabel)return``;let e=this.textColor||(this.labelPosition===`inside`?`#ffffff`:`inherit`);return t`
            <span
                class="progress-label ${this.labelPosition===`inside`?`inside`:``}"
                style="color: ${e};"
            >
                ${this._formattedLabel}
            </span>
        `}render(){let e=this.labelPosition,n=this.showLabel&&(e===`above`||e===`before`),r=this.showLabel&&(e===`below`||e===`after`),i=this.showLabel&&e===`inside`;return t`
            <div class="wrapper layout-${e}">
                ${n?this._renderLabel():``}

                <div
                    class="track"
                    role="progressbar"
                    aria-valuenow="${this._clampedValue}"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    style="height: ${this.height}; background-color: ${this.trackColor};"
                >
                    <div
                        class="fill"
                        style="width: ${this._clampedValue}%; background-color: ${this.fillColor};"
                    >
                        ${i?this._renderLabel():``}
                    </div>
                </div>

                ${r?this._renderLabel():``}
            </div>
        `}static styles=[r,e`
            :host {
                display: block;
                width: 100%;
            }

            .wrapper {
                display: flex;
                width: 100%;
                gap: var(--pi-progress-bar-gap, 8px);
            }

            .layout-above,
            .layout-below {
                flex-direction: column;
            }

            .layout-before,
            .layout-after,
            .layout-inside {
                flex-direction: row;
                align-items: center;
            }

            .track {
                flex: 1 1 auto;
                width: 100%;
                border-radius: var(--pi-progress-bar-track-border-radius, 9999px);
                overflow: hidden;
                position: relative;
            }

            .fill {
                height: 100%;
                border-radius: var(--pi-progress-bar-fill-border-radius, 9999px);
                transition: var(--pi-progress-bar-fill-transition, width 0.4s ease-in-out, background-color 0.3s ease);
                display: flex;
                align-items: center;
                justify-content: flex-end;
                overflow: hidden;
            }

            .progress-label {
                font-size: var(--pi-progress-bar-label-font-size, 0.875rem);
                font-weight: var(--pi-progress-bar-label-font-weight, 600);
                line-height: var(--pi-progress-bar-label-line-height, 1);
                white-space: nowrap;
                user-select: none;
            }

            .progress-label.inside {
                padding: var(--pi-progress-bar-label-inside-padding, 0 8px);
                font-size: var(--pi-progress-bar-label-inside-font-size, 0.75rem);
            }
        `]};export{i as ProgressBar};
//# sourceMappingURL=progressBar.js.map