'use client';

import { FolderSearch, Gavel, Radar, ShieldAlert } from 'lucide-react';
import { useCases } from '@/lib/cases/client';
import { investigator } from '@/lib/investigator';
import { useSelectedCase } from '../case-context';
import { CaseCard } from '../CaseCard';
import { Panel, SectionHeading } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';
import type { PageId } from '../Sidebar';

export function DashboardPage({
  onOpenCase,
  onNavigate,
}: {
  onOpenCase: (id: string) => void;
  onNavigate: (p: PageId) => void;
}) {
  const { data: cases, error, isLoading } = useCases();
  const { selectedCaseId, progress } = useSelectedCase();

  const solvedCount = Object.values(progress).filter((p) => p.result?.correct).length;
  const attempted = Object.values(progress).reduce((sum, p) => sum + p.attempts, 0);
  const active = cases?.find((c) => c.id === selectedCaseId);

  const stats = [
    { label: 'Case files', value: cases?.length ?? '—', icon: FolderSearch },
    { label: 'Solved', value: solvedCount, icon: ShieldAlert },
    { label: 'Accusations filed', value: attempted, icon: Gavel },
  ];

  return (
    <div className="flex flex-col gap-8">
      <section className="relative overflow-hidden rounded-lg border border-white/[0.06] bg-ink-900 p-6 shadow-panel sm:p-8">
        <div className="noise-texture pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-blood-500">
              Clearance {investigator.clearance}
            </p>
            <h1 className="mt-2 text-balance font-display text-3xl font-medium uppercase tracking-[0.12em] text-mist-300 sm:text-4xl">
              Welcome back, <span className="text-glow-red text-blood-400">{investigator.name}</span>
            </h1>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-mist-500">
              Six sealed investigations await. Every case is independent — its own suspects, evidence and timeline.
              Choose a file, work the clues, and name the culprit when you are certain.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {active ? (
              <button
                onClick={() => onNavigate('casefile')}
                className="flex items-center gap-2 rounded-sm border border-blood-600/60 bg-blood-600/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-blood-300 shadow-glow-sm transition-colors hover:bg-blood-600/25"
              >
                <Radar size={14} /> Resume {active.id}
              </button>
            ) : null}
            <button
              onClick={() => onNavigate('cases')}
              className="flex items-center gap-2 rounded-sm border border-white/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-400 transition-colors hover:border-blood-500/50 hover:text-mist-300"
            >
              <FolderSearch size={14} /> Browse archive
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <Panel key={label} className="flex items-center gap-4 p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-blood-600/30 bg-blood-600/10">
              <Icon size={18} className="text-blood-500" />
            </span>
            <div>
              <p className="font-display text-2xl font-medium text-mist-300">{value}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist-600">{label}</p>
            </div>
          </Panel>
        ))}
      </section>

      <section>
        <SectionHeading eyebrow="Case archive" title="Open investigations" />
        {error && <ErrorBlock message="Unable to reach the case archive" />}
        {isLoading && <LoadingBlock />}
        {cases && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {cases.map((c) => (
              <CaseCard
                key={c.id}
                record={c}
                selected={c.id === selectedCaseId}
                solved={!!progress[c.id]?.result?.correct}
                onOpen={(r) => onOpenCase(r.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
