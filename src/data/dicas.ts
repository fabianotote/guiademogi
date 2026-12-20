// ============================================================
// DICAS DE MOGI
// Parques, pontos turísticos, museus, trilhas e passeios de Mogi das Cruzes.
// Escritas pelo agente "Redator de Dicas" (Paperclip), sempre com fontes.
// Cada dica vira uma página em /dica/<slug>/.
// ============================================================

export type CategoriaDica = {
  slug: string;
  nome: string;
  icone: string;
  descricao: string;
};

export type Fonte = {
  titulo: string; // nome da página consultada, ex.: 'Prefeitura de Mogi das Cruzes'
  url: string;
};

export type Dica = {
  slug: string;
  nome: string;
  categoria: string; // slug de categoriasDicas
  bairro?: string;
  endereco?: string;
  resumo: string; // 1 frase curta (aparece no card e no Google)
  texto: string[]; // 2 a 4 parágrafos
  horario?: string;
  entrada?: string; // ex.: 'Gratuita' ou 'R$ 20 (inteira)'
  estacionamento?: string;
  dicaDeVisita?: string; // 1 frase prática: melhor horário, o que levar etc.
  telefone?: string;
  site?: string;
  instagram?: string; // sem @
  mapa?: string; // link do Google Maps
  tags?: string[];
  fontes: Fonte[]; // pelo menos 1
  atualizado: string; // AAAA-MM-DD da pesquisa
};

export const categoriasDicas: CategoriaDica[] = [
  { slug: 'parques', nome: 'Parques e praças', icone: '🌳', descricao: 'Áreas verdes para caminhar, levar as crianças e fazer piquenique.' },
  { slug: 'natureza', nome: 'Trilhas e natureza', icone: '⛰️', descricao: 'Serra do Itapety, mirantes, cachoeiras e trilhas.' },
  { slug: 'pontos-turisticos', nome: 'Pontos turísticos', icone: '📍', descricao: 'Lugares históricos e cartões-postais da cidade.' },
  { slug: 'cultura', nome: 'Museus e cultura', icone: '🏛️', descricao: 'Museus, teatros, centros culturais e patrimônio.' },
  { slug: 'religioso', nome: 'Igrejas e templos', icone: '⛪', descricao: 'Igrejas históricas, templos e turismo religioso.' },
  { slug: 'rural', nome: 'Turismo rural', icone: '🍓', descricao: 'Sítios, colheita, flores e produtores do cinturão verde.' },
  { slug: 'eventos', nome: 'Festas e eventos', icone: '🎉', descricao: 'Festas tradicionais e eventos que acontecem todo ano.' },
  { slug: 'roteiros', nome: 'Roteiros', icone: '🗺️', descricao: 'Sugestões de passeio juntando vários lugares.' },
];

export const dicas: Dica[] = [
];

export const categoriaDicaPorSlug = (slug: string) => categoriasDicas.find((c) => c.slug === slug);
export const ordenarDicas = (lista: Dica[]) => [...lista].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
