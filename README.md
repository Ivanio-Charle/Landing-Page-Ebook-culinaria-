# O Menu de Natal — Página de Vendas

Página de vendas leve, moderna, responsiva e optimizada para telemóveis do ebook **O Menu de Natal — Receitas para uma celebração inesquecível.**, com conversão directa para o WhatsApp (`+258 87 875 7547`).

## Arquitectura e Desempenho

- **Zero bibliotecas pesadas** — HTML5 semântico, CSS3 puro e JavaScript mínimo (~1,2 KB).
- **Imagens optimizadas em WebP** (capa real do ebook e fotografias reais das receitas) com dimensões definidas e *lazy loading* abaixo da dobra.
- **Open Graph e SEO configurados** com imagem dedicada de partilha (`assets/img/og-share.jpg`, `1200×630`) para pré-visualização no WhatsApp e Facebook.
- **7 CTAs estratégicos** (incluindo barra fixa discreta para telemóveis), todos apontando para o mesmo número e mensagem automática do WhatsApp.

## Requisitos

- **Node.js 18+** (para servidor local e script de build) — ou qualquer servidor estático / hospedagem (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Como Instalar, Iniciar e Fazer Build

Abra o terminal na pasta do projecto (`Landing Page`):

```bash
# 1. Instalar dependências (projecto zero-dependências; executa sem erros)
npm install

# 2. Iniciar servidor local de desenvolvimento (http://127.0.0.1:4173)
npm run dev

# 3. Gerar versão minificada pronta a publicar na pasta dist/
npm run build

# 4. Pré-visualizar a build de produção (dist/) localmente
npm run preview
```

## Publicação e Sincronização com GitHub

Este projecto está pronto para publicação estática (pasta `dist/` ou raiz directa) em serviços como **GitHub Pages**, **Netlify**, **Vercel** ou **Cloudflare Pages**.

Para associar e enviar ao seu repositório GitHub sem substituir histórico remoto existente:

```bash
git remote add origin https://github.com/SEU_UTILIZADOR/SEU_REPOSITORIO.git
git status
git pull origin main --rebase   # verifique primeiro o estado remoto se já existir conteúdo
git push -u origin main
```

## Estrutura de Ficheiros

```text
Landing Page/
├── index.html
├── package.json
├── README.md
├── .gitignore
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
│       ├── cover-ebook.webp
│       ├── cat-entradas.webp
│       ├── cat-principais.webp
│       ├── cat-acompanhamentos.webp
│       ├── cat-sobremesas.webp
│       ├── cat-bebidas.webp
│       ├── ceia-emocional.webp
│       ├── og-share.jpg
│       └── favicon.svg
└── scripts/
    ├── dev-server.mjs
    └── build.mjs
```
