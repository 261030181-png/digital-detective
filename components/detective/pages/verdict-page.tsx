'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Gavel, XCircle } from 'lucide-react';
import { submitAnswer, useCaseDetail, useSuspects } from '@/lib/cases/client';
import type { SubmitAnswerResult } from '@/lib/cases/types';
import { useSelectedCase } from '../case-context';
import { Panel, SectionHeading } from '../ui';
import { ErrorBlock, LoadingBlock } from '../loading';
import type { PageId } from '../Sidebar';

export function VerdictPage({ caseId, onNavigate }: { caseId: string; onNavigate: (p: PageId) => void }) {
  const { data: detail } = useCaseDetail(caseId);
  const { data: suspects, error, isLoading } = useSuspects(caseId);
  const { progress, recordSubmission } = useSelectedCase();
  const [choice, setChoice] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [lastResult, setLastResult] = useState<SubmitAnswerResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const caseProgress = progress[caseId];
  const final = caseProgress?.result;

  const send = async (body: { suspectId: string } | { reveal: true }) => {
    setPending(true);
    setSubmitError(null);
    try {
      const res = await submitAnswer(caseId, body);
      recordSubmission(caseId, 'suspectId' in body ? body.suspectId : null, res);
      setLastResult(res);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : 'Submission failed');
    } finally {
      setPending(false);
    }
  };

  if (error) return <ErrorBlock message="Suspect list unavailable" />;
  if (isLoading || !suspects) return <LoadingBlock />;

  if (final?.solution) {
    return (
      <Panel className="p-6 sm:p-8">
        <div className="flex items-center gap-3">
          {final.correct ? (
            <CheckCircle2 size={28} className="text-emerald-400" />
          ) : (
            <AlertTriangle size={28} className="text-amber-400" />
          )}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">
              {final.correct ? 'Case closed' : 'File unsealed'}
            </p>
            <h2 className="font-display text-2xl uppercase tracking-[0.12em] text-mist-300">
              {final.solution.culpritName}
            </h2>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-mist-400">{final.message}</p>
        <div className="mt-6 rounded-sm border-l-2 border-blood-600 bg-ink-900/70 p-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-blood-500">How it happened</p>
          <p className="mt-2 text-sm leading-relaxed text-mist-300">{final.solution.explanation}</p>
        </div>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">Decisive clues</p>
        <ul className="mt-2 flex flex-col gap-2">
          {final.solution.keyClues.map((c, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-mist-400">
              <span className="text-blood-500">▸</span>
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
          Accusations filed: {caseProgress?.attempts ?? 0}
        </p>
        <button
          onClick={() => onNavigate('cases')}
          className="mt-6 rounded-sm border border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-400 transition-colors hover:border-blood-500/50 hover:text-mist-300"
        >
          Open another case
        </button>
      </Panel>
    );
  }

  const wrong = caseProgress?.wrongSuspectIds ?? [];

  return (
    <div>
      <SectionHeading eyebrow={detail?.keyQuestion ?? 'Final accusation'} title="Submit verdict" />
      <fieldset>
        <legend className="sr-only">Choose the culprit</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {suspects.map((s) => {
            const ruledOut = wrong.includes(s.id);
            const selected = choice === s.id;
            return (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all ${
                  ruledOut
                    ? 'cursor-not-allowed border-white/[0.04] opacity-40'
                    : selected
                      ? 'border-blood-600/70 bg-blood-600/10 shadow-glow-sm'
                      : 'border-white/[0.06] bg-ink-850/80 hover:border-white/[0.15]'
                }`}
              >
                <input
                  type="radio"
                  name="culprit"
                  value={s.id}
                  disabled={ruledOut}
                  checked={selected}
                  onChange={() => setChoice(s.id)}
                  className="sr-only"
                />
                <img src={s.photo || '/placeholder-user.jpg'} alt="" className="h-12 w-12 rounded-sm object-cover grayscale" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-mist-300">{s.name}</span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-[0.15em] text-mist-600">
                    {ruledOut ? 'Ruled out' : s.occupation}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {lastResult && !lastResult.correct && !lastResult.revealed && (
        <div role="alert" className="mt-5 flex items-start gap-3 rounded-lg border border-blood-700/50 bg-blood-800/10 p-4 animate-fade-up">
          <XCircle size={18} className="mt-0.5 shrink-0 text-blood-400" />
          <p className="text-sm leading-relaxed text-mist-300">{lastResult.message}</p>
        </div>
      )}
      {submitError && <p className="mt-4 text-sm text-blood-400">{submitError}</p>}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          disabled={!choice || pending}
          onClick={() => choice && send({ suspectId: choice })}
          className="flex items-center gap-2 rounded-sm border border-blood-600/60 bg-blood-600/20 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-blood-300 shadow-glow-sm transition-colors hover:bg-blood-600/30 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Gavel size={14} /> {pending ? 'Filing...' : 'File accusation'}
        </button>
        {wrong.length > 0 && (
          <button
            disabled={pending}
            onClick={() => send({ reveal: true })}
            className="rounded-sm border border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600 transition-colors hover:text-mist-400"
          >
            Give up and reveal
          </button>
        )}
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
          Attempts: {caseProgress?.attempts ?? 0}
        </span>
      </div>
    </div>
  );
}
