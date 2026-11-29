import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { APPLE_SPRING, MOTION_TUNING } from '../utils/motionConfig';

function AnimatedMetricValue({ value, reducedMotion }) {
  const spanRef = useRef(null);
  const isInView = useInView(spanRef, { once: true, margin: '-20px' });
  const rawString = String(value ?? '');

  const match = rawString.match(/^([₹$-]?)(\d+(?:\.\d+)?)(.*)$/);
  const [displayNum, setDisplayNum] = useState(match ? Number(match[2]) : 0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!match) return;
    const target = Number(match[2]);

    if (reducedMotion) {
      setDisplayNum(target);
      return;
    }
    if (!isInView) return;

    const startVal = hasAnimatedRef.current ? displayNum : 0;
    const duration = hasAnimatedRef.current ? 300 : MOTION_TUNING.COUNT_UP_DURATION_MS;
    hasAnimatedRef.current = true;

    const startTime = performance.now();
    let rafId;

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(startVal + (target - startVal) * eased);
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [rawString, isInView, reducedMotion]);

  if (!match) return <span>{rawString}</span>;

  const [, prefix, numPart, suffix] = match;
  const decimals = numPart.includes('.') ? numPart.split('.')[1].length : 0;

  return (
    <span ref={spanRef}>
      {prefix}
      {displayNum.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/**
 * Calm Apple-Style StatCard
 * - Pure white (#ffffff) in light mode, elevated graphite (#1c1c1e) in dark mode
 * - Large tabular numbers, small muted labels, generous padding
 * - Spring scroll-reveal, gentle hover lift & scale, count-up numbers
 * - Optional subtle glare highlight on Home
 */
export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'blue',
  badge,
  ringPercent,
  gaugeTemp,
  enableTilt = false,
  index = 0,
  children,
}) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(
      window.matchMedia('(hover: none), (pointer: coarse)').matches ||
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
    );
  }, []);

  // Glacial frosted slate + crisp status tones
  const iconToneMap = {
    blue: 'text-[var(--text)] bg-[var(--accent-soft)] border border-[var(--border)]',
    sky: 'text-[var(--text)] bg-[var(--accent-soft)] border border-[var(--border)]',
    teal: 'text-[var(--text)] bg-[var(--accent-soft)] border border-[var(--border)]',
    emerald: 'text-[var(--status-green)] bg-[var(--status-green)]/10 border border-[var(--status-green)]/25',
    amber: 'text-[var(--status-amber)] bg-[var(--status-amber)]/10 border border-[var(--status-amber)]/25',
    rose: 'text-[var(--status-red)] bg-[var(--status-red)]/10 border border-[var(--status-red)]/25',
  };

  const handleMouseMove = (e) => {
    if (!enableTilt || reducedMotion || isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setGlare({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      active: true,
    });
    const maxTilt = MOTION_TUNING.CARD_MAX_TILT_DEG;
    setTilt({
      rx: (0.5 - py) * maxTilt,
      ry: (px - 0.5) * maxTilt,
    });
  };

  const handleMouseLeave = () => {
    setGlare((g) => ({ ...g, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const clampedRing = Math.max(0, Math.min(100, ringPercent ?? 0));
  const strokeDashoffset = circumference - (clampedRing / 100) * circumference;

  const tempRatio =
    typeof gaugeTemp === 'number'
      ? Math.max(0, Math.min(1, (gaugeTemp - 16) / 20))
      : null;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-24px' }}
      animate={
        enableTilt && !isTouch && !reducedMotion
          ? { rotateX: tilt.rx, rotateY: tilt.ry }
          : undefined
      }
      whileHover={reducedMotion || isTouch ? undefined : { y: -3 }}
      transition={{ ...APPLE_SPRING, delay: Math.min(index * 0.04, 0.24) }}
      style={enableTilt && !isTouch ? { transformPerspective: 800 } : undefined}
      className="glass-card relative overflow-hidden p-4 hover:shadow-apple-hover sm:p-6"
    >
      {/* Subtle architectural corner crosshair */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2 select-none font-mono text-[10px] text-[var(--muted)]/40"
      >
        +
      </span>

      {/* Subtle frosted ice sheen on desktop hover */}
      {enableTilt && !isTouch && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glare.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, rgba(240, 244, 248, 0.11), transparent 72%)`,
          }}
        />
      )}

      <div className="relative z-10 flex items-start justify-between gap-2 sm:gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium uppercase leading-snug tracking-[0.08em] text-[var(--muted)] sm:text-[11px] sm:tracking-[0.12em]">
            {title}
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-1.5 sm:mt-2.5 sm:gap-2.5">
            <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] sm:text-4xl tabular-nums">
              <AnimatedMetricValue value={value} reducedMotion={Boolean(reducedMotion)} />
            </span>
            {badge && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:gap-1.5 sm:px-2.5 sm:text-[11px] ${badge.className}`}
              >
                {badge.dotClass && (
                  <span className={`h-1.5 w-1.5 rounded-full ${badge.dotClass}`} />
                )}
                {badge.label}
              </span>
            )}
          </div>
        </div>

        {typeof ringPercent === 'number' ? (
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center sm:h-14 sm:w-14">
            <svg className="h-11 w-11 -rotate-90 sm:h-14 sm:w-14" viewBox="0 0 56 56" aria-hidden="true">
              <circle
                cx="28"
                cy="28"
                r={radius}
                fill="none"
                stroke="var(--surface-subtle)"
                strokeWidth="5"
              />
              <circle
                cx="28"
                cy="28"
                r={radius}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute text-[11px] font-semibold text-[var(--text)] tabular-nums">
              {Math.round(clampedRing)}%
            </span>
          </div>
        ) : (
          Icon && (
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                iconToneMap[accent] || iconToneMap.blue
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
          )
        )}
      </div>

      {tempRatio !== null && (
        <div className="relative z-10 mt-4" aria-label={`Temperature gauge at ${gaugeTemp} degrees Celsius`}>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
              style={{ width: `${Math.round(tempRatio * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] font-medium text-[var(--muted)]">
            <span>16°C</span>
            <span>24°C Ideal</span>
            <span>36°C</span>
          </div>
        </div>
      )}

      <div className="relative z-10">{children}</div>

      {subtitle && (
        <p className="relative z-10 mt-3.5 text-xs text-[var(--muted)]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
