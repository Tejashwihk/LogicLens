import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { WEEKLY_CHALLENGE } from '@/data/samples';
import { useLogicLens } from '@/context/LogicLensContext';
import { DarkCodeWindow } from '@/components/DarkCodeWindow';
import { ProgressBar } from '@/components/ui';
import { cn, formatTimer } from '@/lib/utils';

export const ChallengeRunnerPage: React.FC = () => {
  const { submitChallenge } = useLogicLens();
  const questions = WEEKLY_CHALLENGE.questions;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(WEEKLY_CHALLENGE.timeLimitMin * 60);
  const [submittedScore, setSubmittedScore] = useState<{
    score: number;
    total: number;
    pct: number;
  } | null>(null);

  useEffect(() => {
    if (submittedScore) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [submittedScore]);

  const currentQ = questions[index];
  const answeredCount = Object.keys(answers).length;

  const handleSubmit = () => {
    const sub = submitChallenge(answers);
    setSubmittedScore({
      score: sub.score,
      total: sub.totalQuestions,
      pct: sub.percentage,
    });
  };

  if (submittedScore) {
    return (
      <div className="mx-auto max-w-xl space-y-5 text-center">
        <div className="glow-violet rounded-3xl border border-violet-200 bg-white p-10">
          <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-600" />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-600">
            Challenge complete
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            {submittedScore.score} / {submittedScore.total}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            You scored {submittedScore.pct}% on {WEEKLY_CHALLENGE.title}. Your Logic Score and
            achievements have been updated.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/progress"
              className="btn-gradient rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              View My Progress
            </Link>
            <Link
              to="/dashboard"
              className="rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-violet-50"
            >
              Back to Logic Space
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/challenge"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-violet-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Weekly Logic Challenge
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">{WEEKLY_CHALLENGE.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {questions.length} questions · {WEEKLY_CHALLENGE.difficulty} ·{' '}
          {WEEKLY_CHALLENGE.timeLimitMin} minute limit
        </p>
      </div>

      {/* Progress & Timer */}
      <div className="glow-soft rounded-2xl border border-border bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-violet-600">
              Question {index + 1} of {questions.length}
            </p>
            <p className="text-xs text-muted-foreground">
              {answeredCount} answered · {WEEKLY_CHALLENGE.difficulty}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1.5 font-mono text-xs font-bold text-violet-700">
            <Clock className="h-3.5 w-3.5" />
            {formatTimer(secondsLeft)}
          </span>
        </div>
        <ProgressBar value={answeredCount} max={questions.length} className="mt-3 h-1.5" />
      </div>

      {/* Numbered Stepper */}
      <div className="flex flex-wrap gap-2">
        {questions.map((q, idx) => {
          const isCurrent = idx === index;
          const isAnswered = answers[q.id] !== undefined;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition',
                isCurrent
                  ? 'bg-violet-600 text-white shadow-md'
                  : isAnswered
                    ? 'bg-violet-100 text-violet-800'
                    : 'border border-border bg-white text-slate-600 hover:bg-slate-50'
              )}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="glow-soft space-y-4 rounded-3xl border border-border bg-white p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-600">
          {currentQ.conceptTag}
        </p>
        <h2 className="text-lg font-bold text-slate-900">{currentQ.prompt}</h2>
        {currentQ.code && (
          <DarkCodeWindow
            title="PYTHON · SNIPPET"
            badge="Read"
            code={currentQ.code}
            minHeightClass="min-h-[84px]"
          />
        )}

        <div className="space-y-2.5 pt-1">
          {currentQ.options.map((opt, optIdx) => {
            const selected = answers[currentQ.id] === optIdx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))}
                className={cn(
                  'w-full rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition',
                  selected
                    ? 'border-violet-500 bg-violet-50 text-violet-900 shadow-sm'
                    : 'border-border bg-white text-slate-700 hover:border-violet-200 hover:bg-slate-50'
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="h-10 rounded-xl border border-border bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-violet-50 disabled:opacity-40"
          >
            Previous
          </button>
          {index < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="h-10 rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="btn-gradient h-10 rounded-xl px-5 text-xs font-semibold"
            >
              Submit challenge
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className="text-xs font-semibold text-violet-600 hover:underline"
        >
          Finish &amp; submit early
        </button>
      </div>
      <p className="text-[11px] text-muted-foreground">
        Submitting early is allowed — unanswered questions count as incorrect.
      </p>
    </div>
  );
};
