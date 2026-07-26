import React, { useState, useEffect } from 'react';

const GitHubRepos = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const username = 'MKDGThathsarani';
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
      .then(response => {
        if (!response.ok) throw new Error('GitHub API request failed');
        return response.json();
      })
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section id="github" className="github">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">GitHub <span>Repositories</span></h2>
          <p className="section-subtitle">Fetching my latest projects from GitHub API</p>
        </div>

        <div className="github-grid">
          {loading ? (
            <div className="loading-spinner">
              <i className="fas fa-spinner fa-spin"></i> Loading repositories...
            </div>
          ) : error ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
              <i className="fas fa-exclamation-circle" style={{ fontSize: '2rem', marginBottom: '10px', display: 'block' }}></i>
              <p>Unable to load repositories. Please try again later.</p>
              <a href="https://github.com/MKDGThathsarani?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ marginTop: '15px', display: 'inline-block' }}>View on GitHub</a>
            </div>
          ) : (
            repos.map(repo => (
              <div className="github-repo fade-in-up" key={repo.id}>
                <h3><i className="fas fa-book"></i> {repo.name}</h3>
                <p>{repo.description || 'No description available'}</p>
                <div className="repo-meta">
                  {repo.language && <span className="repo-language">{repo.language}</span>}
                  <span><i className="fas fa-star"></i> {repo.stargazers_count}</span>
                  <span><i className="fas fa-code-fork"></i> {repo.forks_count}</span>
                  <span><i className="fas fa-calendar"></i> {new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default GitHubRepos;