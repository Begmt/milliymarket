import { desc, eq, inArray } from "drizzle-orm";
import { getDb } from "../../../db";
import { orderItems, orders, products } from "../../../db/schema";
import { currentProfile } from "../../../lib/current-user";

type OrderPayload = { items?: { productId?: number; quantity?: number }[]; locale?: "ru" | "uz"; customerName?: string; customerPhone?: string; promoCode?: string };

export async function GET() {
  try {
    const user = await currentProfile();
    if (!user) return Response.json({ error: "Authentication required" }, { status: 401 });
    const rows = await getDb().select().from(orders).where(eq(orders.userId,user.id)).orderBy(desc(orders.createdAt)).limit(20);
    return Response.json({ orders: rows });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Orders unavailable" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json() as OrderPayload;
    const user = await currentProfile();
    const normalized = (payload.items ?? []).filter(i => Number.isInteger(i.productId) && Number.isInteger(i.quantity) && (i.quantity ?? 0) > 0 && (i.quantity ?? 0) <= 99) as { productId:number; quantity:number }[];
    if (!normalized.length) return Response.json({ error: "items are required" }, { status: 400 });
    const db = getDb();
    const ids = [...new Set(normalized.map(i => i.productId))];
    const available = await db.select().from(products).where(inArray(products.id, ids));
    if (available.length !== ids.length) return Response.json({ error: "One or more products are unavailable" }, { status: 409 });
    const quantities = new Map<number,number>();
    normalized.forEach(i => quantities.set(i.productId, (quantities.get(i.productId) ?? 0) + i.quantity));
    for (const product of available) if ((quantities.get(product.id) ?? 0) > product.stock) return Response.json({ error: `Insufficient stock for product ${product.id}` }, { status: 409 });
    const subtotal = available.reduce((sum,p) => sum + p.price * (quantities.get(p.id) ?? 0), 0);
    const promoCode = payload.promoCode?.trim().toUpperCase();
    const discount = promoCode === "MILLIY10" ? subtotal * 0.1 : promoCode === "WELCOME" ? Math.min(5, subtotal) : 0;
    const total = subtotal - discount;
    const orderNumber = `MM-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0,4).toUpperCase()}`;
    const [order] = await db.insert(orders).values({ orderNumber, locale: payload.locale === "uz" ? "uz" : "ru", customerName: payload.customerName?.trim().slice(0,80) || user?.fullName || "Guest", customerPhone: payload.customerPhone?.trim().slice(0,30) || user?.phone || "", userId:user?.id, total: Math.round(total * 100) / 100 }).returning();
    await db.insert(orderItems).values(available.map(p => ({ orderId:order.id, productId:p.id, quantity:quantities.get(p.id) ?? 0, unitPrice:p.price })));
    for (const product of available) await db.update(products).set({ stock: product.stock - (quantities.get(product.id) ?? 0) }).where(eq(products.id, product.id));
    return Response.json({ order }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Order creation failed" }, { status: 500 });
  }
}
