// ============================================================
// DADOS DO GUIA
// Os negócios abaixo são EXEMPLOS fictícios para você ver o site
// funcionando. Troque pelos estabelecimentos reais (com autorização
// deles) antes de publicar.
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
];

export const todasCategorias = [...categoriasComida, ...categoriasComercio];

export const negocios: Negocio[] = [
  // ---------- ONDE COMER (exemplos) ----------
  {
    slug: 'restaurante-exemplo-serra',
    nome: 'Restaurante Exemplo da Serra',
    categoria: 'restaurantes',
    bairro: 'Centro',
    endereco: 'Rua Exemplo, 100 - Centro',
    whatsapp: '11900000000',
    horario: 'Seg a Sáb, 11h às 15h',
    descricao: 'Comida caseira no buffet por quilo, com pratos do dia e sobremesas.',
    tags: ['buffet', 'almoço', 'comida caseira'],
    faixaPreco: '$',
    destaque: true,
  },
  {
    slug: 'sushi-exemplo',
    nome: 'Sushi Exemplo',
    categoria: 'japonesa',
    bairro: 'Mogilar',
    endereco: 'Av. Exemplo, 200 - Mogilar',
    instagram: 'exemplo',
    horario: 'Ter a Dom, 18h às 23h',
    descricao: 'Rodízio japonês e temakis. Texto de exemplo para mostrar o layout.',
    tags: ['rodízio', 'sushi', 'delivery'],
    faixaPreco: '$$',
  },
  {
    slug: 'pizzaria-exemplo',
    nome: 'Pizzaria Exemplo',
    categoria: 'pizzarias',
    bairro: 'Brás Cubas',
    endereco: 'Rua Exemplo, 300 - Brás Cubas',
    telefone: '(11) 0000-0000',
    horario: 'Todos os dias, 18h às 23h30',
    descricao: 'Pizza em forno a lenha, com entrega na região.',
    tags: ['delivery', 'forno a lenha'],
    faixaPreco: '$$',
  },
  {
    slug: 'bar-exemplo',
    nome: 'Bar Exemplo',
    categoria: 'bares',
    bairro: 'Vila Oliveira',
    endereco: 'Rua Exemplo, 400 - Vila Oliveira',
    horario: 'Qua a Sáb, a partir das 17h',
    descricao: 'Petiscos, chope e música ao vivo nos fins de semana.',
    tags: ['happy hour', 'música ao vivo'],
    faixaPreco: '$$',
  },
  {
    slug: 'cafe-exemplo',
    nome: 'Café Exemplo',
    categoria: 'cafes',
    bairro: 'Centro',
    endereco: 'Rua Exemplo, 500 - Centro',
    horario: 'Seg a Sáb, 7h às 19h',
    descricao: 'Cafés especiais, pão na chapa e bolos caseiros.',
    tags: ['café da manhã', 'wi-fi'],
    faixaPreco: '$',
  },
  {
    slug: 'burger-exemplo',
    nome: 'Burger Exemplo',
    categoria: 'lanchonetes',
    bairro: 'César de Souza',
    endereco: 'Av. Exemplo, 600 - César de Souza',
    whatsapp: '11900000000',
    horario: 'Ter a Dom, 18h às 0h',
    descricao: 'Hambúrguer artesanal e batata rústica.',
    tags: ['hambúrguer', 'delivery'],
    faixaPreco: '$$',
  },

  // ---------- GUIA COMERCIAL (exemplos) ----------
  {
    slug: 'clinica-exemplo',
    nome: 'Clínica Exemplo',
    categoria: 'saude',
    bairro: 'Centro',
    endereco: 'Rua Exemplo, 700 - Centro',
    telefone: '(11) 0000-0000',
    horario: 'Seg a Sex, 8h às 18h',
    descricao: 'Consultas em várias especialidades. Texto de exemplo.',
    tags: ['consultas', 'exames'],
    destaque: true,
  },
  {
    slug: 'barbearia-exemplo',
    nome: 'Barbearia Exemplo',
    categoria: 'beleza',
    bairro: 'Vila Industrial',
    endereco: 'Rua Exemplo, 800 - Vila Industrial',
    whatsapp: '11900000000',
    horario: 'Ter a Sáb, 9h às 20h',
    descricao: 'Corte, barba e sobrancelha com horário marcado.',
    tags: ['barba', 'corte masculino'],
  },
  {
    slug: 'materiais-exemplo',
    nome: 'Materiais de Construção Exemplo',
    categoria: 'casa',
    bairro: 'Jundiapeba',
    endereco: 'Estrada Exemplo, 900 - Jundiapeba',
    telefone: '(11) 0000-0000',
    horario: 'Seg a Sáb, 7h às 17h',
    descricao: 'Materiais básicos, hidráulica e elétrica com entrega.',
    tags: ['entrega', 'elétrica', 'hidráulica'],
  },
  {
    slug: 'oficina-exemplo',
    nome: 'Oficina Exemplo',
    categoria: 'automotivo',
    bairro: 'Brás Cubas',
    endereco: 'Rua Exemplo, 1000 - Brás Cubas',
    telefone: '(11) 0000-0000',
    horario: 'Seg a Sex, 8h às 18h',
    descricao: 'Mecânica geral, suspensão e troca de óleo.',
    tags: ['mecânica', 'revisão'],
  },
  {
    slug: 'escola-idiomas-exemplo',
    nome: 'Escola de Idiomas Exemplo',
    categoria: 'educacao',
    bairro: 'Centro',
    endereco: 'Rua Exemplo, 1100 - Centro',
    site: 'https://exemplo.com.br',
    descricao: 'Inglês e espanhol para crianças e adultos.',
    tags: ['inglês', 'espanhol'],
  },
  {
    slug: 'pet-exemplo',
    nome: 'Pet Shop Exemplo',
    categoria: 'pets',
    bairro: 'Mogilar',
    endereco: 'Av. Exemplo, 1200 - Mogilar',
    whatsapp: '11900000000',
    descricao: 'Banho, tosa e rações, com leva e traz.',
    tags: ['banho e tosa', 'leva e traz'],
  },
];

// Helpers
export const categoriaPorSlug = (slug: string) => todasCategorias.find((c) => c.slug === slug);

export const ordenar = (lista: Negocio[]) =>
  [...lista].sort((a, b) => Number(!!b.destaque) - Number(!!a.destaque) || a.nome.localeCompare(b.nome, 'pt-BR'));

export const isComida = (n: Negocio) => categoriasComida.some((c) => c.slug === n.categoria);
