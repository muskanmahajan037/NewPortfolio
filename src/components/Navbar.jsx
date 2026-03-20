import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Home } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Certificates', 'Training', 'Contact'];

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <div className="logo" onClick={() => scrollToSection('home')}>
          <Home size={20} className="home-icon-nav" />
           Muskan<span className="logo-accent">.</span>
        </div>
        <nav className={`nav-elements ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul>
            {navLinks.map(link => (
              <li key={link} onClick={() => scrollToSection(link)}>
                {link}
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
         
          <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
