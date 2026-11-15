# Baziotti Massas — landing page atualizada

Versão estática, responsiva e sem dependências externas, pronta para GitHub Pages e Vercel.

## Principais correções

- Favicon criado a partir do logotipo fornecido, com versões para navegador, Android e Apple.
- Jornada de revenda corrigida: **Mostrar seleção para revendas** e **Montar seleção para revenda** exibem os produtos comerciais.
- Produtos para revenda: nhoques recheados, nhoques tradicionais, canelones, pão de queijo gourmet e molhos artesanais.
- Cardápios de revenda separados e ampliáveis sem corte (`object-fit: contain`).
- Seleção de sabores e quantidades com consulta organizada pelo WhatsApp.
- Visual com inspiração italiana/trattoria, mantendo o caráter artesanal e executivo da marca.
- Portfólio institucional incluído em `assets/docs/`.

## Publicar na Vercel

1. Extraia este pacote e substitua os arquivos do repositório atual.
2. Faça commit e push para o GitHub.
3. Se a Vercel já estiver conectada ao repositório, o novo deploy será automático.
4. Se for um projeto novo, importe o repositório na Vercel e mantenha **Framework Preset: Other**. Não há comando de build.

## Publicar no GitHub Pages

1. Envie todos os arquivos para a branch publicada (`main`, ou a configurada no repositório).
2. Em **Settings → Pages**, escolha **Deploy from a branch**.
3. Selecione a branch e a pasta `/ (root)`.

Os caminhos são relativos e funcionam tanto no domínio raiz quanto em subpastas do GitHub Pages.

## Teste local

```bash
python3 -m http.server 8080
```

Abra `http://localhost:8080`.

## Arquivos principais

- `index.html` — conteúdo e estrutura.
- `styles.css` — visual e responsividade.
- `script.js` — produtos, jornada, seleção, modais e WhatsApp.
- `assets/images/` — imagens otimizadas e ícones.
- `assets/docs/portfolio-baziotti-massas.pdf` — portfólio institucional.
- `vercel.json` — cabeçalhos de cache e segurança.

## Contatos configurados

- WhatsApp: (19) 99701-2034
- Instagram: @baziottimassas
- E-mail: baziottimassas@hotmail.com
