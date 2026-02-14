import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Gallery.css';

// Import all images & videos
import img26Dec2021 from '../assets/images/26Dec,2021.jpg';
import img29March2022 from '../assets/images/29march,2022.JPG';
import img9Aug2022 from '../assets/images/9aug,2022.jpg';
import img25Aug2022 from '../assets/images/25aug,2022.jpg';
import vid1Oct2022 from '../assets/images/1oct,2022.MOV';
import img5Jan2023 from '../assets/images/5jan,2023.jpg';
import vid5July2023 from '../assets/images/5july,2023.MOV';
import img11Nov2023 from '../assets/images/11nov,2023.jpg';
import img16June2024 from '../assets/images/16june,2024.jpg';
import img31July2024 from '../assets/images/31july,2024.jpg';
import img31Oct2024 from '../assets/images/31oct,2024.jpg';
import img13March2025 from '../assets/images/13march,2025.JPG';
import img14March2025 from '../assets/images/14march,2025.JPG';
import img25May2025 from '../assets/images/25may,2025.jpg';
import img5June2025 from '../assets/images/5june,2025.jpg';
import vid7June2025 from '../assets/images/7june,2025.mp4';

const years = ['2021', '2022', '2023', '2024', '2025'];

const galleryItems = {
    '2021': [
        { src: img26Dec2021, caption: 'Where it all began', type: 'image' },
    ],
    '2022': [
        { src: img29March2022, caption: 'Blue turban day', type: 'image' },
        { src: img9Aug2022, caption: 'Our café moment', type: 'image' },
        { src: img25Aug2022, caption: 'Above Fern — before college', type: 'image' },
        { src: vid1Oct2022, caption: 'Wall Art Propose', type: 'video' },
    ],
    '2023': [
        { src: img5Jan2023, caption: 'The proposal', type: 'image' },
        { src: vid5July2023, caption: 'First haircut meet', type: 'video' },
        { src: img11Nov2023, caption: 'Road of love', type: 'image' },
    ],
    '2024': [
        { src: img16June2024, caption: 'The ring', type: 'image' },
        { src: img31July2024, caption: 'Ashok Udhiyan', type: 'image' },
        { src: img31Oct2024, caption: 'Diwali glow', type: 'image' },
    ],
    '2025': [
        { src: img13March2025, caption: 'Reunited at last', type: 'image' },
        { src: img14March2025, caption: 'Our tradition', type: 'image' },
        { src: img25May2025, caption: 'Blessed together', type: 'image' },
        { src: img5June2025, caption: 'Sweet moments', type: 'image' },
        { src: vid7June2025, caption: '3 hours of magic', type: 'video' },
    ],
};

export default function Gallery() {
    const [activeYear, setActiveYear] = useState('all');
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxItem, setLightboxItem] = useState(null);
    const [headerRef, headerVisible] = useScrollReveal(0.1);

    const getItems = () => {
        if (activeYear === 'all') {
            return Object.entries(galleryItems).flatMap(([year, items]) =>
                items.map((item) => ({ ...item, year }))
            );
        }
        return (galleryItems[activeYear] || []).map((item) => ({ ...item, year: activeYear }));
    };

    const openLightbox = (item) => {
        setLightboxItem(item);
        setLightboxOpen(true);
    };

    return (
        <div className="gallery-page page-enter">
            <section className="gallery-hero" ref={headerRef}>
                <div className={`gallery-hero-inner ${headerVisible ? 'visible' : ''}`}>
                    <div className="gallery-ornament">❦</div>
                    <h1 className="gallery-hero-title">Our Gallery</h1>
                    <p className="gallery-hero-subtitle">Every picture holds a thousand unspoken words of love</p>
                    <div className="gallery-divider">
                        <span className="gdiv-line"></span>
                        <span className="gdiv-icon">◆</span>
                        <span className="gdiv-line"></span>
                    </div>
                </div>
            </section>

            <section className="gallery-content">
                <div className="gallery-year-tabs">
                    <button
                        className={`year-tab ${activeYear === 'all' ? 'active' : ''}`}
                        onClick={() => setActiveYear('all')}
                    >
                        <span className="tab-icon">✦</span> All
                    </button>
                    {years.map((year) => (
                        <button
                            key={year}
                            className={`year-tab ${activeYear === year ? 'active' : ''}`}
                            onClick={() => setActiveYear(year)}
                        >
                            {year}
                        </button>
                    ))}
                </div>

                <div className="gallery-grid">
                    {getItems().map((item, i) => (
                        <div
                            key={`${item.year}-${i}`}
                            className="polaroid"
                            style={{ animationDelay: `${(i % 12) * 0.08}s` }}
                            onClick={() => openLightbox(item)}
                        >
                            <div className="polaroid-inner">
                                <div className="polaroid-image">
                                    {item.type === 'image' ? (
                                        <img src={item.src} alt={item.caption} loading="lazy" />
                                    ) : (
                                        <video src={item.src} preload="metadata" muted playsInline />
                                    )}
                                    <div className="polaroid-overlay">
                                        <span className="overlay-icon">{item.type === 'video' ? '▶' : '⊕'}</span>
                                    </div>
                                    {item.type === 'video' && (
                                        <div className="video-badge">▶ Video</div>
                                    )}
                                </div>
                                <div className="polaroid-caption">
                                    <p>{item.caption}</p>
                                    <span className="polaroid-year">{item.year}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Lightbox */}
            {lightboxOpen && lightboxItem && (
                <div className="lightbox" onClick={() => setLightboxOpen(false)}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>✕</button>
                        <div className="lightbox-media">
                            {lightboxItem.type === 'image' ? (
                                <img src={lightboxItem.src} alt={lightboxItem.caption} />
                            ) : (
                                <video src={lightboxItem.src} controls playsInline autoPlay />
                            )}
                        </div>
                        <div className="lightbox-info">
                            <p className="lightbox-caption">{lightboxItem.caption}</p>
                            <span className="lightbox-year">{lightboxItem.year}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
