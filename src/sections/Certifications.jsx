import certifications from "./certificationsData";
import { useState, useEffect } from 'react';
import lilyPlain from '../assets/green-lily-plain.png';

// Create a new array with duplicate cards at both ends.
// The last certificate is placed first, and the first certificate is placed last.
// This allows the carousel to loop continuously without a visible jump.
const carouselCertifications = [
    ...certifications.slice(-1),
    ...certifications,
    ...certifications.slice(0, 1)
];

function Certifications() {
    // Tracks which certificate is currently displayed.
    // We start at index 1 because index 0 is our duplicated last certificate.
    const [currentIndex, setCurrentIndex] = useState(1);

    // Controls whether the carousel has a sliding animation.
    // We temporarily turn this off when resetting the carousel position.
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    // Runs when currentIndex or transitionEnabled changes.
    // After an invisible reset, this turns the sliding animation back on.
    useEffect(() => {
        if (currentIndex >= 1 && currentIndex <= 10 && !transitionEnabled) {

            // Wait for the browser to apply the reset position before
            // re-enabling the transition.
            // Two animation frames help prevent the reset from animating.
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setTransitionEnabled(true);
                });
            });
        }
    }, [currentIndex, transitionEnabled]);

    // Runs after the CSS slide animation finishes.
    // If we land on a duplicated card, silently move to its original copy.
    function handleTransitionEnd() {

        // Index 11 is the duplicated first certificate at the end.
        // Reset to index 1, which is the original first certificate.
        if (currentIndex === 11) {
            setTransitionEnabled(false);
            setCurrentIndex(1);
        }

        // Index 0 is the duplicated last certificate at the beginning.
        // Reset to index 10, which is the original last certificate.
        if (currentIndex === 0) {
            setTransitionEnabled(false);
            setCurrentIndex(10);
        }
    }

    // Moves the carousel forward by one certificate.
    function nextCertificate() {
        setCurrentIndex((prevIndex) => {
            return prevIndex + 1;
        });
    }

    // Moves the carousel backward by one certificate.
    function previousCertificate() {
        setCurrentIndex((prevIndex) => {
            return prevIndex - 1;
        });
    }

    return (
        <section id="certifications" className="certifications">
            <p>04 / CONTINUOUS LEARNING</p>

            <div className="certifications-title">
                <h2>Knowledge is a <span>work in progress</span></h2>

                <p className="certifications-intro">
                    A collection of certifications and specialized coursework reflecting
                    my commitment to continuous learning and growth.
                </p>
            </div>

            <div className="carousel-container">

                <img
                    src={lilyPlain}
                    className="lily lily-left"
                    alt=""
                    aria-hidden="true"
                />

                <img
                    src={lilyPlain}
                    className="lily lily-right"
                    alt=""
                    aria-hidden="true"
                />

                {/* The carousel track moves horizontally based on currentIndex. */}
                <div
                    className="carousel-track"
                    style={{
                        // Move left according to the current card position.
                        // 15% centers the active card.
                        // 70% represents the card width.
                        // 24px accounts for the gap between cards.
                        transform: `translateX(calc(15% - ${currentIndex * 70}% - ${currentIndex * 24}px))`,

                        // Only animate when transitionEnabled is true.
                        // Turning it off allows us to reset without a visible jump.
                        transition: transitionEnabled
                            ? "transform 0.5s ease-in-out"
                            : "none"
                    }}
                    // Detects when the sliding animation has finished.
                    onTransitionEnd={handleTransitionEnd}
                >

                    {/* Loop through the certificates and create a card for each one. */}
                    {carouselCertifications.map((cert, index) => {
                        return (
                            <div className={`certificate-card ${index === currentIndex ? "active" : ""}`} key={`${cert.number}-${index}`} >
                                <p className="certificate-label">
                                    {cert.issuer} · {cert.platform}
                                </p>

                                <h3>{cert.title}</h3>
                                <p>{cert.issuer}</p>
                                <p>{cert.completed}</p>
                                <p>{cert.description}</p>

                                <a
                                    href={cert.credentialUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View Credential →
                                </a>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="carousel-controls">
                <button
                    className="carousel-prev"
                    type="button"
                    onClick={previousCertificate}
                >
                    ←
                </button>

                <button
                    className="carousel-next"
                    type="button"
                    onClick={nextCertificate}
                >
                    →
                </button>
            </div>

        </section>
    );
}

export default Certifications;
