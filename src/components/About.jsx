import React, { useEffect, useRef } from 'react';
import ProfileImg from '../assets/I.png';

const About = () => {
  const statRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.count);
          animateCounter(entry.target, target);
        }
      });
    }, { threshold: 0.1 });

    statRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 80;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current).toLocaleString();
    }, 25);
  };

  return (
    <section id="about" className="about">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">About <span>Me</span></h2>
          <p className="section-subtitle">Final-year HICT undergraduate & aspiring full stack developer</p>
        </div>

        <div className="about-wrapper">
          <div className="about-left">
            <div className="about-image-card">
              <div className="about-image-frame">
                <img src={ProfileImg} alt="Profile" loading="lazy" />
                <div className="about-image-badge">
                  <i className="fas fa-code"></i>
                  <span>Developer</span>
                </div>
              </div>
              <div className="about-quick-info">
                <div className="quick-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Bombuwala, Kaluthara</span>
                </div>
                <div className="quick-item">
                  <i className="fas fa-graduation-cap"></i>
                  <span>Final Year - BHSc HICT</span>
                </div>
                <div className="quick-item">
                  <i className="fas fa-envelope"></i>
                  <span>mkdgthathsarani@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="about-intro">
              <h3>Full Stack Developer & Health IT Professional</h3>
              <p>
                💡 Final-year HICT undergraduate with hands-on experience building secure dashboards, 
                authentication systems and real-time data applications using <strong>React, Node.js, 
                Express and Supabase</strong>. Built InvenZ, a complete inventory system with role-based 
                authentication, REST APIs and real-time stock tracking.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-box skills-box">
                <div className="box-icon"><i className="fas fa-tools"></i></div>
                <h4>🔧 Skilled in</h4>
                <ul>
                  <li>Frontend: HTML5, CSS3, JS, TypeScript, React</li>
                  <li>Backend: Node.js, Express, PHP, Java</li>
                  <li>Databases: MySQL, Supabase, SQLite</li>
                  <li>Tools: Git, Docker, Postman, VS Code</li>
                </ul>
              </div>

              <div className="about-box highlight-box">
                <div className="box-icon"><i className="fas fa-rocket"></i></div>
                <h4>🚀 Featured Project</h4>
                <p>
                  <strong>InvenZ</strong> — Complete inventory system with real-time dashboard, 
                  role-based authentication, REST APIs and real-time stock tracking.
                </p>
              </div>

              <div className="about-box goal-box">
                <div className="box-icon"><i className="fas fa-globe-asia"></i></div>
                <h4>🌍 My Goal</h4>
                <p>
                  Seeking a Software Developer Internship to contribute to cloud-based monitoring 
                  and management systems and grow as a developer.
                </p>
              </div>

              <div className="about-box cta-box">
                <div className="box-icon"><i className="fas fa-handshake"></i></div>
                <h4>✨ Let's Collaborate</h4>
                <p>Always eager to collaborate, learn, and contribute to innovative projects.</p>
                <a href="#contact" className="btn-primary btn-small">Get In Touch</a>
              </div>
            </div>

            <div className="about-stats">
              <div className="stat">
                <h4>Projects</h4>
                <p className="stat-number" ref={el => statRefs.current[0] = el} data-count="14">0</p>
              </div>
              <div className="stat">
                <h4>Certifications</h4>
                <p className="stat-number" ref={el => statRefs.current[1] = el} data-count="4">0</p>
              </div>
              <div className="stat">
                <h4>Achievements</h4>
                <p className="stat-number" ref={el => statRefs.current[2] = el} data-count="5">0</p>
              </div>
              <div className="stat">
                <h4>Technologies</h4>
                <p className="stat-number" ref={el => statRefs.current[3] = el} data-count="15">0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;