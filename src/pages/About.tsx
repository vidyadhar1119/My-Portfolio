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
            
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              title="Click to view full resume"
              style={{ width: '100%', maxWidth: '400px', cursor: 'pointer', display: 'block' }}
            >
              {/* The Container acting as the clipping mask */}
              <div 
                className="resume-preview-container" 
                style={{ 
                  position: 'relative', /* Anchors the absolute iframe and the invisible click layer */
                  width: '100%', 
                  height: '560px', 
                  borderRadius: '16px', 
                  overflow: 'hidden', 
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface)',
                  display: 'flex',
                  justifyContent: 'center',
                  transition: 'border-color var(--transition), box-shadow var(--transition)'
                }}
                // This makes the card border softly glow when hovered over, signaling it's clickable!
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.boxShadow = '0 12px 30px var(--glow2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <iframe
                  src="/resume.pdf#toolbar=0&navpanes=0&view=FitH"
                  title="Vidyadhar Resume"
                  style={{ 
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: 'calc(100% + 50px)', 
                    height: '100%', 
                    border: 'none', 
                    pointerEvents: 'none',
                    maxWidth: 'none'
                  }}
                />

                {/* Invisible layer sitting perfectly on top to guarantee the click catches */}
                <div 
                  style={{ 
                    position: 'absolute', 
                    inset: 0, 
                    zIndex: 10, 
                    background: 'transparent' 
                  }} 
                />
              </div>
            </a>
          </div>

          {/* Right — Content AND Buttons */}
          <div className="about-content reveal" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            
            {/* Slightly larger, brighter intro text to act as a hook */}
            <p className="about-text" style={{ fontSize: '1.05rem', color: 'var(--text)', marginBottom: '20px' }}>
              I'm <strong>Vidyadhar</strong>, a Full-Stack Developer focused on architecting secure, scalable, and high-performance web applications.
            </p>
            
            <p className="about-text" style={{ marginBottom: '32px' }}>
              I specialize in bridging the gap between intuitive frontend interfaces and robust backends, with a strong emphasis on proactive security monitoring and system-level defense. Currently, I am engineering a comprehensive healthcare platform from the ground up, ensuring sensitive medical data remains fully protected while delivering a seamless, pixel-perfect user experience.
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

            {/* BOTH Buttons grouped together here on the right side! */}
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