"use client";

import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Moon,
  Newspaper,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  type FormEvent,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { portfolio, projectFilters, Project } from "@/data/portfolio";

const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const socialConfigured = (value: string) =>
  value.length > 0 && !value.startsWith("ADD_");

function subscribeToTheme(onChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onChange);
  window.addEventListener("portfolio-theme-change", onChange);
  mediaQuery.addEventListener("change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("portfolio-theme-change", onChange);
    mediaQuery.removeEventListener("change", onChange);
  };
}

function getThemeSnapshot() {
  return (
    window.localStorage.getItem("portfolio-theme") ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light")
  );
}

function getServerThemeSnapshot() {
  return "light";
}

function SectionHeading({
  eyebrow,
  title,
  description,
  number,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  number: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span> {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
    >
      <div className={`project-art project-art-${index % 4}`} aria-hidden="true">
        <span className="art-index">PROJECT / {String(index + 1).padStart(2, "0")}</span>
        <span className="art-monogram">
          {project.title
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word[0])
            .join("")}
        </span>
        <span className="art-caption">{project.label}</span>
        <span className="art-orbit" />
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span className="project-kind">{project.category}</span>
          <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="chip-row">
          {project.technologies.map((technology) => (
            <span className="chip" key={technology}>
              {technology}
            </span>
          ))}
        </div>
        <details className="project-details">
          <summary>
            Explore case study <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className="case-study">
            <div className="case-study-heading">
              <span className="eyebrow">PROJECT NOTES</span>
              <span className="case-study-label">Editable draft</span>
            </div>
            <div className="case-study-grid">
              <div>
                <h4>Context & objective</h4>
                <p>{project.summary}</p>
              </div>
              <div>
                <h4>Focus areas</h4>
                <ul>
                  {project.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="case-study-wide">
                <h4>Implementation & outcomes</h4>
                <p>{project.notes}</p>
              </div>
            </div>
            <div className="image-placeholder">
              <FileText size={18} aria-hidden="true" />
              <span>Add authentic project screenshots or report extracts</span>
            </div>
          </div>
        </details>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof projectFilters)[number]>("All");
  const darkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  ) === "dark";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  const visibleProjects = useMemo(
    () =>
      portfolio.projects.filter(
        (project) =>
          activeFilter === "All" ||
          project.category === activeFilter ||
          project.relatedCategories?.some(
            (category) => category === activeFilter,
          ),
      ),
    [activeFilter],
  );

  function toggleTheme() {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", nextTheme);
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = portfolio.contact.email;
    if (!email.includes("@") || email.startsWith("ADD_")) {
      setFormMessage(
        "Add your email address in data/portfolio.ts to enable message delivery.",
      );
      return;
    }

    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${String(formData.get("name"))}`,
    );
    const body = encodeURIComponent(
      `From: ${String(formData.get("name"))} (${String(formData.get("email"))})\n\n${String(formData.get("message"))}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setFormMessage("Your email app is opening with your message.");
  }

  const socialItems = [
    {
      label: "LinkedIn",
      href: portfolio.contact.linkedin,
      icon: BriefcaseBusiness,
    },
    { label: "GitHub", href: portfolio.contact.github, icon: Code2 },
  ];

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Nishtha Monga home">
          NM<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            title={`Switch to ${darkMode ? "light" : "dark"} mode`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="header-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
          <button
            className="icon-button mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {navigation.map(([label, href]) => (
                <a
                  href={href}
                  key={href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {label} <ArrowUpRight size={15} />
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <section className="hero page-shell" id="home">
        <div className="hero-copy">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="availability-dot" /> COMPUTER SCIENCE & ENGINEERING
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            Thoughtful technology.
            <br />
            <span>Meaningful impact.</span>
          </motion.h1>
          <motion.p
            className="hero-name"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {portfolio.name}
          </motion.p>
          <p className="hero-role">{portfolio.headline}</p>
          <p className="hero-intro">{portfolio.introduction}</p>
          <div className="hero-buttons">
            <a
              className="button button-dark"
              href="#contact"
            >
              Request resume <ArrowUpRight size={16} />
            </a>
            <a className="button button-outline" href="#projects">
              Explore projects <ArrowDownRight size={16} />
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            {socialItems.map(({ label, href, icon: Icon }) =>
              socialConfigured(href) ? (
                <a
                  href={href}
                  key={label}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon size={17} /> {label} <ExternalLink size={12} />
                </a>
              ) : (
                <a
                  href="#contact"
                  key={label}
                  aria-label={`${label} link placeholder; update the portfolio contact details`}
                >
                  <Icon size={17} /> {label} <span className="setup-mark">ADD URL</span>
                </a>
              ),
            )}
            <a href="#contact">
              <Mail size={17} /> Contact me <ArrowRight size={14} />
            </a>
          </div>
        </div>
        <motion.aside
          className="hero-aside"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          aria-label="Portfolio introduction"
        >
          <div className="aside-topline">
            <span>PROFILE / 001</span>
            <span>2023 — 2027</span>
          </div>
          <div className="hero-graphic" aria-hidden="true">
            <div className="graphic-ring ring-one" />
            <div className="graphic-ring ring-two" />
            <div className="graphic-cross cross-one" />
            <div className="graphic-cross cross-two" />
            <span className="graphic-initials">NM</span>
            <span className="graphic-caption">PEOPLE · PRODUCTS · SYSTEMS</span>
          </div>
          <div className="aside-bottomline">
            <span>
              <GraduationCap size={16} /> Chitkara University
            </span>
            <span>Punjab, India</span>
          </div>
        </motion.aside>
        <a className="scroll-cue" href="#about">
          SCROLL TO EXPLORE <ArrowDown size={14} />
        </a>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="page-shell">
          <SectionHeading
            number="01"
            eyebrow="A LITTLE ABOUT ME"
            title="Where engineering meets the bigger picture."
            description="Curious about how technology, people and processes come together to create useful products."
          />
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I&apos;m a Computer Science and Engineering undergraduate at
                Chitkara University, specializing in Product Lifecycle
                Management with Siemens Teamcenter.
              </p>
              <p>
                My interests span software development, business analysis,
                product lifecycle management and Agile ways of working. I enjoy
                connecting technical detail with the needs behind a product.
              </p>
              <p>
                I bring a collaborative mindset, communication, analytical
                thinking and problem-solving to work at the intersection of
                business and technology.
              </p>
              <a className="text-link" href="#contact">
                Start a conversation <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="education-card">
              <div className="education-icon">
                <GraduationCap size={20} />
              </div>
              <div className="education-card-label">EDUCATION</div>
              <h3>{portfolio.education.institution}</h3>
              <p>{portfolio.education.degree}</p>
              <div className="education-footer">
                <span>{portfolio.education.dates}</span>
                <span>CGPA {portfolio.education.cgpa}</span>
                <span>{portfolio.education.specialization}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="experience-section section-pad" id="experience">
        <div className="page-shell">
          <SectionHeading
            number="02"
            eyebrow="EXPERIENCE"
            title="Learning by building with others."
            description="A growing foundation in product teams, software delivery and open-source collaboration."
          />
          <div className="timeline">
            {portfolio.experience.map((item, index) => (
              <motion.article
                className="timeline-item"
                key={item.organization}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="timeline-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-card">
                  <div className="timeline-topline">
                    <span>{item.dates}</span>
                    <BriefcaseBusiness size={16} />
                  </div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.organization}</p>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section section-pad" id="projects">
        <div className="page-shell">
          <SectionHeading
            number="03"
            eyebrow="SELECTED PROJECTS"
            title="Ideas, systems & things in progress."
            description="A mix of enterprise PLM, software and AI exploration. Open a case study to see the project notes and details still to add."
          />
          <div className="filter-row" aria-label="Filter projects">
            <span className="filter-label">FILTER BY</span>
            {projectFilters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`filter-button${activeFilter === filter ? " active" : ""}`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter === "Software" ? "Software development" : filter}
              </button>
            ))}
          </div>
          <div className="project-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  project={project}
                  index={index}
                  key={project.title}
                />
              ))}
            </AnimatePresence>
          </div>
          <p className="asset-note">
            <FileText size={15} /> Project screenshots and report extracts were
            not included in the provided materials. Add authentic images in
            <code> public/projects/</code> and update{" "}
            <code>data/portfolio.ts</code>.
          </p>
        </div>
      </section>

      <section className="skills-section section-pad" id="skills">
        <div className="page-shell">
          <SectionHeading
            number="04"
            eyebrow="CAPABILITIES"
            title="A practical, cross-functional toolkit."
            description="A working mix of analytical, product and engineering skills—without arbitrary proficiency scores."
          />
          <div className="skills-grid">
            {portfolio.skills.map((group, index) => (
              <motion.article
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <div className="skill-card-icon">
                  {index === 0 && <Layers3 size={19} />}
                  {index === 1 && <BriefcaseBusiness size={19} />}
                  {index === 2 && <Code2 size={19} />}
                  {index === 3 && <Check size={19} />}
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="credentials-section section-pad">
        <div className="page-shell credentials-grid">
          <div className="certifications">
            <SectionHeading
              number="05"
              eyebrow="CERTIFICATIONS & TRAINING"
              title="Always learning."
              description="Training and coursework shared for this portfolio. Expand an item to add verified dates and its certificate image."
            />
            <div className="cert-list">
              {portfolio.certifications.map((certification, index) => (
                <details className="cert-item" key={certification.name}>
                  <summary>
                    <span className="cert-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="cert-title">
                      <strong>{certification.name}</strong>
                      <small>{certification.issuer}</small>
                    </span>
                    <ChevronDown size={17} />
                  </summary>
                  <div className="cert-detail">
                    <p>{certification.detail}</p>
                    <div className="certificate-placeholder">
                      <Award size={17} /> Certificate image not provided
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
          <aside className="leadership-card">
            <p className="eyebrow">
              <span>06</span> LEADERSHIP & COMMUNITY
            </p>
            <h2>Making room for good ideas to grow.</h2>
            <p className="leadership-intro">
              Campus teams and communities where I contribute and collaborate.
            </p>
            <div className="leadership-list">
              {portfolio.leadership.map(([role, organization]) => (
                <div className="leadership-item" key={organization}>
                  <span className="leadership-marker">
                    <Check size={13} />
                  </span>
                  <span>
                    <strong>{role}</strong>
                    <small>{organization}</small>
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="publication-section section-pad" id="publication">
        <div className="page-shell">
          <div className="publication-card">
            <div className="publication-icon">
              <Newspaper size={21} />
            </div>
            <div className="publication-copy">
              <p className="eyebrow">RESEARCH PUBLICATION · {portfolio.publication.date}</p>
              <h2>{portfolio.publication.title}</h2>
              <p>{portfolio.publication.journal}</p>
              <span className="publication-author">{portfolio.publication.role}</span>
            </div>
            {portfolio.publication.link ? (
              <a
                className="publication-link"
                href={portfolio.publication.link}
                target="_blank"
                rel="noreferrer"
                aria-label="Open research publication"
              >
                <ArrowUpRight size={19} />
              </a>
            ) : (
              <span
                className="publication-pending"
                title="Add a verified publication URL in data/portfolio.ts"
              >
                LINK TO ADD
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="page-shell contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">
              <span>07</span> GET IN TOUCH
            </p>
            <h2>
              Let&apos;s make
              <br />
              <span>something useful.</span>
            </h2>
            <p>
              Interested in PLM, business analysis, product or software
              opportunities? I&apos;d love to hear from you.
            </p>
            <div className="contact-details">
              <div>
                <span className="contact-detail-icon">
                  <Mail size={17} />
                </span>
                <span>
                  <small>EMAIL</small>
                  <strong>
                    {socialConfigured(portfolio.contact.email)
                      ? portfolio.contact.email
                      : "Add your email address"}
                  </strong>
                </span>
              </div>
              <div>
                <span className="contact-detail-icon">
                  <MapPin size={17} />
                </span>
                <span>
                  <small>BASED IN</small>
                  <strong>{portfolio.contact.location}</strong>
                </span>
              </div>
            </div>
            <div className="contact-socials">
              {socialItems.map(({ label, href, icon: Icon }) =>
                socialConfigured(href) ? (
                  <a
                    href={href}
                    key={label}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </a>
                ) : (
                  <span
                    className="social-placeholder"
                    key={label}
                    title={`Add your ${label} URL in data/portfolio.ts`}
                    aria-label={`${label} URL placeholder`}
                  >
                    <Icon size={18} />
                  </span>
                ),
              )}
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-topline">
              <span>YOUR MESSAGE</span>
              <span>01 — 03</span>
            </div>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" required />
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <label htmlFor="contact-message">How can I help?</label>
            <textarea id="contact-message" name="message" rows={4} required />
            <button className="button button-green" type="submit">
              Send a message <ArrowUpRight size={16} />
            </button>
            <p className="form-message" aria-live="polite">
              {formMessage ||
                "The form opens your email app after a contact email is configured."}
            </p>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <a className="wordmark" href="#home">
            NM<span>.</span>
          </a>
          <p>Thoughtful technology. Meaningful impact.</p>
          <a href="#home" className="back-to-top">
            BACK TO TOP <ArrowUpRight size={14} />
          </a>
          <span className="footer-year">© 2026</span>
        </div>
      </footer>
    </main>
  );
}
