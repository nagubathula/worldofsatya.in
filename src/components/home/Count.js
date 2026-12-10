"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

// A number that counts up the first time it scrolls into view. Prefixes and
// suffixes (₹, +, %, L) stay put; only the digits run.
export default function Count({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  useEffect(() => {
    const el = ref.current;
    const match = String(value).match(/^(\D*)([\d,]*\.?\d+)(.*)$/);
    if (!el || !match || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, before, digits, after] = match;
    const target = parseFloat(digits.replace(/,/g, ""));
    const decimals = (digits.split(".")[1] || "").length;
    const fmt = (n) => before + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + after;
    const controls = animate(0, target, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (n) => (el.textContent = fmt(n)) });
    return () => {
      controls.stop();
      el.textContent = value;
    };
  }, [inView, value]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
