import imgHashArvore from '../assets/images/blog_hash_arvore_1796239526552.jpg';
import imgLgpdPrincipios from '../assets/images/blog_lgpd_principios_1796239525760.jpg';
import imgGofPadroes from '../assets/images/blog_gof_padroes_1796239527972.jpg';
import imgJavaCollections from '../assets/images/blog_java_collections_1796239531688.jpg';
import imgItil4Valor from '../assets/images/blog_itil4_valor_1796239532501.jpg';
import imgPythonExcecoes from '../assets/images/blog_python_excecoes_1796239530422.jpg';
import imgEstrategiaCiclo from '../assets/images/blog_estrategia_ciclo_1796262132843.jpg';
import imgNucleoDuroTi from '../assets/images/blog_nucleo_duro_ti_1796262135358.jpg';
import imgRevisaoRetaFinal from '../assets/images/blog_revisao_reta_final_1796262136435.jpg';
import imgNormalizacaoBd from '../assets/images/blog_normalizacao_bd_1796417526211.jpg';
import imgAcidIsolamento from '../assets/images/blog_acid_isolamento_1796417525208.jpg';
import imgIso27002 from '../assets/images/blog_iso_27002_1796417527751.jpg';
import imgCriptografiaChaves from '../assets/images/blog_criptografia_chaves_1796417526059.jpg';
import imgCobit2019 from '../assets/images/blog_cobit_2019_1796417526371.jpg';
import imgOsiTcpIp from '../assets/images/blog_osi_tcpip_1796417526983.jpg';
import imgMensageriaExchanges from '../assets/images/blog_mensageria_exchanges_1796517243706.jpg';
import imgBlockchainConcursos from '../assets/images/blog_blockchain_concursos_1796517243594.jpg';
import imgCloudModelosServico from '../assets/images/blog_cloud_modelos_servico_1796518052016.jpg';
import imgHtmlCssBootstrap from '../assets/images/blog_html_css_bootstrap_1796559169021.jpg';
import imgJavascriptDomAsync from '../assets/images/blog_javascript_dom_async_1796559170218.jpg';

