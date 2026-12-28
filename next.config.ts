import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in `out/`, deployable to any static host (see docs/adr/0001).
  output: "export",
  // Two root layouts (/ and /fr) need a standalone 404 document.
  experimental: { globalNotFound: true },
};

export default nextConfig;
