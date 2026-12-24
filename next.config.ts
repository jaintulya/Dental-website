import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  devIndicators: false,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default config;
