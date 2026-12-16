/** Stable id for testing keyword glossary anchors and search. */
export function testingKeywordSlug(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function testingKeywordElementId(term: string): string {
  return `testing-keyword-${testingKeywordSlug(term)}`;
}