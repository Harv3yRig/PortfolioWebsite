import type { Meta, StoryObj } from "@storybook/react-vite";
import { GithubProjects } from "../components/GithubProjects/GithubProjects";
import heroImage from "../assets/hero.png";

const slides = [
    {
        name: "Portfolio Website",
        description: "A responsive portfolio built with React and TypeScript.",
        image: { src: heroImage, alt: "Portfolio website preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
    {
        name: "Project Dashboard",
        description: "A dashboard concept for tracking projects and progress.",
        image: { src: heroImage, alt: "Project dashboard preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
    {
        name: "Design System",
        description: "Reusable UI components and patterns for web applications.",
        image: { src: heroImage, alt: "Design system preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
    {
        name: "Design System",
        description: "Reusable UI components and patterns for web applications.",
        image: { src: heroImage, alt: "Design system preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
    {
        name: "Design System",
        description: "Reusable UI components and patterns for web applications.",
        image: { src: heroImage, alt: "Design system preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
    {
        name: "Design System",
        description: "Reusable UI components and patterns for web applications.",
        image: { src: heroImage, alt: "Design system preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
    {
        name: "Design System",
        description: "Reusable UI components and patterns for web applications.",
        image: { src: heroImage, alt: "Design system preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
    {
        name: "Design System",
        description: "Reusable UI components and patterns for web applications.",
        image: { src: heroImage, alt: "Design system preview" },
        url: { href: "https://github.com/", label: "View project", target: "_blank" },
    },
];

const meta = {
    title: "Components/GithubProjects",
    component: GithubProjects,
    tags: ["autodocs"],
    argTypes: {
        type: {
            control: "select",
            options: ["carousel", "grid"],
        },
    },
} satisfies Meta<typeof GithubProjects>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Carousel: Story = {
    args: {
        title: "GitHub Projects",
        description: "A selection of recent work.",
        slides,
    },
};

export const Grid: Story = {
    args: {
        ...Carousel.args,
        type: "grid",
    },
};