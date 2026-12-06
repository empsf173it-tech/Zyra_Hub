/**
 * ZyraHub Multi-Category E-Commerce — Backend API Server Entry Point
 * Ready to connect to your SQL database once credentials are placed in `backend/.env`.
 */
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { getPool, testConnection } = require('./config/db');

const productsRouter = require('./routes/products.routes');
const categoriesRouter = require('./routes/categories.routes');
const ordersRouter = require('./routes/orders.routes');
const reportsRouter = require('./routes/reports.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve the ZyraHub storefront frontend directly
app.use(express.static(path.join(__dirname, '..', '..', 'frontend')));

// Health check & DB status endpoint
app.get('/api/health', async (req, res) => {
  try {
    await testConnection();
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(503).json({
      status: 'degraded',
      database: 'not_connected',
      hint: 'Check DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME in backend/.env',
      error: err.message
    });
  }
});

// Core REST API Routes
app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/reports', reportsRouter);

// Auth login/logout tracking endpoints
app.post('/api/auth/login', async (req, res, next) => {
  try {
    const { full_name, email, phone, role, device_info } = req.body;
    const pool = getPool();
    const [existing] = await pool.query('SELECT * FROM user_login_logs WHERE email = ? LIMIT 1', [email]);
    if (existing.length) {
      await pool.query(
        'UPDATE user_login_logs SET full_name = ?, phone = ?, role = ?, status = "Online", login_count = login_count + 1, device_info = ?, logged_in_at = NOW() WHERE id = ?',
        [full_name, phone || existing[0].phone, role || 'customer', device_info || null, existing[0].id]
      );
      return res.json({ user: { ...existing[0], full_name, status: 'Online' } });
    }
    const [ins] = await pool.query(
      'INSERT INTO user_login_logs (full_name, email, phone, role, status, device_info) VALUES (?, ?, ?, ?, "Online", ?)',
      [full_name, email, phone || null, role || 'customer', device_info || null]
    );
    res.status(201).json({ user: { id: ins.insertId, full_name, email, phone, role: role || 'customer', status: 'Online' } });
  } catch (err) {
    next(err);
  }
});

app.post('/api/auth/logout', async (req, res, next) => {
  try {
    await getPool().query(
      'UPDATE user_login_logs SET status = "Signed Out", logged_out_at = NOW() WHERE email = ?',
      [req.body.email]
    );
    res.json({ signedOut: true });
  } catch (err) {
    next(err);
  }
});

// Coupon validation endpoint
app.post('/api/coupons/validate', async (req, res, next) => {
  try {
    const { code, subtotal } = req.body;
    const [rows] = await getPool().query(
      'SELECT * FROM coupons WHERE UPPER(code) = UPPER(?) AND is_active = 1 LIMIT 1',
      [code]
    );
    if (!rows.length) return res.status(404).json({ error: 'Invalid or expired coupon code' });
    const coupon = rows[0];
    if (Number(subtotal) < Number(coupon.min_order_amount)) {
      return res.status(400).json({ error: `Minimum order of $${coupon.min_order_amount} required.` });
    }
    const discount = coupon.discount_type === 'percentage'
      ? (Number(subtotal) * Number(coupon.discount_value)) / 100
      : Number(coupon.discount_value);
    res.json({ coupon, discount: Math.min(discount, Number(subtotal)) });
  } catch (err) {
    next(err);
  }
});

// Contact message endpoints
app.post('/api/contact', async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const [result] = await getPool().query(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, subject, message]
    );
    res.status(201).json({ id: result.insertId, status: 'unread' });
  } catch (err) {
    next(err);
  }
});

app.patch('/api/contact/:id/status', async (req, res, next) => {
  try {
    await getPool().query('UPDATE contact_messages SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
    res.json({ id: Number(req.params.id), status: req.body.status });
  } catch (err) {
    next(err);
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[API Error]', err.message);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`ZyraHub E-Commerce Server running at http://localhost:${PORT}`);
});
