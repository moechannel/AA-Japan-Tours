import type { Express } from "express";
import { storage } from "./storage";

export function registerSEORoutes(app: Express) {
  // robots.txt
  app.get("/robots.txt", (_req, res) => {
    const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://aajapantours.com/sitemap.xml
`;
    res.type("text/plain").send(robotsTxt);
  });

  // sitemap.xml
  app.get("/sitemap.xml", async (_req, res) => {
    try {
      const baseUrl = "https://aajapantours.com";
      const posts = await storage.getPublishedBlogPosts();
      
      const staticPages = [
        { url: "/", priority: "1.0", changefreq: "weekly" },
        { url: "/about", priority: "0.8", changefreq: "monthly" },
        { url: "/blogs", priority: "0.9", changefreq: "daily" },
        { url: "/destinations", priority: "0.8", changefreq: "monthly" },
        { url: "/travel-agents", priority: "0.7", changefreq: "monthly" },
      ];

      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

      // Static pages
      for (const page of staticPages) {
        sitemap += `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
      }

      // Blog posts
      for (const post of posts) {
        const lastmod = post.publishedAt 
          ? new Date(post.publishedAt).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0];
        
        sitemap += `  <url>
    <loc>${baseUrl}/blogs/${post.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
`;
      }

      sitemap += `</urlset>`;

      res.type("application/xml").send(sitemap);
    } catch (error) {
      console.error("Error generating sitemap:", error);
      res.status(500).send("Error generating sitemap");
    }
  });

  // Structured data endpoint for the homepage
  app.get("/api/structured-data", (_req, res) => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "name": "AA Japan Tours",
      "description": "Premium private driver and custom travel planning service in Tokyo, Japan. Luxury vehicles, English-speaking guides, and personalized itineraries.",
      "url": "https://aajapantours.com",
      "logo": "https://aajapantours.com/logo.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Tokyo",
        "addressCountry": "JP"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "35.6762",
        "longitude": "139.6503"
      },
      "priceRange": "$$$$",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      "sameAs": [
        "https://www.instagram.com/aa_japantours/",
        "https://x.com/aa_japantours"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "rsv@air-atokyo.com",
        "availableLanguage": ["English", "Japanese"]
      },
      "areaServed": {
        "@type": "Country",
        "name": "Japan"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Travel Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Private Vehicle Service",
              "description": "Luxury van, mini bus, and large coach transportation with professional drivers"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "English-Speaking Guides",
              "description": "Professional tour guides fluent in English for personalized experiences"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Itinerary Planning",
              "description": "Tailored travel plans for Tokyo, Kyoto, Osaka, Mount Fuji, and more"
            }
          }
        ]
      }
    };

    res.json(structuredData);
  });
}
