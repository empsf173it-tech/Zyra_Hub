/**
 * ============================================================================
 * ZyraHub — Payment Gateway & Admin Bank Details Configuration
 * ============================================================================
 *
 * WHERE TO CHANGE YOUR BANK ACCOUNT / UPI / PAYMENT GATEWAY CREDENTIALS:
 *   1. Edit the values directly in THIS file (`js/payment-config.js`), OR
 *   2. Sign in to the Seller/Admin Portal (`admin.html`) and open the
 *      "Payment & Bank Settings" tab to update them live from the UI!
 *
 * Note: For live Razorpay / Stripe card charges with a backend server, also
 * place your SECRET key inside `backend/.env` (never put secret keys in JS).
 */
(function (global) {
  'use strict';

  global.ZYRAHUB_PAYMENT_DEFAULTS = {
    // Enable or disable individual payment methods on checkout.html
    enabled_methods: {
      cod: true,
      card: true,
      upi: true,
      bank_transfer: true
    },

    // 1. Direct Bank Transfer Details (Displayed to buyers on checkout.html)
    bank_details: {
      account_holder_name: 'ZyraHub Retail Enterprises Pvt Ltd',
      bank_name: 'HDFC Bank',
      account_number: '50200084917263',
      ifsc_code: 'HDFC0001248',
      branch_name: 'Tech Park Main Branch',
      account_type: 'Current Account',
      swift_code: 'HDFCINBBXXX'
    },

    // 2. UPI / Instant Wallet Details (Displayed with QR & Copy button)
    upi_details: {
      upi_id: 'zyrahub.payments@okhdfcbank',
      merchant_name: 'ZyraHub Marketplace',
      supported_apps: 'Google Pay, PhonePe, Paytm, BHIM UPI'
    },

    // 3. Credit / Debit Card Payment Gateway Settings
    // Supported providers: 'demo' (built-in interactive 3DS simulator), 'razorpay', 'stripe'
    card_gateway: {
      provider: 'demo',
      mode: 'TEST',
      public_key: 'rzp_test_replace_with_your_key',
      merchant_label: 'ZyraHub Secure Checkout'
    },

    // 4. Cash on Delivery Settings (in INR)
    cod_settings: {
      extra_fee: 0,
      max_order_amount: 50000,
      instructions: 'Pay by cash or UPI to the delivery partner upon receiving your package anywhere in India.'
    }
  };
})(window);
