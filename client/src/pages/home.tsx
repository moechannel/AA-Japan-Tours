import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Destinations } from "@/components/sections/Destinations";
import { TripPlanner } from "@/components/sections/TripPlanner";
import { WhyUs } from "@/components/sections/WhyUs";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <TripPlanner />
        <Services />
        <Destinations />
        <WhyUs />
        <Reviews />
        <Contact />
      </main>
      <footer className="bg-primary text-primary-foreground py-12 px-6 text-center border-t border-white/10">
        <div className="container mx-auto">
          <h3 className="font-serif text-2xl font-bold mb-4">AA Japan Tours</h3>
          <p className="text-white/60 text-sm mb-6">
            Private Driver + Custom Travel Planner in Tokyo.<br/>
            Licensed & Insured.
          </p>
          <div className="text-white/50 text-xs space-y-1 mb-6">
            <p>Website operated by MY Consulting Inc.</p>
            <p>Travel services provided by Air Apartment Inc.</p>
          </div>
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} AA Japan Tours. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
