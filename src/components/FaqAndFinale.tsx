import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, PROFILE } from '../data/profileData';
import { PixelEdge } from './PixelEdge';

interface FaqAndFinaleProps {
  onOpenCollab: () => void;
  onOpenResume: () => void;
}

const MASCOT_QUIPS = [
  'LangGraph nodes compiled!',
  '30 repos & shipping daily.',
  '27-day LeetCode streak!',
  'Ready for GenAI internships!',
];

export function FaqAndFinale({ onOpenCollab, onOpenResume }: FaqAndFinaleProps) {
  const [openFaq, setOpenFaq] = useState<string>('01');
  const [hopping, setHopping] = useState(false);
  const [quipIdx, setQuipIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleMascotClick = () => {
    setHopping(true);
    setQuipIdx((i) => (i + 1) % MASCOT_QUIPS.length);
    window.setTimeout(() => setHopping(false), 500);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <PixelEdge topColor="var(--lavender)" bottomColor="#FFFFFF" />

      {/* FAQ SECTION */}
      <section id="faq" className="chapter-section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="faq-layout">
            <div data-reveal="left">
              <div className="eyebrow-pill">
                <span className="eyebrow-idx">06</span>
                <span>QUICK ANSWERS</span>
              </div>
              <h2 className="chapter-title" style={{ color: 'var(--ink)' }}>
                QUESTIONS?
                <br />
                <span style={{ color: 'var(--blue)' }}>STRAIGHT ANSWERS.</span>
              </h2>
              <p className="chapter-sub" style={{ marginTop: 14, color: 'var(--muted)' }}>
                Everything a hiring manager, founder, or hackathon teammate usually asks before
                hopping on a call.
              </p>
              <div style={{ marginTop: 22 }}>
                <button type="button" className="btn-pixel btn-lime" onClick={onOpenCollab}>
                  Ping Vinay Directly <ArrowUpRight size={15} />
                </button>
              </div>
            </div>

            <div data-reveal="">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaq === item.num;
                return (
                  <div key={item.num} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? '' : item.num)}
                    >
                      <span className="faq-q-wrap">
                        <span className="faq-idx">{item.num}</span>
                        <span className="faq-q">{item.q}</span>
                      </span>
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PixelEdge topColor="#FFFFFF" bottomColor="var(--ink)" />

      {/* FINALE SECTION */}
      <section className="finale-section surface-ink">
        <div className="container">
          <div className="finale-inner" data-reveal="">
            <div style={{ maxWidth: 740 }}>
              <div className="mono-tag" style={{ color: 'var(--lime)', marginBottom: 12 }}>
                READY FOR GENAI · AGENTIC AI · ML INTERNSHIPS
              </div>
              <h2
                className="pixel-display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(3.2rem, 7.8vw, 6.6rem)',
                  color: 'var(--bg)',
                }}
              >
                DON&apos;T JUST TALK AI.
                <br />
                <span style={{ color: 'var(--lime)' }}>BUILD IT WITH VINAY.</span>
              </h2>
              <p
                style={{
                  margin: '18px 0 0',
                  color: 'rgba(247,245,239,0.82)',
                  fontSize: '1.05rem',
                  lineHeight: 1.5,
                  maxWidth: '52ch',
                }}
              >
                Available for internships, applied GenAI engineering teams, and ambitious product
                sprints. Let&apos;s ship something people actually use.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
                <button type="button" className="btn-pixel btn-on-dark" onClick={onOpenCollab}>
                  Start a Conversation <ArrowUpRight size={15} />
                </button>
                <button type="button" className="btn-pixel btn-cream" onClick={onOpenResume}>
                  <FileText size={15} /> Inspect Resume
                </button>
                <button type="button" className="btn-pixel btn-cream" onClick={handleCopyEmail}>
                  {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                  {copiedEmail ? 'Email Copied!' : PROFILE.email}
                </button>
              </div>
            </div>

            {/* Interactive Pixel Builder Mascot */}
            <div className="mascot-stage">
              <div className="mascot-bubble">{MASCOT_QUIPS[quipIdx]}</div>
              <button
                type="button"
                className={`mascot-btn ${hopping ? 'hopping' : ''}`}
                onClick={handleMascotClick}
                aria-label="Builder Bot Mascot — click to hop"
                title="Click me!"
              >
                <svg
                  className="mascot-svg"
                  viewBox="0 0 16 16"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  {/* Lime Hard Hat */}
                  <rect x="4" y="1" width="8" height="2" fill="#A6FF00" />
                  <rect x="3" y="3" width="10" height="1" fill="#A6FF00" />
                  <rect x="7" y="1" width="2" height="1" fill="#0E0E0E" />
                  {/* Cat / Bot Ears & Head */}
                  <rect x="4" y="4" width="8" height="6" fill="#F7F5EF" />
                  <rect x="3" y="5" width="1" height="4" fill="#F7F5EF" />
                  <rect x="12" y="5" width="1" height="4" fill="#F7F5EF" />
                  {/* Pixel Shades */}
                  <rect x="4" y="5" width="3" height="2" fill="#2400FF" />
                  <rect x="9" y="5" width="3" height="2" fill="#2400FF" />
                  <rect x="7" y="5" width="2" height="1" fill="#0E0E0E" />
                  {/* Smile */}
                  <rect x="7" y="8" width="2" height="1" fill="#0E0E0E" />
                  {/* Hoodie Body */}
                  <rect x="4" y="10" width="8" height="4" fill="#2400FF" />
                  <rect x="6" y="11" width="4" height="2" fill="#A6FF00" />
                  {/* Feet */}
                  <rect x="4" y="14" width="3" height="1" fill="#F7F5EF" />
                  <rect x="9" y="14" width="3" height="1" fill="#F7F5EF" />
                </svg>
              </button>
              <span className="mono-tag" style={{ color: 'rgba(247,245,239,0.55)', marginTop: 6 }}>
                TAP BOT
              </span>
            </div>
          </div>
        </div>

        <div className="ticker-band" aria-hidden="true">
          <div className="ticker-track">
            <span>OPEN TO GENAI · AGENTIC AI · ML INTERNSHIPS · LANGGRAPH · CREWAI · RAG ·</span>
            <span>OPEN TO GENAI · AGENTIC AI · ML INTERNSHIPS · LANGGRAPH · CREWAI · RAG ·</span>
          </div>
        </div>
      </section>

      {/* EDITORIAL FOOTER */}
      <footer className="site-footer surface-bg">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#top" className="brand-mark">
                {PROFILE.shortMark}
              </a>
              <p style={{ margin: '12px 0 14px', color: 'var(--muted)', maxWidth: '34ch', fontSize: '0.92rem' }}>
                {PROFILE.name} — GenAI Developer, Agentic AI Engineer &amp; B.Tech CSE (AI/ML)
                builder from Dhanbad / OPJU Raigarh.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="card-link-btn"
                  aria-label="Email Vinay"
                >
                  <Mail size={13} /> @
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card-link-btn"
                >
                  GH
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card-link-btn"
                >
                  IN
                </a>
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card-link-btn"
                >
                  LC
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Sections</h4>
              <ul>
                <li>
                  <a href="#flagship">Flagship Systems</a>
                </li>
                <li>
                  <a href="#explorer">GitHub Explorer</a>
                </li>
                <li>
                  <a href="#leetcode">LeetCode Arena</a>
                </li>
                <li>
                  <a href="#journey">Experience</a>
                </li>
                <li>
                  <a href="#stack">Agent Trace Lab</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Profiles</h4>
              <ul>
                <li>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                    GitHub (@{PROFILE.handle})
                  </a>
                </li>
                <li>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer">
                    LeetCode Profile (@{PROFILE.handle})
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Vinay21rout/neetcode-submissions"
                    target="_blank"
                    rel="noreferrer"
                  >
                    NeetCode Submissions
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Direct</h4>
              <ul>
                <li>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </li>
                <li>
                  <a href="tel:+918709265396">{PROFILE.phone}</a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      fontFamily: 'var(--f-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--blue)',
                    }}
                  >
                    Open Printable Resume ↗
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 10,
              paddingTop: 18,
              fontFamily: 'var(--f-mono)',
              fontSize: '0.72rem',
              color: 'var(--muted)',
            }}
          >
            <span>© 2026 {PROFILE.name}. GenAI Developer &amp; Agentic AI Engineer.</span>
            <span>OPJU Raigarh · CGPA 9.1 · India</span>
          </div>

          <div className="footer-watermark" aria-hidden="true">
            {PROFILE.shortMark}
          </div>
        </div>
      </footer>
    </>
  );
}
