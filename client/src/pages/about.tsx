import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Users, 
  MapPin, 
  CheckCircle,
  Quote,
  ArrowRight
} from "lucide-react";

const whyChooseUs = [
  {
    icon: Sparkles,
    title: "AI-Powered Planning",
    description: "Get instant inspiration and smart itinerary suggestions powered by advanced AI technology."
  },
  {
    icon: Users,
    title: "Personalized by Local Experts",
    description: "Our Tokyo-based team refines every itinerary with insider knowledge and personal attention."
  },
  {
    icon: MapPin,
    title: "Seamless & Realistic Itineraries",
    description: "Every plan is crafted to be practical, enjoyable, and tailored to your travel style."
  }
];

const howItWorks = [
  {
    step: 1,
    title: "Submit Your Travel Details",
    description: "Tell us about your dream Japan trip - dates, interests, group size, and preferences."
  },
  {
    step: 2,
    title: "Receive Your Custom Itinerary",
    description: "Our AI generates a personalized itinerary based on your unique requirements."
  },
  {
    step: 3,
    title: "Our Experts Refine & Adjust",
    description: "Local travel professionals review and perfect every detail of your plan."
  },
  {
    step: 4,
    title: "Optional Booking & Concierge",
    description: "Book your private vehicle, guide, and experiences all in one place."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/90" />
        
        <div className="container relative px-4 md:px-6 mx-auto max-w-5xl text-center py-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
            About AA Japan Tours
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
            Your trusted partner for private, custom travel experiences in Japan
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇯🇵</span>
              <span>Based in Tokyo</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">💬</span>
              <span>English-Speaking Support</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span>Trusted by Global Travelers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>Licensed Travel Experts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-background">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                AA Japan Tours was founded with a simple mission: to make Japan accessible and unforgettable for English-speaking travelers. Based in the heart of Tokyo, we combine local expertise with modern technology to create seamless travel experiences.
              </p>
              <p>
                Whether you're seeking the tranquility of ancient temples, the excitement of bustling city streets, or the natural beauty of Mount Fuji, our team is dedicated to crafting journeys that exceed your expectations.
              </p>
              <p>
                With our fleet of luxury vehicles and professional English-speaking guides, we ensure every moment of your Japan adventure is comfortable, enriching, and truly memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-primary/5">
        <div className="container px-4 md:px-6 mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Why Choose Us?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div 
                key={index}
                className="bg-card rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`card-why-${index}`}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-12 bg-card rounded-2xl p-8 md:p-12 shadow-lg max-w-3xl mx-auto">
            <Quote className="w-10 h-10 text-primary/30 mb-4" />
            <blockquote className="text-xl md:text-2xl font-serif italic text-foreground mb-6">
              "This was the most seamless and memorable trip we've ever had in Japan."
            </blockquote>
            <cite className="text-muted-foreground not-italic">
              — Happy Traveler
            </cite>
            <p className="text-sm text-muted-foreground mt-2">
              AA Japan Tours - Operated by Air Apartment Inc.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-background">
        <div className="container px-4 md:px-6 mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              How It Works
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {howItWorks.map((item, index) => (
              <div 
                key={index}
                className="relative text-center"
                data-testid={`step-${item.step}`}
              >
                {/* Connector line */}
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-primary/20" />
                )}
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Ready to Plan Your Japan Adventure?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Start planning your custom itinerary today and experience Japan like never before.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="bg-[#C4A052] hover:bg-[#B8954A] text-white border-none"
            asChild
          >
            <Link href="/#trip-planner">
              Start Planning
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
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
