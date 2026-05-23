import type { NextConfig } from "next";
import path from "path";

const stub = (name: string) =>
  path.join(import.meta.dirname, "src/stubs/empty-module.ts");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.loca.lt", "banyang.s7.tunnelfrp.com", "localhost", "127.0.0.1"],
  outputFileTracingRoot: import.meta.dirname,
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@react-native-async-storage/async-storage": stub("async-storage"),
      "@farcaster/mini-app-solana": stub("farcaster"),
    };
    return config;
  },
};

export default nextConfig;
