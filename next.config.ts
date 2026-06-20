import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  eslint: {
    // Disable ESLint during production builds since we are running lint checks as a separate task
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Ignore build errors if third-party types have mismatches with React 19 types
    ignoreBuildErrors: true,
  }
};

export default nextConfig;

