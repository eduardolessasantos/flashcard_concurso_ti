import imgHashArvore from '../assets/images/blog_hash_arvore_1796239526552.jpg';
import imgLgpdPrincipios from '../assets/images/blog_lgpd_principios_1796239525760.jpg';
import imgGofPadroes from '../assets/images/blog_gof_padroes_1796239527972.jpg';
import imgJavaCollections from '../assets/images/blog_java_collections_1796239531688.jpg';
import imgItil4Valor from '../assets/images/blog_itil4_valor_1796239532501.jpg';
import imgPythonExcecoes from '../assets/images/blog_python_excecoes_1796239530422.jpg';

export type BlogCategoryId = 'lgpd' | 'bd' | 'code' | 'itil';

export interface BlogCategoryMeta {
  id: BlogCategoryId;
  label: string;
  color: string;
  softBg: string;
  softBorder: string;
  darkText: string;
}

export const BLOG_CATEGORIES: Record<BlogCategoryId, BlogCategoryMeta> = {
  lgpd: {
    id: 'lgpd',
    label: 'LGPD & Segurança',
    color: '#2563EB',
    softBg: '#EFF6FF',
    softBorder: '#BFDBFE',
    darkText: '#1D4ED8',
  },
  bd: {
    id: 'bd',
    label: 'Banco de Dados & Redes',
    color: '#16A34A',
    softBg: '#F0FDF4',
    softBorder: '#BBF7D0',
    darkText: '#15803D',
  },
  code: {
    id: 'code',
    label: 'Java / Python / Lógica',
    color: '#EA580C',
    softBg: '#FFF7ED',
    softBorder: '#FED7AA',
    darkText: '#C2410C',
  },
  itil: {
    id: 'itil',
    label: 'ITIL / COBIT / Gestão',
    color: '#7C3AED',
    softBg: '#F5F3FF',
    softBorder: '#DDD6FE',
    darkText: '#6D28D9',
  },
};

export interface BlogQuestionOption {
  letra: 'A' | 'B' | 'C' | 'D';
  texto: string;
  correta: boolean;
  explicacao: string;
}

