import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IGLOO_EASE } from '../utils/motionConfig';

/**
 * Architectural HUD Framing Wrapper
 * Adds hairline 1px borders, subtle corner crosshairs (+), optional section index (e.g. 01 //),
 * and depth-based scroll reveal (scale: 0.96 -> 1) on desktop while staying crisp & lightweight on mobile.
 */
export default function HudFrame({
  indexLabel,
  metaRight,
  showCrosshairs = true,
  animateReveal = true,
  className = '',
  children,
}) {
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const content = (
    <div className={`relative ${className}`}>
      {showCrosshairs && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-1.5 -top-2.5 hidden select-none font-mono text-[11px] leading-none text-[var(--muted)]/55 sm:block"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1.5 -top-2.5 hidden select-none font-mono text-[11px] leading-none text-[var(--muted)]/55 sm:block"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-1.5 hidden select-none font-mono text-[11px] leading-none text-[var(--muted)]/55 sm:block"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -right-1.5 hidden select-none font-mono text-[11px] leading-none text-[var(--muted)]/55 sm:block"
          >
            +
          </span>
        </>
      )}

      {(indexLabel || metaRight) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 border-b border-[var(--border)] pb-2">
          <span className="hud-index">{indexLabel}</span>
          {metaRight && <span className="hud-index">{metaRight}</span>}
        </div>
      )}

      {children}
    </div>
  );

  if (!animateReveal || reducedMotion || isMobile) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, ease: IGLOO_EASE }}
    >
      {content}
    </motion.div>
  );
}
