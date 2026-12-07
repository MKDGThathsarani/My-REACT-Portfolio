import React from 'react';

const Resources = () => {
  // Certification data
  const certifications = [
    { title: 'Diploma in Web Design & Development', issuer: 'Warlton International Campus', year: 2025, icon: 'fa-graduation-cap' },
    { title: 'Diploma in Spoken English', issuer: 'British Way English Academy', year: 2022, icon: 'fa-language' },
    { title: 'Web Development Fundamentals', issuer: 'Online Certification', year: 2024, icon: 'fa-code' },
    { title: 'Health Information Systems', issuer: 'Professional Certification', year: 2023, icon: 'fa-heartbeat' },
    { title: 'Database Management', issuer: 'SQL & NoSQL Certification', year: 2024, icon: 'fa-database' },
    { title: 'Professional Communication', issuer: 'Leadership & Teamwork', year: 2023, icon: 'fa-users' }
  ];

  return (
    <section id="resources" className="resources-page">
      <div className="section-container">
        {/* Resources Hero */}
        <div className="resources-hero">
          <div className="resources-hero-content">
            <h1 className="resources-title">My <span>Resources</span></h1>
            <p className="resources-subtitle">Downloads, certifications, publications, and blog posts</p>
            <div className="resources-stats-mini">
              <div className="mini-stat">
                <span className="mini-number">8+</span>
                <span className="mini-label">Certifications</span>
              </div>
              <div className="mini-stat">
                <span className="mini-number">18+</span>
                <span className="mini-label">Publications</span>
              </div>
              <div className="mini-stat">
                <span className="mini-number">12+</span>
                <span className="mini-label">Blog Posts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Resources Navigation */}
        <div className="resources-nav">
          <div className="resources-nav-links">
            <a href="#certifications-section" className="resources-nav-link">
              <i className="fas fa-certificate"></i>
              <span>Certifications</span>
            </a>
            <a href="#publications-section" className="resources-nav-link">
              <i className="fas fa-file-alt"></i>
              <span>Publications</span>
            </a>
            <a href="#blog-section" className="resources-nav-link">
              <i className="fas fa-blog"></i>
              <span>Blog</span>
            </a>
            <a href="#downloads-section" className="resources-nav-link">
              <i className="fas fa-download"></i>
              <span>Downloads</span>
            </a>
          </div>
        </div>

        {/* Certifications */}
        <div id="certifications-section" className="certifications">
          <div className="section-header">
            <h2 className="section-title">My <span>Certifications</span></h2>
            <p className="section-subtitle">Professional credentials and achievements</p>
          </div>

          <div className="certifications-grid">
            {certifications.map((cert, idx) => (
              <div className="certification-card" key={idx}>
                <div className="certification-header">
                  <div className="certification-icon">
                    <i className={`fas ${cert.icon}`}></i>
                  </div>
                  <div className="certification-title">
                    <h3>{cert.title}</h3>
                    <p>{cert.issuer}</p>
                  </div>
                </div>
                <div className="certification-body">
                  <div className="certification-date">
                    <i className="far fa-calendar"></i> Issued: {cert.year}
                  </div>
                </div>
                <div className="certification-footer">
                  <a href="#" className="certification-link">View Certificate <i className="fas fa-external-link-alt"></i></a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Downloads */}
        <div id="downloads-section" className="downloads">
          <div className="section-header">
            <h2 className="section-title">Downloads & <span>Resources</span></h2>
            <p className="section-subtitle">Access my professional documents and resources</p>
          </div>

          <div className="downloads-grid">
            <div className="download-card">
              <div className="download-icon"><i className="fas fa-file-pdf"></i></div>
              <div className="download-content">
                <h3>Curriculum Vitae</h3>
                <p>Complete professional resume with education, experience, and skills</p>
                <a href="/Githmi%20Thathsarani.pdf" download className="btn-primary download-btn">
                  <i className="fas fa-download"></i> Download CV
                </a>
              </div>
            </div>

            <div className="download-card">
              <div className="download-icon"><i className="fas fa-certificate"></i></div>
              <div className="download-content">
                <h3>Certification Portfolio</h3>
                <p>Collection of all professional certifications and credentials</p>
                <a href="#" className="btn-primary download-btn">
                  <i className="fas fa-download"></i> Download Portfolio
                </a>
              </div>
            </div>

            <div className="download-card">
              <div className="download-icon"><i className="fas fa-file-alt"></i></div>
              <div className="download-content">
                <h3>Research Papers</h3>
                <p>Complete collection of published research papers and articles</p>
                <a href="#" className="btn-primary download-btn">
                  <i className="fas fa-download"></i> Download Papers
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;