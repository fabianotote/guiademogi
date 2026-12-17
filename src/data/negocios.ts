// ============================================================
// DADOS DO GUIA
// Negócios reais de Mogi das Cruzes, levantados em fontes públicas.
// ============================================================

export type Categoria = {
  slug: string;
  nome: string;
  icone: string; // emoji simples, troque por ícones se quiser
  descricao: string;
};

export type Negocio = {
  slug: string;
  nome: string;
  categoria: string; // slug da categoria
  bairro: string;
  endereco: string;
  telefone?: string;
  whatsapp?: string; // só números, com DDD: 11999999999
  site?: string;
  mapa?: string; // link do Google Maps
  instagram?: string; // sem @
  horario?: string;
  descricao: string;
  tags?: string[];
  faixaPreco?: '$' | '$$' | '$$$';
  destaque?: boolean; // aparece primeiro e com selo (plano pago)
};

// Categorias de "Onde comer"
export const categoriasComida: Categoria[] = [
  { slug: 'restaurantes', nome: 'Restaurantes', icone: '🍽️', descricao: 'Almoço, jantar e comida caseira.' },
  { slug: 'japonesa', nome: 'Culinária japonesa', icone: '🍣', descricao: 'Tradição forte da colônia japonesa de Mogi.' },
  { slug: 'pizzarias', nome: 'Pizzarias', icone: '🍕', descricao: 'Rodízio, delivery e forno a lenha.' },
  { slug: 'bares', nome: 'Bares e botecos', icone: '🍺', descricao: 'Happy hour, petiscos e música ao vivo.' },
  { slug: 'cafes', nome: 'Cafés e padarias', icone: '☕', descricao: 'Café da manhã, doces e lanches.' },
  { slug: 'lanchonetes', nome: 'Lanches e hamburguerias', icone: '🍔', descricao: 'Hambúrguer, pastel e lanche rápido.' },
];

// Categorias do Guia comercial
export const categoriasComercio: Categoria[] = [
  { slug: 'saude', nome: 'Saúde', icone: '🩺', descricao: 'Clínicas, consultórios e farmácias.' },
  { slug: 'beleza', nome: 'Beleza e estética', icone: '💇', descricao: 'Salões, barbearias e estética.' },
  { slug: 'casa', nome: 'Casa e construção', icone: '🔨', descricao: 'Materiais, reformas e serviços.' },
  { slug: 'automotivo', nome: 'Automotivo', icone: '🚗', descricao: 'Oficinas, autopeças e lava-rápido.' },
  { slug: 'educacao', nome: 'Educação', icone: '📚', descricao: 'Escolas, cursos e idiomas.' },
  { slug: 'servicos', nome: 'Serviços', icone: '🧰', descricao: 'Contabilidade, advocacia, informática.' },
  { slug: 'pets', nome: 'Pets', icone: '🐾', descricao: 'Pet shops e veterinários.' },
  { slug: 'compras', nome: 'Lojas e compras', icone: '🛍️', descricao: 'Moda, presentes e variedades.' },
  { slug: 'cesta-basica', nome: 'Cesta básica', icone: '🧺', descricao: 'Cestas básicas e cestas de alimentos.' },
];

export const todasCategorias = [...categoriasComida, ...categoriasComercio];

