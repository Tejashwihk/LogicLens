import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { ALL_CHAPTERS } from '@/data/samples';
import { ProgrammingLanguage } from '@/types';
import { useLogicLens } from '@/context/LogicLensContext';
import { DarkCodeWindow } from '@/components/DarkCodeWindow';
import { cn } from '@/lib/utils';

const LANGUAGES: ProgrammingLanguage[] = ['Python', 'C', 'Java'];

export const ChapterPage: React.FC = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const chapter = ALL_CHAPTERS.find((ch) => ch.id === chapterId) ?? ALL_CHAPTERS[0];
  const {
    chapterProgress,
    recordChapterExercise,
    recordChapterQuiz,
    markChapterComplete,
    notify,
  } = useLogicLens();

  const progress = chapterProgress[chapter.id];
  const [lang, setLang] = useState<ProgrammingLanguage>('Python');
  const [exerciseInput, setExerciseInput] = useState('');
  const [exerciseFeedback, setExerciseFeedback] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<number | null>(progress?.quizScore ?? null);

  const handleCheckExercise = () => {
    const passed = exerciseInput.trim() === chapter.exerciseAnswer;
    recordChapterExercise(chapter.id, passed, chapter.concept);
    setExerciseFeedback(
      passed
        ? `Correct! It outputs ${chapter.exerciseAnswer}.`
        : `Not quite — expected ${chapter.exerciseAnswer}. Try tracing the expression again.`
    );
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    chapter.quizQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    });
    const score = Math.round((correct / chapter.quizQuestions.length) * 100);
    setQuizResult(score);
    recordChapterQuiz(chapter.id, score, chapter.concept);
    notify('Quiz graded', `You scored ${score}% on this chapter quiz.`, score >= 60 ? 'success' : 'default');
  };

  const canComplete = Boolean(progress?.exerciseAttempted) && (quizResult ?? 0) >= 60;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/academy"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-violet-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Learning Academy
      </Link>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600">
          Module {chapter.moduleNumber} · {chapter.moduleTitle}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">{chapter.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {chapter.durationMin} min · {chapter.conceptTag}
        </p>
      </div>

      {/* 1. The Idea */}
      <section className="glow-soft rounded-3xl border border-border bg-white p-6">
        <h2 className="text-base font-bold text-slate-900">The idea</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{chapter.ideaParagraph}</p>
        <ul className="mt-4 space-y-2">
          {chapter.ideaBullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Worked Example */}
      <section className="glow-soft space-y-4 rounded-3xl border border-border bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">Worked example</h2>
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            {LANGUAGES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={cn(
                  'rounded-lg px-3 py-1 text-xs font-semibold transition',
                  lang === l ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <DarkCodeWindow
          title={`${lang.toUpperCase()} · EXAMPLE`}
          badge={lang}
          code={chapter.workedExamples[lang]}
          minHeightClass="min-h-[120px]"
        />

        <div className="rounded-2xl bg-slate-100 px-4 py-3 font-mono text-xs">
          <span className="mr-2 font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Expected output
          </span>
          <span className="font-semibold text-slate-900">{chapter.expectedOutput}</span>
        </div>
      </section>

      {/* 3. Try It Yourself */}
      <section className="glow-soft space-y-3 rounded-3xl border border-border bg-white p-6">
        <h2 className="text-base font-bold text-slate-900">Try it yourself</h2>
        <p className="text-sm text-slate-600">{chapter.exercisePrompt}</p>
        <div className="flex flex-wrap gap-2.5">
          <input
            type="text"
            value={exerciseInput}
            onChange={(e) => setExerciseInput(e.target.value)}
            placeholder="Your answer"
            className="h-11 flex-1 min-w-[180px] rounded-xl border border-input bg-white px-4 font-mono text-sm outline-none focus:border-violet-500"
          />
          <button
            type="button"
            onClick={handleCheckExercise}
            className="btn-gradient h-11 rounded-xl px-5 text-sm font-semibold"
          >
            Check answer
          </button>
        </div>
        {exerciseFeedback && (
          <p className="text-xs font-semibold text-violet-700">{exerciseFeedback}</p>
        )}
      </section>

      {/* 4. Chapter Quiz */}
      <section className="glow-soft space-y-5 rounded-3xl border border-border bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Chapter quiz</h2>
          {quizResult !== null && (
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
              Score: {quizResult}%
            </span>
          )}
        </div>

        {chapter.quizQuestions.map((q, idx) => (
          <div key={q.id} className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              {idx + 1}. {q.prompt}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {q.options.map((opt, optIdx) => {
                const selected = quizAnswers[q.id] === optIdx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                    className={cn(
                      'rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition',
                      selected
                        ? 'border-violet-500 bg-violet-50 text-violet-800'
                        : 'border-border bg-white text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={handleSubmitQuiz}
          className="h-10 rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Submit quiz
        </button>
      </section>

      {/* 5. Completion */}
      <section className="glow-soft flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-white p-6">
        <div className="space-y-1.5">
          <h2 className="text-sm font-bold text-slate-900">Chapter completion</h2>
          <div className="flex flex-wrap gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              {progress?.exerciseAttempted ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <Circle className="h-4 w-4 text-slate-300" />
              )}
              Exercise attempted
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              {(quizResult ?? 0) >= 60 ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <Circle className="h-4 w-4 text-slate-300" />
              )}
              Quiz at 60% or above
            </span>
          </div>
        </div>
        <button
          type="button"
          disabled={!canComplete || Boolean(progress?.completed)}
          onClick={() => markChapterComplete(chapter.id, chapter.concept)}
          className="btn-gradient h-11 rounded-xl px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          {progress?.completed ? 'Completed ✓' : 'Mark chapter complete'}
        </button>
      </section>
    </div>
  );
};
