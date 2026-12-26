// The hats Satya wears. Each one has a 3D figure (public/home/hats), a colour
// for the hero, and the work that proves it. Every number comes from the case
// studies and the experience list.
export const HATS = [
  {
    id: "all",
    label: "All of them",
    role: "jack of all trades",
    bg: "#FF5B1F",
    fg: "#FFF4EA",
    line: "Designer, engineer, startup builder, filmmaker. Usually before lunch.",
    work: null,
  },
  {
    id: "designer",
    label: "Designer",
    role: "product designer",
    bg: "#2F5BFF",
    fg: "#EEF2FF",
    line: "168 restaurants visited before Billjot's first screen.",
    work: "billjot",
  },
  {
    id: "engineer",
    label: "Engineer",
    role: "frontend engineer",
    bg: "#144830",
    fg: "#E6F5EC",
    line: "OpenWeave: my React and Next.js fork of an open-source design editor.",
    work: "openweave",
  },
  {
    id: "ai",
    label: "AI engineer",
    role: "AI engineer",
    bg: "#6B3BEA",
    fg: "#F1ECFF",
    line: "14 full-stack apps with RAG and LLM pipelines. 90% less production time.",
    work: "contentflow",
  },
  {
    id: "founder",
    label: "Founding engineer",
    role: "founding engineer",
    bg: "#FFC23C",
    fg: "#1A1408",
    line: "Billjot: zero to ₹20L, running in 584 restaurants.",
    work: "billjot",
  },
  {
    id: "hardware",
    label: "Hardware hacker",
    role: "hardware hacker",
    bg: "#FF8FB1",
    fg: "#1E0B12",
    line: "Circuits before pixels: hardware security labs and a campus PA system.",
    work: "compatriot",
  },
  {
    id: "filmmaker",
    label: "Filmmaker",
    role: "AI filmmaker",
    bg: "#151311",
    fg: "#F6F1E8",
    line: "1,000+ AI videos a month across 14 channels.",
    work: "gen-ai-production",
  },
];

export const hatSrc = (id) => `/home/hats/${id}.webp`;

// The trades deck: one card per hat, in the hat's colour.
export const TRADES = [
  {
    hat: "designer",
    title: ["Product", "designer"],
    body: "Research, flows and interfaces in Figma, shaped with the people who use the product and handed off as something a developer can actually build.",
    stats: [
      { n: "168", l: "restaurants researched for Billjot" },
      { n: "65+", l: "interviews behind the Tailus kit" },
    ],
    works: ["billjot", "tailus", "chaya-ui"],
    shots: ["/cases/billjot-ui/pos-counter.jpg", "/cases/oyb-sketch.webp"],
  },
  {
    hat: "engineer",
    title: ["Frontend", "engineer"],
    body: "React, Next.js and TypeScript interfaces that are fast, accessible and pleasant to use, from the first component to production, motion included.",
    stats: [
      { n: "500+", l: "terminals running my Electron client" },
      { n: "4", l: "tools folded into one Figma file" },
    ],
    works: ["openweave", "toothpaste", "notbad"],
    shots: ["/openweave-canvas.png", "/openweave-prototype.png"],
  },
  {
    hat: "ai",
    title: ["AI", "engineer"],
    body: "RAG and LLM pipelines, agents and generative video, built into products people use every day rather than demos.",
    stats: [
      { n: "14", l: "full-stack AI apps at NxtWave" },
      { n: "90%", l: "less content production time" },
    ],
    works: ["contentflow"],
    shots: ["/cases/content-nexus/overview-hero-dark.webp", "/cases/autoedit-hero.webp"],
  },
  {
    hat: "founder",
    title: ["Founding", "engineer"],
    body: "Took Billjot from zero to one: an offline-first POS, kitchen routing, QR table ordering and live inventory, sold restaurant by restaurant.",
    stats: [
      { n: "584", l: "restaurants on the POS" },
      { n: "₹20L", l: "revenue as founding engineer" },
    ],
    works: ["billjot"],
    shots: ["/cases/billjot-ui/sales-report.jpg", "/cases/billjot-ui/qr-menu.png"],
  },
  {
    hat: "hardware",
    title: ["Hardware", "hacker"],
    body: "Before pixels there were circuits: hardware security research, CTF boards and a public address system for a whole university campus.",
    tags: ["Hardware security", "IoT labs", "PCB & audio", "CTFs"],
    works: ["compatriot", "klu-pas", "bi0s-hardware"],
    shots: ["/gallery/compatriot-board.jpg", "/customamplifierbox.webp"],
  },
  {
    hat: "filmmaker",
    title: ["AI", "filmmaker"],
    body: "ComfyUI workflows, Flux with custom LoRAs and ElevenLabs voices, run by agents: character-consistent ads and whole channels at scale.",
    stats: [
      { n: "1,000+", l: "videos a month" },
      { n: "100K+", l: "followers across 14 channels" },
    ],
    works: ["gen-ai-production"],
    video: { src: "/aivideos/engineerudu_vertical.mp4", poster: "/aivideos/posters/engineerudu_vertical.jpg" },
    shots: ["/aivideos/posters/mustang_ai_realism.jpg"],
  },
];

