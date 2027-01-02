/** Esconde o que já terminou, mesmo que o site não tenha sido gerado de novo. Devolve quantos sobraram. */
export function esconderVencidos(raiz: ParentNode) {
  const agora = new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).slice(0, 16).replace(' ', 'T');
  let total = 0;
  raiz.querySelectorAll<HTMLElement>('[data-fim]').forEach((el) => {
    if (el.dataset.fim! < agora) { el.hidden = true; el.dataset.vencido = '1'; } else total++;
  });
  return total;
}
