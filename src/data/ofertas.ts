// Ofertas das empresas do guia.
// A empresa manda a arte (imagem quadrada) e a validade; aqui fica o texto da oferta para Google e IAs.
// Cada oferta sai do ar sozinha depois do último dia de validade.
export type Oferta = {
  id: string; // único, sem espaços, ex.: 'kit-bermudas-solysombra'
  empresa: string; // slug da empresa em negocios.ts
  titulo: string; // texto curto da oferta
  imagem: string; // arquivo em public/ofertas, ex.: '/ofertas/arte.png'
  validade: string; // AAAA-MM-DD: último dia em que a oferta vale
  publicadaEm: string; // AAAA-MM-DD
  preco?: number; // ex.: 80 (deixe sem se o preço estiver só na arte)
  precoDe?: number; // preço antigo, só quando houver desconto
};

export const ofertas: Oferta[] = [
  {
    id: 'cesta-alimentos-araucaria-cvs',
    empresa: 'parceiro-cvs-cesta-basica',
    titulo: 'Cestas de Alimentos Araucária (18 itens)',
    imagem: '/ofertas/Screenshot_20261219_003257_Instagram.jpg',
    preco: 122.36,
    validade: '2027-01-18',
    publicadaEm: '2026-12-19',
  },
  {
    id: 'kit-5-bermudas-tactel-solysombra',
    empresa: 'solysombra',
    titulo: 'Kit com 5 Bermudas de Tactel Elastano',
    imagem: '/ofertas/bermudabg.png',
    preco: 80,
    validade: '2027-01-17',
    publicadaEm: '2026-12-18',
  },
];

// Data de hoje no horário de São Paulo (AAAA-MM-DD)
export const hojeSP = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });

// Ofertas ainda válidas, das mais novas para as mais antigas
export const ofertasValidas = () => {
  const hoje = hojeSP();
  return ofertas
    .filter((o) => o.validade >= hoje)
    .sort((a, b) => b.publicadaEm.localeCompare(a.publicadaEm));
};

export const reais = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// Desconto só conta quando vale a pena: pelo menos 5% ou R$ 2
export const desconto = (o: Oferta) => {
  if (!o.preco || !o.precoDe || o.precoDe <= o.preco) return undefined;
  const valor = o.precoDe - o.preco;
  const pct = Math.round((valor / o.precoDe) * 100);
  return valor >= 2 || pct >= 5 ? { valor, pct } : undefined;
};
