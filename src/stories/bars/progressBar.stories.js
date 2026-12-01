import { html } from "lit";
import { register } from "../../registerWebComp";
import { ifDefined } from "lit/directives/if-defined.js";
import { ProgressBar } from "../../components/bars/components/progressBar.js";

register('pi-progress-bar', ProgressBar);

export default {
    title: 'Components/Progress Bar',
    component: 'pi-progress-bar',
    tags: ['autodocs'],
    argTypes: {
        value: {
            control: { type: 'range', min: 0, max: 100, step: 1 },
            name: 'value',
            description: 'Current progress percentage (clamped between 0 and 100)',
            table: {
                type: { summary: 'number' },
                defaultValue: { summary: '0' }
            }
        },
        fillColor: {
            control: 'color',
            name: 'fill-color (optional)',
            description: 'Background color of the filled progress portion',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '#3b82f6' }
            }
        },
        trackColor: {
            control: 'color',
            name: 'track-color (optional)',
            description: 'Background color of the progress bar track',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '#e5e7eb' }
            }
        },
        textColor: {
            control: 'color',
            name: 'text-color (optional)',
            description: 'Color of the percentage label (defaults to #ffffff when inside, or inherits otherwise)',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            }
        },
        height: {
            control: 'text',
            name: 'height (optional)',
            description: 'CSS height of the progress track',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '16px' }
            }
        },
        showLabel: {
            control: 'boolean',
            name: 'show-label (optional)',
            description: 'Displays the formatted percentage label',
            table: {
                type: { summary: 'boolean' },
                defaultValue: { summary: 'false' }
            }
        },
        labelPosition: {
            control: 'select',
            options: ['inside', 'above', 'below', 'before', 'after'],
            name: 'label-position (optional)',
            description: 'Position of the percentage label relative to the bar',
            table: {
                type: { summary: "'inside' | 'above' | 'below' | 'before' | 'after'" },
                defaultValue: { summary: 'after' }
            }
        },
        decimals: {
            control: 'number',
            name: 'decimals (optional)',
            description: 'Number of decimal places displayed in the percentage label',
            table: {
                type: { summary: 'number' },
                defaultValue: { summary: '0' }
            }
        }
    },
    args: {
        value: 65,
        fillColor: '#3b82f6',
        trackColor: '#e5e7eb',
        textColor: '',
        height: '16px',
        showLabel: false,
        labelPosition: 'after',
        decimals: 0
    }
};

const Template = ({ value, fillColor, trackColor, textColor, height, showLabel, labelPosition, decimals }) => html`
    <pi-progress-bar
        value=${value}
        fill-color=${ifDefined(fillColor != '' ? fillColor : undefined)}
        track-color=${ifDefined(trackColor != '' ? trackColor : undefined)}
        text-color=${ifDefined(textColor != '' ? textColor : undefined)}
        height=${ifDefined(height != '' ? height : undefined)}
        ?show-label=${showLabel}
        label-position=${ifDefined(labelPosition != '' ? labelPosition : undefined)}
        decimals=${decimals}
    ></pi-progress-bar>
`;

export const Default = {
    render: Template
};

export const WithLabelAfter = {
    render: Template,
    args: {
        value: 88,
        showLabel: true,
        labelPosition: 'after'
    }
};

export const LabelInside = {
    render: Template,
    args: {
        value: 72,
        height: '24px',
        fillColor: '#10b981',
        showLabel: true,
        labelPosition: 'inside'
    }
};

export const LabelAboveWithDecimals = {
    render: Template,
    args: {
        value: 43.5,
        decimals: 1,
        height: '10px',
        fillColor: '#8b5cf6',
        textColor: '#6d28d9',
        showLabel: true,
        labelPosition: 'above'
    }
};

export const LabelBelow = {
    render: Template,
    args: {
        value: 50,
        showLabel: true,
        labelPosition: 'below'
    }
};

export const LabelBefore = {
    render: Template,
    args: {
        value: 30,
        showLabel: true,
        labelPosition: 'before'
    }
};

export const Complete = {
    render: Template,
    args: {
        value: 100,
        fillColor: '#10b981',
        showLabel: true,
        labelPosition: 'after'
    }
};