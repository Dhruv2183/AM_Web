import { useEffect, useState, useRef } from 'react';
import './Timeline.css';

// Import all images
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

const timelineEvents = [
    {
        date: '26 December 2021',
        title: 'The First Meet',
        description: 'Two strangers, one destiny. The universe conspired to bring us together, and in that moment, everything changed. I didn\'t know it yet, but I had just met my forever.',
        quote: '"That day I didn\'t know you would become my forever."',
        theme: 'default',
        icon: '🌟',
        media: { type: 'image', src: img26Dec2021 },
    },
    {
        date: '29 March 2022',
        title: 'The Blue Turban Meet',
        description: 'You walked in, and the world turned a shade of blue — the most beautiful shade I\'d ever seen. That day, you wore the sky.',
        quote: '"Some moments paint themselves in colors you never forget."',
        theme: 'blue',
        icon: '🦋',
        media: { type: 'image', src: img29March2022 },
    },
    {
        date: '9 August 2022',
        title: 'First Cheek Kiss — The Café',
        description: 'Warm coffee, warm hearts. In that cozy corner, time stood still. My heart raced, my cheeks blushed, and the world disappeared. Just us, in our little café paradise.',
        quote: '"A café, a kiss, a moment frozen in time."',
        theme: 'cafe',
        icon: '☕',
        media: { type: 'image', src: img9Aug2022 },
    },
    {
        date: '25 August 2022',
        title: 'Above Fern Meet — Before College',
        description: 'One last beautiful meet before the next chapter began. Above the ferns, above the world — just us, stealing moments before life pulled us into new directions. But nothing could pull us apart.',
        quote: '"Before the world took us apart, we held on a little tighter."',
        theme: 'default',
        icon: '🌿',
        media: { type: 'image', src: img25Aug2022 },
    },
    {
        date: '1 October 2022',
        title: 'Wall Art Propose — From Her',
        description: 'She took the world by surprise — she proposed! Bold, beautiful, and breathtaking. The wall art became a witness to the purest declaration of love.',
        quote: '"She didn\'t wait for the question. She became the answer."',
        theme: 'golden',
        icon: '👑',
        media: { type: 'video', src: vid1Oct2022 },
    },
    {
        date: '5 January 2023',
        title: 'Propose — From You',
        description: 'This time, it was my turn. I bent my heart, not just my knee. Every word I spoke came from the deepest corner of my soul. She said yes, and the universe celebrated with us.',
        quote: '"I asked forever, and forever said yes."',
        theme: 'heartburst',
        icon: '💍',
        media: { type: 'image', src: img5Jan2023 },
    },
    {
        date: '5 July 2023',
        title: 'First Haircut Meet',
        description: 'Even the simplest moments with you become extraordinary. A haircut became a memory, because everything is special when you\'re around.',
        quote: '"With you, even ordinary becomes extraordinary."',
        theme: 'default',
        icon: '✂️',
        media: { type: 'video', src: vid5July2023 },
    },
    {
        date: '11 November 2023',
        title: 'Car Meet',
        description: 'Windows down, music up, your hand in mine. The road didn\'t matter — the destination was always you.',
        quote: '"Every road leads to you."',
        theme: 'default',
        icon: '🚗',
        media: { type: 'image', src: img11Nov2023 },
    },
    {
        date: '16 June 2024',
        title: 'First Ring',
        description: 'A circle of gold, a promise of forever. When I slipped that ring on, I wasn\'t just giving jewelry — I was giving my entire heart wrapped in a promise.',
        quote: '"A ring — small enough to wear, big enough to hold forever."',
        theme: 'golden',
        icon: '💎',
        media: { type: 'image', src: img16June2024 },
    },
    {
        date: '31 July 2024',
        title: 'Ashok Udhiyan',
        description: 'Nature, laughter, and love all around. This day was painted with the colors of joy, and every leaf whispered our story.',
        quote: '"In every garden, I find traces of you."',
        theme: 'default',
        icon: '🌸',
        media: { type: 'image', src: img31July2024 },
    },
    {
        date: '31 October 2024',
        title: 'Diwali Meet',
        description: 'The night was lit up, but nothing shone brighter than your smile. Every diya was a wish, and every wish was you.',
        quote: '"You are the light in every festival of my life."',
        theme: 'diwali',
        icon: '🪔',
        media: { type: 'image', src: img31Oct2024 },
    },

    {
        date: '13 March 2025',
        title: 'Reunite Kiss',
        description: 'After the wait, after the longing — we met, and the world stopped again. That kiss said everything that words couldn\'t. Pure reunion, pure love.',
        quote: '"The wait made the reunion even sweeter."',
        theme: 'heartburst',
        icon: '💕',
        media: { type: 'image', src: img13March2025 },
    },
    {
        date: '14 March 2025',
        title: 'Second Haircut Meet',
        description: 'Our little tradition. A simple reason to meet, but the real reason was always just to see you, to be near you, to breathe you in.',
        quote: '"Any excuse to see you is a good one."',
        theme: 'default',
        icon: '✨',
        media: { type: 'image', src: img14March2025 },
    },
    {
        date: '25 May 2025',
        title: 'Marughar Meet',
        description: 'A sacred place, a sacred love. We stood together, souls intertwined, and made silent promises the universe heard.',
        quote: '"Some promises don\'t need words."',
        theme: 'default',
        icon: '🙏',
        media: { type: 'image', src: img25May2025 },
    },
    {
        date: '5 June 2025',
        title: 'Cheesecake Meet',
        description: 'Sweet moments, sweeter than any dessert. We shared a cheesecake and a thousand laughs. Life\'s simplest pleasures with you become grand celebrations.',
        quote: '"Life is sweet, but sweeter with you."',
        theme: 'cafe',
        icon: '🍰',
        media: { type: 'image', src: img5June2025 },
    },
    {
        date: '7 June 2025',
        title: '3 Hour Special Meet',
        description: 'Three hours. That\'s all we had, but we made them feel like a lifetime. Every second was treasured, every glance was a love letter, every touch was a poem.',
        quote: '"Time is never enough when I\'m with you."',
        theme: 'golden',
        icon: '⏳',
        media: { type: 'video', src: vid7June2025 },
    },
];

