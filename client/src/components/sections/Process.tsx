import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell Us Your Plans",
    desc: "Share your travel dates, group size, and preferred destinations or interests."
  },
  {
    number: "02",
    title: "Get Your Proposal",
    desc: "Within 24-48 hours, receive a fully custom itinerary and a transparent cost estimate."
  },
  {
    number: "03",
    title: "Confirm & Relax",
    desc: "Book your trip and let us handle the logistics. Your driver and guide will be ready."
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
         <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-white blur-[100px]" />
         <div className="absolute bottom-[10%] left-[10%] w-[30%] h-[30%] rounded-full bg-secondary blur-[80px]" />
      </div>

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Simple Booking Process</h2>
          <p className="text-primary-foreground/80 text-lg">
            Planning a trip to Japan shouldn't be stressful. We make it seamless.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300 h-full">
                <div className="text-6xl font-serif font-bold text-white/20 mb-6 group-hover:text-white/30 transition-colors">
                  {step.number}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{step.title}</h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20 text-white/20">
                  <ArrowRight className="w-8 h-8" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
