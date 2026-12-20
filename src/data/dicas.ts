// ============================================================
// DICAS DE MOGI
// Parques, pontos turísticos, museus, trilhas e passeios de Mogi das Cruzes.
// Escritas pelo agente "Redator de Dicas" (Paperclip), sempre com fontes.
// Cada dica vira uma página em /dica/<slug>/.
// ============================================================

export type CategoriaDica = {
  slug: string;
  nome: string;
  icone: string;
  descricao: string;
};

export type Fonte = {
  titulo: string; // nome da página consultada, ex.: 'Prefeitura de Mogi das Cruzes'
  url: string;
};

export type Dica = {
  slug: string;
  nome: string;
  categoria: string; // slug de categoriasDicas
  bairro?: string;
  endereco?: string;
  resumo: string; // 1 frase curta (aparece no card e no Google)
  texto: string[]; // 2 a 4 parágrafos
  horario?: string;
  entrada?: string; // ex.: 'Gratuita' ou 'R$ 20 (inteira)'
  estacionamento?: string;
  dicaDeVisita?: string; // 1 frase prática: melhor horário, o que levar etc.
  telefone?: string;
  site?: string;
  instagram?: string; // sem @
  mapa?: string; // link do Google Maps
  tags?: string[];
  fontes: Fonte[]; // pelo menos 1
  atualizado: string; // AAAA-MM-DD da pesquisa
};

export const categoriasDicas: CategoriaDica[] = [
  { slug: 'parques', nome: 'Parques e praças', icone: '🌳', descricao: 'Áreas verdes para caminhar, levar as crianças e fazer piquenique.' },
  { slug: 'natureza', nome: 'Trilhas e natureza', icone: '⛰️', descricao: 'Serra do Itapety, mirantes, cachoeiras e trilhas.' },
  { slug: 'pontos-turisticos', nome: 'Pontos turísticos', icone: '📍', descricao: 'Lugares históricos e cartões-postais da cidade.' },
  { slug: 'cultura', nome: 'Museus e cultura', icone: '🏛️', descricao: 'Museus, teatros, centros culturais e patrimônio.' },
  { slug: 'religioso', nome: 'Igrejas e templos', icone: '⛪', descricao: 'Igrejas históricas, templos e turismo religioso.' },
  { slug: 'rural', nome: 'Turismo rural', icone: '🍓', descricao: 'Sítios, colheita, flores e produtores do cinturão verde.' },
  { slug: 'eventos', nome: 'Festas e eventos', icone: '🎉', descricao: 'Festas tradicionais e eventos que acontecem todo ano.' },
  { slug: 'roteiros', nome: 'Roteiros', icone: '🗺️', descricao: 'Sugestões de passeio juntando vários lugares.' },
];

