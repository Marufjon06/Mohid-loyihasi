document.addEventListener('DOMContentLoaded', () => {


  const themeToggleBtn = document.getElementById('theme-toggle');

  if (themeToggleBtn) {
    const themeIcon = themeToggleBtn.querySelector('.theme-icon');

    // Kerakli elementlarni oldindan tanlab olamiz
    const header = document.querySelector('.header');
    const logo = document.querySelector('.logo');
    const navLinks = document.querySelectorAll('.nav-link');
    const headerIcons = document.querySelectorAll('.icon-btn');

    const hero = document.querySelector('.hero');
    const heroH1 = document.querySelector('.hero-text h1');
    const heroP = document.querySelector('.hero-text p');

    const sectionTitles = document.querySelectorAll('.section-title h2');
    const productCards = document.querySelectorAll('.product-card');
    const productImgs = document.querySelectorAll('.product-img');

    const brandCards = document.querySelectorAll('.brand-card');
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    const newsletterCard = document.querySelector('.newsletter-card');
    const newsletterH2 = document.querySelector('.newsletter-text h2');
    const newsletterP = document.querySelector('.newsletter-text p');

    const footer = document.querySelector('.footer');

    let isDark = localStorage.getItem('theme') === 'dark';

    const toggleMode = () => {
      if (isDark) {
        // Hozir DARK -> LIGHT rejimga o'tkazamiz
        document.body.style.backgroundColor = '#ffffff';
        document.body.style.color = '#1e1e1e';

        if (header) header.style.backgroundColor = '#161616';
        if (logo) logo.style.color = '#ffffff';
        navLinks.forEach(link => {
          link.style.color = link.classList.contains('active') ? '#ffffff' : '#8e8e8e';
        });
        headerIcons.forEach(icon => icon.style.color = '#ffffff');

        if (hero) hero.style.backgroundColor = '#161616';
        if (heroH1) heroH1.style.color = '#ffffff';
        if (heroP) heroP.style.color = '#a0a0a0';

        sectionTitles.forEach(h2 => h2.style.color = '#1e1e1e');

        productCards.forEach(card => {
          const title = card.querySelector('h3');
          const price = card.querySelector('.price');
          if (title) title.style.color = '#1e1e1e';
          if (price) price.style.color = '#1e1e1e';
        });
        productImgs.forEach(img => img.style.backgroundColor = '#f8f8f8');

        brandCards.forEach(card => {
          card.style.backgroundColor = '#f4f4f4';
          card.style.color = '#1e1e1e';
          const p = card.querySelector('p');
          if (p) p.style.color = '#777777';
        });

        testimonialCards.forEach(card => {
          card.style.backgroundColor = '#f4f4f4';
          const h3 = card.querySelector('h3');
          const p = card.querySelector('p');
          if (h3) h3.style.color = '#1e1e1e';
          if (p) p.style.color = '#666666';
        });

        if (newsletterCard) newsletterCard.style.backgroundColor = '#f4f4f4';
        if (newsletterH2) newsletterH2.style.color = '#1e1e1e';
        if (newsletterP) newsletterP.style.color = '#777777';

        if (footer) footer.style.backgroundColor = '#000000';
        if (footer) footer.style.color = '#ffffff';

        if (themeIcon) themeIcon.textContent = '🌙';
      } else {
        // Hozir LIGHT -> DARK rejimga o'tkazamiz
        document.body.style.backgroundColor = '#121212';
        document.body.style.color = '#f5f5f5';

        if (header) header.style.backgroundColor = '#ffffff';
        if (logo) logo.style.color = '#1e1e1e';
        navLinks.forEach(link => {
          link.style.color = link.classList.contains('active') ? '#1e1e1e' : '#555555';
        });
        headerIcons.forEach(icon => icon.style.color = '#1e1e1e');

        if (hero) hero.style.backgroundColor = '#ffffff';
        if (heroH1) heroH1.style.color = '#1e1e1e';
        if (heroP) heroP.style.color = '#555555';

        sectionTitles.forEach(h2 => h2.style.color = '#f5f5f5');

        productCards.forEach(card => {
          const title = card.querySelector('h3');
          const price = card.querySelector('.price');
          if (title) title.style.color = '#f5f5f5';
          if (price) price.style.color = '#f5f5f5';
        });
        productImgs.forEach(img => img.style.backgroundColor = '#1e1e1e');

        brandCards.forEach(card => {
          card.style.backgroundColor = '#1e1e1e';
          card.style.color = '#f5f5f5';
          const p = card.querySelector('p');
          if (p) p.style.color = '#b0b0b0';
        });

        testimonialCards.forEach(card => {
          card.style.backgroundColor = '#1e1e1e';
          const h3 = card.querySelector('h3');
          const p = card.querySelector('p');
          if (h3) h3.style.color = '#f5f5f5';
          if (p) p.style.color = '#b0b0b0';
        });

        if (newsletterCard) newsletterCard.style.backgroundColor = '#1e1e1e';
        if (newsletterH2) newsletterH2.style.color = '#f5f5f5';
        if (newsletterP) newsletterP.style.color = '#b0b0b0';

        if (footer) footer.style.backgroundColor = '#ffffff';
        if (footer) footer.style.color = '#1e1e1e';

        if (themeIcon) themeIcon.textContent = '☀️';
      }

      isDark = !isDark;
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };

    // Sahifa ochilganda saqlangan rejimni qo'llash
    if (isDark) {
      // toggleMode "isDark false -> dark" mantig'ida ishlaydi,
      // shuning uchun saqlangan holatni to'g'ri qo'llash uchun
      // avval false qilib, keyin bir marta chaqiramiz
      isDark = false;
      toggleMode();
    }

    themeToggleBtn.addEventListener('click', toggleMode);
  }

  /* =====================================================
     2) SAVATCHA (CART) FUNKSIONALLIGI
  ===================================================== */
  const cartCountEl = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  const addToCartButtons = document.querySelectorAll('.add-cart-btn');

  let cart = [];

  function formatPrice(value) {
    return '$' + value.toFixed(2);
  }

  function renderCart() {
    if (cartCountEl) cartCountEl.textContent = cart.length;

    if (!cartItemsEl) return;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">Siz tanlagan mahsulotlar bu yerda ko\'rinadi.</p>';
      if (cartTotalEl) cartTotalEl.textContent = '';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map((item, index) => `
        <div class="cart-item">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-price">${formatPrice(item.price)}</span>
          <button type="button" class="cart-item-remove" data-index="${index}" title="O'chirish">&times;</button>
        </div>
      `)
      .join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    if (cartTotalEl) cartTotalEl.textContent = `Jami: ${formatPrice(total)}`;

    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = parseInt(btn.dataset.index, 10);
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name || 'Mahsulot';
      const price = parseFloat(btn.dataset.price) || 0;
      cart.push({ name, price });
      renderCart();
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  renderCart();
});
