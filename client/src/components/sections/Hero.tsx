import { motion } from "framer-motion";
import { Star, Search, CreditCard } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/tokyo_sunset_with_mt_fuji.png";

function CompactSearchBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="w-full max-w-4xl mx-auto px-4"
    >
      {/* Desktop version */}
      <div className="hidden md:flex bg-white rounded-full shadow-2xl p-2 items-center">
        <div className="flex-1 grid grid-cols-5 divide-x divide-gray-200">
          <div className="px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-l-full transition-colors">
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Destination</div>
            <div className="text-sm text-gray-800 font-medium truncate">Tokyo & Beyond</div>
          </div>
          <div className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Travel Dates</div>
            <div className="text-sm text-gray-800 font-medium truncate">Select dates</div>
          </div>
          <div className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Guests</div>
            <div className="text-sm text-gray-800 font-medium truncate">2 travelers</div>
          </div>
          <div className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Vehicle</div>
            <div className="text-sm text-gray-800 font-medium truncate">Luxury Van</div>
          </div>
          <div className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Guide</div>
            <div className="text-sm text-gray-800 font-medium truncate">English Guide</div>
          </div>
        </div>
        <a 
          href="#contact" 
          className="bg-[#1a2e4a] hover:bg-[#152438] text-white rounded-full px-6 py-3 ml-2 transition-colors flex-shrink-0 flex items-center gap-2 font-medium"
          data-testid="button-get-quote-hero"
        >
          <Search className="w-4 h-4" />
          Get Quote
        </a>
      </div>
      
      {/* Mobile version - simplified */}
      <a 
        href="#contact"
        className="md:hidden block bg-white rounded-full shadow-2xl p-4 text-center"
        data-testid="button-start-planning-mobile"
      >
        <div className="flex items-center justify-center gap-3">
          <Search className="w-5 h-5 text-[#1a2e4a]" />
          <span className="text-[#1a2e4a] font-semibold">Start Planning Your Trip</span>
        </div>
      </a>
    </motion.div>
  );
}

function EstimatedTotalBar() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="w-full max-w-5xl mx-auto px-4 mt-6"
    >
      {/* Desktop version */}
      <div className="hidden md:block bg-white rounded-full shadow-2xl p-4 md:p-5">
        <div className="flex items-center justify-between gap-8">
          {/* Price Info */}
          <div className="flex items-center gap-8">
            <div className="pl-4">
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Per Day From</span>
              <p className="text-2xl font-bold text-gray-800">$600~</p>
            </div>
            <div className="h-10 w-px bg-gray-200"></div>
            <div>
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Luxury Van</span>
              <p className="text-lg font-semibold text-gray-800">$600~</p>
            </div>
            <div className="h-10 w-px bg-gray-200"></div>
            <div>
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Deposit (20%)</span>
              <p className="text-xl font-bold text-gray-800">$120~</p>
            </div>
          </div>
          
          {/* Buttons */}
          <div className="flex gap-3 pr-2">
            <a 
              href="#planner"
              className="rounded-full bg-[#1a2e4a] text-white hover:bg-[#152438] font-semibold px-6 py-3 flex items-center gap-2 transition-colors"
              data-testid="button-pay-deposit-hero"
            >
              <CreditCard className="w-4 h-4" />
              Pay Deposit ($120)
            </a>
            <Button 
              size="lg"
              variant="outline"
              className="rounded-full font-semibold border-2 border-[#1a2e4a] text-[#1a2e4a] hover:bg-[#1a2e4a]/10 px-6"
              onClick={scrollToContact}
              data-testid="button-get-quote-total"
            >
              Or Get Quote First
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile version */}
      <div className="md:hidden bg-white rounded-2xl shadow-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Per Day From</span>
            <p className="text-2xl font-bold text-gray-800">$600~</p>
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Deposit</span>
            <p className="text-xl font-bold text-gray-800">$120~</p>
          </div>
        </div>
        <div className="flex gap-2">
          <a 
            href="#planner"
            className="flex-1 rounded-full bg-[#1a2e4a] text-white hover:bg-[#152438] font-semibold px-4 py-3 flex items-center justify-center gap-2 text-sm transition-colors"
          >
            <CreditCard className="w-4 h-4" />
            Pay Deposit
          </a>
          <Button 
            variant="outline"
            className="flex-1 rounded-full font-semibold border-2 border-[#1a2e4a] text-[#1a2e4a] hover:bg-[#1a2e4a]/10 text-sm"
            onClick={scrollToContact}
          >
            Get Quote
          </Button>
        </div>
      </div>
      
      <p className="text-center text-xs text-white/60 mt-3">
        *Starting price per day. Final quote provided after inquiry.
      </p>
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
    <section className="relative w-full min-h-[100vh] overflow-hidden flex items-center justify-center pb-8">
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

        {/* Compact Search Bar - Configure Your Trip */}
        <CompactSearchBar />
        
        {/* Estimated Total Bar */}
        <EstimatedTotalBar />
      </div>
    </section>
  );
}
