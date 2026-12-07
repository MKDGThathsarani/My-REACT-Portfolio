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
      title: 'Frontend Development',
      icon: 'fa-laptop-code',
      skills: [
        { name: 'HTML5, CSS3, JavaScript, TypeScript', percentage: 90 },
        { name: 'React & React Native', percentage: 85 },
        { name: 'Bootstrap, EJS, Responsive Design', percentage: 88 },
      ]
    },
    {
      title: 'Backend & Databases',
      icon: 'fa-server',
      skills: [
        { name: 'Node.js & Express.js', percentage: 82 },
        { name: 'MySQL, Supabase (PostgreSQL), SQLite', percentage: 85 },
        { name: 'REST APIs, Secure Authentication, PHP, Java', percentage: 80 },
      ]
    },
    {
      title: 'Tools & Concepts',
      icon: 'fa-tools',
      skills: [
        { name: 'Git, GitHub, Docker, Postman, VS Code', percentage: 88 },
        { name: 'Real-time Dashboards, CRUD, OOP', percentage: 85 },
        { name: 'Problem Solving & Team Collaboration', percentage: 92 },
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">My <span>Skills</span></h2>
          <p className="section-subtitle">Full stack development and health information technology expertise</p>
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