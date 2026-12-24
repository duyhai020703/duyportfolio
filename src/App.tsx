import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Lang,
  type ProjectCategory,
} from './data/portfolioData';
const ThreeScene = lazy(() => import('./components/ThreeScene'));

export default function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const cvDropdownRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || reducedMotion) {
      setTheme(nextTheme);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 560,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  // 1. Typing effect for hero role
  useEffect(() => {
    const roles = ['Full-stack (ReactJS / Node.js) & .NET Developer'];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timer: number;

    const tick = () => {
      const current = roles[roleIdx];
      if (!isDeleting) {
        charIdx += 1;
        setTypedRole(current.slice(0, charIdx));
        if (charIdx === current.length) {
          isDeleting = true;
          timer = window.setTimeout(tick, 1800);
          return;
        }
        timer = window.setTimeout(tick, 55);
      } else {
        charIdx -= 1;
        setTypedRole(current.slice(0, charIdx));
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timer = window.setTimeout(tick, 320);
          return;
        }
        timer = window.setTimeout(tick, 32);
      }
    };

    timer = window.setTimeout(tick, 200);
    return () => window.clearTimeout(timer);
  }, [lang]);

  // 2. Interactive mouse spotlight glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--mx', `${e.clientX}px`);
        spotlightRef.current.style.setProperty('--my', `${e.clientY}px`);
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. Interactive particle constellation background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    if (reducedMotion || isMobile) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };

    const count = Math.min(28, Math.floor((width * height) / 48000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.9,
    }));
    const linkDistSq = 120 * 120;
    const mouseDistSq = 145 * 145;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    const draw = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const dotColor = isDark ? 'rgba(56, 189, 248, 0.5)' : 'rgba(2, 136, 209, 0.4)';
      const lineRgb = isDark ? '56, 189, 248' : '2, 136, 209';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - distSq / linkDistSq) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mx = p.x - mouse.x;
        const my = p.y - mouse.y;
        const mDistSq = mx * mx + my * my;
        if (mDistSq < mouseDistSq) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - mDistSq / mouseDistSq) * 0.32})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [category]);

  useEffect(() => {
    if (!cvMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (cvDropdownRef.current && !cvDropdownRef.current.contains(e.target as Node)) {
        setCvMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCvMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [cvMenuOpen]);

  const filteredProjects =
    category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const t = {
    navExp: lang === 'vi' ? 'Kinh nghiệm' : 'Experience',
    navProj: lang === 'vi' ? 'Dự án' : 'Projects',
    navSkills: lang === 'vi' ? 'Kỹ năng' : 'Skills',
    navContact: lang === 'vi' ? 'Liên hệ' : 'Contact',
    badge:
      lang === 'vi'
        ? 'Sẵn sàng cho các cơ hội Full-stack & .NET'
        : 'Open to Full-stack & .NET Opportunities',
    viewProjects: lang === 'vi' ? 'Xem dự án' : 'View Projects',
    downloadCv: lang === 'vi' ? 'Tải CV (PDF)' : 'Download CV',
    cvVi: lang === 'vi' ? 'CV Tiếng Việt (PDF)' : 'Vietnamese CV (PDF)',
    cvEn: lang === 'vi' ? 'CV Tiếng Anh (PDF)' : 'English CV (PDF)',
    expTitle: lang === 'vi' ? 'Kinh nghiệm làm việc' : 'Work Experience',
    projTitle: lang === 'vi' ? 'Dự án tiêu biểu' : 'Featured Projects',
    skillsTitle: lang === 'vi' ? 'Kỹ năng kỹ thuật' : 'Technical Skills',
    eduTitle: lang === 'vi' ? 'Học vấn' : 'Education',
    contactTitle: lang === 'vi' ? 'Liên hệ' : 'Contact',
    filters: [
      { id: 'all' as const, label: lang === 'vi' ? 'Tất cả' : 'All' },
      { id: 'web' as const, label: lang === 'vi' ? 'Web & Migration' : 'Web & Migration' },
      { id: 'freelance' as const, label: lang === 'vi' ? 'Freelance' : 'Freelance' },
      { id: 'desktop_ai' as const, label: lang === 'vi' ? '.NET, 3D & AI' : '.NET, 3D & AI' },
    ],
  };

  const marqueeSkills = [
    'ReactJS',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Java Spring Boot',
    'ASP.NET Core',
    'PostgreSQL',
    'MySQL',
    'Docker',
    'Unity3D',
    'GraphQL',
    'RabbitMQ',
  ];

  return (
    <>
      <div className="ambient-bg" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
      <div ref={spotlightRef} className="mouse-spotlight" aria-hidden="true" />

      <header className="navbar">
        <div
          className="scroll-progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
        <div className="container nav-inner">
          <a href="#" className="brand">
            <span className="brand-dot" />
            <span>duyhai.dev</span>
          </a>

          <nav className="nav-links">
            <a href="#experience">{t.navExp}</a>
            <a href="#projects">{t.navProj}</a>
            <a href="#skills">{t.navSkills}</a>
            <a href="#contact">{t.navContact}</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
              aria-label="Toggle language"
            >
              <Languages size={15} />
              <span>{lang.toUpperCase()}</span>
            </button>
            <button
              type="button"
              className="icon-btn theme-toggle-btn"
              onClick={handleToggleTheme}
              aria-label="Toggle theme"
            >
              <span className="theme-icon-wrap" key={theme}>
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-floats" aria-hidden="true">
            <span className="float-chip mono chip-1">&lt;/&gt;</span>
            <span className="float-chip mono chip-2">{'{ }'}</span>
            <span className="float-chip mono chip-3">SQL</span>
            <span className="float-chip mono chip-4">API</span>
          </div>
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-anim hero-anim-1 gradient-flow">{PROFILE.name}</h1>
              <p className="hero-role hero-anim hero-anim-2 mono">
                <span>{typedRole}</span>
                <span className="typing-cursor" aria-hidden="true">|</span>
              </p>
              <p className="hero-summary hero-anim hero-anim-4">{PROFILE.summary[lang]}</p>

              <div className="hero-actions hero-anim hero-anim-5">
            <a href="#projects" className="btn-primary">
              <FolderGit2 size={16} />
              <span>{t.viewProjects}</span>
            </a>
            <div className="cv-dropdown" ref={cvDropdownRef}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCvMenuOpen((prev) => !prev)}
                aria-expanded={cvMenuOpen}
                aria-haspopup="menu"
              >
                <Download size={16} />
                <span>{t.downloadCv}</span>
                <ChevronDown size={14} className={cvMenuOpen ? 'chevron-open' : ''} />
              </button>
              {cvMenuOpen && (
                <div className="cv-menu" role="menu">
                  <a
                    href={PROFILE.cvFile}
                    target="_blank"
                    rel="noreferrer"
                    className="cv-menu-item"
                    role="menuitem"
                    onClick={() => setCvMenuOpen(false)}
                  >
                    <Download size={14} />
                    <span>{t.cvVi}</span>
                  </a>
                  <a
                    href={PROFILE.cvFileEn}
                    target="_blank"
                    rel="noreferrer"
                    className="cv-menu-item"
                    role="menuitem"
                    onClick={() => setCvMenuOpen(false)}
                  >
                    <Download size={14} />
                    <span>{t.cvEn}</span>
                  </a>
                </div>
              )}
            </div>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-secondary">
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
              </div>
            </div>
            <div className="hero-3d-wrap">
              <Suspense fallback={<div className="three-hero-scene" aria-hidden="true" />}>
                <ThreeScene theme={theme} />
              </Suspense>
            </div>
          </div>

          <div className="marquee-wrap hero-anim hero-anim-5" aria-label="Tech stack">
            <div className="marquee-track">
              {[...marqueeSkills, ...marqueeSkills].map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-item mono">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section reveal">
          <div className="section-header">
            <h2 className="section-title">
              <Briefcase size={22} />
              <span>{t.expTitle}</span>
            </h2>
          </div>

          <div className="exp-list">
            {EXPERIENCES.map((exp) => (
              <article key={exp.company} className="card">
                <div className="exp-top">
                  <div>
                    <h3 className="exp-company">{exp.company}</h3>
                    <div className="exp-role">{exp.role}</div>
                  </div>
                  <span className={`period-pill mono ${exp.isCurrent ? 'active' : ''}`}>
                    {exp.period[lang]}
                  </span>
                </div>

                <div className="tags">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="tag mono">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="bullet-list">
                  {exp.highlights[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section reveal">
          <div className="section-header">
            <h2 className="section-title">
              <FolderGit2 size={22} />
              <span>{t.projTitle}</span>
            </h2>

            <div className="filter-tabs">
              {t.filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`filter-tab ${category === f.id ? 'active' : ''}`}
                  onClick={() => setCategory(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div key={category} className="projects-grid filter-fade">
            {filteredProjects.map((proj, idx) => (
              <article
                key={proj.id}
                className="card project-card"
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <div>
                  <div className="project-sub mono">
                    {proj.categoryLabel[lang]} · {proj.period}
                  </div>
                  <h3 className="project-title">{proj.title[lang]}</h3>
                  <p className="project-desc">{proj.description[lang]}</p>
                </div>

                <div>
                  <div className="tags">
                    {proj.tech.map((tech) => (
                      <span key={tech} className="tag mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <span>{proj.linkLabel?.[lang] ?? 'Live'}</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section reveal">
          <div className="section-header">
            <h2 className="section-title">
              <Code2 size={22} />
              <span>{t.skillsTitle}</span>
            </h2>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title.en} className="card">
                <h3 className="skill-group-title">{group.title[lang]}</h3>
                <div className="tags">
                  {group.items.map((skill) => (
                    <span key={skill} className="tag mono">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section reveal">
          <div className="two-col">
            <div className="card">
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                <GraduationCap size={22} />
                <span>{t.eduTitle}</span>
              </h2>
              <p style={{ fontWeight: 700, margin: '0 0 4px' }}>
                {PROFILE.education.school[lang]}
              </p>
              <p className="mono" style={{ color: 'var(--accent)', fontSize: '0.86rem', margin: '0 0 8px' }}>
                {PROFILE.education.period}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: 0 }}>
                {PROFILE.education.major[lang]}
              </p>
            </div>

            <div className="card">
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                <Mail size={22} />
                <span>{t.contactTitle}</span>
              </h2>
              <div className="contact-list">
                <div className="contact-row">
                  <Phone size={16} />
                  <a href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
                </div>
                <div className="contact-row">
                  <Mail size={16} />
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </div>
                <div className="contact-row">
                  <Github size={16} />
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    github.com/duyhai020703
                  </a>
                </div>
                <div className="contact-row">
                  <Linkedin size={16} />
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    linkedin.com/in/duyhai0703/
                  </a>
                </div>
                <div className="contact-row">
                  <MapPin size={16} />
                  <span>{PROFILE.location[lang]}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; TypeScript.
        </div>
      </footer>
    </>
  );
}
