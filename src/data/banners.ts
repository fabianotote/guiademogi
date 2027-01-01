// ===========================================================
// BANNERS ROTATIVOS da página inicial (celular)
// Para trocar: edite, remova ou acrescente itens.
// A ordem aqui é a ordem em que aparecem.
// ===========================================================

export type Banner = {
  titulo: string;
  texto: string;
  link: string; // página do guia (/negocio/...) ou site externo (https://...)
  chamada?: string; // texto do link; padrão "Saiba mais"
  icone?: string; // nome de um ícone de src/components/Icone.astro
  cor?: string; // cor de fundo; padrão azul-petróleo
  ate?: string; // data e hora em que o banner sai do ar sozinho, ex.: '2026-12-31T22:00:00-03:00'
};

export const banners: Banner[] = [
  {
    titulo: 'Resultado da Mega da Virada',
    texto: 'Números sorteados: 05 - 15 - 35 - 49 - 54 - 59',
    link: '/resultado-mega-da-virada-2026/',
    chamada: 'Ver resultado',
    icone: 'estrela',
    cor: '#0b5d3b',
    ate: '2027-01-08T00:00:00-03:00',
  },
  {
    titulo: 'Atendimento com IA no WhatsApp',
    texto: 'Negócio Automatizado: inteligência artificial para a sua empresa.',
    link: 'https://negocioautomatizado.com.br',
    icone: 'celular',
  },
  {
    titulo: 'Cestas básicas com compra online',
    texto: 'Parceiro CVS Cesta Básica: cestas de alimentos pelo site.',
    link: 'https://lojacvscesta.com.br/?afiliado=8756799406179',
    icone: 'sacola',
  },
  {
    titulo: 'Seja Destaque no Guia',
    texto: 'Apareça primeiro na sua categoria por R$ 29/mês.',
    link: '/cadastro/?plano=destaque',
    chamada: 'Quero ser Destaque',
    icone: 'estrela',
  },
];
