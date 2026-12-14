import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profileData';

interface NavbarProps {
  activeChapter: string;
  onOpenCollab: () => void;
  onOpenResume: () => void;
}

export function Navbar({ activeChapter, onOpenCollab, onOpenResume }: NavbarProps) {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 260);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="site-header">
      <div className="container">
        <nav className={`nav-shell ${compact ? 'compact' : ''}`} aria-label="Primary">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a href="#top" className="brand-mark" aria-label="Vinay Kumar Rout Home">
              {PROFILE.shortMark}
            </a>
            {!compact ? (
              <span className="brand-status">
                <span className="status-dot" />
                Open to AI/ML Internships
              </span>
            ) : (
              <span
                className="mono-tag"
                style={{
                  padding: '3px 8px',
                  border: '1px solid var(--ink)',
                  background: 'var(--bg)',
                  color: 'var(--blue)',
                  fontSize: '0.68rem',
                }}
              >
                {activeChapter}
              </span>
            )}
          </div>

          {!compact && (
            <div className="nav-links">
              <a href="#flagship" className="nav-link">
                Systems
              </a>
              <a href="#explorer" className="nav-link">
                GitHub
              </a>
              <a href="#leetcode" className="nav-link">
                LeetCode
              </a>
              <a href="#journey" className="nav-link">
                Journey
              </a>
              <a href="#stack" className="nav-link">
                Stack
              </a>
            </div>
          )}

          <div className="nav-actions">
            <button
              type="button"
              className="btn-pixel btn-lime nav-cta"
              onClick={onOpenCollab}
            >
              Let&apos;s Build <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              className={`menu-btn ${compact ? 'show-desktop' : 'mobile-only'}`}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={15} /> : <Menu size={15} />}
              <span>Menu</span>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="menu-drawer" role="region" aria-label="Quick navigation drawer">
            <a href="#flagship" onClick={() => setMenuOpen(false)}>
              01 Flagship Systems <span>→</span>
            </a>
            <a href="#explorer" onClick={() => setMenuOpen(false)}>
              02 Repo Explorer <span>→</span>
            </a>
            <a href="#leetcode" onClick={() => setMenuOpen(false)}>
              03 LeetCode Arena <span>→</span>
            </a>
            <a href="#journey" onClick={() => setMenuOpen(false)}>
              04 Experience &amp; Edu <span>→</span>
            </a>
            <a href="#stack" onClick={() => setMenuOpen(false)}>
              05 Agent Lab &amp; Stack <span>→</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <FileText size={14} /> Interactive Resume
              </span>
              <span>↗</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              GitHub (@{PROFILE.handle}) <span>↗</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              LinkedIn Profile <span>↗</span>
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              LeetCode Profile <span>↗</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
