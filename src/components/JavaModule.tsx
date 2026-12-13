import { javaTrack } from "../data/fullstackTracks/java";
import FullStackTrackView from "./FullStackTrackView";
import ModuleCommandRecap from "./ModuleCommandRecap";

export default function JavaModule() {
  return (
    <FullStackTrackView
      track={javaTrack}
      moduleId="java"
      renderBeforeContent={() => <ModuleCommandRecap moduleId="java" />}
    />
  );
}