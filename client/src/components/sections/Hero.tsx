import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, Search, MapPin, Calendar, Users, Compass } from "lucide-react";
import { useState, useEffect } from "react";
import heroImage from "@assets/generated_images/tokyo_sunset_with_mt_fuji.png";

function CompactSearchBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="mt-8 w-full max-w-3xl mx-auto"
    >
      <div className="bg-white rounded-full shadow-2xl p-2 flex items-center gap-1">
        <div className="flex-1 flex items-center gap-1 divide-x divide-gray-200">
          <div className="flex-1 px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
            <div className="text-xs text-gray-500 font-medium">Where</div>
            <div className="text-sm text-gray-800 font-medium flex items-center gap-1">
              <MapPin className="w-3 h-3 text-gray-400" />
              Anywhere
            </div>
          </div>
          <div className="flex-1 px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
            <div className="text-xs text-gray-500 font-medium">What</div>
            <div className="text-sm text-gray-800 font-medium flex items-center gap-1">
              <Compass className="w-3 h-3 text-gray-400" />
              Anything
            </div>
          </div>
          <div className="flex-1 px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
            <div className="text-xs text-gray-500 font-medium">When</div>
            <div className="text-sm text-gray-800 font-medium flex items-center gap-1">
              <Calendar className="w-3 h-3 text-gray-400" />
              Add dates
            </div>
          </div>
          <div className="flex-1 px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
            <div className="text-xs text-gray-500 font-medium">How many</div>
            <div className="text-sm text-gray-800 font-medium flex items-center gap-1">
              <Users className="w-3 h-3 text-gray-400" />
              Add guests
            </div>
          </div>
        </div>
        <button className="bg-[#e53e3e] hover:bg-[#c53030] text-white rounded-full p-3 transition-colors">
          <Search className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  useEffect(() => {
    const launchDate = new Date("2026-01-01T00:00:00+09:00").getTime();
    
    const updateCountdown = () => {
      const now = Date.now();
      const difference = launchDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="mb-4"
    >
      <div className="inline-block bg-primary/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-xl border border-white/10">
        <div className="text-white/80 text-[10px] font-medium mb-1 tracking-wide">Official Launch</div>
        <div className="flex items-center gap-1.5 md:gap-2">
          <div className="text-center">
            <div className="text-lg md:text-xl font-bold text-white" data-testid="countdown-days">{String(timeLeft.days).padStart(2, '0')}</div>
            <div className="text-[8px] text-white/70 uppercase tracking-wider">Days</div>
          </div>
          <span className="text-sm text-white/50">:</span>
          <div className="text-center">
            <div className="text-lg md:text-xl font-bold text-white" data-testid="countdown-hours">{String(timeLeft.hours).padStart(2, '0')}</div>
            <div className="text-[8px] text-white/70 uppercase tracking-wider">Hours</div>
          </div>
          <span className="text-sm text-white/50">:</span>
          <div className="text-center">
            <div className="text-lg md:text-xl font-bold text-white" data-testid="countdown-minutes">{String(timeLeft.minutes).padStart(2, '0')}</div>
            <div className="text-[8px] text-white/70 uppercase tracking-wider">Min</div>
          </div>
          <span className="text-sm text-white/50">:</span>
          <div className="text-center">
            <div className="text-lg md:text-xl font-bold text-white" data-testid="countdown-seconds">{String(timeLeft.seconds).padStart(2, '0')}</div>
            <div className="text-[8px] text-white/70 uppercase tracking-wider">Sec</div>
          </div>
        </div>
        <div className="text-white/60 text-[8px] mt-1 text-center">January 1, 2026 • Japan Time</div>
      </div>
    </motion.div>
  );
}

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
      <div className="relative z-20 container px-4 md:px-6 text-center text-white max-w-4xl mx-auto pt-20 md:pt-24">
        {/* Countdown Timer */}
        <CountdownTimer />
        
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
          className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight md:leading-tight mb-4"
        >
          Your Journey, <br/>
          <span className="italic font-light text-white/90">Curated by Experts.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-6 leading-relaxed"
        >
          Experience Japan with the convenience of a private driver and the expertise of a local guide. Fully customizable itineraries for families, groups, and VIPs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" className="rounded-full px-8 h-14 text-base bg-white text-[#1a2e4a] hover:bg-white/90 w-full sm:w-auto font-semibold" asChild>
            <a href="#contact">Start Planning</a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-white text-white hover:bg-white/10 w-full sm:w-auto bg-transparent backdrop-blur-sm" asChild>
            <a href="#services">Explore Services</a>
          </Button>
        </motion.div>

        {/* MOCKUP: Compact Search Bar */}
        <CompactSearchBar />
      </div>
    </section>
  );
}
