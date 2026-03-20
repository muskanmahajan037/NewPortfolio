import React from 'react';
import { ExternalLink, FileText, Pin, Circle } from 'lucide-react';
import './Training.css';

const Training = () => {
  const trainingData = [
    {
  title: 'From Data to Decisions: A Hands-On Approach to Data Science',
  subtitle: 'using Python, SQL & Power BI',
  organization: 'Lovely Professional University (LPU)',
  type: 'Summer Training Program',
  date: 'Jun 2025',
  tags: ['Data Science', 'Machine Learning', 'Python', 'SQL', 'Power BI'],
  certificateLink: 'https://drive.google.com/file/d/1I3XYbIOM246om_HWiLeNXW9DnUU2py3G/view?usp=sharing',
  about: 'Completed a hands-on summer training program focused on transforming raw data into actionable insights. Built strong foundations in data analysis, visualization, and machine learning through real-world datasets and practical implementation.',
  topics: [
    'Data Cleaning & Preprocessing',
    'Exploratory Data Analysis (EDA)',
    'SQL (Joins, Aggregations)',
    'Data Visualization (Power BI, Matplotlib)',
    'Machine Learning (Regression & Classification)',
    'Clustering & Dimensionality Reduction',
    'Model Evaluation Techniques'
  ]
}
  ];

  return (
    <section id="training" className="training section">
      <div className="container">
        <div className="training-header">
          <h2 className="training-title">Professional <span>Training</span></h2>
          <p className="training-subtitle">
            Intensive hands-on training that sharpened my problem-solving foundation.
          </p>
        </div>

        <div className="training-container">
          {trainingData.map((item, idx) => (
            <div key={idx} className="training-card-v2">
              <div className="training-card-header">
                <div className="training-tags">
                  {item.tags.map(tag => (
                    <span key={tag} className="training-tag">{tag}</span>
                  ))}
                </div>
                <div className="training-date">
                  <span>{item.date.split(' ')[0]}</span>
                  <span className="year">{item.date.split(' ')[1]}</span>
                </div>
              </div>

              <div className="training-main">
                <h3 className="training-item-title-v2">
                  {item.title} <span className="highlight-text">{item.subtitle}</span>
                </h3>
                
                <div className="training-org">
                  <div className="org-icon"><Circle size={14} fill="currentColor" /></div>
                  <span className="org-name">{item.organization}</span>
                  <span className="org-dot">•</span>
                  <span className="org-type">{item.type}</span>
                </div>

                <a href={item.certificateLink} className="view-cert-btn">
                  <div className="btn-icon">
                    <ExternalLink size={20} />
                  </div>
                  <div className="btn-text">
                    <span>View</span>
                    <span>Certificate</span>
                  </div>
                </a>
              </div>

              <div className="training-details">
                <div className="detail-section about-section">
                  <div className="section-header">
                    <FileText size={18} />
                    <h4>ABOUT THE TRAINING</h4>
                  </div>
                  <p>{item.about}</p>
                </div>

                <div className="detail-section topics-section">
                  <div className="section-header">
                    <Pin size={18} />
                    <h4>TOPICS COVERED</h4>
                  </div>
                  <div className="topics-grid">
                    {item.topics.map(topic => (
                      <span key={topic} className="topic-pill">{topic}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;
