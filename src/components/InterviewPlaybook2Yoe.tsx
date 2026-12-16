import type { ModuleId } from "../config/moduleRegistry";
import { INTERVIEW_PLAYBOOK_2YOE } from "../data/interviewPlaybook2Yoe";
import { EXPAND_LIVE_TASK_STORAGE_KEY } from "../search/supplementalIndex";

export default function InterviewPlaybook2Yoe({
  onNavigate,
  onJumpToHomeSection,
}: {
  onNavigate?: (moduleId: ModuleId, query?: string) => void;
  onJumpToHomeSection?: (sectionId: string) => void;
}) {
  const totalMin = INTERVIEW_PLAYBOOK_2YOE.reduce((s, step) => s + parseInt(step.minutes, 10), 0);

  return (
    <section className="rounded-3xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/90 to-violet-50/40 p-6 shadow-lg shadow-indigo-900/5 sm:p-8">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Mock interview</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          2 YOE full-stack playbook
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
          ~{totalMin} minutes: walk phases in order, open each topic, and use <strong className="text-zinc-800">Practice mode</strong> on
          the linked concepts. Matches a typical Java + Spring + React screen.
        </p>
      </div>

      <ol className="mt-6 space-y-3">
        {INTERVIEW_PLAYBOOK_2YOE.map((step, i) => (
          <li
            key={`${step.phase}-${step.label}-${i}`}
            className="flex flex-col gap-2 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{step.phase}</p>
              <p className="mt-0.5 font-semibold text-zinc-900">{step.label}</p>
              <p className="mt-1 text-sm text-zinc-600">{step.focus}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">
                {step.minutes} min
              </span>
              <button
                type="button"
                onClick={() => {
                  if (step.homeSectionId) {
                    if (step.liveTaskId) {
                      sessionStorage.setItem(EXPAND_LIVE_TASK_STORAGE_KEY, step.liveTaskId);
                    }
                    onJumpToHomeSection?.(step.homeSectionId);
                    return;
                  }
                  if (step.moduleId) {
                    onNavigate?.(step.moduleId, step.hint);
                  }
                }}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Open
              </button>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}