import React from 'react';
import { Award, ExternalLink, Calendar, Building2 } from 'lucide-react';
import './Certificates.css';

const Certificates = () => {
  const certificates = [
    {
      title: 'Buld Generative AI Apps ans Solutions with No-Code Tools',
      issuer: 'Infosys',
      date: 'Aug 2025',
      link: 'https://drive.google.com/file/d/1XCXfNGoxhKOwAQErbE6GNqFaGXqgZJuf/view?usp=sharing', // Add your link here
      description: 'Developed generative AI applications using no-code tools, focusing on practical workflows and deployment.'
    },
    {
      title: 'ChatGPT-4 Prompt Engineering: Chatgpt, Generative AI & LLM',
      issuer: 'Infosys',
      date: 'Aug 2025',
      link: 'https://drive.google.com/file/d/1vfqU-IG41kdbT8a3V0Iek-jeZrzafwOs/view?usp=sharing', // Add your link here
      description: 'Learned prompt engineering techniques for ChatGPT and large language models to generate effective responses.'
    },
    {
      title: 'Object Oriented Programming',
      issuer: 'Lovely Professional University',
      date: 'Dec 2024',
      link: 'https://drive.google.com/file/d/1mrBAtL83gutk3e36EHseHPB6JvEVoL6C/view?usp=sharing', // Add your link here
      description: 'Developed strong skills in C++ with a focus on object-oriented programming principles.'
    },
    {
      title: 'Data Structures and Algorithm',
      issuer: 'Lovely Professional University',
      date: 'Dec 2024',
      link: 'https://drive.google.com/file/d/1hwE5ZI98GZOdBVdJ-RECab8PuE-bFzIv/view?usp=sharing', // Add your link here
      description: 'Developed strong problem-solving skills by mastering data structures and algorithms for efficient coding and optimization.'
    },
    {
      title: 'Introduction to Hardware and Operating Systems',
      issuer: 'IBM',
      date: 'Sep 2024',
      link: 'https://drive.google.com/file/d/1YUvalXANGn3tCYwAEeBlhU_e0qouYjtz/view?usp=sharing', // Add your link here
      description: 'Gained foundational knowledge of computer hardware and operating system concepts.'
    },
    {
      title: 'The Bits and Bytes of Operating Systems',
      issuer: 'Google',
      date: 'Sep 2024',
      link: 'https://drive.google.com/file/d/1fSsBySDz01KO4DIGfRbYxK_Y3JMrVdTU/view?usp=sharing', // Add your link here
      description: 'Learned core networking concepts including protocols, IP addressing, and data communication.'
    }
  ];

  return (
    <section id="certificates" className="certificates section">
      <div className="container">
        <div className="certificates-header">
          <h2 className="certificates-title">My <span>Certificates</span></h2>
        </div>
        <div className="certificates-grid">
          {certificates.map((cert, idx) => (
            <div key={idx} className="cert-card">
              <div className="cert-header">
                <div className="cert-icon-wrapper">
                  <Award size={24} />
                </div>
              </div>
              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-meta">
                  <div className="cert-item">
                    <Building2 size={16} />
                    <span>{cert.issuer}</span>
                  </div>
                  <div className="cert-item">
                    <Calendar size={16} />
                    <span>{cert.date}</span>
                  </div>
                </div>
                <p className="cert-description">{cert.description}</p>
              </div>
              <div className="cert-footer">
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="btn-text">
                  View Credential <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
