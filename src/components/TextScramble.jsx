import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+#*';

/**
 * Igloo.inc-style fast character scramble / decode micro-interaction.
 * Preserves 100% of original text content; disables itself under prefers-reduced-motion.
 */
export default function TextScramble({
  text,
  trigger = 'hover', // 'hover' | 'mount' | 'both'
  className = '',
  durationMs = 340,
}) {
  const source = String(text ?? '');
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(source);
  const rafRef = useRef(null);

  useEffect(() => {
    setDisplay(source);
  }, [source]);

  const runScramble = useCallback(() => {
    const isMobileOrTouch =
      window.innerWidth < 768 ||
      window.matchMedia('(pointer: coarse)').matches ||
      navigator.maxTouchPoints > 0;
    if (reducedMotion || isMobileOrTouch || !source) {
      setDisplay(source);
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealCount = Math.floor(progress * source.length);

      let next = '';
      for (let i = 0; i < source.length; i++) {
        const ch = source[i];
        if (ch === ' ' || ch === '\n' || i < revealCount) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setDisplay(next);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(source);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [source, reducedMotion, durationMs]);

  useEffect(() => {
    if (trigger === 'mount' || trigger === 'both') {
      runScramble();
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, runScramble]);

  const handleEnter = () => {
    if (trigger === 'hover' || trigger === 'both') {
      runScramble();
    }
  };

  return (
    <span
      onMouseEnter={handleEnter}
      aria-label={source}
      className={className}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
