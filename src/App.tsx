import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QuickCommandReference from "./components/QuickCommandReference";
import ResumeStudyPath from "./components/ResumeStudyPath";
import InterviewPlaybook2Yoe from "./components/InterviewPlaybook2Yoe";
import ResumeCodingTasks from "./components/ResumeCodingTasks";
import CompanionApps from "./components/CompanionApps";
import GlobalSearch from "./components/GlobalSearch";
import ModuleLoader from "./components/ModuleLoader";
import {
  MODULE_REGISTRY,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  isTopicModuleId,
  getModuleEntry,
  type ModuleId,
  type TopicModuleId,
} from "./config/moduleRegistry";
import type { ConceptHit } from "./search/conceptIndex";
import { EXPAND_LIVE_TASK_STORAGE_KEY } from "./search/supplementalIndex";
import { setAppHash } from "./navigation/appHash";

const HOME_NAV = {
  id: "home" as const,
  title: "Home",
  short: "Home",
  icon: "🏠",
  description: "Welcome to the learning platform",
};

const navItems = [HOME_NAV, ...MODULE_REGISTRY];

const learnItems = MODULE_REGISTRY;

function getModulePathFromHash(): string | null {
  const raw = window.location.hash.slice(1);
  if (!raw.startsWith("/")) {
    return null;
  }
  const afterSlash = raw.slice(1);
  const pathOnly = afterSlash.split("?")[0];
  const segment = pathOnly.split("/").filter(Boolean)[0];
  return segment ?? null;
}

function getModuleFromURL(): ModuleId {
  const segment = getModulePathFromHash();
  if (!segment || segment === "home") {
    return "home";
  }
  if (isTopicModuleId(segment)) {
    return segment;
  }
  return "home";
}

