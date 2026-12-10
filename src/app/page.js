import { Bricolage_Grotesque } from "next/font/google";
import LandingHome from "@/components/home/LandingHome";
import { allWorks } from "@/data/works";
import { caseStudiesData } from "@/data/caseStudies";
import { EXPERIENCES } from "@/data/experiences";
import { galleryWorks } from "@/data/galleryWorks";

// The home page's display face: variable weight, so the hero's name can thin
// out under the pointer.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "wdth"],
});

export const metadata = {
  alternates: { canonical: "/" },
};

// The home page is a one-pager: every project and article opens in an overlay
// on this page, so only what the page shows is sent down, not the archive.
const PROJECTS = ["openweave", "contentflow", "billjot", "notbad", "toothpaste"];
const WRITING = ["design-to-code", "why-i-choose-minimal-design", "from-doodles-to-design"];
// Opened from the hero, the trades deck and the film wall, but not listed
// under Projects.
const EXTRAS = [
  "tailus",
  "chaya-ui",
  "gen-ai-production",
  "compatriot",
  "klu-pas",
  "bi0s-hardware",
  "mustang-ai-realism",
  "ai-virtual-host",
  "stereo-headphones",
  "niat-ugc",
  "hangy",
  "hyper-realistic-detail",
  "engineerudu-widescreen",
];
const ARTIFACTS = 12;

function pack(work, study) {
  return {
    slug: work.slug,
    title: work.title,
    description: work.description,
    category: work.category,
    tag: work.tag || work.category,
    image: study?.image || work.image || "",
    link: work.link || "",
    actionText: work.actionText || "",
    study: study
      ? {
          title: study.title,
          type: study.type || "",
          heroDescription: study.heroDescription || "",
          image: study.image || work.image || "",
          meta: study.meta || [],
          highlights: study.highlights || [],
          panels: study.panels ?? null,
          cover: study.cover ?? null,
          content: (study.content || []).map(({ section, body }) => ({ section, body })),
        }
      : null,
  };
}

const studyFor = (work) => caseStudiesData.find((s) => s.slug === work.study);

function bySlugs(slugs) {
  return slugs.map((slug) => allWorks.find((w) => w.slug === slug))
    .filter(Boolean)
    .map((work) => pack(work, studyFor(work)));
}

function projects() {
  return PROJECTS.map((slug) => allWorks.find((w) => w.slug === slug))
    .filter(Boolean)
    .map((work) => pack(work, studyFor(work)));
}

function writing() {
  const metaMap = {
    "design-to-code": { tag: "Engineering & Design", readTime: "5 min read" },
    "why-i-choose-minimal-design": { tag: "Philosophy", readTime: "4 min read" },
    "from-doodles-to-design": { tag: "Creative Journey", readTime: "6 min read" },
  };

  return WRITING.map((study) => allWorks.find((w) => w.study === study))
    .filter(Boolean)
    .map((work) => {
      const study = studyFor(work);
      const date = study?.meta?.find((m) => /date|published/i.test(m.label))?.value || "";
      const extra = metaMap[work.study] || { tag: "Essay", readTime: "4 min read" };
      return { ...pack(work, study), tag: extra.tag, readTime: extra.readTime, date };
    });
}

// A mix across the archive's categories, so the collage isn't all posters.
function artifacts() {
  const withArt = galleryWorks.filter((g) => g.src && g.width && g.height);
  const byCat = new Map();
  for (const g of withArt) {
    if (!byCat.has(g.category)) byCat.set(g.category, []);
    byCat.get(g.category).push(g);
  }
  const lists = [...byCat.values()];
  const out = [];
  for (let i = 0; out.length < ARTIFACTS && lists.some((l) => l[i]); i++) {
    for (const l of lists) if (l[i] && out.length < ARTIFACTS) out.push(l[i]);
  }
  return out.map(({ id, title, category, src, width, height, description }) => ({ id, title, category, src, width, height, description }));
}

export default function Home() {
  return (
    <div className={display.variable}>
    <LandingHome
      projects={projects()}
      writing={writing()}
      extras={bySlugs(EXTRAS)}
      experiences={EXPERIENCES}
      artifacts={artifacts()}
    />
    </div>
  );
}
