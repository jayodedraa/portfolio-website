import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowDown, Code2, Database, Layout, ArrowRight, Phone } from 'lucide-react';
import './App.css';
import p1Image from './assets/p1.png';

// --- Data ---
// To add a new project: copy one of the objects below and fill in the details.
// Each project has: id, title, description, tech (array), image, and links (array of {name, icon, url}).
const PROJECTS_DATA = [
  {
    id: 1,
    title: "Data Analytics Web Dashboard",
    description: "A Python-based dashboard that automatically cleans raw CSV files and generates interactive data visual reports instantly.",
    tech: ["Python", "Flask", "Pandas", "Plotly"],
    image: p1Image,
    links: [
      { name: "View Project", icon: <ArrowRight size={16} />, url: "https://data-analytics-dashboard-52ff.onrender.com" },
      { name: "GitHub", icon: <Github size={16} />, url: "https://github.com/jayodedraa/data-analytics-dashboard" }
    ]
  },
  // Add more projects here ↓
];

// --- Components ---

function AnimatedBackground() {
  return <div className="gradient-bg" />;
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">Jay Odedra</Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
          <Link to="/projects" className={`nav-link ${location.pathname === '/projects' ? 'active' : ''}`}>Projects</Link>
          <Link to="/contact" className="nav-cta">Get Your Project Made</Link>
        </div>
      </div>
    </nav>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <div className="project-image">
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div className="project-placeholder">🖼 No Preview</div>
        )}
        <div className="project-image-overlay">
          <span className="overlay-label">View Project</span>
        </div>
        <span className="project-index-badge">0{index + 1}</span>
      </div>
      <div className="project-content">
        <div className="project-tech">
          {project.tech.map((t, i) => <span key={i} className="tech-tag">{t}</span>)}
        </div>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
        <div className="project-links">
          {project.links.map((link, j) => (
            <a key={j} href={link.url} target="_blank" rel="noopener noreferrer"
              className={`project-link ${j === 0 ? 'primary' : ''}`}>
              {link.icon} {link.name}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// --- Pages ---

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* ── Hero ── */}
      <section className="section hero">
        <div className="container">
          <div className="hero-content">
            {/* Role badge */}
            <motion.div
              className="role-badge"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <span className="role-dot" />
              Available for freelance work
            </motion.div>

            <motion.p
              className="greeting"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Hi, I'm
            </motion.p>
            <motion.h1
              className="name-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            >
              Jay Odedra
            </motion.h1>

            {/* Animated accent line */}
            <motion.div
              className="hero-role-line"
              initial={{ scaleX: 0, transformOrigin: "left" }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
            />

            <motion.p
              className="tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              A backend engineer specialized in building robust and scalable digital architectures.
              Currently focused on building efficient, secure, and reliable systems for complex web applications.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Link to="/contact" className="btn-primary">
                <Mail size={20} /> Let's Talk
              </Link>
              <Link to="/about" className="btn-secondary">
                More About Me
              </Link>
            </motion.div>

            <motion.div
              className="social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <a href="https://github.com/jayodedraa" target="_blank" rel="noopener noreferrer" className="social-icon">
                <Github size={22} />
              </a>
              <a href="https://www.linkedin.com/in/jayodedraa/" target="_blank" rel="noopener noreferrer" className="social-icon">
                <Linkedin size={22} />
              </a>
            </motion.div>
          </div>

          {/* Floating stats bar */}
          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
          >
            <div className="hero-stat-item">
              <span className="hero-stat-num">5+</span>
              <span className="hero-stat-label">Projects</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat-item">
              <span className="hero-stat-num">10+</span>
              <span className="hero-stat-label">Technologies</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat-item">
              <span className="hero-stat-num">6+</span>
              <span className="hero-stat-label">Years Coding</span>
            </div>
          </motion.div>

          <div className="scroll-indicator bounce-arrow">
            <ArrowDown size={32} />
          </div>
        </div>
      </section>

      {/* ── Featured Work ── */}
      <section className="section featured-work">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="section-title">Explore My Work</h3>
              <p className="section-subtitle">A selection of projects I've built and shipped.</p>
            </div>
            <Link to="/projects" className="section-link">
              View All <ArrowRight size={18} />
            </Link>
          </motion.div>

          <div className="projects-grid">
            {PROJECTS_DATA.slice(0, 2).map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

const SPECIALTIES = [
  {
    icon: "⚙️",
    title: "Backend Engineering",
    desc: "Building robust REST APIs, authentication systems, and server-side logic with Node.js, Django, and Express.",
    color: "#ff2d55",
  },
  {
    icon: "🗄️",
    title: "Database Design",
    desc: "Designing efficient schemas and queries across relational (MySQL, MSSQL) and NoSQL (MongoDB, Firebase) databases.",
    color: "#5856d6",
  },
  {
    icon: "📊",
    title: "Data Visualization",
    desc: "Transforming raw data into interactive dashboards and visual reports using Python, Plotly, and Pandas.",
    color: "#30d0c4",
  },
  {
    icon: "📱",
    title: "Mobile Development",
    desc: "Cross-platform mobile apps with Flutter and Dart, connecting to backend services seamlessly.",
    color: "#ff9500",
  },
];

const TECH_CATEGORIES = [
  {
    label: "Languages",
    color: "#ff2d55",
    items: ["C", "Java", "Python", "PHP", "ASP.Net", "Dart"],
  },
  {
    label: "Web",
    color: "#5856d6",
    items: ["Node.js", "Django", "Express.js", "React.js", "HTML", "CSS", "JavaScript", "Bootstrap"],
  },
  {
    label: "Mobile",
    color: "#30d0c4",
    items: ["Flutter"],
  },
  {
    label: "Databases",
    color: "#ff9500",
    items: ["MySQL", "MSSQL", "Firebase", "MongoDB"],
  },
  {
    label: "Tools",
    color: "#0071e3",
    items: ["VS Code", "Visual Studio", "Android Studio", "Microsoft Office"],
  },
];

function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="page-container container"
    >
      {/* ── Header ── */}
      <div className="about-header">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="about-avatar"
        >
          JO
        </motion.div>
        <div>
          <h2 className="section-title">Jay Odedra</h2>
          <p className="about-subtitle">CS Student &amp; Full-Stack Developer</p>
        </div>
      </div>

      {/* ── Bio card ── */}
      <motion.div
        className="bio-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <p>
          I'm a Computer Science student with a strong interest in full-stack web development and
          data-driven applications. I build modern web apps using React, Node.js, Express, and
          MongoDB — focused on creating practical, user-centric solutions. I enjoy crafting
          authentication systems, dashboards, and data-visualization tools, and I'm passionate
          about continuously picking up new technologies.
        </p>
        <div className="bio-stats">
          <div className="bio-stat">
            <span className="stat-number">5+</span>
            <span className="stat-label">Projects Built</span>
          </div>
          <div className="bio-stat">
            <span className="stat-number">10+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="bio-stat">
            <span className="stat-number">6+</span>
            <span className="stat-label">Years Coding</span>
          </div>
        </div>
      </motion.div>

      {/* ── What I Do ── */}
      <div className="specialties-header">
        <h3 className="sub-section-title">What I Do</h3>
      </div>
      <div className="specialties-grid">
        {SPECIALTIES.map((s, i) => (
          <motion.div
            key={s.title}
            className="specialty-card"
            style={{ "--card-accent": s.color }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
          >
            <span className="specialty-icon">{s.icon}</span>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* ── Tech Stack ── */}
      <div className="specialties-header">
        <h3 className="sub-section-title">Tech Stack</h3>
      </div>
      <div className="tech-stack-new">
        {TECH_CATEGORIES.map((cat, ci) => (
          <motion.div
            key={cat.label}
            className="tech-cat-row"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + ci * 0.07, duration: 0.5 }}
          >
            <span className="tech-cat-label" style={{ color: cat.color }}>
              {cat.label}
            </span>
            <div className="tech-pills">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="tech-pill"
                  style={{ "--pill-color": cat.color }}
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function AllProjectsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="page-container container"
    >
      {/* Page header */}
      <div className="projects-page-header">
        <div>
          <p className="greeting" style={{ marginBottom: '0.5rem' }}>Portfolio</p>
          <h2 className="section-title gradient-heading">All Projects</h2>
          <p className="tagline" style={{ marginBottom: 0, marginTop: '1rem' }}>
            Things I've designed, built, and shipped — each one a learning experience.
          </p>
        </div>
        <span className="project-count-badge">{PROJECTS_DATA.length} Project{PROJECTS_DATA.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="projects-grid">
        {PROJECTS_DATA.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </motion.div>
  );
}

function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="page-container container contact-container"
    >
      <div className="section-header" style={{ justifyContent: 'center' }}>
        <h2 className="section-title">Let's Work Together</h2>
      </div>
      <p className="tagline" style={{ textAlign: 'center', margin: '0 auto' }}>
        Have a project in mind or just want to say hi? My inbox is always open.
      </p>

      <div className="contact-info">
        <div className="contact-card">
          <Phone size={36} color="var(--accent-color)" />
          <h3>Call Me</h3>
          <a href="tel:9265229783" className="contact-link">9265229783</a>
        </div>
        <div className="contact-card">
          <Mail size={36} color="var(--accent-color)" />
          <h3>Email Me</h3>
          <a href="mailto:jayodedraa8@gmail.com" className="contact-link">jayodedraa8@gmail.com</a>
        </div>
      </div>
    </motion.div>
  );
}

// --- Main App ---

function LocationProvider({ children }) {
  return <AnimatePresence mode="wait">{children}</AnimatePresence>;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <LocationProvider>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<AllProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </LocationProvider>
  );
}

function App() {
  return (
    <Router>
      <AnimatedBackground />
      <div className="app-content">
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
