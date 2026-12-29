/* ==========================================================================
   HP® USA Homepage Clone — Interactive Behavior
   ========================================================================== */

(() => {
  'use strict';

  const BASE_PATH = document.body.dataset.basePath || '';

  /* ------------------------------------------------------------------------
     1. Exact HP USA Mega-Menu Data (with downloaded local thumbnails)
     ------------------------------------------------------------------------ */
  const MEGA_MENUS = {
    laptops: {
      label: 'Laptops',
      deals: {
        text: 'Laptop Deals',
        href: 'https://www.hp.com/us-en/shop/laptops-tablets/laptop-promotions.html',
      },
      featured: [
        { text: 'OmniPad 12', href: 'https://www.hp.com/us-en/laptops/home-laptops/omnipad.html' },
        { text: 'Copilot+ PCs', href: 'https://www.hp.com/us-en/software/microsoft-copilot-pcs-for-business.html' },
        { text: 'AI PCs', href: 'https://www.hp.com/us-en/ai-solutions/next-gen-ai-pcs.html' },
        { text: 'Explore All Laptops', href: 'https://www.hp.com/us-en/shop/hp-laptops' },
      ],
      categories: [
        { text: 'Laptops for Home', img: 'assets/menu/laptops-for-home.jpg', href: 'https://www.hp.com/us-en/shop/laptops-tablets/personal-laptops.html' },
        { text: 'Laptops for Work', img: 'assets/menu/laptops-for-work.jpg', href: 'https://www.hp.com/us-en/shop/laptops-tablets/business-laptops.html' },
        { text: 'Mobile Workstations', img: 'assets/menu/mobile-workstations.jpg', href: 'https://www.hp.com/us-en/workstations.html' },
        { text: 'Laptops for Gaming', img: 'assets/menu/laptops-for-gaming.jpg', href: 'https://www.hp.com/us-en/shop/gaming-laptops' },
      ],
    },
    desktops: {
      label: 'Desktops',
      deals: {
        text: 'Desktop Deals',
        href: 'https://www.hp.com/us-en/shop/desktops/desktop-promotions.html',
      },
      featured: [
        { text: 'AI Workstations', href: 'https://www.hp.com/us-en/workstations.html' },
        { text: 'Copilot+ PCs', href: 'https://www.hp.com/us-en/software/microsoft-copilot-pcs-for-business.html' },
        { text: 'Monitors', href: 'https://www.hp.com/us-en/shop/monitors.html' },
        { text: 'Explore All Desktops', href: 'https://www.hp.com/us-en/shop/hp-desktop-family' },
      ],
      categories: [
        { text: 'Desktops for Home', img: 'assets/menu/desktops-for-home.jpg', href: 'https://www.hp.com/us-en/shop/desktops/home-desktops.html' },
        { text: 'Desktops for Work', img: 'assets/menu/desktops-for-work.jpg', href: 'https://www.hp.com/us-en/shop/desktops/business-desktops.html' },
        { text: 'Workstations', img: 'assets/menu/workstations.jpg', href: 'https://www.hp.com/us-en/workstations.html' },
        { text: 'Desktops for Gaming', img: 'assets/menu/desktops-for-gaming.jpg', href: 'https://www.hp.com/us-en/shop/desktops.html' },
      ],
    },
    printers: {
      label: 'Printers',
      deals: {
        text: 'Printer Deals',
        href: 'https://www.hp.com/us-en/shop/printers/printer-promotions.html',
      },
      featured: [
        { text: 'Smart Tank', href: 'https://www.hp.com/us-en/printers/smart-tank.html' },
        { text: 'Laser Printers', href: 'https://www.hp.com/us-en/shop/printers/laser-printers.html' },
        { text: 'Print Learn Center', href: 'https://www.printlearncenter.com/' },
        { text: 'Explore All Printers', href: 'https://www.hp.com/us-en/shop/hp-print-family' },
      ],
      categories: [
        { text: 'Printers for Home', img: 'assets/menu/printers-for-home.jpg', href: 'https://www.hp.com/us-en/shop/printers/home-and-home-office-printers.html' },
        { text: 'Printers for Work', img: 'assets/menu/printers-for-work.jpg', href: 'https://www.hp.com/us-en/shop/printers/business-printers.html' },
        { text: 'Ink, Toner & Paper', img: 'assets/menu/ink-toner-and-paper.jpg', href: 'https://www.hp.com/us-en/shop/ink-toner-paper' },
        { text: 'Large Format Printers & Plotters', img: 'assets/menu/large-format-printers.jpg', href: 'https://www.hp.com/us-en/printers/large-format.html' },
      ],
    },
    accessories: {
      label: 'Accessories',
      deals: {
        text: 'Weekly Deals',
        href: 'https://www.hp.com/us-en/shop/accessories.html?product_list_order=mrp_discount_percent',
      },
      featured: [
        { text: 'Poly Collaboration', href: 'https://www.hp.com/us-en/poly/headsets.html' },
        { text: 'HyperX', href: 'https://row.hyperx.com/' },
        { text: 'Monitors', href: 'https://www.hp.com/us-en/shop/monitors.html' },
        { text: 'Explore All Accessories', href: 'https://www.hp.com/us-en/shop/hp-accessories' },
      ],
      categories: [
        { text: 'Computer Accessories', img: 'assets/menu/computer-accessories.jpg', href: 'https://www.hp.com/us-en/monitors-accessories/computer-accessories.html' },
        { text: 'Gaming Accessories', img: 'assets/menu/gaming-accessories.jpg', href: 'https://www.hp.com/us-en/shop/accessories.html' },
        { text: 'Video & Voice Accessories', img: 'assets/menu/video-and-voice-accessories.jpg', href: 'https://www.hp.com/us-en/poly/headsets.html' },
        { text: 'Care Packs & Services', img: 'assets/menu/carepacks-and-services.jpg', href: 'https://www.hp.com/us-en/services/consumer/services-overview.html' },
      ],
    },
    business: {
      label: 'Business Solutions',
      deals: null,
      featured: [
        { text: 'Workforce Experience Platform', href: 'https://www.hp.com/us-en/solutions/future-of-work.html' },
        { text: 'HP Z Workstations & Solutions', href: 'https://www.hp.com/us-en/workstations.html' },
        { text: 'Small & Medium Business', href: 'https://www.hp.com/us-en/shop/hp-business-advantage' },
        { text: 'The Future of Work', href: 'https://www.hp.com/us-en/solutions/future-of-work.html' },
      ],
      categories: [
        { text: 'Software & Services', img: 'assets/menu/commercial-solutions.jpg', href: 'https://www.hp.com/us-en/business-solutions/services-solutions.html' },
        { text: 'Computers', img: 'assets/menu/business-computers.jpg', href: 'https://www.hp.com/us-en/business/hp-for-business.html' },
        { text: 'Printers & Digital Presses', img: 'assets/menu/business-printing.jpg', href: 'https://www.hp.com/us-en/printers/business-printers.html' },
        { text: 'Poly Collaboration', img: 'assets/menu/poly-collaboration.png', href: 'https://www.hp.com/us-en/poly/headsets.html' },
      ],
    },
    support: {
      label: 'Support',
      deals: null,
      featured: [
        { text: 'Authorized Customer Support', href: 'https://secure.logmeinrescue.com/Customer/Code.aspx?brand=HP&model=kjhksdbjks' },
        { text: 'Support by Product', href: 'https://support.hp.com/us-en/' },
        { text: 'Parts Store', href: 'https://parts.hp.com/' },
        { text: 'Support Services', href: 'https://www.hp.com/us-en/services/consumer/services-overview.html' },
      ],
      categories: [
        { text: 'Support & Troubleshooting', img: 'assets/menu/support-troubleshooting.jpg', href: 'https://support.hp.com/us-en/' },
        { text: 'Software & Drivers', img: 'assets/menu/software-drivers.jpg', href: 'https://support.hp.com/us-en/drivers' },
        { text: 'Check Warranty', img: 'assets/menu/check-warranty.jpg', href: 'https://support.hp.com/us-en/check-warranty' },
        { text: 'Contact Us', img: 'assets/menu/contact-us.jpg', href: 'https://secure.logmeinrescue.com/Customer/Code.aspx?brand=HP&model=kjhksdbjks' },
      ],
    },
  };

  /* Search Catalog */
  const SEARCH_ITEMS = [
    { title: 'HP OmniBook 5 14” AI PC', cat: 'Laptop', href: 'https://www.hp.com/us-en/laptops/home-laptops/omnibook/omnibook-5-ai-pc/omnibook-5-14-ai-laptop.html' },
    { title: 'HP OmniBook 3', cat: 'Laptop', href: 'https://www.hp.com/us-en/shop/listings/laptops?os=windows-11-home&subbrand=omnibook-3' },
    { title: 'Holiday Laptop Deals', cat: 'Deals', href: 'https://www.hp.com/us-en/shop/laptops-tablets/laptop-promotions.html' },
    { title: 'HP Smart Tank Printers', cat: 'Printer', href: 'https://www.hp.com/us-en/printers/smart-tank.html' },
    { title: 'HP Poly Headsets', cat: 'Accessory', href: 'https://www.hp.com/us-en/poly/headsets.html' },
    { title: 'Gaming PCs (OMEN & Victus)', cat: 'Gaming', href: 'https://www.hp.com/us-en/shop/gaming-laptops' },
    { title: 'HP Monitors', cat: 'Display', href: 'https://www.hp.com/us-en/shop/monitors.html' },
    { title: 'Ink, Toner & Paper', cat: 'Supplies', href: 'https://www.hp.com/us-en/shop/ink-toner-paper' },
    { title: 'HP World Stores', cat: 'Retail', href: 'https://www.hpworldstores.in/' },
    { title: 'HP Advantage for SMB', cat: 'Business', href: 'https://www.hp.com/us-en/shop/hp-business-advantage' },
    { title: 'Scuderia Ferrari HP Austin Livery', cat: 'Partnership', href: 'https://www.hp.com/us-en/partnerships/scuderia-ferrari-hp/livery.html' },
    { title: 'Download Software & Drivers', cat: 'Support', href: 'https://support.hp.com/us-en/drivers' },
    { title: 'Check Warranty Status', cat: 'Support', href: 'https://support.hp.com/us-en/check-warranty' },
    { title: 'Authorized Customer Support', cat: 'Support', href: 'https://secure.logmeinrescue.com/Customer/Code.aspx?brand=HP&model=kjhksdbjks' },
    { title: '2025 Sustainability Progress Report', cat: 'News', href: 'https://h20195.www2.hp.com/v2/GetDocument.aspx?docname=c09282379' },
  ];

  /* ------------------------------------------------------------------------
     2. Desktop Mega-Menu Logic (Smooth Hover + Click + Hover-Intent Close)
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const navTriggers = document.querySelectorAll('.menu-item, .menu-item-link[data-menu]');
  const megaDrawer = document.getElementById('megaDrawer');
  const megaContent = document.getElementById('megaDrawerContent');
  const megaBackdrop = document.getElementById('megaBackdrop');
  let activeMenu = null;
  let closeTimer = null;

  function renderMegaMenu(key) {
    const data = MEGA_MENUS[key];
    if (!data) return;
    const dealsHtml = data.deals
      ? `<a class="mega-deals" href="${data.deals.href}">
           <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.5 2.5H4v6.5l7.8 7.8a1.5 1.5 0 0 0 2.1 0l4.4-4.4a1.5 1.5 0 0 0 0-2.1L10.5 2.5Z"/><circle cx="7.2" cy="5.7" r="1" fill="currentColor"/></svg>
           <span>${data.deals.text}</span>
         </a>
         <span class="mega-sidebar__divider"></span>`
      : '';

    megaContent.innerHTML = `
      <div class="mega-sidebar">
        ${dealsHtml}
        <p class="mega-sidebar__label">Featured</p>
        <ul class="mega-featured">
          ${data.featured.map((f) => `<li><a href="${f.href}">${f.text}</a></li>`).join('')}
        </ul>
      </div>
      <div class="mega-cards">
        ${data.categories
          .map(
            (c) => `
          <a class="mega-card" href="${c.href}">
            <img src="${BASE_PATH}${c.img}" alt="${c.text}" />
            <span>${c.text}</span>
            ${c.meta ? `<span class="mega-card__meta">${c.meta}</span>` : ''}
          </a>`
          )
          .join('')}
      </div>
    `;
  }

  function cancelScheduledClose() {
    clearTimeout(closeTimer);
    closeTimer = null;
  }

  function scheduleClose() {
    cancelScheduledClose();
    closeTimer = setTimeout(closeMegaMenu, 170);
  }

  function closeMegaMenu() {
    cancelScheduledClose();
    activeMenu = null;
    megaDrawer.classList.remove('is-open');
    megaBackdrop.classList.remove('is-open');
    navTriggers.forEach((li) => {
      const link = li.querySelector('.menu-link');
      if (link && link.hasAttribute('aria-expanded')) {
        link.setAttribute('aria-expanded', 'false');
      }
    });
    setTimeout(() => {
      if (!activeMenu) {
        megaDrawer.hidden = true;
        megaBackdrop.hidden = true;
      }
    }, 220);
  }

  function openMegaMenu(key) {
    cancelScheduledClose();
    if (!MEGA_MENUS[key]) return;
    if (activeMenu !== key) {
      activeMenu = key;
      renderMegaMenu(key);
    }
    megaDrawer.hidden = false;
    megaBackdrop.hidden = false;
    requestAnimationFrame(() => {
      megaDrawer.classList.add('is-open');
      megaBackdrop.classList.add('is-open');
    });
    navTriggers.forEach((li) => {
      const link = li.querySelector('.menu-link');
      if (link && link.hasAttribute('aria-expanded')) {
        link.setAttribute('aria-expanded', li.dataset.menu === key ? 'true' : 'false');
      }
    });
  }

  navTriggers.forEach((li) => {
    const key = li.dataset.menu;
    const link = li.querySelector('.menu-link');
    // Hover opens dropdown smoothly (desktop pointer devices)
    li.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover)').matches) {
        openMegaMenu(key);
      }
    });
    li.addEventListener('mouseleave', () => {
      if (window.matchMedia('(hover: hover)').matches) {
        scheduleClose();
      }
    });
    // Button items toggle on click
    if (link && link.tagName === 'BUTTON') {
      link.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeMenu === key) {
          closeMegaMenu();
        } else {
          openMegaMenu(key);
        }
      });
    }
  });

  megaDrawer.addEventListener('mouseenter', cancelScheduledClose);
  megaDrawer.addEventListener('mouseleave', scheduleClose);
  if (siteHeader) {
    siteHeader.addEventListener('mouseleave', scheduleClose);
  }
  megaBackdrop.addEventListener('click', closeMegaMenu);

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavBody = document.getElementById('mobileNavBody');
  const mobileMenuTrigger = document.getElementById('mobileMenuTrigger');
  const mobileNavClose = document.getElementById('mobileNavClose');

  mobileNavBody.innerHTML = Object.entries(MEGA_MENUS)
    .map(
      ([, data]) => `
      <div class="mob-group">
        <button type="button" class="mob-group__btn" aria-expanded="false">
          <span>${data.label}</span>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 8 5 5 5-5"/></svg>
        </button>
        <div class="mob-group__panel" hidden>
          ${data.deals ? `<a class="deals" href="${data.deals.href}">${data.deals.text}</a>` : ''}
          ${data.categories.map((c) => `<a href="${c.href}">${c.text}</a>`).join('')}
          ${data.featured.map((f) => `<a href="${f.href}">${f.text}</a>`).join('')}
        </div>
      </div>`
    )
    .join('');

  mobileNavBody.querySelectorAll('.mob-group__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.nextElementSibling.hidden = expanded;
    });
  });

  function openMobileNav() {
    mobileNav.hidden = false;
    mobileMenuTrigger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    mobileNav.hidden = true;
    mobileMenuTrigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  mobileMenuTrigger.addEventListener('click', openMobileNav);
  mobileNavClose.addEventListener('click', closeMobileNav);

  /* ------------------------------------------------------------------------
     4. Live Search Autocomplete
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById('searchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const searchSubmitBtn = document.getElementById('searchSubmitBtn');
  const searchDropdown = document.getElementById('searchDropdown');
  const mobileSearchTrigger = document.getElementById('mobileSearchTrigger');

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    searchClearBtn.hidden = !q;
    if (!q) {
      searchDropdown.hidden = true;
      searchDropdown.innerHTML = '';
      return;
    }
    const matches = SEARCH_ITEMS.filter(
      (item) => item.title.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      searchDropdown.innerHTML = `<div class="search-dropdown__empty">No quick matches for “${q}”. Press Enter to search HP USA.</div>`;
    } else {
      searchDropdown.innerHTML = matches
        .slice(0, 7)
        .map(
          (m) => `
          <a class="search-dropdown__item" href="${m.href}">
            <span>${m.title}</span>
            <span class="search-dropdown__cat">${m.cat}</span>
          </a>`
        )
        .join('');
    }
    searchDropdown.hidden = false;
  }

  searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  searchInput.addEventListener('focus', () => {
    if (searchInput.value.trim()) renderSearch(searchInput.value);
  });
  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    renderSearch('');
    searchInput.focus();
  });
  searchSubmitBtn.addEventListener('click', () => {
    const q = searchInput.value.trim();
    if (q) {
      window.open(`https://www.hp.com/us-en/shop/catalogsearch/result/?q=${encodeURIComponent(q)}`, '_blank', 'noopener');
    } else {
      searchInput.focus();
    }
  });
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInput.value.trim()) {
      window.open(`https://www.hp.com/us-en/shop/catalogsearch/result/?q=${encodeURIComponent(searchInput.value.trim())}`, '_blank', 'noopener');
    }
  });
  mobileSearchTrigger.addEventListener('click', () => {
    openMobileNav();
    showToast('Tap any category to explore HP USA products.');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#headerSearch')) searchDropdown.hidden = true;
  });

  /* ------------------------------------------------------------------------
     5. Hero Carousel (Autoplay, Pause/Play, Video sync, Arrows, Dots, Swipe)
     ------------------------------------------------------------------------ */
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.carousel-dot'));
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const pauseBtn = document.getElementById('heroPause');
  const omnibookVideo = document.getElementById('omnibookVideo');
  const heroCarousel = document.getElementById('heroCarousel');

  if (heroCarousel && slides.length && prevBtn && nextBtn && pauseBtn) {
    const iconPause = pauseBtn.querySelector('.icon-pause');
    const iconPlay = pauseBtn.querySelector('.icon-play');

    let currentSlide = 0;
    let isPaused = false;
    let timer = null;
    const SLIDE_INTERVAL = 6500;

    function goToSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === currentSlide;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, i) => {
        const active = i === currentSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });

      if (omnibookVideo) {
        if (currentSlide === 1) {
          omnibookVideo.play().catch(() => {});
        } else {
          omnibookVideo.pause();
        }
      }
      restartAutoplay();
    }

    function restartAutoplay() {
      clearInterval(timer);
      if (!isPaused) {
        timer = setInterval(() => goToSlide(currentSlide + 1), SLIDE_INTERVAL);
      }
    }

    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    dots.forEach((dot) => {
      dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slideTo)));
    });

    pauseBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      pauseBtn.setAttribute('aria-pressed', String(isPaused));
      pauseBtn.setAttribute('aria-label', isPaused ? 'Play slideshow' : 'Pause slideshow');
      iconPause.hidden = isPaused;
      iconPlay.hidden = !isPaused;
      restartAutoplay();
    });

    heroCarousel.addEventListener('mouseenter', () => clearInterval(timer));
    heroCarousel.addEventListener('mouseleave', () => {
      if (!isPaused) restartAutoplay();
    });

    heroCarousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
      if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
    });

    let touchStartX = 0;
    heroCarousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    heroCarousel.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 50) {
        goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
      }
    }, { passive: true });

    restartAutoplay();
  }

  /* ------------------------------------------------------------------------
     6. Cart Drawer, Sign-In Modal, Country Selector Modal & Toast
     ------------------------------------------------------------------------ */
  const drawerOverlay = document.getElementById('drawerOverlay');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartTrigger = document.getElementById('cartTrigger');
  const cartCloseBtn = document.getElementById('cartCloseBtn');

  const signinModal = document.getElementById('signinModal');
  const signinTrigger = document.getElementById('signinTrigger');
  const signinCloseBtn = document.getElementById('signinCloseBtn');
  const signinForm = document.getElementById('signinForm');

  const countryModal = document.getElementById('countryModal');
  const countryTrigger = document.getElementById('countryTrigger');
  const countryCloseBtn = document.getElementById('countryCloseBtn');

  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function closeCart() {
    cartDrawer.hidden = true;
    drawerOverlay.hidden = true;
  }
  cartTrigger.addEventListener('click', () => {
    closeMegaMenu();
    cartDrawer.hidden = false;
    drawerOverlay.hidden = false;
  });
  cartCloseBtn.addEventListener('click', closeCart);
  drawerOverlay.addEventListener('click', closeCart);

  signinTrigger.addEventListener('click', () => {
    closeMegaMenu();
    signinModal.hidden = false;
  });
  signinCloseBtn.addEventListener('click', () => (signinModal.hidden = true));
  signinModal.addEventListener('click', (e) => {
    if (e.target === signinModal) signinModal.hidden = true;
  });
  signinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    signinModal.hidden = true;
    showToast('Redirecting to HP Account sign in is disabled in this local clone.');
    signinForm.reset();
  });

  countryTrigger.addEventListener('click', () => {
    countryModal.hidden = false;
  });
  countryCloseBtn.addEventListener('click', () => (countryModal.hidden = true));
  countryModal.addEventListener('click', (e) => {
    if (e.target === countryModal) countryModal.hidden = true;
  });

  document.getElementById('cookiePrefBtn').addEventListener('click', () => {
    showToast('Cookie preferences saved: Essential cookies only.');
  });

  /* Escape key closes overlays */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMegaMenu();
      closeCart();
      closeMobileNav();
      signinModal.hidden = true;
      countryModal.hidden = true;
      searchDropdown.hidden = true;
    }
  });

  /* ------------------------------------------------------------------------
     7. Related Links Toggle & Responsive Footer Accordions
     ------------------------------------------------------------------------ */
  const relatedToggle = document.getElementById('relatedToggle');
  const relatedList = document.getElementById('relatedList');
  if (relatedToggle && relatedList) {
    relatedToggle.addEventListener('click', () => {
      const expanded = relatedToggle.getAttribute('aria-expanded') === 'true';
      relatedToggle.setAttribute('aria-expanded', String(!expanded));
      relatedList.hidden = expanded;
    });
  }

  function syncFooterAccordions() {
    const isMobile = window.matchMedia('(max-width: 980px)').matches;
    document.querySelectorAll('.footer-col__heading').forEach((btn) => {
      const list = btn.nextElementSibling;
      if (isMobile) {
        btn.setAttribute('aria-expanded', 'false');
        list.classList.add('is-collapsed');
      } else {
        btn.setAttribute('aria-expanded', 'true');
        list.classList.remove('is-collapsed');
      }
    });
  }
  document.querySelectorAll('.footer-col__heading').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!window.matchMedia('(max-width: 980px)').matches) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.nextElementSibling.classList.toggle('is-collapsed', expanded);
    });
  });
  syncFooterAccordions();
  window.addEventListener('resize', syncFooterAccordions);

  /* ------------------------------------------------------------------------
     8. Printer Model Number Lookup, Confirmation Popup & Error Handling
     ------------------------------------------------------------------------ */
  const printerLookupForm = document.getElementById('printerLookupForm');
  const printerModelInput = document.getElementById('printerModelInput');
  const printerSearchError = document.getElementById('printerSearchError');

  const printerModal = document.getElementById('printerLookupModal');
  const printerModalCloseBtn = document.getElementById('printerModalCloseBtn');
  const printerStepConfirm = document.getElementById('printerStepConfirm');
  const printerStepLoading = document.getElementById('printerStepLoading');
  const printerStepError = document.getElementById('printerStepError');
  const printerStepSuccess = document.getElementById('printerStepSuccess');

  const printerConfirmModel = document.getElementById('printerConfirmModel');
  const printerConfirmOkBtn = document.getElementById('printerConfirmOkBtn');
  const printerConfirmCancelBtn = document.getElementById('printerConfirmCancelBtn');

  const printerLoadingModel = document.getElementById('printerLoadingModel');
  const printerProgressRole = document.getElementById('printerProgressRole');
  const printerProgressBar = document.getElementById('printerProgressBar');
  const printerLoadingStatus = document.getElementById('printerLoadingStatus');
  const printerProgressPercent = document.getElementById('printerProgressPercent');
  const printerLoadingCancelBtn = document.getElementById('printerLoadingCancelBtn');

  const printerErrorDetail = document.getElementById('printerErrorDetail');
  const printerRetryBtn = document.getElementById('printerRetryBtn');

  if (printerLookupForm && printerModal) {
    let currentModel = '';
    let progressTimerId = null;
    let isCancelled = false;

    function showModalStep(step) {
      printerStepConfirm.hidden = step !== 'confirm';
      printerStepLoading.hidden = step !== 'loading';
      printerStepError.hidden = step !== 'error';
      if (printerStepSuccess) {
        printerStepSuccess.hidden = step !== 'success';
      }
    }

    function updateProgress(percent, statusText) {
      const clamped = Math.max(0, Math.min(100, Math.round(percent)));
      printerProgressBar.classList.remove('is-indeterminate');
      printerProgressBar.style.width = `${clamped}%`;
      printerProgressPercent.hidden = false;
      printerProgressPercent.textContent = `${clamped}%`;
      printerProgressRole.setAttribute('aria-valuenow', String(clamped));
      if (statusText) {
        printerLoadingStatus.textContent = statusText;
      }
    }

    function cancelOngoingLookup() {
      isCancelled = true;
      if (progressTimerId) {
        clearTimeout(progressTimerId);
        progressTimerId = null;
      }
    }

    function closePrinterModal() {
      cancelOngoingLookup();
      printerModal.hidden = true;
      document.body.style.overflow = '';
    }

    function openConfirmModal(model) {
      currentModel = model;
      printerConfirmModel.textContent = `Model: ${model}`;
      showModalStep('confirm');
      printerModal.hidden = false;
      document.body.style.overflow = 'hidden';
      printerConfirmOkBtn.focus();
    }

    function startPrinterLookup() {
      cancelOngoingLookup();
      isCancelled = false;

      const TOTAL_DURATION_MS = 62000; // At least 60 seconds
      const PAUSE_BEFORE_ERROR_MS = 2500;
      const RAMP_DURATION_MS = TOTAL_DURATION_MS - PAUSE_BEFORE_ERROR_MS;
      const targetPercent = Math.floor(Math.random() * 26) + 70; // 70% - 95%
      const startTime = Date.now();

      printerLoadingModel.textContent = `Model: ${currentModel}`;
      showModalStep('loading');
      updateProgress(0, 'downloading the drivers');

      function tick() {
        if (isCancelled) return;
        const elapsed = Date.now() - startTime;

        if (elapsed < RAMP_DURATION_MS) {
          const currentPercent = (elapsed / RAMP_DURATION_MS) * targetPercent;
          updateProgress(currentPercent, 'downloading the drivers');
          progressTimerId = setTimeout(tick, 250);
        } else if (elapsed < TOTAL_DURATION_MS) {
          updateProgress(targetPercent, 'downloading the drivers');
          progressTimerId = setTimeout(tick, TOTAL_DURATION_MS - elapsed);
        } else {
          progressTimerId = null;
          if (printerErrorDetail) {
            printerErrorDetail.hidden = true;
            printerErrorDetail.textContent = '';
          }
          showModalStep('error');
        }
      }

      progressTimerId = setTimeout(tick, 250);
    }

    printerLookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const model = printerModelInput.value.trim();
      if (!model) {
        printerSearchError.textContent = 'Please enter a printer model number.';
        printerSearchError.hidden = false;
        printerModelInput.focus();
        return;
      }
      printerSearchError.hidden = true;
      printerSearchError.textContent = '';
      openConfirmModal(model);
    });

    printerModelInput.addEventListener('input', () => {
      if (!printerSearchError.hidden && printerModelInput.value.trim()) {
        printerSearchError.hidden = true;
        printerSearchError.textContent = '';
      }
    });

    printerConfirmOkBtn.addEventListener('click', startPrinterLookup);
    printerConfirmCancelBtn.addEventListener('click', closePrinterModal);
    printerLoadingCancelBtn.addEventListener('click', closePrinterModal);
    printerModalCloseBtn.addEventListener('click', closePrinterModal);
    printerRetryBtn.addEventListener('click', startPrinterLookup);

    printerModal.addEventListener('click', (e) => {
      if (e.target === printerModal) closePrinterModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !printerModal.hidden) {
        closePrinterModal();
      }
    });
  }
})();
