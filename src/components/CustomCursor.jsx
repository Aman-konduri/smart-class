import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { MOTION_TUNING } from '../utils/motionConfig';

/**
 * Igloo.inc-Inspired Precision Reticle Cursor (Dot + Outer Hairline Ring)
 * Desktop-only; automatically hidden on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');

  useEffect(() => {
    const isCoarsePointer =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0;
    if (isCoarsePointer || reducedMotion) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }

      const target = e.target;
      if (target && target.closest) {
        const labeledEl = target.closest('[data-cursor]');
        const interactiveEl = target.closest(
          'a, button, select, input, textarea, [role="switch"], [role="button"]'
        );
        setCursorLabel(labeledEl ? labeledEl.getAttribute('data-cursor') || '' : '');
        setHovered(Boolean(labeledEl || interactiveEl));
      }
    };

    const animateRing = () => {
      ring.x += (mouse.x - ring.x) * MOTION_TUNING.CURSOR_RING_LERP;
      ring.y += (mouse.y - ring.y) * MOTION_TUNING.CURSOR_RING_LERP;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-[var(--text)]"
      />

      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ease-igloo ${
            hasLabel
              ? 'h-14 w-14 border-[var(--text)]/60 bg-[var(--card-solid)]/85 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--text)] backdrop-blur-md'
              : hovered
              ? 'h-10 w-10 border-[var(--text)]/70 bg-[var(--accent-soft)]'
              : 'h-7 w-7 border-[var(--muted)]/45 bg-transparent'
          }`}
        >
          {hasLabel && <span>{cursorLabel}</span>}
        </div>
      </div>
    </div>
  );
}
