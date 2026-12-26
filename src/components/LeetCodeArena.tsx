import { CSSProperties, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Building2,
  Code2,
  Flame,
  Github,
  RefreshCw,
  Target,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { CompanyProgressItem, PortfolioSyncState } from '../hooks/usePortfolioSync';
import { PixelEdge } from './PixelEdge';

interface LeetCodeArenaProps {
  sync: PortfolioSyncState;
}

function heatLevel(count: number): number {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  return 3;
}

export function LeetCodeArena({ sync }: LeetCodeArenaProps) {
  const lc = sync.leetcode;
  const total = Math.max(lc.totalSolved, 1);
  const easyPct = Math.round((lc.easy.solved / total) * 100);
  const medPct = Math.round((lc.medium.solved / total) * 100);
  const hardPct = Math.round((lc.hard.solved / total) * 100);

  const companyData = lc.companyAnalysis;
  const companies = companyData?.companies || [];
  const topCompany = companyData?.topCompany || companies[0] || null;

  const [selectedCompanyName, setSelectedCompanyName] = useState<string>('');
  const [companyTab, setCompanyTab] = useState<'matched' | 'targets'>('matched');

  useEffect(() => {
    if (!selectedCompanyName && topCompany?.company) {
      setSelectedCompanyName(topCompany.company);
    }
  }, [selectedCompanyName, topCompany]);

  const selectedCompany: CompanyProgressItem | null =
    companies.find((c) => c.company === selectedCompanyName) || topCompany;

  const maxMatched = Math.max(...companies.map((c) => c.matchedCount), 1);
  const topics = lc.topicBreakdown || [];
  const maxTopicCount = Math.max(...topics.map((t) => t.count), 1);
  const heatmapDays = lc.calendarAnalytics?.days || [];
  const weeklyVelocity = lc.calendarAnalytics?.weeklyVelocity || [];
  const maxWeekly = Math.max(...weeklyVelocity.map((w) => w.submissions), 1);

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
                  LEETCODE &amp; COMPANY ANALYTICS ·{' '}
                  {sync.sources.leetcode === 'live' ? 'LIVE API' : 'AUTO-SNAPSHOT'} (
                  {syncedTimeLabel})
                </span>
              </div>
              <h2 className="chapter-title" style={{ color: 'var(--ink)' }}>
                CONSISTENCY IN
                <br />
                <span style={{ color: 'var(--blue)' }}>CODE &amp; COMPANIES.</span>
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

          {/* ROW 1: TOP ACHIEVEMENT KPI STRIP */}
          <div className="lc-kpi-strip" data-reveal="">
            <div className="lc-kpi-tile">
              <span className="mono-tag" style={{ color: 'var(--muted)' }}>
                TOTAL SOLVED
              </span>
              <strong>{lc.totalSolved}</strong>
              <span>
                {lc.easy.solved}E · {lc.medium.solved}M · {lc.hard.solved}H ({lc.totalSubmissions}{' '}
                AC)
              </span>
            </div>
            <div className="lc-kpi-tile highlight">
              <span className="mono-tag" style={{ color: 'var(--ink)' }}>
                <Award size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                #1 TOP COMPANY MATCH
              </span>
              <strong>{topCompany ? topCompany.company : 'Bloomberg'}</strong>
              <span>
                {topCompany
                  ? `${topCompany.matchedCount} high-freq solved · ${topCompany.topicReadinessPct}% topic match`
                  : 'Analyzing company dataset'}
              </span>
            </div>
            <div className="lc-kpi-tile">
              <span className="mono-tag" style={{ color: 'var(--muted)' }}>
                CONSISTENCY STREAK
              </span>
              <strong>{lc.streak}d</strong>
              <span>{lc.totalActiveDays} active days logged</span>
            </div>
            <div className="lc-kpi-tile">
              <span className="mono-tag" style={{ color: 'var(--muted)' }}>
                COMPANIES BENCHMARKED
              </span>
              <strong>{companyData?.companiesAnalyzed || 23}</strong>
              <span>
                {companyData?.trackedSolvedCount || 24} tracked slugs vs liquidslr dataset
              </span>
            </div>
          </div>

          {/* ROW 2: COMPANY-WISE PROGRESS CHART & INTERACTIVE TARGET INSPECTOR */}
          {companies.length > 0 && (
            <div className="leetcode-grid" style={{ marginTop: 20 }}>
              <div className="lc-panel" data-reveal="left">
                <div className="lc-panel-head">
                  <span className="mono-tag">
                    <Building2 size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                    COMPANY-WISE ACHIEVEMENT RANKING
                  </span>
                  <a
                    href="https://github.com/liquidslr/leetcode-company-wise-problems"
                    target="_blank"
                    rel="noreferrer"
                    className="mono-tag"
                    style={{ color: 'var(--blue)', textDecoration: 'none' }}
                  >
                    liquidslr/dataset ↗
                  </a>
                </div>

                <p className="lc-panel-note">
                  Click any company bar to inspect matched problems and next high-frequency targets.
                  Ranked by matched solved problems, frequency weight, and 95-problem topic overlap.
                </p>

                <div className="company-bars">
                  {companies.slice(0, 10).map((item, idx) => {
                    const isSelected = selectedCompany?.company === item.company;
                    const barPct = Math.max(Math.round((item.matchedCount / maxMatched) * 100), 8);
                    return (
                      <button
                        key={item.company}
                        type="button"
                        className={`company-bar-row ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedCompanyName(item.company)}
                      >
                        <div className="company-bar-meta">
                          <span className="company-rank">
                            #{idx + 1} {item.company}
                            {idx === 0 && <em className="top-pill">ACHIEVING MOST</em>}
                          </span>
                          <span className="mono-tag" style={{ fontSize: '0.68rem' }}>
                            {item.matchedCount} solved · {item.topicReadinessPct}% topic
                          </span>
                        </div>
                        <div className="company-bar-track">
                          <div
                            className="company-bar-fill"
                            style={{ width: `${barPct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedCompany && (
                <div
                  className="lc-panel"
                  data-reveal=""
                  style={{ '--delay': '100ms' } as CSSProperties}
                >
                  <div className="lc-panel-head">
                    <div>
                      <span className="mono-tag" style={{ color: 'var(--blue)' }}>
                        COMPANY INSPECTOR
                      </span>
                      <h3
                        className="pixel-subdisplay"
                        style={{ margin: '4px 0 0', fontSize: '1.65rem' }}
                      >
                        {selectedCompany.company}
                      </h3>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="stage-pill lime">
                        {selectedCompany.topicReadinessPct}% TOPIC READY
                      </span>
                      <div
                        className="mono-tag"
                        style={{ color: 'var(--muted)', fontSize: '0.64rem', marginTop: 4 }}
                      >
                        {selectedCompany.matchedCount} / {selectedCompany.totalProblems} in repo
                      </div>
                    </div>
                  </div>

                  <div className="tag-row" style={{ marginTop: 0, marginBottom: 14 }}>
                    {selectedCompany.topTopics.map((topic) => (
                      <span key={topic} className="tech-tag">
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="seg-toggle" style={{ marginBottom: 14, width: '100%' }}>
                    <button
                      type="button"
                      className={`seg-btn ${companyTab === 'matched' ? 'active' : ''}`}
                      style={{ flex: 1 }}
                      onClick={() => setCompanyTab('matched')}
                    >
                      Matched Solved ({selectedCompany.matchedProblems.length})
                    </button>
                    <button
                      type="button"
                      className={`seg-btn ${companyTab === 'targets' ? 'active' : ''}`}
                      style={{ flex: 1 }}
                      onClick={() => setCompanyTab('targets')}
                    >
                      <Target size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                      Next Targets ({selectedCompany.nextTargets.length})
                    </button>
                  </div>

                  <div className="recent-ac-list">
                    {(companyTab === 'matched'
                      ? selectedCompany.matchedProblems.slice(0, 7)
                      : selectedCompany.nextTargets
                    ).map((prob) => (
                      <a
                        key={prob.slug}
                        href={`https://leetcode.com/problems/${prob.slug}/`}
                        target="_blank"
                        rel="noreferrer"
                        className="recent-ac-row"
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{prob.title}</div>
                          <div
                            className="mono-tag"
                            style={{ color: 'var(--muted)', fontSize: '0.62rem' }}
                          >
                            Freq {prob.frequency}% · {prob.topics.slice(0, 2).join(' · ')}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span
                            className={`stage-pill ${
                              prob.difficulty === 'EASY' ? 'lime' : ''
                            }`}
                          >
                            {prob.difficulty}
                          </span>
                          <ArrowUpRight size={14} />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ROW 3: DSA TOPIC MASTERY GRAPH & 16-WEEK HEATMAP + VELOCITY CHART */}
          <div className="leetcode-grid" style={{ marginTop: 20 }}>
            <div className="lc-panel" data-reveal="left">
              <div className="lc-panel-head">
                <span className="mono-tag">
                  <BarChart3 size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                  DSA TOPIC MASTERY ({lc.totalSolved} PROBLEMS)
                </span>
                <span className="mono-tag" style={{ color: 'var(--blue)' }}>
                  LIVE TAGS
                </span>
              </div>

              <div className="topic-bars">
                {topics.slice(0, 10).map((t) => {
                  const pct = Math.max(Math.round((t.count / maxTopicCount) * 100), 6);
                  return (
                    <div key={t.tag} className="topic-bar-item">
                      <div className="topic-bar-label">
                        <span>{t.tag}</span>
                        <span className="mono-tag" style={{ fontSize: '0.68rem' }}>
                          {t.count}
                        </span>
                      </div>
                      <div className="topic-bar-track">
                        <div
                          className={`topic-bar-fill tier-${t.tier}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="topic-legend">
                <span>
                  <i className="leg-dot fundamental" /> Fundamental
                </span>
                <span>
                  <i className="leg-dot intermediate" /> Intermediate
                </span>
                <span>
                  <i className="leg-dot advanced" /> Advanced
                </span>
              </div>
            </div>

            <div
              className="lc-panel"
              data-reveal=""
              style={{ '--delay': '120ms' } as CSSProperties}
            >
              <div className="lc-panel-head">
                <span className="mono-tag">16-WEEK SUBMISSION HEATMAP &amp; VELOCITY</span>
                <span className="mono-tag" style={{ color: 'var(--blue)' }}>
                  {lc.calendarAnalytics?.totalCalendarSubmissions ?? lc.totalSubmissions} RUNS
                </span>
              </div>

              {heatmapDays.length > 0 && (
                <div className="heatmap-wrap">
                  <div className="heatmap-grid" role="img" aria-label="16-week LeetCode activity">
                    {heatmapDays.map((day) => (
                      <div
                        key={day.date}
                        className={`heat-cell lvl-${heatLevel(day.count)}`}
                        title={`${day.date}: ${day.count} submissions`}
                      />
                    ))}
                  </div>
                  <div className="heatmap-legend">
                    <span>Less</span>
                    <i className="heat-cell lvl-0" />
                    <i className="heat-cell lvl-1" />
                    <i className="heat-cell lvl-2" />
                    <i className="heat-cell lvl-3" />
                    <span>More</span>
                  </div>
                </div>
              )}

              {weeklyVelocity.length > 0 && (
                <div className="velocity-box">
                  <div
                    className="mono-tag"
                    style={{ color: 'var(--muted)', fontSize: '0.66rem', marginBottom: 10 }}
                  >
                    8-WEEK SUBMISSION MOMENTUM
                  </div>
                  <div className="velocity-bars">
                    {weeklyVelocity.map((w) => {
                      const hPct = Math.max(Math.round((w.submissions / maxWeekly) * 100), 6);
                      return (
                        <div key={w.label} className="velocity-col">
                          <span className="velocity-val">{w.submissions}</span>
                          <div className="velocity-track">
                            <div className="velocity-fill" style={{ height: `${hPct}%` }} />
                          </div>
                          <span className="velocity-lbl">{w.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ROW 4: DIFFICULTY BREAKDOWN & RECENT ACCEPTED SUBMISSIONS */}
          <div className="leetcode-grid" style={{ marginTop: 20 }}>
            <div className="lc-panel" data-reveal="left">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px',
                }}
              >
                <span className="mono-tag">DIFFICULTY BREAKDOWN</span>
                <span
                  className="stage-pill lime"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <Flame size={12} /> {lc.streak} DAY STREAK
                </span>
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
