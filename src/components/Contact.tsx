import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Replace this URL with the actual one Formspree gives you
      const response = await fetch("https://formspree.io/f/mkoazbgq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message
        })
      });

      if (response.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' }); // Clears the form
        setTimeout(() => setStatus('idle'), 5000);     // Resets the button after 5 seconds
      } else {
        alert("Oops! There was a problem submitting your form. Please try emailing me directly.");
        setStatus('idle');
      }
    } catch (error) {
      console.error("Form submission failed:", error);
      alert("Oops! Network error. Please try emailing me directly.");
      setStatus('idle');
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">

        <div className="section-header reveal">
          <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
          <p className="section-subtitle">
            Have a project idea, a question, or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">

          {/* Left — info */}
          <div className="contact-info reveal">
            <a href={`mailto:${personalInfo.email}`} className="contact-card">
              <Mail size={22} className="contact-icon" />
              <div>
                <strong>Email</strong>
                <p>{personalInfo.email}</p>
              </div>
            </a>

            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-card">
              <FaGithub size={22} className="contact-icon" />
              <div>
                <strong>GitHub</strong>
                <p>{personalInfo.github.replace('https://', '')}</p>
              </div>
            </a>

            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card">
              <FaLinkedin size={22} className="contact-icon" />
              <div>
                <strong>LinkedIn</strong>
                <p>{personalInfo.linkedin.replace('https://', '')}</p>
              </div>
            </a>

            <div className="social-row">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
                <FaGithub size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Right — form */}
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-msg">Message</label>
              <textarea
                id="contact-msg"
                name="message"
                rows={5}
                placeholder="Hey Vidya, I wanted to..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary full-width"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                'Sending...'
              ) : status === 'sent' ? (
                '✅ Message Sent!'
              ) : (
                <><Send size={16} /> Send Message</>
              )}
            </button>

            {status === 'sent' && (
              <p className="form-note" style={{ color: '#4ade80' }}>
                Thanks! I'll get back to you soon.
              </p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
}