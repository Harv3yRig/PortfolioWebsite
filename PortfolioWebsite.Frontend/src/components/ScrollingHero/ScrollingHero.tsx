import React, { useEffect, useRef } from "react";
import { ImageVideoProps } from "../../shared/ts/SharedInterfaces";
import { useIsScrolled } from "../../shared/ts/IsScrolled";
import "./ScrollingHero.scss";

export interface HeroProps {
    text: string,
    background: ImageVideoProps,
}

export const ScrollingHero: React.FC<HeroProps> = ({ text, background }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const pinRef = useRef<HTMLDivElement>(null);
    const complete = useIsScrolled();

    useEffect(() => {
        pinRef.current?.classList.toggle("hero__pin--complete", complete);
    }, [complete]);

    useEffect(() => {
        let ticking = false;

        const updateProgress = () => {
            ticking = false;

            const scrollEl = scrollRef.current;
            const pinEl = pinRef.current;
            if (!scrollEl || !pinEl) return;

            const scrollableHeight = scrollEl.offsetHeight - window.innerHeight;
            const scrolledPx = -scrollEl.getBoundingClientRect().top;
            const progress = scrollableHeight > 0
                ? Math.min(1, Math.max(0, scrolledPx / scrollableHeight))
                : 0;

            pinEl.style.setProperty("--hero-progress", progress.toString());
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
                    {background.isVideo ? (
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
