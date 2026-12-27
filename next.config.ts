import type { NextConfig } from "next";

// Export statique : le site est un simple dossier de fichiers, hébergeable partout.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
