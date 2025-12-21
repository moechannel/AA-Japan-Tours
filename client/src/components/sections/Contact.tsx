import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useTripConfig } from "@/contexts/TripContext";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  dates: z.string().min(2, "Travel dates are required"),
  guests: z.string().min(1, "Number of guests is required"),
  message: z.string().optional(),
});

export function Contact() {
  const { toast } = useToast();
  const { config } = useTripConfig();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      dates: "",
      guests: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // Save to database
      const response = await fetch("/api/trip-inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          location: config.location,
          numberOfPeople: config.numberOfPeople,
          hasVehicle: config.hasVehicle,
          vehicleType: config.vehicleType,
          hasGuide: config.hasGuide,
          hasRestaurants: config.hasRestaurants,
          hasTickets: config.hasTickets,
          hasVip: config.hasVip,
          hasCulture: config.hasCulture,
          cultureExperiences: config.cultureExperiences,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit inquiry");
      }

      // Build email content for mailto link
      const services = [];
      if (config.hasVehicle) services.push(`Private Vehicle (${config.vehicleType})`);
      if (config.hasGuide) services.push("English Speaking Guide");
      if (config.hasRestaurants) services.push("Restaurant Reservations");
      if (config.hasTickets) services.push("Ticket Booking");
      if (config.hasVip) services.push("Special Access / VIP");
      if (config.hasCulture && config.cultureExperiences.length > 0) {
        services.push(`Cultural Experiences: ${config.cultureExperiences.join(", ")}`);
      }

      const emailSubject = `Quote Request from ${values.name} - ${config.location}`;
      const emailBody = `
New Quote Request from AA Japan Tours Website

CUSTOMER INFORMATION:
- Name: ${values.name}
- Email: ${values.email}
- Travel Dates: ${values.dates}
- Number of Guests: ${values.guests}
- Number of People: ${config.numberOfPeople}

TRIP CONFIGURATION:
- Location: ${config.location}
- Services Requested: ${services.length > 0 ? services.join(", ") : "None selected"}

CUSTOMER MESSAGE:
${values.message || "No additional message"}

---
Sent from AA Japan Tours website
      `.trim();

      // Open email client with pre-filled content
      const mailtoLink = `mailto:rsv@air-atokyo.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoLink;

      toast({
        title: "Inquiry Saved!",
        description: "Your email client will open to send the quote request. We'll respond within 24-48 hours.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit your inquiry. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-primary">Start Your Journey</h2>
          <p className="text-muted-foreground text-lg">
            Tell us about your trip. We'll build the perfect plan for you.
          </p>
        </div>

        <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm">
          <CardContent className="p-8 md:p-12">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Taro Tanaka" {...field} className="bg-card border-input/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="taro@example.com" {...field} className="bg-card border-input/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="dates"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Travel Dates (Approx)</FormLabel>
                        <FormControl>
                          <Input placeholder="Oct 15 - Oct 25, 2024" {...field} className="bg-card border-input/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="guests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Number of Guests</FormLabel>
                        <FormControl>
                          <Input placeholder="4 Adults, 2 Children" {...field} className="bg-card border-input/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destinations & Interests</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="We want to see Tokyo, Mt Fuji, and maybe Kyoto. We love food and history." 
                          className="min-h-[120px] bg-card border-input/50 resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full md:w-auto px-8 text-base"
                  disabled={isSubmitting}
                >
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isSubmitting ? "Submitting..." : "Request Free Quote"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
