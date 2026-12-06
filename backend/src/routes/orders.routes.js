const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');

// GET /api/orders — list orders for Seller Admin
router.get('/', async (req, res, next) => {
  try {
    const [orders] = await getPool().query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

// POST /api/orders — transactional order placement
router.post('/', async (req, res, next) => {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();
    const b = req.body;
    const orderNumber = `ZYR-${new Date().getFullYear()}-${Date.now().toString().slice(-5)}`;

    const [orderRes] = await conn.query(
      `INSERT INTO orders
       (order_number, customer_name, customer_email, customer_phone,
        shipping_address, shipping_city, shipping_state, shipping_postal_code, shipping_country,
        subtotal, discount_amount, shipping_fee, tax_amount, total_amount,
        payment_method, order_notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber, b.customer_name, b.customer_email, b.customer_phone,
        b.shipping_address, b.shipping_city, b.shipping_state, b.shipping_postal_code,
        b.shipping_country || 'India',
        Number(b.subtotal), Number(b.discount_amount) || 0, Number(b.shipping_fee) || 0,
        Number(b.tax_amount) || 0, Number(b.total_amount),
        b.payment_method || 'cod', b.order_notes || null
      ]
    );

    const orderId = orderRes.insertId;
    for (const item of (b.items || [])) {
      await conn.query(
        `INSERT INTO order_items (order_id, product_id, product_name, product_sku, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [orderId, item.product_id, item.product_name, item.product_sku || 'N/A', item.unit_price, item.quantity, item.line_total]
      );
      await conn.query(
        'UPDATE products SET stock_quantity = GREATEST(0, stock_quantity - ?) WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    await conn.commit();
    res.status(201).json({ id: orderId, order_number: orderNumber, order_status: 'pending' });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});

// PATCH /api/orders/:id/status — update order fulfillment status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { order_status } = req.body;
    await getPool().query('UPDATE orders SET order_status = ? WHERE id = ?', [order_status, req.params.id]);
    res.json({ id: Number(req.params.id), order_status });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
