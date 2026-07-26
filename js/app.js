
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

const formatNumber = (num) => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'rb';
  }
  return num;
};

let cart = JSON.parse(localStorage.getItem('rwa_cart')) || [];
const products = JSON.parse(localStorage.getItem('rwa_products')) || [];

const saveCart = () => {
  localStorage.setItem('rwa_cart', JSON.stringify(cart));
  updateCartBadge();
};

const addToCart = (productId, event = null, customQty = 1) => {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
    event.stopPropagation();
  }

  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    if (existingItem.quantity + customQty <= product.stock) {
      existingItem.quantity += customQty;
      showToast(`${product.name} (${customQty} pcs) ditambah di keranjang`, 'success');
      animateCartIcon();
    } else {
      showToast(`Stok ${product.name} tidak mencukupi (sisa ${product.stock - existingItem.quantity})`, 'error');
      return;
    }
  } else {
    if (customQty <= product.stock) {
      cart.push({ ...product, quantity: customQty });
      showToast(`${product.name} (${customQty} pcs) ditambahkan ke keranjang`, 'success');
      animateCartIcon();
    } else {
      showToast(`Stok ${product.name} tidak mencukupi`, 'error');
      return;
    }
  }
  
  saveCart();
};

const updateCartBadge = () => {
  const badges = document.querySelectorAll('.cart-badge');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  badges.forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  });
};

const animateCartIcon = () => {
  const cartBtn = document.querySelector('.icon-cart');
  if (cartBtn) {
    cartBtn.classList.remove('shake-anim');
    void cartBtn.offsetWidth;
    cartBtn.classList.add('shake-anim');
  }
};

const showToast = (message, type = 'success') => {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const iconHtml = type === 'success' 
    ? '<div style="background:var(--success-color);color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center"><i class="fas fa-check"></i></div>' 
    : '<div style="background:var(--danger-color);color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center"><i class="fas fa-times"></i></div>';
    
  toast.innerHTML = `${iconHtml} <div>${message}</div>`;
  
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

const setupMobileMenu = () => {

};

const createProductCard = (product) => {
  const discountHtml = product.discount > 0 
    ? `<div class="discount-badge">${product.discount}% OFF</div>` 
    : '';
    
  const originalPriceHtml = product.originalPrice 
    ? `<div class="product-original-price">
         <span>${formatCurrency(product.originalPrice)}</span>
       </div>`
    : `<div class="product-original-price" style="visibility:hidden"><span>-</span></div>`;

  return `
    <a href="detail-produk.html?id=${product.id}" class="product-card">
      <div class="product-image-container">
        ${discountHtml}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="add-to-cart-overlay">
          <button onclick="addToCart('${product.id}', event)" class="btn-add-quick">+ Keranjang</button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price">${formatCurrency(product.price)}</div>
        ${originalPriceHtml}
        <div class="product-meta">
          <span><i class="fas fa-star rating-star"></i> ${product.rating}</span>
          <span style="color:var(--border-color)">|</span>
          <span>Terjual ${formatNumber(product.sold)}</span>
        </div>
      </div>
    </a>
  `;
};

const renderFeaturedProducts = () => {
  const container = document.getElementById('featured-products');
  if (!container) return;
  
  container.innerHTML = products.map(p => createProductCard(p)).join('');
};

const renderFlashSaleProducts = () => {
  const container = document.getElementById('flash-sale-products');
  if (!container) return;
  
  const flashSaleItems = products.filter(p => p.isFlashSale);
  container.innerHTML = flashSaleItems.map(p => createProductCard(p)).join('');
};

const updateHeaderUserProfile = () => {
  const userSection = document.querySelector('.header-user');
  if (!userSection) return;
  
  const user = JSON.parse(localStorage.getItem('rwa_current_user'));
  if (user && user.name) {
    const firstName = user.name.split(' ')[0];
    userSection.innerHTML = `
      <a href="riwayat-pesanan.html" class="btn btn-outline" style="border: 1px solid var(--primary-color); color: var(--primary-color); padding: 0.35rem 0.75rem; display: flex; align-items: center; gap: 0.4rem; font-size: 0.85rem; font-weight: 700; border-radius: var(--radius-md); text-decoration: none;" title="Profil & Pesanan">
        <i class="fas fa-user-circle" style="font-size: 1rem;"></i> <span>${firstName}</span>
      </a>
      <a href="riwayat-pesanan.html" class="btn btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.85rem; font-weight: 700; display: flex; align-items: center; gap: 0.4rem; border-radius: var(--radius-md); text-decoration: none;" title="Riwayat Pesanan">
        <i class="fas fa-receipt"></i> <span>Pesanan</span>
      </a>
    `;
  }
};

const initHeroSlider = () => {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.slide-item');
  const dots = slider.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');

  if (!slides.length) return;

  let currentSlide = 0;
  let slideInterval;

  const showSlide = (index) => {
    slides.forEach((s, i) => {
      if (i === index) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
    dots.forEach((d, i) => {
      if (i === index) {
        d.classList.add('active');
      } else {
        d.classList.remove('active');
      }
    });
    currentSlide = index;
  };

  const nextSlide = () => {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  };

  const prevSlide = () => {
    let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  };

  const startAutoPlay = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  };

  const resetAutoPlay = () => {
    startAutoPlay();
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetAutoPlay();
    });
  });

  slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
  slider.addEventListener('mouseleave', () => startAutoPlay());

  startAutoPlay();
};

