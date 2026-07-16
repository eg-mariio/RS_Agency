import React, { useState, useEffect } from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './header.css';

function Header({ currentView, setCurrentView }) {
    const [isOpen, setIsOpen] = useState(false);
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'dark';
    });

    useEffect(() => {
        // Watch for theme changes via MutationObserver on <html> data-theme attr
        const observer = new MutationObserver(() => {
            const t = document.documentElement.getAttribute('data-theme') || 'dark';
            setTheme(t);
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        // Also set on mount
        const t = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(t);
        return () => observer.disconnect();
    }, []);

    const handleNavClick = (view) => (e) => {
        e.preventDefault();
        setCurrentView(view);
        setIsOpen(false);
    };

    const logoSrc = theme === 'light' ? 'images/logo-light.png' : 'images/logo-w.png';

    return ( 
        <header>
            <div className="container">
                <div className="header-content">
                    <div className="logo" style={{ cursor: 'pointer' }} onClick={handleNavClick('home')}>
                        <img src={logoSrc} alt="Logo" />
                    </div>
                    <ul className={isOpen ? "nav-active" : ""}>
                        <li><button className={currentView === 'home' ? 'active' : ''} onClick={handleNavClick('home')}>الرئيسية</button></li>
                        <li><button className={currentView === 'who_us' ? 'active' : ''} onClick={handleNavClick('who_us')}>من نحن</button></li>
                        <li><button className={currentView === 'print' ? 'active' : ''} onClick={handleNavClick('print')}>الطباعة</button></li>
                        <li><button className={currentView === 'social' ? 'active' : ''} onClick={handleNavClick('social')}>التسويق الالكتروني</button></li>
                        <li><button className={currentView === 'contact' ? 'active' : ''} onClick={handleNavClick('contact')}>التواصل</button></li>
                    </ul>
                    <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                        <i className={isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
                    </div>
                    <ThemeToggle />
                    <button className="header-btn" onClick={handleNavClick('contact')}>طلب عرض سعر</button>
                </div>
            </div>
        </header>
     );
}

export default Header;