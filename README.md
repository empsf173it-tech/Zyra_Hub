# ZyraHub — Multi-Category Online Shopping & Seller Marketplace

A complete **multi-category e-commerce website** (Fashion, Home & Kitchen, Beauty & Personal Care, Sports & Outdoors, Watches & Accessories, Books & Stationery, Toys & Gaming, and Electronics & Tech), built with a **database-ready architecture** so you can preview the full interactive demo right now and seamlessly plug in your SQL database credentials later.

---

## Project Structure

```text
E-commerce/
├── frontend/                   # Interactive ZyraHub Bootstrap 5 Demo UI (Zero-build required)
│   ├── index.html              # Home page (Multi-category hero, 8-dept tiles, promos, trending & bestsellers)
│   ├── shop.html               # Full multi-department catalog + sidebar filters + Price List Table view
│   ├── product.html            # Single product detail page (details/specs, gallery, reviews, related items)
│   ├── cart.html               # Shopping cart with coupon support (try: ZYRA10 or SAVE50)
│   ├── checkout.html           # Billing, shipping & payment checkout flow
│   ├── wishlist.html           # Saved wishlist items
│   ├── contact.html            # Customer support & contact form
│   ├── admin.html              # Seller Portal: Upload products, Searched/Cart/Ordered/Users Reports & Excel (.xlsx) Export
│   ├── css/style.css           # Vibrant Orange (#f28b00) + Crimson Red (#df2029) storefront theme
│   ├── js/
│   │   ├── config.js           # Brand settings + DATA_MODE ('DEMO' vs 'API')
│   │   ├── mock-data.js        # 8 departments & 14 diverse demo products (matching SQL column names)
│   │   ├── api-service.js      # Unified Data, Auth & Analytics Layer (LocalStorage in DEMO, REST fetch in API mode)
│   │   ├── excel-export.js     # Native Excel (.xlsx) single-report & multi-sheet workbook exporter
│   │   └── ui-common.js        # Shared Header, Sign In Modal, Search Tracking, Cart Drawer, Quick View, Footer
│   └── assets/images/          # Self-contained studio graphics for all product categories
├── database/
│   ├── DATABASE_SCHEMA.md      # Complete 14-table & column reference for manual DB creation
│   └── schema.sql              # Ready-to-run MySQL 8+ / MariaDB DDL script (`zyrahub_ecommerce`)
└── backend/                    # Ready-to-wire Node.js + Express REST API scaffold
    ├── package.json
    ├── .env.example            # Template where your DB credentials will go later
    └── src/
        ├── server.js
        ├── config/db.js
        └── routes/
            ├── products.routes.js
            ├── categories.routes.js
            └── orders.routes.js
```

---

## 1. Preview the Frontend Demo Right Now (No Setup Needed)

1. Open `frontend/index.html` directly in Chrome, Edge, or Firefox (double-click it in File Explorer).
2. Browse all 8 departments, filter the **Shop / Price List**, test promo code **`ZYRA10`** in the Cart, and place a demo order.
3. Click **Upload Products** (`frontend/admin.html`) in the navigation bar to create new departments or upload your own products (with local image upload, regular & sale prices, stock, and custom product attributes) — they appear immediately on the storefront!

---

## 2. Database Setup (Manual Step)

Review `database/DATABASE_SCHEMA.md` (or run `database/schema.sql`) to create all **14 tables** in your `zyrahub_ecommerce` database.

---

## 3. Connecting Your Database Credentials Later

Once your database is ready and you provide the credentials:
1. Copy `backend/.env.example` to `backend/.env` and enter `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
2. Start the backend server:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. In `frontend/js/config.js`, switch `DATA_MODE: 'DEMO'` to `DATA_MODE: 'API'`.
