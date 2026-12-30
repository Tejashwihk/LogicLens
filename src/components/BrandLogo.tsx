import React from 'react';
import { ScanSearch } from 'lucide-react';
import { cn } from '@/lib/utils';

export const BrandLogo: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className,
}) => (
  <div className={cn('inline-flex items-center gap-2.5', className)}>
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-300/50',
        compact ? 'h-7 w-7 rounded-lg' : 'h-9 w-9 rounded-xl'
      )}
    >
      <ScanSearch className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
    </span>
    <span
      className={cn(
        'font-heading font-bold tracking-tight text-slate-900',
        compact ? 'text-base' : 'text-lg'
      )}
    >
      Logic<span className="text-violet-600">Lens</span>
    </span>
  </div>
);
