import React from 'react';

const Resources = () => {
  const certifications = [
    { 
      title: 'Microsoft Azure Fundamentals & Cloud Engineering', 
      issuer: 'NextGen Campus', 
      year: 2026, 
      icon: 'fa-cloud',
      image: '/certificates/azure.jpg' 
    },
    { 
      title: 'Google AI Essentials', 
      issuer: 'Coursera / Google', 
      year: 2025, 
      icon: 'fa-brain',
      image: '/certificates/google_ai.jpg' 
    },
    { 
      title: 'Python for Beginners', 
      issuer: 'University of Moratuwa (CODL)', 
      year: 2025, 
      icon: 'fa-python',
      image: '/certificates/python.jpg' 
    },
    { 
      title: 'Microsoft Excel 2010', 
      issuer: 'Alison / CPD Certified', 
      year: 2023, 
      icon: 'fa-file-excel',
      image: '/certificates/alison.jpeg' 
    },
    { 
      title: 'Diploma in Web Design & Development', 
      issuer: 'Warlton International Campus', 
      year: 2026, 
      icon: 'fa-code',
      image: '/certificates/warlton.jpeg' 
    },
    { 
      title: 'iCET Certified Developer (iCD)', 
      issuer: 'iCET - Connecting Intelligence', 
      year: 'Ongoing', 
      icon: 'fa-laptop-code',
      image: 'icon-only' 
    }
  ];

  const achievements = [
    'National ICT Awards (NBQSA 2026) – Represented the university with the Tripzy mobile app.',
    'DHACK UI/UX Competition 2026 – Participated and submitted UI design for Tripzy.',
    'ROBOWARS 2023 – Participated in Creation of Robots Competition, Dept. of Technology, GWUIM.',
    'Inter Faculty Netball Championship 2024 – 3rd Place (Women\'s), GWUIM.'
  ];

  return (
    <section id="resources" className="resources-page">
      <div className="section-container">
        <div className="resources-hero">
          <div className="resources-hero-content">
            <h1 className="resources-title">My <span>Resources</span></h1>
            <p className="resources-subtitle">Professional Certifications, Achievements, and Documents</p>
            <div className="resources-stats-mini">
              <div className="mini-stat">
                <span className="mini-number">6</span>
                <span className="mini-label">Certifications</span>
              </div>
              <div className="mini-stat">
                <span className="mini-number">4</span>
                <span className="mini-label">Achievements</span>
              </div>
              <div className="mini-stat">
                <span className="mini-number">14</span>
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
            <h2 className="section-title">Professional <span>Certifications</span></h2>
            <p className="section-subtitle">Industry recognized credentials and technical qualifications</p>
          </div>

          <div className="certifications-grid">
            {certifications.map((cert, idx) => (
              <div className="certification-card" key={idx}>
                
                <div className="cert-image-container" style={{ height: '200px', overflow: 'hidden', borderBottom: '1px solid var(--border-color)' }}>
                  {cert.image === 'icon-only' ? (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))' }}>
                      <i className={`fas ${cert.icon}`} style={{ fontSize: '4rem', color: 'white', opacity: 0.8 }}></i>
                    </div>
                  ) : (
                    <img 
                      src={cert.image} 
                      alt={cert.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} 
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'; }} 
                    />
                  )}
                </div>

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
                  {cert.image !== 'icon-only' && (
                    <a href={cert.image} target="_blank" rel="noopener noreferrer" className="certification-link">
                      View Certificate <i className="fas fa-external-link-alt"></i>
                    </a>
                  )}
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
            {/* 1. CV Download */}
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

            {/* 2. Certification Portfolio (Scrolls to Certifications) */}
            <div className="download-card">
              <div className="download-icon"><i className="fas fa-certificate"></i></div>
              <div className="download-content">
                <h3>Certification Portfolio</h3>
                <p>Collection of all professional certifications and credentials</p>
                {/* මෙතන href එක #certifications-section කරලා තියෙනවා */}
                <a href="#certifications-section" className="btn-primary download-btn">
                  <i className="fas fa-arrow-up"></i> View Portfolio
                </a>
              </div>
            </div>

            {/* 3. GitHub Profile (Replaced Research Papers) */}
            <div className="download-card">
              <div className="download-icon"><i className="fab fa-github"></i></div>
              <div className="download-content">
                <h3>GitHub Profile</h3>
                <p>Explore my source codes, repositories, and ongoing projects</p>
                <a href="https://github.com/MKDGThathsarani" target="_blank" rel="noopener noreferrer" className="btn-primary download-btn">
                  <i className="fas fa-external-link-alt"></i> Visit GitHub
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