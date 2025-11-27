import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Destinations } from "@/components/sections/Destinations";
import { Process } from "@/components/sections/Process";
import { TripPlanner } from "@/components/sections/TripPlanner";
import { WhyUs } from "@/components/sections/WhyUs";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Destinations />
        <TripPlanner />
        <WhyUs />
        <Contact />
      </main>
      <footer className="bg-primary text-primary-foreground py-12 px-6 text-center border-t border-white/10">
        <div className="container mx-auto">
          <h3 className="font-serif text-2xl font-bold mb-4">AA Japan Travel</h3>
          <p className="text-white/60 text-sm mb-8">
            Private Driver + Custom Travel Planner in Tokyo.<br/>
            Licensed & Insured.
          </p>
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} AA Japan Travel. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
