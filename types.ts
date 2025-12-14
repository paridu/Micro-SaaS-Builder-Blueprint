export type PhaseId = 'phase1' | 'phase2' | 'phase3' | 'phase4' | 'phase5';

export interface ChecklistItem {
  id: string;
  text: string;
  description?: string;
}

export interface PhaseData {
  id: PhaseId;
  title: string;
  subtitle: string;
  icon: any;
  checklist: ChecklistItem[];
  content: string;
}

export interface MoscowItem {
  id: string;
  text: string;
  category: 'must' | 'should' | 'could' | 'wont';
}

export enum PricingTier {
  Starter = 'Starter',
  Pro = 'Pro',
  Enterprise = 'Enterprise'
}