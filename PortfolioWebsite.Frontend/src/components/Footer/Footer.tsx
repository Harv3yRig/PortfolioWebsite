import React, { useState, useEffect, useRef } from 'react';
import { useIsScrolled } from '../../shared/ts/IsScrolled';
import { FaGithub, FaLinkedin, FaCog, FaSun, FaMoon } from "react-icons/fa";
import { Link } from '../../shared/ts/SharedInterfaces';
import "./Footer.scss";

export interface FooterProps {
    linkedin?: Link;
    github?: Link;
}

type Theme = 'dark-mode' | 'light-mode';

const THEME_STORAGE_KEY = 'theme';

export const Footer: React.FC<FooterProps> = ({ linkedin, github }) => {
    const footerRef = useRef<HTMLElement>(null);
    const scrolled = useIsScrolled();
    const [footerState, setFooterState] = useState({
        open: false,
        footerHeight: 0
    });
    const [theme, setTheme] = useState<Theme>(() => {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === 'dark-mode' || stored === 'light-mode') return stored;
        return document.body.classList.contains('light-mode') ? 'light-mode' : 'dark-mode';
    });

    useEffect(() => {
        if (footerRef.current) {
            setFooterState(prev => ({ ...prev, footerHeight: footerRef.current!.scrollHeight }));
        }
    }, [linkedin, github, footerState.open]);

    useEffect(() => {
        document.body.classList.remove('dark-mode', 'light-mode');
        document.body.classList.add(theme);
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    }, [theme]);

    return (
        <footer className={`flex flex--space-between footer ${scrolled ? "footer--scrolled" : ""}`}
            ref={footerRef}
            style={scrolled ? { height: footerState.footerHeight + 48 } : undefined}
        >
            {(linkedin?.href || github?.href) && (
                <div className="flex footer__links">
                    {linkedin && (
                        <a className="flex footer__link" href={linkedin.href} target={linkedin.target} rel={linkedin.target === '_blank' ? 'noopener noreferrer' : undefined}>
                            <FaLinkedin aria-label="LinkedIn" size={32} />
                            <span className="footer__link-text">LinkedIn</span>
                        </a>
                    )}
                {github && (
                    <a className="flex footer__link" href={github.href} target={github.target} rel={github.target === '_blank' ? 'noopener noreferrer' : undefined}>
                        <FaGithub aria-label="GitHub" size={32} />
                        <span className="footer__link-text">GitHub</span>
                    </a>
                )}
            </div>
            )}
            <button 
                className={`footer__button ${!footerState.open ? "footer__button--open" : ""}`} 
                onClick={() => setFooterState(prev => ({ ...prev, open: !prev.open }))}
            >
                <FaCog size={32} />
            </button>
            <div className={`footer__toggle ${!footerState.open ? "footer__toggle--open" : ""}`}>
                <label className="flex footer__theme-toggle">
                    <FaSun aria-hidden="true" />
                    <input
                        type="checkbox"
                        checked={theme === 'dark-mode'}
                        onChange={() => setTheme(prev => prev === 'dark-mode' ? 'light-mode' : 'dark-mode')}
                        aria-label="Toggle dark mode"
                    />
                    <FaMoon aria-hidden="true" />
                </label>
            </div>
        </footer>
    )
}