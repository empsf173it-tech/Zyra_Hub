# ZyraHub — Multi-Category Online Shopping & Seller Marketplace

A complete **multi-category e-commerce website** (Fashion, Home & Kitchen, Beauty & Personal Care, Sports & Outdoors, Watches & Accessories, Books & Stationery, Toys & Gaming, and Electronics & Tech), built with a **database-ready architecture** so you can preview the full interactive demo right now and seamlessly plug in your SQL database credentials later.

---

## Project Structure

```text
E-commerce/
├── index.html                  # Home page (loaded strictly at root URL / GitHub Pages)
├── shop.html                   # Full multi-department catalog + sidebar filters + Price List Table view
├── product.html                # Single product detail page (details/specs, gallery, reviews, related items)
├── cart.html                   # Shopping cart with coupon support (try: ZYRA10 or SAVE50)
├── checkout.html               # Billing, shipping & payment checkout flow
├── wishlist.html               # Saved wishlist items
├── contact.html                # Customer support & contact form
├── auth.html                   # Dedicated Sign In & Create Account page (Customer & Seller roles)
├── admin.html                  # Role-protected Seller Portal: Upload products, Reports & Excel Export
├── css/
│   ├── framework.css           # Self-contained responsive grid & UI component framework
│   └── style.css               # ZyraHub Indigo-Violet (#4F46E5 -> #7C3AED) + Coral-Rose (#F43F5E) theme
├── js/
│   ├── config.js               # Brand settings + DATA_MODE ('DEMO' vs 'API')
│   ├── mock-data.js            # 8 departments, 14 products, starter users & activity logs
│   ├── api-service.js          # Unified Data, Auth & Analytics Layer (LocalStorage in DEMO, REST in API)
│   ├── excel-export.js         # Native Excel (.xlsx / .xls) single & multi-sheet workbook exporter
│   ├── ui-components.js        # Local dropdowns, modals, drawers, carousel, tabs & vector SVG icons
│   └── ui-common.js            # Shared Header, All Departments menu, Cart Drawer, Quick View, Footer
├── assets/images/              # ZyraHub SVG logo/favicon + studio graphics for all departments
├── .nojekyll                   # Ensures GitHub Pages serves index.html directly without Jekyll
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

1. Open `index.html` directly in Chrome, Edge, or Firefox (or open `https://empsf173it-tech.github.io/Zyra_Hub/`).
2. Browse all 8 departments, filter the **Shop / Price List**, test promo code **`ZYRA10`** in the Cart, and place a demo order.
3. Click **Seller Portal** (`admin.html`) and sign in with demo seller credentials (`admin@zyrahub.demo` / `Admin@123`) to upload products, inspect live reports, and download Excel sheets.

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
3. In `js/config.js`, switch `DATA_MODE: 'DEMO'` to `DATA_MODE: 'API'`.
