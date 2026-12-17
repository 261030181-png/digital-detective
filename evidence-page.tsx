'use client';

import { useMemo, useState } from 'react';
import { Fingerprint, MapPin } from 'lucide-react';
import { useEvidence, useSuspects } from '@/lib/cases/client';
import type { EvidenceItem, Importance } from '@/lib/cases/types';
import { EmptyState, Modal, Panel, SectionHeading, StatusBadge } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';

const LEVELS: (Importance | 'all')[] = ['all', 'critical', 'high', 'medium', 'low'];

export function EvidencePage({ caseId }: { caseId: string }) {
  const { data, error, isLoading } = useEvidence(caseId);
  const { data: suspects } = useSuspects(caseId);
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('all');
  const [open, setOpen] = useState<EvidenceItem | null>(null);
  const [revealed, setRevealed] = useState(false);

  const suspectName = (id: string) => suspects?.find((s) => s.id === id)?.name ?? '—';
  const filtered = useMemo(() => (data ?? []).filter((e) => level === 'all' || e.importance === level), [data, level]);

  if (error) return <ErrorBlock message="Evidence vault unavailable" />;
  if (isLoading) return <LoadingBlock label="Unsealing vault" />;

  return (
    <div>
      <SectionHeading
        eyebrow={`${data?.length ?? 0} catalogued items`}
        title="Evidence vault"
        action={
          <div className="hidden flex-wrap gap-2 md:flex" role="group" aria-label="Filter by importance">
            {LEVELS.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                aria-pressed={level === l}
                className={`rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  level === l ? 'border-blood-600/60 bg-blood-600/15 text-blood-300' : 'border-white/10 text-mist-600 hover:text-mist-400'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        }
      />
      {filtered.length === 0 && <EmptyState label="No evidence at this level" />}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((e) => (
          <Panel key={e.id} className="group">
            <button
              onClick={() => {
                setOpen(e);
                setRevealed(false);
              }}
              className="flex w-full flex-col gap-3 p-5 text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-blood-600/30 bg-blood-600/10">
                    <Fingerprint size={16} className="text-blood-500" />
                  </span>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist-600">{e.id}</p>
                    <h3 className="font-display text-base uppercase tracking-[0.08em] text-mist-300">{e.name}</h3>
                  </div>
                </div>
                <StatusBadge status={e.importance} />
              </div>
              <p className="line-clamp-2 text-sm leading-relaxed text-mist-500">{e.description}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.15em] text-mist-600">
                <span className="flex items-center gap-1">
                  <MapPin size={11} /> {e.discoveryLocation}
                </span>
                <span>{e.discoveryDate}</span>
                <StatusBadge status={e.supportType === 'supports' ? 'verified' : 'disputed'} />
              </div>
            </button>
          </Panel>
        ))}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} eyebrow={open?.id}>
        {open && (
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-mist-400">{open.description}</p>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.25em] text-blood-500">Found at</dt>
                <dd className="text-mist-400">{open.discoveryLocation}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.25em] text-blood-500">Date</dt>
                <dd className="text-mist-400">{open.discoveryDate}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.25em] text-blood-500">Connected person</dt>
                <dd className="text-mist-400">{open.connectedPerson}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.25em] text-blood-500">Related suspect</dt>
                <dd className="text-mist-400">
                  {suspectName(open.relatedSuspectId)} ({open.supportType})
                </dd>
              </div>
            </dl>
            {revealed ? (
              <div className="rounded-sm border border-amber-500/30 bg-amber-500/5 p-4 animate-fade-up">
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-400">Forensic analysis</p>
                <p className="mt-1 text-sm leading-relaxed text-mist-300">{open.hiddenClue}</p>
              </div>
            ) : (
              <button
                onClick={() => setRevealed(true)}
                className="rounded-sm border border-amber-500/30 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400 transition-colors hover:bg-amber-500/10"
              >
                Run forensic analysis
              </button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
