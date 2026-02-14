import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    const navLinks = [
        { path: '/', label: 'Home', icon: '🏡' },
        { path: '/timeline', label: 'Our Story', icon: '🕊' },
        { path: '/gallery', label: 'Gallery', icon: '📸' },
        { path: '/letter', label: 'Letter', icon: '💌' },
        { path: '/forever', label: 'Forever', icon: '∞' },
    ];

    const isDarkPage = location.pathname === '/forever';

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''} ${isDarkPage ? 'dark-page' : ''}`}>
            <Link to="/" className="nav-logo">
                <span className="logo-heart">❤️</span>
                <span className="logo-text">Our Forever</span>
            </Link>

            <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                <span></span>
                <span></span>
                <span></span>
            </button>

            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
                {navLinks.map((link) => (
                    <li key={link.path}>
                        <Link
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{link.icon}</span>
                            <span className="nav-label">{link.label}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
