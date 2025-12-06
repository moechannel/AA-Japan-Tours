import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTripInquirySchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { stripeService } from "./stripeService";
import { getStripePublishableKey } from "./stripeClient";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Create trip inquiry
  app.post("/api/trip-inquiries", async (req, res) => {
    try {
      const validationResult = insertTripInquirySchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const error = fromZodError(validationResult.error);
        return res.status(400).json({ message: error.message });
      }

      const inquiry = await storage.createTripInquiry(validationResult.data);
      res.status(201).json(inquiry);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to create inquiry" });
    }
  });

  // Get all trip inquiries (optional - for admin view)
  app.get("/api/trip-inquiries", async (_req, res) => {
    try {
      const inquiries = await storage.getAllTripInquiries();
      res.json(inquiries);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch inquiries" });
    }
  });

  // Get Stripe publishable key
  app.get("/api/stripe/config", async (_req, res) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to get Stripe config" });
    }
  });

  // Create checkout session for trip deposit
  app.post("/api/trip-inquiries/:id/checkout", async (req, res) => {
    try {
      const inquiryId = parseInt(req.params.id);
      const inquiry = await storage.getTripInquiry(inquiryId);

      if (!inquiry) {
        return res.status(404).json({ message: "Trip inquiry not found" });
      }

      if (inquiry.depositAmount <= 0) {
        return res.status(400).json({ message: "No deposit amount calculated" });
      }

      const tripDescription = `${inquiry.location} trip for ${inquiry.numberOfPeople} guests - ${inquiry.dates}`;
      const baseUrl = `${req.protocol}://${req.get('host')}`;

      const session = await stripeService.createDepositCheckoutSession(
        inquiry.id,
        inquiry.depositAmount,
        inquiry.email,
        tripDescription,
        `${baseUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        `${baseUrl}/payment-cancelled`
      );

      await storage.updateTripInquiryPayment(inquiry.id, session.id, 'checkout_started');

      res.json({ url: session.url });
    } catch (error: any) {
      console.error('Checkout error:', error);
      res.status(500).json({ message: error.message || "Failed to create checkout session" });
    }
  });

  return httpServer;
}
