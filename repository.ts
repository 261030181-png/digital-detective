import 'server-only';
import { CASE_REGISTRY } from './registry';
import type { CaseDetail, CaseSummary, RawCaseBundle } from './types';

const CASE_ID_PATTERN = /^case-[1-9][0-9]?$/;

export function getBundle(caseId: string): RawCaseBundle | undefined {
  if (!CASE_ID_PATTERN.test(caseId)) return undefined;
  return CASE_REGISTRY[caseId];
}

export function listCases(): CaseSummary[] {
  return Object.values(CASE_REGISTRY).map((b) => ({
    id: b.case.id,
    title: b.case.title,
    codename: b.case.codename,
    status: b.case.status,
    priority: b.case.priority,
    classification: b.case.classification,
    progress: b.case.progress,
    lastActivity: b.case.lastActivity,
    leadInvestigator: b.case.leadInvestigator,
    opened: b.case.opened,
    summary: b.case.summary,
    location: b.case.location,
    incidentDate: b.case.incidentDate,
    victimName: b.victim.name,
    suspectCount: b.suspects.length,
    evidenceCount: b.evidence.length,
    timelineCount: b.timeline.length,
  }));
}

export function getCaseDetail(caseId: string): CaseDetail | undefined {
  const b = getBundle(caseId);
  if (!b) return undefined;
  return {
    ...b.case,
    victim: b.victim,
    suspectCount: b.suspects.length,
    evidenceCount: b.evidence.length,
    timelineCount: b.timeline.length,
    statementCount: b.statements.length,
  };
}

export function getSuspects(caseId: string) {
  return getBundle(caseId)?.suspects.filter((s) => s.caseId === caseId);
}

export function getEvidence(caseId: string) {
  return getBundle(caseId)?.evidence.filter((e) => e.caseId === caseId);
}

export function getTimeline(caseId: string) {
  const events = getBundle(caseId)?.timeline.filter((t) => t.caseId === caseId);
  return events?.slice().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
}

export function getStatements(caseId: string) {
  return getBundle(caseId)?.statements.filter((s) => s.caseId === caseId);
}
