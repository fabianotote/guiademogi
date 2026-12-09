# Como cadastrar uma empresa no Guia de Mogi

1. Crie um arquivo em `src/content/empresas/` com o nome do endereço da página, por exemplo `pizzaria-do-joao.md` (vira guiademogi.com.br/empresa/pizzaria-do-joao/).
2. Copie o modelo abaixo, preencha e apague as linhas que não tiver:

```
---
nome: Pizzaria do João
categoria: restaurantes        # restaurantes | clinicas | empresas
tipo: Pizzaria
resumo: Uma frase de até 200 caracteres (aparece no cartão e no Google).
endereco: Rua Tal, 123
bairro: Centro
cep: 08700-000
telefone: (11) 4700-0000
whatsapp: 5511999999999        # só números: 55 + DDD + número
site: https://exemplo.com.br
instagram: pizzariadojoao
horario:
  - "Ter a dom: 18h às 23h"
mapa: https://maps.app.goo.gl/...   # opcional; sem ele o botão usa o endereço
destaque: false
atualizado: 2026-12-09
---
Texto livre sobre o negócio (opcional).
```

3. Para tirar do ar sem apagar: `publicado: false`.
4. Categoria nova: acrescente em `src/data/categorias.ts`.
5. Antes de lançar: apague os 3 arquivos `exemplo-*.md` e preencha `whatsappContato` em `src/config.ts`.
