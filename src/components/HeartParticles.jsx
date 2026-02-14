import { useEffect, useRef } from 'react';
import './HeartParticles.css';

export default function HeartParticles({ count = 25 }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const hearts = [];
        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.innerHTML = ['❤', '💕', '💗', '✨', '♥'][Math.floor(Math.random() * 5)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
            heart.style.animationDelay = Math.random() * 8 + 's';
            heart.style.fontSize = (Math.random() * 14 + 10) + 'px';
            heart.style.opacity = Math.random() * 0.5 + 0.2;
            container.appendChild(heart);
            hearts.push(heart);
        }

        return () => hearts.forEach(h => h.remove());
    }, [count]);

    return <div ref={containerRef} className="heart-particles-container" />;
}
