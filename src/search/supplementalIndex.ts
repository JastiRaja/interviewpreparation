import { RESUME_CODING_TASKS } from "../data/resumeCodingTasks";
import { TESTING_KEYWORD_GROUPS } from "../data/testingKeywords";
import type { ConceptHit } from "./conceptIndex";
import { testingKeywordElementId } from "./keywordSlug";

export const EXPAND_LIVE_TASK_STORAGE_KEY = "expandLiveTask";

/** Extra searchable items not stored as track concepts (live tasks, glossary). */
export function buildSupplementalHits(): ConceptHit[] {
  const hits: ConceptHit[] = [];

  for (const task of RESUME_CODING_TASKS) {
    const title =
      task.prompt.length > 72 ? `${task.prompt.slice(0, 72)}…` : task.prompt;
    hits.push({
      moduleId: "java",
      moduleTitle: "Home · Live coding",
      moduleIcon: "⌨️",
      sectionId: "resume-live-tasks",
      conceptId: task.id,
      conceptTitle: `[${task.stack}] ${title}`,
      snippet: [task.stack, task.prompt, task.approach.join(" "), task.whatTheyCheck.join(" ")]
        .join(" ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 280),
      homeTarget: { sectionId: "resume-live-tasks", expandTaskId: task.id },
    });
  }

  for (const group of TESTING_KEYWORD_GROUPS) {
    for (const row of group.keywords) {
      hits.push({
        moduleId: "testing",
        moduleTitle: "Manual & test automation",
        moduleIcon: "🧪",
        sectionId: "testing-keywords",
        conceptId: "56",
        conceptTitle: `Keyword: ${row.term}`,
        snippet: [row.term, row.meaning, group.title]
          .join(" ")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 280),
        scrollTargetId: testingKeywordElementId(row.term),
      });
    }
  }

  return hits;
}