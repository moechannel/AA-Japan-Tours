import { Star, Quote, ExternalLink } from "lucide-react";
import viatorBadge from "@assets/スクリーンショット_2025-12-12_121507_1765509341672.png";

const reviews = [
  {
    id: 1,
    name: "Rogelio R.",
    date: "Jun 2025",
    rating: 5,
    title: "Amazing, amazing,...",
    content: "Amazing, amazing, amazing, they went above and beyond for all of us, any schedule changes or detours were properly dealt with."
  },
  {
    id: 2,
    name: "Rick M.",
    date: "Jun 2024",
    rating: 5,
    title: "Tokyo VIP tour",
    content: "Maeto-san was a great guide and took very good care of us, Skytree was an amazing view of Tokyo and lets you appreciate the true vastness of all of Tokyo. Very pleasant day and the sashimi lunch Maeto-san recommended was delicious."
  },
  {
    id: 3,
    name: "Kathleen J.",
    date: "Jun 2024",
    rating: 5,
    title: "The Perfect Way to See Tokyo",
    content: "This was the best way to see Tokyo! Our guide was extremely knowledgeable and fluent in both English and Japanese. Our driver Mr. T dropped us off in front of each location saving us a lot of extra walking."
  },
  {
    id: 4,
    name: "Kristin H.",
    date: "Jun 2024",
    rating: 5,
    title: "Best 1day tour of Tokyo!",
    content: "Amazing day! Goto was such a great tour guide. He took time to get to know us and designed a perfect itinerary. The car was impeccable and the driver was so sweet and professional. I highly recommend this tour!"
  },
  {
    id: 5,
    name: "James R.",
    date: "May 2024",
    rating: 5,
    title: "World class. Best private tour ever.",
    content: "Chris was awesome. He grew up in the states and Japan and is fluent in English and Japanese. We had a world class experience."
  },
  {
    id: 6,
    name: "Dawn V.",
    date: "Apr 2024",
    rating: 5,
    title: "STOP SEARCHING!! You found the best",
    content: "So many positive things to say about Chris and the gentleman who drove us around, Mr T. Chris was professional yet laid back and very accommodating to what we wanted to see and do."
  }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/50'}`}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-secondary/10 dark:bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16">
          {/* Prominent 5-Star Banner */}
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-primary px-6 py-3 rounded-full mb-8 shadow-lg">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <span className="font-bold text-lg">5-Star Rated on Viator</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-primary">
            What Our Guests Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Trusted by travelers from around the world. 100% of our guests recommend us!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <a 
              href="https://www.viator.com/tours/Roppongi/Private-Custom-Tokyo-Tour-in-a-Luxury-Vehicle/d51051-43605P1"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card rounded-2xl p-6 shadow-lg border-2 border-yellow-400 flex items-center gap-4 hover:shadow-xl transition-shadow cursor-pointer group"
              data-testid="link-viator-badge"
            >
              <div className="text-center">
                <div className="text-5xl font-bold text-primary">5.0</div>
                <div className="flex justify-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-sm text-muted-foreground mt-1 font-medium">Perfect Score</div>
              </div>
              <div className="h-16 w-px bg-border"></div>
              <div className="text-left">
                <div className="text-lg font-bold text-primary">Badge of Excellence</div>
                <div className="text-sm text-muted-foreground">Recommended by 100% of travelers</div>
                <div className="text-sm text-yellow-600 font-medium flex items-center gap-1 mt-2 group-hover:underline">
                  View on Viator <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-primary/5"
              data-testid={`card-review-${review.id}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <StarRating rating={review.rating} />
                  <h4 className="font-bold text-primary mt-2">{review.title}</h4>
                </div>
                <Quote className="w-8 h-8 text-secondary/30" />
              </div>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {review.content}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="font-medium text-sm text-primary">{review.name}</span>
                <span className="text-xs text-muted-foreground">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a 
            href="https://www.viator.com/tours/Roppongi/Private-Custom-Tokyo-Tour-in-a-Luxury-Vehicle/d51051-43605P1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors font-medium"
            data-testid="button-view-all-reviews"
          >
            View All Reviews on Viator <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
