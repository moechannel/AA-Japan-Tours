import { Car, Map, UserCheck, ShieldCheck, Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import guideImage from "@assets/generated_images/tour_guide_with_tourists_in_kyoto.png";
import vanImage from "@assets/generated_images/luxury_black_van_at_ryokan.png";

const services = [
  {
    icon: Car,
    title: "Private Vehicles",
    description: "From sedans for couples to large buses for groups, we provide safe, licensed, door-to-door transport tailored to your group size.",
  },
  {
    icon: UserCheck,
    title: "English-Speaking Guides",
    description: "Optional experienced guides to help with culture, history, and communication. Perfect for families and first-time visitors.",
  },
  {
    icon: Map,
    title: "Custom Itineraries",
    description: "Fully bespoke plans. Whether it's Tokyo highlights, Mt. Fuji, or hidden gems in Kyoto—we build the route around your interests.",
  },
  {
    icon: ShieldCheck,
    title: "Full Management",
    description: "We handle everything: vehicle scheduling, guide reservations, tickets, and restaurant bookings. One contact for your entire trip.",
  },
];

const vehicles = [
  { name: "Sedan", capacity: "1–3 People", desc: "Perfect for couples or solo travelers." },
  { name: "Luxury Van", capacity: "4–8 People", desc: "Spacious comfort for families and small groups." },
  { name: "Mini Bus", capacity: "9–18 People", desc: "Ideal for extended families or corporate teams." },
  { name: "Large Bus", capacity: "20–45 People", desc: "Complete solution for large tour groups." },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-primary">Comprehensive Travel Support</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            AA Japan Travel combines the flexibility of a private car service with the comprehensive planning of a travel agency.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center mb-4 text-primary">
                  <service.icon className="w-6 h-6" />
                </div>
                <CardTitle className="font-serif text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature: Vehicles */}
        <div id="vehicles" className="grid md:grid-cols-2 gap-12 items-center mb-32">
          <div className="order-2 md:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src={vanImage} alt="Luxury Van" className="w-full h-auto object-cover aspect-[4/3]" />
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <div>
              <span className="text-primary font-medium tracking-wider text-sm uppercase mb-2 block">Our Fleet</span>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">Comfort for Any Group Size</h3>
              <p className="text-muted-foreground text-lg">
                Travel in style and comfort. All our vehicles come with professional, licensed drivers who know the roads and the rules.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vehicles.map((v) => (
                <div key={v.name} className="p-4 rounded-xl bg-secondary/30 border border-secondary">
                  <h4 className="font-bold text-primary mb-1">{v.name}</h4>
                  <p className="text-sm font-medium text-primary/80 mb-2">{v.capacity}</p>
                  <p className="text-xs text-muted-foreground">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feature: Guides */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-primary font-medium tracking-wider text-sm uppercase mb-2 block">Expert Guidance</span>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">More Than Just a Driver</h3>
              <p className="text-muted-foreground text-lg mb-6">
                Add an experienced, Tokyo-based guide to your journey. They bridge the language gap and unlock the deeper stories behind every destination.
              </p>
              <ul className="space-y-4">
                {[
                  "Deep knowledge of culture, history, and etiquette",
                  "Seamless communication with locals",
                  "Assistance with tickets and schedules",
                  "Support for seniors and children"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
             <img src={guideImage} alt="Tour Guide" className="w-full h-auto object-cover aspect-[4/3]" />
          </div>
        </div>

      </div>
    </section>
  );
}