function TimelineCard({ event, index }) {
    const cardRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const isLeft = index % 2 === 0;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.15 }
        );
        if (cardRef.current) observer.observe(cardRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={cardRef}
            className={`timeline-card ${event.theme} ${isLeft ? 'left' : 'right'} ${isVisible ? 'visible' : ''}`}
        >
            <div className="timeline-dot">
                <span className="timeline-dot-icon">{event.icon}</span>
            </div>
            <div className="timeline-card-content">
                <div className="timeline-date-badge">
                    <span className="date-icon">✦</span>
                    {event.date}
                </div>
                <h3 className="timeline-card-title">{event.title}</h3>

                {/* Real Media */}
                {event.media && (
                    <div className="timeline-media">
                        {event.media.type === 'image' ? (
                            <img
                                src={event.media.src}
                                alt={event.title}
                                className="timeline-img"
                                loading="lazy"
                            />
                        ) : (
                            <video
                                src={event.media.src}
                                className="timeline-video"
                                controls
                                playsInline
                                preload="metadata"
                            />
                        )}
                    </div>
                )}

                <p className="timeline-card-desc">{event.description}</p>
                {event.quote && <blockquote className="timeline-quote">{event.quote}</blockquote>}

                {/* Special effects per theme */}
                {event.theme === 'heartburst' && isVisible && (
                    <div className="heart-burst">
                        {[...Array(12)].map((_, i) => (
                            <span key={i} className="burst-heart" style={{ '--i': i }}>❤</span>
                        ))}
                    </div>
                )}
                {event.theme === 'diwali' && isVisible && (
                    <div className="diya-container">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="diya-glow" style={{ '--delay': `${i * 0.3}s` }}>🪔</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Timeline() {
    return (
        <div className="timeline-page page-enter">
            <section className="timeline-hero">
                <div className="timeline-hero-ornament">❦</div>
                <h1 className="timeline-hero-title">Our Timeline</h1>
                <p className="timeline-hero-subtitle">Every date, a chapter. Every moment, a treasure.</p>
                <div className="timeline-hero-divider">
                    <span className="divider-line"></span>
                    <span className="divider-heart">♥</span>
                    <span className="divider-line"></span>
                </div>
            </section>

            <section className="timeline-container">
                <div className="timeline-line"></div>
                {timelineEvents.map((event, i) => (
                    <TimelineCard key={i} event={event} index={i} />
                ))}
                <div className="timeline-end">
                    <div className="timeline-end-ornament">❦</div>
                    <div className="timeline-end-heart">♾️</div>
                    <p>To be continued… forever</p>
                </div>
            </section>
        </div>
    );
}
