import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { siteConfig } from '../data/siteConfig';
import InstallAppButton from './InstallAppButton';
import './Footer.css';

export default function Footer({ installState, onShowToast }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Top Footer Content */}
        <div className="footer-main-row">
          <div className="footer-brand-col">
            <div className="footer-brand-title">
              <span className="brand-logo-icon">
                <Code2 size={18} />
              </span>
              <span>{siteConfig.title}</span>
            </div>
            <p className="footer-brand-desc">
              A personal directory of deployed frontend, backend, and full-stack web applications.
            </p>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Navigation</h4>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
            </div>
          </div>

          <div className="footer-app-col">
            <h4 className="footer-heading">Web App</h4>
            <div className="footer-pwa-wrap">
              <InstallAppButton 
                installState={installState} 
                onShowToast={onShowToast} 
                variant="footer" 
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copy">
            © {new Date().getFullYear()} {siteConfig.name}. Built with React, Vite & Modern Web APIs.
          </p>

          <div className="footer-bottom-actions">
            <a 
              href={siteConfig.socialLinks.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <GithubIcon size={18} />
            </a>

            {siteConfig.socialLinks.linkedin && (
              <a 
                href={siteConfig.socialLinks.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-link"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>
            )}

            <button 
              type="button" 
              className="btn-scroll-top" 
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={16} />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
