const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');

// GET /api/products — list products with optional category/search/sort filters
router.get('/', async (req, res, next) => {
  try {
    const pool = getPool();
    const { category_id, search, includeInactive } = req.query;
    const conditions = [];
    const params = [];

    if (includeInactive !== 'true') {
      conditions.push('p.is_active = 1');
    }
    if (category_id && category_id !== 'all') {
      conditions.push('p.category_id = ?');
      params.push(Number(category_id));
    }
    if (search) {
      conditions.push('(p.name LIKE ? OR p.sku LIKE ? OR p.brand LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       ${where}
       ORDER BY p.created_at DESC`,
      params
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id — single product with gallery images, specs, and reviews
router.get('/:id', async (req, res, next) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE p.id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });

    const [images] = await pool.query(
      'SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC',
      [req.params.id]
    );
    const [specifications] = await pool.query(
      'SELECT * FROM product_specifications WHERE product_id = ? ORDER BY sort_order ASC',
      [req.params.id]
    );
    const [reviews] = await pool.query(
      'SELECT * FROM product_reviews WHERE product_id = ? AND is_approved = 1 ORDER BY created_at DESC',
      [req.params.id]
    );

    res.json({
      ...rows[0],
      gallery_images: images.length ? images.map(i => i.image_url) : [rows[0].main_image_url],
      specifications,
      reviews
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/products — upload/create new product from Seller Admin
router.post('/', async (req, res, next) => {
  const pool = getPool();
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const b = req.body;
    const slug = `${String(b.name || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const sku = (b.sku || `ZYR-${Date.now().toString().slice(-6)}`).toUpperCase();

    const [result] = await conn.query(
      `INSERT INTO products
       (category_id, sku, name, slug, brand, short_description, full_description,
        regular_price, sale_price, cost_price, stock_quantity, main_image_url,
        badge, is_featured, is_bestseller, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Number(b.category_id), sku, b.name, slug, b.brand || null,
        b.short_description || null, b.full_description || null,
        Number(b.regular_price), b.sale_price ? Number(b.sale_price) : null,
        b.cost_price ? Number(b.cost_price) : null, Number(b.stock_quantity) || 0,
        b.main_image_url || null, b.badge || 'new',
        b.is_featured ? 1 : 0, b.is_bestseller ? 1 : 0, b.is_active !== false ? 1 : 0
      ]
    );

    const productId = result.insertId;
    if (Array.isArray(b.specifications) && b.specifications.length) {
      for (let i = 0; i < b.specifications.length; i++) {
        const spec = b.specifications[i];
        await conn.query(
          'INSERT INTO product_specifications (product_id, spec_name, spec_value, sort_order) VALUES (?, ?, ?, ?)',
          [productId, spec.spec_name, spec.spec_value, i]
        );
      }
    }

    await conn.commit();
    res.status(201).json({ id: productId, sku, slug, ...b });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});

// PUT /api/products/:id — update product details & price
router.put('/:id', async (req, res, next) => {
  try {
    const pool = getPool();
    const b = req.body;
    await pool.query(
      `UPDATE products
       SET category_id = ?, sku = ?, name = ?, brand = ?, short_description = ?, full_description = ?,
           regular_price = ?, sale_price = ?, cost_price = ?, stock_quantity = ?,
           main_image_url = ?, badge = ?, is_featured = ?, is_bestseller = ?, is_active = ?
       WHERE id = ?`,
      [
        Number(b.category_id), b.sku, b.name, b.brand || null,
        b.short_description || null, b.full_description || null,
        Number(b.regular_price), b.sale_price ? Number(b.sale_price) : null,
        b.cost_price ? Number(b.cost_price) : null, Number(b.stock_quantity) || 0,
        b.main_image_url || null, b.badge || 'none',
        b.is_featured ? 1 : 0, b.is_bestseller ? 1 : 0, b.is_active ? 1 : 0,
        req.params.id
      ]
    );
    res.json({ id: Number(req.params.id), updated: true });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id — delete product
router.delete('/:id', async (req, res, next) => {
  try {
    const pool = getPool();
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ id: Number(req.params.id), deleted: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
