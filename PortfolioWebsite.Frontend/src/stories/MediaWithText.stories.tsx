import type { Meta, StoryObj } from '@storybook/react-vite';

import { MediaWithText } from '../components/MediaWithText/MediaWithText';
import heroImage from '../assets/hero.png';

const meta = {
    title: 'Components/MediaWithText',
    component: MediaWithText,
    parameters: {
        layout: 'padded',
    },
    argTypes: {
        isReversed: { control: 'boolean' },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof MediaWithText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        image: { src: heroImage, alt: 'Placeholder hero image' },
        title: 'Section title',
        description: 'A short paragraph of supporting copy that sits alongside the media.',
    },
};

export const Reversed: Story = {
    args: {
        ...Default.args,
        isReversed: true,
    },
};
