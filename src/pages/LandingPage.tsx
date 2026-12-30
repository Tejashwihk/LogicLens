import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Eye,
  FlaskConical,
  Lightbulb,
  ScanSearch,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PublicNavbar } from '@/components/PublicNavbar';
import { BrandLogo } from '@/components/BrandLogo';
import { DarkCodeWindow } from '@/components/DarkCodeWindow';

const HERO_PREVIEW_CODE = `total = 0
i = 0
while i <= 5:
    total += i
    i += 1
print(total)`;

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <PublicNavbar />

      {/* Section 1: Hero */}
      <section className="relative overflow-hidden pb-20 pt-14 md:pb-28 md:pt-20">
        <div aria-hidden="true" className="grid-veil pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fadeUp">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-violet-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              AI misconception investigation
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
              Your Code Makes Mistakes.{' '}
              <span className="text-gradient block">We Decode Why.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
              LogicLens is an AI programming investigation lab that scans your code, traces what
              actually ran, detects your underlying misconception, and builds personalised practice
              around it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="btn-gradient inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-semibold"
              >
                Start My Analysis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-violet-200 bg-white px-6 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-violet-50"
              >
                Explore How It Works
              </a>
            </div>
            <p className="mt-7 text-xs font-medium text-slate-500">
              Built for Python · C · Java · Static analysis + simulated execution · Private learning
              records
            </p>
          </div>

          {/* Interactive Code Preview Card */}
          <div className="relative animate-float">
            <div className="glass glow-violet rounded-3xl p-4 sm:p-5">
              <DarkCodeWindow
                title="loop_sum.py"
                badge="Python"
                code={HERO_PREVIEW_CODE}
                highlightLine={3}
                showScanBeam
                minHeightClass="min-h-[180px]"
              />

              <div className="mt-3.5 flex items-center justify-between rounded-xl bg-white/90 px-3.5 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-violet-700">
                  <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulseRing" />
                  Ready to investigate
                </span>
                <span className="font-mono text-[11px] text-slate-500">Thinking Mirror ready</span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/90 p-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    line 3 · boundary condition
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    Likely misconception
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">92% confidence match</p>
                </div>
                <div className="rounded-xl border border-cyan-200/80 bg-cyan-50/90 p-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                    Suggested fix
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-slate-900">
                    while i &lt; 5:
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">Matches zero-based intent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Comparison (#minds) */}
      <section id="minds" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600">
            Same error, different mind
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            One Mistake. Different Minds.
          </h2>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Two students can trigger the exact same wrong output for completely different mental
            reasons. LogicLens separates the symptom from the reasoning behind it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="glow-soft rounded-3xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">Student A</span>
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                88% confident
              </span>
            </div>
            <p className="mt-3 font-heading text-lg font-bold text-slate-900">loop termination</p>
            <p className="mt-1 text-sm text-slate-600">
              Assumed the loop stops the moment the counter reaches the target value rather than
              running one extra inclusive check.
            </p>
            <span className="mt-4 inline-flex rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
              boundary thinking
            </span>
          </div>

          <div className="glow-soft rounded-3xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">Student B</span>
              <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                94% confident
              </span>
            </div>
            <p className="mt-3 font-heading text-lg font-bold text-slate-900">variable update</p>
            <p className="mt-1 text-sm text-slate-600">
              Updated the accumulator before advancing the counter, confusing pre-step and post-step
              variable state inside iterations.
            </p>
            <span className="mt-4 inline-flex rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
              state tracking
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200/70 bg-violet-50/60 px-5 py-3.5 text-sm">
          <span className="font-semibold text-violet-900">Reasoning fingerprint</span>
          <span className="text-xs text-violet-700">
            Same output discrepancy · Distinct misconception diagnosis · Tailored practice path
          </span>
        </div>
      </section>

      {/* Section 3: Features (#features) */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600">
            Beyond error messages
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Four layers of understanding
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              num: '01',
              badge: 'Stage 1–4',
              title: 'Understand My Mistake',
              desc: 'Scan Python, C, or Java code line by line to see what really executed versus what you expected.',
              icon: ScanSearch,
              tone: 'bg-violet-600',
            },
            {
              num: '02',
              badge: 'Thinking Mirror',
              title: 'Discover My Thinking Pattern',
              desc: 'Spot recurring habits across boundaries, accumulators, indexing, and function returns with confidence scores.',
              icon: BrainCircuit,
              tone: 'bg-cyan-500',
            },
            {
              num: '03',
              badge: 'Personalised',
              title: 'Weekly Logic Challenge',
              desc: 'Timed 10-question sets crafted around concepts you have explored so fluency sticks beyond one bug fix.',
              icon: CalendarClock,
              tone: 'bg-indigo-600',
            },
            {
              num: '04',
              badge: 'Logic Profile',
              title: 'Track My Growth',
              desc: 'Watch your concept mastery map, Logic Score, quiz score history, and unlocked achievements evolve.',
              icon: TrendingUp,
              tone: 'bg-emerald-600',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="glow-soft flex flex-col gap-4 rounded-3xl border border-border bg-white p-6 transition hover:-translate-y-0.5 hover:border-violet-200"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl text-white ${item.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700">
                      {item.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400">{item.num}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: How It Works & Logic Lab Showcase (#how-it-works / #lab) */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600">
            The investigation loop
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Three steps, one habit of mind
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Submit your code',
              desc: 'Paste a broken snippet in Python, C, or Java — or load one of the deliberately broken sample programs.',
            },
            {
              step: '02',
              title: 'Let LogicLens investigate',
              desc: 'Five structured stages trace state, pinpoint the flagged line, and explain the misconception clearly.',
            },
            {
              step: '03',
              title: 'Improve through challenges',
              desc: 'Lock in the mental model via Academy chapters, Logic Lab drills, and Weekly Logic Challenges.',
            },
          ].map((s) => (
            <div key={s.step} className="rounded-3xl border border-border bg-white/90 p-6">
              <span className="font-mono text-xs font-bold text-violet-600">{s.step}</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Logic Lab Showcase */}
        <div
          id="lab"
          className="glow-violet mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-violet-200/80 bg-gradient-to-br from-white via-violet-50/40 to-cyan-50/40 p-7 md:flex-row md:items-center md:p-9"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600">
              Logic Lab
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Predict. Spot the bug. Change one line.
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: 'Predict before you run', icon: Eye },
                { label: 'Find the hidden mistake', icon: Lightbulb },
                { label: 'Change one line', icon: FlaskConical },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <span
                    key={m.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
                  >
                    <Icon className="h-3.5 w-3.5 text-violet-600" />
                    {m.label}
                  </span>
                );
              })}
            </div>
          </div>
          <Link
            to="/lab"
            className="btn-gradient inline-flex h-12 shrink-0 items-center gap-2 rounded-xl px-6 text-sm font-semibold"
          >
            Open Logic Lab
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Section 5: Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8">
        <div className="rounded-3xl bg-[#0b1021] px-6 py-14 text-center text-white shadow-2xl md:px-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Free to start
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Start Understanding Your Code.
          </h2>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/register"
              className="btn-gradient inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-semibold"
            >
              Start Understanding Your Code
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex h-12 items-center rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              I already have an account
            </Link>
          </div>
          <p className="mt-6 text-xs text-slate-400">
            Python · C · Java — static analysis and simulated execution, never a made-up trace
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/80 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center">
          <div>
            <BrandLogo />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Don&apos;t just fix your code. Understand your thinking.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-violet-700">
              How it works
            </a>
            <a href="#minds" className="hover:text-violet-700">
              Thinking Mirror
            </a>
            <a href="#features" className="hover:text-violet-700">
              Features
            </a>
            <a href="#lab" className="hover:text-violet-700">
              Logic Lab
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
