import type { TopicModuleId } from "../config/moduleRegistry";
import { getModuleCommandRecap } from "../data/commandRecapConfig";
import CommandRecapPanel from "./CommandRecapPanel";

export default function ModuleCommandRecap({ moduleId }: { moduleId: TopicModuleId }) {
  const config = getModuleCommandRecap(moduleId);
  if (!config) return null;

  return (
    <CommandRecapPanel
      id={config.id}
      variant={config.variant}
      title={config.title}
      subtitle={config.subtitle}
      groups={config.groups}
    />
  );
}