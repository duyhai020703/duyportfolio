import { useEffect, useRef, useState } from 'react';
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
  Terminal,
} from 'lucide-react';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Lang,
  type ProjectCategory,
} from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const cvDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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
      { id: 'freelance' as const, label: lang === 'vi' ? 'Freelance & AppSheet' : 'Freelance & AppSheet' },
      { id: 'desktop_ai' as const, label: lang === 'vi' ? '.NET, 3D & AI' : '.NET, 3D & AI' },
    ],
  };

  return (
    <>
      <header className="navbar">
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
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="badge mono">
            <Terminal size={14} />
            <span>{t.badge}</span>
          </div>
          <h1>{PROFILE.name}</h1>
          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-summary">{PROFILE.summary[lang]}</p>

          <div className="hero-actions">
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
        </section>

        <section id="experience" className="section">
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

        <section id="projects" className="section">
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

          <div className="projects-grid">
            {filteredProjects.map((proj) => (
              <article key={proj.id} className="card project-card">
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

        <section id="skills" className="section">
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

        <section id="contact" className="section">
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
