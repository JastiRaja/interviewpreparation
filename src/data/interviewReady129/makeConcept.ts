import type { FullStackConcept } from "../fullstackTrackTypes";

export interface InterviewReadyEntry {
  num: number;
  title: string;
  /** Short opener for “What is it?” */
  summary: string;
  /** Full interview-ready explanation */
  answer: string;
  keyPoints?: string[];
  code?: { title: string; code: string };
  priority?: string;
}

export function entryToConcept(e: InterviewReadyEntry): FullStackConcept {
  return {
    id: String(e.num),
    number: e.num,
    title: e.title,
    priority: e.priority,
    theory: {
      what: e.summary,
      why: "Common at 2+ YOE Java full-stack screens. State the idea simply first, then add code or a real project detail only if you actually did it.",
      how: "Definition → example or code → trade-off or when you would use it differently.",
      keyPoints: e.keyPoints ?? [],
      interviewQuestions: [{ question: e.title, answer: e.answer }],
    },
    ...(e.code ? { codeExample: e.code } : {}),
  };
}

export function entriesToConcepts(entries: InterviewReadyEntry[]) {
  return entries.map(entryToConcept);
}