import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, ChevronLeft, Car, UserCheck, UtensilsCrossed, Ticket, Star, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { useToast } from "@/hooks/use-toast";

import sedanImage from "@assets/generated_images/luxury_black_sedan_tokyo.png";
import vanImage from "@assets/generated_images/luxury_black_van_at_ryokan.png";
import busImage from "@assets/generated_images/modern_tour_bus_japan.png";

// Step 1: Vehicles
const vehicles = [
  {
    id: "sedan",
    name: "Luxury Sedan",
    capacity: "1-3 Passengers",
    desc: "Perfect for couples or solo executives. Smooth, private, and discreet.",
    image: sedanImage
  },
  {
    id: "van",
    name: "Executive Van",
    capacity: "4-8 Passengers",
    desc: "Spacious comfort for families. Plenty of luggage space and legroom.",
    image: vanImage
  },
  {
    id: "bus",
    name: "Private Mini Bus",
    capacity: "9-18 Passengers",
    desc: "Ideal for extended families or corporate groups traveling together.",
    image: busImage
  }
];

// Step 2: Guide Options
const guideOptions = [
  {
    id: "driver-only",
    title: "Driver Only",
    desc: "English-speaking driver for safe transport.",
    icon: Car
  },
  {
    id: "guide-added",
    title: "Add Private Guide",
    desc: "Expert local guide for history, culture, and assistance.",
    icon: UserCheck
  }
];

// Step 3: Extras
const extras = [
  { id: "restaurants", title: "Restaurant Reservations", icon: UtensilsCrossed },
  { id: "tickets", title: "Ticket Booking (Disney, etc)", icon: Ticket },
  { id: "special", title: "Special Access / VIP", icon: Star },
];

