import { useMemo, useState } from "react";

interface InterviewDrillProps {
  questions: Array<{ question: string; answer: string }>;
}

export default function InterviewDrill({ questions }: InterviewDrillProps) {
  const [order, setOrder] = useState<number[]>(() =>
    questions.map((_, i) => i)
  );
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const orderedQuestions = useMemo(
    () => order.map((i) => questions[i]),
    [order, questions]
  );

  if (questions.length === 0) return null;

  const current = orderedQuestions[index];

  const goNext = () => {
    setShowAnswer(false);
    setIndex((i) => (i + 1) % orderedQuestions.length);
  };

  const shuffle = () => {
    const next = questions.map((_, i) => i);
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setIndex(0);
    setShowAnswer(false);
  };

  return (
    <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-rose-600">Practice mode</p>
        <span className="text-xs font-medium text-zinc-500">
          {index + 1} / {orderedQuestions.length}
        </span>
      </div>
      <p className="text-sm font-semibold text-zinc-900 sm:text-base">{current.question}</p>
      {showAnswer ? (
        <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
          <span className="font-semibold text-zinc-800">Answer: </span>
          {current.answer}
        </p>
      ) : (
        <button
          type="button"
          onClick={() => setShowAnswer(true)}
          className="mt-3 rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-rose-700"
        >
          Reveal answer
        </button>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={goNext}
          className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
        >
          Next question
        </button>
        {orderedQuestions.length > 1 && (
          <button
            type="button"
            onClick={shuffle}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-50"
          >
            Shuffle
          </button>
        )}
        {showAnswer && (
          <button
            type="button"
            onClick={() => setShowAnswer(false)}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-50"
          >
            Hide answer
          </button>
        )}
      </div>
    </div>
  );
}