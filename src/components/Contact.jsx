import React from 'react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact-cards-wrapper">
          {/* Left Card: Contact Information */}
          <div className="contact-card info-card">
            <h3 className="card-title">Contact Information</h3>
            
            <div className="contact-info-list">
              <div className="info-item">
                <div className="info-icon-circle"><Mail size={22} /></div>
                <div className="info-content">
                  <span className="info-label">EMAIL</span>
                  <a href="mailto:mahajanmuskan037@gmail.com" className="info-value">mahajanmuskan037@gmail.com</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon-circle"><Phone size={22} /></div>
                <div className="info-content">
                  <span className="info-label">PHONE</span>
                  <a href="tel:+917668081937" className="info-value">+91 8607802141
</a>
                </div>
              </div>
            </div>

            <hr className="divider" />

            <div className="social-connect">
              <span className="social-label">Connect with me</span>
              <div className="social-btns">
                <a href="https://www.linkedin.com/in/muskan-mahajan03/ " target="_blank" rel="noopener noreferrer" className="social-circle">
                  <Linkedin size={20} />
                </a>
                <a href="https://github.com/muskanmahajan037" target="_blank" rel="noopener noreferrer" className="social-circle">
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Card: Message Form */}
          <div className="contact-card form-card">
            <h3 className="card-title">Send Me a Message</h3>
            
            <form className="minimal-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" required />
              </div>
              
              <div className="form-group">
                <label>Message</label>
                <textarea rows="4" placeholder="Your message..." required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary send-btn">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="footer-premium">
        <div className="container">
          <div className="footer-content">
            <div className="footer-left">
              <div className="footer-logo">Muskan<span>.</span></div>
            </div>
            <div className="footer-center">
              <p>&copy; {new Date().getFullYear()} Muskan Mahajan — Data Scientist Portfolio</p>
            </div>
            <div className="footer-right">
              <nav className="footer-nav">
                <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); }}>About</a>
                <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); }}>Projects</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>Contact</a>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};
export default Contact;
