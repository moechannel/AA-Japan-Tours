import { useEffect, useState } from "react";
import { Instagram, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InstagramFeed() {
  const [widgetLoaded, setWidgetLoaded] = useState(false);

  useEffect(() => {
    const existingScript = document.querySelector('script[src="https://static.elfsight.com/platform/platform.js"]');
    
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://static.elfsight.com/platform/platform.js";
      script.async = true;
      script.onload = () => setWidgetLoaded(true);
      document.body.appendChild(script);
    } else {
      setWidgetLoaded(true);
    }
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

        <div className="min-h-[300px] flex items-center justify-center mb-8">
          {!widgetLoaded ? (
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
              <span>Loading Instagram feed...</span>
            </div>
          ) : (
            <div className="w-full">
              <div 
                className="elfsight-app-b5c3a8e0-5e4f-4a2d-8f1c-9d3e7b6a4c2f" 
                data-elfsight-app-lazy
              />
              <noscript>
                <div className="text-center py-8">
                  <a
                    href="https://www.instagram.com/aa_japantours/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-500 hover:underline"
                  >
                    View our Instagram @aa_japantours
                  </a>
                </div>
              </noscript>
            </div>
          )}
        </div>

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
