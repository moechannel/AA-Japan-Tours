import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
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

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || "";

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

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <GoogleReCaptchaProvider reCaptchaKey={RECAPTCHA_SITE_KEY}>
          <TooltipProvider>
            <TripProvider>
              <Toaster />
              <Router />
              <Chatbot />
            </TripProvider>
          </TooltipProvider>
        </GoogleReCaptchaProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
