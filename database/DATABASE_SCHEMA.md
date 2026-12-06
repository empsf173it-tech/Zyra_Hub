# ZyraHub Multi-Category E-Commerce — Database Schema Specification

This document defines the complete relational database structure for the **ZyraHub Multi-Category E-Commerce** marketplace (supporting Fashion, Home & Kitchen, Beauty, Sports, Books, Watches, Toys, Electronics, and any custom departments you add). You can create these tables manually in **MySQL 8+ / MariaDB** (or **PostgreSQL** with minor type adjustments noted below), then provide the connection credentials in `backend/.env`.

**Total Tables:** `14` (10 Core E-Commerce Tables + 4 Analytics, Login & Support Tables)

---

## Entity Relationship Overview

```text
users (1) ──────────< orders (N) ──────────< order_items (N) >──── products (1)
users (1) ──────────< cart_items (N) ────────────────────────────> products (1)
users (1) ──────────< wishlist_items (N) ────────────────────────> products (1)
users (1) ──────────< product_reviews (N) ───────────────────────> products (1)
categories (1) ─────< products (N) ────────< product_images (N)
                                   └───────< product_specifications (N)
coupons (1) ────────< orders (N)
contact_messages (standalone support inbox)
```

---

## Table-by-Table Column Reference

### 1. `users`
Stores both store administrators/sellers (who upload products) and registered customers.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique user ID |
| 2 | `full_name` | `VARCHAR(120)` | `NOT NULL` | Full display name |
| 3 | `email` | `VARCHAR(160)` | `NOT NULL, UNIQUE` | Login email address |
| 4 | `password_hash` | `VARCHAR(255)` | `NOT NULL` | Bcrypt/Argon2 hashed password |
| 5 | `phone` | `VARCHAR(30)` | `NULL` | Contact phone number |
| 6 | `role` | `ENUM('customer','admin')` | `NOT NULL, DEFAULT 'customer'` | User access role |
| 7 | `avatar_url` | `VARCHAR(500)` | `NULL` | Optional profile avatar URL |
| 8 | `is_active` | `TINYINT(1)` | `NOT NULL, DEFAULT 1` | Account active flag |
| 9 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Registration timestamp |
| 10 | `updated_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | Last update timestamp |

---

### 2. `categories`
Product departments shown in the "All Categories" mega-dropdown, search selector, and shop filters.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `INT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique category ID |
| 2 | `name` | `VARCHAR(100)` | `NOT NULL` | Department display name (e.g., `Fashion & Apparel`, `Home & Kitchen`) |
| 3 | `slug` | `VARCHAR(120)` | `NOT NULL, UNIQUE` | URL-friendly slug (e.g., `fashion-apparel`) |
| 4 | `description` | `TEXT` | `NULL` | Optional category summary |
| 5 | `icon_class` | `VARCHAR(80)` | `NULL` | FontAwesome/Bootstrap icon class |
| 6 | `image_url` | `VARCHAR(500)` | `NULL` | Category banner/thumbnail image |
| 7 | `parent_id` | `INT UNSIGNED` | `NULL, FK -> categories(id)` | Parent category for subcategories |
| 8 | `display_order` | `INT` | `NOT NULL, DEFAULT 0` | Menu sorting order |
| 9 | `is_active` | `TINYINT(1)` | `NOT NULL, DEFAULT 1` | Visible on storefront |
| 10 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Creation timestamp |
| 11 | `updated_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | Last update timestamp |

---

### 3. `products`
Main catalog table populated via your Seller/Admin Product Upload form.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique product ID |
| 2 | `category_id` | `INT UNSIGNED` | `NOT NULL, FK -> categories(id)` | Linked category |
| 3 | `sku` | `VARCHAR(64)` | `NOT NULL, UNIQUE` | Stock Keeping Unit code (e.g., `ZYR-FA-101`) |
| 4 | `name` | `VARCHAR(200)` | `NOT NULL` | Product title |
| 5 | `slug` | `VARCHAR(220)` | `NOT NULL, UNIQUE` | SEO-friendly URL slug |
| 6 | `brand` | `VARCHAR(100)` | `NULL` | Brand / Manufacturer name |
| 7 | `short_description` | `VARCHAR(500)` | `NULL` | Summary shown on cards & product header |
| 8 | `full_description` | `TEXT` | `NULL` | Detailed description shown on product page |
| 9 | `regular_price` | `DECIMAL(10,2)` | `NOT NULL` | Original / MRP price |
| 10 | `sale_price` | `DECIMAL(10,2)` | `NULL` | Discounted selling price (if on sale) |
| 11 | `cost_price` | `DECIMAL(10,2)` | `NULL` | Internal seller cost (hidden from storefront) |
| 12 | `stock_quantity` | `INT` | `NOT NULL, DEFAULT 0` | Current available stock |
| 13 | `low_stock_threshold` | `INT` | `NOT NULL, DEFAULT 5` | Low stock alert threshold |
| 14 | `main_image_url` | `VARCHAR(500)` | `NULL` | Primary product thumbnail/image path |
| 15 | `badge` | `ENUM('none','new','sale','hot','featured')` | `NOT NULL, DEFAULT 'none'` | Ribbon badge on product card |
| 16 | `is_featured` | `TINYINT(1)` | `NOT NULL, DEFAULT 0` | Show in Featured tab |
| 17 | `is_bestseller` | `TINYINT(1)` | `NOT NULL, DEFAULT 0` | Show in Bestsellers section |
| 18 | `is_active` | `TINYINT(1)` | `NOT NULL, DEFAULT 1` | Published / Draft toggle |
| 19 | `rating_avg` | `DECIMAL(3,2)` | `NOT NULL, DEFAULT 0.00` | Cached average star rating (0.00–5.00) |
| 20 | `rating_count` | `INT UNSIGNED` | `NOT NULL, DEFAULT 0` | Total approved reviews count |
| 21 | `created_by` | `BIGINT UNSIGNED` | `NULL, FK -> users(id)` | Admin/Seller user who uploaded product |
| 22 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Upload timestamp |
| 23 | `updated_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | Last edit timestamp |

