// ===== SEARCH =====
function openSearch() {
  document.getElementById('searchOverlay').classList.add('active');
  setTimeout(() => document.getElementById('searchInput').focus(), 100);
}
function closeSearch() {
  document.getElementById('searchOverlay').classList.remove('active');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';
}
function runSearch(query) {
  const results = document.getElementById('searchResults');
  query = query.trim().toLowerCase();
  if (!query) { results.innerHTML = ''; return; }

  const matches = [];
  Object.values(PRODUCTS).forEach(category => {
    category.forEach(p => {
      if (
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query))
      ) matches.push(p);
    });
  });

  if (matches.length === 0) {
    results.innerHTML = '<div class="search-empty">Ничего не найдено</div>';
    return;
  }
  results.innerHTML = matches.slice(0, 8).map(p => `
    <div class="search-result-item" onclick="selectSearchResult('${p.id}')">
      <img class="search-result-img" src="${p.image}" alt="${p.name}" />
      <div class="search-result-info">
        <h5>${p.name}</h5>
        <span>${p.price}</span>
      </div>
    </div>
  `).join('');
}
function selectSearchResult(id) {
  closeSearch();
  let found = null, foundCat = null;
  Object.entries(PRODUCTS).forEach(([cat, items]) => {
    const p = items.find(x => x.id === id);
    if (p) { found = p; foundCat = cat; }
  });
  if (found) openProductModal(found);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSearch();
});

// ===== PAGE LOADER =====
function hideLoader() {
  const loader = document.getElementById('pageLoader');
  if (loader) loader.classList.add('hidden');
}
// Hide on DOMContentLoaded (fast), or after 2.5s max as fallback
document.addEventListener('DOMContentLoaded', () => setTimeout(hideLoader, 300));
setTimeout(hideLoader, 2500);

// ===== SPARKS ANIMATION (disabled) =====
(function () {
  return; // sparks removed
  const canvas = document.getElementById('sparksCanvas');
  if (!canvas) return;

  // Put canvas inside hero, behind text (z-index between bg and content)
  const hero = document.getElementById('hero');
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '2';
  hero.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];

  // Spark origin — drill tip position
  function getOrigin() {
    return {
      x: canvas.width  * 0.60,
      y: canvas.height * 0.50
    };
  }

  // Realistic spark: starts white-hot, cools to yellow → orange → red → fades
  function getColor(t) {
    // t: 1.0 = fresh (hot), 0.0 = cold (fading)
    if (t > 0.85) return `rgb(255,255,${Math.floor(200 + 55 * t)})`; // white-hot
    if (t > 0.65) return `rgb(255,${Math.floor(180 + 75 * t)},0)`;   // yellow
    if (t > 0.35) return `rgb(255,${Math.floor(80  + 80 * t)},0)`;   // orange
    return             `rgb(${Math.floor(180 + 75*t)},0,0)`;          // red → dark red
  }

  class Spark {
    constructor() { this.init(); }
    init() {
      const o = getOrigin();
      this.x  = o.x + (Math.random() - 0.5) * 24;
      this.y  = o.y + (Math.random() - 0.5) * 24;

      // Realistic burst: mostly sideways/upward fan
      const spread = (Math.random() - 0.5) * Math.PI * 1.6;
      const baseAngle = -Math.PI / 2 + spread; // upward cone
      const speed = Math.random() * 11 + 3;
      this.vx  = Math.cos(baseAngle) * speed * (Math.random() > 0.5 ? 1 : -1);
      this.vy  = Math.sin(baseAngle) * speed - Math.random() * 3;

      this.maxLife = Math.random() * 0.7 + 0.5; // 0.5 – 1.2 sec equivalent
      this.age     = 0;
      this.decay   = Math.random() * 0.012 + 0.007;
      this.size    = Math.random() * 2 + 0.6;

      // Occasional longer sparks
      this.long = Math.random() < 0.3;
    }

    get t() { return Math.max(0, 1 - this.age / this.maxLife); }

    update() {
      this.vy  += 0.22;        // gravity
      this.vx  *= 0.982;       // air drag
      this.vy  *= 0.982;
      this.x   += this.vx;
      this.y   += this.vy;
      this.age += this.decay;
    }

    draw() {
      const t = this.t;
      if (t <= 0) return;
      const color = getColor(t);
      const trailLen = this.long ? 7 : 3.5;

      ctx.save();
      ctx.globalAlpha = Math.min(1, t * 1.4);
      ctx.lineCap = 'round';

      // Glow
      ctx.shadowColor = color;
      ctx.shadowBlur  = this.long ? 14 : 8;

      // Trail line
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - this.vx * trailLen, this.y - this.vy * trailLen);
      ctx.strokeStyle = color;
      ctx.lineWidth   = this.size;
      ctx.stroke();

      // Hot tip dot
      if (t > 0.5) {
        ctx.fillStyle   = t > 0.8 ? '#FFFFFF' : '#FFEE88';
        ctx.shadowBlur  = 18;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    get dead() { return this.t <= 0; }
  }

  // Pre-populate with staggered ages
  for (let i = 0; i < 160; i++) {
    const s = new Spark();
    s.age = Math.random() * s.maxLife;
    particles.push(s);
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Emit new sparks every frame — burst feel
    const emit = Math.random() < 0.7 ? 6 : 3;
    for (let i = 0; i < emit; i++) particles.push(new Spark());

    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].dead) {
        particles[i] = new Spark(); // recycle
      }
    }

    requestAnimationFrame(loop);
  }
  loop();
})();

