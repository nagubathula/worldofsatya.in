"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { playTingSound } from "@/components/SoundEffects";
import CaseStudyOverlay from "@/components/onepage/CaseStudyOverlay";
import CardTable, { CardFront, isPlainClick } from "./CardTable";
import { CARDS, GRAIN, REELS } from "./cards";

const EMAIL = "nagubathula.satyasai@gmail.com";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/satyasainagubathula" },
  { label: "GitHub", href: "https://github.com/nagubathula" },
  { label: "Instagram", href: "https://www.instagram.com/engineerudu" },
];

const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "/about" },
  { label: "UI Labs", href: "/ui" },
  { label: "Gallery", href: "/gallery" },
];

const ELSEWHERE = [
  { href: "/ui", title: "UI Labs", body: "Motion, sound and physics experiments. Pull the lanyard." },
  { href: "/gallery", title: "Gallery", body: "Posters, 3D and AI work in a room you can walk around." },
  { href: "/about", title: "About", body: "Where design, engineering and AI overlap for me." },
];

// The home page's own short captions: one line each, and where it was made.
// Covers are public/home/work/<slug>.webp, drawn by
// design-assets/featured-promos/tiles.html (render-tiles.mjs).
const CAPTIONS = {
  openweave: { line: "A design editor that opens Figma files. My fork of OpenPencil, with motion, prototypes and Dev Mode.", from: "Open source, 2026", alt: "A card being animated in OpenWeave, with its keyframe timeline and four ribbons running past" },
  contentflow: { line: "Where a media team works, from script to posted: 30+ views in five languages.", from: "NxtWave, 2025", alt: "ContentFlow's script and review columns with a loop of film around them" },
  billjot: { line: "Billing and POS for small Indian restaurants, built from research in 168 of them.", from: "Billjot, 2024", alt: "A long printed bill curling past a phone showing Billjot's coffee menu" },
  notbad: { line: "A Markdown writer for Windows, macOS and Linux that hides the syntax as you type.", from: "Open source, 2026", alt: "NotBad fading the Markdown marks around a sentence as it is typed" },
  toothpaste: { line: "Paste a link or a file and it lands on your Premiere Pro timeline.", from: "Open source, 2026", alt: "A tube squeezing striped paste around the Toothpaste panel" },
};
const MORE_WORK = ["tailus", "chaya-ui", "compatriot", "gen-ai-production", "klu-pas"];

const WRAP = "mx-auto w-full max-w-[1120px] px-5 sm:px-8";
const FOCUS_DARK = "outline-none focus-visible:ring-2 focus-visible:ring-white";
const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4";

const workHref = (w) => `/works/${w.slug}`;

function H2({ children }) {
  return <h2 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-[32px]">{children}</h2>;
}

// Heading in the left column, rows in the right.
function ListSection({ title, children }) {
  return (
    <section className={`${WRAP} mt-24 grid grid-cols-1 gap-6 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10`}>
      <H2>{title}</H2>
      <ul className="border-t border-black/10">{children}</ul>
    </section>
  );
}

function WorkTile({ work, onOpen, eager }) {
  const caption = CAPTIONS[work.slug];
  return (
    <li>
      <a href={workHref(work)} data-transition="off" onClick={(e) => onOpen(e, work)} className={`group block rounded-[20px] ${FOCUS}`}>
        <span className="relative block aspect-[4/3] overflow-hidden rounded-[20px] shadow-[0_18px_34px_-20px_rgba(0,0,0,0.35),0_0_0_1px_rgba(0,0,0,0.05)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:-rotate-1">
          <Image
            src={`/home/work/${work.slug}.webp`}
            alt={caption?.alt || work.title}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 768px) 92vw, 540px"
            className="object-cover"
          />
        </span>
        <span className="mt-4 flex items-baseline justify-between gap-4">
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">{work.title}</span>
          <span className="shrink-0 text-[14px] text-ink-muted">{caption?.from}</span>
        </span>
        <span className="mt-1 block max-w-[460px] text-[15px] leading-[1.5] text-ink-secondary">{caption?.line || work.description}</span>
      </a>
    </li>
  );
}

