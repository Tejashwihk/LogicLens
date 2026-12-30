import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ConceptMastery } from '@/types';
import { useLogicLens } from '@/context/LogicLensContext';

export const PageHeader: React.FC<{
  eyebrow: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}> = ({ eyebrow, title, subtitle, actions }) => (
  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600">
        {eyebrow}
      </p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 md:text-[2rem] md:leading-tight">
        {title}
      </h1>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
  </div>
);

export const ProgressBar: React.FC<{
  value: number;
  max?: number;
  barClass?: string;
  className?: string;
}> = ({ value, max = 100, barClass = 'bg-gradient-to-r from-violet-600 to-cyan-500', className }) => {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-violet-100/80', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-300', barClass)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};

export const StatCard: React.FC<{
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string | number;
  subcaption: string;
}> = ({ icon, iconBg, label, value, subcaption }) => (
  <div className="glow-soft rounded-2xl border border-border bg-white/95 p-5">
    <div className="flex items-center gap-2.5">
      <span className={cn('flex h-8 w-8 items-center justify-center rounded-xl text-white', iconBg)}>
        {icon}
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </span>
    </div>
    <p className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-900">{value}</p>
    <p className="mt-1 text-xs text-muted-foreground">{subcaption}</p>
  </div>
);

export const LogicScoreGauge: React.FC<{ score: number }> = ({ score }) => {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, score));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative flex h-40 w-40 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140">
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle cx="70" cy="70" r={radius} stroke="#ede9fe" strokeWidth="10" fill="none" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="url(#scoreGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-heading text-4xl font-bold text-slate-900">{clamped}</span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Logic score
        </span>
      </div>
    </div>
  );
};

export const SkillProgressCard: React.FC<{ item: ConceptMastery }> = ({ item }) => {
  const pill =
    item.status === 'mastered'
      ? { label: 'Mastered', cls: 'bg-emerald-50 text-emerald-700' }
      : item.status === 'needs_work'
        ? { label: 'Building fluency', cls: 'bg-violet-50 text-violet-700' }
        : { label: 'Not yet explored', cls: 'bg-slate-100 text-slate-600' };

  return (
    <div className="rounded-2xl border border-border/80 bg-white p-3.5">
      <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
        <span className="text-slate-900">{item.concept}</span>
        <span className="text-muted-foreground">{item.masteryPercent}%</span>
      </div>
      <ProgressBar value={item.masteryPercent} className="h-1.5" />
      <span
        className={cn(
          'mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium',
          pill.cls
        )}
      >
        {pill.label}
      </span>
    </div>
  );
};

export const EmptyStateCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-violet-50/30 px-6 py-10 text-center">
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
      {icon}
    </div>
    <h3 className="text-sm font-bold text-slate-900">{title}</h3>
    <p className="mt-1 max-w-xs text-xs text-muted-foreground">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const Toaster: React.FC = () => {
  const { toasts, dismissToast } = useLogicLens();
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex animate-fadeUp items-start gap-3 rounded-2xl border border-violet-200/70 bg-white/95 p-3.5 shadow-xl backdrop-blur"
        >
          {toast.variant === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : toast.variant === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-muted-foreground">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss"
            className="text-muted-foreground hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
