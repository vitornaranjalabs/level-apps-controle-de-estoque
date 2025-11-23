import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { vendingMachines } from "@/db/schema";

export async function GET() {
    const { env } = await getCloudflareContext();
    const db = getDb(env.DB);
    const results = await db.select().from(vendingMachines).all();
    return NextResponse.json(results);
}

export async function POST(request: Request) {
    const { env } = await getCloudflareContext();
    const db = getDb(env.DB);
    const body = await request.json();
    const { name, location, external_id } = body as any;

    const result = await db.insert(vendingMachines).values({
        name,
        location,
        externalId: external_id
    }).returning();

    return NextResponse.json(result[0], { status: 201 });
}
