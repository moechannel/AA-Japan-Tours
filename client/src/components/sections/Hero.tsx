import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import heroImage from "@assets/generated_images/tokyo_sunset_with_mt_fuji.png";

export function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/30 z-10" /> {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 z-10" />
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src={heroImage}
          alt="Tokyo Sunset with Mt Fuji"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container px-4 md:px-6 text-center text-white max-w-4xl mx-auto">
        {/* Viator-style Badge */}
        <motion.a
          href="https://www.viator.com/tours/Roppongi/Private-Custom-Tokyo-Tour-in-a-Luxury-Vehicle/d51051-43605P1"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-3 py-2 px-5 rounded-full bg-white/95 backdrop-blur-sm font-bold text-sm mb-6 hover:bg-white transition-colors shadow-lg"
          data-testid="badge-viator-hero"
        >
          <span className="text-[#00aa6c] font-bold" style={{ fontFamily: 'Arial, sans-serif' }}>viator</span>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#00aa6c] text-[#00aa6c]" />
            ))}
          </div>
          <span className="text-gray-800 font-semibold">5.0</span>
        </motion.a>

        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs md:text-sm font-medium tracking-wider mb-6 uppercase"
        >
          Tokyo Based • Private Driver • Custom Planning
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight md:leading-tight mb-6"
        >
          Your Journey, <br/>
          <span className="italic font-light text-white/90">Curated by Experts.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Experience Japan with the convenience of a private driver and the expertise of a local guide. Fully customizable itineraries for families, groups, and VIPs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" className="rounded-full px-8 h-14 text-base bg-white text-primary hover:bg-white/90 w-full sm:w-auto" asChild>
            <a href="#contact">Start Planning</a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-white text-white hover:bg-white/10 w-full sm:w-auto bg-transparent backdrop-blur-sm" asChild>
            <a href="#services">Explore Services</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
