"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { playTingSound } from "@/components/SoundEffects";
import CaseStudyOverlay from "@/components/onepage/CaseStudyOverlay";
import HorizontalGallery from "@/components/onepage/HorizontalGallery";
import HatHero from "./HatHero";
import TradeStack from "./TradeStack";
import Count from "./Count";
import { HATS, NUMBERS, REELS, hatSrc } from "./hats";

const EMAIL = "nagubathula.satyasai@gmail.com";
const EASE = [0.22, 1, 0.36, 1];
const INK = "#151311";
const PAPER = "#F4EFE6";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/satyasainagubathula" },
  { label: "GitHub", href: "https://github.com/nagubathula" },
  { label: "Instagram", href: "https://www.instagram.com/engineerudu" },
];

const MORE_PAGES = [
  { label: "About", href: "/about" },
  { label: "All work", href: "/works" },
  { label: "UI Labs", href: "/ui" },
  { label: "Gallery", href: "/gallery" },
];

const MARQUEE = ["Product design", "Frontend", "AI engineering", "Founding engineer", "Design systems", "Hardware", "AI films", "Motion"];

// How each project sits in the work grid: a coloured mat, and for some a clip
// that plays on hover.
const WORK_TILES = {
  openweave: { bg: "#DCD5FF", span: "md:col-span-12", aspect: "aspect-[4/3] md:aspect-[21/9]", year: "2026" },
  contentflow: { bg: "#0E2A1C", span: "md:col-span-7", aspect: "aspect-[4/3]", dark: true, year: "2025" },
  billjot: { bg: "#FFD873", span: "md:col-span-5", aspect: "aspect-[4/3] md:aspect-auto md:h-full", year: "2024" },
  notbad: { bg: "#FFC9D9", span: "md:col-span-5", aspect: "aspect-[4/3] md:aspect-auto md:h-full", video: "/videos/notbad-cinematic.mp4", poster: "/videos/posters/notbad-cinematic.jpg", year: "2026" },
  toothpaste: { bg: "#CDEBFF", span: "md:col-span-7", aspect: "aspect-[4/3]", year: "2026" },
};

