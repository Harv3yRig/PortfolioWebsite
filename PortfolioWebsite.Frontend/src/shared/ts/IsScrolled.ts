import { useEffect, useState } from 'react';

//If a hero exists only trigger once the user has scrolled past the hero
const computeScrolled = (): boolean => {
    const hero = document.querySelector<HTMLElement>('.hero');
    if (hero) {
        return hero.getBoundingClientRect().bottom <= window.innerHeight;
    }
    return window.scrollY > 0;
};

export const useIsScrolled = (): boolean => {
    const [scrolled, setScrolled] = useState(computeScrolled);

    useEffect(() => {
        const handleScroll = () => setScrolled(computeScrolled());
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    return scrolled;
};
