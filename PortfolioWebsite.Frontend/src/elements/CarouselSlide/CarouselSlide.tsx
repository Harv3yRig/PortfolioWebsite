import { ImageVideoProps, Link } from "../../shared/ts/SharedInterfaces";
import "./CarouselSlide.scss";
export interface CarouselSlideProps {
    name: string;
    description: string;
    image: ImageVideoProps;
    url: Link;
}

export const CarouselSlide = ({ name, description, image, url }: CarouselSlideProps) => {
    return (
        <div className="flex flex--column carousel-slide">
            <img className="carousel-slide__image" src={image.src} alt={image.alt} />
            <div className="carousel-slide__content">
                <h3 className="carousel-slide__content-title">{name}</h3>
                <p className="carousel-slide__content-description">{description}</p>
                <a className="carousel-slide__content-link" href={url.href} target={url.target} rel="noopener noreferrer">
                    <span>View Project</span>
                </a>
            </div>
        </div>
    )
}