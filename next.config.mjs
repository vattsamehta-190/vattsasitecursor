import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Avoid picking parent folder lockfile as monorepo root (e.g. ~/package-lock.json)
  outputFileTracingRoot: path.join(__dirname),
  // The private closet reads these files at run time.
  outputFileTracingIncludes: { "/closet/**": ["./content/closet/**"] },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
