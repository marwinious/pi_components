import { LitElement, css, html } from 'lit';
import defaultCss from '../../../css/defaultCss.js';

/*
EXAMPLE USAGE:

<!-- Basic usage (100% width, animated when `value` updates) -->
<app-progress-bar value="65"></app-progress-bar>

<!-- Percentage displayed inside the bar -->
<app-progress-bar
    value="72"
    height="24px"
    fill-color="#10b981"
    show-label
    label-position="inside"
></app-progress-bar>

<!-- Percentage above the bar with custom text color and decimals -->
<app-progress-bar
    value="43.5"
    decimals="1"
    height="10px"
    fill-color="#8b5cf6"
    text-color="#6d28d9"
    show-label
    label-position="above"
></app-progress-bar>

<!-- Percentage before or after the bar -->
<app-progress-bar
    value="88"
    show-label
    label-position="after"
></app-progress-bar>
*/

export class ProgressBar extends LitElement {

    static get properties() {
        return {
            value: { type: Number },
            fillColor: { type: String, attribute: 'fill-color' },
            trackColor: { type: String, attribute: 'track-color' },
            textColor: { type: String, attribute: 'text-color' },
            height: { type: String },
            showLabel: { type: Boolean, attribute: 'show-label' },
            labelPosition: { type: String, attribute: 'label-position' }, // 'inside' | 'above' | 'below' | 'before' | 'after'
            decimals: { type: Number },
        };
    }

    constructor() {
        super();
        this.value = 0;
        this.fillColor = '#3b82f6';
        this.trackColor = '#e5e7eb';
        this.textColor = ''; // Defaults to white if 'inside', or inherits text color otherwise
        this.height = '16px';
        this.showLabel = false;
        this.labelPosition = 'after';
        this.decimals = 0;
    }

    get _clampedValue() {
        const num = Number(this.value);
        if (Number.isNaN(num)) return 0;
        return Math.min(100, Math.max(0, num));
    }

    get _formattedLabel() {
        return `${this._clampedValue.toFixed(this.decimals)}%`;
    }

    _renderLabel() {
        if (!this.showLabel) return '';

        const resolvedColor = this.textColor || (this.labelPosition === 'inside' ? '#ffffff' : 'inherit');

        return html`
            <span
                class="progress-label ${this.labelPosition === 'inside' ? 'inside' : ''}"
                style="color: ${resolvedColor};"
            >
                ${this._formattedLabel}
            </span>
        `;
    }

    render() {
        const pos = this.labelPosition;
        const showBefore = this.showLabel && (pos === 'above' || pos === 'before');
        const showAfter = this.showLabel && (pos === 'below' || pos === 'after');
        const showInside = this.showLabel && pos === 'inside';

        return html`
            <div class="wrapper layout-${pos}">
                ${showBefore ? this._renderLabel() : ''}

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
                        ${showInside ? this._renderLabel() : ''}
                    </div>
                </div>

                ${showAfter ? this._renderLabel() : ''}
            </div>
        `;
    }

    static styles = [
        defaultCss,
        css`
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
        `
    ];
}

// if(!customElements.get('pi-progress-bar')) { customElements.define('pi-progress-bar', ProgressBar); }