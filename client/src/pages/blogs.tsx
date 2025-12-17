import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "ultimate-tokyo-food-guide",
    title: "The Ultimate Tokyo Food Guide: From Michelin Stars to Street Eats",
    excerpt: "Discover the best culinary experiences in Tokyo, from world-renowned Michelin-starred restaurants to hidden ramen shops tucked away in quiet alleyways.",
    content: `Tokyo is a food lover's paradise, offering an incredible range of culinary experiences that span from humble street food stalls to the highest concentration of Michelin-starred restaurants in the world.

For the ultimate fine dining experience, consider visiting Sukiyabashi Jiro in Ginza, where master sushi chef Jiro Ono has perfected his craft over decades. Reservations are notoriously difficult to obtain, but our concierge service can help arrange this once-in-a-lifetime experience.

For a more casual but equally authentic experience, head to the narrow alleyways of Yurakucho, where tiny yakitori joints have been serving perfectly grilled chicken skewers to salarymen for generations. The smoky atmosphere and ice-cold beer make for an unforgettable evening.

Don't miss the Tsukiji Outer Market for the freshest seafood breakfast you'll ever have. While the famous inner market has moved to Toyosu, the outer market remains a vibrant destination for food lovers seeking fresh sashimi, tamagoyaki (sweet omelet), and the best tuna donburi in the city.

Ramen enthusiasts should venture to Ramen Street in Tokyo Station, where eight of the country's best ramen shops compete for your attention. From rich tonkotsu to delicate shoyu, every bowl tells a story of regional tradition and culinary innovation.

Our private drivers can take you on a customized food tour through Tokyo's diverse neighborhoods, ensuring you experience the best of both Michelin-starred excellence and authentic street food culture.`,
    coverImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-15",
    category: "Food & Dining"
  },
  {
    id: 2,
    slug: "cherry-blossom-viewing-guide",
    title: "Cherry Blossom Season 2026: Best Viewing Spots and Timing",
    excerpt: "Plan your perfect hanami experience with our comprehensive guide to Japan's cherry blossom season, including peak bloom forecasts and secret viewing locations.",
    content: `Cherry blossom season, or sakura season, is Japan's most magical time of year. The delicate pink and white blossoms transform the entire country into a living painting, and participating in hanami (flower viewing) is an essential Japanese cultural experience.

The 2026 cherry blossom season is expected to begin in late March in Kyushu and sweep northward through the country, reaching Tokyo around the first week of April and Hokkaido by early May.

In Tokyo, some of our favorite viewing spots include:

Ueno Park - One of Tokyo's most popular hanami destinations, with over 1,000 cherry trees lining the main pathway. Arrive early to secure a prime picnic spot.

Meguro River - The canal is lined with 800 cherry trees that create a stunning pink tunnel. Evening illuminations make this spot particularly romantic.

Shinjuku Gyoen - This spacious garden offers multiple varieties of cherry trees, extending the viewing season and providing a more peaceful alternative to crowded parks.

Chidorigafuchi - The moat surrounding the Imperial Palace becomes a sea of pink, and rowboat rentals allow you to experience the blossoms from the water.

For those seeking a more exclusive experience, our private tours can take you to lesser-known spots away from the crowds, including temple gardens in Kamakura and the historic streets of Kawagoe.

Book your cherry blossom tour early, as this is our most popular season and availability fills quickly.`,
    coverImage: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-10",
    category: "Seasonal"
  },
  {
    id: 3,
    slug: "kyoto-temple-walking-tour",
    title: "Kyoto's Most Beautiful Temples: A Walking Tour Itinerary",
    excerpt: "Experience the serene beauty of Kyoto's ancient temples with this carefully curated walking route, perfect for first-time visitors and returning travelers alike.",
    content: `Kyoto, Japan's ancient capital, is home to over 2,000 temples and shrines. While it's impossible to see them all, this carefully curated walking tour will take you through some of the most spectacular and spiritually significant sites.

Morning: Eastern Kyoto

Begin your day early at Fushimi Inari Shrine, famous for its thousands of vermillion torii gates winding up the mountainside. Arriving before 7 AM means you'll have the iconic paths largely to yourself.

From there, head to Kiyomizu-dera, a UNESCO World Heritage site perched on a hillside with stunning views of the city. The wooden stage extending from the main hall is an architectural marvel built without a single nail.

Midday: Gion and Higashiyama

Walk through the preserved streets of Higashiyama district, stopping at Kodai-ji Temple with its beautiful Zen gardens. This area is perfect for lunch at a traditional kaiseki restaurant.

Continue to Yasaka Shrine, the guardian shrine of the Gion district, before exploring the atmospheric streets where geiko (Kyoto geisha) can still be spotted in the evening hours.

Afternoon: Northern Kyoto

Take a taxi or our private car to Kinkaku-ji, the famous Golden Pavilion. The reflection of the gold-leaf-covered temple in the mirror pond is one of Japan's most iconic images.

End your temple tour at Ryoan-ji, home to Japan's most famous Zen rock garden. The 15 stones arranged on raked white gravel have inspired contemplation for over 500 years.

Our English-speaking guides can provide historical context and cultural insights that bring each temple's story to life.`,
    coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-08",
    category: "Culture"
  },
  {
    id: 4,
    slug: "mount-fuji-day-trip",
    title: "Mount Fuji Day Trip: Everything You Need to Know",
    excerpt: "Your complete guide to visiting Japan's iconic mountain, including the best viewpoints, seasonal considerations, and insider tips for photography.",
    content: `Mount Fuji, Japan's highest peak at 3,776 meters, is an iconic symbol of the country and a must-see destination for any visitor. While climbing the mountain is a bucket-list experience, there are many ways to appreciate Fuji-san's majesty without making the strenuous ascent.

Best Viewing Spots

Kawaguchiko - The most accessible of the Fuji Five Lakes, offering classic views of the mountain reflected in the still waters. The Chureito Pagoda nearby provides one of the most photographed views in all of Japan.

Hakone - This hot spring resort town offers views of Fuji across Lake Ashi. Combine mountain viewing with a relaxing onsen experience.

Shizuoka Side - The lesser-visited southern approach offers different perspectives and fewer crowds. Nihondaira offers panoramic views on clear days.

Seasonal Considerations

Winter (December-February) - The clearest skies and best chance of seeing the snow-capped peak, though temperatures are cold.

Spring (March-May) - Cherry blossoms frame the mountain beautifully, but morning mist can obscure views.

Summer (July-August) - The official climbing season, but clouds often obscure the peak.

Autumn (September-November) - Fall foliage adds brilliant colors to the landscape.

Photography Tips

The best time for photography is early morning, when the air is clearest and the light is soft. Diamond Fuji, when the sun appears to balance on the summit, occurs twice yearly and is a prized photographic moment.

Our private car service from Tokyo makes Mount Fuji easily accessible as a day trip, with flexible itineraries that can include multiple viewpoints, local cuisine, and cultural experiences.`,
    coverImage: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-05",
    category: "Nature"
  },
  {
    id: 5,
    slug: "japanese-tea-ceremony-guide",
    title: "Understanding the Japanese Tea Ceremony: A Cultural Deep Dive",
    excerpt: "Learn about the rich history and profound meaning behind Japan's traditional tea ceremony, and how to experience it authentically during your visit.",
    content: `The Japanese tea ceremony, known as chado or sado (the way of tea), is far more than simply drinking tea. It is a spiritual practice that embodies Japanese aesthetics, philosophy, and the pursuit of harmony, respect, purity, and tranquility.

Historical Origins

The tea ceremony was developed in the 16th century by tea master Sen no Rikyu, who refined the practice into an art form that remains largely unchanged today. What began as a social activity among the warrior class evolved into a meditative practice that influenced Japanese architecture, gardens, flower arranging, and ceramics.

The Four Principles

Wa (Harmony) - Between guests, host, and nature
Kei (Respect) - For all people and things
Sei (Purity) - Of heart and mind
Jaku (Tranquility) - Achieved through the first three principles

What to Expect

A traditional tea ceremony takes place in a purpose-built tea house with a small entrance that requires guests to bow, symbolizing humility. The host prepares matcha (powdered green tea) using precise, choreographed movements that have been practiced for centuries.

Every element is intentional: the seasonal scroll in the alcove, the arrangement of flowers, the choice of tea bowl. Wagashi (traditional sweets) are served before the tea to balance the bitter flavor.

Where to Experience

We arrange private tea ceremony experiences in Kyoto's historic tea houses, where you can learn from masters who have dedicated their lives to this art. Unlike tourist-oriented demonstrations, these authentic experiences provide genuine insight into Japanese culture.

Our cultural experiences can be combined with kimono dressing for a truly immersive day in traditional Japan.`,
    coverImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-12-01",
    category: "Culture"
  },
  {
    id: 6,
    slug: "osaka-street-food-adventure",
    title: "Osaka Street Food Adventure: Dotonbori and Beyond",
    excerpt: "Explore Osaka's legendary food scene with this guide to the best street food, from takoyaki to okonomiyaki, in Japan's kitchen capital.",
    content: `Osaka proudly claims the title of Japan's Kitchen (tenka no daidokoro), and nowhere is this more evident than in the neon-lit streets of Dotonbori and the surrounding neighborhoods. Osakans are famous for their love of good food and their straightforward, friendly nature.

Essential Street Foods

Takoyaki - These crispy-on-the-outside, creamy-on-the-inside octopus balls are Osaka's signature dish. Watch skilled vendors flip them in special molded pans, then top them with sauce, mayo, bonito flakes, and seaweed.

Okonomiyaki - Often called "Japanese pizza" or "savory pancake," this grilled dish features cabbage, meat or seafood, and various toppings. The name means "grilled as you like it."

Kushikatsu - Deep-fried skewers of meat, vegetables, and seafood, dipped in a tangy sauce. The cardinal rule: never double-dip in the communal sauce!

Kitsune Udon - Osaka-style udon noodles in a lighter broth, topped with sweet fried tofu. Simple but deeply satisfying.

Best Areas for Eating

Dotonbori - The famous canal-side street is the heart of Osaka's food scene. The giant mechanical crab and running man signs are iconic.

Shinsekai - This retro neighborhood is kushikatsu central, with countless shops vying for your attention.

Kuromon Market - Known as "Osaka's Kitchen," this covered market offers fresh seafood, fruits, and prepared foods.

Food Culture

Osakans have a saying: "kuidaore," meaning to eat until you drop. Unlike more reserved Tokyo, Osaka's food culture is exuberant and social. Don't be surprised if locals strike up conversations about what you're eating.

Our Osaka day trips from Tokyo include guided food tours that take you beyond the tourist spots to local favorites known only to residents.`,
    coverImage: "https://images.unsplash.com/photo-1590559899731-a382cb8faa20?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-28",
    category: "Food & Dining"
  },
  {
    id: 7,
    slug: "onsen-etiquette-guide",
    title: "Japanese Onsen Etiquette: Your Complete Guide to Hot Spring Bathing",
    excerpt: "Everything you need to know about visiting Japanese hot springs, from proper etiquette to the best onsen towns for a relaxing getaway.",
    content: `Japanese hot springs, or onsen, have been central to the country's bathing culture for thousands of years. The mineral-rich waters are believed to have healing properties, and a visit to an onsen is an essential Japanese experience.

Basic Etiquette

Wash thoroughly before entering - The communal baths are for soaking, not washing. Use the shower stations to clean your body completely before entering the hot spring.

No swimsuits allowed - Traditional onsen are enjoyed nude. Most onsen have separate baths for men and women.

Small towel etiquette - You may bring a small towel into the bathing area, but it should never touch the water. Most people fold it and place it on their head.

No tattoos (usually) - Many traditional onsen prohibit tattooed guests due to historical associations with yakuza. However, attitudes are changing, and some onsen now welcome all guests. We can help you find tattoo-friendly options.

Be quiet and respectful - Onsen are places of relaxation. Keep conversations low and refrain from using phones.

Types of Onsen

Rotenburo - Outdoor baths with views of nature
Kashikiri - Private baths that can be reserved for families or couples
Ashiyu - Foot baths found in many onsen towns

Best Onsen Destinations

Hakone - Easily accessible from Tokyo, with mountain views
Kusatsu - Famous for its acidic waters and yubatake (hot water field)
Beppu - Japan's hot spring capital with various types of waters
Kinosaki - Charming town where you stroll between public baths in yukata

Our private car service can take you to exclusive ryokan (traditional inns) with private onsen, where you can experience this tradition in complete comfort and privacy.`,
    coverImage: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-25",
    category: "Wellness"
  },
  {
    id: 8,
    slug: "tokyo-shopping-districts",
    title: "Tokyo Shopping Guide: From Luxury Brands to Vintage Finds",
    excerpt: "Navigate Tokyo's diverse shopping districts like a local, from the high-end boutiques of Ginza to the quirky vintage stores of Shimokitazawa.",
    content: `Tokyo is a shopper's paradise, offering everything from cutting-edge fashion to traditional crafts, luxury brands to quirky vintage finds. Each neighborhood has its own distinct character and specialty.

Ginza - Luxury and Elegance

Tokyo's most prestigious shopping district is home to flagship stores of international luxury brands, department stores like Mitsukoshi and Wako, and the stunning Ginza Six mall. This is where to find high-end watches, jewelry, and designer fashion.

Harajuku/Omotesando - Fashion Forward

Omotesando's tree-lined boulevard features architectural masterpieces housing international brands. Nearby Harajuku is the birthplace of Japanese street fashion, with Cat Street and Takeshita-dori offering trendy boutiques and youth culture.

Shibuya - Youth Culture Central

Beyond the famous crossing, Shibuya offers department stores like Shibuya 109, electronics, and the latest in Japanese pop culture merchandise.

Shimokitazawa - Vintage and Alternative

This bohemian neighborhood is Tokyo's vintage capital, with countless secondhand clothing shops, record stores, and independent boutiques. Perfect for unique finds.

Akihabara - Electronics and Otaku Culture

The famous Electric Town has evolved into the center of anime, manga, and gaming culture, while still offering deals on electronics and cameras.

Asakusa - Traditional Crafts

The streets around Senso-ji Temple are lined with shops selling traditional goods: kimono, fans, pottery, and handmade crafts that make perfect souvenirs.

Nakameguro - Designer Lifestyle

This trendy neighborhood along the Meguro River features curated lifestyle shops, designer boutiques, and stylish cafes.

Our private shopping tours can be customized to your interests, with insider access to artisan workshops and personal shopping assistance at major department stores.`,
    coverImage: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-20",
    category: "Shopping"
  },
  {
    id: 9,
    slug: "traveling-with-kids-japan",
    title: "Family Travel in Japan: Tips for Visiting with Children",
    excerpt: "Make your family trip to Japan unforgettable with our guide to kid-friendly activities, accommodations, and practical tips for traveling with little ones.",
    content: `Japan is an incredibly family-friendly destination, with safe streets, excellent public facilities, and attractions that captivate children of all ages. Here's how to make the most of your family adventure.

Kid-Friendly Attractions

Tokyo Disneyland and DisneySea - Two world-class theme parks that are worth at least one full day each. DisneySea is unique to Japan and appeals to all ages.

teamLab Planets and Borderless - These immersive digital art museums are mesmerizing for children and adults alike.

Ghibli Museum - Reservations required but worth the effort for fans of Totoro, Spirited Away, and other beloved films.

Nara Deer Park - Children love feeding the friendly (and sometimes pushy!) deer that roam freely.

Robot Restaurant - A sensory overload of lights, music, and robots that kids find absolutely thrilling.

Practical Tips

Strollers - Japan is stroller-friendly, with elevators in most stations. However, some temples have stairs.

Food - Japanese children's menus (okosama sets) often include familiar items. Many restaurants welcome families.

Accommodations - Family rooms are available at many hotels. Ryokan with futons work well for families.

Transportation - Children under 6 ride free on trains; half-price for ages 6-11.

Toilets - Japan has the world's best public toilets, clean and often with changing facilities.

Family-Friendly Itineraries

We specialize in creating family-focused itineraries that balance cultural experiences with activities children enjoy. Our private vehicles accommodate families comfortably, with child seats available upon request.

Our guides are experienced in engaging children, making history and culture come alive through stories and interactive experiences.`,
    coverImage: "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-15",
    category: "Family Travel"
  },
  {
    id: 10,
    slug: "japanese-festivals-calendar",
    title: "Japan's Must-See Festivals: A Year-Round Calendar",
    excerpt: "From the snow festivals of Hokkaido to the summer fireworks of Tokyo, discover Japan's most spectacular matsuri and when to experience them.",
    content: `Japanese festivals (matsuri) offer windows into the country's spiritual traditions, community bonds, and artistic heritage. Throughout the year, thousands of festivals take place across Japan, ranging from intimate local celebrations to massive events drawing millions.

Winter Festivals

Sapporo Snow Festival (February) - Massive snow and ice sculptures illuminate the Hokkaido capital.

Yokote Kamakura Festival (February) - Hundreds of igloo-like snow houses light up with candles.

Spring Festivals

Takayama Spring Festival (April) - Ornate floats parade through this beautifully preserved mountain town.

Sanja Matsuri, Tokyo (May) - One of Tokyo's largest festivals, with portable shrines carried through Asakusa.

Summer Festivals

Gion Matsuri, Kyoto (July) - Japan's most famous festival, featuring elaborate floats and traditional music.

Tenjin Matsuri, Osaka (July) - Boat processions and fireworks on the river.

Sumida River Fireworks, Tokyo (July) - Nearly one million spectators watch 20,000 fireworks.

Awa Odori, Tokushima (August) - The largest dance festival in Japan, where anyone can join in.

Nebuta Matsuri, Aomori (August) - Massive illuminated floats depicting warriors and kabuki actors.

Autumn Festivals

Jidai Matsuri, Kyoto (October) - A historical parade featuring costumes from different eras.

Takayama Autumn Festival (October) - Evening illumination of the ornate festival floats.

Festival Tips

Arrive early - Popular festivals get extremely crowded.
Dress comfortably - You'll be standing and walking for hours.
Try festival food - Yakisoba, takoyaki, and kakigori (shaved ice) are festival staples.
Respect traditions - Some festivals have rules about photography or participation.

Our tours can be timed to coincide with major festivals, with knowledgeable guides who can explain the historical and spiritual significance of what you're witnessing.`,
    coverImage: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800",
    author: "AA Japan Tours",
    publishedAt: "2025-11-10",
    category: "Events"
  }
];

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="container px-4 md:px-6 mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              Travel Blog
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover travel tips, hidden gems, and stories from Japan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.id} href={`/blogs/${post.slug}`}>
                <article 
                  className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer h-full"
                  data-testid={`card-blog-${post.id}`}
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={post.coverImage} 
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-primary/90 text-white text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" asChild>
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
