import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="bg-card rounded-2xl p-8 max-w-md w-full text-center shadow-lg">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        
        <h1 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h1>
        <p className="text-muted-foreground mb-6">
          Thank you for your deposit. We've received your booking and will be in touch within 24 hours to confirm your trip details.
        </p>
        
        <div className="bg-muted rounded-lg p-4 mb-6 text-left">
          <h3 className="font-medium text-foreground mb-2">What happens next?</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• You'll receive a confirmation email shortly</li>
            <li>• Our team will contact you to finalize your itinerary</li>
            <li>• The remaining balance is due 14 days before your trip</li>
          </ul>
        </div>
        
        <Button 
          onClick={() => setLocation("/")}
          className="w-full"
          data-testid="button-back-home"
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
