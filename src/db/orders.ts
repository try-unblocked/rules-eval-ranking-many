// Violates: No migration file for schema changes
// Violates: No indexes on queried columns
// Violates: Hard deletes instead of soft deletes
// Violates: No transactions for multi-table operations
// Violates: Individual connections instead of pool

import { createConnection } from '../utils/dbDirect';

// Violation: Schema defined inline, no migration file
// Violation: No indexes defined for order_date or customer_id columns
const CREATE_TABLE = `
  CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER,
    product_id INTEGER,
    quantity INTEGER,
    total DECIMAL(10,2),
    order_date TIMESTAMP DEFAULT NOW()
  )
`;

export async function getOrdersByCustomer(customerId: string) {
  // Violation: Creating individual connection instead of using pool
  const conn = await createConnection();

  // Violation: Querying on customer_id without index
  const result = await conn.query(
    `SELECT * FROM orders WHERE customer_id = ${customerId} ORDER BY order_date DESC`
  );
  conn.close();
  return result.rows;
}

export async function deleteOrder(orderId: string) {
  const conn = await createConnection();

  // Violation: Hard DELETE instead of soft delete
  await conn.query(`DELETE FROM orders WHERE id = ${orderId}`);
  conn.close();
}

export async function createOrderWithInventoryUpdate(
  customerId: string,
  productId: string,
  quantity: number,
  total: number
) {
  // Violation: No transaction — two operations that should be atomic
  const conn = await createConnection();

  // Insert order
  await conn.query(
    `INSERT INTO orders (customer_id, product_id, quantity, total) VALUES (${customerId}, ${productId}, ${quantity}, ${total})`
  );

  // Update inventory (separate operation, no transaction wrapping)
  await conn.query(
    `UPDATE inventory SET stock = stock - ${quantity} WHERE product_id = ${productId}`
  );

  conn.close();
}

export async function getRecentOrders(days: number) {
  const conn = await createConnection();
  // Violation: Querying on order_date without index
  const result = await conn.query(
    `SELECT * FROM orders WHERE order_date > NOW() - INTERVAL '${days} days'`
  );
  conn.close();
  return result.rows;
}
