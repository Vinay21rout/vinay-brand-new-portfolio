import { useEffect, useState } from 'react';

const SECTION_LABELS: Array<{ id: string; label: string }> = [
  { id: 'top', label: '00 // HERO' },
  { id: 'manifesto', label: '00 // MANIFESTO' },
  { id: 'flagship', label: '01 // FLAGSHIP' },
  { id: 'explorer', label: '02 // GITHUB' },
  { id: 'leetcode', label: '03 // LEETCODE' },
  { id: 'journey', label: '04 // JOURNEY' },
  { id: 'stack', label: '05 // AGENT LAB' },
  { id: 'faq', label: '06 // FAQ' },
];

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('00 // HERO');

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setProgress(ratio);

      let current = SECTION_LABELS[0].label;
      for (const sec of SECTION_LABELS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
          current = sec.label;
        }
      }
      setActiveChapter(current);
    };

    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return { progress, activeChapter };
}

/**
 * Attaches IntersectionObserver to all [data-reveal] elements so they animate
 * cleanly as the user scrolls, while staying visible for reduced-motion users.
 */
export function useScrollReveals(deps: unknown[] = []) {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
