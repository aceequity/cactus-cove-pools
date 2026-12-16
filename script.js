/* ==========================================================================
   Cactus Cove Pools LLC — Interactive Controls
   ========================================================================== */

(() => {
  const SERVICE_DATA = {
    weekly: {
      tag: '01 · SIGNATURE ROUTE',
      title: 'Weekly Pool Service',
      quoteValue: 'Weekly Pool Service',
      cadence: 'Weekly route · Scottsdale',
      desc: 'Consistent, locked-in weekly care so your backyard stays crisp and swim-ready without you lifting a skimmer. Every visit includes top-to-bottom cleaning and a full mechanical check.',
      items: [
        'Surface skimming, wall brushing, and tile-line detailing',
        'Skimmer and pump basket clearing every visit',
        'Precision water chemistry test & chemical balancing',
        'Equipment pad inspection to catch small issues early'
      ]
    },
    chemistry: {
      tag: '02 · WATER SCIENCE',
      title: 'Precision Chemical Balancing',
      quoteValue: 'Chemical Balancing',
      cadence: 'Weekly or bi-weekly · Year-round',
      desc: 'Scottsdale UV and hard water throw pool chemistry off fast. We dial in chlorine, pH, alkalinity, stabilizer, and calcium hardness so water feels silky and protects your plaster and equipment.',
      items: [
        'Full-spectrum water testing & accurate dosing',
        'Proactive algae and calcium scale prevention',
        'Balanced for comfortable eyes, skin, and swimwear',
        'Extends the lifespan of heaters, pumps, and salt cells'
      ]
    },
    green: {
      tag: '03 · RAPID TURNAROUND',
      title: 'Green-to-Clean Restorations',
      quoteValue: 'Green-to-Clean Restoration',
      cadence: 'One-time rescue · Fast turnaround',
      desc: 'Swamp back to oasis. Whether a pump went down, a storm rolled through, or the pool sat empty, our multi-stage restoration restores crystal-clear, safe swimming water fast.',
      items: [
        'High-impact shock & targeted algae elimination',
        'Full brush-down, heavy debris removal, and vacuuming',
        'Deep filter flush to strip cloudy dead algae',
        'Final clarity balance so you are back in the water ASAP'
      ]
    },
    equipment: {
      tag: '04 · MECHANICAL CARE',
      title: 'Equipment Care & Repair',
      quoteValue: 'Equipment Care & Repair',
      cadence: 'On-demand diagnostics & repair',
      desc: 'Keep your circulation and heating running whisper-quiet and efficient. We troubleshoot, maintain, and repair core pool hardware before minor leaks become costly replacements.',
      items: [
        'Variable-speed pump diagnostics, seals, and repairs',
        'Filter housing, manifold, and valve servicing',
        'Pool heater and salt-chlorine system troubleshooting',
        'Smart automation schedules and flow optimization'
      ]
    },
    filters: {
      tag: '05 · DEEP MAINTENANCE',
      title: 'Filter Cleans & Deep Maintenance',
      quoteValue: 'Filter Clean & Deep Care',
      cadence: 'Every 4–6 months · Seasonal prep',
      desc: 'Your filter is the lungs of your pool. Regular deep teardowns restore full water pressure, sharpen clarity, and cut pump energy waste during brutal Scottsdale summers.',
      items: [
        'Complete cartridge or DE grid teardown and deep rinse',
        'O-ring lubrication and pressure gauge verification',
        'Thorough tile brushing and basket replacements as needed',
        'Pre-summer and post-monsoon system tune-ups'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Header Scroll State & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const onScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuToggle && mobileDrawer) {
    const toggleDrawer = (forceClose = false) => {
      const isOpen = forceClose ? false : !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => toggleDrawer());
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(true));
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Services Panel
     ------------------------------------------------------------------------ */
  const serviceButtons = document.querySelectorAll('.service-item');
  const detailTag = document.getElementById('detail-tag');
  const detailTitle = document.getElementById('detail-title');
  const detailDesc = document.getElementById('detail-desc');
  const detailChecklist = document.getElementById('detail-checklist');
  const detailCadence = document.getElementById('detail-cadence');
  const detailSelectCta = document.getElementById('detail-select-cta');
  let activeServiceKey = 'weekly';

  const renderService = (key) => {
    const data = SERVICE_DATA[key];
    if (!data) return;
    activeServiceKey = key;

    serviceButtons.forEach((btn) => {
      const selected = btn.dataset.service === key;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });

    detailTag.textContent = data.tag;
    detailTitle.textContent = data.title;
    detailDesc.textContent = data.desc;
    detailCadence.textContent = data.cadence;
    detailChecklist.innerHTML = data.items
      .map(
        (item) => `
          <li>
            <span class="check-dot" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span>${item}</span>
          </li>
        `
      )
      .join('');
  };

  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderService(btn.dataset.service));
  });
  renderService('weekly');

  /* ------------------------------------------------------------------------
     Before / After Green-to-Clean Slider
     ------------------------------------------------------------------------ */
  const compareRange = document.getElementById('compare-range');
  const compareBeforeWrap = document.getElementById('compare-before-wrap');
  const compareDivider = document.getElementById('compare-divider');

  const updateCompare = (value) => {
    const pct = Math.min(98, Math.max(2, Number(value)));
    compareBeforeWrap.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    compareDivider.style.left = `${pct}%`;
  };

  if (compareRange && compareBeforeWrap && compareDivider) {
    compareRange.addEventListener('input', (e) => updateCompare(e.target.value));
    updateCompare(compareRange.value);
  }

  /* ------------------------------------------------------------------------
     Quote Builder & Pre-Filled SMS / Mailto Integration
     ------------------------------------------------------------------------ */
  const quoteForm = document.getElementById('quote-form');
  const quoteFeedback = document.getElementById('quote-feedback');
  const instantSmsLink = document.getElementById('instant-sms-link');
  const clientName = document.getElementById('client-name');
  const clientPhone = document.getElementById('client-phone');
  const clientArea = document.getElementById('client-area');

  const quoteState = {
    service: 'Weekly Pool Service',
    poolType: 'Chlorine Pool'
  };

  const buildSmsHref = () => {
    const name = clientName.value.trim();
    const area = clientArea.value.trim();
    const parts = [
      `Hey Cactus Cove Pools!`,
      name ? `I'm ${name}.` : null,
      `Looking for a free estimate on ${quoteState.service} (${quoteState.poolType}).`,
      area ? `Area: ${area}.` : `Located in Scottsdale.`
    ].filter(Boolean);
    return `sms:+14809973425?&body=${encodeURIComponent(parts.join(' '))}`;
  };

  const syncSmsLink = () => {
    if (instantSmsLink) {
      instantSmsLink.setAttribute('href', buildSmsHref());
    }
  };

  document.querySelectorAll('.chip-group').forEach((group) => {
    const groupKey = group.dataset.group;
    group.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
        quoteState[groupKey] = chip.dataset.value;
        syncSmsLink();
      });
    });
  });

  [clientName, clientPhone, clientArea].forEach((input) => {
    if (input) input.addEventListener('input', syncSmsLink);
  });
  syncSmsLink();

  if (detailSelectCta) {
    detailSelectCta.addEventListener('click', () => {
      const targetVal = SERVICE_DATA[activeServiceKey].quoteValue;
      const serviceGroup = document.querySelector('.chip-group[data-group="service"]');
      if (serviceGroup) {
        serviceGroup.querySelectorAll('.chip').forEach((chip) => {
          const match = chip.dataset.value === targetVal;
          chip.classList.toggle('selected', match);
          if (match) quoteState.service = targetVal;
        });
        syncSmsLink();
      }
      document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = clientName.value.trim() || 'there';
      const phone = clientPhone.value.trim();
      const area = clientArea.value.trim() || 'Scottsdale';
      const mailSubject = encodeURIComponent(`Free Pool Estimate — ${quoteState.service}`);
      const mailBody = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nArea: ${area}\nService: ${quoteState.service}\nPool Type: ${quoteState.poolType}`
      );
      const smsHref = buildSmsHref();

      quoteFeedback.innerHTML = `
        <strong>Estimate request ready, ${name}.</strong><br />
        Requested <strong>${quoteState.service}</strong> (${quoteState.poolType}) in ${area}.
        For the fastest response, <a href="${smsHref}">tap here to text us directly</a>,
        <a href="mailto:cactuscovepools25@gmail.com?subject=${mailSubject}&body=${mailBody}">send via email</a>,
        or call <a href="tel:+14809973425">(480) 997-3425</a>.
      `;
      quoteFeedback.classList.add('visible');
    });
  }

  /* ------------------------------------------------------------------------
     Fullscreen Lightbox for Real Scottsdale Work Photos
     ------------------------------------------------------------------------ */
  const LIGHTBOX_ITEMS = [
    {
      src: 'assets/work-before.jpg',
      title: 'Before · Scottsdale Vacation Rental Pool',
      caption: 'Cloudy, murky water prior to Cactus Cove Pools treatment and chemistry reset.'
    },
    {
      src: 'assets/work-after.jpg',
      title: 'After · Cactus Cove Crystal Reset',
      caption: 'Exact same Scottsdale pool restored to glowing electric turquoise and balanced clarity.'
    },
    {
      src: 'assets/work-green-split.jpg',
      title: 'Green-to-Clean Transformation',
      caption: 'Real swamp-green algae recovery turned back into crisp, swim-ready turquoise.'
    },
    {
      src: 'assets/work-route-1.jpg',
      title: 'Weekly Pool Service · Scottsdale',
      caption: 'Glass-clear water, spotless travertine coping, and Arizona-tuned chemistry.'
    },
    {
      src: 'assets/work-route-2.jpg',
      title: 'Weekly Route Detail · Baja Shelf & Vacuum',
      caption: 'Full skimming, wall brushing, vacuuming, and spotless Baja shelf care.'
    }
  ];

  const lightbox = document.getElementById('work-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let lightboxIndex = 0;

  if (lightbox && lightboxImg) {
    const showLightbox = (idx) => {
      lightboxIndex = (idx + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length;
      const item = LIGHTBOX_ITEMS[lightboxIndex];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.title;
      lightboxTitle.textContent = item.title;
      lightboxDesc.textContent = item.caption;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox-index]').forEach((btn) => {
      btn.addEventListener('click', () => showLightbox(Number(btn.dataset.lightboxIndex)));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => showLightbox(lightboxIndex - 1));
    lightboxNext.addEventListener('click', () => showLightbox(lightboxIndex + 1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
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
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
