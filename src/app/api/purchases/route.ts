import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { purchaseBatches, stockMovements } from "@/db/schema";

export async function POST(request: Request) {
    const { env } = await getCloudflareContext();
    const db = getDb(env.DB);
    const body = await request.json();
    const { product_id, quantity, unit_cost, supplier, expiry_date } = body as any;

    const result = await db.batch([
        db.insert(purchaseBatches).values({
            productId: product_id,
            quantityTotal: quantity,
            quantityRemaining: quantity,
            unitCost: unit_cost,
            supplier,
            expiryDate: expiry_date ? new Date(expiry_date) : null
        }).returning(),
    ]);

    const batchId = result[0][0].id;

    await db.insert(stockMovements).values({
        type: 'purchase',
        referenceId: batchId,
        productId: product_id,
        quantity,
        totalCost: quantity * unit_cost,
        reason: 'Initial Purchase'
    });

    return NextResponse.json({ success: true, batchId }, { status: 201 });
}
