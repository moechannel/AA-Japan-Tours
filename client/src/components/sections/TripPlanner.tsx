import { useState } from "react";
import { ChevronRight, Check, Minus, Plus, CreditCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useTripConfig } from "@/contexts/TripContext";
import { useMutation } from "@tanstack/react-query";

import vanImage from "@assets/generated_images/luxury_black_van_at_ryokan.png";
import luxuryVanImage from "@assets/generated_images/luxury_black_van_japan.png";
import busImage from "@assets/generated_images/modern_tour_bus_japan.png";
import teaCeremonyImage from "@assets/generated_images/japanese_tea_ceremony_experience.png";
import kimonoImage from "@assets/generated_images/kimono_dressing_and_stroll.png";
import calligraphyImage from "@assets/generated_images/japanese_calligraphy_class.png";
import samuraiImage from "@assets/generated_images/samurai_katana_experience.png";
import gardenImage from "@assets/generated_images/japanese_garden_tour.png";

const locations = ["Tokyo", "Osaka", "Kyoto", "Fuji", "Fukuoka"];

const cultureOptions = [
  {
    id: "Tea Ceremony Experience",
    name: "Tea Ceremony Experience",
    duration: "1-1.5 hours",
    desc: "Learn the ancient art of matcha preparation in a traditional tatami room with a tea master.",
    image: teaCeremonyImage
  },
  {
    id: "Kimono Dressing & Stroll",
    name: "Kimono Dressing & Stroll",
    duration: "2-3 hours",
    desc: "Get dressed in an authentic kimono and explore historic streets like a local.",
    image: kimonoImage
  },
  {
    id: "Calligraphy Class",
    name: "Calligraphy Class",
    duration: "1-2 hours",
    desc: "Master the brush strokes of Japanese calligraphy and create your own artwork to take home.",
    image: calligraphyImage
  },
  {
    id: "Samurai & Katana Experience",
    name: "Samurai & Katana Experience",
    duration: "1.5-2 hours",
    desc: "Train in the way of the samurai with sword techniques taught by martial arts experts.",
    image: samuraiImage
  },
  {
    id: "Traditional Japanese Garden Tour",
    name: "Japanese Garden Tour",
    duration: "1-2 hours",
    desc: "Guided walk through serene zen gardens, learning about Japanese landscape philosophy.",
    image: gardenImage
  }
];

const vehicles = [
  {
    id: "sedan",
    name: "Sedan",
    capacity: "1-3 People",
    price: 450,
    desc: "Perfect for couples or solo travelers.",
    image: luxuryVanImage
  },
  {
    id: "luxury-van",
    name: "Luxury Van",
    capacity: "4-8 People",
    price: 550,
    desc: "Spacious comfort for families and small groups.",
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
    capacity: "20-45 People",
    price: 2000,
    desc: "Complete solution for large tour groups.",
    image: busImage
  }
];

const GUIDE_PRICE = 600;

const ticketOptions = [
  {
    id: "sumo-wrestling",
    name: "Sumo Wrestling Tournament",
    price: 80,
    desc: "Watch Japan's national sport at a grand tournament with premium seating."
  },
  {
    id: "tea-ceremony",
    name: "Tea Ceremony",
    price: 50,
    desc: "Learn matcha preparation in a traditional tatami room with a tea master."
  },
  {
    id: "kimono-rental",
    name: "Kimono Rental & Experience",
    price: 45,
    desc: "Full-day kimono rental with professional dressing and photo opportunities."
  },
  {
    id: "sushi-class",
    name: "Sushi Making Class",
    price: 85,
    desc: "Learn to prepare sushi from professional chefs and enjoy your creations."
  },
  {
    id: "calligraphy",
    name: "Calligraphy Workshop",
    price: 40,
    desc: "Master Japanese brush writing and create artwork to take home."
  },
  {
    id: "taiko-drumming",
    name: "Taiko Drumming",
    price: 55,
    desc: "Experience the powerful rhythms of traditional Japanese drums."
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
    id: "ikebana",
    name: "Ikebana Flower Arrangement",
    price: 50,
    desc: "Discover the meditative art of Japanese floral design with a master."
  },
  {
    id: "kabuki",
    name: "Kabuki Theater",
    price: 95,
    desc: "Watch classical Japanese dance-drama at a historic theater."
  },
  {
    id: "samurai",
    name: "Samurai Sword Experience",
    price: 70,
    desc: "Train in sword techniques and learn samurai traditions."
  },
  {
    id: "baseball",
    name: "Japanese Baseball Game",
    price: 65,
    desc: "Experience the electric atmosphere of NPB games with local fans."
  }
];

