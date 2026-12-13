import CommandRecapPanel from "./CommandRecapPanel";
import { nodeCommandGroups } from "../data/techCommandRecaps";
import { nodejsTrack } from "../data/fullstackTracks/nodejs";
import FullStackTrackView from "./FullStackTrackView";

export default function NodeJSModule() {
  return (
    <FullStackTrackView
      track={nodejsTrack}
      moduleId="nodejs"
      renderBeforeContent={() => (
        <CommandRecapPanel
          id="node-command-recap"
          variant="green"
          title="Node.js command recap"
          subtitle="npm/npx, running scripts, and common Node CLI patterns."
          groups={nodeCommandGroups}
        />
      )}
    />
  );
}