const initFlashSaleTimer = () => {
  const hoursEl = document.getElementById('flash-hours');
  const minutesEl = document.getElementById('flash-minutes');
  const secondsEl = document.getElementById('flash-seconds');
  
  if (!hoursEl || !minutesEl || !secondsEl) return;

  const INITIAL_SECONDS = 2 * 3600 + 45 * 60 + 10;
  let remainingSeconds = INITIAL_SECONDS;
  
  setInterval(() => {
    remainingSeconds--;
    
    if (remainingSeconds < 0) {
      remainingSeconds = INITIAL_SECONDS;
    }
    
    const h = Math.floor(remainingSeconds / 3600);
    const m = Math.floor((remainingSeconds % 3600) / 60);
    const s = remainingSeconds % 60;
    
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }, 1000);
};

const initFloatingButtons = () => {
  if (!document.querySelector('.floating-wa-btn')) {
    const waBtn = document.createElement('a');
    waBtn.href = 'https://wa.me/6281234567890?text=Halo%20Admin%20RaraWangi,%20saya%20ingin%20berkonsultasi%20mengenai%20produk%20dan%20pesanan';
    waBtn.target = '_blank';
    waBtn.className = 'floating-wa-btn';
    waBtn.title = 'Chat WhatsApp Admin';
    waBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    document.body.appendChild(waBtn);
  }

  if (!document.querySelector('.floating-top-btn')) {
    const topBtn = document.createElement('div');
    topBtn.className = 'floating-top-btn';
    topBtn.title = 'Kembali ke Atas';
    topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(topBtn);

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        topBtn.classList.add('show');
      } else {
        topBtn.classList.remove('show');
      }
    });

    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
};

const initGlobalHeaderSearch = () => {
  const searchInputs = document.querySelectorAll('.header-search input');
  const searchBtns = document.querySelectorAll('.header-search .search-btn');

  const executeSearch = (query) => {
    if (!query || !query.trim()) return;
    const cleanQuery = query.trim();
    if (window.location.pathname.includes('produk.html')) {
      const mainSearch = document.getElementById('main-search');
      if (mainSearch) {
        mainSearch.value = cleanQuery;
        mainSearch.dispatchEvent(new Event('input', { bubbles: true }));
      }
    } else {
      window.location.href = `produk.html?q=${encodeURIComponent(cleanQuery)}`;
    }
  };

  searchInputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeSearch(input.value);
      }
    });
  });

  searchBtns.forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const input = searchInputs[idx];
      if (input) executeSearch(input.value);
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  setupMobileMenu();
  renderFeaturedProducts();
  renderFlashSaleProducts();
  updateHeaderUserProfile();
  initHeroSlider();
  initFlashSaleTimer();
  initFloatingButtons();
  initGlobalHeaderSearch();
});
