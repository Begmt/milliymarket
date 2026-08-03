import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { products } from "../../../../db/schema";
import { requireAdminApi } from "../../../../lib/current-user";

export async function POST(request:Request) {
  const auth=await requireAdminApi(); if(auth.error)return auth.error;
  try { const b=await request.json() as Record<string,unknown>; if(!b.nameRu||!b.nameUz||!b.category)return Response.json({error:"Required fields are missing"},{status:400}); const [product]=await getDb().insert(products).values({category:String(b.category),nameRu:String(b.nameRu),nameUz:String(b.nameUz),badgeRu:String(b.badgeRu??""),badgeUz:String(b.badgeUz??""),price:Number(b.price)||0,oldPrice:Number(b.oldPrice)||Number(b.price)||0,rating:0,reviews:0,image:String(b.image??""),stock:Number(b.stock)||0}).returning(); return Response.json({product},{status:201}); }
  catch(error){return Response.json({error:error instanceof Error?error.message:"Create failed"},{status:500})}
}

export async function PATCH(request:Request) {
  const auth=await requireAdminApi(); if(auth.error)return auth.error;
  try { const b=await request.json() as {id?:number;price?:number;stock?:number;active?:boolean}; if(!b.id)return Response.json({error:"id is required"},{status:400}); const [product]=await getDb().update(products).set({...(b.price!==undefined?{price:Number(b.price)}:{}),...(b.stock!==undefined?{stock:Number(b.stock)}:{}),...(b.active!==undefined?{active:Boolean(b.active)}:{})}).where(eq(products.id,b.id)).returning(); return Response.json({product}); }
  catch(error){return Response.json({error:error instanceof Error?error.message:"Update failed"},{status:500})}
}
