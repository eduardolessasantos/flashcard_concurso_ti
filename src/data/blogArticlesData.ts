import imgHashArvore from '../assets/images/blog_hash_arvore_1796239526552.jpg';
import imgLgpdPrincipios from '../assets/images/blog_lgpd_principios_1796239525760.jpg';
import imgGofPadroes from '../assets/images/blog_gof_padroes_1796239527972.jpg';
import imgJavaCollections from '../assets/images/blog_java_collections_1796239531688.jpg';
import imgItil4Valor from '../assets/images/blog_itil4_valor_1796239532501.jpg';
import imgPythonExcecoes from '../assets/images/blog_python_excecoes_1796239530422.jpg';
import imgEstrategiaCiclo from '../assets/images/blog_estrategia_ciclo_1796262132843.jpg';
import imgNucleoDuroTi from '../assets/images/blog_nucleo_duro_ti_1796262135358.jpg';
import imgRevisaoRetaFinal from '../assets/images/blog_revisao_reta_final_1796262136435.jpg';

export type BlogCategoryId = 'estrategia' | 'lgpd' | 'bd' | 'code' | 'itil';

export interface BlogCategoryMeta {
  id: BlogCategoryId;
  label: string;
  color: string;
  softBg: string;
  softBorder: string;
  darkText: string;
}

