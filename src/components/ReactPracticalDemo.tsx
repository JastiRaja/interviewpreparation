import { ReactPracticalDemoByConceptId } from "./PracticalConcepts";

export default function ReactPracticalDemo({ conceptId }: { conceptId: string }) {
  const demo = ReactPracticalDemoByConceptId(conceptId);
  if (!demo) return null;
  return <div className="rounded-lg border border-zinc-200/80 bg-zinc-50 p-4">{demo}</div>;
}