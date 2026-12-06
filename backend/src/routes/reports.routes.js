const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');

// 1. GET /api/reports/searches — list of products searched
router.get('/searches', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      'SELECT * FROM search_logs ORDER BY searched_at DESC LIMIT 500'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// POST /api/reports/searches — record a storefront search
router.post('/searches', async (req, res, next) => {
  try {
    const b = req.body;
    const [result] = await getPool().query(
      `INSERT INTO search_logs
       (user_id, session_id, user_name, user_email, search_query, category_id, department_filter, results_count, matched_products)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        b.user_id || null, b.session_id || null, b.user_name || 'Guest Shopper',
        b.user_email || null, b.search_query, b.category_id || null,
        b.department_filter || 'All Departments', Number(b.results_count) || 0,
        b.matched_products || null
      ]
    );
    res.status(201).json({ id: result.insertId, ...b });
  } catch (err) {
    next(err);
  }
});

// 2. GET /api/reports/cart-items — products added to cart by users
router.get('/cart-items', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      `SELECT ci.id, COALESCE(u.full_name, 'Guest Shopper') AS user_name,
              COALESCE(u.email, ci.session_id, 'guest@session') AS user_email,
              p.id AS product_id, p.sku AS product_sku, p.name AS product_name,
              c.name AS category_name,
              COALESCE(p.sale_price, p.regular_price) AS unit_price,
              ci.quantity,
              (COALESCE(p.sale_price, p.regular_price) * ci.quantity) AS line_total,
              'Active in Cart' AS cart_status,
              ci.created_at AS added_at
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       LEFT JOIN categories c ON c.id = p.category_id
       LEFT JOIN users u ON u.id = ci.user_id
       ORDER BY ci.updated_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// 3. GET /api/reports/ordered-products — itemized products ordered by users
router.get('/ordered-products', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      `SELECT o.id AS order_id, o.order_number, o.customer_name, o.customer_email,
              o.customer_phone, o.shipping_city, o.payment_method, o.payment_status,
              o.order_status, o.created_at AS ordered_at,
              oi.product_id, oi.product_sku, oi.product_name,
              COALESCE(c.name, 'Marketplace') AS category_name,
              oi.unit_price, oi.quantity, oi.line_total
       FROM order_items oi
       JOIN orders o ON o.id = oi.order_id
       LEFT JOIN products p ON p.id = oi.product_id
       LEFT JOIN categories c ON c.id = p.category_id
       ORDER BY o.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// 4. GET /api/reports/users — logged-in & registered user sessions
router.get('/users', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      'SELECT * FROM user_login_logs ORDER BY logged_in_at DESC LIMIT 500'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// 5. GET /api/reports/wishlist-items — products wishlisted by users
router.get('/wishlist-items', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      `SELECT wi.id, u.full_name AS user_name, u.email AS user_email,
              p.id AS product_id, p.sku AS product_sku, p.name AS product_name,
              c.name AS category_name,
              COALESCE(p.sale_price, p.regular_price) AS unit_price,
              wi.created_at AS saved_at
       FROM wishlist_items wi
       JOIN users u ON u.id = wi.user_id
       JOIN products p ON p.id = wi.product_id
       LEFT JOIN categories c ON c.id = p.category_id
       ORDER BY wi.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// 6. GET /api/reports/messages — contact inquiries
router.get('/messages', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      'SELECT * FROM contact_messages ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
