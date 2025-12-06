import { type User, type InsertUser, type TripInquiry, type InsertTripInquiry, tripInquiries, users } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createTripInquiry(inquiry: InsertTripInquiry): Promise<TripInquiry>;
  getAllTripInquiries(): Promise<TripInquiry[]>;
  getTripInquiry(id: number): Promise<TripInquiry | undefined>;
  updateTripInquiryPayment(id: number, sessionId: string, status: string): Promise<TripInquiry | undefined>;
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
}

export const storage = new DatabaseStorage();
