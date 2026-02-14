import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeartParticles from '../components/HeartParticles';
import Countdown from '../components/Countdown';
import Confetti from '../components/Confetti';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Home.css';

// Import real photos for teaser
import img26Dec2021 from '../assets/images/26Dec,2021.jpg';
import img29March2022 from '../assets/images/29march,2022.JPG';
import img9Aug2022 from '../assets/images/9aug,2022.jpg';
import img5Jan2023 from '../assets/images/5jan,2023.jpg';
import img16June2024 from '../assets/images/16june,2024.jpg';
import img13March2025 from '../assets/images/13march,2025.JPG';

const teaserPhotos = [
    { src: img26Dec2021, caption: 'First Meet' },
    { src: img29March2022, caption: 'Blue Turban' },
    { src: img9Aug2022, caption: 'Café Kiss' },
    { src: img5Jan2023, caption: 'The Proposal' },
    { src: img16June2024, caption: 'First Ring' },
    { src: img13March2025, caption: 'Reunited' },
];

const whyILoveYou = [
    { icon: '🌸', title: 'Her Smile', desc: 'The way your smile lights up every room — and my entire world.' },
    { icon: '🤍', title: 'Her Loyalty', desc: 'Through every storm, you stood beside me. You are my constant.' },
    { icon: '✨', title: 'Her Madness', desc: 'Your crazy energy, your random laughs — they make my days alive.' },
    { icon: '🕊', title: 'Her Support', desc: 'You believed in me when I forgot to believe in myself.' },
    { icon: '🌙', title: 'Her Eyes', desc: 'I looked into your eyes and found my home.' },
];

export default function Home() {
    const [heroVisible, setHeroVisible] = useState(false);
    const [showConfetti, setShowConfetti] = useState(true);
    const [whyRef, whyVisible] = useScrollReveal(0.1);
    const [teaserRef, teaserVisible] = useScrollReveal(0.1);

    useEffect(() => {
        setTimeout(() => setHeroVisible(true), 300);
        setTimeout(() => setShowConfetti(false), 6000);
    }, []);

    return (
        <div className="home-page page-enter">
            {showConfetti && <Confetti />}

            {/* ===== HERO SECTION ===== */}
            <section className="hero-section">
                <div className="hero-bg">
                    <div className="hero-image-bg" style={{ backgroundImage: `url(${img26Dec2021})` }}></div>
                    <div className="hero-gradient-overlay"></div>
                    <div className="hero-pattern"></div>
                </div>
                <HeartParticles count={30} />
                <div className={`hero-content ${heroVisible ? 'visible' : ''}`}>
                    <div className="hero-date-badge">
                        <span className="badge-ornament">✦</span>
                        <span>Since</span>
                        <span className="hero-date">26 December 2021</span>
                        <span className="badge-ornament">✦</span>
                    </div>
                    <h1 className="hero-title">
                        <span className="hero-line-1">From that first moment</span>
                        <span className="hero-line-2">to <em>Forever</em> ♾️</span>
                    </h1>
                    <p className="hero-subtitle">
                        A love story written in moments, sealed in memories
                    </p>
                    <Link to="/timeline" className="hero-cta">
                        <span className="cta-icon">❦</span>
                        <span>Our Story Begins</span>
                        <span className="cta-arrow">→</span>
                    </Link>
                </div>
                <div className="hero-scroll-indicator">
                    <div className="scroll-heart">♥</div>
                    <span>Scroll down</span>
                </div>
            </section>

            {/* ===== COUNTDOWN SECTION ===== */}
            <Countdown />

            {/* ===== WHY I LOVE YOU ===== */}
            <section className="why-section" ref={whyRef}>
                <div className={`why-inner ${whyVisible ? 'visible' : ''}`}>
                    <div className="section-ornament">❦</div>
                    <h2 className="section-title">Why I Love You</h2>
                    <p className="section-subtitle">Every reason leads back to you</p>
                    <div className="why-grid">
                        {whyILoveYou.map((item, i) => (
                            <div
                                key={i}
                                className="why-card"
                                style={{ animationDelay: `${i * 0.15}s` }}
                            >
                                <div className="why-icon">{item.icon}</div>
                                <h3 className="why-card-title">{item.title}</h3>
                                <p className="why-card-desc">{item.desc}</p>
                                <div className="why-card-glow"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PHOTO TEASER ===== */}
            <section className="teaser-section" ref={teaserRef}>
                <div className={`teaser-inner ${teaserVisible ? 'visible' : ''}`}>
                    <div className="section-ornament">❦</div>
                    <h2 className="section-title">Our Moments</h2>
                    <p className="section-subtitle">Every picture tells a piece of our story</p>
                    <div className="teaser-collage">
                        {teaserPhotos.map((photo, i) => (
                            <div key={i} className={`teaser-photo photo-${i + 1}`}>
                                <div className="teaser-photo-inner">
                                    <img src={photo.src} alt={photo.caption} loading="lazy" />
                                    <div className="teaser-photo-overlay">
                                        <span className="teaser-photo-caption">{photo.caption}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Link to="/gallery" className="teaser-btn">
                        <span className="btn-icon">◈</span>
                        <span>Relive Our Moments</span>
                        <span className="btn-sparkle">✦</span>
                    </Link>
                </div>
            </section>

            {/* ===== QUOTE SECTION ===== */}
            <section className="quote-section">
                <div className="quote-content">
                    <span className="quote-ornament">❦</span>
                    <span className="quote-mark">"</span>
                    <p className="quote-text">
                        I fell in love the way you fall asleep: slowly, then all at once.
                    </p>
                    <span className="quote-attribution">— Our Story</span>
                </div>
            </section>
        </div>
    );
}
