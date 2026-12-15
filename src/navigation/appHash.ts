/**
 * Update the hash route and notify listeners (LearningTrackLayout listens to hashchange).
 * history.pushState/replaceState alone do not fire hashchange in browsers.
 */
export function setAppHash(hash: string, method: "push" | "replace" = "push") {
  const normalized = hash.startsWith("#") ? hash : `#${hash}`;
  if (window.location.hash === normalized) {
    return;
  }
  if (method === "replace") {
    window.history.replaceState(null, "", normalized);
  } else {
    window.history.pushState(null, "", normalized);
  }
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}