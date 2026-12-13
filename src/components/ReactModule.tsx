import CommandRecapPanel from "./CommandRecapPanel";
import { reactCommandGroups } from "../data/techCommandRecaps";
import { reactTrack } from "../data/fullstackTracks/react";
import FullStackTrackView from "./FullStackTrackView";
import { renderReactDemo } from "./react/ReactDemos";

export default function ReactModule() {
  return (
    <FullStackTrackView
      track={reactTrack}
      moduleId="react"
      renderDemo={(demoId) => renderReactDemo(demoId)}
      renderBeforeContent={() => (
        <CommandRecapPanel
          id="react-command-recap"
          variant="indigo"
          title="React command recap"
          subtitle="CLI commands and patterns for Vite/React projects (create app, dev, build, common imports)."
          groups={reactCommandGroups}
        />
      )}
    />
  );
}