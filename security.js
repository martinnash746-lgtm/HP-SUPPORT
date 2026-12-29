/* ==========================================================================
   Security & Long-Term Support Plans Page — Interactive Renderer
   Uses centralized window.HP_SECURITY_DATA (integer cents, single source).
   ========================================================================== */

(() => {
  'use strict';

  const data = window.HP_SECURITY_DATA;
  if (!data) return;

  const { plans, faqs, formatUsdFromCents, formatDuration, getPlanById } = data;

  /* ------------------------------------------------------------------------
     SVG Icon Helpers (matching HP crisp line icon style)
     ------------------------------------------------------------------------ */
  function getPlanIconSvg(type, size = 26) {
    if (type === 'shield-check') {
      return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2.5 4.5 5.6v5.7c0 5 3.3 9 7.5 10.2 4.2-1.2 7.5-5.2 7.5-10.2V5.6L12 2.5Z"/>
        <path d="m8.7 12 2.2 2.2 4.5-4.5"/>
      </svg>`;
    }
    if (type === 'shield-devices') {
      return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2.5 4.5 5.6v5.7c0 5 3.3 9 7.5 10.2 4.2-1.2 7.5-5.2 7.5-10.2V5.6L12 2.5Z"/>
        <rect x="8.2" y="9" width="7.6" height="5" rx="0.8"/>
        <path d="M10.2 16h3.6"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2.5 4.5 5.6v5.7c0 5 3.3 9 7.5 10.2 4.2-1.2 7.5-5.2 7.5-10.2V5.6L12 2.5Z"/>
      <path d="m12 7.5 4 1.8-4 1.8-4-1.8 4-1.8Z"/>
      <path d="m8 12.2 4 1.8 4-1.8"/>
      <path d="m8 15 4 1.8 4-1.8"/>
    </svg>`;
  }

  const CHECK_ICON = `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10.5 3.8 3.8L16 6"/></svg>`;
  const TAG_ICON = `<svg viewBox="0 0 20 20" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 3H4v6.5l7.2 7.2a1.4 1.4 0 0 0 2 0l4-4a1.4 1.4 0 0 0 0-2L10.5 3Z"/><circle cx="7" cy="6" r="0.8" fill="currentColor"/></svg>`;
  const PLUS_ICON = `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>`;

  /* ------------------------------------------------------------------------
     1. Smooth scroll helper (respects reduced motion)
     ------------------------------------------------------------------------ */
  function scrollToElement(selector, highlight = false) {
    const target = document.querySelector(selector);
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (highlight) {
      target.classList.remove('is-highlighted');
      void target.offsetWidth;
      target.classList.add('is-highlighted');
      setTimeout(() => target.classList.remove('is-highlighted'), 1600);
    }
  }

  document.querySelectorAll('[data-scroll-target]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(el.getAttribute('data-scroll-target'), el.hasAttribute('data-highlight'));
    });
  });

  /* ------------------------------------------------------------------------
     2. Render Pricing Comparison Table (Desktop) & Stacked Cards (Mobile)
     ------------------------------------------------------------------------ */
  const tableBody = document.getElementById('compareTableBody');
  const mobileCompare = document.getElementById('compareMobileList');

  if (tableBody) {
    tableBody.innerHTML = plans
      .map(
        (plan) => `
        <tr>
          <td>
            <a href="#plan-${plan.id}" class="compare-plan-link" data-plan-scroll="plan-${plan.id}">
              ${getPlanIconSvg(plan.iconType, 20)}
              <span>${plan.name}</span>
            </a>
          </td>
          <td class="compare-coverage">${plan.coverageShort}</td>
          <td><span class="price-original">${formatUsdFromCents(plan.originalPriceCents)}</span></td>
          <td>
            <span class="discount-badge">${TAG_ICON}<span>${plan.discountPercentage}% OFF</span></span>
          </td>
          <td><span class="compare-final">${formatUsdFromCents(plan.finalPriceCents)}</span></td>
          <td>
            <span class="compare-savings">${CHECK_ICON}<span>${formatUsdFromCents(plan.savingsCents)}</span></span>
          </td>
        </tr>`
      )
      .join('');
  }

  if (mobileCompare) {
    mobileCompare.innerHTML = plans
      .map(
        (plan) => `
        <article class="compare-mcard">
          <div class="compare-mcard__head">
            <a href="#plan-${plan.id}" class="compare-plan-link" data-plan-scroll="plan-${plan.id}">
              ${getPlanIconSvg(plan.iconType, 20)}
              <span>${plan.name}</span>
            </a>
            <span class="discount-badge">${TAG_ICON}<span>${plan.discountPercentage}% OFF</span></span>
          </div>
          <div class="compare-mcard__rows">
            <span class="compare-mcard__label">Coverage</span>
            <span>${plan.coverageShort}</span>
            <span class="compare-mcard__label">Original List Price</span>
            <span class="price-original">${formatUsdFromCents(plan.originalPriceCents)}</span>
            <span class="compare-mcard__label">You Pay</span>
            <span class="compare-final">${formatUsdFromCents(plan.finalPriceCents)}</span>
            <span class="compare-mcard__label">You Save</span>
            <span class="compare-savings">${CHECK_ICON}<span>${formatUsdFromCents(plan.savingsCents)}</span></span>
          </div>
        </article>`
      )
      .join('');
  }

  document.querySelectorAll('[data-plan-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToElement(`#${link.getAttribute('data-plan-scroll')}`, true);
    });
  });

  /* ------------------------------------------------------------------------
     3. Render Automatic Discount Information Banner Prices
     ------------------------------------------------------------------------ */
  const discountPricesContainer = document.getElementById('discountBannerPrices');
  if (discountPricesContainer) {
    discountPricesContainer.innerHTML = plans
      .map(
        (plan) => `
        <div class="discount-price-chip">
          <span class="discount-price-chip__name">${plan.name}</span>
          <span class="discount-price-chip__value">${formatUsdFromCents(plan.finalPriceCents)}</span>
        </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     4. Shared Data-Driven Plan Card Renderer
     ------------------------------------------------------------------------ */
  function renderPlanCard(plan) {
    const emphasizedClass = plan.emphasized ? ' plan-card--emphasized' : '';
    const buttonClass = plan.emphasized ? 'btn btn--blue btn--lg btn--full' : 'btn btn--outline-blue btn--lg btn--full';

    return `
      <article class="plan-card${emphasizedClass}" id="plan-${plan.id}">
        <div class="plan-card__top">
          <span class="plan-card__icon">${getPlanIconSvg(plan.iconType, 26)}</span>
          <span class="discount-badge">${TAG_ICON}<span>${plan.discountPercentage}% OFF</span></span>
        </div>

        <h3 class="plan-card__name">${plan.name}</h3>
        <div class="plan-card__coverage">
          <strong>${plan.durationLabel}</strong>
          <span>${plan.devicesLabel}</span>
        </div>

        <div class="plan-card__pricing">
          <div class="plan-card__original" aria-label="Original price ${formatUsdFromCents(plan.originalPriceCents)}">${formatUsdFromCents(plan.originalPriceCents)}</div>
          <div class="plan-card__final">${formatUsdFromCents(plan.finalPriceCents)}</div>
          <div class="plan-card__savings">${CHECK_ICON}<span>You Save ${formatUsdFromCents(plan.savingsCents)}</span></div>
        </div>

        <hr class="plan-card__divider" />

        <p class="plan-card__features-heading">What's Included</p>
        <ul class="plan-card__features">
          ${plan.features.map((feat) => `<li>${CHECK_ICON}<span>${feat}</span></li>`).join('')}
        </ul>

        <div class="plan-card__footer">
          <div class="plan-card__summary">
            Long-term discount — ${plan.discountPercentage}% off
            <strong>You pay ${formatUsdFromCents(plan.finalPriceCents)}</strong>
          </div>
          <button type="button" class="${buttonClass}" data-select-plan="${plan.id}">
            ${plan.buttonLabel}
          </button>
        </div>
      </article>
    `;
  }

  const plansGrid = document.getElementById('plansGrid');
  if (plansGrid) {
    plansGrid.innerHTML = plans.map(renderPlanCard).join('');

    // Cursor-tracking soft blue glow spotlight on each plan card
    if (window.matchMedia('(hover: hover)').matches) {
      plansGrid.querySelectorAll('.plan-card').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty('--mx', `${x.toFixed(1)}%`);
          card.style.setProperty('--my', `${y.toFixed(1)}%`);
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Render Reactive FAQ Accordion (Smooth Grid Expand + Filter + Toggle All)
     ------------------------------------------------------------------------ */
  const faqList = document.getElementById('faqList');
  const faqSearch = document.getElementById('faqSearch');
  const faqToggleAll = document.getElementById('faqToggleAll');
  const faqEmpty = document.getElementById('faqEmpty');

  if (faqList) {
    faqList.innerHTML = faqs
      .map(
        (faq, idx) => `
        <div class="faq-item${idx === 0 ? ' is-open' : ''}" data-search-text="${(faq.question + ' ' + faq.answer).toLowerCase().replace(/"/g, '&quot;')}">
          <button
            type="button"
            class="faq-trigger"
            id="${faq.id}-btn"
            aria-expanded="${idx === 0 ? 'true' : 'false'}"
            aria-controls="${faq.id}-panel"
          >
            <span>${faq.question}</span>
            <span class="faq-icon-badge" aria-hidden="true">${PLUS_ICON}</span>
          </button>
          <div
            class="faq-panel"
            id="${faq.id}-panel"
            role="region"
            aria-labelledby="${faq.id}-btn"
          >
            <div class="faq-panel__inner">
              <div class="faq-panel__body">${faq.answer}</div>
            </div>
          </div>
        </div>`
      )
      .join('');

    const items = Array.from(faqList.querySelectorAll('.faq-item'));
    const triggers = Array.from(faqList.querySelectorAll('.faq-trigger'));

    function setItemOpen(item, open) {
      const btn = item.querySelector('.faq-trigger');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }

    function syncToggleAllLabel() {
      if (!faqToggleAll) return;
      const visibleItems = items.filter((it) => !it.classList.contains('is-filtered-out'));
      const allOpen = visibleItems.length > 0 && visibleItems.every((it) => it.classList.contains('is-open'));
      faqToggleAll.textContent = allOpen ? 'Collapse all' : 'Expand all';
      faqToggleAll.setAttribute('aria-pressed', String(allOpen));
    }

    triggers.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const nextOpen = !item.classList.contains('is-open');
        setItemOpen(item, nextOpen);
        syncToggleAllLabel();
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          triggers[(i + 1) % triggers.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          triggers[(i - 1 + triggers.length) % triggers.length].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          triggers[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          triggers[triggers.length - 1].focus();
        }
      });
    });

    if (faqToggleAll) {
      faqToggleAll.addEventListener('click', () => {
        const visibleItems = items.filter((it) => !it.classList.contains('is-filtered-out'));
        const shouldOpen = !visibleItems.every((it) => it.classList.contains('is-open'));
        visibleItems.forEach((it) => setItemOpen(it, shouldOpen));
        syncToggleAllLabel();
      });
    }

    if (faqSearch) {
      faqSearch.addEventListener('input', () => {
        const q = faqSearch.value.trim().toLowerCase();
        let shown = 0;
        items.forEach((item) => {
          const match = !q || item.dataset.searchText.includes(q);
          item.classList.toggle('is-filtered-out', !match);
          if (match) {
            shown++;
            if (q) setItemOpen(item, true);
          }
        });
        if (faqEmpty) faqEmpty.hidden = shown > 0;
        syncToggleAllLabel();
      });
    }

    syncToggleAllLabel();
  }

  /* ------------------------------------------------------------------------
     5b. Scroll-Reveal Observer (respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     6. Authoritative Plan Selection & Inquiry / Order Summary Modal
        Never trusts DOM text; always reads integer cents via getPlanById(id).
        Does NOT apply discounts a second time and does NOT simulate payment.
     ------------------------------------------------------------------------ */
  const orderModal = document.getElementById('orderModal');
  const orderCloseBtn = document.getElementById('orderCloseBtn');
  const orderSummaryBody = document.getElementById('orderSummaryBody');
  const orderConfirmCheck = document.getElementById('orderConfirmCheck');
  const orderInquiryBtn = document.getElementById('orderInquiryBtn');
  const orderInquiryResult = document.getElementById('orderInquiryResult');
  const orderCancelBtn = document.getElementById('orderCancelBtn');

  let selectedPlan = null;

  function openOrderModal(planId) {
    const plan = getPlanById(planId);
    if (!plan || !orderModal) return;
    selectedPlan = plan;

    orderSummaryBody.innerHTML = `
      <div class="order-summary__row">
        <span>Selected Plan</span>
        <strong>${plan.name}</strong>
      </div>
      <div class="order-summary__row">
        <span>Coverage Duration</span>
        <span>${formatDuration(plan)}</span>
      </div>
      <div class="order-summary__row">
        <span>Device Limit</span>
        <span>${plan.unlimitedDevices ? 'Unlimited devices' : `${plan.deviceLimit} devices`}</span>
      </div>
      <div class="order-summary__row">
        <span>Original List Price</span>
        <span class="price-original">${formatUsdFromCents(plan.originalPriceCents)}</span>
      </div>
      <div class="order-summary__row order-summary__row--savings">
        <span>Long-Term Discount (${plan.discountPercentage}% off)</span>
        <span>-${formatUsdFromCents(plan.savingsCents)}</span>
      </div>
      <div class="order-summary__row order-summary__row--total">
        <span>Final Amount (${plan.currency})</span>
        <span>${formatUsdFromCents(plan.finalPriceCents)}</span>
      </div>
    `;

    orderConfirmCheck.checked = false;
    orderInquiryBtn.disabled = true;
    orderInquiryResult.hidden = true;
    orderInquiryResult.innerHTML = '';
    orderModal.hidden = false;
    orderConfirmCheck.focus();
  }

  function closeOrderModal() {
    if (!orderModal) return;
    orderModal.hidden = true;
    selectedPlan = null;
  }

  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => openOrderModal(btn.getAttribute('data-select-plan')));
  });

  if (orderConfirmCheck && orderInquiryBtn) {
    orderConfirmCheck.addEventListener('change', () => {
      orderInquiryBtn.disabled = !orderConfirmCheck.checked;
    });
  }

  if (orderInquiryBtn) {
    orderInquiryBtn.addEventListener('click', () => {
      if (!selectedPlan || !orderConfirmCheck.checked) return;
      const jotformUrl = 'https://form.jotform.com/261706538285464';
      const summary = `${selectedPlan.name} (${formatDuration(selectedPlan)}, ${selectedPlan.unlimitedDevices ? 'Unlimited devices' : `${selectedPlan.deviceLimit} devices`}) — Final price: ${formatUsdFromCents(selectedPlan.finalPriceCents)} (Save ${formatUsdFromCents(selectedPlan.savingsCents)}, ${selectedPlan.discountPercentage}% long-term discount already included).`;
      window.open(jotformUrl, '_blank', 'noopener,noreferrer');
      orderInquiryResult.innerHTML = `
        <strong>Plan inquiry ready:</strong> ${summary}<br />
        If the form did not open automatically, click here to continue:
        <a href="${jotformUrl}" target="_blank" rel="noopener noreferrer">Open Inquiry Form</a>.
      `;
      orderInquiryResult.hidden = false;
    });
  }

  if (orderCloseBtn) orderCloseBtn.addEventListener('click', closeOrderModal);
  if (orderCancelBtn) orderCancelBtn.addEventListener('click', closeOrderModal);
  if (orderModal) {
    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) closeOrderModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOrderModal();
  });
})();
