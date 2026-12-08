/**
 * ZyraHub Multi-Category E-Commerce — Starter Demo Dataset
 * Mirrors `database/schema.sql` column names across 8 shopping departments
 * so migrating from DEMO mode to live Database API requires zero UI refactoring.
 */
(function (global) {
  'use strict';

  const DEMO_CATEGORIES = [
    {
      id: 1,
      name: 'Fashion & Apparel',
      slug: 'fashion-apparel',
      description: 'Footwear, outerwear, everyday apparel, and seasonal style.',
      icon_class: 'fa-solid fa-shirt',
      display_order: 1,
      is_active: 1
    },
    {
      id: 2,
      name: 'Home & Kitchen',
      slug: 'home-kitchen',
      description: 'Coffee makers, modern lighting, decor, and kitchen appliances.',
      icon_class: 'fa-solid fa-couch',
      display_order: 2,
      is_active: 1
    },
    {
      id: 3,
      name: 'Electronics & Tech',
      slug: 'electronics-tech',
      description: 'Laptops, smartphones, tablets, and noise-cancelling audio.',
      icon_class: 'fa-solid fa-laptop',
      display_order: 3,
      is_active: 1
    },
    {
      id: 4,
      name: 'Beauty & Personal Care',
      slug: 'beauty-personal-care',
      description: 'Skincare serums, daily grooming, wellness, and self-care kits.',
      icon_class: 'fa-solid fa-wand-magic-sparkles',
      display_order: 4,
      is_active: 1
    },
    {
      id: 5,
      name: 'Sports & Outdoors',
      slug: 'sports-outdoors',
      description: 'Travel backpacks, fitness gear, and active outdoor essentials.',
      icon_class: 'fa-solid fa-dumbbell',
      display_order: 5,
      is_active: 1
    },
    {
      id: 6,
      name: 'Watches & Accessories',
      slug: 'watches-accessories',
      description: 'GPS smartwatches, classic timepieces, and everyday carry.',
      icon_class: 'fa-solid fa-clock',
      display_order: 6,
      is_active: 1
    },
    {
      id: 7,
      name: 'Books & Stationery',
      slug: 'books-stationery',
      description: 'Bestseller bundles, leather journals, and executive writing tools.',
      icon_class: 'fa-solid fa-book-open',
      display_order: 7,
      is_active: 1
    },
    {
      id: 8,
      name: 'Toys & Gaming',
      slug: 'toys-gaming',
      description: 'Consoles, controllers, board games, and family entertainment.',
      icon_class: 'fa-solid fa-gamepad',
      display_order: 8,
      is_active: 1
    },
    {
      id: 9,
      name: 'Groceries & Pantry',
      slug: 'groceries-pantry',
      description: 'Organic grains, cold-pressed oils, roasted coffee, raw honey, and kitchen staples.',
      icon_class: 'fa-solid fa-basket-shopping',
      display_order: 9,
      is_active: 1
    }
  ];

  const DEMO_PRODUCTS = [
    {
      id: 101,
      category_id: 1,
      category_name: 'Fashion & Apparel',
      sku: 'ZYR-FA-101',
      name: 'StrideMax CloudRunner Pro Sneakers',
      slug: 'stridemax-cloudrunner-pro-sneakers',
      brand: 'StrideMax',
      short_description: 'Breathable knit upper, responsive dual-density cushion midsole, and all-day urban traction.',
      full_description: 'Engineered for everyday versatility from morning jogs to city commutes. Features an anatomical arch footbed, lightweight 245g build, and abrasion-resistant carbon rubber outsole.',
      regular_price: 4999.00,
      sale_price: 3499.00,
      cost_price: 1950.00,
      stock_quantity: 54,
      low_stock_threshold: 8,
      main_image_url: 'assets/images/fashion-sneakers.jpg',
      gallery_images: ['assets/images/fashion-sneakers.jpg'],
      badge: 'hot',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.9,
      rating_count: 238,
      specifications: [
        { spec_name: 'Available Sizes', spec_value: 'US 6 – US 13 (Unisex Fit)' },
        { spec_name: 'Upper Material', spec_value: 'Recycled Breathable Air-Mesh Knit' },
        { spec_name: 'Sole Cushioning', spec_value: 'CloudFoam Dual-Density + Air Pod' },
        { spec_name: 'Weight', spec_value: '245g per shoe' }
      ],
      reviews: [
        { reviewer_name: 'Maya Patel', rating: 5, review_title: 'Feels like walking on air', comment: 'Wore them for a 10-hour city trip right out of the box with zero discomfort.', created_at: '2026-11-21' }
      ],
      created_at: '2026-11-28T10:00:00Z'
    },
    {
      id: 102,
      category_id: 2,
      category_name: 'Home & Kitchen',
      sku: 'ZYR-HK-102',
      name: 'BaristaPro 15-Bar Stainless Espresso Maker',
      slug: 'baristapro-15-bar-espresso-maker',
      brand: 'HomeCraft',
      short_description: 'Commercial-grade 15-bar Italian pump, built-in pressure gauge, steam milk frother wand, brushed steel body.',
      full_description: 'Brew cafe-quality espresso, cappuccino, and latte art at home in under 60 seconds. Includes 58mm stainless portafilter, dual-wall pressurized baskets, heated cup-warmer tray, and removable 1.8L water reservoir.',
      regular_price: 29999.00,
      sale_price: 22999.00,
      cost_price: 15200.00,
      stock_quantity: 22,
      low_stock_threshold: 5,
      main_image_url: 'assets/images/home-espresso.jpg',
      gallery_images: ['assets/images/home-espresso.jpg'],
      badge: 'sale',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 176,
      specifications: [
        { spec_name: 'Pump Pressure', spec_value: '15-Bar PID Temperature-Controlled' },
        { spec_name: 'Water Tank', spec_value: '1.8L Removable BPA-Free Reservoir' },
        { spec_name: 'Body Finish', spec_value: 'Brushed 304 Stainless Steel' },
        { spec_name: 'Warranty', spec_value: '2 Years Replacement Warranty' }
      ],
      reviews: [
        { reviewer_name: 'Daniel Carter', rating: 5, review_title: 'Rich crema every morning', comment: 'Heats up super fast and the microfoam steam wand rivals my local coffee shop.', created_at: '2026-11-23' }
      ],
      created_at: '2026-11-26T10:00:00Z'
    },
    {
      id: 103,
      category_id: 4,
      category_name: 'Beauty & Personal Care',
      sku: 'ZYR-BP-103',
      name: 'LuminaGlow Vitamin-C Radiance Skincare Set',
      slug: 'luminaglow-vitamin-c-skincare-set',
      brand: 'LuminaGlow',
      short_description: '3-piece dermatologist-tested ritual: Hydrating Essence, 15% Vitamin-C Serum, and Barrier Repair Cream.',
      full_description: 'Formulated without parabens, sulfates, or synthetic fragrances. Brightens uneven skin tone, locks in 48-hour hydration with hyaluronic acid, and restores a healthy natural glow for all skin types.',
      regular_price: 2499.00,
      sale_price: 1799.00,
      cost_price: 820.00,
      stock_quantity: 76,
      low_stock_threshold: 10,
      main_image_url: 'assets/images/beauty-skincare.jpg',
      gallery_images: ['assets/images/beauty-skincare.jpg'],
      badge: 'new',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.9,
      rating_count: 194,
      specifications: [
        { spec_name: 'Set Contents', spec_value: 'Essence (120ml) + Serum (30ml) + Cream (50ml)' },
        { spec_name: 'Skin Type', spec_value: 'All Skin Types (Sensitive-Safe)' },
        { spec_name: 'Key Actives', spec_value: '15% L-Ascorbic Acid, Niacinamide, Ceramides' },
        { spec_name: 'Certification', spec_value: 'Cruelty-Free & Vegan' }
      ],
      reviews: [
        { reviewer_name: 'Chloe Bennett', rating: 5, review_title: 'Visible glow in 2 weeks', comment: 'Lightweight, absorbs instantly, and layers cleanly under sunscreen.', created_at: '2026-11-25' }
      ],
      created_at: '2026-11-25T10:00:00Z'
    },
    {
      id: 104,
      category_id: 1,
      category_name: 'Fashion & Apparel',
      sku: 'ZYR-FA-104',
      name: 'UrbanCraft All-Weather Tailored Bomber Jacket',
      slug: 'urbancraft-all-weather-bomber-jacket',
      brand: 'UrbanCraft',
      short_description: 'Water-repellent matte twill shell, quilted breathable lining, signature contrast zipper pockets.',
      full_description: 'A timeless streetwear silhouette upgraded with windproof technical twill, ribbed collar and cuffs, and a zippered utility sleeve pocket. Ideal for transitional weather and travel.',
      regular_price: 5499.00,
      sale_price: 3999.00,
      cost_price: 2100.00,
      stock_quantity: 38,
      low_stock_threshold: 6,
      main_image_url: 'assets/images/fashion-jacket.jpg',
      gallery_images: ['assets/images/fashion-jacket.jpg'],
      badge: 'new',
      is_featured: 1,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.7,
      rating_count: 92,
      specifications: [
        { spec_name: 'Sizes Available', spec_value: 'S, M, L, XL, XXL' },
        { spec_name: 'Outer Fabric', spec_value: 'Water-Repellent Matte Tech Twill' },
        { spec_name: 'Care', spec_value: 'Machine Wash Cold, Gentle Cycle' }
      ],
      reviews: [],
      created_at: '2026-11-24T10:00:00Z'
    },
    {
      id: 105,
      category_id: 3,
      category_name: 'Electronics & Tech',
      sku: 'ZYR-ET-105',
      name: 'AeroBook Pro 16" M-Series Ultrabook',
      slug: 'aerobook-pro-16-ultrabook',
      brand: 'AeroTech',
      short_description: '16-inch 3.2K Mini-LED display, 16GB unified memory, 1TB NVMe SSD, 22-hour battery life.',
      full_description: 'Precision-milled aluminum ultrabook built for creators, professionals, and students demanding silent power and studio-grade color accuracy.',
      regular_price: 139990.00,
      sale_price: 114990.00,
      cost_price: 89000.00,
      stock_quantity: 18,
      low_stock_threshold: 5,
      main_image_url: 'assets/images/laptop-pro.jpg',
      gallery_images: ['assets/images/laptop-pro.jpg', 'assets/images/tablet-pro.jpg'],
      badge: 'sale',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.9,
      rating_count: 142,
      specifications: [
        { spec_name: 'Display', spec_value: '16.0" 3.2K 120Hz Mini-LED' },
        { spec_name: 'Memory & Storage', spec_value: '16GB LPDDR5X / 1TB PCIe 4.0 SSD' },
        { spec_name: 'Battery Life', spec_value: 'Up to 22 Hours (100W USB-C)' }
      ],
      reviews: [
        { reviewer_name: 'Arjun Mehta', rating: 5, review_title: 'Blazing fast & silent', comment: 'Handles heavy workloads effortlessly without fan noise.', created_at: '2026-11-18' }
      ],
      created_at: '2026-11-22T10:00:00Z'
    },
    {
      id: 106,
      category_id: 5,
      category_name: 'Sports & Outdoors',
      sku: 'ZYR-SO-106',
      name: 'SummitGear 35L Pro Gym & Travel Backpack',
      slug: 'summitgear-35l-gym-travel-backpack',
      brand: 'SummitGear',
      short_description: 'Weatherproof ballistic nylon, ventilated shoe compartment, padded 16" laptop sleeve, dual bottle pockets.',
      full_description: 'Transition seamlessly from office to gym to weekend flights. Ergonomic memory-foam shoulder straps and luggage pass-through keep every trip organized and comfortable.',
      regular_price: 3499.00,
      sale_price: 2499.00,
      cost_price: 1200.00,
      stock_quantity: 61,
      low_stock_threshold: 10,
      main_image_url: 'assets/images/sports-backpack.jpg',
      gallery_images: ['assets/images/sports-backpack.jpg'],
      badge: 'featured',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 158,
      specifications: [
        { spec_name: 'Capacity', spec_value: '35 Liters (Carry-On Approved)' },
        { spec_name: 'Material', spec_value: '1680D Water-Resistant Ballistic Nylon' },
        { spec_name: 'Compartments', spec_value: 'Shoe Tunnel, Laptop Sleeve, Quick-Access Top Pocket' }
      ],
      reviews: [],
      created_at: '2026-11-20T10:00:00Z'
    },
    {
      id: 107,
      category_id: 2,
      category_name: 'Home & Kitchen',
      sku: 'ZYR-HK-107',
      name: 'NordGlow Matte & Brushed Brass Table Lamp',
      slug: 'nordglow-matte-brass-table-lamp',
      brand: 'HomeCraft',
      short_description: 'Scandinavian minimalist dome silhouette, touch-dimmable warm 2700K–4000K LED, solid brushed brass stem.',
      full_description: 'Elevate living rooms, home offices, or bedside tables with warm diffused ambient lighting. Features 3-stage touch dimming and weighted anti-slip base.',
      regular_price: 3999.00,
      sale_price: 2799.00,
      cost_price: 1450.00,
      stock_quantity: 45,
      low_stock_threshold: 8,
      main_image_url: 'assets/images/home-lamp.jpg',
      gallery_images: ['assets/images/home-lamp.jpg'],
      badge: 'new',
      is_featured: 0,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.7,
      rating_count: 84,
      specifications: [
        { spec_name: 'Dimensions', spec_value: 'Height 42cm × Shade Diameter 28cm' },
        { spec_name: 'Lighting', spec_value: 'Integrated 12W Warm LED (Touch Dimmer)' },
        { spec_name: 'Materials', spec_value: 'Powder-Coated Steel & Brushed Brass' }
      ],
      reviews: [],
      created_at: '2026-11-19T10:00:00Z'
    },
    {
      id: 108,
      category_id: 6,
      category_name: 'Watches & Accessories',
      sku: 'ZYR-WA-108',
      name: 'ChronoFit Ultra Titanium GPS Smartwatch',
      slug: 'chronofit-ultra-titanium-smartwatch',
      brand: 'ChronoFit',
      short_description: '49mm Titanium case, Dual-Frequency GPS, ECG & SpO2 sensors, 100m water rating, 72-hour battery.',
      full_description: 'Rugged elegance for athletes and everyday wear. Features a sapphire crystal AMOLED display, orange alpine loop band, and precision health tracking.',
      regular_price: 24999.00,
      sale_price: 18999.00,
      cost_price: 12200.00,
      stock_quantity: 27,
      low_stock_threshold: 5,
      main_image_url: 'assets/images/smartwatch-ultra.jpg',
      gallery_images: ['assets/images/smartwatch-ultra.jpg'],
      badge: 'featured',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 131,
      specifications: [
        { spec_name: 'Case', spec_value: '49mm Aerospace Grade-5 Titanium' },
        { spec_name: 'Battery Life', spec_value: 'Up to 72 Hours Normal Use' },
        { spec_name: 'Water Resistance', spec_value: '10 ATM / Swim & Dive Rated' }
      ],
      reviews: [],
      created_at: '2026-11-18T10:00:00Z'
    },
    {
      id: 109,
      category_id: 7,
      category_name: 'Books & Stationery',
      sku: 'ZYR-BS-109',
      name: 'Executive Hardcover Book & Leather Journal Set',
      slug: 'executive-hardcover-book-journal-set',
      brand: 'PaperAtelier',
      short_description: 'Curated 2-book business bestseller duo paired with a lay-flat vegan leather dot-grid journal and brass pen.',
      full_description: 'A refined desk companion and gift box for founders, students, and daily planners. Includes 120gsm fountain-pen-friendly archival paper with dual satin bookmark ribbons.',
      regular_price: 1799.00,
      sale_price: 1299.00,
      cost_price: 620.00,
      stock_quantity: 88,
      low_stock_threshold: 12,
      main_image_url: 'assets/images/books-bundle.jpg',
      gallery_images: ['assets/images/books-bundle.jpg'],
      badge: 'sale',
      is_featured: 0,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 67,
      specifications: [
        { spec_name: 'Paper Quality', spec_value: '120gsm Acid-Free Ivory Paper (240 Pages)' },
        { spec_name: 'Included Pen', spec_value: 'Refillable Matte Black & Brass Rollerball' },
        { spec_name: 'Packaging', spec_value: 'Rigid Keepsake Gift Box' }
      ],
      reviews: [],
      created_at: '2026-11-16T10:00:00Z'
    },
    {
      id: 110,
      category_id: 3,
      category_name: 'Electronics & Tech',
      sku: 'ZYR-ET-110',
      name: 'Nova X16 Pro Titanium 5G Smartphone (256GB)',
      slug: 'nova-x16-pro-titanium-5g',
      brand: 'NovaMobile',
      short_description: 'Grade-5 Titanium frame, 6.7" LTPO OLED 120Hz, 200MP Pro Triple Camera with 5x optical zoom.',
      full_description: 'Flagship mobile photography and all-day 5G endurance with ceramic-shield glass, IP68 water resistance, and 45W wireless charging.',
      regular_price: 89999.00,
      sale_price: 74999.00,
      cost_price: 59500.00,
      stock_quantity: 34,
      low_stock_threshold: 5,
      main_image_url: 'assets/images/smartphone-flagship.jpg',
      gallery_images: ['assets/images/smartphone-flagship.jpg'],
      badge: 'new',
      is_featured: 1,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 218,
      specifications: [
        { spec_name: 'Display', spec_value: '6.7" Super AMOLED LTPO 120Hz' },
        { spec_name: 'Camera', spec_value: '200MP Main + 48MP Ultrawide + 5x Zoom' },
        { spec_name: 'Storage', spec_value: '256GB UFS 4.0' }
      ],
      reviews: [],
      created_at: '2026-11-15T10:00:00Z'
    },
    {
      id: 111,
      category_id: 8,
      category_name: 'Toys & Gaming',
      sku: 'ZYR-TG-111',
      name: 'Vortex Station 5 Pro 2TB Gaming Console',
      slug: 'vortex-station-5-pro-2tb',
      brand: 'VortexPlay',
      short_description: 'True 4K 120fps ray-traced gaming, ultra-fast 2TB SSD, includes ergonomic haptic wireless controller.',
      full_description: 'Next-generation living room entertainment with near-instant load times, 3D spatial audio, and family multiplayer support.',
      regular_price: 54990.00,
      sale_price: 48990.00,
      cost_price: 38500.00,
      stock_quantity: 14,
      low_stock_threshold: 5,
      main_image_url: 'assets/images/gaming-console.jpg',
      gallery_images: ['assets/images/gaming-console.jpg'],
      badge: 'hot',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.9,
      rating_count: 305,
      specifications: [
        { spec_name: 'Output', spec_value: '4K @ 120Hz / 8K HDR Ready' },
        { spec_name: 'Storage', spec_value: '2TB Custom PCIe Gen5 SSD' },
        { spec_name: 'In The Box', spec_value: 'Console, Wireless Controller, HDMI 2.1 Cable' }
      ],
      reviews: [],
      created_at: '2026-11-14T10:00:00Z'
    },
    {
      id: 112,
      category_id: 3,
      category_name: 'Electronics & Tech',
      sku: 'ZYR-ET-112',
      name: 'SonicPulse Studio ANC Wireless Headphones',
      slug: 'sonicpulse-studio-anc-headphones',
      brand: 'SonicPulse',
      short_description: 'Hybrid Active Noise Cancellation (-48dB), 45mm Hi-Res drivers, 50-hour battery, Bluetooth 5.4.',
      full_description: 'Ultra-plush memory-foam earcups and lossless wireless audio designed for flights, focus work, and studio listening.',
      regular_price: 19999.00,
      sale_price: 14999.00,
      cost_price: 9400.00,
      stock_quantity: 42,
      low_stock_threshold: 8,
      main_image_url: 'assets/images/headphones-anc.jpg',
      gallery_images: ['assets/images/headphones-anc.jpg'],
      badge: 'sale',
      is_featured: 0,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.7,
      rating_count: 164,
      specifications: [
        { spec_name: 'Drivers', spec_value: '45mm Hi-Res Dynamic' },
        { spec_name: 'Battery', spec_value: '50 Hours ANC On / 70 Hours Off' }
      ],
      reviews: [],
      created_at: '2026-11-12T10:00:00Z'
    },
    {
      id: 113,
      category_id: 2,
      category_name: 'Home & Kitchen',
      sku: 'ZYR-HK-113',
      name: 'EchoSphere 360 Smart Home Speaker',
      slug: 'echosphere-360-smart-home-speaker',
      brand: 'SonicPulse',
      short_description: '360-degree room-filling acoustic sound, woven charcoal fabric & copper ring, Wi-Fi AirPlay 2 & Bluetooth.',
      full_description: 'Blends seamlessly into modern living room interiors while delivering deep calibrated bass and effortless multi-room streaming.',
      regular_price: 14999.00,
      sale_price: 10999.00,
      cost_price: 6800.00,
      stock_quantity: 39,
      low_stock_threshold: 6,
      main_image_url: 'assets/images/speaker-smart.jpg',
      gallery_images: ['assets/images/speaker-smart.jpg'],
      badge: 'none',
      is_featured: 0,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.6,
      rating_count: 94,
      specifications: [
        { spec_name: 'Connectivity', spec_value: 'Wi-Fi 6, AirPlay 2, Bluetooth 5.4' },
        { spec_name: 'Finish', spec_value: 'Woven Acoustic Charcoal & Brushed Copper' }
      ],
      reviews: [],
      created_at: '2026-11-10T10:00:00Z'
    },
    {
      id: 114,
      category_id: 3,
      category_name: 'Electronics & Tech',
      sku: 'ZYR-ET-114',
      name: 'SlatePad Pro 13" OLED + Magnetic Stylus',
      slug: 'slatepad-pro-13-oled-stylus',
      brand: 'AeroTech',
      short_description: '5.1mm ultra-thin OLED tablet for sketching, reading, and productivity with included magnetic stylus.',
      full_description: 'Ultra-portable creative canvas with vivid OLED contrast, all-day battery, and responsive magnetic pen charging.',
      regular_price: 79999.00,
      sale_price: 64999.00,
      cost_price: 49500.00,
      stock_quantity: 21,
      low_stock_threshold: 5,
      main_image_url: 'assets/images/tablet-pro.jpg',
      gallery_images: ['assets/images/tablet-pro.jpg'],
      badge: 'featured',
      is_featured: 1,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 77,
      specifications: [
        { spec_name: 'Display', spec_value: '13.0" Tandem OLED 120Hz' },
        { spec_name: 'Included', spec_value: 'Magnetic Precision Stylus Pen' }
      ],
      reviews: [],
      created_at: '2026-11-08T10:00:00Z'
    },
    {
      id: 115,
      category_id: 9,
      category_name: 'Groceries & Pantry',
      sku: 'ZYR-GR-115',
      name: 'FreshHarvest Aged Organic Basmati Rice (5 kg)',
      slug: 'freshharvest-organic-basmati-rice-5kg',
      brand: 'FreshHarvest',
      short_description: '24-month naturally aged extra-long grain Himalayan organic basmati rice in a resealable freshness pouch.',
      full_description: 'Sourced directly from certified organic Himalayan foothill farms. Each non-sticky aromatic grain elongates to twice its length when cooked — ideal for everyday meals, pulao, and festive biryani.',
      regular_price: 995.00,
      sale_price: 749.00,
      cost_price: 480.00,
      stock_quantity: 120,
      low_stock_threshold: 15,
      main_image_url: 'assets/images/grocery-basmati-rice.jpg',
      gallery_images: ['assets/images/grocery-basmati-rice.jpg'],
      badge: 'hot',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.9,
      rating_count: 265,
      specifications: [
        { spec_name: 'Net Weight', spec_value: '5 kg (Resealable Stand-Up Pouch)' },
        { spec_name: 'Certification', spec_value: '100% USDA & India Organic Certified' },
        { spec_name: 'Shelf Life', spec_value: '24 Months from Packaging' },
        { spec_name: 'Diet Type', spec_value: 'Gluten-Free, Non-GMO, Vegan' }
      ],
      reviews: [
        { reviewer_name: 'Ananya Rao', rating: 5, review_title: 'Super fragrant and fluffy', comment: 'Every grain separates cleanly and smells incredible while cooking.', created_at: '2026-12-01' }
      ],
      created_at: '2026-12-04T09:00:00Z'
    },
    {
      id: 116,
      category_id: 9,
      category_name: 'Groceries & Pantry',
      sku: 'ZYR-GR-116',
      name: 'TerraGold Cold-Pressed Extra Virgin Olive Oil (1 L)',
      slug: 'terragold-cold-pressed-olive-oil-1l',
      brand: 'TerraGold',
      short_description: 'First cold-pressed Mediterranean extra virgin olive oil in UV-protected dark glass bottle with rich polyphenols.',
      full_description: 'Extracted purely through mechanical cold pressing within 6 hours of harvest for crisp peppery aroma and low 0.25% acidity. Ideal for salads, roasting, pasta, and healthy daily cooking.',
      regular_price: 1450.00,
      sale_price: 1099.00,
      cost_price: 690.00,
      stock_quantity: 95,
      low_stock_threshold: 12,
      main_image_url: 'assets/images/grocery-olive-oil.jpg',
      gallery_images: ['assets/images/grocery-olive-oil.jpg'],
      badge: 'sale',
      is_featured: 1,
      is_bestseller: 1,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 148,
      specifications: [
        { spec_name: 'Volume', spec_value: '1 Liter (UV-Tinted Dark Glass Bottle)' },
        { spec_name: 'Extraction', spec_value: 'First Cold-Pressed (< 27°C)' },
        { spec_name: 'Acidity', spec_value: 'Less than 0.25% Free Fatty Acids' }
      ],
      reviews: [],
      created_at: '2026-12-05T09:00:00Z'
    },
    {
      id: 117,
      category_id: 9,
      category_name: 'Groceries & Pantry',
      sku: 'ZYR-GR-117',
      name: 'RoastCraft Arabica Coffee Beans & Raw Wildflower Honey Combo',
      slug: 'roastcraft-arabica-coffee-raw-honey-combo',
      brand: 'RoastCraft',
      short_description: '500g medium-roast single-origin 100% Arabica whole beans paired with 500g raw unfiltered forest honey.',
      full_description: 'Start your morning naturally with small-batch freshly roasted specialty Arabica beans (notes of dark cocoa & hazelnut) bundled with raw, unheated wildflower honey packed with natural enzymes.',
      regular_price: 1299.00,
      sale_price: 949.00,
      cost_price: 540.00,
      stock_quantity: 74,
      low_stock_threshold: 10,
      main_image_url: 'assets/images/grocery-coffee-honey.jpg',
      gallery_images: ['assets/images/grocery-coffee-honey.jpg'],
      badge: 'new',
      is_featured: 1,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.9,
      rating_count: 112,
      specifications: [
        { spec_name: 'Combo Contents', spec_value: '500g Arabica Beans + 500g Raw Honey Jar' },
        { spec_name: 'Roast Level', spec_value: 'Medium Artisan Roast (Freshly Sealed)' },
        { spec_name: 'Additives', spec_value: 'Zero Added Sugar, Zero Preservatives' }
      ],
      reviews: [],
      created_at: '2026-12-06T09:00:00Z'
    },
    {
      id: 118,
      category_id: 9,
      category_name: 'Groceries & Pantry',
      sku: 'ZYR-GR-118',
      name: 'SpiceRoute Organic Kitchen Masala & Whole Spices Box (8 Jars)',
      slug: 'spiceroute-organic-spices-box-8-jars',
      brand: 'FreshHarvest',
      short_description: 'Curated chef pantry box with Organic Turmeric, Kashmiri Chilli, Cumin, Coriander, Cardamom, Cloves, Black Pepper & Garam Masala.',
      full_description: 'Stone-ground at low temperatures to preserve essential oils and authentic aroma. Packaged in reusable airtight glass spice jars with stainless shaker lids.',
      regular_price: 1199.00,
      sale_price: 849.00,
      cost_price: 460.00,
      stock_quantity: 82,
      low_stock_threshold: 10,
      main_image_url: 'assets/images/grocery-spices-box.jpg',
      gallery_images: ['assets/images/grocery-spices-box.jpg'],
      badge: 'featured',
      is_featured: 0,
      is_bestseller: 0,
      is_active: 1,
      rating_avg: 4.8,
      rating_count: 89,
      specifications: [
        { spec_name: 'Pack Size', spec_value: '8 Airtight Glass Jars (800g Total)' },
        { spec_name: 'Origin', spec_value: 'Single-Estate Organic Farms' },
        { spec_name: 'Processing', spec_value: 'Cold Stone-Ground, Zero Artificial Color' }
      ],
      reviews: [],
      created_at: '2026-12-07T09:00:00Z'
    }
  ];

  const DEMO_COUPONS = [
    {
      id: 1,
      code: 'ZYRA10',
      discount_type: 'percentage',
      discount_value: 10,
      min_order_amount: 500,
      is_active: 1
    },
    {
      id: 2,
      code: 'SAVE500',
      discount_type: 'fixed',
      discount_value: 500,
      min_order_amount: 3500,
      is_active: 1
    }
  ];

  // Starter Demo Registered Users (Matches `users` SQL table columns)
  // Demo passwords: Admin = 'Admin@123' | Customers = 'Customer@123'
  const DEMO_USERS = [
    {
      id: 1,
      full_name: 'Store Owner (Admin)',
      email: 'admin@zyrahub.demo',
      password_hash: 'zh_a4c8d9_Admin@123',
      phone: '+0123 456 7890',
      role: 'admin',
      is_active: 1,
      created_at: '2026-11-01T09:00:00Z'
    },
    {
      id: 2,
      full_name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      password_hash: 'zh_a4c8d9_Customer@123',
      phone: '+1 555-234-8891',
      role: 'customer',
      is_active: 1,
      created_at: '2026-11-12T11:20:00Z'
    },
    {
      id: 3,
      full_name: 'Daniel Carter',
      email: 'daniel.carter@example.com',
      password_hash: 'zh_a4c8d9_Customer@123',
      phone: '+1 555-874-1204',
      role: 'customer',
      is_active: 1,
      created_at: '2026-11-18T14:15:00Z'
    },
    {
      id: 4,
      full_name: 'Maya Patel',
      email: 'maya.patel@example.com',
      password_hash: 'zh_a4c8d9_Customer@123',
      phone: '+1 555-409-3310',
      role: 'customer',
      is_active: 1,
      created_at: '2026-11-22T10:05:00Z'
    }
  ];

  // Starter Demo Analytics & Activity Records (Live user actions append right on top of these!)
  const DEMO_LOGIN_LOGS = [
    {
      id: 501,
      user_id: 2,
      full_name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      phone: '+1 555-234-8891',
      role: 'customer',
      status: 'Online',
      login_count: 4,
      device_info: 'Chrome on Windows',
      logged_in_at: '2026-12-03T04:45:00Z'
    },
    {
      id: 502,
      user_id: 3,
      full_name: 'Daniel Carter',
      email: 'daniel.carter@example.com',
      phone: '+1 555-874-1204',
      role: 'customer',
      status: 'Online',
      login_count: 2,
      device_info: 'Safari on macOS',
      logged_in_at: '2026-12-03T04:12:00Z'
    },
    {
      id: 503,
      user_id: 4,
      full_name: 'Maya Patel',
      email: 'maya.patel@example.com',
      phone: '+1 555-409-3310',
      role: 'customer',
      status: 'Signed Out',
      login_count: 6,
      device_info: 'Chrome on Android',
      logged_in_at: '2026-12-02T16:30:00Z'
    },
    {
      id: 504,
      user_id: 1,
      full_name: 'Store Owner (Admin)',
      email: 'admin@zyrahub.demo',
      phone: '+0123 456 7890',
      role: 'admin',
      status: 'Online',
      login_count: 11,
      device_info: 'Edge on Windows',
      logged_in_at: '2026-12-03T05:00:00Z'
    }
  ];

  const DEMO_SEARCH_LOGS = [
    {
      id: 701,
      user_name: 'Priya Sharma',
      user_email: 'priya.sharma@example.com',
      search_query: 'sneakers',
      department_filter: 'Fashion & Apparel',
      results_count: 1,
      matched_products: 'StrideMax CloudRunner Pro Sneakers',
      searched_at: '2026-12-03T04:48:00Z'
    },
    {
      id: 702,
      user_name: 'Daniel Carter',
      user_email: 'daniel.carter@example.com',
      search_query: 'espresso coffee maker',
      department_filter: 'Home & Kitchen',
      results_count: 1,
      matched_products: 'BaristaPro 15-Bar Stainless Espresso Maker',
      searched_at: '2026-12-03T04:18:00Z'
    },
    {
      id: 703,
      user_name: 'Guest Shopper',
      user_email: 'guest@session',
      search_query: 'vitamin c skincare',
      department_filter: 'All Departments',
      results_count: 1,
      matched_products: 'LuminaGlow Vitamin-C Radiance Skincare Set',
      searched_at: '2026-12-03T03:55:00Z'
    },
    {
      id: 704,
      user_name: 'Maya Patel',
      user_email: 'maya.patel@example.com',
      search_query: 'backpack',
      department_filter: 'Sports & Outdoors',
      results_count: 1,
      matched_products: 'SummitGear 35L Pro Gym & Travel Backpack',
      searched_at: '2026-12-02T17:10:00Z'
    }
  ];

  const DEMO_CART_LOGS = [
    {
      id: 801,
      user_name: 'Priya Sharma',
      user_email: 'priya.sharma@example.com',
      product_id: 101,
      product_sku: 'ZYR-FA-101',
      product_name: 'StrideMax CloudRunner Pro Sneakers',
      category_name: 'Fashion & Apparel',
      unit_price: 3499.00,
      quantity: 2,
      line_total: 6998.00,
      cart_status: 'Active in Cart',
      added_at: '2026-12-03T04:50:00Z'
    },
    {
      id: 802,
      user_name: 'Priya Sharma',
      user_email: 'priya.sharma@example.com',
      product_id: 103,
      product_sku: 'ZYR-BP-103',
      product_name: 'LuminaGlow Vitamin-C Radiance Skincare Set',
      category_name: 'Beauty & Personal Care',
      unit_price: 1799.00,
      quantity: 1,
      line_total: 1799.00,
      cart_status: 'Active in Cart',
      added_at: '2026-12-03T04:52:00Z'
    },
    {
      id: 803,
      user_name: 'Daniel Carter',
      user_email: 'daniel.carter@example.com',
      product_id: 102,
      product_sku: 'ZYR-HK-102',
      product_name: 'BaristaPro 15-Bar Stainless Espresso Maker',
      category_name: 'Home & Kitchen',
      unit_price: 22999.00,
      quantity: 1,
      line_total: 22999.00,
      cart_status: 'Converted to Order',
      added_at: '2026-12-03T04:20:00Z'
    }
  ];

  const DEMO_ORDERS = [
    {
      id: 9001,
      order_number: 'ZYR-2026-1001',
      customer_name: 'Daniel Carter',
      customer_email: 'daniel.carter@example.com',
      customer_phone: '+91 98450 12041',
      shipping_address: '42 Indiranagar 100ft Road',
      shipping_city: 'Bengaluru',
      shipping_state: 'Karnataka',
      shipping_postal_code: '560038',
      shipping_country: 'India',
      payment_method: 'card',
      payment_status: 'paid',
      payment_reference: 'TXN-CARD-88412093',
      order_status: 'shipped',
      subtotal: 25798.00,
      discount_amount: 2579.80,
      shipping_fee: 0.00,
      tax_amount: 4179.28,
      total_amount: 27397.48,
      coupon_code: 'ZYRA10',
      items: [
        {
          product_id: 102,
          product_name: 'BaristaPro 15-Bar Stainless Espresso Maker',
          product_sku: 'ZYR-HK-102',
          category_name: 'Home & Kitchen',
          unit_price: 22999.00,
          quantity: 1,
          line_total: 22999.00
        },
        {
          product_id: 107,
          product_name: 'NordGlow Matte & Brushed Brass Table Lamp',
          product_sku: 'ZYR-HK-107',
          category_name: 'Home & Kitchen',
          unit_price: 2799.00,
          quantity: 1,
          line_total: 2799.00
        }
      ],
      created_at: '2026-12-03T04:25:00Z'
    },
    {
      id: 9002,
      order_number: 'ZYR-2026-1002',
      customer_name: 'Maya Patel',
      customer_email: 'maya.patel@example.com',
      customer_phone: '+91 98201 33109',
      shipping_address: '18 Bandra West, Linking Road',
      shipping_city: 'Mumbai',
      shipping_state: 'Maharashtra',
      shipping_postal_code: '400050',
      shipping_country: 'India',
      payment_method: 'upi',
      payment_status: 'paid',
      payment_reference: 'TXN-UPI-77194022',
      order_status: 'confirmed',
      subtotal: 6498.00,
      discount_amount: 0.00,
      shipping_fee: 0.00,
      tax_amount: 1169.64,
      total_amount: 7667.64,
      coupon_code: null,
      items: [
        {
          product_id: 104,
          product_name: 'UrbanCraft All-Weather Tailored Bomber Jacket',
          product_sku: 'ZYR-FA-104',
          category_name: 'Fashion & Apparel',
          unit_price: 3999.00,
          quantity: 1,
          line_total: 3999.00
        },
        {
          product_id: 106,
          product_name: 'SummitGear 35L Pro Gym & Travel Backpack',
          product_sku: 'ZYR-SO-106',
          category_name: 'Sports & Outdoors',
          unit_price: 2499.00,
          quantity: 1,
          line_total: 2499.00
        }
      ],
      created_at: '2026-12-02T17:40:00Z'
    }
  ];

  const DEMO_WISHLIST_LOGS = [
    {
      id: 601,
      user_name: 'Priya Sharma',
      user_email: 'priya.sharma@example.com',
      product_id: 108,
      product_sku: 'ZYR-WA-108',
      product_name: 'ChronoFit Ultra Titanium GPS Smartwatch',
      category_name: 'Watches & Accessories',
      unit_price: 18999.00,
      saved_at: '2026-12-03T04:49:00Z'
    },
    {
      id: 602,
      user_name: 'Maya Patel',
      user_email: 'maya.patel@example.com',
      product_id: 109,
      product_sku: 'ZYR-BS-109',
      product_name: 'Executive Hardcover Book & Leather Journal Set',
      category_name: 'Books & Stationery',
      unit_price: 1299.00,
      saved_at: '2026-12-02T17:22:00Z'
    }
  ];

  const DEMO_MESSAGES = [
    {
      id: 401,
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      phone: '+1 555-234-8891',
      subject: 'Bulk order inquiry for Corporate Gift Sets',
      message: 'Hi team, do you offer volume discounts on 25+ Executive Book & Journal Sets?',
      status: 'unread',
      created_at: '2026-12-03T04:30:00Z'
    }
  ];

  global.ZYRAHUB_MOCK_DATA = {
    categories: DEMO_CATEGORIES,
    products: DEMO_PRODUCTS,
    coupons: DEMO_COUPONS,
    users: DEMO_USERS,
    loginLogs: DEMO_LOGIN_LOGS,
    searchLogs: DEMO_SEARCH_LOGS,
    cartLogs: DEMO_CART_LOGS,
    orders: DEMO_ORDERS,
    wishlistLogs: DEMO_WISHLIST_LOGS,
    messages: DEMO_MESSAGES
  };
})(window);
