import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite consumir o pacote de tipos compartilhado do monorepo.
  transpilePackages: ["@factory-copilot/shared"],
};

export default nextConfig;
