'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useCases } from '@/lib/cases/client';
import type { CaseStatus } from '@/lib/cases/types';
import { useSelectedCase } from '../case-context';
import { CaseCard } from '../CaseCard';
import { EmptyState, SectionHeading } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';

const FILTERS: (CaseStatus | 'all')[] = ['all', 'active', 'pending', 'cold', 'closed'];

export function CaseArchivePage({ onOpenCase, initialQuery }: { onOpenCase: (id: string) => void; initialQuery: string }) {
  const { data: cases, error, isLoading } = useCases();
  const { selectedCaseId, progress } = useSelectedCase();
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return (cases ?? []).filter(
      (c) =>
        (filter === 'all' || c.status === filter) &&
        (!q || [c.title, c.codename, c.summary, c.location, c.victimName, c.id].some((f) => f.toLowerCase().includes(q))),
    );
  }, [cases, query, filter]);

  return (
    <div>
      <SectionHeading eyebrow="Select an investigation" title="Case archive" />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <label htmlFor="archive-search" className="sr-only">
            Filter cases
          </label>
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist-600" />
          <input
            id="archive-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, codename, victim, location..."
            className="w-full rounded-sm border border-white/[0.08] bg-ink-850 py-2 pl-9 pr-3 text-[13px] text-mist-300 placeholder:text-mist-600 outline-none focus:border-blood-600/50"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                filter === f
                  ? 'border-blood-600/60 bg-blood-600/15 text-blood-300'
                  : 'border-white/10 text-mist-600 hover:text-mist-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {error && <ErrorBlock message="Unable to reach the case archive" />}
      {isLoading && <LoadingBlock />}
      {cases && filtered.length === 0 && <EmptyState label="No case files match" />}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((c) => (
          <CaseCard
            key={c.id}
            record={c}
            selected={c.id === selectedCaseId}
            solved={!!progress[c.id]?.result?.correct}
            onOpen={(r) => onOpenCase(r.id)}
          />
        ))}
      </div>
    </div>
  );
}
