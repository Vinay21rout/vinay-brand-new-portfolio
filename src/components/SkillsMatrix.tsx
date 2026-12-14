import { CSSProperties, useEffect, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/profileData';
import { PixelEdge } from './PixelEdge';

interface SimPipeline {
  id: string;
  label: string;
  prompt: string;
  steps: Array<{ node: string; detail: string; ms: string }>;
  result: string;
}

const SIM_PIPELINES: SimPipeline[] = [
  {
    id: 'recruiter',
    label: 'RecruiterIQ (CrewAI)',
    prompt: 'Evaluate 12 resumes against GenAI Intern JD & draft HR emails',
    steps: [
      { node: 'ResumeParserAgent', detail: 'Extracts structured skills, CGPA 9.1 & projects JSON', ms: '120ms' },
      { node: 'JDAnalyzerAgent', detail: 'Identifies LangGraph, CrewAI, RAG & FastAPI rubrics', ms: '95ms' },
      { node: 'ATSScorerAgent', detail: 'Computes 94% match score + skill-gap matrix', ms: '140ms' },
      { node: 'HREmailWriterAgent', detail: 'Generates personalized shortlist invite via FastAPI', ms: '110ms' },
    ],
    result: 'Shortlist Ready · Match: 94% · Email queued for HR review',
  },
  {
    id: 'dbagent',
    label: 'DB-Agent (LangGraph)',
    prompt: 'Show top 5 departments by average salary in company DB',
    steps: [
      { node: 'DatabaseRouter', detail: 'Routes intent → company schema (employees, departments)', ms: '60ms' },
      { node: 'SQLCompilerNode', detail: 'Generates JOIN + AVG(salary) ORDER BY DESC LIMIT 5', ms: '135ms' },
      { node: 'SafetyGuardrail', detail: 'Blocks DROP/DELETE/TRUNCATE — verified READ-ONLY', ms: '12ms' },
      { node: 'NaturalAnswerNode', detail: 'Translates MySQL rows into plain-English summary', ms: '90ms' },
    ],
    result: 'Verified SQL executed safely · Zero destructive tokens detected',
  },
  {
    id: 'ppe',
    label: 'PPE Vision (YOLOv8)',
    prompt: 'Monitor industrial RTSP stream for helmet & vest compliance',
    steps: [
      { node: 'OpenCVFrameReader', detail: 'Captures stream frame & normalizes ROI bounds', ms: '18ms' },
      { node: 'YOLOv8Detector', detail: 'Detects Person + No-Helmet violation (~91% img acc)', ms: '34ms' },
      { node: 'SnapshotAnnotator', detail: 'Draws bounding boxes & timestamp overlay', ms: '11ms' },
      { node: 'TelegramAlertBot', detail: 'Dispatches annotated evidence frame to safety channel', ms: '85ms' },
    ],
    result: 'Alert dispatched in <150ms · Evidence archived cleanly',
  },
];

export function SkillsMatrix() {
  const [selectedSimId, setSelectedSimId] = useState<string>('recruiter');
  const [activeStep, setActiveStep] = useState<number>(4);
  const [running, setRunning] = useState<boolean>(false);

  const currentSim = SIM_PIPELINES.find((s) => s.id === selectedSimId) ?? SIM_PIPELINES[0];

  useEffect(() => {
    if (!running) return;
    setActiveStep(0);

    const timers = currentSim.steps.map((_, idx) =>
      window.setTimeout(() => {
        setActiveStep(idx + 1);
        if (idx === currentSim.steps.length - 1) {
          setRunning(false);
        }
      }, (idx + 1) * 420)
    );

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [running, currentSim]);

  const handleSelectSim = (id: string) => {
    setSelectedSimId(id);
    setRunning(false);
    setActiveStep(4);
  };

  return (
    <>
      <PixelEdge topColor="var(--ink)" bottomColor="var(--lavender)" />

      <section id="stack" className="chapter-section surface-lavender">
        <div className="container">
          <div className="chapter-head" data-reveal="">
            <div>
              <div className="eyebrow-pill">
                <span className="eyebrow-idx">05</span>
                <span>TECHNICAL ARCHITECTURE</span>
              </div>
              <h2 className="chapter-title" style={{ color: 'var(--ink)' }}>
                TOOLS &amp; LIVE
                <br />
                <span style={{ color: 'var(--blue)' }}>AGENT TRACE LAB.</span>
              </h2>
            </div>
            <p className="chapter-sub" style={{ color: 'var(--text)' }}>
              Every layer from vector indexing and agent state graphs to FastAPI backends and
              TypeScript interfaces. Try simulating one of Vinay&apos;s real pipelines on the right.
            </p>
          </div>

          <div className="stack-layout">
            <div>
              {SKILL_GROUPS.map((group, gIdx) => {
                const filledBlocks = Math.round(group.proficiency / 10);
                return (
                  <div
                    key={group.id}
                    className="skill-group-card"
                    data-reveal="left"
                    style={{ '--delay': `${gIdx * 75}ms` } as CSSProperties}
                  >
                    <div className="bento-top-row">
                      <span className="mono-tag" style={{ color: 'var(--blue)' }}>
                        {group.code}
                      </span>
                      <span className="mono-tag">{group.proficiency}%</span>
                    </div>
                    <h3
                      className="pixel-subdisplay"
                      style={{ margin: '8px 0 4px', fontSize: '1.3rem' }}
                    >
                      {group.title}
                    </h3>
                    <div className="pixel-meter" aria-hidden="true">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`pixel-block ${i < filledBlocks ? 'filled' : ''}`}
                          style={{ '--block-idx': i } as CSSProperties}
                        />
                      ))}
                    </div>
                    <div className="tag-row">
                      {group.items.map((item) => (
                        <span key={item} className="tech-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <aside
              className="sim-console"
              data-reveal="pop"
              style={{ '--delay': '120ms' } as CSSProperties}
              aria-label="Interactive Agent Trace Simulator"
            >
              <div className="stage-chrome">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Terminal size={14} color="#A6FF00" /> vinay?/agent-trace-sim
                </span>
                <button
                  type="button"
                  onClick={() => setRunning(true)}
                  className="card-link-btn"
                  style={{ background: 'var(--lime)', borderColor: 'var(--lime)' }}
                >
                  {running ? (
                    'Running...'
                  ) : activeStep >= currentSim.steps.length ? (
                    <>
                      <RotateCcw size={12} /> Replay Trace
                    </>
                  ) : (
                    <>
                      <Play size={12} /> Run Trace
                    </>
                  )}
                </button>
              </div>

              <div className="sim-prompt-tabs">
                {SIM_PIPELINES.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    className={`sim-tab ${sim.id === selectedSimId ? 'active' : ''}`}
                    onClick={() => handleSelectSim(sim.id)}
                  >
                    {sim.label}
                  </button>
                ))}
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  border: '1px solid rgba(247,245,239,0.22)',
                  marginBottom: 14,
                  fontFamily: 'var(--f-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--lime)',
                }}
              >
                &gt; INPUT: &ldquo;{currentSim.prompt}&rdquo;
              </div>

              <div>
                {currentSim.steps.map((step, index) => {
                  const isDone = activeStep > index;
                  const isActive = running && activeStep === index;
                  return (
                    <div
                      key={step.node}
                      className={`sim-node ${isActive ? 'active' : isDone ? 'done' : ''}`}
                    >
                      <CheckCircle2
                        size={16}
                        color={isDone ? '#A6FF00' : 'rgba(247,245,239,0.3)'}
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontFamily: 'var(--f-mono)',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                          }}
                        >
                          <span>{step.node}</span>
                          <span style={{ color: 'var(--lime)' }}>{step.ms}</span>
                        </div>
                        <div
                          style={{
                            fontSize: '0.82rem',
                            color: 'rgba(247,245,239,0.74)',
                            marginTop: 3,
                          }}
                        >
                          {step.detail}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 14,
                  padding: '10px 12px',
                  background:
                    activeStep >= currentSim.steps.length
                      ? 'rgba(166,255,0,0.14)'
                      : 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--lime)',
                  fontFamily: 'var(--f-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--bg)',
                }}
              >
                OUTPUT:{' '}
                <strong style={{ color: 'var(--lime)' }}>
                  {activeStep >= currentSim.steps.length
                    ? currentSim.result
                    : 'Executing pipeline graph...'}
                </strong>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
