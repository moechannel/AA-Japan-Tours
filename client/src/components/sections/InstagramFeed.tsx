import { useEffect, useRef } from "react";
import { Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InstagramFeed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section id="instagram" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-pink-500 mb-4">
            <Instagram className="w-6 h-6" />
            <span className="font-medium">@aa_japantours</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-primary">
            Follow Our Adventures
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the beauty of Japan through our lens. Follow us for travel inspiration, behind-the-scenes moments, and guest experiences.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="min-h-[400px] flex items-center justify-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
            {[...Array(6)].map((_, i) => (
              <a
                key={i}
                href="https://www.instagram.com/aa_japantours/"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/20 dark:to-purple-900/20 rounded-xl overflow-hidden relative group cursor-pointer"
                data-testid={`instagram-post-${i}`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
                  <Instagram className="w-8 h-8 mb-2" />
                  <span className="text-xs font-medium">View on Instagram</span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <Button 
            asChild 
            size="lg" 
            className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600"
          >
            <a
              href="https://www.instagram.com/aa_japantours/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
              data-testid="button-follow-instagram"
            >
              <Instagram className="w-5 h-5" />
              Follow @aa_japantours
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
