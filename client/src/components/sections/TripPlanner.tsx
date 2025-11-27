import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

import sedanImage from "@assets/generated_images/luxury_black_sedan_tokyo.png";
import vanImage from "@assets/generated_images/luxury_black_van_at_ryokan.png";
import busImage from "@assets/generated_images/modern_tour_bus_japan.png";

const vehicles = [
  {
    id: "sedan",
    name: "Luxury Sedan",
    capacity: "1-3 Passengers",
    desc: "Perfect for couples or solo executives.",
    image: sedanImage
  },
  {
    id: "van",
    name: "Executive Van",
    capacity: "4-8 Passengers",
    desc: "Spacious comfort for families.",
    image: vanImage
  },
  {
    id: "bus",
    name: "Private Mini Bus",
    capacity: "9-18 Passengers",
    desc: "Ideal for extended families or corporate groups.",
    image: busImage
  }
];

export function TripPlanner() {
  const [vehicle, setVehicle] = useState<string | null>("sedan"); // Default to sedan
  const [isGuideEnabled, setIsGuideEnabled] = useState(false);
  const [isRestaurantEnabled, setIsRestaurantEnabled] = useState(false);
  const [isTicketsEnabled, setIsTicketsEnabled] = useState(false);
  const [isVipEnabled, setIsVipEnabled] = useState(false);
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  
  const { toast } = useToast();

  const selectedVehicle = vehicles.find(v => v.id === vehicle);

  const submitPlan = () => {
    toast({
      title: "Configuration Saved",
      description: "We've updated your trip preferences.",
    });
  };

  const SettingRow = ({ 
    label, 
    value, 
    onClick, 
    hasArrow = false,
    control
  }: { 
    label: string, 
    value?: string, 
    onClick?: () => void, 
    hasArrow?: boolean,
    control?: React.ReactNode
  }) => (
    <div 
      className={cn(
        "flex items-center justify-between p-4 bg-[#1C1C1E] active:bg-[#2C2C2E] transition-colors cursor-pointer border-b border-[#38383A] last:border-0",
        !onClick && "cursor-default active:bg-[#1C1C1E]"
      )}
      onClick={onClick}
    >
      <span className="text-white font-medium text-base">{label}</span>
      <div className="flex items-center gap-2">
        {value && <span className="text-[#98989F] text-base">{value}</span>}
        {control}
        {hasArrow && <ChevronRight className="text-[#98989F] w-5 h-5 opacity-50" />}
      </div>
    </div>
  );

  return (
    <section id="planner" className="py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-2xl">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-primary">Configure Your Trip</h2>
          <p className="text-muted-foreground text-lg">Customize your experience with a few taps.</p>
        </div>

        <div className="bg-[#1C1C1E] rounded-xl overflow-hidden shadow-2xl border border-[#38383A]">
          {/* Vehicle Selection Row */}
          <Dialog open={isVehicleModalOpen} onOpenChange={setIsVehicleModalOpen}>
            <DialogTrigger asChild>
              <div>
                <SettingRow 
                  label="Private Vehicle" 
                  value={selectedVehicle ? selectedVehicle.name : "Select"} 
                  hasArrow 
                  onClick={() => setIsVehicleModalOpen(true)}
                />
              </div>
            </DialogTrigger>
            <DialogContent className="bg-[#1C1C1E] border-[#38383A] text-white max-w-md">
              <DialogHeader>
                <DialogTitle>Select Vehicle</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 mt-4">
                {vehicles.map((v) => (
                  <div 
                    key={v.id}
                    className={cn(
                      "flex items-center gap-4 p-3 rounded-lg cursor-pointer border transition-all",
                      vehicle === v.id ? "bg-[#2C2C2E] border-primary" : "border-transparent hover:bg-[#2C2C2E]"
                    )}
                    onClick={() => {
                      setVehicle(v.id);
                      setIsVehicleModalOpen(false);
                    }}
                  >
                    <img src={v.image} alt={v.name} className="w-16 h-12 object-cover rounded-md" />
                    <div className="flex-1">
                      <div className="font-bold">{v.name}</div>
                      <div className="text-xs text-gray-400">{v.capacity}</div>
                    </div>
                    {vehicle === v.id && <Check className="text-primary w-5 h-5" />}
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>

          {/* Toggles */}
          <SettingRow 
            label="English Speaking Guide" 
            control={
              <Switch 
                checked={isGuideEnabled} 
                onCheckedChange={setIsGuideEnabled} 
                className="data-[state=checked]:bg-[#34C759]"
              />
            } 
          />
          
          <SettingRow 
            label="Restaurant Reservations" 
            control={
              <Switch 
                checked={isRestaurantEnabled} 
                onCheckedChange={setIsRestaurantEnabled} 
                className="data-[state=checked]:bg-[#34C759]"
              />
            } 
          />

          <SettingRow 
            label="Ticket Booking" 
            control={
              <Switch 
                checked={isTicketsEnabled} 
                onCheckedChange={setIsTicketsEnabled} 
                className="data-[state=checked]:bg-[#34C759]"
              />
            } 
          />

           <SettingRow 
            label="Special Access / VIP" 
            control={
              <Switch 
                checked={isVipEnabled} 
                onCheckedChange={setIsVipEnabled} 
                className="data-[state=checked]:bg-[#34C759]"
              />
            } 
          />
        </div>

        <div className="mt-8 text-center">
            <Button 
              size="lg" 
              className="w-full rounded-full h-14 text-lg font-medium bg-primary text-white hover:bg-primary/90"
              onClick={submitPlan}
            >
              Request Quote
            </Button>
            <p className="mt-4 text-sm text-muted-foreground">
              Your configuration will be sent to our team for a custom estimate.
            </p>
        </div>

      </div>
    </section>
  );
}
