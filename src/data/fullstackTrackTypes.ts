import type { LearningAccent } from "../components/shared/LearningConceptCard";
import type { LearningConceptTheory } from "../components/shared/LearningConceptCard";

export interface FullStackCodeExample {
  title: string;
  description?: string;
  code: string;
}

export interface FullStackConcept {
  id: string;
  number: number;
  title: string;
  description?: string;
  priority?: string;
  theory: LearningConceptTheory;
  codeExample?: { title: string; code: string };
  codeExamples?: FullStackCodeExample[];
  /** Key resolved by track-specific demo registry (e.g. counter, practical-61). */
  demo?: string;
}

export interface FullStackSection {
  id: string;
  title: string;
  icon: string;
  heroTitle: string;
  heroSubtitle: string;
  heroGradient: string;
  concepts: FullStackConcept[];
}

export interface FullStackTrack {
  layoutTitle: string;
  layoutSubtitle: string;
  accent: LearningAccent;
  defaultSectionId: string;
  sections: FullStackSection[];
}
