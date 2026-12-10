"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { HATS, STICKERS, hatSrc } from "./hats";

const NAME = "SATYA";
const CYCLE_MS = 3200;
const EASE = [0.22, 1, 0.36, 1];

// Film grain over the colour, so the flat panel reads as printed paper.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// The giant name. Each letter thins out as the pointer comes near it and fills
// back in as it leaves, through the display font's weight axis.
function GiantName({ heroRef, color }) {
  const letters = useRef([]);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const weights = NAME.split("").map(() => 800);
    let target = { x: -9999, y: -9999 };
    let frame = 0;
    const tick = () => {
      frame = 0;
      let moving = false;
      letters.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.hypot(target.x - (r.left + r.width / 2), target.y - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / 340);
        const want = 800 - t * t * 600;
        weights[i] += (want - weights[i]) * 0.18;
        if (Math.abs(want - weights[i]) > 0.5) moving = true;
        el.style.fontVariationSettings = `"wght" ${weights[i].toFixed(1)}, "opsz" 96`;
      });
      if (moving) frame = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      target = { x: e.clientX, y: e.clientY };
      kick();
    };
    const onLeave = () => {
      target = { x: -9999, y: -9999 };
      kick();
    };
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [heroRef]);

  return (
    <motion.p
      aria-hidden="true"
      animate={{ color }}
      transition={{ duration: 0.6, ease: EASE }}
      className="select-none whitespace-nowrap text-center font-display text-[25vw] leading-[0.78] tracking-[-0.055em] md:text-[min(25.5vw,430px)]"
      style={{ fontVariationSettings: '"wght" 800, "opsz" 96' }}
    >
      {NAME.split("").map((ch, i) => (
        <motion.span
          key={i}
          ref={(el) => (letters.current[i] = el)}
          className="inline-block"
          initial={{ y: "40%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.08 * i, ease: EASE }}
        >
          {ch}
        </motion.span>
      ))}
    </motion.p>
  );
}

function Sticker({ s, active, heroRef, index }) {
  return (
    <motion.div
      drag
      dragConstraints={heroRef}
      dragElastic={0.18}
      dragMomentum
      whileDrag={{ scale: 1.14, rotate: 0, cursor: "grabbing" }}
      whileHover={{ scale: 1.06 }}
      initial={{ opacity: 0, scale: 0.4, rotate: s.r * 3 }}
      animate={{ opacity: 1, scale: active ? 1.16 : 1, rotate: active ? s.r * -0.4 : s.r, y: active ? -10 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 16, opacity: { delay: 0.6 + index * 0.07 } }}
      className="absolute z-20 hidden cursor-grab touch-none md:block"
      style={{ left: s.x, top: s.y, width: s.w * 0.86 }}
    >
      <Image
        src={s.src}
        alt=""
        width={s.w * 2}
        height={s.h * 2}
        draggable={false}
        className="pointer-events-none h-auto w-full select-none drop-shadow-[0_10px_14px_rgba(0,0,0,0.28)]"
      />
    </motion.div>
  );
}

export default function HatHero({ hatId, setHatId, onOpenWork, onCopyEmail, copied, findWork }) {
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const [picked, setPicked] = useState(false);
  const [visible, setVisible] = useState(true);
  const hat = HATS.find((h) => h.id === hatId) || HATS[0];
  const index = HATS.indexOf(hat);

  // The hats change by themselves until someone picks one.
  useEffect(() => {
    if (picked || reduced || !visible) return;
    const t = setTimeout(() => setHatId(HATS[(index + 1) % HATS.length].id), CYCLE_MS);
    return () => clearTimeout(t);
  }, [picked, reduced, visible, index, setHatId]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = useCallback(
    (id) => {
      setPicked(true);
      setHatId(id);
    },
    [setHatId],
  );

  // Arrow keys step through the hats while the picker has focus.
  const onPickerKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = HATS[(index + step + HATS.length) % HATS.length];
    pick(next.id);
    e.currentTarget.querySelector(`[data-hat="${next.id}"]`)?.focus();
  };

  // Pointer parallax: the name drifts with the pointer, the figure against it.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const nameX = useTransform(sx, (v) => v * 26);
  const nameY = useTransform(sy, (v) => v * 14);
  const figX = useTransform(sx, (v) => v * -16);
  const figRotate = useTransform(sx, (v) => v * -3);
  const onMove = (e) => {
    if (e.pointerType === "touch" || reduced) return;
    const r = heroRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const work = hat.work ? findWork(hat.work) : null;

  return (
    <motion.section
      ref={heroRef}
      aria-label="Introduction"
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      initial={false}
      animate={{ backgroundColor: hat.bg, color: hat.fg }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative mx-2 mt-2 flex min-h-[calc(100svh-16px)] flex-col overflow-hidden rounded-[28px] sm:mx-3 sm:mt-3 sm:rounded-[36px] md:block md:h-[calc(100svh-24px)] md:min-h-[640px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] opacity-[0.16] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      {/* Top bar */}
      <div className="relative z-30 flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="text-[13px] font-medium leading-[1.3] sm:text-[14px]">
          <p>Satya Sai Nagubathula</p>
          <p className="opacity-60">Hyderabad, India</p>
        </div>
        <nav aria-label="Sections" className="hidden items-center gap-1 rounded-full bg-black/10 p-1 text-[13px] font-medium backdrop-blur md:flex">
          {[
            ["Trades", "#trades"],
            ["Work", "#work"],
            ["Films", "#films"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} data-transition="off" className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white/20">
              {label}
            </a>
          ))}
        </nav>
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-black/10 px-3 py-1.5 text-[12.5px] font-medium backdrop-blur sm:text-[13px]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3BE38B] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3BE38B]" />
          </span>
          Open to roles
        </span>
      </div>

      {/* Giant name, behind the figure */}
      <motion.div style={{ x: nameX, y: nameY }} className="relative z-0 mt-6 md:absolute md:inset-x-0 md:top-[11%] md:mt-0">
        <GiantName heroRef={heroRef} color={hat.fg} />
      </motion.div>

      {/* The figure: every hat is mounted, so switching never waits on a download.
          The wrapper centres it; the button inside carries the parallax. */}
      <div className="relative z-10 mx-auto -mt-[14vw] aspect-[3/4] w-[min(86vw,420px)] md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:h-[min(80%,64vw)] md:w-auto md:-translate-x-1/2">
        <motion.button
          type="button"
          aria-label={`Satya as ${hat.role}. Change hat`}
          onClick={() => pick(HATS[(index + 1) % HATS.length].id)}
          style={{ x: figX, rotate: figRotate }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
          className="group absolute inset-0 origin-bottom cursor-pointer outline-none"
        >
          {HATS.map((h, i) => {
            const on = h.id === hat.id;
            return (
              <motion.span
                key={h.id}
                aria-hidden="true"
                initial={false}
                animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.9, y: on ? 0 : 30, rotate: on ? 0 : -4 }}
                transition={on ? { type: "spring", stiffness: 260, damping: 20 } : { duration: 0.25 }}
                className="absolute inset-0 block origin-bottom"
              >
                <Image
                  src={hatSrc(h.id)}
                  alt=""
                  fill
                  priority={i === 0}
                  loading="eager"
                  sizes="(max-width: 768px) 86vw, 520px"
                  className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)] transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </motion.span>
            );
          })}
        </motion.button>
      </div>

      {STICKERS.map((s, i) => (
        <Sticker key={s.src} s={s} index={i} heroRef={heroRef} active={s.hat === hat.id} />
      ))}

      {/* Who, and the proof for the hat that's on */}
      <div className="relative z-30 px-5 pb-6 pt-6 sm:px-8 md:absolute md:bottom-8 md:left-0 md:w-[min(420px,31vw)] md:p-0 md:pl-8">
        <p className="text-[15px] font-medium opacity-75 sm:text-[16px]">Hi, I&apos;m Satya. Today I&apos;m a</p>
        <div className="mt-1 grid font-display text-[38px] leading-[0.98] tracking-[-0.04em] sm:text-[52px] lg:text-[clamp(44px,3.9vw,60px)]" style={{ fontVariationSettings: '"wght" 750, "opsz" 72' }}>
          {HATS.map((h) => {
            const on = h.id === hat.id;
            return (
              <motion.span
                key={h.id}
                aria-hidden={!on}
                initial={false}
                animate={{ opacity: on ? 1 : 0, y: on ? 0 : 18, filter: on ? "blur(0px)" : "blur(6px)" }}
                transition={{ duration: on ? 0.5 : 0.25, ease: EASE }}
                className="[grid-area:1/1]"
              >
                {h.role}.
              </motion.span>
            );
          })}
        </div>
        <div className="mt-3 grid text-[15px] leading-[1.4] sm:text-[16px]">
          {HATS.map((h) => {
            const on = h.id === hat.id;
            return (
              <motion.p
                key={h.id}
                aria-hidden={!on}
                initial={false}
                animate={{ opacity: on ? 0.88 : 0, y: on ? 0 : 6 }}
                transition={{ duration: on ? 0.4 : 0.2, delay: on ? 0.08 : 0 }}
                className="[grid-area:1/1]"
              >
                {h.line}
              </motion.p>
            );
          })}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {work ? (
            <a
              href={`/works/${work.slug}`}
              data-transition="off"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                onOpenWork(work);
              }}
              className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: hat.fg, color: hat.bg }}
            >
              See the proof <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          ) : (
            <a
              href="#trades"
              data-transition="off"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: hat.fg, color: hat.bg }}
            >
              See every trade <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
          )}
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[14px] font-semibold transition-colors hover:bg-white/15"
            style={{ borderColor: "color-mix(in srgb, currentColor 35%, transparent)" }}
          >
            {copied ? "Email copied" : "Copy email"}
            <kbd className="hidden rounded-[5px] px-1.5 text-[11px] opacity-70 sm:inline" style={{ border: "1px solid color-mix(in srgb, currentColor 40%, transparent)" }}>
              E
            </kbd>
          </button>
        </div>
      </div>

      {/* The hat picker */}
      <div className="relative z-30 px-5 pb-12 sm:px-8 md:absolute md:bottom-8 md:right-8 md:p-0">
        <p className="mb-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] opacity-70">Try on a hat</p>
        <div
          role="radiogroup"
          aria-label="Which hat"
          onKeyDown={onPickerKey}
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:w-[210px] md:flex-col md:overflow-visible md:px-0"
        >
          {HATS.map((h) => {
            const on = h.id === hat.id;
            return (
              <button
                key={h.id}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                data-hat={h.id}
                onClick={() => pick(h.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && picked && setHatId(h.id)}
                className="relative flex shrink-0 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-left text-[13.5px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-current"
              >
                {on && (
                  <motion.span
                    layoutId="hat-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: hat.fg }}
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full" style={{ backgroundColor: h.bg, boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.35)" }}>
                  <Image src={hatSrc(h.id)} alt="" width={56} height={75} className="absolute left-1/2 top-[-6%] w-[150%] max-w-none -translate-x-1/2" />
                </span>
                <span className="relative" style={{ color: on ? hat.bg : undefined }}>
                  {h.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

    </motion.section>
  );
}
