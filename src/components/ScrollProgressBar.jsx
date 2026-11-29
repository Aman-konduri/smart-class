import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Igloo.inc-Inspired Hairline Scroll Progress Bar + Subtle HUD Scroll Telemetry
 */
export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const pctNum = String(Math.round(progress * 100)).padStart(2, '0');

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-[var(--border)]"
      >
        <div
          className="h-full origin-left bg-[var(--text)]"
          style={{
            transform: `scaleX(${progress})`,
            transition: reducedMotion ? 'none' : 'transform 80ms linear',
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-4 right-5 z-[60] hidden items-center gap-2 border border-[var(--border)] bg-[var(--nav-bg)] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] backdrop-blur-md lg:flex"
      >
        <span>SCROLL</span>
        <span className="text-[var(--text)] tabular-nums">{pctNum}%</span>
      </div>
    </>
  );
}
