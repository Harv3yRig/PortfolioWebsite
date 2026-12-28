import React, { useState } from "react";
import { ImageVideoProps } from "../../shared/ts/SharedInterfaces";
import "./Form.scss";

type SubmissionState = "default" | "submitting" | "submitted";

export interface FormProps {
    image?: ImageVideoProps,
    title?: string,
    description?: string
    isSubmitted?: SubmissionState;
}

export const Form: React.FC<FormProps> = ({ image, title, description, isSubmitted = "default" }) => {
    const [submissionState, setSubmissionState] = useState<SubmissionState>(isSubmitted);

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmissionState("submitting");
        const formData = new FormData(event.currentTarget);
        const request = fetch("/sendForm", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                Name: formData.get("name"),
                Email: formData.get("email"),
                Request: formData.get("message"),
            }),
        })
        request.catch((err) => {
            console.error("Error submitting form:", err);
        }).finally(() => {
            setSubmissionState("submitted");
        });
    }

    return (
        <div className="container">
            <div className="flex flex--row flex--center form-component">
                {image && (
                    <>
                        {image.isVideo ? (
                            <video className="form-component__image" width="100%" height="100%" src={image.src} autoPlay muted loop playsInline />
                        ) : (
                            <img className="form-component__image" src={image.src} alt={image.alt} />
                        )}
                    </>
                )}
                <div className="flex flex--column form-component__content">
                    {title && (
                        <h2 className="form-component__title">{title}</h2>
                    )}
                    {description && (
                        <p className="form-component__description">{description}</p>
                    )}
                    {submissionState === "submitted" ? (
                        <p className="form-component__form">Form submitted successfully!</p>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex--column form-component__form">
                            <div className="flex form-component__form-group">
                                <label className="form-component__form-label" htmlFor="name">Name</label>
                                <input type="text" id="name" name="name" placeholder=" " required />
                            </div>
                            <div className="flex form-component__form-group">
                                <label className="form-component__form-label" htmlFor="email">Email</label>
                                <input type="email" id="email" name="email" placeholder=" " required />
                            </div>
                            <div className="flex form-component__form-group">
                                <label className="form-component__form-label" htmlFor="message">Message</label>
                                <textarea id="message" name="message" placeholder=" " required></textarea>
                            </div>
                            <button disabled={submissionState === "submitting"} type="submit" className="form-component__form-button">
                                <span>Submit</span>
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}