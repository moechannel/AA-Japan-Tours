import { useEffect, useRef } from "react";
import { Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InstagramFeed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    containerRef.current.innerHTML = `
      <div class="taggbox" style="width:100%;height:100%;overflow:auto;" data-widget-id="311048" data-website="1"></div>
    `;
    
    const existingScript = document.querySelector('script[src="https://widget.taggbox.com/embed.min.js"]');
    if (existingScript) {
      existingScript.remove();
    }
    
    const script = document.createElement("script");
    script.src = "https://widget.taggbox.com/embed.min.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <section id="instagram" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-pink-500 mb-4">
            <Instagram className="w-6 h-6" />
            <span className="font-medium">Instagram</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-primary">
            Follow AA Japan Tours
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the beauty of Japan through our lens. Follow us for travel inspiration, behind-the-scenes moments, and guest experiences.
          </p>
        </div>

        <div ref={containerRef} className="min-h-[400px] mb-8" />

        <div className="text-center">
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
              Follow AA Japan Tours
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
