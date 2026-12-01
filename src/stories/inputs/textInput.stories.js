import { html } from "lit";
import { fn } from "storybook/test";
import { register } from "../../registerWebComp";
import { ifDefined } from "lit/directives/if-defined.js";
import { PiTextInput } from "../../main";

register('pi-text-input', PiTextInput);

export default {
    title: 'Components/Inputs/Text',
    component: 'pi-text-input',
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: 'text', 
            name: 'label (optional)',
            description: 'Label for the text field',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            }
        },
        placeholder: {
            control: 'text', 
            name: 'placeholder (optional)',
            description: 'Hint for input',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            }
        },
        value: {
            control: 'text', 
            name: 'value (optional)',
            description: 'Initial value for field',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            }
        },
        disabled: {
            control: 'boolean', 
            name: 'disabled (optional)',
            description: 'Disables the field',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            }
        },
        onChange: {
            table: {
                disable: true
            }
        }
    },
    args: {
        placeholder: '',
        label: '',
        value: '',
        disabled: false,
        onChange: fn().mockName('Text input changed')
    }
};

const Template = ({ label, placeholder, value, disabled, onChange }) => html`
    <pi-text-input 
        name="firstName"
        label=${ifDefined(label != '' ? label : undefined)}
        placeholder=${ifDefined(placeholder != '' ? placeholder : undefined)}
        value=${ifDefined(value != '' ? value : undefined)}
        ?disabled=${disabled}
        @change=${(e) => onChange(e.detail)}
    ></pi-text-input>
`;

export const Default = {
    render: Template
};

export const Label = {
    render: Template,
    args: {
        label: 'First Name'
    }
};

export const Placeholder = {
    render: Template,
    args: {
        placeholder: 'Type here to start'
    }
};

export const Value = {
    render: Template,
    args: {
        value: 'John Doe'
    }
};

export const Disabled = {
    render: Template,
    args: {
        disabled: true
    }
};