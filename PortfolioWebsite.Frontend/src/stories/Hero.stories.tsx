import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollingHero } from "../components/ScrollingHero/ScrollingHero";
import heroVideo from "./assets/hero-background.mp4";

const meta = {
    title: "Components/ScrollingHero",
    component: ScrollingHero,
    tags: ["autodocs"],
    parameters: {
        layout: "fullscreen"
    },
    argTypes: {
        text: { control: "text" },
        mediaType: { control: "select", options: ["Video", "Image", "Svg"] }
    },
    decorators: [
        (Story) => (
            <div className="hero-wrapper">
                <Story />
                <section style={{ padding: "120px 24px", background: "#f4f1ec" }}>
                   <h3>Testt</h3>
                </section>
            </div>
        ),
    ],
} satisfies Meta<typeof ScrollingHero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        text: "Welcome",
        background: { src: heroVideo, alt: "Hero background video" },
        mediaType: "umbracoMediaVideo"
    }
};
