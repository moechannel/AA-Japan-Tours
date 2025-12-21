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
    <section id="planner" className="py-24 bg-secondary dark:bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-primary">Plan Your Journey</h2>
          <p className="text-muted-foreground text-lg">Customize your experience with a few taps</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Configure Your Trip */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Configure Your Trip</h3>
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border">
              {/* Location Selection */}
              <Dialog open={isLocationModalOpen} onOpenChange={setIsLocationModalOpen}>
                <DialogTrigger asChild>
                  <div>
                    <SettingRow 
                      label="Location" 
                      value={config.location} 
                      hasArrow 
                      onClick={() => setIsLocationModalOpen(true)}
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="bg-card border-border text-foreground max-w-md">
                  <DialogHeader>
                    <DialogTitle>Select Location</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-2 mt-4">
                    {locations.map((loc) => {
                      const isComingSoon = loc === "Fukuoka";
                      return (
                        <div 
                          key={loc}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-lg border transition-all",
                            isComingSoon 
                              ? "opacity-50 cursor-not-allowed border-border" 
                              : "cursor-pointer",
                            !isComingSoon && config.location === loc ? "bg-primary/10 border-primary" : !isComingSoon ? "border-border hover:bg-muted/50" : ""
                          )}
                          onClick={() => {
                            if (!isComingSoon) {
                              updateConfig({ location: loc, selectedDestinations: [], tourGuideRecommendation: false });
                              setIsLocationModalOpen(false);
                            }
                          }}
                        >
                          <span className="font-medium">
                            {loc}
                            {isComingSoon && <span className="text-muted-foreground text-sm ml-2">(Coming Soon)</span>}
                          </span>
                          {!isComingSoon && config.location === loc && <Check className="text-primary w-5 h-5" />}
                        </div>
                      );
                    })}
                  </div>
                </DialogContent>
              </Dialog>

              {/* Destinations Selection */}
              <Dialog open={isDestinationsModalOpen} onOpenChange={setIsDestinationsModalOpen}>
                <DialogTrigger asChild>
                  <div>
                    <SettingRow 
                      label="Destinations" 
                      value={
                        config.tourGuideRecommendation 
                          ? "Tour Guide's Choice" 
                          : config.selectedDestinations.length > 0 
                            ? `${config.selectedDestinations.length} selected` 
                            : "Select places to visit"
                      }
                      subtext="Choose specific spots or let our guide decide"
                      hasArrow 
                      onClick={() => setIsDestinationsModalOpen(true)}
                    />
                  </div>
                </DialogTrigger>
                <DialogContent className="bg-card border-border text-foreground max-w-md max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Select Destinations in {config.location}</DialogTitle>
                    <DialogDescription>
                      Choose the places you'd like to visit, or let our tour guide create the perfect itinerary for you.
                    </DialogDescription>
                  </DialogHeader>
                  
                  {/* Tour Guide Recommendation Toggle */}
                  <div 
                    className={cn(
                      "flex items-center justify-between p-4 rounded-lg cursor-pointer border transition-all mt-4",
                      config.tourGuideRecommendation ? "bg-primary/10 border-primary" : "border-border hover:bg-muted/50"
                    )}
                    onClick={() => {
                      updateConfig({ 
                        tourGuideRecommendation: !config.tourGuideRecommendation,
                        selectedDestinations: [] 
                      });
                    }}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">Tour Guide's Recommendation</span>
                      <span className="text-xs text-muted-foreground">Let our expert guide plan the perfect route</span>
                    </div>
                    {config.tourGuideRecommendation && <Check className="text-primary w-5 h-5" />}
                  </div>

                  {!config.tourGuideRecommendation && (
                    <>
                      <div className="text-sm text-muted-foreground mt-4 mb-2">Or select specific destinations:</div>
                      <div className="grid gap-2">
                        {(destinationsByCity[config.location] || []).map((dest) => (
                          <div 
                            key={dest}
                            className={cn(
                              "flex items-center justify-between p-3 rounded-lg cursor-pointer border transition-all",
                              config.selectedDestinations.includes(dest) ? "bg-primary/10 border-primary" : "border-border hover:bg-muted/50"
                            )}
                            onClick={() => toggleDestination(dest)}
                          >
                            <span className="text-sm">{dest}</span>
                            {config.selectedDestinations.includes(dest) && <Check className="text-primary w-4 h-4" />}
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  <Button 
                    className="w-full mt-4"
                    onClick={() => setIsDestinationsModalOpen(false)}
                  >
                    Done
                  </Button>
                </DialogContent>
              </Dialog>

              {/* Travel Dates */}
              <Popover>
                <PopoverTrigger asChild>
                  <div className="flex items-center justify-between p-4 bg-card border-b border-border cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col">
                      <span className="text-foreground font-medium text-sm">Travel Dates</span>
                      <span className="text-muted-foreground text-xs mt-0.5">When are you visiting?</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-sm" data-testid="text-travel-dates">
                        {config.startDate && config.endDate
                          ? `${format(config.startDate, "MMM d")} - ${format(config.endDate, "MMM d, yyyy")}`
                          : config.startDate
                          ? format(config.startDate, "MMM d, yyyy")
                          : "Select dates"}
                      </span>
                      <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-card" align="end">
                  <Calendar
                    mode="range"
                    selected={{ from: config.startDate, to: config.endDate }}
                    onSelect={(range) => {
                      updateConfig({ 
                        startDate: range?.from, 
                        endDate: range?.to 
                      });
                    }}
                    numberOfMonths={2}
                    disabled={{ before: new Date() }}
                  />
                </PopoverContent>
              </Popover>

              {/* Number of People */}
              <div className="flex items-center justify-between p-4 bg-card border-b border-border">
                <span className="text-foreground font-medium text-sm">Number of People</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      const newCount = Math.max(1, config.numberOfPeople - 1);
                      let newVehicle = config.vehicleType;
                      if (newCount <= 8) newVehicle = "luxury-van";
                      else if (newCount <= 18) newVehicle = "mini-bus";
                      else newVehicle = "large-bus";
                      updateConfig({ numberOfPeople: newCount, vehicleType: newVehicle });
                    }}
                    className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                    data-testid="button-decrease-people"
                  >
                    <Minus className="w-4 h-4 text-foreground" />
                  </button>
                  <span className="text-foreground font-medium w-8 text-center" data-testid="text-number-of-people">
                    {config.numberOfPeople}
                  </span>
                  <button
                    onClick={() => {
                      const newCount = Math.min(45, config.numberOfPeople + 1);
                      let newVehicle = config.vehicleType;
                      if (newCount <= 8) newVehicle = "luxury-van";
                      else if (newCount <= 18) newVehicle = "mini-bus";
                      else newVehicle = "large-bus";
                      updateConfig({ numberOfPeople: newCount, vehicleType: newVehicle });
                    }}
                    className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                    data-testid="button-increase-people"
                  >
                    <Plus className="w-4 h-4 text-foreground" />
                  </button>
                </div>
              </div>

              {/* Private Vehicle Toggle + Selection */}
              <div className="border-b border-border">
                <div className="flex items-center justify-between p-4 bg-card">
                  <div className="flex flex-col">
                    <span className="text-foreground font-medium text-sm">Private Vehicle</span>
                    <span className="text-muted-foreground text-xs mt-0.5">From ${selectedVehicle.price}~</span>
                  </div>
                  <Switch 
                    checked={config.hasVehicle} 
                    onCheckedChange={(checked) => updateConfig({ hasVehicle: checked })} 
                    className="data-[state=checked]:bg-[#34C759]"
                  />
                </div>
                
                {config.hasVehicle && (
                  <Dialog open={isVehicleModalOpen} onOpenChange={setIsVehicleModalOpen}>
                    <DialogTrigger asChild>
                      <div 
                        className="flex items-center justify-between p-4 pl-8 bg-muted cursor-pointer hover:bg-muted transition-colors"
                        onClick={() => setIsVehicleModalOpen(true)}
                      >
                        <span className="text-muted-foreground text-sm">Vehicle Type</span>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700 text-sm">{selectedVehicle.name}</span>
                          <ChevronRight className="text-muted-foreground w-4 h-4" />
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border text-foreground max-w-md">
                      <DialogHeader>
                        <DialogTitle>Select Vehicle</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 mt-4">
                        {vehicles.map((v) => (
                          <div 
                            key={v.id}
                            className={cn(
                              "flex items-center gap-4 p-3 rounded-lg cursor-pointer border transition-all",
                              config.vehicleType === v.id ? "bg-primary/10 border-primary" : "border-border hover:bg-muted/50"
                            )}
                            onClick={() => {
                              updateConfig({ vehicleType: v.id });
                              setIsVehicleModalOpen(false);
                            }}
                          >
                            <img src={v.image} alt={v.name} className="w-16 h-12 object-cover rounded-md" />
                            <div className="flex-1">
                              <div className="font-bold">{v.name}</div>
                              <div className="text-xs text-muted-foreground">{v.capacity}</div>
                              <div className="text-sm text-[#34C759] font-medium">${v.price}~</div>
                            </div>
                            {config.vehicleType === v.id && <Check className="text-primary w-5 h-5" />}
                          </div>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>

              {/* English Speaking Guide */}
              <SettingRow 
                label="English Speaking Guide" 
                subtext={`$${GUIDE_PRICE}~`}
                control={
                  <Switch 
                    checked={config.hasGuide} 
                    onCheckedChange={(checked) => updateConfig({ hasGuide: checked })} 
                    className="data-[state=checked]:bg-[#34C759]"
                  />
                } 
              />

              {/* Cultural Experiences */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-foreground text-sm">Cultural Experiences</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {config.ticketExperiences.length > 0 
                        ? `${config.ticketExperiences.length} selected - $${calculateCultureTotal()}~/person + 20% fee`
                        : "Tea ceremony, calligraphy, gardens & more"}
                    </div>
                  </div>
                  <Dialog open={isCultureModalOpen} onOpenChange={setIsCultureModalOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-primary border-primary hover:bg-primary/10"
                        data-testid="button-select-culture"
                      >
                        {config.ticketExperiences.length > 0 ? "Edit" : "Select"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Select Cultural Experiences</DialogTitle>
                        <DialogDescription>
                          Traditional Japanese arts and cultural activities. Prices shown are per person, 20% handling fee applies.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-3 mt-4">
                        {culturalExperiences.map((option) => (
                          <div 
                            key={option.id}
                            className={cn(
                              "flex items-center gap-4 p-3 rounded-lg border transition-all",
                              option.comingSoon 
                                ? "opacity-50 cursor-not-allowed border-border"
                                : "cursor-pointer",
                              !option.comingSoon && config.ticketExperiences.includes(option.id) 
                                ? "bg-primary/10 border-primary" 
                                : !option.comingSoon ? "border-border hover:bg-muted/50" : ""
                            )}
                            onClick={() => !option.comingSoon && toggleCultureExperience(option.id)}
                            data-testid={`culture-option-${option.id}`}
                          >
                            <div className="flex-1">
                              <div className="font-bold text-foreground">
                                {option.name}
                                {option.comingSoon && <span className="text-muted-foreground text-sm ml-2">(Coming Soon)</span>}
                              </div>
                              <div className="text-xs text-muted-foreground">{option.desc}</div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <div className="text-sm text-[#34C759] font-bold">${option.price}~</div>
                              <div className="text-xs text-muted-foreground">per person</div>
                            </div>
                            {!option.comingSoon && config.ticketExperiences.includes(option.id) && (
                              <Check className="text-primary w-5 h-5 flex-shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                      {config.ticketExperiences.length > 0 && (
                        <div className="mt-4 p-4 bg-muted rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">Total (before handling fee)</span>
                            <span className="text-lg font-bold text-[#34C759]">${calculateCultureTotal()}~</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            + 20% handling fee = ${Math.round(calculateCultureTotal() * 1.2)}~ per person
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {/* Ticket Booking */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-foreground text-sm">Ticket Booking</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {(config.ticketBookings || []).length > 0 
                        ? `${config.ticketBookings.length} selected - $${calculateTicketBookingTotal()}~/person + 20% fee`
                        : "Sumo, baseball, theme parks & more"}
                    </div>
                  </div>
                  <Dialog open={isTicketBookingModalOpen} onOpenChange={setIsTicketBookingModalOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-primary border-primary hover:bg-primary/10"
                        data-testid="button-select-tickets"
                      >
                        {(config.ticketBookings || []).length > 0 ? "Edit" : "Select"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Select Ticket Bookings</DialogTitle>
                        <DialogDescription>
                          Events, shows, and theme parks. Prices shown are per person, 20% handling fee applies.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-3 mt-4">
                        {ticketBookingOptions.map((option) => (
                          <div 
                            key={option.id}
                            className={cn(
                              "flex items-center gap-4 p-3 rounded-lg cursor-pointer border transition-all",
                              (config.ticketBookings || []).includes(option.id) 
                                ? "bg-primary/10 border-primary" 
                                : "border-border hover:bg-muted/50"
                            )}
                            onClick={() => toggleTicketBooking(option.id)}
                            data-testid={`ticket-option-${option.id}`}
                          >
                            <div className="flex-1">
                              <div className="font-bold text-foreground">{option.name}</div>
                              <div className="text-xs text-muted-foreground">{option.desc}</div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <div className="text-sm text-[#34C759] font-bold">${option.price}~</div>
                              <div className="text-xs text-muted-foreground">per person</div>
                            </div>
                            {(config.ticketBookings || []).includes(option.id) && (
                              <Check className="text-primary w-5 h-5 flex-shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                      {(config.ticketBookings || []).length > 0 && (
                        <div className="mt-4 p-4 bg-muted rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">Total (before handling fee)</span>
                            <span className="text-lg font-bold text-[#34C759]">${calculateTicketBookingTotal()}~</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            + 20% handling fee = ${Math.round(calculateTicketBookingTotal() * 1.2)}~ per person
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {/* Restaurant Reservations - Coming Soon */}
              <SettingRow 
                label="Restaurant Reservations" 
                subtext="Coming Soon"
              />

              {/* Special Access / VIP - Coming Soon */}
              <SettingRow 
                label="Special Access / VIP" 
                subtext="Coming Soon"
              />
            </div>
          </div>

          {/* Right Column - Estimated Total */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Estimated Total</h3>
            <div className={cn(
              "rounded-2xl p-6 shadow-lg h-fit sticky top-24",
              hasHandlingFeeOnly ? "bg-[#34C759] text-white" : "bg-primary text-primary-foreground"
            )}>
              <div className="space-y-4">
                <div>
                  <span className="text-sm opacity-80">Per Day Starting From</span>
                  <p className="text-4xl font-bold mt-1">
                    {calculateTotal() > 0 ? `$${calculateTotal().toLocaleString()}~` : 
                     hasHandlingFeeOnly ? "Contact for Quote" : "Select options"}
                  </p>
                </div>
                
                {/* Summary */}
                {(config.hasVehicle || config.hasGuide) && (
                  <div className="pt-4 border-t border-white/20 text-sm space-y-2">
                    {config.hasVehicle && (
                      <div className="flex justify-between">
                        <span className="opacity-80">{selectedVehicle.name}</span>
                        <span>${selectedVehicle.price}~</span>
                      </div>
                    )}
                    {config.hasGuide && (
                      <div className="flex justify-between">
                        <span className="opacity-80">English Speaking Guide</span>
                        <span>${GUIDE_PRICE}~</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Handling Fee Services */}
                {(config.hasRestaurants || config.ticketExperiences.length > 0 || (config.ticketBookings || []).length > 0 || config.hasVip || config.hasCulture) && (
                  <div className="pt-4 border-t border-white/20 text-sm space-y-2">
                    <span className="text-xs opacity-60 block mb-2">Additional Services (20% handling fee)</span>
                    {config.hasRestaurants && (
                      <div className="flex justify-between">
                        <span className="opacity-80">Restaurant Reservations</span>
                        <span>Quote</span>
                      </div>
                    )}
                    {config.ticketExperiences.length > 0 && (
                      <div className="flex justify-between">
                        <span className="opacity-80">Cultural Experiences ({config.ticketExperiences.length} x {config.numberOfPeople})</span>
                        <span>${Math.round(calculateCultureTotal() * 1.2 * config.numberOfPeople)}~</span>
                      </div>
                    )}
                    {(config.ticketBookings || []).length > 0 && (
                      <div className="flex justify-between">
                        <span className="opacity-80">Ticket Booking ({config.ticketBookings.length} x {config.numberOfPeople})</span>
                        <span>${Math.round(calculateTicketBookingTotal() * 1.2 * config.numberOfPeople)}~</span>
                      </div>
                    )}
                    {config.hasVip && (
                      <div className="flex justify-between">
                        <span className="opacity-80">Special Access / VIP</span>
                        <span>Quote</span>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Deposit Fee */}
                {calculateTotal() > 0 && (
                  <div className="pt-4 border-t border-white/20">
                    <div className="flex justify-between items-center">
                      <span className="text-sm opacity-80">Deposit (20%)</span>
                      <span className="text-xl font-bold">${Math.round(calculateTotal() * 0.2).toLocaleString()}~</span>
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <span className="text-xs opacity-60 block mb-4">
                    {hasHandlingFeeOnly ? "*20% handling fee applies. Final quote provided after inquiry." : 
                     "*Starting price per day. Final quote provided after inquiry."}
                  </span>
                  <div className="space-y-3">
                    {calculateTotal() > 0 && (
                      <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            size="lg"
                            variant="secondary"
                            className="w-full rounded-full bg-card text-primary hover:bg-card/90 font-semibold"
                            data-testid="button-pay-deposit"
                          >
                            <CreditCard className="w-4 h-4 mr-2" />
                            Pay Deposit (${Math.round(calculateTotal() * 0.2).toLocaleString()})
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
                                placeholder="Your name"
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
                                <span className="font-medium">${calculateTotal().toLocaleString()}~</span>
                              </div>
                              <div className="flex justify-between text-lg font-bold mt-2">
                                <span>Deposit (20%)</span>
                                <span className="text-primary">${Math.round(calculateTotal() * 0.2).toLocaleString()}</span>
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
                    )}
                    <Button 
                      size="lg"
                      variant={hasHandlingFeeOnly ? "outline" : "secondary"}
                      className={cn(
                        "w-full rounded-full font-semibold",
                        hasHandlingFeeOnly ? "bg-white text-[#34C759] hover:bg-white/90 border-white" : 
                        calculateTotal() > 0 ? "bg-white/20 border-2 border-white hover:bg-white/30 text-white" : "bg-white text-[#1a2e4a]"
                      )}
                      onClick={scrollToContact}
                      data-testid="button-get-quote"
                    >
                      {calculateTotal() > 0 ? "Or Get Quote First" : "Get Quote"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Spacer for mobile sticky footer */}
      <div className="h-24 lg:hidden"></div>

      {/* Mobile Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden z-[9999]">
        <div className={cn(
          "p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] border-t border-white/20",
          hasHandlingFeeOnly ? "bg-[#34C759] text-white" : "bg-[#1a2e4a] text-white"
        )}>
          <div className="container mx-auto flex items-center justify-between gap-4">
            <div>
              <div className="text-xs opacity-80">Per Day Starting From</div>
              <div className="text-2xl font-bold">
                {calculateTotal() > 0 ? `$${calculateTotal().toLocaleString()}~` : 
                 hasHandlingFeeOnly ? "Quote" : "Select options"}
              </div>
            </div>
            <div className="flex gap-2">
              {calculateTotal() > 0 && (
                <Button 
                  size="sm"
                  className="bg-card text-primary hover:bg-card/90 rounded-full"
                  onClick={() => setIsPaymentModalOpen(true)}
                  data-testid="button-mobile-pay"
                >
                  <CreditCard className="w-4 h-4 mr-1" />
                  Pay Deposit
                </Button>
              )}
              <Button 
                size="sm"
                variant="outline"
                className="bg-white text-[#1a2e4a] hover:bg-white/90 rounded-full font-semibold border-white"
                onClick={scrollToContact}
                data-testid="button-mobile-quote"
              >
                Get Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
