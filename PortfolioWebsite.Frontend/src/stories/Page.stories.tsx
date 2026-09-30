import type { Meta, StoryObj } from "@storybook/react-vite";
import { PrimaryNav } from "../components/PrimaryNav/PrimaryNav";
import { ScrollingHero } from "../components/ScrollingHero/ScrollingHero";
import { Footer } from "../components/Footer/Footer";
import heroVideo from "./assets/hero-background.mp4";
import heroImage from '../assets/hero.png';
import { MediaWithText } from "../components/MediaWithText/MediaWithText";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

const Page = () => (
    <div>
        <PrimaryNav navigationTitle="Harvey Riglar" navLinks={navLinks} />
        <div className="hero-wrapper">
            <ScrollingHero text="Welcome" background={{ src: heroVideo, alt: "Hero background video", isVideo: true }} />
            <MediaWithText 
                title="About Me" 
                description="I am a passionate web developer with experience in building modern web applications. I enjoy working with React, TypeScript, and other web technologies to create engaging user experiences." 
                image={{ src: heroImage, alt: "Hero image", isVideo: false }} 
            />
        </div>
        <Footer
            linkedin={{ href: "https://www.linkedin.com/in/harveyriglar", label: "LinkedIn", target: "_blank" }}
            github={{ href: "https://github.com/Harv3yRig", label: "GitHub", target: "_blank" }}
        />
    </div>
);

const meta = {
    title: "Pages/Home",
    component: Page,
    parameters: {
        layout: "fullscreen"
    },
    tags: ["autodocs"],
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
