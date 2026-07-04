import { Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { navLinks, personalInfo } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-top">
          <a href="#home" className="nav-logo" onClick={(e) => scrollTo(e, '#home')}>
            &lt;Vidya /&gt;
          </a>

          <ul className="footer-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => scrollTo(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="footer-socials">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
              <FaGithub size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Built with <Heart size={13} className="heart-icon" /> by{' '}
            <strong>Vidya</strong> &copy; {year}
          </p>
          <p className="footer-motto">Code. Create. Ship. Repeat.</p>
        </div>

      </div>
    </footer>
  );
}