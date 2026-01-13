import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TripProvider } from "@/contexts/TripContext";
import { Chatbot } from "@/components/Chatbot";
import Home from "@/pages/home";
import DestinationsPage from "@/pages/destinations";
import DestinationDetailPage from "@/pages/destination-detail";
import PaymentSuccess from "@/pages/payment-success";
import PaymentCancelled from "@/pages/payment-cancelled";
import BlogsPage from "@/pages/blogs";
import BlogDetailPage from "@/pages/blog-detail";
import AdminBlogsPage from "@/pages/admin-blogs";
import AboutPage from "@/pages/about";
import TravelAgentsPage from "@/pages/travel-agents";
import HowToBookPage from "@/pages/how-to-book";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/destinations" component={DestinationsPage} />
        <Route path="/destinations/:id" component={DestinationDetailPage} />
        <Route path="/payment-success" component={PaymentSuccess} />
        <Route path="/payment-cancelled" component={PaymentCancelled} />
        <Route path="/blogs" component={BlogsPage} />
        <Route path="/blogs/:slug" component={BlogDetailPage} />
        <Route path="/admin/blogs" component={AdminBlogsPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/travel-agents" component={TravelAgentsPage} />
        <Route path="/how-to-book" component={HowToBookPage} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function AppContent() {
  const { data: recaptchaConfig } = useQuery({
    queryKey: ["recaptcha-config"],
    queryFn: async () => {
      const res = await fetch("/api/recaptcha/config");
      if (!res.ok) throw new Error("Failed to fetch reCAPTCHA config");
      return res.json();
    },
    staleTime: Infinity,
  });

  const siteKey = recaptchaConfig?.siteKey || "";

  if (!siteKey) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <TripProvider>
            <Toaster />
            <Router />
            <Chatbot />
          </TripProvider>
        </TooltipProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
        <TooltipProvider>
          <TripProvider>
            <Toaster />
            <Router />
            <Chatbot />
          </TripProvider>
        </TooltipProvider>
      </GoogleReCaptchaProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
