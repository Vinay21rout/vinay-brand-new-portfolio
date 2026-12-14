import { CSSProperties } from 'react';
import { PROFILE } from '../data/profileData';

const CROSSED_ITEMS = [
  '“Just another ChatGPT wrapper.”',
  '“Tutorials that never leave Jupyter.”',
  '“Agents with zero guardrails.”',
  '“Theory without shipping real UI.”',
];

const CHAPTERS = [
  { num: '01', label: 'Flagship Systems', href: '#flagship' },
  { num: '02', label: 'GitHub Explorer', href: '#explorer' },
  { num: '03', label: 'LeetCode Arena', href: '#leetcode' },
  { num: '04', label: 'Experience', href: '#journey' },
  { num: '05', label: 'Agent Lab', href: '#stack' },
];

export function ManifestoSection() {
  return (
    <section id="manifesto" className="manifesto-section surface-ink">
      <div className="container">
        <div className="manifesto-terminal" data-reveal="left">
          <span>~/VINAY/THOUGHTS.TXT</span>
          <span style={{ opacity: 0.45 }}>// WHY THIS PORTFOLIO EXISTS</span>
        </div>

        <div className="manifesto-lines">
          {CROSSED_ITEMS.map((line, idx) => (
            <div
              key={line}
              className="strike-line"
              data-reveal="left"
              style={{ '--delay': `${idx * 110}ms` } as CSSProperties}
            >
              {line}
            </div>
          ))}
        </div>

        <div className="manifesto-punch" data-reveal="" style={{ '--delay': '180ms' } as CSSProperties}>
          <div>
            <h2>I build AI systems that reason, verify &amp; ship.</h2>
            <p>{PROFILE.manifestoQuote}</p>
          </div>

          <nav className="chapter-pills" aria-label="Portfolio chapters">
            {CHAPTERS.map((ch) => (
              <a key={ch.num} href={ch.href} className="chapter-pill">
                <span>{ch.num}</span> {ch.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
