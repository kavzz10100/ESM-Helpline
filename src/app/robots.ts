import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const isPreviewDeploy = Boolean(
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
  );

  if (isPreviewDeploy) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/api",
          "/login",
          "/register",
          "/forgot-password",
          "/verify-otp",
          "/reset-password",
          "/track",
          "/profile",
          "/dashboard",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
