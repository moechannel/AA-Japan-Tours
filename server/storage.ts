import { type User, type InsertUser, type TripInquiry, type InsertTripInquiry, tripInquiries, users } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createTripInquiry(inquiry: InsertTripInquiry): Promise<TripInquiry>;
  getAllTripInquiries(): Promise<TripInquiry[]>;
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
}

export const storage = new DatabaseStorage();