export const BLOG_AUTHOR = {
  name: 'Eduardo Lessa',
  role: 'Engenheiro de Software & Especialista em Concursos de TI',
  bio: 'Engenheiro de Software dedicado à arquitetura de sistemas, bancos de dados, segurança da informação e metodologias de estudo ativo para concursos públicos de TI (FGV, Cebraspe e Cesgranrio).',
};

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
  publishedAt?: string;
  updatedAt?: string;
  title: string;
  cardMacete: string;
  articleMacete: string;
  image: string;
  imageAlt: string;
  introHeading: string;
  introParagraphs: string[];
  explanationParagraphs?: string[];
  sections?: BlogArticleSection[];
  animatedGif?: {
    src: string;
    alt: string;
    title: string;
    caption: string;
    width: number;
    height: number;
  };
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
  {
    slug: 'normalizacao-banco-de-dados-1fn-2fn-3fn',
    category: 'bd',
    readingTime: '6 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    title: 'Normalização de Banco de Dados (1FN, 2FN, 3FN e BCNF) sem mistério',
    cardMacete: '1FN = atômico / 2FN = sem parcial / 3FN = sem transitiva',
    articleMacete: '1FN = só valores atômicos / 2FN = depende da chave TODA / 3FN = depende SÓ da chave (sem transitiva)',
    image: imgNormalizacaoBd,
    imageAlt:
      'Ilustração flat design de tabelas relacionais conectadas por chaves primárias ilustrando normalização de banco de dados',
    introHeading: 'Por que normalização cai em quase toda prova de Banco de Dados',
    introParagraphs: [
      'A normalização de bancos de dados relacionais é um dos temas com maior taxa de cobrança em concursos para Analista de TI, Auditor Fiscal e Desenvolvedor. O motivo é simples: as bancas conseguem avaliar, em uma única tabela de 4 colunas, se o candidato entende redundância, anomalias de inserção/atualização/exclusão e dependências funcionais.',
      'O erro mais frequente na prova é tentar decorar definições acadêmicas longas e travar quando a FGV ou o Cebraspe apresentam uma tabela real (como Pedido, Matrícula ou NotaFiscal) perguntando qual forma normal foi violada. A boa notícia é que existe um filtro sequencial de três perguntas rápidas que resolve quase todas as questões.',
    ],
    sections: [
      {
        heading: 'O teste rápido das 3 Formas Normais + BCNF',
        paragraphs: [
          'Lembre que as formas normais são cumulativas: para uma tabela estar na 3FN, ela obrigatoriamente já precisa respeitar a 1FN e a 2FN. Na hora da prova, verifique sempre na ordem:',
        ],
        bullets: [
          {
            label: '1ª Forma Normal (1FN — Atomicidade)',
            text: 'Cada célula da tabela deve guardar apenas um valor indivisível (atômico). Se uma coluna "Telefones" guarda "21-9999, 21-8888" ou existe um grupo repetitivo ("Tel1, Tel2, Tel3"), a 1FN foi violada.',
          },
          {
            label: '2ª Forma Normal (2FN — Sem Dependência Parcial)',
            text: 'Só faz sentido verificar violação da 2FN quando a chave primária é COMPOSTA (ex: ID_Pedido + ID_Produto). Se um atributo não-chave depende apenas de parte dessa chave (como Nome_Produto dependendo só de ID_Produto), há dependência parcial e violação da 2FN.',
          },
          {
            label: '3ª Forma Normal (3FN — Sem Dependência Transitiva)',
            text: 'Nenhum atributo não-chave pode depender de outro atributo não-chave. Exemplo clássico: na tabela Servidor(Matricula, Cod_Cargo, Nome_Cargo), Nome_Cargo depende de Cod_Cargo (que não é chave). Isso é dependência transitiva e viola a 3FN.',
          },
          {
            label: 'Forma Normal de Boyce-Codd (BCNF)',
            text: 'É um refinamento mais rígido da 3FN: todo determinante (lado esquerdo de uma dependência funcional não trivial) precisa ser uma superchave (ou chave candidata).',
          },
        ],
      },
      {
        heading: 'Quando desnormalizar cai na prova',
        paragraphs: [
          'Cebraspe e FGV também cobram o outro lado da moeda: normalizar reduz redundância e protege contra anomalias de escrita (ideal em sistemas transacionais OLTP), mas aumenta a quantidade de JOINs nas consultas. Por isso, em Data Warehouses (OLAP), é comum desnormalizar propositalmente — como ocorre no Esquema Estrela (Star Schema) — para acelerar leituras analíticas.',
        ],
      },
    ],
    tableTitle: 'Resumo comparativo: 1FN, 2FN, 3FN e BCNF para revisão rápida',
    tableHeaders: ['Forma Normal', 'O que elimina', 'Pergunta-chave na prova', 'Exemplo clássico de violação'],
    tableRows: [
      [
        '1FN',
        'Atributos multivalorados, compostos e grupos repetitivos.',
        'Todos os campos guardam um único valor atômico?',
        'Coluna "Habilidades" armazenando "Java, Python, SQL" na mesma célula.',
      ],
      [
        '2FN',
        'Dependência funcional parcial (exige estar na 1FN).',
        'A chave é composta e algum campo depende só de parte dela?',
        'ItemPedido(ID_Pedido, ID_Prod, Nome_Prod): Nome_Prod depende só de ID_Prod.',
      ],
      [
        '3FN',
        'Dependência funcional transitiva (exige estar na 2FN).',
        'Um campo não-chave determina outro campo não-chave?',
        'Cliente(CPF, CEP, Cidade): Cidade depende de CEP, e não diretamente do CPF.',
      ],
      [
        'BCNF',
        'Determinantes que não sejam superchaves (versão mais restrita da 3FN).',
        'Em toda dependência X -> Y não trivial, X é superchave?',
        'Tabela com múltiplas chaves candidatas sobrepostas onde um atributo não-chave determina parte de uma chave.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Modelagem & Normalização',
    questionStatement:
      'Considere a relação Emprestimo(ID_Emprestimo, CPF_Servidor, Nome_Servidor, Data_Retirada), cuja chave primária é exclusivamente o atributo simples ID_Emprestimo. Todos os atributos possuem valores atômicos e cada CPF_Servidor identifica unicamente um Nome_Servidor. Sobre o nível de normalização dessa tabela, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'A tabela viola a 1ª Forma Normal (1FN), pois possui um atributo identificador numérico junto a campos textuais.',
        correta: false,
        explicacao:
          'Incorreta. A 1FN exige apenas valores atômicos (sem atributos multivalorados ou grupos repetitivos), o que o enunciado confirma estar atendido.',
      },
      {
        letra: 'B',
        texto: 'A tabela viola a 2ª Forma Normal (2FN), pois Nome_Servidor possui dependência funcional parcial em relação à chave primária.',
        correta: false,
        explicacao:
          'Incorreta! Pegadinha clássica: a chave primária é SIMPLES (apenas ID_Emprestimo). Toda tabela em 1FN com chave primária simples já está automaticamente na 2FN, pois não existe dependência parcial sem chave composta.',
      },
      {
        letra: 'C',
        texto: 'A tabela está na 2ª Forma Normal (2FN), mas viola a 3ª Forma Normal (3FN) devido à dependência transitiva entre ID_Emprestimo -> CPF_Servidor -> Nome_Servidor.',
        correta: true,
        explicacao:
          'Correta! Como a chave é simples e os valores são atômicos, ela atende à 1FN e à 2FN; porém Nome_Servidor depende de CPF_Servidor (um atributo não-chave), caracterizando dependência transitiva e violação da 3FN.',
      },
      {
        letra: 'D',
        texto: 'A tabela já está na Forma Normal de Boyce-Codd (BCNF), pois cada empréstimo tem apenas um identificador único.',
        correta: false,
        explicacao:
          'Incorreta. Como viola a 3FN (CPF_Servidor determina Nome_Servidor sem ser superchave), ela tampouco atende à BCNF.',
      },
    ],
    conclusionText:
      'Antes de marcar 2FN na prova, cheque se a chave primária é composta. Chave simples em 1FN já está na 2FN; se um campo não-chave determina outro, o erro é na 3FN.',
    relatedSlugs: [
      'hash-vs-arvore-b-mais',
      'propriedades-acid-niveis-isolamento-sql',
      'nucleo-duro-ti-disciplinas-maior-peso',
    ],
    seo: {
      title: 'Normalização de Banco de Dados (1FN, 2FN, 3FN e BCNF) | Resumo',
      description:
        'Domine 1FN, 2FN, 3FN e BCNF para concursos de TI com macete rápido, tabela comparativa e questão comentada estilo FGV sobre dependência transitiva.',
      keywords: [
        'normalizacao banco de dados concurso',
        '1fn 2fn 3fn bcnf resumo',
        'dependencia parcial e transitiva',
        'banco de dados fgv cebraspe',
        'formas normais sql concurso ti',
      ],
    },
  },
  {
    slug: 'propriedades-acid-niveis-isolamento-sql',
    category: 'bd',
    readingTime: '6 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    title: 'Transações ACID e Níveis de Isolamento SQL: guia de prova',
    cardMacete: 'Dirty → Non-Repeatable → Phantom',
    articleMacete: 'ACID garante integridade; na escada ANSI SQL, cada nível bloqueia mais 1 fenômeno (Leitura Suja → Não Repetível → Fantasma)',
    image: imgAcidIsolamento,
    imageAlt:
      'Ilustração flat design de banco de dados protegido por cadeados e ícones atômicos representando transações ACID',
    introHeading: 'Onde as bancas derrubam candidatos em transações SQL',
    introParagraphs: [
      'Quase todo concurseiro de TI conhece de cor o significado da sigla ACID (Atomicidade, Consistência, Isolamento e Durabilidade). Justamente por isso, FGV, Cebraspe e Cesgranrio foram além: hoje as questões cobram qual módulo do SGBD garante cada propriedade e, principalmente, qual nível de isolamento ANSI SQL bloqueia leitura suja, leitura não repetível e leitura fantasma.',
      'Visualizar os níveis de isolamento como uma escada de quatro degraus resolve o assunto de uma vez por todas: quanto mais alto você sobe na escada, maior a consistência e menor a concorrência (mais bloqueios e menor desempenho em paralelo).',
    ],
    sections: [
      {
        heading: 'As 4 propriedades ACID sem confusão',
        paragraphs: [
          'Use o exemplo clássico de uma transferência bancária de R$ 500 da conta A para a conta B para nunca inverter Atomicidade e Durabilidade:',
        ],
        bullets: [
          {
            label: 'Atomicidade ("tudo ou nada")',
            text: 'Ou o débito em A e o crédito em B acontecem juntos, ou a transação sofre ROLLBACK completo em caso de falha. Garantida pelo gerenciador de recuperação/transações via log (UNDO).',
          },
          {
            label: 'Consistência',
            text: 'A transação leva o banco de um estado válido a outro estado válido, respeitando restrições de integridade (chaves, CHECK, triggers e regras de negócio).',
          },
          {
            label: 'Isolamento',
            text: 'Transações concorrentes não devem interferir indevidamente umas nas outras, produzindo resultado equivalente a uma execução serial. Garantido pelo controle de concorrência (locks / MVCC).',
          },
          {
            label: 'Durabilidade',
            text: 'Após o COMMIT confirmado, as alterações persistem permanentemente mesmo que falte energia ou o servidor reinicie logo em seguida (log REDO / write-ahead logging).',
          },
        ],
      },
      {
        heading: 'Os 3 fenômenos de concorrência do padrão ANSI SQL',
        paragraphs: [
          'Antes de decorar a tabela de isolamento, entenda a diferença exata entre os três problemas de leitura concorrente:',
        ],
        bullets: [
          {
            label: 'Leitura Suja (Dirty Read)',
            text: 'Uma transação lê dados modificados por outra transação que ainda NÃO fez COMMIT (e pode sofrer ROLLBACK depois).',
          },
          {
            label: 'Leitura Não Repetível (Non-Repeatable Read)',
            text: 'A mesma transação lê a mesma linha duas vezes e encontra valores diferentes porque outra transação alterou (UPDATE) ou apagou (DELETE) aquela linha e fez COMMIT no intervalo.',
          },
          {
            label: 'Leitura Fantasma (Phantom Read)',
            text: 'A mesma transação executa duas vezes uma consulta com filtro (ex: WHERE salario > 10000) e aparecem novas linhas inseridas (INSERT com COMMIT) por outra transação no meio do caminho.',
          },
        ],
      },
    ],
    tableTitle: 'Escada dos 4 Níveis de Isolamento ANSI SQL',
    tableHeaders: ['Nível de Isolamento', 'Leitura Suja', 'Leitura Não Repetível', 'Leitura Fantasma'],
    tableRows: [
      ['1. READ UNCOMMITTED', 'Pode ocorrer', 'Pode ocorrer', 'Pode ocorrer'],
      ['2. READ COMMITTED', 'Bloqueada', 'Pode ocorrer', 'Pode ocorrer'],
      ['3. REPEATABLE READ', 'Bloqueada', 'Bloqueada', 'Pode ocorrer (no padrão ANSI)'],
      ['4. SERIALIZABLE', 'Bloqueada', 'Bloqueada', 'Bloqueada'],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo Cebraspe / FGV · Transações SQL',
    questionStatement:
      'Em um SGBD relacional compatível com o padrão ANSI SQL-92, uma aplicação financeira precisa impedir que transações leiam alterações ainda não confirmadas (dirty read) e também garantir que, ao ler um mesmo registro duas vezes dentro da mesma transação, o valor não mude por UPDATE concorrente (non-repeatable read), aceitando ainda eventual risco de linhas fantasmas para preservar melhor concorrência. O nível de isolamento mínimo que atende exatamente a esse requisito é:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'READ UNCOMMITTED.',
        correta: false,
        explicacao:
          'Incorreta. READ UNCOMMITTED é o nível mais permissivo e permite os três fenômenos, inclusive leitura suja.',
      },
      {
        letra: 'B',
        texto: 'READ COMMITTED.',
        correta: false,
        explicacao:
          'Incorreta. READ COMMITTED bloqueia apenas a leitura suja, mas ainda permite leitura não repetível e leitura fantasma.',
      },
      {
        letra: 'C',
        texto: 'REPEATABLE READ.',
        correta: true,
        explicacao:
          'Correta! Na escada ANSI SQL, REPEATABLE READ bloqueia leitura suja e leitura não repetível, sendo o nível mínimo exato antes de SERIALIZABLE.',
      },
      {
        letra: 'D',
        texto: 'SERIALIZABLE.',
        correta: false,
        explicacao:
          'Incorreta porque o enunciado pede o nível MÍNIMO que ainda aceita linhas fantasmas para preservar melhor concorrência; SERIALIZABLE bloqueia também fantasmas com maior custo de concorrência.',
      },
    ],
    conclusionText:
      'Desenhou a escada mental (Uncommitted -> Committed -> Repeatable -> Serializable) eliminando um fenômeno por degrau? Você acerta qualquer questão de isolamento SQL.',
    relatedSlugs: [
      'normalizacao-banco-de-dados-1fn-2fn-3fn',
      'hash-vs-arvore-b-mais',
      'nucleo-duro-ti-disciplinas-maior-peso',
    ],
    seo: {
      title: 'ACID e Níveis de Isolamento SQL: Tabela e Macete para Provas',
      description:
        'Domine propriedades ACID, dirty read, non-repeatable read, phantom read e a tabela ANSI SQL de níveis de isolamento para concursos de TI.',
      keywords: [
        'propriedades acid concurso',
        'niveis de isolamento sql',
        'dirty read phantom read resumo',
        'read committed repeatable read serializable',
        'banco de dados transacoes fgv cebraspe',
      ],
    },
  },
  {
    slug: 'iso-27002-2022-4-temas-93-controles',
    category: 'lgpd',
    readingTime: '6 min de leitura',
    level: 'Básico',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    title: 'ISO/IEC 27002:2022 em concursos: os 4 temas e 93 controles',
    cardMacete: '4 temas (OPFT) e 93 controles (11 novos)',
    articleMacete: 'ISO 27002:2022 = 4 temas (Organizacionais, Pessoas, Físicos e Tecnológicos) + 93 controles (11 novos) + 5 atributos',
    image: imgIso27002,
    imageAlt:
      'Ilustração flat design de escudo azul dividido em quatro quadrantes representando os quatro temas da ISO 27002:2022',
    introHeading: 'A mudança da ISO 27002 que virou questão obrigatória',
    introParagraphs: [
      'Se você estudou por apostilas antigas, cuidado redobrado: a versão 2013 da norma ABNT NBR ISO/IEC 27002 possuía 14 seções e 114 controles. Com a atualização de 2022, a estrutura foi completamente reorganizada para apenas 4 grandes temas e 93 controles — e as bancas adoram testar quem ficou preso aos números antigos.',
      'Outro detalhe crucial para provas de Segurança da Informação é não confundir a ISO/IEC 27001 com a ISO/IEC 27002: a 27001 define os requisitos certificáveis de um Sistema de Gestão de Segurança da Informação (SGSI), enquanto a 27002 é um código de prática (guia de referência de controles) — logo, uma organização se certifica na 27001, e não na 27002.',
    ],
    sections: [
      {
        heading: 'Os 4 temas da ISO/IEC 27002:2022 (OPFT)',
        paragraphs: [
          'Memorize a sigla OPFT junto com a distribuição exata dos 93 controles (sendo 11 controles novos, como Inteligência de Ameaças, Segurança da Informação para Uso de Serviços em Nuvem, Mascaramento de Dados e Codificação Segura):',
        ],
        bullets: [
          {
            label: 'Controles Organizacionais (Seção 5 — 37 controles)',
            text: 'Maior bloco da norma. Cobre políticas de segurança, papéis e responsabilidades, gestão de ativos, inteligência de ameaças, uso seguro de nuvem e gestão de incidentes.',
          },
          {
            label: 'Controles de Pessoas (Seção 6 — 8 controles)',
            text: 'Menor bloco da norma. Trata de seleção pré-contratação, conscientização e treinamento, processo disciplinar e trabalho remoto.',
          },
          {
            label: 'Controles Físicos (Seção 7 — 14 controles)',
            text: 'Abrange perímetros de segurança física, monitoramento físico, proteção contra ameaças ambientais, cabeamento e descarte seguro de equipamentos.',
          },
          {
            label: 'Controles Tecnológicos (Seção 8 — 34 controles)',
            text: 'Reúne dispositivos de usuário final, privilégios de acesso, proteção contra malware, gestão de vulnerabilidades técnicas, backup, registro de logs, criptografia, mascaramento de dados e codificação segura.',
          },
        ],
      },
      {
        heading: 'Novidade de prova: os 5 atributos de classificação',
        paragraphs: [
          'Além dos 4 temas, a ISO 27002:2022 introduziu 5 atributos para filtrar e agrupar controles conforme a necessidade da organização: Tipo de Controle (Preventivo, Detectivo, Corretivo), Propriedades de Segurança da Informação (Confidencialidade, Integridade, Disponibilidade), Conceitos de Cibersegurança (Identificar, Proteger, Detectar, Responder, Recuperar), Capacidades Operacionais e Domínios de Segurança.',
        ],
      },
    ],
    tableTitle: 'Comparativo: ISO/IEC 27002:2013 vs ISO/IEC 27002:2022',
    tableHeaders: ['Aspecto', 'Versão 2013 (Antiga)', 'Versão 2022 (Atual)', 'Pegadinha de prova'],
    tableRows: [
      ['Estrutura principal', '14 seções (domínios)', '4 temas (OPFT)', 'Cebraspe afirma que a versão 2022 manteve 14 domínios (ERRADO).'],
      ['Total de controles', '114 controles', '93 controles (11 novos)', 'Não houve "eliminação" de segurança; vários controles foram fundidos.'],
      ['Atributos de filtragem', 'Não existiam', '5 atributos (Tipo, CID, Ciber, Operacional, Domínio)', 'Cobrança dos 3 tipos de controle: Preventivo, Detectivo e Corretivo.'],
      ['Certificação', 'Não certificável (guia)', 'Não certificável (guia)', 'Quem certifica o SGSI é a ISO/IEC 27001, nunca a 27002.'],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Segurança da Informação (ISO 27002:2022)',
    questionStatement:
      'A respeito da estrutura e finalidade da norma ABNT NBR ISO/IEC 27002:2022, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'A norma estabelece requisitos obrigatórios para auditoria e certificação formal de um Sistema de Gestão de Segurança da Informação (SGSI), substituindo a ISO/IEC 27001.',
        correta: false,
        explicacao:
          'Incorreta. A ISO/IEC 27002 é um guia de referência de controles e não é certificável; a norma de requisitos certificáveis do SGSI continua sendo a ISO/IEC 27001.',
      },
      {
        letra: 'B',
        texto: 'A versão 2022 reorganizou o catálogo em 4 temas (Organizacionais, Pessoas, Físicos e Tecnológicos), totalizando 93 controles e introduzindo atributos de classificação.',
        correta: true,
        explicacao:
          'Correta! Essa é exatamente a estrutura oficial da ISO/IEC 27002:2022: 4 temas (37 + 8 + 14 + 34 = 93 controles), incluindo 11 novos controles e 5 atributos.',
      },
      {
        letra: 'C',
        texto: 'Os controles de Pessoas concentram a maior parte da norma, com 37 controles, enquanto os controles Organizacionais possuem apenas 8 controles.',
        correta: false,
        explicacao:
          'Incorreta — os números foram invertidos! Organizacionais tem 37 controles (maior bloco) e Pessoas tem 8 controles (menor bloco).',
      },
      {
        letra: 'D',
        texto: 'O atributo "Tipo de Controle" classifica os controles exclusivamente em Públicos, Privados e Híbridos.',
        correta: false,
        explicacao:
          'Incorreta. Na ISO 27002:2022, o atributo Tipo de Controle classifica os controles em Preventivo, Detectivo e Corretivo.',
      },
    ],
    conclusionText:
      'Guardou OPFT (37 Organizacionais, 8 Pessoas, 14 Físicos, 34 Tecnológicos = 93 controles) e que certificação é na 27001? Esse é ponto rápido garantido na sua prova.',
    relatedSlugs: [
      '7-principios-da-lgpd',
      'criptografia-simetrica-assimetrica-assinatura-digital',
      'nucleo-duro-ti-disciplinas-maior-peso',
    ],
    seo: {
      title: 'ISO/IEC 27002:2022 para Concursos: 4 Temas e 93 Controles',
      description:
        'Resumo direto da ABNT NBR ISO/IEC 27002:2022 para concursos de TI: os 4 temas (OPFT), 93 controles, 5 atributos, tabela comparativa e questão estilo FGV.',
      keywords: [
        'iso 27002 2022 concurso',
        '4 temas 93 controles iso 27002',
        'diferenca iso 27001 e 27002',
        'seguranca da informacao fgv cebraspe',
        'atributos iso 27002 resumo',
      ],
    },
  },
  {
    slug: 'criptografia-simetrica-assimetrica-assinatura-digital',
    category: 'lgpd',
    readingTime: '6 min de leitura',
    level: 'Básico',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    title: 'Criptografia Simétrica, Assimétrica e Assinatura Digital para provas',
    cardMacete: 'Assinar = chave PRIVADA de quem envia',
    articleMacete: 'Confidencialidade = chave PÚBLICA do destinatário / Assinatura Digital = chave PRIVADA do remetente sobre o HASH',
    image: imgCriptografiaChaves,
    imageAlt:
      'Ilustração flat design de chaves criptográficas dourada e ciano ao lado de documento com selo de assinatura digital',
    introHeading: 'A troca de chaves que mais faz candidatos perderem pontos',
    introParagraphs: [
      'Criptografia e Assinatura Digital estão entre os temas mais recorrentes em provas de Segurança da Informação da FGV, Cebraspe e Cesgranrio. Quase toda questão gira em torno de uma única pegadinha: trocar a chave pública pela chave privada ou trocar o dono da chave (remetente vs destinatário).',
      'Se você fixar quem precisa manter o segredo em cada operação, nunca mais vai errar: para esconder o conteúdo de todo mundo menos de Maria (confidencialidade), cifre com a chave pública de Maria (só a privada dela abre). Para provar que foi João quem assinou (assinatura digital), João cifra o resumo hash com a chave privada dele (qualquer um confere com a pública de João).',
    ],
    sections: [
      {
        heading: 'Simétrica, Assimétrica e Hash: o papel de cada uma',
        paragraphs: [
          'Em sistemas reais como HTTPS/TLS e certificados ICP-Brasil, esses três mecanismos trabalham juntos porque cada um resolve um problema diferente:',
        ],
        bullets: [
          {
            label: 'Criptografia Simétrica (AES, 3DES, ChaCha20)',
            text: 'Usa a MESMA chave secreta para cifrar e decifrar. É muito rápida e ideal para grandes volumes de dados, mas exige um canal seguro para combinar/distribuir a chave.',
          },
          {
            label: 'Criptografia Assimétrica (RSA, ECC, Diffie-Hellman)',
            text: 'Usa um par matematicamente ligado: chave pública (divulgada livremente) e chave privada (guardada em sigilo). É mais lenta, mas resolve a distribuição de chaves e permite assinatura digital.',
          },
          {
            label: 'Função Hash (SHA-256, SHA-3)',
            text: 'Gera um resumo criptográfico de tamanho fixo em sentido único (irreversível). Serve para verificar INTEGRIDADE — qualquer bit alterado muda completamente o hash. Atenção: hash NÃO é criptografia reversível!',
          },
        ],
      },
      {
        heading: 'O que a Assinatura Digital garante (e o que NÃO garante)',
        paragraphs: [
          'A assinatura digital é criada aplicando a chave privada do remetente sobre o hash da mensagem. Ela garante exatamente três propriedades: Autenticidade (quem enviou), Integridade (não foi alterada) e Não Repúdio / Irretratabilidade (o autor não pode negar que assinou). Pegadinha campeã de prova: a assinatura digital, por si só, NÃO garante Confidencialidade — o documento pode trafegar legível, apenas assinado!',
        ],
      },
    ],
    tableTitle: 'Tabela de bolso: Simétrica vs Assimétrica vs Assinatura Digital',
    tableHeaders: ['Mecanismo', 'Chave usada', 'Principais algoritmos', 'Propriedades garantidas'],
    tableRows: [
      ['Criptografia Simétrica', '1 chave secreta compartilhada', 'AES, ChaCha20, 3DES', 'Confidencialidade com alto desempenho.'],
      ['Criptografia Assimétrica (Sigilo)', 'Pública do destinatário cifra; Privada do destinatário decifra', 'RSA, ECC (Curvas Elípticas)', 'Confidencialidade sem troca prévia de segredo.'],
      ['Função Hash', 'Nenhuma chave (unidirecional)', 'SHA-256, SHA-3 (MD5/SHA-1 obsoletos)', 'Integridade da mensagem.'],
      ['Assinatura Digital', 'Privada do remetente assina o hash; Pública do remetente verifica', 'RSA + SHA-256, ECDSA (ICP-Brasil)', 'Autenticidade, Integridade e Não Repúdio (NÃO sigilo).'],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Criptografia & ICP-Brasil',
    questionStatement:
      'Ana precisa enviar um parecer técnico oficial para Bruno garantindo que o documento seja autêntico, íntegro e que Ana não possa negar posteriormente sua autoria, sem exigir que o texto trafegue sigiloso. Para assinar digitalmente o parecer segundo o padrão de chaves públicas (ICP-Brasil), Ana deve:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'Cifrar o parecer inteiro com a chave pública de Bruno, garantindo assim autenticidade e não repúdio.',
        correta: false,
        explicacao:
          'Incorreta. Cifrar com a chave pública de Bruno garante confidencialidade para Bruno, mas qualquer pessoa conhece a chave pública dele — logo isso não prova que foi Ana quem enviou.',
      },
      {
        letra: 'B',
        texto: 'Calcular o resumo criptográfico (hash) do parecer e cifrar esse hash utilizando a sua própria chave privada (de Ana).',
        correta: true,
        explicacao:
          'Correta! Na assinatura digital, calcula-se o hash do documento e cifra-se esse resumo com a chave privada do remetente (Ana); Bruno validará usando a chave pública de Ana.',
      },
      {
        letra: 'C',
        texto: 'Aplicar o algoritmo simétrico AES sobre o parecer usando a chave privada de Bruno e enviar a chave em anexo.',
        correta: false,
        explicacao:
          'Incorreta. AES é simétrico (não usa par pública/privada), Ana jamais tem acesso à chave privada de Bruno e enviar chave secreta em anexo quebra toda a segurança.',
      },
      {
        letra: 'D',
        texto: 'Calcular o hash SHA-256 do parecer e cifrá-lo com a chave pública de Ana, impedindo que terceiros leiam o documento.',
        correta: false,
        explicacao:
          'Incorreta em dois pontos: assinatura usa a chave PRIVADA de Ana (não a pública) e assinatura digital não provê confidencialidade ao texto original.',
      },
    ],
    conclusionText:
      'Fixou a regra de ouro? Sigilo usa a pública de quem RECEBE; assinatura usa a privada de quem ENVIA sobre o hash — e assinatura sozinha não dá confidencialidade.',
    relatedSlugs: [
      'iso-27002-2022-4-temas-93-controles',
      '7-principios-da-lgpd',
      'modelo-osi-vs-tcp-ip-portas-protocolos',
    ],
    seo: {
      title: 'Criptografia Simétrica, Assimétrica e Assinatura Digital | Resumo',
      description:
        'Entenda AES, RSA, SHA-256 e assinatura digital (ICP-Brasil) sem confundir chave pública e privada com tabela comparativa e questão comentada.',
      keywords: [
        'criptografia simetrica e assimetrica concurso',
        'assinatura digital chave privada ou publica',
        'icp brasil concurso ti',
        'hash sha256 integridade',
        'seguranca da informacao fgv cebraspe',
      ],
    },
  },
  {
    slug: 'cobit-2019-governanca-vs-gestao-edm',
    category: 'itil',
    readingTime: '6 min de leitura',
    level: 'Básico',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    title: 'COBIT 2019: Governança vs Gestão e os 5 domínios que mais caem',
    cardMacete: 'EDM = Governança / APO, BAI, DSS, MEA = Gestão',
    articleMacete: 'COBIT 2019 tem 40 objetivos em 5 domínios: só EDM (5 objetivos) é Governança; APO, BAI, DSS e MEA (35 objetivos) são Gestão',
    image: imgCobit2019,
    imageAlt:
      'Ilustração flat design de engrenagem superior de governança EDM coordenando quatro engrenagens de gestão no COBIT 2019',
    introHeading: 'A distinção que resolve metade das questões de COBIT 2019',
    introParagraphs: [
      'Nas provas de Governança de TI para tribunais, órgãos de controle (TCU, CGU, TCEs) e bancos, o COBIT 2019 é presença constante ao lado do ITIL 4. O tema favorito absoluto dos examinadores é a separação clara entre Governança e Gestão — e saber exatamente qual dos 5 domínios pertence a cada lado.',
      'Também vale ficar atento à atualização de números entre o COBIT 5 e o COBIT 2019: o COBIT 5 tinha 37 processos e 5 princípios; já o COBIT 2019 expandiu para 40 objetivos de governança e gestão e separou os princípios em 6 princípios para um Sistema de Governança e 3 princípios para o Framework de Governança.',
    ],
    sections: [
      {
        heading: 'Governança vs Gestão no COBIT 2019',
        paragraphs: [
          'Enquanto a Governança (Conselho Diretor / Alta Administração) avalia necessidades das partes interessadas, direciona prioridades e monitora o desempenho, a Gestão (Diretoria Executiva) planeja, constrói, executa e monitora as atividades alinhadas à direção definida pela Governança:',
        ],
        bullets: [
          {
            label: 'EDM — Avaliar, Dirigir e Monitorar (5 objetivos — ÚNICO domínio de Governança)',
            text: 'Define o framework de governança, entrega de benefícios, otimização de riscos, otimização de recursos e engajamento das partes interessadas.',
          },
          {
            label: 'APO — Alinhar, Planejar e Organizar (14 objetivos — Gestão)',
            text: 'Cuida da estratégia, arquitetura corporativa, inovação, portfólio, orçamento, recursos humanos, riscos, segurança e dados.',
          },
          {
            label: 'BAI — Construir, Adquirir e Implementar (11 objetivos — Gestão)',
            text: 'Foca em programas, requisitos, construção de soluções, disponibilidade/capacidade, mudanças organizacionais, mudanças de TI e projetos.',
          },
          {
            label: 'DSS — Entregar, Servir e Suportar (6 objetivos — Gestão)',
            text: 'Concentra a operação diária, solicitações e incidentes, problemas, continuidade, serviços de segurança e controles de processos de negócio.',
          },
          {
            label: 'MEA — Monitorar, Avaliar e Analisar (4 objetivos — Gestão)',
            text: 'Trata do monitoramento de desempenho e conformidade, sistema de controle interno, conformidade externa e garantia (assurance).',
          },
        ],
      },
      {
        heading: 'Os 7 Componentes de um Sistema de Governança (antigos Habilitadores)',
        paragraphs: [
          'No COBIT 5 eles se chamavam "Habilitadores"; no COBIT 2019 passaram a se chamar Componentes de um Sistema de Governança — e continuam sendo 7: Processos; Estruturas Organizacionais; Princípios, Políticas e Frameworks; Informação; Cultura, Ética e Comportamento; Pessoas, Habilidades e Competências; e Serviços, Infraestrutura e Aplicações.',
        ],
      },
    ],
    tableTitle: 'Mapa dos 5 domínios e 40 objetivos do COBIT 2019',
    tableHeaders: ['Domínio', 'Escopo', 'Qtd. Objetivos', 'Foco principal'],
    tableRows: [
      ['EDM', 'Governança', '5 objetivos', 'Avaliar, Dirigir e Monitorar (Conselho Diretor).'],
      ['APO', 'Gestão', '14 objetivos', 'Alinhar, Planejar e Organizar estratégia, dados e segurança.'],
      ['BAI', 'Gestão', '11 objetivos', 'Construir, Adquirir e Implementar soluções, projetos e mudanças.'],
      ['DSS', 'Gestão', '6 objetivos', 'Entregar, Servir e Suportar operação, incidentes e continuidade.'],
      ['MEA', 'Gestão', '4 objetivos', 'Monitorar, Avaliar e Analisar conformidade e controles internos.'],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Governança de TI (COBIT 2019)',
    questionStatement:
      'De acordo com o modelo de referência do COBIT 2019, que organiza 40 objetivos de governança e gestão em cinco domínios, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'Os domínios EDM e MEA compõem conjuntamente a área de Governança, enquanto APO, BAI e DSS formam a área de Gestão.',
        correta: false,
        explicacao:
          'Incorreta! Essa é a pegadinha mais clássica do COBIT: MEA (Monitorar, Avaliar e Analisar) pertence à GESTÃO. Apenas EDM pertence à Governança.',
      },
      {
        letra: 'B',
        texto: 'O domínio EDM (Avaliar, Dirigir e Monitorar) é o único domínio de Governança, enquanto APO, BAI, DSS e MEA compõem os quatro domínios de Gestão.',
        correta: true,
        explicacao:
          'Correta! São 5 objetivos de Governança no domínio EDM e 35 objetivos de Gestão distribuídos em APO (14), BAI (11), DSS (6) e MEA (4), totalizando 40 objetivos.',
      },
      {
        letra: 'C',
        texto: 'O COBIT 2019 reduziu o total de objetivos de governança e gestão de 40 para 37, eliminando o domínio de continuidade de serviços.',
        correta: false,
        explicacao:
          'Incorreta — foi exatamente o oposto! O COBIT 5 tinha 37 processos e o COBIT 2019 ampliou para 40 objetivos (adicionando dados, projetos gerenciados e garantia).',
      },
      {
        letra: 'D',
        texto: 'No COBIT 2019, a gestão de incidentes e problemas de serviço em produção concentra-se no domínio BAI.',
        correta: false,
        explicacao:
          'Incorreta. Operação diária, solicitações de serviço, incidentes e problemas pertencem ao domínio DSS (Entregar, Servir e Suportar).',
      },
    ],
    conclusionText:
      'Nunca caia na pegadinha do MEA: só EDM é Governança. APO, BAI, DSS e MEA formam os 4 domínios de Gestão, somando 40 objetivos no COBIT 2019.',
    relatedSlugs: [
      'itil4-cadeia-de-valor',
      'iso-27002-2022-4-temas-93-controles',
      'nucleo-duro-ti-disciplinas-maior-peso',
    ],
    seo: {
      title: 'COBIT 2019 para Concursos: Governança (EDM) vs Gestão e Domínios',
      description:
        'Domine os 5 domínios (EDM, APO, BAI, DSS, MEA), os 40 objetivos e os 7 componentes do COBIT 2019 com tabela resumo e questão comentada estilo FGV.',
      keywords: [
        'cobit 2019 concurso ti',
        'edm apo bai dss mea resumo',
        'governanca vs gestao cobit 2019',
        '40 objetivos cobit 2019',
        'governanca de ti fgv cebraspe',
      ],
    },
  },
  {
    slug: 'modelo-osi-vs-tcp-ip-portas-protocolos',
    category: 'bd',
    readingTime: '6 min de leitura',
    level: 'Básico',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    title: 'Modelo OSI vs TCP/IP e portas essenciais em provas de TI',
    cardMacete: 'HTTP 80 · HTTPS 443 · DNS 53 · SSH 22',
    articleMacete: 'OSI = 7 camadas (F-E-R-T-S-A-A) / TCP-IP = 4 camadas (Acesso, Internet, Transporte, Aplicação) / TCP = confiável · UDP = rápido',
    image: imgOsiTcpIp,
    imageAlt:
      'Ilustração flat design comparando a pilha de 7 camadas do Modelo OSI e as 4 camadas da arquitetura TCP/IP',
    introHeading: 'Por que camadas, protocolos e portas são questão certa em Redes',
    introParagraphs: [
      'Em Redes de Computadores para concursos públicos, duas perguntas aparecem repetidamente em praticamente todos os editais de Analista e Técnico em TI: em qual camada do modelo OSI (ou TCP/IP) atua determinado protocolo ou equipamento, e qual porta padrão e protocolo de transporte (TCP ou UDP) cada serviço utiliza.',
      'A boa notícia é que você não precisa decorar centenas de RFCs para gabaritar essas questões. Dominar o mapeamento entre as 7 camadas do OSI e as 4 camadas do TCP/IP, a diferença entre TCP e UDP e uma lista enxuta de 10 protocolos com suas portas padrão cobre a grande maioria das cobranças.',
    ],
    sections: [
      {
        heading: 'Mapeamento OSI (7 camadas) ↔ TCP/IP (4 camadas)',
        paragraphs: [
          'De baixo para cima, lembre que o TCP/IP agrupa as duas camadas inferiores do OSI em uma só (Acesso à Rede) e as três camadas superiores em Aplicação:',
        ],
        bullets: [
          {
            label: 'Camada 1 (Física) + Camada 2 (Enlace) ↔ Acesso à Rede (TCP/IP)',
            text: 'Física trabalha com bits (cabos, hubs, repetidores). Enlace trabalha com quadros/frames e endereço MAC (Ethernet, Wi-Fi 802.11, switches Layer 2, ARP).',
          },
          {
            label: 'Camada 3 (Rede) ↔ Internet (TCP/IP)',
            text: 'Trabalha com pacotes/datagramas, endereçamento lógico IP (IPv4/IPv6) e roteamento (roteadores, ICMP, OSPF, BGP).',
          },
          {
            label: 'Camada 4 (Transporte) ↔ Transporte (TCP/IP)',
            text: 'Comunicação fim a fim entre processos por portas: TCP (orientado à conexão, confiável, controle de fluxo e congestionamento, handshake em 3 vias) e UDP (sem conexão, menor sobrecarga, ideal para DNS, DHCP, streaming e VoIP).',
          },
          {
            label: 'Camadas 5 (Sessão), 6 (Apresentação) e 7 (Aplicação) ↔ Aplicação (TCP/IP)',
            text: 'Onde operam os protocolos voltados ao usuário e serviços: HTTP/HTTPS, DNS, DHCP, SMTP, IMAP, POP3, SSH, FTP e SNMP.',
          },
        ],
      },
      {
        heading: 'Pegadinhas clássicas de protocolos e portas',
        paragraphs: [
          'Fique alerta a três trocas clássicas em provas da FGV e do Cebraspe: primeiro, SMTP (porta 25/587) serve para ENVIAR e-mails, enquanto POP3 (110) e IMAP (143) servem para RECEBER/acessar mensagens. Segundo, DNS usa principalmente UDP na porta 53 para consultas rápidas, mas recorre a TCP na porta 53 para transferências de zona e respostas grandes. Terceiro, SNMP (gerência de rede, portas 161/162) roda sobre UDP, e não sobre TCP.',
        ],
      },
    ],
    tableTitle: 'Protocolos, transporte e portas padrão que mais caem',
    tableHeaders: ['Protocolo', 'Transporte', 'Porta padrão', 'Função principal'],
    tableRows: [
      ['HTTP / HTTPS', 'TCP', '80 / 443', 'Navegação web (HTTPS adiciona criptografia TLS/SSL).'],
      ['SSH / Telnet', 'TCP', '22 / 23', 'Acesso remoto por terminal (SSH é cifrado; Telnet é texto puro).'],
      ['DNS', 'UDP (e TCP)', '53', 'Resolução de nomes de domínio para endereços IP.'],
      ['DHCP', 'UDP', '67 (serv) / 68 (cli)', 'Atribuição dinâmica automática de IP, máscara, gateway e DNS.'],
      ['SMTP / POP3 / IMAP', 'TCP', '25 / 110 / 143', 'Envio de e-mail (SMTP) e recebimento/sincronização (POP3/IMAP).'],
      ['FTP / SNMP', 'TCP / UDP', '20-21 / 161-162', 'Transferência de arquivos (FTP) e gerenciamento de ativos de rede (SNMP).'],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Redes de Computadores',
    questionStatement:
      'Um administrador de redes está configurando regras de firewall para liberar serviços essenciais em um órgão público. Considerando a arquitetura TCP/IP e o comportamento padrão dos protocolos, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto: 'O protocolo SMTP atua na camada de Transporte e utiliza a porta 110 para permitir que clientes baixem mensagens de suas caixas postais.',
        correta: false,
        explicacao:
          'Incorreta em tudo: SMTP é protocolo da camada de Aplicação voltado ao ENVIO de e-mails (porta 25/587); baixar mensagens na porta 110 é função do POP3.',
      },
      {
        letra: 'B',
        texto: 'O protocolo SSH opera na camada de Aplicação sobre TCP (porta padrão 22), oferecendo acesso remoto autenticado e criptografado em substituição ao Telnet.',
        correta: true,
        explicacao:
          'Correta! SSH utiliza TCP porta 22 com criptografia de ponta a ponta, substituindo o antigo Telnet (porta 23), que trafegava credenciais em texto claro.',
      },
      {
        letra: 'C',
        texto: 'O protocolo ICMP (usado no comando ping) opera na camada de Transporte sobre UDP para garantir entrega ordenada de pacotes entre aplicações.',
        correta: false,
        explicacao:
          'Incorreta. ICMP pertence à camada de Rede/Internet (junto ao IP) para mensagens de diagnóstico e erro — e UDP tampouco garante entrega ordenada.',
      },
      {
        letra: 'D',
        texto: 'Switches tradicionais de camada 2 encaminham quadros baseando-se exclusivamente em endereços IP de destino, dispensando tabelas de endereços MAC.',
        correta: false,
        explicacao:
          'Incorreta. Switches de camada 2 (Enlace) tomam decisões de encaminhamento usando endereços físicos MAC; encaminhamento por endereço lógico IP é papel do roteador (camada 3).',
      },
    ],
    conclusionText:
      'Revisou as 7 camadas do OSI, as 4 do TCP/IP e a tabela de portas padrão? Agora pratique na Digitação e nos Flashcards para memorizar sem hesitar.',
    relatedSlugs: [
      'criptografia-simetrica-assimetrica-assinatura-digital',
      'hash-vs-arvore-b-mais',
      'nucleo-duro-ti-disciplinas-maior-peso',
    ],
    seo: {
      title: 'Modelo OSI vs TCP/IP e Portas Essenciais para Concursos de TI',
      description:
        'Compare as 7 camadas do Modelo OSI e 4 do TCP/IP, revise TCP vs UDP e memorize as portas padrão (HTTP, HTTPS, SSH, DNS, DHCP, SMTP) para provas.',
      keywords: [
        'modelo osi vs tcp ip concurso',
        'portas protocolos redes concurso ti',
        'tcp vs udp resumo',
        'http https ssh dns smtp portas',
        'redes de computadores fgv cebraspe',
      ],
    },
  },
  {
    slug: 'mensageria-tipos-de-exchange-filas',
    category: 'code',
    readingTime: '7 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    title: 'Mensageria e Tipos de Exchange: Direct, Fanout, Topic e Headers',
    cardMacete: 'Direct = exata / Fanout = broadcast / Topic = curingas (* e #)',
    articleMacete:
      'Direct = chave exata · Fanout = todas as filas (broadcast) · Topic = * (1 palavra) e # (0 ou mais) · Headers = cabeçalho (all/any)',
    image: imgMensageriaExchanges,
    imageAlt:
      'Ilustração flat design de hub broker de mensageria roteando envelopes para múltiplas filas de processamento assíncrono',
    introHeading: 'Por que mensageria e Exchanges caem tanto em provas de TI',
    introParagraphs: [
      'Com a consolidação da arquitetura de microsserviços e sistemas orientados a eventos em órgãos públicos, bancos e empresas estatais (como Serpro, Dataprev, Banco do Brasil, Caixa e tribunais), mensageria assíncrona virou assunto recorrente em provas da FGV, Cebraspe e Cesgranrio. Em vez de fazer um serviço chamar outro diretamente via HTTP síncrono e derrubar tudo se houver lentidão, o produtor publica uma mensagem em um broker (como RabbitMQ ou Apache Kafka) e segue seu fluxo com baixo acoplamento e tolerância a picos de tráfego.',
      'A primeira pegadinha clássica sobre o protocolo AMQP (base do RabbitMQ) é justamente o papel do Exchange: o produtor NUNCA envia mensagens diretamente para uma fila. Ele envia a mensagem para um Exchange, que consulta suas regras de vinculação (bindings) para decidir para qual fila — ou para quantas filas — aquela mensagem será roteada.',
    ],
    sections: [
      {
        heading: 'Os 4 tipos de Exchange no AMQP e onde cada um é aplicado',
        paragraphs: [
          'As bancas adoram descrever um cenário corporativo real (envio de notificações, filtragem de logs, roteamento por múltiplos atributos) e perguntar qual tipo de Exchange resolve o problema com menor complexidade. Entenda os quatro modelos essenciais:',
        ],
        bullets: [
          {
            label: 'Direct Exchange (Roteamento por chave exata)',
            text: 'Encaminha a mensagem somente para as filas cuja binding key seja 100% idêntica à routing key informada pelo produtor. É aplicado quando cada evento precisa ir para um destino específico e bem definido — por exemplo, separar processamento de pagamentos por modalidade (pagamento.pix, pagamento.boleto) ou enviar logs críticos (nivel.erro) para uma fila exclusiva de alertas.',
          },
          {
            label: 'Fanout Exchange (Broadcast / Publish-Subscribe puro)',
            text: 'Ignora completamente a routing key e replica uma cópia da mensagem para TODAS as filas vinculadas àquele Exchange. É o tipo ideal para eventos de negócio que interessam a vários microsserviços independentes ao mesmo tempo: ao confirmar um "pedido.aprovado", o Fanout dispara em paralelo a fila de e-mail, a fila de emissão fiscal, a fila de atualização de estoque e a fila de auditoria.',
          },
          {
            label: 'Topic Exchange (Roteamento hierárquico com curingas)',
            text: 'Avalia routing keys compostas por palavras separadas por ponto (ex.: tribunal.rj.processo.urgente) usando dois curingas que caem literalmente em prova: o asterisco (*) substitui EXATAMENTE UMA palavra, enquanto a cerquilha (#) substitui ZERO OU MAIS palavras. Aplicado em cenários multi-domínio e telemetria flexível — por exemplo, uma fila inscrita em "*.rj.#" recebe todos os eventos do Rio de Janeiro, enquanto "#.urgente" captura qualquer urgência de qualquer órgão.',
          },
          {
            label: 'Headers Exchange (Roteamento por metadados do cabeçalho)',
            text: 'Também ignora a routing key e decide o destino comparando pares chave-valor nos cabeçalhos (headers) da mensagem. Controla a combinação pelo argumento especial x-match: com "x-match = all" exige que TODOS os cabeçalhos batam (lógica AND); com "x-match = any" basta que PELO MENOS UM cabeçalho coincida (lógica OR). É usado quando o roteamento depende de múltiplos critérios não hierárquicos (ex.: formato=pdf, prioridade=alta e origem=externa).',
          },
        ],
      },
      {
        heading: 'Conceitos extras de mensageria que derrubam candidatos',
        paragraphs: [
          'Além dos quatro Exchanges principais, quatro mecanismos completam o repertório cobrado em editais de Arquitetura de Software e Sistemas Distribuídos:',
        ],
        bullets: [
          {
            label: 'Default Exchange (Exchange padrão sem nome "")',
            text: 'É um Direct Exchange implícito pré-criado pelo broker no qual toda fila criada é automaticamente vinculada com uma binding key igual ao próprio nome da fila — útil para filas simples ponto-a-ponto.',
          },
          {
            label: 'Dead Letter Exchange (DLX) e Dead Letter Queue (DLQ)',
            text: 'Quando uma mensagem falha repetidamente (rejeitada via nack/reject sem requeue), expira por TTL (Time-To-Live) ou excede o limite máximo da fila, o broker a encaminha para uma DLX ligada a uma Dead Letter Queue. Isso impede que uma mensagem corrompida ("poison pill") trave a fila principal e permite análise posterior e reprocessamento seguro.',
          },
          {
            label: 'Ponto-a-Ponto (Queue) vs Publish/Subscribe (Pub/Sub)',
            text: 'No modelo Ponto-a-Ponto (Competing Consumers), vários consumidores leem a MESMA fila, mas cada mensagem é entregue a apenas UM consumidor (escalabilidade horizontal de tarefas). No modelo Pub/Sub (ex.: Fanout ou Topic com múltiplas filas), cada serviço assinante recebe sua própria cópia do evento.',
          },
          {
            label: 'Garantia de entrega e Idempotência',
            text: 'Em sistemas distribuídos com confirmação manual (ACK), a garantia mais comum em produção é At-least-once (pelo menos uma vez): se o consumidor cair antes de enviar o ACK, a mensagem é reentregue. Por isso, a banca sempre cobra que os consumidores sejam IDEMPOTENTES — processar a mesma mensagem duas vezes deve gerar o mesmo resultado final sem duplicar cobranças ou registros.',
          },
        ],
      },
    ],
    animatedGif: {
      src: '/assets/gifs/mensageria-exchanges.gif',
      alt: 'Animação comparando o roteamento de mensagens nos Exchanges Direct, Fanout, Topic e Headers no protocolo AMQP/RabbitMQ',
      title: 'Animação na prática: como cada tipo de Exchange roteia a mensagem',
      caption:
        'Acompanhe o trajeto da mensagem do Produtor ao Exchange e às Filas nos 4 modos cobrados em prova: Direct (chave exata), Fanout (broadcast), Topic (* e #) e Headers (x-match).',
      width: 840,
      height: 460,
    },
    tableTitle: 'Comparativo completo: Exchanges do AMQP e casos de aplicação',
    tableHeaders: ['Tipo de Exchange', 'Como faz o roteamento', 'Usa Routing Key?', 'Caso de uso típico em prova'],
    tableRows: [
      [
        'Direct',
        'Correspondência exata (routing key == binding key).',
        'Sim (exata)',
        'Direcionar tarefas ou logs por categoria fixa (ex.: "erro", "pagamento.pix").',
      ],
      [
        'Fanout',
        'Envia cópia da mensagem para TODAS as filas vinculadas (broadcast).',
        'Não (ignora)',
        'Notificar múltiplos serviços ao mesmo tempo (e-mail, estoque, NF, cache).',
      ],
      [
        'Topic',
        'Padrões separados por ponto com curingas: * (1 palavra) e # (0 ou mais).',
        'Sim (curingas)',
        'Roteamento flexível por região/serviço/severidade (ex.: "sp.*.erro" ou "#.critico").',
      ],
      [
        'Headers',
        'Compara atributos do cabeçalho com x-match = all (AND) ou any (OR).',
        'Não (ignora)',
        'Regras com múltiplos critérios independentes (ex.: formato=pdf + prioridade=alta).',
      ],
      [
        'Dead Letter (DLX)',
        'Recebe mensagens rejeitadas sem requeue, expiradas (TTL) ou excedentes.',
        'Opcional',
        'Isolar mensagens com falha ("poison pill") em uma DLQ para auditoria e retry.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Arquitetura e Mensageria',
    questionStatement:
      'Uma instituição pública projeta sua arquitetura orientada a eventos com RabbitMQ (AMQP). O setor de Auditoria precisa receber todas as mensagens cujo tipo seja "contrato" em qualquer estado do país (como "rj.contrato.criado" ou "sp.contrato.aditivo.assinado"), enquanto o serviço de Monitoramento precisa receber apenas eventos de um único estado seguidos de exatamente um subnível e terminados em "erro" (como "mg.pagamento.erro"). Além disso, o time precisa que todo evento de "cadastro.concluido" seja entregue integralmente a quatro microsserviços distintos sem filtragem por chave. Assinale a alternativa que apresenta, respectivamente, os tipos de Exchange e o padrão de curingas corretos.',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'Direct Exchange para Auditoria e Monitoramento (usando o curinga % para múltiplos níveis) e Headers Exchange para o broadcast de cadastro.concluido.',
        correta: false,
        explicacao:
          'Incorreta. Direct Exchange exige correspondência exata e não suporta curingas (além de % ser curinga de SQL LIKE, não do AMQP); para broadcast irrestrito sem filtragem, usa-se Fanout.',
      },
      {
        letra: 'B',
        texto:
          'Topic Exchange para Auditoria e Monitoramento (com * representando exatamente uma palavra e # representando zero ou mais palavras) e Fanout Exchange para replicar cadastro.concluido a todos os quatro microsserviços.',
        correta: true,
        explicacao:
          'Correta! Topic Exchange resolve padrões hierárquicos: "*.contrato.#" captura qualquer estado com zero ou mais níveis após "contrato", enquanto "*.pagamento.erro" ou "*.*.erro" usa "*" para exatamente uma palavra. Já Fanout faz broadcast para todas as filas vinculadas ignorando a routing key.',
      },
      {
        letra: 'C',
        texto:
          'Topic Exchange para Auditoria e Monitoramento, sendo que o símbolo * substitui zero ou mais palavras e o símbolo # substitui exatamente uma palavra, combinado com Direct Exchange para o broadcast.',
        correta: false,
        explicacao:
          'Incorreta — pegadinha clássica de inversão dos curingas! No AMQP Topic Exchange, * (asterisco) = exatamente UMA palavra, e # (cerquilha) = ZERO ou MAIS palavras. Além disso, broadcast puro é papel do Fanout.',
      },
      {
        letra: 'D',
        texto:
          'Fanout Exchange para Auditoria e Monitoramento, pois o Fanout filtra mensagens por expressões regulares na routing key, e Dead Letter Exchange (DLX) para entregar cadastro.concluido aos quatro serviços.',
        correta: false,
        explicacao:
          'Incorreta. Fanout ignora totalmente a routing key (não faz filtragem), e a Dead Letter Exchange (DLX) serve para encaminhar mensagens rejeitadas, expiradas ou descartadas — nunca como roteador principal de broadcast.',
      },
    ],
    conclusionText:
      'Gravou o papel dos Exchanges Direct, Fanout, Topic (* e #), Headers e DLX? Agora leve esse raciocínio para o treino prático de Digitação e Flashcards para fixar de vez.',
    relatedSlugs: [
      'gof-3-padroes-fgv',
      'modelo-osi-vs-tcp-ip-portas-protocolos',
      'propriedades-acid-niveis-isolamento-sql',
    ],
    seo: {
      title: 'Mensageria e Tipos de Exchange (Direct, Fanout, Topic, Headers)',
      description:
        'Domine mensageria AMQP/RabbitMQ para concursos de TI: Direct, Fanout, Topic (* e #), Headers, DLX, Pub/Sub e questão comentada estilo FGV.',
      keywords: [
        'mensageria concursos ti',
        'tipos de exchange rabbitmq amqp',
        'direct fanout topic headers exchange',
        'dead letter queue dlx concurso',
        'arquitetura orientada a eventos fgv cebraspe',
      ],
    },
  },
  {
    slug: 'blockchain-concursos-ti-conceitos-aplicacoes',
    category: 'lgpd',
    readingTime: '7 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    title: 'Blockchain nos concursos de TI: conceitos, consenso e aplicações',
    cardMacete: 'Imutável via Hash do bloco anterior + Consenso distribuído',
    articleMacete:
      'Hash do bloco anterior = imutabilidade · Merkle Tree = prova em O(log n) · Pública = sem permissão · Privada/Consórcio = permissionada · LGPD = dados off-chain + hash on-chain',
    image: imgBlockchainConcursos,
    imageAlt:
      'Ilustração flat design de blocos criptográficos encadeados com escudos de verificação simbolizando blockchain e livro-razão distribuído',
    introHeading: 'Como a Blockchain saiu das criptomoedas e entrou forte nos editais de TI',
    animatedGif: {
      src: '/assets/gifs/blockchain-cadeia.gif',
      alt: 'Animação ilustrando o encadeamento de blocos por Hash SHA-256, o efeito avalanche ao adulterar um bloco e a rejeição da fraude pelos nós validadores de consenso',
      title: 'Animação na prática: encadeamento por Hash, efeito avalanche e consenso',
      caption:
        'Veja passo a passo por que a Blockchain é imutável: alterar 1 bit no Bloco #2 muda seu Hash SHA-256, quebra o elo com o Bloco #3 e faz os nós validadores rejeitarem a fraude.',
      width: 840,
      height: 460,
    },
    introParagraphs: [
      'Nos últimos anos, Blockchain deixou de ser um tópico restrito a finanças digitais e passou a figurar com peso em editais de bancos públicos (Banco do Brasil, Caixa, Banco Central), estatais de tecnologia (Serpro, Dataprev) e órgãos de controle (TCU, CGU e tribunais). Impulsionado por projetos reais como o Drex (Real Digital do Banco Central) e a Rede Blockchain Brasil (RBB), o tema hoje é cobrado de forma técnica e prática por FGV, Cebraspe e Cesgranrio.',
      'As bancas raramente perguntam sobre cotação de moedas: o foco real está na arquitetura de livro-razão distribuído (DLT), nas propriedades criptográficas que garantem integridade e imutabilidade, nos algoritmos de consenso (PoW, PoS, PBFT), na diferença entre redes públicas, privadas e de consórcio, nos Smart Contracts (com Oráculos) e nos desafios de aplicação com a LGPD.',
    ],
    sections: [
      {
        heading: 'Fundamentos técnicos: DLT, encadeamento por Hash e Merkle Tree',
        paragraphs: [
          'Antes de comparar tipos de rede, domine os quatro blocos de construção que fundamentam praticamente todas as questões teóricas de prova:',
        ],
        bullets: [
          {
            label: 'DLT vs Blockchain',
            text: 'DLT (Distributed Ledger Technology) é o gênero: qualquer livro-razão replicado e sincronizado entre múltiplos nós sem autoridade central única. Toda Blockchain é uma DLT que organiza registros em blocos encadeados cronologicamente, mas nem toda DLT é uma Blockchain (existem DLTs baseadas em grafos acíclicos dirigidos — DAG).',
          },
          {
            label: 'Encadeamento criptográfico (Hash do bloco anterior)',
            text: 'Cada bloco armazena suas transações, carimbo de tempo (timestamp), metadados (como nonce) e o HASH criptográfico (ex.: SHA-256) do cabeçalho do bloco imediatamente anterior — formando uma cadeia que volta até o Bloco Gênesis. Alterar um único bit em um bloco passado modifica seu hash e quebra todos os blocos seguintes (efeito avalanche), tornando adulterações imediatamente detectáveis.',
          },
          {
            label: 'Árvore de Merkle (Merkle Tree)',
            text: 'As transações de um bloco são resumidas em pares por funções de hash até formar uma única raiz chamada Merkle Root no cabeçalho do bloco. Isso permite comprovar de forma rápida e segura (complexidade O(log n)) que uma transação faz parte do bloco sem precisar baixar todas as transações da rede (verificação leve / SPV).',
          },
          {
            label: 'Pegadinha de Segurança: Integridade ≠ Confidencialidade',
            text: 'A assinatura digital com criptografia assimétrica garante autenticidade, integridade e não repúdio das transações. Porém, em blockchains públicas, os dados gravados no livro-razão ficam VISÍVEIS a todos os participantes (são pseudônimos, não secretos). Logo, blockchain pública por si só NÃO garante confidencialidade automática.',
          },
        ],
      },
      {
        heading: 'Algoritmos de consenso e tipos de rede (Pública, Privada e Consórcio)',
        paragraphs: [
          'Sem um servidor central decidindo a verdade, os nós precisam de um protocolo de consenso para concordar sobre qual bloco é válido e evitar o problema do gasto duplo (double spending):',
        ],
        bullets: [
          {
            label: 'Proof of Work (PoW — Prova de Trabalho)',
            text: 'Mineradores competem usando poder computacional para encontrar um nonce cujo hash atenda à dificuldade da rede. Oferece altíssima resistência a ataques em redes abertas (ex.: Bitcoin), mas possui alto consumo de energia elétrica, maior latência e menor vazão de transações por segundo (TPS).',
          },
          {
            label: 'Proof of Stake (PoS — Prova de Participação)',
            text: 'Validadores bloqueiam criptoativos como garantia econômica (stake) para propor e atestar blocos; comportamentos desonestos sofrem penalidade financeira (slashing). Reduz drasticamente o consumo energético frente ao PoW (ex.: Ethereum atual).',
          },
          {
            label: 'Consenso Permissionado (PBFT, Raft, PoA / IBFT)',
            text: 'Em redes corporativas e governamentais onde os validadores são entidades conhecidas e autorizadas, dispensa-se a mineração custosa em favor de algoritmos tolerantes a falhas bizantinas (PBFT/IBFT) ou Prova de Autoridade (PoA), oferecendo finalidade imediata e alta vazão (ex.: Hyperledger Fabric e Hyperledger Besu).',
          },
        ],
      },
      {
        heading: 'Smart Contracts, Oráculos, Aplicações no Setor Público e LGPD',
        paragraphs: [
          'A metade aplicada das provas concentra-se em como governos, bancos e empresas usam a tecnologia no mundo real — e onde ela esbarra em limites técnicos e jurídicos:',
        ],
        bullets: [
          {
            label: 'Smart Contracts e Oráculos (Oracles)',
            text: 'Contratos Inteligentes são programas determinísticos e autoexecutáveis gravados na blockchain: quando a condição prevista ocorre, a ação é executada automaticamente sem intermediários. Como a blockchain é um ambiente isolado, ela depende de ORÁCULOS (serviços confiáveis externos) para receber dados do mundo real (off-chain), como taxas de juros, status de entrega ou APIs governamentais.',
          },
          {
            label: 'Casos reais cobrados em certames brasileiros',
            text: 'Drex (Real Digital do Banco Central — infraestrutura permissionada para ativos tokenizados e liquidação atômica com smart contracts), Rede Blockchain Brasil — RBB (parceria TCU/BNDES para rastreabilidade de gastos públicos e licitações), registro imutável de diplomas e certidões, rastreabilidade logística (agronegócio/medicamentos), identidade digital autossoberana (SSI) e tokenização/DeFi.',
          },
          {
            label: 'Conflito clássico: Imutabilidade da Blockchain vs LGPD',
            text: 'A LGPD garante ao titular o direito de retificação e eliminação de dados pessoais, mas a blockchain é imutável por projeto. A arquitetura recomendada (e cobrada em provas discursivas e objetivas) é manter os dados pessoais OFF-CHAIN (em banco convencional criptografado, passível de exclusão) e gravar ON-CHAIN apenas o hash/prova criptográfica e os logs de consentimento.',
          },
        ],
      },
    ],
    tableTitle: 'Comparativo de prova: Blockchain Pública vs Privada vs Consórcio',
    tableHeaders: ['Característica', 'Pública (Permissionless)', 'Privada (Permissionada)', 'Consórcio / Federada'],
    tableRows: [
      [
        'Quem participa e valida',
        'Aberta a qualquer pessoa na internet sem autorização prévia.',
        'Controlada por uma única organização que define quem lê e valida.',
        'Governada por um grupo pré-selecionado de instituições (bancos ou órgãos públicos).',
      ],
      [
        'Consenso predominante',
        'PoW (Prova de Trabalho) ou PoS (Prova de Participação).',
        'PBFT, Raft ou PoA (sem mineração, baixa latência).',
        'PBFT / IBFT / QBFT ou PoA entre os membros do consórcio.',
      ],
      [
        'Desempenho e custo',
        'Menor vazão (TPS) e maior custo/latência em troca de máxima descentralização.',
        'Alta velocidade, menor custo energético e privacidade controlada.',
        'Alta velocidade e governança compartilhada sem ponto único de controle.',
      ],
      [
        'Exemplos típicos em prova',
        'Bitcoin, Ethereum (mainnet), finanças descentralizadas (DeFi).',
        'Auditoria interna corporativa, controle de supply chain de uma empresa.',
        'Drex (Banco Central + instituições financeiras) e Rede Blockchain Brasil (TCU/BNDES).',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo Cebraspe / FGV · Blockchain e Aplicações',
    questionStatement:
      'Um consórcio de órgãos públicos estaduais avalia adotar uma rede Blockchain permissionada para registrar o ciclo de vida de contratos administrativos e licitações, garantindo rastreabilidade e conformidade com a LGPD. Considerando os fundamentos técnicos e as boas práticas de aplicação da tecnologia Blockchain, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'Por utilizar funções de hash criptográfico no encadeamento de blocos, toda rede Blockchain pública assegura automaticamente confidencialidade plena dos dados gravados, impedindo que terceiros leiam as transações.',
        correta: false,
        explicacao:
          'Incorreta! Pegadinha clássica: hash e encadeamento garantem INTEGRIDADE e detecção de alterações, mas em blockchains públicas o livro-razão é aberto e legível por qualquer nó (pseudonimato ≠ confidencialidade).',
      },
      {
        letra: 'B',
        texto:
          'Para conciliar a imutabilidade da blockchain com o direito de eliminação de dados pessoais previsto na LGPD, recomenda-se armazenar os dados pessoais off-chain e registrar on-chain apenas seus hashes criptográficos para comprovação de integridade.',
        correta: true,
        explicacao:
          'Correta! Esse é o padrão arquitetural consagrado em provas: manter dados pessoais sensíveis fora da cadeia (off-chain, onde podem ser excluídos ou anonimizados) e gravar na blockchain (on-chain) apenas o hash ou referência auditável.',
      },
      {
        letra: 'C',
        texto:
          'Smart Contracts são capazes de consultar diretamente APIs externas de bancos e sensores IoT sem depender de componentes intermediários, mantendo o determinismo nativo da rede.',
        correta: false,
        explicacao:
          'Incorreta. Smart Contracts rodam de forma isolada e determinística dentro da blockchain; para acessar dados externos (off-chain) como cotações, APIs ou sensores, dependem obrigatoriamente de ORÁCULOS (Oracles).',
      },
      {
        letra: 'D',
        texto:
          'Em uma rede de consórcio composta por órgãos públicos previamente identificados, o algoritmo Proof of Work (PoW) é obrigatório para evitar o gasto duplo, sendo inviável o uso de protocolos como PBFT ou PoA.',
        correta: false,
        explicacao:
          'Incorreta. Em redes permissionadas (privadas ou de consórcio), os nós validadores são conhecidos e autorizados; por isso utilizam-se consensos mais eficientes como PBFT/IBFT, Raft ou PoA, dispensando o custo energético do PoW.',
      },
    ],
    conclusionText:
      'Consolidou DLT, Merkle Tree, consenso (PoW/PoS/PBFT), Smart Contracts com Oráculos e a arquitetura off-chain para LGPD? Agora pratique nos Flashcards e na Digitação para fixar antes da prova.',
    relatedSlugs: [
      'criptografia-simetrica-assimetrica-assinatura-digital',
      '7-principios-da-lgpd',
      'iso-27002-2022-4-temas-93-controles',
    ],
    seo: {
      title: 'Blockchain nos Concursos de TI: Guia Completo, Consenso e Aplicações',
      description:
        'Tudo que cai sobre Blockchain em concursos de TI: hash, Merkle Tree, PoW vs PoS vs PBFT, Smart Contracts, Oráculos, Drex, RBB e LGPD com questão comentada.',
      keywords: [
        'blockchain concursos ti',
        'dlt merkle tree proof of work proof of stake',
        'smart contracts oraculos blockchain',
        'blockchain publica privada consorcio',
        'blockchain lgpd drex rbb fgv cebraspe',
      ],
    },
  },
  {
    slug: 'cloud-computing-iaas-paas-saas-modelos-servico',
    category: 'itil',
    readingTime: '7 min de leitura',
    level: 'Básico',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    title: 'Cloud Computing: IaaS, PaaS, SaaS e outros modelos na prática',
    cardMacete: 'IaaS = infra / PaaS = código / SaaS = pronto / FaaS = evento',
    articleMacete:
      'IaaS = você gerencia o SO · PaaS = você cuida só do código e dados · SaaS = você só usa · FaaS = paga só quando a função roda (e dados/acessos são SEMPRE sua responsabilidade!)',
    image: imgCloudModelosServico,
    imageAlt:
      'Ilustração flat design de nuvem conectada a três camadas de arquitetura representando IaaS, PaaS e SaaS',
    introHeading: 'Por que modelos de serviço em Cloud Computing caem em quase toda prova de TI',
    introParagraphs: [
      'A computação em nuvem (definida no padrão clássico NIST SP 800-145) transformou a forma como órgãos públicos e empresas contratam tecnologia: saiu o modelo pesado de compra antecipada de servidores físicos (CAPEX) e entrou o modelo sob demanda pago conforme o uso (OPEX), sustentado pelas cinco características essenciais do NIST — autoatendimento sob demanda, amplo acesso à rede, agrupamento de recursos (pooling), elasticidade rápida e serviço medido.',
      'Em provas da FGV, Cebraspe, FCC e Cesgranrio, a questão mais frequente apresenta necessidades reais de uma organização (migrar um sistema legado, acelerar o deploy de uma API interna ou adotar correio eletrônico corporativo) e pergunta qual modelo de serviço — IaaS, PaaS, SaaS, FaaS, CaaS ou DBaaS — oferece o melhor equilíbrio entre controle, custo e velocidade de entrega, além de cobrar quem responde pela segurança em cada camada.',
    ],
    sections: [
      {
        heading: 'Os 3 modelos clássicos do NIST: uso e vantagens para a organização',
        paragraphs: [
          'A maneira mais segura de nunca confundir IaaS, PaaS e SaaS é observar onde termina a responsabilidade do provedor de nuvem e onde começa o trabalho da equipe interna da organização:',
        ],
        bullets: [
          {
            label: 'IaaS — Infraestrutura como Serviço (Infrastructure as a Service)',
            text: 'O provedor fornece poder computacional virtualizado (máquinas virtuais, armazenamento, redes virtuais e balanceadores — ex.: AWS EC2, Azure Virtual Machines, Google Compute Engine). A organização continua responsável por instalar e atualizar o Sistema Operacional (SO), patches de segurança, middleware, runtime e suas aplicações. Vantagens: máximo controle técnico, suporte a sistemas legados ou com requisitos específicos de SO (migração lift-and-shift), eliminação de custos com data center físico e elasticidade rápida.',
          },
          {
            label: 'PaaS — Plataforma como Serviço (Platform as a Service)',
            text: 'O provedor entrega não só a infraestrutura, mas também o sistema operacional, runtime, escalonamento automático e ferramentas prontas para implantar código (ex.: Google App Engine, Azure App Service, AWS Elastic Beanstalk). A equipe da organização foca exclusivamente no desenvolvimento da aplicação e nos seus dados, sem se preocupar com patches de SO ou provisionamento de servidores. Vantagens: drástica aceleração do time-to-market, maior produtividade dos desenvolvedores e menor sobrecarga operacional.',
          },
          {
            label: 'SaaS — Software como Serviço (Software as a Service)',
            text: 'O provedor entrega a aplicação completa pronta para consumo pelo usuário final via navegador ou API (ex.: Microsoft 365, Google Workspace, Salesforce, sistemas de CRM/ERP em nuvem). A organização não programa nem mantém servidores — apenas administra contas de usuários, permissões, configurações e governança dos dados inseridos. Vantagens: implantação imediata, custo previsível por assinatura, atualizações contínuas transparentes e acesso multiplataforma.',
          },
        ],
      },
      {
        heading: 'Outros modelos "as a Service" (XaaS) cada vez mais cobrados em editais',
        paragraphs: [
          'Os editais mais recentes (especialmente FGV, Cebraspe e concursos bancários/fiscais) foram além da tríade clássica e passaram a cobrar modelos especializados derivados dela:',
        ],
        bullets: [
          {
            label: 'FaaS — Função como Serviço (Serverless)',
            text: 'Evolução voltada a eventos (ex.: AWS Lambda, Google Cloud Functions, Azure Functions): a organização sobe apenas funções isoladas que executam sob demanda (ao chegar uma requisição HTTP, mensagem em fila ou arquivo no storage). Vantagens: escala automaticamente até zero (scale-to-zero) e cobrança estrita por tempo de execução, reduzindo custos em cargas intermitentes ou imprevisíveis.',
          },
          {
            label: 'CaaS — Contêiner como Serviço (Container as a Service)',
            text: 'Situa-se entre IaaS e PaaS, oferecendo orquestração gerenciada de contêineres (ex.: Amazon EKS, Google GKE, Azure AKS). Vantagens: altíssima portabilidade entre nuvens (ajuda a evitar vendor lock-in), padronização entre desenvolvimento e produção e uso eficiente de recursos em arquiteturas de microsserviços.',
          },
          {
            label: 'DBaaS — Banco de Dados como Serviço (Database as a Service)',
            text: 'SGBDs relacionais ou NoSQL gerenciados pelo provedor (ex.: Amazon RDS, Cloud SQL, Azure Cosmos DB) com backup automatizado, failover e patching. Vantagens: alta disponibilidade pronta de fábrica e redução do trabalho operacional repetitivo de administração de banco.',
          },
          {
            label: 'DRaaS e SECaaS (Continuidade e Segurança como Serviço)',
            text: 'DRaaS (Disaster Recovery as a Service) fornece replicação e recuperação rápida de desastres com RPO/RTO reduzidos sem manter um segundo data center ocioso; SECaaS (Security as a Service) entrega controles gerenciados como WAF, SIEM, proteção DDoS e gestão de identidades.',
          },
        ],
      },
      {
        heading: 'Modelos de implantação, Multicloud e a pegadinha da Responsabilidade Compartilhada',
        paragraphs: [
          'Não confunda modelos de SERVIÇO (IaaS, PaaS, SaaS) com modelos de IMPLANTAÇÃO (Pública, Privada, Híbrida e Comunitária). A Nuvem Pública maximiza economia de escala; a Privada oferece isolamento dedicado para exigências regulatórias rígidas; a Híbrida combina ambiente local/privado com nuvem pública (ex.: manter dados sensíveis internos e absorver picos na nuvem pública — cloud bursting); e a Comunitária atende organizações com interesses e normas comuns (como consórcios públicos). Já a estratégia Multicloud usa dois ou mais provedores distintos para elevar resiliência e reduzir dependência tecnológica (vendor lock-in).',
          'A pegadinha número um das bancas está no Modelo de Responsabilidade Compartilhada: o provedor cuida da segurança DA nuvem (hardware físico, rede física, data center), enquanto a organização contratante cuida da segurança NA nuvem. Mesmo no SaaS — modelo mais gerenciado — a governança, a classificação dos dados, o controle de acesso (IAM/MFA) e a conformidade com a LGPD NUNCA deixam de ser responsabilidade da organização.',
        ],
      },
    ],
    tableTitle: 'Comparativo prático: modelos de serviço em Cloud Computing e suas vantagens',
    tableHeaders: ['Modelo', 'O que a organização gerencia', 'Principal vantagem organizacional', 'Exemplos de prova'],
    tableRows: [
      [
        'IaaS',
        'Sistema Operacional, patches, middleware, runtime, aplicações e dados.',
        'Máximo controle, suporte a legados (lift-and-shift) e fim do CAPEX físico.',
        'AWS EC2, Azure VMs, Google Compute Engine.',
      ],
      [
        'PaaS',
        'Apenas suas aplicações (código), configurações e dados.',
        'Acelera entregas (time-to-market) sem gerenciar servidores ou SO.',
        'Google App Engine, Azure App Service, Elastic Beanstalk.',
      ],
      [
        'SaaS',
        'Usuários, permissões de acesso, configurações e governança dos dados.',
        'Uso imediato sem desenvolvimento, atualizações automáticas e OPEX previsível.',
        'Microsoft 365, Google Workspace, Salesforce.',
      ],
      [
        'FaaS (Serverless)',
        'Apenas o código das funções e os gatilhos de eventos.',
        'Escala automática até zero e cobrança exata por execução intermitente.',
        'AWS Lambda, Cloud Functions, Azure Functions.',
      ],
      [
        'CaaS',
        'Imagens de contêineres, manifestos de orquestração e aplicações.',
        'Portabilidade entre nuvens (menor lock-in) e agilidade em microsserviços.',
        'Amazon EKS, Google GKE, Azure AKS.',
      ],
      [
        'DBaaS',
        'Modelagem de schemas, consultas SQL/NoSQL, índices e controle de acesso.',
        'Backups, replicação e alta disponibilidade gerenciados automaticamente.',
        'Amazon RDS, Google Cloud SQL, Azure Cosmos DB.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Computação em Nuvem',
    questionStatement:
      'Uma autarquia federal está modernizando seu parque tecnológico em nuvem e precisa escolher o modelo de serviço mais adequado para três cenários: (1) migrar um sistema legado que depende de bibliotecas específicas no kernel do sistema operacional Linux; (2) disponibilizar uma nova API desenvolvida internamente sem que a equipe precise administrar servidores nem aplicar patches de sistema operacional; e (3) oferecer suíte pronta de e-mail e edição colaborativa de documentos para 8.000 servidores. Assinale a alternativa correta quanto aos modelos indicados e à responsabilidade de segurança.',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'Os cenários 1, 2 e 3 correspondem, respectivamente, a PaaS, IaaS e SaaS, sendo que no modelo SaaS toda a responsabilidade pela proteção dos dados e pela gestão de identidades dos usuários passa exclusivamente ao provedor.',
        correta: false,
        explicacao:
          'Incorreta em dois pontos: inverte IaaS (cenário 1, que exige controle do SO) com PaaS (cenário 2, foco no código), e cai na pegadinha clássica da responsabilidade compartilhada — dados e identidades continuam sendo responsabilidade da organização mesmo no SaaS.',
      },
      {
        letra: 'B',
        texto:
          'Os cenários 1, 2 e 3 correspondem, respectivamente, a IaaS, PaaS e SaaS; em todos esses modelos, a governança dos dados e o controle de acessos dos usuários permanecem sob responsabilidade da autarquia.',
        correta: true,
        explicacao:
          'Correta! IaaS entrega controle total do SO para o legado (cenário 1); PaaS abstrai SO/servidores para focar na API (cenário 2); SaaS entrega a suíte colaborativa pronta (cenário 3). E, pelo Modelo de Responsabilidade Compartilhada, dados e gestão de identidades/acessos são sempre dever do cliente.',
      },
      {
        letra: 'C',
        texto:
          'O cenário 1 deve usar SaaS para permitir customização do kernel Linux, o cenário 2 deve usar FaaS porque exige servidores físicos dedicados, e o cenário 3 deve usar IaaS.',
        correta: false,
        explicacao:
          'Incorreta. SaaS não dá acesso ao kernel do SO, FaaS (Serverless) abstrai completamente os servidores (não exige hardware físico dedicado) e e-mail corporativo pronto é o exemplo clássico de SaaS, não de IaaS.',
      },
      {
        letra: 'D',
        texto:
          'A adoção de nuvem híbrida elimina a necessidade de definir entre IaaS, PaaS e SaaS, pois modelos de implantação substituem integralmente os modelos de serviço no padrão NIST.',
        correta: false,
        explicacao:
          'Incorreta. Modelos de implantação (Pública, Privada, Híbrida, Comunitária) dizem ONDE e para QUEM a infraestrutura está hospedada, enquanto modelos de serviço (IaaS, PaaS, SaaS) definem o NÍVEL DE ABSTRAÇÃO entregue — são dimensões complementares, não substitutas.',
      },
    ],
    conclusionText:
      'Dominou IaaS, PaaS, SaaS, FaaS, CaaS, DBaaS e o Modelo de Responsabilidade Compartilhada? Agora fixe as diferenças praticando nos Flashcards e no treino de Digitação.',
    relatedSlugs: [
      'mensageria-tipos-de-exchange-filas',
      'iso-27002-2022-4-temas-93-controles',
      'cobit-2019-governanca-vs-gestao-edm',
    ],
    seo: {
      title: 'Cloud Computing: IaaS, PaaS, SaaS, FaaS e CaaS para Concursos',
      description:
        'Entenda IaaS, PaaS, SaaS, FaaS (Serverless), CaaS e DBaaS: uso, vantagens organizacionais, modelo de responsabilidade compartilhada e questão comentada.',
      keywords: [
        'cloud computing concursos ti',
        'iaas paas saas diferencas vantagens',
        'faas serverless caas dbaas concurso',
        'modelo responsabilidade compartilhada nuvem',
        'computacao em nuvem nist fgv cebraspe',
      ],
    },
  },
  {
    slug: 'html5-css3-bootstrap-estilizacao-concursos',
    category: 'code',
    readingTime: '7 min de leitura',
    level: 'Básico',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    title: 'HTML5, CSS3 e Bootstrap: estilização e o que mais cai nos certames',
    cardMacete: 'HTML = estrutura / CSS = ID > Classe > Tag / Bootstrap = 12 colunas',
    articleMacete:
      'Especificidade: Inline > ID (#) > Classe (.) > Tag · Flexbox = 1D (linha OU coluna) · Grid = 2D (linhas E colunas) · Bootstrap = grade de 12 colunas Mobile-First',
    image: imgHtmlCssBootstrap,
    imageAlt:
      'Ilustração flat design de janela de navegador com layout responsivo em grade colorida, paleta de estilização CSS e wireframe mobile',
    introHeading: 'Como HTML5, CSS3 e Bootstrap aparecem nas provas de Desenvolvimento Web',
    introParagraphs: [
      'HTML5, CSS3 e Bootstrap formam o tripé de estilização e interface cobrado em quase todos os editais de Desenvolvimento Web (Banco do Brasil, Caixa, Serpro, Dataprev, TRFs, TREs e prefeituras). A cobrança segue a separação de responsabilidades da W3C: HTML define a estrutura e o significado semântico do documento, CSS controla a apresentação visual e o layout responsivo, e o Bootstrap acelera a construção de interfaces padronizadas com seu sistema de grade de 12 colunas.',
      'Nas questões de FGV, Cebraspe, Cesgranrio e FCC, o erro mais comum não é desconhecer a sintaxe básica, mas cair em detalhes técnicos recorrentes: cálculo do Box Model com border-box vs content-box, desempate de especificidade entre seletores CSS, diferença entre Flexbox e CSS Grid e leitura correta dos breakpoints responsivos do Bootstrap.',
    ],
    sections: [
      {
        heading: 'HTML5 Semântico, Formulários e Acessibilidade',
        paragraphs: [
          'Antes de estilizar qualquer página, as bancas testam se você entende o papel estrutural das tags do HTML5 e como elas impactam acessibilidade (WCAG / e-MAG) e mecanismos de busca (SEO):',
        ],
        bullets: [
          {
            label: 'Tags semânticas vs genéricas',
            text: 'Use <header>, <nav>, <main>, <section>, <article>, <aside> e <footer> para dar significado real ao conteúdo, em vez de empilhar <div> e <span> para tudo. Leitores de tela e buscadores dependem dessas marcas para navegar pela página.',
          },
          {
            label: 'Elementos block vs inline',
            text: 'Elementos de bloco (<div>, <p>, <h1>, <section>) iniciam em nova linha e ocupam 100% da largura disponível por padrão. Elementos inline (<span>, <a>, <strong>) fluem na mesma linha e ignoram width/height diretos (salvo se alterados para inline-block).',
          },
          {
            label: 'Formulários HTML5 e acessibilidade',
            text: 'Atributos nativos como required, pattern, placeholder e tipos semânticos (email, date, number) validam dados já no navegador. Para acessibilidade, associe <label for="campo"> ao id do <input> e preencha sempre o atributo alt nas tags <img>.',
          },
        ],
      },
      {
        heading: 'Principais técnicas de estilização em CSS3 cobradas em prova',
        paragraphs: [
          'Quatro fundamentos de CSS concentram a maior parte das questões de prova — inclusive questões práticas com trechos de código pedindo a cor final de um texto ou a largura total de uma caixa:',
        ],
        bullets: [
          {
            label: 'Box Model (Modelo de Caixa) e box-sizing',
            text: 'Todo elemento HTML é renderizado como uma caixa composta de dentro para fora por: content (conteúdo) → padding (espaçamento interno) → border (borda) → margin (espaçamento externo). Pegadinha clássica: no padrão content-box, width: 200px + padding: 20px + border: 5px ocupa 250px totais (200 + 40 + 10); já com box-sizing: border-box, os 200px JÁ incluem padding e border!',
          },
          {
            label: 'Especificidade e Cascata (quem vence o conflito)',
            text: 'Quando duas regras CSS disputam o mesmo elemento, vence a de maior especificidade na hierarquia: Seletor de tag (p, div) < Classe / Atributo / Pseudo-classe (.card, [type="text"], :hover) < ID (#cabecalho) < Estilo inline (style="...") < !important. Em caso de empate de especificidade, vence a regra declarada POR ÚLTIMO.',
          },
          {
            label: 'Posicionamento (position)',
            text: 'static é o padrão (ignora top/left); relative desloca o elemento em relação à sua posição normal preservando seu espaço original; absolute remove o elemento do fluxo normal e o posiciona relativo ao ancestral posicionado (não-static) mais próximo; fixed trava o elemento na janela (viewport) mesmo ao rolar; sticky alterna entre relative e fixed ao atingir um limiar de rolagem.',
          },
          {
            label: 'Flexbox (1D), CSS Grid (2D) e Media Queries',
            text: 'Flexbox (display: flex) organiza itens em UMA dimensão (linha OU coluna), usando justify-content para o eixo principal e align-items para o eixo cruzado. CSS Grid (display: grid) organiza em DUAS dimensões simultâneas (linhas E colunas, com grid-template-columns e gap). Já Media Queries (@media (min-width: 768px)) adaptam regras ao tamanho da tela — base do design Mobile-First.',
          },
        ],
      },
      {
        heading: 'Bootstrap: sistema de grade de 12 colunas e classes utilitárias',
        paragraphs: [
          'O Bootstrap é o framework CSS mais cobrado em concursos de TI no Brasil. As bancas focam principalmente na estrutura do Grid System responsivo e nas classes utilitárias:',
        ],
        bullets: [
          {
            label: 'Estrutura obrigatória de 12 colunas',
            text: 'A hierarquia padrão é .container (largura fixa responsiva) ou .container-fluid (100% da largura) → .row (linha flexível) → .col-* (colunas). Cada linha divide o espaço em 12 colunas: se uma linha tiver duas divs com col-md-6, cada uma ocupa metade (6/12 = 50%). Se a soma passar de 12, a coluna excedente quebra automaticamente para a próxima linha.',
          },
          {
            label: 'Breakpoints Mobile-First do Bootstrap 5',
            text: 'Os prefixos são cumulativos de baixo para cima: padrão sem prefixo (xs, <576px), sm (≥576px), md (≥768px), lg (≥992px), xl (≥1200px) e xxl (≥1400px). Exemplo clássico de prova: class="col-12 col-md-6 col-lg-4" exibe 1 coluna no celular (12/12), 2 colunas no tablet (6/12) e 3 colunas no desktop (4/12).',
          },
          {
            label: 'Utilitários e componentes prontos',
            text: 'Espaçamento rápido com m-* (margin) e p-* (padding) seguidos de direção (t, b, s/start, e/end, x, y — ex.: px-4, mt-3); utilitários de exibição responsiva (d-none d-md-block oculta no mobile e mostra a partir de md); botões (.btn .btn-primary), alertas (.alert .alert-warning), tabelas (.table .table-striped) e barras de navegação (.navbar).',
          },
        ],
      },
    ],
    animatedGif: {
      src: '/assets/gifs/html-css-bootstrap-grid.gif',
      alt: 'Animação demonstrando o sistema responsivo de 12 colunas do Bootstrap 5 (col-12, col-md-6, col-lg-4) e a diferença entre content-box e border-box no CSS Box Model',
      title: 'Animação na prática: Grid de 12 colunas Mobile-First e CSS Box Model',
      caption:
        'Visualize como class="col-12 col-md-6 col-lg-4" reorganiza os cards conforme a largura da tela (xs, md e lg) e por que box-sizing: border-box mantém a largura final exata.',
      width: 840,
      height: 460,
    },
    tableTitle: 'Resumo comparativo: técnicas de HTML5, CSS3 e Bootstrap que mais caem',
    tableHeaders: ['Técnica / Recurso', 'Tecnologia', 'Aplicação prática', 'Pegadinha clássica de prova'],
    tableRows: [
      [
        'Tags semânticas (<main>, <article>, <nav>)',
        'HTML5',
        'Estruturar o documento com significado para SEO e acessibilidade.',
        'Afirmar que <div> e <span> possuem valor semântico equivalente a <section> e <nav> (FALSO).',
      ],
      [
        'Box Model (box-sizing)',
        'CSS3',
        'Controlar como padding e border afetam a largura/altura do elemento.',
        'Esquecer que content-box SOMA padding e border ao width, enquanto border-box os INCLUI.',
      ],
      [
        'Especificidade (#id vs .classe vs tag)',
        'CSS3',
        'Resolver conflitos de cascata entre múltiplas regras CSS.',
        'Achar que 2 classes vencem 1 ID: um único seletor de ID (#) tem peso superior a várias classes (.).',
      ],
      [
        'Flexbox vs CSS Grid',
        'CSS3',
        'Construir alinhamentos em 1 eixo (Flexbox) ou grades 2D (Grid).',
        'Trocar as dimensões: Flexbox = unidimensional (1D); CSS Grid = bidimensional (2D).',
      ],
      [
        'Grid de 12 colunas (.col-12 .col-md-6 .col-lg-4)',
        'Bootstrap',
        'Criar layouts responsivos Mobile-First sem escrever Media Queries manuais.',
        'Confundir o número da classe com quantidade de colunas: col-4 ocupa 4 de 12 (ou seja, cabem 3 blocos por linha!).',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · HTML5, CSS3 e Bootstrap',
    questionStatement:
      'Um desenvolvedor front-end precisa estilizar um portal governamental responsivo. No arquivo CSS, existem duas regras aplicáveis ao mesmo parágrafo <p id="destaque" class="aviso">Texto</p>: a primeira regra define #destaque { color: navy; } e a segunda regra (escrita logo abaixo) define p.aviso { color: red; }. Além disso, em um layout Bootstrap 5, um conjunto de cards usa as classes "col-12 col-md-6 col-lg-3" dentro de uma ".row". Com base nas especificações de CSS3 e Bootstrap, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'O parágrafo será exibido na cor red, pois a regra p.aviso foi declarada por último no CSS, e os cards serão exibidos em 3 colunas por linha em telas grandes (lg).',
        correta: false,
        explicacao:
          'Incorreta em ambos os pontos: a ordem no arquivo só desempata regras de MESMA especificidade (aqui #destaque vence p.aviso), e col-lg-3 significa 3/12 de largura, resultando em 4 cards por linha (12 ÷ 3 = 4), não 3.',
      },
      {
        letra: 'B',
        texto:
          'O parágrafo será exibido na cor navy (pois o seletor de ID #destaque possui especificidade superior a p.aviso), e o Bootstrap exibirá 1 card por linha em telas pequenas, 2 por linha a partir de md e 4 por linha a partir de lg.',
        correta: true,
        explicacao:
          'Correta! Na especificidade CSS, #destaque (1,0,0) supera p.aviso (0,1,1) independentemente da ordem de declaração. No grid de 12 colunas do Bootstrap: col-12 = 1 por linha (12÷12), col-md-6 = 2 por linha (12÷6) e col-lg-3 = 4 por linha (12÷3).',
      },
      {
        letra: 'C',
        texto:
          'Com box-sizing: border-box, o padding e a borda declarados em um card do Bootstrap são somados externamente à largura width, fazendo a soma ultrapassar 12 colunas na .row.',
        correta: false,
        explicacao:
          'Incorreta! O comportamento descrito é o de content-box. Com box-sizing: border-box (padrão adotado pelo Bootstrap), padding e border ficam INCLUÍDOS dentro da largura total declarada.',
      },
      {
        letra: 'D',
        texto:
          'O CSS Grid é estritamente unidimensional (alinhando apenas linhas ou colunas por vez), enquanto o Flexbox é o módulo bidimensional criado para controlar linhas e colunas simultaneamente.',
        correta: false,
        explicacao:
          'Incorreta — inversão clássica de prova! Flexbox é unidimensional (1D: linha OU coluna) e CSS Grid é bidimensional (2D: linhas E colunas ao mesmo tempo).',
      },
    ],
    conclusionText:
      'Revisou HTML5 semântico, Box Model, especificidade CSS, Flexbox vs Grid e o sistema de 12 colunas do Bootstrap? Agora fixe tudo praticando nos Flashcards e na Digitação de Código.',
    relatedSlugs: [
      'javascript-dinamizacao-sites-concursos-ti',
      'gof-3-padroes-fgv',
      'mensageria-tipos-de-exchange-filas',
    ],
    seo: {
      title: 'HTML5, CSS3 e Bootstrap para Concursos de TI: Guia de Estilização',
      description:
        'Domine HTML5 semântico, CSS3 (Box Model, especificidade, Flexbox, Grid) e Bootstrap (grid de 12 colunas e breakpoints) com tabela e questão comentada.',
      keywords: [
        'html5 css3 bootstrap concursos ti',
        'especificidade css box model border-box',
        'flexbox vs css grid concurso',
        'bootstrap 12 colunas breakpoints col-md col-lg',
        'desenvolvimento web front-end fgv cebraspe',
      ],
    },
  },
  {
    slug: 'javascript-dinamizacao-sites-concursos-ti',
    category: 'code',
    readingTime: '7 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    title: 'JavaScript na prática: dinamização de sites e o que cai em provas',
    cardMacete: '=== valor E tipo / let e const = bloco / DOM + Fetch + Event Loop',
    articleMacete:
      'var = função · let/const = bloco · === compara valor E tipo · textContent evita XSS · Event Loop: Síncrono → Microtasks (Promise) → Macrotasks (setTimeout)',
    image: imgJavascriptDomAsync,
    imageAlt:
      'Ilustração flat design de árvore DOM interativa conectada por setas de eventos e ciclo de Event Loop assíncrono do JavaScript',
    introHeading: 'Por que JavaScript é a linguagem web mais cobrada em provas de TI',
    animatedGif: {
      src: '/assets/gifs/javascript-event-loop.gif',
      alt: 'Animação passo a passo do Event Loop do JavaScript mostrando Call Stack, fila de Microtasks (Promise.then) e fila de Macrotasks (setTimeout) produzindo a saída A, D, C, B',
      title: 'Animação na prática: Event Loop (Call Stack, Microtasks e Macrotasks)',
      caption:
        'Entenda visualmente por que Promise.resolve().then() executa ANTES de setTimeout(..., 0): após esvaziar a Call Stack, o Event Loop drena todas as Microtasks antes da próxima Macrotask.',
      width: 840,
      height: 460,
    },
    introParagraphs: [
      'JavaScript (ECMAScript) é o motor responsável por transformar páginas estáticas em aplicações web dinâmicas e interativas — atualizando elementos sem recarregar a página, validando formulários em tempo real, reagindo a eventos do usuário e consumindo APIs REST de forma assíncrona. Por estar presente tanto no navegador quanto no back-end (Node.js), aparece em peso nas provas do Banco do Brasil, Caixa, Serpro, Dataprev, tribunais e concursos fiscais.',
      'As bancas (Cesgranrio, FGV e Cebraspe) dividem a cobrança em duas frentes claras: técnicas de dinamização de páginas (DOM, Eventos, Fetch API/AJAX e Web Storage) e pegadinhas clássicas da linguagem (escopo de var/let/const, hoisting, == vs ===, closures, métodos de array e a ordem de execução assíncrona no Event Loop).',
    ],
    sections: [
      {
        heading: 'Principais técnicas de dinamização de sites no navegador',
        paragraphs: [
          'Para tornar uma página viva sem recarregamentos completos, o JavaScript atua sobre quatro mecanismos essenciais que você precisa reconhecer imediatamente em enunciados:',
        ],
        bullets: [
          {
            label: 'Manipulação do DOM (Document Object Model)',
            text: 'O DOM representa o HTML como uma árvore de objetos manipulável via JS. Seleciona-se elementos com document.querySelector() / querySelectorAll() (aceitam seletores CSS) ou getElementById(). Para atualizar conteúdo com segurança, prefira textContent (insere texto puro e previne ataques XSS) em vez de innerHTML (que interpreta tags HTML e abre brecha se receber dados não sanitizados). Para estilização dinâmica, usa-se element.classList.add/remove/toggle().',
          },
          {
            label: 'Eventos, preventDefault() e Delegação de Eventos (Event Delegation)',
            text: 'addEventListener("click", callback) associa múltiplos ouvintes sem sobrescrever anteriores. event.preventDefault() cancela a ação padrão do navegador (como enviar um formulário e recarregar a página), enquanto event.stopPropagation() interrompe o Event Bubbling (subida do evento do filho para os pais). Na Delegação de Eventos, aproveita-se o bubbling para registrar UM único listener no contêiner pai e capturar cliques de vários itens criados dinamicamente.',
          },
          {
            label: 'Comunicação Assíncrona (Fetch API / AJAX e JSON)',
            text: 'A Fetch API envia requisições HTTP em segundo plano (retornando uma Promise) e atualiza apenas o trecho necessário da tela usando async/await e JSON (JSON.parse transforma texto JSON em objeto JS; JSON.stringify faz o inverso). Pegadinha clássica: fetch() NÃO rejeita a Promise em status HTTP 404 ou 500 — só rejeita em erro de rede; por isso deve-se sempre verificar response.ok!',
          },
          {
            label: 'Armazenamento no cliente (localStorage vs sessionStorage)',
            text: 'A Web Storage API guarda dados no navegador em pares chave-valor (sempre convertidos para string): localStorage persiste mesmo após fechar o navegador, enquanto sessionStorage é apagado ao fechar a aba. Ambos respeitam a Política de Mesma Origem (Same-Origin Policy) e NÃO devem armazenar segredos sensíveis devido ao risco de leitura via XSS.',
          },
        ],
      },
      {
        heading: 'Os 5 tópicos de JavaScript que mais derrubam candidatos em questões de código',
        paragraphs: [
          'Quando a prova apresenta um trecho de código JavaScript perguntando "qual será a saída no console?", quase sempre está testando um destes cinco comportamentos:',
        ],
        bullets: [
          {
            label: 'var vs let vs const e Hoisting',
            text: 'var possui escopo de FUNÇÃO (vaza de blocos if/for) e sofre hoisting sendo inicializada como undefined. let e const possuem escopo de BLOCO ({}) e ficam na Temporal Dead Zone até a linha de declaração (acessar antes lança ReferenceError). Atenção: const impede REATRIBUIR a referência, mas objetos e arrays declarados com const continuam mutáveis (ex.: lista.push(10) funciona!).',
          },
          {
            label: 'Igualdade == vs === e valores falsy',
            text: 'O operador == (igualdade abstrata) realiza coerção automática de tipos ("5" == 5 resulta true; 0 == false resulta true). Já === (igualdade estrita) exige mesmo valor E mesmo tipo ("5" === 5 resulta false). Os valores falsy são apenas: false, 0, -0, "", null, undefined e NaN — pegadinha: array vazio [] e objeto vazio {} são TRUTHY!',
          },
          {
            label: 'Closures e Arrow Functions (this léxico)',
            text: 'Uma Closure ocorre quando uma função interna mantém acesso às variáveis do escopo externo mesmo após a função externa já ter finalizado — técnica fundamental para encapsular variáveis privadas. Já as Arrow Functions (x => x * 2) não criam seu próprio valor de this: elas herdam o this léxico do contexto onde foram definidas.',
          },
          {
            label: 'Métodos funcionais de Array (map, filter, reduce)',
            text: 'map() transforma cada item retornando um novo array do mesmo tamanho; filter() cria um novo array apenas com elementos que atendem a uma condição booleana; reduce() condensa todos os itens em um único resultado acumulado (soma, média, agrupamento). Nenhum dos três modifica o array original.',
          },
          {
            label: 'Event Loop: Microtasks (Promises) vs Macrotasks (setTimeout)',
            text: 'JavaScript executa em thread única (single-threaded), mas lida com operações assíncronas via Event Loop. Regra de ouro para acertar questões de ordem de impressão: 1º roda todo o código síncrono na Call Stack; 2º esvazia TODA a fila de Microtasks (Promise.then, catch, continuação de await); 3º só depois executa a próxima Macrotask (setTimeout, setInterval). Logo, Promise.resolve().then(...) SEMPRE imprime antes de setTimeout(..., 0)!',
          },
        ],
      },
    ],
    tableTitle: 'Mapa rápido: recursos de JavaScript e as pegadinhas clássicas de certames',
    tableHeaders: ['Recurso JS', 'Função na dinamização', 'Comportamento correto', 'Pegadinha de prova'],
    tableRows: [
      [
        'textContent vs innerHTML',
        'Atualizar conteúdo de elementos no DOM.',
        'textContent insere texto literal; innerHTML interpreta marcação HTML.',
        'Usar innerHTML com input do usuário sem sanitização abre vulnerabilidade XSS.',
      ],
      [
        'var / let / const',
        'Declarar variáveis e constantes com escopo controlado.',
        'var = escopo de função; let/const = escopo de bloco.',
        'Achar que const congela objetos/arrays: const bloqueia reatribuição, não mutação interna.',
      ],
      [
        '== vs ===',
        'Comparar dados vindos de formulários e APIs.',
        '== faz coerção de tipo; === exige valor E tipo idênticos.',
        'null == undefined é true, mas null === undefined é false.',
      ],
      [
        'Fetch API + async/await',
        'Consumir APIs REST sem recarregar a página (AJAX).',
        'Retorna Promise; resposta JSON exige await resp.json().',
        'fetch() NÃO cai no catch em erro HTTP 404/500 — só falha em erro de rede.',
      ],
      [
        'Event Loop (Micro vs Macro)',
        'Executar I/O assíncrono sem travar a interface (UI).',
        'Call Stack (síncrono) → Microtasks (Promise) → Macrotasks (setTimeout).',
        'Achar que setTimeout(fn, 0) roda antes de uma Promise já resolvida (FALSO!).',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo Cesgranrio / FGV · JavaScript e Event Loop',
    questionStatement:
      'Analise o seguinte comportamento em JavaScript moderno (ES6+) no navegador: um script executa sequencialmente (1) console.log("A"); (2) setTimeout(() => console.log("B"), 0); (3) Promise.resolve().then(() => console.log("C")); e (4) console.log("D"). Considerando o funcionamento do Event Loop e das APIs do navegador para dinamização de páginas, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'A saída no console será A, B, C, D, pois o setTimeout com atraso 0 executa imediatamente antes da Promise.',
        correta: false,
        explicacao:
          'Incorreta. Tanto setTimeout quanto Promise.then são assíncronos (rodam somente após o código síncrono A e D), e Microtasks (Promise) têm prioridade sobre Macrotasks (setTimeout).',
      },
      {
        letra: 'B',
        texto:
          'A saída no console será A, D, C, B, pois o código síncrono executa primeiro na Call Stack, seguido pela fila de Microtasks (Promise.then) e, por fim, pela fila de Macrotasks (setTimeout).',
        correta: true,
        explicacao:
          'Correta! Primeiro imprimem as instruções síncronas "A" e "D"; ao esvaziar a Call Stack, o Event Loop drena a fila de Microtasks (imprimindo "C") antes de puxar a Macrotask do setTimeout (imprimindo "B").',
      },
      {
        letra: 'C',
        texto:
          'Ao utilizar a Fetch API para consultar uma rota inexistente que retorne status HTTP 404, a Promise retornada por fetch() é automaticamente rejeitada e capturada pelo bloco catch.',
        correta: false,
        explicacao:
          'Incorreta — pegadinha clássica! A Fetch API só rejeita a Promise em falhas de rede ou bloqueio de requisição; respostas HTTP 404 ou 500 resolvem a Promise normalmente com response.ok === false.',
      },
      {
        letra: 'D',
        texto:
          'Para inserir texto digitado pelo usuário em um elemento do DOM prevenindo ataques XSS, a propriedade innerHTML é mais segura do que textContent, pois escapa automaticamente tags <script>.',
        correta: false,
        explicacao:
          'Incorreta (invertida!). innerHTML interpreta marcação HTML e favorece XSS; a propriedade segura que trata tudo como texto puro literal é textContent.',
      },
    ],
    conclusionText:
      'Fixou manipulação do DOM, Eventos, Fetch API, escopo let/const, closures e a ordem do Event Loop? Agora pratique completando códigos reais de JavaScript na Digitação e revise nos Flashcards!',
    relatedSlugs: [
      'html5-css3-bootstrap-estilizacao-concursos',
      'python-list-dict-try-except',
      'mensageria-tipos-de-exchange-filas',
    ],
    seo: {
      title: 'JavaScript para Concursos de TI: DOM, Fetch, ES6 e Event Loop',
      description:
        'Guia completo de JavaScript para certames de TI: DOM, Eventos, Fetch API, var/let/const, == vs ===, Closures, map/filter/reduce e Event Loop com questão comentada.',
      keywords: [
        'javascript concursos ti',
        'manipulacao dom eventos fetch api',
        'var let const hoisting closure javascript',
        'event loop microtasks macrotasks promise settimeout',
        'javascript es6 cesgranrio fgv cebraspe',
      ],
    },
  },
];

export const getBlogArticleBySlug = (slug: string): BlogArticle | undefined =>
  BLOG_ARTICLES.find((article) => article.slug === slug);

export function formatBlogDateBR(isoDate?: string): string {
  const dateStr = isoDate || '2026-12-04';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
