import { motion } from "framer-motion";
import { Star, Search, Loader2, ChevronDown, MapPin, Calendar, Users, Car, UserCheck, Check, Minus, Plus, Sparkles, Send, CheckCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMutation } from "@tanstack/react-query";
import { useTripConfig } from "@/contexts/TripContext";
import heroImage from "@assets/generated_images/tokyo_sunset_with_mt_fuji.png";

const destinations = [
  { id: "tokyo", name: "Tokyo", desc: "Explore the vibrant capital" },
  { id: "osaka", name: "Osaka", desc: "Street food and nightlife" },
  { id: "kyoto", name: "Kyoto", desc: "Traditional temples and geisha" },
  { id: "fuji-hakone", name: "Mt. Fuji & Hakone", desc: "Hot springs and iconic views" },
  { id: "kamakura", name: "Kamakura", desc: "Historic seaside temples" },
];

const vehicles = [
  { id: "luxury-van", name: "Luxury Van", capacity: "Up to 6 guests", price: 600 },
  { id: "mini-bus", name: "Mini Bus", capacity: "Up to 13 guests", price: 900 },
  { id: "large-bus", name: "Large Bus", capacity: "Up to 45 guests", price: 1500 },
];

const guideOptions = [
  { id: "english", name: "English Guide", desc: "Fluent English-speaking local guide" },
  { id: "no-guide", name: "No Guide", desc: "Driver only (basic English)" },
];

const culturalExperiences = [
  { id: "tea-ceremony", name: "Tea Ceremony", desc: "Traditional matcha experience" },
  { id: "sake-tasting", name: "Sake Tasting", desc: "Premium sake brewery visit" },
  { id: "kimono", name: "Kimono Rental", desc: "Dress in traditional attire" },
  { id: "sushi-class", name: "Sushi Making", desc: "Learn from master chefs" },
  { id: "calligraphy", name: "Calligraphy", desc: "Japanese brush writing art" },
  { id: "kobe-beef", name: "Kobe Beef Farm Tour", desc: "Visit authentic Wagyu farms" },
  { id: "none", name: "Add Experience", desc: "Browse more options" },
];

