import { Palette, Server, Zap, type LucideIcon } from 'lucide-react';
import { skillCategories, techIcons } from '../data/portfolio';

const iconMap: Record<string, LucideIcon> = { Palette, Server, Zap };

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">

        <div className="section-header reveal">
          <span className="section-tag">Technical Proficiency</span>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h2>
        </div>

        {/* Category cards */}
        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <div className="skill-category reveal" key={category.title}>
                <h3 className="skill-cat-title">
                  {Icon && <Icon size={18} />}
                  {category.title}
                </h3>
                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span className="skill-tag" key={skill.name}>{skill.name}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech icons */}
        <div className="tech-icons reveal">
          <h3 className="tech-icons-title">Technologies I Work With</h3>
          <div className="icon-grid">
            {techIcons.map((tech) => (
              <div className="tech-icon-card" key={tech.name} title={tech.name}>
                <i className={tech.iconClass} />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}