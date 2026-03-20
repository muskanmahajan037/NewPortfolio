import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import './Education.css';

const Education = () => {
  const eduData = [
    {
      degree: 'B.Tech Computer Science and Engineering',
      institution: 'Lovely Professional University',
      location: 'Punjab',
      year: '2023 - Present',
      score: 'CGPA: 7.13'
    },
    {
      degree: 'Intermediate (12th)',
      institution: 'S.D. Model Sr. Sec. School',
      location: 'Karnal, Haryana',
      year: '2022 - 2023',
      score: 'Percentage: 84.4%'
    },
    {
      degree: 'Matriculation (10th)',
      institution: 'S.D. Model Sr. Sec. School',
      location: 'Karnal, Haryana',
      year: '2020 - 2021',
      score: 'Percentage: 89%'
    }
  ];

  return (
    <section id="education" className="education section">
      <div className="container">
        <div className="education-header">
          <h2 className="education-title">Education <span>Background</span></h2>
        </div>
        <div className="timeline">
          {eduData.map((edu, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot">
                <GraduationCap />
              </div>
              <div className="timeline-content">
                <h3 className="degree">{edu.institution}</h3>
                <h4 className="institution">{edu.degree}</h4>
                <div className="meta">
                  <span className="year"><Calendar size={14} /> {edu.year}</span>
                  <span className="location"><MapPin size={14} /> {edu.location}</span>
                </div>
                <div className="score">{edu.score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Education;
