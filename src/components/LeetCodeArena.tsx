import { CSSProperties } from 'react';
import { ArrowUpRight, Code2, Flame, Github, RefreshCw } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { PortfolioSyncState } from '../hooks/usePortfolioSync';
import { PixelEdge } from './PixelEdge';

interface LeetCodeArenaProps {
  sync: PortfolioSyncState;
}

export function LeetCodeArena({ sync }: LeetCodeArenaProps) {
  const lc = sync.leetcode;
  const total = Math.max(lc.totalSolved, 1);
  const easyPct = Math.round((lc.easy.solved / total) * 100);
  const medPct = Math.round((lc.medium.solved / total) * 100);
  const hardPct = Math.round((lc.hard.solved / total) * 100);

  const syncedTimeLabel = new Date(sync.syncedAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <>
      <PixelEdge topColor="var(--bg)" bottomColor="var(--lime)" />

      <section id="leetcode" className="chapter-section surface-lime">
        <div className="container">
          <div className="chapter-head" data-reveal="">
            <div>
              <div className="eyebrow-pill">
                <span
                  className="eyebrow-idx"
                  style={{ background: 'var(--ink)', color: 'var(--lime)' }}
                >
                  03
                </span>
                <span>
                  LEETCODE &amp; DSA TELEMETRY ·{' '}
                  {sync.sources.leetcode === 'live' ? 'LIVE API' : 'AUTO-SNAPSHOT'} ({syncedTimeLabel})
                </span>
              </div>
              <h2 className="chapter-title" style={{ color: 'var(--ink)' }}>
                CONSISTENCY IN
                <br />
                <span style={{ color: 'var(--blue)' }}>CODE &amp; LOGIC.</span>
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button
                type="button"
                className="btn-pixel btn-cream"
                onClick={() => void sync.refreshNow(true)}
                disabled={sync.isRefreshing}
              >
                <RefreshCw
                  size={15}
                  style={{
                    animation: sync.isRefreshing ? 'spin 0.8s linear infinite' : undefined,
                  }}
                />
                {sync.isRefreshing ? 'Syncing...' : 'Refresh LeetCode'}
              </button>
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pixel btn-ink"
              >
                <Code2 size={15} /> @Vinay21rout <ArrowUpRight size={15} />
              </a>
              <a
                href="https://github.com/Vinay21rout/neetcode-submissions"
                target="_blank"
                rel="noreferrer"
                className="btn-pixel btn-cream"
              >
                <Github size={15} /> NeetCode Repo
              </a>
            </div>
          </div>

          <div className="leetcode-grid">
            <div className="lc-panel" data-reveal="left">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px',
                }}
              >
                <span className="mono-tag">SOLVED BREAKDOWN</span>
                <span
                  className="stage-pill lime"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <Flame size={12} /> {lc.streak} DAY STREAK
                </span>
              </div>

              <div className="lc-big-stats">
                <div className="lc-stat-box">
                  <strong>{lc.totalSolved}</strong>
                  <span>Problems Solved</span>
                </div>
                <div className="lc-stat-box">
                  <strong>{lc.totalActiveDays}</strong>
                  <span>Active Days</span>
                </div>
                <div className="lc-stat-box">
                  <strong>{lc.totalSubmissions}</strong>
                  <span>Accepted Runs</span>
                </div>
              </div>

              <div className="diff-row">
                <div className="diff-head">
                  <span>EASY ({lc.easy.solved} solved)</span>
                  <span>{lc.easy.submissions} AC submissions</span>
                </div>
                <div className="diff-track">
                  <div className="diff-fill easy" style={{ width: `${easyPct}%` }} />
                </div>
              </div>

              <div className="diff-row">
                <div className="diff-head">
                  <span>MEDIUM ({lc.medium.solved} solved)</span>
                  <span>{lc.medium.submissions} AC submissions</span>
                </div>
                <div className="diff-track">
                  <div className="diff-fill medium" style={{ width: `${medPct}%` }} />
                </div>
              </div>

              <div className="diff-row" style={{ marginBottom: 18 }}>
                <div className="diff-head">
                  <span>HARD ({lc.hard.solved} solved)</span>
                  <span>{lc.hard.submissions} AC submissions</span>
                </div>
                <div className="diff-track">
                  <div
                    className="diff-fill hard"
                    style={{ width: `${Math.max(hardPct, 5)}%` }}
                  />
                </div>
              </div>

              <div style={{ paddingTop: 14, borderTop: '1px solid var(--rule)' }}>
                <div className="mono-tag" style={{ color: 'var(--muted)', marginBottom: 8 }}>
                  LEETCODE PROFILE SKILL TAGS
                </div>
                <div className="tag-row" style={{ marginTop: 0 }}>
                  {lc.skillTags.map((tag) => (
                    <span
                      key={tag}
                      className="tech-tag"
                      style={{ background: 'var(--lime)', fontWeight: 700 }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="lc-panel"
              data-reveal=""
              style={{ '--delay': '120ms' } as CSSProperties}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px',
                }}
              >
                <span className="mono-tag">RECENT ACCEPTED SUBMISSIONS</span>
                <span className="mono-tag" style={{ color: 'var(--blue)' }}>
                  PYTHON · DSA
                </span>
              </div>

              <div className="recent-ac-list">
                {lc.recentSolved.map((problem) => (
                  <a
                    key={problem.slug}
                    href={`https://leetcode.com/problems/${problem.slug}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="recent-ac-row"
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{problem.title}</div>
                      <div className="mono-tag" style={{ color: 'var(--muted)', fontSize: '0.64rem' }}>
                        {problem.topic}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="stage-pill">{problem.difficulty}</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
