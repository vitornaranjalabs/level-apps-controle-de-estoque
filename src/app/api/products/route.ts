import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { products } from "@/db/schema";

export async function GET() {
    const { env } = await getCloudflareContext();
    const db = getDb(env.DB);
    const results = await db.select().from(products).all();
    return NextResponse.json(results);
}

export async function POST(request: Request) {
    const { env } = await getCloudflareContext();
    const db = getDb(env.DB);
    const body = await request.json();
    const { name, sku, unit, correlacao_vm_pay, category } = body as any;

    const result = await db.insert(products).values({
        name,
        sku,
        unit: unit || 'un',
        correlacao_vm_pay,
        category
    }).returning();

    return NextResponse.json(result[0], { status: 201 });
}
