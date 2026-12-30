import React from 'react';
import { cn } from '@/lib/utils';

interface DarkCodeWindowProps {
  title: string;
  badge?: string;
  code: string;
  editable?: boolean;
  onChange?: (val: string) => void;
  highlightLine?: number;
  className?: string;
  minHeightClass?: string;
  showScanBeam?: boolean;
}

export const DarkCodeWindow: React.FC<DarkCodeWindowProps> = ({
  title,
  badge,
  code,
  editable = false,
  onChange,
  highlightLine,
  className,
  minHeightClass = 'min-h-[200px]',
  showScanBeam = false,
}) => {
  const lines = code.split('\n');

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1021] text-slate-100 shadow-xl',
        className
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#141327] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {title}
          </span>
        </div>
        <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-300">
          {badge ?? `${lines.length} ${lines.length === 1 ? 'line' : 'lines'}`}
        </span>
      </div>

      {/* Body */}
      <div className={cn('relative flex font-mono text-[13px] leading-6', minHeightClass)}>
        {showScanBeam && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 animate-scan bg-gradient-to-b from-cyan-400/20 via-violet-500/20 to-transparent"
          />
        )}

        {/* Line numbers */}
        <div
          aria-hidden="true"
          className="select-none border-r border-slate-800/70 bg-[#090d1b] px-3 py-4 text-right text-xs leading-6 text-slate-500"
        >
          {lines.map((_, idx) => {
            const lineNum = idx + 1;
            return (
              <div
                key={lineNum}
                className={cn(
                  highlightLine === lineNum && 'font-semibold text-amber-300'
                )}
              >
                {lineNum}
              </div>
            );
          })}
        </div>

        {editable ? (
          <textarea
            value={code}
            onChange={(e) => onChange?.(e.target.value)}
            spellCheck={false}
            rows={Math.max(7, lines.length)}
            className="w-full resize-none bg-transparent px-4 py-4 font-mono text-[13px] leading-6 text-slate-100 outline-none placeholder:text-slate-500"
          />
        ) : (
          <pre className="w-full overflow-x-auto py-4 text-[13px] leading-6">
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              const isFlagged = highlightLine === lineNum;
              return (
                <div
                  key={lineNum}
                  className={cn(
                    'px-4',
                    isFlagged && 'border-l-2 border-amber-400 bg-amber-400/10 text-amber-100'
                  )}
                >
                  {line || ' '}
                </div>
              );
            })}
          </pre>
        )}
      </div>
    </div>
  );
};
