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
  {
    slug: 'pico-do-urubu',
    nome: 'Pico do Urubu',
    categoria: 'natureza',
    resumo: 'Mirante natural na Serra do Itapety, em Mogi das Cruzes, com vista da cidade e presença de praticantes de voo livre.',
    texto: [
      'No alto da Serra do Itapety, o Pico do Urubu oferece uma vista ampla de Mogi das Cruzes e das colinas ao redor. A cerca de 1.160 metros de altitude, é um passeio para quem gosta de observar a paisagem e conhecer a cidade de outro ângulo. O nascer e o pôr do sol estão entre os momentos procurados pelos visitantes, segundo reportagem do Hoje Diário.',
      'O lugar também faz parte da rotina de praticantes de voo livre, com parapentes e asas-delta, e de pessoas que percorrem as trilhas da região a pé ou de mountain bike. Para quem prefere contemplar, a paisagem é o principal motivo da visita. Quem pretende experimentar um voo duplo deve procurar um piloto autorizado e verificar sua habilitação, conforme a orientação do guia Visite Mogi.',
      'Há uma restrição importante no planejamento: o deck teve interdição anunciada em fevereiro de 2026 por deterioração da estrutura. Em março, o Hoje Diário informou que ele continuava isolado por tapumes, mas que o público podia acessar o restante do local. Não conte com o uso do deck e respeite os isolamentos existentes durante a visita.',
    ],
    dicaDeVisita: 'Respeite o isolamento do deck, cuja interdição foi noticiada em 2026, e confirme as condições de acesso antes de sair.',
    tags: ['mirante', 'natureza', 'voo livre'],
    fontes: [
      { titulo: 'Hoje Diário - Bora Ali: conheça o Pico do Urubu', url: 'https://hojediario.com/2026/03/13/bora-ali-conheca-o-pico-do-urubu-que-se-destaca-como-destino-de-natureza-e-esporte-na-serra-do-itapety-em-mogi-das-cruzes-assista/' },
      { titulo: 'Notícias de Mogi - Deck do Pico do Urubu será fechado por tempo indeterminado', url: 'https://noticiasdemogi.com.br/deck-do-pico-do-urubu-em-mogi-sera-fechado-por-tempo-indeterminado/' },
      { titulo: 'Visite Mogi - Mirante Municipal Pico do Urubu', url: 'https://visitemogi.com.br/places/picos_e_mirantes/pico-do-urubu/' },
    ],
    atualizado: '2026-12-19',
  },
];

export const categoriaDicaPorSlug = (slug: string) => categoriasDicas.find((c) => c.slug === slug);
export const ordenarDicas = (lista: Dica[]) => [...lista].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
