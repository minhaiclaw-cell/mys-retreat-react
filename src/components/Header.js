import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          <img src="/images/logo.png" alt="MYS Retreat" />
        </a>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <button onClick={() => scrollToSection('booking')} className="nav-link">Book</button>
          <button onClick={() => scrollToSection('accommodations')} className="nav-link">Stay</button>
          <button onClick={() => scrollToSection('groups')} className="nav-link">Groups & Events</button>
          <button onClick={() => scrollToSection('faq')} className="nav-link">FAQ</button>
        </nav>

        <button 
          className="menu-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="menu-bar"></span>
          <span className="menu-bar"></span>
          <span className="menu-bar"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
