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
  { src: "/G1.webp", alt: "Indian Army infantry soldiers in ceremonial formation" },
  { src: "/G2.webp", alt: "Indian Navy guided missile destroyer executing operations at sea" },
  { src: "/G3.webp", alt: "Indian Air Force multi-role fighter aircraft soaring in formation flight" },
];
