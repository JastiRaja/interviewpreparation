/** External tools that complement in-app interview prep (open in a new tab). */

export interface CompanionApp {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  url: string;
  icon: string;
  /** Comma-separated or list shown as chips on the card */
  tags: string[];
}

export const COMPANION_APPS: CompanionApp[] = [
  {
    id: "my-ui-helper",
    title: "My UI Helper",
    shortLabel: "UI Helper",
    description:
      "Live UI component examples—browse patterns, copy snippets, and rehearse frontend interview talking points alongside React, MUI, and Tailwind tracks here.",
    url: "https://myuihelper.jastiraja.in",
    icon: "🧩",
    tags: ["React", "Components", "MUI", "Tailwind", "Examples"],
  },
];

export const COMPANION_APPS_HOME_SECTION_ID = "companion-apps";