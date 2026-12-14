import { CSSProperties, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Lock, Search, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/profileData';
import { PortfolioSyncState } from '../hooks/usePortfolioSync';
import { useScrollReveals } from '../hooks/useScrollChoreography';
import { PixelEdge } from './PixelEdge';

interface ProjectsShowcaseProps {
  sync: PortfolioSyncState;
  onSelectProject: (project: ProjectItem) => void;
  onOpenCollab: () => void;
}

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Agentic AI',
  'RAG & Data',
  'Computer Vision',
  'Full-Stack Web',
];

export function ProjectsShowcase({
  sync,
  onSelectProject,
  onOpenCollab,
}: ProjectsShowcaseProps) {
  const [lockedShake, setLockedShake] = useState(false);
  const [lockedHint, setLockedHint] = useState(false);
  const [viewMode, setViewMode] = useState<'curated' | 'github'>('curated');
  const [category, setCategory] = useState<'All' | ProjectItem['category']>('All');
  const [query, setQuery] = useState('');

  useScrollReveals([viewMode, category, query, sync.repos.length]);

  const featured = useMemo(() => PROJECTS.filter((p) => p.featured).slice(0, 4), []);

  const filteredCurated = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sync.repos.filter((repo) => {
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        (repo.description || '').toLowerCase().includes(q) ||
        (repo.language || '').toLowerCase().includes(q)
      );
    });
  }, [sync.repos, query]);

  const handleLockedClick = () => {
    setLockedShake(true);
    setLockedHint(true);
    window.setTimeout(() => setLockedShake(false), 380);
  };

  return (
    <>
      <PixelEdge topColor="var(--ink)" bottomColor="var(--blue)" />

      {/* CHAPTER 01: FLAGSHIP BENTO SPOTLIGHT (BLUE) */}
      <section id="flagship" className="chapter-section surface-blue">
        <div className="container">
          <div className="chapter-head" data-reveal="">
            <div>
              <div className="eyebrow-pill">
                <span className="eyebrow-idx">01</span>
                <span>FLAGSHIP SYSTEMS</span>
              </div>
              <h2 className="chapter-title" style={{ color: 'var(--bg)' }}>
                STARTED AS AN IDEA.
                <br />
                <span style={{ color: 'var(--lime)' }}>NOW IT&apos;S DEPLOYED.</span>
              </h2>
            </div>
            <p className="chapter-sub" style={{ color: 'rgba(247,245,239,0.88)' }}>
              Multi-agent workflows, safe SQL compilers, real-time computer vision alerts, and
              production Next.js web apps — click any card to inspect its system architecture.
            </p>
          </div>

          <div className="bento-grid">
            {featured.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                className={`bento-card ${idx === 0 ? 'tall' : ''}`}
                data-reveal="pop"
                style={{ '--delay': `${idx * 70}ms` } as CSSProperties}
                onClick={() => onSelectProject(project)}
              >
                <div>
                  <div className="bento-top-row">
                    <span className="mono-tag">
                      {project.num} // {project.category}
                    </span>
                    <span className={`stage-pill ${idx === 0 ? 'ink' : 'lime'}`}>
                      {project.stage}
                    </span>
                  </div>
                  <h3 className="bento-title">{project.title}</h3>
                  <p className="bento-tagline">{project.tagline}</p>
                  <p className="bento-desc">{project.summary}</p>
                  {idx === 0 && (
                    <ul
                      style={{
                        margin: '16px 0 0',
                        padding: '14px 14px 14px 30px',
                        border: '2px solid var(--ink)',
                        background: 'rgba(247, 245, 239, 0.72)',
                        fontSize: '0.86rem',
                        lineHeight: 1.5,
                        color: 'var(--ink)',
                      }}
                    >
                      {project.architecture.map((node) => (
                        <li key={node} style={{ marginBottom: 6, fontWeight: 500 }}>
                          {node}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="tag-row">
                    {project.stack.slice(0, idx === 0 ? 6 : 4).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bento-foot">
                  <span>Inspect Blueprint</span>
                  <ArrowUpRight size={15} />
                </div>
              </button>
            ))}

            <button
              type="button"
              className={`bento-card locked ${lockedShake ? 'shake-nope' : ''}`}
              data-reveal="pop"
              style={{ '--delay': '280ms' } as CSSProperties}
              onClick={handleLockedClick}
            >
              <div>
                <div className="bento-top-row">
                  <span className="mono-tag" style={{ color: 'var(--lime)' }}>
                    05 // STEALTH
                  </span>
                  <span className="stage-pill ink">LOCKED</span>
                </div>
                <div
                  style={{
                    margin: '16px 0 10px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontFamily: 'var(--f-hero)',
                    fontSize: '2.6rem',
                    color: 'var(--lime)',
                  }}
                >
                  <Lock size={26} /> ???
                </div>
                <p className="bento-desc">
                  {lockedHint
                    ? 'Next agentic workflow in progress (Pivot AI + Full-Stack GenAI). Ping Vinay for an early walkthrough!'
                    : 'Unannounced full-stack Agentic AI product currently cooking in stealth.'}
                </p>
              </div>
              <div className="bento-foot" style={{ borderColor: 'rgba(247,245,239,0.22)' }}>
                <span style={{ color: 'var(--lime)' }}>
                  {lockedHint ? 'Locked — Click below to chat' : 'Tap to unlock'}
                </span>
                <Sparkles size={15} color="#A6FF00" />
              </div>
            </button>

            <div
              className="bento-card wide-cta"
              data-reveal=""
              style={{ '--delay': '320ms' } as CSSProperties}
            >
              <div>
                <div className="mono-tag" style={{ color: 'var(--lime)' }}>
                  OPEN TO INTERNSHIPS &amp; PRODUCT BUILDS
                </div>
                <h3
                  className="pixel-subdisplay"
                  style={{ margin: '6px 0 0', fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)' }}
                >
                  NEED A GENAI / AGENTIC ENGINEER WHO SHIPS END-TO-END?
                </h3>
              </div>
              <button type="button" className="btn-pixel btn-lime" onClick={onOpenCollab}>
                Start a Project / Hire <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <PixelEdge topColor="var(--blue)" bottomColor="var(--bg)" />

      {/* CHAPTER 02: COMPLETE SHIPPED & GITHUB REPO EXPLORER (CREAM) */}
      <section id="explorer" className="chapter-section surface-bg">
        <div className="container">
          <div className="chapter-head" data-reveal="">
            <div>
              <div className="eyebrow-pill">
                <span className="eyebrow-idx">02</span>
                <span>BUILD ARCHIVE &amp; LIVE GITHUB</span>
              </div>
              <h2 className="chapter-title" style={{ color: 'var(--ink)' }}>
                EVERY SYSTEM.
                <br />
                <span style={{ color: 'var(--blue)' }}>ZERO FLUFF.</span>
              </h2>
            </div>
            <div className="mono-tag" style={{ color: 'var(--muted)' }}>
              {sync.sources.github === 'live'
                ? `● SYNCED LIVE FROM GITHUB (${sync.publicReposCount} PUBLIC REPOS)`
                : `● ${sync.publicReposCount} PUBLIC REPOS VERIFIED`}
            </div>
          </div>

          <div className="explorer-toolbar">
            <div className="seg-toggle" role="tablist" aria-label="Explorer source view">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'curated'}
                className={`seg-btn ${viewMode === 'curated' ? 'active' : ''}`}
                onClick={() => setViewMode('curated')}
              >
                Case Studies ({PROJECTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'github'}
                className={`seg-btn ${viewMode === 'github' ? 'active' : ''}`}
                onClick={() => setViewMode('github')}
              >
                GitHub Feed ({sync.repos.length})
              </button>
            </div>

            <div className="search-input-wrap">
              <Search size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search LangGraph, CrewAI, CV..."
                aria-label="Filter projects"
              />
            </div>
          </div>

          {viewMode === 'curated' && (
            <>
              <div className="filter-pills">
                {CATEGORIES.map((cat) => {
                  const count =
                    cat === 'All'
                      ? PROJECTS.length
                      : PROJECTS.filter((p) => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-pill ${category === cat ? 'active' : ''}`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="projects-grid">
                {filteredCurated.map((project, idx) => (
                  <article
                    key={project.id}
                    className="project-card"
                    data-reveal=""
                    style={{ '--delay': `${(idx % 6) * 55}ms` } as CSSProperties}
                  >
                    <div>
                      <div className="bento-top-row">
                        <span className="mono-tag" style={{ color: 'var(--blue)' }}>
                          {project.num} · {project.category}
                        </span>
                        <span className="stage-pill lime">{project.stage}</span>
                      </div>
                      <h3
                        className="pixel-subdisplay"
                        style={{ margin: '12px 0 4px', fontSize: '1.45rem' }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="mono-tag"
                        style={{ margin: '0 0 10px', color: 'var(--muted)', fontSize: '0.68rem' }}
                      >
                        {project.tagline}
                      </p>
                      <p className="bento-desc" style={{ fontSize: '0.9rem' }}>
                        {project.summary}
                      </p>
                      <div className="tag-row">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-card-actions">
                      <button
                        type="button"
                        className="card-link-btn blue"
                        onClick={() => onSelectProject(project)}
                      >
                        Blueprint <ArrowRight size={12} />
                      </button>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="card-link-btn"
                          >
                            Live <ExternalLink size={12} />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="card-link-btn"
                        >
                          <Github size={12} /> Code
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {viewMode === 'github' && (
            <div className="projects-grid">
              {filteredRepos.map((repo, idx) => (
                <article
                  key={repo.id}
                  className="project-card"
                  data-reveal=""
                  style={{ '--delay': `${(idx % 6) * 45}ms` } as CSSProperties}
                >
                  <div>
                    <div className="bento-top-row">
                      <span className="mono-tag" style={{ color: 'var(--blue)' }}>
                        {repo.language || 'Repository'}
                      </span>
                      <span className="stage-pill">
                        {new Date(repo.updated_at).toLocaleDateString('en-US', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <h3
                      className="pixel-subdisplay"
                      style={{
                        margin: '12px 0 8px',
                        fontSize: '1.25rem',
                        wordBreak: 'break-word',
                      }}
                    >
                      {repo.name}
                    </h3>
                    <p className="bento-desc" style={{ fontSize: '0.88rem' }}>
                      {repo.description ||
                        'Open-source AI, automation, or software engineering repository by Vinay Kumar Rout.'}
                    </p>
                  </div>

                  <div className="project-card-actions">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="card-link-btn blue"
                    >
                      <Github size={12} /> View Repo <ArrowUpRight size={12} />
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="card-link-btn"
                      >
                        Live App <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
