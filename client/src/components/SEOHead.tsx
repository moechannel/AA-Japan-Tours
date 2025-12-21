import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  structuredData?: object;
}

export function SEOHead({
  title = "AA Japan Tours - Private Driver & Custom Travel Planner in Tokyo",
  description = "Experience Japan with luxury private vehicles and English-speaking guides. Custom itineraries for Tokyo, Kyoto, Osaka, Mount Fuji, and more.",
  keywords = "Japan travel, Tokyo tours, private driver Japan, English guide Japan, luxury travel Japan, custom Japan itinerary, Kyoto tours, Mount Fuji day trip",
  canonicalUrl,
  ogImage,
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:type", "website", true);
    updateMetaTag("twitter:title", title, true);
    updateMetaTag("twitter:description", description, true);

    if (ogImage) {
      updateMetaTag("og:image", ogImage, true);
      updateMetaTag("twitter:image", ogImage, true);
    }

    if (canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    }

    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement("script");
        script.setAttribute("type", "application/ld+json");
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }

    return () => {
      document.title = "AA Japan Tours";
    };
  }, [title, description, keywords, canonicalUrl, ogImage, structuredData]);

  return null;
}

export const defaultStructuredData = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "AA Japan Tours",
  "description": "Premium private driver and custom travel planning service in Tokyo, Japan.",
  "url": "https://aajapantours.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Tokyo",
    "addressCountry": "JP"
  },
  "priceRange": "$$$$",
  "sameAs": [
    "https://www.instagram.com/aa_japantours/",
    "https://x.com/aa_japantours"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "email": "rsv@air-atokyo.com",
    "availableLanguage": ["English", "Japanese"]
  }
};
