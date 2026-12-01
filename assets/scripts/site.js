(() => {
  'use strict';

  const products = [
    {
      id: 'nhoque-recheado', category: 'nhoques', tag: 'Recheio generoso',
      name: 'Nhoques recheados', image: 'assets/images/nhoque-recheado.webp',
      summary: 'Nhoques artesanais congelados, com uma seleção de recheios clássicos e gourmet.',
      flavors: ['Brócolis com queijo e bacon','Brócolis com queijo','Frango com requeijão','Presunto e queijo','Queijo','Calabresa com queijo','Queijo com bacon','Peito de peru com queijo','4 queijos','Costela com queijo','Carne seca com queijo','Pernil com queijo'],
      details: 'Pacotes congelados de 1 kg. Consulte o rótulo do sabor escolhido para ingredientes, alergênicos, conservação e preparo.'
    },
    {
      id: 'nhoque-tradicional', category: 'nhoques', tag: 'Cinco sabores',
      name: 'Nhoques tradicionais', image: 'assets/images/nhoques-tradicionais.jpeg',
      summary: 'Textura macia e sabores que combinam com diferentes molhos e momentos.',
      flavors: ['Batata','Mandioquinha','Abóbora cabotiá','Espinafre','Batata-doce'],
      details: 'Pacotes congelados de 1 kg. Complete o preparo com seu molho preferido e siga as orientações da embalagem.'
    },
    {
      id: 'marmita-nhoque', category: 'marmitas', tag: 'Praticidade à mesa',
      name: 'Marmitinha de nhoque', image: 'assets/images/marmita-nhoque.webp',
      summary: 'Nhoque com molho e queijo em uma opção prática para aquecer e servir.',
      flavors: ['Brócolis com queijo e bacon','Frango com requeijão','Presunto e queijo','Calabresa com queijo','Queijo','Queijo com bacon','4 queijos','Brócolis com queijo','Peito de peru com queijo','Costela com queijo','Carne seca com queijo'],
      details: 'Embalagem de 500 g, disponível com molho ao sugo ou branco. Manter congelado e consultar o rótulo para o preparo.'
    },
    {
      id: 'marmita-canelone', category: 'marmitas', tag: 'Molho caseiro',
      name: 'Marmitinha de canelone', image: 'assets/images/marmita-canelone.webp',
      summary: 'Canelone gratinado com queijo e molho caseiro ao sugo, pronto para aquecer.',
      flavors: ['Presunto e queijo','Frango com requeijão','Peito de peru com queijo','Ricota com cenoura','Queijo'],
      details: 'Embalagem de 450 g. Ingredientes e alergênicos variam conforme o recheio; consulte o rótulo da opção escolhida.'
    },
    {
      id: 'pao-queijo', category: 'acompanhamentos', tag: 'Clássico & gourmet',
      name: 'Pão de queijo gourmet', image: 'assets/images/pao-queijo.webp',
      summary: 'Uma seleção para perfumar a casa e servir quentinha no café ou no encontro com amigos.',
      flavors: ['Tradicional','Parmesão','Provolone','Bacon','Calabresa'],
      details: 'Pacotes congelados de 1 kg. Confira o modo de preparo e a conservação diretamente na embalagem.'
    },
    {
      id: 'molhos', category: 'acompanhamentos', tag: 'Para acompanhar',
      name: 'Molhos caseiros', image: 'assets/images/molhos.webp',
      summary: 'Molhos artesanais para completar o prato e deixar a experiência ainda mais acolhedora.',
      flavors: ['Molho vermelho','Molho branco'],
      details: 'Potes de 500 ml. Consulte disponibilidade e orientações de conservação pelo WhatsApp.'
    }
  ];

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const assetPath = path => `../${String(path).replace(/^\.\//, '')}`;
  let whatsappContext = 'Quero conhecer os produtos Baziotti Massas';
  let lastFocus = null;

  const escapeHTML = value => String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

  function renderProducts() {
    const grid = $('#product-grid');
    grid.innerHTML = products.map((product, index) => `
      <button class="product-card reveal" type="button" data-product="${product.id}" data-category="${product.category}" aria-label="Conhecer ${escapeHTML(product.name)}">
        <img class="product-card__image" src="${assetPath(product.image)}" alt="${escapeHTML(product.name)}" loading="${index > 1 ? 'lazy' : 'eager'}">
        <span class="product-card__content">
          <span class="product-card__tag">${escapeHTML(product.tag)}</span>
          <h3>${escapeHTML(product.name)}</h3>
          <span class="product-card__action"><span>Descobrir sabores</span><span aria-hidden="true">↗</span></span>
        </span>
      </button>`).join('');
    $$('.product-card').forEach(card => card.addEventListener('click', () => openProduct(card.dataset.product)));
    observeReveals();
  }

  function openProduct(id, updateURL = true) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    lastFocus = document.activeElement;

    let selectedFlavor = null;

    $('#drawer-content').innerHTML = `
      <div class="drawer-product">
        <img class="drawer-product__image" src="${assetPath(product.image)}" alt="${escapeHTML(product.name)}">
        <div class="drawer-product__body">
          <p class="eyebrow">${escapeHTML(product.tag)}</p>
          <h2 id="drawer-title">${escapeHTML(product.name)}</h2>
          <p>${escapeHTML(product.summary)}</p>
          <section class="drawer-product__section">
            <h3>Sabores</h3>
            <p class="flavor-hint" id="flavor-hint">Escolha um sabor para continuar</p>
            <div class="chips" role="group" aria-label="Sabores disponíveis">
              ${product.flavors.map(flavor =>
                `<button class="chip" type="button" data-flavor="${escapeHTML(flavor)}" aria-pressed="false">${escapeHTML(flavor)}</button>`
              ).join('')}
            </div>
          </section>
          <section class="drawer-product__section">
            <h3>Embalagem e preparo</h3>
            <p>${escapeHTML(product.details)}</p>
          </section>
          <div class="drawer-product__actions">
            <button class="button button--dark" id="drawer-order" type="button" disabled aria-disabled="true">
              Escolha um sabor
            </button>
            <button class="button" id="drawer-catalog" type="button">Receber catálogo</button>
          </div>
        </div>
      </div>`;

    // Seleção de sabor
    const hint      = $('#flavor-hint');
    const orderBtn  = $('#drawer-order');

    $$('.chip', $('#drawer-content')).forEach(chip => {
      chip.addEventListener('click', () => {
        // desseleciona todos
        $$('.chip', $('#drawer-content')).forEach(c => {
          c.classList.remove('is-selected');
          c.setAttribute('aria-pressed', 'false');
        });
        // seleciona o clicado
        chip.classList.add('is-selected');
        chip.setAttribute('aria-pressed', 'true');
        selectedFlavor = chip.dataset.flavor;

        // atualiza hint
        hint.textContent = `Sabor selecionado: ${selectedFlavor}`;
        hint.classList.add('has-selection');

        // habilita e atualiza botão
        orderBtn.disabled = false;
        orderBtn.setAttribute('aria-disabled', 'false');
        orderBtn.textContent = `Pedir — ${selectedFlavor}`;
      });
    });

    // Clique em "Pedir — [sabor]" → abre WhatsApp direto com sabor no contexto
    orderBtn.addEventListener('click', () => {
      if (!selectedFlavor) return;
      const message = [
        'Olá, Baziotti Massas! 👋',
        '',
        `Tenho interesse no produto *${product.name}*`,
        `Sabor escolhido: *${selectedFlavor}*`,
        '',
        'Poderia me informar disponibilidade, preço e condições de entrega?'
      ].join('\n');
      window.open(
        `https://wa.me/5519997012034?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer'
      );
    });

    // Catálogo — mantém fluxo original com modal de público
    $('#drawer-catalog').addEventListener('click', () =>
      openWhatsapp(`Quero receber o catálogo e conhecer ${product.name}`)
    );

    const drawer = $('#product-drawer');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.drawer__close').focus();

    if (updateURL) {
      const url = new URL(location.href);
      url.searchParams.set('produto', id);
      history.replaceState({}, '', url);
    }
  }

  function closeProduct() {
    const drawer = $('#product-drawer');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    const url = new URL(location.href);
    url.searchParams.delete('produto');
    history.replaceState({}, '', url);
    if (lastFocus) lastFocus.focus();
  }

  function openWhatsapp(context) {
    whatsappContext = context || whatsappContext;
    lastFocus = document.activeElement;
    const modal = $('#whatsapp-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.modal__close').focus();
  }

  function closeWhatsapp() {
    const modal = $('#whatsapp-modal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = $('#product-drawer').classList.contains('is-open') ? 'hidden' : '';
    if (lastFocus) lastFocus.focus();
  }

  function startWhatsapp(audience) {
    const consumer = audience === 'consumir';
    const catalogPath = consumer
    const catalogURL = new URL(catalogPath, location.href).href;
    const audienceText = consumer ? 'consumo' : 'revenda';
    const message = [
      'Olá, Baziotti Massas!',
      '',
      `${whatsappContext}.`,
      `Meu interesse é para ${audienceText}.`,
      '',
      'Poderiam me informar os sabores disponíveis e as condições?'
    ].join('\n');
    const url = `https://wa.me/5519997012034?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    closeWhatsapp();
  }

  function observeReveals() {
    const elements = $$('.reveal:not(.is-observed)');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: .12 });
    elements.forEach(el => { el.classList.add('is-observed'); observer.observe(el); });
  }

  function initializeHeroParallax() {
    const hero      = $('.hero');
    const heroImage = $('.hero__image');
    if (!hero || !heroImage || reduceMotion) return;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let rafId = null;
    let active = false;

    const RANGE = 22; // px máximo de deslocamento

    function lerp(a, b, t) { return a + (b - a) * t; }

    function tick() {
      currentX = lerp(currentX, targetX, 0.055);
      currentY = lerp(currentY, targetY, 0.055);
      heroImage.style.transform = `translate(${currentX}px, ${currentY}px)`;
      rafId = requestAnimationFrame(tick);
    }

    hero.addEventListener('mouseenter', () => {
      active = true;
      cancelAnimationFrame(rafId);
      tick();
    }, { passive: true });

    hero.addEventListener('mousemove', (e) => {
      if (!active) return;
      const rect = hero.getBoundingClientRect();
      const nx   = (e.clientX - rect.left)  / rect.width  - 0.5; // -0.5 … +0.5
      const ny   = (e.clientY - rect.top)   / rect.height - 0.5;
      targetX = -nx * RANGE;
      targetY = -ny * RANGE * 0.6;
    }, { passive: true });

    hero.addEventListener('mouseleave', () => {
      active  = false;
      targetX = 0;
      targetY = 0;
      // continua o lerp até voltar ao centro
      function returnToCenter() {
        currentX = lerp(currentX, 0, 0.07);
        currentY = lerp(currentY, 0, 0.07);
        heroImage.style.transform = `translate(${currentX}px, ${currentY}px)`;
        if (Math.abs(currentX) > 0.1 || Math.abs(currentY) > 0.1) {
          rafId = requestAnimationFrame(returnToCenter);
        } else {
          heroImage.style.transform = '';
          cancelAnimationFrame(rafId);
        }
      }
      cancelAnimationFrame(rafId);
      returnToCenter();
    }, { passive: true });
  }

  function initializeNavigation() {
    const toggle = $('.menu-toggle');
    const nav = $('#site-nav');
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    $$('.site-nav a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  function initializeFilters() {
    $$('.filter').forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      $$('.filter').forEach(item => { item.classList.toggle('is-active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
      $$('.product-card').forEach(card => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
    }));
  }

  function initializeMood() {
    $$('.mood-card').forEach(button => button.addEventListener('click', () => {
      $$('.mood-card').forEach(item => item.classList.toggle('is-active', item === button));
      const product = products.find(item => item.id === button.dataset.recommend);
      const result = $('#recommendation');
      result.hidden = false;
      result.innerHTML = `<strong>Nossa sugestão: ${escapeHTML(product.name)}.</strong> ${escapeHTML(product.summary)} <button type="button">Conhecer agora</button>`;
      $('button', result).addEventListener('click', () => openProduct(product.id));
    }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      sessionStorage.setItem('baziotti:return-to-entrance', 'true');
    } catch (error) {
    }

    renderProducts();
    initializeNavigation();
    initializeFilters();
    initializeMood();
    initializeHeroParallax();
    observeReveals();
    $('#year').textContent = new Date().getFullYear();

    $$('.js-whatsapp').forEach(button => button.addEventListener('click', () => openWhatsapp(button.dataset.context)));
    $$('[data-audience]').forEach(button => button.addEventListener('click', () => startWhatsapp(button.dataset.audience)));
    $$('[data-close-drawer]').forEach(button => button.addEventListener('click', closeProduct));
    $$('[data-close-whatsapp]').forEach(button => button.addEventListener('click', closeWhatsapp));

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if ($('#whatsapp-modal').classList.contains('is-open')) closeWhatsapp();
      else if ($('#product-drawer').classList.contains('is-open')) closeProduct();
    });

    const directProduct = new URL(location.href).searchParams.get('produto');
    if (directProduct && products.some(item => item.id === directProduct)) {
      setTimeout(() => openProduct(directProduct, false), 120);
    }
  });
})();
