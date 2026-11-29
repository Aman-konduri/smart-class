import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { IGLOO_EASE, MOTION_TUNING } from '../utils/motionConfig';

/**
 * Igloo.inc-Inspired Minimal Glacial Preloader (< 1.5s)
 * Features monospace 00% -> 100% counter, corner crosshairs (+), and smooth atmospheric dissolve.
 */
export default function Preloader({ onFinish }) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setCount(100);
      setVisible(false);
      onFinish?.();
      return;
    }

    const duration = MOTION_TUNING.PRELOADER_DURATION_MS;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setCount(Math.round(eased * 100));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onFinish?.();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, onFinish]);

  const padded = String(count).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.45, ease: IGLOO_EASE },
          }}
          aria-live="polite"
          aria-label={`Loading Smart Classroom Portal ${count}%`}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0E1116] text-[#F0F4F8]"
        >
          <div className="igloo-grid-bg pointer-events-none absolute inset-0 opacity-60" />
          <div className="igloo-fog pointer-events-none absolute inset-0" />

          {/* Corner HUD Crosshairs */}
          <span aria-hidden="true" className="pointer-events-none absolute left-6 top-6 font-mono text-xs text-[#9BA8B4]/60">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute right-6 top-6 font-mono text-xs text-[#9BA8B4]/60">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-6 left-6 font-mono text-xs text-[#9BA8B4]/60">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-6 right-6 font-mono text-xs text-[#9BA8B4]/60">+</span>

          <div className="relative z-10 flex w-64 flex-col items-center border border-[#B8C4CF]/15 bg-[#181D24]/70 px-8 py-7 backdrop-blur-md">
            <div className="flex h-12 w-12 items-center justify-center border border-[#B8C4CF]/25 bg-[#0E1116] text-[#F0F4F8]">
              <Cpu className="h-5 w-5" />
            </div>

            <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9BA8B4]">
              00 // AetherRoom
            </p>

            <span className="mt-3 font-mono text-4xl font-semibold tracking-tight text-[#F0F4F8] tabular-nums">
              {padded}%
            </span>

            <div className="mt-4 h-[1px] w-full overflow-hidden bg-[#B8C4CF]/15">
              <div
                className="h-full bg-[#F0F4F8] transition-all duration-75"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