export const BLOG_CATEGORIES: Record<BlogCategoryId, BlogCategoryMeta> = {
  estrategia: {
    id: 'estrategia',
    label: 'Estratégia & Editais',
    color: '#0891B2',
    softBg: '#ECFEFF',
    softBorder: '#A5F3FC',
    darkText: '#0E7490',
  },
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

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: { label?: string; text: string }[];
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
  sections?: BlogArticleSection[];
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
  {
    slug: 'por-onde-comecar-concursos-ti',
    category: 'estrategia',
    readingTime: '6 min de leitura',
    level: 'Básico',
    title: 'Por onde começar nos concursos de TI: editais, bancas e ciclo de estudos',
    cardMacete: 'Foco primeiro, ciclo 60/40 e questões na 1ª semana',
    articleMacete: 'Escolha 1 foco (Tribunal, Banco ou Fiscal/Policial) + Ciclo 60% TI / 40% Básicas + Questões desde a semana 1',
    image: imgEstrategiaCiclo,
    imageAlt:
      'Ilustração flat design de ciclo de estudos circular com bússola e roteiro de edital para concursos de TI',
    introHeading: 'Estratégia antes de abrir a primeira apostila',
    introParagraphs: [
      'Entrar no universo dos concursos públicos para Tecnologia da Informação exige mais estratégia do que volume bruto de horas. Diferente de outras áreas tradicionais, a TI possui editais extensos, cobrança simultânea de conceitos teóricos e sintaxe prática, além de uma divisão clara entre disciplinas básicas e específicas. Quem começa tentando "zerar" um edital linha por linha de forma linear costuma travar antes mesmo de chegar à metade do conteúdo.',
      'O primeiro passo prático é escolher um foco principal antes de abrir qualquer apostila. Os concursos de TI no Brasil se dividem em grandes blocos: tribunais e órgãos de controle (como TRFs, TREs, TCU e CGU), bancos e empresas públicas (Banco do Brasil, Caixa, Petrobras, Serpro, Dataprev) e carreiras policiais ou fiscais com especialidade em TI. Cada grupo tem um peso distinto para disciplinas como Direito Administrativo, Constitucional, Raciocínio Lógico e Língua Portuguesa, além de priorizar diferentes eixos dentro da própria computação.',
    ],
    sections: [
      {
        heading: 'Entendendo o perfil da banca organizadora',
        paragraphs: [
          'Mesmo dominando o conteúdo técnico, o candidato perde pontos preciosos se não conhecer o estilo da banca:',
        ],
        bullets: [
          {
            label: 'Cebraspe (Cespe)',
            text: 'Costuma cobrar itens de Certo ou Errado (onde uma errada anula uma certa) ou múltipla escolha com forte apelo conceitual. Exige precisão terminológica em normas, frameworks e padrões de projeto.',
          },
          {
            label: 'FGV',
            text: 'Conhecida por enunciados longos, cenários práticos e pegadinhas de interpretação, tanto em Língua Portuguesa quanto em Engenharia de Software, Governança e Segurança da Informação.',
          },
          {
            label: 'FCC e Cesgranrio',
            text: 'Apresentam cobrança mais direta e literal de definições, diagramas, comandos SQL e algoritmos, sendo muito comuns em tribunais e concursos bancários.',
          },
        ],
      },
      {
        heading: 'Montando um ciclo de estudos sustentável',
        paragraphs: [
          'Em vez de uma grade rígida por dias da semana, o ciclo de estudos funciona melhor para quem trabalha ou tem rotina variável. A lógica é alternar blocos de 50 a 60 minutos entre disciplinas básicas e específicas, garantindo contato frequente com todas as frentes:',
        ],
        bullets: [
          {
            label: 'Mapeie o núcleo comum',
            text: 'Língua Portuguesa, Raciocínio Lógico/Matemática, Noções de Direito (quando aplicável) e os pilares centrais da TI.',
          },
          {
            label: 'Distribua o peso',
            text: 'No pré-edital, uma boa proporção inicial é destinar cerca de 60% do tempo para Conhecimentos Específicos e 40% para Básicos, ajustando conforme a sua facilidade em cada matéria.',
          },
          {
            label: 'Inclua resolução de questões desde a primeira semana',
            text: 'Estudar teoria sem testar o entendimento em questões anteriores cria uma falsa sensação de domínio.',
          },
        ],
      },
    ],
    tableTitle: 'Mapa rápido: perfil das principais bancas de TI',
    tableHeaders: ['Banca', 'Estilo de cobrança', 'Onde costuma aparecer', 'Ponto de atenção'],
    tableRows: [
      [
        'Cebraspe (Cespe)',
        'Certo/Errado (1 errada anula 1 certa) ou múltipla escolha altamente conceitual.',
        'TCU, CGU, Serpro, Dataprev, Polícia Federal e tribunais federais.',
        'Precisão terminológica em normas ISO, LGPD, ITIL, COBIT e padrões de projeto.',
      ],
      [
        'FGV',
        'Enunciados longos com estudos de caso práticos e pegadinhas de interpretação.',
        'Receita Federal, SEFAZ, Tribunais de Justiça e Ministérios Públicos.',
        'Interpretação rigorosa em Português, Engenharia de Software e Governança.',
      ],
      [
        'FCC e Cesgranrio',
        'Cobrança mais direta e literal de definições, diagramas, SQL e algoritmos.',
        'Banco do Brasil, Caixa, Petrobras, TRTs e TREs.',
        'Treinar leitura rápida de código, sintaxe SQL e conceitos clássicos de livro-texto.',
      ],
    ],
    questionBancaStyle: 'Checklist Prático em Formato de Questão · Planejamento TI',
    questionStatement:
      'Um profissional de TI que trabalha 8 horas por dia decidiu iniciar sua preparação no pré-edital para cargos de Analista de TI em tribunais e órgãos de controle. Considerando as boas práticas de planejamento para concursos de TI, assinale a estratégia mais sustentável:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'Tentar esgotar completamente uma única disciplina do edital por mês em ordem linear antes de resolver qualquer questão de prova.',
        correta: false,
        explicacao:
          'Incorreta. Estudar o edital linearmente sem resolver questões desde o início provoca esquecimento rápido das matérias iniciais e cria falsa sensação de domínio.',
      },
      {
        letra: 'B',
        texto: 'Definir um bloco de foco, estruturar um ciclo de estudos em blocos de 50 a 60 minutos (cerca de 60% TI e 40% Básicas) e resolver questões da banca desde a primeira semana.',
        correta: true,
        explicacao:
          'Correta! O ciclo flexível mantém contato frequente com básicas e específicas mesmo em rotinas variáveis, enquanto as questões calibram o estudo ao estilo real da banca.',
      },
      {
        letra: 'C',
        texto: 'Estudar exclusivamente disciplinas de programação, deixando Língua Portuguesa, Direito e Raciocínio Lógico apenas para a semana anterior à prova.',
        correta: false,
        explicacao:
          'Incorreta. Em tribunais e órgãos de controle, as disciplinas básicas têm peso decisivo e frequentemente exigem pontuação mínima para evitar eliminação.',
      },
      {
        letra: 'D',
        texto: 'Ignorar o perfil da banca organizadora, já que Cebraspe, FGV, FCC e Cesgranrio cobram os conteúdos técnicos exatamente com o mesmo formato de enunciado.',
        correta: false,
        explicacao:
          'Incorreta. Cada banca possui estilo próprio: Cebraspe exige rigor conceitual, FGV explora cenários e interpretação, e FCC/Cesgranrio privilegiam cobrança mais direta e literal.',
      },
    ],
    conclusionText:
      'Definiu seu bloco de concursos e montou seu ciclo 60/40? Comece hoje mesmo a transformar teoria em memória ativa com blocos curtos de prática diária.',
    relatedSlugs: [
      'nucleo-duro-ti-disciplinas-maior-peso',
      'revisao-caderno-de-erros-reta-final',
      'hash-vs-arvore-b-mais',
    ],
    seo: {
      title: 'Por onde começar nos concursos de TI: Editais, Bancas e Ciclo',
      description:
        'Guia direto para iniciar nos concursos públicos de TI: escolha de foco, perfil de Cebraspe, FGV, FCC e Cesgranrio e como montar um ciclo 60/40.',
      keywords: [
        'por onde comecar concursos ti',
        'ciclo de estudos ti concurso',
        'bancas concurso ti cebraspe fgv',
        'editais ti como estudar',
        'concurso publico tecnologia da informacao',
      ],
    },
  },
  {
    slug: 'nucleo-duro-ti-disciplinas-maior-peso',
    category: 'estrategia',
    readingTime: '7 min de leitura',
    level: 'Intermediário',
    title: 'O núcleo duro da TI: como dominar as disciplinas de maior peso',
    cardMacete: '70% da prova mora em 4 pilares de TI',
    articleMacete: 'Domine os 4 pilares (Eng. Software/Gestão, BD, Dev e Redes/Segurança) antes de caçar tópicos raros do edital',
    image: imgNucleoDuroTi,
    imageAlt:
      'Ilustração flat design dos quatro pilares centrais da Tecnologia da Informação em concursos públicos',
    introHeading: 'Onde estão 70% dos pontos da prova específica',
    introParagraphs: [
      'Ao analisar dezenas de editais recentes da área de Tecnologia da Informação, fica evidente que cerca de 70% das questões específicas se concentram em quatro ou cinco grandes pilares. Saber onde investir energia faz toda a diferença entre ficar estagnado na nota de corte e brigar pelas primeiras vagas.',
    ],
    sections: [
      {
        heading: 'Engenharia de Software, Governança e Gestão',
        paragraphs: [
          'É a frente que mais gera dúvidas porque mistura teoria consolidada com guias de mercado que mudam de versão. Em Engenharia de Software, o foco deve estar em modelos de ciclo de vida, agilidade (Scrum, Kanban, XP), engenharia de requisitos, testes de software, métricas e padrões de projeto (Design Patterns). Já em Governança e Gestão de TI, estude ITIL (foco em práticas de gerenciamento de serviços e cadeia de valor), COBIT (objetivos de governança e gestão) e PMBOK (grupos de processos, domínios de desempenho e abordagens ágeis/híbridas).',
          'A armadilha aqui é estudar esses guias como se fossem livros literários. O caminho mais eficiente é montar resumos comparativos de conceitos-chave (como a diferença entre incidente e problema na ITIL, ou entre verificação e validação na Engenharia de Software) e validar o aprendizado com baterias de questões da banca-alvo.',
        ],
      },
      {
        heading: 'Banco de Dados, Desenvolvimento e Arquitetura',
        paragraphs: [
          'Em Banco de Dados, domine modelagem conceitual (DER), normalização (1FN, 2FN, 3FN e BCNF), álgebra relacional, transações (propriedades ACID e níveis de isolamento) e, principalmente, SQL (joins, subconsultas, funções de agregação e cláusulas GROUP BY / HAVING). Nos editais atuais, conceitos de Data Warehouse, OLAP, ETL e bancos NoSQL também aparecem com frequência crescente.',
          'Na parte de Desenvolvimento de Sistemas, o segredo é treinar leitura de código no papel. Mesmo que você programe no dia a dia, a prova exige rastreamento manual de laços, recursividade, orientação a objetos (herança, polimorfismo, encapsulamento, interfaces), estruturas de dados e complexidade de algoritmos sem o auxílio de uma IDE.',
        ],
      },
      {
        heading: 'Redes de Computadores e Segurança da Informação',
        paragraphs: [
          'Em Redes, concentre-se na arquitetura TCP/IP e modelo OSI, protocolos essenciais (HTTP/HTTPS, DNS, DHCP, SMTP, SSH, TLS), endereçamento IPv4/IPv6 e cálculo de sub-redes. Em Segurança da Informação, priorize criptografia simétrica e assimétrica, certificação digital (ICP-Brasil), controle de acesso, vulnerabilidades clássicas (como OWASP Top 10) e normas da família ISO/IEC 27001 e 27002, além da LGPD, que se tornou presença quase obrigatória nos editais.',
        ],
      },
    ],
    tableTitle: 'Mapa do Núcleo Duro de TI: o que priorizar em cada frente',
    tableHeaders: ['Pilar de TI', 'Tópicos campeões de cobrança', 'Como estudar com eficiência'],
    tableRows: [
      [
        'Eng. de Software & Governança',
        'Scrum/Kanban/XP, requisitos, testes, GoF, ITIL 4, COBIT e PMBOK.',
        'Resumos comparativos (ex: incidente vs problema; verificação vs validação) + questões da banca.',
      ],
      [
        'Banco de Dados & BI',
        'DER, normalização (1FN–BCNF), ACID, SQL (JOIN, GROUP BY, HAVING), DW/OLAP/ETL e NoSQL.',
        'Praticar consultas SQL e identificar rapidamente violações de formas normais e níveis de isolamento.',
      ],
      [
        'Desenvolvimento & Arquitetura',
        'POO, estruturas de dados, recursividade, complexidade de algoritmos (Big-O) e sintaxe Java/Python.',
        'Fazer teste de mesa (rastreamento manual no papel) sem depender de IDE ou autocomplete.',
      ],
      [
        'Redes & Segurança',
        'TCP/IP, OSI, HTTP/DNS/TLS, sub-redes IPv4/IPv6, criptografia, ICP-Brasil, OWASP Top 10, ISO 27001/27002 e LGPD.',
        'Flashcards para portas, camadas, normas e diferenças entre criptografia simétrica e assimétrica.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Núcleo Duro de TI',
    questionStatement:
      'Durante uma revisão integrada dos principais pilares cobrados em concursos de TI, quatro afirmações técnicas foram apresentadas a um candidato. Assinale a única alternativa tecnicamente correta:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'Na ITIL, incidente e problema são sinônimos exatos, ambos definidos como a causa raiz desconhecida de uma falha em produção.',
        correta: false,
        explicacao:
          'Incorreta. Na ITIL, incidente é uma interrupção não planejada (ou redução de qualidade) de um serviço; problema é a causa (ou potencial causa) de um ou mais incidentes.',
      },
      {
        letra: 'B',
        texto: 'Em SQL, a cláusula HAVING filtra grupos produzidos pelo GROUP BY (podendo usar funções de agregação), enquanto a cláusula WHERE filtra linhas individuais antes do agrupamento.',
        correta: true,
        explicacao:
          'Correta! Essa é uma das distinções mais cobradas em Banco de Dados: WHERE atua antes do GROUP BY sobre registros individuais, e HAVING filtra os grupos já agregados.',
      },
      {
        letra: 'C',
        texto: 'Em Engenharia de Software, validação verifica apenas se o código segue padrões sintáticos internos, enquanto verificação confirma se o sistema atende às necessidades reais do cliente.',
        correta: false,
        explicacao:
          'Incorreta — os conceitos foram invertidos! Verificação checa se estamos construindo o produto corretamente (conformidade com especificação); Validação checa se estamos construindo o produto certo (necessidade do usuário).',
      },
      {
        letra: 'D',
        texto: 'Na certificação digital ICP-Brasil, a assinatura digital garante confidencialidade absoluta da mensagem ao cifrar o conteúdo com a chave pública do remetente.',
        correta: false,
        explicacao:
          'Incorreta. A assinatura digital usa a chave privada do remetente sobre o hash da mensagem para garantir autenticidade, integridade e não repúdio — não confidencialidade.',
      },
    ],
    conclusionText:
      'Concentrar sua energia primeiro nesse núcleo duro de TI garante a base de ~70% da prova. Use os flashcards e o treino de código para fixar cada pilar sem sobrecarga.',
    relatedSlugs: [
      'por-onde-comecar-concursos-ti',
      'revisao-caderno-de-erros-reta-final',
      '7-principios-da-lgpd',
    ],
    seo: {
      title: 'Núcleo Duro da TI em Concursos: Disciplinas de Maior Peso',
      description:
        'Descubra os pilares que concentram 70% das provas de TI: Engenharia de Software, ITIL/COBIT, Banco de Dados, Desenvolvimento, Redes e Segurança.',
      keywords: [
        'materias mais cobradas concurso ti',
        'nucleo duro ti concursos',
        'engenharia de software banco de dados concurso',
        'redes seguranca da informacao concurso ti',
        'o que estudar para concurso de ti',
      ],
    },
  },
  {
    slug: 'revisao-caderno-de-erros-reta-final',
    category: 'estrategia',
    readingTime: '6 min de leitura',
    level: 'Intermediário',
    title: 'Revisão, caderno de erros e reta final: transformando teoria em pontos',
    cardMacete: 'Caderno de erros em 1 linha + micro-revisão de 15 min',
    articleMacete: 'Não releia tudo: anote o erro em 1 linha, faça micro-revisões de 15–20 min e corte materiais longos no pós-edital',
    image: imgRevisaoRetaFinal,
    imageAlt:
      'Ilustração flat design de caderno de erros aberto com cronômetro de simulado e curva de evolução na reta final',
    introHeading: 'Por que estudar muito não basta sem retenção',
    introParagraphs: [
      'Muitos candidatos de TI acumulam centenas de horas de videoaulas e PDFs lidos, mas chegam ao dia da prova com a sensação de já terem visto o assunto sem conseguir lembrar o detalhe exato que define a questão. Isso acontece porque a aprovação não depende apenas do que você estuda pela primeira vez, mas do que você consegue reter e recuperar sob pressão.',
    ],
    sections: [
      {
        heading: 'O método do caderno de erros',
        paragraphs: [
          'Mais útil do que reler resumos completos é manter um caderno de erros enxuto. Sempre que errar uma questão ou acertar no chute, registre em uma linha qual foi a lacuna: uma confusão entre dois protocolos, uma exceção da norma, uma pegadinha de interpretação ou um comando SQL mal lido. Ao revisar esse caderno semanalmente, você ataca diretamente os pontos que realmente tiram sua nota.',
        ],
      },
      {
        heading: 'Revisões espaçadas e simulados cronometrados',
        paragraphs: [
          'Para não deixar o conteúdo esfriar, combine micro-revisões de 15 a 20 minutos ao final do dia (olhando anotações rápidas do que estudou na semana) com revisões mensais baseadas em resolução de provas anteriores na íntegra.',
          'Quando o edital for publicado, mude a estratégia:',
        ],
        bullets: [
          {
            label: 'Faça simulados com tempo real de prova',
            text: 'Calcule o tempo médio por questão e treine a ordem em que você resolve o caderno (muitos aprovados começam pelas específicas, onde a pontuação vale mais ou o raciocínio exige mais frescor mental).',
          },
          {
            label: 'Corte novos materiais longos',
            text: 'Na reta final, priorize revisões direcionadas, lei seca (nos tópicos de Direito e LGPD) e questões recentes da banca organizadora.',
          },
          {
            label: 'Ajuste os tópicos inéditos com pragmatismo',
            text: 'Se o edital trouxe uma tecnologia muito específica que nunca caiu antes, estude os fundamentos e a documentação oficial resumida para garantir os pontos básicos sem sacrificar a revisão das matérias centrais.',
          },
        ],
      },
    ],
    tableTitle: 'Virada de chave: rotina de Pré-Edital vs Reta Final (Pós-Edital)',
    tableHeaders: ['Dimensão', 'No Pré-Edital', 'Na Reta Final (Pós-Edital)'],
    tableRows: [
      [
        'Materiais de estudo',
        'Construção de base sólida nos 4 pilares de TI e disciplinas básicas.',
        'Corte novos cursos longos; foque em revisões direcionadas, lei seca (Direito/LGPD) e questões recentes.',
      ],
      [
        'Revisões',
        'Micro-revisões diárias de 15–20 min + caderno de erros revisado semanalmente.',
        'Revisão intensiva do caderno de erros e flashcards de alta incidência (Active Recall / SRS).',
      ],
      [
        'Simulados',
        'Provas anteriores mensais para medir evolução geral.',
        'Simulados cronometrados em tempo real treinando a ordem de resolução do caderno.',
      ],
      [
        'Tópicos inéditos',
        'Foco no núcleo comum recorrente das bancas.',
        'Pragmatismo: fundamentos e documentação oficial resumida sem sacrificar matérias centrais.',
      ],
    ],
    questionBancaStyle: 'Simulação Estratégica · Retenção & Pós-Edital',
    questionStatement:
      'Faltando 35 dias para a prova de Analista de TI, o edital recém-publicado manteve o núcleo clássico (Engenharia de Software, Banco de Dados, Redes, Segurança e LGPD) e adicionou um framework inédito que nunca foi cobrado pela banca. Qual conduta maximiza a pontuação final do candidato?',
    questionOptions: [
      {
        letra: 'A',
        texto: 'Suspender as revisões das matérias centrais por três semanas para assistir a um curso completo de 80 horas sobre o framework inédito.',
        correta: false,
        explicacao:
          'Incorreta. Sacrificar a revisão das matérias centrais por um tópico inédito costuma custar muito mais pontos no núcleo duro do que os poucos itens que o tema novo trará.',
      },
      {
        letra: 'B',
        texto: 'Reler integralmente todos os PDFs teóricos do início ao fim, evitando fazer simulados cronometrados para não gerar ansiedade.',
        correta: false,
        explicacao:
          'Incorreta. Releitura passiva de materiais extensos tem baixa retenção na reta final, e deixar de treinar gestão de tempo em simulados aumenta o risco de não concluir a prova.',
      },
      {
        letra: 'C',
        texto: 'Priorizar revisões pelo caderno de erros, lei seca de LGPD, simulados cronometrados e estudar apenas os fundamentos e documentação resumida do tópico inédito.',
        correta: true,
        explicacao:
          'Correta! Essa abordagem protege os pontos do núcleo duro via revisão ativa e caderno de erros, ajusta o ritmo de prova e aborda o tema inédito com pragmatismo.',
      },
      {
        letra: 'D',
        texto: 'Registrar no caderno de erros apenas as questões que errou, ignorando completamente as questões acertadas no chute durante os simulados.',
        correta: false,
        explicacao:
          'Incorreta. Acertar no chute mascara uma lacuna real de conhecimento; no dia da prova a sorte pode não se repetir, por isso chutes também entram no caderno de erros.',
      },
    ],
    conclusionText:
      'Transforme seu caderno de erros em revisão ativa diária de 15 minutos: crie flashcards personalizados das suas lacunas e treine digitação técnica para fixar sem releitura passiva.',
    relatedSlugs: [
      'por-onde-comecar-concursos-ti',
      'nucleo-duro-ti-disciplinas-maior-peso',
      'itil4-cadeia-de-valor',
    ],
    seo: {
      title: 'Revisão, Caderno de Erros e Reta Final para Concursos de TI',
      description:
        'Aprenda a usar caderno de erros em 1 linha, revisões espaçadas de 15 minutos e simulados cronometrados para transformar teoria em pontos na prova de TI.',
      keywords: [
        'caderno de erros concurso ti',
        'revisao espacada concursos ti',
        'reta final pos edital ti',
        'simulados cronometrados concurso',
        'como revisar para concurso de ti',
      ],
    },
  },
];

export const getBlogArticleBySlug = (slug: string): BlogArticle | undefined =>
  BLOG_ARTICLES.find((article) => article.slug === slug);
