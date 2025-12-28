import { useState, useCallback } from "react";
import { ChevronRight, Check, Minus, Plus, CreditCard, Loader2, CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useTripConfig } from "@/contexts/TripContext";
import { useMutation } from "@tanstack/react-query";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

import vanImage from "@assets/generated_images/black_mercedes_v-class_at_ryokan.png";
import busImage from "@assets/generated_images/modern_tour_bus_japan.png";

const locations = ["Tokyo", "Osaka", "Kyoto", "Fuji", "Fukuoka"];

const destinationsByCity: Record<string, string[]> = {
  Tokyo: [
    "Shibuya Crossing", "Senso-ji Temple", "Tokyo Skytree", "Harajuku", 
    "Teamlab Borderless / Planets", "Tokyo Tower", "Odaiba", "Ueno Park", 
    "Nezu Shrine", "Hamarikyu Gardens", "Meiji Shrine", "Akihabara", 
    "Ginza", "Imperial Palace", "Tsukiji Outer Market"
  ],
  Osaka: [
    "Dotonbori", "Osaka Castle", "Kuromon Market", "Shinsekai", 
    "Universal Studios Japan", "Umeda Sky Building", "Shitennoji Temple", 
    "Abeno Harukas", "Namba Yasaka Shrine", "Tennoji Zoo"
  ],
  Kyoto: [
    "Fushimi Inari Shrine", "Kinkaku-ji", "Arashiyama Bamboo Grove", 
    "Gion District", "Kiyomizu-dera", "Nijo Castle", "Nishiki Market", 
    "Ryoan-ji Temple", "Pontocho Alley", "Philosopher's Path"
  ],
  Fuji: [
    "Lake Kawaguchiko", "Chureito Pagoda", "Hakone", "Oshino Hakkai", 
    "Fuji-Q Highland", "Izu Peninsula", "Shiraito Falls", "Gotemba Outlets", 
    "Ice Cave", "Fuji Five Lakes"
  ],
  Fukuoka: [
    "Yatai Food Stalls", "Ohori Park", "Kushida Shrine", "Dazaifu Tenmangu", 
    "Canal City", "Momochi Beach", "Nanzoin Temple", "Yanagawa Canal", 
    "Nokonoshima Island", "Hakata Station"
  ]
};

const vehicles = [
  {
    id: "luxury-van",
    name: "Luxury Van",
    capacity: "1-8 People",
    price: 600,
    desc: "Spacious comfort for couples, families, and small groups.",
    image: vanImage
  },
  {
    id: "mini-bus",
    name: "Mini Bus",
    capacity: "9-18 People",
    price: 1200,
    desc: "Ideal for extended families or corporate teams.",
    image: busImage
  },
  {
    id: "large-bus",
    name: "Large Bus",
    capacity: "19-45 People",
    price: 2000,
    desc: "Complete solution for large tour groups.",
    image: busImage
  }
];

const GUIDE_PRICE = 600;

const culturalExperiences = [
  {
    id: "tea-ceremony",
    name: "Tea Ceremony and Kimono Experience",
    price: 55,
    desc: "Enjoy tea ceremony in kimono - includes professional dressing and matcha preparation with a tea master."
  },
  {
    id: "japanese-garden",
    name: "Japanese Garden Tour",
    price: 10,
    desc: "Explore serene traditional gardens with a knowledgeable guide."
  },
  {
    id: "calligraphy",
    name: "Calligraphy Workshop",
    price: 40,
    desc: "Master Japanese brush writing and create artwork to take home."
  },
  {
    id: "ramen-class",
    name: "Ramen Making Class",
    price: 85,
    desc: "Learn to make authentic ramen from professional chefs and enjoy your creations."
  },
  {
    id: "sake-tasting",
    name: "Sake Brewery Tour & Tasting",
    price: 60,
    desc: "Visit a sake brewery, learn the brewing process, and taste premium sake."
  },
  {
    id: "onsen",
    name: "Onsen (Hot Spring) Experience",
    price: 35,
    desc: "Relax in traditional Japanese thermal baths with scenic views."
  },
  {
    id: "samurai",
    name: "Samurai Sword Experience",
    price: 70,
    desc: "Train in sword techniques and learn samurai traditions."
  },
  {
    id: "zen-meditation",
    name: "Zen Meditation Session",
    price: 35,
    desc: "Experience zazen meditation at a traditional temple with a monk.",
    comingSoon: true
  },
  {
    id: "taiko-drumming",
    name: "Taiko Drumming",
    price: 55,
    desc: "Experience the powerful rhythms of traditional Japanese drums.",
    comingSoon: true
  },
  {
    id: "ikebana",
    name: "Ikebana Flower Arrangement",
    price: 50,
    desc: "Discover the meditative art of Japanese floral design with a master.",
    comingSoon: true
  }
];

