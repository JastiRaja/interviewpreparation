import type { FullStackSection, FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";
import sectionsJson from "./tailwind/sections.json";

export const tailwindTrack: FullStackTrack = {
  layoutTitle: "Tailwind CSS",
  layoutSubtitle: "Utility-first styling from fundamentals through advanced patterns",
  accent: "cyan",
  defaultSectionId: "fundamentals",
  sections: enrichSectionsInterview(sectionsJson as FullStackSection[], "tailwind"),
};