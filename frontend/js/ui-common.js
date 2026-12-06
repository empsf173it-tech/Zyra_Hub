/**
 * ZyraHub Multi-Category E-Commerce — Shared Layout, Header, Navbar, Footer, Cart Drawer & Product Card Renderer
 */
(function (global) {
  'use strict';

  const cfg = global.ZYRAHUB_CONFIG;
  const api = global.ZyraHubAPI;

  const ZyraHubUI = {
    formatPrice(amount) {
      const num = Number(amount) || 0;
      return `${cfg.CURRENCY.symbol}${num.toLocaleString(cfg.CURRENCY.locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`;
    },

    renderStars(rating) {
      const r = Math.round((Number(rating) || 0) * 2) / 2;
      let html = '';
      for (let i = 1; i <= 5; i++) {
        if (r >= i) html += '<i class="fa-solid fa-star"></i>';
        else if (r >= i - 0.5) html += '<i class="fa-solid fa-star-half-stroke"></i>';
        else html += '<i class="fa-regular fa-star"></i>';
      }
      return html;
    },

    escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    showToast(message, type) {
      let container = document.getElementById('nmToastContainer');
      if (!container) {
        container = document.createElement('div');
        container.id = 'nmToastContainer';
        container.className = 'nm-toast-container';
        document.body.appendChild(container);
      }
      const icon = type === 'error'
        ? '<i class="fa-solid fa-circle-exclamation text-danger"></i>'
        : '<i class="fa-solid fa-circle-check text-brand"></i>';
      const toast = document.createElement('div');
      toast.className = 'nm-toast';
      toast.innerHTML = `${icon}<span>${this.escapeHtml(message)}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(30px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 2800);
    },

    getEffectivePrice(product) {
      return Number(product.sale_price) > 0 ? Number(product.sale_price) : Number(product.regular_price);
    },

    getDiscountPercent(product) {
      const reg = Number(product.regular_price) || 0;
      const sale = Number(product.sale_price) || 0;
      if (sale > 0 && reg > sale) {
        return Math.round(((reg - sale) / reg) * 100);
      }
      return 0;
    },

    renderProductCard(product) {
      const wishlist = api.getWishlist();
      const isWished = wishlist.includes(Number(product.id));
      const effectivePrice = this.getEffectivePrice(product);
      const discountPct = this.getDiscountPercent(product);

      let ribbonHtml = '';
      if (product.badge && product.badge !== 'none') {
        const label = product.badge === 'sale' && discountPct > 0 ? `-${discountPct}%` : product.badge.toUpperCase();
        ribbonHtml = `<span class="product-ribbon ribbon-${this.escapeHtml(product.badge)}">${this.escapeHtml(label)}</span>`;
      }

      const oldPriceHtml = discountPct > 0
        ? `<span class="price-old">${this.formatPrice(product.regular_price)}</span>`
        : '';

      const stockBadge = Number(product.stock_quantity) > 0
        ? ''
        : '<span class="badge bg-secondary ms-1">Out of Stock</span>';

      return `
        <div class="product-card">
          <div class="product-img-wrap">
            ${ribbonHtml}
            <img src="${this.escapeHtml(product.main_image_url)}" alt="${this.escapeHtml(product.name)}" loading="lazy"
                 onerror="this.src='assets/images/fashion-sneakers.svg'">
            <div class="product-quick-overlay">
              <button type="button" class="quick-circle-btn" title="Quick View" onclick="ZyraHubUI.openQuickView(${product.id})">
                <i class="fa-solid fa-eye"></i>
              </button>
              <button type="button" class="quick-circle-btn ${isWished ? 'wishlisted' : ''}" title="Toggle Wishlist"
                      onclick="ZyraHubUI.handleToggleWishlist(${product.id}, this)">
                <i class="fa-${isWished ? 'solid' : 'regular'} fa-heart"></i>
              </button>
              <a href="product.html?id=${product.id}" class="quick-circle-btn" title="View Full Details">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>
          <div class="product-card-body">
            <div class="product-category-label">${this.escapeHtml(product.category_name || 'Marketplace')} ${stockBadge}</div>
            <a href="product.html?id=${product.id}" class="product-title">${this.escapeHtml(product.name)}</a>
            <div class="product-price-row">
              ${oldPriceHtml}
              <span class="price-current">${this.formatPrice(effectivePrice)}</span>
            </div>
            <div class="star-rating mb-2">
              ${this.renderStars(product.rating_avg)}
              <span class="text-muted ms-1">(${product.rating_count || 0})</span>
            </div>
            <div class="product-card-footer">
              <button type="button" class="btn btn-brand btn-sm rounded-pill flex-grow-1"
                      ${Number(product.stock_quantity) <= 0 ? 'disabled' : ''}
                      onclick="ZyraHubUI.handleAddToCart(${product.id})">
                <i class="fa-solid fa-cart-plus me-1"></i> Add To Cart
              </button>
              <button type="button" class="btn btn-light btn-sm rounded-circle border"
                      title="Save to Wishlist" onclick="ZyraHubUI.handleToggleWishlist(${product.id}, this)">
                <i class="fa-${isWished ? 'solid text-danger' : 'regular'} fa-heart"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    },

    async renderLayout(activePage) {
      const categories = await api.getCategories();
      const products = await api.getProducts();
      const countByCat = {};
      products.forEach(p => {
        countByCat[p.category_id] = (countByCat[p.category_id] || 0) + 1;
      });

      const headerEl = document.getElementById('nm-header-slot');
      if (headerEl) {
        const catOptions = categories.map(c =>
          `<option value="${c.id}">${this.escapeHtml(c.name)}</option>`
        ).join('');

        const catMenuItems = categories.map(c => `
          <li>
            <a class="dropdown-item" href="shop.html?category=${c.id}">
              <span><i class="${this.escapeHtml(c.icon_class || 'fa-solid fa-tag')} text-brand me-2"></i>${this.escapeHtml(c.name)}</span>
              <span class="badge rounded-pill bg-light text-dark border">${countByCat[c.id] || 0}</span>
            </a>
          </li>
        `).join('');

        const isActive = (page) => activePage === page ? 'active' : '';

        const currentUser = api.getCurrentUser();
        const topAuthHtml = currentUser
          ? `<span class="fw-semibold text-dark"><i class="fa-solid fa-circle-user text-brand me-1"></i>${this.escapeHtml(currentUser.full_name)}</span>
             <a href="#" id="topLogoutLink" class="text-danger small fw-semibold">(Sign Out)</a>`
          : `<a href="#" data-bs-toggle="modal" data-bs-target="#nmAuthModal" class="fw-semibold"><i class="fa-regular fa-user text-brand me-1"></i>Sign In / Register</a>`;

        headerEl.innerHTML = `
          <!-- Top Utility Bar -->
          <div class="nm-topbar py-2 d-none d-lg-block">
            <div class="container">
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center gap-3">
                  <a href="contact.html"><i class="fa-regular fa-circle-question me-1"></i>Help</a>
                  <span>/</span>
                  <a href="contact.html">Support</a>
                  <span>/</span>
                  <a href="contact.html">Contact</a>
                  <span class="ms-2"><i class="fa-solid fa-phone text-brand me-1"></i>Call Us: <strong>${cfg.STORE_CONTACT.phone}</strong></span>
                </div>
                <div class="d-flex align-items-center gap-3">
                  <span class="mode-status-pill" title="Ready to connect SQL DB in backend/.env">
                    <span class="dot"></span>
                    ${cfg.DATA_MODE === 'DEMO' ? 'Demo Mode (DB Ready)' : 'Live Database API'}
                  </span>
                  ${topAuthHtml}
                  <a href="admin.html" class="fw-semibold text-brand"><i class="fa-solid fa-chart-line me-1"></i>Seller Portal</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Middle Brand & Search Bar -->
          <div class="nm-middle-header">
            <div class="container">
              <div class="row align-items-center gy-3">
                <div class="col-lg-3 col-6">
                  <a href="index.html" class="brand-logo">
                    <img src="${cfg.LOGO_URL}" alt="${cfg.APP_NAME} Logo" class="brand-logo-img">
                    <span>
                      <span class="brand-logo-text">Zyra<span class="brand-wordmark-hub">Hub</span></span>
                      <span class="brand-logo-sub">Multi-Category Store</span>
                    </span>
                  </a>
                </div>
                <div class="col-lg-5 col-12 order-3 order-lg-2">
                  <form class="nm-search-wrap" id="globalSearchForm">
                    <input type="text" id="globalSearchInput" placeholder="Search fashion, home, beauty, tech, sports, SKU...">
                    <select id="globalSearchCategory" aria-label="Filter by department">
                      <option value="all">All Departments</option>
                      ${catOptions}
                    </select>
                    <button type="submit" aria-label="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
                  </form>
                </div>
                <div class="col-lg-4 col-6 order-2 order-lg-3">
                  <div class="d-flex align-items-center justify-content-end gap-2">
                    <button type="button" class="header-action-btn" data-bs-toggle="modal" data-bs-target="#nmAuthModal" title="${currentUser ? 'Account: ' + this.escapeHtml(currentUser.full_name) : 'Sign In / Register'}">
                      <i class="fa-${currentUser ? 'solid text-success' : 'regular'} fa-user"></i>
                      <span class="d-none d-xl-inline text-truncate" style="max-width:95px;">${currentUser ? this.escapeHtml(currentUser.full_name.split(' ')[0]) : 'Sign In'}</span>
                    </button>
                    <a href="wishlist.html" class="header-action-btn" title="Wishlist">
                      <i class="fa-regular fa-heart"></i>
                      <span class="header-action-badge" id="headerWishlistCount">0</span>
                    </a>
                    <button type="button" class="header-action-btn" data-bs-toggle="offcanvas" data-bs-target="#nmCartDrawer" title="Shopping Cart">
                      <i class="fa-solid fa-cart-shopping text-brand"></i>
                      <span class="d-none d-sm-inline" id="headerCartTotal">$0.00</span>
                      <span class="header-action-badge" id="headerCartCount">0</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Primary Brand Navigation Bar -->
          <nav class="navbar navbar-expand-lg nm-navbar p-0">
            <div class="container">
              <div class="dropdown d-none d-lg-block" style="width: 270px;">
                <button class="nm-cat-toggle dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <span><i class="fa-solid fa-bars me-2"></i>All Departments</span>
                </button>
                <ul class="dropdown-menu nm-cat-menu w-100 mt-0">
                  <li>
                    <a class="dropdown-item fw-semibold" href="shop.html">
                      <span><i class="fa-solid fa-border-all text-brand me-2"></i>All Products</span>
                      <span class="badge rounded-pill bg-brand text-white">${products.length}</span>
                    </a>
                  </li>
                  ${catMenuItems}
                </ul>
              </div>

              <a class="navbar-brand text-white fw-bold d-lg-none py-3" href="index.html">Menu</a>
              <button class="navbar-toggler border-white text-white my-2" type="button" data-bs-toggle="collapse" data-bs-target="#nmMainNav">
                <i class="fa-solid fa-bars"></i>
              </button>

              <div class="collapse navbar-collapse" id="nmMainNav">
                <ul class="navbar-nav nm-nav-links mx-auto justify-content-center align-items-lg-center">
                  <li class="nav-item"><a class="nav-link ${isActive('home')}" href="index.html">Home</a></li>
                  <li class="nav-item"><a class="nav-link ${isActive('shop')}" href="shop.html">Shop All</a></li>
                  <li class="nav-item"><a class="nav-link ${isActive('product')}" href="product.html?id=101">Product Details</a></li>
                  <li class="nav-item"><a class="nav-link ${isActive('cart')}" href="cart.html">Cart</a></li>
                  <li class="nav-item"><a class="nav-link ${isActive('checkout')}" href="checkout.html">Checkout</a></li>
                  <li class="nav-item"><a class="nav-link ${isActive('contact')}" href="contact.html">Contact</a></li>
                </ul>
                <a href="tel:+01234567890" class="nav-phone-cta d-none d-xl-inline-flex">
                  <i class="fa-solid fa-mobile-screen-button"></i> ${cfg.STORE_CONTACT.phone}
                </a>
              </div>
            </div>
          </nav>
        `;

        const searchForm = document.getElementById('globalSearchForm');
        if (searchForm) {
          searchForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const q = document.getElementById('globalSearchInput').value.trim();
            const cat = document.getElementById('globalSearchCategory').value;
            if (q) {
              await api.logSearch(q, cat);
            }
            const params = new URLSearchParams();
            if (q) params.set('search', q);
            if (cat && cat !== 'all') params.set('category', cat);
            window.location.href = `shop.html${params.toString() ? '?' + params.toString() : ''}`;
          });
        }

        const topLogout = document.getElementById('topLogoutLink');
        if (topLogout) {
          topLogout.addEventListener('click', async (e) => {
            e.preventDefault();
            await api.logoutUser();
            this.showToast('Signed out successfully');
            window.location.reload();
          });
        }
      }

      const footerEl = document.getElementById('nm-footer-slot');
      if (footerEl) {
        footerEl.innerHTML = `
          <footer class="nm-footer">
            <div class="container">
              <div class="footer-contact-cards">
                <div class="row g-3">
                  <div class="col-md-6 col-xl-3">
                    <div class="footer-contact-tile">
                      <span class="icon-box"><i class="fa-solid fa-location-dot"></i></span>
                      <div>
                        <h6 class="text-white mb-1">Address</h6>
                        <small>${cfg.STORE_CONTACT.address}</small>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6 col-xl-3">
                    <div class="footer-contact-tile">
                      <span class="icon-box"><i class="fa-solid fa-envelope"></i></span>
                      <div>
                        <h6 class="text-white mb-1">Mail Us</h6>
                        <small>${cfg.STORE_CONTACT.email}</small>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6 col-xl-3">
                    <div class="footer-contact-tile">
                      <span class="icon-box"><i class="fa-solid fa-phone"></i></span>
                      <div>
                        <h6 class="text-white mb-1">Telephone</h6>
                        <small>${cfg.STORE_CONTACT.phone}</small>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6 col-xl-3">
                    <div class="footer-contact-tile">
                      <span class="icon-box"><i class="fa-solid fa-database"></i></span>
                      <div>
                        <h6 class="text-white mb-1">Backend Ready</h6>
                        <small>14-Table SQL Schema Included</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="row g-4 py-5">
                <div class="col-lg-4 col-md-6">
                  <h5>Newsletter</h5>
                  <p class="small mb-3">Subscribe for seasonal arrivals across fashion, home, beauty &amp; more (use code <strong>ZYRA10</strong> for 10% off).</p>
                  <form id="footerNewsletterForm" class="input-group">
                    <input type="email" class="form-control rounded-start-pill border-0" placeholder="Enter your email" required>
                    <button class="btn btn-brand rounded-end-pill px-4" type="submit">Sign Up</button>
                  </form>
                </div>
                <div class="col-lg-2 col-md-6">
                  <h5>Customer Care</h5>
                  <ul class="footer-link-list">
                    <li><a href="contact.html">Contact Us</a></li>
                    <li><a href="cart.html">Shopping Cart</a></li>
                    <li><a href="checkout.html">Checkout</a></li>
                    <li><a href="wishlist.html">My Wishlist</a></li>
                  </ul>
                </div>
                <div class="col-lg-3 col-md-6">
                  <h5>Shop Departments</h5>
                  <ul class="footer-link-list">
                    ${categories.slice(0, 6).map(c => `<li><a href="shop.html?category=${c.id}">${this.escapeHtml(c.name)}</a></li>`).join('')}
                  </ul>
                </div>
                <div class="col-lg-3 col-md-6">
                  <h5>Seller &amp; Admin Tools</h5>
                  <ul class="footer-link-list">
                    <li><a href="admin.html"><i class="fa-solid fa-upload text-brand me-2"></i>Upload New Products</a></li>
                    <li><a href="admin.html#price-list"><i class="fa-solid fa-table-list text-brand me-2"></i>Manage Price List</a></li>
                    <li><a href="admin.html#db-status"><i class="fa-solid fa-server text-brand me-2"></i>Database Connection Guide</a></li>
                    <li><a href="shop.html"><i class="fa-solid fa-store text-brand me-2"></i>Browse Full Marketplace</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="footer-bottom">
              <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
                <span>&copy; ${new Date().getFullYear()} <strong class="text-brand">${cfg.APP_NAME}</strong> Multi-Category Marketplace. Ready for SQL Backend Integration.</span>
                <div class="d-flex align-items-center gap-3 fs-5 text-secondary">
                  <i class="fa-brands fa-cc-visa"></i>
                  <i class="fa-brands fa-cc-mastercard"></i>
                  <i class="fa-brands fa-cc-paypal"></i>
                  <i class="fa-brands fa-cc-amex"></i>
                </div>
              </div>
            </div>
          </footer>

          <!-- Slide-Out Shopping Cart Offcanvas -->
          <div class="offcanvas offcanvas-end" tabindex="-1" id="nmCartDrawer" aria-labelledby="nmCartDrawerLabel">
            <div class="offcanvas-header border-bottom">
              <h5 class="offcanvas-title fw-bold" id="nmCartDrawerLabel">
                <i class="fa-solid fa-cart-shopping text-brand me-2"></i>Your Shopping Cart
              </h5>
              <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body d-flex flex-column p-0">
              <div id="cartDrawerItems" class="flex-grow-1 overflow-auto p-3"></div>
              <div class="border-top p-3 bg-light">
                <div class="d-flex justify-content-between mb-2">
                  <span class="text-muted">Subtotal</span>
                  <strong id="cartDrawerSubtotal" class="fs-5 text-brand">$0.00</strong>
                </div>
                <p class="small text-muted mb-3">Free shipping on orders over ${this.formatPrice(cfg.FREE_SHIPPING_THRESHOLD)}.</p>
                <div class="d-grid gap-2">
                  <a href="checkout.html" class="btn btn-brand rounded-pill">Proceed to Checkout</a>
                  <a href="cart.html" class="btn btn-outline-secondary rounded-pill btn-sm">View Full Cart</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick View Modal -->
          <div class="modal fade" id="nmQuickViewModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
              <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                <div class="modal-header border-0 pb-0">
                  <span class="badge bg-brand-surface text-brand fw-semibold">Quick Preview</span>
                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4" id="quickViewModalBody"></div>
              </div>
            </div>
          </div>

          <!-- Customer / Seller Sign In Modal (Logs into Seller Portal Users Report) -->
          <div class="modal fade" id="nmAuthModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
              <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                <div class="modal-header bg-brand text-white border-0">
                  <h5 class="modal-title fw-bold"><i class="fa-solid fa-user-circle me-2"></i>ZyraHub Account Sign In</h5>
                  <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4" id="nmAuthModalBody"></div>
              </div>
            </div>
          </div>
        `;

        const authBody = document.getElementById('nmAuthModalBody');
        const activeUser = api.getCurrentUser();
        if (authBody) {
          if (activeUser) {
            authBody.innerHTML = `
              <div class="text-center py-2">
                <div class="mb-3"><i class="fa-solid fa-circle-user fa-4x text-brand"></i></div>
                <h5 class="fw-bold mb-1">${this.escapeHtml(activeUser.full_name)}</h5>
                <div class="small text-muted mb-1">${this.escapeHtml(activeUser.email)}</div>
                <span class="badge bg-success-subtle text-success rounded-pill px-3 mb-4">Signed In (${this.escapeHtml(activeUser.role)})</span>
                <p class="small text-muted mb-4">Your searches, cart additions, wishlist saves, and orders are tracked under this account and visible in the Seller Portal Reports.</p>
                <div class="d-grid gap-2">
                  <a href="admin.html#reports" class="btn btn-brand rounded-pill">View Seller Analytics &amp; Reports</a>
                  <button type="button" id="modalSignOutBtn" class="btn btn-outline-danger rounded-pill">Sign Out</button>
                </div>
              </div>
            `;
            document.getElementById('modalSignOutBtn').addEventListener('click', async () => {
              await api.logoutUser();
              window.location.reload();
            });
          } else {
            authBody.innerHTML = `
              <p class="small text-muted mb-3">Sign in as a customer or seller. Your login session, searched items, cart additions, and orders will appear live in the <strong>Seller Portal Reports</strong>.</p>
              <form id="nmQuickLoginForm">
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Full Name *</label>
                  <input type="text" class="form-control" id="authFullName" required placeholder="e.g., Alex Morgan">
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Email Address *</label>
                  <input type="email" class="form-control" id="authEmail" required placeholder="alex@example.com">
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Phone (Optional)</label>
                  <input type="tel" class="form-control" id="authPhone" placeholder="+1 555-019-2834">
                </div>
                <div class="mb-4">
                  <label class="form-label small fw-semibold">Account Role</label>
                  <select class="form-select" id="authRole">
                    <option value="customer">Customer Shopper</option>
                    <option value="admin">Store Seller / Admin</option>
                  </select>
                </div>
                <button type="submit" class="btn btn-brand rounded-pill w-100 py-2">
                  <i class="fa-solid fa-right-to-bracket me-2"></i>Sign In to ZyraHub
                </button>
              </form>
            `;
            document.getElementById('nmQuickLoginForm').addEventListener('submit', async (e) => {
              e.preventDefault();
              await api.loginUser({
                full_name: document.getElementById('authFullName').value,
                email: document.getElementById('authEmail').value,
                phone: document.getElementById('authPhone').value,
                role: document.getElementById('authRole').value
              });
              this.showToast('Signed in! Session logged in Seller Reports.');
              setTimeout(() => window.location.reload(), 450);
            });
          }
        }

        const newsForm = document.getElementById('footerNewsletterForm');
        if (newsForm) {
          newsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsForm.reset();
            this.showToast('Subscribed! Use promo code ZYRA10 for 10% off your order.');
          });
        }
      }

      this.syncHeaderBadges();
    },

    syncHeaderBadges() {
      const cart = api.getCart();
      const wishlist = api.getWishlist();
      const totalQty = cart.reduce((sum, item) => sum + Number(item.quantity), 0);
      const subtotal = cart.reduce((sum, item) => sum + (Number(item.unit_price) * Number(item.quantity)), 0);

      const cartCountEl = document.getElementById('headerCartCount');
      const cartTotalEl = document.getElementById('headerCartTotal');
      const wishCountEl = document.getElementById('headerWishlistCount');

      if (cartCountEl) cartCountEl.textContent = totalQty;
      if (cartTotalEl) cartTotalEl.textContent = this.formatPrice(subtotal);
      if (wishCountEl) wishCountEl.textContent = wishlist.length;

      this.renderCartDrawer();
    },

    renderCartDrawer() {
      const body = document.getElementById('cartDrawerItems');
      const subEl = document.getElementById('cartDrawerSubtotal');
      if (!body) return;

      const cart = api.getCart();
      if (!cart.length) {
        body.innerHTML = `
          <div class="text-center py-5 text-muted">
            <i class="fa-solid fa-cart-arrow-down fa-3x mb-3 opacity-50"></i>
            <p class="mb-3">Your cart is currently empty.</p>
            <a href="shop.html" class="btn btn-brand btn-sm rounded-pill px-4">Start Shopping</a>
          </div>
        `;
        if (subEl) subEl.textContent = this.formatPrice(0);
        return;
      }

      let subtotal = 0;
      body.innerHTML = cart.map(item => {
        const lineTotal = Number(item.unit_price) * Number(item.quantity);
        subtotal += lineTotal;
        return `
          <div class="d-flex align-items-center gap-3 pb-3 mb-3 border-bottom">
            <img src="${this.escapeHtml(item.main_image_url)}" alt="${this.escapeHtml(item.name)}"
                 style="width:62px;height:62px;object-fit:contain;background:#f7f8fa;border-radius:8px;padding:6px;"
                 onerror="this.src='assets/images/fashion-sneakers.svg'">
            <div class="flex-grow-1 min-w-0">
              <a href="product.html?id=${item.product_id}" class="fw-semibold small d-block text-truncate">${this.escapeHtml(item.name)}</a>
              <div class="text-brand fw-bold small">${this.formatPrice(item.unit_price)}</div>
              <div class="d-flex align-items-center gap-2 mt-1">
                <button class="btn btn-light btn-sm border py-0 px-2" onclick="ZyraHubUI.handleDrawerQty(${item.product_id}, ${item.quantity - 1})">-</button>
                <span class="small fw-semibold">${item.quantity}</span>
                <button class="btn btn-light btn-sm border py-0 px-2" onclick="ZyraHubUI.handleDrawerQty(${item.product_id}, ${item.quantity + 1})">+</button>
              </div>
            </div>
            <button class="btn btn-sm text-danger" title="Remove" onclick="ZyraHubUI.handleDrawerRemove(${item.product_id})">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        `;
      }).join('');

      if (subEl) subEl.textContent = this.formatPrice(subtotal);
    },

    async handleAddToCart(productId, qty) {
      try {
        await api.addToCart(productId, qty || 1);
        this.syncHeaderBadges();
        this.showToast('Added to shopping cart!');
        if (typeof global.onZyraHubCartUpdated === 'function') global.onZyraHubCartUpdated();
      } catch (err) {
        this.showToast(err.message || 'Could not add item', 'error');
      }
    },

    handleDrawerQty(productId, newQty) {
      api.updateCartQty(productId, newQty);
      this.syncHeaderBadges();
      if (typeof global.onZyraHubCartUpdated === 'function') global.onZyraHubCartUpdated();
    },

    handleDrawerRemove(productId) {
      api.removeFromCart(productId);
      this.syncHeaderBadges();
      this.showToast('Item removed from cart');
      if (typeof global.onZyraHubCartUpdated === 'function') global.onZyraHubCartUpdated();
    },

    async handleToggleWishlist(productId, btnEl) {
      const res = await api.toggleWishlist(productId);
      this.syncHeaderBadges();
      if (btnEl) {
        const icon = btnEl.querySelector('i');
        if (res.added) {
          btnEl.classList.add('wishlisted');
          if (icon) icon.className = 'fa-solid fa-heart text-danger';
        } else {
          btnEl.classList.remove('wishlisted');
          if (icon) icon.className = 'fa-regular fa-heart';
        }
      }
      this.showToast(res.added ? 'Saved to wishlist!' : 'Removed from wishlist');
      if (typeof global.onZyraHubWishlistUpdated === 'function') global.onZyraHubWishlistUpdated();
    },

    async openQuickView(productId) {
      const product = await api.getProductById(productId);
      if (!product) return;
      const body = document.getElementById('quickViewModalBody');
      const effective = this.getEffectivePrice(product);
      const disc = this.getDiscountPercent(product);
      body.innerHTML = `
        <div class="row g-4 align-items-center">
          <div class="col-md-5">
            <div class="bg-brand-surface rounded-3 p-4 text-center">
              <img src="${this.escapeHtml(product.main_image_url)}" alt="${this.escapeHtml(product.name)}"
                   class="img-fluid" style="max-height:240px;object-fit:contain;"
                   onerror="this.src='assets/images/fashion-sneakers.svg'">
            </div>
          </div>
          <div class="col-md-7">
            <span class="badge bg-light text-dark border mb-2">${this.escapeHtml(product.category_name)}</span>
            <span class="badge bg-light text-muted border mb-2 ms-1">SKU: ${this.escapeHtml(product.sku)}</span>
            <h4 class="fw-bold mb-2">${this.escapeHtml(product.name)}</h4>
            <div class="star-rating mb-2">
              ${this.renderStars(product.rating_avg)}
              <span class="text-muted small ms-1">${product.rating_avg} (${product.rating_count} reviews)</span>
            </div>
            <div class="d-flex align-items-baseline gap-2 mb-3">
              <span class="fs-4 fw-bold text-brand">${this.formatPrice(effective)}</span>
              ${disc > 0 ? `<span class="text-muted text-decoration-line-through">${this.formatPrice(product.regular_price)}</span>
                <span class="badge bg-danger">Save ${disc}%</span>` : ''}
            </div>
            <p class="text-muted small mb-3">${this.escapeHtml(product.short_description)}</p>
            <p class="small mb-3">
              <strong>Availability:</strong>
              ${Number(product.stock_quantity) > 0
          ? `<span class="text-success fw-semibold">In Stock (${product.stock_quantity} units)</span>`
          : `<span class="text-danger fw-semibold">Out of Stock</span>`}
            </p>
            <div class="d-flex flex-wrap gap-2">
              <button class="btn btn-brand rounded-pill px-4" onclick="ZyraHubUI.handleAddToCart(${product.id})"
                      ${Number(product.stock_quantity) <= 0 ? 'disabled' : ''}>
                <i class="fa-solid fa-cart-plus me-2"></i>Add to Cart
              </button>
              <a href="product.html?id=${product.id}" class="btn btn-outline-secondary rounded-pill px-4">
                Full Specs &amp; Details
              </a>
            </div>
          </div>
        </div>
      `;
      const modal = new bootstrap.Modal(document.getElementById('nmQuickViewModal'));
      modal.show();
    }
  };

  global.ZyraHubUI = ZyraHubUI;
})(window);
