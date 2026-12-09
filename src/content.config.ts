import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIAS } from './data/categorias';

const slugs = CATEGORIAS.map((c) => c.slug) as [string, ...string[]];

// Cada empresa é um arquivo .md em src/content/empresas/. O nome do arquivo vira o endereço da página.
const empresas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/empresas' }),
  schema: z.object({
    nome: z.string(),
    categoria: z.enum(slugs),
    tipo: z.string().optional(), // ex.: "Pizzaria", "Clínica odontológica"
    resumo: z.string().max(200), // aparece nos cartões e no Google
    endereco: z.string().optional(),
    bairro: z.string().optional(),
    cep: z.string().optional(),
    telefone: z.string().optional(),
    whatsapp: z.string().regex(/^\d{12,13}$/, 'WhatsApp só com números: 55 + DDD + número').optional(),
    site: z.string().url().optional(),
    instagram: z.string().optional(), // só o @, sem o link
    horario: z.array(z.string()).optional(), // ex.: ["Seg a sex: 8h às 18h", "Sáb: 8h às 12h"]
    mapa: z.string().url().optional(), // link do Google Maps
    destaque: z.boolean().default(false),
    exemplo: z.boolean().default(false), // cadastro fictício, só para ver o layout
    publicado: z.boolean().default(true),
    atualizado: z.coerce.date().optional(),
  }),
});

export const collections = { empresas };
