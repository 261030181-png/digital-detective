'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { investigator } from '@/lib/investigator';
import { useSelectedCase } from '../case-context';
import { Panel, SectionHeading } from '../ui';

export function SettingsPage() {
  const { resetSession, progress } = useSelectedCase();
  const [confirm, setConfirm] = useState(false);
  const solved = Object.values(progress).filter((p) => p.result?.correct).length;

  const rows = [
    ['Name', investigator.name],
    ['Rank', investigator.rank],
    ['Unit', investigator.unit],
    ['Clearance', investigator.clearance],
  ];

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading eyebrow="Investigator profile" title="Settings" />
      <Panel className="p-6">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[9px] uppercase tracking-[0.25em] text-blood-500">{k}</dt>
              <dd className="mt-1 text-sm text-mist-300">{v}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel className="p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">Session</p>
        <p className="mt-2 text-sm leading-relaxed text-mist-400">
          {solved} case{solved === 1 ? '' : 's'} solved this session. Resetting clears your selected case, accusations and
          unsealed solutions on this device.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {confirm ? (
            <>
              <button
                onClick={() => {
                  resetSession();
                  setConfirm(false);
                }}
                className="rounded-sm border border-blood-600/60 bg-blood-600/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-blood-300"
              >
                Confirm reset
              </button>
              <button
                onClick={() => setConfirm(false)}
                className="rounded-sm border border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-500"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setConfirm(true)}
              className="flex items-center gap-2 rounded-sm border border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-500 transition-colors hover:border-blood-500/50 hover:text-blood-400"
            >
              <RotateCcw size={12} /> Reset progress
            </button>
          )}
        </div>
      </Panel>
    </div>
  );
}