---

### 4. `product_images`
Stores additional gallery photos for each product's Single Product detail page.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique image record ID |
| 2 | `product_id` | `BIGINT UNSIGNED` | `NOT NULL, FK -> products(id) ON DELETE CASCADE` | Linked product |
| 3 | `image_url` | `VARCHAR(500)` | `NOT NULL` | Image path or cloud URL |
| 4 | `alt_text` | `VARCHAR(200)` | `NULL` | Accessibility / SEO alt text |
| 5 | `sort_order` | `INT` | `NOT NULL, DEFAULT 0` | Display sequence in gallery |
| 6 | `is_primary` | `TINYINT(1)` | `NOT NULL, DEFAULT 0` | Primary thumbnail indicator |
| 7 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Upload timestamp |

---

### 5. `product_specifications`
Stores structured key-value product attributes (e.g., `Material: 100% Organic Cotton`, `Sizes: S–XXL`, `Water Tank: 1.8L`, or `Processor: 12-Core`).

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique spec ID |
| 2 | `product_id` | `BIGINT UNSIGNED` | `NOT NULL, FK -> products(id) ON DELETE CASCADE` | Linked product |
| 3 | `spec_name` | `VARCHAR(100)` | `NOT NULL` | Attribute label (e.g., `Material`, `Size`, `Warranty`) |
| 4 | `spec_value` | `VARCHAR(255)` | `NOT NULL` | Attribute value (e.g., `100% Cotton`, `US 6–13`) |
| 5 | `sort_order` | `INT` | `NOT NULL, DEFAULT 0` | Display order in specs table |

---

