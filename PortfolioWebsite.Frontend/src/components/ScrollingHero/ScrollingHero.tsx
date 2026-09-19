import React, { useEffect, useRef } from "react";
import "./ScrollingHero.scss";

export interface HeroProps {
    text: string,
    background: { src: string, alt: string}
    mediaType: "umbracoMediaVideo" | "Image" | "Svg"
}

export const ScrollingHero: React.FC<HeroProps> = ({ text, background, mediaType }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const pinRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ticking = false;

        const updateProgress = () => {
            ticking = false;

            const scrollEl = scrollRef.current;
            const pinEl = pinRef.current;
            if (!scrollEl || !pinEl) return;

            const scrollableHeight = scrollEl.offsetHeight - window.innerHeight;
            const scrolled = -scrollEl.getBoundingClientRect().top;
            const progress = scrollableHeight > 0
                ? Math.min(1, Math.max(0, scrolled / scrollableHeight))
                : 0;

            pinEl.style.setProperty("--hero-progress", progress.toString());
            pinEl.classList.toggle("hero__pin--complete", progress >= 1);
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(updateProgress);
            }
        };

        updateProgress();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <div className="hero" ref={scrollRef}>
            <div className="hero__pin" ref={pinRef}>
                <div className="hero__background">
                    {mediaType === "umbracoMediaVideo" ? (
                        <video
                            width="100%"
                            height="100%"
                            src={background.src}
                            autoPlay
                            muted
                            loop
                            playsInline
                        />
                    ) : (
                        <img src={background.src} alt={background.alt} />
                    )}
                </div>
                <div className="hero__text-wrap">
                    <h1 className="hero__text">{text}</h1>
                </div>
            </div>
        </div>
    )
}