// ===== ORDER MODAL =====
let currentOrderProduct = null;

function openOrderModal() {
  if (!currentOrderProduct) return;
  document.getElementById('orderProductName').textContent = currentOrderProduct.name;
  document.getElementById('orderProductPrice').textContent = currentOrderProduct.price;
  document.getElementById('orderProductInput').value = currentOrderProduct.name;
  document.getElementById('orderPriceInput').value = currentOrderProduct.price;
  document.getElementById('productModal').classList.remove('active');
  document.getElementById('orderModal').classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('closeOrderModal').addEventListener('click', () => {
    document.getElementById('orderModal').classList.remove('active');
    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  document.getElementById('orderModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) {
      document.getElementById('orderModal').classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const form = this;
    const data = new FormData(form);
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() })
      .then(() => {
        document.getElementById('orderModal').classList.remove('active');
        document.body.style.overflow = '';
        const toast = document.getElementById('toast');
        toast.textContent = '✅ Заявка принята! Свяжемся с вами скоро.';
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); toast.textContent = '✅ Заявка отправлена! Перезвоним скоро.'; }, 4000);
        form.reset();
      });
  });
});

// ===== CATALOG MODALS =====
function closeAllModals() {
  document.getElementById('categoryModal').classList.remove('active');
  document.getElementById('productModal').classList.remove('active');
  document.body.style.overflow = '';
}

let galleryImages = [];
let galleryIndex = 0;

