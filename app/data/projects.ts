// Single source of truth for the portfolio's projects.
// The canvas (window cards) and the /work/[slug] detail pages both read from here.

export type Project = {
  slug: string;
  name: string;
  role: string;
  year: string;
  /** One line shown in the window titlebar / card subtitle. */
  oneLiner: string;
  /** Lead paragraph on the detail page. */
  summary: string;
  /** Body paragraphs on the detail page. */
  body: string[];
  tags: string[];
  stack: string[];
  externalLink?: string;
  externalLabel?: string;
  repo?: string;
  /** Small uppercase pill, e.g. "Founder" or "1st, Cursor". */
  badge?: string;
  /** Cover image (also the window preview). Lives in /public/work/. */
  cover: string;
  /** Extra images for the detail-page gallery. */
  gallery: string[];
  /** Label shown in the window titlebar (domain-like). */
  windowLabel: string;
  /** Whether the live site can be embedded in an iframe preview. Default true. */
  embeddable?: boolean;
};

export const projects: Project[] = [
  {
    slug: "neuro-ad-analyzer",
    name: "Neuro Ad Analyzer",
    role: "Builder",
    year: "2024",
    oneLiner: "Marketing analysis where neuroscience meets machine learning",
    summary:
      "AI-driven marketing analysis that combines neuroscience and machine learning to predict how an ad will actually land, before you spend on it.",
    body: [
      "Neuro Ad Analyzer brings a neuroscience lens to advertising: it models attention, emotional response and recall to score creative, then layers ML on top to turn those signals into actionable feedback.",
      "It grew out of my neuroscience background, and the conviction that the most useful AI products are the ones grounded in how people actually perceive and decide.",
    ],
    tags: ["AI", "Analytics", "Neuroscience"],
    stack: ["Python", "ML", "Next.js", "Vercel"],
    externalLink: "https://neuro-retail-pro.vercel.app/",
    externalLabel: "Open app",
    cover: "/work/neuro-ad-analyzer.jpg",
    gallery: ["/work/neuro-ad-analyzer.jpg", "/work/neuro-ad-analyzer-2.jpg"],
    windowLabel: "neuro-retail-pro.vercel.app",
  },
  {
    slug: "neuropop",
    name: "NeuroPop",
    role: "Neuroscience and AI",
    year: "2025",
    oneLiner: "Brain research turned into tools people use",
    summary:
      "Neuroscience you can put in someone's hands: a home-practice app for people after a stroke, and an interactive site where brain phenomena emerge from simple rules.",
    body: [
      "The main piece is a home-practice app for people after a stroke, published in Spanish and English at neurpop.space/stroke. It has 13 short games for visual neglect, for recognising and expressing emotion in the voice, and for everyday planning like doing the shopping or catching the right train, several of them in 3D. Everything is designed for people aged 55 to 80: big type, every instruction read aloud, no time pressure. A portal lets a therapist enrol a patient with a QR code, choose their games and follow their activity. Its first patients already use it at home, and NeuroPop is working with Spanish hospitals and rehabilitation centres to bring it to their patients.",
      "It started as an interactive neuroscience site. The first module is grid cells, the brain's hexagonal 'GPS' for spatial navigation (Nobel 2014). Walk around a room and watch a hexagonal grid emerge that tells you where you are, the same structure an AI discovered on its own when trained to navigate.",
    ],
    tags: ["Neuroscience", "Stroke", "Interactive"],
    stack: ["JavaScript", "Three.js", "Web Audio", "Postgres", "Vercel"],
    externalLink: "https://neurpop.space/",
    externalLabel: "Open NeuroPop",
    badge: "Neuroscience",
    cover: "/work/neuropop-new.jpg",
    gallery: ["/work/neuropop-new.jpg", "/work/emergent-grid-cells-2.jpg"],
    windowLabel: "neurpop.space",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
