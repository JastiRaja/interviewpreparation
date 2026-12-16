import { useMemo, useState } from "react";
import { TESTING_KEYWORD_GROUPS } from "../data/testingKeywords";
import { testingKeywordElementId } from "../search/keywordSlug";

export default function TestingKeywordsReference() {
  const [filter, setFilter] = useState("");
  const normalized = filter.trim().toLowerCase();

  const groups = useMemo(() => {
    if (!normalized) return TESTING_KEYWORD_GROUPS;
    return TESTING_KEYWORD_GROUPS.map((g) => ({
      ...g,
      keywords: g.keywords.filter(
        (k) =>
          k.term.toLowerCase().includes(normalized) || k.meaning.toLowerCase().includes(normalized)
      ),
    })).filter((g) => g.keywords.length > 0);
  }, [normalized]);

  const totalCount = TESTING_KEYWORD_GROUPS.reduce((n, g) => n + g.keywords.length, 0);

  return (
    <section
      id="testing-keywords-ref"
      className="scroll-mt-4 mb-6 rounded-2xl border-2 border-teal-300/80 bg-gradient-to-br from-teal-50/90 to-white p-4 shadow-md sm:mb-8 sm:p-6"
    >
      <div className="mb-4 border-b border-teal-200/60 pb-3">
        <h3 className="text-lg font-bold text-zinc-900 sm:text-xl">Testing keywords glossary</h3>
        <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
          {totalCount} terms used in manual QA, automation, Java/Spring tests, CI, and interviews — filter to
          revise quickly.
        </p>
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter (e.g. regression, MockMvc, flaky)…"
          className="mt-3 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-400 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          aria-label="Filter testing keywords"
        />
      </div>

      <div className="space-y-5">
        {groups.map((g) => (
          <div key={g.title}>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-teal-800 sm:text-sm">
              {g.title}
            </h4>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {g.keywords.map((k) => (
                <li
                  key={`${g.title}-${k.term}`}
                  id={testingKeywordElementId(k.term)}
                  className="scroll-mt-24 rounded-xl border border-zinc-200/80 bg-white px-3 py-2.5 sm:px-4 sm:py-3"
                >
                  <p className="font-semibold text-zinc-900 text-sm">{k.term}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">{k.meaning}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {groups.length === 0 && (
          <p className="text-center text-sm text-zinc-500">No keywords match your filter.</p>
        )}
      </div>
    </section>
  );
}