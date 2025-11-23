import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { products, purchaseBatches } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export async function GET(request: Request) {
  const { env } = await getCloudflareContext();
  const db = getDb(env.DB);
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("product_id");

  let query = db.select({
    id: products.id,
    name: products.name,
    sku: products.sku,
    unit: products.unit,
    total_stock: sql<number>`COALESCE(SUM(${purchaseBatches.quantityRemaining}), 0)`,
    total_value: sql<number>`COALESCE(SUM(${purchaseBatches.quantityRemaining} * ${purchaseBatches.unitCost}), 0)`
  })
    .from(products)
    .leftJoin(purchaseBatches, eq(products.id, purchaseBatches.productId))
    .groupBy(products.id)
    .orderBy(products.name);

  if (productId) {
    // @ts-ignore - Drizzle type complexity with dynamic where
    query = query.where(eq(products.id, parseInt(productId)));
  }

  const results = await query.all();

  return NextResponse.json(results);
}
