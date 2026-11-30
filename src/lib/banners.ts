/**
 * Full-width page banners. Swap `src` for a dedicated photo any time
 * (drop the file in /public/banners and point to it here).
 * `position` is the CSS object-position crop used on wide screens.
 */
export const banners = {
  services: { src: "/army.png", position: "50% 62%" },
  blog: { src: "/navy.png", position: "50% 58%" },
  about: { src: "/AirForce.png", position: "50% 30%" },
  contact: { src: "/navy.png", position: "50% 10%" },
  faqs: { src: "/navy.png", position: "50% 10%" },
  track: { src: "/AirForce.png", position: "55% 68%" },
  state: { src: "/map.png", position: "50% 45%" },
} as const;

export type BannerKey = keyof typeof banners;
