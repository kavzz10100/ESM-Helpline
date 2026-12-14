/**
 * Full-width page banners & feature visuals. Swap `src` for a dedicated photo any time
 * (drop the file in /public/banners and point to it here).
 * `position` is the CSS object-position crop used so subjects stay clearly framed on the right.
 */
export const banners = {
  services: {
    src: "/banners/login-veteran.webp",
    position: "70% 24%",
    alt: "Senior Indian Armed Forces veteran and spouse reviewing pension and welfare guides with a coordinator",
  },
  blog: {
    src: "/banners/document-checklist.webp",
    position: "60% 50%",
    alt: "Veteran service discharge book, checklist folder, and reading glasses on a desk",
  },
  about: {
    src: "/banners/about-veterans.webp",
    position: "72% 24%",
    alt: "Senior Indian Armed Forces veterans conversing warmly with a family member at a veteran welfare centre",
  },
  contact: {
    src: "/banners/contact-desk.webp",
    position: "70% 24%",
    alt: "Indian veteran welfare helpdesk advisor assisting a senior veteran with pension documents",
  },
  faqs: {
    src: "/FAQ.webp",
    position: "56% 45%",
    alt: "Open FAQ handbook and desk keyboard for ex-servicemen welfare guidance",
  },
  track: {
    src: "/banners/track-status.webp",
    position: "68% 50%",
    alt: "Open defence service pension register, brass fountain pen, and olive document folder on a green desk",
  },
  state: {
    src: "/state.webp",
    position: "64% 52%",
    alt: "Olive leather ledger, antique brass compass, and map of India on a desk mat",
  },
  veteranJobs: {
    src: "/banners/veteran-jobs.webp",
    position: "50% 20%",
    alt: "Indian Armed Forces veteran leader in smart attire inside a modern operations workplace",
  },
  echsLocator: {
    src: "/banners/echs-locator.webp",
    position: "50% 25%",
    alt: "Doctor consulting respectfully with a senior Indian veteran couple at a modern healthcare clinic",
  },
  welfareUpdates: {
    src: "/banners/welfare-updates.webp",
    position: "50% 50%",
    alt: "Official defence welfare circulars, brass paperweight, and folders on a wooden desk",
  },
  eligibilityChecker: {
    src: "/banners/eligibility-checker.webp",
    position: "50% 25%",
    alt: "Indian military veteran and spouse calmly reviewing welfare scheme guides and tablet together",
  },
  documentChecklist: {
    src: "/banners/document-checklist.webp",
    position: "50% 50%",
    alt: "Service discharge book, organized checklist folder, and reading glasses on a warm desk",
  },
} as const;

export type BannerKey = keyof typeof banners;
