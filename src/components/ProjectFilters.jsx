import React from 'react';
import { Search, X, Filter } from 'lucide-react';
import './ProjectFilters.css';

export default function ProjectFilters({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  categoryCounts,
  onClearFilters,
  totalResults
}) {
  const categories = [
    { id: 'All', label: 'All Projects', count: categoryCounts.all },
    { id: 'Frontend', label: 'Frontend', count: categoryCounts.frontend },
    { id: 'Backend', label: 'Backend', count: categoryCounts.backend },
    { id: 'Full Stack', label: 'Full Stack', count: categoryCounts.fullstack }
  ];

  const hasActiveFilters = searchQuery.trim() !== '' || activeCategory !== 'All';

  return (
    <div className="filters-container">
      {/* Search Input Bar */}
      <div className="search-bar-wrap">
        <div className="search-input-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search projects by name, description, or tech stack (e.g. React, MongoDB)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search projects"
          />
          {searchQuery && (
            <button
              type="button"
              className="btn-clear-search"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills & Metadata */}
      <div className="category-filters-row">
        <div className="category-pills" role="tablist" aria-label="Filter by project category">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`category-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="pill-count">{cat.count}</span>
              </button>
            );
          })}
        </div>

        {/* Status / Reset */}
        <div className="filter-status-wrap">
          <span className="results-count-text">
            Showing <strong>{totalResults}</strong> {totalResults === 1 ? 'project' : 'projects'}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn-reset-filters"
              onClick={onClearFilters}
              title="Reset all search and filter settings"
            >
              <X size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

