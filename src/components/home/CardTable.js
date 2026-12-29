"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useLenis } from "lenis/react";
import { CARDS, hatSrc } from "./cards";

const FRAME = "inset 0 0 0 6px rgba(255,255,255,0.94)";

// Where each card lands. Phones get a row of three over a row of two, wider
// screens a fan.
const SPOTS = CARDS.map((_, i) => {
  const t = i - (CARDS.length - 1) / 2;
  return {
    "--px": `calc(${i < 3 ? i - 1 : i - 3.5} * min(29vw, 150px))`,
    "--py": `${Math.floor(i / 3) * 178 - 89}px`,
    "--pr": `${[-7, 3, 8, 5, -4][i]}deg`,
    "--dx": `calc(${t} * min(16vw, 228px))`,
    "--dy": `${t * t * 9 - 26}px`,
    "--dr": `${t * 5}deg`,
    "--from": `${t * -60}px`,
    animationDelay: `${i * 70}ms`,
  };
});

const coarse = "(pointer: coarse)";
const subscribe = (cb) => {
  const mq = window.matchMedia(coarse);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useCoarse = () => useSyncExternalStore(subscribe, () => window.matchMedia(coarse).matches, () => false);

export const isPlainClick = (e) => !(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);

export function CardFront({ card, big = false, eager = false, sizes = "300px" }) {
  return (
    <span aria-hidden="true" className="absolute inset-0 block overflow-hidden rounded-[inherit] text-left" style={{ backgroundColor: card.bg, color: card.fg }}>
      <span className={`absolute left-[8%] top-[5.5%] block max-w-[84%] font-semibold leading-[1] tracking-[-0.04em] ${big ? "text-[34px]" : "text-[18px] md:text-[clamp(14px,1.75vw,22px)]"}`}>{card.name}</span>
      <span className="absolute inset-x-[-30%] bottom-[-6%] top-[15%] block">
        <Image src={hatSrc(card.id)} alt="" fill loading={eager ? "eager" : "lazy"} draggable={false} sizes={sizes} className="pointer-events-none select-none object-contain object-bottom" />
      </span>
      <span className="absolute inset-0 rounded-[inherit]" style={{ boxShadow: FRAME }} />
    </span>
  );
}

function CardBack({ card, work, onOpenWork, onClose, linkRef }) {
  const cls = "mt-7 block rounded-full px-5 py-3 text-center text-[16px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2";
  const style = { backgroundColor: card.fg, color: card.bg };
  return (
    <div
      className="absolute inset-0 flex flex-col rounded-[inherit] p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]"
      style={{ backgroundColor: card.bg, color: card.fg, boxShadow: FRAME }}
    >
      <p className="text-[20px] font-semibold tracking-[-0.02em]">{card.name}</p>
      {card.patch && (
        <Image
          src={card.patch.src}
          alt=""
          width={card.patch.w * 2}
          height={card.patch.h * 2}
          className="absolute right-6 top-[60px] h-auto max-[360px]:hidden rotate-[8deg] drop-shadow-[0_6px_8px_rgba(0,0,0,0.28)]"
          style={{ width: card.patch.w }}
        />
      )}
      <p className="mt-auto text-[88px] font-bold leading-[0.9] tracking-[-0.07em]">{card.n}</p>
      <p className="mt-4 text-[19px] font-medium leading-[1.3]">{card.proof}</p>
      {work ? (
        <a ref={linkRef} href={`/works/${work.slug}`} data-transition="off" onClick={(e) => onOpenWork(e, work)} className={cls} style={style}>
          See {work.title}
        </a>
      ) : (
        <a ref={linkRef} href={card.link.href} data-transition="off" onClick={onClose} className={cls} style={style}>
          {card.link.label}
        </a>
      )}
    </div>
  );
}

// A card picked up off the table. It turns over to show its number, and tilts
// under the pointer like something held in the hand.
function PickedCard({ card, work, onOpenWork, onClose }) {
  const lenis = useLenis();
  const linkRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const spring = { stiffness: 200, damping: 20 };
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rotateX = useSpring(tx, spring);
  const rotateY = useSpring(ty, spring);

  useEffect(() => {
    const before = document.activeElement;
    const html = document.documentElement;
    const prev = html.style.overflow;
    lenis?.stop();
    html.style.overflow = "hidden";
    const t = setTimeout(() => {
      setFlipped(true);
      linkRef.current?.focus({ preventScroll: true });
    }, 380);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        e.preventDefault(); // the link is the only stop while a card is held
        linkRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
      lenis?.start();
      before?.focus?.({ preventScroll: true });
    };
  }, [lenis, onClose]);

  return (
    <motion.div role="dialog" aria-modal="true" aria-label={card.name} className="fixed inset-0 z-[70] flex items-center justify-center p-4" exit={{ opacity: 0, transition: { duration: 0.16 } }}>
      <motion.div data-card-scrim="" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/65" />
      <motion.div
        initial={{ scale: 0.55, y: 160 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 23 }}
        className="relative aspect-[340/483] w-[min(340px,calc((100dvh-48px)*0.704))] [perspective:1400px]"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          ty.set(((e.clientX - r.left) / r.width - 0.5) * 16);
          tx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
        }}
        onPointerLeave={() => {
          tx.set(0);
          ty.set(0);
        }}
      >
        <motion.div style={{ rotateX, rotateY }} className="h-full w-full [transform-style:preserve-3d]">
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 17 }}
            className="relative h-full w-full rounded-[24px] [transform-style:preserve-3d]"
          >
            <span className="absolute inset-0 rounded-[inherit] [backface-visibility:hidden]">
              <CardFront card={card} big eager sizes="560px" />
            </span>
            <CardBack card={card} work={work} onOpenWork={onOpenWork} onClose={onClose} linkRef={linkRef} />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// The first screen: the whole deck dealt onto a dark table. Throw the cards
