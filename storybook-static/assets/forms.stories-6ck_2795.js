import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,K as n,W as r,X as i,Y as a,z as o}from"./iframe-C3HCFzFZ.js";import{n as s,t as c}from"./registerWebComp-n8spzcMk.js";import{t as l}from"./if-defined-CwjIndWH.js";import{n as u,t as d}from"./button-DRyYUXnH.js";import{n as f,t as p}from"./baseFormElement-CzFQj03U.js";import{n as m,t as h}from"./textInput-DYCLowr7.js";import{n as g,t as _}from"./selectInput-D12KQOEC.js";import{n as v,t as y}from"./checkboxInput-I_nytSVy.js";import{i as b,n as x,r as S,t as C}from"./radioInputGroup-BIm5Dslq.js";import{n as w,t as T}from"./toggleSwitch-CZOcDNhK.js";import{n as E,t as D}from"./textAreaInput-B7lvYlFN.js";import{a as O,i as k,n as A,o as j,r as M,t as N}from"./gridRow-DOow2QPe.js";var P;function F(){return(F=e((()=>{o(),c(),f(),s(`pi-base-form-element`,p),P=class extends t{static get properties(){return{formData:{type:Object},showReset:{type:Boolean},showSubmit:{type:Boolean}}}constructor(){super(),this.formData={},this.showReset=!1,this.showSubmit=!0}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,e=>this._handleFormElementChange(e)),this.addEventListener(`pi-submit`,e=>this._handleSubmit(e))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`change`,e=>this._handleFormElementChange(e)),this.removeEventListener(`pi-submit`,e=>this._handleSubmit(e))}render(){return r`
            <form @submit=${this._handleSubmit} @reset=${this._handleReset}>
                <slot @slotchange=${this._handleSlotChange}></slot>

                <div class="button_row">
                    
                    ${this.showSubmit?r`
                        <slot name="submitButton">
                            <button type="submit">Submit</button>
                        </slot>
                    `:null}
                        
                    ${this.showReset?r`
                        <slot name="resetButton">
                            <button type="reset">Reset</button>
                        </slot>
                    `:null}
                    
                </div>
                
            </form>
        `}_handleFormElementChange(e){e.detail?.group?(this.formData[e.detail.group]===void 0&&(this.formData[e.detail.group]={}),this.formData[e.detail.group][e.detail.name]=e.detail.value):this.formData={...this.formData,[e.detail.name]:e.detail.value};let t=new CustomEvent(`formDataUpdated`,{detail:this.formData,bubbles:!0,composed:!0});this.dispatchEvent(t)}_handleSubmit(e){e.preventDefault();let t=this._collectFormData(),n=new CustomEvent(`formSubmitted`,{detail:t,bubbles:!0,composed:!0});this.dispatchEvent(n)}_collectFormData(){let e=this.querySelectorAll(`[name]`),t={};return e.forEach(e=>{let n=e.closest(`pi-form-group`)?.name;if(n){t[n]||(t[n]={});let r=e.closest(`pi-base-form-element`)||e.closest(`pi-text-input`)||e.closest(`pi-select-input`)||e.closest(`pi-checkbox-input`)||e.closest(`pi-toggle-switch`)||e.closest(`pi-radio-input-group`)||e.closest(`pi-text-area-input`);r?r.tagName==`PI-RADIO-INPUT-GROUP`||(t[n][r.name]=r.getValue()):e.tagName!=`PI-FORM-GROUP`&&(t[n][e.name]=e.value)}else{let n=e.closest(`pi-base-form-element`)||e.closest(`pi-text-input`)||e.closest(`pi-select-input`)||e.closest(`pi-checkbox-input`)||e.closest(`pi-toggle-switch`)||e.closest(`pi-radio-input-group`)||e.closest(`pi-text-area-input`);n?n.tagName==`PI-RADIO-INPUT`||(t[n.name]=n.getValue()):t[e.name]=e.value}}),t}_handleReset(e){e.preventDefault(),this.querySelectorAll(`[name]`).forEach(e=>{let t=e.closest(`pi-base-form-element`)||e.closest(`pi-text-input`)||e.closest(`pi-select-input`)||e.closest(`pi-checkbox-input`)||e.closest(`pi-toggle-switch`)||e.closest(`pi-radio-input-group`)||e.closest(`pi-text-area-input`);t?t.setValue(``):(e.tagName===`PI-TEXT-INPUT`||e.tagName===`PI-SELECT-INPUT`||e.tagName===`PI-TEXT-AREA-INPUT`||e.tagName===`PI-TOGGLE-INPUT`||e.tagName===`PI-RADIO-INPUT`||e.tagName===`PI-CHECKBOX-INPUT`)&&(e.value=``)}),this.formData={}}_handleSlotChange(){let e=this._collectFormData();this.formData=e}static styles=[n`
            .button_row {
                margin: var(--pi-form-button-row-margin, 1rem 0);
            }
        `]}})))()}var I;function L(){return(L=e((()=>{o(),I=class extends t{static get properties(){return{name:{type:String}}}constructor(){super(),this.name=``}render(){return r`
            <slot></slot>
        `}static styles=[n`
            
        `]}})))()}var R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{a(),o(),c(),l(),F(),L(),m(),E(),g(),v(),b(),x(),w(),u(),k(),j(),A(),i(),{fn:R}=__STORYBOOK_MODULE_TEST__,s(`pi-form`,P),s(`pi-form-group`,I),s(`pi-grid`,M),s(`pi-col`,O),s(`pi-row`,N),s(`pi-text-input`,h),s(`pi-text-area-input`,D),s(`pi-select-input`,_),s(`pi-checkbox-input`,y),s(`pi-radio-input`,S),s(`pi-radio-input-group`,C),s(`pi-toggle-switch`,T),s(`pi-button`,d),z=[{name:`Alice`,age:30,country:`USA`,income:`$100,000`,rawIncome:`100000`},{name:`Bob`,age:25,country:`UK`,income:`$50,000`,rawIncome:`50000`},{name:`Charlie`,age:35,country:`Canada`,income:`$200,000`,rawIncome:`200000`},{name:`David`,age:32,country:`Spain`,income:`$70,000`,rawIncome:`70000`},{name:`Edward`,age:27,country:`New Zealand`,income:`$150,000`,rawIncome:`150000`}],B={title:`Components/Forms`,component:`pi-form`,tags:[`autodocs`],argTypes:{},args:{onFormSubmitted:R().mockName(`Form submitted`),onFormDataUpdated:R().mockName(`Form data changed`)}},V=({})=>r`
    <pi-form
    @formSubmitted=${e=>args.onFormSubmitted(e.detail)}
    @formDataUpdated=${e=>args.onFormDataUpdated(e.detail)}
    >
    
        <pi-grid>
            <pi-row>
                <pi-col cols=3>
                    <pi-text-input
                    name="firstName"
                    label="First Name"
                    ></pi-text-input>
                </pi-col>
                <pi-col cols=3>
                    <pi-text-input
                    name="lastName"
                    label="Last Name"
                    ></pi-text-input>
                </pi-col>
            </pi-row>
        </pi-grid>

        <pi-button slot="submitButton" type="submit">Submit</pi-button>

    </pi-form>
`,H=({})=>r`
    <pi-form
    @formSubmitted=${e=>args.onFormSubmitted(e.detail)}
    @formDataUpdated=${e=>args.onFormDataUpdated(e.detail)}
    >
    
        <pi-grid>
            <pi-row>
                <pi-col cols=3>
                    <pi-form-group
                    name="person"
                    >
                        <pi-text-input
                        name="firstName"
                        label="First Name"
                        ></pi-text-input>
                    </pi-form-group>
                </pi-col>
                <pi-col cols=3>
                    <pi-form-group
                    name="person"
                    >
                        <pi-text-input
                        name="lastName"
                        label="Last Name"
                        ></pi-text-input>
                    </pi-form-group>
                </pi-col>
            </pi-row>
            <pi-row>
                <pi-col cols=3>
                    <pi-text-input
                    name="company"
                    label="Company"
                    ></pi-text-input>
                </pi-col>
                <pi-col cols=3>
                    <pi-text-input
                    name="planet"
                    label="Planet"
                    ></pi-text-input>
                </pi-col>
            </pi-row>
        </pi-grid>

        <pi-button slot="submitButton" type="submit">Submit</pi-button>

    </pi-form>
`,U=({})=>r`
    <pi-form
    @formSubmitted=${e=>args.onFormSubmitted(e.detail)}
    @formDataUpdated=${e=>args.onFormDataUpdated(e.detail)}
    >
    
        <pi-grid>
            <pi-row>
                <pi-col cols=3>
                    <pi-form-group
                    name="person"
                    >
                        <pi-text-input
                        name="firstName"
                        label="First Name"
                        ></pi-text-input>
                    </pi-form-group>
                </pi-col>
                <pi-col cols=3>
                    <pi-form-group
                    name="person"
                    >
                        <pi-text-input
                        name="lastName"
                        label="Last Name"
                        ></pi-text-input>
                    </pi-form-group>
                </pi-col>
            </pi-row>
            <pi-row>
                <pi-col cols=3>
                    <pi-text-input
                    name="company"
                    label="Company"
                    ></pi-text-input>
                </pi-col>
                <pi-col cols=3>
                    <pi-select-input
                    .options="${z}"
                    labelKey="country"
                    valueKey="country"
                    label="Country"
                    name="country"
                    ></pi-select-input>
                </pi-col>
            </pi-row>
            <pi-row>
                <pi-col cols=12>
                    <pi-radio-input-group 
                    label="Age Range"
                    name="ageRange"
                    >
                        <pi-radio-input
                        label="18-24"
                        value="18_24"
                        checked
                        ></pi-radio-input>
                        <pi-radio-input
                        label="25-29"
                        value="25_29"
                        ></pi-radio-input>
                        <pi-radio-input
                        label="30-35"
                        value="30_35"
                        ></pi-radio-input>
                    </pi-radio-input-group>
                </pi-col>
            </pi-row>
            <pi-row>
                <pi-col cols=12>
                    <pi-checkbox-input
                    name="subscribeNewsletter"
                    label="Subscribe to our newsletter"
                    ></pi-checkbox-input>
                </pi-col>
            </pi-row>
            <pi-row>
                <pi-col cols=12>
                    <div>
                        <pi-toggle-switch
                        name="enableAlerts"
                        label="Enable Alerts"
                        ></pi-toggle-switch>
                    </div>
                </pi-col>
            </pi-row>
            <pi-row>
                <pi-col cols=6>
                    <pi-text-area-input
                    style="width: 100%"
                    name="shortBio"
                    label="Short Bio"
                    ></pi-text-area-input>
                </pi-col>
            </pi-row>
        </pi-grid>

        <pi-button slot="submitButton" type="submit">Submit</pi-button>

    </pi-form>
`,W={render:V},G={render:H},K={render:U},q=[`Default`,`Groups`,`MultiInputs`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    render: Template,
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    render: TemplateGroups,
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    render: TemplateMultiInputs,
}`,...K.parameters?.docs?.source}}}})))()}J();export{W as Default,G as Groups,K as MultiInputs,q as __namedExportsOrder,B as default};