'use client';

import { useCaseDetail, useEvidence, useSuspects, useTimeline } from '@/lib/cases/client';
import { useSelectedCase } from '../case-context';
import { Panel, SectionHeading, StatusBadge } from '../ui';
import { LoadingBlock } from '../loading';

export function ReportsPage({ caseId }: { caseId: string }) {
  const { data: detail } = useCaseDetail(caseId);
  const { data: suspects } = useSuspects(caseId);
  const { data: evidence } = useEvidence(caseId);
  const { data: timeline } = useTimeline(caseId);
  const { progress } = useSelectedCase();

  if (!detail || !suspects || !evidence || !timeline) return <LoadingBlock label="Compiling report" />;

  const ranked = suspects.slice().sort((a, b) => b.suspicionScore - a.suspicionScore);
  const importanceCounts = (['critical', 'high', 'medium', 'low'] as const).map((l) => ({
    level: l,
    count: evidence.filter((e) => e.importance === l).length,
  }));
  const p = progress[caseId];

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading eyebrow={`${detail.id} · ${detail.codename}`} title="Investigation report" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Panel className="p-6 lg:col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">Suspicion ranking</p>
          <table className="mt-4 w-full text-left text-sm">
            <thead className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist-600">
              <tr>
                <th className="pb-2 font-normal">Suspect</th>
                <th className="pb-2 font-normal">Threat</th>
                <th className="pb-2 text-right font-normal">Score</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((s) => (
                <tr key={s.id} className="border-t border-white/[0.06]">
                  <td className="py-2.5 text-mist-300">{s.name}</td>
                  <td className="py-2.5">
                    <StatusBadge status={s.threatLevel} />
                  </td>
                  <td className="py-2.5 text-right font-mono text-mist-300">{s.suspicionScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <Panel className="p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">Evidence by importance</p>
          <ul className="mt-4 flex flex-col gap-3">
            {importanceCounts.map(({ level, count }) => (
              <li key={level} className="flex items-center justify-between">
                <StatusBadge status={level} />
                <span className="font-mono text-sm text-mist-300">{count}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
            <p>Timeline events: {timeline.length}</p>
            <p className="mt-1">Accusations filed: {p?.attempts ?? 0}</p>
            <p className="mt-1">Outcome: {p?.result ? (p.result.correct ? 'Solved' : 'Revealed') : 'Open'}</p>
          </div>
        </Panel>
      </div>
      <Panel className="p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">Summary</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-400">{detail.summary}</p>
      </Panel>
    </div>
  );
}
