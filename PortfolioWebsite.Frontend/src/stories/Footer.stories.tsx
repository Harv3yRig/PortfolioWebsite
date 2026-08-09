import type { Meta, StoryObj } from '@storybook/react-vite';

import { Footer } from '../components/Footer/Footer';

const meta = {
    title: 'Components/Footer',
    component: Footer,
    parameters: {
        layout: 'fullscreen',
    },
    decorators: [
        (Story) => (
            <div>
                <div className="dark-mode" style={{ height: '150vh', padding: '80px 24px' }}>
                    <p>Scroll down to see the footer switch to its scrolled state.</p>
                </div>
                <Story />
            </div>
        ),
    ],
    tags: ['autodocs'],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        linkedin: { href: 'https://www.linkedin.com/in/harveyriglar', label: 'LinkedIn', target: '_blank' },
        github: { href: 'https://github.com/Harv3yRig', label: 'GitHub', target: '_blank' },
    },
};