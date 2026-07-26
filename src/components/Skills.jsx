import React, { useEffect, useRef } from 'react';

const Skills = () => {
  const skillRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
        }
      });
    }, { threshold: 0.1 });

    skillRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'System Design & Development',
      icon: 'fa-laptop-code',
      skills: [
        { name: 'System Design & Requirements Analysis', percentage: 90 },
        { name: 'Frontend Development (HTML, CSS, Bootstrap, JS)', percentage: 85 },
        { name: 'Diagrams & Documentation (UML, ERD)', percentage: 88 },
      ]
    },
    {
      title: 'Academic & Professional',
      icon: 'fa-graduation-cap',
      skills: [
        { name: 'Health Information Systems', percentage: 85 },
        { name: 'Medical Research', percentage: 80 },
        { name: 'Communication', percentage: 95 },
      ]
    },
    {
      title: 'Soft Skills',
      icon: 'fa-users',
      skills: [
        { name: 'Analytical Thinking', percentage: 90 },
        { name: 'Problem Solving', percentage: 92 },
        { name: 'Adaptability & Collaboration', percentage: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">My <span>Skills</span></h2>
          <p className="section-subtitle">Combining system design expertise with healthcare technology knowledge</p>
        </div>

        <div className="skills-container">
          {skillCategories.map((category, idx) => (
            <div className="skills-category" key={idx}>
              <h3><i className={`fas ${category.icon}`}></i> {category.title}</h3>
              {category.skills.map((skill, skillIdx) => (
                <div className="skill" key={skillIdx}>
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      ref={el => skillRefs.current.push(el)}
                      data-width={`${skill.percentage}%`}
                      style={{ width: '0%' }}
                      role="progressbar"
                      aria-valuenow={skill.percentage}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;