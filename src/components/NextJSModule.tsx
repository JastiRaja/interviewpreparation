import CommandRecapPanel from "./CommandRecapPanel";
import { nextCommandGroups } from "../data/techCommandRecaps";
import { nextjsTrack } from "../data/fullstackTracks/nextjs";
import FullStackTrackView from "./FullStackTrackView";

export default function NextJSModule() {
  return (
    <FullStackTrackView
      track={nextjsTrack}
      moduleId="nextjs"
      renderBeforeContent={() => (
        <CommandRecapPanel
          id="nextjs-command-recap"
          variant="violet"
          title="Next.js command recap"
          subtitle="create-next-app, dev/build/start, and common CLI workflows."
          groups={nextCommandGroups}
        />
      )}
    />
  );
}