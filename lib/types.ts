export interface TimelineEvent {
  date: string;
  event: string;
  classified: boolean;
}

export interface EvidenceSection {
  title: string;
  content: string;
  type: 'testimony' | 'document' | 'intercepted' | 'analysis' | 'fieldreport';
  redactedWords: string[];
}

export interface Dossier {
  caseNumber: string;
  classification: string;
  title: string;
  subtitle: string;
  executiveSummary: string;
  threatLevel: number; // 1-10
  sections: EvidenceSection[];
  timeline: TimelineEvent[];
  sources: string[];
  connections: string[];
  finalWarning: string;
}

export interface Investigation {
  id: string;
  query: string;
  dossier: Dossier;
  timestamp: string;
}