const ticketBookingOptions = [
  {
    id: "sumo-wrestling",
    name: "Sumo Wrestling Tournament",
    price: 80,
    desc: "Watch Japan's national sport at a grand tournament with premium seating."
  },
  {
    id: "baseball",
    name: "Japanese Baseball Game",
    price: 65,
    desc: "Experience the electric atmosphere of NPB games with local fans."
  },
  {
    id: "disneyland",
    name: "Tokyo Disneyland / DisneySea",
    price: 75,
    desc: "Magical day at Japan's most popular theme parks with skip-the-line options."
  },
  {
    id: "teamlab",
    name: "TeamLab Borderless / Planets",
    price: 35,
    desc: "Immersive digital art museum with stunning interactive installations."
  },
  {
    id: "kabuki",
    name: "Kabuki Theater",
    price: 95,
    desc: "Watch classical Japanese dance-drama at a historic theater."
  },
  {
    id: "universal-studios",
    name: "Universal Studios Japan",
    price: 80,
    desc: "World-class theme park in Osaka with exclusive attractions and shows."
  },
  {
    id: "ghibli-museum",
    name: "Ghibli Museum",
    price: 25,
    desc: "Explore the magical world of Studio Ghibli animations in Mitaka."
  },
  {
    id: "robot-restaurant",
    name: "Robot Restaurant Show",
    price: 85,
    desc: "Wild and colorful robot cabaret show in Shinjuku's entertainment district."
  },
  {
    id: "fuji-q",
    name: "Fuji-Q Highland",
    price: 60,
    desc: "Thrilling amusement park with world-record roller coasters and Fuji views."
  }
];

