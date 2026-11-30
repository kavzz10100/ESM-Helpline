import { abs, site } from "./site";
import type { Service } from "./services";
import type { Article } from "./articles";

export const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: abs("/logo.png"),
  description: site.description,
  foundingDate: String(site.founded),
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Polur",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  ...(site.contact.email || site.contact.phone
    ? {
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          ...(site.contact.phone && { telephone: site.contact.phone }),
          ...(site.contact.email && { email: site.contact.email }),
          availableLanguage: ["en", "hi", "ta"],
        },
      }
    : {}),
  sameAs: Object.values(site.social).filter(Boolean),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${site.url}/services?q={search_term_string}`,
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
    name: site.name,
    url: site.url,
    logo: abs("/logo.png"),
  },
  serviceType: "Guidance and assistance (independent veteran welfare, not a government service)",
});

export const articleLd = (a: Article, imagePath?: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  datePublished: a.published,
  dateModified: a.updated ?? a.published,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": abs(`/blog/${a.slug}`),
  },
  image: abs(imagePath ?? "/logo.png"),
  author: {
    "@type": "Organization",
    name: site.name,
    url: site.url,
  },
  publisher: {
    "@type": "Organization",
    name: site.name,
    url: site.url,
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
    name: site.name,
    url: site.url,
  },
  ...(breadcrumbs
    ? {
        breadcrumb: breadcrumbLd(breadcrumbs),
      }
    : {}),
});
