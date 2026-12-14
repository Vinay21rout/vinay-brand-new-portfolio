import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/profileData';
import { PortfolioSyncState } from '../hooks/usePortfolioSync';
import { PixelResolveImage } from './PixelResolveImage';

interface HeroSectionProps {
  sync: PortfolioSyncState;
  onOpenCollab: () => void;
  onOpenResume: () => void;
}

const CYCLE_WORDS = ['ARCHITECT IT.', 'AUTOMATE IT.', 'SHIP IT LIVE.'];

export function HeroSection({ sync, onOpenCollab, onOpenResume }: HeroSectionProps) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((idx) => (idx + 1) % CYCLE_WORDS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const metrics = HERO_METRICS.map((item) => {
    if (item.label === 'PUBLIC REPOS') {
      return {
        ...item,
        value: String(sync.publicReposCount),
        detail:
          sync.sources.github === 'live'
            ? `Live synced · @${PROFILE.handle}`
            : `GitHub @${PROFILE.handle}`,
      };
    }
    if (item.label === 'LEETCODE SOLVED') {
      return {
        ...item,
        value: String(sync.leetcode.totalSolved),
        detail: `${sync.leetcode.streak}-day streak · ${sync.leetcode.totalActiveDays} active days`,
      };
    }
    if (item.label === 'CGPA (AI/ML)') {
      return {
        ...item,
        value: sync.linkedin.cgpa.split('/')[0].trim(),
        detail: sync.linkedin.university,
      };
    }
    return item;
  });

  const allLive = sync.sources.github === 'live' && sync.sources.leetcode === 'live';
  const statusLabel = allLive
    ? '● GH + LEETCODE LIVE'
    : sync.sources.leetcode === 'live'
    ? '● LEETCODE LIVE · GH CACHED'
    : sync.sources.github === 'live'
    ? '● GITHUB LIVE'
    : '● SYNCED SNAPSHOT';

  return (
    <section id="top" className="hero-section surface-bg">
      <div className="container">
        <div className="hero-eyebrow-row">
          <div className="eyebrow-pill">
            <span className="eyebrow-idx">VKR // 00</span>
            <span>{PROFILE.name} · B.Tech CSE (AI/ML) &apos;28</span>
          </div>
          <div
            className="mono-tag"
            style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--muted)' }}
          >
            <span>{statusLabel}</span>
            <button
              type="button"
              className="card-link-btn"
              onClick={() => void sync.refreshNow(true)}
              disabled={sync.isRefreshing}
              title="Pull fresh GitHub & LeetCode telemetry now"
            >
              <RefreshCw
                size={12}
                style={{
                  animation: sync.isRefreshing ? 'spin 0.8s linear infinite' : undefined,
                }}
              />
              {sync.isRefreshing ? 'Syncing...' : 'Sync Live'}
            </button>
          </div>
        </div>

        <div className="hero-grid">
          <div>
            <h1 className="hero-title">
              <span className="hero-title-blue">{PROFILE.headlineLine1}</span>
              <span className="hero-title-cycle">{CYCLE_WORDS[wordIndex]}</span>
            </h1>

            <p className="hero-sub">{PROFILE.subheadline}</p>

            <div className="hero-cta-joined">
              <button
                type="button"
                className="joined-btn primary"
                onClick={onOpenCollab}
              >
                Hire / Collaborate <ArrowUpRight size={16} />
              </button>
              <button
                type="button"
                className="joined-btn secondary"
                onClick={onOpenResume}
              >
                <FileText size={15} /> Resume Blueprint <ArrowRight size={15} />
              </button>
            </div>

            <div className="hero-quick-links">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="social-chip"
              >
                <Github size={14} /> GitHub ({sync.publicReposCount})
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="social-chip"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                className="social-chip"
              >
                <Code2 size={14} /> LeetCode ({sync.leetcode.totalSolved})
              </a>
              <a href={`mailto:${PROFILE.email}`} className="social-chip">
                <Mail size={14} /> {PROFILE.email}
              </a>
            </div>
          </div>

          <aside className="hero-stage" aria-label="Builder Telemetry Stage">
            <div className="stage-chrome">
              <div className="chrome-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>vinay?/telemetry.sys</span>
              <span style={{ color: 'var(--lime)' }}>
                {allLive ? 'AUTO-SYNCED' : 'ONLINE'}
              </span>
            </div>

            <PixelResolveImage
              src={sync.avatarUrl || PROFILE.avatarUrl}
              alt="Vinay Kumar Rout profile avatar"
            />

            <div className="stage-telemetry">
              <div className="telemetry-cell">
                <span className="telemetry-label">Recent Role</span>
                <span className="telemetry-val">
                  {sync.linkedin.experiences[0]
                    ? `${sync.linkedin.experiences[0].role.replace('Generative AI', 'GenAI')} @ ${sync.linkedin.experiences[0].org}`
                    : 'GenAI Intern @ Pivot AI'}
                </span>
              </div>
              <div className="telemetry-cell">
                <span className="telemetry-label">Core Stack</span>
                <span className="telemetry-val">LangGraph · CrewAI · RAG</span>
              </div>
              <div className="telemetry-cell">
                <span className="telemetry-label">Academic</span>
                <span className="telemetry-val">OPJU · CGPA {sync.linkedin.cgpa}</span>
              </div>
              <div className="telemetry-cell">
                <span className="telemetry-label">DSA Streak</span>
                <span className="telemetry-val">
                  {sync.leetcode.streak} Days · {sync.leetcode.totalActiveDays} Active
                </span>
              </div>
            </div>
          </aside>
        </div>

        <div className="kpi-strip">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className={`kpi-card ${metric.accent === 'blue' ? 'accent-blue' : ''}`}
            >
              <span className={`kpi-badge ${metric.accent}`}>{metric.label}</span>
              <div className="kpi-num">{metric.value}</div>
              <div className="kpi-detail">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
