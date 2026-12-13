import type { FullStackSection, FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";
import sectionsJson from "./typescript/sections.json";

export const typescriptTrack: FullStackTrack = {
  layoutTitle: "TypeScript",
  layoutSubtitle: "Types, generics, utility types, and compiler configuration",
  accent: "blue",
  defaultSectionId: "fundamentals",
  sections: enrichSectionsInterview(sectionsJson as FullStackSection[], "typescript"),
};