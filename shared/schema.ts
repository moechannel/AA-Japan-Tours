import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, boolean, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const tripInquiries = pgTable("trip_inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  dates: text("dates").notNull(),
  guests: text("guests").notNull(),
  message: text("message"),
  location: text("location").notNull().default("Tokyo"),
  hasVehicle: boolean("has_vehicle").notNull().default(true),
  vehicleType: text("vehicle_type").notNull(),
  hasGuide: boolean("has_guide").notNull().default(false),
  hasRestaurants: boolean("has_restaurants").notNull().default(false),
  hasTickets: boolean("has_tickets").notNull().default(false),
  hasVip: boolean("has_vip").notNull().default(false),
  hasCulture: boolean("has_culture").notNull().default(false),
  cultureExperiences: text("culture_experiences").array().notNull().default([]),
  estimatedTotal: integer("estimated_total").notNull().default(0),
  depositAmount: integer("deposit_amount").notNull().default(0),
  numberOfPeople: integer("number_of_people").notNull().default(2),
  stripeCheckoutSessionId: text("stripe_checkout_session_id"),
  paymentStatus: text("payment_status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTripInquirySchema = createInsertSchema(tripInquiries).omit({
  id: true,
  createdAt: true,
});

export type InsertTripInquiry = z.infer<typeof insertTripInquirySchema>;
export type TripInquiry = typeof tripInquiries.$inferSelect;

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImageUrl: text("cover_image_url"),
  category: text("category").notNull().default("Culture"),
  authorName: text("author_name").notNull().default("AA Japan Tours"),
  isPublished: boolean("is_published").notNull().default(false),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;

export const partnerShops = pgTable("partner_shops", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  city: text("city").notNull(),
  address: text("address"),
  phone: text("phone"),
  email: text("email"),
  website: text("website"),
  contactPerson: text("contact_person"),
  pricingNotes: text("pricing_notes"),
  commissionRate: integer("commission_rate"),
  notes: text("notes"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertPartnerShopSchema = createInsertSchema(partnerShops).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertPartnerShop = z.infer<typeof insertPartnerShopSchema>;
export type PartnerShop = typeof partnerShops.$inferSelect;

export const culturalExperiencesAdmin = pgTable("cultural_experiences_admin", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  city: text("city").notNull(),
  durationMinutes: integer("duration_minutes"),
  basePrice: integer("base_price"),
  maxCapacity: integer("max_capacity"),
  languages: text("languages").array().default([]),
  seasonAvailability: text("season_availability"),
  partnerShopId: integer("partner_shop_id"),
  bookingNotes: text("booking_notes"),
  internalNotes: text("internal_notes"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertCulturalExperienceAdminSchema = createInsertSchema(culturalExperiencesAdmin).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCulturalExperienceAdmin = z.infer<typeof insertCulturalExperienceAdminSchema>;
export type CulturalExperienceAdmin = typeof culturalExperiencesAdmin.$inferSelect;
