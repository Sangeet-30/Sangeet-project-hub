import React, { useState, useEffect, useRef } from 'react';
import { 
  ExternalLink, 
  Copy, 
  Check, 
  Sparkles,
  Layers,
  Server,
  Layout
} from 'lucide-react';
import { GithubIcon } from './Icons';
import AirbnbVersionSelector from './AirbnbVersionSelector';
import './ProjectCard.css';

export default function ProjectCard({ project, onShowToast }) {
  // If versioned (like Airbnb Backend), maintain selected version state
  const [selectedVersionId, setSelectedVersionId] = useState(() => {
    return project.isVersioned ? project.defaultVersion || 'V5' : null;
  });

  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const copyTimeoutRef = useRef(null);

  // Clear pending copy feedback timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  // Reset image error state when selected version changes
  useEffect(() => {
    setImgError(false);
  }, [selectedVersionId]);

  // Derive active version details if versioned
  const activeVersion = project.isVersioned
    ? project.versions.find((v) => v.id === selectedVersionId) || project.versions[0]
    : null;

  // Active properties based on versioning
  const title = project.name;
  const description = activeVersion ? activeVersion.description : project.description;
  const technologies = activeVersion ? activeVersion.technologies : project.technologies;
  const liveUrl = activeVersion ? activeVersion.liveUrl : project.liveUrl;
  const githubUrl = activeVersion ? activeVersion.githubUrl : project.githubUrl;
  const thumbnail = (activeVersion && activeVersion.thumbnail) || project.thumbnail;
  const thumbnailAlt = (activeVersion && activeVersion.thumbnailAlt) || project.thumbnailAlt;
  const versionBadge = activeVersion ? activeVersion.badge : null;
  const versionNote = activeVersion ? activeVersion.note : null;

  // Copy Live URL handler
  const handleCopyUrl = async () => {
    if (!liveUrl) {
      onShowToast?.('No live URL configured for this item yet.', 'info');
      return;
    }

    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      onShowToast?.(`Copied ${title} Live URL to clipboard!`, 'success');
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Clipboard write failed:', err);
      onShowToast?.('Could not copy to clipboard.', 'info');
    }
  };

  const getCategoryIcon = () => {
    switch (project.category) {
      case 'Full Stack':
        return <Layers size={13} />;
      case 'Backend':
        return <Server size={13} />;
      case 'Frontend':
      default:
        return <Layout size={13} />;
    }
  };

  const categoryClass = project.category.toLowerCase().replace(/\s+/g, '-');

  return (
    <article className={`project-card ${project.featured ? 'is-featured' : ''}`}>
      {/* Card Header / Thumbnail */}
      <div className="card-media-wrap">
        {!imgError && thumbnail ? (
          <img
            key={thumbnail}
            src={thumbnail}
            alt={thumbnailAlt || `${project.name} application interface screenshot`}
            className="card-thumbnail"
            style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div 
            className="card-thumbnail-fallback" 
            style={{ background: project.gradient || 'var(--bg-tertiary)' }}
          >
            <div className="fallback-inner">
              <span className="fallback-title">{project.name}</span>
              <span className="fallback-badge">{project.category}</span>
            </div>
          </div>
        )}

        {/* Non-overlapping Badges Overlay Header */}
        <div className="card-badges-overlay">
          <div className={`card-category-pill pill-${categoryClass}`}>
            {getCategoryIcon()}
            <span>{project.category}</span>
          </div>

          {project.featured && (
            <div className="card-featured-badge">
              <Sparkles size={12} />
              <span>Featured</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body">
        <div className="card-title-row">
          <h3 className="card-title">{title}</h3>
          {versionBadge && (
            <span className="card-version-indicator" title={versionBadge}>
              {selectedVersionId}
            </span>
          )}
        </div>

        {/* Inline Version Switcher for Airbnb with unobtrusive status */}
        {project.isVersioned && (
          <AirbnbVersionSelector
            versions={project.versions}
            activeVersionId={selectedVersionId}
            onSelectVersion={setSelectedVersionId}
            activeVersionNote={versionNote}
          />
        )}

        {/* Description */}
        <p className="card-description">{description}</p>

        {/* Tech Tags */}
        <div className="card-tags-wrap" aria-label="Technologies used">
          {technologies && technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="card-footer">
        <div className="card-primary-actions">
          {/* Live Demo Button */}
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm action-btn-live"
              title={`Open live demo for ${title}`}
            >
              <span>Live Demo</span>
              <ExternalLink size={14} />
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm btn-disabled action-btn-live"
              disabled
              title="Live demo link not yet published"
            >
              <span>Demo Pending</span>
            </button>
          )}

          {/* GitHub Button */}
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm action-btn-github"
              title={`View source code on GitHub`}
            >
              <GithubIcon size={14} />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm btn-disabled action-btn-github"
              disabled
              title="Repository link not yet available"
            >
              <GithubIcon size={14} />
              <span>Repo Pending</span>
            </button>
          )}
        </div>

        {/* Copy Live URL Icon Button */}
        {liveUrl && (
          <button
            type="button"
            className="btn-icon-copy"
            onClick={handleCopyUrl}
            title={copied ? "Copied!" : "Copy live demo link to clipboard"}
            aria-label="Copy live link"
          >
            {copied ? <Check size={16} className="copy-success" /> : <Copy size={16} />}
          </button>
        )}
      </div>
    </article>
  );
}
