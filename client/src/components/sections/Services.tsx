import { useEffect, useRef, useState } from "react";
import { Car, Map, UserCheck, ShieldCheck, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import guideImage from "@assets/generated_images/tour_guide_with_tourists_in_kyoto.png";
import vanImage1 from "@assets/generated_images/black_mercedes_v-class_at_ryokan.png";
import vanImage2 from "@assets/generated_images/mercedes_v-class_tokyo_night_drive.png";
import vanImage3 from "@assets/generated_images/mercedes_v-class_luxury_interior.png";
import miniBusImage1 from "@assets/generated_images/black_luxury_mini_bus_japan.png";
import miniBusImage2 from "@assets/generated_images/mini_bus_luxury_interior.png";
import largeBusImage1 from "@assets/generated_images/large_tour_bus_mount_fuji.png";
import largeBusImage2 from "@assets/generated_images/large_bus_luxury_interior.png";

const vehicleData = [
  {
    name: "Luxury Van",
    capacity: "1–8 People",
    desc: "Spacious comfort for couples, families, and small groups.",
    images: [
      { src: vanImage1, alt: "Mercedes V-Class at Japanese Ryokan" },
      { src: vanImage2, alt: "Mercedes V-Class Tokyo Night" },
      { src: vanImage3, alt: "Mercedes V-Class Interior" },
    ]
  },
  {
    name: "Mini Bus",
    capacity: "9–18 People",
    desc: "Ideal for extended families or corporate teams.",
    images: [
      { src: miniBusImage1, alt: "Luxury Mini Bus in Japan" },
      { src: miniBusImage2, alt: "Mini Bus Interior" },
    ]
  },
  {
    name: "Large Bus",
    capacity: "19–45 People",
    desc: "Complete solution for large tour groups.",
    images: [
      { src: largeBusImage1, alt: "Large Tour Bus at Mount Fuji" },
      { src: largeBusImage2, alt: "Large Bus Interior" },
    ]
  }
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

function VehicleCarousel({ vehicle, onImageClick }: { vehicle: typeof vehicleData[0], onImageClick: (src: string, alt: string) => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % vehicle.images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [vehicle.images.length]);

  useEffect(() => {
    if (scrollRef.current) {
      const slideWidth = scrollRef.current.scrollWidth / vehicle.images.length;
      scrollRef.current.scrollTo({
        left: slideWidth * currentSlide,
        behavior: 'smooth'
      });
    }
  }, [currentSlide, vehicle.images.length]);

  return (
    <div>
      <div 
        ref={scrollRef}
        className="flex gap-3 overflow-x-scroll pb-3 snap-x snap-mandatory touch-pan-x" 
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
      >
        {vehicle.images.map((img, index) => (
          <div key={index} className="flex-shrink-0 w-[90%] snap-center">
            <div 
              className="relative rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl transition-shadow"
              onClick={() => onImageClick(img.src, img.alt)}
            >
              <img src={img.src} alt={img.alt} className="w-full h-auto object-cover aspect-[4/3]" />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-center justify-center">
                <span className="text-white opacity-0 hover:opacity-100 text-sm font-medium bg-black/50 px-3 py-1 rounded-full">
                  Click to enlarge
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-2">
        {vehicle.images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? 'bg-primary w-5' : 'bg-primary/30'}`}
          />
        ))}
      </div>
    </div>
  );
}

export function Services() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState({ src: "", alt: "" });

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    setLightboxOpen(true);
  };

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
        <div id="vehicles" className="mb-32">
          <div className="text-center mb-12">
            <span className="text-primary font-medium tracking-wider text-sm uppercase mb-2 block">Our Fleet</span>
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">Comfort for Any Group Size</h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Travel in style and comfort. All our vehicles come with professional, licensed drivers who know the roads and the rules.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {vehicleData.map((vehicle) => (
              <div key={vehicle.name} className="bg-card rounded-2xl p-5 shadow-lg border border-border">
                <VehicleCarousel vehicle={vehicle} onImageClick={openLightbox} />
                <div className="mt-4">
                  <h4 className="font-bold text-primary text-lg mb-1">{vehicle.name}</h4>
                  <p className="text-sm font-medium text-primary/80 mb-2">{vehicle.capacity}</p>
                  <p className="text-sm text-muted-foreground">{vehicle.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature: Guides */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-primary font-medium tracking-wider text-sm uppercase mb-2 block">Expert Guidance</span>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">Your Personal Travel Experts</h3>
              <p className="text-muted-foreground text-lg mb-6">
                Our experienced, Tokyo-based guides bring your journey to life. They bridge the language gap, share insider knowledge, and ensure every moment of your trip is memorable.
              </p>
              <ul className="space-y-4">
                {[
                  "Personalized itinerary planning and recommendations",
                  "Deep knowledge of culture, history, and hidden gems",
                  "Seamless communication and local connections",
                  "Full support throughout your entire journey"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div 
            className="relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
            onClick={() => openLightbox(guideImage, "Tour Guide")}
          >
             <img src={guideImage} alt="Tour Guide" className="w-full h-auto object-cover aspect-[4/3]" />
          </div>
        </div>

      </div>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
          <button 
            onClick={() => setLightboxOpen(false)}
            className="absolute top-2 right-2 z-50 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img 
            src={lightboxImage.src} 
            alt={lightboxImage.alt} 
            className="w-full h-auto rounded-lg"
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