### 6. `cart_items`
Stores active shopping cart line items for logged-in users or guest browser sessions.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique cart row ID |
| 2 | `user_id` | `BIGINT UNSIGNED` | `NULL, FK -> users(id) ON DELETE CASCADE` | Registered user ID (if logged in) |
| 3 | `session_id` | `VARCHAR(128)` | `NULL` | Guest session token (if not logged in) |
| 4 | `product_id` | `BIGINT UNSIGNED` | `NOT NULL, FK -> products(id) ON DELETE CASCADE` | Added product |
| 5 | `quantity` | `INT UNSIGNED` | `NOT NULL, DEFAULT 1` | Quantity selected |
| 6 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Added timestamp |
| 7 | `updated_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | Last updated timestamp |

---

### 7. `wishlist_items`
Stores customer saved / favorite items.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique wishlist row ID |
| 2 | `user_id` | `BIGINT UNSIGNED` | `NOT NULL, FK -> users(id) ON DELETE CASCADE` | Customer user ID |
| 3 | `product_id` | `BIGINT UNSIGNED` | `NOT NULL, FK -> products(id) ON DELETE CASCADE` | Wishlisted product |
| 4 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Saved timestamp |

*(Recommended Unique Constraint: `UNIQUE KEY uq_wishlist_user_product (user_id, product_id)`)*

---

### 8. `coupons`
Promotional discount codes entered on the Cart / Checkout pages (e.g., `ZYRA10`).

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `INT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique coupon ID |
| 2 | `code` | `VARCHAR(50)` | `NOT NULL, UNIQUE` | Promo code string |
| 3 | `discount_type` | `ENUM('percentage','fixed')` | `NOT NULL, DEFAULT 'percentage'` | Percentage or flat amount |
| 4 | `discount_value` | `DECIMAL(10,2)` | `NOT NULL` | Discount value (e.g., `10.00` for 10%) |
| 5 | `min_order_amount` | `DECIMAL(10,2)` | `NOT NULL, DEFAULT 0.00` | Minimum subtotal required |
| 6 | `max_discount_amount` | `DECIMAL(10,2)` | `NULL` | Optional cap on discount |
| 7 | `usage_limit` | `INT UNSIGNED` | `NULL` | Max total redemptions (`NULL` = unlimited) |
| 8 | `used_count` | `INT UNSIGNED` | `NOT NULL, DEFAULT 0` | Times redeemed so far |
| 9 | `starts_at` | `DATETIME` | `NULL` | Coupon validity start date |
| 10 | `expires_at` | `DATETIME` | `NULL` | Coupon expiration date |
| 11 | `is_active` | `TINYINT(1)` | `NOT NULL, DEFAULT 1` | Enabled flag |
| 12 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Created timestamp |

---

