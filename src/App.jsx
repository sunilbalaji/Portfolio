import { useState, useEffect } from "react";
import "./App.css";

const SKILL_GROUPS = [
  {
    category: "Languages",
    items: [
      { name: "Python", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "Java", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "C++", level: "Intermediate", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "SQL", level: "Databases", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    category: "Web & Frontend",
    items: [
      { name: "HTML5", level: "Core", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", level: "Core", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "React", level: "Learning", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    ],
  },
  {
    category: "Tools & Design",
    items: [
      { name: "Git", level: "Version Control", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", level: "Collaboration", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Figma", level: "UI Design", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Canva", level: "Graphics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
    ],
  },
];

const PROJECTS = [
  {
    title: "TORO Bus Application",
    shortDesc:
      "A smart transit application designed to simplify daily commuting with live route tracking, stop schedules, and cleaner trip planning for students and regular passengers.",
    fullDesc:
      "The TORO Bus Application was built to solve everyday commuting friction. Instead of relying on guesswork or static timetables, passengers can browse routes, check estimated arrival times, and plan trips more reliably. The interface focuses on clarity and fast mobile-friendly navigation so users can find their next bus in just a couple of taps.",
    features: [
      "Route & stop explorer with organized schedule views",
      "Clean, mobile-first layout for quick on-the-go checks",
      "Structured data design ready for live GPS integration",
    ],
    tech: ["React", "JavaScript", "CSS", "REST API"],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    link: "https://github.com/sunilbalaji",
  },
  {
    title: "Smart Crowd Monitoring System",
    shortDesc:
      "An intelligent monitoring solution that tracks and analyzes crowd density in real time to help organizers manage busy spaces safely and prevent overcrowding.",
    fullDesc:
      "Designed for campuses, transit hubs, and public events, the Smart Crowd Monitoring System analyzes people density across designated zones and surfaces clear status indicators. By turning raw count data into easy-to-read visual alerts, administrators can act early to redistribute foot traffic and maintain safer environments.",
    features: [
      "Real-time density estimation and zone-level tracking",
      "Threshold alerts to flag overcrowding early",
      "Dashboard-ready insights for safer space management",
    ],
    tech: ["Python", "OpenCV", "SQL", "Dashboard UI"],
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    link: "https://github.com/sunilbalaji",
  },
  {
    title: "Phishing Detection",
    shortDesc:
      "A cybersecurity tool built to inspect URLs and suspicious patterns, flagging potential phishing attempts before users share sensitive credentials.",
    fullDesc:
      "Phishing attacks remain one of the most common security threats online. This project analyzes URL characteristics, suspicious keywords, and structural anomalies to classify links as safe or potentially malicious. It helps everyday users pause and verify questionable websites before entering personal information.",
    features: [
      "Automated URL feature extraction and risk analysis",
      "Clear safe / suspicious classification feedback",
      "Focused on practical, everyday online safety",
    ],
    tech: ["Python", "Machine Learning", "Security", "Git"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    link: "https://github.com/sunilbalaji",
  },
];

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [activeSlide, setActiveSlide] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("sunilsiva958539@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSlide(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goToSlide = (sectionId) => {
    setActiveSlide(sectionId);
    setMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus(
      `Thanks, ${formData.name}! Your message has been received (demo mode).`
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="app-wrapper">
      {/* Navigation Bar */}
      <header className="navbar ref-navbar">
        <button className="logo ref-logo" onClick={() => goToSlide("home")}>
          <span className="ref-logo-mark">S</span>
          <span className="ref-logo-text">Sunil B</span>
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeSlide === item.id ? "active" : ""}`}
              onClick={() => goToSlide(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <a href="mailto:sunilsiva958539@gmail.com" className="ref-cv-btn">
            Contact Me ↓
          </a>
          <button
            className="icon-btn menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </header>

      {/* Main Single-Page Content */}
      <main className="slides-container">
        {/* Home Section */}
        <section id="home" className="slide ref-hero-slide">
          <div className="ref-glow ref-glow-pink" />
          <div className="ref-glow ref-glow-purple" />
          <div className="ref-glow ref-glow-blue" />

          <div className="ref-hero">
            {/* Left vertical social rail */}
            <div className="ref-social-rail">
              <a
                href="https://github.com/sunilbalaji"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>

              <a
                href="mailto:sunilsiva958539@gmail.com"
                aria-label="Email"
                title="Email"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              <button
                type="button"
                onClick={() => goToSlide("projects")}
                aria-label="Projects"
                title="View Projects"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </button>
            </div>

            {/* Center arch + portrait + green ribbon SVG */}
            <div className="ref-centerpiece">
              <div className="ref-arch">
                <img
                  src={`${import.meta.env.BASE_URL}pic.png`}
                  alt="SUNIL B"
                  className="ref-portrait"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="ref-portrait-fallback">SB</span>
              </div>

              <svg
                className="ref-ribbon"
                viewBox="0 0 360 320"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M42 275 C10 215, 78 210, 62 280 C165 260, 295 225, 292 175 C288 125, 70 155, 58 118 C48 85, 240 60, 295 100 C335 128, 305 180, 265 162"
                  stroke="#1f8a70"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>

              <button
                type="button"
                className="ref-talk-badge"
                onClick={() => goToSlide("contact")}
                aria-label="Let's talk"
              >
                <svg viewBox="0 0 120 120" className="ref-talk-svg">
                  <defs>
                    <path
                      id="talkCircle"
                      d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text fontSize="11.5" fontWeight="600" letterSpacing="2">
                    <textPath href="#talkCircle" startOffset="6%">
                      COME ON LET&apos;S TALK •
                    </textPath>
                  </text>
                </svg>
                <span className="ref-talk-dot" />
              </button>
            </div>

            <div className="ref-hero-heading">
              <h1 className="ref-name">Sunil B</h1>
              <p className="ref-subtitle">
                CSE STUDENT <span>//</span> ASPIRING DEVELOPER
              </p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="slide ref-about-slide">
          <div className="ref-about-top">
            <div className="ref-about-heading">
              <h2 className="ref-about-title">ABOUT ME</h2>
              <span className="ref-about-tag">[CSE STUDENT · VCET]</span>
            </div>

            <div className="ref-about-bio">
              <p>
                I&apos;m a Computer Science and Engineering student at{" "}
                <strong>VCET</strong> who loves turning real-world problems into
                clean, practical software. From transit apps and crowd
                monitoring to cybersecurity tools, I enjoy building interfaces
                that feel simple and fast.
              </p>
              <p>
                With a focus on clean layout and structured code, I combine
                languages like Python, Java, and C++ with modern frontend tools
                like React to create projects that are both functional and
                thoughtfully designed.
              </p>
            </div>
          </div>

          <div className="ref-about-stats">
            <div className="ref-stats-col">
              <div className="ref-stat-card">
                <span className="ref-stat-value">3+</span>
                <span className="ref-stat-label">Core Projects</span>
              </div>
              <div className="ref-stat-card">
                <span className="ref-stat-value">10+</span>
                <span className="ref-stat-label">Languages &amp; Tools</span>
              </div>
              <div className="ref-stat-card">
                <span className="ref-stat-value">VCET</span>
                <span className="ref-stat-label">B.E. CSE</span>
              </div>
            </div>

            <div className="ref-stats-col ref-stats-col-offset">
              <div className="ref-stat-card">
                <span className="ref-stat-value">Open</span>
                <span className="ref-stat-label">For Internships</span>
              </div>
              <div className="ref-stat-card">
                <span className="ref-stat-value">3</span>
                <span className="ref-stat-label">Focus Areas</span>
              </div>
              <div className="ref-stat-card">
                <span className="ref-stat-value">2026</span>
                <span className="ref-stat-label">Active Builder</span>
              </div>
            </div>
          </div>

          <div className="ref-approach">
            <h3 className="ref-approach-title">MY APPROACH</h3>
            <div className="focus-grid">
              <div className="focus-card">
                <span className="focus-icon">💻</span>
                <h4>Web Development</h4>
                <p>Building responsive, minimalist interfaces with React, HTML, and CSS.</p>
              </div>
              <div className="focus-card">
                <span className="focus-icon">⚙️</span>
                <h4>Problem Solving</h4>
                <p>Writing structured code in Python, Java, and C++ with SQL backends.</p>
              </div>
              <div className="focus-card">
                <span className="focus-icon">🛡️</span>
                <h4>Practical Tech</h4>
                <p>Exploring security, smart monitoring, and user-focused app design.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="slide">
          <h2>Skills &amp; Tools</h2>
          <p className="section-intro">
            Technologies, languages, and design tools I use to build and ship projects.
          </p>

          <div className="skills-categories">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="skill-group">
                <h3 className="skill-group-title">{group.category}</h3>
                <div className="skills-grid">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="skill-card">
                      <div className="skill-icon-wrap">
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className={`skill-icon ${skill.name === "GitHub" ? "invert-on-dark" : ""}`}
                        />
                      </div>
                      <div className="skill-info">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="slide ref-projects-slide">
          <div className="ref-projects-top">
            <div className="ref-about-heading">
              <h2 className="ref-about-title">PROJECTS</h2>
              <span className="ref-about-tag">
                [SELECTED WORK · 0{PROJECTS.length}]
              </span>
            </div>
            <p className="ref-projects-intro">
              Practical software built while exploring web development, computer
              vision, and cybersecurity. Click any project to inspect full details.
            </p>
          </div>

          <div className="ref-projects-grid">
            {PROJECTS.map((project, index) => (
              <article
                key={project.title}
                className={`ref-project-card ${index === 0 ? "ref-project-featured" : ""}`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="ref-project-img-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="ref-project-img"
                  />
                  <span className="ref-project-index">0{index + 1}</span>
                </div>

                <div className="ref-project-body">
                  <div className="ref-project-meta">
                    <span className="ref-project-label">
                      {index === 0 ? "Featured Project" : `Project 0${index + 1}`}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.shortDesc}</p>

                  <div className="tech-tags">
                    {project.tech.map((item) => (
                      <span key={item} className="ref-tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="ref-project-actions">
                    <button
                      type="button"
                      className="ref-project-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                    >
                      View Details →
                    </button>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-project-gh"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Details Modal */}
          {selectedProject && (
            <div
              className="modal-backdrop"
              onClick={() => setSelectedProject(null)}
            >
              <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                >
                  ✕
                </button>
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="modal-image"
                />
                <div className="modal-body">
                  <h3>{selectedProject.title}</h3>
                  <p className="modal-desc">{selectedProject.fullDesc}</p>

                  <h4>Key Highlights</h4>
                  <ul className="modal-features">
                    {selectedProject.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <div className="tech-tags">
                    {selectedProject.tech.map((item) => (
                      <span key={item} className="ref-tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="modal-actions">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      View on GitHub ↗
                    </a>
                    <button
                      className="btn btn-outline"
                      onClick={() => setSelectedProject(null)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Contact Section */}
        <section id="contact" className="slide">
          <h2>Contact</h2>
          <p className="section-intro">
            Have a project idea, collaboration, or internship opportunity? Drop a
            message or reach out directly.
          </p>

          <div className="contact-layout">
            <div className="contact-info">
              <div className="availability-badge">
                <span className="status-dot" />
                Open for Internships &amp; Collaborations
              </div>

              <div className="contact-card">
                <div className="contact-card-left">
                  <span className="contact-icon">✉️</span>
                  <div>
                    <h4>Email</h4>
                    <a href="mailto:sunilsiva958539@gmail.com">
                      sunilsiva958539@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={copyEmail}
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              <a
                href="https://github.com/sunilbalaji"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card contact-card-link"
              >
                <div className="contact-card-left">
                  <span className="contact-icon">💻</span>
                  <div>
                    <h4>GitHub</h4>
                    <span>github.com/sunilbalaji</span>
                  </div>
                </div>
                <span className="card-arrow">↗</span>
              </a>

              <div className="contact-card">
                <div className="contact-card-left">
                  <span className="contact-icon">📍</span>
                  <div>
                    <h4>Location</h4>
                    <span>Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form-card" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Arun Kumar"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  placeholder="Tell me about your project or opportunity..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Send Message →
              </button>

              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        © 2026 SUNIL B. Built with React &amp; Vite.
      </footer>
    </div>
  );
}