const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');

// GET /api/payments/settings — returns admin bank, UPI, COD & gateway config
router.get('/settings', async (req, res, next) => {
  try {
    const [rows] = await getPool().query('SELECT settings_json FROM payment_settings WHERE id = 1 LIMIT 1');
    if (!rows.length) {
      return res.json({
        bank_details: {
          account_holder_name: process.env.ADMIN_BANK_HOLDER || 'ZyraHub Retail Enterprises Pvt Ltd',
          bank_name: process.env.ADMIN_BANK_NAME || 'HDFC Bank',
          account_number: process.env.ADMIN_BANK_ACCOUNT_NO || '50200084917263',
          ifsc_code: process.env.ADMIN_BANK_IFSC || 'HDFC0001248',
          branch_name: process.env.ADMIN_BANK_BRANCH || 'Tech Park Main Branch',
          account_type: 'Current Account'
        },
        upi_details: {
          upi_id: process.env.ADMIN_UPI_ID || 'zyrahub.payments@okhdfcbank',
          merchant_name: 'ZyraHub Marketplace',
          supported_apps: 'Google Pay, PhonePe, Paytm, BHIM UPI'
        },
        card_gateway: {
          provider: process.env.PAYMENT_GATEWAY_PROVIDER || 'demo',
          mode: process.env.PAYMENT_GATEWAY_MODE || 'TEST',
          public_key: process.env.PAYMENT_GATEWAY_KEY_ID || ''
        }
      });
    }
    const parsed = typeof rows[0].settings_json === 'string'
      ? JSON.parse(rows[0].settings_json)
      : rows[0].settings_json;
    res.json(parsed);
  } catch (err) {
    next(err);
  }
});

// PUT /api/payments/settings — save updated bank & payment gateway settings from Seller Portal
router.put('/settings', async (req, res, next) => {
  try {
    const jsonStr = JSON.stringify(req.body || {});
    await getPool().query(
      `INSERT INTO payment_settings (id, settings_json)
       VALUES (1, ?)
       ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json), updated_at = NOW()`,
      [jsonStr]
    );
    res.json({ saved: true, ...req.body });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
