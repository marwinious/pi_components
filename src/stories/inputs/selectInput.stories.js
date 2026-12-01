import { html } from "lit";
import { fn } from "storybook/test";
import { register } from "../../registerWebComp";
import { ifDefined } from "lit/directives/if-defined.js";
import { PiSelectInput } from "../../components/inputs/selects/selectInput";

register('pi-select-input', PiSelectInput);

const sampleData = [
    { name: 'Alice', age: 30, country: 'USA', income: '$100,000', rawIncome: '100000' },
    { name: 'Bob', age: 25, country: 'UK', income: '$50,000', rawIncome: '50000' },
    { name: 'Charlie', age: 35, country: 'Canada', income: '$200,000', rawIncome: '200000' },
    { name: 'David', age: 32, country: 'Spain', income: '$70,000', rawIncome: '70000' },
    { name: 'Edward', age: 27, country: 'New Zealand', income: '$150,000', rawIncome: '150000' },
];

export default {
    title: 'Components/Inputs/Select',
    component: 'pi-select-input',
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: 'text', 
            name: 'label (optional)',
            description: 'Label for the field',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            }
        },
        options: { 
            control: 'array', 
            name: 'options',
            description: 'Data array to populate options',
            table: {
                type: { summary: 'array' },
                defaultValue: { summary: '' }
            } 
        },
        labelKey: { 
            control: 'text', 
            name: 'labelKey',
            description: 'Key from objects in options array for select label',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        valueKey: { 
            control: 'text', 
            name: 'valueKey',
            description: 'Key from objects in options array for value of selected item',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        defaultText: { 
            control: 'text', 
            name: 'defaultText',
            description: 'Placeholder text for no selected items in select box',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        selectedObject: { 
            control: 'object', 
            name: 'selectedObject',
            description: 'Object from options array to auto-select from select',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        disabled: {
            control: 'boolean',
            description: 'Disables field',
            table: {
                type: { summary: 'boolean' },
                defaultValue: { summary: 'false' }
            }
        },
        preventDefaultSelection: {
            control: 'boolean',
            description: 'Prevents initial default option from being re-selected',
            table: {
                type: { summary: 'boolean' },
                defaultValue: { summary: 'false' }
            }
        },
        onChange: {
            table: {
                disable: true
            }
        }
    },
    args: {
        label: '',
        options: sampleData,
        disabled: false,
        selectedObject: {},
        labelKey: 'country',
        valueKey: 'country',
        preventDefaultSelection: false,
        onChange: fn().mockName('Selection changed')
    }
};

const Template = ({ label, options, labelKey, valueKey, defaultText, selectedObject, disabled, preventDefaultSelection, onChange }) => html`
    <pi-select-input
        name="piSelect"
        .options=${options}
        label=${ifDefined(label != '' ? label : undefined)}
        labelKey=${ifDefined(labelKey != '' ? labelKey : undefined)}
        valueKey=${ifDefined(valueKey != '' ? valueKey : undefined)}
        defaultText=${ifDefined(defaultText != '' ? defaultText : undefined)}
        .selectedObject=${selectedObject || null}
        ?disabled=${disabled}
        ?preventDefaultSelection=${preventDefaultSelection}
        @change=${(e) => onChange(e.detail)}
    ></pi-select-input>
`;

export const Default = {
    render: Template
};

export const Label = {
    render: Template,
    args: {
        label: 'Country'
    }
};

export const Placeholder = {
    render: Template,
    args: {
        label: 'Country',
        defaultText: 'Choose a country'
    }
};

export const PreSelected = {
    render: Template,
    args: {
        label: 'Country',
        defaultText: 'Choose a country',
        selectedObject: sampleData[2]
    }
};

export const Disabled = {
    render: Template,
    args: {
        label: 'Country',
        defaultText: 'Choose a country',
        disabled: true
    }
};