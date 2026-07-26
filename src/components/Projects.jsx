import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['all', 'health', 'tech', 'edu', 'web'];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category.includes(filter));

  const openModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  return (
    <>
      <section id="projects" className="projects">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">My <span>Projects</span></h2>
            <p className="section-subtitle">Building practical solutions that make a meaningful impact</p>
          </div>

          <div className="project-filters">
            {filters.map(f => (
              <button 
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map(project => (
              <div 
                className={`project-card ${project.featured ? 'featured' : ''}`} 
                key={project.id}
                onClick={() => openModal(project)}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="project-overlay">
                    <button className="project-link"><i className="fas fa-expand"></i></button>
                  </div>
                  {project.featured && <span className="project-badge">Featured</span>}
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, idx) => (
                      <span key={idx}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedProject && (
        <div className="modal active" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>&times;</button>
            <h2>{selectedProject.title}</h2>
            <img src={selectedProject.image} alt={selectedProject.title} />
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              {selectedProject.description}
            </p>
            <div className="modal-tags">
              {selectedProject.tags.map((tag, idx) => (
                <span key={idx}>{tag}</span>
              ))}
            </div>
            <div style={{ marginTop: '20px' }}>
              <a 
                href="https://github.com/MKDGThathsarani?tab=repositories" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary" 
                style={{ display: 'inline-block' }}
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;