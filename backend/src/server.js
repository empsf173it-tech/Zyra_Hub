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
const paymentsRouter = require('./routes/payments.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve the ZyraHub storefront directly from the repository root
app.use(express.static(path.join(__dirname, '..', '..')));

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
app.use('/api/payments', paymentsRouter);

// Auth register / login / logout endpoints (wired to `users` & `user_login_logs` tables)
const crypto = require('crypto');
function hashPassword(plain) {
  return crypto.createHash('sha256').update(String(plain || '')).digest('hex');
}

app.post('/api/auth/register', async (req, res, next) => {
  try {
    const { full_name, email, phone, password, role, seller_code, device_info } = req.body;
    const desiredRole = role === 'admin' ? 'admin' : 'customer';
    const expectedSellerCode = process.env.SELLER_ACCESS_CODE || 'ZYRA-SELLER';
    if (desiredRole === 'admin' && String(seller_code || '').toUpperCase() !== expectedSellerCode) {
      return res.status(403).json({ error: 'Invalid Seller Access Code' });
    }
    const pool = getPool();
    const [dup] = await pool.query('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);
    if (dup.length) return res.status(409).json({ error: 'Email already registered' });

    const pwHash = hashPassword(password);
    const [ins] = await pool.query(
      'INSERT INTO users (full_name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?)',
      [full_name, email, pwHash, phone || null, desiredRole]
    );
    await pool.query(
      'INSERT INTO user_login_logs (user_id, full_name, email, phone, role, status, device_info) VALUES (?, ?, ?, ?, ?, "Online", ?)',
      [ins.insertId, full_name, email, phone || null, desiredRole, device_info || null]
    );
    res.status(201).json({ user: { id: ins.insertId, full_name, email, phone, role: desiredRole } });
  } catch (err) {
    next(err);
  }
});

app.post('/api/auth/login', async (req, res, next) => {
  try {
    const { email, password, requireAdmin, device_info } = req.body;
    const pool = getPool();
    const [users] = await pool.query('SELECT * FROM users WHERE email = ? AND is_active = 1 LIMIT 1', [email]);
    if (!users.length || users[0].password_hash !== hashPassword(password)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const u = users[0];
    if (requireAdmin && u.role !== 'admin') {
      return res.status(403).json({ error: 'Seller / Admin account required to open Seller Portal' });
    }
    const [existing] = await pool.query('SELECT * FROM user_login_logs WHERE email = ? LIMIT 1', [email]);
    if (existing.length) {
      await pool.query(
        'UPDATE user_login_logs SET user_id = ?, full_name = ?, phone = ?, role = ?, status = "Online", login_count = login_count + 1, device_info = ?, logged_in_at = NOW() WHERE id = ?',
        [u.id, u.full_name, u.phone, u.role, device_info || null, existing[0].id]
      );
    } else {
      await pool.query(
        'INSERT INTO user_login_logs (user_id, full_name, email, phone, role, status, device_info) VALUES (?, ?, ?, ?, ?, "Online", ?)',
        [u.id, u.full_name, u.email, u.phone, u.role, device_info || null]
      );
    }
    res.json({ user: { id: u.id, full_name: u.full_name, email: u.email, phone: u.phone, role: u.role } });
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
      return res.status(400).json({ error: `Minimum order of ₹${coupon.min_order_amount} required.` });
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
