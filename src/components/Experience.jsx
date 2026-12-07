import React from 'react';

const Experience = () => {
  const experiences = [
    {
      date: '2023 - Expected 2027',
      title: 'BHSc (Hons) in Health Information & Communication Technology',
      institution: 'Gampaha Wickramarachchi University of Indigenous Medicine',
      description: 'Final-year undergraduate with focus on information systems design, healthcare technology, and full stack development.'
    },
    {
      date: '2026 - Expected 2027',
      title: 'iCET Certified Developer (iCD)',
      institution: 'iCET - Connecting Intelligence',
      description: 'Professional certification program in full stack software development.'
    },
    {
      date: '2026',
      title: 'Diploma in Web Design & Development',
      institution: 'Warlton International Campus',
      description: 'Comprehensive training in web technologies, front-end development, and design principles.'
    },
    {
      date: 'Mar 2024 - Apr 2024',
      title: 'IT Internship',
      institution: 'Bombuwala Sri Dharmaloka National School',
      description: 'Taught ICT to students and managed computer lab resources. Supported teachers in preparing ICT lesson materials and maintaining lab computers.'
    },
    {
      date: 'Oct 2022 - Feb 2023',
      title: 'Professional Training',
      institution: "People's Bank, Kalutara Branch",
      description: 'Completed training under the scheme for A/L qualified students. Gained practical exposure to banking operations, professional communication and organizational workflows.'
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Experience & <span>Education</span></h2>
          <p className="section-subtitle">My professional journey and academic background</p>
        </div>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div className="timeline-item" key={idx}>
              <div className="timeline-content">
                <div className="timeline-date">{exp.date}</div>
                <h3>{exp.title}</h3>
                <h4>{exp.institution}</h4>
                <p>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;