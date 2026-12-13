import GitCommandReference from "./GitCommandReference";
import { gitTrack } from "../data/fullstackTracks/git";
import FullStackTrackView from "./FullStackTrackView";

export default function GitModule() {
  return (
    <FullStackTrackView
      track={gitTrack}
      moduleId="git"
      renderBeforeContent={() => <GitCommandReference />}
    />
  );
}