const workHref = (w) => `/works/${w.slug}`;
function overlayClick(work, onOpen) {
  return (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onOpen(work);
  };
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// Big two-tone section heading in the display face.
function Heading({ kicker, children, sub, light = false, className = "" }) {
  return (
    <Reveal className={className}>
      {kicker && (
        <p className={`text-[12px] font-semibold uppercase tracking-[0.18em] ${light ? "text-white/60" : "text-black/50"}`}>{kicker}</p>
      )}
      <h2
        className="mt-3 font-display text-[13vw] leading-[0.86] tracking-[-0.05em] sm:text-[10vw] lg:text-[min(8.2vw,132px)]"
        style={{ fontVariationSettings: '"wght" 780, "opsz" 96' }}
      >
        {children}
      </h2>
      {sub && <p className={`mt-5 max-w-[520px] text-[16px] leading-[1.5] sm:text-[17px] ${light ? "text-white/70" : "text-black/60"}`}>{sub}</p>}
    </Reveal>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative z-20 -mt-5 -rotate-[1.6deg] overflow-hidden py-1" aria-hidden="true">
      <div className="bg-[#151311] py-4 text-[#F4EFE6] sm:py-5">
        <div className="flex w-max animate-[marquee_38s_linear_infinite] items-center hover:[animation-play-state:paused]">
          {[0, 1].map((k) =>
            row.map((word, i) => {
              const hat = HATS[(i % (HATS.length - 1)) + 1];
              return (
                <span key={`${k}-${i}`} className="flex items-center">
                  <span className="whitespace-nowrap px-5 font-display text-[34px] leading-none tracking-[-0.03em] sm:text-[52px]" style={{ fontVariationSettings: '"wght" 720' }}>
                    {word}
                  </span>
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full sm:h-14 sm:w-14" style={{ backgroundColor: hat.bg }}>
                    <Image src={hatSrc(hat.id)} alt="" width={84} height={112} className="absolute left-1/2 top-[-4%] w-[150%] max-w-none -translate-x-1/2" />
                  </span>
                </span>
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}

// A work tile: the screenshot on a coloured mat, a bubble that follows the
// pointer, and for some a clip that plays on hover.
function WorkTile({ work, onOpen, index }) {
  const tile = WORK_TILES[work.slug] || { bg: "#EEE", span: "md:col-span-6", aspect: "aspect-[4/3]" };
  const [hover, setHover] = useState(false);
  const videoRef = useRef(null);
  const bx = useMotionValue(0);
  const by = useMotionValue(0);
  const sbx = useSpring(bx, { stiffness: 400, damping: 30 });
  const sby = useSpring(by, { stiffness: 400, damping: 30 });

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (hover) v.play().catch(() => {});
    else v.pause();
  }, [hover]);

  return (
    <Reveal className={`${tile.span} flex flex-col`} delay={(index % 2) * 0.08}>
      <a
        href={workHref(work)}
        data-transition="off"
        onClick={overlayClick(work, onOpen)}
        onPointerEnter={(e) => e.pointerType !== "touch" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          bx.set(e.clientX - r.left);
          by.set(e.clientY - r.top);
        }}
        className={`group relative block flex-1 cursor-none overflow-hidden rounded-[28px] ${tile.aspect}`}
        style={{ backgroundColor: tile.bg }}
      >
        <div className="absolute inset-[7%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:-rotate-1">
          <div className="relative h-full w-full overflow-hidden rounded-[14px] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.45)]">
            <Image src={work.image} alt={work.title} fill sizes="(max-width: 768px) 92vw, 60vw" unoptimized={work.image.endsWith(".gif")} className="object-cover object-top" />
            {tile.video && (
              <video
                ref={videoRef}
                src={tile.video}
                poster={tile.poster}
                muted
                loop
                playsInline
                preload="none"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${hover ? "opacity-100" : "opacity-0"}`}
              />
            )}
          </div>
        </div>
        <motion.span
          aria-hidden="true"
          style={{ x: sbx, y: sby }}
          animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          className="pointer-events-none absolute left-0 top-0 z-10 -ml-12 -mt-12 flex h-24 w-24 items-center justify-center rounded-full bg-[#151311] text-center text-[13px] font-semibold leading-tight text-white"
        >
          Open
          <br />
          case ↗
        </motion.span>
      </a>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div>
          <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#151311] sm:text-[22px]">{work.title}</h3>
          <p className="mt-0.5 max-w-[520px] text-[14.5px] leading-[1.45] text-black/60">{work.description}</p>
        </div>
        <span className="mt-1 shrink-0 rounded-full border border-black/15 px-3 py-1 text-[12.5px] font-semibold text-black/70">{work.tag}</span>
      </div>
    </Reveal>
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
    const el = ref.current?.parentElement;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.intersectionRatio > 0.7), { threshold: [0, 0.7, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const card = (
    <>
      <video ref={ref} src={reel.src} poster={reel.poster} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-16 text-white">
        <span className="block text-[15px] font-semibold">{reel.title}</span>
        <span className="block text-[12.5px] text-white/70">{reel.kind}</span>
      </span>
      <span
        className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[13px] text-black transition-transform duration-300 ${on ? "scale-0" : "scale-100"}`}
        aria-hidden="true"
      >
        ▶
      </span>
    </>
  );
  const cls = "relative block h-full shrink-0 snap-start overflow-hidden rounded-[22px] bg-black";
  const style = { aspectRatio: `${reel.w} / ${reel.h}` };
  const hover = {
    onPointerEnter: (e) => e.pointerType !== "touch" && setOn(true),
    onPointerLeave: (e) => e.pointerType !== "touch" && setOn(false),
  };
  return work ? (
    <a href={workHref(work)} data-transition="off" onClick={overlayClick(work, onOpen)} className={cls} style={style} {...hover}>
      {card}
    </a>
  ) : (
    <div className={cls} style={style} {...hover}>
      {card}
    </div>
  );
}

// Roles, as rows. The hovered row fills with ink and its logo follows the pointer.
function Experience({ experiences }) {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 28 });
  const sy = useSpring(y, { stiffness: 300, damping: 28 });
  const ref = useRef(null);
  return (
    <div
      ref={ref}
      className="relative mt-12 border-t border-black/15"
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      {experiences.map((exp, i) => (
        <div
          key={exp.company}
          onPointerEnter={(e) => e.pointerType !== "touch" && setActive(i)}
          className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-black/15 px-2 py-6 transition-colors duration-300 sm:grid-cols-[1.1fr_1.4fr_auto] sm:px-4 sm:py-7"
          style={active === i ? { backgroundColor: INK, color: PAPER } : undefined}
        >
          <p className="font-display text-[30px] leading-none tracking-[-0.03em] sm:text-[42px]" style={{ fontVariationSettings: '"wght" 720' }}>
            {exp.company}
            {exp.isCurrent && <span className="ml-2 inline-block h-3 w-3 rounded-full bg-[#3BE38B] align-middle" />}
          </p>
          <p className="order-3 col-span-2 text-[15px] font-medium opacity-75 sm:order-none sm:col-span-1">{exp.role}</p>
          <p className="text-right text-[14px] tabular-nums opacity-60">{exp.period}</p>
        </div>
      ))}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        animate={{ scale: active === null ? 0 : 1, opacity: active === null ? 0 : 1, rotate: active === null ? -12 : -6 }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
        className="pointer-events-none absolute left-0 top-0 z-10 -ml-[64px] -mt-[64px] hidden h-32 w-32 items-center justify-center rounded-[28px] bg-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.35)] md:flex"
      >
        {active !== null && <Image src={experiences[active].logo} alt="" width={72} height={72} className="h-16 w-16 object-contain" />}
      </motion.div>
    </div>
  );
}

function ThoughtCard({ item, index, onOpen }) {
  const tones = ["#FFE7D6", "#E3E9FF", "#DDF5E7"];
  return (
    <Reveal delay={index * 0.08}>
      <a
        href={workHref(item)}
        data-transition="off"
        onClick={overlayClick(item, onOpen)}
        className="group flex h-full flex-col rounded-[26px] p-5 transition-transform duration-500 hover:-translate-y-2 hover:-rotate-1 sm:p-6"
        style={{ backgroundColor: tones[index % tones.length] }}
      >
        {item.image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-white">
            <Image src={item.image} alt="" fill sizes="(max-width: 768px) 92vw, 380px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
          </div>
        )}
        <div className="mt-5 flex items-center justify-between text-[12.5px] font-semibold text-black/55">
          <span>{item.tag}</span>
          <span className="tabular-nums">{item.readTime}</span>
        </div>
        <h3 className="mt-2 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#151311]">{item.title}</h3>
        <p className="mt-2 line-clamp-3 text-[14px] leading-[1.55] text-black/60">{item.study?.heroDescription || item.description}</p>
        <span className="mt-auto pt-5 text-[14px] font-semibold text-[#151311]">
          Read essay <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </a>
    </Reveal>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-5 sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div className="absolute inset-0 bg-[#F4EFE6]/90 backdrop-blur-md" />
      <motion.figure
        className="relative z-10 flex max-h-full flex-col items-center"
        initial={{ scale: 0.94, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 8 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
      >
        <img src={item.src} alt={item.title} className="max-h-[78dvh] w-auto max-w-full rounded-[14px] object-contain shadow-[0_30px_80px_-30px_rgba(0,0,0,0.4)]" />
        <figcaption className="mt-4 max-w-[480px] text-center">
          <p className="text-[14px] font-medium text-[#151311]">{item.title}</p>
          {item.description && <p className="mt-1 text-[13px] leading-[1.5] text-black/60">{item.description}</p>}
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

const PLAYGROUND = [
  { href: "/ui", title: "UI Labs", body: "A playground for motion, sound and physics. Pull the lanyard.", bg: "#2F5BFF", fg: "#EEF2FF" },
  { href: "/gallery", title: "Gallery", body: "Posters, 3D and AI work, hung in a room you can walk around.", bg: "#FF8FB1", fg: "#1E0B12" },
  { href: "/about", title: "About", body: "The long version: where I grew up, how I got here.", bg: "#FFC23C", fg: "#1A1408" },
];

export default function LandingHome({ projects, writing, extras = [], experiences, artifacts }) {
  const all = useMemo(() => [...projects, ...writing, ...extras], [projects, writing, extras]);
  const [hatId, setHatId] = useState("all");
  const [openWork, setOpenWork] = useState(null);
  const [artifact, setArtifact] = useState(null);
  const [copied, setCopied] = useState(false);
  const findWork = useCallback((slug) => all.find((w) => w.slug === slug) || null, [all]);

  // Case studies keep a shareable address (?work=slug) without leaving the page.
  const open = useCallback((work) => {
    if (!work) return;
    setOpenWork(work);
    const url = new URL(window.location.href);
    url.searchParams.set("work", work.slug);
    window.history.pushState({ work: work.slug }, "", url);
  }, []);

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
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || openWork || artifact) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable='true']")) return;
      copyEmail();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [copyEmail, openWork, artifact]);

  return (
    <div className="relative z-[1] min-h-screen w-full overflow-x-clip bg-[#F4EFE6] text-[#151311] selection:bg-[#151311] selection:text-[#F4EFE6]">
      <HatHero hatId={hatId} setHatId={setHatId} onOpenWork={open} onCopyEmail={copyEmail} copied={copied} findWork={findWork} />

      <Marquee />

      {/* Trades */}
      <section id="trades" className="scroll-mt-4 pt-28 sm:pt-36">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Heading
            kicker="Jack of all trades"
            sub="Most portfolios make you pick one. I never could. Each card is a trade I've been paid for, with the work that proves it."
          >
            One person.
            <br />
            <span className="text-[#FF5B1F]">Six trades.</span>
          </Heading>
        </div>
        <div className="mt-6">
          <TradeStack findWork={findWork} onOpen={open} />
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto mt-24 max-w-[1360px] scroll-mt-6 px-3 sm:mt-32 sm:px-5">
        <div className="px-2 sm:px-3">
          <Heading kicker="Selected work" sub="Products I designed and then built myself. Each one opens right here.">
            Things I&apos;ve
            <br />
            shipped.
          </Heading>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-12 md:gap-y-14">
          {projects.map((w, i) => (
            <WorkTile key={w.slug} work={w} index={i} onOpen={open} />
          ))}
        </div>
      </section>

      {/* Numbers */}
      <section className="mx-2 mt-28 rounded-[30px] bg-[#151311] px-5 py-16 text-[#F4EFE6] sm:mx-3 sm:mt-36 sm:rounded-[40px] sm:px-10 sm:py-24">
        <div className="mx-auto max-w-[1300px]">
          <Heading kicker="By the numbers" light>
            Not just mockups.
          </Heading>
          <dl className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {NUMBERS.map((x, i) => (
              <Reveal key={x.l} delay={i * 0.08} className="group border-t border-white/15 pt-6">
                <dt className="sr-only">{x.l}</dt>
                <dd
                  className="font-display text-[19vw] leading-[0.9] tracking-[-0.05em] transition-transform duration-500 group-hover:-translate-y-1 sm:text-[11vw] lg:text-[min(7vw,104px)]"
                  style={{ color: x.c, fontVariationSettings: '"wght" 780, "opsz" 96' }}
                >
                  <Count value={x.n} />
                </dd>
                <dd aria-hidden="true" className="mt-3 max-w-[260px] text-[15px] leading-[1.45] text-white/70">
                  {x.l}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Films */}
      <section id="films" className="mt-24 scroll-mt-6 sm:mt-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Heading kicker="AI films" sub="Ads, presenters and whole channels, made with ComfyUI, Flux, custom LoRAs and agents. Hover to play; click for the making-of.">
            Films made
            <br />
            <span className="text-[#6B3BEA]">with machines.</span>
          </Heading>
        </div>
        <div className="mt-12 flex h-[300px] snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:h-[440px] sm:gap-4 sm:px-8">
          {REELS.map((r) => (
            <ReelCard key={r.slug} reel={r} work={findWork(r.slug)} onOpen={open} />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto mt-24 max-w-[1360px] px-5 sm:mt-32 sm:px-8">
        <Heading kicker="Where I've worked" sub="Lead design and agentic AI engineering at NxtWave today, with a team of 3 engineers and 3 designers.">
          The day jobs.
        </Heading>
        <Experience experiences={experiences} />
      </section>

      {/* Thoughts */}
      <section className="mx-auto mt-24 max-w-[1360px] px-5 sm:mt-32 sm:px-8">
        <Heading kicker="Thoughts" sub="Short essays on bridging design and code, minimalism, and creative discipline.">
          Notes from
          <br />
          the workbench.
        </Heading>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {writing.map((item, i) => (
            <ThoughtCard key={item.slug} item={item} index={i} onOpen={open} />
          ))}
        </div>
      </section>

      {/* Artifacts */}
      <section id="artifacts" className="mt-24 scroll-mt-6 sm:mt-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <Heading kicker="Artifacts" sub="Posters, interfaces, 3D and AI work from along the way.">
            Odds &amp; ends.
          </Heading>
        </div>
        <div className="mt-10">
          <HorizontalGallery items={artifacts} onOpen={setArtifact} />
        </div>
      </section>

      {/* Playground */}
      <section className="mx-auto mt-24 grid max-w-[1360px] grid-cols-1 gap-3 px-3 sm:mt-32 sm:grid-cols-3 sm:gap-4 sm:px-5">
        {PLAYGROUND.map((p, i) => (
          <Reveal key={p.href} delay={i * 0.08}>
            <Link
              href={p.href}
              className="group relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-[28px] p-6 transition-transform duration-500 hover:-translate-y-1.5 sm:min-h-[300px] sm:p-8"
              style={{ backgroundColor: p.bg, color: p.fg }}
            >
              <span className="flex items-start justify-between">
                <span className="font-display text-[44px] leading-none tracking-[-0.04em] sm:text-[56px]" style={{ fontVariationSettings: '"wght" 760' }}>
                  {p.title}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full text-[20px] transition-transform duration-500 group-hover:rotate-45"
                  style={{ backgroundColor: p.fg, color: p.bg }}
                >
                  ↗
                </span>
              </span>
              <span className="max-w-[300px] text-[15.5px] font-medium leading-[1.45] opacity-85">{p.body}</span>
            </Link>
          </Reveal>
        ))}
      </section>

      {/* Contact */}
      <footer id="contact" className="mx-2 mb-2 mt-24 scroll-mt-6 sm:mx-3 sm:mb-3 sm:mt-32">
        <div className="relative overflow-hidden rounded-[30px] bg-[#FF5B1F] px-6 pb-0 pt-14 text-[#FFF4EA] sm:rounded-[40px] sm:px-10 sm:pt-20">
          <div className="relative z-10 max-w-[760px] pb-10 sm:pb-16 lg:pb-24">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/75">Contact</p>
            <h2
              className="mt-4 font-display text-[14vw] leading-[0.86] tracking-[-0.05em] sm:text-[10vw] lg:text-[min(8vw,128px)]"
              style={{ fontVariationSettings: '"wght" 800, "opsz" 96' }}
            >
              Need the
              <br />
              whole team?
            </h2>
            <p className="mt-6 max-w-[460px] text-[17px] leading-[1.45] text-white/85">
              I&apos;m open to roles in product design, frontend and AI engineering. One hire, several hats.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#151311] px-6 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                Email me <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-[15px] font-semibold transition-colors hover:border-white hover:bg-white/10"
              >
                {copied ? "Copied!" : "Copy email"}
              </button>
            </div>
            <p className="mt-5 break-all text-[14px] text-white/70">{EMAIL}</p>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4 opacity-90 hover:opacity-100">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ y: 80 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
            className="pointer-events-none relative -mr-6 ml-auto mt-[-8%] aspect-[3/4] w-[78%] sm:absolute sm:bottom-0 sm:right-[2%] sm:mx-0 sm:mt-0 sm:w-auto sm:h-[86%]"
          >
            <Image src={hatSrc("all")} alt="" fill sizes="(max-width: 640px) 78vw, 560px" className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]" />
          </motion.div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 px-3 py-6 text-[13.5px] font-medium text-black/55">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {MORE_PAGES.map((page) => (
              <a key={page.href} href={page.href} className="transition-colors hover:text-[#151311]">
                {page.label}
              </a>
            ))}
          </div>
          <span>
            © {new Date().getFullYear()} Satya Sai Nagubathula · press{" "}
            <kbd className="rounded-[5px] border border-black/20 px-1.5 text-[11px] text-[#151311]">E</kbd> to copy my email
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 12, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 8, x: "-50%" }}
            className="fixed bottom-6 left-1/2 z-[90] rounded-full bg-[#151311] px-4 py-2 text-[13px] font-medium text-white shadow-lg"
          >
            Email copied
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{artifact && <Lightbox key={artifact.id} item={artifact} onClose={() => setArtifact(null)} />}</AnimatePresence>
      <AnimatePresence>{openWork && <CaseStudyOverlay key={openWork.slug} work={openWork} onClose={close} />}</AnimatePresence>
    </div>
  );
}
