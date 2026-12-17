'use client';

import { useState } from 'react';
import { useCaseDetail, useEvidence, useSuspects } from '@/lib/cases/client';
import { Panel, SectionHeading } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';

const W = 800;
const H = 520;

export function ConnectionsPage({ caseId }: { caseId: string }) {
  const { data: detail } = useCaseDetail(caseId);
  const { data: suspects, error, isLoading } = useSuspects(caseId);
  const { data: evidence } = useEvidence(caseId);
  const [focus, setFocus] = useState<string | null>(null);

  if (error) return <ErrorBlock message="Connection graph unavailable" />;
  if (isLoading || !suspects || !detail) return <LoadingBlock label="Mapping connections" />;

  const cx = W / 2;
  const cy = H / 2;
  const suspectNodes = suspects.map((s, i) => {
    const a = (i / suspects.length) * Math.PI * 2 - Math.PI / 2;
    return { ...s, x: cx + Math.cos(a) * 170, y: cy + Math.sin(a) * 150 };
  });
  const evidenceNodes = (evidence ?? []).map((e, i, arr) => {
    const a = (i / Math.max(arr.length, 1)) * Math.PI * 2 - Math.PI / 2 + 0.3;
    return { ...e, x: cx + Math.cos(a) * 320, y: cy + Math.sin(a) * 225 };
  });

  const focused = suspectNodes.find((s) => s.id === focus);

  return (
    <div>
      <SectionHeading eyebrow="Relationship analysis" title="Connections map" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Panel className="overflow-hidden p-2 xl:col-span-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Graph linking the victim, suspects and evidence">
            {evidenceNodes.map((e) => {
              const s = suspectNodes.find((n) => n.id === e.relatedSuspectId);
              if (!s) return null;
              const dim = focus && focus !== s.id;
              return (
                <line
                  key={`l-${e.id}`}
                  x1={s.x}
                  y1={s.y}
                  x2={e.x}
                  y2={e.y}
                  stroke={e.supportType === 'supports' ? '#d92f2f' : '#3a404c'}
                  strokeDasharray={e.supportType === 'supports' ? undefined : '4 4'}
                  strokeOpacity={dim ? 0.12 : 0.7}
                />
              );
            })}
            {suspectNodes.map((s) => (
              <line key={`v-${s.id}`} x1={cx} y1={cy} x2={s.x} y2={s.y} stroke="#5d626c" strokeOpacity={focus && focus !== s.id ? 0.15 : 0.5} />
            ))}
            <circle cx={cx} cy={cy} r={34} fill="#611010" stroke="#d92f2f" strokeWidth={2} />
            <text x={cx} y={cy + 4} textAnchor="middle" className="fill-mist-300 font-mono text-[10px] uppercase">
              Victim
            </text>
            <text x={cx} y={cy + 52} textAnchor="middle" className="fill-mist-400 font-sans text-[12px]">
              {detail.victim.name}
            </text>
            {evidenceNodes.map((e) => (
              <g key={e.id} opacity={focus && focus !== e.relatedSuspectId ? 0.25 : 1}>
                <rect x={e.x - 7} y={e.y - 7} width={14} height={14} transform={`rotate(45 ${e.x} ${e.y})`} fill="#16191e" stroke="#8a909b" />
                <text x={e.x} y={e.y + 22} textAnchor="middle" className="fill-mist-500 font-mono text-[9px]">
                  {e.name.length > 22 ? `${e.name.slice(0, 21)}…` : e.name}
                </text>
              </g>
            ))}
            {suspectNodes.map((s) => (
              <g
                key={s.id}
                tabIndex={0}
                role="button"
                aria-label={`Focus ${s.name}`}
                onClick={() => setFocus((f) => (f === s.id ? null : s.id))}
                onKeyDown={(ev) => ev.key === 'Enter' && setFocus((f) => (f === s.id ? null : s.id))}
                className="cursor-pointer outline-none"
                opacity={focus && focus !== s.id ? 0.35 : 1}
              >
                <circle cx={s.x} cy={s.y} r={24} fill="#1b1f25" stroke={focus === s.id ? '#e84c4c' : '#3a404c'} strokeWidth={2} />
                <text x={s.x} y={s.y + 4} textAnchor="middle" className="fill-mist-300 font-mono text-[11px]">
                  {s.suspicionScore}
                </text>
                <text x={s.x} y={s.y + 40} textAnchor="middle" className="fill-mist-300 font-sans text-[12px]">
                  {s.name}
                </text>
              </g>
            ))}
          </svg>
        </Panel>
        <Panel className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">Legend</p>
          <ul className="mt-3 flex flex-col gap-2 text-xs text-mist-500">
            <li className="flex items-center gap-2">
              <span className="h-px w-6 bg-blood-500" /> Evidence supports involvement
            </li>
            <li className="flex items-center gap-2">
              <span className="h-px w-6 border-t border-dashed border-mist-600" /> Evidence contradicts involvement
            </li>
            <li>Circle numbers show the current suspicion score.</li>
          </ul>
          <div className="mt-6 border-t border-white/[0.06] pt-4">
            {focused ? (
              <>
                <p className="font-display text-base uppercase tracking-[0.1em] text-mist-300">{focused.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{focused.connection}</p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
                  {evidenceNodes.filter((e) => e.relatedSuspectId === focused.id).length} linked evidence items
                </p>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-mist-600">Select a suspect node to isolate their connections.</p>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}
