import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import ThemeToggle from './ThemeToggle';
import InstallAppButton from './InstallAppButton';
import './Header.css';

export default function Header({ theme, toggleTheme, installState, onShowToast }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        {/* Brand */}
        <a href="#home" className="header-brand" aria-label="Sangeet - Home">
          <span className="brand-logo-icon">
            <Code2 size={20} />
          </span>
          <span className="brand-name">Sangeet</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a 
            href="https://github.com/Sangeet-30" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="nav-link nav-link-external"
          >
            <span>GitHub</span>
            <ExternalLink size={14} />
          </a>
        </nav>

        {/* Action Controls */}
        <div className="header-actions">
          <InstallAppButton 
            installState={installState} 
            onShowToast={onShowToast} 
            variant="header" 
          />
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            className="btn-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={closeMenu}>
          <div 
            className="mobile-drawer" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="mobile-drawer-header">
              <span className="brand-name">Sangeet</span>
              <button
                type="button"
                className="btn-close-drawer"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-nav-links">
              <a href="#home" className="mobile-nav-link" onClick={closeMenu}>
                Home
              </a>
              <a href="#about" className="mobile-nav-link" onClick={closeMenu}>
                About
              </a>
              <a href="#projects" className="mobile-nav-link" onClick={closeMenu}>
                Projects
              </a>
              <a 
                href="https://github.com/Sangeet-30" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mobile-nav-link mobile-nav-external"
                onClick={closeMenu}
              >
                <div className="mobile-link-inner">
                  <GithubIcon size={18} />
                  <span>GitHub Profile</span>
                </div>
                <ExternalLink size={15} />
              </a>
              <a 
                href="https://linkedin.com/in/sangeet-a62094255" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mobile-nav-link mobile-nav-external"
                onClick={closeMenu}
              >
                <div className="mobile-link-inner">
                  <LinkedinIcon size={18} />
                  <span>LinkedIn Profile</span>
                </div>
                <ExternalLink size={15} />
              </a>
            </nav>

            <div className="mobile-drawer-footer">
              <InstallAppButton 
                installState={installState} 
                onShowToast={onShowToast} 
                variant="mobile" 
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
