import { } from 'lucide-react';

// Added muted comments to fill the empty space on the right side
const codeSnippet = `<span class="c-keyword">const</span> <span class="c-var">developer</span> = {
  <span class="c-key">name</span>:    <span class="c-str">"Vidyadhar"</span>,
  <span class="c-key">role</span>:    <span class="c-str">"Full Stack Developer"</span>,
  <span class="c-key">stack</span>:   [<span class="c-str">"React"</span>, <span class="c-str">"Node.js"</span>, <span class="c-str">"Python"</span>],
  <span class="c-key">status</span>:  <span class="c-str">"open to work ✅"</span>,           
  <span class="c-key">motto</span>:   <span class="c-str">"Code. Create. Ship."</span>
};`;

export default function Hero() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="home">

      <div className="hero-bg">
        <div className="gradient-orb orb-1" />
        <div className="gradient-orb orb-2" />
        <div className="dot-grid" />
      </div>

      {/* FIX 3: Shifted the text column up slightly for perfect visual balance with the code window */}
      <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '60px' }}>
        <div className="hero-badge reveal" style={{ marginBottom: '24px', alignSelf: 'flex-start' }}>
          <span className="badge-dot" />
          Open to opportunities
        </div>

        {/* FIX 4: Tightened the gap between the title and the "Full Stack Developer" subtitle */}
        <h1 className="hero-title reveal" style={{ marginBottom: '8px' }}>
          Hi, I'm <span className="gradient-text">Vidyadhar</span>
        </h1>

        <div className="hero-tagline reveal">
          <span className="hero-subtitle">Full Stack Developer</span>
        </div>

        <p className="hero-desc reveal">
          I build production-ready web apps with clean React frontends,
          robust Node.js APIs, and Python backends that scale.
        </p>

        {/* FIX 1: Pushed the button down to give the paragraph some breathing room */}
        <div className="hero-btns reveal" style={{ marginTop: '32px' }}>
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => { e.preventDefault(); scrollTo('#projects'); }}
          >
            View Projects <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>

      <div className="hero-code reveal">
        {/* FIX 2: Wrapped the box tightly around the code and pushed it to the right */}
        <div className="code-window" style={{ maxWidth: '540px', marginLeft: 'auto' }}>
          <div className="code-header">
            <div className="code-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="code-title">vidyadhar.ts</span>
          </div>
          <pre className="code-body">
            <code dangerouslySetInnerHTML={{ __html: codeSnippet }} />
          </pre>
        </div>
      </div>

    </section>
  );
}