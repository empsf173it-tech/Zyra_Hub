/**
 * ZyraHub Multi-Category E-Commerce — Frontend Application Configuration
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

    // Display currency configuration
    CURRENCY: {
      code: 'USD',
      symbol: '$',
      locale: 'en-US'
    },

    // Storefront business rules
    FREE_SHIPPING_THRESHOLD: 150,
    FLAT_SHIPPING_FEE: 12,
    TAX_RATE: 0.08, // 8% estimated tax

    // Store contact info (shown in topbar, footer & contact page)
    STORE_CONTACT: {
      phone: '+0123 456 7890',
      email: 'support@zyrahub.demo',
      address: '240 Commerce Plaza, Market Square, NY 10001',
      hours: 'Mon – Sat: 9:00 AM – 8:00 PM'
    },

    // LocalStorage keys used in DEMO mode
    STORAGE_KEYS: {
      PRODUCTS: 'zyrahub_demo_products_v3',
      CATEGORIES: 'zyrahub_demo_categories_v3',
      CART: 'zyrahub_demo_cart_v3',
      WISHLIST: 'zyrahub_demo_wishlist_v3',
      ORDERS: 'zyrahub_demo_orders_v3',
      COUPONS: 'zyrahub_demo_coupons_v3',
      MESSAGES: 'zyrahub_demo_messages_v3',
      USERS: 'zyrahub_demo_users_v3',
      CURRENT_USER: 'zyrahub_demo_current_user_v3',
      LOGIN_LOGS: 'zyrahub_demo_login_logs_v3',
      SEARCH_LOGS: 'zyrahub_demo_search_logs_v3',
      CART_LOGS: 'zyrahub_demo_cart_logs_v3',
      WISHLIST_LOGS: 'zyrahub_demo_wishlist_logs_v3'
    }
  };
})(window);