function setGalleryImage(index) {
  galleryIndex = index;
  const img = document.getElementById('productDetailImg');
  img.style.opacity = '0';
  setTimeout(() => {
    img.src = galleryImages[index];
    img.style.opacity = '1';
  }, 150);
  document.getElementById('galleryCounter').textContent = `${index + 1} / ${galleryImages.length}`;
  document.querySelectorAll('.gallery-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });
}

function openProductModal(product) {
  currentOrderProduct = product;
  document.getElementById('productBrand').textContent = product.brand;
  document.getElementById('productName').textContent = product.name;
  document.getElementById('productPrice').textContent = product.price;
  document.getElementById('productDesc').textContent = product.description;

  // Gallery
  galleryImages = product.images || [product.image];
  galleryIndex = 0;
  const img = document.getElementById('productDetailImg');
  img.style.transition = 'opacity 0.15s';
  img.src = galleryImages[0];

  // Thumbnails
  const thumbsEl = document.getElementById('galleryThumbs');
  thumbsEl.innerHTML = galleryImages.map((src, i) =>
    `<img src="${src}" class="gallery-thumb ${i===0?'active':''}" onclick="setGalleryImage(${i})" />`
  ).join('');

  // Counter
  document.getElementById('galleryCounter').textContent = `1 / ${galleryImages.length}`;

  // Show/hide nav
  const nav = document.querySelector('.gallery-nav');
  nav.style.display = galleryImages.length > 1 ? 'flex' : 'none';

  // Specs
  const specsList = document.getElementById('productSpecsList');
  specsList.innerHTML = product.specs.map(s =>
    `<li><span>${s.label}</span><strong>${s.value}</strong></li>`
  ).join('');

  document.getElementById('productModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

document.getElementById('galleryPrev').addEventListener('click', () => {
  setGalleryImage((galleryIndex - 1 + galleryImages.length) % galleryImages.length);
});
document.getElementById('galleryNext').addEventListener('click', () => {
  setGalleryImage((galleryIndex + 1) % galleryImages.length);
});

function openCategoryModal(category, title) {
  document.getElementById('categoryModalTitle').textContent = title;
  const products = category === 'all'
    ? Object.values(PRODUCTS).flat()
    : PRODUCTS[category] || [];
  const grid = document.getElementById('categoryProductsGrid');
  const empty = document.getElementById('categoryEmpty');
  if (products.length === 0) {
    grid.style.display = 'none';
    empty.style.display = 'block';
  } else {
    grid.style.display = 'grid';
    empty.style.display = 'none';
    grid.innerHTML = products.map(p => `
      <div class="modal-product-card" onclick="openProductModal(Object.values(PRODUCTS).flat().find(x=>x.id==='${p.id}'))">
        <div class="modal-product-img"><img src="${p.image}" alt="${p.name}" /></div>
        <div class="modal-product-info">
          <h4>${p.name}</h4>
          <div class="modal-product-price">${p.price}</div>
        </div>
      </div>
    `).join('');
  }
  document.getElementById('categoryModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

document.addEventListener('DOMContentLoaded', () => {
  // Category cards click
  document.querySelectorAll('.cat-card[data-category]').forEach(card => {
    card.addEventListener('click', () => {
      openCategoryModal(card.dataset.category, card.dataset.title);
    });
  });

  // Close buttons
  document.getElementById('closeCategoryModal').addEventListener('click', closeAllModals);
  document.getElementById('closeProductModal').addEventListener('click', () => {
    document.getElementById('productModal').classList.remove('active');
    document.getElementById('categoryModal').classList.add('active');
  });

  // Click outside to close
  document.getElementById('categoryModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeAllModals();
  });
  document.getElementById('productModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeAllModals();
  });

  // ESC key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllModals();
  });
});

// ===== SPOTLIGHT CURSOR EFFECT =====
(function() {
  const revealLayer = document.getElementById('heroRevealLayer');
  if (!revealLayer) return;

  let mouse = { x: -999, y: -999 };
  let smooth = { x: -999, y: -999 };

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function loop() {
    smooth.x += (mouse.x - smooth.x) * 0.1;
    smooth.y += (mouse.y - smooth.y) * 0.1;
    revealLayer.style.setProperty('--mx', smooth.x + 'px');
    revealLayer.style.setProperty('--my', smooth.y + 'px');
    requestAnimationFrame(loop);
  }
  loop();
})();


// ===== CONTACT MODAL =====
function openContactModal() {
  document.getElementById('contactModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeContactModal() {
  document.getElementById('contactModal').classList.remove('active');
  document.body.style.overflow = '';
}
function submitContactForm(e) {
  e.preventDefault();
  closeContactModal();
  const toast = document.getElementById('toast');
  toast.textContent = '✅ Заявка принята! Свяжемся с вами скоро.';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
  e.target.reset();
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('contactModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeContactModal();
  });
});

// ===== HERO SLIDER =====
(function() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const video = document.getElementById('heroVideo');
  let current = 0;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    if (video) {
      if (current === 1) { video.currentTime = 0; video.play(); }
      else { video.pause(); video.currentTime = 0; }
    }
  }

  slides[0].classList.add('active');

  dots.forEach(d => d.addEventListener('click', () => { resetAuto(); goTo(+d.dataset.idx); }));

  // Swipe support
  let touchX = 0;
  const slider = document.getElementById('heroSlider');
  slider.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) { resetAuto(); goTo(dx < 0 ? current + 1 : current - 1); }
  });

  // Mouse drag support (desktop)
  let mouseX = 0, dragging = false;
  slider.addEventListener('mousedown', e => { dragging = true; mouseX = e.clientX; });
  slider.addEventListener('mouseup', e => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - mouseX;
    if (Math.abs(dx) > 60) { resetAuto(); goTo(dx < 0 ? current + 1 : current - 1); }
  });
  slider.addEventListener('mouseleave', () => { dragging = false; });

  // Auto-play: switch slides every 6 seconds
  let autoTimer = setInterval(() => goTo(current + 1), 6000);
  function resetAuto() { clearInterval(autoTimer); autoTimer = setInterval(() => goTo(current + 1), 6000); }
})();

// ===== NAVBAR =====
// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Burger menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Contact form — submit to Netlify, then show toast
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() })
    .then(() => {
      const toast = document.getElementById('toast');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
      form.reset();
    })
    .catch(() => {
      const toast = document.getElementById('toast');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
      form.reset();
    });
}

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('scroll-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.cat-card, .adv-outer, .brand-card, .review-card, .step').forEach(el => {
  el.classList.add('scroll-hidden');
  observer.observe(el);
});

