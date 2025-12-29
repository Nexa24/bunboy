// Bun Boy interactions
(function() {
  // Hero background rotator
  const heroBg = document.querySelector('.hero-bg');
  const heroImages = [
    'assets/img/Food img/korean-bun.avif',
    'assets/img/Food img/Chicken Tikka Bun.avif',
    'assets/img/Food img/Cream Bun.avif',
    'assets/img/bg-1.webp',
    'assets/img/bg-2.webp',
    'assets/img/bg-1.png',
    'assets/img/bg-2.png'
  ];
  let heroIdx = 0;
  function setHeroBackground(src) {
    if (!heroBg) return;
    heroBg.style.opacity = '0';
    setTimeout(() => {
      heroBg.style.backgroundImage = [
        "linear-gradient(135deg, rgba(255,156,26,0.35), rgba(255,156,26,0.15))",
        "radial-gradient(circle at 80% 20%, rgba(255,156,26,0.25), transparent 60%)",
        `url('${src}')`
      ].join(',');
      heroBg.style.backgroundSize = 'cover, cover, cover';
      heroBg.style.backgroundPosition = 'center, center, center';
      heroBg.style.opacity = '1';
    }, 500);
  }
  setHeroBackground(heroImages[heroIdx]);
  setInterval(() => {
    heroIdx = (heroIdx + 1) % heroImages.length;
    setHeroBackground(heroImages[heroIdx]);
  }, 7000);

  // Floating about image slider with crossfade
  const aboutFloat = document.querySelector('.about-float');
  const floatImages = [
    'assets/img/Food img/Butter Bun.avif',
    'assets/img/Food img/korean-bun.avif',
    'assets/img/Food img/Chicken Tikka Bun.avif',
    'assets/img/Food img/Dark Chocolate Bun.avif',
    'assets/img/bg-2.webp',
    'assets/img/bg-1.webp'
  ];
  let floatIdx = 0;
  if (aboutFloat) {
    const layerA = document.createElement('div');
    const layerB = document.createElement('div');
    layerA.className = 'layer show';
    layerB.className = 'layer';
    aboutFloat.appendChild(layerA);
    aboutFloat.appendChild(layerB);

    // Initialize first two images
    layerA.style.backgroundImage = `url('${floatImages[0]}')`;
    layerB.style.backgroundImage = `url('${floatImages[1]}')`;
    floatIdx = 2;

    let current = 0; // 0 -> A is visible, 1 -> B is visible
    const layers = [layerA, layerB];

    function crossfadeNext() {
      const nextLayer = (current + 1) % 2;
      // Preload next image on hidden layer
      const imgSrc = floatImages[floatIdx];
      layers[nextLayer].style.backgroundImage = `url('${imgSrc}')`;
      // Crossfade
      layers[nextLayer].classList.add('show');
      layers[current].classList.remove('show');
      current = nextLayer;
      floatIdx = (floatIdx + 1) % floatImages.length;
    }

    setInterval(crossfadeNext, 6000);
  }

  let currentLocation = null;

  // Load locations data
  fetch('data/locations.json')
    .then(res => res.json())
    .then(data => {
      const locations = data.locations || [];
      currentLocation = locations[0];
      updateLocation(currentLocation);

      // Location selector
      const selector = document.getElementById('locationSelect');
      if (selector) {
        selector.addEventListener('change', (e) => {
          currentLocation = locations.find(l => l.id === e.target.value);
          updateLocation(currentLocation);
        });
      }
    })
    .catch(err => console.error('Locations data load error:', err));

  function updateLocation(loc) {
    if (!loc) return;
    
    // Update location display
    document.getElementById('locationName').textContent = loc.name;
    document.getElementById('locationAddress').textContent = loc.address;
    const phoneEl = document.getElementById('locationPhone');
    if (phoneEl) {
      phoneEl.href = `tel:${loc.phone}`;
      phoneEl.textContent = loc.phone;
    }

    // Update direction buttons
    const dirBtns = [
      document.getElementById('directionsBtn'),
      document.getElementById('directionsHeroBtn'),
      document.getElementById('directionsLocationBtn')
    ];
    dirBtns.forEach(btn => {
      if (btn) btn.href = loc.mapLink;
    });

    // Update map
    const mapFrame = document.getElementById('locationMap');
    if (mapFrame && loc.coordinates) {
      const [lat, lng] = loc.coordinates.split('°').map(v => v.replace(/[°NES,]/g, '').trim());
      mapFrame.src = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.0!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0!5e0!3m2!1sen!2sin!4v1`;
    }
  }

  // Order drawer toggle
  const orderBtn = document.getElementById('orderOnlineBtn');
  const orderBtnHero = document.getElementById('orderOnlineBtnHero');
  const drawer = document.getElementById('orderDrawer');
  const closeDrawer = document.getElementById('closeDrawer');

  function toggleDrawer(open) {
    drawer.setAttribute('aria-hidden', String(!open));
    const expanded = open ? 'true' : 'false';
    if (orderBtn) orderBtn.setAttribute('aria-expanded', expanded);
  }

  [orderBtn, orderBtnHero].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => toggleDrawer(true));
  });
  if (closeDrawer) closeDrawer.addEventListener('click', () => toggleDrawer(false));
  drawer && drawer.addEventListener('click', (e) => {
    if (e.target === drawer) toggleDrawer(false);
  });

  // Load menu data
  fetch('data/menu.json')
    .then(res => res.json())
    .then(data => {
      renderBestSellers(data.bestSellers || []);
      renderCombos(data.combos || []);
      renderMenu(data.categories || []);
    })
    .catch(err => console.error('Menu data load error:', err));

  function formatINR(n) {
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
    } catch {
      return `₹${n}`;
    }
  }

  function renderBestSellers(items) {
    const wrap = document.getElementById('bestSellers');
    if (!wrap) return;
    const nameToImage = (name) => {
      const map = {
        'Almond Coffee Bun': 'assets/img/Food img/Almond Butter Bun.avif',
        'Korean Bun': 'assets/img/Food img/korean-bun.avif',
        'Chicken Tikka Bun': 'assets/img/Food img/Chicken Tikka Bun.avif',
        'Butter Chicken Pav': null,
        'Cream Bun': 'assets/img/Food img/Cream Bun.avif',
        'Butter Bun': 'assets/img/Food img/Butter Bun.avif',
        'Cheese Bun': 'assets/img/Food img/Cheese bun.avif',
        'Dark Chocolate Bun': 'assets/img/Food img/Dark Chocolate Bun.avif',
        'Nutella Bombocini': 'assets/img/Food img/bun-nutella.avif'
      };
      return map[name] || null;
    };

    wrap.innerHTML = items.map(it => {
      const img = nameToImage(it.name);
      const thumbStyle = img ? ` style="background-image:url('${img}'); background-size:cover; background-position:center;"` : '';
      const thumbInner = img ? '' : 'Food photo';
      return `
      <article class="item">
        <div class="thumb"${thumbStyle}>${thumbInner}</div>
        <div class="info">
          <div class="name">${it.name}</div>
          <div class="meta">${it.category || ''}${it.price ? ' · ' + formatINR(it.price) : ''}</div>
        </div>
      </article>`;
    }).join('');
  }

  function renderCombos(items) {
    const wrap = document.getElementById('comboCards');
    if (!wrap) return;
    wrap.innerHTML = items.map(it => `
      <article class="combo">
        <div class="name">${it.name}</div>
        <div class="price">${formatINR(it.price)}</div>
        ${it.items ? `<div class="list">${it.items.map(x => `<div>• ${x}</div>`).join('')}</div>` : ''}
      </article>
    `).join('');
  }

  function renderMenu(categories) {
    const tabs = document.getElementById('menuTabs');
    const panels = document.getElementById('menuPanels');
    if (!tabs || !panels) return;

    tabs.innerHTML = categories.map((c, i) => `
      <button class="tab" role="tab" aria-selected="${i===0}" aria-controls="panel-${i}" id="tab-${i}">${c.name}</button>
    `).join('');
    panels.innerHTML = categories.map((c, i) => `
      <details class="panel" id="panel-${i}" ${i===0 ? 'open' : ''}>
        <summary>${c.name}</summary>
        <div class="items">
          ${Array.isArray(c.items) && c.items.length ? c.items.map(item => `
            <div class="item-row">
              <div class="name">${item.name}</div>
              <div class="price">${item.price != null ? formatINR(item.price) : '<span class="note">Add price</span>'}</div>
            </div>
          `).join('') : '<div class="note">Menu items coming soon</div>'}
        </div>
      </details>
    `).join('');

    // Tab behavior: open matching panel
    tabs.querySelectorAll('.tab').forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');
        panels.querySelectorAll('.panel').forEach((p, pi) => {
          if (pi === i) p.setAttribute('open', '');
          else p.removeAttribute('open');
        });
        document.getElementById(`panel-${i}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }
})();
