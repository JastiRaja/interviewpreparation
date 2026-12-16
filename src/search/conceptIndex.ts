import { MODULE_REGISTRY, type TopicModuleId, type TrackModuleEntry } from "../config/moduleRegistry";
import type { FullStackTrack } from "../data/fullstackTrackTypes";
export interface ConceptHit {
  moduleId: TopicModuleId;
  moduleTitle: string;
  moduleIcon: string;
  sectionId: string;
  conceptId: string;
  conceptTitle: string;
  snippet: string;
  /** Jump to Home section (e.g. live coding task) instead of a topic module. */
  homeTarget?: { sectionId: string; expandTaskId?: string };
  /** Override scroll target when element id is not concept-{conceptId}. */
  scrollTargetId?: string;
}

let cachedIndex: ConceptHit[] | null = null;
let indexPromise: Promise<ConceptHit[]> | null = null;

function buildIndexFromTrack(
  moduleId: TopicModuleId,
  moduleTitle: string,
  moduleIcon: string,
  track: FullStackTrack
): ConceptHit[] {
  const hits: ConceptHit[] = [];
  for (const section of track.sections) {
    for (const concept of section.concepts) {
      const qaText = concept.theory.interviewQuestions?.map((q) => q.question).join(" ") ?? "";
      const snippet = [concept.title, concept.theory.what, ...concept.theory.keyPoints, qaText]
        .join(" ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 280);
      hits.push({
        moduleId,
        moduleTitle,
        moduleIcon,
        sectionId: section.id,
        conceptId: concept.id,
        conceptTitle: concept.title,
        snippet,
      });
    }
  }
  return hits;
}

export function ensureConceptIndex(): Promise<ConceptHit[]> {
  if (cachedIndex) {
    return Promise.resolve(cachedIndex);
  }
  if (indexPromise) {
    return indexPromise;
  }

  indexPromise = (async () => {
    try {
    const trackEntries = MODULE_REGISTRY.filter((e): e is TrackModuleEntry => e.kind === "track");
    const allHits: ConceptHit[] = [];

    const legacyLoads: Array<{
      id: TopicModuleId;
      load: () => Promise<FullStackTrack>;
    }> = [
      { id: "react", load: () => import("../data/fullstackTracks/react").then((m) => m.reactTrack) },
      {
        id: "typescript",
        load: () => import("../data/fullstackTracks/typescript").then((m) => m.typescriptTrack),
      },
      { id: "nodejs", load: () => import("../data/fullstackTracks/nodejs").then((m) => m.nodejsTrack) },
      { id: "git", load: () => import("../data/fullstackTracks/git").then((m) => m.gitTrack) },
      { id: "nextjs", load: () => import("../data/fullstackTracks/nextjs").then((m) => m.nextjsTrack) },
      {
        id: "tailwind",
        load: () => import("../data/fullstackTracks/tailwind").then((m) => m.tailwindTrack),
      },
      { id: "java", load: () => import("../data/fullstackTracks/java").then((m) => m.javaTrack) },
    ];

    await Promise.all(
      legacyLoads.map(async ({ id, load }) => {
        const meta = MODULE_REGISTRY.find((m) => m.id === id);
        if (!meta) return;
        const track = await load();
        allHits.push(...buildIndexFromTrack(id, meta.title, meta.icon, track));
      })
    );

    await Promise.all(
      trackEntries.map(async (entry) => {
        const track = await entry.loadTrack();
        allHits.push(...buildIndexFromTrack(entry.id, entry.title, entry.icon, track));
      })
    );
    const { buildSupplementalHits } = await import("./supplementalIndex");
    cachedIndex = [...allHits, ...buildSupplementalHits()];
    return cachedIndex;
    } catch (err) {
      indexPromise = null;
      throw err;
    }
  })();

  return indexPromise;
}

function matchesQuery(query: string, text: string): boolean {
  const n = query.trim().toLowerCase();
  if (!n) return false;
  return text.toLowerCase().includes(n);
}

export async function searchConcepts(query: string, limit = 12): Promise<ConceptHit[]> {
  const q = query.trim();
  if (!q) return [];
  const index = await ensureConceptIndex();
  return index
    .filter(
      (h) =>
        matchesQuery(q, h.conceptTitle) ||
        matchesQuery(q, h.snippet) ||
        matchesQuery(q, h.moduleTitle)
    )
    .slice(0, limit);
}