export const dicas: Dica[] = [
  {
    slug: 'pico-do-urubu',
    nome: 'Pico do Urubu',
    categoria: 'natureza',
    resumo: 'Mirante natural na Serra do Itapety, em Mogi das Cruzes, com vista da cidade e presença de praticantes de voo livre.',
    texto: [
      'No alto da Serra do Itapety, o Pico do Urubu oferece uma vista ampla de Mogi das Cruzes e das colinas ao redor. A cerca de 1.160 metros de altitude, é um passeio para quem gosta de observar a paisagem e conhecer a cidade de outro ângulo. O nascer e o pôr do sol estão entre os momentos procurados pelos visitantes, segundo reportagem do Hoje Diário.',
      'O lugar também faz parte da rotina de praticantes de voo livre, com parapentes e asas-delta, e de pessoas que percorrem as trilhas da região a pé ou de mountain bike. Para quem prefere contemplar, a paisagem é o principal motivo da visita. Quem pretende experimentar um voo duplo deve procurar um piloto autorizado e verificar sua habilitação, conforme a orientação do guia Visite Mogi.',
      'Há uma restrição importante no planejamento: o deck teve interdição anunciada em fevereiro de 2026 por deterioração da estrutura. Em março, o Hoje Diário informou que ele continuava isolado por tapumes, mas que o público podia acessar o restante do local. Não conte com o uso do deck e respeite os isolamentos existentes durante a visita.',
    ],
    dicaDeVisita: 'Respeite o isolamento do deck, cuja interdição foi noticiada em 2026, e confirme as condições de acesso antes de sair.',
    tags: ['mirante', 'natureza', 'voo livre'],
    fontes: [
      { titulo: 'Hoje Diário - Bora Ali: conheça o Pico do Urubu', url: 'https://hojediario.com/2026/03/13/bora-ali-conheca-o-pico-do-urubu-que-se-destaca-como-destino-de-natureza-e-esporte-na-serra-do-itapety-em-mogi-das-cruzes-assista/' },
      { titulo: 'Notícias de Mogi - Deck do Pico do Urubu será fechado por tempo indeterminado', url: 'https://noticiasdemogi.com.br/deck-do-pico-do-urubu-em-mogi-sera-fechado-por-tempo-indeterminado/' },
      { titulo: 'Visite Mogi - Mirante Municipal Pico do Urubu', url: 'https://visitemogi.com.br/places/picos_e_mirantes/pico-do-urubu/' },
    ],
    atualizado: '2026-12-19',
  },
  {
    slug: 'parque-natural-municipal-chiquinho-verissimo',
    nome: 'Parque Natural Municipal Francisco Affonso de Mello — Chiquinho Veríssimo',
    categoria: 'natureza',
    bairro: 'Ponte Grande',
    resumo: 'Área de Mata Atlântica na Serra do Itapeti, em Mogi das Cruzes, com trilhas interpretativas e visitas monitoradas mediante agendamento.',
    texto: [
      'Na Serra do Itapeti, em Mogi das Cruzes, o Parque Natural Municipal Francisco Affonso de Mello é conhecido como Chiquinho Veríssimo. Seus 352,3 hectares abrigam vegetação e animais da Mata Atlântica. O espaço tem Centro de Visitantes e trilhas interpretativas, reunindo conservação e atividades de educação ambiental. É uma opção para quem gosta de conhecer a natureza com acompanhamento e entender a importância da mata para a cidade.',
      'A história do parque começou em 1970, quando ele foi criado para oferecer lazer à população. A abertura aos visitantes aconteceu em 1971. Segundo a Prefeitura, o movimento intenso dos anos seguintes ultrapassou a capacidade da estrutura e prejudicou o ambiente, levando à adoção de visitas monitoradas. Essa mudança ajuda a explicar por que o passeio hoje depende de organização prévia e de limites de público.',
      'As visitas são feitas em grupos, acompanhados pela equipe de Educação Ambiental, e incluem uma palestra. O percurso pelas trilhas depende das características de cada grupo. Para planejar a ida, consulte a Prefeitura e faça o agendamento antes de se deslocar. O acesso informado pelo município é pela Via Benedito Ferreira Lopes, na Ponte Grande; combine os detalhes da visita ao organizar o grupo.',
    ],
    dicaDeVisita: 'Agende a visita previamente com a Prefeitura e confirme o percurso adequado ao seu grupo.',
    site: 'https://www.mogidascruzes.sp.gov.br/unidade-e-equipamento/agricultura-e-meio-ambiente/parque-natural-municipal-francisco-affonso-de-mello',
    tags: ['natureza', 'mata atlântica', 'educação ambiental'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Parque Natural Municipal Francisco Affonso de Mello', url: 'https://www.mogidascruzes.sp.gov.br/unidade-e-equipamento/agricultura-e-meio-ambiente/parque-natural-municipal-francisco-affonso-de-mello' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Secretaria de Meio Ambiente promove visitas monitoradas ao Parque Municipal', url: 'https://www.mogidascruzes.sp.gov.br/pagina/conselho-da-cidade/noticia/secretaria-de-meio-ambiente-promove-visitas-monitoradas-ao-parque-municipal' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'casarao-do-cha',
    nome: 'Casarão do Chá',
    categoria: 'pontos-turisticos',
    bairro: 'Cocuera',
    resumo: 'Antiga fábrica de chá transformada em centro cultural no bairro Cocuera, em Mogi das Cruzes, com arquitetura ligada à imigração japonesa.',
    texto: [
      'No bairro Cocuera, em Mogi das Cruzes, o Casarão do Chá aproxima o visitante da história da imigração japonesa e da produção agrícola da região. Construído em 1942 pelo arquiteto e carpinteiro Kazuo Hanaoka, o prédio foi usado para processar e embalar folhas de chá até 1968. Hoje, funciona como centro cultural mantido pela Associação Casarão do Chá, com visitação e atividades artísticas.',
      'A própria construção merece atenção durante o passeio. Hanaoka combinou técnicas tradicionais japonesas com materiais disponíveis na região: a estrutura de madeira utiliza encaixes, enquanto as paredes foram feitas com bambu e barro. Para quem gosta de história e arquitetura, observar esses detalhes é uma forma de conhecer a relação entre o trabalho dos imigrantes e o lugar onde se estabeleceram.',
      'A visita também pode interessar às famílias: a associação informa que oferece brinquedos tradicionais, como peteca, piões e dominó, para uso do público. O espaço recebe exposições e mantém uma oficina com cursos periódicos de cerâmica; consulte a programação para saber quais atividades coincidem com sua ida. A visitação pública é gratuita aos domingos, das 9h às 17h. Em outros dias, é preciso agendar, e as visitas monitoradas para grupos turísticos têm cobrança. O acesso passa pela Estrada Fujitaro Nagao e pela Estrada do Chá, que tem trecho de terra.',
    ],
    horario: 'Domingos, das 9h às 17h; outros dias mediante agendamento',
    entrada: 'Gratuita na visitação pública aos domingos; visitas monitoradas para grupos turísticos são cobradas',
    dicaDeVisita: 'Se for de carro por aplicativo, combine antes o horário e o ponto de retorno, pois o site oficial informa ausência de sinal de celular próximo ao Casarão.',
    telefone: '(11) 4792-2164',
    site: 'https://casaraodocha.org.br/wp/?page_id=20',
    tags: ['história', 'arquitetura', 'cultura japonesa', 'família'],
    fontes: [
      { titulo: 'Associação Casarão do Chá - História', url: 'https://casaraodocha.org.br/wp/?page_id=14' },
      { titulo: 'Associação Casarão do Chá - Serviços', url: 'https://casaraodocha.org.br/wp/?page_id=20' },
      { titulo: 'Associação Casarão do Chá - Como chegar', url: 'https://casaraodocha.org.br/wp/?page_id=24' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'parque-leon-feffer',
    nome: 'Parque Leon Feffer',
    categoria: 'parques',
    resumo: 'Parque com lago, trilha de caminhada e espaços esportivos no distrito de Braz Cubas, em Mogi das Cruzes.',
    texto: [
      'No distrito de Braz Cubas, em Mogi das Cruzes, o Parque Leon Feffer reúne natureza e espaços para brincar e praticar esportes. Inaugurado em 2004, ocupa cerca de 26 hectares na Área de Proteção Ambiental da Várzea do Rio Tietê. A recuperação da área incluiu o plantio de seis mil mudas, fazendo da vegetação uma parte importante da história do lugar.',
      'O passeio pode combinar uma caminhada pela trilha com a observação do lago e da mata que acompanha o Tietê. Para as famílias, há playgrounds; quem procura atividade física encontra quadras, campos de futebol e pista de skate. Essa variedade permite escolher entre uma visita voltada ao esporte e um tempo dedicado a observar a paisagem. O parque também tem quiosques.',
      'Ao organizar a visita, leve em conta os dias de abertura: segundo a Prefeitura, o Leon Feffer funciona de terça-feira a domingo, das 8h às 17h. As segundas-feiras são reservadas aos serviços de manutenção e zeladoria, por isso vale programar o passeio para outro dia da semana.',
    ],
    horario: 'De terça a domingo, das 8h às 17h; fechado às segundas-feiras para manutenção',
    dicaDeVisita: 'Programe a visita entre terça e domingo, pois o parque fecha às segundas-feiras para manutenção.',
    tags: ['caminhada', 'lago', 'esporte', 'família'],
    fontes: [
      { titulo: 'Visite Mogi - Parque Leon Feffer', url: 'https://visitemogi.com.br/places/ecologico/parque-leon-feffer/' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Consulta pública e funcionamento dos parques municipais', url: 'https://www.mogidascruzes.sp.gov.br/noticia/consulta-publica-ouvira-frequentadores-sobre-melhorias-para-o-parque-centenario-da-imigracao-japonesa?imprimir=1' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'catedral-de-santana',
    nome: 'Catedral de Sant\'Ana',
    categoria: 'religioso',
    bairro: 'Centro',
    endereco: 'Praça Coronel Benedito de Almeida, s/nº',
    resumo: 'Catedral diocesana na Praça Coronel Benedito de Almeida, no Centro de Mogi das Cruzes, com arquitetura neoclássica e história ligada à formação da cidade.',
    texto: [
      'Na Praça Coronel Benedito de Almeida, no Centro de Mogi das Cruzes, a Catedral de Sant\'Ana reúne a vida religiosa da paróquia e parte da história da cidade. A paróquia foi criada em 1º de setembro de 1611. Já o título de catedral veio em 1962, quando a criação da Diocese de Mogi das Cruzes transformou a antiga igreja matriz em sua sede. É uma parada para quem se interessa pela memória mogiana e pelos espaços de devoção.',
      'O templo atual segue o estilo neoclássico. No interior, a nave e a área onde fica o altar-mor têm formato de abóboda, com referências às basílicas romanas. Observar essas formas é uma maneira de conhecer a arquitetura religiosa presente no Centro. A inauguração da catedral aconteceu em 1968, ainda com obras por terminar, segundo o relato histórico publicado pela Diocese.',
      'A igreja mantém celebrações ao longo da semana, incluindo sábados e domingos. Quem deseja participar de uma missa pode consultar a programação na página da paróquia mantida pela Diocese. Para organizar uma visita voltada à arquitetura, confirme com a secretaria quando é possível conhecer o interior e leve em conta as celebrações ao planejar sua ida.',
    ],
    telefone: '(11) 2312-6007',
    site: 'https://diocesedemogi.org.br/paroquias_pagina.php?id=15',
    tags: ['história', 'arquitetura', 'religião'],
    fontes: [
      { titulo: 'Diocese de Mogi das Cruzes - Paróquia Sant’Ana, Catedral Diocesana', url: 'https://diocesedemogi.org.br/paroquias_pagina.php?id=15' },
      { titulo: 'Diocese de Mogi das Cruzes - A Catedral e a Arquitetura da Cidade', url: 'https://www.diocesedemogi.org.br/palavra_do_bispo_noticia.php?id=38' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'theatro-vasques',
    nome: 'Theatro Vasques',
    categoria: 'cultura',
    bairro: 'Centro',
    endereco: 'Rua Doutor Corrêa, 515',
    resumo: 'Teatro inaugurado em 1902, junto ao Largo do Carmo, no Centro Histórico de Mogi das Cruzes, com programação de música, teatro, dança e cinema.',
    texto: [
      'O Theatro Vasques fica junto ao Largo do Carmo, no Centro Histórico de Mogi das Cruzes. Inaugurado em 1902 para receber operetas e teatro de revista, o edifício aproxima o passeio cultural da história da cidade. O projeto original ficou a cargo do ator Roque de Castillhos, que também cuidou da organização interna dos espaços, incluindo os camarins. É uma opção para quem gosta de conhecer lugares ligados às artes e à memória mogiana.',
      'A trajetória do prédio teve mudanças de uso e de nome. Fechado durante o Estado Novo, na década de 1930, ele reabriu em 1948 para receber a Câmara Municipal. Depois de uma reforma, foi reinaugurado em 1980 como Teatro Municipal Paschoal Carlos Magno. O nome Theatro Vasques voltou em 2002, e uma nova restauração foi concluída em 2009.',
      'Hoje, a programação reúne música, teatro, dança e cinema, conforme informa a Secretaria Municipal de Cultura. Para conhecer o espaço como espectador, a sugestão é escolher uma apresentação e conferir previamente os detalhes de acesso divulgados para ela. Assim, você pode combinar o interesse pelo prédio histórico com uma atividade artística. Consulte a programação da Cultura para planejar sua ida e verificar qual espetáculo combina com o passeio que deseja fazer.',
    ],
    dicaDeVisita: 'Consulte a programação da Secretaria Municipal de Cultura e confirme os detalhes da apresentação escolhida antes de ir.',
    site: 'https://site.mogidascruzes.sp.gov.br/unidade-e-equipamento/cultura-e-turismo/theatro-vasques',
    tags: ['história', 'teatro', 'música', 'cultura'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Theatro Vasques', url: 'https://site.mogidascruzes.sp.gov.br/unidade-e-equipamento/cultura-e-turismo/theatro-vasques' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Ocupação do Theatro Vasques no segundo semestre de 2026', url: 'https://www.mogidascruzes.sp.gov.br/noticia/prefeitura-de-mogi-abre-inscricoes-para-ocupacao-do-theatro-vasques-durante-o-2-semestre-de-2026?imprimir=1' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'mercado-municipal-de-mogi-das-cruzes',
    nome: 'Mercado Municipal de Mogi das Cruzes',
    categoria: 'pontos-turisticos',
    bairro: 'Centro',
    endereco: 'Rua Coronel Souza Franco, 440',
    resumo: 'Mercado tradicional no Centro de Mogi das Cruzes, com alimentos, lojas e opções para uma pausa entre as compras.',
    texto: [
      'O Mercado Municipal de Mogi das Cruzes, conhecido como Mercadão, fica na Rua Coronel Souza Franco, no Centro. Sua história começou em 1858, no Largo da Matriz, antes da mudança para o endereço onde funciona hoje. Para quem gosta de conhecer a cidade pelos seus espaços de comércio e convivência, a visita aproxima a história mogiana das compras do dia a dia.',
      'Nos boxes, é possível encontrar frutas e hortaliças produzidas em Mogi, além de peixes, carnes, doces e castanhas. A variedade também inclui artigos de pesca e produtos para a casa. O passeio pode ser feito percorrendo os corredores, olhando as mercadorias e escolhendo o que levar. Entre uma compra e outra, há espaço para uma pausa para o café ou para comer um pastel, hábitos lembrados pela Prefeitura ao contar a trajetória do mercado.',
      'É uma sugestão de passeio para quem se interessa por alimentos e pelo cotidiano do Centro, seja sozinho ou em companhia da família. As pastelarias, lanchonetes e docerias acrescentam opções à visita pelas lojas. Se a intenção for passar por lá em um feriado, confira antes os comunicados de funcionamento: o Mercado Municipal pode adotar expediente especial nessas datas, como já ocorreu no feriado de Sant’Ana.',
    ],
    dicaDeVisita: 'Antes de visitar em um feriado, confira os comunicados da Prefeitura sobre o funcionamento do Mercado Municipal.',
    tags: ['gastronomia', 'história', 'compras'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - 165 anos de história e tradição do Mercado Municipal', url: 'https://www.mogidascruzes.sp.gov.br/pagina/secretaria-de-assistencia-social/noticia/mercado-municipal-de-mogi-das-cruzes-165-anos-de-historia-e-tradicao?imprimir=1' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Mapa turístico Sinta-se Mogiano', url: 'https://dados.mogidascruzes.sp.gov.br/dataset/06b2bb48-d990-4dbf-9e60-0a68786b7c73/resource/0204029b-6fa7-4489-b3aa-dd9df3340c4d/download/mapa-sinta-se-mogiano.pdf' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Funcionamento do Mercado Municipal no feriado de Sant’Ana', url: 'https://www.mogidascruzes.sp.gov.br/noticia/mercado-municipal-de-mogi-das-cruzes-abrira-ate-as-14horas-neste-sabado-feriado-de-santana?imprimir=1' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'festa-do-divino-espirito-santo',
    nome: 'Festa do Divino Espírito Santo',
    categoria: 'eventos',
    resumo: 'Celebração tradicional de Mogi das Cruzes, com cortejos no Centro, manifestações populares e gastronomia na época de Pentecostes.',
    texto: [
      'A Festa do Divino Espírito Santo reúne devoção católica, cultura popular e trabalho voluntário em Mogi das Cruzes. Realizada na época de Pentecostes, tem uma história que atravessa gerações: segundo a organização, a primeira referência à celebração aparece em uma ata da Câmara Municipal de 1613. Para quem gosta de conhecer os costumes da cidade, acompanhar a festa é uma maneira de se aproximar dessa memória e das pessoas que a mantêm viva.',
      'Entre suas tradições está o Império do Divino, uma estrutura montada diante da Catedral de Sant’Ana e aberta à visitação durante a festa. A Entrada dos Palmitos acontece na véspera de Pentecostes e reúne carros de boi, cavalos e grupos de cultura popular, como congadas, moçambiques e marujadas. Já a Alvorada leva cânticos e orações às ruas centrais. A celebração de Pentecostes inclui uma procissão e a missa que integra o encerramento dos festejos.',
      'A quermesse acrescenta ao passeio comidas tradicionais e apresentações musicais, com vendas realizadas por entidades beneficiadas pela festa. Tortinho, afogado e doce de abóbora estão entre os sabores apresentados pela organização. É uma sugestão para quem se interessa por religiosidade, manifestações populares ou culinária mogiana, inclusive em um passeio em família. Antes de escolher o dia da visita, consulte a programação da edição desejada no site oficial e confira o local e o horário de cada atividade.',
    ],
    dicaDeVisita: 'Consulte a programação da edição desejada no site oficial para conferir o local e o horário de cada atividade.',
    site: 'https://festadodivino.org.br/a-festa/',
    tags: ['tradição', 'religiosidade', 'gastronomia', 'cultura popular'],
    fontes: [
      { titulo: 'Festa do Divino de Mogi das Cruzes - A Festa', url: 'https://festadodivino.org.br/a-festa/' },
      { titulo: 'Festa do Divino de Mogi das Cruzes - Destaques', url: 'https://festadodivino.org.br/destaques/' },
      { titulo: 'Festa do Divino de Mogi das Cruzes - Programação', url: 'https://festadodivino.org.br/programacao/' },
      { titulo: 'Mogi Turismo - Festa do Divino Espírito Santo', url: 'https://turismo.mogidascruzes.sp.gov.br/destination-listing/festa-do-divino-espirito-santo/' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'akimatsuri-festival-de-outono',
    nome: 'Akimatsuri — Festival de Outono',
    categoria: 'eventos',
    endereco: 'Avenida Japão, 5919',
    resumo: 'Festival de cultura japonesa realizado tradicionalmente em abril no Centro Esportivo do Bunkyo, em Mogi das Cruzes.',
    texto: [
      'O Akimatsuri é o Festival de Outono de Mogi das Cruzes, realizado pelo Bunkyo desde 1986 e tradicionalmente celebrado em abril. O encontro acontece no Centro Esportivo da associação, na Avenida Japão, e reúne manifestações culturais, gastronomia e produção agrícola da região. Mantido com a participação de voluntários, é uma sugestão de passeio para famílias e para quem quer conhecer costumes ligados à comunidade japonesa da cidade.',
      'A visita combina diferentes interesses. A programação cultural inclui música, dança e apresentações de taikô, os tambores japoneses, enquanto a praça de alimentação oferece pratos como yakisoba e tempurá. No Pavilhão Agrícola, a produção rural ganha espaço em exposições de flores e alimentos. Na edição de 2026, a Vila Cultural também recebeu atividades de origami, cerimônia do chá, mangá e aquarela, aproximando o público de diferentes formas de expressão japonesa.',
      'Entre as tradições está o Tooro Nagashi, uma homenagem aos antepassados feita com barquinhos iluminados no lago. Para organizar o passeio, consulte a programação da edição desejada e escolha as atividades que mais combinam com você. A edição de 2026 já foi encerrada; suas datas e condições de acesso não devem ser usadas para planejar a próxima visita. Confira no site oficial o novo calendário, os ingressos e os horários antes de sair de casa.',
    ],
    dicaDeVisita: 'Confira no site oficial a programação e as condições de acesso da edição desejada antes de planejar a visita.',
    site: 'https://akimatsuri.com.br/o-akimatsuri/',
    tags: ['cultura japonesa', 'gastronomia', 'tradição', 'família'],
    fontes: [
      { titulo: 'Akimatsuri - O Festival de Outono', url: 'https://akimatsuri.com.br/o-akimatsuri/' },
      { titulo: 'Akimatsuri - Cultura japonesa em dois fins de semana em 2026', url: 'https://akimatsuri.com.br/akimatsuri-2026-celebra-cultura-japonesa-em-dois-fins-de-semana-em-mogi-das-cruzes/' },
      { titulo: 'Akimatsuri - Balanço da edição de 2026', url: 'https://akimatsuri.com.br/akimatsuri-bate-recorde-e-reune-161-mil-pessoas-em-mogi-das-cruzes/' },
      { titulo: 'Akimatsuri - Como chegar', url: 'https://akimatsuri.com.br/como-chegar/' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'parque-da-cidade',
    nome: 'Parque da Cidade',
    categoria: 'parques',
    bairro: 'Parque Santana',
    endereco: 'Rua Jardelina de Almeida Lopes, 451',
    resumo: 'Parque no Parque Santana, em Mogi das Cruzes, com espaços para caminhada, brincadeiras e convivência entre diferentes gerações.',
    texto: [
      'O Parque da Cidade fica no Parque Santana, em Mogi das Cruzes, e reúne espaços de lazer e atividade física em uma área de 85 mil metros quadrados. O projeto é do arquiteto Ruy Ohtake e inclui um espelho de água cercado por palmeiras. É uma sugestão para quem quer passear em família e conhecer um espaço urbano pensado para aproximar pessoas de diferentes idades.',
      'A praça de integração reúne playground e Academia da Terceira Idade, combinando brincadeiras e exercícios no mesmo conjunto. O parque também conta com pista de caminhada e teatro de arena. Assim, a visita pode ter o ritmo de uma caminhada ou de um passeio com as crianças, aproveitando os espaços de convivência conforme o interesse de cada pessoa.',
      'Para quem procura exercícios de musculação, há a Academia do Jovem. Segundo a Prefeitura, seus equipamentos podem ser utilizados gratuitamente mediante cadastramento ou em aulas. Essa condição merece atenção ao planejar uma visita com esse objetivo: o uso da academia tem uma orientação específica, além do passeio pelos demais espaços do parque.',
    ],
    dicaDeVisita: 'Para utilizar a Academia do Jovem, observe a exigência de cadastramento ou participação em aulas informada pela Prefeitura.',
    tags: ['família', 'caminhada', 'lazer'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Parque da Cidade e atividades para idosos', url: 'https://www.mogidascruzes.sp.gov.br/noticia/parque-da-cidade-reune-diversas-atividades-gratuitas-voltadas-aos-idosos' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Ampliação do funcionamento e melhorias no Parque da Cidade', url: 'https://www.mogidascruzes.sp.gov.br/pagina/secretaria-de-assistencia-social/noticia/parque-da-cidade-tera-horario-de-funcionamento-ampliado-a-partir-desta-segunda-feira-1201' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'parque-das-neblinas',
    nome: 'Parque das Neblinas',
    categoria: 'natureza',
    endereco: 'Rodovia Prefeito Francisco Ribeiro Nogueira, km 85, s/nº',
    resumo: 'Reserva de Mata Atlântica entre Mogi das Cruzes e Bertioga, com acesso por Taiaçupeba e atividades de contato com a natureza.',
    texto: [
      'O Parque das Neblinas é uma reserva ambiental de Mata Atlântica localizada entre Mogi das Cruzes e Bertioga, no alto da Serra do Mar. Gerido pelo Instituto Ecofuturo e mantido pela Suzano, tem a conservação da biodiversidade como parte central de sua proposta. O acesso acontece pelo distrito de Taiaçupeba, em Mogi, e o passeio é uma sugestão para quem gosta de caminhar na floresta e conhecer ambientes naturais da região.',
      'As trilhas estão entre as possibilidades de visita, com opções autoguiadas e acompanhadas por monitores. O rio Itatinga atravessa a reserva e integra a paisagem do passeio. Para famílias e pessoas interessadas em natureza, a escolha do percurso pode partir do tempo disponível e do tipo de experiência desejada. Quem prefere caminhar com acompanhamento pode consultar as opções de trilhas monitoradas antes de organizar a saída.',
      'O site oficial também apresenta atividades de cicloturismo e camping, ampliando as possibilidades para quem quer pedalar ou passar a noite na reserva. Planeje a visita com antecedência e consulte a disponibilidade da atividade escolhida na página de ingressos. Assim, você consegue organizar o passeio conforme seu interesse, seja uma caminhada, uma experiência de bicicleta ou uma estadia no camping.',
    ],
    horario: 'Terça a domingo, das 8h30 às 17h',
    dicaDeVisita: 'Consulte antecipadamente a disponibilidade da atividade desejada na página oficial de ingressos.',
    site: 'https://www.parquedasneblinas.org.br/',
    tags: ['mata atlântica', 'trilhas', 'cicloturismo', 'camping'],
    fontes: [
      { titulo: 'Parque das Neblinas - Site oficial', url: 'https://www.parquedasneblinas.org.br/' },
      { titulo: 'Parque das Neblinas - Ingressos e atividades', url: 'https://www.parquedasneblinas.org.br/ingressos' },
      { titulo: 'Guarulhos Hoje - Parque das Neblinas é opção para se conectar a natureza', url: 'https://www.guarulhoshoje.com.br/2023/07/04/parque-das-neblinas-e-opcao-para-se-conectar-a-natureza/' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'distrito-de-taiacupeba',
    nome: 'Distrito de Taiaçupeba',
    categoria: 'rural',
    resumo: 'Distrito de Mogi das Cruzes que reúne áreas de preservação ambiental, igrejas históricas e o ponto de partida do Caminho do Sal.',
    texto: [
      'Taiaçupeba é um distrito de Mogi das Cruzes conhecido como Distrito Natureza: grande parte de seu território está em área de preservação ambiental. Para quem quer conhecer esse lado do município, o interesse do passeio está na combinação entre paisagens naturais e patrimônio cultural. O guia Visite Mogi relaciona entre seus atrativos o Parque das Neblinas, a Capela de São Sebastião e a represa do Rio Jundiaí, mostrando diferentes possibilidades para planejar uma visita à região.',
      'Quem gosta de história também encontra motivos para conhecer Taiaçupeba. Segundo a Prefeitura, o distrito conserva construções que remontam ao século XIX. As igrejas de Santa Cruz e de São Sebastião receberam pinturas e trabalhos em madeira de José Benedito da Cruz, conhecido como JBC. Artista autodidata ligado à arte sacra popular, ele deixou obras em capelas rurais da região e do Vale do Paraíba. Esse patrimônio já foi tema de visitas guiadas do programa municipal Roteiro do Patrimônio.',
      'O distrito também é ponto de partida do Caminho do Sal, rota de cicloturismo que o liga a Paranapiacaba. Assim, Taiaçupeba pode interessar tanto a quem aprecia patrimônio religioso quanto a quem procura referências para passeios de bicicleta e contato com a natureza. Para chegar à região, o Visite Mogi indica as rodovias Mogi-Bertioga e Mogi-Taiaçupeba como vias de acesso.',
    ],
    tags: ['natureza', 'história', 'cicloturismo'],
    fontes: [
      { titulo: 'Visite Mogi - Distrito de Taiaçupeba', url: 'https://visitemogi.com.br/places/pontos_de_interesse/taiacupeba/' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Visita histórica pelas igrejas de Taiaçupeba', url: 'https://www.mogidascruzes.sp.gov.br/noticia/roteiro-do-patrimonio-oferece-visita-historica-pelas-igrejas-de-taiacupeba-neste-fim-de-semana' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'distrito-de-sabauna',
    nome: 'Distrito de Sabaúna',
    categoria: 'rural',
    resumo: 'Distrito de Mogi das Cruzes, a cerca de 15 km do Centro, que reúne memória ferroviária, turismo rural e uma vila gastronômica.',
    texto: [
      'Sabaúna fica a cerca de 15 quilômetros do Centro de Mogi das Cruzes e reúne referências de turismo rural e patrimônio histórico. O guia Visite Mogi destaca as fazendas entre os atrativos da região. Para quem gosta de conhecer a cidade por suas antigas construções e histórias, o distrito também oferece um encontro com a memória da ferrovia e com a formação das comunidades que cresceram ao seu redor.',
      'A estação é uma das referências desse passado. Seu primeiro prédio foi inaugurado em 1º de janeiro de 1893, e o conjunto preserva moradias ligadas aos antigos trabalhadores ferroviários, incluindo a residência do chefe da estação. O Museu Ferroviário, inaugurado em 2014, reúne bandeiras, placas e objetos utilizados nas locomotivas. É uma sugestão de visita para quem tem curiosidade sobre os trens e quer entender melhor a presença da Estrada de Ferro Central do Brasil na região.',
      'Na região central do distrito, a Vila Gastronômica fica próxima à estação e à Paróquia Nossa Senhora do Carmo. Segundo a Prefeitura, o espaço reúne opções como pratos brasileiros, pizzas e pastéis. Essa proximidade permite pensar em um passeio que combine interesse pela história local e uma pausa para comer. A paróquia também integra o patrimônio de Sabaúna e tem sua trajetória ligada à presença dos Carmelitas na formação da localidade.',
    ],
    tags: ['história', 'ferrovia', 'gastronomia', 'turismo rural'],
    fontes: [
      { titulo: 'Visite Mogi - Distrito de Sabaúna', url: 'https://visitemogi.com.br/places/bairros_e_distritos/sabauna/' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Passeio em Sabaúna pelo programa Roteiros do Patrimônio', url: 'https://www.mogidascruzes.sp.gov.br/pagina/secretaria-de-habitacao-social-e-regularizacao-fundiaria/noticia/prefeitura-de-mogi-promove-passeio-guiado-em-sabauna-pelo-programa-roteiros-do-patrimonio?imprimir=1' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'distrito-de-biritiba-ussu',
    nome: 'Distrito de Biritiba Ussu',
    categoria: 'rural',
    resumo: 'Distrito de Mogi das Cruzes na divisa com Bertioga, com paisagem rural e tradições religiosas ao longo da Mogi-Bertioga.',
    texto: [
      'Biritiba Ussu é um distrito de Mogi das Cruzes criado em 1981, na divisa com Bertioga. A Rodovia Mogi-Bertioga atravessa a região e é a via de acesso indicada pelo guia Visite Mogi. Com uma extensa área rural e parte da Serra do Mar em seu extremo sul, o distrito é uma sugestão para quem quer conhecer a paisagem e as tradições das comunidades fora do Centro mogiano.',
      'As igrejas fazem parte dessa identidade. Segundo o Visite Mogi, muitas foram erguidas em agradecimento por graças recebidas e tiveram sua conservação transmitida entre gerações das famílias. Uma referência religiosa para conhecer é a Paróquia Santa Cruz, instalada em setembro de 2015. A Diocese informa que sua matriz fica na Rua Maestro João Manoel do Nascimento, sem número, em Biritiba Ussu. Para quem se interessa pela religiosidade local, ela pode ser um ponto de partida para a visita.',
      'Também é possível organizar a chegada de transporte coletivo: a linha municipal E393 liga o Terminal Estudantes a Biritiba Ussu, via Boa Vista, com atendimento em dias úteis, sábados, domingos e feriados. Consulte a tabela oficial ao planejar a ida e a volta, observando as diferentes indicações de atendimento. Assim, o passeio pode começar pela região atendida pelo ônibus e pela referência da matriz, conforme seu interesse pela vida e pela história do distrito.',
    ],
    dicaDeVisita: 'Para ir de ônibus, consulte os horários e as indicações de atendimento da linha E393 no portal municipal de Mobilidade Urbana.',
    tags: ['turismo rural', 'história', 'igrejas'],
    fontes: [
      { titulo: 'Visite Mogi - Distrito de Biritiba Ussu', url: 'https://visitemogi.com.br/places/pontos_de_interesse/13381/' },
      { titulo: 'Diocese de Mogi das Cruzes - Paróquia Santa Cruz de Biritiba Ussu', url: 'https://www.diocesedemogi.org.br/paroquias_pagina.php?id=76' },
      { titulo: 'Mobilidade Urbana de Mogi das Cruzes - Linha E393', url: 'https://mobilidadeservicos.mogidascruzes.sp.gov.br/site/transportes/linha_detalhada/E393' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'museu-mogiano',
    nome: 'Museu Mogiano — Casarão do Carmo',
    categoria: 'cultura',
    bairro: 'Centro',
    endereco: 'Rua José Bonifácio, 516',
    resumo: 'Museu no Casarão do Carmo, no Centro de Mogi das Cruzes, com objetos, mobiliário e registros da história local.',
    texto: [
      'O Museu Mogiano funciona no Casarão do Carmo, no Centro Histórico de Mogi das Cruzes, junto ao Largo do Carmo. Seu acervo reúne peças ligadas à população da cidade e da região, oferecendo uma maneira de conhecer o passado por meio dos objetos. É uma sugestão para quem gosta de história e quer observar como utensílios, móveis e outros registros ajudam a contar a vida de uma comunidade.',
      'Criada em 1948 pela Lei Municipal nº 30, a instituição passou por diferentes endereços antes de chegar à sede atual. O acervo inclui utensílios domésticos e mobiliário dos séculos XVIII e XIX, relacionados aos costumes e modos de vida de outros tempos. O espaço também abriga a Bandeira da Câmara Municipal do século XVIII, a Bandeira Imperial, uma mostra de peças arqueológicas do município e a Sala Historiador Isaac Grinberg.',
      'Além das coleções históricas, o museu recebe exposições itinerantes. A visita pode interessar tanto a moradores curiosos sobre a memória mogiana quanto a estudantes que estejam conhecendo a história local. A entrada é gratuita, e a Prefeitura orienta que visitas de grupos e turmas escolares sejam agendadas por e-mail. O Theatro Vasques fica próximo ao museu, outra referência cultural dessa parte do Centro.',
    ],
    entrada: 'Gratuita',
    dicaDeVisita: 'Para visitas de grupos ou turmas escolares, agende pelo e-mail educativo.museus@mogidascruzes.sp.gov.br.',
    telefone: '(11) 4725-3448',
    site: 'https://www.mogidascruzes.sp.gov.br/unidade-e-equipamento/cultura-e-turismo/museu-mogiano',
    tags: ['história', 'museu', 'patrimônio'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Museu Mogiano', url: 'https://www.mogidascruzes.sp.gov.br/unidade-e-equipamento/cultura-e-turismo/museu-mogiano' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Roteiros do Patrimônio, edição Museus', url: 'https://www.mogidascruzes.sp.gov.br/noticia/mogi-abre-inscricoes-para-passeio-noturno-guiado-pelo-roteiros-do-patrimonio-edicao-museus' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'centro-historico-de-mogi',
    nome: 'Centro Histórico e casarões tombados',
    categoria: 'pontos-turisticos',
    bairro: 'Centro',
    resumo: 'Área central de Mogi das Cruzes com praças, edifícios históricos e o Casarão do Carmo, patrimônio tombado que abriga o Museu Mogiano.',
    texto: [
      'O Centro Histórico de Mogi das Cruzes reúne referências da formação da cidade que podem ser conhecidas em uma caminhada pelas ruas e praças. A Praça Coronel Benedito de Almeida, em frente à Catedral de Santana, abriga o marco zero e já foi escolhida pela Prefeitura como ponto de partida de passeios culturais. É uma sugestão para quem gosta de história e quer prestar atenção aos edifícios que fazem parte da paisagem cotidiana do Centro.',
      'Entre os imóveis preservados está o Casarão do Carmo, construído no século XIX como residência da família Bourroul. A edificação de estilo colonial utiliza taipa de mão e taipa de pilão e é tombada pelo conselho municipal de patrimônio desde 2012. Sua conservação incluiu trabalhos para recuperar características do piso e das paredes, respeitando as técnicas e os materiais originais. Esses detalhes ajudam a olhar o casarão também como um registro das formas de construir de outros tempos.',
      'O casarão abriga o Museu Mogiano, na Rua José Bonifácio, 516, junto ao Largo do Carmo e próximo ao Theatro Vasques. O museu reúne objetos relacionados à história da população local e da região. Para famílias e estudantes, a combinação entre observar os edifícios e conhecer um acervo pode render conversas sobre a memória da cidade. A Prefeitura também já realizou caminhadas guiadas pelo Centro Histórico; consulte novos anúncios se quiser acompanhar uma atividade com explicações sobre o patrimônio.',
    ],
    tags: ['história', 'arquitetura', 'patrimônio'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Roteiros do Patrimônio, edição Centro Histórico', url: 'https://www.mogidascruzes.sp.gov.br/noticia/roteiros-do-patrimonio-edicao-centro-historico-abre-inscricoes-para-passeio-noturno-na-segunda-16' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Reforma e conservação do Casarão do Carmo', url: 'https://www.mogidascruzes.sp.gov.br/noticia/casarao-do-carmo-e-reinaugurado-apos-obras-de-reforma-e-conservacao?imprimir=1' },
      { titulo: 'Secretaria de Turismo e Viagens de São Paulo - Atrativos de Mogi das Cruzes', url: 'https://plataforma.turismo.sp.gov.br/publico/noticia.php?codigo=5143' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'estacao-ferroviaria-de-mogi-das-cruzes',
    nome: 'Estação ferroviária de Mogi das Cruzes',
    categoria: 'pontos-turisticos',
    bairro: 'Centro',
    resumo: 'Estação da Linha 11-Coral na Praça Sacadura Cabral, no Centro de Mogi das Cruzes, com história iniciada em 1875.',
    texto: [
      'A Estação de Mogi das Cruzes fica na Praça Sacadura Cabral, no Centro, e integra a Linha 11-Coral. Além de servir aos deslocamentos pela cidade e pela região, ela pode ser um ponto de partida para quem chega de trem para conhecer Mogi. A Prefeitura destaca o acesso ao Terminal Central, uma referência útil para organizar a continuação do passeio de transporte público.',
      'Sua história começou em 6 de novembro de 1875, com a inauguração pela Estrada de Ferro do Norte. O crescimento da cidade levou à construção de outro prédio, aberto em setembro de 1929 pela Estrada de Ferro Central do Brasil. A estação passou por nova ampliação na década de 1950, com reinauguração em março de 1958. Já a construção atual é de agosto de 1984, realizada pela Rede Ferroviária Federal.',
      'Para quem gosta de trens e história urbana, a sugestão é observar a estação tendo em mente essas diferentes etapas. A data de origem da ferrovia e a idade do edifício que se vê hoje pertencem a momentos distintos. Conhecer essa sequência ajuda a perceber como o transporte acompanhou as mudanças de Mogi, acrescentando contexto a uma chegada ou partida pelo Centro.',
    ],
    tags: ['história', 'ferrovia'],
    fontes: [
      { titulo: 'Visite Mogi - Estação Mogi das Cruzes CPTM', url: 'https://visitemogi.com.br/places/ferroviario/estacao-mogi-das-cruzes-cptm/' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Como chegar', url: 'https://www.mogidascruzes.sp.gov.br/mogi-das-cruzes/como-chegar' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'sitio-nakahara',
    nome: 'Sítio Nakahara',
    categoria: 'rural',
    resumo: 'Propriedade rural na Estrada Fujitaro Nagao, em Mogi das Cruzes, com pomar, estufas de orquídeas e visitação agendada.',
    texto: [
      'O Sítio Nakahara, na Estrada Fujitaro Nagao, em Mogi das Cruzes, recebe visitantes interessados em conhecer a produção rural. O passeio permite observar estufas de orquídeas, as etapas do cultivo de tomates e as frutas do pomar. É uma sugestão para quem tem curiosidade sobre o caminho dos alimentos antes de chegarem à mesa e para famílias que querem incluir esse contato com o campo em um passeio pela cidade.',
      'Entre as frutas cultivadas estão caquis, lichias, ameixas, atemoias e mexericas. As orquídeas acrescentam outro assunto à visita: além da fruticultura, o sítio permite conhecer o cultivo de flores. O guia Visite Mogi também relaciona tanques de criação de carpas, pesca esportiva, passeio de carreta pelo pomar e venda de produtos entre os atrativos da propriedade.',
      'A visita precisa ser agendada, conforme informa o Sindicato Rural de Mogi das Cruzes. Ao organizar o passeio, vale perguntar quais atividades estarão disponíveis e quais frutas poderão ser encontradas na data escolhida. Assim, quem vai pela primeira vez pode planejar a experiência de acordo com seu interesse, seja observar as plantações, conhecer as orquídeas ou passear pelo pomar.',
    ],
    dicaDeVisita: 'Agende a visita previamente e confirme as atividades disponíveis para a data escolhida.',
    telefone: '(11) 99476-3307',
    tags: ['pomar', 'orquídeas', 'turismo rural'],
    fontes: [
      { titulo: 'Visite Mogi - Sítio Nakahara', url: 'https://visitemogi.com.br/places/rural/sitio-nakahara/' },
      { titulo: 'Sindicato Rural de Mogi das Cruzes - Turismo Rural', url: 'https://sindicatoruralmc.com.br/turismo-rural' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'tanabata-matsuri',
    nome: 'Tanabata Matsuri — Festival das Estrelas',
    categoria: 'eventos',
    bairro: 'Porteira Preta',
    endereco: 'Avenida Japão, 5919',
    resumo: 'Festival de cultura japonesa no Centro Esportivo Bunkyo, em Porteira Preta, com tanzakus, apresentações e comidas típicas.',
    texto: [
      'O Tanabata Matsuri, conhecido como Festival das Estrelas, reúne tradições japonesas no Centro Esportivo Bunkyo, em Porteira Preta, Mogi das Cruzes. Nas edições de 2025 e 2026, a festa foi anunciada para o inverno, entre julho e agosto. É uma sugestão de passeio para famílias e amigos que gostam de apresentações culturais e querem conhecer costumes japoneses em um evento aberto à visitação.',
      'Uma das práticas da festa é escrever desejos nos tanzakus, pequenas tiras de papel colorido penduradas em bambus. O costume está ligado à lenda de Orihime e Hikoboshi, representados pelas estrelas Vega e Altair: na narrativa japonesa, o casal separado pode se reencontrar uma vez por ano. Conhecer essa história ajuda a entender o significado dos papéis que fazem parte da celebração.',
      'As programações divulgadas incluem taikô, os tambores japoneses, comidas típicas, bazaristas e atividades culturais. A edição de 2026 também anunciou origami, cerimônia do chá e Tooro Nagashi, com barquinhos iluminados no lago. Como as atrações e datas pertencem a cada edição, consulte o anúncio do Bunkyo antes de organizar o passeio e confira a programação que deseja acompanhar.',
    ],
    site: 'https://bunkyo.com.br/tanabata/',
    tags: ['cultura japonesa', 'família', 'festival'],
    fontes: [
      { titulo: 'Bunkyo de Mogi das Cruzes - Tanabata Matsuri', url: 'https://bunkyo.com.br/tanabata/' },
      { titulo: 'Bunkyo na Sympla - Tanabata Matsuri 2025', url: 'https://www.sympla.com.br/evento/tanabata-matsuri-2025/3017425' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'roteiro-um-dia-no-centro-historico',
    nome: 'Roteiro: um dia no Centro Histórico',
    categoria: 'roteiros',
    bairro: 'Centro',
    resumo: 'Sugestão de passeio pelo Centro de Mogi das Cruzes, reunindo Museu Mogiano, Mercado Municipal e Catedral de Sant\'Ana.',
    texto: [
      'Para dedicar um dia à história e ao cotidiano do Centro de Mogi das Cruzes, a sugestão é combinar três lugares que já têm dica no guia: Museu Mogiano, Mercado Municipal e Catedral de Sant\'Ana. A sequência abaixo é uma proposta de passeio por conta própria, que você pode adaptar conforme seu interesse por memória, gastronomia ou espaços religiosos.',
      'Comece pelo Museu Mogiano, na Rua José Bonifácio, 516, junto ao Largo do Carmo. O acervo reúne peças relacionadas à história da população de Mogi e da região, oferecendo um ponto de partida para conhecer a cidade. A Prefeitura informa atendimento de terça a sexta-feira, das 9h às 17h, e aos sábados, das 9h às 13h. Por isso, reservar a manhã para essa etapa ajuda especialmente quem escolhe o sábado. Grupos devem agendar a visita.',
      'Depois, inclua uma parada no Mercado Municipal, na Rua Coronel Souza Franco, 440. Fundado em 1858, o Mercadão combina comércio e convivência: há frutas e hortaliças produzidas na cidade, doces, castanhas e outros alimentos. A sugestão é percorrer os corredores e fazer uma pausa para um café ou pastel, aproveitando essa parte do passeio para observar o movimento e escolher produtos que despertem sua curiosidade.',
      'Para completar o roteiro, passe pela Catedral de Sant\'Ana, na Praça Coronel Benedito de Almeida. A paróquia foi criada em 1611 e mantém missas durante a semana e aos fins de semana. Consulte a programação da Diocese e confirme com a secretaria a possibilidade de conhecer o interior no período escolhido. Ajustar essa última parada às celebrações permite organizar o passeio respeitando o uso religioso do espaço.',
    ],
    dicaDeVisita: 'Se escolher o sábado, visite o Museu Mogiano pela manhã: o atendimento informado pela Prefeitura termina às 13h.',
    tags: ['história', 'gastronomia', 'cultura'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Museu Mogiano', url: 'https://www.mogidascruzes.sp.gov.br/ponto-turistico/cultural/museu-mogiano' },
      { titulo: 'Prefeitura de Mogi das Cruzes - 165 anos de história e tradição do Mercado Municipal', url: 'https://www.mogidascruzes.sp.gov.br/pagina/secretaria-de-assistencia-social/noticia/mercado-municipal-de-mogi-das-cruzes-165-anos-de-historia-e-tradicao?imprimir=1' },
      { titulo: 'Diocese de Mogi das Cruzes - Paróquia Sant’Ana, Catedral Diocesana', url: 'https://diocesedemogi.org.br/paroquias_pagina.php?id=15' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'roteiro-mogi-com-criancas',
    nome: 'Roteiro: Mogi com crianças',
    categoria: 'roteiros',
    resumo: 'Sugestão de passeio em família pelo Parque da Cidade e pelo Parque Leon Feffer, em Mogi das Cruzes, com brincadeiras e contato com a natureza.',
    texto: [
      'Para passear com crianças em Mogi das Cruzes, a sugestão é combinar o Parque da Cidade e o Parque Leon Feffer, dois lugares que já têm dicas no guia. O roteiro reúne espaços para brincar, caminhar e observar a paisagem. A ordem proposta pode ser adaptada ao ritmo da família: reserve tempo para cada parada e, se preferir, distribua as visitas por dois dias.',
      'Comece pelo Parque da Cidade, no Parque Santana. A praça de integração reúne playground e Academia da Terceira Idade, aproximando os espaços de lazer de crianças e adultos. O parque também tem pista de caminhada e um espelho de água cercado por palmeiras. A ideia é alternar as brincadeiras com uma volta pelo espaço, deixando que a curiosidade dos pequenos ajude a definir o ritmo do passeio.',
      'Na segunda etapa, siga para o Parque Leon Feffer, no distrito de Braz Cubas. Há playgrounds, lago, trilha para caminhada e quadras esportivas. Inaugurado em 2004, o parque fica na Área de Proteção Ambiental da Várzea do Rio Tietê e reúne vegetação junto ao rio. É uma oportunidade para combinar as brincadeiras com a observação das árvores e conversar com as crianças sobre a paisagem que acompanha o Tietê.',
      'Ao escolher o dia, considere o funcionamento do Leon Feffer: a Prefeitura informa abertura de terça-feira a domingo, das 8h às 17h, com fechamento às segundas para manutenção e zeladoria. Se fizer as duas etapas no mesmo dia, organize a primeira visita e o deslocamento para chegar ao segundo parque antes do encerramento. A proposta é aproveitar os dois lugares sem transformar o passeio em uma corrida entre atrações.',
    ],
    dicaDeVisita: 'Escolha um dia entre terça e domingo para incluir o Leon Feffer, que fecha às segundas-feiras para manutenção.',
    tags: ['família', 'crianças', 'parques', 'natureza'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Parque da Cidade e convivência entre gerações', url: 'https://www.mogidascruzes.sp.gov.br/noticia/parque-da-cidade-reune-diversas-atividades-gratuitas-voltadas-aos-idosos' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Melhorias e funcionamento do Parque da Cidade', url: 'https://www.mogidascruzes.sp.gov.br/pagina/secretaria-de-assistencia-social/noticia/parque-da-cidade-tera-horario-de-funcionamento-ampliado-a-partir-desta-segunda-feira-1201' },
      { titulo: 'Visite Mogi - Parque Leon Feffer', url: 'https://visitemogi.com.br/places/ecologico/parque-leon-feffer/' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Funcionamento dos parques municipais', url: 'https://www.mogidascruzes.sp.gov.br/noticia/consulta-publica-ouvira-frequentadores-sobre-melhorias-para-o-parque-centenario-da-imigracao-japonesa?imprimir=1' },
    ],
    atualizado: '2026-12-20',
  },
  {
    slug: 'roteiro-natureza-na-serra-do-itapety',
    nome: 'Roteiro: natureza na Serra do Itapety',
    categoria: 'roteiros',
    resumo: 'Sugestão de passeio pela Serra do Itapety, em Mogi das Cruzes, combinando visita monitorada ao Chiquinho Veríssimo e paisagens do Pico do Urubu.',
    texto: [
      'Para conhecer a natureza da Serra do Itapety, em Mogi das Cruzes, a sugestão é combinar dois lugares que já têm dica no guia: o Parque Natural Municipal Francisco Affonso de Mello, conhecido como Chiquinho Veríssimo, e o Pico do Urubu. A proposta reúne uma visita voltada ao conhecimento da Mata Atlântica e uma parada para observar a cidade do alto. Organize a sequência a partir do agendamento do parque e, se preferir, distribua as etapas por dias diferentes.',
      'Comece o planejamento pelo Chiquinho Veríssimo. A Prefeitura informa que a visitação depende de agendamento por e-mail e que o parque recebe visitas monitoradas. Com Centro de Visitantes e trilhas interpretativas, o espaço permite conhecer uma área de vegetação e fauna nativas da Mata Atlântica. É uma sugestão para quem gosta de aprender sobre a natureza com acompanhamento. O acesso indicado pelo município é pela Via Benedito Ferreira Lopes, na Ponte Grande.',
      'Para a outra etapa, inclua o Pico do Urubu, na Estrada da Cruz do Século. A cerca de 1.160 metros de altitude, o mirante oferece uma visão ampla de Mogi das Cruzes e também é frequentado por praticantes de parapente e asa-delta. Neste roteiro, a sugestão é reservar essa parada para contemplar a paisagem, completando a experiência de observar a mata com uma vista da cidade e das colinas da serra.',
      'Ao organizar a ida ao pico, considere a restrição registrada pelo Hoje Diário em março de 2026: o deck estava isolado por tapumes para obras, enquanto o restante do local continuava recebendo público. Confirme as condições de acesso antes do passeio e respeite os isolamentos encontrados. Para o parque, tenha o agendamento confirmado antes de sair; essa etapa é o ponto de partida para definir a ordem e o ritmo das duas visitas.',
    ],
    dicaDeVisita: 'Agende primeiro a visita monitorada ao Chiquinho Veríssimo e organize a outra etapa a partir dessa confirmação.',
    tags: ['natureza', 'mata atlântica', 'mirante'],
    fontes: [
      { titulo: 'Prefeitura de Mogi das Cruzes - Parque Natural Municipal Francisco Affonso de Mello', url: 'https://www.mogidascruzes.sp.gov.br/unidade-e-equipamento/agricultura-e-meio-ambiente/parque-natural-municipal-francisco-affonso-de-mello' },
      { titulo: 'Prefeitura de Mogi das Cruzes - Mirante Pico do Urubu', url: 'https://www.mogidascruzes.sp.gov.br/unidade-e-equipamento/cultura-e-turismo/mirante-pico-do-urubu' },
      { titulo: 'Hoje Diário - Bora Ali: conheça o Pico do Urubu', url: 'https://hojediario.com/2026/03/13/bora-ali-conheca-o-pico-do-urubu-que-se-destaca-como-destino-de-natureza-e-esporte-na-serra-do-itapety-em-mogi-das-cruzes-assista/' },
    ],
    atualizado: '2026-12-20',
  },
];

export const categoriaDicaPorSlug = (slug: string) => categoriasDicas.find((c) => c.slug === slug);
export const ordenarDicas = (lista: Dica[]) => [...lista].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
