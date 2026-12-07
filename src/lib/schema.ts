import type { CollectionEntry } from "astro:content";

export function articleSchema(post: CollectionEntry<"blog">, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.data.seoTitle || post.data.title,
    description: post.data.seoDescription || post.data.description,
    image: post.data.heroImage ? new URL(post.data.heroImage, url).href : undefined,
    datePublished: post.data.date.toISOString(),
    author: { "@type": "Organization", name: "Concept Photography" },
    mainEntityOfPage: url,
  };
}

// Gallery is one flat page (bento grid + lightbox), not per-delivery
// subpages — so this describes the whole /gallery page as a single
// ImageGallery, listing every photo in it.
export function gallerySchema(photos: CollectionEntry<"portfolio-photos">[], url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Concept Photography — Showcase Gallery",
    url,
    image: photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: photo.data.image,
      caption: photo.data.altText || undefined,
    })),
  };
}

interface BusinessInfo {
  name: string;
  logoUrl: string;
  phone: string;
  email: string;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  latitude?: number;
  longitude?: number;
  openingHours: { days: string; opens: string; closes: string }[];
  sameAs: string[];
}

export function localBusinessSchema(business: BusinessInfo, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    image: business.logoUrl,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      addressLocality: business.city,
      addressRegion: business.state,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    ...(business.latitude != null && business.longitude != null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: business.latitude,
            longitude: business.longitude,
          },
        }
      : {}),
    openingHoursSpecification: (business.openingHours || []).map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: business.sameAs || [],
    url,
  };
}
