import { type User, type InsertUser, type TripInquiry, type InsertTripInquiry, type BlogPost, type InsertBlogPost, tripInquiries, users, blogPosts } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createTripInquiry(inquiry: InsertTripInquiry): Promise<TripInquiry>;
  getAllTripInquiries(): Promise<TripInquiry[]>;
  getTripInquiry(id: number): Promise<TripInquiry | undefined>;
  updateTripInquiryPayment(id: number, sessionId: string, status: string): Promise<TripInquiry | undefined>;
  // Blog methods
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: number, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: number): Promise<boolean>;
  getBlogPost(id: number): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getAllBlogPosts(): Promise<BlogPost[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createTripInquiry(inquiry: InsertTripInquiry): Promise<TripInquiry> {
    const result = await db.insert(tripInquiries).values(inquiry).returning();
    return result[0];
  }

  async getAllTripInquiries(): Promise<TripInquiry[]> {
    return await db.select().from(tripInquiries);
  }

  async getTripInquiry(id: number): Promise<TripInquiry | undefined> {
    const result = await db.select().from(tripInquiries).where(eq(tripInquiries.id, id));
    return result[0];
  }

  async updateTripInquiryPayment(id: number, sessionId: string, status: string): Promise<TripInquiry | undefined> {
    const result = await db.update(tripInquiries)
      .set({ stripeCheckoutSessionId: sessionId, paymentStatus: status })
      .where(eq(tripInquiries.id, id))
      .returning();
    return result[0];
  }

  // Blog methods
  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const result = await db.insert(blogPosts).values(post).returning();
    return result[0];
  }

  async updateBlogPost(id: number, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined> {
    const result = await db.update(blogPosts)
      .set({ ...post, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))
      .returning();
    return result[0];
  }

  async deleteBlogPost(id: number): Promise<boolean> {
    const result = await db.delete(blogPosts).where(eq(blogPosts.id, id)).returning();
    return result.length > 0;
  }

  async getBlogPost(id: number): Promise<BlogPost | undefined> {
    const result = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return result[0];
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return result[0];
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return await db.select().from(blogPosts)
      .where(eq(blogPosts.isPublished, true))
      .orderBy(desc(blogPosts.publishedAt));
  }

  async getAllBlogPosts(): Promise<BlogPost[]> {
    return await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  }
}

export const storage = new DatabaseStorage();
