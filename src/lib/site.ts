const env = (v?: string) => (v && v.trim() ? v.trim() : undefined);

export const SITE_URL = (
  env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://esm-helpline-portal.vercel.app"
).replace(/\/+$/, "");

export const site = {
  name: "ESM Helpline Polur",
  tagline: "Your Welfare, Our Mission.",
  url: SITE_URL,
  description:
    "Guidance for Indian Army, Navy, Air Force, and CAPF/CRPF ex-servicemen and families on defence pensions, life certificates, family pension, ECHS cards and welfare formalities.",
  // Leave env vars empty until the helpline owner confirms them. Empty values are hidden in the UI.
  contact: {
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    whatsapp: env(process.env.NEXT_PUBLIC_CONTACT_WHATSAPP),
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    address: env(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
    hours: env(process.env.NEXT_PUBLIC_OFFICE_HOURS),
  },
  social: {
    Facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    YouTube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    Instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    "WhatsApp Group": env(process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL),
  } as Record<string, string | undefined>,
  googleVerification: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
};

export const abs = (path: string) => `${site.url}${path}`;