export function TripPlanner() {
  const { config, updateConfig } = useTripConfig();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isDestinationsModalOpen, setIsDestinationsModalOpen] = useState(false);
  const [isCultureModalOpen, setIsCultureModalOpen] = useState(false);
  const [isTicketBookingModalOpen, setIsTicketBookingModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    name: "",
    email: "",
    dates: "",
    message: ""
  });

  const createInquiryMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/trip-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error("Failed to create inquiry");
      return response.json();
    }
  });

  const checkoutMutation = useMutation({
    mutationFn: async (inquiryId: number) => {
      const response = await fetch(`/api/trip-inquiries/${inquiryId}/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to create checkout");
      }
      return response.json();
    },
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error: Error) => {
      alert(`Payment error: ${error.message}. Please try again.`);
    }
  });

  const handlePayDeposit = async () => {
    if (!paymentForm.name || !paymentForm.email || !paymentForm.dates) return;
    
    if (!executeRecaptcha) {
      alert('Security check not ready. Please try again.');
      return;
    }
    
    const recaptchaToken = await executeRecaptcha('payment');
    
    const total = calculateTotal();
    const deposit = Math.round(total * 0.2);
    
    const inquiryData = {
      name: paymentForm.name,
      email: paymentForm.email,
      dates: paymentForm.dates,
      guests: config.numberOfPeople.toString(),
      message: paymentForm.message || null,
      location: config.location,
      hasVehicle: config.hasVehicle,
      vehicleType: config.vehicleType,
      hasGuide: config.hasGuide,
      hasRestaurants: config.hasRestaurants,
      hasTickets: config.hasTickets,
      hasVip: config.hasVip,
      hasCulture: config.hasCulture,
      cultureExperiences: config.cultureExperiences,
      estimatedTotal: total,
      depositAmount: deposit,
      numberOfPeople: config.numberOfPeople,
      recaptchaToken: recaptchaToken
    };

    const inquiry = await createInquiryMutation.mutateAsync(inquiryData);
    await checkoutMutation.mutateAsync(inquiry.id);
  };

  const toggleCultureExperience = (experienceId: string) => {
    const current = config.ticketExperiences;
    if (current.includes(experienceId)) {
      updateConfig({ ticketExperiences: current.filter(e => e !== experienceId) });
    } else {
      updateConfig({ ticketExperiences: [...current, experienceId] });
    }
  };

  const toggleTicketBooking = (bookingId: string) => {
    const current = config.ticketBookings || [];
    if (current.includes(bookingId)) {
      updateConfig({ ticketBookings: current.filter(e => e !== bookingId) });
    } else {
      updateConfig({ ticketBookings: [...current, bookingId] });
    }
  };

  const toggleDestination = (destination: string) => {
    const current = config.selectedDestinations || [];
    if (current.includes(destination)) {
      updateConfig({ selectedDestinations: current.filter(d => d !== destination) });
    } else {
      updateConfig({ selectedDestinations: [...current, destination] });
    }
  };

  const calculateCultureTotal = () => {
    return config.ticketExperiences.reduce((total, id) => {
      const exp = culturalExperiences.find(t => t.id === id);
      return total + (exp?.price || 0);
    }, 0);
  };

  const calculateTicketBookingTotal = () => {
    return (config.ticketBookings || []).reduce((total, id) => {
      const booking = ticketBookingOptions.find(t => t.id === id);
      return total + (booking?.price || 0);
    }, 0);
  };

  const selectedVehicle = vehicles.find(v => v.id === config.vehicleType) || vehicles[0];

  const calculateTotal = () => {
    let total = 0;
    if (config.hasVehicle) {
      total += selectedVehicle.price;
    }
    if (config.hasGuide) {
      total += GUIDE_PRICE;
    }
    if (config.ticketExperiences.length > 0) {
      total += Math.round(calculateCultureTotal() * 1.2 * config.numberOfPeople);
    }
    if ((config.ticketBookings || []).length > 0) {
      total += Math.round(calculateTicketBookingTotal() * 1.2 * config.numberOfPeople);
    }
    return total;
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const hasHandlingFeeOnly = (config.hasRestaurants || config.ticketExperiences.length > 0 || (config.ticketBookings || []).length > 0 || config.hasVip || config.hasCulture) && 
                              !config.hasVehicle && !config.hasGuide;

  const SettingRow = ({ 
    label, 
    value, 
    subtext,
    onClick, 
    hasArrow = false,
    control
  }: { 
    label: string, 
    value?: string, 
    subtext?: string,
    onClick?: () => void, 
    hasArrow?: boolean,
    control?: React.ReactNode
  }) => (
    <div 
      className={cn(
        "flex items-center justify-between p-4 bg-card hover:bg-muted/50 transition-colors cursor-pointer border-b border-border last:border-0",
        !onClick && !control && "cursor-default hover:bg-card"
      )}
      onClick={onClick}
    >
      <div className="flex flex-col">
        <span className="text-foreground font-medium text-sm">{label}</span>
        {subtext && <span className="text-muted-foreground text-xs mt-0.5">{subtext}</span>}
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-muted-foreground text-sm">{value}</span>}
        {control}
        {hasArrow && <ChevronRight className="text-muted-foreground w-4 h-4" />}
      </div>
    </div>
  );

  return (
    <section id="planner" className="py-12 bg-secondary dark:bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-xl">
        
        {/* Estimated Total Only */}
        <h3 className="text-xl font-bold text-foreground mb-4 text-center">Estimated Total</h3>
        <div className={cn(
          "rounded-2xl p-6 shadow-lg",
          hasHandlingFeeOnly ? "bg-[#34C759] text-white" : "bg-primary text-primary-foreground"
        )}>
          <div className="space-y-4">
            <div>
              <span className="text-sm opacity-80">Per Day Starting From</span>
              <p className="text-4xl font-bold mt-1">
                {calculateTotal() > 0 ? `$${calculateTotal().toLocaleString()}~` : 
                 hasHandlingFeeOnly ? "Contact for Quote" : "$600~"}
              </p>
            </div>
            
            {/* Default summary for Luxury Van */}
            <div className="pt-4 border-t border-white/20 text-sm space-y-2">
              <div className="flex justify-between">
                <span className="opacity-80">Luxury Van</span>
                <span>$600~</span>
              </div>
            </div>
            
            {/* Deposit Fee */}
            <div className="pt-4 border-t border-white/20">
              <div className="flex justify-between items-center">
                <span className="text-sm opacity-80">Deposit (20%)</span>
                <span className="text-xl font-bold">$120~</span>
              </div>
            </div>

            <div className="pt-4">
              <span className="text-xs opacity-60 block mb-4">
                *Starting price per day. Final quote provided after inquiry.
              </span>
              <div className="space-y-3">
                <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg"
                      variant="secondary"
                      className="w-full rounded-full bg-card text-primary hover:bg-card/90 font-semibold"
                      data-testid="button-pay-deposit"
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pay Deposit ($120)
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card text-foreground max-w-md">
                    <DialogHeader>
                      <DialogTitle>Pay Deposit</DialogTitle>
                      <DialogDescription>
                        Secure your booking with a 20% deposit. You'll be redirected to our secure payment page.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="pay-name">Full Name *</Label>
                        <Input 
                          id="pay-name"
                          value={paymentForm.name}
                          onChange={(e) => setPaymentForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Taro Tanaka"
                          data-testid="input-pay-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pay-email">Email *</Label>
                        <Input 
                          id="pay-email"
                          type="email"
                          value={paymentForm.email}
                          onChange={(e) => setPaymentForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="your@email.com"
                          data-testid="input-pay-email"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pay-dates">Travel Dates *</Label>
                        <Input 
                          id="pay-dates"
                          value={paymentForm.dates}
                          onChange={(e) => setPaymentForm(prev => ({ ...prev, dates: e.target.value }))}
                          placeholder="e.g., March 15-20, 2025"
                          data-testid="input-pay-dates"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pay-message">Special Requests (Optional)</Label>
                        <Input 
                          id="pay-message"
                          value={paymentForm.message}
                          onChange={(e) => setPaymentForm(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Any special requirements"
                          data-testid="input-pay-message"
                        />
                      </div>
                      
                      <div className="bg-muted rounded-lg p-4 mt-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground">Trip Total</span>
                          <span className="font-medium">$600~</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold mt-2">
                          <span>Deposit (20%)</span>
                          <span className="text-primary">$120</span>
                        </div>
                      </div>
                      
                      <Button 
                        className="w-full"
                        onClick={handlePayDeposit}
                        disabled={!paymentForm.name || !paymentForm.email || !paymentForm.dates || createInquiryMutation.isPending || checkoutMutation.isPending}
                        data-testid="button-proceed-payment"
                      >
                        {(createInquiryMutation.isPending || checkoutMutation.isPending) ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <CreditCard className="w-4 h-4 mr-2" />
                            Proceed to Payment
                          </>
                        )}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button 
                  size="lg"
                  variant="secondary"
                  className="w-full rounded-full font-semibold bg-white/20 border-2 border-white hover:bg-white/30 text-white"
                  onClick={scrollToContact}
                  data-testid="button-get-quote"
                >
                  Or Get Quote First
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
