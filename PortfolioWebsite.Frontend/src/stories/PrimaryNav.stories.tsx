import type { Meta, StoryObj } from '@storybook/react-vite';

import { PrimaryNav } from '../components/PrimaryNav/PrimaryNav';

const meta = {
    title: 'Components/PrimaryNav',
    component: PrimaryNav,
    parameters: {
        layout: 'fullscreen',
    },
    decorators: [
        (Story) => (
            <div>
                <Story />
                <div style={{ height: '200vh', padding: '80px 24px' }}>
                    <p>Scroll down to see the nav switch to its scrolled state, then back up to see it revert.</p>
                </div>
            </div>
        ),
    ],
    tags: ['autodocs'],
} satisfies Meta<typeof PrimaryNav>;

export default meta;
type Story = StoryObj<typeof meta>;

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

export const Default: Story = {
    args: {
        navigationTitle: 'Harvey Riglar',
        navLinks,
    },
};