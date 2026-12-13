import CommandRecapPanel from "./CommandRecapPanel";
import { tailwindCommandGroups } from "../data/techCommandRecaps";
import { tailwindTrack } from "../data/fullstackTracks/tailwind";
import FullStackTrackView from "./FullStackTrackView";

export default function TailwindModule() {
  return (
    <FullStackTrackView
      track={tailwindTrack}
      moduleId="tailwind"
      renderBeforeContent={() => (
        <CommandRecapPanel
          id="tailwind-command-recap"
          variant="cyan"
          title="Tailwind CSS command recap"
          subtitle="Install, CLI, and build steps that usually pair with Vite or PostCSS."
          groups={tailwindCommandGroups}
        />
      )}
    />
  );
}