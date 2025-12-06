import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function PaymentCancelled() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-lg">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-red-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Payment Cancelled</h1>
        <p className="text-gray-600 mb-6">
          Your payment was cancelled. No charges have been made to your card.
        </p>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-medium text-gray-800 mb-2">Need help?</h3>
          <p className="text-sm text-gray-600">
            If you experienced any issues or have questions about booking, please contact us at{" "}
            <a href="mailto:rsv@air-atokyo.com" className="text-primary hover:underline">
              rsv@air-atokyo.com
            </a>
          </p>
        </div>
        
        <div className="space-y-3">
          <Button 
            onClick={() => setLocation("/#planner")}
            className="w-full"
            data-testid="button-try-again"
          >
            Try Again
          </Button>
          <Button 
            variant="outline"
            onClick={() => setLocation("/")}
            className="w-full"
            data-testid="button-back-home"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
