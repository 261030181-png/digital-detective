'use client';

import { useTimeline } from '@/lib/cases/client';
import { EmptyState, SectionHeading } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';

const KIND_STYLE: Record<string, string> = {
  incident: 'border-blood-500 bg-blood-500 shadow-glow-sm',
  breakthrough: 'border-blood-400 bg-ink-900',
  evidence: 'border-sky-500 bg-ink-900',
  interrogation: 'border-amber-500 bg-ink-900',
  status: 'border-emerald-500 bg-ink-900',
};

const KIND_TEXT: Record<string, string> = {
  incident: 'text-blood-400',
  breakthrough: 'text-blood-300',
  evidence: 'text-sky-400',
  interrogation: 'text-amber-400',
  status: 'text-emerald-400',
};

export function TimelinePage({ caseId }: { caseId: string }) {
  const { data, error, isLoading } = useTimeline(caseId);

  if (error) return <ErrorBlock message="Timeline unavailable" />;
  if (isLoading) return <LoadingBlock label="Reconstructing timeline" />;
  if (!data?.length) return <EmptyState label="No recorded events" />;

  return (
    <div>
      <SectionHeading eyebrow={`${data.length} recorded events`} title="Investigation timeline" />
      <ol className="relative ml-3 border-l border-ink-600">
        {data.map((e, i) => (
          <li key={e.id} className="relative pb-8 pl-8 last:pb-0 animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
            <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${KIND_STYLE[e.kind] ?? KIND_STYLE.status}`} />
            <div className="rounded-lg border border-white/[0.06] bg-ink-850/80 p-5 shadow-panel">
              <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-mist-300">
                  {e.date} · {e.time}
                </span>
                <span className={`font-mono text-[9px] uppercase tracking-[0.25em] ${KIND_TEXT[e.kind] ?? 'text-mist-500'}`}>
                  {e.kind}
                </span>
              </div>
              <h3 className="font-display text-base uppercase tracking-[0.08em] text-mist-300">{e.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mist-500">{e.description}</p>
              {e.peopleInvolved && (
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-mist-600">
                  Involved: {e.peopleInvolved}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
