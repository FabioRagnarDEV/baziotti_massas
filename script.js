(() => {
  'use strict';

  const PHONE = '5519997012034';
  const PRODUCTS = [
    {
      id: 'NHO-REC', profile: 'casa', category: 'Nhoques', name: 'Nhoques recheados',
      image: 'assets/images/hero-nhoque.webp', tag: 'Para compartilhar', pack: 'Opções de 500 g com molho e queijo',
      description: 'Nhoques artesanais recheados, práticos para levar à mesa e feitos em uma variedade de sabores.',
      flavors: ['Brócolis com queijo e bacon','Frango com requeijão','Presunto e queijo','Calabresa com queijo','Queijo','Queijo com bacon','4 queijos','Peito de peru com queijo','Costela com queijo','Carne seca com queijo'],
      packages: ['assets/images/nhoque-rotulo-recheado.webp','assets/images/nhoques-embalados.webp'],
      ingredients: 'Os ingredientes e alergênicos variam conforme o recheio. Consulte o rótulo correspondente ao sabor escolhido antes do consumo.',
      preparation: 'Cubra os nhoques com bastante molho. No forno preaquecido a 180 °C, aqueça por aproximadamente 15 minutos. No micro-ondas, aqueça inicialmente por 5 minutos e ajuste o tempo conforme necessário.'
    },
    {
      id: 'NHO-TRA', profile: 'casa', category: 'Nhoques', name: 'Nhoques tradicionais',
      image: 'assets/images/nhoque-prato.webp', tag: 'Sabor caseiro', pack: 'Massas tradicionais congeladas',
      description: 'A textura e o cuidado de uma massa artesanal para combinar com o molho de sua preferência.',
      flavors: ['Batata','Mandioquinha','Abóbora cabotiá','Batata-doce','Espinafre'],
      packages: ['assets/images/nhoque-rotulo-tradicional.webp','assets/images/nhoque-tradicional-embalagem.webp'],
      ingredients: 'A composição depende da massa escolhida. A embalagem do nhoque de batata informa presença de glúten e derivados de leite, soja e trigo. Confirme sempre o rótulo da opção escolhida.',
      preparation: 'Cubra os nhoques com o molho de sua preferência. No forno preaquecido a 180 °C, aqueça por aproximadamente 15 minutos. No micro-ondas, aqueça inicialmente por 5 minutos e ajuste com cuidado.'
    },
    {
      id: 'CAN-001', profile: 'casa', category: 'Canelones', name: 'Canelones recheados',
      image: 'assets/images/canelone-prato.webp', tag: 'Pronto para aquecer', pack: 'Marmitinhas com molho e queijo',
      description: 'Canelones recheados em uma apresentação prática, ideal para uma refeição cheia de sabor.',
      flavors: ['Presunto e queijo','Frango com requeijão','Peito de peru com queijo','Ricota com cenoura','Carne'],
      packages: ['assets/images/menu-casa-canelones.webp'],
      ingredients: 'Ingredientes e alergênicos variam conforme o recheio. Consulte a embalagem da apresentação e do sabor escolhidos antes do consumo.',
      preparation: 'Siga as instruções de preparo presentes na embalagem correspondente ao recheio escolhido.'
    },
    {
      id: 'PAO-GOU', profile: 'casa', category: 'Pães de queijo', name: 'Pão de queijo gourmet',
      image: 'assets/images/pao-de-queijo.webp', tag: 'Crocante e macio', pack: 'Pacotes congelados de 1 kg',
      description: 'Opções gourmet para o café, o lanche ou aquele momento que pede algo especial.',
      flavors: ['Tradicional','Parmesão','Provolone','Bacon','Calabresa'],
      packages: ['assets/images/paes-de-queijo-embalados.webp','assets/images/menu-casa-pao-queijo.webp'],
      ingredients: 'Os ingredientes variam de acordo com o sabor. Consulte a lista e os alergênicos na embalagem do produto escolhido.',
      preparation: 'A embalagem orienta assar em forno a 200 °C por cerca de 20 minutos. Ajuste o tempo ao seu forno e confirme as instruções do rótulo.'
    },
    {
      id: 'MOL-ART', profile: 'casa', category: 'Molhos', name: 'Molhos artesanais',
      image: 'assets/images/molho-sugo.webp', tag: 'Para acompanhar', pack: 'Molho ao sugo e molho branco',
      description: 'Molhos para completar o preparo das massas e deixar a experiência ainda mais prática.',
      flavors: ['Molho ao sugo','Molho branco'], packages: [],
      ingredients: 'Consulte os ingredientes, alergênicos, validade e conservação na embalagem da opção escolhida.',
      preparation: 'Aqueça conforme as orientações da embalagem e combine com a massa de sua preferência.'
    },
    {
      id: 'REV-NHO-R', profile: 'revenda', category: 'Nhoques', name: 'Nhoques recheados',
      image: 'assets/images/nhoques-embalados.webp', tag: 'Linha para revenda', pack: 'Pacotes de 1 kg · congelados',
      description: 'Variedade de recheios em embalagens práticas para exposição, armazenamento e venda.',
      flavors: ['Brócolis com queijo e bacon','Frango com requeijão','Presunto e queijo','Calabresa com queijo','Peito de peru com queijo','Brócolis com queijo','Queijo com bacon','Queijo','4 queijos','Costela com queijo','Carne seca com queijo','Pernil com queijo'],
      packages: ['assets/images/nhoque-rotulo-recheado.webp','assets/images/menu-revenda-nhoques.webp'],
      ingredients: 'Os ingredientes e alergênicos variam conforme o recheio. A apresentação comercial deve sempre acompanhar o rótulo da opção escolhida.',
      preparation: 'Produto congelado. Oriente o consumidor a seguir o modo de preparo impresso na embalagem.'
    },
    {
      id: 'REV-NHO-T', profile: 'revenda', category: 'Nhoques', name: 'Nhoques tradicionais',
      image: 'assets/images/nhoque-tradicional-embalagem.webp', tag: 'Linha para revenda', pack: 'Pacotes de 1 kg · congelados',
      description: 'Cinco opções de massa tradicional para ampliar a variedade do ponto de venda.',
      flavors: ['Mandioquinha','Abóbora cabotiá','Batata-doce','Espinafre','Batata'],
      packages: ['assets/images/nhoque-rotulo-tradicional.webp','assets/images/menu-revenda-nhoques.webp'],
      ingredients: 'A composição depende da massa escolhida. Consulte o rótulo de cada opção para ingredientes e alergênicos.',
      preparation: 'Produto congelado. O modo de preparo acompanha a embalagem para orientação do consumidor.'
    },
    {
      id: 'REV-CAN', profile: 'revenda', category: 'Canelones', name: 'Canelones para revenda',
      image: 'assets/images/canelone-prato.webp', tag: 'Bandejas para exposição', pack: 'Bandejas de 450 g a 500 g',
      description: 'Canelones congelados em bandejas que servem de duas a três pessoas, conforme o cardápio comercial.',
      flavors: ['Presunto e queijo','Peito de peru','Frango','Queijo','Ricota','Carne'],
      packages: ['assets/images/menu-revenda-canelones.webp'],
      ingredients: 'Ingredientes e alergênicos variam conforme o recheio. Consulte o rótulo da opção escolhida antes da comercialização.',
      preparation: 'Produto congelado. As orientações específicas devem ser verificadas na embalagem correspondente.'
    },
    {
      id: 'REV-PAO', profile: 'revenda', category: 'Pães de queijo', name: 'Pão de queijo gourmet',
      image: 'assets/images/paes-de-queijo-embalados.webp', tag: 'Mix para o seu negócio', pack: 'Pacotes de 1 kg · cardápio acima de 5 kg',
      description: 'Linha de pães de queijo sem aromatizantes e essências, em cinco sabores para compor seu mix.',
      flavors: ['Tradicional','Parmesão','Provolone','Calabresa','Bacon'],
      packages: ['assets/images/paes-de-queijo-embalados.webp','assets/images/menu-revenda-pao-queijo.webp'],
      ingredients: 'Consulte ingredientes, alergênicos e informações nutricionais na embalagem do sabor escolhido.',
      preparation: 'Produto congelado. As instruções de forno acompanham a embalagem.'
    },
    {
      id: 'REV-MOL', profile: 'revenda', category: 'Molhos', name: 'Molhos artesanais',
      image: 'assets/images/molho-sugo.webp', tag: 'Complemente o mix', pack: 'Molho ao sugo e molho branco',
      description: 'Opções para complementar a linha de massas e ampliar as combinações oferecidas ao cliente.',
      flavors: ['Molho ao sugo','Molho branco'], packages: [],
      ingredients: 'Consulte a embalagem de cada opção para composição, alergênicos, validade e conservação.',
      preparation: 'As orientações de aquecimento e conservação acompanham a embalagem.'
    }
  ];

  const MENUS = {
    casa: [
      { title: 'Nhoques', image: 'assets/images/menu-casa-nhoques.webp', alt: 'Cardápio de nhoques para consumidor final' },
      { title: 'Canelones', image: 'assets/images/menu-casa-canelones.webp', alt: 'Cardápio de canelones para consumidor final' },
      { title: 'Pão de queijo gourmet', image: 'assets/images/menu-casa-pao-queijo.webp', alt: 'Cardápio de pão de queijo para consumidor final' }
    ],
    revenda: [
      { title: 'Nhoques para revenda', image: 'assets/images/menu-revenda-nhoques.webp', alt: 'Cardápio de nhoques recheados e tradicionais para revenda' },
      { title: 'Canelones para revenda', image: 'assets/images/menu-revenda-canelones.webp', alt: 'Cardápio de canelones para revenda' },
      { title: 'Pão de queijo para revenda', image: 'assets/images/menu-revenda-pao-queijo.webp', alt: 'Cardápio de pão de queijo gourmet para revenda' }
    ]
  };

  const state = {
    profile: localStorage.getItem('baziotti-profile') || 'casa',
    filter: 'Todos',
    selection: JSON.parse(localStorage.getItem('baziotti-selection') || '[]'),
    activeProduct: null,
    activeTab: 'escolher',
    activeFlavor: '',
    quantity: 1,
    menuProfile: 'casa'
  };
  if (!['casa','revenda'].includes(state.profile)) state.profile = 'casa';
  if (!Array.isArray(state.selection)) state.selection = [];

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const productGrid = $('#product-grid');
  const filters = $('#product-filters');
  const menuGrid = $('#menu-grid');
  const productDialog = $('#product-dialog');
  const menuDialog = $('#menu-dialog');
  const selectionDialog = $('#selection-dialog');
  const toast = $('#toast');

  function profileLabel(profile = state.profile) {
    return profile === 'revenda' ? 'Revenda e distribuição' : 'Consumidor final';
  }

  function setProfile(profile, { scroll = false } = {}) {
    state.profile = profile;
    state.filter = 'Todos';
    state.menuProfile = profile;
    localStorage.setItem('baziotti-profile', profile);
    $$('[data-profile]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.profile === profile)));
    $('#catalog-kicker').textContent = profile === 'revenda' ? 'Seleção para revenda' : 'Feito para sua casa';
    $('#catalog-title').innerHTML = profile === 'revenda' ? 'Monte um mix para <em>o seu negócio</em>' : 'Escolha seu próximo <em>momento à mesa</em>';
    $('#catalog-intro').textContent = profile === 'revenda' ? 'Escolha produtos, sabores e quantidades para solicitar uma cotação organizada pelo WhatsApp.' : 'Explore as opções, escolha sabores e reúna tudo em uma única consulta.';
    $('#catalog-cta-label').textContent = profile === 'revenda' ? 'Seu mix para revenda' : 'Sua seleção';
    $('#catalog-cta-title').textContent = profile === 'revenda' ? 'Pronto para consultar condições comerciais?' : 'Viu algo que combina com você?';
    renderFilters();
    renderProducts();
    renderMenus(profile);
    updateSelectionUI();
    if (scroll) setTimeout(() => $('#produtos').scrollIntoView({ behavior: 'smooth', block: 'start' }), 20);
  }

  function renderFilters() {
    const categories = ['Todos', ...new Set(PRODUCTS.filter(p => p.profile === state.profile).map(p => p.category))];
    filters.innerHTML = categories.map(category => `<button type="button" data-filter="${category}" aria-pressed="${String(category === state.filter)}">${category}</button>`).join('');
  }

  function renderProducts() {
    const visible = PRODUCTS.filter(p => p.profile === state.profile && (state.filter === 'Todos' || p.category === state.filter));
    productGrid.innerHTML = visible.map((product, index) => `
      <article class="product-card reveal visible ${index === 0 && visible.length > 3 ? 'is-wide' : ''}" tabindex="0" role="button" aria-label="Conhecer ${product.name}" data-product-id="${product.id}">
        <div class="product-card-media">
          <img src="${product.image}" alt="${product.name} Baziotti" loading="lazy">
          <span class="product-card-badge">${product.tag}</span>
        </div>
        <div class="product-card-content">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-card-footer"><span>${product.pack}</span><span aria-hidden="true">→</span></div>
        </div>
      </article>`).join('');
  }

  function renderMenus(profile = state.menuProfile) {
    state.menuProfile = profile;
    $$('[data-menu-profile]').forEach(button => button.setAttribute('aria-selected', String(button.dataset.menuProfile === profile)));
    menuGrid.innerHTML = MENUS[profile].map((menu, index) => `
      <button class="menu-card reveal visible" type="button" data-menu-index="${index}" data-menu-profile-value="${profile}">
        <span class="menu-card-image"><img src="${menu.image}" alt="${menu.alt}" loading="lazy"></span>
        <span class="menu-card-copy"><strong>${menu.title}</strong><span>Ampliar ↗</span></span>
      </button>`).join('');
    $('#reseller-menu-action').hidden = profile !== 'revenda';
  }

  function openProduct(id) {
    const product = PRODUCTS.find(item => item.id === id);
    if (!product) return;
    if (product.profile !== state.profile) setProfile(product.profile);
    state.activeProduct = product;
    state.activeTab = 'escolher';
    state.activeFlavor = product.flavors[0] || '';
    state.quantity = 1;
    $('#product-dialog-image').src = product.image;
    $('#product-dialog-image').alt = product.name;
    $('#product-dialog-kicker').textContent = `${profileLabel(product.profile)} · ${product.category}`;
    $('#product-dialog-title').textContent = product.name;
    $('#product-dialog-description').textContent = product.description;
    renderProductPanel();
    productDialog.showModal();
    document.body.classList.add('dialog-open');
    const url = new URL(location.href);
    url.searchParams.set('produto', product.id);
    history.replaceState({}, '', url);
  }

  function closeProduct() {
    if (productDialog.open) productDialog.close();
    document.body.classList.remove('dialog-open');
    state.activeProduct = null;
    const url = new URL(location.href);
    url.searchParams.delete('produto');
    history.replaceState({}, '', url.pathname + url.search + url.hash);
  }

  function renderProductPanel() {
    const product = state.activeProduct;
    if (!product) return;
    $$('.detail-tabs button').forEach(button => button.setAttribute('aria-selected', String(button.dataset.detailTab === state.activeTab)));
    const panel = $('#product-dialog-panel');
    let html = '';
    if (state.activeTab === 'escolher') {
      html = `<div class="dialog-panel"><h3>Qual opção interessa?</h3><div class="flavor-grid">${product.flavors.map(flavor => `<button class="flavor-chip" type="button" data-flavor="${flavor}" aria-pressed="${String(flavor === state.activeFlavor)}">${flavor}</button>`).join('')}</div><div class="choice-row"><div><span class="overline" style="color:var(--wine)">Quantidade</span><div class="quantity-control"><button type="button" data-quantity="minus" aria-label="Diminuir quantidade">−</button><output>${state.quantity}</output><button type="button" data-quantity="plus" aria-label="Aumentar quantidade">+</button></div></div><button class="button button-dark" type="button" data-add-product>Adicionar à seleção</button></div><p class="panel-note">${product.pack}. A disponibilidade, os valores e as condições são confirmados diretamente com a Baziotti.</p></div>`;
    } else if (state.activeTab === 'embalagem') {
      html = `<div class="dialog-panel"><h3>Apresentação do produto</h3>${product.packages.length ? `<div class="package-gallery">${product.packages.map((image, i) => `<button type="button" data-package-image="${image}" aria-label="Ampliar imagem ${i + 1}"><img src="${image}" alt="Embalagem ou apresentação de ${product.name}" loading="lazy"></button>`).join('')}</div>` : '<p class="panel-note">A apresentação pode variar. Consulte a Baziotti para confirmar embalagem e quantidade disponíveis.</p>'}</div>`;
    } else if (state.activeTab === 'ingredientes') {
      html = `<div class="dialog-panel"><h3>Ingredientes e alergênicos</h3><p class="panel-note">${product.ingredients}</p><p class="panel-note">As informações do rótulo físico do produto escolhido prevalecem. Em caso de restrição alimentar, confirme antes da compra.</p></div>`;
    } else {
      html = `<div class="dialog-panel"><h3>Como preparar</h3><p class="panel-note">${product.preparation}</p><p class="panel-note">Mantenha o produto congelado e siga as orientações de conservação e validade da embalagem.</p></div>`;
    }
    panel.innerHTML = html;
  }

  function addActiveProduct() {
    const product = state.activeProduct;
    if (!product) return;
    const key = `${product.id}|${state.activeFlavor}|${product.profile}`;
    const existing = state.selection.find(item => item.key === key);
    if (existing) existing.quantity += state.quantity;
    else state.selection.push({ key, id: product.id, name: product.name, flavor: state.activeFlavor, quantity: state.quantity, profile: product.profile, image: product.image });
    persistSelection();
    showToast(`${product.name} adicionado à seleção`);
    closeProduct();
  }

  function persistSelection() {
    localStorage.setItem('baziotti-selection', JSON.stringify(state.selection));
    updateSelectionUI();
  }

  function updateSelectionUI() {
    const count = state.selection.reduce((sum, item) => sum + item.quantity, 0);
    const pill = $('.selection-pill');
    pill.hidden = count === 0;
    $('#selection-count').textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
  }

  function renderSelection() {
    const list = $('#selection-list');
    const empty = $('#selection-empty');
    const footer = $('#selection-footer');
    const items = state.selection;
    $('#selection-profile').textContent = items.length ? 'Casa e negócio em uma única consulta' : profileLabel();
    list.innerHTML = items.map((item, index) => `<div class="selection-item"><img src="${item.image}" alt=""><div><strong>${item.name}</strong><small>${profileLabel(item.profile)} · ${item.flavor || 'Opção a confirmar'} · Quantidade: ${item.quantity}</small></div><button type="button" data-remove-index="${index}" aria-label="Remover ${item.name}">×</button></div>`).join('');
    empty.hidden = items.length > 0;
    footer.hidden = items.length === 0;
    if (items.length) $('#selection-whatsapp').href = buildWhatsAppLink();
  }

  function buildWhatsAppLink() {
    const lines = ['Olá, Baziotti Massas! Gostaria de consultar esta seleção:',''];
    state.selection.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.name}`);
      lines.push(`   Perfil: ${profileLabel(item.profile)}`);
      lines.push(`   Opção: ${item.flavor || 'a confirmar'}`);
      lines.push(`   Quantidade: ${item.quantity}`);
      lines.push(`   Referência: ${item.id}`);
    });
    lines.push('', 'Podem confirmar disponibilidade, valores, condições e prazo?');
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function openSelection() {
    renderSelection();
    selectionDialog.showModal();
    document.body.classList.add('dialog-open');
  }

  function closeSelection() {
    if (selectionDialog.open) selectionDialog.close();
    document.body.classList.remove('dialog-open');
  }

  function openMenu(profile, index) {
    const menu = MENUS[profile][index];
    if (!menu) return;
    $('#menu-dialog-image').src = menu.image;
    $('#menu-dialog-image').alt = menu.alt;
    $('#menu-dialog-profile').textContent = profileLabel(profile);
    $('#menu-dialog-title').textContent = menu.title;
    $('#menu-dialog-action').textContent = profile === 'revenda' ? 'Montar seleção para revenda' : 'Escolher produtos';
    $('#menu-dialog-action').dataset.targetProfile = profile;
    menuDialog.showModal();
    document.body.classList.add('dialog-open');
  }

  function closeMenu() {
    if (menuDialog.open) menuDialog.close();
    document.body.classList.remove('dialog-open');
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  document.addEventListener('click', event => {
    const profileButton = event.target.closest('[data-profile]');
    if (profileButton) setProfile(profileButton.dataset.profile, { scroll: profileButton.closest('.audience-tabs') !== null });

    const journey = event.target.closest('[data-journey]');
    if (journey) setProfile(journey.dataset.journey, { scroll: true });

    const filterButton = event.target.closest('[data-filter]');
    if (filterButton) { state.filter = filterButton.dataset.filter; renderFilters(); renderProducts(); }

    const card = event.target.closest('[data-product-id]');
    if (card) openProduct(card.dataset.productId);

    const detailTab = event.target.closest('[data-detail-tab]');
    if (detailTab) { state.activeTab = detailTab.dataset.detailTab; renderProductPanel(); }

    const flavor = event.target.closest('[data-flavor]');
    if (flavor) { state.activeFlavor = flavor.dataset.flavor; renderProductPanel(); }

    const quantity = event.target.closest('[data-quantity]');
    if (quantity) { state.quantity = Math.max(1, Math.min(99, state.quantity + (quantity.dataset.quantity === 'plus' ? 1 : -1))); renderProductPanel(); }

    if (event.target.closest('[data-add-product]')) addActiveProduct();
    if (event.target.closest('[data-close-dialog]')) closeProduct();
    if (event.target.closest('[data-open-selection]')) openSelection();
    if (event.target.closest('[data-close-selection]')) closeSelection();
    if (event.target.closest('[data-close-menu]')) closeMenu();

    const menuTab = event.target.closest('[data-menu-profile]');
    if (menuTab) renderMenus(menuTab.dataset.menuProfile);

    const menuCard = event.target.closest('[data-menu-index]');
    if (menuCard) openMenu(menuCard.dataset.menuProfileValue, Number(menuCard.dataset.menuIndex));

    const packageImage = event.target.closest('[data-package-image]');
    if (packageImage) {
      $('#product-dialog-image').src = packageImage.dataset.packageImage;
      $('#product-dialog-image').alt = `Embalagem de ${state.activeProduct.name}`;
      showToast('Embalagem ampliada no painel');
    }

    const remove = event.target.closest('[data-remove-index]');
    if (remove) { state.selection.splice(Number(remove.dataset.removeIndex), 1); persistSelection(); renderSelection(); }
  });

  productGrid.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-product-id]')) { event.preventDefault(); openProduct(event.target.dataset.productId); }
  });

  $('#menu-dialog-action').addEventListener('click', () => {
    const target = $('#menu-dialog-action').dataset.targetProfile;
    closeMenu();
    if (target) setProfile(target, { scroll: true });
  });

  $('#clear-selection').addEventListener('click', () => {
    state.selection = [];
    persistSelection();
    renderSelection();
    showToast('Seleção limpa');
  });

  [productDialog, menuDialog, selectionDialog].forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      if (dialog === productDialog) closeProduct();
      if (dialog === menuDialog) closeMenu();
      if (dialog === selectionDialog) closeSelection();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (dialog === productDialog && state.activeProduct) {
        state.activeProduct = null;
        const url = new URL(location.href);
        url.searchParams.delete('produto');
        history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    });
  });

  const menuToggle = $('.menu-toggle');
  menuToggle.addEventListener('click', () => {
    const nav = $('#menu-principal');
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.main-nav a').forEach(link => link.addEventListener('click', () => { $('#menu-principal').classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); }));

  window.addEventListener('scroll', () => $('.site-header').classList.toggle('scrolled', window.scrollY > 30), { passive: true });

  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  $$('.reveal').forEach(element => observer.observe(element));

  $('#year').textContent = new Date().getFullYear();
  setProfile(state.profile);
  renderMenus(state.profile);
  updateSelectionUI();

  const requestedProduct = new URLSearchParams(location.search).get('produto');
  if (requestedProduct) setTimeout(() => openProduct(requestedProduct), 150);
})();
