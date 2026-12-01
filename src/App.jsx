import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Check,
  Code2,
  Copy,
  Database,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  GraduationCap,
  Languages,
  Network,
  Terminal,
  TrendingUp,
  X,
} from "lucide-react";


/* Brand icons are drawn inline so the site works with any lucide-react version
   (newer releases removed Github / Linkedin). */
function Github({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function Linkedin({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const profileImage =
  "https://raw.githubusercontent.com/Avindu-kanishka/Avindu-kanishka.github.io/main/pp2.jpg";

const EMAIL = "Avindu665@gmail.com";
const GITHUB = "https://github.com/Avindu-kanishka";
const LINKEDIN = "https://www.linkedin.com/in/avindu-kanishka-0891ab332/";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
];

const toolbelt = [
  "Python",
  "SQL",
  "Pandas",
  "Scikit-learn",
  "XGBoost",
  "Power BI",
  "PostgreSQL",
  "Streamlit",
  "Prefect",
  "MLflow",
];

const skillGroups = [
  {
    icon: Code2,
    title: "Programming & Querying",
    note: "Languages for data work and software.",
    skills: ["Python", "SQL", "JavaScript", "Java", "C", "PHP"],
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data Science & Analytics",
    note: "Explore data and communicate findings.",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Power BI", "EDA", "Data visualization"],
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & AI",
    note: "Train, compare, and interpret models.",
    skills: ["Scikit-learn", "XGBoost", "Random Forest", "Logistic Regression", "Classification", "Regression", "Feature engineering", "Cross-validation", "Model evaluation", "SHAP", "Anomaly detection"],
  },
  {
    icon: TrendingUp,
    title: "Forecasting & Time Series",
    note: "Model trends and evaluate forecasts.",
    skills: ["SARIMA", "Seasonal Naive", "Random Forest Forecasting", "Time-series analysis", "Seasonality", "Train/test validation", "MAE & RMSE", "MAPE & WAPE"],
  },
  {
    icon: Database,
    title: "Data Engineering & Databases",
    note: "Build repeatable data workflows.",
    skills: ["PostgreSQL", "SQLAlchemy", "ETL pipelines", "REST APIs", "Prefect", "Data cleaning", "Data validation", "CSV / Excel processing", "SQL queries"],
  },
  {
    icon: Terminal,
    title: "Development & Tools",
    note: "Build, test, and share applications.",
    skills: ["Streamlit", "Flask", "React", "Vite", "Node.js", "Next.js", "HTML & CSS", "Git & GitHub", "Jupyter Notebook", "VS Code", "MLflow"],
  },
];

const projects = [
  {
    title: "EV Charging Station Optimization",
    category: "Graph Theory",
    icon: Network,
    description:
      "Model Colombo's road network and urban activity demand to study strategic EV charging-station locations using shortest-path distances and facility-location optimization.",
    tags: ["Python", "OSMnx", "NetworkX", "MCLP", "P-Median", "GraphSAGE"],
    repo: "https://github.com/Avindu-kanishka/ev-charging-optimization",
  },
  {
    title: "Food Price Intelligence",
    category: "Machine Learning",
    icon: TrendingUp,
    description:
      "Explore Sri Lankan vegetable prices with forecasting, price-trend classification, and anomaly detection using HARTI market data.",
    tags: ["Python", "Scikit-learn", "XGBoost", "Streamlit"],
    repo: "https://github.com/Avindu-kanishka/food-price-intelligence-sri-lanka",
  },
  {
    title: "Sri Lanka Tourism Analytics",
    category: "Data Analytics",
    icon: ChartNoAxesCombined,
    description:
      "Build an interactive Power BI dashboard to analyze SLTDA tourist-arrival trends, compare source markets, and explore time-series forecasting and market segments.",
    tags: ["Power BI", "DAX", "Power Query", "Data Modeling", "Python", "Pandas", "Forecasting"],
    repo: "https://github.com/Avindu-kanishka/SLTDA-Tourism-Capstone",
  },
  {
    title: "Sri Lankan Review Sentiment",
    category: "NLP",
    icon: Languages,
    description:
      "Study sentiment in local app reviews, with special attention to Sinhala-English code-mixed text commonly written in Singlish.",
    tags: ["NLP", "TF-IDF", "XLM-RoBERTa", "MLflow"],
    repo: "https://github.com/Avindu-kanishka/sri-lankan-sentiment-analysis",
  },
];

const filters = ["All", "Graph Theory", "Machine Learning", "Data Analytics", "NLP"];

const certifications = [
  {
    date: "7 Nov 2026",
    type: "Course completion",
    title: "Python for Machine Learning & Data Science Masterclass",
    issuer: "Udemy, taught by Jose Portilla (Pierian Training)",
    detail: "Completed 7 November 2026 with 44 total hours of content.",
    link: "https://ude.my/UC-918e244c-d864-4c8d-9a77-671be631e0a5",
  },
  {
    date: "28 Apr 2026",
    type: "Certificate of participation",
    title: "Engineering for Humanity 2026 – Pre-conference Webinar",
    issuer: "Engineers Without Borders Sri Lanka & gapHQ",
    detail:
      "“Smarter, Stronger, Greener: A systems level approach to AI enabled energy infrastructure”, 28 April 2026.",
  },
  {
    date: "25 Apr 2026",
    type: "Certificate of participation",
    title: "Data Xplore 2.0",
    issuer: "Statistics Society, University of Sri Jayewardenepura",
    detail:
      "Data Analysis and Report Submission, and Online Dashboard Workshop, 25 April 2026.",
  },
];

/* ------------------------------------------------------------------ */
/*  Hero figure: a seasonal series with a forecast                     */
/* ------------------------------------------------------------------ */

const FIG = { W: 560, H: 430, l: 46, r: 14, t: 30, b: 58 };
const PLOT_W = FIG.W - FIG.l - FIG.r;
const PLOT_H = FIG.H - FIG.t - FIG.b;
const MONTHS = 48;
const SPLIT = 36; // last observed month
const V_MIN = 40;
const V_MAX = 200;

const xOf = (t) => FIG.l + ((t - 1) / (MONTHS - 1)) * PLOT_W;
const yOf = (v) => FIG.t + PLOT_H - ((v - V_MIN) / (V_MAX - V_MIN)) * PLOT_H;

const SERIES = Array.from({ length: MONTHS }, (_, i) => {
  const t = i + 1;
  const observed = t <= SPLIT;
  const base = 92 + t * 1.05 + 24 * Math.sin((2 * Math.PI * (t - 3)) / 12);
  const noise = observed ? 7 * Math.sin(t * 2.3) + 4.5 * Math.cos(t * 1.1 + 1) : 0;
  return {
    t,
    v: base + noise,
    band: observed ? 0 : 6 + (t - SPLIT) * 1.6,
    kind: observed ? "obs" : "fc",
  };
});

const toPath = (pts, pick = (p) => p.v) =>
  pts.map((p, i) => `${i ? "L" : "M"}${xOf(p.t).toFixed(1)} ${yOf(pick(p)).toFixed(1)}`).join(" ");

const OBS_PATH = toPath(SERIES.filter((p) => p.kind === "obs"));
const FC_SERIES = SERIES.slice(SPLIT - 1); // starts at the last observed point
const FC_PATH = toPath(FC_SERIES);
const BAND_PATH =
  toPath(FC_SERIES, (p) => p.v + p.band) +
  " " +
  [...FC_SERIES]
    .reverse()
    .map((p) => `L${xOf(p.t).toFixed(1)} ${yOf(p.v - p.band).toFixed(1)}`)
    .join(" ") +
  " Z";

const Y_TICKS = [60, 100, 140, 180];
const X_TICKS = [12, 24, 36, 48];

function ForecastFigure() {
  const [hover, setHover] = useState(null);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const vx = ((event.clientX - rect.left) / rect.width) * FIG.W;
    const t = Math.round(((vx - FIG.l) / PLOT_W) * (MONTHS - 1)) + 1;
    setHover(Math.min(MONTHS, Math.max(1, t)));
  };

  const point = hover ? SERIES[hover - 1] : null;
  let tip = null;
  if (point) {
    const px = xOf(point.t);
    const py = yOf(point.v);
    const bw = 146;
    const bx = Math.min(FIG.W - FIG.r - bw, Math.max(FIG.l, px - bw / 2));
    const by = py - 74 < FIG.t ? py + 16 : py - 74;
    tip = { px, py, bx, by, bw };
  }

  return (
    <figure className="figure">
      <div className="figure-head">
        <ul className="legend" aria-label="Chart legend">
          <li><i className="swatch swatch--obs" />Observed</li>
          <li><i className="swatch swatch--fc" />Forecast</li>
          <li><i className="swatch swatch--band" />Interval</li>
        </ul>
        <span className="figure-badge">Illustrative data</span>
      </div>

      <svg
        viewBox={`0 0 ${FIG.W} ${FIG.H}`}
        role="img"
        aria-label="Line chart of a seasonal monthly series. The observed line runs for 36 months, then a dashed forecast continues for 12 months inside a widening prediction interval."
        onPointerMove={handleMove}
        onPointerLeave={() => setHover(null)}
      >
        {Y_TICKS.map((v) => (
          <g key={v}>
            <line className="grid-line" x1={FIG.l} x2={FIG.W - FIG.r} y1={yOf(v)} y2={yOf(v)} />
            <text className="tick" x={FIG.l - 10} y={yOf(v) + 5} textAnchor="end">{v}</text>
          </g>
        ))}
        <line className="axis-line" x1={FIG.l} x2={FIG.W - FIG.r} y1={FIG.t + PLOT_H} y2={FIG.t + PLOT_H} />
        {X_TICKS.map((t) => (
          <text key={t} className="tick" x={xOf(t)} y={FIG.t + PLOT_H + 26} textAnchor="middle">{t}</text>
        ))}
        <text className="tick tick--title" x={FIG.W - FIG.r} y={FIG.H - 8} textAnchor="end">Months</text>
        <text className="tick tick--title" x={FIG.l - 36} y={14}>Value</text>

        <line className="split-line" x1={xOf(SPLIT)} x2={xOf(SPLIT)} y1={FIG.t} y2={FIG.t + PLOT_H} />

        <path className="series-obs draw" d={OBS_PATH} pathLength="1" />

        <g className="forecast-group">
          <path className="band" d={BAND_PATH} />
          <path className="series-fc" d={FC_PATH} />
          <text className="split-label" x={xOf(SPLIT) + 10} y={FIG.t + 14}>Forecast begins</text>
          <circle className="join-dot" cx={xOf(SPLIT)} cy={yOf(SERIES[SPLIT - 1].v)} r="5.5" />
        </g>

        {tip && (
          <g className="hover" pointerEvents="none">
            <line className="hover-line" x1={tip.px} x2={tip.px} y1={FIG.t} y2={FIG.t + PLOT_H} />
            <circle className={`hover-dot hover-dot--${point.kind}`} cx={tip.px} cy={tip.py} r="5.5" />
            <g className="tooltip">
              <rect x={tip.bx} y={tip.by} width={tip.bw} height="56" rx="10" />
              <text x={tip.bx + 12} y={tip.by + 22} className="tooltip-sub">Month {point.t}</text>
              <text x={tip.bx + 12} y={tip.by + 43} className="tooltip-main">
                {point.kind === "obs" ? "Observed" : "Forecast"} {Math.round(point.v)}
                {point.kind === "fc" ? ` ±${Math.round(point.band)}` : ""}
              </text>
            </g>
          </g>
        )}
      </svg>

      <figcaption>
        Fig. 1. A seasonal monthly series, a 12-month forecast, and the interval around it. Hover to read values.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

function Portrait({ className }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`${className} portrait-fallback`} role="img" aria-label="Avindu Kanishka">
        AK
      </div>
    );
  }
  return (
    <img
      className={className}
      src={profileImage}
      alt="Avindu Kanishka"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function SectionHeading({ title, description }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [filterTouched, setFilterTouched] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [copied, setCopied] = useState(false);
  const progressRef = useRef(null);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      /* storage unavailable */
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0a1128" : "#f5f6fb");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
  };

  // Reading progress along the bottom of the header
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const ratio = max > 0 ? el.scrollTop / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section in view
  useEffect(() => {
    const ids = [...navigation.map((item) => item.href.slice(1)), "contact"];
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const visibleProjects =
    activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);
  const countFor = (filter) =>
    filter === "All" ? projects.length : projects.filter((p) => p.category === filter).length;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Avindu Kanishka, home">
            <span className="brand-mark" aria-hidden="true">AK</span>
            <span className="brand-name">Avindu Kanishka</span>
          </a>

          <nav id="site-nav" className={`nav-links ${menuOpen ? "nav-links--open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={activeSection === item.href.slice(1) ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk</a>
          </nav>

          <div className="header-actions">
            <button
              className="icon-button"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              className="icon-button menu-button"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </header>

      <main id="main">
        {/* ---------------------------------------------------------- Hero */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hello">
                <Portrait className="hello-photo" />
                <div>
                  <strong>Avindu Kanishka</strong>
                  <span><i className="status-dot" />Open to Data Science &amp; ML opportunities</span>
                </div>
              </div>

              <h1>
                Turning data into decisions <span className="h1-soft">and intelligent products.</span>
              </h1>

              <p className="hero-lead">
                I'm a Data Science undergraduate interested in building practical machine learning
                solutions, uncovering useful patterns, and creating data products that solve
                real-world problems.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href="#projects">
                  Explore my work <ArrowRight size={18} />
                </a>
                <a className="btn btn-secondary" href="#contact">Get in touch</a>
              </div>

              <div className="hero-socials" aria-label="Social links">
                <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
                <a href={`mailto:${EMAIL}`}><Mail size={18} /> Email</a>
              </div>
            </div>

            <ForecastFigure />
          </div>

          <div className="container">
            <div className="toolbelt">
              <span className="toolbelt-label">Works with</span>
              <ul>
                {toolbelt.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- About */}
        <section className="section" id="about">
          <div className="container about-grid">
            <div className="about-copy">
              <SectionHeading
                title={<>Curiosity first.<br />Impact always.</>}
              />
              <div className="prose">
                <p>
                  I'm pursuing a BSc (Hons) in Data Science at Sabaragamuwa University of Sri Lanka.
                  I enjoy exploring how data can explain what is happening, why it matters, and what
                  we can do next.
                </p>
                <p>
                  My projects span analytics, forecasting, machine learning, natural language
                  processing, and data pipelines. I care about more than model scores: I value clear
                  evaluation, reproducible workflows, and results that people can understand and use.
                </p>
              </div>

              <dl className="facts">
                <div>
                  <dt><GraduationCap size={18} /> Education</dt>
                  <dd>
                    <strong>BSc (Hons) in Data Science</strong>
                    <span>Sabaragamuwa University of Sri Lanka</span>
                  </dd>
                </div>
                <div>
                  <dt><MapPin size={18} /> Location</dt>
                  <dd>
                    <strong>Sri Lanka</strong>
                    <span>Interested in remote and local opportunities</span>
                  </dd>
                </div>
              </dl>

              <a className="text-link" href="#projects">
                See what I've been building <ArrowRight size={17} />
              </a>
            </div>

            <aside className="about-aside">
              <div className="portrait-card">
                <Portrait className="portrait" />
                <p className="portrait-note">
                  <strong>Curious by nature.</strong> Driven by data.
                </p>
              </div>

              <div className="method">
                <h3>Learning by building.</h3>
                <p>Connecting academic foundations with practical, portfolio-driven projects.</p>
                <ol className="method-steps">
                  <li>Learn</li>
                  <li>Build</li>
                  <li>Evaluate</li>
                  <li>Improve</li>
                </ol>
              </div>
            </aside>
          </div>
        </section>

        {/* -------------------------------------------------------- Skills */}
        <section className="section section--tint" id="skills">
          <div className="container">
            <SectionHeading
              title="Tools for real-world work."
              description="Libraries, platforms, and methods used across my data science, forecasting, and software projects. I keep expanding this toolkit as I learn."
            />
            <div className="skill-list">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <article className="skill-row" key={group.title}>
                    <div className="skill-row-head">
                      <span className="skill-icon"><Icon size={22} /></span>
                      <div>
                        <h3>{group.title}</h3>
                        <p>{group.note}</p>
                      </div>
                    </div>
                    <ul className="tag-list">
                      {group.skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ Projects */}
        <section className="section" id="projects">
          <div className="container">
            <div className="projects-head">
              <SectionHeading
                title="Projects with a purpose."
                description="A selection of experiments and end-to-end projects built around real datasets and practical questions."
              />
              <a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">
                All repositories <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="filters" role="group" aria-label="Filter projects by category">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? "pill pill--active" : "pill"}
                  onClick={() => {
                    setActiveFilter(filter);
                    setFilterTouched(true);
                  }}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                  <span className="pill-count">{countFor(filter)}</span>
                </button>
              ))}
            </div>

            <div className="projects-list">
              {visibleProjects.map((project) => {
                const Icon = project.icon;
                return (
                  <article
                    className={`project-card${filterTouched ? " project-card--enter" : ""}`}
                    key={`${activeFilter}-${project.title}`}
                  >
                    <div className="project-side">
                      <span className="project-icon"><Icon size={26} /></span>
                      <span className="chip">{project.category}</span>
                      <h3>{project.title}</h3>
                      <Icon className="project-watermark" size={170} strokeWidth={1.1} aria-hidden="true" />
                    </div>
                    <div className="project-main">
                      <p className="project-description">{project.description}</p>
                      <div className="project-stack">
                        <span className="project-stack-label">Built with</span>
                        <ul className="tag-list tag-list--small">
                          {project.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
                        </ul>
                      </div>
                      <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
                        <Github size={18} /> View source code <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="projects-note">More experiments and learning projects live on GitHub.</p>
          </div>
        </section>

        {/* ------------------------------------------------ Certifications */}
        <section className="section section--tint" id="certifications">
          <div className="container">
            <SectionHeading
              title="Certifications & participation."
              description="Courses and professional learning events that support my ongoing development in data science, analytics, and technology."
            />
            <ol className="timeline">
              {certifications.map((item) => (
                <li className="timeline-item" key={item.title}>
                  <time className="timeline-date">{item.date}</time>
                  <div className="timeline-body">
                    <span className="chip chip--amber">{item.type}</span>
                    <h3>{item.title}</h3>
                    <p className="timeline-issuer">{item.issuer}</p>
                    <p className="timeline-detail">{item.detail}</p>
                    {item.link && (
                      <a className="project-link" href={item.link} target="_blank" rel="noreferrer">
                        View certificate <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* -------------------------------------------------------- Contact */}
        <section className="section section--contact" id="contact">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-copy">
                <h2>
                  Good things happen when curiosity meets{" "}
                  <span className="contact-soft">collaboration.</span>
                </h2>
                <p>
                  Looking to connect with teams working on data science, machine learning, and
                  analytics. I'm happy to talk about projects, internships, or ideas worth exploring.
                </p>
                <div className="contact-actions">
                  <a className="btn btn-light" href={`mailto:${EMAIL}`}>Say hello</a>
                  <button className="btn btn-ghost" type="button" onClick={copyEmail}>
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                    <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
                  </button>
                </div>
              </div>

              <div className="contact-links">
                <a href={`mailto:${EMAIL}`} className="contact-link">
                  <span className="contact-link-icon"><Mail size={20} /></span>
                  <span><small>Email</small><strong>{EMAIL}</strong></span>
                  <ArrowUpRight size={19} />
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="contact-link">
                  <span className="contact-link-icon"><Linkedin size={20} /></span>
                  <span><small>LinkedIn</small><strong>Let's connect professionally</strong></span>
                  <ArrowUpRight size={19} />
                </a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="contact-link">
                  <span className="contact-link-icon"><Github size={20} /></span>
                  <span><small>GitHub</small><strong>Explore my repositories</strong></span>
                  <ArrowUpRight size={19} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#home" aria-label="Back to top">
            <span className="brand-mark" aria-hidden="true">AK</span>
            <span className="brand-name">Avindu Kanishka</span>
          </a>
          <p>Designed with intention. Built with React.</p>
          <a className="back-to-top" href="#home">Back to top</a>
          <small>© {new Date().getFullYear()} Avindu Kanishka</small>
        </div>
      </footer>
    </>
  );
}

export default App;