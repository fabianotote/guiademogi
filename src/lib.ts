import { getCollection, type CollectionEntry } from 'astro:content';

export type Empresa = CollectionEntry<'empresas'>;

export async function empresasPublicadas(): Promise<Empresa[]> {
  const todas = await getCollection('empresas', ({ data }) => data.publicado);
  // destaques primeiro, depois ordem alfabética
  return todas.sort(
    (a, b) => Number(b.data.destaque) - Number(a.data.destaque) || a.data.nome.localeCompare(b.data.nome, 'pt-BR'),
  );
}

export const linkWhats = (numero: string, texto = 'Olá! Encontrei vocês no Guia de Mogi.') =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

export const linkTel = (tel: string) => `tel:+55${tel.replace(/\D/g, '').replace(/^55/, '')}`;
