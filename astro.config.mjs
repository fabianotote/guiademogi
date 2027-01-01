// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { mega } from './src/data/megaDaVirada.ts';
import { negocios } from './src/data/negocios.ts';

const SITE = 'https://guiademogi.com.br';

// <lastmod> do sitemap só onde houve verificação real do WhatsApp (nunca a data de publicação)
const lastmod = new Map();
for (const n of negocios) {
  if (n.verificacao) lastmod.set(`${SITE}/negocio/${n.slug}/`, n.verificacao.data);
}
const ultima = [...lastmod.values()].sort().at(-1);
if (ultima) lastmod.set(`${SITE}/como-verificamos/`, ultima);
lastmod.set(`${SITE}${mega.link}`, mega.atualizado);

export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      serialize(item) {
        const data = lastmod.get(item.url);
        if (data) item.lastmod = data;
        return item;
      },
    }),
  ],
});
