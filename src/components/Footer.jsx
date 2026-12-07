import React from 'react';
import LogoWhite from '../assets/Logo/White.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={LogoWhite} alt="Logo" />
            <h3>M.K.D. Githmi Thathsarani</h3>
            <p>Final-Year HICT Undergraduate | Aspiring Full Stack Developer</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#resources">Resources</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Resources</h4>
            <ul>
              <li><a href="/Githmi%20Thathsarani.pdf" download>Download CV</a></li>
              <li><a href="#resources">Certifications</a></li>
              <li><a href="#resources">Achievements</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe to my newsletter for updates on projects and insights</p>
            <form className="newsletter-form" onSubmit={(e) => {
              e.preventDefault();
              const input = e.target.querySelector('input');
              if (input.value && input.value.includes('@')) {
                alert('Thank you for subscribing!');
                input.value = '';
              } else {
                alert('Please enter a valid email address.');
              }
            }}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit"><i className="fas fa-paper-plane"></i></button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 M.K.D. Githmi Thathsarani. All Rights Reserved.</p>
          <p>Designed with <i className="fas fa-heart"></i> for the healthcare-tech community | Building systems that make a difference</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;