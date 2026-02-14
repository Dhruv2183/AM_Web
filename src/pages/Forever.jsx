import { useState, useEffect, useRef } from 'react';
import './Forever.css';

// Import real images for slideshow
import img26Dec2021 from '../assets/images/26Dec,2021.jpg';
import img29March2022 from '../assets/images/29march,2022.JPG';
import img9Aug2022 from '../assets/images/9aug,2022.jpg';
import img5Jan2023 from '../assets/images/5jan,2023.jpg';
import img11Nov2023 from '../assets/images/11nov,2023.jpg';
import img16June2024 from '../assets/images/16june,2024.jpg';
import img31July2024 from '../assets/images/31july,2024.jpg';
import img31Oct2024 from '../assets/images/31oct,2024.jpg';
import img13March2025 from '../assets/images/13march,2025.JPG';
import img5June2025 from '../assets/images/5june,2025.jpg';

const slides = [
    { src: img26Dec2021, label: 'First Meet — 26 Dec 2021' },
    { src: img29March2022, label: 'Blue Turban — 29 Mar 2022' },
    { src: img9Aug2022, label: 'Café Kiss — 9 Aug 2022' },
    { src: img5Jan2023, label: 'The Proposal — 5 Jan 2023' },
    { src: img11Nov2023, label: 'Car Meet — 11 Nov 2023' },
    { src: img16June2024, label: 'First Ring — 16 Jun 2024' },
    { src: img31July2024, label: 'Ashok Udhiyan — 31 Jul 2024' },
    { src: img31Oct2024, label: 'Diwali — 31 Oct 2024' },
    { src: img13March2025, label: 'Reunite Kiss — 13 Mar 2025' },
    { src: img5June2025, label: 'Cheesecake — 5 Jun 2025' },
];

export default function Forever() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [surpriseOpen, setSurpriseOpen] = useState(false);
    const [sparkles, setSparkles] = useState([]);
    const intervalRef = useRef(null);

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 3500);
        return () => clearInterval(intervalRef.current);
    }, []);

    const openSurprise = () => {
        setSurpriseOpen(true);
        const s = [];
        for (let i = 0; i < 40; i++) {
            s.push({
                id: i,
                left: Math.random() * 100,
                top: Math.random() * 100,
                delay: Math.random() * 1,
                size: Math.random() * 8 + 8,
            });
        }
        setSparkles(s);
    };

    return (
        <div className="forever-page page-enter">
            {/* Background Effects */}
            <div className="forever-bg">
                <div className="forever-stars">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className="star"
                            style={{
                                left: Math.random() * 100 + '%',
                                top: Math.random() * 100 + '%',
                                animationDelay: Math.random() * 3 + 's',
                                animationDuration: (Math.random() * 2 + 2) + 's',
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <section className="forever-content">
                <div className="forever-intro">
                    <div className="forever-ornament">❦</div>
                    <h1 className="forever-title">Forever</h1>
                    <div className="forever-ring">◈</div>
                </div>

                {/* Slideshow with real photos */}
                <div className="forever-slideshow">
                    <div className="slideshow-frame">
                        <div className="slideshow-slide" key={currentSlide}>
                            <img
                                src={slides[currentSlide].src}
                                alt={slides[currentSlide].label}
                                className="slideshow-img"
                            />
                            <div className="slideshow-img-overlay">
                                <span className="slideshow-label">{slides[currentSlide].label}</span>
                            </div>
                        </div>
                    </div>
                    <div className="slideshow-dots">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                className={`slideshow-dot ${i === currentSlide ? 'active' : ''}`}
                                onClick={() => setCurrentSlide(i)}
                            />
                        ))}
                    </div>
                </div>

                {/* Message */}
                <div className="forever-message">
                    <p className="forever-text-1">This is not just a website.</p>
                    <p className="forever-text-2">It's proof that I choose you.</p>
                    <p className="forever-text-3">Every. Single. Day.</p>
                </div>

                {/* Surprise Button */}
                {!surpriseOpen ? (
                    <button className="surprise-btn" onClick={openSurprise}>
                        <span className="surprise-icon">✦</span>
                        <span>Open Surprise</span>
                    </button>
                ) : (
                    <div className="surprise-reveal">
                        {sparkles.map((s) => (
                            <span
                                key={s.id}
                                className="sparkle"
                                style={{
                                    left: s.left + '%',
                                    top: s.top + '%',
                                    animationDelay: s.delay + 's',
                                    fontSize: s.size + 'px',
                                }}
                            >
                                ✧
                            </span>
                        ))}
                        <div className="surprise-card">
                            <div className="surprise-ornament">❦</div>
                            <h2 className="surprise-heading">My Promise To You</h2>
                            <p className="surprise-text">
                                I promise to love you through every season of life.<br />
                                I promise to hold your hand through every storm.<br />
                                I promise to make you laugh every single day.<br />
                                I promise to choose you — always and forever.<br /><br />
                                You are my today, my tomorrow, and my forever.<br />
                                This website is just the beginning of everything<br />
                                I want to give you. ♥
                            </p>
                            <div className="surprise-date">
                                <span>Our next chapter begins:</span>
                                <strong>Forever ♾️</strong>
                            </div>
                            <div className="surprise-signature">
                                With all my love,<br />
                                <span className="signature-name">Dhruv</span> ♥
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="forever-footer">
                <p>Made with ♥ for the love of my life</p>
                <p className="footer-since">Since 26 December 2021 ✦</p>
            </footer>
        </div>
    );
}
