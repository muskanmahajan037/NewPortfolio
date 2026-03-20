import React from 'react';
import { Database, Code2, LineChart } from 'lucide-react';
import './About.css';

const About = () => {
  const highlights = [
    { icon: <Database />, title: 'Data Driven', desc: 'Passionate about extracting insights from data' },
    { icon: <LineChart />, title: 'Analytics Focus', desc: 'Building predictive models and dashboards' },
    { icon: <Code2 />, title: 'Tech Enthusiast', desc: 'Eager to learn and apply new technologies' },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-header">
          <h2 className="about-title">About <span>Me</span></h2>
        </div>
        <div className="about-content-v2">
          <div className="about-main-text">
            <p className="about-lead">
              I am a Computer Science undergraduate at Lovely Professional University with a minor in <strong>Data Science</strong>. I have a strong interest in data analysis, machine learning, and building data-driven applications.
            </p>
            <p>
              I enjoy working with real-world datasets, performing exploratory analysis, and developing models to extract meaningful insights. Alongside this, I also have a growing interest in full stack development, allowing me to understand and build end-to-end data-driven solutions.
            </p>
          </div>
          <div className="about-highlights-grid">
            {highlights.map((item, index) => (
              <div key={index} className="highlight-card-v2">
                <div className="highlight-icon-circle">{item.icon}</div>
                <div className="highlight-info">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
