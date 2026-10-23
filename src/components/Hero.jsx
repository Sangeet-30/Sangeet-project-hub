import React from 'react';
import { ArrowDown, Globe, Layout, Server, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { siteConfig } from '../data/siteConfig';
import { getProjectStats } from '../data/projects';
import './Hero.css';

export default function Hero() {
  const stats = getProjectStats();
  const { hero } = siteConfig;

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Intro Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            <span>Web Development Projects & Hub</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="hero-title-accent">{siteConfig.name}</span>.
          </h1>

          <p className="hero-tagline">
            {hero.tagline}
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <a href={hero.primaryAction.href} className="btn btn-primary">
              <span>{hero.primaryAction.label}</span>
              <ArrowDown size={16} />
            </a>

            <a 
              href={hero.secondaryAction.href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              <GithubIcon size={16} />
              <span>{hero.secondaryAction.label}</span>
            </a>
          </div>

          {/* Core Tech Stack Labels */}
          <div className="hero-tech-wrap">
            <span className="hero-tech-label">Core Focus:</span>
            <div className="hero-tech-pills">
              {hero.highlightTechnologies.map((tech) => (
                <span key={tech} className="hero-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Project Statistics Bar */}
        <div className="hero-stats-card">
          <div className="stat-item">
            <div className="stat-icon-wrap stat-icon-deployed">
              <Globe size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-number">{stats.deployed}</span>
              <span className="stat-label">Deployed Projects</span>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            <div className="stat-icon-wrap stat-icon-frontend">
              <Layout size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-number">{stats.frontend}</span>
              <span className="stat-label">Frontend</span>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            <div className="stat-icon-wrap stat-icon-backend">
              <Server size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-number">{stats.backend}</span>
              <span className="stat-label">Backend (Airbnb V1–V5)</span>
            </div>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            <div className="stat-icon-wrap stat-icon-fullstack">
              <Layers size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-number">{stats.fullstack}</span>
              <span className="stat-label">Full Stack</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
