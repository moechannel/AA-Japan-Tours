import { CheckCircle2 } from "lucide-react";
import mtFujiImage from "@assets/generated_images/mt_fuji_with_cherry_blossoms.png";
import templeImage from "@assets/generated_images/tourists_at_japanese_temple.png";
import busImage from "@assets/website用写真_1764474805895.png";
import pagodaImage from "@assets/generated_images/mt_fuji_pagoda_cherry_blossoms.png";

const reasons = [
  "Tokyo specialists with 10+ years of experience",
  "Perfect for families, seniors, couples, and VIPs",
  "English communication from start to finish",
  "Safe, reliable, fully licensed service",
  "Transparent pricing with no hidden fees"
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-4">
            {/* Large bus photo on top */}
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img src={busImage} alt="Tour bus service" className="w-full h-48 object-cover" />
            </div>
            
            {/* 3 smaller equal photos */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src={mtFujiImage} alt="Mt Fuji" className="w-full h-28 object-cover hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src={templeImage} alt="Temple visit experience" className="w-full h-28 object-cover hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src={mtFujiImage} alt="Mt Fuji cherry blossoms" className="w-full h-28 object-cover hover:scale-105 transition-transform duration-300" />
              </div>
            </div>
            
            {/* Quote */}
            <div className="bg-secondary/10 p-4 rounded-xl">
              <p className="font-serif text-lg font-bold text-primary italic text-center">
                "Your Trip, Managed by Tokyo Experts"
              </p>
            </div>
            
            {/* Large scenic photo at bottom */}
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img src={pagodaImage} alt="Mt Fuji with pagoda" className="w-full h-48 object-cover" />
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
          </div>

        </div>
      </div>
    </section>
  );
}
