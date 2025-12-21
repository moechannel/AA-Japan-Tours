import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "wouter";
import busImage from "@assets/website用写真_1764474805895.png";

const reasons = [
  "Tokyo specialists with 10+ years of experience",
  "Perfect for families, seniors, couples, and VIPs",
  "English communication from start to finish",
  "Safe, reliable, fully licensed service",
  "Transparent pricing with no hidden fees"
];

export function WhyUs() {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <div className="absolute -inset-4 bg-secondary/20 rounded-3xl transform -rotate-2"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={busImage} alt="Tour bus service" className="w-full h-auto object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-card p-5 rounded-xl shadow-xl max-w-xs hidden md:block z-10">
              <p className="font-serif text-lg font-bold text-primary italic">
                "Your Trip, Managed by Tokyo Experts"
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-primary">Why Travelers Choose Us</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We don't just provide a car; we provide peace of mind. From the moment you contact us until your final drop-off, our team ensures a smooth, safe, and memorable experience.
            </p>

            <div className="grid grid-cols-1 gap-4">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-secondary/10 hover:bg-secondary/20 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="font-medium text-primary/90">{reason}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/10">
              <h4 className="font-bold text-primary mb-2">Pricing Transparency</h4>
              <p className="text-sm text-muted-foreground mb-2">We provide a clear, upfront estimate that includes:</p>
              <ul className="text-sm text-primary/80 grid grid-cols-2 gap-2">
                <li>• Vehicle cost</li>
                <li>• Guide fee</li>
                <li>• Activities / Tickets</li>
                <li>• Handling fee (20%)</li>
              </ul>
            </div>

            <button
              onClick={() => setShowAbout(!showAbout)}
              className="mt-6 flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
              data-testid="button-toggle-about"
            >
              {showAbout ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              {showAbout ? "Hide About Us" : "Learn More About Us"}
            </button>

            {showAbout && (
              <div className="mt-4 p-6 bg-card rounded-xl border border-border animate-in slide-in-from-top-2">
                <h4 className="font-serif text-xl font-bold text-primary mb-3">About AA Japan Tours</h4>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  We are a Tokyo-based travel company combining the convenience of a hire-car service with the expertise of a boutique travel agency. Our team of local experts crafts personalized journeys for discerning travelers seeking authentic Japanese experiences.
                </p>
                <Link 
                  href="/about"
                  className="inline-flex items-center text-primary font-medium hover:underline"
                >
                  Read Our Full Story →
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
