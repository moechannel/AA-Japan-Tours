import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Clock, Star } from "lucide-react";
import { Link } from "wouter";
import tokyoImage from "@assets/generated_images/tokyo_cityscape_at_dusk.png";
import osakaImage from "@assets/generated_images/osaka_castle_cherry_blossoms.png";
import kyotoImage from "@assets/generated_images/kyoto_fushimi_inari_gates.png";
import fujiImage from "@assets/generated_images/mount_fuji_lake_reflection.png";
import fukuokaImage from "@assets/generated_images/fukuoka_yatai_food_stalls.png";
import sumoImage from "@assets/generated_images/sumo_wrestlers_in_ring.png";

const destinations = [
  {
    id: "tokyo",
    title: "Tokyo",
    image: tokyoImage,
    tags: ["Urban", "Culture", "Shopping"],
    shortDesc: "Experience the vibrant energy of Japan's capital, from Shibuya crossing to serene temples.",
    fullDesc: "Tokyo is a city of contrasts where ultra-modern skyscrapers stand alongside ancient temples. From the iconic Shibuya Crossing to the serene Meiji Shrine, Tokyo offers endless discoveries. Experience world-class shopping in Ginza, explore the otaku paradise of Akihabara, or enjoy the traditional gardens of the Imperial Palace.",
    highlights: ["Shibuya Crossing", "Senso-ji Temple", "Tokyo Skytree", "Harajuku", "Teamlab Borderless", "Tokyo Tower", "Odaiba", "Ueno Park", "Nezu Shrine", "Hamarikyu Gardens"],
    bestTime: "March-May, September-November",
    duration: "3-5 days recommended"
  },
  {
    id: "osaka",
    title: "Osaka",
    image: osakaImage,
    tags: ["Food", "Entertainment", "History"],
    shortDesc: "Japan's kitchen awaits with incredible street food, historic castles, and lively nightlife.",
    fullDesc: "Known as Japan's Kitchen, Osaka is a food lover's paradise. The city's vibrant Dotonbori district comes alive at night with neon lights and street food vendors. Don't miss takoyaki (octopus balls) and okonomiyaki (savory pancakes). Osaka Castle stands as a testament to the city's rich samurai history, while Universal Studios Japan offers world-class entertainment.",
    highlights: ["Dotonbori", "Osaka Castle", "Kuromon Market", "Shinsekai", "Universal Studios Japan", "Umeda Sky Building", "Shitennoji Temple", "Abeno Harukas", "Namba Yasaka Shrine"],
    bestTime: "April-May, October-November",
    duration: "2-3 days recommended"
  },
  {
    id: "kyoto",
    title: "Kyoto",
    image: kyotoImage,
    tags: ["Temples", "Tradition", "Gardens"],
    shortDesc: "Step back in time through thousands of vermillion torii gates and ancient temple gardens.",
    fullDesc: "Kyoto was Japan's imperial capital for over a thousand years, and its legacy lives on in over 2,000 temples and shrines. Walk through the mesmerizing tunnel of vermillion torii gates at Fushimi Inari, experience the golden pavilion of Kinkaku-ji, and spot geisha in the historic Gion district. The city's traditional machiya townhouses and zen gardens offer a window into Japan's soul.",
    highlights: ["Fushimi Inari Shrine", "Kinkaku-ji", "Arashiyama Bamboo Grove", "Gion District", "Kiyomizu-dera", "Nijo Castle", "Nishiki Market", "Ryoan-ji Temple", "Pontocho Alley"],
    bestTime: "March-May, October-November",
    duration: "3-4 days recommended"
  },
  {
    id: "fuji",
    title: "Mount Fuji",
    image: fujiImage,
    tags: ["Nature", "Scenic", "Iconic"],
    shortDesc: "Witness Japan's most iconic landmark with stunning lake views and mountain adventures.",
    fullDesc: "Mount Fuji, Japan's highest peak at 3,776 meters, is an iconic symbol recognized worldwide. The Fuji Five Lakes region offers spectacular views of the sacred mountain reflected in crystal-clear waters. Visit the charming town of Kawaguchiko, explore the mystical Aokigahara forest, or relax in traditional hot spring resorts with Fuji views. The area is perfect for photography, hiking, and experiencing Japan's natural beauty.",
    highlights: ["Lake Kawaguchiko", "Chureito Pagoda", "Hakone", "Oshino Hakkai", "Fuji-Q Highland", "Izu Peninsula", "Shiraito Falls", "Gotemba Outlets", "Ice Cave"],
    bestTime: "November-February for clear views, July-August for climbing",
    duration: "1-2 days recommended"
  },
  {
    id: "fukuoka",
    title: "Fukuoka",
    image: fukuokaImage,
    tags: ["Food", "Beaches", "Gateway"],
    shortDesc: "Discover famous yatai food stalls, beautiful beaches, and gateway to Kyushu's wonders.",
    fullDesc: "Fukuoka is Kyushu's largest city and a gateway to southern Japan. Famous for its yatai (street food stalls) that line the riverside, serving the city's signature Hakata ramen. The city perfectly blends urban excitement with natural beauty, featuring sandy beaches and easy access to hot springs. Fukuoka's relaxed atmosphere and friendly locals make it a favorite among travelers seeking authentic experiences.",
    highlights: ["Yatai Food Stalls", "Ohori Park", "Kushida Shrine", "Dazaifu Tenmangu", "Canal City", "Momochi Beach", "Nanzoin Temple", "Yanagawa Canal", "Nokonoshima Island"],
    bestTime: "March-May, September-November",
    duration: "2-3 days recommended"
  },
  {
    id: "cultural",
    title: "Cultural Experiences",
    image: sumoImage,
    tags: ["Sumo", "Tea Ceremony", "Baseball"],
    shortDesc: "Immerse yourself in authentic Japanese traditions or catch a thrilling baseball game.",
    fullDesc: "Japan offers unparalleled cultural experiences that go beyond sightseeing. Witness the ancient sport of sumo wrestling at a grand tournament, participate in a traditional tea ceremony with a tea master, or experience the electric atmosphere of a Japanese baseball game. From kimono dressing to calligraphy classes, sake brewery tours to samurai sword experiences, we can arrange unique cultural activities that create lasting memories.",
    highlights: ["Sumo Wrestling", "Tea Ceremony", "Japanese Baseball", "Kimono Experience", "Sake Tasting", "Calligraphy", "Taiko Drumming", "Sushi Making", "Kabuki Theater"],
    bestTime: "Year-round (Sumo tournaments: Jan, May, Sep in Tokyo)",
    duration: "Half-day to full-day experiences"
  }
];

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6">
        <div className="container px-4 md:px-6 mx-auto">
          <Link href="/">
            <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10 mb-4" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Popular Destinations</h1>
          <p className="text-primary-foreground/80 mt-2 text-lg">
            From the neon lights of Tokyo to the ancient temples of Kyoto, we take you there in comfort.
          </p>
        </div>
      </header>

      {/* Destinations Grid */}
      <main className="py-16">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest, index) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link href={`/destinations/${dest.id}`}>
                  <Card className="overflow-hidden border-none shadow-lg h-full group hover:shadow-xl transition-shadow cursor-pointer" data-testid={`card-destination-${dest.id}`}>
                    <div className="relative h-56 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                      <img 
                        src={dest.image} 
                        alt={dest.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute bottom-4 left-4 z-20">
                        <div className="flex flex-wrap gap-1 mb-2">
                          {dest.tags.map(tag => (
                            <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-white bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-sm">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h2 className="font-serif text-2xl font-bold text-white">{dest.title}</h2>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                        {dest.shortDesc}
                      </p>
                      
                      {/* Highlights */}
                      <div className="mb-4">
                        <h4 className="font-bold text-sm text-primary mb-2 flex items-center gap-1">
                          <Star className="w-4 h-4" /> Highlights
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {dest.highlights.slice(0, 3).map(highlight => (
                            <span key={highlight} className="text-xs bg-secondary/50 text-secondary-foreground px-2 py-1 rounded-full">
                              {highlight}
                            </span>
                          ))}
                          {dest.highlights.length > 3 && (
                            <span className="text-xs text-primary font-medium">+{dest.highlights.length - 3} more</span>
                          )}
                        </div>
                      </div>

                      {/* Info */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-primary mt-0.5" />
                          <div>
                            <span className="text-xs text-muted-foreground block">Best Time</span>
                            <span className="text-xs font-medium">{dest.bestTime}</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-primary mt-0.5" />
                          <div>
                            <span className="text-xs text-muted-foreground block">Duration</span>
                            <span className="text-xs font-medium">{dest.duration}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Additional destinations note */}
          <div className="text-center mt-16 p-8 bg-muted/30 rounded-2xl">
            <h3 className="font-serif text-2xl font-bold text-primary mb-2">Beyond These Destinations</h3>
            <p className="text-muted-foreground mb-4">
              We also offer tours to Nikko, Hakone, Kamakura, Nara, Hiroshima, and anywhere else you wish to go.
            </p>
            <Link href="/#contact">
              <Button size="lg" className="rounded-full" data-testid="button-contact-custom">
                Plan a Custom Trip
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <p className="opacity-80">AA Japan Tours - Your Journey, Our Expertise</p>
          <Link href="/">
            <Button variant="link" className="text-primary-foreground mt-2" data-testid="link-back-home-footer">
              Return to Homepage
            </Button>
          </Link>
          <div className="flex justify-center gap-6 mt-4">
            <a
              href="https://www.instagram.com/aa_japantours/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/70 hover:text-pink-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Instagram
            </a>
            <a
              href="https://x.com/aa_japantours"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              X
            </a>
          </div>
          <div className="text-white/50 text-xs space-y-1 mt-4">
            <p>Website operated by MY Consulting Inc.</p>
            <p>Travel services provided by Air Apartment Inc.</p>
          </div>
          <p className="text-white/40 text-xs mt-4">
            © {new Date().getFullYear()} AA Japan Tours. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
