import { eq, sql } from "drizzle-orm";
import { currentProfile } from "../../../lib/current-user";
import { getDb } from "../../../db";
import { users } from "../../../db/schema";

export async function GET() {
  try { const profile = await currentProfile(); return profile ? Response.json({ profile }) : Response.json({ error: "Authentication required" }, { status: 401 }); }
  catch (error) { return Response.json({ error: error instanceof Error ? error.message : "Profile unavailable" }, { status: 500 }); }
}

export async function PATCH(request: Request) {
  try {
    const profile = await currentProfile();
    if (!profile) return Response.json({ error: "Authentication required" }, { status: 401 });
    const body = await request.json() as { fullName?:string; phone?:string; locale?:string };
    const [updated] = await getDb().update(users).set({ fullName:body.fullName?.trim().slice(0,100) ?? profile.fullName, phone:body.phone?.trim().slice(0,30) ?? profile.phone, locale:body.locale === "uz" ? "uz" : "ru", updatedAt:sql`CURRENT_TIMESTAMP` }).where(eq(users.id,profile.id)).returning();
    return Response.json({ profile:updated });
  } catch (error) { return Response.json({ error:error instanceof Error?error.message:"Profile update failed" }, { status:500 }); }
}
