/**
 * ZyraHub Self-Contained Interactive UI Engine & Crisp Inline SVG Icon Pack
 *
 * Powers Dropdowns, Modals, Offcanvas Drawers, Tabs/Pills, Carousels, Mobile Nav,
 * AND renders crisp vector SVG icons locally for every `fa-*` icon class so the
 * site works 100% cleanly even without external CDN access.
 */
(function (global) {
  'use strict';

  // ==================== 1. CRISP LOCAL SVG ICON PACK ====================
  const ICON_PATHS = {
    'fa-bag-shopping': '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    'fa-cart-shopping': '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    'fa-cart-plus': '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/><line x1="14" y1="9" x2="14" y2="15"/><line x1="11" y1="12" x2="17" y2="12"/>',
    'fa-cart-arrow-down': '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    'fa-magnifying-glass': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    'fa-heart': '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    'fa-user': '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'fa-circle-user': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M6.168 18.849A4 4 0 0 1 10 16h4a4 4 0 0 1 3.834 2.855"/>',
    'fa-user-circle': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M6.168 18.849A4 4 0 0 1 10 16h4a4 4 0 0 1 3.834 2.855"/>',
    'fa-users': '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'fa-bars': '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    'fa-phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'fa-mobile-screen-button': '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    'fa-envelope': '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>',
    'fa-envelope-open-text': '<path d="M21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9"/><path d="M21 10l-9-6-9 6"/><line x1="8" y1="14" x2="16" y2="14"/><line x1="8" y1="17" x2="13" y2="17"/>',
    'fa-location-dot': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    'fa-database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    'fa-server': '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    'fa-star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    'fa-star-half-stroke': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    'fa-chevron-left': '<polyline points="15 18 9 12 15 6"/>',
    'fa-chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    'fa-arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    'fa-arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    'fa-arrow-up-right-from-square': '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    'fa-eye': '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    'fa-eye-slash': '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
    'fa-user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>',
    'fa-key': '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    'fa-plus': '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    'fa-plus-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
    'fa-cloud-arrow-up': '<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',
    'fa-upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    'fa-rotate-left': '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    'fa-truck': '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    'fa-truck-fast': '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    'fa-headset': '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    'fa-gift': '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    'fa-shield-halved': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    'fa-store': '<path d="M3 9l2-5h14l2 5"/><path d="M3 9v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9"/><line x1="3" y1="9" x2="21" y2="9"/>',
    'fa-chart-line': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    'fa-file-excel': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="19"/><line x1="15" y1="13" x2="9" y2="19"/>',
    'fa-calendar-days': '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    'fa-download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    'fa-filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    'fa-check-double': '<polyline points="18 6 7 17 2 12"/><polyline points="22 10 13 19 11 17"/>',
    'fa-table-list': '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>',
    'fa-grip': '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    'fa-border-all': '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="12" y1="3" x2="12" y2="21"/>',
    'fa-shirt': '<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    'fa-couch': '<path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 11h20v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/><line x1="5" y1="19" x2="5" y2="21"/><line x1="19" y1="19" x2="19" y2="21"/>',
    'fa-laptop': '<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/>',
    'fa-wand-magic-sparkles': '<path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8L19 13"/><path d="M15 9h0"/><path d="M17.8 6.2L19 5"/><path d="M3 21l9-9"/><path d="M12.2 6.2L11 5"/>',
    'fa-dumbbell': '<line x1="6.5" y1="12" x2="17.5" y2="12"/><rect x="3" y="8" width="3.5" height="8" rx="1"/><rect x="17.5" y="8" width="3.5" height="8" rx="1"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>',
    'fa-clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'fa-book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    'fa-gamepad': '<rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/>',
    'fa-basket-shopping': '<path d="M5 11l4-7"/><path d="M19 11l-4-7"/><path d="M2 11h20"/><path d="M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.6-7.4"/><path d="M9 11v5"/><path d="M15 11v5"/>',
    'fa-building-columns': '<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    'fa-credit-card': '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
    'fa-wallet': '<path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 14h.01"/><path d="M4 7V5a2 2 0 0 1 2-2h11v4"/>',
    'fa-money-bill-wave': '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    'fa-copy': '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    'fa-qrcode': '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/><rect x="19" y="19" width="2" height="2"/>',
    'fa-sliders': '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    'fa-tag': '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    'fa-tags': '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    'fa-boxes-stacked': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    'fa-box-open': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
    'fa-pen': '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    'fa-trash': '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    'fa-trash-can': '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    'fa-xmark': '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    'fa-lock': '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'fa-paper-plane': '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    'fa-floppy-disk': '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    'fa-right-to-bracket': '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
    'fa-circle-check': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'fa-check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'fa-circle-exclamation': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'fa-circle-question': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'fa-circle': '<circle cx="12" cy="12" r="8" fill="currentColor"/>',
    'fa-cc-visa': '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
    'fa-cc-mastercard': '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="10" cy="12" r="3"/><circle cx="14" cy="12" r="3"/>',
    'fa-cc-paypal': '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="14" x2="14" y2="14"/>',
    'fa-cc-amex': '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="10" x2="18" y2="10"/>'
  };

  function hydrateIcons(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const nodes = scope.querySelectorAll('i[class*="fa-"]');
    nodes.forEach(el => {
      if (el.dataset.nmIconReady === '1') return;
      const classes = Array.from(el.classList);
      const isSolid = classes.includes('fa-solid');
      const iconKey = classes.find(c => ICON_PATHS[c]);
      if (!iconKey) return;

      const fillAttr = (iconKey === 'fa-star' && isSolid) || (iconKey === 'fa-heart' && isSolid) || iconKey === 'fa-circle'
        ? 'currentColor'
        : 'none';
      const svg = `<svg class="nm-svg-icon" viewBox="0 0 24 24" fill="${fillAttr}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[iconKey]}</svg>`;
      el.innerHTML = svg;
      el.style.fontStyle = 'normal';
      el.style.display = 'inline-flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
      el.dataset.nmIconReady = '1';
    });
  }

  // ==================== 2. INTERACTIVE COMPONENTS ENGINE ====================
  let backdropEl = null;

  function showBackdrop(onClick) {
    removeBackdrop();
    backdropEl = document.createElement('div');
    backdropEl.className = 'nm-backdrop';
    backdropEl.addEventListener('click', onClick);
    document.body.appendChild(backdropEl);
  }

  function removeBackdrop() {
    if (backdropEl) {
      backdropEl.remove();
      backdropEl = null;
    }
  }

  function closeAllDropdowns(exceptMenu) {
    document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
      if (menu !== exceptMenu) menu.classList.remove('show');
    });
  }

  function openModalEl(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('show');
    modalEl.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModalEl(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('show');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openOffcanvasEl(el) {
    if (!el) return;
    el.classList.add('show');
    showBackdrop(() => closeOffcanvasEl(el));
    document.body.style.overflow = 'hidden';
  }

  function closeOffcanvasEl(el) {
    if (!el) return;
    el.classList.remove('show');
    removeBackdrop();
    document.body.style.overflow = '';
  }

  function activateTabButton(btn) {
    if (!btn) return;
    const targetSelector = btn.getAttribute('data-bs-target') || btn.getAttribute('href');
    const navList = btn.closest('.nav');
    if (navList) {
      navList.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    }
    btn.classList.add('active');

    if (targetSelector) {
      const targetPane = document.querySelector(targetSelector);
      if (targetPane && targetPane.parentElement) {
        Array.from(targetPane.parentElement.children).forEach(pane => {
          pane.classList.remove('active', 'show');
        });
        targetPane.classList.add('active', 'show');
      }
    }
  }

  // Carousel Controller
  function moveCarousel(carouselEl, dirOrIndex) {
    if (!carouselEl) return;
    const items = Array.from(carouselEl.querySelectorAll('.carousel-item'));
    const indicators = Array.from(carouselEl.querySelectorAll('.carousel-indicators button'));
    if (!items.length) return;
    const currentIdx = Math.max(0, items.findIndex(i => i.classList.contains('active')));
    let nextIdx = currentIdx;

    if (typeof dirOrIndex === 'number') {
      nextIdx = dirOrIndex;
    } else if (dirOrIndex === 'prev') {
      nextIdx = (currentIdx - 1 + items.length) % items.length;
    } else {
      nextIdx = (currentIdx + 1) % items.length;
    }

    items.forEach((item, idx) => item.classList.toggle('active', idx === nextIdx));
    indicators.forEach((ind, idx) => ind.classList.toggle('active', idx === nextIdx));
  }

  // Global delegated click handler
  document.addEventListener('click', function (e) {
    // 1. Dropdown toggle
    const ddToggle = e.target.closest('[data-bs-toggle="dropdown"]');
    if (ddToggle) {
      e.preventDefault();
      e.stopPropagation();
      const dd = ddToggle.closest('.dropdown');
      const menu = dd && dd.querySelector('.dropdown-menu');
      if (menu) {
        const willShow = !menu.classList.contains('show');
        closeAllDropdowns(menu);
        menu.classList.toggle('show', willShow);
      }
      return;
    }
    if (!e.target.closest('.dropdown-menu')) {
      closeAllDropdowns(null);
    }

    // 2. Mobile Navbar collapse toggle
    const collapseBtn = e.target.closest('[data-bs-toggle="collapse"]');
    if (collapseBtn) {
      const sel = collapseBtn.getAttribute('data-bs-target');
      const target = sel && document.querySelector(sel);
      if (target) target.classList.toggle('show');
      return;
    }

    // 3. Offcanvas open/close
    const ocOpen = e.target.closest('[data-bs-toggle="offcanvas"]');
    if (ocOpen) {
      e.preventDefault();
      const sel = ocOpen.getAttribute('data-bs-target');
      openOffcanvasEl(sel && document.querySelector(sel));
      return;
    }
    const ocDismiss = e.target.closest('[data-bs-dismiss="offcanvas"]');
    if (ocDismiss) {
      closeOffcanvasEl(ocDismiss.closest('.offcanvas'));
      return;
    }

    // 4. Modal open/close
    const modalOpen = e.target.closest('[data-bs-toggle="modal"]');
    if (modalOpen) {
      e.preventDefault();
      const sel = modalOpen.getAttribute('data-bs-target');
      openModalEl(sel && document.querySelector(sel));
      return;
    }
    const modalDismiss = e.target.closest('[data-bs-dismiss="modal"]');
    if (modalDismiss) {
      closeModalEl(modalDismiss.closest('.modal'));
      return;
    }
    if (e.target.classList.contains('modal') && e.target.classList.contains('show')) {
      closeModalEl(e.target);
      return;
    }

    // 5. Tabs / Pills
    const tabBtn = e.target.closest('[data-bs-toggle="tab"], [data-bs-toggle="pill"]');
    if (tabBtn) {
      e.preventDefault();
      activateTabButton(tabBtn);
      return;
    }

    // 6. Carousel controls & indicators
    const slideBtn = e.target.closest('[data-bs-slide]');
    if (slideBtn) {
      const sel = slideBtn.getAttribute('data-bs-target');
      moveCarousel(sel && document.querySelector(sel), slideBtn.getAttribute('data-bs-slide'));
      return;
    }
    const slideToBtn = e.target.closest('[data-bs-slide-to]');
    if (slideToBtn) {
      const sel = slideToBtn.getAttribute('data-bs-target');
      moveCarousel(sel && document.querySelector(sel), Number(slideToBtn.getAttribute('data-bs-slide-to')));
    }
  });

  // Escape key closes open modal, drawer, or dropdown
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeAllDropdowns(null);
    document.querySelectorAll('.modal.show').forEach(closeModalEl);
    document.querySelectorAll('.offcanvas.show').forEach(closeOffcanvasEl);
  });

  // Provide `window.bootstrap` shim for page scripts calling `new bootstrap.Modal(...)` or `bootstrap.Modal.getOrCreateInstance(...)`
  if (typeof global.bootstrap === 'undefined') {
    const ModalShim = function (el) {
      return {
        show: () => openModalEl(el),
        hide: () => closeModalEl(el)
      };
    };
    ModalShim.getOrCreateInstance = function (el) {
      return ModalShim(el);
    };
    ModalShim.getInstance = function (el) {
      return ModalShim(el);
    };
    global.bootstrap = {
      Modal: ModalShim,
      Tab: {
        getOrCreateInstance: function (el) {
          return {
            show: () => activateTabButton(el)
          };
        }
      }
    };
  }

  // Initialize Carousels & Icons on DOM ready + observe dynamically rendered HTML
  function initPage() {
    hydrateIcons(document);
    document.querySelectorAll('[data-bs-ride="carousel"]').forEach(car => {
      if (car.dataset.nmAutoplay) return;
      car.dataset.nmAutoplay = '1';
      setInterval(() => moveCarousel(car, 'next'), 5500);
    });

    const observer = new MutationObserver(mutations => {
      mutations.forEach(m => {
        if (m.type === 'attributes' && m.target.tagName === 'I') {
          m.target.dataset.nmIconReady = '';
          hydrateIcons(m.target.parentElement || document);
        }
        m.addedNodes.forEach(node => {
          if (node.nodeType === 1) hydrateIcons(node);
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }
})(window);
