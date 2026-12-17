'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { SubmitAnswerResult } from '@/lib/cases/types';

const STORAGE_KEY = 'digital-detective:session';

export interface CaseProgress {
  attempts: number;
  wrongSuspectIds: string[];
  result?: SubmitAnswerResult;
}

interface CaseContextValue {
  selectedCaseId: string | null;
  selectCase: (id: string | null) => void;
  progress: Record<string, CaseProgress>;
  recordSubmission: (caseId: string, suspectId: string | null, result: SubmitAnswerResult) => void;
  resetSession: () => void;
}

const CaseContext = createContext<CaseContextValue | null>(null);

export function CaseProvider({ children }: { children: ReactNode }) {
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [progress, setProgress] = useState<Record<string, CaseProgress>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { selectedCaseId?: string | null; progress?: Record<string, CaseProgress> };
        if (typeof saved.selectedCaseId === 'string') setSelectedCaseId(saved.selectedCaseId);
        if (saved.progress && typeof saved.progress === 'object') setProgress(saved.progress);
      }
    } catch {
      // Corrupt session data is ignored; the player simply starts fresh.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ selectedCaseId, progress }));
  }, [hydrated, selectedCaseId, progress]);

  const recordSubmission = useCallback(
    (caseId: string, suspectId: string | null, result: SubmitAnswerResult) => {
      setProgress((prev) => {
        const current = prev[caseId] ?? { attempts: 0, wrongSuspectIds: [] };
        return {
          ...prev,
          [caseId]: {
            attempts: current.attempts + (suspectId ? 1 : 0),
            wrongSuspectIds:
              suspectId && !result.correct && !current.wrongSuspectIds.includes(suspectId)
                ? [...current.wrongSuspectIds, suspectId]
                : current.wrongSuspectIds,
            result: result.revealed ? result : current.result,
          },
        };
      });
    },
    [],
  );

  const resetSession = useCallback(() => {
    setSelectedCaseId(null);
    setProgress({});
  }, []);

  const value = useMemo(
    () => ({ selectedCaseId, selectCase: setSelectedCaseId, progress, recordSubmission, resetSession }),
    [selectedCaseId, progress, recordSubmission, resetSession],
  );

  return <CaseContext.Provider value={value}>{children}</CaseContext.Provider>;
}

export function useSelectedCase() {
  const ctx = useContext(CaseContext);
  if (!ctx) throw new Error('useSelectedCase must be used inside CaseProvider');
  return ctx;
}