export const negocios: Negocio[] = [
  // Dados reunidos em diretórios públicos (dez/2026). Telefone só quando a
  // fonte trazia; horários não informados. Confira antes de marcar destaque.
  {
    slug: 'petit-ca-va',
    nome: 'Petit Ça-Va por Érick Jacquin',
    categoria: 'restaurantes',
    bairro: 'Centro',
    endereco: 'Av. Voluntário Fernando Pinheiro Franco, 515 - Piso 5 (Patteo Urupema Shopping) - Centro',
    descricao: 'Cozinha francesa assinada pelo chef Érick Jacquin, no Patteo Urupema Shopping.',
    tags: ['francesa', 'shopping'],
  },
  {
    slug: 'rancho-da-traira',
    nome: 'Rancho da Traíra',
    categoria: 'restaurantes',
    bairro: 'César de Souza',
    endereco: 'R. Guarda Chaves, 56 - César de Souza',
    descricao: 'Restaurante conhecido pela traíra, no bairro César de Souza.',
    tags: ['peixe'],
  },
  {
    slug: 'apollo-grill-pizza-centro',
    nome: 'Apollo Grill & Pizza - Centro',
    categoria: 'restaurantes',
    bairro: 'Centro',
    endereco: 'R. Dr. Ricardo Vilela, 135 - Centro',
    descricao: 'Restaurante de grande porte com almoço executivo e rodízio no jantar.',
    tags: ['almoço executivo', 'rodízio', 'pizza'],
  },
  {
    slug: 'djapa-mogi',
    nome: 'Djapa Mogi',
    categoria: 'japonesa',
    bairro: 'Vila Oliveira',
    endereco: 'Av. Capitão Manoel Rudge, 1170 - Vila Oliveira',
    telefone: '(11) 4726-8773',
    descricao: 'Restaurante de culinária japonesa na Avenida Capitão Manoel Rudge.',
    tags: ['sushi'],
  },
  {
    slug: 'kaishi-sushi',
    nome: 'Kaishi Sushi',
    categoria: 'japonesa',
    bairro: 'Parque Monte Líbano',
    endereco: 'R. Adelino Torquato, 15 - Parque Monte Líbano',
    telefone: '(11) 4796-2332',
    site: 'https://kaishisushimogi.com.br',
    descricao: 'Casa de sushi e culinária japonesa no Parque Monte Líbano.',
    tags: ['sushi'],
  },
  {
    slug: 'libanus',
    nome: 'Libanus',
    categoria: 'pizzarias',
    bairro: 'Centro',
    endereco: 'R. Cel. Souza Franco, 781 - Centro',
    site: 'https://libanus.com.br',
    descricao: 'Clássico de Mogi, conhecido pelas esfihas e pizzas.',
    tags: ['esfiha', 'pizza'],
  },
  {
    slug: 'carmela-pizzaria',
    nome: 'Carmela Restaurante e Pizzaria',
    categoria: 'pizzarias',
    bairro: 'Jardim Esplanada',
    endereco: 'R. Carmela Dutra, 142 - Jardim Esplanada',
    descricao: 'Restaurante e pizzaria no Jardim Esplanada.',
    tags: ['pizza'],
  },
  {
    slug: 'cantagalo-bar',
    nome: 'Cantagalo',
    categoria: 'bares',
    bairro: 'Centro',
    endereco: 'R. Dr. Ricardo Vilela, 1443 - Centro',
    descricao: 'Bar com petiscos e bebidas na Rua Dr. Ricardo Vilela.',
    tags: ['happy hour', 'petiscos'],
  },
  {
    slug: 'coronel-boteco',
    nome: 'Coronel Boteco',
    categoria: 'bares',
    bairro: 'Parque Monte Líbano',
    endereco: 'Praça Norival Gonçalves Tavares, 475 - Parque Monte Líbano',
    descricao: 'Boteco inspirado nos bares tradicionais do Rio de Janeiro.',
    tags: ['boteco', 'petiscos'],
  },
  {
    slug: 'norival-bar',
    nome: 'Norival Bar',
    categoria: 'bares',
    bairro: 'Parque Monte Líbano',
    endereco: 'Av. Capitão Manoel Rudge, 146 - Parque Monte Líbano',
    descricao: 'Bar na Avenida Capitão Manoel Rudge, no Parque Monte Líbano.',
    tags: ['happy hour'],
  },
  {
    slug: 'kaffee-kakao',
    nome: 'Kaffee Kakao',
    categoria: 'cafes',
    bairro: 'Centro',
    endereco: 'R. Major Arouche de Toledo, 39 - Centro',
    descricao: 'Cafeteria no Centro de Mogi.',
    tags: ['café'],
  },
  {
    slug: 'frans-cafe-centro',
    nome: 'Frans Café',
    categoria: 'cafes',
    bairro: 'Centro',
    endereco: 'R. Barão de Jaceguai, 1657 - Centro',
    descricao: 'Unidade da rede Frans Café no Centro.',
    tags: ['café'],
  },
  {
    slug: 'cafe-do-ponto',
    nome: 'Café do Ponto',
    categoria: 'cafes',
    bairro: 'Centro',
    endereco: 'R. Dr. Deodato Wertheimer, 1455 - Centro',
    descricao: 'Cafeteria na Rua Dr. Deodato Wertheimer, no Centro.',
    tags: ['café'],
  },
  {
    slug: 'pits-burger-monte-libano',
    nome: 'Pit\'s Burger - Monte Líbano',
    categoria: 'lanchonetes',
    bairro: 'Parque Monte Líbano',
    endereco: 'Av. Capitão Manoel Rudge, 1309 - Parque Monte Líbano',
    descricao: 'Hambúrguer artesanal da rede Pit\'s Burger.',
    tags: ['hambúrguer artesanal'],
  },
  {
    slug: 'toca-burger',
    nome: 'Toca Burger',
    categoria: 'lanchonetes',
    bairro: 'Centro',
    endereco: 'Av. Capitão Manoel Rudge, 1410',
    descricao: 'Hamburgueria temática com decoração inspirada nas casas dos hobbits.',
    tags: ['hambúrguer', 'temático'],
  },
  {
    slug: 'cabana-burger-mogi-shopping',
    nome: 'Cabana Burger - Mogi Shopping',
    categoria: 'lanchonetes',
    bairro: 'Jardim Armênia',
    endereco: 'Av. Ver. Narciso Yague Guimarães, 1001 (Mogi Shopping) - Jardim Armênia',
    descricao: 'Hamburgueria com lanches de preparo artesanal, no Mogi Shopping.',
    tags: ['hambúrguer', 'shopping'],
  },
  {
    slug: 'red8-laboratorio-monte-libano',
    nome: 'Red8 Laboratório',
    categoria: 'saude',
    bairro: 'Parque Monte Líbano',
    endereco: 'Praça Norival Gonçalves Tavares, 269 - Parque Monte Líbano',
    telefone: '(11) 2424-7333',
    descricao: 'Laboratório de análises clínicas no Parque Monte Líbano.',
    tags: ['exames', 'laboratório'],
  },
  {
    slug: 'bonelli-analises-clinicas',
    nome: 'Bonelli Análises Clínicas',
    categoria: 'saude',
    bairro: 'Centro',
    endereco: 'R. Prof. Flaviano de Melo, 365 - Centro',
    descricao: 'Laboratório de análises clínicas no Centro.',
    tags: ['exames', 'laboratório'],
  },
  {
    slug: 'cytolab-jundiapeba',
    nome: 'Cytolab',
    categoria: 'saude',
    bairro: 'Jundiapeba',
    endereco: 'Av. Lourenço de Souza Franco, 29 - Jundiapeba',
    descricao: 'Laboratório de análises clínicas em Jundiapeba.',
    tags: ['exames', 'laboratório'],
  },
  {
    slug: 'barbearia-bandeirante',
    nome: 'Barbearia Bandeirante',
    categoria: 'beleza',
    bairro: 'Centro',
    endereco: 'R. Dr. Corrêa, 588 - Centro',
    descricao: 'Barbearia tradicional do Centro, em funcionamento desde 1952.',
    tags: ['barbearia', 'corte masculino'],
  },
  {
    slug: 'escobar-mens-grooming',
    nome: 'Barbearia Escobar Men\'s Grooming',
    categoria: 'beleza',
    bairro: 'Parque Monte Líbano',
    endereco: 'Av. Capitão Manoel Rudge, 753 - Parque Monte Líbano',
    descricao: 'Barbearia e cuidados masculinos no Parque Monte Líbano.',
    tags: ['barbearia'],
  },
  {
    slug: 'ilumina-centro-de-beleza',
    nome: 'Ilumina Centro de Beleza',
    categoria: 'beleza',
    bairro: 'Vila Brás Cubas',
    endereco: 'R. Francisco Affonso de Melo, 273 - Vila Brás Cubas',
    descricao: 'Centro de beleza na Vila Brás Cubas.',
    tags: ['salão de beleza'],
  },
  {
    slug: 'center-castilho-mogilar',
    nome: 'Center Castilho',
    categoria: 'casa',
    bairro: 'Vila Mogilar',
    endereco: 'Av. Francisco Rodrigues Filho, 1550 - Vila Mogilar',
    descricao: 'Home center com materiais de construção e acabamento.',
    tags: ['materiais de construção', 'acabamento'],
  },
  {
    slug: 'joli-bras-cubas',
    nome: 'Joli Materiais de Construção',
    categoria: 'casa',
    bairro: 'Brás Cubas',
    endereco: 'Av. Fernando Costa, 1200 - Brás Cubas',
    site: 'https://joli.com.br',
    descricao: 'Loja da rede Joli, com foco em material básico e pisos.',
    tags: ['materiais de construção', 'pisos'],
  },
  {
    slug: 'portobello-shop-mogi',
    nome: 'Portobello Shop',
    categoria: 'casa',
    bairro: 'Parque Monte Líbano',
    endereco: 'Av. Capitão Manoel Rudge, 1150',
    descricao: 'Loja de porcelanatos e revestimentos.',
    tags: ['porcelanato', 'revestimentos'],
  },
  {
    slug: 'auto-center-mogi-centro',
    nome: 'Auto Center Mogi - Centro',
    categoria: 'automotivo',
    bairro: 'Centro',
    endereco: 'R. Basílio Batalha, 159 - Centro',
    telefone: '(11) 99965-7767',
    descricao: 'Auto center em funcionamento desde 1997.',
    tags: ['pneus', 'suspensão', 'freios'],
  },
  {
    slug: 'auto-center-mogi-cesar-de-souza',
    nome: 'Auto Center Mogi - César de Souza',
    categoria: 'automotivo',
    bairro: 'César de Souza',
    endereco: 'Av. Ricieri José Marcatto, 2627 - César de Souza',
    descricao: 'Pneus, suspensão, freios, alinhamento e balanceamento.',
    tags: ['pneus', 'alinhamento', 'balanceamento'],
  },
  {
    slug: 'auto-max',
    nome: 'Auto Max',
    categoria: 'automotivo',
    bairro: 'Mogi Moderno',
    endereco: 'Av. Prefeito Francisco Ribeiro Nogueira, 150 - Mogi Moderno',
    descricao: 'Oficina mecânica multimarcas.',
    tags: ['mecânica', 'multimarcas'],
  },
  {
    slug: 'umc',
    nome: 'Universidade de Mogi das Cruzes (UMC)',
    categoria: 'educacao',
    bairro: 'Centro Cívico',
    endereco: 'Av. Dr. Cândido Xavier de Almeida Souza, 200 - Centro Cívico',
    telefone: '(11) 4798-7000',
    site: 'https://www.umc.br',
    descricao: 'Universidade fundada em 1962, com cursos de graduação e pós-graduação.',
    tags: ['faculdade', 'graduação'],
  },
  {
    slug: 'braz-cubas',
    nome: 'Centro Universitário Braz Cubas',
    categoria: 'educacao',
    bairro: 'Vila Mogilar',
    endereco: 'Av. Francisco Rodrigues Filho, 1233 - Vila Mogilar',
    descricao: 'Centro universitário com cursos de graduação.',
    tags: ['faculdade', 'graduação'],
  },
  {
    slug: 'wise-up-mogi',
    nome: 'Wise Up',
    categoria: 'educacao',
    bairro: 'Centro',
    endereco: 'R. Dr. Ricardo Vilela, 1393 - Centro',
    descricao: 'Escola de inglês da rede Wise Up.',
    tags: ['inglês', 'idiomas'],
  },
  {
    slug: 'maxcell-tecnologia',
    nome: 'Maxcell Tecnologia',
    categoria: 'servicos',
    bairro: 'Centro',
    endereco: 'R. Dr. Deodato Wertheimer, 1573 - Centro',
    telefone: '(11) 4799-9449',
    descricao: 'Assistência técnica em informática e celulares.',
    tags: ['assistência técnica', 'informática'],
  },
  {
    slug: 'iphone-mogi',
    nome: 'iPhone Mogi Assistência Técnica',
    categoria: 'servicos',
    bairro: 'Centro',
    endereco: 'R. Princesa Isabel de Bragança, 235 - Sala 411 - Centro',
    telefone: '(11) 4566-5795',
    descricao: 'Assistência técnica para celulares.',
    tags: ['assistência técnica', 'celular'],
  },
  {
    slug: 'reconectcell',
    nome: 'Reconectcell',
    categoria: 'servicos',
    bairro: 'Jardim Esperança',
    endereco: 'R. Expedicionário Francisco Antônio de Oliveira, 85 - Jardim Esperança',
    descricao: 'Assistência técnica de computadores e notebooks, com hora marcada e atendimento a domicílio.',
    tags: ['informática', 'a domicílio'],
  },
  {
    slug: 'thinker-veterinario',
    nome: 'Thinker Veterinário',
    categoria: 'pets',
    bairro: 'Mogi Moderno',
    endereco: 'Av. Prefeito Francisco Ribeiro Nogueira, 2977 - Mogi Moderno',
    telefone: '(11) 4790-5111',
    descricao: 'Veterinário e pet shop no Mogi Moderno.',
    tags: ['veterinário', 'pet shop'],
  },
  {
    slug: 'poli-pet-centro',
    nome: 'Poli Pet - Centro',
    categoria: 'pets',
    bairro: 'Centro',
    endereco: 'R. Dr. Ricardo Vilela, 218 - Centro',
    telefone: '(11) 4726-2088',
    descricao: 'Pet shop no Centro, com outra unidade na Vila Jundiaí.',
    tags: ['pet shop'],
  },
  {
    slug: 'mogivet',
    nome: 'Mogivet',
    categoria: 'pets',
    bairro: 'Vila Suíssa',
    endereco: 'Av. Ricieri José Marcatto, 2333 - Vila Suíssa',
    telefone: '(11) 99912-1727',
    descricao: 'Clínica veterinária na Vila Suíssa.',
    tags: ['veterinário'],
  },
  {
    slug: 'mogi-shopping',
    nome: 'Mogi Shopping',
    categoria: 'compras',
    bairro: 'Jardim Armênia',
    endereco: 'Av. Ver. Narciso Yague Guimarães, 1001 - Jardim Armênia',
    telefone: '(11) 4798-8800',
    site: 'https://www.mogishopping.com.br',
    descricao: 'Shopping com lojas, praça de alimentação e serviços.',
    tags: ['shopping'],
  },
  {
    slug: 'patteo-urupema',
    nome: 'Patteo Urupema Shopping',
    categoria: 'compras',
    bairro: 'Centro',
    endereco: 'Av. Voluntário Fernando Pinheiro Franco, 515 - Centro',
    telefone: '(11) 2500-0515',
    site: 'https://shoppingpatteourupema.com.br',
    descricao: 'Shopping no Centro de Mogi das Cruzes.',
    tags: ['shopping'],
  },
  {
    slug: 'havan-mogi',
    nome: 'Havan',
    categoria: 'compras',
    bairro: 'Brás Cubas',
    endereco: 'Av. Francisco Ferreira Lopes, 3500 - Brás Cubas',
    descricao: 'Loja de departamentos da rede Havan.',
    tags: ['loja de departamentos'],
  },
  {
    slug: 'parceiro-cvs-cesta-basica',
    nome: 'Parceiro CVS Cesta Básica',
    categoria: 'cesta-basica',
    bairro: 'Real Park Tietê (Jundiapeba)',
    endereco: 'R. Evangelina Pinho Ferreira, 112 - Real Park Tietê (Jundiapeba)',
    whatsapp: '11952501684',
    site: 'https://lojacvscesta.com.br/?afiliado=8756799406179',
    descricao: 'Parceiro da CVS Benefícios em Mogi das Cruzes: cestas básicas e cestas de alimentos, com compra pelo site.',
    tags: ['cesta básica', 'alimentos', 'loja online'],
    destaque: true,
  },
];

// Helpers
export const categoriaPorSlug = (slug: string) => todasCategorias.find((c) => c.slug === slug);

export const ordenar = (lista: Negocio[]) =>
  [...lista].sort((a, b) => Number(!!b.destaque) - Number(!!a.destaque) || a.nome.localeCompare(b.nome, 'pt-BR'));

export const isComida = (n: Negocio) => categoriasComida.some((c) => c.slug === n.categoria);
