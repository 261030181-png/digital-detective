export type CaseStatus = 'active' | 'pending' | 'cold' | 'closed';
export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type Importance = 'critical' | 'high' | 'medium' | 'low';
export type SupportType = 'supports' | 'contradicts';
export type TimelineKind = 'incident' | 'breakthrough' | 'evidence' | 'interrogation' | 'status';
export type SpeakerType = 'suspect' | 'witness';

export interface CaseFile {
  id: string;
  title: string;
  codename: string;
  status: CaseStatus;
  priority: Priority;
  classification: string;
  incident: string;
  location: string;
  incidentDate: string;
  initialReport: string;
  leadInvestigator: string;
  progress: number;
  lastActivity: string;
  keyQuestion: string;
  hints: string[];
  opened: string;
  summary: string;
  backstory: string;
}

export interface Victim {
  name: string;
  background: string;
}

export interface Suspect {
  id: string;
  caseId: string;
  name: string;
  age: number;
  occupation: string;
  photo: string;
  background: string;
  relationship: string;
  motive: string;
  alibi: string;
  statement: string;
  secrets: string;
  connection: string;
  suspicionScore: number;
  threatLevel: Priority;
  lastSeen: string;
}

export interface EvidenceItem {
  id: string;
  caseId: string;
  name: string;
  description: string;
  discoveryLocation: string;
  discoveryDate: string;
  connectedPerson: string;
  importance: Importance;
  relatedSuspectId: string;
  supportType: SupportType;
  hiddenClue: string;
}

export interface TimelineEvent {
  id: string;
  caseId: string;
  date: string;
  time: string;
  title: string;
  description: string;
  kind: TimelineKind;
  peopleInvolved: string;
}

export interface Statement {
  id: string;
  caseId: string;
  speaker: string;
  speakerType: SpeakerType;
  statement: string;
  context: string;
  recordedDate: string;
}

export interface CaseSolution {
  culpritId: string;
  culpritName: string;
  explanation: string;
  keyClues: string[];
}

export interface RawCaseBundle {
  case: CaseFile;
  victim: Victim;
  suspects: Suspect[];
  evidence: EvidenceItem[];
  timeline: TimelineEvent[];
  statements: Statement[];
}

/** Lightweight record used by case lists and cards. */
export interface CaseSummary {
  id: string;
  title: string;
  codename: string;
  status: CaseStatus;
  priority: Priority;
  classification: string;
  progress: number;
  lastActivity: string;
  leadInvestigator: string;
  opened: string;
  summary: string;
  location: string;
  incidentDate: string;
  victimName: string;
  suspectCount: number;
  evidenceCount: number;
  timelineCount: number;
}

export interface CaseDetail extends CaseFile {
  victim: Victim;
  suspectCount: number;
  evidenceCount: number;
  timelineCount: number;
  statementCount: number;
}

export interface SubmitAnswerResult {
  caseId: string;
  correct: boolean;
  revealed: boolean;
  message: string;
  accusedName?: string;
  solution?: CaseSolution;
}
