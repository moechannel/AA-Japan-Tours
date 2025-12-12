import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Clock, Star, CheckCircle2 } from "lucide-react";
import { Link, useParams } from "wouter";
import tokyoImage from "@assets/generated_images/tokyo_cityscape_at_dusk.png";
import osakaImage from "@assets/generated_images/osaka_castle_cherry_blossoms.png";
import kyotoImage from "@assets/generated_images/kyoto_fushimi_inari_gates.png";
import fujiImage from "@assets/generated_images/mount_fuji_lake_reflection.png";
import fukuokaImage from "@assets/generated_images/fukuoka_yatai_food_stalls.png";
import sumoImage from "@assets/generated_images/sumo_wrestlers_in_ring.png";

const destinationsData: Record<string, {
  title: string;
  image: string;
  tags: string[];
  heroText: string;
  overview: string;
  highlights: { name: string; description: string }[];
  activities: string[];
  bestTime: string;
  duration: string;
  tips: string[];
}> = {
  tokyo: {
    title: "Tokyo",
    image: tokyoImage,
    tags: ["Urban", "Culture", "Shopping"],
    heroText: "Where tradition meets tomorrow",
    overview: "Tokyo is a city of contrasts where ultra-modern skyscrapers stand alongside ancient temples. As Japan's bustling capital, it offers an unparalleled mix of cutting-edge technology, world-class cuisine, rich history, and vibrant pop culture. From the iconic Shibuya Crossing to the serene Meiji Shrine, Tokyo promises endless discoveries for every type of traveler.",
    highlights: [
      { name: "Shibuya Crossing", description: "The world's busiest pedestrian crossing, a symbol of Tokyo's energy" },
      { name: "Senso-ji Temple", description: "Tokyo's oldest temple in the historic Asakusa district" },
      { name: "Tokyo Skytree", description: "Panoramic views from Japan's tallest structure at 634 meters" },
      { name: "Harajuku", description: "Youth culture and fashion hub with quirky boutiques" },
      { name: "Tsukiji Outer Market", description: "Fresh seafood and authentic Japanese street food" },
      { name: "Meiji Shrine", description: "Peaceful Shinto shrine surrounded by a forested park" },
      { name: "Teamlab Borderless / Planets", description: "Immersive digital art museum offering interactive, border-breaking experiences" },
      { name: "Kiyosumi Japanese Garden", description: "A beautifully landscaped traditional stroll garden featuring ponds, stepping-stones, and historic tea houses" },
      { name: "Tokyo Great Buddha (Jōrenji Temple)", description: "A lesser-known but impressive 13-meter bronze Buddha statue in northern Tokyo" },
      { name: "Odaiba Bay Area", description: "Futuristic entertainment zone with waterfront views, shopping, and attractions" },
      { name: "Roppongi Hills & Mori Art Museum", description: "Modern arts, city views, and luxury shopping all in one urban complex" },
      { name: "Tokyo Tower", description: "Classic red-and-white landmark with panoramic observatory floors" },
      { name: "Yanaka Ginza", description: "Retro shopping street offering old-town Tokyo vibes and local snacks" },
      { name: "Nezu Shrine", description: "Historic Shinto shrine with iconic winding torii gates and seasonal azalea gardens" },
      { name: "Hamarikyu Gardens", description: "Edo-period garden with seawater ponds and a traditional tea house in the heart of the city" },
      { name: "Ueno Park & Museums", description: "Tokyo National Museum, Ueno Zoo, and vast cultural spaces in one major green area" }
    ],
    activities: ["City sightseeing tours", "Shopping in Ginza", "Traditional tea ceremony", "Sumo wrestling viewing", "Anime and manga exploration in Akihabara", "Imperial Palace gardens walk"],
    bestTime: "March-May for cherry blossoms, September-November for autumn colors",
    duration: "3-5 days recommended",
    tips: ["Get a Suica or Pasmo card for easy transit", "Book popular restaurants in advance", "Visit shrines early morning to avoid crowds"]
  },
  osaka: {
    title: "Osaka",
    image: osakaImage,
    tags: ["Food", "Entertainment", "History"],
    heroText: "Japan's kitchen and entertainment capital",
    overview: "Known as Japan's Kitchen, Osaka is a food lover's paradise with a laid-back atmosphere that contrasts with Tokyo's intensity. The city's vibrant Dotonbori district comes alive at night with neon lights and street food vendors. Beyond the culinary delights, Osaka boasts historic castles, world-class theme parks, and some of Japan's friendliest locals.",
    highlights: [
      { name: "Dotonbori", description: "Iconic entertainment district with neon signs and street food" },
      { name: "Osaka Castle", description: "Magnificent 16th-century castle surrounded by beautiful gardens" },
      { name: "Kuromon Market", description: "Fresh seafood market known as Osaka's Kitchen" },
      { name: "Shinsekai", description: "Retro district famous for kushikatsu deep-fried skewers" },
      { name: "Universal Studios Japan", description: "World-class theme park with exclusive attractions" },
      { name: "Sumiyoshi Taisha", description: "Ancient shrine with distinctive architecture" },
      { name: "Shitennoji Temple", description: "One of Japan's oldest temples founded in 593 AD" },
      { name: "Umeda Sky Building", description: "Futuristic twin towers with floating garden observatory" },
      { name: "Namba Yasaka Shrine", description: "Unique shrine with a giant lion head stage" },
      { name: "Tennoji Zoo & Abeno Harukas", description: "Japan's tallest skyscraper with observation deck and nearby zoo" },
      { name: "Nakanoshima Park", description: "Beautiful rose garden on a river island in the city center" },
      { name: "Hozenji Yokocho Alley", description: "Atmospheric cobblestone alley with traditional lanterns and bars" }
    ],
    activities: ["Food tour through Dotonbori", "Castle exploration", "Day trip to Nara deer park", "Shopping in Shinsaibashi", "Universal Studios adventure", "Night cruise on Dotonbori River"],
    bestTime: "April-May for pleasant weather, October-November for autumn",
    duration: "2-3 days recommended",
    tips: ["Try takoyaki and okonomiyaki - Osaka specialties", "Osaka people are known for comedy - enjoy the humor!", "Consider an Osaka Amazing Pass for free attractions"]
  },
  kyoto: {
    title: "Kyoto",
    image: kyotoImage,
    tags: ["Temples", "Tradition", "Gardens"],
    heroText: "The soul of traditional Japan",
    overview: "Kyoto was Japan's imperial capital for over a thousand years, and its legacy lives on in over 2,000 temples and shrines, traditional wooden townhouses, and exquisite zen gardens. This city offers a window into Japan's soul, where geisha still walk through historic districts and ancient traditions are preserved with reverence.",
    highlights: [
      { name: "Fushimi Inari Shrine", description: "Mesmerizing tunnel of 10,000 vermillion torii gates" },
      { name: "Kinkaku-ji", description: "The stunning Golden Pavilion reflected in a serene pond" },
      { name: "Arashiyama Bamboo Grove", description: "Towering bamboo stalks creating an otherworldly atmosphere" },
      { name: "Gion District", description: "Historic geisha district with traditional machiya houses" },
      { name: "Kiyomizu-dera", description: "Iconic temple with a wooden stage overlooking the city" },
      { name: "Philosopher's Path", description: "Scenic cherry tree-lined canal walk" },
      { name: "Nijo Castle", description: "UNESCO World Heritage site with squeaky nightingale floors" },
      { name: "Ryoan-ji Temple", description: "Famous zen garden with mysterious rock arrangement" },
      { name: "Nishiki Market", description: "Kyoto's kitchen - a vibrant food market stretching five blocks" },
      { name: "Ginkaku-ji (Silver Pavilion)", description: "Elegant temple with meticulously raked sand gardens" },
      { name: "Tenryu-ji Temple", description: "Stunning temple with Arashiyama's most beautiful garden" },
      { name: "Pontocho Alley", description: "Narrow atmospheric alley lined with traditional restaurants" }
    ],
    activities: ["Temple and shrine pilgrimage", "Geisha spotting in Gion", "Tea ceremony experience", "Kimono rental and photo walk", "Zen garden meditation", "Traditional kaiseki dining"],
    bestTime: "March-May for cherry blossoms, November for stunning autumn foliage",
    duration: "3-4 days recommended",
    tips: ["Rent a bicycle to explore efficiently", "Visit popular spots early morning", "Book tea ceremony experiences in advance"]
  },
  fuji: {
    title: "Mount Fuji",
    image: fujiImage,
    tags: ["Nature", "Scenic", "Iconic"],
    heroText: "Japan's sacred symbol of beauty",
    overview: "Mount Fuji, Japan's highest peak at 3,776 meters, is an iconic symbol recognized worldwide. The Fuji Five Lakes region offers spectacular views of the sacred mountain reflected in crystal-clear waters. Whether you seek adventure, photography opportunities, or peaceful hot spring relaxation with mountain views, this region delivers unforgettable experiences.",
    highlights: [
      { name: "Lake Kawaguchiko", description: "Most popular lake with stunning Fuji reflections" },
      { name: "Chureito Pagoda", description: "Iconic five-story pagoda with Fuji backdrop" },
      { name: "Hakone", description: "Hot spring resort town with ropeway and lake cruises" },
      { name: "Oshino Hakkai", description: "Eight crystalline spring-fed ponds in a traditional village" },
      { name: "Fuji-Q Highland", description: "Thrilling amusement park with world-record roller coasters" },
      { name: "Aokigahara Forest", description: "Mystical forest at the base of Mount Fuji" },
      { name: "Lake Yamanakako", description: "Largest of the Fuji Five Lakes with water sports activities" },
      { name: "Izu Peninsula", description: "Coastal resort area with hot springs, beaches, and ocean views" },
      { name: "Gotemba Premium Outlets", description: "Japan's largest outlet mall with stunning Fuji views" },
      { name: "Fujisan World Heritage Center", description: "Modern museum dedicated to Mount Fuji's cultural significance" },
      { name: "Narusawa Ice Cave & Wind Cave", description: "Natural lava caves with year-round ice formations" },
      { name: "Shiraito Falls", description: "Stunning 150-meter wide curtain waterfall near Mount Fuji" }
    ],
    activities: ["Photography tours", "Hot spring bathing with Fuji views", "Lake boat cruises", "Hiking trails", "Traditional ryokan stay", "Scenic ropeway rides"],
    bestTime: "November-February for clearest views, July-August for climbing season",
    duration: "1-2 days recommended",
    tips: ["Weather changes quickly - have backup plans", "Early morning offers best photo opportunities", "Book ryokan with Fuji-view rooms in advance"]
  },
  fukuoka: {
    title: "Fukuoka",
    image: fukuokaImage,
    tags: ["Food", "Beaches", "Gateway"],
    heroText: "Gateway to Kyushu's treasures",
    overview: "Fukuoka is Kyushu's largest city and a gateway to southern Japan's natural wonders. Famous for its yatai street food stalls serving the city's signature Hakata ramen, Fukuoka perfectly blends urban excitement with natural beauty. The city's relaxed atmosphere, sandy beaches, and friendly locals make it a favorite among travelers seeking authentic experiences.",
    highlights: [
      { name: "Yatai Food Stalls", description: "Open-air street food stalls along the river" },
      { name: "Ohori Park", description: "Beautiful park with a large pond and Japanese garden" },
      { name: "Kushida Shrine", description: "Historic shrine famous for the Hakata Gion festival" },
      { name: "Canal City", description: "Massive shopping and entertainment complex" },
      { name: "Fukuoka Tower", description: "Seaside tower with panoramic city views" },
      { name: "Dazaifu Tenmangu", description: "Historic shrine dedicated to learning" },
      { name: "Momochi Beach", description: "Urban beach with stunning views of Fukuoka Tower" },
      { name: "Hakata Machiya Folk Museum", description: "Traditional townhouse showcasing local crafts and culture" },
      { name: "Tochoji Temple", description: "Houses Japan's largest wooden seated Buddha statue" },
      { name: "Nanzoin Temple", description: "Home to the world's largest bronze reclining Buddha" },
      { name: "Nokonoshima Island Park", description: "Island flower park with seasonal blooms and ocean views" },
      { name: "Yanagawa Canal", description: "Scenic boat rides through historic castle moat waterways" }
    ],
    activities: ["Yatai hopping for Hakata ramen", "Beach time at Momochi", "Day trip to Dazaifu", "Shopping and entertainment", "Hot spring day trips", "Island hopping to nearby islands"],
    bestTime: "March-May and September-November for comfortable weather",
    duration: "2-3 days recommended",
    tips: ["Yatai stalls open around 6pm - arrive early for seats", "Try mentaiko (spicy cod roe) - a local specialty", "Consider day trips to Nagasaki or Kumamoto"]
  },
  cultural: {
    title: "Cultural Experiences",
    image: sumoImage,
    tags: ["Sumo", "Tea Ceremony", "Baseball"],
    heroText: "Immerse yourself in authentic Japan",
    overview: "Japan offers unparalleled cultural experiences that go beyond sightseeing. From the ancient sport of sumo wrestling to the meditative art of tea ceremony, these experiences provide deep insight into Japanese traditions, values, and way of life. We arrange unique cultural activities that create lasting memories and meaningful connections.",
    highlights: [
      { name: "Sumo Wrestling", description: "Watch Japan's national sport with 2,000 years of history" },
      { name: "Tea Ceremony", description: "Learn the art of matcha preparation with a tea master" },
      { name: "Japanese Baseball", description: "Experience the electric atmosphere of NPB games" },
      { name: "Kimono Experience", description: "Dress in traditional kimono and explore historic areas" },
      { name: "Sake Tasting", description: "Visit breweries and learn about Japan's beloved rice wine" },
      { name: "Samurai Experience", description: "Train in sword techniques and samurai traditions" },
      { name: "Calligraphy Workshop", description: "Learn the ancient art of Japanese brush writing" },
      { name: "Taiko Drumming", description: "Experience the powerful rhythms of traditional Japanese drums" },
      { name: "Sushi Making Class", description: "Learn to prepare sushi from professional chefs" },
      { name: "Onsen (Hot Spring) Bathing", description: "Relax in traditional Japanese thermal baths" },
      { name: "Ikebana Flower Arrangement", description: "Discover the meditative art of Japanese floral design" },
      { name: "Kabuki Theater", description: "Watch classical Japanese dance-drama performances" }
    ],
    activities: ["Sumo stable morning practice visits", "Private tea ceremony lessons", "Baseball game tickets with local guide", "Calligraphy workshops", "Sake brewery tours", "Traditional cooking classes"],
    bestTime: "Sumo tournaments: January, May, September (Tokyo); March (Osaka); July (Nagoya); November (Fukuoka)",
    duration: "Half-day to full-day experiences",
    tips: ["Book sumo experiences well in advance", "Tea ceremony requires sitting on tatami - inform us of mobility needs", "Baseball games are family-friendly with great food"]
  }
};

