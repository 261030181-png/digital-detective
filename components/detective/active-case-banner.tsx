'use client';

import { ArrowLeftRight, CheckCircle2 } from 'lucide-react';
import { useCaseDetail } from '@/lib/cases/client';
import { useSelectedCase } from './case-context';
import { StatusBadge } from './ui';

export function ActiveCaseBanner({ caseId, onSwitch }: { caseId: string; onSwitch: () => void }) {
  const { data } = useCaseDetail(caseId);
  const { progress } = useSelectedCase();
  const solved = progress[caseId]?.result?.correct;

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-blood-700/40 bg-blood-800/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <span className="h-2 w-2 shrink-0 rounded-full bg-blood-500 shadow-glow-sm animate-pulse-slow" />
        <div className="min-w-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-blood-500">
            Working file · {caseId.toUpperCase()}
          </p>
          <p className="truncate font-display text-sm uppercase tracking-[0.12em] text-mist-300">
            {data?.title ?? 'Loading case...'}
          </p>
        </div>
        {data && <StatusBadge status={data.classification === 'TOP SECRET' ? 'critical' : data.priority} />}
        {solved && (
          <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
            <CheckCircle2 size={12} /> Solved
          </span>
        )}
      </div>
      <button
        onClick={onSwitch}
        className="flex items-center gap-2 self-start rounded-sm border border-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-500 transition-colors hover:border-blood-500/50 hover:text-blood-400 sm:self-auto"
      >
        <ArrowLeftRight size={12} /> Switch case
      </button>
    </div>
  );
}
