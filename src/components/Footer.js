"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SPRING } from "@/lib/motion";
import Magnetic from "./Magnetic";

const MotionLink = motion.create(Link);

// The way round the site, for whoever reaches the bottom of a page.
const siteLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Works", href: "/works" },
  { label: "Gallery", href: "/gallery" },
  { label: "Resume", href: "/resume", file: true },
];

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      <div className="py-16 sm:py-24 px-4 sm:px-8 max-w-3xl mx-auto w-full flex flex-col items-center justify-center text-center">
        <div suppressHydrationWarning>
          <Magnetic max={16} strength={0.12}>
          <motion.a
            href="mailto:nagubathula.satyasai@gmail.com"
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="inline-block text-5xl sm:text-7xl md:text-8xl font-sans font-semibold text-ink tracking-[-0.04em]"
          >
            <span className="sr-only">Let&apos;s Talk.</span>
            <span aria-hidden="true" className="flex">
              {"Let's Talk.".split("").map((ch, i) => (
                <span key={i} className="relative inline-block overflow-hidden">
                  <motion.span
                    variants={{ rest: { y: 0 }, hover: { y: "-100%" } }}
                    transition={{ duration: 0.22, ease: "easeInOut", delay: i * 0.02 }}
                    className="inline-block"
                  >
                    {ch === " " ? " " : ch}
                  </motion.span>
                  <motion.span
                    variants={{ rest: { y: 0 }, hover: { y: "-100%" } }}
                    transition={{ duration: 0.22, ease: "easeInOut", delay: i * 0.02 }}
                    className="absolute left-0 top-full inline-block text-[#0071e3]"
                  >
                    {ch === " " ? " " : ch}
                  </motion.span>
                </span>
              ))}
            </span>
          </motion.a>
          </Magnetic>
        </div>
        
        {/* Subtle Minimal Apple Divider */}
        <div className="w-full h-px bg-black/[0.06] my-10 sm:my-14" />

        <nav aria-label="Site" className="mb-6 flex flex-wrap justify-center gap-1 sm:mb-8 sm:gap-2">
          {siteLinks.map(({ label, href, file }) => {
            // /resume is a PDF, so it needs a plain link, not a page change.
            const Anchor = file ? motion.a : MotionLink;
            return (
            <Magnetic key={label} max={6}>
            <Anchor
              href={href}
              {...(file && { target: "_blank", rel: "noopener noreferrer" })}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={SPRING.press}
              className="px-2 sm:px-3 py-1.5 rounded-full text-sm sm:text-base font-medium text-ink hover:bg-black/[0.04] transition-colors select-none"
            >
              {label}
            </Anchor>
            </Magnetic>
            );
          })}
        </nav>

        <div className="w-full flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm font-sans text-ink-muted" suppressHydrationWarning>
          <p>© {new Date().getFullYear()} Satya Sai Nagubathula</p>
          <div className="flex gap-2 sm:gap-3 mt-4 md:mt-0" suppressHydrationWarning>
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/satyasainagubathula" },
              { label: "Medium", href: "https://hippogriff.medium.com" },
              { label: "Email", href: "mailto:nagubathula.satyasai@gmail.com" },
              { label: "WhatsApp", href: "https://wa.me/918499888133" },
            ].map((link) => (
              <Magnetic key={link.label} max={6}>
              <motion.a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING.press}
                className="px-3 py-1 rounded-full text-ink-muted hover:text-ink hover:bg-black/[0.04] transition-colors select-none"
              >
                {link.label}
              </motion.a>
              </Magnetic>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
