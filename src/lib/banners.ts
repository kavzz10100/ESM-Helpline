/**
 * Full-width page banners & feature visuals. Swap `src` for a dedicated photo any time
 * (drop the file in /public/banners and point to it here).
 * `position` is the CSS object-position crop used on wide screens.
 */
export const banners = {
  services: { src: "/army.png", position: "50% 62%", alt: "Indian Army personnel in uniform" },
  blog: { src: "/navy.png", position: "50% 58%", alt: "Indian Navy vessel at sea" },
  about: { src: "/AirForce.png", position: "50% 30%", alt: "Indian Air Force aircraft in flight" },
  contact: { src: "/navy.png", position: "50% 10%", alt: "Indian Navy maritime support" },
  faqs: { src: "/navy.png", position: "50% 10%", alt: "Indian Navy maritime support" },
  track: { src: "/AirForce.png", position: "55% 68%", alt: "Indian Air Force operations" },
  state: { src: "/map.png", position: "50% 45%", alt: "State-wise Indian veteran welfare map" },
  veteranJobs: {
    src: "/banners/veteran-jobs.jpg",
    position: "50% 20%",
    alt: "Indian Armed Forces veteran leader in smart attire inside a modern operations workplace",
  },
  echsLocator: {
    src: "/banners/echs-locator.jpg",
    position: "50% 25%",
    alt: "Doctor consulting respectfully with a senior Indian veteran couple at a modern healthcare clinic",
  },
  welfareUpdates: {
    src: "/banners/welfare-updates.jpg",
    position: "50% 50%",
    alt: "Official defence welfare circulars, brass paperweight, and folders on a wooden desk",
  },
  eligibilityChecker: {
    src: "/banners/eligibility-checker.jpg",
    position: "50% 25%",
    alt: "Indian military veteran and spouse calmly reviewing welfare scheme guides and tablet together",
  },
  documentChecklist: {
    src: "/banners/document-checklist.jpg",
    position: "50% 50%",
    alt: "Service discharge book, organized checklist folder, and reading glasses on a warm desk",
  },
} as const;

export type BannerKey = keyof typeof banners;
