import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { ACADEMY_MODULES, ALL_CHAPTERS } from '@/data/samples';
import { useLogicLens } from '@/context/LogicLensContext';
import { PageHeader, ProgressBar } from '@/components/ui';

export const AcademyPage: React.FC = () => {
  const { chapterProgress } = useLogicLens();
  const completedCount = Object.values(chapterProgress).filter((c) => c.completed).length;
  const pct = Math.round((completedCount / ALL_CHAPTERS.length) * 100);
  const nextChapter =
    ALL_CHAPTERS.find((ch) => !chapterProgress[ch.id]?.completed) ?? ALL_CHAPTERS[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning academy"
        title="Six modules, one idea at a time."
        subtitle="Short chapters with multi-language worked examples, quick exercises, and conceptual quizzes."
        actions={
          <Link
            to={`/academy/${nextChapter.id}`}
            className="btn-gradient inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold"
          >
            {completedCount === 0 ? 'Start module 1' : 'Continue learning'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Course Progress */}
      <div className="glow-soft rounded-3xl border border-border bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Course progress
            </p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              {completedCount} of {ALL_CHAPTERS.length} chapters completed
            </p>
          </div>
          <span className="font-heading text-2xl font-bold text-violet-700">{pct}%</span>
        </div>
        <ProgressBar value={pct} className="mt-3" />
        <p className="mt-2 text-xs text-muted-foreground">
          Next up: <strong className="text-slate-800">{nextChapter.title}</strong> ·{' '}
          {nextChapter.durationMin} min
        </p>
      </div>

      {/* 6 Modules */}
      <div className="space-y-5">
        {ACADEMY_MODULES.map((mod) => {
          const doneInMod = mod.chapters.filter((ch) => chapterProgress[ch.id]?.completed).length;
          return (
            <section
              key={mod.moduleNumber}
              className="glow-soft rounded-3xl border border-border bg-white p-6"
            >
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-violet-600">
                    Module {mod.moduleNumber}
                  </span>
                  <h2 className="mt-0.5 text-lg font-bold text-slate-900">{mod.title}</h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">{mod.description}</p>
                </div>
                <span className="rounded-full bg-violet-50 px-3 py-1 font-mono text-[11px] font-semibold text-violet-700">
                  {doneInMod}/{mod.chapters.length} done
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {mod.chapters.map((chapter) => {
                  const done = chapterProgress[chapter.id]?.completed;
                  return (
                    <Link
                      key={chapter.id}
                      to={`/academy/${chapter.id}`}
                      className="flex items-start gap-3 rounded-2xl border border-border/80 bg-slate-50/50 p-3.5 transition hover:border-violet-300 hover:bg-violet-50/40"
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-900">{chapter.title}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {chapter.durationMin} min
                          </span>
                          <span className="rounded-md bg-white px-1.5 py-0.5 font-medium text-violet-700 shadow-sm">
                            {chapter.conceptTag}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-violet-200 bg-gradient-to-r from-violet-50 to-cyan-50 p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600">
            After the chapters
          </p>
          <h3 className="mt-0.5 text-lg font-bold text-slate-900">
            Test the logic, not the memorising
          </h3>
        </div>
        <Link
          to="/challenge"
          className="btn-gradient inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold"
        >
          Open this week&apos;s challenge
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};
