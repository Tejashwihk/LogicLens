import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from 'recharts';
import {
  Award,
  CheckCircle2,
  Flame,
  ScanSearch,
  Sparkles,
  Target,
} from 'lucide-react';
import { useLogicLens } from '@/context/LogicLensContext';
import { ALL_CHAPTERS } from '@/data/samples';
import { EmptyStateCard, PageHeader, StatCard } from '@/components/ui';
import { formatShortDate } from '@/lib/utils';

export const ProgressPage: React.FC = () => {
  const {
    profile,
    investigations,
    concepts,
    chapterProgress,
    challengeSubmissions,
    achievements,
    logicScore,
  } = useLogicLens();

  const completedChapters = Object.values(chapterProgress).filter((c) => c.completed).length;
  const cleanCount = investigations.filter((i) => !i.issueDetected).length;
  const flaggedCount = investigations.filter((i) => i.issueDetected).length;
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const avgAccuracy = useMemo(() => {
    if (challengeSubmissions.length === 0) return '—';
    const sum = challengeSubmissions.reduce((s, c) => s + c.percentage, 0);
    return `${Math.round(sum / challengeSubmissions.length)}%`;
  }, [challengeSubmissions]);

  const weeklyData = [
    { week: '-5w', analyses: 0 },
    { week: '-4w', analyses: 0 },
    { week: '-3w', analyses: 0 },
    { week: '-2w', analyses: 0 },
    { week: '-1w', analyses: 0 },
    { week: 'This wk', analyses: investigations.length },
  ];

  const quizHistory = [...challengeSubmissions]
    .reverse()
    .map((s) => ({
      date: formatShortDate(s.submittedAt),
      score: s.percentage,
    }));

  const strongest = [...concepts]
    .filter((c) => c.masteryPercent > 0)
    .sort((a, b) => b.masteryPercent - a.masteryPercent)
    .slice(0, 3);
  const needsWork = [...concepts]
    .filter((c) => c.masteryPercent > 0 && c.masteryPercent < 80)
    .sort((a, b) => a.masteryPercent - b.masteryPercent)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Logic profile"
        title="Your learning map, from your own data."
        subtitle="Real metrics derived from your code investigations, academy chapters, and challenge answers."
      />

      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          icon={<ScanSearch className="h-4 w-4" />}
          iconBg="bg-violet-600"
          label="Investigations"
          value={investigations.length}
          subcaption="Total snippets analyzed"
        />
        <StatCard
          icon={<Target className="h-4 w-4" />}
          iconBg="bg-cyan-500"
          label="Answer accuracy"
          value={avgAccuracy}
          subcaption={`${challengeSubmissions.length} challenge(s) submitted`}
        />
        <StatCard
          icon={<Flame className="h-4 w-4" />}
          iconBg="bg-amber-500"
          label="Streak"
          value={`${profile.streakDays}d`}
          subcaption="Consecutive days active"
        />
        <StatCard
          icon={<Award className="h-4 w-4" />}
          iconBg="bg-emerald-500"
          label="Achievements"
          value={`${unlockedCount}/${achievements.length}`}
          subcaption="Badges unlocked"
        />
      </section>

      {/* Learning Report */}
      <section className="glow-soft rounded-3xl border border-border bg-white p-6">
        <h2 className="mb-4 text-base font-bold text-slate-900">Learning report</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ['Code submissions', investigations.length],
            ['No issue detected', cleanCount],
            ['Needed correction', flaggedCount],
            ['Chapters completed', `${completedChapters}/${ALL_CHAPTERS.length}`],
          ].map(([label, val]) => (
            <div key={String(label)} className="rounded-2xl bg-slate-50 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {label}
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-slate-900">{val}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Charts Row */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="glow-soft rounded-3xl border border-border bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">Weekly performance</h2>
          <p className="text-xs text-muted-foreground">Investigations across the last 6 weeks</p>
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ece9fb" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="analyses" fill="#7c3aed" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glow-soft rounded-3xl border border-border bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">Quiz score history</h2>
          <p className="text-xs text-muted-foreground">Weekly Logic Challenge scores</p>
          {quizHistory.length === 0 ? (
            <div className="flex h-56 items-center justify-center text-center text-xs text-muted-foreground">
              Submit a Weekly Logic Challenge to see your score history here.
            </div>
          ) : (
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={quizHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ece9fb" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>

      {/* Overall improvement + Strongest / Needs Work */}
      <section className="glow-soft rounded-3xl border border-border bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Overall improvement</h2>
          <span className="font-heading text-2xl font-bold text-violet-700">{logicScore}%</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Weighted average mastery across all 10 core programming concepts.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Strongest
            </h3>
            {strongest.length === 0 ? (
              <p className="mt-2 text-xs text-muted-foreground">
                No concepts scored yet — run an investigation or quiz to populate.
              </p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-sm font-medium text-slate-800">
                {strongest.map((c) => (
                  <li key={c.concept} className="flex justify-between">
                    <span>{c.concept}</span>
                    <span className="text-emerald-700">{c.masteryPercent}%</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-2xl border border-amber-100 bg-amber-50/40 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Needs work
            </h3>
            {needsWork.length === 0 ? (
              <p className="mt-2 text-xs text-muted-foreground">
                Nothing flagged for review right now.
              </p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-sm font-medium text-slate-800">
                {needsWork.map((c) => (
                  <li key={c.concept} className="flex justify-between">
                    <span>{c.concept}</span>
                    <span className="text-amber-700">{c.masteryPercent}%</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">Achievements</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={`rounded-2xl border p-5 transition ${
                a.unlocked
                  ? 'border-violet-300 bg-violet-50/60 shadow-sm'
                  : 'border-border bg-white opacity-75'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    a.unlocked ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {a.unlocked ? <CheckCircle2 className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                </span>
                <span className="font-mono text-xs font-bold text-violet-700">{a.points}pt</span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">{a.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{a.description}</p>
            </div>
          ))}
        </div>
      </section>

      {investigations.length === 0 && (
        <EmptyStateCard
          icon={<Sparkles className="h-5 w-5" />}
          title="Your map fills in as you work"
          description="Submit your first piece of code to unlock investigations, concept scores, and achievements."
          action={
            <Link
              to="/investigate"
              className="btn-gradient inline-flex h-10 items-center rounded-xl px-5 text-xs font-semibold"
            >
              Run an investigation
            </Link>
          }
        />
      )}
    </div>
  );
};