export function TripPlanner() {
  const { config, updateConfig } = useTripConfig();
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isCultureModalOpen, setIsCultureModalOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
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
      numberOfPeople: config.numberOfPeople
    };

    const inquiry = await createInquiryMutation.mutateAsync(inquiryData);
    await checkoutMutation.mutateAsync(inquiry.id);
  };

  const toggleCultureExperience = (experience: string) => {
    const current = config.cultureExperiences;
    if (current.includes(experience)) {
      updateConfig({ cultureExperiences: current.filter(e => e !== experience) });
    } else {
      updateConfig({ cultureExperiences: [...current, experience] });
    }
  };

  const toggleTicketExperience = (experienceId: string) => {
    const current = config.ticketExperiences;
    if (current.includes(experienceId)) {
      updateConfig({ ticketExperiences: current.filter(e => e !== experienceId) });
    } else {
      updateConfig({ ticketExperiences: [...current, experienceId] });
    }
  };

  const calculateTicketTotal = () => {
    return config.ticketExperiences.reduce((total, id) => {
      const exp = ticketOptions.find(t => t.id === id);
      return total + (exp?.price || 0);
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
      total += Math.round(calculateTicketTotal() * 1.2 * config.numberOfPeople);
    }
    return total;
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const hasHandlingFeeOnly = (config.hasRestaurants || config.ticketExperiences.length > 0 || config.hasVip || config.hasCulture) && 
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
        "flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100 last:border-0",
        !onClick && !control && "cursor-default hover:bg-white"
      )}
      onClick={onClick}
    >
      <div className="flex flex-col">
        <span className="text-gray-800 font-medium text-sm">{label}</span>
        {subtext && <span className="text-gray-400 text-xs mt-0.5">{subtext}</span>}
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-gray-500 text-sm">{value}</span>}
        {control}
        {hasArrow && <ChevronRight className="text-gray-400 w-4 h-4" />}
      </div>
    </div>
  );

  return (
    <section id="planner" className="py-24 bg-[#F5F5F0]">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-primary">Plan Your Journey</h2>
          <p className="text-muted-foreground text-lg">Customize your experience with a few taps</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Configure Your Trip */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Configure Your Trip</h3>
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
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
                <DialogContent className="bg-white border-gray-200 text-gray-800 max-w-md">
                  <DialogHeader>
                    <DialogTitle>Select Location</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-2 mt-4">
                    {locations.map((loc) => (
                      <div 
                        key={loc}
                        className={cn(
                          "flex items-center justify-between p-4 rounded-lg cursor-pointer border transition-all",
                          config.location === loc ? "bg-primary/10 border-primary" : "border-gray-200 hover:bg-gray-50"
                        )}
                        onClick={() => {
                          updateConfig({ location: loc });
                          setIsLocationModalOpen(false);
                        }}
                      >
                        <span className="font-medium">{loc}</span>
                        {config.location === loc && <Check className="text-primary w-5 h-5" />}
                      </div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>

              {/* Number of People */}
              <div className="flex items-center justify-between p-4 bg-white border-b border-gray-100">
                <span className="text-gray-800 font-medium text-sm">Number of People</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      const newCount = Math.max(1, config.numberOfPeople - 1);
                      let newVehicle = config.vehicleType;
                      if (newCount <= 3) newVehicle = "sedan";
                      else if (newCount <= 8) newVehicle = "luxury-van";
                      else if (newCount <= 18) newVehicle = "mini-bus";
                      else newVehicle = "large-bus";
                      updateConfig({ numberOfPeople: newCount, vehicleType: newVehicle });
                    }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                    data-testid="button-decrease-people"
                  >
                    <Minus className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="text-gray-800 font-medium w-8 text-center" data-testid="text-number-of-people">
                    {config.numberOfPeople}
                  </span>
                  <button
                    onClick={() => {
                      const newCount = Math.min(45, config.numberOfPeople + 1);
                      let newVehicle = config.vehicleType;
                      if (newCount <= 3) newVehicle = "sedan";
                      else if (newCount <= 8) newVehicle = "luxury-van";
                      else if (newCount <= 18) newVehicle = "mini-bus";
                      else newVehicle = "large-bus";
                      updateConfig({ numberOfPeople: newCount, vehicleType: newVehicle });
                    }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                    data-testid="button-increase-people"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Cultural Experience Toggle + Selection */}
              <div className="border-b border-gray-100">
                <div className="flex items-center justify-between p-4 bg-white">
                  <div className="flex flex-col">
                    <span className="text-gray-800 font-medium text-sm">Cultural Experience</span>
                    <span className="text-gray-400 text-xs mt-0.5">20% handling fee · Max 2 per day</span>
                  </div>
                  <Switch 
                    checked={config.hasCulture} 
                    onCheckedChange={(checked) => {
                      updateConfig({ hasCulture: checked });
                      if (!checked) {
                        updateConfig({ cultureExperiences: [] });
                      }
                    }} 
                    className="data-[state=checked]:bg-[#34C759]"
                  />
                </div>
                
                {config.hasCulture && (
                  <Dialog open={isCultureModalOpen} onOpenChange={setIsCultureModalOpen}>
                    <DialogTrigger asChild>
                      <div 
                        className="flex items-center justify-between p-4 pl-8 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => setIsCultureModalOpen(true)}
                      >
                        <span className="text-gray-500 text-sm">Select Experiences</span>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700 text-sm">
                            {config.cultureExperiences.length > 0 
                              ? `${config.cultureExperiences.length} selected` 
                              : "Choose"}
                          </span>
                          <ChevronRight className="text-gray-400 w-4 h-4" />
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="bg-white border-gray-200 text-gray-800 max-w-lg max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Select Cultural Experiences</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-3 mt-4">
                        {cultureOptions.map((option) => (
                          <div 
                            key={option.id}
                            className={cn(
                              "flex gap-3 p-3 rounded-lg cursor-pointer border transition-all",
                              config.cultureExperiences.includes(option.id) 
                                ? "bg-primary/10 border-primary" 
                                : "border-gray-200 hover:bg-gray-50"
                            )}
                            onClick={() => toggleCultureExperience(option.id)}
                          >
                            <img 
                              src={option.image} 
                              alt={option.name} 
                              className="w-20 h-16 object-cover rounded-md flex-shrink-0" 
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-bold text-sm">{option.name}</h4>
                                {config.cultureExperiences.includes(option.id) && (
                                  <Check className="text-primary w-5 h-5 flex-shrink-0" />
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{option.desc}</p>
                              <span className="text-xs text-[#34C759] font-medium mt-1 inline-block">
                                {option.duration}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Button 
                        className="mt-4 w-full"
                        onClick={() => setIsCultureModalOpen(false)}
                      >
                        Done
                      </Button>
                    </DialogContent>
                  </Dialog>
                )}
              </div>

              {/* Private Vehicle Toggle + Selection */}
              <div className="border-b border-gray-100">
                <div className="flex items-center justify-between p-4 bg-white">
                  <div className="flex flex-col">
                    <span className="text-gray-800 font-medium text-sm">Private Vehicle</span>
                    <span className="text-gray-400 text-xs mt-0.5">From ${selectedVehicle.price}~</span>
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
                        className="flex items-center justify-between p-4 pl-8 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => setIsVehicleModalOpen(true)}
                      >
                        <span className="text-gray-500 text-sm">Vehicle Type</span>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700 text-sm">{selectedVehicle.name}</span>
                          <ChevronRight className="text-gray-400 w-4 h-4" />
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="bg-white border-gray-200 text-gray-800 max-w-md">
                      <DialogHeader>
                        <DialogTitle>Select Vehicle</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 mt-4">
                        {vehicles.map((v) => (
                          <div 
                            key={v.id}
                            className={cn(
                              "flex items-center gap-4 p-3 rounded-lg cursor-pointer border transition-all",
                              config.vehicleType === v.id ? "bg-primary/10 border-primary" : "border-gray-200 hover:bg-gray-50"
                            )}
                            onClick={() => {
                              updateConfig({ vehicleType: v.id });
                              setIsVehicleModalOpen(false);
                            }}
                          >
                            <img src={v.image} alt={v.name} className="w-16 h-12 object-cover rounded-md" />
                            <div className="flex-1">
                              <div className="font-bold">{v.name}</div>
                              <div className="text-xs text-gray-400">{v.capacity}</div>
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

              {/* Restaurant Reservations */}
              <SettingRow 
                label="Restaurant Reservations" 
                subtext="20% handling fee"
                control={
                  <Switch 
                    checked={config.hasRestaurants} 
                    onCheckedChange={(checked) => updateConfig({ hasRestaurants: checked })} 
                    className="data-[state=checked]:bg-[#34C759]"
                  />
                } 
              />

              {/* Cultural Experiences */}
              <div className="py-4 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">Cultural Experiences</div>
                    <div className="text-xs text-gray-400">
                      {config.ticketExperiences.length > 0 
                        ? `${config.ticketExperiences.length} selected - $${calculateTicketTotal()}~/person + 20% fee`
                        : "Select cultural experiences"}
                    </div>
                  </div>
                  <Dialog open={isTicketModalOpen} onOpenChange={setIsTicketModalOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-primary border-primary hover:bg-primary/10"
                        data-testid="button-select-tickets"
                      >
                        {config.ticketExperiences.length > 0 ? "Edit" : "Select"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Select Cultural Experiences</DialogTitle>
                        <DialogDescription>
                          Choose the experiences you'd like to book. Prices shown are per person, 20% handling fee applies.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-3 mt-4">
                        {ticketOptions.map((option) => (
                          <div 
                            key={option.id}
                            className={cn(
                              "flex items-center gap-4 p-3 rounded-lg cursor-pointer border transition-all",
                              config.ticketExperiences.includes(option.id) 
                                ? "bg-primary/10 border-primary" 
                                : "border-gray-200 hover:bg-gray-50"
                            )}
                            onClick={() => toggleTicketExperience(option.id)}
                            data-testid={`ticket-option-${option.id}`}
                          >
                            <div className="flex-1">
                              <div className="font-bold text-gray-800">{option.name}</div>
                              <div className="text-xs text-gray-500">{option.desc}</div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <div className="text-sm text-[#34C759] font-bold">${option.price}~</div>
                              <div className="text-xs text-gray-400">per person</div>
                            </div>
                            {config.ticketExperiences.includes(option.id) && (
                              <Check className="text-primary w-5 h-5 flex-shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                      {config.ticketExperiences.length > 0 && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">Total (before handling fee)</span>
                            <span className="text-lg font-bold text-[#34C759]">${calculateTicketTotal()}~</span>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            + 20% handling fee = ${Math.round(calculateTicketTotal() * 1.2)}~ per person
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {/* Special Access / VIP */}
              <SettingRow 
                label="Special Access / VIP" 
                subtext="20% handling fee"
                control={
                  <Switch 
                    checked={config.hasVip} 
                    onCheckedChange={(checked) => updateConfig({ hasVip: checked })} 
                    className="data-[state=checked]:bg-[#34C759]"
                  />
                } 
              />
            </div>
          </div>

          {/* Right Column - Estimated Total */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Estimated Total</h3>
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
                {(config.hasRestaurants || config.ticketExperiences.length > 0 || config.hasVip || config.hasCulture) && (
                  <div className="pt-4 border-t border-white/20 text-sm space-y-2">
                    <span className="text-xs opacity-60 block mb-2">Additional Services (20% handling fee)</span>
                    {config.hasCulture && config.cultureExperiences.length > 0 && (
                      <div className="flex justify-between">
                        <span className="opacity-80">Cultural Experiences ({config.cultureExperiences.length})</span>
                        <span>Quote</span>
                      </div>
                    )}
                    {config.hasRestaurants && (
                      <div className="flex justify-between">
                        <span className="opacity-80">Restaurant Reservations</span>
                        <span>Quote</span>
                      </div>
                    )}
                    {config.ticketExperiences.length > 0 && (
                      <div className="flex justify-between">
                        <span className="opacity-80">Cultural Experiences ({config.ticketExperiences.length} x {config.numberOfPeople})</span>
                        <span>${Math.round(calculateTicketTotal() * 1.2 * config.numberOfPeople)}~</span>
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
                            className="w-full rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                            data-testid="button-pay-deposit"
                          >
                            <CreditCard className="w-4 h-4 mr-2" />
                            Pay Deposit (${Math.round(calculateTotal() * 0.2).toLocaleString()})
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white text-gray-800 max-w-md">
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
                            
                            <div className="bg-gray-50 rounded-lg p-4 mt-4">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Trip Total</span>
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
                        "w-full rounded-full",
                        hasHandlingFeeOnly ? "bg-white text-[#34C759] hover:bg-white/90 border-white" : 
                        calculateTotal() > 0 ? "bg-transparent border-2 border-white/50 hover:bg-white/10" : ""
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

      {/* Mobile Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden z-50">
        <div className={cn(
          "p-4 shadow-lg border-t",
          hasHandlingFeeOnly ? "bg-[#34C759] text-white" : "bg-primary text-white"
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
                  className="bg-white text-primary hover:bg-white/90 rounded-full"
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
                className="border-white text-white hover:bg-white/10 rounded-full"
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
