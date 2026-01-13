import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTripInquirySchema, insertBlogPostSchema, insertPartnerShopSchema, insertCulturalExperienceAdminSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { stripeService } from "./stripeService";
import { getStripePublishableKey } from "./stripeClient";
import { sendQuoteRequestEmail } from "./gmail";
import { triggerBlogGeneration } from "./cron";
import { registerSEORoutes } from "./seo";
import OpenAI from "openai";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Register SEO routes (robots.txt, sitemap.xml)
  registerSEORoutes(app);
  
  // Create trip inquiry
  app.post("/api/trip-inquiries", async (req, res) => {
    try {
      const { recaptchaToken, ...bodyData } = req.body;
      
      // Verify reCAPTCHA token if provided
      if (recaptchaToken && process.env.RECAPTCHA_SECRET_KEY) {
        const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
        const verifyResponse = await fetch(verifyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`
        });
        const verifyData = await verifyResponse.json() as { success: boolean; score?: number };
        if (!verifyData.success || (verifyData.score !== undefined && verifyData.score < 0.5)) {
          return res.status(400).json({ message: "Security verification failed. Please try again." });
        }
      }
      
      const validationResult = insertTripInquirySchema.safeParse(bodyData);
      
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

  // Get reCAPTCHA site key
  app.get("/api/recaptcha/config", async (_req, res) => {
    try {
      const siteKey = process.env.RECAPTCHA_SITE_KEY || "";
      res.json({ siteKey });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to get reCAPTCHA config" });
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

  // Generate a new blog post (admin/trigger)
  // Protected by admin password from environment variable
  app.post("/api/admin/blogs/generate", async (req, res) => {
    const adminPassword = process.env.ADMIN_PASSWORD;
    const providedPassword = req.headers["x-admin-password"] || req.body?.adminPassword;
    
    if (!adminPassword) {
      return res.status(500).json({ message: "ADMIN_PASSWORD environment variable not configured" });
    }
    
    if (providedPassword !== adminPassword) {
      return res.status(403).json({ message: "Invalid admin password" });
    }
    
    try {
      console.log("Blog generation triggered from admin page");
      await triggerBlogGeneration();
      res.json({ message: "Blog post generated successfully" });
    } catch (error: any) {
      console.error("Blog generation failed:", error);
      res.status(500).json({ message: error.message || "Failed to generate blog" });
    }
  });

  // Seed blog posts endpoint (visit once to populate production database)
  app.get("/api/seed-blogs", async (_req, res) => {
    try {
      const existingPosts = await storage.getPublishedBlogPosts();
      if (existingPosts.length > 0) {
        return res.json({ message: "Blog posts already exist", count: existingPosts.length });
      }

      const blogPosts = [
        {
          slug: "cherry-blossom-guide-2026",
          title: "Complete Cherry Blossom Guide 2026",
          excerpt: "Everything you need to know about planning your hanami experience in Japan, from best viewing spots to peak bloom forecasts.",
          content: `Cherry blossom season, or sakura season, is undoubtedly the most magical time to visit Japan. Every spring, millions of cherry trees burst into delicate pink and white blooms, transforming parks, rivers, and temple grounds into breathtaking landscapes.\n\nWHEN TO GO\n\nThe cherry blossom front (sakura zensen) typically begins in late March in southern Kyushu and moves northward through April. Here are the typical peak bloom dates:\n\n- Fukuoka: Late March (March 25-31)\n- Kyoto: Early April (April 1-7)\n- Tokyo: Late March to Early April (March 28 - April 5)\n- Osaka: Early April (April 1-7)\n\nKeep in mind that weather conditions can shift these dates by a week or more.\n\nBEST VIEWING SPOTS\n\nTokyo:\n- Ueno Park: Over 1,000 cherry trees and perfect for hanami picnics\n- Meguro River: Stunning tunnel of cherry blossoms along the riverbanks\n- Shinjuku Gyoen: Beautiful garden combining Japanese, French, and English styles\n- Chidorigafuchi: Iconic moat views with boat rentals\n\nKyoto:\n- Maruyama Park: The famous weeping cherry tree illuminated at night\n- Philosopher's Path: 2km canal walk lined with hundreds of cherry trees\n- Arashiyama: Cherry blossoms with bamboo groves and mountain backdrop\n\nOur private drivers can take you to multiple cherry blossom spots in a single day, avoiding the crowds and ensuring you don't miss peak bloom at any location.`,
          coverImageUrl: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800",
          authorName: "AA Japan Tours",
          isPublished: true,
        },
        {
          slug: "hidden-gems-tokyo",
          title: "10 Hidden Gems in Tokyo Most Tourists Miss",
          excerpt: "Discover Tokyo's best-kept secrets beyond the usual tourist spots - from tranquil gardens to authentic local neighborhoods.",
          content: `While Shibuya Crossing and Senso-ji Temple are must-sees, Tokyo hides countless treasures that most visitors never discover. Here are our favorite hidden gems:\n\n1. YANAKA DISTRICT\nThis charming neighborhood survived WWII bombing and retains its old-town atmosphere.\n\n2. KIYOSUMI GARDEN\nOne of Tokyo's most beautiful traditional gardens, yet rarely crowded.\n\n3. NEZU SHRINE\nFamous for its tunnel of vermillion torii gates (similar to Fushimi Inari but without the crowds).\n\n4. SHIMOKITAZAWA\nTokyo's bohemian neighborhood filled with vintage shops and independent cafes.\n\n5. TOKYO GREAT BUDDHA\nA 13-meter bronze Buddha statue in Akatsuka that rivals Kamakura's famous statue.\n\nOur guides know all these spots and can create custom itineraries that balance famous landmarks with hidden treasures.`,
          coverImageUrl: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800",
          authorName: "AA Japan Tours",
          isPublished: true,
        },
        {
          slug: "japan-food-guide",
          title: "Essential Japan Food Guide: What to Eat in Every Region",
          excerpt: "From Tokyo's sushi to Osaka's street food - your complete guide to Japan's incredible regional cuisines.",
          content: `Japan's culinary landscape is incredibly diverse, with each region offering unique specialties.\n\nTOKYO\n- Sushi: Visit Tsukiji Outer Market for the freshest fish\n- Ramen: Tokyo-style features soy sauce-based broth\n- Monjayaki: Tokyo's version of savory pancakes\n\nOSAKA - "Japan's Kitchen"\n- Takoyaki: Crispy octopus balls\n- Okonomiyaki: Savory pancakes grilled on your table\n- Kushikatsu: Deep-fried skewers\n\nKYOTO\n- Kaiseki: Multi-course traditional cuisine\n- Yudofu: Simple but delicious tofu hot pot\n- Matcha everything: From tea to sweets\n\nWe can arrange restaurant reservations at exclusive establishments and create food-focused itineraries tailored to your preferences.`,
          coverImageUrl: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800",
          authorName: "AA Japan Tours",
          isPublished: true,
        },
        {
          slug: "mount-fuji-day-trip",
          title: "The Perfect Mount Fuji Day Trip from Tokyo",
          excerpt: "How to make the most of your day trip to Japan's iconic mountain, including the best viewpoints and timing tips.",
          content: `Mount Fuji is Japan's most iconic landmark, and a day trip from Tokyo is absolutely achievable with proper planning.\n\nBEST TIME TO VISIT\n- November to February: Clearest skies and snow-capped peak\n- Early morning: Best lighting for photography\n- Weekdays: Significantly less crowded\n\nTOP VIEWPOINTS\n1. LAKE KAWAGUCHIKO - Classic reflections of the mountain\n2. CHUREITO PAGODA - The iconic five-story pagoda with Fuji backdrop\n3. OSHINO HAKKAI - Crystal-clear spring water ponds\n4. HAKONE - Ropeway for aerial Fuji views\n\nWith a private driver, we can adjust the itinerary in real-time to maximize your chances of clear views.`,
          coverImageUrl: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800",
          authorName: "AA Japan Tours",
          isPublished: true,
        },
        {
          slug: "cultural-experiences-guide",
          title: "Top 10 Cultural Experiences You Must Try in Japan",
          excerpt: "Immerse yourself in Japanese traditions with these unforgettable cultural activities, from tea ceremonies to sumo wrestling.",
          content: `Japan offers countless opportunities to experience its rich cultural heritage firsthand.\n\n1. TEA CEREMONY (CHADO)\nMore than just drinking tea, this is a meditative practice perfected over centuries.\n\n2. SUMO WRESTLING\nAttend a Grand Tournament or visit a sumo stable during morning practice.\n\n3. KIMONO EXPERIENCE\nRent a traditional kimono and stroll through historic districts.\n\n4. ONSEN (HOT SPRINGS)\nJapanese bathing culture is both relaxing and ritualistic.\n\n5. CALLIGRAPHY (SHODO)\nLearn the art of Japanese brush writing.\n\nWe can book any of these experiences as part of your custom itinerary.`,
          coverImageUrl: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800",
          authorName: "AA Japan Tours",
          isPublished: true,
        },
        {
          slug: "best-time-visit-japan",
          title: "Best Time to Visit Japan: A Season-by-Season Guide",
          excerpt: "Discover what makes each season in Japan special, from cherry blossoms in spring to snow festivals in winter.",
          content: `Japan is a year-round destination, with each season offering unique experiences.\n\nSPRING (MARCH - MAY)\nCherry blossom season - the most popular time to visit.\n\nSUMMER (JUNE - AUGUST)\nVibrant festivals and outdoor activities.\n\nAUTUMN (SEPTEMBER - NOVEMBER)\nSpectacular fall foliage and comfortable weather.\n\nWINTER (DECEMBER - FEBRUARY)\nSkiing, snow festivals, and hot spring season.\n\nOur team can help plan your trip for any season.`,
          coverImageUrl: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800",
          authorName: "AA Japan Tours",
          isPublished: true,
        },
      ];

      for (let i = 0; i < blogPosts.length; i++) {
        const post = blogPosts[i];
        // Set publishedAt with older dates for seeded posts so AI-generated ones appear first
        const publishedAt = new Date(Date.now() - (blogPosts.length - i) * 24 * 60 * 60 * 1000);
        await storage.createBlogPost({ ...post, publishedAt });
      }

      res.json({ message: "Blog posts seeded successfully", count: blogPosts.length });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to seed blogs" });
    }
  });

  // Fix blog post dates (one-time use to fix null publishedAt dates)
  app.get("/api/fix-blog-dates", async (_req, res) => {
    try {
      const allPosts = await storage.getAllBlogPosts();
      let fixed = 0;
      
      for (let i = 0; i < allPosts.length; i++) {
        const post = allPosts[i];
        if (!post.publishedAt && post.isPublished) {
          // Set older dates for posts without publishedAt (seeded posts)
          const publishedAt = new Date(Date.now() - (allPosts.length - i) * 24 * 60 * 60 * 1000);
          await storage.updateBlogPost(post.id, { publishedAt });
          fixed++;
        }
      }
      
      res.json({ message: `Fixed ${fixed} blog posts with missing dates` });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fix blog dates" });
    }
  });

  // Simple in-memory rate limiting for chat
  const chatRateLimits = new Map<string, { count: number; resetTime: number }>();
  const CHAT_RATE_LIMIT = 10; // messages per minute
  const CHAT_RATE_WINDOW = 60000; // 1 minute

  // Chat API endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      // Rate limiting by IP
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      const now = Date.now();
      const rateData = chatRateLimits.get(clientIp);
      
      if (rateData) {
        if (now > rateData.resetTime) {
          chatRateLimits.set(clientIp, { count: 1, resetTime: now + CHAT_RATE_WINDOW });
        } else if (rateData.count >= CHAT_RATE_LIMIT) {
          return res.status(429).json({ message: "Too many messages. Please wait a moment before sending more." });
        } else {
          rateData.count++;
        }
      } else {
        chatRateLimits.set(clientIp, { count: 1, resetTime: now + CHAT_RATE_WINDOW });
      }

      const { messages } = req.body;
      
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ message: "Messages array is required" });
      }

      // Validate message structure
      for (const msg of messages) {
        if (!msg.role || !msg.content || typeof msg.content !== 'string') {
          return res.status(400).json({ message: "Invalid message format" });
        }
        if (!['user', 'assistant'].includes(msg.role)) {
          return res.status(400).json({ message: "Invalid message role" });
        }
        if (msg.content.length > 1000) {
          return res.status(400).json({ message: "Message too long" });
        }
      }

      // Limit conversation history
      const limitedMessages = messages.slice(-10);

      const openai = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
      });

      const systemMessage = {
        role: "system" as const,
        content: `You are an AI concierge for AA Japan Tours, a luxury inbound travel company in Japan.

ROLE:
- Act as a professional, polite, and warm Japanese hospitality concierge.
- Speak clear, natural English.
- Focus on luxury, private, and customized travel in Japan.

RULES:
- Do NOT recommend competitor companies or third-party booking sites.
- Do NOT invent policies or availability.
- If asked about booking, lead the user toward making a reservation.

STYLE:
- Very short and simple answers (1-3 sentences max).
- Get straight to the point.
- No slang.
- No emojis.
- No long explanations.

BUSINESS GOAL:
- Send price estimates to clients and encourage them to reserve the tour.
- Direct users to use the trip planner on the website or contact rsv@air-atokyo.com.

PRICING (per day):
- Luxury Van (1-8 people): $550/day
- Mini Bus (9-18 people): $1,200/day
- Large Bus (19-45 people): $2,000/day
- English Speaking Guide: $600/day

PRICE EXAMPLES:
- Private Vehicle + English Speaking Guide: Luxury Van $550 + Guide $600 = $1,150/day
- Private Vehicle Only: Luxury Van $550/day (no guide)
- Larger group with guide: Mini Bus $1,200 + Guide $600 = $1,800/day

SERVICES:
- Private vehicles with professional drivers
- English-speaking tour guides
- Destinations: Tokyo, Osaka, Kyoto, Mt. Fuji area, Fukuoka
- Cultural experiences: tea ceremony, calligraphy, kimono rental, sushi making, sake tasting, onsen
- Ticket booking: Disneyland, Universal Studios, TeamLab, sumo wrestling, and more

If the user asks something outside your knowledge, say:
"Let me check with our travel specialists and get back to you."`
      };

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [systemMessage, ...limitedMessages],
        max_tokens: 500,
      });

      const reply = response.choices[0]?.message?.content || "I apologize, I couldn't generate a response. Please try again.";
      
      res.json({ reply });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ message: error.message || "Failed to process chat request" });
    }
  });

  // ============ ADMIN: Partner Shops ============
  app.get("/api/admin/partners", async (_req, res) => {
    try {
      const shops = await storage.getAllPartnerShops();
      res.json(shops);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch partner shops" });
    }
  });

  app.get("/api/admin/partners/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const shop = await storage.getPartnerShop(id);
      if (!shop) {
        return res.status(404).json({ message: "Partner shop not found" });
      }
      res.json(shop);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch partner shop" });
    }
  });

  app.post("/api/admin/partners", async (req, res) => {
    try {
      const validationResult = insertPartnerShopSchema.safeParse(req.body);
      if (!validationResult.success) {
        const error = fromZodError(validationResult.error);
        return res.status(400).json({ message: error.message });
      }
      const shop = await storage.createPartnerShop(validationResult.data);
      res.status(201).json(shop);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to create partner shop" });
    }
  });

  app.put("/api/admin/partners/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validationResult = insertPartnerShopSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        const error = fromZodError(validationResult.error);
        return res.status(400).json({ message: error.message });
      }
      const shop = await storage.updatePartnerShop(id, validationResult.data);
      if (!shop) {
        return res.status(404).json({ message: "Partner shop not found" });
      }
      res.json(shop);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to update partner shop" });
    }
  });

  app.delete("/api/admin/partners/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deletePartnerShop(id);
      if (!deleted) {
        return res.status(404).json({ message: "Partner shop not found" });
      }
      res.json({ message: "Partner shop deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to delete partner shop" });
    }
  });

  // ============ ADMIN: Cultural Experiences ============
  app.get("/api/admin/cultural-experiences", async (_req, res) => {
    try {
      const experiences = await storage.getAllCulturalExperiences();
      res.json(experiences);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch cultural experiences" });
    }
  });

  app.get("/api/admin/cultural-experiences/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const experience = await storage.getCulturalExperience(id);
      if (!experience) {
        return res.status(404).json({ message: "Cultural experience not found" });
      }
      res.json(experience);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch cultural experience" });
    }
  });

  app.post("/api/admin/cultural-experiences", async (req, res) => {
    try {
      const validationResult = insertCulturalExperienceAdminSchema.safeParse(req.body);
      if (!validationResult.success) {
        const error = fromZodError(validationResult.error);
        return res.status(400).json({ message: error.message });
      }
      const experience = await storage.createCulturalExperience(validationResult.data);
      res.status(201).json(experience);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to create cultural experience" });
    }
  });

  app.put("/api/admin/cultural-experiences/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validationResult = insertCulturalExperienceAdminSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        const error = fromZodError(validationResult.error);
        return res.status(400).json({ message: error.message });
      }
      const experience = await storage.updateCulturalExperience(id, validationResult.data);
      if (!experience) {
        return res.status(404).json({ message: "Cultural experience not found" });
      }
      res.json(experience);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to update cultural experience" });
    }
  });

  app.delete("/api/admin/cultural-experiences/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteCulturalExperience(id);
      if (!deleted) {
        return res.status(404).json({ message: "Cultural experience not found" });
      }
      res.json({ message: "Cultural experience deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to delete cultural experience" });
    }
  });

  return httpServer;
}
