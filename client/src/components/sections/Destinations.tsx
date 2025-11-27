import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import nikkoImage from "@assets/generated_images/toshogu_shrine_in_nikko.png";
import kamakuraImage from "@assets/generated_images/great_buddha_of_kamakura.png";
import akihabaraImage from "@assets/generated_images/akihabara_electric_town.png";
import sumoImage from "@assets/generated_images/sumo_wrestlers_in_ring.png";

const destinations = [
  {
    title: "Nikko & World Heritage",
    image: nikkoImage,
    tags: ["History", "Nature", "Temples"],
    desc: "Experience the magnificent Toshogu Shrine and the serene nature of Nikko National Park."
  },
  {
    title: "Kamakura & Yokohama",
    image: kamakuraImage,
    tags: ["Great Buddha", "Coastal Views", "Urban"],
    desc: "A perfect blend of ancient history in Kamakura and modern port vibes in Yokohama."
  },
  {
    title: "Tokyo Pop Culture",
    image: akihabaraImage,
    tags: ["Anime", "Gaming", "Technology"],
    desc: "Dive into Akihabara's electric town or Harajuku's unique fashion districts."
  },
  {
    title: "Cultural Experiences",
    image: sumoImage,
    tags: ["Sumo", "Tea Ceremony", "Baseball"],
    desc: "Immerse yourself in authentic Japanese traditions or catch a thrilling baseball game."
  }
];

export function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-muted/20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-wider text-sm uppercase mb-2 block">Where We Go</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-primary">Popular Destinations</h2>
          <p className="text-muted-foreground text-lg">
            From the neon lights of Tokyo to the ancient shrines of Nikko, we take you there in comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="overflow-hidden border-none shadow-md h-full group">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                  <img 
                    src={dest.image} 
                    alt={dest.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {dest.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-primary/70 bg-primary/5 px-2 py-1 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-primary transition-colors">{dest.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {dest.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground italic">
            + Kyoto, Osaka, Mt. Fuji, Hakone, and anywhere else you wish to go.
          </p>
        </div>
      </div>
    </section>
  );
}
