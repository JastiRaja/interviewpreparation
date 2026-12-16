import { useEffect, useState, type ComponentType } from "react";
import type { FullStackTrack } from "../data/fullstackTrackTypes";
import type { ModuleEntry } from "../config/moduleRegistry";
import FullStackTrackView from "./FullStackTrackView";
import ModuleCommandRecap from "./ModuleCommandRecap";
import TestingKeywordsReference from "./TestingKeywordsReference";

interface ModuleLoaderProps {
  entry: ModuleEntry;
}

export default function ModuleLoader({ entry }: ModuleLoaderProps) {
  const [legacyComponent, setLegacyComponent] = useState<ComponentType | null>(null);
  const [track, setTrack] = useState<FullStackTrack | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setLegacyComponent(null);
    setTrack(null);

    const done = () => {
      if (!cancelled) setLoading(false);
    };

    if (entry.kind === "track") {
      entry
        .loadTrack()
        .then((t) => {
          if (!cancelled) setTrack(t);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : "Failed to load track");
          }
        })
        .finally(done);
    } else {
      entry
        .loadComponent()
        .then((mod) => {
          if (!cancelled) setLegacyComponent(() => mod.default);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : "Failed to load module");
          }
        })
        .finally(done);
    }

    return () => {
      cancelled = true;
    };
  }, [entry]);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-12 text-sm text-zinc-500">
        Loading {entry.title}…
      </div>
    );
  }

  if (error) {
    return <p className="p-6 text-sm text-red-600">{error}</p>;
  }

  if (track) {
    return (
      <FullStackTrackView
        track={track}
        moduleId={entry.id}
        renderBeforeContent={() => (
          <>
            {entry.id === "testing" && <TestingKeywordsReference />}
            <ModuleCommandRecap moduleId={entry.id} />
          </>
        )}
      />
    );
  }

  if (legacyComponent) {
    const Legacy = legacyComponent;
    return <Legacy />;
  }

  return <p className="p-6 text-sm text-zinc-500">Nothing to display.</p>;
}