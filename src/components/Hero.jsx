import React from 'react';
import { ArrowRight, Download, Folder, Mail, User } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero section">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">Hi, I'm </div>
          <h1 className="hero-name">Muskan Mahajan</h1>
          <div className="hero-skills-line">Data Scientist</div>
          <p className="hero-bio-detail">
            <strong>Passionate about analyzing data, uncovering insights, and solving real-world problems through data-driven solutions.</strong>
          </p>



          <div className="hero-buttons">
            <button className="btn-hero-action" onClick={scrollToProjects}>
              View My Projects <Folder size={18} />
            </button>
            <a href="/General CV Final (3).pdf" download="Muskan_Mahajan_Resume.pdf" className="btn-hero-action">
              Download Resume <Download size={18} />
            </a>
            <button className="btn-hero-action" onClick={scrollToContact}>
              Contact me <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle-main"></div>
          <div className="hero-circle-accent"></div>
          <div className="hero-image-container">
            <img
              src="/ProfilePhoto.jpg"
              alt="Muskan Mahajan"
              className="hero-profile-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <User size={180} strokeWidth={1} style={{ display: 'none' }} />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
