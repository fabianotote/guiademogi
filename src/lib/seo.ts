// ============================================================
// TÍTULO E DESCRIÇÃO PARA O GOOGLE
// Texto próprio (seoTitle / seoDescription em negocios.ts) tem prioridade.
// Sem ele, o modelo monta o texto só com os campos que a ficha tem.
// ============================================================
import { negocios, type Categoria, type Negocio } from '../data/negocios';

const MAX_TITLE = 60;
const MAX_DESCRIPTION = 155;

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// "Oscar Calçados - Mogi Shopping" -> "Oscar Calçados"
const nomeCurto = (nome: string) => nome.split(/ [|–-] /)[0].trim();

const contar = (nomes: string[]) => {
  const total = new Map<string, number>();
  for (const nome of nomes) total.set(normalizar(nome), (total.get(normalizar(nome)) ?? 0) + 1);
  return total;
};
const nomes = contar(negocios.map((n) => n.nome));
const nomesCurtos = contar(negocios.map((n) => nomeCurto(n.nome)));

const juntar = (itens: string[]) =>
  itens.length > 1 ? `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}` : itens.join('');

function tituloModelo(n: Negocio): string {
  const campos = [n.telefone && 'telefone', n.horario && 'horário', n.endereco && 'endereço'].filter(
    (c): c is string => Boolean(c),
  );
  const repetido = (nomes.get(normalizar(n.nome)) ?? 0) > 1;
  const curto = nomeCurto(n.nome);
  const opcoes = [n.nome];
  // O nome só é encurtado se continuar identificando um único negócio
  if (curto !== n.nome && nomesCurtos.get(normalizar(curto)) === 1) opcoes.push(curto);

  let titulo = n.nome;
  for (const nome of opcoes) {
    const comCidade = /(^|[^\p{L}])mogi(?![\p{L}])/iu.test(nome) ? nome : `${nome} Mogi`;
    const base = repetido ? `${comCidade} (${n.bairro})` : comCidade;
    for (let i = campos.length; i > 0; i--) {
      titulo = `${base}: ${juntar(campos.slice(0, i))}`;
      if (titulo.length <= MAX_TITLE) return titulo;
    }
  }
  return titulo;
}

function enderecoComBairro(n: Negocio): string {
  const endereco = n.endereco.trim();
  const fim = ` - ${n.bairro}`;
  if (endereco.endsWith(fim)) return `${endereco.slice(0, -fim.length)}, ${n.bairro}`;
  return normalizar(endereco).includes(normalizar(n.bairro)) ? endereco : `${endereco}, ${n.bairro}`;
}

function descricaoModelo(n: Negocio): string {
  const horario = n.horario && `Horário: ${n.horario}.`;
  const endereco = n.endereco && `Endereço: ${enderecoComBairro(n)}`;
  const telefone = n.telefone && `Telefone: ${n.telefone}.`;
  const montar = (...partes: (string | undefined)[]) => partes.filter(Boolean).join(' ');

  // Da mais completa para a mais curta: sai uma informação inteira, nunca um pedaço dela
  const opcoes = [
    montar(horario, endereco && `${endereco}, Mogi das Cruzes.`, telefone),
    montar(horario, endereco && `${endereco}.`, telefone),
    montar(endereco && `${endereco}, Mogi das Cruzes.`, telefone, horario && 'Veja o horário completo.'),
    montar(endereco && `${endereco}.`, telefone),
  ];
  return opcoes.find((o) => o.length <= MAX_DESCRIPTION) ?? opcoes[opcoes.length - 1];
}

export const seoNegocio = (n: Negocio) => ({
  title: n.seoTitle ?? tituloModelo(n),
  description: n.seoDescription ?? descricaoModelo(n),
});

// Nas categorias, {total} vira a quantidade real de itens da lista
export const seoCategoria = (c: Categoria, total: number) => ({
  title: c.seoTitle?.replaceAll('{total}', String(total)),
  description: c.seoDescription?.replaceAll('{total}', String(total)),
});
