import { abs, CONTACT, DESCRIPTION, SITE_NAME, SITE_URL, site } from "./site";
import type { Service } from "./services";
import type { Article } from "./articles";

const sameAsList = Object.values(site.social).filter(Boolean) as string[];

export const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: abs("/logo.png"),
  founder: {
    "@type": "Person",
    name: "Hony. Naib Subedar Mathialagan K (Retd.)",
  },
  description: `${DESCRIPTION} ${SITE_NAME} is an independent, non-government initiative for Indian ex-servicemen and their families.`,
  disambiguatingDescription:
    "An independent assistance initiative for Indian Army, Navy, Air Force, and CAPF/CRPF ex-servicemen and families, not a government department or official authority.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Polur",
    addressRegion: "Tiruvannamalai, Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  ...(CONTACT.email || CONTACT.phone
    ? {
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          ...(CONTACT.phone && { telephone: CONTACT.phone }),
          ...(CONTACT.email && { email: CONTACT.email }),
          availableLanguage: ["en", "hi", "ta"],
        },
      }
    : {}),
  ...(sameAsList.length > 0 ? { sameAs: sameAsList } : {}),
};

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  url: SITE_URL,
  image: abs("/og-image.png"),
  description: `${DESCRIPTION} Guidance desk operating from Polur, Tiruvannamalai, Tamil Nadu for veterans across India.`,
  founder: {
    "@type": "Person",
    name: "Hony. Naib Subedar Mathialagan K (Retd.)",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.address,
    addressLocality: "Polur",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  ...(CONTACT.phone ? { telephone: CONTACT.phone } : {}),
  ...(CONTACT.email ? { email: CONTACT.email } : {}),
  ...(CONTACT.hours ? { openingHours: CONTACT.hours } : {}),
  ...(sameAsList.length > 0 ? { sameAs: sameAsList } : {}),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/services?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const serviceLd = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  description: s.metaDescription,
  url: abs(`/services/${s.slug}`),
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  provider: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: abs("/logo.png"),
  },
  serviceType: "Independent ex-servicemen welfare guidance (non-government initiative)",
});

export const articleLd = (
  a: Pick<Article, "slug" | "title" | "description" | "published" | "updated">,
  imagePath?: string,
  basePath = "/blog"
) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  datePublished: a.published,
  dateModified: a.updated ?? a.published,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": abs(`${basePath}/${a.slug}`),
  },
  image: abs(imagePath ?? "/og-image.png"),
  author: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: abs("/logo.png"),
    },
  },
  inLanguage: "en-IN",
});

export const webPageLd = ({
  name,
  description,
  path,
  breadcrumbs,
}: {
  name: string;
  description: string;
  path: string;
  breadcrumbs?: { name: string; path: string }[];
}) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name,
  description,
  url: abs(path),
  inLanguage: "en-IN",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  ...(breadcrumbs
    ? {
        breadcrumb: breadcrumbLd(breadcrumbs),
      }
    : {}),
});
