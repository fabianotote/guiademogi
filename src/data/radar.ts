// RADAR DA PREFEITURA: dados do PNCP (Portal Nacional de Contratações Públicas).
// radar.json é gerado por script. Valores e datas vêm do PNCP; não edite à mão.
import dados from './radar.json';

export type ItemRadar = {
  id: string; tipo: string; area: string; titulo: string; resumo: string;
  local: string | null; valor: number; homologado?: number | null;
  data: string; fim: string | null; empresa?: string | null;
  modalidade?: string; registroPrecos?: boolean; parada?: string | null; link: string;
};

export const areas = [
  { slug: 'obras', nome: 'Obras e infraestrutura' },
  { slug: 'saude', nome: 'Saúde' },
  { slug: 'educacao', nome: 'Educação' },
  { slug: 'transito', nome: 'Trânsito' },
  { slug: 'seguranca', nome: 'Segurança' },
  { slug: 'limpeza', nome: 'Limpeza urbana' },
  { slug: 'cultura-esporte', nome: 'Cultura e esporte' },
  { slug: 'gestao', nome: 'Administração' },
];
export const desde = dados.desde;
export const atualizado = dados.atualizado;
export const itens = (dados.itens as ItemRadar[]).slice().sort((a, b) => b.valor - a.valor);

export type Situacao = 'aberta' | 'analise' | 'resultado' | 'contrato' | 'parada';
export const situacoes: Record<Situacao, string> = {
  aberta: 'Recebendo propostas',
  analise: 'Aguardando resultado',
  resultado: 'Resultado publicado',
  contrato: 'Contrato assinado',
  parada: 'Suspensa ou cancelada',
};
export function situacao(i: ItemRadar): Situacao {
  if (i.tipo === 'contrato') return 'contrato';
  if (i.parada) return 'parada';
  if (i.homologado) return 'resultado';
  return i.fim && i.fim >= atualizado ? 'aberta' : 'analise';
}
export const dataBR = (d: string) => d.split('-').reverse().join('/');
export function reais(v: number) {
  if (v >= 1e6) {
    const n = (v / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return `R$ ${n} ${v < 2e6 ? 'milhão' : 'milhões'}`;
  }
  return `R$ ${Math.round(v / 1e3).toLocaleString('pt-BR')} mil`;
}
export const reaisExato = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
