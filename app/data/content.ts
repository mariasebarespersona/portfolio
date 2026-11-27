// One copy deck for the home page and its panels.
// Since 27 Nov 2026 the site only shows her neuroscience work: Tumai and the
// other non-neuro projects were taken off at her request.

import { projects, type Project } from "./projects";

export const NAME = "María Sebares";

export const ROLE = "Neuroscientist and AI Engineer";

/** Hero subtext cap is 20 words. */
export const LEAD =
  "I build tools that turn brain research into something a person can use.";

/** The main one first, then what came before it. */
export const MAJOR = ["neuropop"] as const;
export const MINOR = ["neuro-ad-analyzer"] as const;
export const ORDER = [...MAJOR, ...MINOR] as const;

export const work: Project[] = ORDER.map(
  (slug) => projects.find((p) => p.slug === slug)
).filter(Boolean) as Project[];

export const major: Project[] = MAJOR.map(
  (slug) => projects.find((p) => p.slug === slug)
).filter(Boolean) as Project[];

export const minor: Project[] = MINOR.map(
  (slug) => projects.find((p) => p.slug === slug)
).filter(Boolean) as Project[];

/** Short evidence line per project. */
export const evidence: Record<string, string> = {
  neuropop: "Live, first patients",
  "neuro-ad-analyzer": "Deployed",
};

/** What it achieved, which is what the panel leads with. Nothing here is a
 *  number she cannot stand behind. */
export const outcome: Record<string, string> = {
  neuropop:
    "A home-practice app for people after a stroke, in Spanish and English. 13 games for visual neglect, emotion in the voice and everyday planning, and a portal where therapists choose each patient's games and follow their activity. Its first patients already use it at home, and I'm working with Spanish hospitals and rehabilitation centres to bring it to theirs. Next to it, an interactive site where the brain's grid cells emerge as you walk.",
  "neuro-ad-analyzer":
    "Deployed and open to try. It scores a piece of creative for attention, emotional response and recall before any money goes into it.",
};

/** Straight from the CV. Nothing here is rounded up or invented. */
export const facts: [string, string][] = [
  ["Education", "MSci Neuroscience, UCL"],
  ["Research", "Optogenetics, Drosophila retina"],
  ["Previously", "AI Engineer at IBM"],
  ["Contract value carried", "£5M+ over 5 quarters"],
  ["Award", "Datathon Winner 2024, IBM"],
  ["Based in", "Madrid"],
  ["Nationality", "Spanish and British"],
  ["Languages", "EN, ES, FR"],
];

export const EMAIL = "mariasebares9@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/maria-sebares9";

export const domain = (p: Project) =>
  p.externalLink ? new URL(p.externalLink).hostname.replace(/^www\./, "") : "";

/* ---------------------------------------------------------------------------
   The about section: the path first, then what she is doing now.
   --------------------------------------------------------------------------- */

export const tracks = [
  {
    lane: "Now",
    title: "NeuroPop",
    status: "Open to collaborations",
    body: "Tools that take one brain condition each and turn the research into something a person can pick up and use. The first is a home-practice app for people after a stroke, for visual neglect and for emotion in the voice, with a portal for their therapists.",
    ask: "I want company on this: clinicians, speech and language therapists, neuropsychologists, researchers, people living with these conditions, and neurotech teams I could build with.",
  },
] as const;

export const path = [
  {
    when: "2018 to 2022",
    what: "MSci Neuroscience, UCL",
    body: "The four-year integrated Bachelor's and Master's. For my bachelor's project I used optogenetics in mice, switching on specific neurons to see how they help the animal walk. My master's project was on how the Drosophila retina develops: my own dissections, and 3D models of the tissue.",
  },
  {
    when: "2022 to 2025",
    what: "AI Engineer, IBM",
    body: "An agentic Gen-AI assistant for a bank. I led the conversational logic: multi-turn context, input and output guardrails, tool use, on DSPy, LangGraph and the OpenAI Agents SDK. The account carried over £5M of contract value across five quarters.",
  },
] as const;
