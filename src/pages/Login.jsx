import React, { Suspense, lazy, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Mail, Sparkles, Cpu, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { DEMO_TEACHER } from '../data/mockData';
import { APPLE_SPRING } from '../utils/motionConfig';
import Magnetic from '../components/Magnetic';
import TextScramble from '../components/TextScramble';
import HudFrame from '../components/HudFrame';

const Scene3D = lazy(() => import('../components/Scene3D'));

/**
 * Teacher Login Page — Apple Pro Dark Stage (#000000) + Lusion 3D Physics Hero
 * Single accent (#2997ff), huge display typography, clean #1c1c1e sign-in card.
 */
export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState(DEMO_TEACHER.email);
  const [password, setPassword] = useState(DEMO_TEACHER.password);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your faculty email and password.');
      return;
    }

    setSubmitting(true);
    // TODO: replace with real API/JWT auth
    const result = await login(email, password);
    setSubmitting(false);

    if (result.ok) {
      navigate('/', { replace: true });
    } else {
      setError(result.error);
    }
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_TEACHER.email);
    setPassword(DEMO_TEACHER.password);
    setError('');
  };

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#12151A]/90 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] text-[#E8E6E1] sm:py-12">
      {/* Subtle low-strain sage fog halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_45%,rgba(127,163,145,0.12),transparent_62%)]"
      />

      <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Hero Column with Technical Grotesque Typography + Calm 3D Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={APPLE_SPRING}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-lg border border-[#E8E6E1]/15 bg-[#1C2128]/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E97A2] backdrop-blur-md">
            <ShieldCheck className="h-4 w-4 text-[#7FA391]" />
            Faculty-Only Smart Campus Portal
          </div>

          <h1 className="hero-headline mt-6 font-display text-[#E8E6E1]">
            <TextScramble text="Classroom." trigger="mount" />{' '}
            <span className="bg-gradient-to-b from-[#E8E6E1] to-[#7FA391] bg-clip-text text-transparent">
              <TextScramble text="Reimagined." trigger="mount" durationMs={460} />
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#8E97A2]">
            Real-time occupancy sensing, effortless climate and lighting control,
            and instant RFID attendance—crafted exclusively for teaching faculty.
          </p>

          {/* Floating 3D Hardware Stage with Muted Slate Framing */}
          <HudFrame indexLabel="01 // SPATIAL HARDWARE" metaRight="INTERACTIVE 3D" animateReveal={false} className="mt-8">
            <div className="rounded-xl border border-[#E8E6E1]/12 bg-gradient-to-b from-[#1C2128]/90 to-[#12151A]/95 p-2 shadow-[0_32px_80px_rgba(0,0,0,0.65)] backdrop-blur-md">
              <Suspense
                fallback={
                  <div className="flex h-52 w-full animate-pulse items-center justify-center rounded-lg bg-[#1C2128] font-mono text-xs text-[#8E97A2] sm:h-72">
                    Preparing 3D Classroom Hardware...
                  </div>
                }
              >
                <Scene3D className="h-52 w-full sm:h-72" />
              </Suspense>
            </div>
          </HudFrame>
        </motion.div>

        {/* Right Calm Muted Slate Sign-In Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...APPLE_SPRING, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <HudFrame indexLabel="02 // ACCESS GATE" metaRight="AUTH" animateReveal={false}>
            <div className="rounded-xl border border-[#E8E6E1]/14 bg-[#1C2128]/88 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#7FA391]/35 bg-[#12151A] text-[#7FA391]">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold tracking-tight text-[#E8E6E1]">
                    Teacher Portal
                  </h2>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E97A2]">
                    Authorized Faculty Sign-In Only
                </p>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#ff453a]/30 bg-[#ff453a]/10 p-3.5 text-xs font-medium text-[#ff453a]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="teacher-email"
                  className="mb-1.5 block text-xs font-medium text-[#a1a1a6]"
                >
                  Faculty Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#6e6e73]" />
                  <input
                    id="teacher-email"
                    type="email"
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="prof.sharma@college.edu"
                    className="w-full rounded-lg border border-[#E8E6E1]/12 bg-[#12151A]/85 py-2.5 pl-10 pr-4 text-sm text-[#E8E6E1] placeholder-[#8E97A2] outline-none transition focus:border-[#7FA391] focus:ring-2 focus:ring-[#7FA391]/25"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="teacher-password"
                  className="mb-1.5 block text-xs font-medium text-[#8E97A2]"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8E97A2]" />
                  <input
                    id="teacher-password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-[#E8E6E1]/12 bg-[#12151A]/85 py-2.5 pl-10 pr-4 text-sm text-[#E8E6E1] placeholder-[#8E97A2] outline-none transition focus:border-[#7FA391] focus:ring-2 focus:ring-[#7FA391]/25"
                  />
                </div>
              </div>

              <Magnetic strength={0.16} className="block w-full pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] w-full rounded-lg bg-[#7FA391] py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#12151A] transition hover:bg-[#93B5A4] active:scale-[0.97] disabled:opacity-50"
                >
                  {submitting ? 'Verifying Faculty Credentials...' : 'Sign In'}
                </button>
              </Magnetic>
            </form>

            <div className="mt-7 rounded-lg border border-[#E8E6E1]/12 bg-[#12151A]/75 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7FA391]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Demo Faculty Account
                </span>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="min-h-[44px] px-2 text-xs font-medium text-[#7FA391] hover:underline sm:min-h-0 sm:px-0"
                >
                  Auto-fill
                </button>
              </div>
              <p className="mt-2 font-mono text-xs text-[#E8E6E1]">
                {DEMO_TEACHER.email}
              </p>
              <p className="font-mono text-xs text-[#8E97A2]">
                Password: {DEMO_TEACHER.password}
              </p>
            </div>
            </div>
          </HudFrame>
        </motion.div>
      </div>
    </div>
  );
}
