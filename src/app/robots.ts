import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin",
          "/admin/",
          "/dashboard",
          "/dashboard/",
          "/track",
          "/track/",
          "/request",
          "/request/",
          "/login",
          "/login/",
          "/register",
          "/register/",
          "/forgot-password",
          "/reset-password",
          "/verify-otp",
          "/auth/",
        ],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
