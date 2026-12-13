import type { FullStackSection, FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";
import sectionsJson from "./nodejs/sections.json";

export const nodejsTrack: FullStackTrack = {
  layoutTitle: "Node.js",
  layoutSubtitle: "Runtime, async I/O, Express, databases, security, and deployment",
  accent: "emerald",
  defaultSectionId: "core",
  sections: enrichSectionsInterview(sectionsJson as FullStackSection[], "nodejs"),
};