### 9. `orders`
Master table for customer checkout orders.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique order ID |
| 2 | `order_number` | `VARCHAR(40)` | `NOT NULL, UNIQUE` | Human-readable code (e.g., `ZYR-2026-1001`) |
| 3 | `user_id` | `BIGINT UNSIGNED` | `NULL, FK -> users(id) ON DELETE SET NULL` | Customer ID (nullable for guest checkout) |
| 4 | `coupon_id` | `INT UNSIGNED` | `NULL, FK -> coupons(id) ON DELETE SET NULL` | Applied promo coupon |
| 5 | `customer_name` | `VARCHAR(120)` | `NOT NULL` | Recipient full name |
| 6 | `customer_email` | `VARCHAR(160)` | `NOT NULL` | Order confirmation email |
| 7 | `customer_phone` | `VARCHAR(30)` | `NOT NULL` | Delivery contact phone |
| 8 | `shipping_address` | `VARCHAR(300)` | `NOT NULL` | Street address / apartment |
| 9 | `shipping_city` | `VARCHAR(100)` | `NOT NULL` | City |
| 10 | `shipping_state` | `VARCHAR(100)` | `NOT NULL` | State / Province |
| 11 | `shipping_postal_code` | `VARCHAR(25)` | `NOT NULL` | ZIP / Postal code |
| 12 | `shipping_country` | `VARCHAR(80)` | `NOT NULL, DEFAULT 'India'` | Country |
| 13 | `subtotal` | `DECIMAL(10,2)` | `NOT NULL` | Sum of line items before discount/tax |
| 14 | `discount_amount` | `DECIMAL(10,2)` | `NOT NULL, DEFAULT 0.00` | Coupon/promo discount |
| 15 | `shipping_fee` | `DECIMAL(10,2)` | `NOT NULL, DEFAULT 0.00` | Delivery charge |
| 16 | `tax_amount` | `DECIMAL(10,2)` | `NOT NULL, DEFAULT 0.00` | Tax / GST amount |
| 17 | `total_amount` | `DECIMAL(10,2)` | `NOT NULL` | Final payable total |
| 18 | `payment_method` | `ENUM('cod','card','upi','bank_transfer')` | `NOT NULL, DEFAULT 'cod'` | Selected payment mode |
| 19 | `payment_status` | `ENUM('pending','paid','failed','refunded')` | `NOT NULL, DEFAULT 'pending'` | Payment state |
| 20 | `order_status` | `ENUM('pending','confirmed','processing','shipped','delivered','cancelled')` | `NOT NULL, DEFAULT 'pending'` | Fulfillment status |
| 21 | `order_notes` | `TEXT` | `NULL` | Special delivery instructions |
| 22 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Order placement time |
| 23 | `updated_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | Last status update time |

---

### 10. `order_items`
Stores individual product line items per order (preserving price and title snapshots even if the product changes later).

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique line item ID |
| 2 | `order_id` | `BIGINT UNSIGNED` | `NOT NULL, FK -> orders(id) ON DELETE CASCADE` | Parent order |
| 3 | `product_id` | `BIGINT UNSIGNED` | `NULL, FK -> products(id) ON DELETE SET NULL` | Referenced product |
| 4 | `product_name` | `VARCHAR(200)` | `NOT NULL` | Product title snapshot at purchase |
| 5 | `product_sku` | `VARCHAR(64)` | `NOT NULL` | Product SKU snapshot |
| 6 | `unit_price` | `DECIMAL(10,2)` | `NOT NULL` | Unit price paid |
| 7 | `quantity` | `INT UNSIGNED` | `NOT NULL` | Quantity ordered |
| 8 | `line_total` | `DECIMAL(10,2)` | `NOT NULL` | `unit_price * quantity` |

---

### 11. `product_reviews` *(Optional / Engagement)*
Customer star ratings and written reviews displayed on the Product Detail page.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique review ID |
| 2 | `product_id` | `BIGINT UNSIGNED` | `NOT NULL, FK -> products(id) ON DELETE CASCADE` | Reviewed product |
| 3 | `user_id` | `BIGINT UNSIGNED` | `NULL, FK -> users(id) ON DELETE SET NULL` | Reviewer user ID |
| 4 | `reviewer_name` | `VARCHAR(120)` | `NOT NULL` | Display name on review |
| 5 | `rating` | `TINYINT UNSIGNED` | `NOT NULL, CHECK (rating BETWEEN 1 AND 5)` | 1 to 5 stars |
| 6 | `review_title` | `VARCHAR(160)` | `NULL` | Short review headline |
| 7 | `comment` | `TEXT` | `NULL` | Full review body |
| 8 | `is_verified_purchase` | `TINYINT(1)` | `NOT NULL, DEFAULT 0` | Verified buyer badge |
| 9 | `is_approved` | `TINYINT(1)` | `NOT NULL, DEFAULT 1` | Moderation approval flag |
| 10 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Submission date |

---

### 12. `contact_messages` *(Support)*
Stores messages submitted through the Contact Us page.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique message ID |
| 2 | `name` | `VARCHAR(120)` | `NOT NULL` | Sender name |
| 3 | `email` | `VARCHAR(160)` | `NOT NULL` | Sender email |
| 4 | `phone` | `VARCHAR(30)` | `NULL` | Sender phone |
| 5 | `subject` | `VARCHAR(200)` | `NOT NULL` | Inquiry subject |
| 6 | `message` | `TEXT` | `NOT NULL` | Message body |
| 7 | `status` | `ENUM('unread','read','replied')` | `NOT NULL, DEFAULT 'unread'` | Admin inbox status |
| 8 | `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Received timestamp |

