import { Users, Package, ChevronRight, CheckCircle2 } from 'lucide-react';
import type { CaseSummary } from '@/lib/cases/types';
import { StatusBadge, ProgressBar } from './ui';

export function CaseCard({
  record,
  onOpen,
  selected = false,
  solved = false,
}: {
  record: CaseSummary;
  onOpen: (c: CaseSummary) => void;
  selected?: boolean;
  solved?: boolean;
}) {
  return (
    <button
      onClick={() => onOpen(record)}
      aria-pressed={selected}
      className={`group relative w-full overflow-hidden rounded-lg border bg-ink-850/80 p-5 text-left shadow-panel transition-all duration-300 hover:-translate-y-0.5 hover:border-blood-600/40 hover:shadow-glow ${
        selected ? 'border-blood-600/60 shadow-glow' : 'border-white/[0.06]'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blood-500/60 to-transparent transition-opacity duration-300 group-hover:opacity-100 ${
          selected ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blood-500">
            {record.id}
            {selected && <span className="ml-2 text-mist-500">{'// active'}</span>}
          </p>
          <h3 className="mt-1 text-balance font-display text-base font-medium uppercase tracking-[0.1em] text-mist-300 transition-colors group-hover:text-white">
            {record.title}
          </h3>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-mist-700">{record.codename}</p>
        </div>
        <StatusBadge status={record.priority} />
      </div>

      <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-mist-600">{record.summary}</p>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <StatusBadge status={solved ? 'closed' : record.status} />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-700">{record.classification}</span>
      </div>

      <div className="mb-4">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
          <span>Progress</span>
          <span className="text-mist-400">{solved ? 100 : record.progress}%</span>
        </div>
        <ProgressBar value={solved ? 100 : record.progress} />
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.15em] text-mist-600">
          <span className="flex items-center gap-1.5">
            <Users size={12} className="text-blood-500/70" />
            {record.suspectCount} suspects
          </span>
          <span className="flex items-center gap-1.5">
            <Package size={12} className="text-blood-500/70" />
            {record.evidenceCount} evidence
          </span>
        </div>
        <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.15em] text-mist-600 transition-colors group-hover:text-blood-400">
          {solved ? (
            <>
              <CheckCircle2 size={12} className="text-emerald-400" /> Solved
            </>
          ) : (
            <>
              Open
              <ChevronRight size={12} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </span>
      </div>
    </button>
  );
}
