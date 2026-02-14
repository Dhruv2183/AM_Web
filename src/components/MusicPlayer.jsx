import { useState, useRef, useEffect } from 'react';
import './MusicPlayer.css';

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [showTooltip, setShowTooltip] = useState(true);
    const audioRef = useRef(null);

    useEffect(() => {
        // Hide tooltip after 5 seconds
        const timer = setTimeout(() => setShowTooltip(false), 5000);
        return () => clearTimeout(timer);
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) {
            // Create audio element with a romantic instrumental placeholder
            audioRef.current = new Audio();
            audioRef.current.loop = true;
            audioRef.current.volume = 0.3;
            // Using a silent audio as placeholder - replace with actual music file
            audioRef.current.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
        }

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(() => { });
        }
        setIsPlaying(!isPlaying);
        setShowTooltip(false);
    };

    return (
        <div className="music-player">
            {showTooltip && (
                <div className="music-tooltip">
                    🎵 Play our song
                </div>
            )}
            <button
                className={`music-btn ${isPlaying ? 'playing' : ''}`}
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
            >
                <div className="music-rings">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <span className="music-icon">{isPlaying ? '♫' : '♪'}</span>
            </button>
        </div>
    );
}
