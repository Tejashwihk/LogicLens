import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Flame,
  GraduationCap,
  Plus,
  ScanSearch,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useLogicLens } from '@/context/LogicLensContext';
import { ALL_CHAPTERS, WEEKLY_CHALLENGE } from '@/data/samples';
import {
  EmptyStateCard,
  LogicScoreGauge,
  PageHeader,
  ProgressBar,
  SkillProgressCard,
  StatCard,
} from '@/components/ui';
import { formatShortDate } from '@/lib/utils';

export const DashboardPage: React.FC = () => {
  const {
    profile,
    investigations,
    concepts,
    chapterProgress,
    challengeSubmissions,
    logicScore,
    practiceAnswerCount,
  } = useLogicLens();

  const firstName = profile.name.trim().split(' ')[0] || 'there';
  const masteredCount = concepts.filter((c) => c.status === 'mastered').length;
  const needsWorkCount = concepts.filter((c) => c.status === 'needs_work').length;
  const touchedCount = concepts.filter((c) => c.masteryPercent > 0).length;

  const completedChapters = Object.values(chapterProgress).filter((c) => c.completed).length;
  const academyPct = Math.round((completedChapters / ALL_CHAPTERS.length) * 100);
  const nextChapter =
    ALL_CHAPTERS.find((ch) => !chapterProgress[ch.id]?.completed) ?? ALL_CHAPTERS[0];

  const challengeCompleted = challengeSubmissions.some(
    (s) => s.challengeId === WEEKLY_CHALLENGE.id
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="My logic space"
        title={`Welcome back, ${firstName}.`}
        subtitle="Every investigation and challenge you finish lands here — so the picture of how you think stays sharp."
        actions={
          <>
            <span className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 text-xs font-bold text-amber-700">
              <Flame className="h-4 w-4" />
              {profile.streakDays} day streak
            </span>
            <Link
              to="/investigate"
              className="btn-gradient inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold"
            >
              <ScanSearch className="h-4 w-4" />
              Investigate
            </Link>
          </>
        }
      />

      {/* 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          icon={<ScanSearch className="h-4 w-4" />}
          iconBg="bg-violet-600"
          label="Code analyses"
          value={investigations.length}
          subcaption={`${practiceAnswerCount} practice answers`}
        />
        <StatCard
          icon={<CheckCircle2 className="h-4 w-4" />}
          iconBg="bg-emerald-500"
          label="Concepts mastered"
          value={`${masteredCount}/${concepts.length}`}
          subcaption={
            masteredCount === 0
              ? "Nothing mastered yet — that's the goal"
              : `${masteredCount} concept(s) above 80%`
          }
        />
        <StatCard
          icon={<AlertCircle className="h-4 w-4" />}
          iconBg="bg-amber-500"
          label="Needs improvement"
          value={needsWorkCount}
          subcaption={
            needsWorkCount === 0
              ? 'No weak spots recorded'
              : 'Concepts currently in progress'
          }
        />
        <StatCard
          icon={<Flame className="h-4 w-4" />}
          iconBg="bg-cyan-500"
          label="Learning streak"
          value={`${profile.streakDays}d`}
          subcaption="Consecutive days of real practice"
        />
      </section>

      {/* Middle 2-Col Row */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Quick Access */}
        <div className="glow-soft rounded-3xl border border-border bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">Quick access</h2>
          <p className="text-xs text-muted-foreground">
            Everything you actually use, one tap away.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                title: 'Start my analysis',
                desc: 'Investigate a program',
                to: '/investigate',
                icon: ScanSearch,
                tone: 'bg-violet-50 text-violet-600',
              },
              {
                title: 'Continue learning',
                desc: 'Academy chapters',
                to: '/academy',
                icon: GraduationCap,
                tone: 'bg-cyan-50 text-cyan-600',
              },
              {
                title: 'Weekly challenge',
                desc: "This week's quiz",
                to: '/challenge',
                icon: CalendarClock,
                tone: 'bg-indigo-50 text-indigo-600',
              },
              {
                title: 'My learning report',
                desc: 'Charts and history',
                to: '/progress',
                icon: TrendingUp,
                tone: 'bg-emerald-50 text-emerald-600',
              },
            ].map((tile) => {
              const Icon = tile.icon;
              return (
                <Link
                  key={tile.to}
                  to={tile.to}
                  className="group flex items-start justify-between gap-3 rounded-2xl border border-border/80 bg-slate-50/40 p-4 transition hover:border-violet-200 hover:bg-violet-50/40"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tile.tone}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{tile.title}</p>
                      <p className="text-xs text-muted-foreground">{tile.desc}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-violet-600" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Stack: Weekly Challenge + Learning Academy */}
        <div className="space-y-5">
          <div className="glow-soft rounded-3xl border border-border bg-white p-6">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-violet-600" />
              <h2 className="text-base font-bold text-slate-900">Weekly Logic Challenge</h2>
            </div>
            {challengeCompleted ? (
              <p className="mt-2 text-xs text-emerald-700">
                Week {WEEKLY_CHALLENGE.weekNumber} completed! Review your scores in My Progress.
              </p>
            ) : (
              <p className="mt-2 flex items-start gap-2 text-xs text-amber-700">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  You have 1 pending Weekly Logic Challenge. Complete it to maintain your learning
                  progress.
                </span>
              </p>
            )}
            <div className="mt-4 flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-900">{WEEKLY_CHALLENGE.title}</span>
              <span className="text-muted-foreground">due {WEEKLY_CHALLENGE.dueDateLabel}</span>
            </div>
            <Link
              to={`/challenge/${WEEKLY_CHALLENGE.id}`}
              className="btn-gradient mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold"
            >
              {challengeCompleted ? 'Retake challenge' : "Start this week's challenge"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="glow-soft rounded-3xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-base font-bold text-slate-900">
                <GraduationCap className="h-5 w-5 text-cyan-600" />
                Learning Academy
              </span>
              <span className="font-mono text-xs font-semibold text-muted-foreground">
                {completedChapters}/{ALL_CHAPTERS.length}
              </span>
            </div>
            <ProgressBar value={academyPct} className="mt-3" />
            <p className="mt-2 text-xs text-muted-foreground">
              {academyPct}% of the course completed. Next:{' '}
              <strong className="text-slate-800">{nextChapter.title}</strong>
            </p>
            <Link
              to={`/academy/${nextChapter.id}`}
              className="mt-4 flex h-10 w-full items-center justify-center rounded-xl border border-border bg-white text-xs font-semibold text-slate-800 transition hover:bg-violet-50"
            >
              Continue learning
            </Link>
          </div>
        </div>
      </section>

      {/* Lower 2-Col Row: Logic Score + Skill Map */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.65fr]">
        <div className="glow-soft flex flex-col items-center justify-center rounded-3xl border border-border bg-white p-6 text-center">
          <LogicScoreGauge score={logicScore} />
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
            Averages your concept mastery. It moves when understanding moves — not when you submit
            more code.
          </p>
        </div>

        <div className="glow-soft rounded-3xl border border-border bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Skill map</h2>
              <p className="text-xs text-muted-foreground">
                Ten concepts, tracked from your own investigations.
              </p>
            </div>
            <Link
              to="/progress"
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:underline"
            >
              Full profile
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {concepts.map((item) => (
              <SkillProgressCard key={item.concept} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Row */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Recent Investigations */}
        <div className="glow-soft rounded-3xl border border-border bg-white p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent investigations</h2>
            <Link
              to="/investigate"
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:underline"
            >
              <Plus className="h-3.5 w-3.5" />
              New
            </Link>
          </div>

          {investigations.length === 0 ? (
            <EmptyStateCard
              icon={<Sparkles className="h-5 w-5" />}
              title="No investigations yet"
              description="Submit a short Python, C, or Java snippet to decode your first misconception."
              action={
                <Link
                  to="/investigate"
                  className="btn-gradient inline-flex h-9 items-center rounded-xl px-4 text-xs font-semibold"
                >
                  Run my first analysis
                </Link>
              }
            />
          ) : (
            <div className="divide-y divide-border/70">
              {investigations.slice(0, 4).map((inv) => (
                <div key={inv.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">{inv.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {inv.language} · {inv.concept} · {formatShortDate(inv.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      inv.issueDetected
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {inv.issueDetected ? `${inv.confidence}% match` : 'Clean'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recommended Next + This Week */}
        <div className="space-y-5">
          <div className="glow-soft rounded-3xl border border-border bg-white p-6">
            <h2 className="text-sm font-bold text-slate-900">Recommended next</h2>
            <p className="mt-1 text-base font-bold text-violet-700">Practise variables</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Build a rock-solid habit with short tracing questions.
            </p>
            <Link
              to="/challenge"
              className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-xl border border-border bg-white text-xs font-semibold text-slate-800 hover:bg-violet-50"
            >
              Open weekly challenge
            </Link>
          </div>

          <div className="glow-soft rounded-3xl border border-border bg-white p-6">
            <h2 className="text-sm font-bold text-slate-900">This week</h2>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Investigations</span>
                <span className="font-bold text-slate-900">{investigations.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Challenge answers</span>
                <span className="font-bold text-slate-900">{practiceAnswerCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Concepts touched</span>
                <span className="font-bold text-slate-900">
                  {touchedCount}/{concepts.length}
                </span>
              </div>
            </div>
            <Link
              to="/profile"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:underline"
            >
              Finish your learning profile
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
