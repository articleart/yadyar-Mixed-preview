/* Yadyar Prototype #1 (Calendly-Inspired) Interactions & High-Speed Canvas Wave Engine */
(function () {
  'use strict';

  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var header = document.getElementById('site-header');
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  /* 1. Sticky Header Scroll Shadow */
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* 2. Mobile Navigation Drawer */
  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* Helper: Smooth Zero-Flash Picture Swap */
  function swapPicture(imgEl, sourceEl, nextWebp, nextPng, nextAlt, avifEl, nextAvif) {
    if (!imgEl || (!nextWebp && !nextPng && !nextAvif)) return;
    imgEl.classList.add('is-switching');
    window.setTimeout(function () {
      if (avifEl) {
        avifEl.srcset = nextAvif || '';
        avifEl.media = nextAvif ? '' : 'not all';
      }
      if (sourceEl && nextWebp) sourceEl.srcset = nextWebp;
      if (nextPng) imgEl.src = nextPng;
      if (nextAlt) imgEl.alt = nextAlt;
      window.requestAnimationFrame(function () {
        imgEl.classList.remove('is-switching');
      });
    }, 95);
  }

  /* 3. Interactive Hero Real-Screen Switcher + Viewport-Gated Auto-Tour */
  var heroTabs = document.querySelectorAll('[data-hero-tab]');
  var heroTabsBlock = document.querySelector('.hero-tabs-block');
  var heroPhoneStage = document.getElementById('hero-phone-stage');
  var heroShotAvif = document.getElementById('hero-app-avif');
  var heroShotSource = document.getElementById('hero-app-source');
  var heroShotImg = document.getElementById('hero-app-shot');
  var heroShotCaption = document.getElementById('hero-shot-caption');
  var heroTourToggle = document.getElementById('hero-tour-toggle');

  var heroOrder = ['calendar', 'dark', 'repeat', 'mood', 'converter'];
  var heroScreens = {
    calendar: {
      webp: 'assets/screens/cal-light.webp',
      src: 'assets/screens/cal-light.png',
      alt: 'تصویر واقعی صفحه تقویم شمسی، میلادی و قمری یادیار در حالت روز',
      caption: 'تقویم سه‌گانه شمسی، میلادی و قمری + مناسبت‌های روز'
    },
    dark: {
      webp: 'assets/screens/cal-dark.webp',
      src: 'assets/screens/cal-dark.png',
      alt: 'تصویر واقعی صفحه تقویم یادیار در حالت شب',
      caption: 'حالت شب (Dark Mode) هماهنگ با تنظیمات سیستم یا انتخاب دستی'
    },
    repeat: {
      webp: 'assets/screens/task-edit.webp',
      src: 'assets/screens/task-edit.png',
      alt: 'تصویر واقعی صفحه ثبت و ویرایش کار با اولویت، یادآور و تکرار خودکار',
      caption: 'ثبت کار با اولویت، یادداشت، یادآور و تکرار روزانه تا سالانه'
    },
    mood: {
      webp: 'assets/screens/today-mood.webp',
      src: 'assets/screens/today-mood.png',
      alt: 'تصویر واقعی تب امروز یادیار برای ثبت حس روزانه و کارهای امروز',
      caption: 'تب امروز: جمله روز، ثبت حال روزانه با ۵ حالت و کارهای امروز'
    },
    converter: {
      avif: 'assets/screens/date-converter.avif',
      webp: 'assets/screens/date-converter.webp',
      src: 'assets/screens/date-converter.png',
      alt: 'تصویر واقعی بخش تبدیل تاریخ شمسی، میلادی و قمری یادیار',
      caption: 'مبدل تاریخ سه‌گانه با نمودار پیشرفت سال، فصل، ماه و هفته'
    }
  };

  var currentHeroIndex = 0;
  var heroTourEnabled = !prefersReducedMotion;
  var heroHoverPaused = false;
  var heroInView = true;
  var heroTourTimer = null;

  function restartHeroProgressBar() {
    if (!heroTabsBlock) return;
    heroTabsBlock.classList.remove('is-touring');
    if (heroTourEnabled && !heroHoverPaused && heroInView && !document.hidden) {
      window.requestAnimationFrame(function () {
        heroTabsBlock.classList.add('is-touring');
      });
    }
  }

  function activateHeroTab(tabKey, isAuto) {
    var idx = heroOrder.indexOf(tabKey);
    if (idx !== -1) currentHeroIndex = idx;

    heroTabs.forEach(function (btn) {
      var isTarget = btn.getAttribute('data-hero-tab') === tabKey;
      btn.classList.toggle('is-active', isTarget);
      btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    var meta = heroScreens[tabKey];
    if (meta && heroShotImg) {
      if (isAuto) {
        swapPicture(heroShotImg, heroShotSource, meta.webp, meta.src, meta.alt, heroShotAvif, meta.avif);
      } else {
        if (heroShotAvif) {
          heroShotAvif.srcset = meta.avif || '';
          heroShotAvif.media = meta.avif ? '' : 'not all';
        }
        if (heroShotSource) heroShotSource.srcset = meta.webp;
        heroShotImg.src = meta.src;
        heroShotImg.alt = meta.alt;
      }
    }
    if (meta && heroShotCaption) {
      heroShotCaption.textContent = meta.caption;
    }
    restartHeroProgressBar();
  }

  function syncHeroTourLoop() {
    if (heroTourTimer) {
      window.clearInterval(heroTourTimer);
      heroTourTimer = null;
    }
    if (heroTourToggle) {
      heroTourToggle.setAttribute('aria-pressed', heroTourEnabled ? 'true' : 'false');
      heroTourToggle.textContent = heroTourEnabled ? 'تور زنده' : 'ادامه تور';
    }
    restartHeroProgressBar();

    if (heroTourEnabled && !heroHoverPaused && heroInView && !document.hidden && heroTabs.length) {
      heroTourTimer = window.setInterval(function () {
        currentHeroIndex = (currentHeroIndex + 1) % heroOrder.length;
        activateHeroTab(heroOrder[currentHeroIndex], true);
      }, 4600);
    }
  }

  if (heroTabs.length) {
    heroTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateHeroTab(btn.getAttribute('data-hero-tab'), false);
        syncHeroTourLoop();
      });
    });

    if (heroTourToggle) {
      heroTourToggle.addEventListener('click', function () {
        heroTourEnabled = !heroTourEnabled;
        syncHeroTourLoop();
      });
    }

    [heroPhoneStage, heroTabsBlock].forEach(function (el) {
      if (!el) return;
      el.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        heroHoverPaused = true;
        syncHeroTourLoop();
      });
      el.addEventListener('pointerleave', function () {
        heroHoverPaused = false;
        syncHeroTourLoop();
      });
    });

    if ('IntersectionObserver' in window && heroPhoneStage) {
      var heroObserver = new IntersectionObserver(
        function (entries) {
          heroInView = entries[0] ? entries[0].isIntersecting : false;
          syncHeroTourLoop();
        },
        { threshold: 0.15 }
      );
      heroObserver.observe(heroPhoneStage);
    }

    syncHeroTourLoop();

    /* Warm up secondary Hero WebP slides only during browser idle time after first paint */
    var warmHeroSlides = function () {
      heroOrder.slice(1).forEach(function (key) {
        var meta = heroScreens[key];
        if (!meta) return;
        var img = new Image();
        img.decoding = 'async';
        img.src = meta.webp;
      });
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(warmHeroSlides, { timeout: 2200 });
    } else {
      window.setTimeout(warmHeroSlides, 1400);
    }
  }

  /* 4. Interactive 4-Step Workflow Cards + Active Micro-Simulations */
  var workflowSection = document.getElementById('workflow');
  var workflowCards = document.querySelectorAll('[data-workflow-step]');
  var activeWorkflowIdx = 0;
  var wfSimTimer = null;
  var wfInView = false;

  function activateWorkflowCard(targetCard) {
    workflowCards.forEach(function (card, index) {
      var isTarget = card === targetCard;
      card.classList.toggle('is-active', isTarget);
      if (isTarget) activeWorkflowIdx = index;
    });
    if (window.YdrWaveRefresh) window.YdrWaveRefresh();
  }

  workflowCards.forEach(function (card) {
    card.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'touch') return;
      activateWorkflowCard(card);
    });
    card.addEventListener('click', function () {
      activateWorkflowCard(card);
    });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateWorkflowCard(card);
      }
    });
  });

  /* Micro-simulations for active cards 1..3 (card 4 uses GPU keyframes) */
  var wf1Days = workflowSection ? workflowSection.querySelectorAll('.wf-sim-calendar .wf-day') : [];
  var wf1Head = workflowSection ? workflowSection.querySelector('[data-wf-cal-head]') : null;
  var wf1Sub = workflowSection ? workflowSection.querySelector('[data-wf-cal-sub]') : null;
  var wf1Step = 1;

  function selectWf1Day(dayEl) {
    wf1Days.forEach(function (el) {
      el.classList.toggle('is-today', el === dayEl);
    });
    if (wf1Head && dayEl.getAttribute('data-wf-cal-title')) {
      wf1Head.textContent = dayEl.getAttribute('data-wf-cal-title');
    }
    if (wf1Sub && dayEl.getAttribute('data-wf-cal-foot')) {
      wf1Sub.textContent = dayEl.getAttribute('data-wf-cal-foot');
    }
  }

  wf1Days.forEach(function (dayEl, idx) {
    dayEl.addEventListener('click', function (e) {
      e.stopPropagation();
      wf1Step = idx;
      selectWf1Day(dayEl);
    });
  });

  var wf2Chips = workflowSection ? workflowSection.querySelectorAll('[data-wf-prio]') : [];
  var wf2Badge = workflowSection ? workflowSection.querySelector('[data-wf-prio-badge]') : null;
  var wf2Step = 1;

  function selectWf2Chip(chipEl) {
    wf2Chips.forEach(function (el) {
      el.classList.toggle('is-picked', el === chipEl);
    });
    if (wf2Badge && chipEl.getAttribute('data-wf-prio')) {
      wf2Badge.textContent = chipEl.getAttribute('data-wf-prio');
    }
  }

  var wf3Slots = workflowSection ? workflowSection.querySelectorAll('.wf-sim-repeat .wf-time-slots span') : [];
  var wf3Count = workflowSection ? workflowSection.querySelector('[data-wf-repeat-count]') : null;
  var wf3Step = 2;

  function selectWf3Slot(slotEl) {
    wf3Slots.forEach(function (el) {
      el.classList.toggle('is-now', el === slotEl);
    });
    if (wf3Count && slotEl.getAttribute('data-wf-count')) {
      wf3Count.textContent = slotEl.getAttribute('data-wf-count');
    }
  }

  function stepWorkflowMicroSim() {
    if (!wfInView || document.hidden || prefersReducedMotion) return;
    if (activeWorkflowIdx === 0 && wf1Days.length) {
      wf1Step = (wf1Step + 1) % wf1Days.length;
      selectWf1Day(wf1Days[wf1Step]);
    } else if (activeWorkflowIdx === 1 && wf2Chips.length) {
      wf2Step = (wf2Step + 1) % wf2Chips.length;
      selectWf2Chip(wf2Chips[wf2Step]);
    } else if (activeWorkflowIdx === 2 && wf3Slots.length) {
      wf3Step = (wf3Step + 1) % wf3Slots.length;
      selectWf3Slot(wf3Slots[wf3Step]);
    }
  }

  function syncWfSimLoop() {
    if (wfSimTimer) {
      window.clearInterval(wfSimTimer);
      wfSimTimer = null;
    }
    if (wfInView && !document.hidden && !prefersReducedMotion && workflowSection) {
      wfSimTimer = window.setInterval(stepWorkflowMicroSim, 2300);
    }
  }

  if (workflowSection && 'IntersectionObserver' in window) {
    var wfObserver = new IntersectionObserver(
      function (entries) {
        wfInView = entries[0] ? entries[0].isIntersecting : false;
        syncWfSimLoop();
      },
      { threshold: 0.08 }
    );
    wfObserver.observe(workflowSection);
  }

  /* 5. Interactive Feature Switchback Accordions & Synchronized Real Screenshots */
  var accordions = document.querySelectorAll('[data-accordion-group]');

  accordions.forEach(function (group) {
    var items = group.querySelectorAll('.accordion-item');
    var targetImgId = group.getAttribute('data-sync-img');
    var targetSourceId = group.getAttribute('data-sync-source');
    var targetAvifId = group.getAttribute('data-sync-avif');
    var targetNoteId = group.getAttribute('data-sync-note');
    var syncImg = targetImgId ? document.getElementById(targetImgId) : null;
    var syncSource = targetSourceId ? document.getElementById(targetSourceId) : null;
    var syncAvif = targetAvifId ? document.getElementById(targetAvifId) : null;
    var syncNote = targetNoteId ? document.getElementById(targetNoteId) : null;

    items.forEach(function (item) {
      item.addEventListener('click', function () {
        items.forEach(function (other) {
          other.classList.toggle('is-open', other === item);
        });

        var nextSrc = item.getAttribute('data-shot-src');
        var nextWebp = item.getAttribute('data-shot-webp');
        var nextAvif = item.getAttribute('data-shot-avif');
        var nextAlt = item.getAttribute('data-shot-alt');
        var nextNote = item.getAttribute('data-shot-note');

        if (syncImg && (nextWebp || nextSrc || nextAvif)) {
          swapPicture(syncImg, syncSource, nextWebp, nextSrc, nextAlt, syncAvif, nextAvif);
        }
        if (syncNote && nextNote) {
          syncNote.textContent = nextNote;
        }
      });
    });
  });

  /* 6. Dedicated /features/ Page Category Filter */
  var filterButtons = document.querySelectorAll('[data-features-filter]');
  var featureBands = document.querySelectorAll('[data-feature-category]');

  if (filterButtons.length && featureBands.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filterKey = btn.getAttribute('data-features-filter');

        filterButtons.forEach(function (other) {
          other.classList.toggle('is-active', other === btn);
        });

        featureBands.forEach(function (band) {
          var cat = band.getAttribute('data-feature-category');
          var visible = filterKey === 'all' || cat === filterKey;
          band.classList.toggle('is-hidden', !visible);
        });

        if (window.YdrWaveRefresh) window.YdrWaveRefresh();
      });
    });
  }

  /* 7. Preview Download Dialog */
  var dialog = document.getElementById('download-dialog');
  var dialogTitle = document.getElementById('dialog-title');
  var dialogMessage = document.getElementById('dialog-message');
  var dialogClose = document.getElementById('dialog-close');
  var dialogOk = document.getElementById('dialog-ok');

  var dialogCopy = {
    bazaar: {
      title: 'دریافت از کافه‌بازار (پیشنهادی)',
      body: 'این نسخه پیش‌نمایش است. در وب‌سایت نهایی، این دکمه به صفحه رسمی یادیار در کافه‌بازار متصل می‌شود و دریافت اشتراک ماهانه و آپدیت خودکار کاملاً پشتیبانی خواهد شد.'
    },
    apk: {
      title: 'دانلود مستقیم APK از GitHub Releases',
      body: 'در نسخه نهایی، فایل رسمی و امضاشده APK مستقیماً از مخزن انتشارهای گیت‌هاب (Releases) بدون مصرف ترافیک هاست دریافت می‌شود. نکته: برای تهیه اشتراک درون‌برنامه‌ای، نصب بودن کافه‌بازار روی گوشی الزامی است.'
    },
    googleplay: {
      title: 'انتشار در گوگل‌پلی (به‌زودی)',
      body: 'نسخه رسمی یادیار در Google Play در حال آماده‌سازی است و به‌زودی در دسترس قرار می‌گیرد. تا زمان انتشار، می‌توانید از کافه‌بازار یا دانلود مستقیم APK استفاده کنید.'
    },
    github: {
      title: 'مخزن انتشارها و گزارش باگ (GitHub)',
      body: 'در نسخه نهایی، این لینک به مخزن عمومی GitHub یادیار متصل می‌شود تا فقط فایل‌های رسمی APK در Releases، یادداشت تغییرات (Changelog) و بخش گزارش باگ (Issues) در دسترس باشند.'
    }
  };

  document.querySelectorAll('[data-download-trigger]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var kind = trigger.getAttribute('data-download-trigger') || 'bazaar';
      var info = dialogCopy[kind] || dialogCopy.bazaar;
      if (dialogTitle) dialogTitle.textContent = info.title;
      if (dialogMessage) dialogMessage.textContent = info.body;
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  function closeDialog() {
    if (dialog && dialog.open) dialog.close();
  }

  if (dialogClose) dialogClose.addEventListener('click', closeDialog);
  if (dialogOk) dialogOk.addEventListener('click', closeDialog);
  if (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });
  }

  /* 8. Unified High-Speed White Sine-Wave Line & Waveform Canvas Engine (1.25x DPR Cap, Visibility-Gated) */
  var waveCanvases = document.querySelectorAll('.ydr-wave-canvas');

  if (waveCanvases.length) {
    var WAVE_PRESETS = {
      hero: {
        mode: 'hero',
        bars: 'rgba(255, 255, 255, 0.13)',
        speed: 0.72,
        phaseOffset: 0.1
      },
      'wf-blue': { mode: 'ribbon', speed: 0.9, phaseOffset: 0.2 },
      'wf-peach': { mode: 'ribbon', speed: 0.82, phaseOffset: 1.7 },
      'wf-lilac': { mode: 'ribbon', speed: 0.86, phaseOffset: 3.1 },
      'wf-indigo': { mode: 'ribbon', speed: 0.78, phaseOffset: 4.5 },
      'wf-stage-blue': { mode: 'stage', speed: 0.74, phaseOffset: 0.4 },
      'wf-stage-peach': { mode: 'stage', speed: 0.74, phaseOffset: 1.9 },
      'wf-stage-lilac': { mode: 'stage', speed: 0.74, phaseOffset: 3.3 },
      'wf-stage-indigo': { mode: 'stage', speed: 0.74, phaseOffset: 4.7 },
      'frame-blue': { mode: 'frame', bars: 'rgba(255, 255, 255, 0.13)', speed: 0.68, phaseOffset: 0.5 },
      'frame-lilac': { mode: 'frame', bars: 'rgba(255, 255, 255, 0.13)', speed: 0.65, phaseOffset: 2.1 },
      'frame-peach': { mode: 'frame', bars: 'rgba(255, 255, 255, 0.13)', speed: 0.7, phaseOffset: 3.8 }
    };

    var instances = [];
    var visibleSet = new Set();
    var rafId = null;
    var lastFrameTime = 0;
    var MIN_FRAME_MS = 24; /* Smooth ~41fps cap to protect battery & main thread */

    function sizeCanvas(inst) {
      var rect = inst.canvas.getBoundingClientRect();
      var w = Math.round(rect.width);
      var h = Math.round(rect.height);
      if (w < 2 || h < 2) {
        inst.w = 0;
        inst.h = 0;
        return false;
      }
      var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      var bw = Math.round(w * dpr);
      var bh = Math.round(h * dpr);
      if (inst.w !== w || inst.h !== h || inst.dpr !== dpr) {
        inst.w = w;
        inst.h = h;
        inst.dpr = dpr;
        inst.canvas.width = bw;
        inst.canvas.height = bh;
        inst.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        inst.mistGrad = null;
      }
      return true;
    }

    function ensureMistGradient(inst) {
      if (inst.mistGrad) return;
      var g = inst.ctx.createLinearGradient(0, inst.h * 0.25, 0, inst.h);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.065)');
      g.addColorStop(0.6, 'rgba(255, 255, 255, 0.02)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      inst.mistGrad = g;
    }

    function drawWhiteSineCurve(ctx, w, h, baseY, amp1, amp2, freq1, freq2, phase, strokeStyle, lineWidth, fillMist) {
      var step = Math.max(6, Math.round(w / 44));
      ctx.beginPath();
      for (var x = 0; x <= w + step; x += step) {
        var cx = x > w ? w : x;
        var nx = cx / (w || 1);
        var y =
          baseY +
          Math.sin(nx * freq1 + phase) * amp1 +
          Math.sin(nx * freq2 - phase * 0.68) * amp2;
        if (x === 0) ctx.moveTo(cx, y);
        else ctx.lineTo(cx, y);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.stroke();

      if (fillMist) {
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = fillMist;
        ctx.fill();
      }
    }

    function renderCanvas(inst, tSec) {
      if (inst.w < 2 || inst.h < 2) return;
      var ctx = inst.ctx;
      var w = inst.w;
      var h = inst.h;
      var p = inst.preset;
      var phase = tSec * p.speed + (p.phaseOffset || 0);

      ctx.clearRect(0, 0, w, h);
      ensureMistGradient(inst);

      if (p.mode === 'ribbon') {
        drawWhiteSineCurve(ctx, w, h, h * 0.44, h * 0.14, h * 0.06, 4.1, 7.2, phase + 2.2, 'rgba(255, 255, 255, 0.1)', 1.0, null);
        drawWhiteSineCurve(ctx, w, h, h * 0.52, h * 0.16, h * 0.07, 4.6, 8.0, phase + 1.1, 'rgba(255, 255, 255, 0.24)', 1.35, inst.mistGrad);
        drawWhiteSineCurve(ctx, w, h, h * 0.6, h * 0.15, h * 0.06, 5.1, 8.8, phase, 'rgba(255, 255, 255, 0.52)', 1.9, null);
        drawWhiteSineCurve(ctx, w, h, h * 0.71, h * 0.1, h * 0.04, 5.6, 9.6, phase - 0.85, 'rgba(255, 255, 255, 0.16)', 1.05, null);
      } else if (p.mode === 'stage') {
        drawWhiteSineCurve(ctx, w, h, h * 0.48, h * 0.11, h * 0.05, 4.4, 7.8, phase + 1.4, 'rgba(255, 255, 255, 0.14)', 1.1, null);
        drawWhiteSineCurve(ctx, w, h, h * 0.6, h * 0.12, h * 0.05, 5.0, 8.7, phase + 0.4, 'rgba(255, 255, 255, 0.36)', 1.7, inst.mistGrad);
        drawWhiteSineCurve(ctx, w, h, h * 0.72, h * 0.08, h * 0.04, 5.5, 9.4, phase - 0.7, 'rgba(255, 255, 255, 0.18)', 1.0, null);
      } else if (p.mode === 'hero' || p.mode === 'frame') {
        drawWhiteSineCurve(ctx, w, h, h * 0.58, h * 0.075, h * 0.035, 4.2, 7.4, phase + 1.5, 'rgba(255, 255, 255, 0.14)', 1.05, null);
        drawWhiteSineCurve(ctx, w, h, h * 0.69, h * 0.07, h * 0.032, 4.9, 8.5, phase + 0.35, 'rgba(255, 255, 255, 0.34)', 1.65, inst.mistGrad);
        drawWhiteSineCurve(ctx, w, h, h * 0.79, h * 0.05, h * 0.024, 5.6, 9.2, phase - 0.9, 'rgba(255, 255, 255, 0.12)', 0.95, null);

        /* Subtle white harmonic waveform ticks behind Pixel Pro stage (left column in RTL) */
        var barCount = p.mode === 'hero' ? 24 : 18;
        var zoneStart = w * (p.mode === 'hero' ? 0.06 : 0.1);
        var zoneWidth = w * (p.mode === 'hero' ? 0.38 : 0.8);
        var gap = zoneWidth / barCount;
        var centerY = h * 0.5;
        ctx.fillStyle = p.bars;
        for (var i = 0; i < barCount; i++) {
          var wave = 0.42 + 0.58 * Math.abs(Math.sin(i * 0.48 - phase * 1.4));
          var barH = (p.mode === 'hero' ? h * 0.22 : h * 0.26) * wave;
          var bx = zoneStart + i * gap;
          ctx.fillRect(bx, centerY - barH * 0.5, 1.5, barH);
        }
      }
    }

    function tickLoop(now) {
      rafId = null;
      if (document.hidden || prefersReducedMotion || visibleSet.size === 0) return;

      if (now - lastFrameTime >= MIN_FRAME_MS) {
        lastFrameTime = now;
        var tSec = now * 0.001;
        visibleSet.forEach(function (inst) {
          if (inst.w < 2 || inst.h < 2) {
            if (!sizeCanvas(inst)) return;
          }
          renderCanvas(inst, tSec);
        });
      }
      rafId = window.requestAnimationFrame(tickLoop);
    }

    function ensureRafRunning() {
      if (prefersReducedMotion) {
        visibleSet.forEach(function (inst) {
          if (sizeCanvas(inst)) renderCanvas(inst, 0.4);
        });
        return;
      }
      if (!rafId && visibleSet.size > 0 && !document.hidden) {
        rafId = window.requestAnimationFrame(tickLoop);
      }
    }

    waveCanvases.forEach(function (canvas) {
      var ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;
      var presetKey = canvas.getAttribute('data-wave-preset') || 'wf-blue';
      var preset = WAVE_PRESETS[presetKey] || WAVE_PRESETS['wf-blue'];
      var inst = {
        canvas: canvas,
        ctx: ctx,
        preset: preset,
        w: 0,
        h: 0,
        dpr: 1,
        mistGrad: null
      };
      instances.push(inst);
    });

    if ('IntersectionObserver' in window) {
      var canvasObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var inst = instances.find(function (item) {
              return item.canvas === entry.target;
            });
            if (!inst) return;
            if (entry.isIntersecting) {
              sizeCanvas(inst);
              visibleSet.add(inst);
            } else {
              visibleSet.delete(inst);
            }
          });
          ensureRafRunning();
        },
        { rootMargin: '80px 0px', threshold: 0.01 }
      );
      instances.forEach(function (inst) {
        canvasObserver.observe(inst.canvas);
      });
    } else {
      instances.forEach(function (inst) {
        sizeCanvas(inst);
        visibleSet.add(inst);
      });
      ensureRafRunning();
    }

    if ('ResizeObserver' in window) {
      var resizeTimer = null;
      var ro = new ResizeObserver(function () {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
          var vh = window.innerHeight || 900;
          instances.forEach(function (inst) {
            var r = inst.canvas.getBoundingClientRect();
            if (r.width > 1 && r.height > 1 && r.bottom >= -80 && r.top <= vh + 80) {
              visibleSet.add(inst);
              sizeCanvas(inst);
            } else {
              visibleSet.delete(inst);
            }
          });
          ensureRafRunning();
        }, 70);
      });
      instances.forEach(function (inst) {
        if (inst.canvas.parentElement) ro.observe(inst.canvas.parentElement);
      });
    }

    window.YdrWaveRefresh = function () {
      window.setTimeout(function () {
        var vh = window.innerHeight || 900;
        instances.forEach(function (inst) {
          var r = inst.canvas.getBoundingClientRect();
          if (r.width > 1 && r.height > 1 && r.bottom >= -80 && r.top <= vh + 80) {
            visibleSet.add(inst);
            sizeCanvas(inst);
          } else {
            visibleSet.delete(inst);
          }
        });
        ensureRafRunning();
      }, 60);
    };
  }

  document.addEventListener('visibilitychange', function () {
    if (heroTabs.length) syncHeroTourLoop();
    if (workflowSection) syncWfSimLoop();
    if (!document.hidden && window.YdrWaveRefresh) window.YdrWaveRefresh();
  });
})();
