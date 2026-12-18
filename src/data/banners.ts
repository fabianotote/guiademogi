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
};

export const banners: Banner[] = [
  {
    titulo: 'Atendimento com IA no WhatsApp',
    texto: 'Negócio Automatizado: inteligência artificial para a sua empresa.',
    link: '/negocio/negocio-automatizado/',
    icone: 'celular',
  },
  {
    titulo: 'Cestas básicas com compra online',
    texto: 'Parceiro CVS Cesta Básica: cestas de alimentos pelo site.',
    link: '/negocio/parceiro-cvs-cesta-basica/',
    icone: 'sacola',
  },
  {
    titulo: 'Seja Destaque no Guia',
    texto: 'Apareça primeiro na sua categoria por R$ 29/mês.',
    link: '/cadastro/?plano=destaque',
    chamada: 'Quero ser Destaque',
    icone: 'estrela',
  },
  {
    titulo: 'Cadastre sua empresa grátis',
    texto: 'Seja encontrado por quem procura em Mogi das Cruzes.',
    link: '/cadastro/',
    chamada: 'Cadastrar',
    icone: 'casa',
  },
];
