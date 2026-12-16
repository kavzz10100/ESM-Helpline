import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  transpilePackages: ["framer-motion", "motion-dom", "motion-utils"],
  webpack: (config, { dev }) => {
    if (dev) {
      // Avoid stale Windows disk webpack cache across dev restarts causing undefined client module factories
      config.cache = { type: "memory" };
    }
    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      {
        source: "/blog/life-certificate-for-defence-pensioners",
        destination: "/blog/life-certificate-assistance",
        permanent: true,
      },
      {
        source: "/blog/after-a-pensioners-death-first-steps-for-families",
        destination: "/blog/death-report-assistance",
        permanent: true,
      },
      {
        source: "/blog/echs-membership-basics",
        destination: "/blog/new-echs-card-application",
        permanent: true,
      },
      {
        source: "/services/sparsh-pension-guidance",
        destination: "/services/sparsh-ppo-guidance",
        permanent: true,
      },
      {
        source: "/services/digital-life-certificate",
        destination: "/services/life-certificate",
        permanent: true,
      },
      {
        source: "/services/family-pension",
        destination: "/services/initiate-family-pension",
        permanent: true,
      },
      {
        source: "/services/echs-card-assistance",
        destination: "/services/echs-card",
        permanent: true,
      },
      {
        source: "/services/records-correction",
        destination: "/services/name-dob-correction-nok",
        permanent: true,
      },
      {
        source: "/state-wise-welfare",
        destination: "/welfare",
        permanent: true,
      },
      {
        source: "/state-wise-welfare/:state",
        destination: "/welfare/:state",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