export interface BlogArticle {
  slug: string;
  category: BlogCategoryId;
  readingTime: string;
  level: 'Básico' | 'Intermediário';
  title: string;
  cardMacete: string;
  articleMacete: string;
  image: string;
  imageAlt: string;
  introHeading: string;
  introParagraphs: string[];
  explanationParagraphs?: string[];
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  questionBancaStyle: string;
  questionStatement: string;
  questionOptions: BlogQuestionOption[];
  conclusionText: string;
  relatedSlugs: [string, string, string];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'hash-vs-arvore-b-mais',
    category: 'bd',
    readingTime: '5 min de leitura',
    level: 'Intermediário',
    title: 'Hash vs Árvore B+: o macete pra não errar',
    cardMacete: 'EXATA = Hash / ENTRE = Árvore',
    articleMacete: 'EXATA = Hash / ENTRE ou ORDEM = Árvore',
    image: imgHashArvore,
    imageAlt:
      'Ilustração flat design de árvore de dados B+ com lupa inspecionando tabela hash e banco de dados',
    introHeading: 'A dúvida da prova',
    introParagraphs: [
      'Em questões de Bancos de Dados da FGV e do Cebraspe, a pegadinha clássica não pede para você implementar um índice do zero: ela descreve uma consulta SQL com igualdade exata, faixa de datas ou ordenação e pergunta qual estrutura de índice entrega melhor desempenho. O candidato que tenta decorar dezenas de propriedades técnicas trava na hora H — mas basta olhar o operador do WHERE ou a presença de ORDER BY para matar a questão em segundos.',
    ],
    tableTitle: 'Comparativo direto: Índice Hash vs Índice Árvore B+',
    tableHeaders: ['Estrutura', 'Como funciona', 'Quando usar', 'Exemplo de questão'],
    tableRows: [
      [
        'Índice Hash',
        'Aplica uma função de espalhamento (hash) sobre a chave para calcular diretamente o endereço (bucket) em tempo médio O(1), sem manter as chaves ordenadas.',
        'Consultas de busca por igualdade exata (=), como localizar um único CPF, matrícula ou chave primária específica.',
        'WHERE cpf = \'123.456.789-00\' — a banca tenta confundir dizendo que Hash acelera BETWEEN ou ORDER BY (FALSO!).',
      ],
      [
        'Árvore B+',
        'Mantém todas as chaves ordenadas em uma árvore balanceada com os nós-folha encadeados em lista ligada, garantindo acesso em O(log n) e varredura sequencial rápida.',
        'Consultas por intervalo (BETWEEN, >, <, >=, <=), ordenação (ORDER BY), agrupamento e busca por prefixo (LIKE \'TI%\').',
        'WHERE salario BETWEEN 12000 AND 20000 ORDER BY salario — estrutura padrão da maioria dos SGBDs relacionais.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Banco de Dados',
    questionStatement:
      'Um analista de TI precisa otimizar duas consultas críticas em um banco de dados PostgreSQL com 40 milhões de registros na tabela de pagamentos: a Consulta 1 filtra registros por igualdade exata na coluna codigo_transacao (WHERE codigo_transacao = \'TX99481\'), e a Consulta 2 extrai relatórios mensais filtrando por intervalo de datas e ordenando os resultados (WHERE data_pagamento BETWEEN \'2026-01-01\' AND \'2026-01-31\' ORDER BY data_pagamento). Considerando as características das estruturas de indexação Hash e Árvore B+, assinale a alternativa correta.',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'O índice Hash deve ser aplicado à Consulta 2, pois a função de espalhamento mantém as datas contíguas em disco e acelera cláusulas BETWEEN e ORDER BY.',
        correta: false,
        explicacao:
          'Incorreta. A função Hash espalha as chaves de forma pseudoaleatória pelos buckets justamente para evitar colisões; ela NÃO preserva ordenação e, portanto, é ineficaz para BETWEEN e ORDER BY.',
      },
      {
        letra: 'B',
        texto:
          'O índice Hash atende com máxima eficiência à Consulta 1 (busca por igualdade exata), enquanto a Árvore B+ é a estrutura indicada para a Consulta 2 (busca por intervalo e ordenação).',
        correta: true,
        explicacao:
          'Correta! Igualdade exata (=) aproveita o acesso direto O(1) do Hash; já intervalos (BETWEEN) e ordenação (ORDER BY) dependem das chaves ordenadas e das folhas encadeadas da Árvore B+.',
      },
      {
        letra: 'C',
        texto:
          'A Árvore B+ só consegue responder a consultas por faixa de valores, sendo incapaz de executar buscas por igualdade exata como a da Consulta 1.',
        correta: false,
        explicacao:
          'Incorreta. A Árvore B+ também responde muito bem a buscas por igualdade exata em O(log n) — por isso é o índice padrão dos SGBDs. A diferença é que o Hash é especializado exclusivamente em igualdade.',
      },
      {
        letra: 'D',
        texto:
          'Na Árvore B+, os ponteiros para os registros de dados ficam distribuídos nos nós internos e não há encadeamento entre os nós-folha, exigindo retorno constante à raiz em consultas BETWEEN.',
        correta: false,
        explicacao:
          'Incorreta. Essa é a confusão clássica entre Árvore B e Árvore B+: na Árvore B+, todas as chaves e ponteiros de dados ficam nos nós-folha, que são ligados sequencialmente entre si para varreduras rápidas de intervalo.',
      },
    ],
    conclusionText:
      'Viu operador de igualdade pura? Pense em Hash. Viu faixa (BETWEEN, >, <), prefixo ou ORDER BY? Vá de Árvore B+ sem hesitar.',
    relatedSlugs: ['7-principios-da-lgpd', 'list-vs-set-vs-map-java', 'python-list-dict-try-except'],
    seo: {
      title: 'Hash vs Árvore B+: o macete pra não errar em concursos',
      description:
        'Aprenda a diferença entre índice Hash e Árvore B+ para concursos de TI com tabela comparativa, macete de prova e questão comentada estilo FGV.',
      keywords: [
        'hash vs arvore b+',
        'indice hash concurso',
        'arvore b+ banco de dados',
        'banco de dados concurso ti',
        'indexacao sql fgv cebraspe',
      ],
    },
  },
  {
    slug: '7-principios-da-lgpd',
    category: 'lgpd',
    readingTime: '5 min de leitura',
    level: 'Básico',
    title: '7 Princípios da LGPD com exemplos de prova',
    cardMacete: 'Finalidade é o porquê',
    articleMacete: 'Finalidade é o porquê; Adequação é o encaixe; Necessidade é o mínimo.',
    image: imgLgpdPrincipios,
    imageAlt:
      'Ilustração flat design de escudo digital com cadeado e sete nós representando os princípios da LGPD',
    introHeading: 'Como a LGPD cai nas provas de TI',
    introParagraphs: [
      'Se você está se preparando para concursos de Tecnologia da Informação, já percebeu que entender o que é LGPD deixou de ser matéria exclusiva da área jurídica e virou ponto garantido em editais de Analista, Auditor e Perito. A Lei nº 13.709/2018 regula como órgãos públicos e empresas coletam, armazenam e compartilham dados pessoais no Brasil — e o Artigo 6º, que traz os princípios do tratamento de dados, é disparado o trecho mais explorado por FGV e Cebraspe.',
      'Na prática, a banca quase nunca pede para você recitar a lei de cor. Em vez disso, ela cria uma historinha bem parecida com o nosso dia a dia de TI — um aplicativo que pede acesso à agenda sem precisar, um sistema que muda o uso de um cadastro sem avisar o cidadão ou um banco de dados sem criptografia — e pergunta qual princípio foi violado. Dominar os 7 princípios da LGPD para concurso com exemplos reais transforma essas questões em pontos rápidos na sua prova.',
    ],
    explanationParagraphs: [
      'Embora o Art. 6º da LGPD liste dez princípios ao todo (além da boa-fé no caput), sete deles concentram quase todas as cobranças em provas de TI. A forma mais simples de não misturar os nomes é traduzir cada princípio para uma pergunta direta que você faria como desenvolvedor ou analista ao projetar um sistema.',
      'Pense assim: antes de criar uma tabela ou formulário, você precisa saber por que está pedindo aquele dado (Finalidade), se o uso real combina com o que foi prometido ao usuário (Adequação) e se não dá para fazer a mesma operação pedindo menos campos (Necessidade). Depois disso, entra o cuidado com o titular: ele precisa consultar seus dados de graça (Livre Acesso), ter certeza de que o cadastro está atualizado (Qualidade), entender de forma clara o que é feito com a informação (Transparência) e contar com proteção técnica contra vazamentos (Segurança).',
      'Fique ligado na troca favorita da FGV neste resumo dos princípios da LGPD: a banca descreve uma coleta exagerada de informações extras ("para uso estatístico futuro") e coloca "Finalidade" e "Necessidade" nas alternativas. Se o problema é coletar dado em excesso além do indispensável, a violação direta é à Necessidade (também chamada de minimização de dados). Se o problema é desviar o dado para um objetivo diferente do que foi informado inicialmente, a violação pega Finalidade e Adequação. Já o Cebraspe costuma trocar Livre Acesso (consultar os próprios dados de graça) por Transparência (clareza sobre quem trata e como). Veja o resumo organizado na tabela comparativa abaixo:',
    ],
    tableTitle: 'Princípios da LGPD resumo: tabela comparativa para prova',
    tableHeaders: ['Princípio (Art. 6º)', 'Explicação simples', 'Exemplo clássico de prova (FGV / Cebraspe)'],
    tableRows: [
      [
        '1. Finalidade',
        'O "porquê" da coleta: objetivo legítimo, específico e informado antes ao titular.',
        'Portal público coleta e-mail para emitir certidão, mas passa a usar a base para campanha genérica não informada.',
      ],
      [
        '2. Adequação',
        'O "encaixe": o tratamento real precisa ser compatível com a finalidade avisada.',
        'Sistema informa que coleta biometria para ponto eletrônico, mas compartilha os dados para análise comercial incompatível.',
      ],
      [
        '3. Necessidade',
        'O "mínimo": coletar só o estritamente indispensável (minimização de dados).',
        'Aplicativo de lanterna ou calculadora exige acesso a contatos, GPS e CPF do usuário sem necessidade técnica.',
      ],
      [
        '4. Livre Acesso',
        'Consulta facilitada e gratuita do titular sobre como e por quanto tempo seus dados são tratados.',
        'Órgão cobra taxa administrativa ou cria barreiras burocráticas para o cidadão consultar seu próprio histórico.',
      ],
      [
        '5. Qualidade dos Dados',
        'Garantia de exatidão, clareza, relevância e atualização dos registros.',
        'Cadastro governamental mantém endereço e estado civil desatualizados mesmo após solicitação de correção.',
      ],
      [
        '6. Transparência',
        'Informações claras, precisas e facilmente acessíveis sobre o tratamento e os agentes.',
        'Política de privacidade escondida em texto jurídico confuso que omite com quem os dados são compartilhados.',
      ],
      [
        '7. Segurança',
        'Medidas técnicas e administrativas para proteger dados contra acessos não autorizados e vazamentos.',
        'Banco de dados armazena senhas e CPFs em texto puro, sem controle de acesso ou criptografia adequada.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · LGPD (Art. 6º)',
    questionStatement:
      'Uma secretaria estadual lançou um aplicativo móvel exclusivamente para agendamento de emissão de carteira de identidade. Durante o cadastro, além de nome completo e CPF, o aplicativo passou a exigir obrigatoriamente a geolocalização contínua em segundo plano, o histórico de contatos telefônicos e a renda familiar do cidadão, sob a justificativa de que "esses dados poderão ser úteis em pesquisas futuras ainda não definidas". À luz do Art. 6º da LGPD (Lei nº 13.709/2018), a exigência de dados excedentes e sem propósito específico viola diretamente os princípios da:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'Segurança e da não discriminação, pois o aplicativo armazena os dados em nuvem pública sem criptografia de ponta a ponta.',
        correta: false,
        explicacao:
          'Incorreta. O enunciado não menciona falha técnica de criptografia, vazamento ou tratamento discriminatório ilícito; o erro central está na coleta excessiva e sem propósito definido.',
      },
      {
        letra: 'B',
        texto: 'Necessidade e da finalidade, visto que o tratamento deve se limitar ao mínimo indispensável e atender a propósitos legítimos, específicos e informados ao titular.',
        correta: true,
        explicacao:
          'Correta! Exigir contatos, GPS contínuo e renda para agendar um RG viola a Necessidade (excede o mínimo indispensável), e coletar para "pesquisas futuras ainda não definidas" fere diretamente a Finalidade (que proíbe tratamento genérico).',
      },
      {
        letra: 'C',
        texto: 'Qualidade dos dados e do livre acesso, já que o cidadão fica impedido de atualizar seu endereço residencial após o envio do formulário.',
        correta: false,
        explicacao:
          'Incorreta. Não há no caso relatado qualquer bloqueio de consulta gratuita (livre acesso) nem manutenção de dados inexatos ou desatualizados (qualidade).',
      },
      {
        letra: 'D',
        texto: 'Prevenção e da responsabilização, pois a LGPD proíbe que órgãos públicos coletem dados pessoais em aplicativos móveis sem autorização judicial prévia.',
        correta: false,
        explicacao:
          'Incorreta. A LGPD não exige autorização judicial para órgãos públicos tratarem dados pessoais em políticas públicas (Art. 7º, III), desde que respeitem os princípios do Art. 6º.',
      },
    ],
    conclusionText:
      'Guardou o trio Finalidade (porquê), Adequação (encaixe) e Necessidade (mínimo), somado a Livre Acesso, Qualidade, Transparência e Segurança? Você já resolve a maioria das questões da LGPD com tranquilidade.',
    relatedSlugs: ['hash-vs-arvore-b-mais', 'itil4-cadeia-de-valor', 'gof-3-padroes-fgv'],
    seo: {
      title: '7 Princípios da LGPD para Concursos: Resumo e Macete',
      description:
        'Entenda o que é LGPD e domine os 7 princípios da LGPD para concurso com tabela resumo, macete de prova e questão comentada estilo FGV.',
      keywords: [
        'o que é LGPD',
        '7 princípios da LGPD concurso',
        'princípios da LGPD resumo',
        'LGPD FGV Cebraspe',
        'artigo 6 LGPD concurso TI',
      ],
    },
  },
  {
    slug: 'gof-3-padroes-fgv',
    category: 'code',
    readingTime: '5 min de leitura',
    level: 'Intermediário',
    title: 'GoF: Os 3 padrões que a FGV mais cobra',
    cardMacete: 'Observer = avisa todo mundo',
    articleMacete: 'Observer = avisa todo mundo / Strategy = troca o algoritmo / Factory Method = delega a criação',
    image: imgGofPadroes,
    imageAlt:
      'Ilustração flat design de sinal de notificação conectado a três cubos de padrões de projeto GoF',
    introHeading: 'A dúvida da prova',
    introParagraphs: [
      'O catálogo GoF reúne 23 padrões de projeto, mas quem analisa as provas recentes da FGV percebe rapidamente um padrão: Observer, Strategy e Factory Method aparecem com uma frequência muito superior aos demais. O erro mais comum é confundir a categoria (Criacional, Estrutural ou Comportamental) ou misturar Strategy com State na hora de ler o cenário descrito no enunciado.',
    ],
    tableTitle: 'Os 3 padrões GoF favoritos da FGV',
    tableHeaders: ['Padrão (Categoria)', 'Como funciona', 'Quando usar', 'Exemplo de questão'],
    tableRows: [
      [
        'Observer (Comportamental)',
        'Cria uma relação um-para-muitos entre um sujeito (Subject) e vários observadores inscritos.',
        'Quando a mudança de estado de um objeto precisa notificar automaticamente outros objetos dependentes.',
        'Sistema de leilão ou painel de monitoramento que atualiza múltiplos clientes assim que um valor muda.',
      ],
      [
        'Strategy (Comportamental)',
        'Encapsula diferentes algoritmos em classes que implementam a mesma interface, permitindo trocá-los em tempo de execução.',
        'Para eliminar cadeias extensas de if/else que escolhem regras de cálculo (frete, desconto, tributação).',
        'Módulo fiscal que alterna entre diferentes regras de cálculo de imposto sem alterar a classe cliente.',
      ],
      [
        'Factory Method (Criacional)',
        'Define um método abstrato para criação de objetos, deixando as subclasses decidirem qual classe concreta instanciar.',
        'Quando o código principal não deve ficar acoplado ao operador "new" de classes concretas específicas.',
        'Gerador de relatórios que delega a subclasses a criação de exportadores em PDF, CSV ou XLSX.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Engenharia de Software (GoF)',
    questionStatement:
      'Em um sistema corporativo de controle financeiro, sempre que a cotação de uma moeda estrangeira é atualizada, três módulos independentes — painel web, serviço de alertas por e-mail e robô de auditoria — precisam ser avisados automaticamente sem que o módulo de cotação conheça os detalhes internos de cada assinante. O padrão de projeto GoF mais adequado a esse requisito e sua respectiva categoria são:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'Singleton — padrão Criacional.',
        correta: false,
        explicacao:
          'Incorreta. O Singleton garante apenas uma única instância global de uma classe; ele não resolve notificação automática entre múltiplos módulos desacoplados.',
      },
      {
        letra: 'B',
        texto: 'Adapter — padrão Estrutural.',
        correta: false,
        explicacao:
          'Incorreta. O Adapter converte a interface de uma classe em outra esperada pelo cliente (como um adaptador de tomada), sem tratar eventos um-para-muitos.',
      },
      {
        letra: 'C',
        texto: 'Observer — padrão Comportamental.',
        correta: true,
        explicacao:
          'Correta! Sempre que o enunciado falar em notificação automática um-para-muitos após mudança de estado com baixo acoplamento, a resposta é Observer (Comportamental).',
      },
      {
        letra: 'D',
        texto: 'Factory Method — padrão Comportamental.',
        correta: false,
        explicacao:
          'Incorreta em dose dupla: Factory Method é um padrão Criacional (não Comportamental) e serve para delegar a instanciação de objetos a subclasses.',
      },
    ],
    conclusionText:
      'Falou em avisar vários inscritos? Observer. Falou em trocar algoritmo sem if/else? Strategy. Falou em delegar criação a subclasses? Factory Method.',
    relatedSlugs: ['list-vs-set-vs-map-java', 'python-list-dict-try-except', 'hash-vs-arvore-b-mais'],
    seo: {
      title: 'GoF na FGV: os 3 padrões de projeto que mais caem',
      description:
        'Revise Observer, Strategy e Factory Method com tabela comparativa, macete rápido e questão comentada no estilo FGV para concursos de TI.',
      keywords: [
        'padroes gof fgv',
        'observer strategy factory method',
        'design patterns concurso ti',
        'gof resumo concurso',
        'engenharia de software fgv',
      ],
    },
  },
  {
    slug: 'list-vs-set-vs-map-java',
    category: 'code',
    readingTime: '5 min de leitura',
    level: 'Básico',
    title: 'List vs Set vs Map em Java',
    cardMacete: 'Não pode repetir = Set',
    articleMacete: 'Aceita repetição com índice = List / Não pode repetir = Set / Chave → Valor = Map',
    image: imgJavaCollections,
    imageAlt:
      'Ilustração flat design comparando List, Set e Map na biblioteca de coleções do Java',
    introHeading: 'A dúvida da prova',
    introParagraphs: [
      'A Java Collections Framework aparece em praticamente toda prova de desenvolvimento Java. As bancas testam três pegadinhas previsíveis: qual interface proíbe duplicatas, qual garante ordenação automática e se a interface Map herda de Collection (spoiler: NÃO herda!).',
    ],
    tableTitle: 'Comparativo: List vs Set vs Map em Java',
    tableHeaders: ['Interface', 'Como funciona', 'Quando usar', 'Exemplo de questão'],
    tableRows: [
      [
        'List (ArrayList, LinkedList)',
        'Coleção indexada (0, 1, 2...) que mantém a ordem de inserção e aceita elementos repetidos.',
        'Quando a posição do item importa ou quando elementos duplicados são válidos.',
        'Armazenar o histórico cronológico de acessos de um usuário, incluindo logins repetidos.',
      ],
      [
        'Set (HashSet, TreeSet)',
        'Conjunto matemático que NÃO aceita duplicatas. HashSet é rápido em O(1); TreeSet mantém ordenado.',
        'Para eliminar valores duplicados automaticamente e testar pertinência com rapidez.',
        'Registrar lista de CPFs únicos inscritos em um certame (se inserir repetido, o Set ignora).',
      ],
      [
        'Map (HashMap, TreeMap)',
        'Associa chaves únicas a valores (chave -> valor). Atenção: Map NÃO estende a interface Collection!',
        'Quando você precisa buscar um objeto rapidamente a partir de um identificador (chave).',
        'Associar cada matrícula (chave única) ao objeto Servidor correspondente (valor).',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Java Collections',
    questionStatement:
      'Sobre as interfaces List, Set e Map da biblioteca padrão Java Collections Framework, assinale a alternativa correta.',
    questionOptions: [
      {
        letra: 'A',
        texto: 'A interface Map herda diretamente da interface Collection e permite armazenar múltiplas chaves idênticas associadas a valores distintos.',
        correta: false,
        explicacao:
          'Incorreta. Map NÃO herda de Collection (é uma hierarquia paralela) e suas chaves são únicas — inserir uma chave já existente sobrescreve o valor anterior.',
      },
      {
        letra: 'B',
        texto: 'A interface Set proíbe elementos duplicados, sendo HashSet voltada para busca rápida por hash e TreeSet voltada para manter os elementos ordenados.',
        correta: true,
        explicacao:
          'Correta! Essa é a distinção exata: Set bloqueia duplicatas; HashSet oferece desempenho O(1) sem garantia de ordem e TreeSet mantém ordenação natural ou por Comparator.',
      },
      {
        letra: 'C',
        texto: 'Implementações de List, como ArrayList, impedem a inserção de elementos iguais e não suportam acesso por índice numérico.',
        correta: false,
        explicacao:
          'Incorreta. List permite elementos duplicados e tem como característica central o acesso direto por índice (get(i)).',
      },
      {
        letra: 'D',
        texto: 'HashMap rejeita qualquer chave nula e lança NullPointerException sempre que se tenta inserir o valor null.',
        correta: false,
        explicacao:
          'Incorreta. HashMap permite UMA chave null e múltiplos valores null (quem proíbe nulos são Hashtable e ConcurrentHashMap).',
      },
    ],
    conclusionText:
      'Memorize o trio: List aceita repetição por índice, Set barra duplicatas e Map guarda pares chave-valor fora da hierarquia de Collection.',
    relatedSlugs: ['python-list-dict-try-except', 'gof-3-padroes-fgv', 'hash-vs-arvore-b-mais'],
    seo: {
      title: 'List vs Set vs Map em Java: Resumo para Concursos',
      description:
        'Entenda List, Set e Map na Java Collections Framework com tabela comparativa, macete de prova e questão comentada estilo FGV.',
      keywords: [
        'list vs set vs map java',
        'java collections concurso',
        'hashset treeset hashmap',
        'java fgv cebraspe',
        'programacao concurso ti',
      ],
    },
  },
  {
    slug: 'itil4-cadeia-de-valor',
    category: 'itil',
    readingTime: '5 min de leitura',
    level: 'Básico',
    title: 'ITIL 4: Cadeia de Valor em 5 minutos',
    cardMacete: 'Planejar, Melhorar, Engajar',
    articleMacete: 'PIODMT: Planejar, Melhorar, Engajar + Desenhar/Transição, Obter/Construir, Entregar/Suportar',
    image: imgItil4Valor,
    imageAlt:
      'Ilustração flat design do ciclo hexagonal das seis atividades da Cadeia de Valor de Serviço do ITIL 4',
    introHeading: 'A dúvida da prova',
    introParagraphs: [
      'No ITIL 4, o antigo ciclo de vida rígido da v3 deu lugar ao Sistema de Valor de Serviço (SVS), cujo coração operacional é a Cadeia de Valor de Serviço (SVC). Em prova, Cebraspe e FGV cobram os nomes exatos das 6 atividades e testam se você sabe que elas NÃO seguem uma ordem linear obrigatória.',
    ],
    tableTitle: 'As 6 atividades da Cadeia de Valor de Serviço (ITIL 4)',
    tableHeaders: ['Atividade da SVC', 'Como funciona', 'Quando usar / Foco', 'Exemplo de questão'],
    tableRows: [
      [
        'Planejar (Plan)',
        'Garante entendimento compartilhado da visão, status atual e direção de melhoria.',
        'Definição de portfólio, políticas, arquiteturas e planos estratégicos.',
        'Elaborar o plano anual de evolução dos serviços digitais de um tribunal.',
      ],
      [
        'Melhorar (Improve)',
        'Promove a melhoria contínua de produtos, serviços e práticas em todas as atividades.',
        'Atua transversalmente reduzindo falhas, custos e gargalos operacionais.',
        'Revisar o fluxo de chamados após identificar lentidão recorrente no suporte.',
      ],
      [
        'Engajar (Engage)',
        'Mantém transparência e relacionamento contínuo com usuários, clientes e stakeholders.',
        'Captura de demandas, feedback e comunicação clara com partes interessadas.',
        'Coletar necessidades dos magistrados antes de projetar uma nova funcionalidade.',
      ],
      [
        'Desenhar e fazer a transição',
        'Assegura que produtos e serviços atendam continuamente às expectativas de qualidade, custo e prazo.',
        'Especificação técnica, testes e liberação controlada em produção.',
        'Planejar a migração de um sistema legado para nuvem sem indisponibilidade.',
      ],
      [
        'Obter / Construir',
        'Garante que os componentes de serviço estejam disponíveis onde e quando necessários.',
        'Desenvolvimento interno de software ou aquisição de componentes de terceiros.',
        'Desenvolver uma API interna ou contratar um serviço gerenciado de banco de dados.',
      ],
      [
        'Entregar e Suportar',
        'Garante que os serviços sejam entregues e suportados conforme acordos (SLAs).',
        'Operação diária, resolução de incidentes e atendimento pela Central de Serviços.',
        'Restaurar rapidamente um sistema indisponível dentro do prazo do SLA.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Governança de TI (ITIL 4)',
    questionStatement:
      'No modelo do Sistema de Valor de Serviço (SVS) do ITIL 4, a Cadeia de Valor de Serviço (SVC) reúne seis atividades-chave voltadas à cocriação de valor. Assinale a alternativa correta sobre o funcionamento dessas atividades.',
    questionOptions: [
      {
        letra: 'A',
        texto: 'As seis atividades da Cadeia de Valor devem ser executadas obrigatoriamente em sequência linear fixa, começando em Planejar e terminando em Melhorar.',
        correta: false,
        explicacao:
          'Incorreta. A grande virada do ITIL 4 é justamente a flexibilidade: as atividades podem ser combinadas em qualquer ordem para formar diferentes fluxos de valor (value streams).',
      },
      {
        letra: 'B',
        texto: 'A atividade Engajar tem como propósito fornecer boa compreensão das necessidades das partes interessadas, transparência e relacionamento contínuo.',
        correta: true,
        explicacao:
          'Correta! Engajar é a ponte direta com usuários, clientes e demais stakeholders para captar demandas e manter transparência.',
      },
      {
        letra: 'C',
        texto: 'A Cadeia de Valor de Serviço substituiu integralmente os 7 Princípios Orientadores e as 34 Práticas de Gerenciamento do ITIL 4.',
        correta: false,
        explicacao:
          'Incorreta. A SVC é apenas UM dos 5 componentes do SVS; ela convive com os Princípios Orientadores, Governança, Práticas e Melhoria Contínua.',
      },
      {
        letra: 'D',
        texto: 'A atividade Obter/Construir concentra exclusivamente o atendimento de incidentes em produção e o cumprimento dos acordos de nível de serviço (SLAs).',
        correta: false,
        explicacao:
          'Incorreta. Atendimento de incidentes e operação diária conforme SLAs pertencem à atividade "Entregar e Suportar", e não a "Obter/Construir".',
      },
    ],
    conclusionText:
      'Lembre sempre: são 6 atividades flexíveis (nunca lineares fixas), com Engajar cuidando dos stakeholders e Entregar e Suportar cuidando do SLA no dia a dia.',
    relatedSlugs: ['7-principios-da-lgpd', 'hash-vs-arvore-b-mais', 'gof-3-padroes-fgv'],
    seo: {
      title: 'ITIL 4: Cadeia de Valor (SVC) em 5 Minutos para Provas',
      description:
        'Domine as 6 atividades da Cadeia de Valor de Serviço do ITIL 4 com tabela resumo, macete de memorização e questão comentada estilo FGV.',
      keywords: [
        'itil 4 cadeia de valor',
        'svc itil 4 resumo',
        'itil 4 concurso ti',
        'sistema de valor de servico',
        'governanca de ti fgv cebraspe',
      ],
    },
  },
  {
    slug: 'python-list-dict-try-except',
    category: 'code',
    readingTime: '5 min de leitura',
    level: 'Básico',
    title: 'Python: List, Dict e Try/Except',
    cardMacete: 'finally SEMPRE executa',
    articleMacete: 'List e Dict são mutáveis / else roda só sem erro / finally SEMPRE executa',
    image: imgPythonExcecoes,
    imageAlt:
      'Ilustração flat design de chaves de código Python com estrutura chave-valor e escudo de exceções',
    introHeading: 'A dúvida da prova',
    introParagraphs: [
      'Nas questões de Python de concursos de TI, a banca adora misturar acesso a listas e dicionários dentro de um bloco try / except / else / finally para testar qual saída será impressa na tela. Quem lembra que o bloco else só roda quando não há exceção e que o finally executa em qualquer cenário acerta sem perder tempo.',
    ],
    tableTitle: 'Estruturas essenciais e fluxo de exceções em Python 3',
    tableHeaders: ['Recurso', 'Como funciona', 'Quando usar', 'Exemplo de questão'],
    tableRows: [
      [
        'list ([...])',
        'Sequência ordenada e mutável; índice inexistente lança IndexError.',
        'Armazenar coleções dinâmicas que sofrem append, slice ou alteração por índice.',
        'Diferenciar mutabilidade de list ([1, 2]) frente à imutabilidade de tuple ((1, 2)).',
      ],
      [
        'dict ({k: v})',
        'Mapeamento mutável chave -> valor; d[chave] ausente lança KeyError, enquanto d.get(chave, 0) retorna o padrão.',
        'Consultas rápidas O(1) por chave e contagem de frequências em scripts.',
        'Prever se o código gera KeyError ou retorna None ao consultar uma chave ausente.',
      ],
      [
        'try / except / else / finally',
        'except trata erros; else executa SOMENTE se o try não lançar erro; finally executa SEMPRE.',
        'Garantir fechamento de arquivos, conexões de banco e tratamento seguro de falhas.',
        'Função com return dentro do try e print dentro do finally: o finally ainda assim executa!',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Programação em Python 3',
    questionStatement:
      'Considere o trecho de código em Python 3: dados = {"ti": 10}; try: x = dados["bd"] except KeyError: print("E") else: print("S") finally: print("F"). Ao executar esse código, a sequência exata exibida na saída padrão será:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'S seguida de F, pois dicionários retornam None automaticamente ao consultar chaves inexistentes via colchetes.',
        correta: false,
        explicacao:
          'Incorreta. Retornar None é comportamento do método .get("bd"). O acesso por colchetes dados["bd"] lança KeyError quando a chave não existe.',
      },
      {
        letra: 'B',
        texto: 'Apenas E, pois a captura da exceção no bloco except encerra imediatamente a estrutura e impede a execução do finally.',
        correta: false,
        explicacao:
          'Incorreta. O bloco finally SEMPRE é executado, independentemente de ocorrer ou não uma exceção no bloco try.',
      },
      {
        letra: 'C',
        texto: 'E seguida de F, pois a chave ausente dispara KeyError (pulando o else) e o bloco finally executa incondicionalmente.',
        correta: true,
        explicacao:
          'Correta! dados["bd"] lança KeyError -> entra no except (imprime "E") -> pula o else (pois houve exceção) -> executa o finally (imprime "F").',
      },
      {
        letra: 'D',
        texto: 'E, S e F, porque o bloco else executa logo após qualquer bloco except ser concluído sem novos erros.',
        correta: false,
        explicacao:
          'Incorreta. Essa é a pegadinha clássica do else em Python: o bloco else só roda quando o try termina SEM disparar nenhuma exceção.',
      },
    ],
    conclusionText:
      'Guarde a regra de ouro: colchete em chave ausente gera KeyError, else roda apenas sem exceção e finally executa sempre.',
    relatedSlugs: ['list-vs-set-vs-map-java', 'gof-3-padroes-fgv', 'hash-vs-arvore-b-mais'],
    seo: {
      title: 'Python List, Dict e Try/Except: Macete para Concursos',
      description:
        'Revise list, dict, KeyError, else e finally em Python 3 com tabela comparativa, macete de prova e questão comentada estilo FGV.',
      keywords: [
        'python try except finally concurso',
        'python list dict resumo',
        'python concurso ti fgv',
        'keyerror python get',
        'excecoes python prova',
      ],
    },
  },
];

export const getBlogArticleBySlug = (slug: string): BlogArticle | undefined =>
  BLOG_ARTICLES.find((article) => article.slug === slug);
