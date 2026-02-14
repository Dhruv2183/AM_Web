import { useState, useEffect, useRef } from 'react';
import './Letter.css';

const letterText = `My Dearest,

From the moment I first saw you on 26th December 2021, something shifted in my universe. I didn't know it then, but that was the day my life truly began.

You walked into my world like a quiet storm — beautiful, powerful, and impossible to ignore. Every day since then has been a new chapter in the most beautiful story ever written.

I remember the way your eyes sparkled the first time we really talked. I remember the nervous butterflies I felt every time my phone lit up with your name. I remember thinking, "How did I get so lucky?"

You've been my strength when I was weak, my light when everything felt dark, my laughter when the world was too serious. You believed in me when I had forgotten how to believe in myself.

Your smile — that smile — it's the reason I wake up every morning wanting to be better. Not just for me, but for you, for us, for everything we're building together.

I know our journey hasn't always been easy. There were days of distance, days of doubts, days when the world tried to pull us apart. But look at us — still here, still together, still choosing each other every single day.

Every kiss, every hug, every whispered "I love you" has been tattooed on my heart. You are not just my girlfriend — you are my home, my peace, my greatest adventure.

I promise you this:

I will love you on the good days and the bad.
I will choose you, even when choosing is hard.
I will protect your heart like it's the most precious thing in the world — because it is.
I will make you laugh until your stomach hurts.
I will hold your hand through every storm.
I will build a future so beautiful, it will make every struggle worth it.

You are my person. My always. My forever.

This website, these words, these memories — they're all proof of one simple truth:

I love you. Deeply. Madly. Endlessly.

Will you continue this forever with me?

Forever yours,
Dhruv ❤️`;

export default function Letter() {
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const [showFull, setShowFull] = useState(false);
    const [petals, setPetals] = useState([]);
    const containerRef = useRef(null);

    useEffect(() => {
        // Create rose petals
        const petalItems = [];
        for (let i = 0; i < 20; i++) {
            petalItems.push({
                id: i,
                left: Math.random() * 100,
                delay: Math.random() * 10,
                duration: Math.random() * 5 + 8,
                size: Math.random() * 10 + 12,
                rotation: Math.random() * 360,
            });
        }
        setPetals(petalItems);
    }, []);

    useEffect(() => {
        if (showFull) {
            setDisplayedText(letterText);
            setIsTyping(false);
            return;
        }

        let index = 0;
        const speed = 25; // ms per character

        const type = () => {
            if (index < letterText.length) {
                setDisplayedText(letterText.slice(0, index + 1));
                index++;
                setTimeout(type, speed);
            } else {
                setIsTyping(false);
            }
        };

        const timer = setTimeout(type, 1000);
        return () => clearTimeout(timer);
    }, [showFull]);

    return (
        <div className="letter-page page-enter">
            {/* Rose Petals */}
            <div className="petals-container">
                {petals.map((petal) => (
                    <div
                        key={petal.id}
                        className="rose-petal"
                        style={{
                            left: petal.left + '%',
                            animationDelay: petal.delay + 's',
                            animationDuration: petal.duration + 's',
                            fontSize: petal.size + 'px',
                            '--rotation': petal.rotation + 'deg',
                        }}
                    >
                        🌸
                    </div>
                ))}
            </div>

            <section className="letter-hero">
                <h1 className="letter-title">To My Forever</h1>
                <div className="letter-envelope">💌</div>
            </section>

            <section className="letter-body" ref={containerRef}>
                <div className="letter-paper">
                    <div className="letter-paper-header">
                        <div className="letter-date">14 February 2026</div>
                        <div className="letter-heart-deco">❤️</div>
                    </div>
                    <div className="letter-content">
                        <pre className="letter-text">{displayedText}<span className={`cursor ${isTyping ? 'typing' : ''}`}>|</span></pre>
                    </div>
                    {isTyping && (
                        <button className="skip-btn" onClick={() => setShowFull(true)}>
                            Skip to full letter →
                        </button>
                    )}
                </div>
            </section>

            <section className="letter-footer">
                <div className="letter-final-message">
                    <p className="letter-question">Will you continue this forever with me?</p>
                    <div className="letter-hearts">
                        {'❤️💕💗💖💝'.split('').filter(c => c !== '️').map((h, i) => (
                            <span key={i} className="floating-heart" style={{ animationDelay: `${i * 0.3}s` }}>{h === '❤' ? '❤️' : h}</span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
