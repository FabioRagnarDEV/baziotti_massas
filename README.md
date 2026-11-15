# Baziotti Massas — landing page

Landing page estática, responsiva e sem dependências de framework.

## Visualização local

Abra `index.html` diretamente ou execute:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`.

## Publicação no GitHub Pages

1. Crie um repositório e envie todos os arquivos desta pasta para a branch principal.
2. Em **Settings > Pages**, escolha **Deploy from a branch**.
3. Selecione a branch principal e a pasta `/ (root)`.

O arquivo `.nojekyll` evita processamento desnecessário do conteúdo estático.

## Publicação na Vercel

1. Importe o repositório na Vercel.
2. Selecione **Other** como framework.
3. Não defina comando de build; o diretório raiz já é publicável.

`vercel.json` inclui URLs limpas, cache para assets e cabeçalhos básicos de segurança.

## Conteúdo e manutenção

- Produtos e textos dos painéis: `script.js`, objeto `products`.
- Cardápios: `script.js`, objeto `menus`.
- Contatos: buscar por `5519997012034`, `@baziottimassas` e `baziottimassas@hotmail.com`.
- Imagens: `assets/images/`.
- Portfólio institucional: `assets/docs/portfolio-baziotti-massas.pdf`.

Antes de publicar, confirme preços, sabores, regiões atendidas e informações de rótulo com a Baziotti Massas.


## Visualizador de cardápios

O zoom responsivo mantém cada cardápio completo dentro da área visível, preserva sua proporção com `object-fit: contain` e reserva espaço para o título e o botão de consulta em telas grandes e pequenas.
