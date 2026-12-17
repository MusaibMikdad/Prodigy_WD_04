import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ArrowDown,
  Copy,
  Check,
  X,
  Menu,
  FileText,
  Plus,
  Minus,
  LayoutGrid,
  List,
} from 'lucide-react';
import {
  PROFILE,
  STACK_MARQUEE,
  PROJECTS,
  PUBLICATIONS,
  SKILLS,
  JOURNEY,
} from './data.js';

const NAV = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'research', label: 'Research' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'research', label: 'Research' },
  { id: 'academic', label: 'Hardware' },
];

const SKILL_CAPSULES = [
  { logo: '/assets/img/skills/react.svg', level: '95%', name: 'React & Vite' },
  { logo: '/assets/img/skills/nextjs.svg', level: '90%', name: 'Next.js' },
  { logo: '/assets/img/skills/nodejs.svg', level: '90%', name: 'Node & Express' },
  { logo: '/assets/img/skills/nestjs.svg', level: '85%', name: 'NestJS' },
  { logo: '/assets/img/skills/python.svg', level: '92%', name: 'Python' },
  { logo: '/assets/img/skills/pytorch.svg', level: '88%', name: 'PyTorch' },
  { logo: '/assets/img/skills/yolo.svg', level: '90%', name: 'YOLOv5/7/8' },
  { logo: '/assets/img/skills/nlp.svg', level: '88%', name: 'LSTM & NLP' },
  { logo: '/assets/img/skills/mongodb.svg', level: '85%', name: 'MongoDB & SQL' },
  { logo: '/assets/img/skills/arduino.svg', level: '82%', name: 'Arduino & IoT' },
];

const CAPABILITIES = [
  {
    idx: '01',
    title: 'Full-Stack Web Engineering',
    summary:
      'Designing and shipping fast, responsive web applications with React, Vite, Next.js, Node.js, Express, NestJS, and MongoDB/SQL.',
    tags: ['React', 'Next.js', 'Node.js', 'NestJS', 'MongoDB'],
  },
  {
    idx: '02',
    title: 'Computer Vision & Object Detection',
    summary:
      'Training, benchmarking, and optimizing YOLOv5, YOLOv7, YOLOv8, and custom PyTorch detectors for aerial and urban imagery.',
    tags: ['PyTorch', 'YOLOv8', 'Drone Imagery', 'Custom Datasets'],
  },
  {
    idx: '03',
    title: 'NLP & Crisis Analytics',
    summary:
      'Building LSTM sequence models and hybrid Naive Bayes + kNN classifiers for disaster tweet recognition and emotion analysis.',
    tags: ['LSTM', 'NLP', 'Sentiment Analysis', 'Python'],
  },
  {
    idx: '04',
    title: 'IoT & Embedded Prototyping',
    summary:
      'Connecting physical sensors (flame, MQ-2 gas/smoke) with Arduino microcontrollers and Bluetooth mobile alerting.',
    tags: ['Arduino', 'MQ-2', 'Bluetooth', 'Embedded C'],
  },
];

const LINK_ORDER = ['live', 'ieee', 'springer', 'github', 'gdrive'];

const LINK_LABELS = {
  live: 'Live site',
  github: 'Source code',
  ieee: 'Read on IEEE',
  springer: 'Read on Springer',
  gdrive: 'Project doc',
};

const ease = [0.22, 1, 0.36, 1];

function useDhakaTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function Header({ active }) {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="tx-header">
        <div className="tx-header-inner">
          <button className="tx-logo" onClick={() => go('top')} aria-label="Back to top">
            M<span className="tx-logo-accent">i</span>kdad<span className="tx-logo-accent">.</span>
          </button>

          <nav className="tx-nav" aria-label="Primary navigation">
            {NAV.map((n) => (
              <button
                key={n.id}
                className={`tx-nav-link ${active === n.id ? 'is-active' : ''}`}
                onClick={() => go(n.id)}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="tx-header-actions">
            <a className="btn btn-orange tx-header-cta" href={`mailto:${PROFILE.email}`}>
              Let’s Talk <ArrowUpRight size={16} />
            </a>
            <button
              className="icon-btn tx-burger"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle navigation menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="tx-mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease }}
          >
            {NAV.map((n, i) => (
              <button key={n.id} className="tx-mobile-link" onClick={() => go(n.id)}>
                <span>{n.label}</span>
                <span className="orange">0{i + 1}</span>
              </button>
            ))}
            <a
              className="btn btn-orange"
              style={{ marginTop: 14 }}
              href={encodeURI(PROFILE.cv)}
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={16} /> Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const time = useDhakaTime();

  return (
    <section className="tx-hero" id="top">
      <div className="container">
        <div className="tx-hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="tx-hero-eyebrow">
              <span className="tx-live-dot" /> Hi there! Available for work &amp; research
            </span>

            <h1 className="tx-hero-title">
              I’m <span className="orange">{PROFILE.first}</span> {PROFILE.last}
            </h1>

            <p className="tx-hero-desc">{PROFILE.intro}</p>

            <div className="tx-hero-actions">
              <a className="btn btn-orange" href="#contact">
                Let’s Talk <ArrowUpRight size={16} />
              </a>
              <a
                className="btn btn-outline"
                href={encodeURI(PROFILE.cv)}
                target="_blank"
                rel="noreferrer"
              >
                Download CV <ArrowDown size={16} />
              </a>
            </div>

            <div className="tx-hero-meta">
              <span>
                Role: <strong>{PROFILE.role}</strong>
              </span>
              <span>
                Location: <strong>{PROFILE.location}</strong>
              </span>
              <span>
                Local time: <strong>{time} GMT+6</strong>
              </span>
            </div>
          </motion.div>

          <motion.div
            className="tx-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease, delay: 0.12 }}
          >
            <div className="tx-portrait-stage">
              <div className="tx-portrait-orbit" aria-hidden="true">
                <span className="tx-orbit-line" />
                <span className="tx-orbit-circle" />
              </div>
              <div className="tx-portrait-pill-back" aria-hidden="true" />
              <div className="tx-portrait-frame">
                <img src={PROFILE.portrait} alt={PROFILE.full} />
              </div>
            </div>

            <a href="#portfolio" className="tx-rotate-badge" aria-label="Explore projects">
              <svg viewBox="0 0 100 100" className="tx-rotate-svg" aria-hidden="true">
                <defs>
                  <path
                    id="circleText"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text fill="#0a0a0a" fontSize="10.2" fontWeight="800" letterSpacing="2.2">
                  <textPath href="#circleText">VIEW WORK • EXPLORE PROJECTS • </textPath>
                </text>
              </svg>
              <span className="tx-rotate-arrow">
                <ArrowUpRight size={22} />
              </span>
            </a>
          </motion.div>
        </div>

        <div className="tx-hero-watermark" aria-hidden="true">
          WEB &amp; AI ENGINEER
        </div>
      </div>
    </section>
  );
}

function SkillsMarquee() {
  const items = [...SKILL_CAPSULES, ...SKILL_CAPSULES];
  return (
    <section className="tx-skills" aria-label="Core skills">
      <div className="container tx-skills-head">
        <div>
          <span className="tx-eyebrow">My Stack</span>
          <h2 className="tx-section-title">
            Tools &amp; <span className="orange">Technologies</span>
          </h2>
        </div>
        <div className="tx-chips" style={{ maxWidth: 460, justifyContent: 'flex-end' }}>
          {STACK_MARQUEE.slice(0, 6).map((t) => (
            <span key={t} className="tx-chip">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="tx-skills-track-wrap">
        <div className="tx-skills-track">
          {items.map((s, i) => (
            <div className="tx-skill-capsule" key={`${s.name}-${i}`}>
              <span className="tx-skill-icon">
                <img src={s.logo} alt={s.name} />
              </span>
              <span className="tx-skill-level">{s.level}</span>
              <span className="tx-skill-name">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="tx-about" id="about">
      <div className="container tx-about-grid">
        <div>
          <span className="tx-eyebrow">About Me</span>
          <h2 className="tx-section-title">
            Models that see, <span className="orange">apps that ship.</span>
          </h2>
          <p className="tx-about-lead">
            I’m Musaib, a Computer Science &amp; Engineering graduate from BRAC University who
            works where machine learning meets the modern web.
          </p>
          <p className="tx-about-body">
            My research covers detecting infrastructure in drone imagery and reading crisis signals
            in social media. On the product side I build React, Next.js, and Node applications that
            are fast, responsive, and pleasant to use—taking models out of notebooks and putting
            them in front of real users.
          </p>

          <div className="tx-stats-row">
            <div className="tx-stat-card">
              <div className="tx-stat-num">2</div>
              <div className="tx-stat-label">Peer-reviewed papers · IEEE &amp; Springer</div>
            </div>
            <div className="tx-stat-card">
              <div className="tx-stat-num">10+</div>
              <div className="tx-stat-label">Projects shipped across web, ML &amp; IoT</div>
            </div>
            <div className="tx-stat-card">
              <div className="tx-stat-num">BSc</div>
              <div className="tx-stat-label">CSE Graduate · BRAC University</div>
            </div>
          </div>

          <div className="tx-skill-groups">
            {SKILLS.map((group) => (
              <div key={group.group}>
                <div className="tx-skill-group-title">{group.group}</div>
                <div className="tx-chips">
                  {group.items.map((item) => (
                    <span key={item} className="tx-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tx-about-photo">
          <img src={PROFILE.portraitAlt} alt="Musaib Ibn Habib Mikdad" />
          <div className="tx-about-badge">
            <div>
              <div style={{ fontWeight: 700, fontFamily: 'var(--ff-syne)' }}>{PROFILE.full}</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {PROFILE.role} · {PROFILE.location}
              </div>
            </div>
            <a
              className="btn btn-orange"
              style={{ padding: '10px 18px', fontSize: '0.84rem' }}
              href={encodeURI(PROFILE.cv)}
              target="_blank"
              rel="noreferrer"
            >
              CV <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const shown = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterTag === filter);

  return (
    <section className="tx-projects" id="portfolio">
      <div className="container">
        <div className="tx-projects-top">
          <div>
            <span className="tx-eyebrow">Portfolio</span>
            <h2 className="tx-section-title">
              Latest <span className="orange">Projects</span>
            </h2>
          </div>

          <div className="tx-projects-controls">
            <div className="tx-filters" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => {
                const count =
                  f.id === 'all'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.filterTag === f.id).length;
                return (
                  <button
                    key={f.id}
                    role="tab"
                    aria-selected={filter === f.id}
                    className={`tx-filter-btn ${filter === f.id ? 'is-active' : ''}`}
                    onClick={() => setFilter(f.id)}
                  >
                    {f.label} <span>({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="tx-view-toggle" role="group" aria-label="Project layout">
              <button
                type="button"
                className={`tx-view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                className={`tx-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className={viewMode === 'list' ? 'tx-projects-list' : 'tx-projects-grid'}>
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article
                layout
                key={p.id}
                className="tx-project-card"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease }}
              >
                <button
                  className="tx-project-thumb"
                  onClick={() => onOpen(p)}
                  aria-label={`View ${p.title}`}
                  style={{ width: '100%' }}
                >
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <span className="tx-project-view-pill">
                    View <ArrowUpRight size={14} />
                  </span>
                </button>

                <div className="tx-project-body">
                  <div className="tx-project-meta">
                    <span>{p.category}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="tx-project-title">{p.title}</h3>
                  <p className="tx-project-sub">{p.subtitle}</p>
                  <div className="tx-project-footer">
                    <div className="tx-chips">
                      {p.stack.slice(0, 3).map((s) => (
                        <span key={s} className="tx-chip">
                          {s}
                        </span>
                      ))}
                    </div>
                    <button className="btn btn-dark" onClick={() => onOpen(p)}>
                      Details <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ResearchAndServices() {
  const [openIdx, setOpenIdx] = useState('01');

  return (
    <section className="tx-services" id="research">
      <div className="container">
        <span className="tx-eyebrow">Capabilities &amp; Research</span>
        <h2 className="tx-section-title">
          What I <span className="orange">Build &amp; Publish</span>
        </h2>

        <div className="tx-service-list">
          {CAPABILITIES.map((c) => {
            const isOpen = openIdx === c.idx;
            return (
              <div className="tx-service-row" key={c.idx}>
                <button
                  className="tx-service-trigger"
                  onClick={() => setOpenIdx(isOpen ? '' : c.idx)}
                  aria-expanded={isOpen}
                >
                  <span className="tx-service-idx">{c.idx}</span>
                  <span className="tx-service-title">{c.title}</span>
                  <span className="icon-btn" aria-hidden="true">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="tx-service-panel">
                        <p style={{ color: 'var(--text-muted)', maxWidth: 680 }}>{c.summary}</p>
                        <div className="tx-chips">
                          {c.tags.map((t) => (
                            <span key={t} className="tx-chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="tx-pubs-grid">
          {PUBLICATIONS.map((pub) => (
            <a
              key={pub.href}
              href={pub.href}
              target="_blank"
              rel="noreferrer"
              className="tx-pub-card"
            >
              <div className="tx-pub-top">
                <span className="tx-pub-venue">{pub.venue}</span>
                <ArrowUpRight size={20} className="orange" />
              </div>
              <div className="tx-pub-title">{pub.title}</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>{pub.note}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="tx-journey" id="journey">
      <div className="container">
        <span className="tx-eyebrow">Experience &amp; Education</span>
        <h2 className="tx-section-title">
          My <span className="orange">Journey</span>
        </h2>

        <ol className="tx-journey-list">
          {JOURNEY.map((j) => (
            <li key={j.what} className="tx-journey-row">
              <span className="tx-journey-when">{j.when}</span>
              <div>
                <div className="tx-journey-what">{j.what}</div>
                <div className="tx-journey-where">{j.where}</div>
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                {j.note || ''}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const marqueeItems = Array.from({ length: 6 }, () => ({
    email: PROFILE.email,
    phone: PROFILE.phone,
  }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Name: form.name,
          Email: form.email,
          Message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success === true || data.success === 'true') {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <section className="tx-contact" id="contact">
      <div className="tx-contact-marquee" aria-hidden="true">
        <div className="tx-contact-track">
          {marqueeItems.map((m, i) => (
            <span key={i} className="tx-contact-marquee-item">
              {m.email} <span className="orange">_</span> {m.phone}{' '}
              <span className="orange">_</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container tx-contact-grid">
        <div>
          <span className="tx-eyebrow">Contact</span>
          <h2 className="tx-section-title">
            Let’s <span className="orange">Contact!</span>
          </h2>
          <p style={{ marginTop: 18, color: 'var(--text-muted)', maxWidth: 460 }}>
            I’m always open to discussing new full-stack projects, AI/ML engineering roles, or
            research collaborations.
          </p>

          <button className="tx-email-btn" onClick={copyEmail}>
            <span>{PROFILE.email}</span>
            <span className="orange">{copied ? <Check size={18} /> : <Copy size={18} />}</span>
          </button>
          <div style={{ marginTop: 8, fontSize: '0.82rem', color: 'var(--text-dim)' }}>
            {copied ? 'Copied to clipboard!' : 'Click to copy email'}
          </div>

          <div className="tx-contact-info">
            <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            <span>{PROFILE.location}</span>
          </div>

          <div className="tx-socials">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="tx-social-pill"
              >
                {s.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>

        <form className="tx-form" onSubmit={submit}>
          <div className="tx-field">
            <label htmlFor="c-name">Name</label>
            <input
              id="c-name"
              name="name"
              required
              value={form.name}
              onChange={update}
              placeholder="Your name"
            />
          </div>
          <div className="tx-field">
            <label htmlFor="c-email">Email</label>
            <input
              id="c-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={update}
              placeholder="you@company.com"
            />
          </div>
          <div className="tx-field">
            <label htmlFor="c-msg">Message</label>
            <textarea
              id="c-msg"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={update}
              placeholder="Tell me about the project or role"
            />
          </div>
          <button
            className="btn btn-orange"
            type="submit"
            disabled={status === 'sending'}
            style={{ width: '100%' }}
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'} <ArrowUpRight size={16} />
          </button>
          {status === 'sent' && (
            <p className="tx-form-note ok">Thanks, your message is on its way.</p>
          )}
          {status === 'error' && (
            <p className="tx-form-note err">
              That didn’t send. Please email me directly at {PROFILE.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="tx-footer">
      <div className="tx-footer-inner">
        <span className="tx-logo" style={{ fontSize: '1.25rem' }}>
          M<span className="tx-logo-accent">i</span>kdad<span className="tx-logo-accent">.</span>
        </span>
        <span>
          © {new Date().getFullYear()} {PROFILE.full} — All rights reserved.
        </span>
        <button
          className="tx-nav-link"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.article
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
              <X size={16} />
            </button>
            <div className="modal-img">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="modal-body">
              <span className="tx-eyebrow" style={{ marginBottom: 0 }}>
                {project.category} · {project.duration}
              </span>
              <h3 className="modal-title">{project.title}</h3>
              <div className="tx-chips">
                {project.stack.map((s) => (
                  <span className="tx-chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              {project.description.map((d, i) => (
                <p key={i} style={{ color: 'var(--text-muted)' }}>
                  {d}
                </p>
              ))}
              {project.links && (
                <div className="modal-links">
                  {LINK_ORDER.filter((k) => project.links[k])
                    .map((k) => [k, project.links[k]])
                    .map(([k, href], i) => (
                      <a
                        key={k}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className={`btn ${i === 0 ? 'btn-orange' : 'btn-outline'}`}
                      >
                        {LINK_LABELS[k] || k} <ArrowUpRight size={15} />
                      </a>
                    ))}
                </div>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [project, setProject] = useState(null);
  const [active, setActive] = useState('top');

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header active={active} />
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <Portfolio onOpen={setProject} />
        <ResearchAndServices />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={project} onClose={() => setProject(null)} />
    </>
  );
}
