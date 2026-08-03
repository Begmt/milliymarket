import { desc, eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { orders } from "../../../../db/schema";
import { requireAdminApi } from "../../../../lib/current-user";

export async function GET(){const auth=await requireAdminApi();if(auth.error)return auth.error;return Response.json({orders:await getDb().select().from(orders).orderBy(desc(orders.createdAt)).limit(100)})}
export async function PATCH(request:Request){const auth=await requireAdminApi();if(auth.error)return auth.error;const b=await request.json() as {id?:number;status?:string};const allowed=["new","confirmed","packing","shipping","delivered","cancelled"];if(!b.id||!b.status||!allowed.includes(b.status))return Response.json({error:"Invalid status"},{status:400});const [order]=await getDb().update(orders).set({status:b.status}).where(eq(orders.id,b.id)).returning();return Response.json({order})}
