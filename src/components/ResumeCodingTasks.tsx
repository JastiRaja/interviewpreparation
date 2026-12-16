import { useEffect, useMemo, useState } from "react";
import { EXPAND_LIVE_TASK_STORAGE_KEY } from "../search/supplementalIndex";
import CodeExample from "./CodeExample";
import {
  RESUME_CODING_TASKS,
  RESUME_TASK_STACKS,
  type ResumeTaskStack,
} from "../data/resumeCodingTasks";

export default function ResumeCodingTasks() {
  const [stack, setStack] = useState<ResumeTaskStack | "All">("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});

  const tasks = useMemo(
    () => (stack === "All" ? RESUME_CODING_TASKS : RESUME_CODING_TASKS.filter((t) => t.stack === stack)),
    [stack]
  );

  const toggle = (id: string) => {
    setOpenId((cur) => (cur === id ? null : id));
    setShowSolution((s) => ({ ...s, [id]: false }));
  };

  useEffect(() => {
    const pending = sessionStorage.getItem(EXPAND_LIVE_TASK_STORAGE_KEY);
    if (!pending) return;
    sessionStorage.removeItem(EXPAND_LIVE_TASK_STORAGE_KEY);
    const exists = RESUME_CODING_TASKS.some((t) => t.id === pending);
    if (!exists) return;
    setStack("All");
    setOpenId(pending);
    requestAnimationFrame(() => {
      document.getElementById(`live-task-${pending}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <section
      id="resume-live-tasks"
      className="scroll-mt-4 rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 to-teal-50/40 p-6 shadow-lg shadow-emerald-900/5 sm:p-8"
    >
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Live coding</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          Simple resume-based tasks
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Interviewers often assign 8–15 minute exercises aligned with your resume—basic Java, Spring/JWT, React or
          Next.js, SQL, Node, Git, or Docker. Expand a task, explain your approach aloud, then reveal the solution (
          {RESUME_CODING_TASKS.length} tasks).
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <FilterChip active={stack === "All"} onClick={() => setStack("All")} label="All" />
        {RESUME_TASK_STACKS.map((s) => (
          <FilterChip key={s} active={stack === s} onClick={() => setStack(s)} label={s} />
        ))}
      </div>

      <ul className="mt-6 space-y-3">
        {tasks.map((task) => {
          const open = openId === task.id;
          return (
            <li
              key={task.id}
              id={`live-task-${task.id}`}
              className="rounded-2xl border border-zinc-200/80 bg-white/95 shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggle(task.id)}
                className="flex w-full flex-col gap-1 px-4 py-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <span className="w-20 shrink-0 text-xs font-bold uppercase text-emerald-700">{task.stack}</span>
                <span className="text-sm font-medium text-zinc-800 sm:flex-1 sm:px-4">{task.prompt}</span>
                <span className="flex shrink-0 gap-2 text-xs text-zinc-500">
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5">{task.minutes} min</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800">{task.difficulty}</span>
                </span>
              </button>

              {open && (
                <TaskDetail
                  taskId={task.id}
                  whatTheyCheck={task.whatTheyCheck}
                  approach={task.approach}
                  showSolution={!!showSolution[task.id]}
                  onToggleSolution={() =>
                    setShowSolution((s) => ({ ...s, [task.id]: !s[task.id] }))
                  }
                  solutionTitle={task.solution.title}
                  solutionCode={task.solution.code}
                />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function TaskDetail({
  taskId,
  whatTheyCheck,
  approach,
  showSolution,
  onToggleSolution,
  solutionTitle,
  solutionCode,
}: {
  taskId: string;
  whatTheyCheck: string[];
  approach: string[];
  showSolution: boolean;
  onToggleSolution: () => void;
  solutionTitle: string;
  solutionCode: string;
}) {
  return (
    <div className="border-t border-zinc-100 px-4 pb-5 pt-3 sm:px-5">
      <p className="text-xs font-bold uppercase tracking-wide text-zinc-500">What they check</p>
      <ul className="mt-2 list-inside list-disc text-sm text-zinc-700">
        {whatTheyCheck.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-zinc-500">Approach (say this first)</p>
      <ol className="mt-2 list-inside list-decimal text-sm text-zinc-700">
        {approach.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onToggleSolution}
        className="mt-4 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        {showSolution ? "Hide solution" : "Show solution"}
      </button>
      {showSolution && (
        <div className="mt-4" key={taskId}>
          <CodeExample title={solutionTitle} code={solutionCode} />
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm font-medium transition ${
        active ? "bg-emerald-600 text-white" : "bg-white text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-50"
      }`}
    >
      {label}
    </button>
  );
}
