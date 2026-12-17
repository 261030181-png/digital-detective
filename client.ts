'use client';

import useSWR from 'swr';
import type {
  CaseDetail,
  CaseSummary,
  EvidenceItem,
  Statement,
  SubmitAnswerResult,
  Suspect,
  TimelineEvent,
} from './types';

async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export function useCases() {
  return useSWR<CaseSummary[]>('/api/cases', fetcher);
}

export function useCaseDetail(caseId: string | null) {
  return useSWR<CaseDetail>(caseId ? `/api/cases/${caseId}` : null, fetcher);
}

/**
 * Keys are scoped per case, so switching case never reuses another case's data.
 * Items are re-filtered by caseId as a second guard against cross-case leakage.
 */
function useCaseCollection<T extends { caseId: string }>(caseId: string | null, resource: string) {
  const res = useSWR<T[]>(caseId ? `/api/cases/${caseId}/${resource}` : null, fetcher);
  return { ...res, data: res.data?.filter((item) => item.caseId === caseId) };
}

export const useSuspects = (caseId: string | null) => useCaseCollection<Suspect>(caseId, 'suspects');
export const useEvidence = (caseId: string | null) => useCaseCollection<EvidenceItem>(caseId, 'evidence');
export const useTimeline = (caseId: string | null) => useCaseCollection<TimelineEvent>(caseId, 'timeline');
export const useStatements = (caseId: string | null) => useCaseCollection<Statement>(caseId, 'statements');

export async function submitAnswer(
  caseId: string,
  body: { suspectId: string } | { reveal: true },
): Promise<SubmitAnswerResult> {
  const res = await fetch(`/api/cases/${caseId}/submit-answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error ?? 'Submission failed');
  return data;
}
