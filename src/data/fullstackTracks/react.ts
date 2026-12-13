import type { FullStackSection, FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";
import sectionsJson from "./react/sections.json";

export const reactTrack: FullStackTrack = {
  layoutTitle: "React.js",
  layoutSubtitle: "Complete guide — fundamentals through practical patterns",
  accent: "cyan",
  defaultSectionId: "core",
  sections: enrichSectionsInterview(sectionsJson as FullStackSection[], "react"),
};