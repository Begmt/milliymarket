import { eq, sql } from "drizzle-orm";
import { getChatGPTUser } from "../app/chatgpt-auth";
import { getDb } from "../db";
import { users } from "../db/schema";

export async function currentProfile() {
  const identity = await getChatGPTUser();
  if (!identity) return null;
  const db = getDb();
  const [existing] = await db.select().from(users).where(eq(users.externalId, identity.userId)).limit(1);
  if (existing) return existing;
  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(users);
  const [created] = await db.insert(users).values({ externalId: identity.userId, email: identity.email, fullName: identity.fullName ?? identity.displayName, role: Number(count) === 0 ? "admin" : "customer" }).returning();
  return created;
}

export async function requireAdminApi() {
  const profile = await currentProfile();
  if (!profile) return { error: Response.json({ error: "Authentication required" }, { status: 401 }) };
  if (profile.role !== "admin" && profile.role !== "manager") return { error: Response.json({ error: "Admin access required" }, { status: 403 }) };
  return { profile };
}