function ReelCard({ reel, work, onOpen }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (on) v.play().catch(() => {});
    else v.pause();
  }, [on]);
  // Phones have no hover: play whichever clip is mostly on screen.
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current?.parentElement;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.intersectionRatio > 0.7), { threshold: [0, 0.7, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <li className="shrink-0 snap-start">
      <a
        href={`/works/${reel.slug}`}
        data-transition="off"
        onClick={(e) => work && onOpen(e, work)}
        onPointerEnter={(e) => e.pointerType !== "touch" && setOn(true)}
        onPointerLeave={(e) => e.pointerType !== "touch" && setOn(false)}
        onFocus={() => setOn(true)}
        onBlur={() => setOn(false)}
        className={`block rounded-[16px] ${FOCUS}`}
      >
        <span className="relative block h-[240px] overflow-hidden rounded-[16px] bg-[#1d1d1f] sm:h-[320px]" style={{ aspectRatio: `${reel.w} / ${reel.h}` }}>
          <video ref={ref} src={reel.src} poster={reel.poster} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
        </span>
        <span className="mt-3 block text-[15px] font-semibold tracking-[-0.015em] text-ink">{reel.title}</span>
        <span className="block text-[14px] text-ink-muted">{reel.kind}</span>
      </a>
    </li>
  );
}

