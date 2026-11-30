/**
 * Owner-supplied content shown on the homepage and About page.
 * Add verified statistics, consented testimonials and authorised photos before publishing them.
 */
export type Stat = { label: string; value: string; source: string };
export type Testimonial = { quote: string; name: string; context: string; consentRecorded: true };
export type GalleryItem = { src: string; alt: string; caption?: string };

export const verifiedStats: Stat[] = [];
export const testimonials: Testimonial[] = [];
export const gallery: GalleryItem[] = [
  { src: "/G1.jpeg", alt: "Indian Army infantry soldiers in ceremonial formation" },
  { src: "/G2.jpeg", alt: "Indian Navy guided missile destroyer executing operations at sea" },
  { src: "/G3.jpeg", alt: "Indian Air Force multi-role fighter aircraft soaring in formation flight" },
];
export const founder: { name: string; role: string; bio: string; photo?: string } | null = {
  name: "K Mathialagan",
  role: "Army Veteran & Welfare Specialist",
  bio: "Based in Polur, Tiruvannamalai, K Mathialagan is an ex-Army veteran dedicated to supporting fellow veterans through the Ex-Army Helpline and helping them find the assistance and guidance they need.",
};
