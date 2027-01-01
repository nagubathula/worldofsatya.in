import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A stray package-lock.json in the user's home folder makes Next guess that
  // folder as the workspace root, and Turbopack then watches all of it.
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
  async redirects() {
    return [
      // The design portfolio PDF lives in public/portfolio.pdf
      { source: "/portfolio", destination: "/portfolio.pdf", permanent: false },
      { source: "/resume", destination: "/satya-sai-nagubathula-resume.pdf", permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "(?:lab|labs|uilab)\\..*" }],
          destination: "/ui",
        },
        {
          source: "/:first((?!ui$|api$|_next$)[^./]+)/:rest*",
          has: [{ type: "host", value: "(?:lab|labs|uilab)\\..*" }],
          destination: "/ui/:first/:rest*",
        },
      ],
    };
  },
};

export default nextConfig;
