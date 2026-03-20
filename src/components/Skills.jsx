import React from 'react';
import { 
  Terminal, Code2, Cpu, FileJson, Globe, Zap, Atom, Database, 
  GitBranch, Github, AppWindow, BookOpen, Brain 
} from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  };

  const skillGroups = [
    {
      title: 'Programming Skills',
      skills: [
        { name: 'Python', icon: <Terminal /> },
        { name: 'C++', icon: <Code2 /> },
        { name: 'Java', icon: <Cpu /> },
        { name: 'JavaScript', icon: <FileJson /> }
      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'HTML', icon: <Globe /> },
        { name: 'CSS', icon: <Zap /> },
        { name: 'React', icon: <Atom /> }
      ]
    },
    {
      title: 'Databases & Analytics',
      skills: [
        { name: 'MySQL', icon: <Database /> },
        { name: 'MongoDB', icon: <Database /> },
        { name: 'Power BI', icon: <Database /> }
      ]
    },
    {
      title: 'Machine Learning',
      skills: [
        { name: 'Regression', icon: <Zap /> },
        { name: 'Classification', icon: <Cpu /> },
        { name: 'Model Building', icon: <Brain /> },
        { name: 'Predictive Analytics', icon: <Zap /> }
      ]
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'Git', icon: <GitBranch /> },
        { name: 'GitHub', icon: <Github /> },
        { name: 'VS Code', icon: <AppWindow /> },
        { name: 'Jupyter', icon: <BookOpen /> }
      ]
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="skills-header">
          <h2 className="skills-title">Technical <span>Skills</span></h2>
          <p className="skills-subtitle">
            Leveraging modern technologies to build data-driven solutions and efficient applications.
          </p>
        </div>
        <div className="category-bento-grid">
          {skillGroups.map((group, idx) => (
            <div 
              key={idx} 
              className="category-box" 
              onMouseMove={handleMouseMove}
            >
              <div className="bento-card-glass"></div>
              <h3 className="category-box-title">{group.title}</h3>
              <div className="category-skills-list">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-pill">
                    <div className="pill-icon">{React.cloneElement(skill.icon, { size: 20 })}</div>
                    <span className="pill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