---

### 13. `search_logs` *(Seller Analytics — Products Searched)*
Tracks every product search submitted from the storefront search bar and shop catalog filter for Seller Portal reporting and Excel exports.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique search log ID |
| 2 | `user_id` | `BIGINT UNSIGNED` | `NULL, FK -> users(id) ON DELETE SET NULL` | Logged-in user ID (if signed in) |
| 3 | `session_id` | `VARCHAR(128)` | `NULL` | Guest browser session ID |
| 4 | `user_name` | `VARCHAR(120)` | `NOT NULL, DEFAULT 'Guest Shopper'` | Display name of searcher |
| 5 | `user_email` | `VARCHAR(160)` | `NULL` | Searcher email (if logged in) |
| 6 | `search_query` | `VARCHAR(255)` | `NOT NULL` | Keyword/SKU searched |
| 7 | `category_id` | `INT UNSIGNED` | `NULL, FK -> categories(id) ON DELETE SET NULL` | Optional department filter |
| 8 | `department_filter` | `VARCHAR(120)` | `NOT NULL, DEFAULT 'All Departments'` | Department label at search time |
| 9 | `results_count` | `INT UNSIGNED` | `NOT NULL, DEFAULT 0` | Number of matching products |
| 10 | `matched_products` | `TEXT` | `NULL` | Top matched product names |
| 11 | `searched_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Search timestamp |

---

### 14. `user_login_logs` *(Seller Analytics — Logged-In Users)*
Tracks signed-in users, online session status, device/browser, and login counts for the Seller Portal Users report and Excel exports.

| # | Column Name | Data Type (MySQL) | Constraints / Default | Description |
|---|---|---|---|---|
| 1 | `id` | `BIGINT UNSIGNED` | `PRIMARY KEY, AUTO_INCREMENT` | Unique login session record ID |
| 2 | `user_id` | `BIGINT UNSIGNED` | `NULL, FK -> users(id) ON DELETE SET NULL` | Linked user ID |
| 3 | `session_id` | `VARCHAR(128)` | `NULL` | Session identifier |
| 4 | `full_name` | `VARCHAR(120)` | `NOT NULL` | User display name |
| 5 | `email` | `VARCHAR(160)` | `NOT NULL` | User login email |
| 6 | `phone` | `VARCHAR(30)` | `NULL` | Contact phone |
| 7 | `role` | `ENUM('customer','admin')` | `NOT NULL, DEFAULT 'customer'` | User role |
| 8 | `status` | `ENUM('Online','Signed Out')` | `NOT NULL, DEFAULT 'Online'` | Active session status |
| 9 | `login_count` | `INT UNSIGNED` | `NOT NULL, DEFAULT 1` | Total logins recorded |
| 10 | `device_info` | `VARCHAR(160)` | `NULL` | Browser & OS label |
| 11 | `ip_address` | `VARCHAR(45)` | `NULL` | Client IP address |
| 12 | `logged_in_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Last login timestamp |
| 13 | `logged_out_at` | `TIMESTAMP` | `NULL` | Last sign-out timestamp |

---

## PostgreSQL Compatibility Notes
If you prefer creating these tables in **PostgreSQL** instead of MySQL:
- Replace `BIGINT UNSIGNED AUTO_INCREMENT` with `BIGSERIAL` (and `INT UNSIGNED AUTO_INCREMENT` with `SERIAL`).
- Replace `TINYINT(1)` with `BOOLEAN` (`DEFAULT TRUE` / `DEFAULT FALSE`).
- Replace `ENUM(...)` with `VARCHAR(30) CHECK (column IN (...))`.
- Replace `ON UPDATE CURRENT_TIMESTAMP` with a standard `BEFORE UPDATE` trigger or update `updated_at = NOW()` from the backend controller.
