// Lê o texto de `horario` (ex.: 'Seg a sex 8h–18h; sáb 8h–13h; fecha dom')
// e devolve o horário de cada dia, de domingo (0) a sábado (6).
// Dia que o texto não informa fica null. Texto fora do padrão devolve null.
const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

function lerDias(texto: string): number[] | null {
  const t = texto.trim();
  if (t === 'todos os dias') return [0, 1, 2, 3, 4, 5, 6];
  const dias: number[] = [];
  for (const parte of t.split(/\s*,\s*|\s+e\s+/)) {
    const [de, ate = de, ...resto] = parte.split(/\s+a\s+/).map((d) => DIAS.indexOf(d));
    if (resto.length || de < 0 || ate < 0) return null;
    for (let d = de; ; d = (d + 1) % 7) {
      dias.push(d);
      if (d === ate) break;
    }
  }
  return dias;
}

export function horarioPorDia(horario?: string): (string | null)[] | null {
  if (!horario) return null;
  const texto = horario.toLowerCase().trim().replace(/\.$/, '');
  if (/^atendimento 24 horas(, todos os dias)?$/.test(texto)) return Array(7).fill('24 horas');

  const semana: (string | null)[] = Array(7).fill(null);
  let demaisFechado = false;
  for (const trecho of texto.split(/\s*;\s*/)) {
    if (/^(demais dias fechado|fecha demais dias)$/.test(trecho)) {
      demaisFechado = true;
      continue;
    }
    const fecha = trecho.match(/^fecha (.+)$/);
    const abre = trecho.match(/^(\D+?) (\d{1,2}h\d{0,2}–\d{1,2}h\d{0,2}(?:(?:, | e )\d{1,2}h\d{0,2}–\d{1,2}h\d{0,2})*)$/);
    const dias = lerDias(fecha?.[1] ?? abre?.[1] ?? '');
    if (!dias) return null;
    for (const d of dias) semana[d] = fecha ? 'fechado' : abre![2].replace(', ', ' e ');
  }
  return demaisFechado ? semana.map((h) => h ?? 'fechado') : semana;
}

// Dia da semana em Mogi, seja qual for o fuso do aparelho
export function diaEmMogi(agora = new Date()): number {
  const nome = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short' }).format(agora);
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(nome);
}
