# Guia de Mogi (guiademogi.com.br)

Site em Astro com duas seções: **Onde comer** e **Guia comercial** de Mogi das Cruzes.

## Rodar no seu computador

Precisa do Node.js 18.20+ (recomendado: 22).

```bash
cd guiademogi
npm install
npm run dev
```

Abra http://localhost:4321

## Onde editar

| O quê | Arquivo |
|---|---|
| Negócios e categorias | `src/data/negocios.ts` |
| Cores e fontes | `src/styles/global.css` (variáveis no topo) |
| Menu | `src/components/Header.astro` |
| Página "Anuncie" (WhatsApp, e-mail, planos) | `src/pages/anuncie.astro` |
| Página inicial | `src/pages/index.astro` |

Os negócios cadastrados são **reais**, levantados em fontes públicas (dez/2026). Confira endereço e telefone com o estabelecimento antes de marcar como destaque, e nunca cadastre negócio inventado.

Para cadastrar um negócio, copie um bloco em `negocios` e mude os campos. `categoria` precisa ser o `slug` de uma categoria existente. `destaque: true` coloca o negócio no topo com o selo amarelo (bom para o plano pago).

## Páginas geradas

- `/` início com busca, destaques e categorias
- `/onde-comer/` e `/onde-comer/<categoria>/`
- `/guia/` e `/guia/<categoria>/`
- `/negocio/<slug>/` ficha de cada negócio (com mapa, WhatsApp e dados para o Google)
- `/anuncie/`
- `sitemap-index.xml` e `robots.txt` automáticos

## Publicar no domínio guiademogi.com.br

1. Suba a pasta para um repositório no GitHub.
2. Crie conta na Netlify, Vercel ou Cloudflare Pages e importe o repositório.
   - Comando de build: `npm run build`
   - Pasta publicada: `dist`
3. No painel da hospedagem, adicione o domínio `guiademogi.com.br`.
4. No Registro.br, aponte o DNS como a hospedagem indicar (registros A/CNAME ou os servidores DNS dela).
