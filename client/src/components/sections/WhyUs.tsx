import { CheckCircle2 } from "lucide-react";
import mtFujiImage from "@assets/generated_images/mt_fuji_with_cherry_blossoms.png";

const reasons = [
  "Tokyo specialists with 10+ years of experience",
  "Perfect for families, seniors, couples, and VIPs",
  "Support for corporate and school trips",
  "English communication from start to finish",
  "Safe, reliable, fully licensed service",
  "Transparent pricing with no hidden fees"
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <div className="absolute -inset-4 bg-secondary/20 rounded-3xl transform -rotate-2"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={mtFujiImage} alt="Mt Fuji" className="w-full h-auto object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
               <p className="font-serif text-xl font-bold text-primary italic">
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
          </div>

        </div>
      </div>
    </section>
  );
}
