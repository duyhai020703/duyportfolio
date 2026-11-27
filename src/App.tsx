import { useEffect, useState } from 'react';
import {
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sparkles,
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

const UI_TEXT = {
  vi: {
    nav: {
      about: 'Giới thiệu',
      experience: 'Kinh nghiệm',
      projects: 'Dự án',
      skills: 'Kỹ năng',
      contact: 'Liên hệ',
    },
    badge: 'Sẵn sàng cho các dự án Full-stack & Chuyển đổi số',
    viewProjects: 'Xem dự án',
    downloadCv: 'Tải CV (PDF)',
    experienceTitle: 'Kinh nghiệm làm việc',
    projectsTitle: 'Dự án tiêu biểu',
    filters: {
      all: 'Tất cả',
      web: 'Web & Next.js',
      freelance: 'Freelance & AppSheet',
      dotnet: '.NET, 3D & AI',
    },
    skillsTitle: 'Kỹ năng kỹ thuật',
    educationTitle: 'Học vấn',
    contactTitle: 'Thông tin liên hệ',
    footer: 'Được xây dựng bằng React & TypeScript • Dữ liệu đồng bộ từ CV của Nguyễn Hải Duy',
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    badge: 'Open to Full-stack & Digital Transformation roles',
    viewProjects: 'View Projects',
    downloadCv: 'Download CV (PDF)',
    experienceTitle: 'Work Experience',
    projectsTitle: 'Featured Projects',
    filters: {
      all: 'All',
      web: 'Web & Next.js',
      freelance: 'Freelance & AppSheet',
      dotnet: '.NET, 3D & AI',
    },
    skillsTitle: 'Technical Skills',
    educationTitle: 'Education',
    contactTitle: 'Contact',
    footer: 'Built with React & TypeScript • Synced from Nguyễn Hải Duy’s CV',
  },
} as const;

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [lang, setLang] = useState<Lang>('vi');
  const [filter, setFilter] = useState<ProjectCategory>('all');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const t = UI_TEXT[lang];
  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" />
            <span>duyhai.dev</span>
          </a>

          <nav className="nav-links">
            <a href="#top">{t.nav.about}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#skills">{t.nav.skills}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
              aria-label="Toggle language"
            >
              <Globe size={15} />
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
        {/* Hero */}
        <section id="top" className="hero">
          <div className="badge">
            <Sparkles size={14} />
            <span>{t.badge}</span>
          </div>
          <h1>{PROFILE.name}</h1>
          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-summary">{PROFILE.summary[lang]}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <FolderGit2 size={17} />
              <span>{t.viewProjects}</span>
            </a>
            <a
              href="/Nguyen-Hai-Duy_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Download size={17} />
              <span>{t.downloadCv}</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <div className="section-header">
            <h2 className="section-title">
              <Briefcase size={22} />
              <span>{t.experienceTitle}</span>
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
                  <span className={`period-pill ${exp.isCurrent ? 'active' : ''}`}>
                    {exp.period}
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

        {/* Projects */}
        <section id="projects" className="section">
          <div className="section-header">
            <h2 className="section-title">
              <FolderGit2 size={22} />
              <span>{t.projectsTitle}</span>
            </h2>

            <div className="filter-tabs">
              {(['all', 'web', 'freelance', 'dotnet'] as ProjectCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-tab ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {t.filters[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="card project-card">
                <div>
                  <div className="project-sub">{project.subtitle[lang]}</div>
                  <h3 className="project-title">{project.title[lang]}</h3>
                  <p className="project-desc">{project.description[lang]}</p>
                  <div className="tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.url && project.urlLabel && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <span>{project.urlLabel[lang]}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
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
                  {group.items.map((item) => (
                    <span key={item} className="tag mono">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Contact */}
        <section id="contact" className="section">
          <div className="two-col">
            <div className="card">
              <h2 className="section-title" style={{ marginBottom: 14 }}>
                <GraduationCap size={21} />
                <span>{t.educationTitle}</span>
              </h2>
              <h3 className="exp-company" style={{ fontSize: '1.02rem' }}>
                {PROFILE.education.school[lang]}
              </h3>
              <p className="exp-role" style={{ marginBottom: 6 }}>
                {PROFILE.education.period}
              </p>
              <p className="project-desc" style={{ marginBottom: 0 }}>
                {PROFILE.education.major[lang]}
              </p>
            </div>

            <div className="card">
              <h2 className="section-title" style={{ marginBottom: 14 }}>
                <Mail size={21} />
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
                  <Linkedin size={16} />
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    {PROFILE.linkedinLabel}
                  </a>
                </div>
                <div className="contact-row">
                  <Github size={16} />
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    {PROFILE.githubLabel}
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
        <div className="container">{t.footer}</div>
      </footer>
    </>
  );
}
