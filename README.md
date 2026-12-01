<div align="center">

<img src="assets/images/logo-baziotti.png" alt="Baziotti Massas" width="260">

# Baziotti Massas — Landing Page

**Massas artesanais congeladas, feitas para reunir pessoas à mesa.**  
*Campinas · Jundiaí · Várzea Paulista · São Paulo · Divinolândia · São Carlos*

[![Deploy](https://github.com/actions/deploy-pages/actions/workflows/pages/badge.svg)](../../actions)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat&logo=github&logoColor=white)

</div>

---

## 🍝 Sobre o Projeto

A **Baziotti Massas** é uma marca familiar especializada em massas artesanais congeladas — nhoques, canelones, marmitinhas, pão de queijo gourmet e molhos caseiros. Esta landing page foi construída para apresentar a marca com a mesma identidade que ela carrega: artesanal, acolhedora e com personalidade italiana.

O site é **100% estático** (HTML + CSS + JS puro), sem dependências de frameworks ou bibliotecas externas. Todo efeito visual, animação e interação foi escrito à mão.

---

## ✨ Experiência Visual

### Tela de Entrada (`/`)
A página inicial é uma experiência imersiva antes de entrar na cantina propriamente dita.

| Recurso | Descrição |
|---|---|
| 🕐 **Saudação por horário** | *Buongiorno / Buon pomeriggio / Buonasera* conforme a hora do dia |
| 🖱️ **Paralaxe de mouse** | Fundo e brilho central se deslocam suavemente com o cursor; giroscópio no mobile |
| 🌿 **Folhas 3D** | Ornamentos laterais respondem ao mouse com `rotateX` / `rotateY` |
| ✨ **Partículas ambientes** | 38 faíscas douradas flutuam continuamente em canvas |
| 🕯️ **Velas nas portas** | Chamas animadas nas portas laterais com cintilação orgânica |
| 🧲 **Botão magnético** | O botão "Entrar na cantina" atrai o cursor ao se aproximar |
| 🚪 **Transição de portas** | Ao clicar, as portas se abrem com flash de luz e confetes dourados |

### Cantina (`/cantina`)
A página principal da marca, com todas as seções de conteúdo.

| Recurso | Descrição |
|---|---|
| 🍲 **Hero "cozinhando"** | Ao passar o mouse, a imagem de fundo borbulha, deriva e emite vapor |
| 🖼️ **Paralaxe no hero** | A foto acompanha o cursor com inércia suave (lerp) |
| 🎞️ **Faixa animada** | Banda de diferenciais da marca com scroll contínuo |
| 🧩 **Filtro de produtos** | Grade de produtos filtrável por categoria |
| 💡 **Recomendação por humor** | Escolha uma ocasião e receba sugestão de produto |
| 📦 **Drawer de produto** | Painel lateral com sabores, embalagem e ação de WhatsApp |
| 📱 **Modal de WhatsApp** | Segmenta consumidor vs. revendedor antes de abrir o chat |
| 🔍 **Reveal por scroll** | Seções aparecem com `IntersectionObserver` ao entrar na tela |

---

## 🎨 Identidade Visual

| Token | Valor | Uso |
|---|---|---|
| `--cream` | `#f8f3e8` | Fundo principal |
| `--green` | `#123f35` | Cor primária da marca |
| `--wine` | `#8e2430` | Destaque e eyebrows |
| `--gold` | `#d7a63f` | Acentos e CTAs |
| `--serif` | Lora | Títulos e headings |
| `--sans` | Source Sans 3 | Corpo de texto |

### Texturas Italianas
Cada seção possui uma textura decorativa gerada via SVG inline e CSS:

- **Mood** → Losangos dourados em padrão de azulejo toscano
- **Story** → Trama de linho (grade cruzada)
- **Packaging** → Micro-ruído de papel aged (fractalNoise)
- **Regions** → Diagonais douradas + pontos em grade
- **Footer** → Listras diagonais sobre fundo escuro

---

## 📁 Estrutura de Arquivos

```
baziotti_massas/
│
├── index.html                  # Tela de entrada (Benvenuto)
│
├── cantina/
│   └── index.html              # Página principal da marca
│
└── assets/
    ├── fonts/
    │   ├── Lora-Regular.woff2
    │   ├── Lora-SemiBold.woff2
    │   ├── SourceSans3-Regular.woff2
    │   ├── SourceSans3-SemiBold.woff2
    │   ├── brand-serif.ttf      # Fonte da entrada
    │   └── ui-sans.ttf
    │
    ├── images/
    │   ├── logo-baziotti.png    # Logo principal (usado em ambas as páginas)
    │   ├── hero-gnocchi.webp    # Imagem do hero da cantina
    │   ├── hero-gnocchi-entry.jpg  # Fundo da tela de entrada
    │   └── ...                  # Imagens dos produtos
    │
    ├── icons/
    │   ├── favicon.png
    │   ├── icon-180.png
    │   ├── icon-192.png
    │   ├── icon-512.png
    │   ├── icon-cutlery.svg
    │   └── icon-reseller.svg
    │
    ├── documents/
    │   ├── catalogos/
    │   │   ├── Catalogo_Baziotti_Massas.pdf
    │   │   └── Catalogo_Revendedores_Baziotti_Massas.pdf
    │   └── portfolio/
    │       └── Portifolio_Baziotti_Massas.pdf
    │
    ├── styles/
    │   ├── site.css             # Ponto de entrada da cantina (@imports)
    │   ├── site-base.css        # Tokens, tipografia, componentes globais
    │   ├── site-header.css      # Cabeçalho e navegação
    │   ├── site-heritage.css    # Faixa de diferenciais animada
    │   ├── site-hero.css        # Hero com efeito "cozinhando"
    │   ├── site-sections.css    # Mood, produtos, story, packaging, regions, cta
    │   ├── site-footer.css      # Rodapé
    │   ├── site-overlays.css    # Drawer, modal, botão WhatsApp
    │   ├── site-textures.css    # Texturas e padrões italianos por seção
    │   ├── site-responsive.css  # Breakpoints e acessibilidade
    │   ├── entry-base.css       # Base da tela de entrada
    │   ├── entry-effects.css    # Animações e efeitos da entrada
    │   ├── fonts.css            # @font-face
    │   └── italian-ribbon.css   # Faixa tricolor (verde/branco/vermelho)
    │
    └── scripts/
        ├── site.js              # Lógica completa da cantina
        └── entry-effects.js     # Lógica da tela de entrada
```

---

## 🚀 Deploy

O site é publicado automaticamente no **GitHub Pages** a cada push na branch `main`, via GitHub Actions.

```yaml
# .github/workflows/pages.yml
on:
  push:
    branches: ["main"]
```

Para rodar localmente, basta servir a raiz do projeto com qualquer servidor estático:

```bash
# Python
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code
# Instale a extensão Live Server e clique em "Go Live"
```

Acesse `http://localhost:8000` e a tela de entrada abre automaticamente.

---

## 📦 Produtos

| Produto | Categoria |
|---|---|
| Nhoques recheados | Nhoques |
| Nhoques tradicionais | Nhoques |
| Marmitinha de nhoque | Marmitas |
| Marmitinha de canelone | Marmitas |
| Pão de queijo gourmet | Para acompanhar |
| Molhos caseiros | Para acompanhar |

---

## 📍 Regiões Atendidas

Campinas · Jundiaí · Várzea Paulista · São Paulo · Divinolândia · São Carlos

---

## 📞 Contato

| Canal | Endereço |
|---|---|
| WhatsApp | [(19) 99701-2034](https://wa.me/5519997012034) |
| E-mail | baziottimassas@hotmail.com |
| Instagram | [@baziottimassas](https://www.instagram.com/baziottimassas) |

---

<div align="center">

**© Baziotti Massas** · Feito com cuidado, todos os dias.

</div>
