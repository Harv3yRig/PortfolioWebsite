import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { CarouselSlideProps, CarouselSlide } from "../../elements/CarouselSlide/CarouselSlide";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import { FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./GithubProjects.scss";

export interface GithubProjectsProps {
    type?: "carousel" | "grid";
    title?: string;
    description?: string;
    slides: CarouselSlideProps[];
}

export const GithubProjects: React.FC<GithubProjectsProps> = ({ type = "carousel", title, description, slides = [] }) => {
    const [cards, setCards] = useState<CarouselSlideProps[]>(slides);
    useEffect(() => {
        fetch("/getProjects", { method: "GET" })
            .then((response) => {
                if (!response.ok || response.status === 204) return slides;
                return response.json();
            })
            .then((data) => {
                if (Array.isArray(data) && data.length > 0) {
                    setCards(data);
                }
            })
            .catch((err) => {
                console.error("Error fetching projects:", err);
            });
    }, [slides]);

    return (
        <div className="container github-projects">
            {title && <h2 className="github-projects__title">{title}</h2>}
            {description && <p className="github-projects__description">{description}</p>}
            {type === "carousel" ? (
                <Swiper
                    className="github-projects__carousel"
                    modules={[A11y, Keyboard, Navigation, Pagination]}
                    slidesPerView={1}
                    spaceBetween={20}
                    rewind={true}
                    pagination={{
                        el: ".github-projects__pagination",
                        clickable: true,
                    }}
                    keyboard={{
                        enabled: true,
                        onlyInViewport: true,
                    }}
                    navigation={{
                        prevEl: ".github-projects__button--prev",
                        nextEl: ".github-projects__button--next",
                        addIcons: false,
                    }}
                    a11y={{
                        prevSlideMessage: "Previous slide",
                        nextSlideMessage: "Next slide",
                    }}
                    breakpoints={{
                        550: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3
                        }
                    }}
                >
                    {cards.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <CarouselSlide
                                name={slide.name}
                                description={slide.description}
                                image={slide.image}
                                url={slide.url}
                            />
                        </SwiperSlide>
                    ))}
                    <div className="flex flex--space-between github-projects__navigation">
                        <button className="github-projects__button--prev" aria-label="Previous slide">
                            <FaChevronCircleLeft className="github-projects__button" />
                        </button>
                        <div className="flex flex--center github-projects__pagination" />
                        <button className="github-projects__button--next" aria-label="Next slide">
                            <FaChevronCircleRight className="github-projects__button" />
                        </button>
                    </div>
                </Swiper>
            ) : (
                <div className="github-projects__grid">
                    {cards.map((slide, index) => (
                        <CarouselSlide
                            key={index}
                            name={slide.name}
                            description={slide.description}
                            image={slide.image}
                            url={slide.url}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}