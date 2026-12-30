// Busca do guia: aceita frases inteiras, ex.: "onde fazer bolão da Mega da Virada em Mogi das Cruzes".
import type { Negocio } from '../data/negocios';

// Grafias e nomes antigos de bairros que no guia viraram um só (Braz Cubas, Vila Suíssa, Vila Mogilar...).
export const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\bbraz\b/g, 'bras')
    .replace(/\bcubaz\b/g, 'cubas')
    .replace(/\bcezar\b/g, 'cesar')
    .replace(/\bsuica\b/g, 'suissa')
    .replace(/\bvila bras cubas\b/g, 'bras cubas')
    .replace(/\b(vila nova|nova|lot\.?|loteamento) mogilar\b/g, 'vila mogilar')
    .replace(/\bcentro de mogi\b(?! das)/g, 'centro');

// Palavras que não ajudam a achar nada
const IGNORAR = new Set(
  'a o as os um uma de da do das dos em no na nos nas e ou para pra por com que qual quais onde como quando tem ter fazer faz achar encontrar encontro comprar perto'.split(' '),
);

/** O texto combina se tiver a frase digitada ou todas as palavras importantes dela. */
export const combina = (texto: string, busca: string) => {
  const alvo = normalizar(texto);
  const termo = normalizar(busca.trim());
  if (!termo || alvo.includes(termo)) return true;
  const palavras = termo
    .replace(/\b(em |de )?mogi das cruzes\b|\bem mogi\b/g, ' ')
    .split(/[^a-z0-9]+/)
    .filter((p) => p && !IGNORAR.has(p));
  return palavras.length > 0 && palavras.every((p) => alvo.includes(p));
};

/** Palavras que as pessoas procuram e que não aparecem na ficha. */
export const termosExtras = (n: Negocio) =>
  n.categoria === 'lotericas' && n.tags?.includes('lotérica')
    ? 'loteria mega sena mega-sena mega da virada 2026 bolão bolões cota aposta apostar jogo jogar pagar conta boleto caixa'
    : '';
