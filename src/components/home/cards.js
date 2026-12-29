// The deck: one card for each thing Satya does. The front has a 3D figure
// (public/home/hats), the back has one number and the work that proves it.
// Every number comes from the case studies and the experience list.
export const CARDS = [
  {
    id: "designer",
    name: "Designer",
    ask: "Need a product designer?",
    bg: "#2F5BFF",
    fg: "#FFFFFF",
    n: "168",
    proof: "restaurants researched before Billjot's first screen",
    work: "billjot",
    patch: { src: "/patches/figma-prod.png", w: 132, h: 64 },
  },
  {
    id: "engineer",
    name: "Engineer",
    ask: "Need a frontend engineer?",
    bg: "#1B6B45",
    fg: "#FFFFFF",
    n: "2",
    proof: "months from fork to OpenWeave 0.13, moving the app from Vue to React and Next.js",
    work: "openweave",
    patch: { src: "/patches/chaya-ui.png", w: 92, h: 101 },
  },
  {
    id: "ai",
    name: "AI engineer",
    ask: "Need an AI engineer?",
    bg: "#6B3BEA",
    fg: "#FFFFFF",
    n: "14",
    proof: "full-stack apps with RAG and LLM pipelines at NxtWave",
    work: "contentflow",
  },
  {
    id: "founder",
    name: "Founding engineer",
    ask: "Need a founding engineer?",
    bg: "#FFC23C",
    fg: "#1A1408",
    n: "₹20L",
    proof: "in revenue at Billjot, starting from zero",
    work: "billjot",
    patch: { src: "/patches/founder.png", w: 88, h: 106 },
  },
  {
    id: "filmmaker",
    name: "Filmmaker",
    ask: "Need an AI filmmaker?",
    bg: "#E9E4DA",
    fg: "#1D1D1F",
    n: "7",
    proof: "AI films further down this page, from product ads to a virtual host",
    link: { href: "#films", label: "Watch the films" },
    patch: { src: "/patches/film-credits.png", w: 100, h: 104 },
  },
];

export const hatSrc = (id) => `/home/hats/${id}.webp`;

// Fine grain, so the dark table reads as a material and not a flat fill.
export const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// The AI films. Each clip opens its own case study.
export const REELS = [
  { slug: "mustang-ai-realism", src: "/aivideos/mustang_ai_realism.mp4", poster: "/aivideos/posters/mustang_ai_realism.jpg", w: 16, h: 9, title: "Mustang", kind: "AI realism" },
  { slug: "ai-virtual-host", src: "/aivideos/female_host_ai_generated.mp4", poster: "/aivideos/posters/female_host_ai_generated.jpg", w: 9, h: 16, title: "Virtual host", kind: "AI presenter" },
  { slug: "stereo-headphones", src: "/aivideos/AI_ADVERTISEMENT.mp4", poster: "/aivideos/posters/AI_ADVERTISEMENT.jpg", w: 40, h: 17, title: "Stereo headphones", kind: "Product ad" },
  { slug: "niat-ugc", src: "/aivideos/niat_ugc.mp4", poster: "/aivideos/posters/niat_ugc.jpg", w: 9, h: 16, title: "NIAT", kind: "AI UGC" },
  { slug: "hangy", src: "/aivideos/HANGY.mp4", poster: "/aivideos/posters/HANGY.jpg", w: 40, h: 17, title: "Hangy", kind: "Brand film" },
  { slug: "hyper-realistic-detail", src: "/aivideos/hyper_realistic_detail.mp4", poster: "/aivideos/posters/hyper_realistic_detail.jpg", w: 9, h: 16, title: "Detail study", kind: "Hyper-real" },
  { slug: "engineerudu-widescreen", src: "/aivideos/engineerudu_horizontal.mp4", poster: "/aivideos/posters/engineerudu_horizontal.jpg", w: 16, h: 9, title: "Engineerudu", kind: "Channel" },
];
