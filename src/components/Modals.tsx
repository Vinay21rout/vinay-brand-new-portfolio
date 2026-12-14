import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Github, Mail, Printer, X } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
} from '../data/profileData';
import { PortfolioSyncState } from '../hooks/usePortfolioSync';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectBlueprintModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-titlebar">
          <span>vinay?/project/{project.id}</span>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={14} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <span className="eyebrow-idx">{project.num}</span>
            <span className="mono-tag" style={{ color: 'var(--blue)' }}>
              {project.category}
            </span>
            <span className="stage-pill lime">{project.stage}</span>
          </div>

          <h2
            className="pixel-display"
            style={{ margin: '12px 0 6px', fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}
          >
            {project.title}
          </h2>
          <p className="mono-tag" style={{ color: 'var(--muted)', margin: '0 0 16px' }}>
            {project.tagline}
          </p>

          <p style={{ fontSize: '1.02rem', lineHeight: 1.55, margin: '0 0 22px' }}>
            {project.summary}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
              marginBottom: 22,
            }}
          >
            <div style={{ border: '2px solid var(--ink)', padding: 16, background: '#FFFFFF' }}>
              <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 10 }}>
                SYSTEM ARCHITECTURE
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55, fontSize: '0.92rem' }}>
                {project.architecture.map((step) => (
                  <li key={step} style={{ marginBottom: 6 }}>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ border: '2px solid var(--ink)', padding: 16, background: 'var(--lime)' }}>
              <div className="mono-tag" style={{ marginBottom: 10 }}>
                KEY IMPACT &amp; OUTCOMES
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55, fontSize: '0.92rem' }}>
                {project.impact.map((item) => (
                  <li key={item} style={{ marginBottom: 6, fontWeight: 600 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="tag-row" style={{ marginBottom: 22 }}>
            {project.stack.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-pixel btn-ink"
            >
              <Github size={15} /> Open GitHub Repository
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pixel btn-lime"
              >
                <ExternalLink size={15} /> Visit Live Deployment
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface CollabModalProps {
  open: boolean;
  onClose: () => void;
}

const INQUIRY_TYPES = [
  'GenAI / Agentic AI Internship',
  'ML Engineering Role',
  'Full-Stack AI Product Build',
  'Hackathon / Open Source',
];

export function CollabModal({ open, onClose }: CollabModalProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [track, setTrack] = useState(INQUIRY_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subject = encodeURIComponent(`[${track}] Opportunity / Collaboration from ${name || 'Builder'}`);
  const bodyText = `Hi Vinay,\n\nName: ${name || '—'}\nOrganization: ${org || '—'}\nTrack: ${track}\n\nDetails:\n${notes || 'Let’s connect regarding an AI/ML opportunity.'}`;
  const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\n\n${bodyText}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-titlebar">
          <span>vinay?/collab/start</span>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={14} />
          </button>
        </div>

        <div className="modal-body">
          <div className="collab-grid">
            <div>
              <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 6 }}>
                DIRECT INQUIRY COMPOSER
              </div>
              <h2 className="pixel-display" style={{ margin: '0 0 14px', fontSize: '2.7rem' }}>
                LET&apos;S BUILD SOMETHING REAL.
              </h2>

              <div className="field-group">
                <label htmlFor="collab-name">Your Name</label>
                <input
                  id="collab-name"
                  className="field-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                />
              </div>

              <div className="field-group">
                <label htmlFor="collab-org">Company / Team</label>
                <input
                  id="collab-org"
                  className="field-input"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="e.g. AI Startup / Recruiting Team"
                />
              </div>

              <div className="field-group">
                <label>What are we building?</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {INQUIRY_TYPES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`filter-pill ${track === item ? 'active' : ''}`}
                      onClick={() => setTrack(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="collab-notes">Quick Brief</label>
                <textarea
                  id="collab-notes"
                  className="field-input"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Role details, timeline, or AI product idea..."
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                <a href={mailtoHref} className="btn-pixel btn-lime">
                  <Mail size={15} /> Open in Email App
                </a>
                <button type="button" className="btn-pixel btn-cream" onClick={handleCopyBrief}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? 'Copied Brief!' : 'Copy Brief'}
                </button>
              </div>
            </div>

            <div
              style={{
                border: '2px solid var(--ink)',
                background: '#FFFFFF',
                boxShadow: '6px 6px 0 var(--blue)',
                padding: 20,
              }}
            >
              <div className="mono-tag" style={{ color: 'var(--muted)', marginBottom: 12 }}>
                YOUR BRIEF CARD, LIVE
              </div>
              <div
                style={{
                  border: '2px solid var(--ink)',
                  background: 'var(--bg)',
                  padding: 16,
                }}
              >
                <span className="stage-pill lime">{track}</span>
                <h3 className="pixel-subdisplay" style={{ margin: '12px 0 4px', fontSize: '1.45rem' }}>
                  {name || 'Your Name'}
                </h3>
                <div className="mono-tag" style={{ color: 'var(--blue)', fontSize: '0.7rem' }}>
                  {org || 'Your Organization'}
                </div>
                <p style={{ margin: '12px 0 0', fontSize: '0.92rem', lineHeight: 1.5 }}>
                  {notes ||
                    'Looking to collaborate with Vinay on Generative AI systems, LangGraph agents, or ML pipelines.'}
                </p>
              </div>

              <div
                style={{
                  marginTop: 16,
                  paddingTop: 14,
                  borderTop: '1px solid var(--hairline)',
                  fontFamily: 'var(--f-mono)',
                  fontSize: '0.74rem',
                  lineHeight: 1.7,
                }}
              >
                <div>
                  <strong>EMAIL:</strong> {PROFILE.email}
                </div>
                <div>
                  <strong>PHONE:</strong> {PROFILE.phone}
                </div>
                <div>
                  <strong>GITHUB:</strong> @{PROFILE.handle}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ResumeModalProps {
  open: boolean;
  sync: PortfolioSyncState;
  onClose: () => void;
}

export function ResumeModal({ open, sync, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-titlebar no-print">
          <span>vinay?/resume/inspect</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="modal-close"
              onClick={() => window.print()}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <Printer size={13} /> Print / Save PDF
            </button>
            <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
              <X size={14} />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ background: '#FFFFFF' }}>
          <div style={{ borderBottom: '2px solid var(--ink)', paddingBottom: 14, marginBottom: 18 }}>
            <h2 className="pixel-display" style={{ margin: 0, fontSize: '2.8rem' }}>
              {PROFILE.name}
            </h2>
            <div className="mono-tag" style={{ color: 'var(--blue)', marginTop: 4 }}>
              GenAI Developer · Agentic AI Engineer · AI/ML Engineer · CGPA 9.1
            </div>
            <div className="mono-tag" style={{ color: 'var(--muted)', marginTop: 6, fontSize: '0.68rem' }}>
              {PROFILE.phone} · {PROFILE.email} · {PROFILE.location} · github.com/{PROFILE.handle}
            </div>
          </div>

          <div style={{ marginBottom: 18 }}>
            <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 6 }}>
              OBJECTIVE
            </div>
            <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.5 }}>{PROFILE.manifestoQuote}</p>
          </div>

          <div style={{ marginBottom: 18 }}>
            <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 8 }}>
              EXPERIENCE
            </div>
            {sync.linkedin.experiences.map((exp) => (
              <div key={exp.id} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>
                    {exp.role} — {exp.org}
                  </span>
                  <span className="mono-tag" style={{ color: 'var(--muted)' }}>
                    {exp.period}
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text)', marginTop: 2 }}>
                  {exp.summary}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 18 }}>
            <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 8 }}>
              CORE PROJECTS
            </div>
            {PROJECTS.slice(0, 6).map((p) => (
              <div key={p.id} style={{ marginBottom: 8 }}>
                <strong>{p.title}</strong> — {p.tagline}:{' '}
                <span style={{ fontSize: '0.88rem', color: 'var(--text)' }}>{p.summary}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 18 }}>
            <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 8 }}>
              TECHNICAL SKILLS
            </div>
            {SKILL_GROUPS.map((g) => (
              <div key={g.id} style={{ fontSize: '0.88rem', marginBottom: 4 }}>
                <strong>{g.title}:</strong> {g.items.join(', ')}
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 14,
              paddingTop: 12,
              borderTop: '1px solid var(--rule)',
            }}
          >
            <div>
              <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 6 }}>
                EDUCATION
              </div>
              <div style={{ fontWeight: 700 }}>{sync.linkedin.degree}</div>
              <div style={{ fontSize: '0.86rem' }}>
                {sync.linkedin.university} ({sync.linkedin.gradYear}) · CGPA: {sync.linkedin.cgpa}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginTop: 4 }}>
                {sync.linkedin.classXii}
              </div>
            </div>
            <div>
              <div className="mono-tag" style={{ color: 'var(--blue)', marginBottom: 6 }}>
                ACHIEVEMENTS
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem' }}>
                {sync.linkedin.achievements.map((a) => (
                  <li key={a.code}>{a.title}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
