import type { Meta, StoryObj } from '@storybook/react-vite';
import { Form } from '../components/Form/Form';
import heroImage from '../assets/hero.png';

const meta = {
    title: 'Components/Form',
    component: Form,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        image: { src: heroImage, alt: 'Hero Image' },
        title: 'Form Component',
        description: 'This is a simple form component.',
    },
};