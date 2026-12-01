import { html } from "lit";
import { fn } from "storybook/test";
import { register } from "../../registerWebComp";
import { ifDefined } from "lit/directives/if-defined.js";
import { PiRadioInput } from "../../components/inputs/radios/radioInput";
import { PiRadioInputGroup } from "../../components/inputs/radios/radioInputGroup";

register('pi-radio-input', PiRadioInput);
register('pi-radio-input-group', PiRadioInputGroup);

export default {
    title: 'Components/Inputs/Radio',
    component: 'pi-radio-input',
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
            description: 'Show pre-selected radio option',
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
        onChange: fn().mockName('Radio option selected')
    }
};

const Template = ({ label, checked, disabled, onChange }) => html`
    <pi-radio-input-group
        name="ageRange"
        label=${ifDefined(label != '' ? label : undefined)}
        ?disabled=${disabled}
        @change=${(e) => onChange(e.detail)}
    >

        <pi-radio-input
            label="18-24"
            value="18_24"
        ></pi-radio-input>

        <pi-radio-input
            label="25-29"
            value="25_29"
            ?checked=${checked}
        ></pi-radio-input>

        <pi-radio-input
            label="30-35"
            value="30_35"
        ></pi-radio-input>

    </pi-radio-input-group>
`;

export const Default = {
    render: Template
};

export const Label = {
    render: Template,
    args: {
        label: 'Select an age range'
    }
};

export const Checked = {
    render: Template,
    args: {
        label: 'Pre-selected a radio item',
        checked: true
    }
};

export const Disabled = {
    render: Template,
    args: {
        disabled: true
    }
};