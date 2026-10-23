import React, { useState, useMemo } from 'react';
import { FolderGit2, SearchX } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectFilters from './ProjectFilters';
import './ProjectGrid.css';

export default function ProjectGrid({ onShowToast }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Calculate category counts based on full dataset
  const categoryCounts = useMemo(() => {
    return {
      all: projects.length,
      frontend: projects.filter((p) => p.category === 'Frontend').length,
      backend: projects.filter((p) => p.category === 'Backend').length,
      fullstack: projects.filter((p) => p.category === 'Full Stack').length
    };
  }, []);

  // Filter & sort projects
  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      // Category match
      const matchesCategory =
        activeCategory === 'All' || project.category === activeCategory;

      if (!matchesCategory) return false;

      // Query match (name, description, or technology tag, including version technologies)
      if (!query) return true;

      const nameMatch = project.name.toLowerCase().includes(query);
      const descMatch = project.description.toLowerCase().includes(query);
      const tagMatch = project.technologies?.some((t) =>
        t.toLowerCase().includes(query)
      );

      // Also check version descriptions and tags if versioned
      let versionMatch = false;
      if (project.isVersioned && project.versions) {
        versionMatch = project.versions.some(
          (v) =>
            v.badge?.toLowerCase().includes(query) ||
            v.description?.toLowerCase().includes(query) ||
            v.technologies?.some((t) => t.toLowerCase().includes(query))
        );
      }

      return nameMatch || descMatch || tagMatch || versionMatch;
    }).sort((a, b) => {
      // Featured projects on top
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }, [searchQuery, activeCategory]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={16} />
            <span>Project Hub</span>
          </div>
          <h2 className="section-title">Deployed Web Applications</h2>
          <p className="section-subtitle">
            Explore live deployed demos, backend architectures, source repositories, and learning milestones.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <ProjectFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          categoryCounts={categoryCounts}
          onClearFilters={handleClearFilters}
          totalResults={filteredProjects.length}
        />

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onShowToast={onShowToast}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state-card">
            <div className="empty-icon-wrap">
              <SearchX size={36} />
            </div>
            <h3 className="empty-state-title">No matching projects found</h3>
            <p className="empty-state-desc">
              No projects matched your search term "{searchQuery}" in category "{activeCategory}".
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleClearFilters}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

