import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const products = sqliteTable("products", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    sku: text("sku"),
    unit: text("unit").notNull().default("un"),
    correlacao_vm_pay: text("correlacao_vm_pay"),
    category: text("category"),
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const vendingMachines = sqliteTable("vending_machines", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    location: text("location"),
    externalId: text("external_id"),
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const purchaseBatches = sqliteTable("purchase_batches", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    productId: integer("product_id").notNull().references(() => products.id),
    quantityTotal: integer("quantity_total").notNull(),
    quantityRemaining: integer("quantity_remaining").notNull(),
    unitCost: real("unit_cost").notNull(),
    purchaseDate: integer("purchase_date", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
    expiryDate: integer("expiry_date", { mode: "timestamp" }),
    supplier: text("supplier"),
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const stockMovements = sqliteTable("stock_movements", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    type: text("type").notNull(), // 'purchase', 'withdrawal', 'adjustment'
    referenceId: integer("reference_id"),
    productId: integer("product_id").notNull().references(() => products.id),
    loteId: integer("lote_id").references(() => purchaseBatches.id),
    quantity: integer("quantity").notNull(),
    unitCost: real("unit_cost"),
    totalCost: real("total_cost"),
    vendingMachineId: integer("vending_machine_id").references(() => vendingMachines.id),
    userId: text("user_id"),
    reason: text("reason"),
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const withdrawalLines = sqliteTable("withdrawal_lines", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    withdrawalId: integer("withdrawal_id").notNull().references(() => stockMovements.id),
    loteId: integer("lote_id").notNull().references(() => purchaseBatches.id),
    productId: integer("product_id").notNull().references(() => products.id),
    quantity: integer("quantity").notNull(),
    unitCost: real("unit_cost").notNull(),
    totalCost: real("total_cost").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});
