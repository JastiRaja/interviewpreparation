import type { FullStackSection, FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";
import sectionsJson from "./java/sections.json";

export const javaTrack: FullStackTrack = {
  layoutTitle: "Java",
  layoutSubtitle: "Basics → OOP → Collections → Spring Boot and ecosystem",
  accent: "amber",
  defaultSectionId: "basics",
  sections: enrichSectionsInterview(sectionsJson as FullStackSection[], "java"),
};