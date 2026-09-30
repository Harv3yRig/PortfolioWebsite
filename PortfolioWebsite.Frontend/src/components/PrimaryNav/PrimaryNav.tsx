import React, { useEffect, useRef, useState } from 'react';
import { useIsScrolled } from '../../shared/ts/IsScrolled';
import { Link } from '../../shared/ts/SharedInterfaces';
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import "./PrimaryNav.scss";

export interface PrimaryNavProps {
    navigationTitle?: string;
    navLinks: Link[];
}

export const PrimaryNav: React.FC<PrimaryNavProps> = ({ navigationTitle, navLinks }) => {
    const navRef = useRef<HTMLDivElement>(null);
    const scrolled = useIsScrolled();
    const [navState, setNavState] = useState({
        navHeight: 0,
        mobileMenuOpen: false
    });

    useEffect(() => {
        if (navRef.current) {
            setNavState(prev => ({ ...prev, navHeight: navRef.current!.scrollHeight }));
        }
    }, [navigationTitle, navLinks, navState.mobileMenuOpen]);

    useEffect(() => {
        document.documentElement.style.setProperty('--primary-nav-height', `${scrolled ? navState.navHeight : 0}px`);
    }, [scrolled, navState.navHeight]);

    const closeMobileMenu = () => setNavState(prev => ({ ...prev, mobileMenuOpen: false }));

    return (
        <nav
            className={`primary-nav ${scrolled ? 'primary-nav--scrolled' : ''} ${navState.mobileMenuOpen ? 'primary-nav--mobile-open': '' }`}
            style={scrolled ? { height: navState.navHeight } : undefined}
        >
            <div ref={navRef} className="flex primary-nav__inner">
                {navigationTitle && (
                    <h4 className="primary-nav__title">{navigationTitle}</h4>
                )}
                <ul className="flex flex--space-between primary-nav__links primary-nav__links--desktop">
                    {navLinks.map((link, index) => (
                        <li key={index}>
                            <a href={link.href} target={link.target} rel={link.target === '_blank' ? 'noopener noreferrer' : undefined} onClick={closeMobileMenu}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <button
                    className="primary-nav__mobile"
                    onClick={() => setNavState(prev => ({ ...prev, mobileMenuOpen: !prev.mobileMenuOpen }))}
                    aria-label={navState.mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={navState.mobileMenuOpen}
                >
                    {navState.mobileMenuOpen ? <RxCross2 key="close" size={32} /> : <RxHamburgerMenu key="open" size={32} />}
                </button>
            </div>
            <ul className={`flex flex--column primary-nav__links primary-nav__links--mobile ${navState.mobileMenuOpen ? 'primary-nav__links--open' : ''}`}>
                {navLinks.map((link, index) => (
                    <li key={index}>
                        <a href={link.href} target={link.target} rel={link.target === '_blank' ? 'noopener noreferrer' : undefined} onClick={closeMobileMenu}>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}