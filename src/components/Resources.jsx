import React from 'react';

const Resources = () => {
  const certifications = [
    { 
      title: 'Microsoft Azure Fundamentals & Cloud Engineering', 
      issuer: 'NextGen Campus', 
      year: 2026, 
      icon: 'fa-cloud' 
    },
    { 
      title: 'Google AI Essentials', 
      issuer: 'Coursera / Google', 
      year: 2025, 
      icon: 'fa-brain' 
    },
    { 
      title: 'Python for Beginners', 
      issuer: 'University of Moratuwa (CODL)', 
      year: 2025, 
      icon: 'fa-python' 
    }
  ];

  const achievements = [
    'National ICT Awards (NBQSA 2026) – Represented the university with the Tripzy mobile app.',
    'DHACK UI/UX Competition 2026 – Participated and submitted UI design for Tripzy.',
    'ROBOWARS 2023 – Participated in Creation of Robots Competition, Dept. of Technology, GWUIM.',
    'Inter Faculty Netball Championship 2024 – 3rd Place (Women\'s), GWUIM.',
    'Creative Design Workshop – Southern IRA (2023).'
  ];

  return (
    <section id="resources" className="resources-page">
      <div className="section-container">
        <div className="resources-hero">
          <div className="resources-hero-content">
            <h1 className="resources-title">My <span>Resources</span></h1>
            <p className="resources-subtitle">Certifications, achievements, and downloadable documents</p>
            <div className="resources-stats-mini">
              <div className="mini-stat">
                <span className="mini-number">3</span>
                <span className="mini-label">Certifications</span>
              </div>
              <div className="mini-stat">
                <span className="mini-number">5</span>
                <span className="mini-label">Achievements</span>
              </div>
              <div className="mini-stat">
                <span className="mini-number">6</span>
                <span className="mini-label">Projects</span>
              </div>
            </div>
          </div>
        </div>

        <div className="resources-nav">
          <div className="resources-nav-links">
            <a href="#certifications-section" className="resources-nav-link">
              <i className="fas fa-certificate"></i>
              <span>Certifications</span>
            </a>
            <a href="#achievements-section" className="resources-nav-link">
              <i className="fas fa-trophy"></i>
              <span>Achievements</span>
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

        {/* Achievements */}
        <div id="achievements-section" className="certifications" style={{ marginTop: '60px' }}>
          <div className="section-header">
            <h2 className="section-title">Achievements & <span>Participations</span></h2>
            <p className="section-subtitle">Competitions, awards, and extracurricular activities</p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {achievements.map((item, idx) => (
              <div key={idx} style={{
                background: 'var(--card-bg)',
                padding: '20px 25px',
                borderRadius: '12px',
                marginBottom: '15px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '15px'
              }}>
                <i className="fas fa-trophy" style={{ color: 'var(--accent-color)', fontSize: '1.2rem', marginTop: '2px' }}></i>
                <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: '1.6' }}>{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Downloads */}
        <div id="downloads-section" className="downloads" style={{ marginTop: '60px' }}>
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