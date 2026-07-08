import type { SiteConfig } from "./defaultContent";

export function personSchema(siteConfig: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.company,
      url: siteConfig.companyUrl,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    email: siteConfig.email,
    telephone: siteConfig.phone.replace(/\s/g, ""),
    sameAs: [siteConfig.linkedin, siteConfig.facebook, siteConfig.instagram],
    knowsAbout: [
      "SEO",
      "Technical SEO",
      "Entity SEO",
      "Topical Authority",
      "AEO",
      "GEO",
      "AI Automation",
      "WordPress Development",
      "E-commerce Optimization",
    ],
  };
}

export function organizationSchema(siteConfig: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.company,
    url: siteConfig.companyUrl,
    founder: {
      "@type": "Person",
      name: siteConfig.name,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
  };
}

export function breadcrumbSchema(siteConfig: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
    ],
  };
}
