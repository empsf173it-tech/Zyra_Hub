/**
 * ZyraHub Multi-Category E-Commerce — Unified Data, Auth & Analytics API Service
 *
 * Works live in DEMO mode (localStorage) right now AND maps 1-to-1 to REST endpoints
 * when `ZYRAHUB_CONFIG.DATA_MODE` is switched to `'API'` after connecting your SQL DB.
 */
(function (global) {
  'use strict';

  const cfg = global.ZYRAHUB_CONFIG;
  const mock = global.ZYRAHUB_MOCK_DATA;

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeStore(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('LocalStorage write warning:', e);
    }
  }

  function ensureDemoSeeded() {
    if (!localStorage.getItem(cfg.STORAGE_KEYS.CATEGORIES)) {
      writeStore(cfg.STORAGE_KEYS.CATEGORIES, mock.categories);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.PRODUCTS)) {
      writeStore(cfg.STORAGE_KEYS.PRODUCTS, mock.products);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.COUPONS)) {
      writeStore(cfg.STORAGE_KEYS.COUPONS, mock.coupons);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.USERS)) {
      writeStore(cfg.STORAGE_KEYS.USERS, mock.users || []);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.LOGIN_LOGS)) {
      writeStore(cfg.STORAGE_KEYS.LOGIN_LOGS, mock.loginLogs || []);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.SEARCH_LOGS)) {
      writeStore(cfg.STORAGE_KEYS.SEARCH_LOGS, mock.searchLogs || []);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.CART_LOGS)) {
      writeStore(cfg.STORAGE_KEYS.CART_LOGS, mock.cartLogs || []);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.ORDERS)) {
      writeStore(cfg.STORAGE_KEYS.ORDERS, mock.orders || []);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.WISHLIST_LOGS)) {
      writeStore(cfg.STORAGE_KEYS.WISHLIST_LOGS, mock.wishlistLogs || []);
    }
    if (!localStorage.getItem(cfg.STORAGE_KEYS.MESSAGES)) {
      writeStore(cfg.STORAGE_KEYS.MESSAGES, mock.messages || []);
    }
  }

  async function apiFetch(endpoint, options) {
    const res = await fetch(`${cfg.API_BASE_URL}${endpoint}`, Object.assign({
      headers: { 'Content-Type': 'application/json' }
    }, options || {}));
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `API Error (${res.status})`);
    }
    return res.json();
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function detectDeviceLabel() {
    const ua = navigator.userAgent || '';
    const browser = ua.includes('Edg') ? 'Edge'
      : ua.includes('Chrome') ? 'Chrome'
        : ua.includes('Firefox') ? 'Firefox'
          : ua.includes('Safari') ? 'Safari' : 'Browser';
    const os = ua.includes('Windows') ? 'Windows'
      : ua.includes('Mac') ? 'macOS'
        : ua.includes('Android') ? 'Android'
          : ua.includes('iPhone') || ua.includes('iPad') ? 'iOS'
            : ua.includes('Linux') ? 'Linux' : 'Desktop';
    return `${browser} on ${os}`;
  }

  function getActor() {
    const user = readStore(cfg.STORAGE_KEYS.CURRENT_USER, null);
    if (user && user.email) {
      return { user_id: user.id || null, name: user.full_name, email: user.email, phone: user.phone || '' };
    }
    return { user_id: null, name: 'Guest Shopper', email: 'guest@session', phone: '' };
  }

  const ZyraHubAPI = {
    getMode() {
      return cfg.DATA_MODE;
    },

    resetDemoData() {
      writeStore(cfg.STORAGE_KEYS.CATEGORIES, mock.categories);
      writeStore(cfg.STORAGE_KEYS.PRODUCTS, mock.products);
      writeStore(cfg.STORAGE_KEYS.COUPONS, mock.coupons);
      writeStore(cfg.STORAGE_KEYS.USERS, mock.users || []);
      writeStore(cfg.STORAGE_KEYS.LOGIN_LOGS, mock.loginLogs || []);
      writeStore(cfg.STORAGE_KEYS.SEARCH_LOGS, mock.searchLogs || []);
      writeStore(cfg.STORAGE_KEYS.CART_LOGS, mock.cartLogs || []);
      writeStore(cfg.STORAGE_KEYS.ORDERS, mock.orders || []);
      writeStore(cfg.STORAGE_KEYS.WISHLIST_LOGS, mock.wishlistLogs || []);
      writeStore(cfg.STORAGE_KEYS.MESSAGES, mock.messages || []);
      localStorage.removeItem(cfg.STORAGE_KEYS.CART);
      localStorage.removeItem(cfg.STORAGE_KEYS.WISHLIST);
      localStorage.removeItem(cfg.STORAGE_KEYS.CURRENT_USER);
    },

    // ==================== AUTH & LOGGED-IN USERS ====================
    SELLER_ACCESS_CODE: 'ZYRA-SELLER',

    encodeDemoPassword(plain) {
      return `zh_a4c8d9_${String(plain || '')}`;
    },

    getCurrentUser() {
      return readStore(cfg.STORAGE_KEYS.CURRENT_USER, null);
    },

    isAdminAuthenticated() {
      const user = this.getCurrentUser();
      return Boolean(user && user.role === 'admin');
    },

    async registerUser(payload) {
      const fullName = String(payload.full_name || '').trim();
      const email = String(payload.email || '').trim().toLowerCase();
      const phone = String(payload.phone || '').trim();
      const password = String(payload.password || '');
      const role = payload.role === 'admin' ? 'admin' : 'customer';
      const sellerCode = String(payload.seller_code || '').trim().toUpperCase();

      if (!fullName || fullName.length < 2) throw new Error('Please enter your full name.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid email address.');
      if (password.length < 6) throw new Error('Password must be at least 6 characters long.');
      if (role === 'admin' && sellerCode !== this.SELLER_ACCESS_CODE) {
        throw new Error(`Invalid Seller Access Code. Use "${this.SELLER_ACCESS_CODE}" to register a Seller/Admin account.`);
      }

      if (cfg.DATA_MODE === 'API') {
        const res = await apiFetch('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ full_name: fullName, email, phone, password, role, seller_code: sellerCode, device_info: detectDeviceLabel() })
        });
        writeStore(cfg.STORAGE_KEYS.CURRENT_USER, res.user);
        return res.user;
      }

      ensureDemoSeeded();
      const users = readStore(cfg.STORAGE_KEYS.USERS, mock.users || []);
      if (users.some(u => (u.email || '').toLowerCase() === email)) {
        throw new Error('An account with this email already exists. Please Sign In instead.');
      }

      const nextUserId = users.reduce((m, u) => Math.max(m, Number(u.id) || 0), 0) + 1;
      const now = new Date().toISOString();
      const newUser = {
        id: nextUserId,
        full_name: fullName,
        email,
        password_hash: this.encodeDemoPassword(password),
        phone: phone || 'Not provided',
        role,
        is_active: 1,
        created_at: now
      };
      users.push(newUser);
      writeStore(cfg.STORAGE_KEYS.USERS, users);

      const logs = readStore(cfg.STORAGE_KEYS.LOGIN_LOGS, mock.loginLogs || []);
      const nextLogId = logs.reduce((m, l) => Math.max(m, Number(l.id) || 500), 500) + 1;
      logs.unshift({
        id: nextLogId,
        user_id: newUser.id,
        full_name: newUser.full_name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        status: 'Online',
        login_count: 1,
        device_info: detectDeviceLabel(),
        logged_in_at: now
      });
      writeStore(cfg.STORAGE_KEYS.LOGIN_LOGS, logs);

      const safeUser = {
        id: newUser.id,
        full_name: newUser.full_name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role
      };
      writeStore(cfg.STORAGE_KEYS.CURRENT_USER, safeUser);
      return safeUser;
    },

    async loginUser(payload) {
      const email = String(payload.email || '').trim().toLowerCase();
      const password = String(payload.password || '');
      const requireAdmin = Boolean(payload.requireAdmin);

      if (!email) throw new Error('Please enter your email address.');
      if (!password) throw new Error('Please enter your password.');

      if (cfg.DATA_MODE === 'API') {
        const res = await apiFetch('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password, requireAdmin, device_info: detectDeviceLabel() })
        });
        writeStore(cfg.STORAGE_KEYS.CURRENT_USER, res.user);
        return res.user;
      }

      ensureDemoSeeded();
      const users = readStore(cfg.STORAGE_KEYS.USERS, mock.users || []);
      const account = users.find(u => (u.email || '').toLowerCase() === email);
      if (!account) {
        throw new Error('No account found with this email. Please check your email or register a new account.');
      }
      if (Number(account.is_active) === 0) {
        throw new Error('This account has been deactivated. Please contact support.');
      }
      if (account.password_hash !== this.encodeDemoPassword(password)) {
        throw new Error('Incorrect password. Please try again.');
      }
      if (requireAdmin && account.role !== 'admin') {
        throw new Error('Access denied: This is a Customer account. Please sign in with a Seller / Admin account to open the Seller Portal.');
      }

      const logs = readStore(cfg.STORAGE_KEYS.LOGIN_LOGS, mock.loginLogs || []);
      const existing = logs.find(u => (u.email || '').toLowerCase() === email);
      const now = new Date().toISOString();

      if (existing) {
        existing.full_name = account.full_name;
        existing.phone = account.phone || existing.phone;
        existing.role = account.role;
        existing.status = 'Online';
        existing.login_count = (Number(existing.login_count) || 0) + 1;
        existing.device_info = detectDeviceLabel();
        existing.logged_in_at = now;
      } else {
        const nextId = logs.reduce((m, u) => Math.max(m, Number(u.id) || 500), 500) + 1;
        logs.unshift({
          id: nextId,
          user_id: account.id,
          full_name: account.full_name,
          email: account.email,
          phone: account.phone || 'Not provided',
          role: account.role,
          status: 'Online',
          login_count: 1,
          device_info: detectDeviceLabel(),
          logged_in_at: now
        });
      }

      writeStore(cfg.STORAGE_KEYS.LOGIN_LOGS, logs);
      const safeUser = {
        id: account.id,
        full_name: account.full_name,
        email: account.email,
        phone: account.phone,
        role: account.role
      };
      writeStore(cfg.STORAGE_KEYS.CURRENT_USER, safeUser);
      return safeUser;
    },

    async logoutUser() {
      const current = this.getCurrentUser();
      if (cfg.DATA_MODE === 'API' && current) {
        try {
          await apiFetch('/auth/logout', { method: 'POST', body: JSON.stringify({ email: current.email }) });
        } catch (e) { /* ignore */ }
      } else if (current) {
        ensureDemoSeeded();
        const logs = readStore(cfg.STORAGE_KEYS.LOGIN_LOGS, mock.loginLogs || []);
        const found = logs.find(u => (u.email || '').toLowerCase() === (current.email || '').toLowerCase());
        if (found) {
          found.status = 'Signed Out';
          found.logged_out_at = new Date().toISOString();
          writeStore(cfg.STORAGE_KEYS.LOGIN_LOGS, logs);
        }
      }
      localStorage.removeItem(cfg.STORAGE_KEYS.CURRENT_USER);
      return true;
    },

    async getLoginLogs() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/reports/users');
      }
      ensureDemoSeeded();
      return readStore(cfg.STORAGE_KEYS.LOGIN_LOGS, mock.loginLogs || [])
        .sort((a, b) => new Date(b.logged_in_at || 0) - new Date(a.logged_in_at || 0));
    },

    // ==================== SEARCH TRACKING ====================
    async logSearch(queryText, categoryId) {
      const q = String(queryText || '').trim();
      if (!q || q.length < 2) return null;

      const actor = getActor();
      const categories = await this.getCategories();
      const matched = await this.getProducts({
        search: q,
        category_id: categoryId && categoryId !== 'all' ? categoryId : undefined
      });
      const catObj = categories.find(c => String(c.id) === String(categoryId));
      const deptLabel = catObj ? catObj.name : 'All Departments';
      const topMatches = matched.slice(0, 3).map(p => p.name).join(', ') || 'No matching products';

      const payload = {
        user_id: actor.user_id,
        user_name: actor.name,
        user_email: actor.email,
        search_query: q,
        category_id: catObj ? catObj.id : null,
        department_filter: deptLabel,
        results_count: matched.length,
        matched_products: topMatches,
        searched_at: new Date().toISOString()
      };

      if (cfg.DATA_MODE === 'API') {
        try {
          return await apiFetch('/reports/searches', { method: 'POST', body: JSON.stringify(payload) });
        } catch (e) { return null; }
      }

      ensureDemoSeeded();
      const logs = readStore(cfg.STORAGE_KEYS.SEARCH_LOGS, mock.searchLogs || []);
      // Avoid duplicate rapid-fire identical logs within 8 seconds from same user
      const recent = logs[0];
      if (recent && recent.search_query.toLowerCase() === q.toLowerCase() && recent.user_email === actor.email) {
        const diffMs = Date.now() - new Date(recent.searched_at).getTime();
        if (diffMs < 8000) return recent;
      }
      const nextId = logs.reduce((m, s) => Math.max(m, Number(s.id) || 700), 700) + 1;
      const entry = { id: nextId, ...payload };
      logs.unshift(entry);
      writeStore(cfg.STORAGE_KEYS.SEARCH_LOGS, logs.slice(0, 250));
      return entry;
    },

    async getSearchLogs() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/reports/searches');
      }
      ensureDemoSeeded();
      return readStore(cfg.STORAGE_KEYS.SEARCH_LOGS, mock.searchLogs || []);
    },

    // ==================== CATEGORIES ====================
    async getCategories() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/categories');
      }
      ensureDemoSeeded();
      return readStore(cfg.STORAGE_KEYS.CATEGORIES, mock.categories)
        .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
    },

    async createCategory(payload) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/categories', { method: 'POST', body: JSON.stringify(payload) });
      }
      ensureDemoSeeded();
      const categories = readStore(cfg.STORAGE_KEYS.CATEGORIES, mock.categories);
      const nextId = categories.reduce((m, c) => Math.max(m, Number(c.id) || 0), 0) + 1;
      const newCat = {
        id: nextId,
        name: payload.name.trim(),
        slug: slugify(payload.name),
        description: payload.description || '',
        icon_class: payload.icon_class || 'fa-solid fa-tag',
        display_order: nextId,
        is_active: 1
      };
      categories.push(newCat);
      writeStore(cfg.STORAGE_KEYS.CATEGORIES, categories);
      return newCat;
    },

    // ==================== PRODUCTS ====================
    async getProducts(filters) {
      if (cfg.DATA_MODE === 'API') {
        const qs = filters ? '?' + new URLSearchParams(filters).toString() : '';
        return apiFetch(`/products${qs}`);
      }
      ensureDemoSeeded();
      const categories = readStore(cfg.STORAGE_KEYS.CATEGORIES, mock.categories);
      const catMap = Object.fromEntries(categories.map(c => [Number(c.id), c.name]));
      let products = readStore(cfg.STORAGE_KEYS.PRODUCTS, mock.products).map(p => ({
        ...p,
        category_name: p.category_name || catMap[Number(p.category_id)] || 'General'
      }));

      if (filters) {
        if (filters.includeInactive !== true) {
          products = products.filter(p => Number(p.is_active) !== 0);
        }
        if (filters.category_id && filters.category_id !== 'all') {
          products = products.filter(p => Number(p.category_id) === Number(filters.category_id));
        }
        if (filters.search) {
          const q = filters.search.toLowerCase().trim();
          products = products.filter(p =>
            (p.name || '').toLowerCase().includes(q) ||
            (p.brand || '').toLowerCase().includes(q) ||
            (p.sku || '').toLowerCase().includes(q) ||
            (p.category_name || '').toLowerCase().includes(q) ||
            (p.short_description || '').toLowerCase().includes(q)
          );
        }
        if (filters.brand && filters.brand !== 'all') {
          products = products.filter(p => (p.brand || '').toLowerCase() === filters.brand.toLowerCase());
        }
        if (filters.maxPrice !== undefined && filters.maxPrice !== null && filters.maxPrice !== '') {
          products = products.filter(p => {
            const effective = Number(p.sale_price) > 0 ? Number(p.sale_price) : Number(p.regular_price);
            return effective <= Number(filters.maxPrice);
          });
        }
        if (filters.tab === 'new') {
          products = products.filter(p => p.badge === 'new');
        } else if (filters.tab === 'featured') {
          products = products.filter(p => Number(p.is_featured) === 1 || p.badge === 'featured');
        } else if (filters.tab === 'bestseller') {
          products = products.filter(p => Number(p.is_bestseller) === 1);
        } else if (filters.tab === 'sale') {
          products = products.filter(p => Number(p.sale_price) > 0 && Number(p.sale_price) < Number(p.regular_price));
        }

        if (filters.sort === 'price_asc') {
          products.sort((a, b) => (a.sale_price || a.regular_price) - (b.sale_price || b.regular_price));
        } else if (filters.sort === 'price_desc') {
          products.sort((a, b) => (b.sale_price || b.regular_price) - (a.sale_price || a.regular_price));
        } else if (filters.sort === 'rating') {
          products.sort((a, b) => (b.rating_avg || 0) - (a.rating_avg || 0));
        } else if (filters.sort === 'newest') {
          products.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
        }
      }

      return products;
    },

    async getProductById(id) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch(`/products/${id}`);
      }
      const list = await this.getProducts({ includeInactive: true });
      return list.find(p => Number(p.id) === Number(id)) || null;
    },

    async createProduct(payload) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/products', { method: 'POST', body: JSON.stringify(payload) });
      }
      ensureDemoSeeded();
      const products = readStore(cfg.STORAGE_KEYS.PRODUCTS, mock.products);
      const categories = readStore(cfg.STORAGE_KEYS.CATEGORIES, mock.categories);
      const cat = categories.find(c => Number(c.id) === Number(payload.category_id));
      const nextId = products.reduce((m, p) => Math.max(m, Number(p.id) || 0), 100) + 1;
      const newProduct = {
        id: nextId,
        category_id: Number(payload.category_id),
        category_name: cat ? cat.name : 'General',
        sku: (payload.sku || `ZYR-${nextId}`).trim().toUpperCase(),
        name: payload.name.trim(),
        slug: slugify(payload.name) + '-' + nextId,
        brand: (payload.brand || cfg.APP_NAME).trim(),
        short_description: (payload.short_description || '').trim(),
        full_description: (payload.full_description || payload.short_description || '').trim(),
        regular_price: Number(payload.regular_price) || 0,
        sale_price: payload.sale_price ? Number(payload.sale_price) : null,
        cost_price: payload.cost_price ? Number(payload.cost_price) : null,
        stock_quantity: Number(payload.stock_quantity) || 0,
        low_stock_threshold: Number(payload.low_stock_threshold) || 5,
        main_image_url: payload.main_image_url || 'assets/images/fashion-sneakers.svg',
        gallery_images: [payload.main_image_url || 'assets/images/fashion-sneakers.svg'],
        badge: payload.badge || 'new',
        is_featured: payload.is_featured ? 1 : 0,
        is_bestseller: payload.is_bestseller ? 1 : 0,
        is_active: payload.is_active !== undefined ? (payload.is_active ? 1 : 0) : 1,
        rating_avg: 5.0,
        rating_count: 1,
        specifications: Array.isArray(payload.specifications) ? payload.specifications : [],
        reviews: [],
        created_at: new Date().toISOString()
      };
      products.unshift(newProduct);
      writeStore(cfg.STORAGE_KEYS.PRODUCTS, products);
      return newProduct;
    },

    async updateProduct(id, payload) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch(`/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
      }
      ensureDemoSeeded();
      const products = readStore(cfg.STORAGE_KEYS.PRODUCTS, mock.products);
      const categories = readStore(cfg.STORAGE_KEYS.CATEGORIES, mock.categories);
      const idx = products.findIndex(p => Number(p.id) === Number(id));
      if (idx === -1) throw new Error('Product not found');
      const cat = categories.find(c => Number(c.id) === Number(payload.category_id || products[idx].category_id));
      products[idx] = {
        ...products[idx],
        ...payload,
        id: Number(id),
        category_id: Number(payload.category_id || products[idx].category_id),
        category_name: cat ? cat.name : products[idx].category_name,
        regular_price: Number(payload.regular_price),
        sale_price: payload.sale_price ? Number(payload.sale_price) : null,
        cost_price: payload.cost_price ? Number(payload.cost_price) : null,
        stock_quantity: Number(payload.stock_quantity) || 0,
        is_featured: payload.is_featured ? 1 : 0,
        is_bestseller: payload.is_bestseller ? 1 : 0,
        is_active: payload.is_active ? 1 : 0,
        updated_at: new Date().toISOString()
      };
      writeStore(cfg.STORAGE_KEYS.PRODUCTS, products);
      return products[idx];
    },

    async deleteProduct(id) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch(`/products/${id}`, { method: 'DELETE' });
      }
      ensureDemoSeeded();
      const products = readStore(cfg.STORAGE_KEYS.PRODUCTS, mock.products);
      const filtered = products.filter(p => Number(p.id) !== Number(id));
      writeStore(cfg.STORAGE_KEYS.PRODUCTS, filtered);
      return { deleted: true, id: Number(id) };
    },

    // ==================== CART & CART ACTIVITY TRACKING ====================
    getCart() {
      return readStore(cfg.STORAGE_KEYS.CART, []);
    },

    async addToCart(productId, qty) {
      const quantity = Math.max(1, Number(qty) || 1);
      const product = await this.getProductById(productId);
      if (!product) throw new Error('Product not found');

      const cart = this.getCart();
      const existing = cart.find(i => Number(i.product_id) === Number(productId));
      const unitPrice = Number(product.sale_price) > 0 ? Number(product.sale_price) : Number(product.regular_price);
      let finalQty = quantity;

      if (existing) {
        existing.quantity += quantity;
        existing.unit_price = unitPrice;
        finalQty = existing.quantity;
      } else {
        cart.push({
          product_id: Number(product.id),
          sku: product.sku,
          name: product.name,
          category_name: product.category_name,
          main_image_url: product.main_image_url,
          unit_price: unitPrice,
          regular_price: Number(product.regular_price),
          quantity
        });
      }
      writeStore(cfg.STORAGE_KEYS.CART, cart);

      // Record live user cart activity for Seller Portal Reports
      ensureDemoSeeded();
      const actor = getActor();
      const cartLogs = readStore(cfg.STORAGE_KEYS.CART_LOGS, mock.cartLogs || []);
      const activeLog = cartLogs.find(l =>
        Number(l.product_id) === Number(product.id) &&
        l.user_email === actor.email &&
        l.cart_status === 'Active in Cart'
      );
      if (activeLog) {
        activeLog.quantity = finalQty;
        activeLog.unit_price = unitPrice;
        activeLog.line_total = unitPrice * finalQty;
        activeLog.added_at = new Date().toISOString();
      } else {
        const nextId = cartLogs.reduce((m, l) => Math.max(m, Number(l.id) || 800), 800) + 1;
        cartLogs.unshift({
          id: nextId,
          user_name: actor.name,
          user_email: actor.email,
          product_id: Number(product.id),
          product_sku: product.sku,
          product_name: product.name,
          category_name: product.category_name,
          unit_price: unitPrice,
          quantity: finalQty,
          line_total: unitPrice * finalQty,
          cart_status: 'Active in Cart',
          added_at: new Date().toISOString()
        });
      }
      writeStore(cfg.STORAGE_KEYS.CART_LOGS, cartLogs);
      return cart;
    },

    updateCartQty(productId, qty) {
      let cart = this.getCart();
      const actor = getActor();
      ensureDemoSeeded();
      const cartLogs = readStore(cfg.STORAGE_KEYS.CART_LOGS, mock.cartLogs || []);
      const activeLog = cartLogs.find(l =>
        Number(l.product_id) === Number(productId) &&
        l.user_email === actor.email &&
        l.cart_status === 'Active in Cart'
      );

      if (Number(qty) <= 0) {
        cart = cart.filter(i => Number(i.product_id) !== Number(productId));
        if (activeLog) activeLog.cart_status = 'Removed';
      } else {
        const item = cart.find(i => Number(i.product_id) === Number(productId));
        if (item) {
          item.quantity = Number(qty);
          if (activeLog) {
            activeLog.quantity = Number(qty);
            activeLog.line_total = Number(activeLog.unit_price) * Number(qty);
          }
        }
      }
      writeStore(cfg.STORAGE_KEYS.CART, cart);
      writeStore(cfg.STORAGE_KEYS.CART_LOGS, cartLogs);
      return cart;
    },

    removeFromCart(productId) {
      const cart = this.getCart().filter(i => Number(i.product_id) !== Number(productId));
      writeStore(cfg.STORAGE_KEYS.CART, cart);

      ensureDemoSeeded();
      const actor = getActor();
      const cartLogs = readStore(cfg.STORAGE_KEYS.CART_LOGS, mock.cartLogs || []);
      cartLogs.forEach(l => {
        if (Number(l.product_id) === Number(productId) && l.user_email === actor.email && l.cart_status === 'Active in Cart') {
          l.cart_status = 'Removed';
        }
      });
      writeStore(cfg.STORAGE_KEYS.CART_LOGS, cartLogs);
      return cart;
    },

    clearCart() {
      writeStore(cfg.STORAGE_KEYS.CART, []);
      return [];
    },

    async getCartActivityLogs() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/reports/cart-items');
      }
      ensureDemoSeeded();
      return readStore(cfg.STORAGE_KEYS.CART_LOGS, mock.cartLogs || []);
    },

    // ==================== WISHLIST & WISHLIST ACTIVITY ====================
    getWishlist() {
      return readStore(cfg.STORAGE_KEYS.WISHLIST, []);
    },

    async toggleWishlist(productId) {
      const id = Number(productId);
      let list = this.getWishlist();
      let added = false;
      if (list.includes(id)) {
        list = list.filter(x => x !== id);
      } else {
        list.push(id);
        added = true;
      }
      writeStore(cfg.STORAGE_KEYS.WISHLIST, list);

      ensureDemoSeeded();
      const actor = getActor();
      let wLogs = readStore(cfg.STORAGE_KEYS.WISHLIST_LOGS, mock.wishlistLogs || []);
      if (added) {
        const product = await this.getProductById(id);
        if (product) {
          const nextId = wLogs.reduce((m, w) => Math.max(m, Number(w.id) || 600), 600) + 1;
          wLogs.unshift({
            id: nextId,
            user_name: actor.name,
            user_email: actor.email,
            product_id: product.id,
            product_sku: product.sku,
            product_name: product.name,
            category_name: product.category_name,
            unit_price: Number(product.sale_price) > 0 ? Number(product.sale_price) : Number(product.regular_price),
            saved_at: new Date().toISOString()
          });
        }
      } else {
        wLogs = wLogs.filter(w => !(Number(w.product_id) === id && w.user_email === actor.email));
      }
      writeStore(cfg.STORAGE_KEYS.WISHLIST_LOGS, wLogs);
      return { wishlist: list, added };
    },

    async getWishlistLogs() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/reports/wishlist-items');
      }
      ensureDemoSeeded();
      return readStore(cfg.STORAGE_KEYS.WISHLIST_LOGS, mock.wishlistLogs || []);
    },

    // ==================== COUPONS ====================
    async validateCoupon(code, subtotal) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/coupons/validate', {
          method: 'POST',
          body: JSON.stringify({ code, subtotal })
        });
      }
      ensureDemoSeeded();
      const coupons = readStore(cfg.STORAGE_KEYS.COUPONS, mock.coupons);
      const found = coupons.find(c => c.code.toUpperCase() === String(code || '').trim().toUpperCase() && Number(c.is_active) === 1);
      if (!found) throw new Error('Invalid or expired coupon code. Try ZYRA10 or SAVE500.');
      if (Number(subtotal) < Number(found.min_order_amount)) {
        throw new Error(`Minimum order of ₹${Number(found.min_order_amount).toLocaleString('en-IN')} required for ${found.code}.`);
      }
      const discount = found.discount_type === 'percentage'
        ? (Number(subtotal) * Number(found.discount_value)) / 100
        : Number(found.discount_value);
      return { coupon: found, discount: Math.min(discount, Number(subtotal)) };
    },

    // ==================== ORDERS & ORDERED PRODUCTS REPORT ====================
    async getOrders() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/orders');
      }
      ensureDemoSeeded();
      return readStore(cfg.STORAGE_KEYS.ORDERS, mock.orders || []);
    },

    async getOrderedProductsReport() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/reports/ordered-products');
      }
      const orders = await this.getOrders();
      const flat = [];
      orders.forEach(o => {
        (o.items || []).forEach(item => {
          flat.push({
            order_id: o.id,
            order_number: o.order_number,
            customer_name: o.customer_name,
            customer_email: o.customer_email,
            customer_phone: o.customer_phone || '',
            shipping_city: o.shipping_city || '',
            product_id: item.product_id,
            product_sku: item.product_sku || 'N/A',
            product_name: item.product_name,
            category_name: item.category_name || 'Marketplace',
            unit_price: Number(item.unit_price) || 0,
            quantity: Number(item.quantity) || 1,
            line_total: Number(item.line_total) || (Number(item.unit_price) * Number(item.quantity)),
            payment_method: o.payment_method,
            payment_status: o.payment_status,
            payment_reference: o.payment_reference || '—',
            order_status: o.order_status,
            ordered_at: o.created_at
          });
        });
      });
      return flat;
    },

    async createOrder(orderPayload) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/orders', { method: 'POST', body: JSON.stringify(orderPayload) });
      }
      ensureDemoSeeded();
      const orders = readStore(cfg.STORAGE_KEYS.ORDERS, mock.orders || []);
      const orderNum = `ZYR-${new Date().getFullYear()}-${String(orders.length + 1001)}`;
      const newOrder = {
        id: Date.now(),
        order_number: orderNum,
        ...orderPayload,
        payment_status: orderPayload.payment_status || (orderPayload.payment_method === 'cod' ? 'pending' : 'paid'),
        payment_reference: orderPayload.payment_reference || (orderPayload.payment_method === 'cod' ? 'COD-ON-DELIVERY' : `TXN-${Date.now().toString().slice(-8)}`),
        order_status: 'confirmed',
        created_at: new Date().toISOString()
      };
      orders.unshift(newOrder);
      writeStore(cfg.STORAGE_KEYS.ORDERS, orders);

      // Mark active cart logs as Converted to Order
      const actor = getActor();
      const cartLogs = readStore(cfg.STORAGE_KEYS.CART_LOGS, mock.cartLogs || []);
      cartLogs.forEach(l => {
        if ((l.user_email === actor.email || l.user_email === orderPayload.customer_email) && l.cart_status === 'Active in Cart') {
          l.cart_status = 'Converted to Order';
        }
      });
      writeStore(cfg.STORAGE_KEYS.CART_LOGS, cartLogs);

      this.clearCart();
      return newOrder;
    },

    async updateOrderStatus(orderId, newStatus) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch(`/orders/${orderId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ order_status: newStatus })
        });
      }
      ensureDemoSeeded();
      const orders = readStore(cfg.STORAGE_KEYS.ORDERS, mock.orders || []);
      const found = orders.find(o => Number(o.id) === Number(orderId));
      if (found) {
        found.order_status = newStatus;
        writeStore(cfg.STORAGE_KEYS.ORDERS, orders);
      }
      return found;
    },

    // ==================== CONTACT MESSAGES ====================
    async getContactMessages() {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/reports/messages');
      }
      ensureDemoSeeded();
      return readStore(cfg.STORAGE_KEYS.MESSAGES, mock.messages || []);
    },

    async submitContactMessage(payload) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/contact', { method: 'POST', body: JSON.stringify(payload) });
      }
      ensureDemoSeeded();
      const messages = readStore(cfg.STORAGE_KEYS.MESSAGES, mock.messages || []);
      const record = {
        id: Date.now(),
        ...payload,
        status: 'unread',
        created_at: new Date().toISOString()
      };
      messages.unshift(record);
      writeStore(cfg.STORAGE_KEYS.MESSAGES, messages);
      return record;
    },

    async updateMessageStatus(id, status) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch(`/contact/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
      }
      ensureDemoSeeded();
      const messages = readStore(cfg.STORAGE_KEYS.MESSAGES, mock.messages || []);
      const found = messages.find(m => Number(m.id) === Number(id));
      if (found) {
        found.status = status;
        writeStore(cfg.STORAGE_KEYS.MESSAGES, messages);
      }
      return found;
    },

    // ==================== PAYMENT GATEWAY & BANK SETTINGS ====================
    async getPaymentSettings() {
      const defaults = global.ZYRAHUB_PAYMENT_DEFAULTS || {
        enabled_methods: { cod: true, card: true, upi: true, bank_transfer: true },
        bank_details: {
          account_holder_name: 'ZyraHub Retail Enterprises Pvt Ltd',
          bank_name: 'HDFC Bank',
          account_number: '50200084917263',
          ifsc_code: 'HDFC0001248',
          branch_name: 'Tech Park Main Branch',
          account_type: 'Current Account',
          swift_code: 'HDFCINBBXXX'
        },
        upi_details: {
          upi_id: 'zyrahub.payments@okhdfcbank',
          merchant_name: 'ZyraHub Marketplace',
          supported_apps: 'Google Pay, PhonePe, Paytm, BHIM UPI'
        },
        card_gateway: {
          provider: 'demo',
          mode: 'TEST',
          public_key: 'rzp_test_replace_with_your_key',
          merchant_label: 'ZyraHub Secure Checkout'
        },
        cod_settings: {
          extra_fee: 0,
          max_order_amount: 2500,
          instructions: 'Pay by cash or UPI to the delivery partner upon receiving your package.'
        }
      };

      if (cfg.DATA_MODE === 'API') {
        try {
          const remote = await apiFetch('/payments/settings');
          return Object.assign({}, defaults, remote);
        } catch (e) {
          return defaults;
        }
      }

      const saved = readStore(cfg.STORAGE_KEYS.PAYMENT_SETTINGS, null);
      if (!saved) return JSON.parse(JSON.stringify(defaults));
      return {
        enabled_methods: Object.assign({}, defaults.enabled_methods, saved.enabled_methods),
        bank_details: Object.assign({}, defaults.bank_details, saved.bank_details),
        upi_details: Object.assign({}, defaults.upi_details, saved.upi_details),
        card_gateway: Object.assign({}, defaults.card_gateway, saved.card_gateway),
        cod_settings: Object.assign({}, defaults.cod_settings, saved.cod_settings)
      };
    },

    async savePaymentSettings(payload) {
      if (cfg.DATA_MODE === 'API') {
        return apiFetch('/payments/settings', {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
      }
      writeStore(cfg.STORAGE_KEYS.PAYMENT_SETTINGS, payload);
      return payload;
    },

    resetPaymentSettings() {
      localStorage.removeItem(cfg.STORAGE_KEYS.PAYMENT_SETTINGS);
      return global.ZYRAHUB_PAYMENT_DEFAULTS;
    }
  };

  global.ZyraHubAPI = ZyraHubAPI;
})(window);
