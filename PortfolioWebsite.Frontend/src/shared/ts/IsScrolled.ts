import { useEffect, useState } from 'react';

export const useIsScrolled = (): boolean => {
    const [scrolled, setScrolled] = useState(() => window.scrollY > 0);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 0);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return scrolled;
};
