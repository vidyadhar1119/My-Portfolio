import { MapPin, ArrowRight, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">

        {/* Removed the 'Who am I?' section-tag to keep it clean and minimal */}
        <div className="section-header reveal">
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        </div>

        <div className="about-grid">

          {/* Left — Resume Preview */}
          <div className="about-avatar-wrap reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            {/* PDF Preview Container: Height increased to 560px for a realistic paper aspect ratio */}
            <div 
              className="resume-preview-container" 
              style={{ 
                width: '100%', 
                maxWidth: '400px',
                height: '560px', 
                borderRadius: '16px', 
                overflow: 'hidden',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)'
              }}
            >
              <iframe
                src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
                title="Vidyadhar Resume"
                width="100%"
                height="100%"
                style={{ border: 'none' }}
              />
            </div>
          </div>

          {/* Right — Content */}
          <div className="about-content reveal" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 className="about-greeting">Nice to meet you!</h3>

            <p className="about-text">
              I'm <strong>Vidyadhar</strong>, a Full-Stack Developer passionate about turning complex logic into clean, scalable web applications. 
            </p>
            
            <p className="about-text">
              I specialize in bridging the gap between engaging frontend interfaces and secure backends. Currently, I'm focused on developing a comprehensive e-commerce platform from the ground up, treating every architectural challenge like a logic puzzle.
            </p>
            
            <p className="about-text">
              When I'm not coding, I'm usually tackling math puzzles, exploring new tech, or researching fuel-efficient cars for my next long road trip.
            </p>

            <div className="about-facts">
              <div className="fact-card">
                <MapPin size={20} className="fact-icon" />
                <div>
                  <strong>Location</strong>
                  <p>{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Buttons grouped together side-by-side for a high-end UI feel */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '12px', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn btn-primary">
                Let's Connect <ArrowRight size={16} className="btn-arrow" />
              </a>
              <a href="/resume.pdf" download="Vidyadhar_Resume.pdf" className="btn btn-outline">
                <Download size={18} /> Download Resume
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}