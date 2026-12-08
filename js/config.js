/**
 * ZyraHub Multi-Category E-Commerce — Frontend Application Configuration
 * Currency: Indian National Rupee (INR / ₹)
 *
 * SWITCHING FROM DEMO MODE TO LIVE BACKEND + DATABASE:
 * 1. Configure your database credentials in `backend/.env`
 * 2. Start the backend server (`cd backend && npm install && npm start`)
 * 3. Change `DATA_MODE` below from `'DEMO'` to `'API'`
 * 4. Verify `API_BASE_URL` matches your backend host/port.
 */
(function (global) {
  'use strict';

  global.ZYRAHUB_CONFIG = {
    APP_NAME: 'ZyraHub',
    TAGLINE: 'Multi-Category Shopping Marketplace',
    LOGO_URL: 'assets/images/zyrahub-logo.svg',

    // 'DEMO' = local mock products + localStorage persistence (works without backend/DB)
    // 'API'  = live REST API connected to your SQL Database
    DATA_MODE: 'DEMO',

    API_BASE_URL: 'http://localhost:5000/api',

    // Display currency configuration (Indian National Rupee)
    CURRENCY: {
      code: 'INR',
      symbol: '₹',
      locale: 'en-IN'
    },

    // Storefront business rules (in INR)
    FREE_SHIPPING_THRESHOLD: 999,
    FLAT_SHIPPING_FEE: 79,
    TAX_RATE: 0.18, // 18% GST

    // Store contact info (shown in topbar, footer & contact page)
    STORE_CONTACT: {
      phone: '+91 80 4567 8900',
      email: 'support@zyrahub.in',
      address: '240 Tech Commerce Park, MG Road, Bengaluru, Karnataka 560001',
      hours: 'Mon – Sat: 9:00 AM – 8:00 PM IST'
    },

    // LocalStorage keys used in DEMO mode
    STORAGE_KEYS: {
      PRODUCTS: 'zyrahub_demo_products_v6',
      CATEGORIES: 'zyrahub_demo_categories_v6',
      CART: 'zyrahub_demo_cart_v6',
      WISHLIST: 'zyrahub_demo_wishlist_v6',
      ORDERS: 'zyrahub_demo_orders_v6',
      COUPONS: 'zyrahub_demo_coupons_v6',
      MESSAGES: 'zyrahub_demo_messages_v6',
      USERS: 'zyrahub_demo_users_v6',
      CURRENT_USER: 'zyrahub_demo_current_user_v6',
      LOGIN_LOGS: 'zyrahub_demo_login_logs_v6',
      SEARCH_LOGS: 'zyrahub_demo_search_logs_v6',
      CART_LOGS: 'zyrahub_demo_cart_logs_v6',
      WISHLIST_LOGS: 'zyrahub_demo_wishlist_logs_v6',
      PAYMENT_SETTINGS: 'zyrahub_demo_payment_settings_v6'
    }
  };
})(window);
