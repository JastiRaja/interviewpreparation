import { COMPANION_APPS, COMPANION_APPS_HOME_SECTION_ID } from "../data/companionApps";

export default function CompanionApps() {
  return (
    <section
      id={COMPANION_APPS_HOME_SECTION_ID}
      className="scroll-mt-4 rounded-3xl border border-fuchsia-200/90 bg-gradient-to-br from-fuchsia-50/90 via-white to-violet-50/50 p-6 shadow-lg shadow-fuchsia-900/5 sm:p-8"
    >
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-fuchsia-700">Companion apps</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          UI &amp; component examples
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Your separate projects that pair with this prep app—open in a new tab, practice UI patterns, then cross-check
          theory in the React, Tailwind, and FE Architecture tracks.
        </p>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:max-w-2xl">
        {COMPANION_APPS.map((app) => (
          <li
            key={app.id}
            className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white/95 p-5 shadow-sm transition hover:border-fuchsia-200 hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl" aria-hidden>
                {app.icon}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold text-zinc-900">{app.title}</h3>
                <p className="mt-1 text-sm text-fuchsia-800/90">{app.url.replace(/^https?:\/\//, "")}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{app.description}</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {app.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-fuchsia-100/80 px-2.5 py-0.5 text-xs font-medium text-fuchsia-900"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-fuchsia-700 sm:w-auto"
            >
              Open {app.shortLabel}
              <span className="ml-1.5 text-fuchsia-200" aria-hidden>
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}