export default function LearningApp() {
  const [activeModule, setActiveModule] = useState<ModuleId>(() => getModuleFromURL());

  useEffect(() => {
    if (!window.location.hash || window.location.hash === "#") {
      window.history.replaceState(null, "", "#/");
    }
  }, []);

  useEffect(() => {
    const newHash = activeModule === "home" ? "#/" : `#/${activeModule}`;
    const currentBase = window.location.hash.split("?")[0];
    if (currentBase !== newHash && !window.location.hash.includes("?")) {
      window.history.replaceState(null, "", newHash);
    }
  }, [activeModule]);

  useEffect(() => {
    const syncFromLocation = () => {
      setActiveModule(getModuleFromURL());
    };

    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, []);

  const handleModuleChange = (moduleId: ModuleId, query?: string) => {
    setActiveModule(moduleId);
    const newHash = moduleId === "home" ? "#/" : `#/${moduleId}`;
    const hashWithQuery = query ? `${newHash}?${query}` : newHash;
    setAppHash(hashWithQuery);
  };

  const jumpToCommandBlock = (blockId: string) => {
    handleModuleChange("home");
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(`command-ref-${blockId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  };

  const jumpToHomeSection = (sectionId: string) => {
    handleModuleChange("home");
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  };

  const jumpToConcept = (hit: ConceptHit) => {
    if (hit.homeTarget) {
      handleModuleChange("home");
      if (hit.homeTarget.expandTaskId) {
        sessionStorage.setItem(EXPAND_LIVE_TASK_STORAGE_KEY, hit.homeTarget.expandTaskId);
      }
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document
            .getElementById(hit.homeTarget!.sectionId)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
          if (hit.homeTarget?.expandTaskId) {
            const el = document.getElementById(`live-task-${hit.homeTarget.expandTaskId}`);
            el?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
      return;
    }
    const params = new URLSearchParams({
      section: hit.sectionId,
      concept: hit.conceptId,
    });
    handleModuleChange(hit.moduleId, params.toString());
    const scrollId = hit.scrollTargetId ?? `concept-${hit.conceptId}`;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(scrollId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  };

  const isTopicModule = activeModule !== "home";

  const activeEntry = useMemo(() => {
    if (activeModule === "home") return null;
    return getModuleEntry(activeModule);
  }, [activeModule]);

  const renderContent = (onNavigate?: (moduleId: ModuleId, query?: string) => void) => {
    if (activeModule === "home") {
      return <HomePage onNavigate={onNavigate} onJumpToHomeSection={jumpToHomeSection} />;
    }
    if (activeEntry) {
      return <ModuleLoader entry={activeEntry} />;
    }
    return <HomePage onNavigate={onNavigate} onJumpToHomeSection={jumpToHomeSection} />;
  };

  return (
    <div className="flex min-h-0 w-full max-w-full flex-1 flex-col overflow-hidden bg-zinc-100 text-zinc-900 antialiased">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_90%_60%_at_50%_-15%,rgba(99,102,241,0.12),transparent)]"
        aria-hidden
      />

      <header className="z-30 shrink-0 border-b border-zinc-200/80 bg-white/75 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
        <div
          className={`mx-auto flex flex-col px-3 sm:px-4 ${
            isTopicModule
              ? "max-w-[1920px] gap-2 py-2.5 lg:px-5 lg:py-2.5"
              : "max-w-7xl gap-3 py-3 lg:px-8 lg:py-4"
          }`}
        >
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => handleModuleChange("home")}
              className="min-w-0 flex-1 text-left transition-opacity hover:opacity-80"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-600 sm:text-xs">
                Interview prep
              </p>
              <h1
                className={`font-bold tracking-tight text-zinc-900 ${
                  isTopicModule ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                }`}
              >
                Learn by topic
              </h1>
            </button>
            <GlobalSearch
              topics={learnItems}
              onSelectTopic={(id) => handleModuleChange(id as TopicModuleId)}
              onSelectConcept={jumpToConcept}
              onJumpToCommandBlock={jumpToCommandBlock}
              onJumpToHomeSection={jumpToHomeSection}
              compact={isTopicModule}
            />
          </div>

          <nav
            className={`scrollbar-hide hidden items-center overflow-x-auto lg:flex ${
              isTopicModule ? "gap-1 pb-0" : "gap-1.5 pb-0.5"
            }`}
            aria-label="Topics"
          >
            {navItems.map((item) => {
              const active = activeModule === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleModuleChange(item.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex shrink-0 items-center rounded-full font-medium transition-colors ${
                    isTopicModule
                      ? "gap-1 px-2.5 py-1.5 text-xs lg:gap-1.5 lg:px-3 lg:py-1.5 lg:text-[13px]"
                      : "gap-2 px-3.5 py-2 text-sm"
                  } ${
                    active
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200/90 hover:text-zinc-900"
                  }`}
                  aria-current={active ? "page" : undefined}
                  aria-label={item.title}
                >
                  <span className={`leading-none ${isTopicModule ? "text-sm lg:text-base" : "text-base"}`}>
                    {item.icon}
                  </span>
                  <span className="max-w-[10rem] truncate sm:max-w-none">{item.title}</span>
                </motion.button>
              );
            })}
          </nav>
        </div>
      </header>

      <div
        className={`relative mx-auto flex min-h-0 w-full flex-1 flex-col ${
          isTopicModule ? "max-w-[1920px] xl:px-1 2xl:px-2" : "max-w-7xl"
        }`}
      >
        <main
          className={`flex w-full max-w-full min-h-0 flex-1 flex-col overflow-x-hidden transition-all duration-300 ${
            isTopicModule
              ? "overflow-hidden px-2 py-3 pb-28 sm:px-3 md:py-4 md:pb-6 lg:px-4 lg:pb-8 xl:px-5"
              : "overflow-y-auto overscroll-y-contain px-3 py-4 pb-28 sm:px-4 md:py-6 md:pb-6 lg:px-8 lg:pb-8"
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={isTopicModule ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={isTopicModule ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={isTopicModule ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className={isTopicModule ? "flex min-h-0 flex-1 flex-col" : "w-full min-h-0"}
            >
              {renderContent((id, q) => handleModuleChange(id, q))}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <nav
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200/90 bg-white/90 pb-safe backdrop-blur-lg lg:hidden"
        aria-label="Mobile topics"
      >
        <div className="scrollbar-hide flex gap-0.5 overflow-x-auto px-2 py-2">
          {navItems.map((item) => {
            const active = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleModuleChange(item.id)}
                className={`flex min-w-[4.25rem] shrink-0 flex-col items-center justify-center rounded-xl px-2 py-1.5 transition-all ${
                  active
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "text-zinc-600 active:bg-zinc-100"
                }`}
                aria-current={active ? "page" : undefined}
                aria-label={item.title}
              >
                <span className="text-xl leading-none">{item.icon}</span>
                <span className="mt-0.5 max-w-[4.5rem] truncate text-center text-[10px] font-semibold">
                  {item.short}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function HomePage({
  onNavigate,
  onJumpToHomeSection,
}: {
  onNavigate?: (moduleId: ModuleId, query?: string) => void;
  onJumpToHomeSection?: (sectionId: string) => void;
}) {
  const featured = learnItems.filter((m) => m.featured);
  const byCategory = CATEGORY_ORDER.map((category) => ({
    category,
    items: learnItems.filter((m) => m.category === category),
  }));

  return (
    <div className="w-full space-y-10 sm:space-y-12">
      <ResumeStudyPath onNavigate={onNavigate} onJumpToHomeSection={onJumpToHomeSection} />

      <CompanionApps />

      <InterviewPlaybook2Yoe onNavigate={onNavigate} onJumpToHomeSection={onJumpToHomeSection} />

      <ResumeCodingTasks />

      <QuickCommandReference />

      <section className="rounded-3xl border border-zinc-200/80 bg-white/80 p-8 shadow-lg shadow-zinc-900/5 backdrop-blur-sm sm:p-10 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 text-sm font-semibold text-indigo-600">Structured paths · Theory · Examples</p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl md:text-5xl">
            Ship better interviews
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
            Start with featured tracks, search concepts globally with <kbd className="rounded border px-1">/</kbd>, and
            drill interview Q&amp;A in practice mode on data-driven topics.
          </p>
        </motion.div>
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-zinc-900 sm:mb-6 sm:text-xl">Featured tracks</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
            <TrackCard key={item.id} item={item} index={index} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {byCategory.map(({ category, items }) => (
        <section key={category}>
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 sm:mb-6 sm:text-xl">
            {CATEGORY_LABELS[category]}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item, index) => (
              <TrackCard key={item.id} item={item} index={index} onNavigate={onNavigate} compact />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function TrackCard({
  item,
  index,
  onNavigate,
  compact,
}: {
  item: (typeof MODULE_REGISTRY)[number];
  index: number;
  onNavigate?: (moduleId: ModuleId) => void;
  compact?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onNavigate?.(item.id)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="group flex w-full flex-col rounded-2xl border border-zinc-200/90 bg-white p-5 text-left shadow-sm transition-all hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-500/10 sm:p-6"
    >
      <span className={`mb-3 ${compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`}>{item.icon}</span>
      <h4 className={`mb-2 font-bold text-zinc-900 ${compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"}`}>
        {item.title}
      </h4>
      <p className={`mb-4 flex-1 leading-relaxed text-zinc-600 ${compact ? "text-sm" : "text-sm sm:text-base"}`}>
        {item.description}
      </p>
      <span className="text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">Open track →</span>
    </motion.button>
  );
}