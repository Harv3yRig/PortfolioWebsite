export interface Link {
    href: string;
    label: string;
    target?: string;
}

export interface ImageVideoProps {
    src: string;
    alt: string;
    isVideo?: boolean;
}