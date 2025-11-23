export interface Product {
    id: number | string;
    name: string;
    sku?: string;
    unit: string;
    correlacao_vm_pay?: string;
    category?: string;
}

export interface StockItem {
    id: number | string;
    name: string;
    total_stock: number;
    total_value: number;
    unit: string;
}

export interface VendingMachine {
    id: number | string;
    name: string;
}

export interface PurchaseForm {
    product_id: string;
    quantity: string;
    unit_cost: string;
    supplier: string;
    expiry_date: string;
}

export interface WithdrawalForm {
    vending_machine_id: string;
    product_id: string;
    quantity: string;
    reason: string;
}

export interface ProductForm {
    name: string;
    sku: string;
    unit: string;
    correlacao_vm_pay: string;
    category: string;
}

export interface WithdrawalPreviewLine {
    lote_id: number;
    quantity: number;
    unit_cost: number;
    total_cost: number;
}

export interface WithdrawalPreview {
    lines: WithdrawalPreviewLine[];
    totalCost: number;
}
