"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { HATS, TRADES, hatSrc } from "./hats";
import Count from "./Count";

const EASE = [0.22, 1, 0.36, 1];

// A screenshot pinned to the card that tilts toward the pointer.
function Shot({ src, className = "", rotate = 0, sizes = "420px", children }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  return (
    <motion.div
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: srx, rotateY: sry, rotate, transformPerspective: 900 }}
      whileHover={{ scale: 1.04, zIndex: 5 }}
      className={`absolute overflow-hidden rounded-[18px] border-[5px] border-white/90 bg-white shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] ${className}`}
    >
      {children || <Image src={src} alt="" fill sizes={sizes} className="object-cover object-top" />}
    </motion.div>
  );
}

function Reel({ video }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20%" });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);
  return <video ref={ref} src={video.src} poster={video.poster} muted loop playsInline preload="none" className="h-full w-full object-cover" />;
}

function TradeCard({ trade, i, n, progress, findWork, onOpen }) {
  const hat = HATS.find((h) => h.id === trade.hat);
  // Cards further back shrink a little as the next one slides over them.
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - i) * 0.03]);
  const works = trade.works.map(findWork).filter(Boolean);

  return (
    <div className="sticky flex h-[100svh] items-start justify-center pt-[9svh]" style={{ top: `${i * 14}px` }}>
      <motion.article
        style={{ scale, backgroundColor: hat.bg, color: hat.fg, transformOrigin: "50% 0%" }}
        className="relative grid h-[min(82svh,720px)] w-full overflow-hidden rounded-[30px] shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.35)] md:grid-cols-[1.08fr_1fr] md:rounded-[40px]"
      >
        <div className="relative z-20 flex flex-col p-6 sm:p-9 md:p-12">
          <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] opacity-75">
            <span className="tabular-nums">
              {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <span className="h-px w-10 bg-current opacity-40" />
            <span>Trade</span>
          </div>
          <h3
            className="mt-4 font-display text-[15vw] leading-[0.84] tracking-[-0.05em] sm:text-[12vw] md:mt-6 md:text-[min(7.4vw,118px)]"
            style={{ fontVariationSettings: '"wght" 780, "opsz" 96' }}
          >
            {trade.title[0]}
            <br />
            {trade.title[1]}
          </h3>
          <p className="mt-4 max-w-[440px] text-[14.5px] leading-[1.5] opacity-85 sm:text-[16px] md:mt-6">{trade.body}</p>

          <div className="mt-auto pt-6">
            {trade.stats ? (
              <dl className="grid max-w-[460px] grid-cols-2 gap-5">
                {trade.stats.map((s) => (
                  <div key={s.l}>
                    <dt className="sr-only">{s.l}</dt>
                    <dd className="font-display text-[34px] leading-none tracking-[-0.04em] sm:text-[48px]" style={{ fontVariationSettings: '"wght" 760' }}>
                      <Count value={s.n} />
                    </dd>
                    <dd aria-hidden="true" className="mt-1.5 text-[12.5px] leading-[1.35] opacity-75 sm:text-[13.5px]">
                      {s.l}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <ul className="flex max-w-[460px] flex-wrap gap-2">
                {trade.tags.map((t) => (
                  <li key={t} className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold" style={{ border: "1.5px solid color-mix(in srgb, currentColor 40%, transparent)" }}>
                    {t}
                  </li>
                ))}
              </ul>
            )}
            {works.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[12px] font-semibold uppercase tracking-[0.14em] opacity-65">Read</span>
                {works.map((w) => (
                  <a
                    key={w.slug}
                    href={`/works/${w.slug}`}
                    data-transition="off"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                      e.preventDefault();
                      onOpen(w);
                    }}
                    className="group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
                    style={{ backgroundColor: hat.fg, color: hat.bg }}
                  >
                    {w.title}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: the work, and the figure in this trade's hat */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[52%] md:pointer-events-auto md:relative md:w-auto">
          <div className="absolute inset-0 hidden md:block">
            {trade.video ? (
              <Shot className="left-[6%] top-[10%] aspect-[9/16] w-[34%]" rotate={-6}>
                <Reel video={trade.video} />
              </Shot>
            ) : (
              trade.shots[0] && <Shot src={trade.shots[0]} className="left-[2%] top-[9%] aspect-[4/3] w-[62%]" rotate={-5} />
            )}
            {trade.shots[trade.video ? 0 : 1] && (
              <Shot src={trade.shots[trade.video ? 0 : 1]} className="left-[18%] top-[48%] aspect-[16/10] w-[46%]" rotate={4} sizes="320px" />
            )}
          </div>
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="pointer-events-none absolute bottom-[27%] right-[-8%] aspect-[3/4] h-[34%] sm:bottom-0 sm:h-[60%] md:right-[-4%] md:h-[88%]"
          >
            <Image src={hatSrc(trade.hat)} alt="" fill sizes="(max-width: 768px) 50vw, 560px" className="object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)]" />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export default function TradeStack({ findWork, onOpen }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[1360px] px-2 sm:px-4">
      {TRADES.map((t, i) => (
        <TradeCard key={t.hat} trade={t} i={i} n={TRADES.length} progress={scrollYProgress} findWork={findWork} onOpen={onOpen} />
      ))}
    </div>
  );
}