export function TripPlanner() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    vehicle: "",
    guide: "",
    extras: [] as string[]
  });
  const { toast } = useToast();
  const [api, setApi] = useState<CarouselApi>();

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleVehicleSelect = (id: string) => {
    setSelections(prev => ({ ...prev, vehicle: id }));
  };

  const toggleExtra = (id: string) => {
    setSelections(prev => ({
      ...prev,
      extras: prev.extras.includes(id) 
        ? prev.extras.filter(e => e !== id)
        : [...prev.extras, id]
    }));
  };

  const submitPlan = () => {
    console.log("Plan submitted:", selections);
    toast({
      title: "Trip Plan Sent!",
      description: "We'll create a custom itinerary based on your choices.",
    });
    // Reset or redirect
  };

  return (
    <section id="planner" className="py-24 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl relative z-10">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-primary">Build Your Perfect Trip</h2>
          <p className="text-muted-foreground text-lg">Swipe and select to customize your Japan experience.</p>
          
          {/* Progress Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3, 4].map((s) => (
              <div 
                key={s} 
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  step === s ? "w-8 bg-primary" : "w-2 bg-primary/20",
                  step > s ? "bg-primary/60" : ""
                )}
              />
            ))}
          </div>
        </div>

        <div className="min-h-[500px] relative">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: VEHICLE SELECTION */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="w-full"
              >
                <h3 className="text-2xl font-serif font-bold text-center mb-8">Choose Your Vehicle</h3>
                <Carousel setApi={setApi} className="w-full max-w-3xl mx-auto">
                  <CarouselContent>
                    {vehicles.map((vehicle) => (
                      <CarouselItem key={vehicle.id} className="md:basis-2/3 lg:basis-1/2 p-4">
                        <div 
                          className={cn(
                            "relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 border-2",
                            selections.vehicle === vehicle.id 
                              ? "border-primary ring-4 ring-primary/10 scale-105 shadow-2xl" 
                              : "border-transparent hover:border-primary/30 grayscale-[0.3] hover:grayscale-0"
                          )}
                          onClick={() => handleVehicleSelect(vehicle.id)}
                        >
                          <div className="aspect-[4/3] relative">
                            <img src={vehicle.image} alt={vehicle.name} className="object-cover w-full h-full" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                              <h4 className="text-xl font-bold mb-1">{vehicle.name}</h4>
                              <p className="text-sm opacity-90">{vehicle.capacity}</p>
                            </div>
                            {selections.vehicle === vehicle.id && (
                              <div className="absolute top-4 right-4 bg-primary text-white rounded-full p-2">
                                <Check className="w-5 h-5" />
                              </div>
                            )}
                          </div>
                          <div className="p-4 bg-card">
                            <p className="text-sm text-muted-foreground">{vehicle.desc}</p>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden md:flex" />
                  <CarouselNext className="hidden md:flex" />
                </Carousel>
                <div className="text-center mt-8">
                  <Button size="lg" onClick={nextStep} disabled={!selections.vehicle} className="rounded-full px-8">
                    Continue <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: GUIDE SELECTION */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="w-full max-w-3xl mx-auto"
              >
                <h3 className="text-2xl font-serif font-bold text-center mb-8">Need a Guide?</h3>
                <div className="grid md:grid-cols-2 gap-6 px-4">
                  {guideOptions.map((opt) => (
                    <div
                      key={opt.id}
                      onClick={() => setSelections(prev => ({ ...prev, guide: opt.id }))}
                      className={cn(
                        "p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex flex-col items-center text-center gap-4",
                        selections.guide === opt.id 
                          ? "border-primary bg-primary/5 shadow-xl scale-105" 
                          : "border-border bg-card hover:border-primary/30"
                      )}
                    >
                      <div className={cn(
                        "w-16 h-16 rounded-full flex items-center justify-center mb-2",
                        selections.guide === opt.id ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                      )}>
                        <opt.icon className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-bold">{opt.title}</h4>
                      <p className="text-muted-foreground">{opt.desc}</p>
                      {selections.guide === opt.id && (
                        <div className="text-primary font-bold text-sm mt-2 flex items-center gap-2">
                          <Check className="w-4 h-4" /> Selected
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-4 mt-12">
                  <Button variant="outline" onClick={prevStep} className="rounded-full">Back</Button>
                  <Button size="lg" onClick={nextStep} disabled={!selections.guide} className="rounded-full px-8">
                    Continue <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: EXTRAS */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="w-full max-w-3xl mx-auto"
              >
                <h3 className="text-2xl font-serif font-bold text-center mb-8">Concierge Services</h3>
                <p className="text-center text-muted-foreground mb-8">Select any additional services you need assistance with.</p>
                
                <div className="grid gap-4 px-4">
                  {extras.map((extra) => (
                    <div
                      key={extra.id}
                      onClick={() => toggleExtra(extra.id)}
                      className={cn(
                        "p-6 rounded-xl border cursor-pointer transition-all duration-200 flex items-center justify-between",
                        selections.extras.includes(extra.id)
                          ? "border-primary bg-primary/5 shadow-md" 
                          : "border-border bg-card hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "p-3 rounded-full",
                          selections.extras.includes(extra.id) ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                        )}>
                          <extra.icon className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-lg">{extra.title}</span>
                      </div>
                      <div className={cn(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                        selections.extras.includes(extra.id) ? "border-primary bg-primary text-white" : "border-muted-foreground/30"
                      )}>
                        {selections.extras.includes(extra.id) && <Check className="w-4 h-4" />}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-center gap-4 mt-12">
                  <Button variant="outline" onClick={prevStep} className="rounded-full">Back</Button>
                  <Button size="lg" onClick={nextStep} className="rounded-full px-8">
                    Review Plan <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: SUMMARY & FORM */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl mx-auto bg-card p-8 rounded-3xl shadow-2xl border border-primary/10"
              >
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold">Almost Ready!</h3>
                  <p className="text-muted-foreground">Complete your details to receive your custom itinerary.</p>
                </div>

                <div className="bg-muted/30 p-6 rounded-xl mb-8 space-y-3">
                  <div className="flex justify-between items-center border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">Vehicle</span>
                    <span className="font-bold text-primary">{vehicles.find(v => v.id === selections.vehicle)?.name}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">Guide</span>
                    <span className="font-bold text-primary">{guideOptions.find(g => g.id === selections.guide)?.title}</span>
                  </div>
                  <div className="flex justify-between items-start pt-1">
                    <span className="text-muted-foreground">Extras</span>
                    <div className="text-right">
                      {selections.extras.length > 0 ? (
                        selections.extras.map(e => (
                          <div key={e} className="font-medium text-sm">{extras.find(ex => ex.id === e)?.title}</div>
                        ))
                      ) : (
                        <span className="text-muted-foreground italic">None selected</span>
                      )}
                    </div>
                  </div>
                </div>

                <Button size="lg" className="w-full rounded-full h-14 text-lg" onClick={submitPlan}>
                  Request Itinerary Now
                </Button>
                <Button variant="ghost" onClick={prevStep} className="w-full mt-4">Back to Edit</Button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
