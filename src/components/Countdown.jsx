import { useState, useEffect } from 'react';
import './Countdown.css';

export default function Countdown() {
    const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const startDate = new Date('2021-12-26T00:00:00');

        const update = () => {
            const now = new Date();
            const diff = now - startDate;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            setTime({ days, hours, minutes, seconds });
        };

        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="countdown-section">
            <div className="countdown-inner">
                <h2 className="countdown-title">We've been writing our story for</h2>
                <div className="countdown-grid">
                    <div className="countdown-item">
                        <span className="countdown-number">{time.days.toLocaleString()}</span>
                        <span className="countdown-label">Days</span>
                    </div>
                    <div className="countdown-divider">:</div>
                    <div className="countdown-item">
                        <span className="countdown-number">{String(time.hours).padStart(2, '0')}</span>
                        <span className="countdown-label">Hours</span>
                    </div>
                    <div className="countdown-divider">:</div>
                    <div className="countdown-item">
                        <span className="countdown-number">{String(time.minutes).padStart(2, '0')}</span>
                        <span className="countdown-label">Minutes</span>
                    </div>
                    <div className="countdown-divider">:</div>
                    <div className="countdown-item">
                        <span className="countdown-number">{String(time.seconds).padStart(2, '0')}</span>
                        <span className="countdown-label">Seconds</span>
                    </div>
                </div>
                <p className="countdown-subtitle">…and every second has been worth it ♥</p>
            </div>
        </section>
    );
}
