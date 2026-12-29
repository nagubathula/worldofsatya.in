import LandingHome from "@/components/home/LandingHome";
import { allWorks } from "@/data/works";
import { caseStudiesData } from "@/data/caseStudies";
import { EXPERIENCES } from "@/data/experiences";

export const metadata = {
  alternates: { canonical: "/" },
};

// The home page is a one-pager: every project and article opens in an overlay
// on this page, so only what the page shows is sent down, not the archive.
const PROJECTS = ["openweave", "contentflow", "billjot", "notbad", "toothpaste"];
const WRITING = ["design-to-code", "why-i-choose-minimal-design", "from-doodles-to-design"];
// Opened from the cards, the short work list and the films, but not shown as
// covers.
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

export default function Home() {
  return (
    <LandingHome
      projects={projects()}
      writing={writing()}
      extras={bySlugs(EXTRAS)}
      experiences={EXPERIENCES}
      total={allWorks.length}
    />
  );
}
