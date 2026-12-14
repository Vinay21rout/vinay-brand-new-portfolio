import { CSSProperties } from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { PortfolioSyncState } from '../hooks/usePortfolioSync';
import { PixelEdge } from './PixelEdge';

interface ExperienceTimelineProps {
  sync: PortfolioSyncState;
}

export function ExperienceTimeline({ sync }: ExperienceTimelineProps) {
  const { experiences, achievements, degree, university, gradYear, cgpa, classXii } =
    sync.linkedin;

  return (
    <>
      <PixelEdge topColor="var(--lime)" bottomColor="var(--ink)" />

      <section id="journey" className="chapter-section surface-ink">
        <div className="container">
          <div className="chapter-head" data-reveal="">
            <div>
              <div className="eyebrow-pill">
                <span className="eyebrow-idx">04</span>
                <span style={{ color: 'var(--bg)' }}>
                  EXPERIENCE &amp; CREDENTIALS · SYNCED FROM PROFILE JSON
                </span>
              </div>
              <h2 className="chapter-title" style={{ color: 'var(--bg)' }}>
                FIELD TESTED.
                <br />
                <span style={{ color: 'var(--lime)' }}>SHIPPING DAILY.</span>
              </h2>
            </div>
            <p className="chapter-sub" style={{ color: 'rgba(247,245,239,0.78)' }}>
              From building generative AI systems at Pivot AI to full-stack web delivery at
              InAmigos Foundation and campus leadership for EDC IIT Delhi.
            </p>
          </div>

          <div className="exp-layout">
            <div>
              {experiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="exp-card"
                  data-reveal="left"
                  style={{ '--delay': `${idx * 90}ms` } as CSSProperties}
                >
                  <div className="exp-card-head">
                    <span className="mono-tag" style={{ color: 'var(--lime)' }}>
                      <Briefcase size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                      {exp.num} · {exp.period}
                    </span>
                    <span className={`stage-pill ${exp.status === 'ONGOING' ? 'lime' : ''}`}>
                      {exp.status}
                    </span>
                  </div>

                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-org">
                    {exp.org} ·{' '}
                    <span style={{ color: 'rgba(247,245,239,0.65)' }}>{exp.location}</span>
                  </div>

                  <p
                    style={{
                      margin: '12px 0 0',
                      color: 'rgba(247,245,239,0.88)',
                      fontSize: '0.94rem',
                      lineHeight: 1.5,
                    }}
                  >
                    {exp.summary}
                  </p>

                  <ul className="exp-bullets">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <div className="tag-row">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="tech-tag"
                        style={{
                          background: 'rgba(247,245,239,0.08)',
                          color: 'var(--bg)',
                          borderColor: 'rgba(247,245,239,0.28)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <aside data-reveal="" style={{ '--delay': '120ms' } as CSSProperties}>
              <div className="way-box">
                <div className="mono-tag" style={{ color: 'var(--lime)', marginBottom: 10 }}>
                  ENGINEERING PHILOSOPHY
                </div>
                <div
                  style={{
                    fontSize: '0.86rem',
                    color: 'rgba(247,245,239,0.52)',
                    textDecoration: 'line-through',
                    marginBottom: 12,
                    fontFamily: 'var(--f-mono)',
                  }}
                >
                  THE OLD WAY: Watch tutorials → Collect certificates → Hope for an interview
                </div>
                <div
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--bg)',
                    fontWeight: 600,
                    lineHeight: 1.45,
                  }}
                >
                  THE BUILDER WAY: <span style={{ color: 'var(--lime)' }}>Spot real bottleneck</span>{' '}
                  → Architect multi-agent or ML pipeline → Add guardrails → Ship clean UI → Document
                  on GitHub.
                </div>
              </div>

              <div className="edu-box" style={{ marginBottom: 16 }}>
                <div className="mono-tag" style={{ color: 'var(--lime)', marginBottom: 10 }}>
                  <GraduationCap size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                  EDUCATION
                </div>
                <h3
                  className="pixel-subdisplay"
                  style={{ margin: '0 0 6px', fontSize: '1.35rem', color: 'var(--bg)' }}
                >
                  {degree}
                </h3>
                <div className="mono-tag" style={{ color: 'rgba(247,245,239,0.75)' }}>
                  {university} · {gradYear}
                </div>
                <div
                  style={{
                    marginTop: 12,
                    display: 'inline-block',
                    padding: '6px 12px',
                    background: 'var(--lime)',
                    color: 'var(--ink)',
                    fontFamily: 'var(--f-mono)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                  }}
                >
                  CGPA: {cgpa} (Current)
                </div>
                <p
                  style={{
                    margin: '12px 0 0',
                    fontSize: '0.86rem',
                    color: 'rgba(247,245,239,0.72)',
                  }}
                >
                  {classXii}
                </p>
              </div>

              <div className="edu-box">
                <div className="mono-tag" style={{ color: 'var(--lime)', marginBottom: 12 }}>
                  <Award size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                  HACKATHONS &amp; CERTS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {achievements.map((item) => (
                    <div
                      key={item.code}
                      style={{
                        paddingBottom: 10,
                        borderBottom: '1px solid rgba(247,245,239,0.14)',
                      }}
                    >
                      <div className="mono-tag" style={{ color: 'var(--lime)', fontSize: '0.66rem' }}>
                        {item.code}
                      </div>
                      <div style={{ fontWeight: 700, marginTop: 3, color: 'var(--bg)' }}>
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.84rem',
                          color: 'rgba(247,245,239,0.72)',
                          marginTop: 2,
                        }}
                      >
                        {item.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
