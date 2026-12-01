import { html } from "lit";
import { fn } from "storybook/test";
import { register } from "../../registerWebComp";
import { ifDefined } from "lit/directives/if-defined.js";
import { PiCheckboxInput } from "../../components/inputs/checkboxes/checkboxInput";

register('pi-checkbox-input', PiCheckboxInput);

export default {
    title: 'Components/Inputs/Checkbox',
    component: 'pi-checkbox-input',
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
        checked: { 
            control: 'boolean', 
            name: 'checked',
            description: 'Toggled on or off (true or false)',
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
        label: 'Check me out',
        checked: false,
        disabled: false,
        onChange: fn().mockName('Checkbox clicked')
    }
};

const Template = ({ label, checked, disabled, onChange }) => html`
    <pi-checkbox-input
        name="piCheckbox"
        label=${ifDefined(label != '' ? label : undefined)}
        ?checked=${checked}
        ?disabled=${disabled}
        @change=${(e) => onChange(e.detail)}
    ></pi-checkbox-input>
`;

export const Default = {
    render: Template
};

export const Checked = {
    render: Template,
    args: {
        checked: true
    }
};

export const Disabled = {
    render: Template,
    args: {
        disabled: true
    }
};