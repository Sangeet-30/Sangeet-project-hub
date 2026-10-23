import React, { useRef } from 'react';
import './AirbnbVersionSelector.css';

export default function AirbnbVersionSelector({ versions, activeVersionId, onSelectVersion, activeVersionNote }) {
  const buttonRefs = useRef([]);

  if (!versions || versions.length === 0) return null;

  const handleKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = (index + 1) % versions.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = (index - 1 + versions.length) % versions.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = versions.length - 1;
    }

    if (nextIndex !== null) {
      onSelectVersion(versions[nextIndex].id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="version-selector-container">
      <div className="version-selector-header">
        <div className="version-title-group">
          <span className="version-selector-label">Architecture</span>
          <span className="version-active-badge">{activeVersionId}</span>
        </div>
        {activeVersionNote && (
          <span className="version-status-pill" title={activeVersionNote}>
            Sleep Mode (Cold Start)
          </span>
        )}
      </div>

      <div className="version-buttons-row" role="radiogroup" aria-label="Airbnb Backend Architecture Versions">
        {versions.map((ver, idx) => {
          const isSelected = ver.id === activeVersionId;
          return (
            <button
              key={ver.id}
              ref={(el) => (buttonRefs.current[idx] = el)}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className={`btn-version-pill ${isSelected ? 'active' : ''}`}
              onClick={() => onSelectVersion(ver.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              title={ver.badge}
            >
              {ver.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
