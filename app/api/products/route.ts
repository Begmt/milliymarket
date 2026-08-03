import { asc, eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { products } from "../../../db/schema";

const seed = [
  { category:"fresh", nameRu:"Набор органических продуктов", nameUz:"Organik mahsulotlar to‘plami", badgeRu:"Цена для участников", badgeUz:"A’zolar narxi", price:36.99, oldPrice:45.99, rating:4.9, reviews:842, stock:50, image:"https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80" },
  { category:"electronics", nameRu:"Беспроводные наушники Studio", nameUz:"Studio simsiz quloqchinlari", badgeRu:"Экономия $40", badgeUz:"$40 tejang", price:79.99, oldPrice:119.99, rating:4.8, reviews:1204, stock:26, image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80" },
  { category:"home", nameRu:"Льняное кресло Cloud", nameUz:"Cloud zig‘ir kreslosi", badgeRu:"Только онлайн", badgeUz:"Faqat onlayn", price:289.99, oldPrice:349.99, rating:4.7, reviews:316, stock:12, image:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80" },
  { category:"appliances", nameRu:"Кофеварка Barista Pro", nameUz:"Barista Pro qahva mashinasi", badgeRu:"Горячая цена", badgeUz:"Qaynoq narx", price:149.99, oldPrice:199.99, rating:4.9, reviews:679, stock:18, image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
];

export async function GET() {
  try {
    const db = getDb();
    let rows = await db.select().from(products).where(eq(products.active, true)).orderBy(asc(products.id));
    if (!rows.length) {
      await db.insert(products).values(seed);
      rows = await db.select().from(products).where(eq(products.active, true)).orderBy(asc(products.id));
    }
    return Response.json({ products: rows }, { headers: { "Cache-Control": "public, max-age=60" } });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Catalog unavailable" }, { status: 500 });
  }
}
