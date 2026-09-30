import React from 'react';
import { ImageVideoProps } from '../../shared/ts/SharedInterfaces';
import "./MediaWithText.scss";

export interface MediaWithTextProps {
    image: ImageVideoProps;
    title?: string;
    description?: string;
    isReversed?: boolean;
}

export const MediaWithText: React.FC<MediaWithTextProps> = ({ image, title, description, isReversed = false }) => {
    return (
        <div className={`container media-with-text ${isReversed ? 'media-with-text--reversed' : ''}`}>
            {image.isVideo ? (
                <video className="media-with-text__image" src={image.src} />
            ) : (
                <img className="media-with-text__image" src={image.src} alt={image.alt} />
            )}
            <div className="media-with-text__content">
                {title && <h2 className="media-with-text__title">{title}</h2>}
                {description && (
                    <div className="rte" dangerouslySetInnerHTML={{ __html: description }} />
                )}
            </div>
        </div>
    );
}