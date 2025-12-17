import { useEffect, useRef, useState } from "react";
import { Car, Map, UserCheck, ShieldCheck, Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import guideImage from "@assets/generated_images/tour_guide_with_tourists_in_kyoto.png";
import vanImage1 from "@assets/generated_images/black_mercedes_v-class_at_ryokan.png";
import vanImage2 from "@assets/generated_images/mercedes_v-class_tokyo_night_drive.png";
import vanImage3 from "@assets/generated_images/mercedes_v-class_luxury_interior.png";

const vanImages = [
  { src: vanImage1, alt: "Mercedes V-Class at Japanese Ryokan" },
  { src: vanImage2, alt: "Mercedes V-Class Tokyo Night" },
  { src: vanImage3, alt: "Mercedes V-Class Interior" },
];

const services = [
  {
    icon: Car,
    title: "Private Vehicles",
    description: "From luxury vans for families to large buses for groups, we provide safe, licensed, door-to-door transport tailored to your group size.",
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
  { name: "Luxury Van", capacity: "1–8 People", desc: "Spacious comfort for couples, families, and small groups." },
  { name: "Mini Bus", capacity: "9–18 People", desc: "Ideal for extended families or corporate teams." },
  { name: "Large Bus", capacity: "19–45 People", desc: "Complete solution for large tour groups." },
];

export function Services() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % vanImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      const slideWidth = scrollRef.current.scrollWidth / vanImages.length;
      scrollRef.current.scrollTo({
        left: slideWidth * currentSlide,
        behavior: 'smooth'
      });
    }
  }, [currentSlide]);

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-primary">Comprehensive Travel Support</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            AA Japan Tours combines the flexibility of a private car service with the comprehensive planning of a travel agency.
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
            <div 
              ref={scrollRef}
              className="flex gap-4 overflow-x-scroll pb-4 snap-x snap-mandatory touch-pan-x" 
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
            >
              {vanImages.map((img, index) => (
                <div key={index} className="flex-shrink-0 w-[85%] md:w-[80%] snap-center">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <img src={img.src} alt={img.alt} className="w-full h-auto object-cover aspect-[4/3]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-3">
              {vanImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? 'bg-primary w-6' : 'bg-primary/30'}`}
                />
              ))}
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
