(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const products = {
    'nhoque-recheado': {
      id: 'NHO-REC',
      name: 'Nhoque recheado',
      kicker: 'Artesanal • congelado • 500 g ou 1 kg',
      description: 'Massa macia, recheios variados e a praticidade de ter um prato especial sempre à mão.',
      category: 'Nhoques',
      images: ['assets/images/gnocchi-recheado.webp', 'assets/images/rotulo-recheado.webp'],
      flavors: ['Brócolis com queijo e bacon', 'Frango com requeijão', 'Presunto e queijo', 'Calabresa com queijo', 'Queijo', 'Queijo com bacon', '4 queijos', 'Brócolis com queijo', 'Peito de peru com queijo', 'Costela com queijo', 'Carne seca com queijo'],
      packaging: '<div class="packaging-preview"><img src="assets/images/rotulo-recheado.webp" alt="Embalagem do nhoque recheado"><div><h3>Pronto para o freezer</h3><p>Apresentações congeladas. O rótulo identifica recheio, molho, peso, conservação, validade e preparo.</p></div></div>',
      ingredients: '<h3>Informação que acompanha cada sabor</h3><p>A composição muda conforme o recheio escolhido. Consulte no rótulo da embalagem a lista completa de ingredientes, alergênicos e a declaração nutricional da opção selecionada.</p><div class="info-note">Para restrições alimentares, confirme sempre as informações da embalagem correspondente antes do consumo.</div>',
      prepare: '<h3>Do freezer ao prato</h3><p>A embalagem informa as orientações de forno ou micro-ondas para a apresentação escolhida. Mantenha o produto congelado e siga o tempo e a potência indicados no rótulo.</p>'
    },
    'nhoque-tradicional': {
      id: 'NHO-TRA',
      name: 'Nhoque tradicional',
      kicker: 'Cinco massas • congelado • pacote de 1 kg',
      description: 'Uma base versátil para criar seu prato com o molho e os acompanhamentos que preferir.',
      category: 'Nhoques',
      images: ['assets/images/hero-gnocchi.webp', 'assets/images/rotulo-tradicional.webp'],
      flavors: ['Batata', 'Mandioquinha', 'Abóbora cabotiá', 'Batata-doce', 'Espinafre'],
      packaging: '<div class="packaging-preview"><img src="assets/images/rotulo-tradicional.webp" alt="Rótulo do nhoque tradicional"><div><h3>Pacote de 1 kg</h3><p>Produto congelado. O rótulo reúne sabor, modo de preparo, ingredientes, alergênicos, conservação, validade e informação nutricional.</p></div></div>',
      ingredients: '<h3>Base informada no rótulo</h3><p>Água, farinha de trigo, batata, leite integral, margarina, caldo de galinha em pó e sal refinado.</p><p><strong>Declarações do rótulo:</strong> baixo teor em lactose e contém glúten. Contém leite, derivados da soja, derivados do leite e derivados do trigo.</p><div class="info-note">A composição pode variar conforme o sabor da massa. Confirme o rótulo da opção escolhida.</div>',
      prepare: '<h3>Forno ou micro-ondas</h3><p>O rótulo orienta cobrir os nhoques com bastante molho. Para o forno, há indicação de pré-aquecimento a 180 °C; para o micro-ondas, use potência média. Siga os tempos completos da embalagem.</p>'
    },
    'canelone': {
      id: 'CAN-001',
      name: 'Canelone',
      kicker: 'Com molho caseiro • congelado • 450 g a 500 g',
      description: 'Massa recheada com molho ao sugo e queijo, pensada para levar praticidade e aconchego à mesa.',
      category: 'Para o forno',
      images: ['assets/images/canelone-prato.webp', 'assets/images/canelone-embalagem.webp'],
      flavors: ['Presunto e queijo', 'Frango com requeijão', 'Peito de peru com queijo', 'Ricota com cenoura', 'Queijo'],
      packaging: '<div class="packaging-preview"><img src="assets/images/canelone-embalagem.webp" alt="Embalagem do canelone"><div><h3>Marmitinha congelada</h3><p>Apresentação de 450 g a 500 g, com molho caseiro ao sugo e queijo. A embalagem identifica o recheio escolhido e traz as orientações do produto.</p></div></div>',
      ingredients: '<h3>Ingredientes e alergênicos</h3><p>Os ingredientes e alergênicos variam conforme o recheio. Confira a lista completa no rótulo da embalagem correspondente à opção escolhida antes do consumo.</p><div class="info-note">Se você possui alergia ou restrição alimentar, confirme as informações do sabor diretamente com a Baziotti no atendimento.</div>',
      prepare: '<h3>Praticidade no preparo</h3><p>Mantenha congelado e siga as instruções de preparo descritas no rótulo da apresentação escolhida.</p>'
    },
    'pao-de-queijo': {
      id: 'PAO-GOU',
      name: 'Pão de queijo gourmet',
      kicker: 'Pacotes de 1 kg • congelado',
      description: 'Uma linha de sabores para o café, para receber ou para complementar o mix do seu negócio.',
      category: 'Para o forno',
      images: ['assets/images/pao-queijo-cesta.webp', 'assets/images/pao-queijo-mesa.webp'],
      flavors: ['Tradicional', 'Parmesão', 'Provolone', 'Bacon', 'Calabresa'],
      packaging: '<div class="packaging-preview"><img src="assets/images/embalagens-mix.webp" alt="Pacotes de produtos congelados"><div><h3>Pacote congelado de 1 kg</h3><p>Cinco opções de sabor para consumo final ou composição de mix para revenda.</p></div></div>',
      ingredients: '<h3>Composição por sabor</h3><p>Ingredientes e alergênicos podem variar entre Tradicional, Parmesão, Provolone, Bacon e Calabresa. Consulte o rótulo da embalagem escolhida.</p>',
      prepare: '<h3>Prepare conforme a embalagem</h3><p>Mantenha congelado e siga as instruções de temperatura e tempo indicadas no rótulo do produto.</p>'
    },
    'molhos': {
      id: 'MOL-ART',
      name: 'Molhos artesanais',
      kicker: 'Para acompanhar suas massas',
      description: 'O toque final para completar o preparo e criar uma refeição ainda mais acolhedora.',
      category: 'Acompanhamentos',
      images: ['assets/images/molho-sugo.webp', 'assets/images/gnocchi-sugo.webp'],
      flavors: ['Ao sugo', 'Branco'],
      packaging: '<div class="packaging-preview"><img src="assets/images/molho-sugo.webp" alt="Potes de molho artesanal"><div><h3>Pronto para acompanhar</h3><p>Escolha entre molho ao sugo e molho branco para completar sua massa.</p></div></div>',
      ingredients: '<h3>Escolha seu molho</h3><p>A composição é específica de cada opção. Consulte o rótulo do molho ao sugo ou do molho branco antes do consumo.</p>',
      prepare: '<h3>Para finalizar</h3><p>Siga as orientações de conservação e aquecimento presentes na embalagem da opção selecionada.</p>'
    }
  };

  const menus = {
    home: [
      { name: 'Nhoques recheados', image: 'assets/images/cardapio-varejo-nhoque.webp', code: 'Cardápio varejo — nhoques' },
      { name: 'Canelones', image: 'assets/images/cardapio-varejo-canelone.webp', code: 'Cardápio varejo — canelones' },
      { name: 'Pão de queijo gourmet', image: 'assets/images/cardapio-varejo-pao.webp', code: 'Cardápio varejo — pão de queijo' }
    ],
    business: [
      { name: 'Nhoques para revenda', image: 'assets/images/cardapio-revenda-nhoque.webp', code: 'Cardápio revenda — nhoques' },
      { name: 'Canelones para revenda', image: 'assets/images/cardapio-revenda-canelone.webp', code: 'Cardápio revenda — canelones' },
      { name: 'Pão de queijo para revenda', image: 'assets/images/cardapio-revenda-pao.webp', code: 'Cardápio revenda — pão de queijo' }
    ]
  };

  const state = {
    profile: localStorage.getItem('baziotti-profile') || 'home',
    menuProfile: 'home',
    currentProduct: null,
    currentImage: 0,
    selectedFlavor: '',
    quantity: 1,
    bag: JSON.parse(localStorage.getItem('baziotti-bag') || '[]')
  };

  const productDrawer = $('#productDrawer');
  const bagDrawer = $('#bagDrawer');
  const backdrop = $('[data-drawer-backdrop]');
  const profileDialog = $('#profileDialog');
  const lightbox = $('#menuLightbox');
  let lastFocus = null;

  function setProfile(profile, options = {}) {
    state.profile = profile;
    localStorage.setItem('baziotti-profile', profile);
    document.body.dataset.profile = profile;
    $$('[data-home-copy]').forEach(el => el.hidden = profile !== 'home');
    $$('[data-business-copy]').forEach(el => el.hidden = profile !== 'business');
    $$('[data-set-profile]').forEach(btn => btn.classList.toggle('is-active', btn.dataset.setProfile === profile));
    $('[data-profile-label]').textContent = profile === 'home' ? 'Minha casa' : 'Meu negócio';
    $('.audience-result').textContent = profile === 'home' ? 'Uma experiência feita para você.' : 'Uma seleção pensada para seu negócio.';
    if (!options.keepMenus) renderMenus(profile);
    updateWhatsApp();
  }

  function openProfile() {
    lastFocus = document.activeElement;
    profileDialog.showModal();
  }

  function chooseProfile(profile) {
    setProfile(profile);
    profileDialog.close();
    if (profile === 'business') $('#revenda').scrollIntoView({ behavior: 'smooth' });
    else $('#sabores').scrollIntoView({ behavior: 'smooth' });
  }

  function openDrawer(productId) {
    const product = products[productId];
    if (!product) return;
    lastFocus = document.activeElement;
    state.currentProduct = productId;
    state.currentImage = 0;
    state.selectedFlavor = product.flavors[0];
    state.quantity = 1;
    $('[data-drawer-title]').textContent = product.name;
    $('[data-drawer-kicker]').textContent = product.kicker;
    $('[data-drawer-description]').textContent = product.description;
    $('[data-panel="packaging"]').innerHTML = product.packaging;
    $('[data-panel="ingredients"]').innerHTML = product.ingredients;
    $('[data-panel="prepare"]').innerHTML = product.prepare;
    $('[data-qty]').textContent = state.quantity;
    $('[data-flavors]').innerHTML = product.flavors.map((flavor, index) => `<button type="button" class="${index === 0 ? 'is-selected' : ''}" data-flavor="${escapeHtml(flavor)}">${escapeHtml(flavor)}</button>`).join('');
    setDrawerImage();
    selectTab('choose');
    backdrop.hidden = false;
    productDrawer.classList.add('is-open');
    productDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    setTimeout(() => $('[data-close-drawer]').focus(), 80);
    const url = new URL(location.href);
    url.searchParams.set('produto', productId);
    history.replaceState({}, '', url);
  }

  function closeDrawers() {
    productDrawer.classList.remove('is-open');
    bagDrawer.classList.remove('is-open');
    productDrawer.setAttribute('aria-hidden', 'true');
    bagDrawer.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    document.body.classList.remove('is-locked');
    const url = new URL(location.href);
    url.searchParams.delete('produto');
    history.replaceState({}, '', url);
    if (lastFocus) lastFocus.focus();
  }

  function setDrawerImage() {
    const product = products[state.currentProduct];
    const image = product.images[state.currentImage];
    const img = $('[data-drawer-image]');
    img.src = image;
    img.alt = state.currentImage === 0 ? product.name : `Embalagem de ${product.name}`;
    $('[data-image-counter]').textContent = `${state.currentImage + 1} / ${product.images.length}`;
  }

  function selectTab(tab) {
    $$('[data-tab]').forEach(button => button.setAttribute('aria-selected', String(button.dataset.tab === tab)));
    $$('[data-panel]').forEach(panel => panel.hidden = panel.dataset.panel !== tab);
  }

  function addCurrentProduct() {
    const product = products[state.currentProduct];
    const existing = state.bag.find(item => item.id === product.id && item.flavor === state.selectedFlavor && item.profile === state.profile);
    if (existing) existing.quantity += state.quantity;
    else state.bag.push({ id: product.id, productId: state.currentProduct, name: product.name, flavor: state.selectedFlavor, quantity: state.quantity, profile: state.profile, image: product.images[0] });
    persistBag();
    showToast(`${product.name} adicionado à sua seleção.`);
    closeDrawers();
  }

  function persistBag() {
    localStorage.setItem('baziotti-bag', JSON.stringify(state.bag));
    updateBagUI();
  }

  function updateBagUI() {
    const count = state.bag.reduce((sum, item) => sum + item.quantity, 0);
    $$('[data-bag-count]').forEach(el => el.textContent = count);
    $('[data-floating-count]').textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
    $('[data-floating-bag]').hidden = count === 0;
    const container = $('[data-bag-items]');
    container.innerHTML = state.bag.map((item, index) => `
      <article class="bag-item">
        <img src="${item.image}" alt="">
        <div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.flavor)} • ${item.quantity} ${item.quantity === 1 ? 'unidade' : 'unidades'}<br>${item.profile === 'business' ? 'Para meu negócio' : 'Para minha casa'}</small></div>
        <button type="button" data-remove-item="${index}">Remover</button>
      </article>`).join('');
    $('[data-bag-empty]').hidden = count > 0;
    $('[data-bag-footer]').hidden = count === 0;
    $('[data-bag-summary]').textContent = `${count} ${count === 1 ? 'item selecionado' : 'itens selecionados'}`;
    updateWhatsApp();
  }

  function updateWhatsApp() {
    if (!state.bag.length) return;
    const intro = 'Olá, Baziotti Massas! Gostaria de consultar a disponibilidade desta seleção:';
    const lines = state.bag.map((item, index) => `${index + 1}. ${item.name} — ${item.flavor} — qtd. ${item.quantity} [ref. ${item.id}]`);
    const profiles = [...new Set(state.bag.map(item => item.profile === 'business' ? 'revenda/negócio' : 'consumidor final'))].join(' e ');
    const message = `${intro}\n\n${lines.join('\n')}\n\nPerfil: ${profiles}.\nPodem informar valores, disponibilidade e prazo?`;
    $('[data-whatsapp-order]').href = `https://wa.me/5519997012034?text=${encodeURIComponent(message)}`;
  }

  function openBag() {
    lastFocus = document.activeElement;
    updateBagUI();
    backdrop.hidden = false;
    bagDrawer.classList.add('is-open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    setTimeout(() => $('[data-close-bag]', bagDrawer).focus(), 80);
  }

  function renderMenus(profile) {
    state.menuProfile = profile;
    $$('[data-menu-profile]').forEach(btn => btn.classList.toggle('is-active', btn.dataset.menuProfile === profile));
    $('[data-menu-caption]').textContent = profile === 'home' ? 'Seleções para o dia a dia.' : 'Opções para compor seu mix.';
    $('#menuCarousel').innerHTML = menus[profile].map((menu, index) => `
      <article class="menu-card" tabindex="0" role="button" data-menu-index="${index}" aria-label="Ampliar ${escapeHtml(menu.name)}">
        <img src="${menu.image}" alt="${escapeHtml(menu.name)}" loading="lazy">
        <div class="menu-card-overlay"><strong>${escapeHtml(menu.name)}</strong><span>↗</span></div>
      </article>`).join('');
  }

  function openLightbox(index) {
    const menu = menus[state.menuProfile][index];
    $('[data-lightbox-image]').src = menu.image;
    $('[data-lightbox-image]').alt = menu.name;
    $('[data-lightbox-caption]').textContent = menu.name;
    $('[data-lightbox-whatsapp]').href = `https://wa.me/5519997012034?text=${encodeURIComponent(`Olá, Baziotti Massas! Gostaria de consultar disponibilidade e valores do ${menu.code}.`)}`;
    lightbox.showModal();
  }

  function showToast(message) {
    const toast = $('[data-toast]');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  }

  // Header and menu
  addEventListener('scroll', () => $('.site-header').classList.toggle('is-scrolled', scrollY > 20), { passive: true });
  $('.menu-button').addEventListener('click', event => {
    const open = event.currentTarget.getAttribute('aria-expanded') === 'true';
    event.currentTarget.setAttribute('aria-expanded', String(!open));
    $('#mobileNav').hidden = open;
  });
  $$('.mobile-nav a').forEach(link => link.addEventListener('click', () => {
    $('#mobileNav').hidden = true;
    $('.menu-button').setAttribute('aria-expanded', 'false');
  }));

  // Profiles
  $$('[data-open-profile], .profile-switch').forEach(el => el.addEventListener('click', openProfile));
  $('[data-close-profile]').addEventListener('click', () => profileDialog.close());
  $$('[data-choose-profile]').forEach(btn => btn.addEventListener('click', () => chooseProfile(btn.dataset.chooseProfile)));
  $$('[data-set-profile]').forEach(btn => btn.addEventListener('click', () => setProfile(btn.dataset.setProfile)));
  $$('[data-business-start]').forEach(btn => btn.addEventListener('click', () => {
    setProfile('business');
    $('#sabores').scrollIntoView({ behavior: 'smooth' });
  }));

  // Product filters and cards
  $$('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-filter]').forEach(item => item.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    $$('.product-card').forEach(card => card.classList.toggle('is-filtered', filter !== 'all' && card.dataset.category !== filter));
  }));
  $$('.product-card').forEach(card => {
    card.addEventListener('click', () => openDrawer(card.dataset.product));
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDrawer(card.dataset.product); } });
  });

  // Product drawer
  $('[data-close-drawer]').addEventListener('click', closeDrawers);
  backdrop.addEventListener('click', closeDrawers);
  $('[data-next-image]').addEventListener('click', () => {
    const length = products[state.currentProduct].images.length;
    state.currentImage = (state.currentImage + 1) % length;
    setDrawerImage();
  });
  $$('[data-tab]').forEach(btn => btn.addEventListener('click', () => selectTab(btn.dataset.tab)));
  $('[data-flavors]').addEventListener('click', event => {
    const button = event.target.closest('[data-flavor]');
    if (!button) return;
    state.selectedFlavor = button.dataset.flavor;
    $$('[data-flavor]').forEach(btn => btn.classList.toggle('is-selected', btn === button));
  });
  $('[data-qty-minus]').addEventListener('click', () => { state.quantity = Math.max(1, state.quantity - 1); $('[data-qty]').textContent = state.quantity; });
  $('[data-qty-plus]').addEventListener('click', () => { state.quantity = Math.min(99, state.quantity + 1); $('[data-qty]').textContent = state.quantity; });
  $('[data-add-product]').addEventListener('click', addCurrentProduct);

  // Bag
  $$('[data-open-bag]').forEach(btn => btn.addEventListener('click', openBag));
  $$('[data-close-bag]').forEach(btn => btn.addEventListener('click', closeDrawers));
  $('[data-bag-items]').addEventListener('click', event => {
    const remove = event.target.closest('[data-remove-item]');
    if (!remove) return;
    state.bag.splice(Number(remove.dataset.removeItem), 1);
    persistBag();
  });

  // Menus
  $$('[data-menu-profile]').forEach(btn => btn.addEventListener('click', () => renderMenus(btn.dataset.menuProfile)));
  $('#menuCarousel').addEventListener('click', event => {
    const card = event.target.closest('[data-menu-index]');
    if (card) openLightbox(Number(card.dataset.menuIndex));
  });
  $('#menuCarousel').addEventListener('keydown', event => {
    const card = event.target.closest('[data-menu-index]');
    if (card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openLightbox(Number(card.dataset.menuIndex)); }
  });
  $('[data-menu-prev]').addEventListener('click', () => $('#menuCarousel').scrollBy({ left: -380, behavior: 'smooth' }));
  $('[data-menu-next]').addEventListener('click', () => $('#menuCarousel').scrollBy({ left: 380, behavior: 'smooth' }));
  $('[data-close-lightbox]').addEventListener('click', () => lightbox.close());

  // Global keys and reveal
  addEventListener('keydown', event => {
    if (event.key === 'Escape' && (productDrawer.classList.contains('is-open') || bagDrawer.classList.contains('is-open'))) closeDrawers();
  });
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  // Initialization
  $('[data-year]').textContent = new Date().getFullYear();
  setProfile(state.profile);
  updateBagUI();
  const directProduct = new URLSearchParams(location.search).get('produto');
  if (directProduct && products[directProduct]) setTimeout(() => openDrawer(directProduct), 350);
})();
