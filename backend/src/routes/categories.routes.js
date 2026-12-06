const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      'SELECT * FROM categories WHERE is_active = 1 ORDER BY display_order ASC, id ASC'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, description, icon_class } = req.body;
    const slug = String(name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
    const [result] = await getPool().query(
      'INSERT INTO categories (name, slug, description, icon_class) VALUES (?, ?, ?, ?)',
      [name, slug, description || null, icon_class || 'fa-solid fa-tag']
    );
    res.status(201).json({ id: result.insertId, name, slug, description });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
