import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Calendar, User, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "ultimate-tokyo-food-guide",
    title: "The Ultimate Tokyo Food Guide: From Michelin Stars to Street Eats",
    excerpt: "Discover the best culinary experiences in Tokyo, from world-renowned Michelin-starred restaurants to hidden ramen shops tucked away in quiet alleyways.",
    coverImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-15",
    category: "Food & Dining"
  },
  {
    id: 2,
    slug: "cherry-blossom-viewing-guide",
    title: "Cherry Blossom Season 2026: Best Viewing Spots and Timing",
    excerpt: "Plan your perfect hanami experience with our comprehensive guide to Japan's cherry blossom season, including peak bloom forecasts and secret viewing locations.",
    coverImage: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-10",
    category: "Seasonal"
  },
  {
    id: 3,
    slug: "kyoto-temple-walking-tour",
    title: "Kyoto's Most Beautiful Temples: A Walking Tour Itinerary",
    excerpt: "Experience the serene beauty of Kyoto's ancient temples with this carefully curated walking route, perfect for first-time visitors and returning travelers alike.",
    coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-08",
    category: "Culture"
  },
  {
    id: 4,
    slug: "mount-fuji-day-trip",
    title: "Mount Fuji Day Trip: Everything You Need to Know",
    excerpt: "Your complete guide to visiting Japan's iconic mountain, including the best viewpoints, seasonal considerations, and insider tips for photography.",
    coverImage: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-05",
    category: "Nature"
  },
  {
    id: 5,
    slug: "japanese-tea-ceremony-guide",
    title: "Understanding the Japanese Tea Ceremony: A Cultural Deep Dive",
    excerpt: "Learn about the rich history and profound meaning behind Japan's traditional tea ceremony, and how to experience it authentically during your visit.",
    coverImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-01",
    category: "Culture"
  },
  {
    id: 6,
    slug: "osaka-street-food-adventure",
    title: "Osaka Street Food Adventure: Dotonbori and Beyond",
    excerpt: "Explore Osaka's legendary food scene with this guide to the best street food, from takoyaki to okonomiyaki, in Japan's kitchen capital.",
    coverImage: "https://images.unsplash.com/photo-1590559899731-a382cb8faa20?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-28",
    category: "Food & Dining"
  },
  {
    id: 7,
    slug: "onsen-etiquette-guide",
    title: "Japanese Onsen Etiquette: Your Complete Guide to Hot Spring Bathing",
    excerpt: "Everything you need to know about visiting Japanese hot springs, from proper etiquette to the best onsen towns for a relaxing getaway.",
    coverImage: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-25",
    category: "Wellness"
  },
  {
    id: 8,
    slug: "tokyo-shopping-districts",
    title: "Tokyo Shopping Guide: From Luxury Brands to Vintage Finds",
    excerpt: "Navigate Tokyo's diverse shopping districts like a local, from the high-end boutiques of Ginza to the quirky vintage stores of Shimokitazawa.",
    coverImage: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-20",
    category: "Shopping"
  },
  {
    id: 9,
    slug: "traveling-with-kids-japan",
    title: "Family Travel in Japan: Tips for Visiting with Children",
    excerpt: "Make your family trip to Japan unforgettable with our guide to kid-friendly activities, accommodations, and practical tips for traveling with little ones.",
    coverImage: "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-15",
    category: "Family Travel"
  },
  {
    id: 10,
    slug: "japanese-festivals-calendar",
    title: "Japan's Must-See Festivals: A Year-Round Calendar",
    excerpt: "From the snow festivals of Hokkaido to the summer fireworks of Tokyo, discover Japan's most spectacular matsuri and when to experience them.",
    coverImage: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-10",
    category: "Events"
  }
];

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="container px-4 md:px-6 mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              Travel Blog
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover travel tips, hidden gems, and stories from Japan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article 
                key={post.id}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                data-testid={`card-blog-${post.id}`}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={post.coverImage} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary/90 text-white text-xs font-medium px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" asChild>
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
