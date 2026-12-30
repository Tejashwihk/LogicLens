import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, FlaskConical, Lightbulb, AlertCircle } from 'lucide-react';
import { LAB_EXERCISES } from '@/data/samples';
import { LabMode } from '@/types';
import { useLogicLens } from '@/context/LogicLensContext';
import { DarkCodeWindow } from '@/components/DarkCodeWindow';
import { PageHeader } from '@/components/ui';
import { cn } from '@/lib/utils';

const LAB_TABS: Array<{ id: LabMode; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'predict', label: 'Predict Before You Run', icon: Eye },
  { id: 'find_mistake', label: 'Find the Hidden Mistake', icon: Lightbulb },
  { id: 'change_line', label: 'Change One Line', icon: FlaskConical },
];

export const LabPage: React.FC = () => {
  const { completedLabIds, completeLabExercise } = useLogicLens();
  const [mode, setMode] = useState<LabMode>('predict');
  const modeExercises = useMemo(() => LAB_EXERCISES.filter((ex) => ex.mode === mode), [mode]);
  const [selectedId, setSelectedId] = useState<string>(modeExercises[0].id);

  const [prediction, setPrediction] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const current =
    modeExercises.find((ex) => ex.id === selectedId) ?? modeExercises[0];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    const list = LAB_EXERCISES.filter((ex) => ex.mode === nextMode);
    setSelectedId(list[0].id);
    setPrediction('');
    setSelectedOption(null);
    setFeedback(null);
  };

  const selectExercise = (id: string) => {
    setSelectedId(id);
    setPrediction('');
    setSelectedOption(null);
    setFeedback(null);
  };

  const handleRevealPredict = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = current.expectedOutput?.trim() ?? '';
    const ok = prediction.trim() === expected;
    if (ok) completeLabExercise(current.id, 'predict');
    setFeedback({
      correct: ok,
      message: ok
        ? `Spot on! Output is ${expected}. ${current.explanation}`
        : `Expected ${expected}. ${current.explanation}`,
    });
  };

  const handleMistakeChoice = (idx: number) => {
    setSelectedOption(idx);
    const ok = idx === current.correctOptionIndex;
    if (ok) completeLabExercise(current.id, 'find_mistake');
    setFeedback({
      correct: ok,
      message: ok ? `Correct! ${current.explanation}` : `Not that one. ${current.explanation}`,
    });
  };

  const handleReplaceLine = (idx: number) => {
    setSelectedOption(idx);
    const ok = idx === current.correctReplacementIndex;
    if (ok) completeLabExercise(current.id, 'change_line');
    setFeedback({
      correct: ok,
      message: ok ? `Clean fix! ${current.explanation}` : `Try again. ${current.explanation}`,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Logic lab"
        title="A playground for your mental model."
        subtitle="Sharpen code reading, bug spotting, and minimal-fix thinking through short exercises."
      />

      {/* 3-Mode Segmented Tab Bar */}
      <div className="grid grid-cols-1 gap-2 rounded-2xl border border-border bg-white p-1.5 sm:grid-cols-3">
        {LAB_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchMode(tab.id)}
              className={cn(
                'flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm',
                active
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="glow-soft space-y-5 rounded-3xl border border-border bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-violet-700">
                {current.conceptTag}
              </span>
              <h2 className="mt-1.5 text-xl font-bold text-slate-900">{current.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{current.prompt}</p>
            </div>
            {completedLabIds.includes(current.id) && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Solved
              </span>
            )}
          </div>

          <DarkCodeWindow
            title={`${current.language.toUpperCase()} · LAB`}
            badge={current.language}
            code={current.code}
            highlightLine={mode === 'change_line' ? current.targetLineNumber : undefined}
            minHeightClass="min-h-[140px]"
          />

          {/* Mode-specific controls */}
          {mode === 'predict' && (
            <form onSubmit={handleRevealPredict} className="space-y-2.5">
              <label className="block text-xs font-semibold text-slate-800">
                What does this print?
              </label>
              <div className="flex flex-wrap gap-2.5">
                <input
                  type="text"
                  value={prediction}
                  onChange={(e) => setPrediction(e.target.value)}
                  placeholder="your predicted output"
                  className="h-11 flex-1 min-w-[180px] rounded-xl border border-input bg-white px-4 font-mono text-sm outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  className="btn-gradient h-11 rounded-xl px-5 text-sm font-semibold"
                >
                  Reveal
                </button>
              </div>
            </form>
          )}

          {mode === 'find_mistake' && current.options && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-800">Where is the logical mistake?</p>
              <div className="space-y-2">
                {current.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleMistakeChoice(idx)}
                    className={cn(
                      'w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition',
                      selectedOption === idx
                        ? idx === current.correctOptionIndex
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                          : 'border-rose-300 bg-rose-50 text-rose-900'
                        : 'border-border bg-white text-slate-700 hover:bg-violet-50/40'
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'change_line' && current.replacementOptions && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-800">Change one line:</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {current.replacementOptions.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleReplaceLine(idx)}
                    className={cn(
                      'rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs font-medium transition',
                      selectedOption === idx
                        ? idx === current.correctReplacementIndex
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                          : 'border-rose-300 bg-rose-50 text-rose-900'
                        : 'border-border bg-white text-slate-700 hover:bg-violet-50/40'
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {feedback && (
            <div
              className={cn(
                'flex items-start gap-2.5 rounded-2xl border p-4 text-sm',
                feedback.correct
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              )}
            >
              {feedback.correct ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>

        {/* Right Sidebar: Exercise List */}
        <div className="glow-soft space-y-2.5 rounded-3xl border border-border bg-white p-5">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
            Exercises ({modeExercises.length})
          </h2>
          {modeExercises.map((ex) => {
            const active = ex.id === current.id;
            const solved = completedLabIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExercise(ex.id)}
                className={cn(
                  'flex w-full items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition',
                  active
                    ? 'border-violet-400 bg-violet-50/70'
                    : 'border-border/80 bg-slate-50/40 hover:bg-violet-50/40'
                )}
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{ex.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {ex.language} · {ex.conceptTag}
                  </p>
                </div>
                {solved && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
