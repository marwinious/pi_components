import { html } from "lit";
import { fn } from "storybook/test";
import { register } from "../../registerWebComp";
import { ifDefined } from "lit/directives/if-defined.js";
import { PiTextAreaInput } from "../../components/inputs/textareas/textAreaInput";

register('pi-text-area-input', PiTextAreaInput);

export default {
    title: 'Components/Inputs/Textarea',
    component: 'pi-text-area-input',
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
        label: '',
        placeholder: '',
        value: '',
        disabled: false,
        onChange: fn().mockName('Text changed')
    }
};

const Template = ({ label, placeholder, value, disabled, onChange }) => html`
    <pi-text-area-input
        name="piTextArea"
        label=${ifDefined(label != '' ? label : undefined)}
        placeholder=${ifDefined(placeholder != '' ? placeholder : undefined)}
        value=${ifDefined(value != '' ? value : undefined)}
        ?disabled=${disabled}
        @change=${(e) => onChange(e.detail)}
    ></pi-text-area-input>
`;

export const Default = {
    render: Template
};

export const Label = {
    render: Template,
    args: {
        label: 'Short bio'
    }
};

export const Placeholder = {
    render: Template,
    args: {
        placeholder: 'Summarize your interests...'
    }
};

export const Value = {
    render: Template,
    args: {
        value: 'I love walking on the beach, but I hate those seagulls.'
    }
};

export const Disabled = {
    render: Template,
    args: {
        disabled: true
    }
};