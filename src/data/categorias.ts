// Para criar uma categoria nova, acrescente um item aqui. A página dela aparece sozinha.
export const CATEGORIAS = [
  {
    slug: 'restaurantes',
    nome: 'Restaurantes e alimentação',
    icone: '🍽️',
    descricao: 'Restaurantes, lanchonetes, pizzarias, padarias, cafés e delivery em Mogi das Cruzes.',
  },
  {
    slug: 'clinicas',
    nome: 'Clínicas e saúde',
    icone: '🩺',
    descricao: 'Clínicas médicas, odontológicas, de estética, fisioterapia, psicologia e laboratórios em Mogi das Cruzes.',
  },
  {
    slug: 'empresas',
    nome: 'Empresas e serviços',
    icone: '🏢',
    descricao: 'Comércio, prestadores de serviço, escritórios e indústrias de Mogi das Cruzes.',
  },
] as const;

export type CategoriaSlug = (typeof CATEGORIAS)[number]['slug'];
export const categoriaPorSlug = (slug: string) => CATEGORIAS.find((c) => c.slug === slug);
