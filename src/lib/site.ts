const env = (v?: string) => (v && v.trim() ? v.trim() : undefined);

export const SITE_NAME = "ESM Network";

export const SITE_URL = (
  env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://esm-helpline-portal.vercel.app"
).replace(/\/+$/, "");

export const TAGLINE = "We Support Our Veterans.";

export const DESCRIPTION =
  "Independent guidance for Indian ex-servicemen and Veer Naris: SPARSH pension, Digital Life Certificate, family pension, ECHS card and state Sainik Board directory.";

export const CONTACT = {
  phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "+918279961607",
  phoneDisplay: env(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "8279961607",
  whatsapp: env(process.env.NEXT_PUBLIC_CONTACT_WHATSAPP) ?? "918279961607",
  whatsappDisplay: "8279961607",
  whatsappGroupUrl:
    env(process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL) ??
    "https://chat.whatsapp.com/ElVS9NdgzH7ICcDN0qOUGA",
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "exarmyhelplineplr@gmail.com",
  address:
    env(process.env.NEXT_PUBLIC_CONTACT_ADDRESS) ??
    "Polur, Tiruvannamalai District, Tamil Nadu, India",
  hours: env(process.env.NEXT_PUBLIC_OFFICE_HOURS),
};

export const site = {
  name: SITE_NAME,
  tagline: TAGLINE,
  url: SITE_URL,
  description: DESCRIPTION,
  contact: CONTACT,
  social: {
    Facebook:
      env(process.env.NEXT_PUBLIC_FACEBOOK_URL) ??
      "https://www.facebook.com/profile.php?id=61596986825772",
    Instagram:
      env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ??
      "https://www.instagram.com/exarmyhelplineplr/",
    YouTube: env(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    "WhatsApp Group":
      env(process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL) ??
      "https://chat.whatsapp.com/ElVS9NdgzH7ICcDN0qOUGA",
  } as Record<string, string | undefined>,
  googleVerification: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
};

export const abs = (path: string) => `${site.url}${path}`;