function CompactSearchBar() {
  const { config, updateConfig } = useTripConfig();
  const [activePopover, setActivePopover] = useState<string | null>(null);
  const [travelDate, setTravelDate] = useState("");

  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
  const [selectedDestination, setSelectedDestination] = useState("tokyo");
  
  const selectedVehicle = vehicles.find(v => v.id === config.vehicleType) || vehicles[0];
  const selectedGuide = config.hasGuide ? guideOptions[0] : guideOptions[1];

  const getVehicleForGuests = (guestCount: number) => {
    if (guestCount <= 6) return "luxury-van";
    if (guestCount <= 13) return "mini-bus";
    return "large-bus";
  };

  const handleGuestChange = (newCount: number) => {
    const appropriateVehicle = getVehicleForGuests(newCount);
    updateConfig({ 
      numberOfPeople: newCount, 
      vehicleType: appropriateVehicle,
      hasVehicle: true 
    });
  };

  const selectDestination = (destId: string) => {
    setSelectedDestination(destId);
    setActivePopover(null);
  };

  const getDestinationDisplay = () => {
    return destinations.find(d => d.id === selectedDestination)?.name || "Select";
  };

  const toggleExperience = (expId: string) => {
    if (expId === "none") {
      setSelectedExperiences([]);
    } else {
      setSelectedExperiences(prev => 
        prev.includes(expId) 
          ? prev.filter(id => id !== expId)
          : [...prev, expId]
      );
    }
  };

  const getExperiencesDisplay = () => {
    if (selectedExperiences.length === 0) return "Add Experience";
    if (selectedExperiences.length === 1) {
      return culturalExperiences.find(e => e.id === selectedExperiences[0])?.name || "1 Experience";
    }
    return `${selectedExperiences.length} Experiences`;
  };

  const formatDateDisplay = () => {
    if (!travelDate || travelDate.includes("undefined")) return "Select date";
    const parts = travelDate.split("-");
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return "Select date";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = months[parseInt(parts[1]) - 1] || "";
    return `${month} ${parseInt(parts[2])}, ${parts[0]}`;
  };

  const handleGetQuote = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="w-full max-w-6xl mx-auto px-4"
    >
      {/* Desktop version */}
      <div className="hidden md:flex bg-white rounded-full shadow-2xl p-2 items-center">
        <div className="flex-1 grid grid-cols-6 divide-x divide-gray-200">
          {/* Destination */}
          <Popover open={activePopover === "destination"} onOpenChange={(open) => setActivePopover(open ? "destination" : null)}>
            <PopoverTrigger asChild>
              <button className="px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-l-full transition-colors text-left" data-testid="select-destination">
                <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Destination</div>
                <div className="text-sm text-gray-800 font-medium truncate flex items-center gap-1">
                  {getDestinationDisplay()}
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-2" align="start">
              <div className="space-y-1">
                {destinations.map((dest) => {
                  const isSelected = selectedDestination === dest.id;
                  return (
                    <button
                      key={dest.id}
                      onClick={() => selectDestination(dest.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-3 ${
                        isSelected ? "bg-[#1a2e4a] text-white" : "hover:bg-gray-100"
                      }`}
                      data-testid={`destination-${dest.id}`}
                    >
                      <MapPin className={`w-4 h-4 ${isSelected ? "text-white" : "text-gray-400"}`} />
                      <div>
                        <div className="font-medium text-sm">{dest.name}</div>
                        <div className={`text-xs ${isSelected ? "text-white/70" : "text-gray-500"}`}>{dest.desc}</div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>

          {/* Travel Date */}
          <Popover open={activePopover === "dates"} onOpenChange={(open) => setActivePopover(open ? "dates" : null)}>
            <PopoverTrigger asChild>
              <button className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors text-left" data-testid="select-dates">
                <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Travel Date</div>
                <div className="text-sm text-gray-800 font-medium truncate flex items-center gap-1">
                  {formatDateDisplay()}
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="start">
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium uppercase mb-2 block">Select Date</label>
                  <div className="flex gap-2">
                    <select
                      value={travelDate.split("-")[1] || ""}
                      onChange={(e) => {
                        const parts = travelDate.split("-");
                        const year = parts[0] || new Date().getFullYear().toString();
                        const day = parts[2] || "01";
                        setTravelDate(`${year}-${e.target.value}-${day}`);
                      }}
                      className="flex-1 px-2 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#1a2e4a] focus:outline-none"
                      data-testid="select-month"
                    >
                      <option value="">Month</option>
                      <option value="01">January</option>
                      <option value="02">February</option>
                      <option value="03">March</option>
                      <option value="04">April</option>
                      <option value="05">May</option>
                      <option value="06">June</option>
                      <option value="07">July</option>
                      <option value="08">August</option>
                      <option value="09">September</option>
                      <option value="10">October</option>
                      <option value="11">November</option>
                      <option value="12">December</option>
                    </select>
                    <select
                      value={travelDate.split("-")[2] || ""}
                      onChange={(e) => {
                        const parts = travelDate.split("-");
                        const year = parts[0] || new Date().getFullYear().toString();
                        const month = parts[1] || "01";
                        setTravelDate(`${year}-${month}-${e.target.value}`);
                      }}
                      className="w-20 px-2 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#1a2e4a] focus:outline-none"
                      data-testid="select-day"
                    >
                      <option value="">Day</option>
                      {Array.from({ length: 31 }, (_, i) => (
                        <option key={i + 1} value={String(i + 1).padStart(2, "0")}>{i + 1}</option>
                      ))}
                    </select>
                    <select
                      value={travelDate.split("-")[0] || ""}
                      onChange={(e) => {
                        const parts = travelDate.split("-");
                        const month = parts[1] || "01";
                        const day = parts[2] || "01";
                        setTravelDate(`${e.target.value}-${month}-${day}`);
                      }}
                      className="w-24 px-2 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#1a2e4a] focus:outline-none"
                      data-testid="select-year"
                    >
                      <option value="">Year</option>
                      {Array.from({ length: 3 }, (_, i) => {
                        const year = new Date().getFullYear() + i;
                        return <option key={year} value={year}>{year}</option>;
                      })}
                    </select>
                  </div>
                </div>
                <Button 
                  className="w-full bg-[#1a2e4a]" 
                  onClick={() => setActivePopover(null)}
                  data-testid="button-apply-date"
                >
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {/* Guests */}
          <Popover open={activePopover === "guests"} onOpenChange={(open) => setActivePopover(open ? "guests" : null)}>
            <PopoverTrigger asChild>
              <button className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors text-left" data-testid="select-guests">
                <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Guests</div>
                <div className="text-sm text-gray-800 font-medium truncate flex items-center gap-1">
                  {config.numberOfPeople} traveler{config.numberOfPeople !== 1 ? "s" : ""}
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-4" align="start">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Travelers</div>
                  <div className="text-xs text-gray-500">Number of guests</div>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => handleGuestChange(Math.max(1, config.numberOfPeople - 1))}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100 transition-colors"
                    disabled={config.numberOfPeople <= 1}
                    data-testid="button-guests-minus"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">{config.numberOfPeople}</span>
                  <button 
                    onClick={() => handleGuestChange(Math.min(45, config.numberOfPeople + 1))}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100 transition-colors"
                    disabled={config.numberOfPeople >= 45}
                    data-testid="button-guests-plus"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">Max: 6 for Van, 13 for Mini Bus, 45 for Large Bus</p>
            </PopoverContent>
          </Popover>

          {/* Cultural Experiences */}
          <Popover open={activePopover === "culture"} onOpenChange={(open) => setActivePopover(open ? "culture" : null)}>
            <PopoverTrigger asChild>
              <button className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors text-left" data-testid="select-culture">
                <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Experiences</div>
                <div className="text-sm text-gray-800 font-medium truncate flex items-center gap-1">
                  {getExperiencesDisplay()}
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-2" align="start">
              <div className="space-y-1">
                {culturalExperiences.map((exp) => {
                  const isSelected = exp.id === "none" 
                    ? selectedExperiences.length === 0 
                    : selectedExperiences.includes(exp.id);
                  return (
                    <button
                      key={exp.id}
                      onClick={() => toggleExperience(exp.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-3 ${
                        isSelected ? "bg-[#1a2e4a] text-white" : "hover:bg-gray-100"
                      }`}
                      data-testid={`culture-${exp.id}`}
                    >
                      <Sparkles className={`w-4 h-4 ${isSelected ? "text-white" : "text-gray-400"}`} />
                      <div>
                        <div className="font-medium text-sm">{exp.name}</div>
                        <div className={`text-xs ${isSelected ? "text-white/70" : "text-gray-500"}`}>{exp.desc}</div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>

          {/* Vehicle */}
          <Popover open={activePopover === "vehicle"} onOpenChange={(open) => setActivePopover(open ? "vehicle" : null)}>
            <PopoverTrigger asChild>
              <button className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors text-left" data-testid="select-vehicle">
                <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Vehicle</div>
                <div className="text-sm text-gray-800 font-medium truncate flex items-center gap-1">
                  {selectedVehicle.name}
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-2" align="start">
              <div className="space-y-1">
                {vehicles.map((vehicle) => (
                  <button
                    key={vehicle.id}
                    onClick={() => {
                      updateConfig({ vehicleType: vehicle.id, hasVehicle: true });
                      setActivePopover(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-3 ${
                      config.vehicleType === vehicle.id ? "bg-[#1a2e4a] text-white" : "hover:bg-gray-100"
                    }`}
                    data-testid={`vehicle-${vehicle.id}`}
                  >
                    <Car className={`w-4 h-4 ${config.vehicleType === vehicle.id ? "text-white" : "text-gray-400"}`} />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{vehicle.name}</div>
                      <div className={`text-xs ${config.vehicleType === vehicle.id ? "text-white/70" : "text-gray-500"}`}>{vehicle.capacity}</div>
                    </div>
                    <div className={`text-sm font-semibold ${config.vehicleType === vehicle.id ? "text-white" : "text-[#1a2e4a]"}`}>
                      ${vehicle.price}/day
                    </div>
                    {config.vehicleType === vehicle.id && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* Guide */}
          <Popover open={activePopover === "guide"} onOpenChange={(open) => setActivePopover(open ? "guide" : null)}>
            <PopoverTrigger asChild>
              <button className="px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors text-left" data-testid="select-guide">
                <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Guide</div>
                <div className="text-sm text-gray-800 font-medium truncate flex items-center gap-1">
                  {selectedGuide.name}
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-2" align="end">
              <div className="space-y-1">
                {guideOptions.map((guide) => {
                  const isSelected = (guide.id === "english" && config.hasGuide) || (guide.id === "no-guide" && !config.hasGuide);
                  return (
                    <button
                      key={guide.id}
                      onClick={() => {
                        updateConfig({ hasGuide: guide.id === "english" });
                        setActivePopover(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-3 ${
                        isSelected ? "bg-[#1a2e4a] text-white" : "hover:bg-gray-100"
                      }`}
                      data-testid={`guide-${guide.id}`}
                    >
                      <UserCheck className={`w-4 h-4 ${isSelected ? "text-white" : "text-gray-400"}`} />
                      <div>
                        <div className="font-medium text-sm">{guide.name}</div>
                        <div className={`text-xs ${isSelected ? "text-white/70" : "text-gray-500"}`}>{guide.desc}</div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <button 
          onClick={handleGetQuote}
          className="bg-[#1a2e4a] hover:bg-[#152438] text-white rounded-full px-6 py-3 ml-2 transition-colors flex-shrink-0 flex items-center gap-2 font-medium"
          data-testid="button-get-quote-hero"
        >
          <Search className="w-4 h-4" />
          Get Quote
        </button>
      </div>
      
      {/* Mobile version */}
      <div className="md:hidden bg-white rounded-2xl shadow-2xl p-4">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <Popover>
            <PopoverTrigger asChild>
              <button className="bg-gray-50 rounded-lg p-3 text-left" data-testid="mobile-select-destination">
                <div className="text-[10px] text-gray-500 font-medium uppercase">Destination</div>
                <div className="text-sm text-gray-800 font-medium truncate">{getDestinationDisplay()}</div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-2">
              {destinations.map((dest) => {
                const isSelected = selectedDestination === dest.id;
                return (
                  <button
                    key={dest.id}
                    onClick={() => selectDestination(dest.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between ${isSelected ? "bg-[#1a2e4a] text-white" : "hover:bg-gray-100"}`}
                  >
                    {dest.name}
                    {isSelected && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger asChild>
              <button className="bg-gray-50 rounded-lg p-3 text-left" data-testid="mobile-select-guests">
                <div className="text-[10px] text-gray-500 font-medium uppercase">Guests</div>
                <div className="text-sm text-gray-800 font-medium">{config.numberOfPeople} travelers</div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-4">
              <div className="flex items-center justify-between">
                <button 
                  onClick={() => updateConfig({ numberOfPeople: Math.max(1, config.numberOfPeople - 1) })}
                  className="w-10 h-10 rounded-full border flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-semibold">{config.numberOfPeople}</span>
                <button 
                  onClick={() => updateConfig({ numberOfPeople: Math.min(45, config.numberOfPeople + 1) })}
                  className="w-10 h-10 rounded-full border flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <button 
          onClick={handleGetQuote}
          className="w-full bg-[#1a2e4a] text-white rounded-full py-3 font-medium flex items-center justify-center gap-2"
          data-testid="mobile-button-get-quote"
        >
          <Search className="w-4 h-4" />
          Get Quote
        </button>
      </div>
    </motion.div>
  );
}

function EstimatedTotalBar() {
  const { config } = useTripConfig();
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [reservationForm, setReservationForm] = useState({
    name: "",
    email: "",
    dates: "",
    message: ""
  });

  const vehiclePrices: Record<string, number> = {
    "luxury-van": 600,
    "mini-bus": 900,
    "large-bus": 1500
  };

  const currentPrice = vehiclePrices[config.vehicleType] || 600;

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const createReservationMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error("Failed to submit reservation");
      return response.json();
    },
    onSuccess: () => {
      setReservationSuccess(true);
    },
    onError: (error: Error) => {
      alert(`Error: ${error.message}. Please try again.`);
    }
  });

  const handleConfirmReservation = async () => {
    if (!reservationForm.name || !reservationForm.email || !reservationForm.dates) return;
    
    const vehicleNames: Record<string, string> = {
      "luxury-van": "Luxury Van (up to 6 guests)",
      "mini-bus": "Mini Bus (up to 13 guests)",
      "large-bus": "Large Bus (up to 45 guests)"
    };
    
    const reservationData = {
      name: reservationForm.name,
      email: reservationForm.email,
      dates: reservationForm.dates,
      guests: config.numberOfPeople,
      message: reservationForm.message || "",
      location: config.location || "Tokyo",
      vehicleType: vehicleNames[config.vehicleType] || config.vehicleType,
      hasGuide: config.hasGuide,
      estimatedTotal: currentPrice,
      numberOfPeople: config.numberOfPeople
    };

    await createReservationMutation.mutateAsync(reservationData);
  };

  const handleCloseModal = () => {
    setIsReservationModalOpen(false);
    if (reservationSuccess) {
      setReservationSuccess(false);
      setReservationForm({ name: "", email: "", dates: "", message: "" });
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
        <div className="flex items-center justify-between gap-6">
          {/* Price Info */}
          <div className="flex items-center gap-6">
            <div className="pl-4">
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Starting From</span>
              <p className="text-2xl font-bold text-gray-800">${currentPrice}<span className="text-sm font-normal text-gray-500">/day</span></p>
            </div>
          </div>
          
          {/* Buttons */}
          <div className="flex gap-3 pr-2">
            <Dialog open={isReservationModalOpen} onOpenChange={handleCloseModal}>
              <DialogTrigger asChild>
                <button 
                  className="rounded-full bg-[#1a2e4a] text-white hover:bg-[#152438] font-semibold px-6 py-3 flex items-center gap-2 transition-colors"
                  data-testid="button-confirm-reservation"
                  onClick={() => setIsReservationModalOpen(true)}
                >
                  <Send className="w-4 h-4" />
                  Confirm Reservation
                </button>
              </DialogTrigger>
              <DialogContent className="bg-white text-gray-900 max-w-md">
                {reservationSuccess ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <DialogTitle className="text-2xl font-bold text-[#1a2e4a] mb-2">Thank You!</DialogTitle>
                    <DialogDescription className="text-gray-600 text-base">
                      Your reservation request has been received. We will contact you shortly to confirm your booking.
                    </DialogDescription>
                    <Button 
                      className="mt-6 bg-[#1a2e4a] hover:bg-[#152438]"
                      onClick={handleCloseModal}
                    >
                      Close
                    </Button>
                  </div>
                ) : (
                  <>
                    <DialogHeader>
                      <DialogTitle>Confirm Reservation</DialogTitle>
                      <DialogDescription>
                        Submit your reservation request. Our team will contact you to finalize your booking.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="res-name">Full Name *</Label>
                        <Input 
                          id="res-name"
                          value={reservationForm.name}
                          onChange={(e) => setReservationForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Taro Tanaka"
                          data-testid="input-res-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="res-email">Email *</Label>
                        <Input 
                          id="res-email"
                          type="email"
                          value={reservationForm.email}
                          onChange={(e) => setReservationForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="your@email.com"
                          data-testid="input-res-email"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="res-dates">Travel Date *</Label>
                        <Input 
                          id="res-dates"
                          value={reservationForm.dates}
                          onChange={(e) => setReservationForm(prev => ({ ...prev, dates: e.target.value }))}
                          placeholder="e.g., March 15, 2025"
                          data-testid="input-res-dates"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="res-message">Special Requests (Optional)</Label>
                        <Input 
                          id="res-message"
                          value={reservationForm.message}
                          onChange={(e) => setReservationForm(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Any special requirements"
                          data-testid="input-res-message"
                        />
                      </div>
                      
                      <div className="bg-gray-100 rounded-lg p-4 mt-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Trip Total ({config.numberOfPeople} guests)</span>
                          <span className="font-medium">${currentPrice}/day</span>
                        </div>
                        <div className="flex justify-between text-sm mt-1">
                          <span className="text-gray-600">Vehicle</span>
                          <span className="font-medium">{config.vehicleType === "luxury-van" ? "Luxury Van" : config.vehicleType === "mini-bus" ? "Mini Bus" : "Large Bus"}</span>
                        </div>
                        <div className="flex justify-between text-sm mt-1">
                          <span className="text-gray-600">Guide</span>
                          <span className="font-medium">{config.hasGuide ? "English Guide" : "No Guide"}</span>
                        </div>
                      </div>
                      
                      <Button 
                        className="w-full bg-[#1a2e4a] hover:bg-[#152438]"
                        onClick={handleConfirmReservation}
                        disabled={!reservationForm.name || !reservationForm.email || !reservationForm.dates || createReservationMutation.isPending}
                        data-testid="button-submit-reservation"
                      >
                        {createReservationMutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Submit Reservation
                          </>
                        )}
                      </Button>
                    </div>
                  </>
                )}
              </DialogContent>
            </Dialog>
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
            <p className="text-2xl font-bold text-gray-800">${currentPrice}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Dialog open={isReservationModalOpen} onOpenChange={handleCloseModal}>
            <DialogTrigger asChild>
              <button 
                className="flex-1 rounded-full bg-[#1a2e4a] text-white hover:bg-[#152438] font-semibold px-4 py-3 flex items-center justify-center gap-2 text-sm transition-colors"
                onClick={() => setIsReservationModalOpen(true)}
              >
                <Send className="w-4 h-4" />
                Confirm Reservation
              </button>
            </DialogTrigger>
            <DialogContent className="bg-white text-gray-900 max-w-md">
              {reservationSuccess ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <DialogTitle className="text-2xl font-bold text-[#1a2e4a] mb-2">Thank You!</DialogTitle>
                  <DialogDescription className="text-gray-600 text-base">
                    Your reservation request has been received. We will contact you shortly to confirm your booking.
                  </DialogDescription>
                  <Button 
                    className="mt-6 bg-[#1a2e4a] hover:bg-[#152438]"
                    onClick={handleCloseModal}
                  >
                    Close
                  </Button>
                </div>
              ) : (
                <>
                  <DialogHeader>
                    <DialogTitle>Confirm Reservation</DialogTitle>
                    <DialogDescription>
                      Submit your reservation request. Our team will contact you to finalize your booking.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="mobile-res-name">Full Name *</Label>
                      <Input 
                        id="mobile-res-name"
                        value={reservationForm.name}
                        onChange={(e) => setReservationForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Taro Tanaka"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobile-res-email">Email *</Label>
                      <Input 
                        id="mobile-res-email"
                        type="email"
                        value={reservationForm.email}
                        onChange={(e) => setReservationForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobile-res-dates">Travel Date *</Label>
                      <Input 
                        id="mobile-res-dates"
                        value={reservationForm.dates}
                        onChange={(e) => setReservationForm(prev => ({ ...prev, dates: e.target.value }))}
                        placeholder="e.g., March 15, 2025"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobile-res-message">Special Requests (Optional)</Label>
                      <Input 
                        id="mobile-res-message"
                        value={reservationForm.message}
                        onChange={(e) => setReservationForm(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Any special requirements"
                      />
                    </div>
                    
                    <div className="bg-gray-100 rounded-lg p-4 mt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Trip Total ({config.numberOfPeople} guests)</span>
                        <span className="font-medium">${currentPrice}/day</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-[#1a2e4a] hover:bg-[#152438]"
                      onClick={handleConfirmReservation}
                      disabled={!reservationForm.name || !reservationForm.email || !reservationForm.dates || createReservationMutation.isPending}
                    >
                      {createReservationMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Submit Reservation
                        </>
                      )}
                    </Button>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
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
