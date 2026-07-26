import { siteConfig } from "./site-config";

export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    image: `${siteConfig.domain}/og-image.jpg`,
    url: siteConfig.domain,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Miami",
      addressRegion: "FL",
      postalCode: "33128",
      addressCountry: "US",
    },
    servesCuisine: "Seafood",
    priceRange: "$$",
    sameAs: ([siteConfig.social.facebook, siteConfig.social.instagram] as string[]).filter(
      (s) => s !== "Not publicly available"
    ),
  };
}
