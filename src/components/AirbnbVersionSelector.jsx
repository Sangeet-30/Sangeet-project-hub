import React from 'react';
import './AirbnbVersionSelector.css';

export default function AirbnbVersionSelector({ versions, activeVersionId, onSelectVersion }) {
  if (!versions || versions.length === 0) return null;

  return (
    <div className="version-selector-container">
      <div className="version-selector-header">
        <span className="version-selector-label">Architecture Version:</span>
        <span className="version-active-badge">{activeVersionId}</span>
      </div>

      <div className="version-buttons-row" role="radiogroup" aria-label="Airbnb Backend Architecture Versions">
        {versions.map((ver) => {
          const isSelected = ver.id === activeVersionId;
          return (
            <button
              key={ver.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`btn-version-pill ${isSelected ? 'active' : ''}`}
              onClick={() => onSelectVersion(ver.id)}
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

