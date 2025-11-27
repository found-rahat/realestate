import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverComponentsExternalPackages: [
      "@prisma/client",
      "bcryptjs",
      "jose",
      "nodemailer",
    ],
  },
  images: {
    unoptimized: true, // disable next/image optimizer to bypass image validation
  },
};

export default nextConfig;
