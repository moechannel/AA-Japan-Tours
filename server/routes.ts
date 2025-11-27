import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTripInquirySchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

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

  return httpServer;
}
