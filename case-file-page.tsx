'use client';

import { useState } from 'react';
import { CalendarDays, Gavel, Lightbulb, MapPin, Quote, UserRound } from 'lucide-react';
import { useCaseDetail, useStatements } from '@/lib/cases/client';
import { Panel, ProgressRing, SectionHeading, StatusBadge } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';
import type { PageId } from '../Sidebar';

export function CaseFilePage({ caseId, onNavigate }: { caseId: string; onNavigate: (p: PageId) => void }) {
  const { data, error, isLoading } = useCaseDetail(caseId);
  const { data: statements } = useStatements(caseId);
  const [hintsShown, setHintsShown] = useState(0);

  if (error) return <ErrorBlock message="Case file could not be retrieved" />;
  if (isLoading || !data) return <LoadingBlock />;

  const facts = [
    { icon: MapPin, label: 'Location', value: data.location },
    { icon: CalendarDays, label: 'Incident date', value: data.incidentDate },
    { icon: UserRound, label: 'Lead investigator', value: data.leadInvestigator },
  ];

  return (
    <div className="flex flex-col gap-6">
      <Panel className="p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <StatusBadge status={data.status} />
              <StatusBadge status={data.priority} />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-blood-500">{data.classification}</span>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist-600">{data.codename}</p>
            <h1 className="mt-1 text-balance font-display text-3xl font-medium uppercase tracking-[0.12em] text-mist-300">
              {data.title}
            </h1>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-mist-400">{data.incident}</p>
          </div>
          <div className="flex items-center gap-4">
            <ProgressRing value={data.progress} size={72} />
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
              <p>Case progress</p>
              <p className="text-mist-500">Updated {data.lastActivity}</p>
            </div>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-6 sm:grid-cols-3">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon size={14} className="mt-0.5 shrink-0 text-blood-500" />
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist-600">{label}</dt>
                <dd className="text-sm leading-relaxed text-mist-300">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Panel>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Panel className="p-6 lg:col-span-2">
          <SectionHeading eyebrow="Initial report" title="What happened" />
          <p className="text-sm leading-relaxed text-mist-400">{data.initialReport}</p>
          <div className="mt-6 rounded-sm border-l-2 border-blood-600 bg-ink-900/70 p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-blood-500">Backstory</p>
            <p className="mt-2 text-sm italic leading-relaxed text-mist-400">{data.backstory}</p>
          </div>
        </Panel>
        <Panel className="p-6">
          <SectionHeading eyebrow="Victim" title={data.victim.name} />
          <p className="text-sm leading-relaxed text-mist-400">{data.victim.background}</p>
        </Panel>
      </div>

      <Panel className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">Key question</p>
            <p className="mt-1 text-balance font-display text-xl uppercase tracking-[0.1em] text-mist-300">{data.keyQuestion}</p>
          </div>
          <button
            onClick={() => onNavigate('verdict')}
            className="flex items-center gap-2 self-start rounded-sm border border-blood-600/60 bg-blood-600/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-blood-300 shadow-glow-sm transition-colors hover:bg-blood-600/25"
          >
            <Gavel size={14} /> Submit verdict
          </button>
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel className="p-6">
          <SectionHeading
            eyebrow={`${hintsShown}/${data.hints.length} unlocked`}
            title="Analyst hints"
            action={
              hintsShown < data.hints.length ? (
                <button
                  onClick={() => setHintsShown((h) => h + 1)}
                  className="flex items-center gap-1.5 rounded-sm border border-amber-500/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400 transition-colors hover:bg-amber-500/10"
                >
                  <Lightbulb size={12} /> Reveal hint
                </button>
              ) : null
            }
          />
          {hintsShown === 0 ? (
            <p className="text-sm leading-relaxed text-mist-600">
              Hints are sealed. Unlock them one at a time only if your investigation stalls.
            </p>
          ) : (
            <ol className="flex flex-col gap-3">
              {data.hints.slice(0, hintsShown).map((h, i) => (
                <li key={i} className="flex gap-3 animate-fade-up">
                  <span className="font-mono text-xs text-amber-400">#{i + 1}</span>
                  <p className="text-sm leading-relaxed text-mist-400">{h}</p>
                </li>
              ))}
            </ol>
          )}
        </Panel>

        <Panel className="p-6">
          <SectionHeading eyebrow="On the record" title="Statements" />
          <ul className="flex flex-col gap-4">
            {(statements ?? []).map((s) => (
              <li key={s.id} className="border-b border-white/[0.06] pb-4 last:border-0 last:pb-0">
                <div className="mb-1 flex items-center gap-2">
                  <Quote size={12} className="text-blood-500" />
                  <span className="text-sm font-medium text-mist-300">{s.speaker}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist-600">{s.speakerType}</span>
                </div>
                <p className="text-sm italic leading-relaxed text-mist-400">{`"${s.statement}"`}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-mist-700">
                  {s.context} · {s.recordedDate}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