export default function LandingHome({ projects, writing, extras = [], experiences, total }) {
  const all = useMemo(() => [...projects, ...writing, ...extras], [projects, writing, extras]);
  const [picked, setPicked] = useState(null);
  const [openWork, setOpenWork] = useState(null);
  const [copied, setCopied] = useState(false);
  const findWork = useCallback((slug) => all.find((w) => w.slug === slug) || null, [all]);

  // Case studies open over the page and keep a shareable address (?work=slug).
  // A modified click still opens the full page in a new tab.
  const showWork = useCallback((work) => {
    setOpenWork(work);
    const url = new URL(window.location.href);
    url.searchParams.set("work", work.slug);
    window.history.pushState({ work: work.slug }, "", url);
  }, []);
  const open = useCallback((e, work) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    showWork(work);
  }, [showWork]);

  // One back per open, so a double close never steps out of the site.
  const backPending = useRef(false);
  const close = useCallback(() => {
    setOpenWork(null);
    if (backPending.current) return;
    if (new URL(window.location.href).searchParams.has("work")) {
      if (window.history.state?.work) {
        backPending.current = true;
        window.history.back();
      } else {
        const url = new URL(window.location.href);
        url.searchParams.delete("work");
        window.history.replaceState(null, "", url);
      }
    }
  }, []);

  useEffect(() => {
    const sync = () => {
      backPending.current = false;
      const slug = new URL(window.location.href).searchParams.get("work");
      setOpenWork(slug ? all.find((w) => w.slug === slug) || null : null);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [all]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      try {
        playTingSound();
      } catch {}
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, []);

  // Press E anywhere to copy the email.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "e" && e.key !== "E") return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || openWork) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable='true']")) return;
      copyEmail();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [copyEmail, openWork]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-[1] min-h-screen w-full overflow-x-clip bg-[#1B1C1F] text-ink" style={{ backgroundImage: GRAIN }}>
        <header className={`${WRAP} flex h-[76px] items-center justify-between gap-4 whitespace-nowrap text-[15px] text-[#C9CACE] max-[360px]:text-[14px]`}>
          <a href="#contact" data-transition="off" className={`inline-flex items-center gap-2 rounded-full py-2.5 hover:text-white ${FOCUS_DARK}`}>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#35C978]" />
            Open to roles
          </a>
          <nav aria-label="Main" className="flex items-center gap-3 min-[361px]:gap-4 sm:gap-6">
            {NAV.map((n) => {
              const cls = `rounded py-2.5 transition-colors hover:text-white ${FOCUS_DARK}`;
              return n.href.startsWith("#") ? (
                <a key={n.href} href={n.href} data-transition="off" className={`${cls} max-[360px]:hidden`}>
                  {n.label}
                </a>
              ) : (
                <Link key={n.href} href={n.href} className={`${cls} ${n.label === "About" ? "" : "hidden sm:inline"}`}>
                  {n.label}
                </Link>
              );
            })}
            <button type="button" onClick={copyEmail} className={`rounded-full bg-white px-3 py-2 text-[14px] min-[361px]:px-4 font-medium text-ink transition-colors hover:bg-[#E4E4E7] ${FOCUS_DARK}`}>
              Copy email
            </button>
          </nav>
        </header>

        <main>
          <CardTable onPick={setPicked} onOpenWork={showWork} findWork={findWork} />

          {/* The rest of the page is a sheet of paper lying on the table. */}
          <div className="relative rounded-[28px] bg-background pb-24 pt-16 sm:rounded-[40px] sm:pb-32 sm:pt-24">
          <section id="work" className={`${WRAP} scroll-mt-16`}>
            <H2>Work</H2>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-14">
              {projects.map((w, i) => (
                <WorkTile key={w.slug} work={w} onOpen={open} eager={i < 2} />
              ))}
              <li className="flex flex-col">
                <ul className="border-t border-black/10">
                  {MORE_WORK.map(findWork)
                    .filter(Boolean)
                    .map((w) => (
                      <li key={w.slug} className="border-b border-black/10">
                        <a href={workHref(w)} data-transition="off" onClick={(e) => open(e, w)} className={`group flex items-baseline justify-between gap-4 py-4 ${FOCUS}`}>
                          <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-black/30">
                            {w.title}
                          </span>
                          <span className="text-right text-[14px] text-ink-muted">{w.tag}</span>
                        </a>
                      </li>
                    ))}
                </ul>
                <Link href="/works" className={`mt-6 self-start rounded-full border border-black/15 px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:border-ink ${FOCUS}`}>
                  All {total} projects and articles
                </Link>
              </li>
            </ul>
          </section>

          <section id="films" className="mt-24 scroll-mt-10 sm:mt-32">
            <div className={WRAP}>
              <H2>AI films</H2>
              <p className="mt-2 max-w-[560px] text-[16px] leading-[1.5] text-ink-secondary">Ads, presenters and whole channels, made with ComfyUI, Flux, custom LoRAs and agents.</p>
            </div>
            {/* Full-bleed row that starts on the page's left edge. */}
            <ul
              data-lenis-prevent-horizontal=""
              className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 pl-[max(20px,calc((100vw-1120px)/2+32px))] pr-5 pt-1 [scroll-padding-left:max(20px,calc((100vw-1120px)/2+32px))] sm:gap-5"
            >
              {REELS.map((r) => (
                <ReelCard key={r.slug} reel={r} work={findWork(r.slug)} onOpen={open} />
              ))}
            </ul>
          </section>

          <ListSection title="Experience">
            {experiences.map((exp) => (
              <li key={exp.company} className="grid grid-cols-[36px_minmax(0,1fr)] items-center gap-x-4 border-b border-black/10 py-4 sm:grid-cols-[36px_minmax(0,1fr)_auto]">
                <Image src={exp.logo} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
                <div>
                  <p className="text-[17px] font-semibold tracking-[-0.02em] text-ink">{exp.company}</p>
                  <p className="text-[15px] leading-[1.4] text-ink-secondary">{exp.role}</p>
                </div>
                <p className="col-start-2 text-[14px] tabular-nums text-ink-muted sm:col-start-3">{exp.period}</p>
              </li>
            ))}
          </ListSection>

          <ListSection title="Writing">
            {writing.map((w) => (
              <li key={w.slug} className="border-b border-black/10">
                <a href={workHref(w)} data-transition="off" onClick={(e) => open(e, w)} className={`group flex items-baseline justify-between gap-6 py-4 ${FOCUS}`}>
                  <span className="text-[17px] font-semibold leading-[1.35] tracking-[-0.02em] text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-black/30">
                    {w.title}
                  </span>
                  <span className="shrink-0 text-[14px] text-ink-muted">{w.readTime}</span>
                </a>
              </li>
            ))}
          </ListSection>

          <ListSection title="Elsewhere on this site">
            {ELSEWHERE.map((p) => (
              <li key={p.href} className="border-b border-black/10">
                <Link href={p.href} className={`group grid grid-cols-1 gap-x-6 py-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:items-baseline ${FOCUS}`}>
                  <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-black/30">{p.title}</span>
                  <span className="text-[15px] leading-[1.45] text-ink-secondary">{p.body}</span>
                </Link>
              </li>
            ))}
          </ListSection>
          </div>
        </main>

        {/* Back on the table. The card picked last comes to the end of the page;
            if none was, the whole deck does. */}
        <footer id="contact" className={`${WRAP} scroll-mt-6 pb-8 pt-20 text-white sm:pt-28`}>
          <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-[minmax(0,1fr)_400px]">
            <div className="flex flex-col items-start">
              <h2 className="text-[40px] font-bold leading-[1] tracking-[-0.05em] sm:text-[64px]">{picked ? picked.ask : "Need the whole deck?"}</h2>
              <p className="mt-5 max-w-[420px] text-[18px] leading-[1.5] text-[#B9BABF]">I&apos;m open to roles in product design, frontend and AI engineering.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className={`rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink hover:bg-[#E4E4E7] ${FOCUS_DARK}`}>
                  Email me
                </a>
                <button type="button" onClick={copyEmail} className={`rounded-full border border-white/30 px-5 py-3 text-[15px] font-semibold hover:border-white ${FOCUS_DARK}`}>
                  Copy email
                </button>
              </div>
              <p className="mt-5 text-[15px] text-[#B9BABF] [overflow-wrap:anywhere]">{EMAIL}</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
                {SOCIALS.map((x) => (
                  <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" className={`rounded underline decoration-white/30 underline-offset-4 hover:decoration-white ${FOCUS_DARK}`}>
                    {x.label}
                  </a>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="relative mx-auto h-[320px] w-full max-w-[400px] md:h-[400px]">
              {(picked ? [picked] : CARDS).map((c, i, deck) => (
                <motion.span
                  key={c.id}
                  initial={false}
                  animate={{ rotate: deck.length > 1 ? (i - (deck.length - 1) / 2) * 11 : -5 }}
                  className={`absolute left-1/2 block aspect-[100/142] rounded-[18px] shadow-[0_24px_40px_-14px_rgba(0,0,0,0.7)] ${
                    deck.length > 1 ? "bottom-4 -ml-[70px] w-[140px] md:-ml-[85px] md:w-[170px]" : "top-1/2 -ml-[105px] -mt-[149px] w-[210px] md:-ml-[135px] md:-mt-[192px] md:w-[270px]"
                  }`}
                  style={{ transformOrigin: "50% 130%" }}
                >
                  <CardFront card={c} big={deck.length === 1} sizes="440px" />
                </motion.span>
              ))}
            </div>
          </div>
          <p className="mt-16 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/10 pt-6 text-[14px] text-[#8E9096]">
            <span>© {new Date().getFullYear()} Satya Sai Nagubathula</span>
            <span className="hidden sm:inline">Press E to copy my email</span>
          </p>
        </footer>

        <AnimatePresence>
          {copied && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 12, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 8, x: "-50%" }}
              className="fixed bottom-6 left-1/2 z-[90] rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-white shadow-lg"
            >
              Email copied
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>{openWork && <CaseStudyOverlay key={openWork.slug} work={openWork} onClose={close} />}</AnimatePresence>
      </div>
    </MotionConfig>
  );
}
