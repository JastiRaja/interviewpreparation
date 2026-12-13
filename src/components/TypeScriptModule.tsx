import CommandRecapPanel from "./CommandRecapPanel";
import { typescriptCommandGroups } from "../data/techCommandRecaps";
import { typescriptTrack } from "../data/fullstackTracks/typescript";
import FullStackTrackView from "./FullStackTrackView";

export default function TypeScriptModule() {
  return (
    <FullStackTrackView
      track={typescriptTrack}
      moduleId="typescript"
      renderBeforeContent={() => (
        <CommandRecapPanel
          id="typescript-command-recap"
          variant="blue"
          title="TypeScript command recap"
          subtitle="tsc, tsconfig, and common compiler flags for day-to-day development."
          groups={typescriptCommandGroups}
        />
      )}
    />
  );
}