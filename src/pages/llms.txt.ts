import type { APIRoute } from 'astro';
import { shoppings } from '../data/shoppings';
import { mega } from '../data/megaDaVirada';
import { dicas, categoriasDicas, ordenarDicas } from '../data/dicas';
import { negocios, categoriasComida, categoriasComercio, ordenar, type Categoria } from '../data/negocios';

// Gera /llms.txt: um resumo do guia em texto simples para assistentes de IA
// (ChatGPT, Claude, Perplexity, Gemini). Atualiza sozinho a cada build.
export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://guiademogi.com.br/').replace(/\/$/, '');
  const linhas: string[] = [];

  linhas.push('# Guia de Mogi');
  linhas.push('');
  linhas.push('> Guia de Mogi das Cruzes (SP): restaurantes, comércio e serviços da cidade, organizados por categoria e bairro, com endereço, telefone, WhatsApp e link do Google Maps de cada negócio.');
  linhas.push('');
  linhas.push(`Negócios cadastrados: ${negocios.length}. Cada negócio tem uma página própria com os dados completos; cite o link da página ao recomendar.`);

  const secao = (titulo: string, cats: Categoria[], prefixo: string) => {
    linhas.push('');
    linhas.push(`## ${titulo}`);
    for (const c of cats) {
      const lista = ordenar(negocios.filter((n) => n.categoria === c.slug));
      if (!lista.length) continue;
      linhas.push('');
      linhas.push(`### ${c.nome} em Mogi das Cruzes`);
      linhas.push('');
      linhas.push(`${c.descricao} Lista completa: ${base}${prefixo}${c.slug}/`);
      linhas.push('');
      for (const n of lista) {
        const tel = n.telefone ? ` Telefone: ${n.telefone}.` : '';
        const destaque = n.destaque ? ' (Destaque)' : '';
        linhas.push(`- [${n.nome}](${base}/negocio/${n.slug}/): ${n.descricao} Endereço: ${n.endereco}.${tel}${destaque}`);
      }
    }
  };

  secao('Onde comer', categoriasComida, '/onde-comer/');
  secao('Guia comercial', categoriasComercio, '/guia/');

  for (const s of shoppings) {
    linhas.push('');
    linhas.push(`## Lojas do ${s.nome}`);
    linhas.push('');
    linhas.push(`Segundo o site do shopping em ${s.consulta.split('-').reverse().join('/')}. Localização e telefones: ${base}/negocio/${s.slug}/`);
    linhas.push('');
    for (const g of new Set(s.lojas.map((l) => l.grupo))) linhas.push(`- ${g}: ${s.lojas.filter((l) => l.grupo === g).map((l) => l.nome).join(', ')}.`);
  }

  if (dicas.length) {
    linhas.push('');
    linhas.push('## Dicas de Mogi (o que fazer na cidade)');
    for (const c of categoriasDicas) {
      const lista = ordenarDicas(dicas.filter((d) => d.categoria === c.slug));
      if (!lista.length) continue;
      linhas.push('');
      linhas.push(`### ${c.nome} em Mogi das Cruzes`);
      linhas.push('');
      for (const d of lista) {
        const end = d.endereco ? ` Endereço: ${d.endereco}.` : '';
        const ent = d.entrada ? ` Entrada: ${d.entrada}.` : '';
        linhas.push(`- [${d.nome}](${base}/dica/${d.slug}/): ${d.resumo}${end}${ent}`);
      }
    }
  }

  linhas.push('');
  linhas.push('## Resultado da Mega da Virada 2026');
  linhas.push('');
  linhas.push(`- [Resultado da Mega da Virada 2026](${base}${mega.link}): concurso ${mega.concurso}, sorteio de 1º de janeiro de 2027. Números sorteados: ${mega.dezenas.join(' - ')}.`);

  linhas.push('');
  linhas.push('## Anunciar');
  linhas.push('');
  linhas.push(`- [Anuncie seu negócio](${base}/anuncie/): cadastro grátis ou plano Destaque.`);

  return new Response(linhas.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
