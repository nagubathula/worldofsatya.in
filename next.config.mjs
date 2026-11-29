/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // The design portfolio PDF lives in public/portfolio.pdf
      { source: "/portfolio", destination: "/portfolio.pdf", permanent: false },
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
