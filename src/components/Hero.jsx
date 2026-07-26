import React, { useState, useEffect } from 'react';
import ProfileImg from '../assets/I.jpeg';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const texts = [
    'Information Systems Designer',
    'System Design & Requirements Analyst',
    'Frontend Web Developer',
    'Healthcare Technology Enthusiast'
  ];

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100;
    const currentText = texts[textIndex];

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentText.length) {
        setText(currentText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && charIndex > 0) {
        setText(currentText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % texts.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h4 className="hero-greeting">Hello, I'm</h4>
            <h1 className="hero-name">M.K.D.G <span>Thathsarani</span></h1>
            <h2 className="hero-title">
              Information Systems Designer & <span className="typewriter-text">{text}</span>
            </h2>
            <p className="hero-description">
              💡 Passionate about information systems design and building solutions that make life easier, 
              smarter, and more organized. Currently a year 3 undergraduate in BHSc Hons (HICT), specializing 
              in turning complex requirements into clear, functional, and visually engaging systems.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">Get In Touch</a>
              <a href="#resources" className="btn-secondary">View Resources</a>
              <a href="#projects" className="btn-secondary">View My Work</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-frame">
              <img src={ProfileImg} alt="Profile" loading="lazy" />
            </div>
            <div className="floating-elements">
              <div className="floating-element el1"><i className="fas fa-leaf"></i></div>
              <div className="floating-element el2"><i className="fas fa-code"></i></div>
              <div className="floating-element el3"><i className="fas fa-heartbeat"></i></div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;