// Draggable patches in the hero; each one belongs to a hat and hops when that
// hat goes on.
export const STICKERS = [
  { src: "/patches/hardware-hacker.png", w: 110, h: 112, hat: "hardware", x: "5%", y: "19%", r: -10 },
  { src: "/patches/figma-prod.png", w: 150, h: 73, hat: "designer", x: "4%", y: "47%", r: -8 },
  { src: "/patches/pos-584.png", w: 86, h: 117, hat: "founder", x: "18%", y: "51%", r: 6 },
  { src: "/patches/chaya-ui.png", w: 104, h: 114, hat: "engineer", x: "70%", y: "40%", r: 9 },
  { src: "/patches/hyderabad.png", w: 98, h: 113, hat: "all", x: "84%", y: "13%", r: -4 },
  { src: "/patches/reel-1000.png", w: 118, h: 119, hat: "filmmaker", x: "86%", y: "32%", r: -6 },
];

// The AI video wall. Each clip opens its own case study.
export const REELS = [
  { slug: "mustang-ai-realism", src: "/aivideos/mustang_ai_realism.mp4", poster: "/aivideos/posters/mustang_ai_realism.jpg", w: 16, h: 9, title: "Mustang", kind: "AI realism" },
  { slug: "ai-virtual-host", src: "/aivideos/female_host_ai_generated.mp4", poster: "/aivideos/posters/female_host_ai_generated.jpg", w: 9, h: 16, title: "Virtual host", kind: "AI presenter" },
  { slug: "stereo-headphones", src: "/aivideos/AI_ADVERTISEMENT.mp4", poster: "/aivideos/posters/AI_ADVERTISEMENT.jpg", w: 40, h: 17, title: "Stereo headphones", kind: "Product ad" },
  { slug: "niat-ugc", src: "/aivideos/niat_ugc.mp4", poster: "/aivideos/posters/niat_ugc.jpg", w: 9, h: 16, title: "NIAT", kind: "AI UGC" },
  { slug: "hangy", src: "/aivideos/HANGY.mp4", poster: "/aivideos/posters/HANGY.jpg", w: 40, h: 17, title: "Hangy", kind: "Brand film" },
  { slug: "hyper-realistic-detail", src: "/aivideos/hyper_realistic_detail.mp4", poster: "/aivideos/posters/hyper_realistic_detail.jpg", w: 9, h: 16, title: "Detail study", kind: "Hyper-real" },
  { slug: "engineerudu-widescreen", src: "/aivideos/engineerudu_horizontal.mp4", poster: "/aivideos/posters/engineerudu_horizontal.jpg", w: 16, h: 9, title: "Engineerudu", kind: "Channel" },
];

export const NUMBERS = [
  { n: "584", l: "restaurants run the POS I designed and built", c: "#FFC23C" },
  { n: "1,000+", l: "AI videos a month from pipelines I built", c: "#FF8FB1" },
  { n: "90%", l: "less production time with my internal tools", c: "#8FB3FF" },
  { n: "100K+", l: "followers across 14 channels, from zero", c: "#7FE0A8" },
];
