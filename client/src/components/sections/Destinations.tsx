import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import tokyoImage from "@assets/generated_images/tokyo_cityscape_at_dusk.png";
import osakaImage from "@assets/generated_images/osaka_castle_cherry_blossoms.png";
import kyotoImage from "@assets/generated_images/kyoto_fushimi_inari_gates.png";
import fujiImage from "@assets/generated_images/mount_fuji_lake_reflection.png";
import kamakuraImage from "@assets/generated_images/great_buddha_of_kamakura.png";
import sumoImage from "@assets/generated_images/sumo_wrestlers_in_ring.png";

const destinations = [
  {
    id: "tokyo",
    title: "Tokyo",
    image: tokyoImage,
    tags: ["Urban", "Culture", "Shopping"],
    desc: "Experience the vibrant energy of Japan's capital, from Shibuya crossing to serene temples."
  },
  {
    id: "osaka",
    title: "Osaka",
    image: osakaImage,
    tags: ["Food", "Entertainment", "History"],
    desc: "Japan's kitchen awaits with incredible street food, historic castles, and lively nightlife."
  },
  {
    id: "kyoto",
    title: "Kyoto",
    image: kyotoImage,
    tags: ["Temples", "Tradition", "Gardens"],
    desc: "Step back in time through thousands of vermillion torii gates and ancient temple gardens."
  },
  {
    id: "fuji",
    title: "Fuji",
    image: fujiImage,
    tags: ["Nature", "Scenic", "Iconic"],
    desc: "Witness Japan's most iconic landmark with stunning lake views and mountain adventures."
  },
  {
    id: "kamakura",
    title: "Kamakura",
    image: kamakuraImage,
    tags: ["Temples", "Beach", "History"],
    desc: "Explore the Great Buddha, ancient temples, and beautiful coastal scenery just south of Tokyo."
  },
  {
    id: "cultural",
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
            From the neon lights of Tokyo to the ancient temples of Kyoto, we take you there in comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <motion.div
              key={dest.id}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Link href={`/destinations/${dest.id}`}>
                <Card className="overflow-hidden border-none shadow-md h-full group cursor-pointer" data-testid={`card-home-destination-${dest.id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                    <img 
                      src={dest.image} 
                      alt={dest.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap gap-1 mb-2">
                      {dest.tags.map(tag => (
                        <span key={tag} className="text-[9px] uppercase tracking-wider font-bold text-primary/70 bg-primary/5 px-2 py-0.5 rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-serif text-lg font-bold mb-1 group-hover:text-primary transition-colors">{dest.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {dest.desc}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12 space-y-4">
          <p className="text-muted-foreground italic">
            + Nikko, Hakone, Kamakura, and anywhere else you wish to go.
          </p>
          <Link href="/destinations">
            <Button variant="outline" size="lg" className="rounded-full" data-testid="button-view-all-destinations">
              View All Destinations
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
