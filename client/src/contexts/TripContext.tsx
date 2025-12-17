import React, { createContext, useContext, useState, ReactNode } from "react";

interface TripConfig {
  location: string;
  selectedDestinations: string[];
  tourGuideRecommendation: boolean;
  numberOfPeople: number;
  startDate: Date | undefined;
  endDate: Date | undefined;
  hasVehicle: boolean;
  vehicleType: string;
  hasGuide: boolean;
  hasRestaurants: boolean;
  hasTickets: boolean;
  hasVip: boolean;
  hasCulture: boolean;
  cultureExperiences: string[];
  ticketExperiences: string[];
  ticketBookings: string[];
}

interface TripContextType {
  config: TripConfig;
  updateConfig: (updates: Partial<TripConfig>) => void;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export function TripProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<TripConfig>({
    location: "Tokyo",
    selectedDestinations: [],
    tourGuideRecommendation: false,
    numberOfPeople: 4,
    startDate: undefined,
    endDate: undefined,
    hasVehicle: true,
    vehicleType: "luxury-van",
    hasGuide: false,
    hasRestaurants: false,
    hasTickets: false,
    hasVip: false,
    hasCulture: false,
    cultureExperiences: [],
    ticketExperiences: [],
    ticketBookings: [],
  });

  const updateConfig = (updates: Partial<TripConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  return (
    <TripContext.Provider value={{ config, updateConfig }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTripConfig() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error("useTripConfig must be used within TripProvider");
  }
  return context;
}