// around, or click one to pick it up.
export default function CardTable({ onPick, onOpenWork, findWork }) {
  const tableRef = useRef(null);
  const dragged = useRef(false);
  const pending = useRef(null);
  const touch = useCoarse();
  const [order, setOrder] = useState(() => CARDS.map((_, i) => i));
  const [deal, setDeal] = useState(0);
  const [moved, setMoved] = useState(false);
  const [open, setOpen] = useState(null);
  const card = open === null ? null : CARDS[open];
  const close = useCallback(() => setOpen(null), []);

  return (
    <section ref={tableRef} aria-label="Introduction" className="relative overflow-hidden pb-24">
      <div className="px-5 pt-6 text-center sm:pt-10">
        <h1 className="text-[clamp(64px,8.8vw,132px)] font-bold leading-[0.92] tracking-[-0.06em] text-white">Satya Sai</h1>
        <p className="mx-auto mt-5 max-w-[540px] text-[17px] leading-[1.45] text-[#B9BABF] [text-wrap:balance] sm:text-[20px]">
          I design products, write the frontend and put AI inside them. Pick a card.
        </p>
      </div>

      <ul key={deal} className="[--w:min(37vw,150px)] md:[--w:min(17.5vw,246px)] relative mx-auto mt-12 h-[430px] md:mt-14 md:h-[clamp(260px,29vw,430px)]">
        {CARDS.map((c, i) => (
          <li
            key={c.id}
            style={{ ...SPOTS[i], zIndex: order.indexOf(i) + 1 }}
            className="card-deal absolute left-[calc(50%+var(--px))] top-[calc(50%+var(--py))] h-0 w-0 md:left-[calc(50%+var(--dx))] md:top-[calc(50%+var(--dy))]"
          >
            <motion.button
              type="button"
              aria-label={`${c.name}. Turn the card over`}
              aria-haspopup="dialog"
              // On touch screens a card only slides sideways, so the page still scrolls.
              drag={touch ? "x" : true}
              dragConstraints={tableRef}
              dragElastic={0.2}
              dragTransition={{ power: 0.18, timeConstant: 180 }}
              onDragStart={() => {
                dragged.current = true;
                setMoved(true);
                setOrder((o) => [...o.filter((k) => k !== i), i]);
              }}
              onDragEnd={() => setTimeout(() => (dragged.current = false), 50)}
              onClick={() => {
                if (dragged.current) return;
                setOpen(i);
                onPick(c);
              }}
              whileDrag={{ scale: 1.07 }}
              className="group absolute left-0 top-0 aspect-[100/142] w-[var(--w)] cursor-grab outline-none active:cursor-grabbing"
              style={{ marginLeft: "calc(var(--w) / -2)", marginTop: "calc(var(--w) * -0.71)" }}
            >
              <span
                className={`relative block h-full w-full rotate-[var(--pr)] rounded-[16px] shadow-[0_24px_40px_-14px_rgba(0,0,0,0.7)] transition-[transform,opacity] duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-focus-visible:ring-4 group-focus-visible:ring-white/70 md:rotate-[var(--dr)] lg:rounded-[20px] [@media(hover:hover)]:group-hover:-translate-y-6 [@media(hover:hover)]:group-hover:rotate-0 ${open === i ? "opacity-0" : ""}`}
              >
                <CardFront card={c} eager sizes="(max-width: 768px) 260px, 380px" />
              </span>
            </motion.button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => {
          setDeal((d) => d + 1);
          setOrder(CARDS.map((_, i) => i));
          setMoved(false);
        }}
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 rounded-full border border-white/25 px-4 py-2 text-[14px] font-medium text-white outline-none transition-opacity hover:border-white focus-visible:ring-2 focus-visible:ring-white ${moved ? "opacity-100" : "invisible opacity-0"}`}
      >
        Deal again
      </button>

      {/* The case study opens once the card is down, so only one layer locks
          the page at a time. */}
      <AnimatePresence
        onExitComplete={() => {
          const work = pending.current;
          pending.current = null;
          if (work) setTimeout(() => onOpenWork(work), 0);
        }}
      >
        {card && (
          <PickedCard
            key={card.id}
            card={card}
            work={card.work ? findWork(card.work) : null}
            onClose={close}
            onOpenWork={(e, work) => {
              if (!isPlainClick(e)) return;
              e.preventDefault();
              pending.current = work;
              close();
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