export default function DestinationDetailPage() {
  const params = useParams<{ id: string }>();
  const destination = destinationsData[params.id || ""];

  if (!destination) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Destination not found</h1>
          <Link href="/destinations">
            <Button>View All Destinations</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px]">
        <div className="absolute inset-0">
          <img 
            src={destination.image} 
            alt={destination.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        </div>
        
        <div className="absolute top-6 left-6 z-20">
          <Link href="/destinations">
            <Button variant="secondary" className="rounded-full" data-testid="button-back-destinations">
              <ArrowLeft className="w-4 h-4 mr-2" />
              All Destinations
            </Button>
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
          <div className="container mx-auto max-w-5xl">
            <div className="flex flex-wrap gap-2 mb-3">
              {destination.tags.map(tag => (
                <span key={tag} className="text-xs uppercase tracking-wider font-bold text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-2">{destination.title}</h1>
            <p className="text-xl text-white/80 italic">{destination.heroText}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="py-16">
        <div className="container px-4 md:px-6 mx-auto max-w-5xl">
          {/* Overview */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{destination.overview}</p>
            
            <div className="grid grid-cols-2 gap-6 mt-6 p-6 bg-muted/30 rounded-xl">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div>
                  <span className="text-sm text-muted-foreground block">Best Time to Visit</span>
                  <span className="font-medium">{destination.bestTime}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-1" />
                <div>
                  <span className="text-sm text-muted-foreground block">Recommended Duration</span>
                  <span className="font-medium">{destination.duration}</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Highlights */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-2">
              <Star className="w-6 h-6" /> Top Highlights
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {destination.highlights.map((highlight, index) => (
                <div key={index} className="p-4 bg-card rounded-xl shadow-sm border border-border hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-primary mb-1">{highlight.name}</h3>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Activities */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-serif font-bold text-primary mb-6">Things to Do</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {destination.activities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>{activity}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Tips */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-serif font-bold text-primary mb-6">Travel Tips</h2>
            <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
              <ul className="space-y-3">
                {destination.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-muted-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center p-8 bg-primary text-primary-foreground rounded-2xl"
          >
            <h3 className="text-2xl font-serif font-bold mb-2">Ready to Explore {destination.title}?</h3>
            <p className="opacity-80 mb-6">Let us plan your perfect journey with private transportation and expert guidance.</p>
            <Link href="/#contact">
              <Button size="lg" variant="secondary" className="rounded-full" data-testid="button-get-quote">
                Get a Free Quote
              </Button>
            </Link>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <p className="opacity-80">AA Japan Tours - Your Journey, Our Expertise</p>
          <div className="flex justify-center gap-4 mt-4">
            <Link href="/">
              <Button variant="link" className="text-primary-foreground">Home</Button>
            </Link>
            <Link href="/destinations">
              <Button variant="link" className="text-primary-foreground">All Destinations</Button>
            </Link>
          </div>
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
