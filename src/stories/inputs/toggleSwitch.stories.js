import { html } from "lit";
import { fn } from "storybook/test";
import { register } from "../../registerWebComp";
import { ifDefined } from "lit/directives/if-defined.js";
import { PiToggleSwitch } from "../../components/inputs/switches/toggleSwitch";

register('pi-toggle-switch', PiToggleSwitch);

export default {
    title: 'Components/Inputs/Toggle Switch',
    component: 'pi-toggle-switch',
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
        label: '',
        checked: false,
        disabled: false,
        onChange: fn().mockName('Switch toggled')
    }
};

const Template = ({ label, checked, disabled, onChange }) => html`
    <pi-toggle-switch
        name="piToggleSwitch"
        label=${ifDefined(label != '' ? label : undefined)}
        ?checked=${checked}
        ?disabled=${disabled}
        @change=${(e) => onChange(e.detail)}
    ></pi-toggle-switch>
`;

export const Default = {
    render: Template
};

export const Label = {
    render: Template,
    args: {
        label: 'Enable something'
    }
};

export const Checked = {
    render: Template,
    args: {
        label: 'Pre-selected to "on"',
        checked: true
    }
};

export const Disabled = {
    render: Template,
    args: {
        disabled: true
    }
};