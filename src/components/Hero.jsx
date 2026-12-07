import React, { useState, useEffect } from 'react';
import ProfileImg from '../assets/I.png';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const texts = [
    'Aspiring Full Stack Developer',
    'React & Node.js Enthusiast',
    'Health Information Technology Undergraduate',
    'Mobile App Developer'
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
            <h1 className="hero-name">M.K.D. Githmi <span>Thathsarani</span></h1>
            <h2 className="hero-title">
              Aspiring Full Stack Developer & <span className="typewriter-text">{text}</span>
            </h2>
            <p className="hero-description">
              🎓 Final-year HICT undergraduate with hands-on experience building secure dashboards, 
              authentication systems and real-time data applications using React, Node.js, Express 
              and Supabase. Passionate about creating systems that make life easier, smarter, and 
              more organized.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">Get In Touch</a>
              <a href="#resources" className="btn-secondary">Download CV</a>
              <a href="#projects" className="btn-secondary">View My Work</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-frame">
              <img src={ProfileImg} alt="Profile" loading="lazy" />
            </div>
            <div className="floating-elements">
              <div className="floating-element el1"><i className="fas fa-laptop-code"></i></div>
              <div className="floating-element el2"><i className="fas fa-mobile-alt"></i></div>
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