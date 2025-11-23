DROP TABLE IF EXISTS withdrawal_lines;
DROP TABLE IF EXISTS stock_movements;
DROP TABLE IF EXISTS purchase_batches;
DROP TABLE IF EXISTS vending_machines;
DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    sku TEXT,
    unit TEXT NOT NULL DEFAULT 'un',
    correlacao_vm_pay TEXT,
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vending_machines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT,
    external_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE purchase_batches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    quantity_total INTEGER NOT NULL,
    quantity_remaining INTEGER NOT NULL,
    unit_cost REAL NOT NULL,
    purchase_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    expiry_date DATETIME,
    supplier TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE stock_movements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL CHECK(type IN ('purchase', 'withdrawal', 'adjustment')),
    reference_id INTEGER, -- ID of the purchase_batch or withdrawal group
    product_id INTEGER NOT NULL,
    lote_id INTEGER, -- Nullable, mainly for adjustments or specific batch tracking if needed
    quantity INTEGER NOT NULL,
    unit_cost REAL, -- Nullable for adjustments if not applicable
    total_cost REAL,
    vending_machine_id INTEGER,
    user_id TEXT, -- Placeholder for user system
    reason TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (vending_machine_id) REFERENCES vending_machines(id),
    FOREIGN KEY (lote_id) REFERENCES purchase_batches(id)
);

CREATE TABLE withdrawal_lines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    withdrawal_id INTEGER NOT NULL, -- Links to the stock_movement of type 'withdrawal' (or a separate withdrawal table if we had one, but here we can link to stock_movement id)
    lote_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_cost REAL NOT NULL,
    total_cost REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (withdrawal_id) REFERENCES stock_movements(id),
    FOREIGN KEY (lote_id) REFERENCES purchase_batches(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);
