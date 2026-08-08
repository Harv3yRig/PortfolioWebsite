import React, { useEffect, useRef, useState } from 'react';
import "./PrimaryNav.scss";

export interface PrimaryNavProps {
    navigationTitle?: string;
    navLinks: PrimaryNavLink[];
}

interface PrimaryNavLink {
    label: string;
    href: string;
    target?: string;
}

export const PrimaryNav: React.FC<PrimaryNavProps> = ({ navigationTitle, navLinks }) => {
    const navRef = useRef<HTMLElement>(null);
    const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
    const [navHeight, setNavHeight] = useState(0);

    useEffect(() => {
        if (navRef.current) {
            setNavHeight(navRef.current.scrollHeight);
        }
    }, [navigationTitle, navLinks]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 0);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            ref={navRef}
            className={`flex dark-mode primary-nav ${scrolled ? 'primary-nav--scrolled' : ''}`}
            style={scrolled ? { height: navHeight + 16 } : undefined}
        >
            {navigationTitle && (
                <h1 className="primary-nav__title">{navigationTitle}</h1>
            )}
            <ul className="flex flex--space-between primary-nav__links">
                {navLinks.map((link, index) => (
                    <li key={index}>
                        <a href={link.href} target={link.target} rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}