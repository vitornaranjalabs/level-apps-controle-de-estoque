import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { purchaseBatches, stockMovements, withdrawalLines } from "@/db/schema";
import { eq, and, gt, asc } from "drizzle-orm";

export async function POST(request: Request) {
    const { env } = await getCloudflareContext();
    const db = getDb(env.DB);
    const body = await request.json();
    const { vending_machine_id, product_id, quantity, reason } = body as any;
    let needed = parseInt(quantity);

    if (isNaN(needed) || needed <= 0) {
        return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
    }

    // 1. Get batches with remaining quantity, ordered by date (FIFO)
    const batches = await db.select()
        .from(purchaseBatches)
        .where(and(
            eq(purchaseBatches.productId, product_id),
            gt(purchaseBatches.quantityRemaining, 0)
        ))
        .orderBy(asc(purchaseBatches.purchaseDate))
        .all();

    // Check total stock
    const totalStock = batches.reduce((sum, b) => sum + b.quantityRemaining, 0);
    if (totalStock < needed) {
        return NextResponse.json({ error: "Insufficient stock", available: totalStock }, { status: 400 });
    }

    const lines = [];
    const batchUpdates = [];
    let totalCost = 0;

    // 2. FIFO Logic
    for (const batch of batches) {
        if (needed === 0) break;

        const take = Math.min(batch.quantityRemaining, needed);
        const cost = take * batch.unitCost;

        lines.push({
            loteId: batch.id,
            productId: product_id,
            quantity: take,
            unitCost: batch.unitCost,
            totalCost: cost
        });

        batchUpdates.push({
            id: batch.id,
            newRemaining: batch.quantityRemaining - take
        });

        totalCost += cost;
        needed -= take;
    }

    // 3. Execute updates
    if ((body as any).preview) {
        // Map keys to match frontend expectation (snake_case from previous implementation)
        const previewLines = lines.map(l => ({
            lote_id: l.loteId,
            product_id: l.productId,
            quantity: l.quantity,
            unit_cost: l.unitCost,
            total_cost: l.totalCost
        }));
        return NextResponse.json({ success: true, totalCost, lines: previewLines, preview: true });
    }

    // Create Stock Movement (Withdrawal)
    const movementResult = await db.insert(stockMovements).values({
        type: 'withdrawal',
        productId: product_id,
        quantity: parseInt(quantity),
        totalCost,
        vendingMachineId: vending_machine_id,
        reason
    }).returning();

    const movementId = movementResult[0].id;

    const statements = [];

    // Prepare batch statements
    for (const update of batchUpdates) {
        statements.push(
            db.update(purchaseBatches)
                .set({ quantityRemaining: update.newRemaining })
                .where(eq(purchaseBatches.id, update.id))
        );
    }

    for (const line of lines) {
        statements.push(
            db.insert(withdrawalLines).values({
                withdrawalId: movementId,
                loteId: line.loteId,
                productId: line.productId,
                quantity: line.quantity,
                unitCost: line.unitCost,
                totalCost: line.totalCost
            })
        );
    }

    await db.batch(statements as any);

    return NextResponse.json({ success: true, movementId, totalCost, lines });
}
