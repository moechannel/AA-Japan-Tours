import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTripInquirySchema, insertBlogPostSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { stripeService } from "./stripeService";
import { getStripePublishableKey } from "./stripeClient";
import { sendQuoteRequestEmail } from "./gmail";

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

      // Send email notification to rsv@air-atokyo.com
      try {
        await sendQuoteRequestEmail({
          name: inquiry.name,
          email: inquiry.email,
          dates: inquiry.dates,
          guests: inquiry.guests,
          message: inquiry.message || undefined,
          location: inquiry.location,
          numberOfPeople: inquiry.numberOfPeople,
          hasVehicle: inquiry.hasVehicle,
          vehicleType: inquiry.vehicleType,
          hasGuide: inquiry.hasGuide,
          hasRestaurants: inquiry.hasRestaurants,
          hasTickets: inquiry.hasTickets,
          hasVip: inquiry.hasVip,
          hasCulture: inquiry.hasCulture,
          cultureExperiences: inquiry.cultureExperiences || [],
          ticketExperiences: (inquiry as any).ticketExperiences || [],
        });
        console.log('Quote request email sent successfully');
      } catch (emailError: any) {
        console.error('Failed to send email notification:', emailError.message);
        // Don't fail the request if email fails - inquiry is still saved
      }

      res.status(201).json(inquiry);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to create inquiry" });
    }
  });

  // Test email endpoint (temporary)
  app.post("/api/test-email", async (_req, res) => {
    try {
      await sendQuoteRequestEmail({
        name: "Test User",
        email: "test@example.com",
        dates: "December 15-20, 2024",
        guests: "2 Adults",
        message: "This is a test email to confirm the Gmail integration is working correctly.",
        location: "Tokyo",
        numberOfPeople: 2,
        hasVehicle: true,
        vehicleType: "sedan",
        hasGuide: true,
        hasRestaurants: false,
        hasTickets: false,
        hasVip: false,
        hasCulture: false,
        cultureExperiences: [],
      });
      res.json({ success: true, message: "Test email sent to rsv@air-atokyo.com" });
    } catch (error: any) {
      console.error('Test email error:', error);
      res.status(500).json({ success: false, message: error.message });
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

  // Blog routes
  // Get published blogs (public)
  app.get("/api/blogs", async (_req, res) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      res.json(posts);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch blogs" });
    }
  });

  // Get all blogs (admin)
  app.get("/api/admin/blogs", async (_req, res) => {
    try {
      const posts = await storage.getAllBlogPosts();
      res.json(posts);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch blogs" });
    }
  });

  // Get single blog by slug
  app.get("/api/blogs/:slug", async (req, res) => {
    try {
      const post = await storage.getBlogPostBySlug(req.params.slug);
      if (!post) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(post);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch blog" });
    }
  });

  // Create blog post (admin)
  app.post("/api/admin/blogs", async (req, res) => {
    try {
      const validationResult = insertBlogPostSchema.safeParse(req.body);
      if (!validationResult.success) {
        const error = fromZodError(validationResult.error);
        return res.status(400).json({ message: error.message });
      }
      const post = await storage.createBlogPost(validationResult.data);
      res.status(201).json(post);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to create blog" });
    }
  });

  // Update blog post (admin)
  app.put("/api/admin/blogs/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const post = await storage.updateBlogPost(id, req.body);
      if (!post) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(post);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to update blog" });
    }
  });

  // Delete blog post (admin)
  app.delete("/api/admin/blogs/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteBlogPost(id);
      if (!deleted) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to delete blog" });
    }
  });

  return httpServer;
}
