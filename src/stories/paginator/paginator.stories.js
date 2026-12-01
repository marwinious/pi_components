import { html } from "lit";
import { fn } from "storybook/test";
import { register } from "../../registerWebComp";
import { PiPaginator } from "../../components/paginators/components/paginator";
import '../../index.css';

register('pi-paginator', PiPaginator);

export default {
    title: 'Components/Paginator',
    component: 'pi-paginator',
    tags: ['autodocs'],
    argTypes: {
        rows: { 
            control: 'number', 
            name: 'rows',
            description: 'Rows per page',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        totalRecords: { 
            control: 'number', 
            name: 'totalRecords',
            description: 'Total number of rows/records in dataset',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        useStartEndLinks: { 
            control: 'boolean', 
            name: 'useStartEndLinks',
            description: 'Show start/end jump link buttons',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        useNextPrevLinks: { 
            control: 'boolean', 
            name: 'useNextPrevLinks',
            description: 'Show next/prev page link buttons',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        useNumericLinks: { 
            control: 'boolean', 
            name: 'useNumericLinks',
            description: 'Show numbered page link buttons',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: '' }
            } 
        },
        onNavClick: {
            table: {
                disable: true
            }
        }
    },
    args: {
        rows: 10,
        totalRecords: 100,
        useStartEndLinks: true,
        useNextPrevLinks: true,
        useNumericLinks: true,
        onNavClick: fn().mockName('Pager nav clicked')
    }
};

const Template = ({ rows, totalRecords, useStartEndLinks, useNextPrevLinks, useNumericLinks, onNavClick }) => html`
    <pi-paginator 
        rows=${rows}
        totalRecords=${totalRecords}
        @navClick=${(e) => onNavClick(e.detail)}
        .useStartEndLinks=${useStartEndLinks} 
        .useNextPrevLinks=${useNextPrevLinks}
        .useNumericLinks=${useNumericLinks}
    ></pi-paginator>
`;

export const Default = {
    render: Template
};

export const NumberOnly = {
    render: Template,
    args: {
        useStartEndLinks: false,
        useNextPrevLinks: false
    }
};

export const NextPrevOnly = {
    render: Template,
    args: {
        useStartEndLinks: false,
        useNextPrevLinks: true,
        useNumericLinks: false
    }
};

export const StartEndOnly = {
    render: Template,
    args: {
        useStartEndLinks: true,
        useNextPrevLinks: false,
        useNumericLinks: false
    }
};