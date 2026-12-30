import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Download, FileUp, FileText } from 'lucide-react';
import { WEEKLY_CHALLENGE } from '@/data/samples';
import { useLogicLens } from '@/context/LogicLensContext';
import { PageHeader } from '@/components/ui';
import { formatShortDate } from '@/lib/utils';

export const ChallengePage: React.FC = () => {
  const { studyMaterials, addStudyMaterial, challengeSubmissions } = useLogicLens();
  const fileRef = useRef<HTMLInputElement>(null);

  const completed = challengeSubmissions.some((s) => s.challengeId === WEEKLY_CHALLENGE.id);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    addStudyMaterial(file.name, Math.max(1, Math.round(file.size / 1024)));
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Weekly logic challenge"
        title="One new set every week. Nothing disappears."
        subtitle="Timed reasoning checks built from your active concepts."
        actions={
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-white px-4 text-xs font-semibold text-slate-800 shadow-sm hover:bg-violet-50"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        }
      />

      {/* Upload study material */}
      <div className="glow-soft flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-white p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
            <FileUp className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Add your own study material</h2>
            <p className="text-xs text-muted-foreground">
              Upload a lecture PDF — the weekly challenge can draw its questions from it.
            </p>
          </div>
        </div>
        <div>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-violet-50"
          >
            Choose a PDF
          </button>
        </div>

        {studyMaterials.length > 0 && (
          <div className="w-full space-y-1.5 border-t border-border pt-3">
            {studyMaterials.map((m) => (
              <div key={m.id} className="flex items-center justify-between text-xs text-slate-700">
                <span className="inline-flex items-center gap-2 font-medium">
                  <FileText className="h-3.5 w-3.5 text-violet-600" />
                  {m.filename}
                </span>
                <span className="text-muted-foreground">
                  {m.sizeKB} KB · {formatShortDate(m.uploadedAt)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pending banner */}
      {!completed && (
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-sm text-amber-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            You have 1 pending Weekly Logic Challenge. Complete it to maintain your learning
            progress.
          </span>
        </div>
      )}

      {/* Open section */}
      <section className="space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Open</p>
        <div className="glow-soft flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-white p-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                {completed ? 'Completed' : 'New'}
              </span>
              <span className="rounded-full bg-violet-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-700">
                Week {WEEKLY_CHALLENGE.weekNumber}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900">{WEEKLY_CHALLENGE.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {WEEKLY_CHALLENGE.questions.length} questions · {WEEKLY_CHALLENGE.timeLimitMin} min ·{' '}
              {WEEKLY_CHALLENGE.difficulty} · Due {WEEKLY_CHALLENGE.dueDateLabel}
            </p>
          </div>

          <Link
            to={`/challenge/${WEEKLY_CHALLENGE.id}`}
            className="btn-gradient inline-flex h-11 items-center gap-1.5 rounded-xl px-5 text-sm font-semibold"
          >
            {completed ? 'Retake' : 'Start'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
