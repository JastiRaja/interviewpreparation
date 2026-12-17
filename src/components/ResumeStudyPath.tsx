import type { ModuleId } from "../config/moduleRegistry";
import { RESUME_STUDY_MAP } from "../data/resumeStudyMap";

const coverageLabel = {
  strong: "Covered in app",
  partial: "Partial — see note",
  "see-also": "Related",
} as const;

export default function ResumeStudyPath({
  onNavigate,
  onJumpToHomeSection,
}: {
  onNavigate?: (moduleId: ModuleId, query?: string) => void;
  onJumpToHomeSection?: (sectionId: string) => void;
}) {
  return (
    <section className="rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50/90 to-orange-50/50 p-6 shadow-lg shadow-amber-900/5 sm:p-8">
      <StudyMapHeader />
      <div className="mt-6 space-y-4">
        {RESUME_STUDY_MAP.map((row) => (
          <div
            key={row.resumeLine}
            className="rounded-2xl border border-zinc-200/80 bg-white/90 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-zinc-900 sm:text-lg">{row.resumeLine}</h3>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  row.coverage === "strong"
                    ? "bg-emerald-100 text-emerald-800"
                    : row.coverage === "partial"
                      ? "bg-amber-100 text-amber-900"
                      : "bg-zinc-100 text-zinc-700"
                }`}
              >
                {coverageLabel[row.coverage]}
              </span>
            </div>
            {row.note ? <p className="mt-2 text-sm leading-relaxed text-zinc-600">{row.note}</p> : null}
            <div className="mt-3 flex flex-wrap gap-2">
              {row.links.map((link) =>
                link.externalUrl ? (
                  <a
                    key={`${row.resumeLine}-${link.label}-${link.externalUrl}`}
                    href={link.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-fuchsia-200 bg-fuchsia-50 px-3 py-1.5 text-sm font-medium text-fuchsia-900 transition hover:bg-fuchsia-100"
                  >
                    {link.label} ↗
                  </a>
                ) : (
                  <button
                    key={`${row.resumeLine}-${link.moduleId ?? link.homeSectionId}-${link.label}`}
                    type="button"
                    onClick={() => {
                      if (link.homeSectionId) onJumpToHomeSection?.(link.homeSectionId);
                      else if (link.moduleId) onNavigate?.(link.moduleId, link.hint);
                    }}
                    className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-900 transition hover:bg-indigo-100"
                  >
                    {link.label}
                  </button>
                )
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-zinc-500">
        Tip: open <strong className="font-semibold text-zinc-700">Java Full Stack (2+ YOE)</strong> for end-to-end scenarios
        that mirror this stack in interviews.
      </p>
    </section>
  );
}

function StudyMapHeader() {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-wider text-amber-700">Your resume stack</p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        Study map for interview prep
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
        Each bullet from your resume links to the matching topics in this app—languages, Spring, React/Next, databases,
        DevOps, and security.
      </p>
    </div>
  );
}