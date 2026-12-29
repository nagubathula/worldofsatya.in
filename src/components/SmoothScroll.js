"use client";

import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      lenis.scrollTo(target, { offset: -96, immediate: true });
    } else {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={{ lerp: 0.14, smoothWheel: true }}>
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}
