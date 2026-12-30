import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useLogicLens } from '@/context/LogicLensContext';
import { SAMPLE_PROGRAMS, STARTER_CODE } from '@/data/samples';
import { CodeInvestigation, ProgrammingLanguage } from '@/types';
import { DarkCodeWindow } from '@/components/DarkCodeWindow';
import { PageHeader } from '@/components/ui';

const FIVE_STAGES = [
  'Code scanning',
  'Execution investigation',
  'Misconception detection',
  'AI explanation',
  'Personalised correction',
];

export const InvestigatePage: React.FC = () => {
  const { runInvestigation } = useLogicLens();
  const [language, setLanguage] = useState<ProgrammingLanguage>('Python');
  const [title, setTitle] = useState('');
  const [code, setCode] = useState(STARTER_CODE);
  const [result, setResult] = useState<CodeInvestigation | null>(null);

  const handleAnalyze = () => {
    if (!code.trim()) return;
    const inv = runInvestigation(code, language, title);
    setResult(inv);
  };

  const handleClear = () => {
    setCode('');
    setTitle('');
    setResult(null);
  };

  const handlePickSample = (sample: (typeof SAMPLE_PROGRAMS)[number]) => {
    setLanguage(sample.language);
    setTitle(sample.title);
    setCode(sample.code);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Investigate my code"
        title="Bring the code that didn't behave."
        subtitle="LogicLens traces what actually happened, flags the underlying misconception, and explains the minimal fix."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        {/* Left: Code Editor & Results */}
        <div className="space-y-5">
          <div className="glow-soft space-y-4 rounded-3xl border border-border bg-white p-5 md:p-6">
            {/* Toolbar */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[160px_1fr]">
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => {
                    setLanguage(e.target.value as ProgrammingLanguage);
                    setResult(null);
                  }}
                  className="h-10 w-full rounded-xl border border-input bg-white px-3 text-sm font-medium outline-none focus:border-violet-500"
                >
                  <option value="Python">Python</option>
                  <option value="C">C</option>
                  <option value="Java">Java</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Title (optional)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Sum loop gives 21"
                  className="h-10 w-full rounded-xl border border-input bg-white px-3.5 text-sm outline-none focus:border-violet-500"
                />
              </div>
            </div>

            {/* Dark Code Editor */}
            <DarkCodeWindow
              title={`${language.toUpperCase()} · EDITOR`}
              code={code}
              editable
              onChange={(val) => {
                setCode(val);
                if (result) setResult(null);
              }}
              highlightLine={result?.flaggedLine}
            />

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!code.trim()}
                onClick={handleAnalyze}
                className="btn-gradient inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                Analyze my code
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-violet-50"
              >
                <RotateCcw className="h-4 w-4" />
                Clear code
              </button>
            </div>

            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Supported Python programs are traced by a real step interpreter. Other languages and
              shapes are analysed statically, and any model-generated trace is labelled as simulated
              — never presented as a real run.
            </p>
          </div>

          {/* Diagnostic Result Panel */}
          {result && (
            <div className="glow-violet space-y-5 rounded-3xl border border-violet-200 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase ${
                      result.issueDetected
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {result.issueDetected ? (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    {result.issueDetected ? 'Misconception detected' : 'No defect detected'}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {result.misconceptionTitle}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{result.misconceptionDetail}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                    {result.confidence}% confidence
                  </span>
                  <p className="mt-1 font-mono text-[10px] uppercase text-muted-foreground">
                    {result.executionMode === 'real_interpreter'
                      ? 'Real Python trace'
                      : 'Static / simulated'}
                  </p>
                </div>
              </div>

              {/* 5-Stage Breakdown */}
              <div className="space-y-2">
                {result.stages.map((st) => (
                  <div
                    key={st.stage}
                    className="flex items-start gap-3 rounded-2xl border border-border/80 bg-slate-50/70 p-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-[11px] font-bold text-white">
                      {st.stage}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{st.title}</p>
                      <p className="mt-0.5 text-xs text-slate-600">{st.summary}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trace Table */}
              <div>
                <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Info className="h-3.5 w-3.5 text-cyan-600" />
                  Execution trace ({result.executionMode === 'real_interpreter' ? 'live' : 'simulated'})
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="border-b border-border bg-slate-50 text-[10px] uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2">Step</th>
                        <th className="px-3 py-2">Line</th>
                        <th className="px-3 py-2">State</th>
                        <th className="px-3 py-2">Output</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {result.trace.map((t) => (
                        <tr key={t.step}>
                          <td className="px-3 py-2 text-slate-500">{t.step}</td>
                          <td className="px-3 py-2 text-violet-700">{t.line}</td>
                          <td className="px-3 py-2 text-slate-800">{t.state}</td>
                          <td className="px-3 py-2 font-semibold text-emerald-700">
                            {t.output ?? '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Corrected Code */}
              {result.issueDetected && (
                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Suggested fix
                  </h3>
                  <DarkCodeWindow
                    title={`${result.language.toUpperCase()} · CORRECTED`}
                    badge="Patched"
                    code={result.correctedCode}
                    minHeightClass="min-h-[120px]"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Sidebar: Sample Programs & Five Stages */}
        <div className="space-y-5">
          <div className="glow-soft rounded-3xl border border-border bg-white p-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
              Sample programs
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Deliberately broken examples — clearly labelled samples.
            </p>
            <div className="mt-4 space-y-2">
              {SAMPLE_PROGRAMS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handlePickSample(sample)}
                  className="w-full rounded-2xl border border-border/80 bg-slate-50/50 p-3 text-left transition hover:border-violet-300 hover:bg-violet-50/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-violet-100 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-violet-700">
                      {sample.language}
                    </span>
                    <span className="truncate text-xs font-bold text-slate-900">
                      {sample.title}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">{sample.hint}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="glow-soft rounded-3xl border border-border bg-white p-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
              Five stages
            </h2>
            <ol className="mt-3 space-y-2.5">
              {FIVE_STAGES.map((stage, idx) => (
                <li key={stage} className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-50 font-mono text-[11px] font-bold text-violet-700">
                    {idx + 1}
                  </span>
                  <span>{stage}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
