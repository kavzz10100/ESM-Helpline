const env = (v?: string) => (v && v.trim() ? v.trim() : undefined);

export const site = {
  name: "ESM Helpline",
  tagline: "Your Welfare, Our Mission.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://exarmyhelpline.vercel.app").replace(/\/$/, ""),
  description:
    "Guidance for Indian ex-servicemen and families on defence pensions, life certificates, family pension, ECHS cards and welfare formalities.",
  // Leave env vars empty until the helpline owner confirms them. Empty values are hidden in the UI.
  contact: {
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    whatsapp: env(process.env.NEXT_PUBLIC_CONTACT_WHATSAPP),
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "exarmyhelplineplr@gmail.com",
    address: env(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
    hours: env(process.env.NEXT_PUBLIC_OFFICE_HOURS),
  },
  social: {
    Facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    YouTube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    Instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ?? "https://www.instagram.com/exarmyhelplineplr?igsh=MXhkeDE1eGJkZjE0bQ%3D%3D",
    "WhatsApp Group": env(process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL) ?? "https://chat.whatsapp.com/ElVS9NdgzH7ICcDN0qOUGA",
  } as Record<string, string | undefined>,
  googleVerification: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  founded: 2022, // from the existing website's "History" slide; owner to confirm
};

export const abs = (path: string) => `${site.url}${path}`;
