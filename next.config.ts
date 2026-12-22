import type { NextConfig } from "next";

// Site 100 % statique : `bun run build` écrit tout dans out/, à déposer sur n'importe quel hébergement.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
