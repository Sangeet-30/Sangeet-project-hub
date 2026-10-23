import React from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Code, 
  ExternalLink, 
  CheckCircle2, 
  Database, 
  Server, 
  Cpu, 
  Wrench 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { siteConfig } from '../data/siteConfig';
import './About.css';

export default function About() {
  const { about, socialLinks } = siteConfig;

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Code size={16} />
            <span>Background & Journey</span>
          </div>
          <h2 className="section-title">{about.title}</h2>
          <p className="section-subtitle">
            {about.introduction}
          </p>
        </div>

        <div className="about-grid">
          {/* Journey Timeline / Cards */}
          <div className="about-journey-col">
            <h3 className="about-block-title">Background & Transition</h3>
            <div className="journey-cards">
              {about.journey.map((item, index) => {
                const icons = [GraduationCap, Briefcase, Code];
                const IconComponent = icons[index % icons.length];

                return (
                  <div key={item.title} className="journey-card">
                    <div className="journey-icon-wrap">
                      <IconComponent size={20} />
                    </div>
                    <div className="journey-card-content">
                      <h4 className="journey-card-title">{item.title}</h4>
                      <p className="journey-card-desc">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="about-profile-action">
              <a 
                href={socialLinks.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary"
              >
                <GithubIcon size={18} />
                <span>Follow on GitHub (@Sangeet-30)</span>
                <ExternalLink size={14} />
              </a>

              {socialLinks.linkedin && (
                <a 
                  href={socialLinks.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary"
                >
                  <LinkedinIcon size={18} />
                  <span>Connect on LinkedIn</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Technical Skills Directory */}
          <div className="about-skills-col">
            <h3 className="about-block-title">Technologies Learning & Using</h3>
            <div className="skills-category-group">
              
              {/* Frontend */}
              <div className="skill-category-box">
                <div className="skill-cat-header">
                  <Cpu size={18} className="skill-cat-icon icon-frontend" />
                  <h4>Frontend</h4>
                </div>
                <div className="skill-tags-list">
                  {about.skills.frontend.map((skill) => (
                    <span key={skill} className="skill-tag">
                      <CheckCircle2 size={12} className="tag-check" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div className="skill-category-box">
                <div className="skill-cat-header">
                  <Server size={18} className="skill-cat-icon icon-backend" />
                  <h4>Backend</h4>
                </div>
                <div className="skill-tags-list">
                  {about.skills.backend.map((skill) => (
                    <span key={skill} className="skill-tag">
                      <CheckCircle2 size={12} className="tag-check" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Databases */}
              <div className="skill-category-box">
                <div className="skill-cat-header">
                  <Database size={18} className="skill-cat-icon icon-db" />
                  <h4>Databases</h4>
                </div>
                <div className="skill-tags-list">
                  {about.skills.databases.map((skill) => (
                    <span key={skill} className="skill-tag">
                      <CheckCircle2 size={12} className="tag-check" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tools & Workflow */}
              <div className="skill-category-box">
                <div className="skill-cat-header">
                  <Wrench size={18} className="skill-cat-icon icon-tools" />
                  <h4>Tools & Workflow</h4>
                </div>
                <div className="skill-tags-list">
                  {about.skills.tools.map((skill) => (
                    <span key={skill} className="skill-tag">
                      <CheckCircle2 size={12} className="tag-check" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
