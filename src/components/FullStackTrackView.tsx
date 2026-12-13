import { useMemo, type ReactNode } from "react";
import CodeExample from "./CodeExample";
import LearningConceptCard from "./shared/LearningConceptCard";
import LearningTrackLayout, { type LearningTrackSection } from "./shared/LearningTrackLayout";
import type { FullStackTrack } from "../data/fullstackTrackTypes";
import type { TopicModuleId } from "../config/moduleRegistry";

function toNavSections(track: FullStackTrack): LearningTrackSection[] {
  return track.sections.map((s) => ({
    id: s.id,
    title: s.title,
    icon: s.icon,
    count: `${s.concepts[0].number}-${s.concepts[s.concepts.length - 1].number}`,
    concepts: s.concepts.map((c) => ({ id: c.id, title: c.title, number: c.number })),
  }));
}

export default function FullStackTrackView({
  track,
  moduleId,
  renderDemo,
  renderBeforeContent,
}: {
  track: FullStackTrack;
  moduleId?: TopicModuleId;
  renderDemo?: (demoId: string, conceptId: string) => ReactNode;
  renderBeforeContent?: () => ReactNode;
}) {
  const navSections = useMemo(() => toNavSections(track), [track]);

  return (
    <LearningTrackLayout
      moduleId={moduleId}
      trackTitle={track.layoutTitle}
      trackSubtitle={track.layoutSubtitle}
      sections={navSections}
      defaultSectionId={track.defaultSectionId}
      renderContent={(activeSectionId) => {
        const sec = track.sections.find((s) => s.id === activeSectionId) ?? track.sections[0];
        return (
          <div className="w-full max-w-full space-y-4 overflow-x-hidden sm:space-y-5 lg:space-y-6 xl:space-y-8">
            {renderBeforeContent?.()}
            <div
              className={`rounded-xl p-4 sm:p-5 md:p-6 text-white w-full max-w-full overflow-hidden bg-gradient-to-r ${sec.heroGradient}`}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 break-words">{sec.heroTitle}</h3>
              <p className="text-sm sm:text-base opacity-90 break-words">{sec.heroSubtitle}</p>
            </div>
            {sec.concepts.map((c) => {
              const examples =
                c.codeExamples ??
                (c.codeExample ? [{ title: c.codeExample.title, code: c.codeExample.code }] : []);
              return (
                <LearningConceptCard
                  key={c.id}
                  id={c.id}
                  number={c.number}
                  title={c.title}
                  description={c.description}
                  priority={c.priority}
                  accent={track.accent}
                  theory={c.theory}
                >
                  {c.demo && renderDemo ? renderDemo(c.demo, c.id) : null}
                  {examples.map((ex) => (
                    <CodeExample
                      key={`${c.id}-${ex.title}`}
                      title={ex.title}
                      description={ex.description}
                      code={ex.code}
                    />
                  ))}
                </LearningConceptCard>
              );
            })}
          </div>
        );
      }}
    />
  );
}
