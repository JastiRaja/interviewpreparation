import type { FullStackSection, FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";
import sectionsJson from "./nextjs/sections.json";

export const nextjsTrack: FullStackTrack = {
  layoutTitle: "Next.js",
  layoutSubtitle: "App Router, data fetching, deployment, and advanced features",
  accent: "violet",
  defaultSectionId: "fundamentals",
  sections: enrichSectionsInterview(sectionsJson as FullStackSection[], "nextjs"),
};