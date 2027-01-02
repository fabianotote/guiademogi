// AGENDA DA CIDADE: eventos e avisos da cidade. Os dados ficam em agenda.json.
// Horários sempre no fuso de São Paulo, no formato AAAA-MM-DDTHH:MM.
// Cada data sai do ar sozinha depois do fim (no build e também no navegador).
import dados from './agenda.json';

// hora: 'inicio' = a fonte só diz quando começa (fim estimado, não aparece); 'sem' = a fonte não diz o horário
export type DataEvento = { inicio: string; fim: string; link: string; hora?: 'inicio' | 'sem' };
export type Fonte = { nome: string; url: string };
export type Evento = {
  id: string; titulo: string; categoria: string; resumo: string;
  local: string; endereco: string; preco: string; datas: DataEvento[]; fonte?: Fonte;
};
export type Aviso = { id: string; titulo: string; bairros: string[]; resumo: string; inicio: string; fim: string; link: string; fonte?: Fonte };

export const categoriasAgenda = [
  { slug: 'musica', nome: 'Música' },
  { slug: 'gastronomia', nome: 'Gastronomia' },
  { slug: 'passeios', nome: 'Passeios e natureza' },
  { slug: 'esporte', nome: 'Esporte' },
  { slug: 'bem-estar', nome: 'Bem-estar' },
  { slug: 'cursos', nome: 'Cursos e treinamentos' },
];
export const atualizado = dados.atualizado;

/** Data e hora de agora em São Paulo, no mesmo formato dos dados. */
export const agoraSP = () => new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).slice(0, 16).replace(' ', 'T');
const dia = (iso: string) => new Date(`${iso.slice(0, 10)}T12:00:00Z`);
const somar = (iso: string, n: number) => { const d = dia(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

/** Eventos com pelo menos uma data por vir, já sem as datas que passaram. */
export const eventos = (agora = agoraSP()) =>
  (dados.eventos as Evento[])
    .map((e) => ({ ...e, datas: e.datas.filter((d) => d.fim >= agora) }))
    .filter((e) => e.datas.length)
    .sort((a, b) => a.datas[0].inicio.localeCompare(b.datas[0].inicio));
export const avisos = dados.avisos as Aviso[];
export const avisosAtivos = (agora = agoraSP()) => avisos.filter((a) => a.fim >= agora);

/** Sexta às 18h até domingo à noite. No domingo ainda vale o fim de semana atual. */
export function fimDeSemana(agora = agoraSP()) {
  const s = dia(agora).getUTCDay();
  const sab = somar(agora, s === 0 ? -1 : 6 - s);
  return { inicio: `${somar(sab, -1)}T18:00`, fim: `${somar(sab, 1)}T23:59`, sabado: sab, domingo: somar(sab, 1) };
}
export const noPeriodo = (d: DataEvento, p: { inicio: string; fim: string }) => d.inicio <= p.fim && d.fim >= p.inicio;

const semana = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const diaCurto = (iso: string) => `${semana[dia(iso).getUTCDay()]}, ${Number(iso.slice(8, 10))} ${meses[Number(iso.slice(5, 7)) - 1]}`;
export const hora = (iso: string) => `${Number(iso.slice(11, 13))}h${iso.slice(14) === '00' ? '' : iso.slice(14)}`;
/** "sex, 22 jan, das 20h às 22h" ou "sex, 8 jan a dom, 10 jan" */
export const quando = (d: DataEvento) =>
  d.inicio.slice(0, 10) === d.fim.slice(0, 10)
    ? d.hora === 'sem' ? diaCurto(d.inicio) : d.hora === 'inicio' ? `${diaCurto(d.inicio)}, a partir das ${hora(d.inicio)}` : `${diaCurto(d.inicio)}, das ${hora(d.inicio)} às ${hora(d.fim)}`
    : `${diaCurto(d.inicio)} a ${diaCurto(d.fim)}`;
export const mes = (iso: string) => meses[Number(iso.slice(5, 7)) - 1];
