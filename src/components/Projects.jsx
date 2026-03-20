import React from 'react';
import { ExternalLink, Github, BarChart, Database, Map, Layout, ArrowRight } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projectData = [
    {
      title: 'Pollution Severity Prediction',
      date: 'Dec 2025',
      description: 'Built an end-to-end Machine Learning pipeline to predict pollution severity levels based on environmental factors.',
      bullets: [
        'Enhanced data quality by 30% through rigorous cleaning and analysis.',
        'Achieved 85% prediction accuracy with optimized KNN and Decision Tree models.'
      ],
      tags: ['Python', 'ML', 'Scikit-Learn', 'EDA'],
      github: 'https://github.com/muskanmahajan037/Pollution-Severity'
    },
    {
      title: 'Crime Data Analysis Dashboard',
      date: 'Dec 2025',
      description: 'Developed a comprehensive Power BI dashboard to visualize and analyze crime trends across various demographics.',
      bullets: [
        'Identified high-risk zones and seasonal crime patterns using advanced DAX.',
        'Streamlined reporting workflows with intuitive, interactive visualizations.'
      ],
      tags: ['Power BI', 'DAX', 'SQL', 'Data Vis'],
      github: 'https://github.com/muskanmahajan037/Crime-Analysis-Dashboard-'
    },
           {
      title: 'Binary Tree Traversal Visualizer',
      date: 'Jul 2025',
      description: 'Developed an interactive visualizer to demonstrate real-time execution of binary tree traversal algorithms. Displayed dynamic traversal sequences to help users understand node visiting order.',
      bullets: [
        'Step-by-step animations for Inorder, Preorder, and Postorder.',
        'Clear visualization of Data Structures.'
      ],
      tags: ['HTML', 'Tailwind Css', 'JavaScript', 'C++', 'DSA'],
      github: 'https://github.com/muskanmahajan037/Binary-Tree-Traversal'
    },
    {
      title: 'Hotel Bookings Analysis',
      date: 'Apr 2025',
      description: 'Conducted deep-dive analysis on 119K+ hotel booking records to minimize cancellation rates and optimize revenue.',
      bullets: [
        'Uncovered key cancellation drivers and time-series patterns.',
        'Delivered actionable business insights through clear, data-driven reports.'
      ],
      tags: ['Python', 'Pandas', 'Matplotlib', 'Analysis'],
      github: 'https://github.com/muskanmahajan037/Python-Project'
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="projects-header">
          <h2 className="projects-title">Featured <span>Projects</span></h2>
          <p className="projects-subtitle">
            A showcase of my work in Data Science and Full Stack Development, focusing on impactful results and clean code.
          </p>
        </div>
        <div className="projects-list-grid">
          {projectData.map((project, index) => (
            <div key={index} className="project-list-card">
              <div className="card-top">
                <h3 className="project-name">{project.title}</h3>
                <a href={project.github} target="_blank" rel="noopener noreferrer" title="View Source">
                  <Github size={22} className="gh-icon" />
                </a>
              </div>
              
              <div className="project-badge">{project.date}</div>
              
              <p className="project-description-text">{project.description}</p>
              
              <ul className="project-bullets">
                {project.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
              
              <div className="project-tags-row">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="tag-pill">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;
