import React from 'react';

const Experience = () => {
  const experiences = [
    {
      date: '2025 - Present',
      title: 'BHSC (Hons) Health Information & Communication Technology',
      institution: 'Gampaha Wickramarachchi University of Indigenous Medicine',
      description: 'Pursuing Bachelor of Health Science (Honours) with focus on information systems design, healthcare technology, and bridging modern technology with health information management. Year 3 Undergraduate.'
    },
    {
      date: '2025',
      title: 'Diploma in Web Design & Development',
      institution: 'Warlton International Campus',
      description: 'Completed comprehensive training in web technologies, front-end development, and design principles for creating responsive and user-friendly websites.'
    },
    {
      date: '2024',
      title: 'Monthly Internship',
      institution: 'Bombuwala Sri Dharmaloka National School',
      description: 'Conducted ICT subject teaching and gained insight into current educational methodologies and job field requirements.'
    },
    {
      date: '2022',
      title: 'Professional Training',
      institution: "People's Bank, Kaluthara Main Branch",
      description: 'Completed 6-month professional training program in banking operations and customer service after A-Level examinations.'
    },
    {
      date: '2022',
      title: 'Diploma in Spoken English',
      institution: 'British Way English Academy, Kaluthara',
      description: 'Completed comprehensive English language course focusing on communication skills and fluency development.'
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