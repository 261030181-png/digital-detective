'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useSuspects } from '@/lib/cases/client';
import type { Suspect } from '@/lib/cases/types';
import { EmptyState, Modal, Panel, SectionHeading, StatusBadge, SuspicionMeter } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-blood-500">{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-mist-400">{value}</p>
    </div>
  );
}

export function SuspectsPage({ caseId, initialQuery }: { caseId: string; initialQuery: string }) {
  const { data, error, isLoading } = useSuspects(caseId);
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState<Suspect | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return (data ?? []).filter((s) => !q || [s.name, s.occupation, s.relationship].some((f) => f.toLowerCase().includes(q)));
  }, [data, query]);

  if (error) return <ErrorBlock message="Suspect dossiers unavailable" />;
  if (isLoading) return <LoadingBlock label="Loading dossiers" />;

  return (
    <div>
      <SectionHeading
        eyebrow={`${data?.length ?? 0} persons of interest`}
        title="Suspect dossiers"
        action={
          <div className="relative hidden w-64 sm:block">
            <label htmlFor="suspect-search" className="sr-only">
              Filter suspects
            </label>
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist-600" />
            <input
              id="suspect-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter suspects..."
              className="w-full rounded-sm border border-white/[0.08] bg-ink-850 py-2 pl-9 pr-3 text-[13px] text-mist-300 placeholder:text-mist-600 outline-none focus:border-blood-600/50"
            />
          </div>
        }
      />
      {filtered.length === 0 && <EmptyState label="No suspects match" />}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s) => (
          <Panel key={s.id} className="group overflow-hidden">
            <button onClick={() => setOpen(s)} className="block w-full text-left">
              <div className="relative h-48 overflow-hidden bg-ink-800">
                <img
                  src={s.photo || '/placeholder-user.jpg'}
                  alt={`Portrait of ${s.name}`}
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink-850 via-ink-850/30 to-transparent" />
                <div className="absolute right-3 top-3">
                  <StatusBadge status={s.threatLevel} />
                </div>
                <div className="absolute bottom-3 left-4">
                  <p className="font-display text-lg uppercase tracking-[0.1em] text-mist-300">{s.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-mist-500">
                    Age {s.age} · {s.occupation}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4 p-4">
                <p className="line-clamp-2 text-xs leading-relaxed text-mist-500">{s.relationship}</p>
                <SuspicionMeter score={s.suspicionScore} />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600 transition-colors group-hover:text-blood-400">
                  Open dossier →
                </p>
              </div>
            </button>
          </Panel>
        ))}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} eyebrow={open?.occupation}>
        {open && (
          <div className="flex flex-col gap-4">
            <SuspicionMeter score={open.suspicionScore} />
            <Field label="Background" value={open.background} />
            <Field label="Relationship to victim" value={open.relationship} />
            <Field label="Possible motive" value={open.motive} />
            <Field label="Alibi" value={open.alibi} />
            <Field label="Statement" value={`"${open.statement}"`} />
            <Field label="Connection" value={open.connection} />
            <Field label="Analyst notes" value={open.secrets} />
            <Field label="Last seen" value={open.lastSeen} />
          </div>
        )}
      </Modal>
    </div>
  );
}
