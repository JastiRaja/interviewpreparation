import type { FullStackSection, FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";
import sectionsJson from "./git/sections.json";
import interviewSectionsJson from "./git/interview-section.json";

const gitSections = [
  ...(sectionsJson as FullStackSection[]),
  ...(interviewSectionsJson as FullStackSection[]),
];

export const gitTrack: FullStackTrack = {
  layoutTitle: "Git & GitHub",
  layoutSubtitle: "Version control, branching, remotes, collaboration & interview scenarios",
  accent: "emerald",
  defaultSectionId: "basics",
  sections: enrichSectionsInterview(gitSections, "git"),
};