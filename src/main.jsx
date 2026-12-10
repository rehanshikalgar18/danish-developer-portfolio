import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone,
  Terminal, Code2, Database, BrainCircuit, Menu, ExternalLink
} from "lucide-react";
import "./style.css";

const skills = [
  { name: "Python", group: "Programming", level: "Working knowledge" },
  { name: "SQL / MySQL", group: "Data", level: "Working knowledge" },
  { name: "JavaScript", group: "Programming", level: "Fundamentals" },
  { name: "Pandas & NumPy", group: "Data", level: "Working knowledge" },
  { name: "Machine Learning", group: "Data & AI", level: "Project experience" },
  { name: "Streamlit", group: "Frameworks", level: "Project experience" },
  { name: "Flask & Django", group: "Frameworks", level: "Fundamentals" },
  { name: "Git & GitHub", group: "Tools", level: "Project use" },
];

const projects = [
  {
    number: "01",
    name: "MailShield AI",
    type: "EMAIL SECURITY · MACHINE LEARNING",
    description: "A Python-based application for identifying spam and phishing emails, checking URL reputation, and presenting scan results through a Streamlit interface.",
    stack: ["Python", "Streamlit", "TF-IDF", "Multinomial Naive Bayes", "VirusTotal API"],
    url: "https://github.com/rehanshikalgar18/MailShield-AI",
    icon: "shield",
  },
  {
    number: "02",
    name: "Cancer Detection System",
    type: "MACHINE LEARNING · HEALTHCARE",
    description: "A machine-learning project focused on cancer detection. Explore the repository for the implementation, dataset, and technical details.",
    stack: ["Python", "Machine Learning"],
    url: "https://github.com/rehanshikalgar18/Cancer-Detection-System",
    icon: "brain",
  },
];

function App() {
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="nav wrap">
        <a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>DANISH SHIKALGAR</span></a>
        <nav>
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="mailto:shikalgardanish17@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
      </header>

      <main>
        <section id="home" className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Building with<br/><span>code & curiosity.</span></h1>
            <p className="hero-lead">I'm <strong>Danish Shikalgar</strong> — a Python Developer and aspiring Data Analyst focused on practical software, data, and machine-learning projects.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore projects <ArrowUpRight size={17}/></a>
              <a className="button secondary" href="mailto:shikalgardanish17@gmail.com">Get in touch <ArrowDownRight size={17}/></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/rehanshikalgar18" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href="https://www.linkedin.com/in/danish-shikalgar-93a98a289/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            </div>
          </div>
          <div className="terminal-card">
            <div className="terminal-top"><div className="traffic"><i/><i/><i/></div><span>danish@portfolio:~</span><Terminal size={15}/></div>
            <div className="terminal-body">
              <div className="terminal-muted"># A little about what I do</div>
              <p><b>const</b> developer = {"{"}</p>
              <p className="indent"><span>name</span>: <em>"Danish Shikalgar"</em>,</p>
              <p className="indent"><span>focus</span>: <em>"Python + Data"</em>,</p>
              <p className="indent"><span>building</span>: [</p>
              <p className="indent2"><em>"Useful applications"</em>,</p>
              <p className="indent2"><em>"Data-driven solutions"</em></p>
              <p className="indent">],</p>
              <p className="indent"><span>mindset</span>: <em>"Learn. Build. Improve."</em></p>
              <p>{"};"}</p>
              <div className="terminal-bottom"><span className="prompt">➜</span> <span className="typing">ready_to_build()</span><span className="cursor"/></div>
            </div>
            <div className="terminal-foot"><span><span className="tiny-green"/> SYSTEM ONLINE</span><span>PYTHON · DATA · AI</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section id="about" className="section wrap">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="section-grid">
            <h2>Curious by nature.<br/><span>Practical by design.</span></h2>
            <div className="about-text">
              <p>I'm a Computer Science & Engineering student interested in Python development, data analysis, and machine learning. I enjoy turning concepts into working projects and learning through hands-on implementation.</p>
              <p>My portfolio highlights selected projects and the technologies I've worked with. I'm focused on strengthening my fundamentals and building solutions that are useful, understandable, and maintainable.</p>
              <div className="about-meta">
                <div><span>EDUCATION</span><strong>B.Tech · Computer Science & Engineering</strong></div>
                <div><span>EXPECTED GRADUATION</span><strong>2027</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section wrap">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading"><h2>Skills & technologies</h2><p>A snapshot of tools and concepts I've studied or used in projects.</p></div>
          <div className="skills-grid">
            {skills.map((skill, i) => <div className="skill-card" key={skill.name}>
              <div className="skill-index">0{i+1}</div><div><h3>{skill.name}</h3><span>{skill.group}</span></div><small>{skill.level}</small>
            </div>)}
          </div>
        </section>

        <section id="projects" className="section wrap">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading project-heading"><div><h2>Projects that<br/><span>make ideas tangible.</span></h2></div><p>Two selected projects. Open the repositories to review the code and implementation details.</p></div>
          <div className="projects-list">
            {projects.map((project) => <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
              <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} GitHub repository`}><Github size={21}/><span>View repository</span><ArrowUpRight size={17}/></a>
            </article>)}
          </div>
        </section>

        <section className="section wrap education-section">
          <div className="section-kicker">04 / EDUCATION</div>
          <div className="education-card">
            <div className="edu-icon"><Code2 size={22}/></div>
            <div><span className="project-type">2023 — 2027 · EXPECTED</span><h3>B.Tech in Computer Science & Engineering</h3><p>Ashokrao Mane Group of Institutions · Vathar, Kolhapur</p></div>
            <span className="edu-status">UNDERGRADUATE</span>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="wrap contact-inner">
            <div className="section-kicker">05 / CONTACT</div>
            <h2>Have an opportunity<br/>or an idea? <span>Let's connect.</span></h2>
            <p>Reach out for entry-level opportunities, collaboration, or a conversation about technology.</p>
            <div className="contact-links">
              <a href="mailto:shikalgardanish17@gmail.com"><Mail size={18}/><span>shikalgardanish17@gmail.com</span><ArrowUpRight size={16}/></a>
              <a href="tel:+919673998686"><Phone size={18}/><span>+91 96739 98686</span><ArrowUpRight size={16}/></a>
              <a href="https://www.linkedin.com/in/danish-shikalgar-93a98a289/" target="_blank" rel="noreferrer"><Linkedin size={18}/><span>LinkedIn profile</span><ArrowUpRight size={16}/></a>
              <a href="https://github.com/rehanshikalgar18" target="_blank" rel="noreferrer"><Github size={18}/><span>GitHub profile</span><ArrowUpRight size={16}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>DANISH SHIKALGAR</span></a><span>Designed & built with care · © {new Date().getFullYear()}</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
