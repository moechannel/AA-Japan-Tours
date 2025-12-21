import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { 
  Handshake, 
  Users, 
  Car,
  Globe,
  CheckCircle,
  ArrowRight,
  Building2,
  BadgePercent,
  HeadphonesIcon,
  Clock
} from "lucide-react";

const partnerBenefits = [
  {
    icon: BadgePercent,
    title: "Competitive Commission Rates",
    description: "Earn attractive commissions on every booking you refer to us."
  },
  {
    icon: Car,
    title: "Premium Fleet Access",
    description: "Access our luxury Mercedes V-Class vans, mini buses, and large coaches for your clients."
  },
  {
    icon: Users,
    title: "English-Speaking Guides",
    description: "Professional, licensed guides who ensure your clients have an exceptional experience."
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Priority support line for travel partners with 24/7 assistance during tours."
  },
  {
    icon: Clock,
    title: "Flexible Booking",
    description: "Easy reservation system with flexible modification and cancellation policies."
  },
  {
    icon: Globe,
    title: "Nationwide Coverage",
    description: "Services throughout Japan including Tokyo, Kyoto, Osaka, Mount Fuji, and more."
  }
];

const services = [
  "Airport transfers and meet & greet services",
  "Full-day and multi-day private tours",
  "Custom itinerary planning and execution",
  "Professional English-speaking driver-guides",
  "Group transportation for conferences and events",
  "Shore excursions for cruise passengers",
  "Special interest tours (culinary, cultural, photography)",
  "VIP and executive transportation"
];

export default function TravelAgentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/90" />
        
        <div className="container relative px-4 md:px-6 mx-auto max-w-5xl text-center py-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Building2 className="w-5 h-5 text-white" />
            <span className="text-white/90 text-sm font-medium">B2B Partnership Program</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
            Partner With Us
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
            Enhance your Japan offerings with our premium ground transportation and tour services
          </p>
          <Button 
            size="lg" 
            className="bg-[#C4A052] hover:bg-[#B8954A] text-white border-none rounded-full px-8"
            asChild
          >
            <a href="#contact-form">
              Become a Partner
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-background">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <Handshake className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
              Your Trusted Partner in Japan
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                AA Japan Tours specializes in providing premium ground transportation and guided tour services for travel agencies and tour operators worldwide. Based in Tokyo with nationwide coverage, we are your reliable partner for delivering exceptional Japan experiences to your clients.
              </p>
              <p>
                Whether you're arranging FIT travel, group tours, incentive programs, or special events, our team is dedicated to supporting your business with professional service and competitive rates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Benefits Section */}
      <section className="py-16 bg-primary/5">
        <div className="container px-4 md:px-6 mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Partner Benefits
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join our network and enjoy exclusive advantages designed for travel professionals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnerBenefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`card-benefit-${index}`}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-background">
        <div className="container px-4 md:px-6 mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
                Services for Your Clients
              </h2>
              <p className="text-muted-foreground mb-8">
                We offer a comprehensive range of ground services to meet all your clients' needs in Japan:
              </p>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800"
                alt="Mount Fuji with cherry blossoms"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-2xl shadow-xl">
                <p className="text-3xl font-bold">10+</p>
                <p className="text-sm text-white/80">Years of Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-16 bg-primary/5">
        <div className="container px-4 md:px-6 mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Our Fleet
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Premium vehicles for every group size and occasion
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Luxury Van</h3>
              <p className="text-primary font-semibold mb-2">1-8 Passengers</p>
              <p className="text-sm text-muted-foreground">
                Mercedes V-Class with premium amenities for comfortable touring
              </p>
            </div>
            <div className="bg-card rounded-2xl p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Mini Bus</h3>
              <p className="text-primary font-semibold mb-2">9-18 Passengers</p>
              <p className="text-sm text-muted-foreground">
                Ideal for extended families and small group tours
              </p>
            </div>
            <div className="bg-card rounded-2xl p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Large Coach</h3>
              <p className="text-primary font-semibold mb-2">19-45 Passengers</p>
              <p className="text-sm text-muted-foreground">
                Full-size coaches for large groups and corporate events
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-16 bg-background">
        <div className="container px-4 md:px-6 mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
              Start Your Partnership
            </h2>
            <p className="text-muted-foreground text-lg">
              Contact us to discuss partnership opportunities and receive our trade rates
            </p>
          </div>
          
          <div className="bg-card rounded-2xl p-8 shadow-xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Company Name *
                  </label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="Your company name"
                    data-testid="input-company"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Contact Name *
                  </label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="Your name"
                    data-testid="input-contact"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="email@company.com"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="+1 234 567 8900"
                    data-testid="input-phone"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Company Website
                </label>
                <input 
                  type="url" 
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="https://www.yourcompany.com"
                  data-testid="input-website"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <textarea 
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  placeholder="Tell us about your business and how we can work together..."
                  data-testid="input-message"
                />
              </div>
              <Button 
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90"
                data-testid="button-submit-partner"
              >
                Submit Partnership Inquiry
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </div>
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
