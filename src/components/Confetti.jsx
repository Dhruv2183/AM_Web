import { useEffect, useState } from 'react';
import './Confetti.css';

export default function Confetti() {
    const [particles, setParticles] = useState([]);
    const [show, setShow] = useState(true);

    useEffect(() => {
        const items = [];
        const emojis = ['❤️', '💕', '💖', '✨', '🌹', '💗', '♥️', '🥰', '💝'];
        for (let i = 0; i < 50; i++) {
            items.push({
                id: i,
                emoji: emojis[Math.floor(Math.random() * emojis.length)],
                left: Math.random() * 100,
                delay: Math.random() * 2,
                duration: Math.random() * 2 + 3,
                size: Math.random() * 12 + 14,
            });
        }
        setParticles(items);
        const timer = setTimeout(() => setShow(false), 5000);
        return () => clearTimeout(timer);
    }, []);

    if (!show) return null;

    return (
        <div className="confetti-container">
            {particles.map((p) => (
                <span
                    key={p.id}
                    className="confetti-piece"
                    style={{
                        left: p.left + '%',
                        animationDelay: p.delay + 's',
                        animationDuration: p.duration + 's',
                        fontSize: p.size + 'px',
                    }}
                >
                    {p.emoji}
                </span>
            ))}
        </div>
    );
}
