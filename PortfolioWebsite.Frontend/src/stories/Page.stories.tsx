import type { Meta, StoryObj } from "@storybook/react-vite";
import { PrimaryNav } from "../components/PrimaryNav/PrimaryNav";
import { ScrollingHero } from "../components/ScrollingHero/ScrollingHero";
import { Footer } from "../components/Footer/Footer";
import heroVideo from "./assets/hero-background.mp4";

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
            <ScrollingHero text="Welcome" background={{ src: heroVideo, alt: "Hero background video" }} mediaType="umbracoMediaVideo" />
            <section style={{ padding: "120px 24px", background: "#f4f1ec" }}>
                <h2 style={{ maxWidth: 720, margin: "0 auto 24px" }}>About</h2>
                <p style={{ maxWidth: 720, margin: "0 auto 24px" }}>
                    Scroll past the hero to see the nav and footer activate together, once the
                    hero has fully scrolled out of the way.
                </p>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: 24,
                        maxWidth: 960,
                        margin: "0 auto",
                    }}
                >
                    {["Projects", "Experience", "Contact"].map((title) => (
                        <div
                            key={title}
                            style={{
                                background: "#fff",
                                border: "1px solid #ddd",
                                borderRadius: 8,
                                padding: 24,
                                minHeight: 160,
                            }}
                        >
                            <h3 style={{ margin: "0 0 8px" }}>{title}</h3>
                            <p style={{ margin: 0 }}>Placeholder content for the {title.toLowerCase()} section.</p>
                        </div>
                    ))}
                </div>
            </section>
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
