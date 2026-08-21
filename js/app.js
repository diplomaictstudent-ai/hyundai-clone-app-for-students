/**
 * Hyundai Motors Official Interactive Web Application
 * Master Controller for Slider, Lineup, Comparator, 360 Explorer & Finance
 */

document.addEventListener('DOMContentLoaded', () => {
  // State Management
  const state = {
    currentHeroIndex: 0,
    currentHeroAngle: 'front',
    currentHeroColorIndex: 0,
    isAutoplayActive: true,
    autoplayTimer: null,
    autoplayIntervalMs: 6500,
    activeCategory: 'all',
    compareList: [], // max 3 car objects
    explorerCarId: 'ioniq-5',
    explorerAngle: 'front',
    theme: 'dark'
  };

  // DOM Elements - Hero
  const heroTitle = document.getElementById('heroTitle');
  const heroBadge = document.getElementById('heroBadge');
  const heroTagline = document.getElementById('heroTagline');
  const heroPrice = document.getElementById('heroPrice');
  const heroLease = document.getElementById('heroLease');
  const heroCarImg = document.getElementById('heroCarImg');
  const heroColorSwatches = document.getElementById('heroColorSwatches');
  const heroAngleBtns = document.querySelectorAll('.angle-btn');
  const heroPrevBtn = document.getElementById('heroPrevBtn');
  const heroNextBtn = document.getElementById('heroNextBtn');
  const heroCounterCurrent = document.getElementById('heroCounterCurrent');
  const heroCounterTotal = document.getElementById('heroCounterTotal');
  const heroSliderDots = document.getElementById('heroSliderDots');
  const heroAutoplayBtn = document.getElementById('heroAutoplayBtn');
  const heroExploreBtn = document.getElementById('heroExploreBtn');
  const heroTestDriveBtn = document.getElementById('heroTestDriveBtn');

  // DOM Elements - Specs HUD
  const specPowerVal = document.getElementById('specPowerVal');
  const specPowerSub = document.getElementById('specPowerSub');
  const specAccelVal = document.getElementById('specAccelVal');
  const specAccelSub = document.getElementById('specAccelSub');
  const specRangeVal = document.getElementById('specRangeVal');
  const specRangeSub = document.getElementById('specRangeSub');
  const specChargeVal = document.getElementById('specChargeVal');
  const specChargeSub = document.getElementById('specChargeSub');

  // DOM Elements - Lineup Grid & Filters
  const lineupGrid = document.getElementById('lineupGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');

  // DOM Elements - Explorer
  const explorerSelect = document.getElementById('explorerSelect');
  const explorerImage = document.getElementById('explorerImage');
  const explorerAngleBtns = document.querySelectorAll('.angle-switch-btn');

  // DOM Elements - Compare Tray & Modals
  const compareDrawer = document.getElementById('compareDrawer');
  const compareTraySlots = document.getElementById('compareTraySlots');
  const compareCountSpan = document.getElementById('compareCountSpan');
  const openCompareModalBtn = document.getElementById('openCompareModalBtn');
  const clearCompareBtn = document.getElementById('clearCompareBtn');
  const compareModal = document.getElementById('compareModal');
  const compareTableContainer = document.getElementById('compareTableContainer');

  // DOM Elements - Quick Specs Modal
  const specsModal = document.getElementById('specsModal');
  const specsModalBody = document.getElementById('specsModalBody');
  const specsModalTitle = document.getElementById('specsModalTitle');

  // DOM Elements - Test Drive Modal
  const testDriveModal = document.getElementById('testDriveModal');
  const testDriveForm = document.getElementById('testDriveForm');
  const testDriveModelSelect = document.getElementById('testDriveModelSelect');

  // DOM Elements - Calculator
  const calcPriceSlider = document.getElementById('calcPriceSlider');
  const calcPriceVal = document.getElementById('calcPriceVal');
  const calcDownSlider = document.getElementById('calcDownSlider');
  const calcDownVal = document.getElementById('calcDownVal');
  const calcAprSlider = document.getElementById('calcAprSlider');
  const calcAprVal = document.getElementById('calcAprVal');
  const termPills = document.querySelectorAll('.term-pill');
  const calcMonthlyNumber = document.getElementById('calcMonthlyNumber');
  const calcTotalLoanVal = document.getElementById('calcTotalLoanVal');
  const calcTotalInterestVal = document.getElementById('calcTotalInterestVal');

  // DOM Elements - Utilities
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const navLinks = document.getElementById('navLinks');
  const siteHeader = document.querySelector('.site-header');
  const toastMsg = document.getElementById('toastMsg');
  const toastText = document.getElementById('toastText');

  // Safe Image Helper with Fallback
  function setSafeImage(imgElement, src) {
    if (!imgElement) return;
    imgElement.onerror = () => {
      imgElement.src = 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80';
      imgElement.onerror = null;
    };
    imgElement.src = src;
  }

  // =========================================================================
  // 1. HERO SHOWCASE & SLIDER CONTROLLER
  // =========================================================================
  function initHeroSlider() {
    if (typeof HYUNDAI_CARS === 'undefined' || !HYUNDAI_CARS.length) return;

    heroCounterTotal.textContent = String(HYUNDAI_CARS.length).padStart(2, '0');

    // Create dots
    heroSliderDots.innerHTML = '';
    HYUNDAI_CARS.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot ' + (idx === 0 ? 'active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (idx + 1));
      dot.addEventListener('click', () => {
        state.currentHeroIndex = idx;
        state.currentHeroAngle = 'front';
        state.currentHeroColorIndex = 0;
        updateHeroSlide();
        resetAutoplay();
      });
      heroSliderDots.appendChild(dot);
    });

    // Populate Explorer Dropdown & Test Drive Dropdown
    explorerSelect.innerHTML = '';
    testDriveModelSelect.innerHTML = '';
    HYUNDAI_CARS.forEach(car => {
      const opt1 = document.createElement('option');
      opt1.value = car.id;
      opt1.textContent = car.name;
      explorerSelect.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = car.id;
      opt2.textContent = car.name + ' (' + car.priceFormatted + ')';
      testDriveModelSelect.appendChild(opt2);
    });

    updateHeroSlide();
    startAutoplay();
  }

  function updateHeroSlide() {
    const car = HYUNDAI_CARS[state.currentHeroIndex];
    if (!car) return;

    // Update Counter & Dots
    heroCounterCurrent.textContent = String(state.currentHeroIndex + 1).padStart(2, '0');
    const dots = heroSliderDots.querySelectorAll('.slider-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === state.currentHeroIndex);
    });

    // Animate Image Transition
    heroCarImg.classList.remove('fade-in');
    heroCarImg.classList.add('fade-out');

    setTimeout(() => {
      // Pick active image based on angle or color
      let displayImg = car.angles[state.currentHeroAngle] || car.heroImage;
      if (state.currentHeroAngle === 'front' && car.colors[state.currentHeroColorIndex]) {
        displayImg = car.colors[state.currentHeroColorIndex].image;
      }
      setSafeImage(heroCarImg, displayImg);
      heroCarImg.alt = car.name + ' in ' + (car.colors[state.currentHeroColorIndex] ? car.colors[state.currentHeroColorIndex].name : 'Signature Trim');

      heroCarImg.classList.remove('fade-out');
      heroCarImg.classList.add('fade-in');
    }, 200);

    // Update Text info
    heroBadge.textContent = car.badge;
    heroBadge.className = 'badge-tag ' + (car.category === 'n-performance' ? 'n-badge' : car.category === 'electric' ? '' : 'hybrid-badge');
    heroTitle.textContent = car.name;
    heroTagline.textContent = car.tagline;
    heroPrice.textContent = car.priceFormatted;
    heroLease.textContent = 'Est. ' + car.estLease;

    // Update Specs HUD
    specPowerVal.textContent = car.specs.power;
    specPowerSub.textContent = car.specs.powerLabel || 'Output';
    specAccelVal.textContent = car.specs.acceleration;
    specAccelSub.textContent = car.specs.accelerationLabel || '0-60 MPH';
    specRangeVal.textContent = car.specs.range;
    specRangeSub.textContent = car.specs.rangeLabel || 'Range / MPG';
    specChargeVal.textContent = car.specs.charging;
    specChargeSub.textContent = car.specs.chargingLabel || 'Technology';

    // Render Color Swatches
    heroColorSwatches.innerHTML = '';
    car.colors.forEach((color, cIdx) => {
      const swatch = document.createElement('button');
      swatch.className = 'color-swatch ' + (cIdx === state.currentHeroColorIndex ? 'active' : '');
      swatch.style.backgroundColor = color.hex;
      swatch.title = color.name;
      swatch.setAttribute('aria-label', color.name);
      swatch.addEventListener('click', () => {
        state.currentHeroColorIndex = cIdx;
        state.currentHeroAngle = 'front';
        updateHeroAngleBtns();
        updateHeroSlide();
        resetAutoplay();
      });
      heroColorSwatches.appendChild(swatch);
    });

    updateHeroAngleBtns();
  }

  function updateHeroAngleBtns() {
    heroAngleBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.angle === state.currentHeroAngle);
    });
  }

  // Next & Prev Buttons Handlers
  function nextSlide() {
    state.currentHeroIndex = (state.currentHeroIndex + 1) % HYUNDAI_CARS.length;
    state.currentHeroAngle = 'front';
    state.currentHeroColorIndex = 0;
    updateHeroSlide();
  }

  function prevSlide() {
    state.currentHeroIndex = (state.currentHeroIndex - 1 + HYUNDAI_CARS.length) % HYUNDAI_CARS.length;
    state.currentHeroAngle = 'front';
    state.currentHeroColorIndex = 0;
    updateHeroSlide();
  }

  heroNextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  heroPrevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  // Hero Angles Click
  heroAngleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.currentHeroAngle = btn.dataset.angle;
      updateHeroAngleBtns();
      updateHeroSlide();
      resetAutoplay();
    });
  });

  // Keyboard navigation for carousel
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight') {
      nextSlide();
      resetAutoplay();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
      resetAutoplay();
    }
  });

  // Touch Swipe for Mobile on Hero
  let touchStartX = 0;
  let touchEndX = 0;
  const heroStage = document.getElementById('heroSliderStage');
  if (heroStage) {
    heroStage.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    heroStage.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        nextSlide();
        resetAutoplay();
      } else if (touchEndX - touchStartX > 50) {
        prevSlide();
        resetAutoplay();
      }
    }, { passive: true });
  }

  // Autoplay Logic
  function startAutoplay() {
    state.autoplayTimer = setInterval(() => {
      if (state.isAutoplayActive) {
        nextSlide();
      }
    }, state.autoplayIntervalMs);
  }

  function resetAutoplay() {
    clearInterval(state.autoplayTimer);
    startAutoplay();
  }

  heroAutoplayBtn.addEventListener('click', () => {
    state.isAutoplayActive = !state.isAutoplayActive;
    heroAutoplayBtn.innerHTML = state.isAutoplayActive ? '❚❚' : '▶';
    heroAutoplayBtn.title = state.isAutoplayActive ? 'Pause Autoplay' : 'Resume Autoplay';
    showToast(state.isAutoplayActive ? 'Showcase Autoplay Resumed' : 'Showcase Autoplay Paused');
  });

  heroExploreBtn.addEventListener('click', () => {
    const car = HYUNDAI_CARS[state.currentHeroIndex];
    openSpecsModal(car);
  });

  heroTestDriveBtn.addEventListener('click', () => {
    const car = HYUNDAI_CARS[state.currentHeroIndex];
    openTestDriveModal(car.id);
  });

  // =========================================================================
  // 2. VEHICLE LINEUP GRID & FILTER SYSTEM
  // =========================================================================
  function renderLineupGrid() {
    lineupGrid.innerHTML = '';
    const filtered = HYUNDAI_CARS.filter(car => {
      if (state.activeCategory === 'all') return true;
      if (state.activeCategory === 'electric') return car.category === 'electric';
      if (state.activeCategory === 'suvs') return car.category === 'suvs';
      if (state.activeCategory === 'n-performance') return car.category === 'n-performance';
      if (state.activeCategory === 'sedans') return car.type.toLowerCase().includes('sedan') || car.id === 'ioniq-6' || car.id === 'elantra-n';
      return true;
    });

    filtered.forEach(car => {
      const isCompared = state.compareList.some(c => c.id === car.id);
      const card = document.createElement('div');
      card.className = 'car-card';
      
      const badgeClass = car.category === 'n-performance' ? 'n-badge' : (car.category === 'electric' ? '' : 'hybrid-badge');
      const powerMain = car.specs.power.split(' ')[0];
      const rangeMain = car.specs.range.split(' ')[0] + ' ' + (car.specs.range.includes('MPG') ? 'MPG' : 'mi');

      card.innerHTML = 
        '<div class="car-card-media">' +
          '<img class="car-card-img" src="' + car.heroImage + '" alt="' + car.name + '" loading="lazy" />' +
          '<div class="car-card-badges">' +
            '<span class="badge-tag ' + badgeClass + '">' + car.badge + '</span>' +
          '</div>' +
          '<label class="compare-checkbox-label" title="Add to side-by-side comparison">' +
            '<input type="checkbox" class="compare-chk" data-id="' + car.id + '" ' + (isCompared ? 'checked' : '') + '>' +
            '<span>Compare</span>' +
          '</label>' +
        '</div>' +
        '<div class="car-card-body">' +
          '<div class="car-card-title-row">' +
            '<div>' +
              '<h3 class="car-card-name">' + car.name + '</h3>' +
              '<p class="car-card-type">' + car.type + '</p>' +
            '</div>' +
            '<div>' +
              '<div class="car-card-price">' + car.priceFormatted + '</div>' +
              '<div class="car-card-lease">Est. ' + car.estLease + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="car-specs-pill-grid">' +
            '<div class="spec-pill">' +
              '<span class="spec-pill-title">Power</span>' +
              '<span class="spec-pill-val">' + powerMain + ' hp</span>' +
            '</div>' +
            '<div class="spec-pill">' +
              '<span class="spec-pill-title">0-60 MPH</span>' +
              '<span class="spec-pill-val">' + car.specs.acceleration + '</span>' +
            '</div>' +
            '<div class="spec-pill">' +
              '<span class="spec-pill-title">Range/MPG</span>' +
              '<span class="spec-pill-val">' + rangeMain + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="car-card-actions">' +
            '<button class="btn-primary card-quick-view-btn" data-id="' + car.id + '">Quick Specs</button>' +
            '<button class="btn-secondary card-drive-btn" data-id="' + car.id + '">Test Drive</button>' +
          '</div>' +
        '</div>';

      // Safe image attach
      const imgEl = card.querySelector('.car-card-img');
      setSafeImage(imgEl, car.heroImage);

      // Event listeners
      card.querySelector('.compare-chk').addEventListener('change', (e) => {
        toggleCompareCar(car, e.target.checked);
      });

      card.querySelector('.card-quick-view-btn').addEventListener('click', () => {
        openSpecsModal(car);
      });

      card.querySelector('.card-drive-btn').addEventListener('click', () => {
        openTestDriveModal(car.id);
      });

      lineupGrid.appendChild(card);
    });
  }

  // Filter Tabs Event
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeCategory = tab.dataset.category;
      renderLineupGrid();
    });
  });

  // =========================================================================
  // 3. SIDE-BY-SIDE CAR COMPARISON SYSTEM
  // =========================================================================
  function toggleCompareCar(car, isChecked) {
    if (isChecked) {
      if (state.compareList.length >= 3) {
        showToast('You can compare up to 3 Hyundai vehicles simultaneously.');
        renderLineupGrid();
        return;
      }
      if (!state.compareList.some(c => c.id === car.id)) {
        state.compareList.push(car);
        showToast('Added ' + car.name + ' to comparison tray');
      }
    } else {
      state.compareList = state.compareList.filter(c => c.id !== car.id);
    }
    updateCompareDrawer();
  }

  function updateCompareDrawer() {
    if (state.compareList.length > 0) {
      compareDrawer.classList.add('show');
    } else {
      compareDrawer.classList.remove('show');
    }

    compareCountSpan.textContent = state.compareList.length;
    compareTraySlots.innerHTML = '';

    state.compareList.forEach(car => {
      const slot = document.createElement('div');
      slot.className = 'compare-slot';
      slot.innerHTML = 
        '<img src="' + car.heroImage + '" alt="' + car.name + '" />' +
        '<span class="compare-slot-name">' + car.name + '</span>' +
        '<button class="compare-remove-btn" title="Remove" data-id="' + car.id + '">&times;</button>';
      slot.querySelector('.compare-remove-btn').addEventListener('click', () => {
        toggleCompareCar(car, false);
        renderLineupGrid();
      });
      compareTraySlots.appendChild(slot);
    });
  }

  clearCompareBtn.addEventListener('click', () => {
    state.compareList = [];
    updateCompareDrawer();
    renderLineupGrid();
    showToast('Comparison tray cleared');
  });

  openCompareModalBtn.addEventListener('click', () => {
    if (state.compareList.length === 0) return;
    renderCompareTable();
    openModal(compareModal);
  });

  function renderCompareTable() {
    const list = state.compareList;
    let html = 
      '<table class="compare-table">' +
        '<thead>' +
          '<tr>' +
            '<th>Feature / Specification</th>' +
            list.map(c => '<th><div style="font-size:1.1rem; font-weight:800; color:var(--text-main);">' + c.name + '</div><img src="' + c.heroImage + '" style="width:100%; height:120px; object-fit:cover; border-radius:8px; margin-top:8px;"></th>').join('') +
          '</tr>' +
        '</thead>' +
        '<tbody>' +
          '<tr>' +
            '<th>Starting MSRP</th>' +
            list.map(c => '<td style="color:var(--hyundai-cyan); font-weight:800; font-size:1.1rem;">' + c.priceFormatted + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>Category / Type</th>' +
            list.map(c => '<td>' + c.type + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>Horsepower / Powertrain</th>' +
            list.map(c => '<td>' + c.specs.power + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>0-60 MPH Acceleration</th>' +
            list.map(c => '<td>' + c.specs.acceleration + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>Efficiency / Max Range</th>' +
            list.map(c => '<td>' + c.specs.range + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>Drivetrain</th>' +
            list.map(c => '<td>' + c.specs.drivetrain + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>Seating Capacity</th>' +
            list.map(c => '<td>' + c.specs.seating + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>Max Cargo Volume</th>' +
            list.map(c => '<td>' + c.specs.cargo + '</td>').join('') +
          '</tr>' +
          '<tr>' +
            '<th>Charging / Fuel Tech</th>' +
            list.map(c => '<td>' + c.specs.charging + '</td>').join('') +
          '</tr>' +
        '</tbody>' +
      '</table>';
    compareTableContainer.innerHTML = html;
  }

  // =========================================================================
  // 4. 360° MULTI-ANGLE & COCKPIT EXPLORER
  // =========================================================================
  function initExplorer() {
    explorerSelect.addEventListener('change', (e) => {
      state.explorerCarId = e.target.value;
      updateExplorerView();
    });

    explorerAngleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        explorerAngleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.explorerAngle = btn.dataset.angle;
        updateExplorerView();
      });
    });

    updateExplorerView();
  }

  function updateExplorerView() {
    const car = HYUNDAI_CARS.find(c => c.id === state.explorerCarId) || HYUNDAI_CARS[0];
    const imgSrc = car.angles[state.explorerAngle] || car.heroImage;
    setSafeImage(explorerImage, imgSrc);
    explorerImage.alt = car.name + ' ' + state.explorerAngle + ' view';
  }

  // =========================================================================
  // 5. FINANCING & MONTHLY PAYMENT CALCULATOR
  // =========================================================================
  let selectedTermMonths = 60;

  function initCalculator() {
    calcPriceSlider.addEventListener('input', () => {
      calcPriceVal.textContent = '$' + parseInt(calcPriceSlider.value).toLocaleString();
      calculatePayment();
    });

    calcDownSlider.addEventListener('input', () => {
      calcDownVal.textContent = '$' + parseInt(calcDownSlider.value).toLocaleString();
      calculatePayment();
    });

    calcAprSlider.addEventListener('input', () => {
      calcAprVal.textContent = parseFloat(calcAprSlider.value).toFixed(1) + '%';
      calculatePayment();
    });

    termPills.forEach(pill => {
      pill.addEventListener('click', () => {
        termPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        selectedTermMonths = parseInt(pill.dataset.term);
        calculatePayment();
      });
    });

    calculatePayment();
  }

  function calculatePayment() {
    const price = parseFloat(calcPriceSlider.value) || 42000;
    const down = parseFloat(calcDownSlider.value) || 5000;
    const apr = parseFloat(calcAprSlider.value) || 4.9;
    const n = selectedTermMonths || 60;

    const principal = Math.max(0, price - down);
    const r = (apr / 100) / 12;

    let monthly = 0;
    if (r > 0 && principal > 0) {
      monthly = principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    } else {
      monthly = principal / n;
    }

    const totalPaid = (monthly * n) + down;
    const totalInterest = Math.max(0, (monthly * n) - principal);

    calcMonthlyNumber.textContent = '$' + Math.round(monthly);
    calcTotalLoanVal.textContent = '$' + Math.round(principal).toLocaleString();
    calcTotalInterestVal.textContent = '$' + Math.round(totalInterest).toLocaleString();
  }

  // =========================================================================
  // 6. QUICK SPECS MODAL & TEST DRIVE MODAL
  // =========================================================================
  function openSpecsModal(car) {
    specsModalTitle.textContent = car.year + ' ' + car.name + ' - Complete Specifications';
    
    const featuresHtml = car.features.map(f => '<li style="display:flex; align-items:flex-start; gap:8px; font-size:0.88rem; color:var(--text-main);"><span style="color:var(--hyundai-cyan);">✔</span> ' + f + '</li>').join('');

    specsModalBody.innerHTML = 
      '<div style="display:grid; grid-template-columns: 1fr 1fr; gap:30px; align-items:start;">' +
        '<div>' +
          '<img src="' + car.heroImage + '" style="width:100%; border-radius:var(--radius-md); box-shadow:var(--shadow-sm); margin-bottom:16px;" />' +
          '<p style="color:var(--text-muted); font-size:0.92rem; line-height:1.6;">' + car.overview + '</p>' +
        '</div>' +
        '<div>' +
          '<h4 style="font-size:1.1rem; color:var(--hyundai-cyan); margin-bottom:12px;">Standard Key Features</h4>' +
          '<ul style="list-style:none; display:flex; flex-direction:column; gap:10px; margin-bottom:24px;">' +
            featuresHtml +
          '</ul>' +
          '<h4 style="font-size:1.1rem; color:var(--hyundai-cyan); margin-bottom:12px;">Technical Metrics</h4>' +
          '<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">' +
            '<div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px;">' +
              '<div style="font-size:0.75rem; color:var(--text-dim);">DRIVETRAIN</div>' +
              '<div style="font-weight:700; font-size:0.9rem;">' + car.specs.drivetrain + '</div>' +
            '</div>' +
            '<div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px;">' +
              '<div style="font-size:0.75rem; color:var(--text-dim);">SEATING CAPACITY</div>' +
              '<div style="font-weight:700; font-size:0.9rem;">' + car.specs.seating + '</div>' +
            '</div>' +
            '<div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px;">' +
              '<div style="font-size:0.75rem; color:var(--text-dim);">TOP SPEED</div>' +
              '<div style="font-weight:700; font-size:0.9rem;">' + car.specs.topSpeed + '</div>' +
            '</div>' +
            '<div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px;">' +
              '<div style="font-size:0.75rem; color:var(--text-dim);">MAX CARGO</div>' +
              '<div style="font-weight:700; font-size:0.9rem;">' + car.specs.cargo + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="margin-top:24px;">' +
            '<button class="btn-primary modal-book-btn" style="width:100%;">Schedule VIP Test Drive</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    specsModalBody.querySelector('.modal-book-btn').addEventListener('click', () => {
      closeModal(specsModal);
      openTestDriveModal(car.id);
    });

    openModal(specsModal);
  }

  function openTestDriveModal(preselectedCarId) {
    if (preselectedCarId) {
      testDriveModelSelect.value = preselectedCarId;
    }
    openModal(testDriveModal);
  }

  testDriveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const carName = testDriveModelSelect.options[testDriveModelSelect.selectedIndex].text;
    closeModal(testDriveModal);
    showToast('🎉 Test Drive Booked for ' + carName + '! A Hyundai Concierge will contact you shortly.');
    testDriveForm.reset();
  });

  // Modal Helpers
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      closeModal(modal);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // =========================================================================
  // 7. TOAST NOTIFICATIONS & THEME ENGINE
  // =========================================================================
  let toastTimer = null;
  function showToast(message) {
    toastText.textContent = message;
    toastMsg.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastMsg.classList.remove('show');
    }, 4000);
  }

  // Theme Switcher
  themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    themeToggleBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    showToast('Switched to ' + state.theme.toUpperCase() + ' Mode');
  });

  // Mobile Menu Toggle
  mobileToggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });

  // Navbar Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  });

  // Initialize Everything
  initHeroSlider();
  renderLineupGrid();
  initExplorer();
  initCalculator();
});
