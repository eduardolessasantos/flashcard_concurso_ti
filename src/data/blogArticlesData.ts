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
import imgJavaMavenStructure from '../assets/images/blog_java_maven_structure_1796651561697.jpg';
import imgJavaAnnotationsCrud from '../assets/images/blog_java_annotations_crud_1796651564374.jpg';
import imgPythonDjangoProjetos from '../assets/images/blog_python_django_projetos_1796654435317.jpg';
import imgDockerComposeComandos from '../assets/images/blog_docker_compose_comandos_1796654437190.jpg';
import imgKubernetesCluster from '../assets/images/blog_kubernetes_arquitetura_cluster_1796654437082.jpg';
import imgIpv4Ipv6Subredes from '../assets/images/blog_ipv4_ipv6_mascara_subredes_1796733238533.jpg';
import imgTypescriptServiceUx from '../assets/images/blog_typescript_service_ux_1797025696544.jpg';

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
  codeBlock?: {
    title: string;
    content: string;
  };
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
  introCodeBlock?: {
    title: string;
    content: string;
  };
  introTable?: {
    title: string;
    headers: string[];
    rows: string[][];
    macete?: string;
  };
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
  faqs?: {
    question: string;
    answer: string;
  }[];
  continueStudying?: {
    label: string;
    description: string;
    href: string;
    slug?: string;
  }[];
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
    readingTime: '6 min de leitura',
    level: 'Intermediário',
    updatedAt: '2026-12-16',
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
    sections: [
      {
        heading: 'Como o Índice Hash funciona por baixo dos panos (Buckets e Colisões)',
        paragraphs: [
          'No índice Hash, o SGBD aplica uma função de espalhamento h(chave) diretamente sobre o valor pesquisado para calcular o endereço do bucket (cesto de páginas em disco) onde o ponteiro para a tupla está armazenado. Quando não há colisões excessivas, o custo médio de leitura é constante — O(1) — exigindo apenas um acesso direto ao bucket calculado.',
          'Justamente porque a função hash busca distribuir as chaves de maneira uniforme e pseudoaleatória para evitar agrupamento, valores numericamente ou alfabeticamente vizinhos (como 2026-01-01 e 2026-01-02) acabam em buckets completamente distantes. É por isso que o índice Hash não consegue percorrer intervalos (BETWEEN, >, <), não otimiza ORDER BY e não atende consultas por prefixo (LIKE \'TI%\').',
        ],
        bullets: [
          {
            label: 'Colisões e overflow',
            text: 'Quando duas chaves distintas produzem o mesmo endereço de bucket, ocorre colisão — resolvida por encadeamento em páginas de overflow ou técnicas de hash dinâmico (extensível e linear), que crescem sob demanda sem reorganizar toda a tabela.',
          },
          {
            label: 'Igualdade em chave composta',
            text: 'Um índice Hash composto sobre (cpf, ano) só é usado quando a consulta informa TODOS os atributos da chave composta com igualdade (=); filtrar apenas por cpf não aproveita o hash calculado sobre o par completo.',
          },
        ],
      },
      {
        heading: 'Árvore B+ vs Árvore B: o detalhe estrutural e a Regra do Prefixo',
        paragraphs: [
          'A Árvore B+ é a estrutura padrão da imensa maioria dos SGBDs relacionais (PostgreSQL, MySQL/InnoDB, Oracle, SQL Server). Trata-se de uma árvore m-ária balanceada — todas as folhas ficam exatamente na mesma profundidade — com alto fator de ramificação (fan-out), o que permite indexar dezenas de milhões de registros com apenas 3 ou 4 níveis de altura em disco.',
          'A diferença decisiva que o Cebraspe e a FGV cobram entre Árvore B e Árvore B+ está no armazenamento dos ponteiros de dados: na Árvore B tradicional, chaves e ponteiros para registros aparecem tanto nos nós internos quanto nas folhas; já na Árvore B+, os nós internos guardam apenas chaves de roteamento, enquanto TODAS as chaves e ponteiros para registros ficam nos nós-folha, que são encadeados sequencialmente em lista ligada. Assim, em um BETWEEN, o SGBD desce até a primeira folha em O(log n) e percorre as folhas seguintes lateralmente sem voltar à raiz.',
        ],
        codeBlock: {
          title: 'SQL — Regra do Prefixo Mais à Esquerda em Índice Composto B+',
          content: `-- Índice B+ composto criado em (orgao_id, data_pagamento, status)
CREATE INDEX idx_pag_composto
  ON pagamentos (orgao_id, data_pagamento, status);

-- USA o índice B+ (respeita o prefixo da esquerda para a direita):
SELECT * FROM pagamentos WHERE orgao_id = 12;
SELECT * FROM pagamentos WHERE orgao_id = 12 AND data_pagamento BETWEEN '2026-01-01' AND '2026-01-31';

-- NÃO aproveita o índice B+ de forma eficiente (pulou a 1ª coluna orgao_id):
SELECT * FROM pagamentos WHERE data_pagamento = '2026-01-15';

-- NÃO usa índice B+ padrão (curinga % no início impede busca ordenada):
SELECT * FROM servidores WHERE nome LIKE '%SILVA';`,
        },
      },
      {
        heading: 'Armadilhas clássicas de FGV, Cebraspe e Cesgranrio',
        paragraphs: [
          'Além de escolher entre Hash e B+, as bancas exploram o impacto dos índices nas operações de escrita e em predicados SQL específicos. Revise estes quatro pontos antes de resolver a questão comentada:',
        ],
        bullets: [
          {
            label: 'Trade-off de leitura vs escrita',
            text: 'Criar índices em excesso acelera SELECT, mas penaliza INSERT, UPDATE e DELETE, pois cada modificação de dados exige atualizar todas as estruturas de índice associadas e consome espaço adicional em disco.',
          },
          {
            label: 'Árvore B+ também faz igualdade',
            text: 'Cuidado com itens restritivos do Cebraspe dizendo que "Árvore B+ só serve para intervalos": ela atende perfeitamente igualdade exata (=) em O(log n) e, na prática, costuma ser preferida mesmo para chaves primárias.',
          },
          {
            label: 'LIKE com prefixo vs sufixo',
            text: 'LIKE \'ANA%\' pode usar índice B+ (equivale a um intervalo ordenado de strings), enquanto LIKE \'%ANA\' ou LIKE \'%ANA%\' exige varredura completa em índice B+ comum.',
          },
          {
            label: 'Index-Only Scan (Índice de Cobertura)',
            text: 'Quando todas as colunas do SELECT e do WHERE já estão presentes nas folhas da Árvore B+, o SGBD responde à consulta lendo apenas o índice, sem acessar a tabela principal (heap).',
          },
        ],
      },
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
    relatedSlugs: [
      'normalizacao-banco-de-dados-1fn-2fn-3fn',
      'propriedades-acid-niveis-isolamento-sql',
      'modelo-osi-vs-tcp-ip-portas-protocolos',
    ],
    seo: {
      title: 'Hash vs Árvore B+: o macete pra não errar em concursos',
      description:
        'Aprenda a diferença entre índice Hash e Árvore B+ para concursos de TI com tabela comparativa, macete de prova e revisão com flashcards SRS.',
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
    readingTime: '6 min de leitura',
    level: 'Básico',
    updatedAt: '2026-12-16',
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
    sections: [
      {
        heading: 'Os outros 3 princípios que completam os 10 do Art. 6º (mais a Boa-fé)',
        paragraphs: [
          'Para não ser surpreendido quando a prova exigir o rol completo do Art. 6º da Lei nº 13.709/2018, vale memorizar que o caput exige a observância da boa-fé e lista mais três princípios que dialogam diretamente com governança de TI e auditoria de sistemas:',
        ],
        bullets: [
          {
            label: '8. Prevenção',
            text: 'Adoção de medidas ANTES que o dano aconteça (ex.: elaboração de Relatório de Impacto à Proteção de Dados — RIPD, testes de intrusão periódicos e revisão de permissões antes de colocar um sistema em produção).',
          },
          {
            label: '9. Não discriminação',
            text: 'Impossibilidade de realização do tratamento para fins discriminatórios ilícitos ou abusivos — muito cobrado em cenários de algoritmos de IA, análise de crédito ou triagem automatizada que penalizam grupos protegidos.',
          },
          {
            label: '10. Responsabilização e prestação de contas (Accountability)',
            text: 'O agente de tratamento não apenas deve cumprir a lei, mas precisa DEMONSTRAR a adoção de medidas eficazes e capazes de comprovar o cumprimento das normas (logs auditáveis, políticas documentadas e trilhas de consentimento).',
          },
        ],
      },
      {
        heading: 'Privacidade desde a Concepção (Privacy by Design) na prática de TI',
        paragraphs: [
          'Em provas modernas da FGV e da Cesgranrio para Analista de Sistemas, a LGPD aparece conectada à engenharia de software e à arquitetura de banco de dados. Um conceito-chave é distinguir dado anonimizado de dado pseudonimizado:',
          'Na anonimização (Art. 5º, XI e Art. 12), meios técnicos razoáveis impedem a associação direta ou indireta ao indivíduo de forma irreversível — por isso, o dado efetivamente anonimizado NÃO é considerado dado pessoal pela LGPD (salvo se o processo puder ser revertido). Já na pseudonimização (Art. 13, § 4º), o dado perde a associação direta, mas pode ser religado ao titular mediante informação adicional mantida separadamente em ambiente controlado e seguro; logo, o dado pseudonimizado CONTINUA sendo dado pessoal protegido pela lei.',
        ],
        bullets: [
          {
            label: 'Minimização em APIs e DTOs',
            text: 'Retornar apenas os campos estritamente necessários no JSON de resposta evita exposição acidental de CPF, telefone ou endereço em logs de front-end (princípios da Necessidade e Segurança).',
          },
          {
            label: 'Retenção e descarte automático',
            text: 'Alcançada a finalidade do tratamento (Art. 15), o dado deve ser eliminado, respeitadas as exceções legais de conservação (como cumprimento de obrigação legal ou regulatória pelo controlador).',
          },
          {
            label: 'Consentimento não é a única base legal',
            text: 'Pegadinha clássica: o tratamento de dados pessoais NÃO depende sempre de consentimento. O Art. 7º prevê 10 bases legais — incluindo cumprimento de obrigação legal, execução de políticas públicas pela Administração Pública e execução de contrato.',
          },
        ],
      },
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
    relatedSlugs: [
      'iso-27002-2022-4-temas-93-controles',
      'criptografia-simetrica-assimetrica-assinatura-digital',
      'blockchain-concursos-ti-conceitos-aplicacoes',
    ],
    seo: {
      title: '7 Princípios da LGPD para Concursos: Resumo e Macete',
      description:
        'Entenda o que é LGPD e domine os 7 princípios para concursos de TI com tabela resumo, macete de prova, questão FGV e revisão com flashcards.',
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
    readingTime: '6 min de leitura',
    level: 'Intermediário',
    updatedAt: '2026-12-26',
    title: 'Padrões GOF para concurso de TI',
    cardMacete: 'Observer = avisa todo mundo',
    articleMacete: 'Observer = avisa todo mundo / Strategy = troca o algoritmo / Factory Method = delega a criação',
    image: imgGofPadroes,
    imageAlt:
      'Ilustração flat design de sinal de notificação conectado a três cubos de padrões de projeto GoF',
    introHeading: 'A dúvida da prova',
    introParagraphs: [
      'GOF é o nome dado aos 23 padrões de projeto do livro Gang of Four. Em concurso de TI, você não precisa decorar todos de uma vez: Singleton, Factory Method e Observer estão entre os mais cobrados porque permitem testar criação de objetos, encapsulamento e comunicação entre classes. Abaixo, veja o que cada um resolve, como reconhecer o padrão no enunciado e qual alternativa costuma ser a pegadinha da banca.',
    ],
    introTable: {
      title: 'Tabela comparativa: Singleton, Factory Method e Observer',
      headers: ['Padrão', 'Problema que resolve', 'Palavra-chave no enunciado', 'Pegadinha'],
      rows: [
        [
          'Singleton',
          'Garantir que uma classe tenha apenas uma instância global em toda a aplicação.',
          '"instância única", "ponto global de acesso", "construtor privado"',
          'Banca classifica como Estrutural ou diz que usa construtor público.',
        ],
        [
          'Factory Method',
          'Delegar às subclasses a decisão de qual classe concreta instanciar.',
          '"delega criação às subclasses", "desacoplar new", "método fábrica"',
          'Trocar por Abstract Factory (família de produtos) ou chamar de Comportamental.',
        ],
        [
          'Observer',
          'Notificar automaticamente múltiplos dependentes quando o estado de um objeto muda.',
          '"dependência um-para-muitos", "notificação automática", "inscritos/eventos"',
          'Confundir com Mediator (centraliza comunicação muitos-para-muitos) ou Strategy.',
        ],
      ],
    },
    sections: [
      {
        heading: 'Mapa rápido das 3 categorias do GoF (para nunca trocar na prova)',
        paragraphs: [
          'Uma das questões mais baratas — e mais erradas — em concursos de Engenharia de Software pede apenas a classificação de um padrão GoF. Em vez de tentar decorar os 23 nomes de uma vez, associe o verbo principal de cada categoria:',
        ],
        bullets: [
          {
            label: 'Criacionais (5 padrões — verbo: CRIAR / INSTANCIAR)',
            text: 'Controlam como objetos são criados sem acoplar o cliente às classes concretas: Factory Method, Abstract Factory, Singleton, Builder e Prototype.',
          },
          {
            label: 'Estruturais (7 padrões — verbo: COMPOR / ADAPTAR)',
            text: 'Tratam de como classes e objetos são montados em estruturas maiores: Adapter, Bridge, Composite, Decorator, Facade, Flyweight e Proxy.',
          },
          {
            label: 'Comportamentais (11 padrões — verbo: COMUNICAR / DELEGAR)',
            text: 'Definem algoritmos e a divisão de responsabilidades entre objetos: Observer, Strategy, State, Command, Chain of Responsibility, Iterator, Mediator, Memento, Template Method, Visitor e Interpreter.',
          },
        ],
      },
      {
        heading: 'As 3 comparações que mais derrubam candidatos na FGV',
        paragraphs: [
          'A FGV raramente pergunta uma definição isolada de livro. Ela descreve um problema de manutenção e coloca dois padrões estruturalmente parecidos nas alternativas para testar se você domina a intenção de cada um:',
        ],
        bullets: [
          {
            label: 'Strategy vs State (UML quase idêntico, intenções opostas)',
            text: 'No Strategy, o cliente escolhe e injeta qual algoritmo usar (ex.: frete PAC, SEDEX ou Retirada) e as estratégias não conhecem umas às outras. No State, o comportamento do objeto muda automaticamente quando seu estado interno transita (ex.: Pedido Novo -> Pago -> Enviado -> Cancelado) e os próprios estados costumam controlar a transição.',
          },
          {
            label: 'Factory Method vs Abstract Factory',
            text: 'O Factory Method usa herança (um método de fábrica sobrescrito por subclasses) para criar UM produto. O Abstract Factory usa composição para fornecer uma interface capaz de criar FAMÍLIAS inteiras de produtos relacionados que precisam combinar entre si (ex.: botão + janela + menu no tema Claro ou Escuro).',
          },
          {
            label: 'Observer vs Mediator',
            text: 'No Observer, há uma relação um-para-muitos em que o Subject notifica todos os assinantes quando seu estado muda. No Mediator, um objeto central coordena comunicações complexas muitos-para-muitos entre colegas que não se referenciam diretamente (como uma torre de controle de aeroporto).',
          },
        ],
      },
      {
        heading: 'Exemplo prático de Strategy em código (eliminando cadeias de if/else)',
        paragraphs: [
          'Veja como o padrão Strategy aplica diretamente o Princípio Aberto/Fechado (OCP do SOLID): para adicionar uma nova regra de desconto, basta criar uma nova classe implementando a interface, sem modificar o serviço que já está em produção:',
        ],
        codeBlock: {
          title: 'Java — Padrão Strategy aplicado a regras de cálculo',
          content: `interface RegraDesconto {
    double aplicar(double valor);
}

class DescontoServidor implements RegraDesconto {
    public double aplicar(double valor) { return valor * 0.90; }
}

class DescontoFidelidade implements RegraDesconto {
    public double aplicar(double valor) { return valor * 0.85; }
}

class CalculadoraPedido {
    private RegraDesconto estrategia; // Composição no lugar de if/else

    public CalculadoraPedido(RegraDesconto estrategia) {
        this.estrategia = estrategia;
    }

    public double calcularTotal(double valorBruto) {
        return estrategia.aplicar(valorBruto);
    }
}`,
        },
      },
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
    faqs: [
      {
        question: 'Quais padrões GoF mais caem em concurso de TI?',
        answer:
          'Singleton, Factory Method, Abstract Factory, Adapter, Decorator, Strategy e Observer lideram as cobranças em FGV, Cebraspe e Cesgranrio. Dominar a categoria e o problema central de cada um resolve a maioria das questões.',
      },
      {
        question: 'Qual a diferença entre Singleton e Factory Method?',
        answer:
          'Ambos são padrões Criacionais, mas têm objetivos distintos: Singleton garante uma única instância compartilhada na aplicação, enquanto Factory Method delega às subclasses qual objeto concreto será instanciado.',
      },
      {
        question: 'Observer é padrão Estrutural ou Comportamental?',
        answer:
          'Observer é Comportamental porque trata da comunicação e reação entre objetos quando o estado muda. Padrões Estruturais (como Adapter e Facade) focam na composição de classes e interfaces.',
      },
    ],
    continueStudying: [
      {
        label: 'Annotations em Java (JPA e Spring): impactos no CRUD',
        description: 'Veja como @Entity, Fetch LAZY/EAGER e @Transactional afetam o comportamento de sistemas Java em prova.',
        href: '/blog/java-annotations-crud-jpa-spring-concursos/',
        slug: 'java-annotations-crud-jpa-spring-concursos',
      },
      {
        label: 'List vs Set vs Map em Java para concursos de TI',
        description: 'Compare coleções Java, ordem, duplicidade e a pegadinha clássica do Map fora de Collection.',
        href: '/blog/list-vs-set-vs-map-java/',
        slug: 'list-vs-set-vs-map-java',
      },
      {
        label: 'Núcleo Duro da TI: Engenharia de Software e matérias de maior peso',
        description: 'Entenda como Engenharia de Software e padrões de projeto se encaixam nos 70% mais cobrados das provas.',
        href: '/blog/nucleo-duro-ti-disciplinas-maior-peso/',
        slug: 'nucleo-duro-ti-disciplinas-maior-peso',
      },
    ],
    relatedSlugs: [
      'list-vs-set-vs-map-java',
      'java-estrutura-projeto-maven-pom-xml-camadas',
      'java-annotations-crud-jpa-spring-concursos',
    ],
    seo: {
      title: 'Padrões GOF para concurso: Singleton, Factory e Observer',
      description:
        'Entenda os padrões GOF que mais caem em concurso de TI, com exemplos em Java e macetes para diferenciar Singleton, Factory e Observer na prova.',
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
    readingTime: '6 min de leitura',
    level: 'Básico',
    updatedAt: '2026-12-16',
    title: 'List vs Set vs Map em Java: Tabela Visual e Macete para Concurso TI',
    cardMacete: 'Não pode repetir = Set',
    articleMacete: 'Aceita repetição com índice = List / Não pode repetir = Set / Chave → Valor = Map',
    image: imgJavaCollections,
    imageAlt:
      'Ilustração flat design comparando List, Set e Map na biblioteca de coleções do Java',
    introHeading: 'A dúvida da prova',
    introParagraphs: [
      'A Java Collections Framework aparece em quase toda prova de desenvolvimento de concurso TI, incluindo editais de tribunais como o TJ-RJ (estilo FGV) e estatais como a DATAPREV. As bancas cobram sempre três pegadinhas previsíveis: qual interface barra duplicatas, qual mantém ordenação automática e se Map herda de Collection (spoiler: NÃO herda!). Para resolver em segundos, grave o macete visual: aceita repetição com índice = List, não pode repetir = Set e chave → valor = Map.',
    ],
    sections: [
      {
        heading: 'ArrayList vs LinkedList: complexidade e escolha certa na prova',
        paragraphs: [
          'Dentro da interface List, as duas implementações mais comparadas em concursos são ArrayList e LinkedList. Ambas mantêm a ordem de inserção, aceitam valores duplicados e permitem elementos null, mas possuem estruturas internas completamente diferentes.',
          'O ArrayList usa um array redimensionável contíguo em memória: isso garante acesso aleatório por índice get(i) em tempo constante O(1), porém inserir ou remover no início ou no meio exige deslocar elementos — custo O(n). Já a LinkedList é uma lista duplamente encadeada (que também implementa a interface Deque): inserir ou remover nas extremidades custa O(1), mas acessar um elemento no meio por get(i) exige percorrer os nós em O(n).',
        ],
        bullets: [
          {
            label: 'Quando a banca descreve muita leitura por índice',
            text: 'Prefira ArrayList — além da complexidade O(1) em get(i), os dados contíguos favorecem o cache da CPU.',
          },
          {
            label: 'Vector e CopyOnWriteArrayList',
            text: 'Vector é uma classe legada com métodos sincronizados (thread-safe, porém mais lenta). Em aplicações concorrentes modernas com muitas leituras e poucas escritas, o Java oferece CopyOnWriteArrayList.',
          },
        ],
      },
      {
        heading: 'HashSet, LinkedHashSet e TreeSet: ordem e o contrato equals()/hashCode()',
        paragraphs: [
          'Toda implementação de Set garante unicidade de elementos, mas a forma como eles ficam organizados varia bastante: HashSet usa internamente uma tabela hash (baseada em HashMap) com operações add/contains em média O(1) e SEM garantia de ordem; LinkedHashSet mantém uma lista duplamente ligada paralela para preservar a ordem exata de inserção; e TreeSet usa uma árvore Rubro-Negra (Red-Black Tree) com operações em O(log n), mantendo os elementos sempre ordenados conforme Comparable (ordem natural) ou um Comparator.',
          'Pegadinha frequente em provas de Java: ao armazenar objetos próprios (como Servidor ou Processo) em um HashSet ou como chave de um HashMap, você DEVE sobrescrever os métodos equals() e hashCode() de forma consistente. Se dois objetos são iguais segundo equals(), eles obrigatoriamente precisam retornar o mesmo hashCode(); caso contrário, a coleção falhará ao detectar duplicatas ou localizar chaves.',
        ],
      },
      {
        heading: 'HashMap, TreeMap, Hashtable e ConcurrentHashMap: nulos e concorrência',
        paragraphs: [
          'Apesar de fazer parte do framework Java Collections, a interface Map NÃO herda de Collection (nem de Iterable) porque armazena pares chave → valor em vez de elementos isolados. Para percorrer um Map, o código usa as visões keySet(), values() ou entrySet().',
          'As bancas adoram cobrar as diferenças quanto a valores nulos e segurança em múltiplas threads: HashMap permite UMA chave null e vários valores null, mas não é thread-safe; TreeMap ordena pelas chaves e não aceita chave null (lança NullPointerException ao comparar); já Hashtable (legado) e ConcurrentHashMap (moderno, com travamento granular por segmento/bucket) são thread-safe e NÃO aceitam nem chave null nem valor null.',
        ],
        codeBlock: {
          title: 'Java — Comportamento prático de List, Set e Map',
          content: `List<String> historico = new ArrayList<>();
historico.add("LOGIN");
historico.add("LOGIN"); // Aceita duplicata -> tamanho 2

Set<String> cpfsUnicos = new HashSet<>();
cpfsUnicos.add("111.222.333-44");
cpfsUnicos.add("111.222.333-44"); // Ignorado -> tamanho 1

Map<String, String> cargos = new HashMap<>();
cargos.put("MAT-01", "Analista TI");
cargos.put("MAT-01", "Auditor TI"); // Sobrescreve o valor da mesma chave
cargos.put(null, "Sem Matricula");  // Valido no HashMap (proibido no ConcurrentHashMap)`,
        },
      },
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
    relatedSlugs: [
      'java-estrutura-projeto-maven-pom-xml-camadas',
      'java-annotations-crud-jpa-spring-concursos',
      'gof-3-padroes-fgv',
    ],
    seo: {
      title: 'List vs Set vs Map em Java para Concurso TI (Com Macete)',
      description:
        'Compare List, Set e Map em Java para concursos de TI (FGV e Cebraspe): tabela visual, pegadinha do Map fora de Collection e flashcards grátis.',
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
    readingTime: '6 min de leitura',
    level: 'Básico',
    updatedAt: '2026-12-16',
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
    sections: [
      {
        heading: 'Onde a Cadeia de Valor (SVC) entra no Sistema de Valor de Serviço (SVS)',
        paragraphs: [
          'O Sistema de Valor de Serviço (SVS) descreve como todos os componentes e atividades de uma organização trabalham juntos para facilitar a cocriação de valor. Na esquerda entram Oportunidade e Demanda; no centro atuam 5 componentes integrados; na direita sai o Valor percebido pelas partes interessadas.',
          'Fique atento a uma pegadinha recorrente do Cebraspe: as 4 Dimensões do Gerenciamento de Serviço (Organizações e Pessoas; Informação e Tecnologia; Parceiros e Fornecedores; Fluxos de Valor e Processos) envolvem e sustentam o SVS inteiro, mas NÃO são listadas entre os 5 componentes internos do SVS.',
        ],
        bullets: [
          {
            label: 'Os 5 componentes internos do SVS',
            text: '(1) Princípios Orientadores (7 princípios), (2) Governança, (3) Cadeia de Valor de Serviço — SVC (6 atividades), (4) Práticas (34 práticas de gerenciamento) e (5) Melhoria Contínua.',
          },
          {
            label: 'Papel central da SVC',
            text: 'A Cadeia de Valor de Serviço é o modelo operacional que transforma demanda em produtos e serviços valiosos, consumindo recursos de diferentes práticas do ITIL 4 conforme o cenário.',
          },
        ],
      },
      {
        heading: 'Fluxos de Valor (Value Streams) na prática: dois cenários de prova',
        paragraphs: [
          'Como as 6 atividades da SVC não obedecem a uma sequência engessada, cada organização combina essas atividades em jornadas específicas chamadas Fluxos de Valor (Value Streams). Entender dois exemplos concretos elimina qualquer dúvida na hora da prova:',
        ],
        bullets: [
          {
            label: 'Cenário 1 — Restauração de incidente crítico',
            text: 'Um sistema judicial cai (Demanda) -> Central de Serviços registra o chamado e comunica o usuário (Engajar) -> Equipe técnica diagnostica e restabelece o serviço dentro do SLA (Entregar e Suportar) -> Após o fechamento, a equipe revisa a causa raiz para evitar recorrência (Melhorar) -> Valor restaurado.',
          },
          {
            label: 'Cenário 2 — Lançamento de um novo módulo web',
            text: 'Área de negócio solicita novo recurso (Demanda) -> Levantamento com stakeholders (Engajar) -> Priorização no portfólio e orçamento (Planejar) -> Especificação de arquitetura e critérios de aceite (Desenhar e fazer a transição) -> Desenvolvimento do código e provisionamento de nuvem (Obter/Construir) -> Testes integrados e implantação controlada (Desenhar e fazer a transição) -> Operação assistida em produção (Entregar e Suportar).',
          },
        ],
      },
      {
        heading: 'ITIL v3 vs ITIL 4: as 3 mudanças que as bancas adoram cobrar',
        paragraphs: [
          'Muitas questões da FGV e do Cebraspe misturam propositalmente conceitos da ITIL v3 (2011) em enunciados sobre o ITIL 4 para testar se o candidato está atualizado:',
        ],
        bullets: [
          {
            label: 'De Processos para Práticas (34 no total)',
            text: 'A ITIL v3 organizava o conteúdo em 26 processos e 4 funções. O ITIL 4 evoluiu para 34 Práticas de Gerenciamento divididas em 14 de Gerenciamento Geral, 17 de Gerenciamento de Serviço e 3 de Gerenciamento Técnico.',
          },
          {
            label: 'De Ciclo de Vida Linear para SVC Flexível',
            text: 'Em vez dos 5 estágios rígidos da v3 (Estratégia, Desenho, Transição, Operação e Melhoria Contínua), a SVC do ITIL 4 permite combinações dinâmicas compatíveis com Agile, DevOps e Lean.',
          },
          {
            label: 'De Entrega Unilateral para Cocriação de Valor',
            text: 'No ITIL 4, o provedor de TI não "entrega valor sozinho": o valor é sempre COCRIADO por meio da colaboração ativa entre provedor, consumidor e demais partes interessadas.',
          },
        ],
      },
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
    relatedSlugs: [
      'cobit-2019-governanca-vs-gestao-edm',
      'cloud-computing-iaas-paas-saas-modelos-servico',
      'iso-27002-2022-4-temas-93-controles',
    ],
    seo: {
      title: 'ITIL 4: Cadeia de Valor (SVC) em 5 Minutos para Provas',
      description:
        'Domine as 6 atividades da Cadeia de Valor de Serviço do ITIL 4 com tabela resumo, macete de memorização, questão FGV e flashcards gratuitos.',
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
    readingTime: '6 min de leitura',
    level: 'Básico',
    updatedAt: '2026-12-16',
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
    sections: [
      {
        heading: 'Mutabilidade, fatiamento (slicing) e cópia rasa em listas Python',
        paragraphs: [
          'Em Python 3, saber quais tipos nativos são mutáveis e quais são imutáveis resolve dezenas de questões de trace de código. Listas (list), dicionários (dict) e conjuntos (set) são mutáveis — ou seja, podem ser alterados in-place sem criar um novo objeto em memória. Já tuplas (tuple), strings (str), inteiros (int) e frozenset são imutáveis.',
          'Outro alvo favorito da FGV é o fatiamento lista[inicio:fim:passo]: o índice de início é inclusivo e o índice de fim é EXCLUSIVO. Além disso, diferentemente do acesso direto lista[99] (que lança IndexError), o fatiamento lista[1:99] NÃO lança erro — ele apenas retorna até o último elemento disponível. E cuidado ao copiar listas: fazer b = a cria apenas outra referência para a MESMA lista em memória; para criar uma cópia rasa independente, use b = a.copy() ou b = a[:].',
        ],
        bullets: [
          {
            label: 'Índices negativos',
            text: 'lista[-1] acessa o último elemento, lista[-2] o penúltimo, e lista[::-1] gera uma nova lista invertida.',
          },
          {
            label: 'append() vs extend()',
            text: 'a.append([3, 4]) insere a lista inteira como UM único elemento aninhado; a.extend([3, 4]) desempacota e adiciona cada item separadamente ao final.',
          },
        ],
      },
      {
        heading: 'Dicionários (dict): chaves hashables, .get() e ordem de inserção',
        paragraphs: [
          'Um dict associa chaves únicas a valores em tempo médio O(1) usando tabela hash. Por exigir hash estável, toda chave de dicionário precisa ser imutável (hashable): strings, números e tuplas contendo apenas imutáveis podem ser chaves, mas tentar usar uma list como chave dispara TypeError: unhashable type: \'list\'.',
          'A partir do Python 3.7, os dicionários passaram a garantir oficialmente a preservação da ordem de inserção das chaves. Ao consultar uma chave que pode não existir, d[chave] dispara KeyError, enquanto d.get(chave, padrao) retorna o valor padrão (ou None se omitido) sem interromper o fluxo — e d.setdefault(chave, valor) retorna o valor existente ou insere e retorna o valor padrão caso a chave esteja ausente.',
        ],
      },
      {
        heading: 'Fluxo completo de try / except / else / finally (e a pegadinha do return)',
        paragraphs: [
          'Quando há múltiplos blocos except, Python testa de cima para baixo e executa apenas o primeiro que casar com a exceção (por isso, coloque exceções específicas como KeyError ou ValueError ANTES de Exception genérica). Se nenhuma exceção ocorrer no try, o bloco else executa logo em seguida. Por fim, o bloco finally executa SEMPRE — mesmo quando existe um comando return dentro do try ou do except.',
        ],
        codeBlock: {
          title: 'Python 3 — Trace clássico com return dentro de try + finally',
          content: `def consultar_nota(notas, disciplina):
    try:
        valor = notas[disciplina]
    except KeyError:
        print("ERRO")
        return -1
    else:
        print("OK")
        return valor
    finally:
        print("FIM") # Executa SEMPRE, antes de devolver o retorno!

# Chamada 1: consultar_nota({"bd": 9}, "bd") -> imprime "OK", depois "FIM", retorna 9
# Chamada 2: consultar_nota({"bd": 9}, "ia") -> imprime "ERRO", depois "FIM", retorna -1`,
        },
      },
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
    relatedSlugs: [
      'python-django-framework-arquitetura-tipos-de-projetos',
      'list-vs-set-vs-map-java',
      'javascript-dinamizacao-sites-concursos-ti',
    ],
    seo: {
      title: 'Python List, Dict e Try/Except: Macete para Concursos',
      description:
        'Revise list, dict, KeyError, else e finally em Python 3 para concursos de TI com tabela comparativa, questão FGV e revisão com flashcards SRS.',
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
    updatedAt: '2026-12-04',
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
      'cobit-2019-governanca-vs-gestao-edm',
    ],
    seo: {
      title: 'Por onde começar nos concursos de TI: Editais e Ciclo',
      description:
        'Guia direto para iniciar nos concursos públicos de TI: escolha de foco, perfil das bancas, ciclo 60/40 e como estudar grátis com flashcards.',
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
    updatedAt: '2026-12-04',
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
      'normalizacao-banco-de-dados-1fn-2fn-3fn',
    ],
    seo: {
      title: 'Núcleo Duro da TI em Concursos: Disciplinas de Maior Peso',
      description:
        'Descubra os pilares que concentram 70% das provas de TI: Engenharia, Governança, Banco de Dados, Redes, Segurança e revisão com flashcards SRS.',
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
    updatedAt: '2026-12-04',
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
      title: 'Revisão, Caderno de Erros e Reta Final em Concursos TI',
      description:
        'Aprenda a usar caderno de erros em 1 linha, revisões espaçadas de 15 minutos e simulados para fixar a teoria com flashcards SRS na reta final.',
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
      'propriedades-acid-niveis-isolamento-sql',
      'hash-vs-arvore-b-mais',
      'modelo-osi-vs-tcp-ip-portas-protocolos',
    ],
    seo: {
      title: 'Normalização de Banco de Dados: 1FN, 2FN, 3FN e BCNF',
      description:
        'Domine 1FN, 2FN, 3FN e BCNF para concursos de TI com macete rápido, tabela comparativa, questão comentada estilo FGV e flashcards gratuitos.',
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
      'mensageria-tipos-de-exchange-filas',
    ],
    seo: {
      title: 'ACID e Níveis de Isolamento SQL: Tabela e Macete',
      description:
        'Domine propriedades ACID, dirty read, phantom read e níveis de isolamento ANSI SQL para concursos de TI e fixe tudo com flashcards gratuitos.',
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
      'cobit-2019-governanca-vs-gestao-edm',
    ],
    seo: {
      title: 'ISO/IEC 27002:2022 para Concursos: 4 Temas e 93 Controles',
      description:
        'Resumo direto da ABNT NBR ISO/IEC 27002:2022 para concursos de TI: os 4 temas (OPFT), 93 controles, 5 atributos, tabela e revisão em flashcards.',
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
      'blockchain-concursos-ti-conceitos-aplicacoes',
    ],
    seo: {
      title: 'Criptografia Simétrica, Assimétrica e Assinatura Digital',
      description:
        'Entenda AES, RSA, SHA-256 e assinatura digital (ICP-Brasil) sem confundir chave pública e privada com tabela comparativa e flashcards de TI.',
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
      'cloud-computing-iaas-paas-saas-modelos-servico',
      'iso-27002-2022-4-temas-93-controles',
    ],
    seo: {
      title: 'COBIT 2019 para Concursos: Governança (EDM) vs Gestão',
      description:
        'Domine os 5 domínios (EDM, APO, BAI, DSS, MEA), os 40 objetivos e os 7 componentes do COBIT 2019 com tabela resumo e revisão com flashcards.',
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
      'ipv4-ipv6-calculo-mascara-subredes-concursos',
      'docker-compose-yml-containers-principais-comandos',
      'kubernetes-k8s-arquitetura-configuracao-funcionamento',
    ],
    seo: {
      title: 'Modelo OSI vs TCP/IP e Portas Essenciais em Concursos TI',
      description:
        'Compare as 7 camadas do Modelo OSI e 4 do TCP/IP, revise TCP vs UDP e memorize portas padrão para concursos de TI estudando com flashcards SRS.',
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
    title: 'Mensageria e Tipos de Exchange no Concurso TI: Direct, Fanout, Topic e Headers',
    cardMacete: 'Direct = exata / Fanout = broadcast / Topic = curingas (* e #)',
    articleMacete:
      'Direct = chave exata · Fanout = todas as filas (broadcast) · Topic = * (1 palavra) e # (0 ou mais) · Headers = cabeçalho (all/any)',
    image: imgMensageriaExchanges,
    imageAlt:
      'Ilustração flat design de hub broker de mensageria roteando envelopes para múltiplas filas de processamento assíncrono',
    introHeading: 'Por que mensageria e Exchanges caem tanto em provas de TI',
    introParagraphs: [
      'Com microsserviços e arquitetura orientada a eventos dominando editais de concurso TI — de estatais como DATAPREV e Serpro a tribunais como o TJ-RJ —, mensageria assíncrona (AMQP/RabbitMQ) virou figurinha carimbada na FGV, Cebraspe e Cesgranrio. A primeira pegadinha clássica é lembrar que o produtor NUNCA envia direto para a fila, e sim para um Exchange; para acertar qualquer questão, fixe o macete visual do GIF abaixo: Direct = chave exata, Fanout = todas as filas (broadcast), Topic = curingas (* para 1 palavra e # para 0 ou mais) e Headers = cabeçalho (all/any).',
      'No protocolo AMQP (base do RabbitMQ), o Exchange consulta suas regras de vinculação (bindings) para decidir para qual fila — ou para quantas filas — aquela mensagem será roteada, garantindo baixo acoplamento e tolerância a picos de tráfego em comparação com chamadas HTTP síncronas.',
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
      'java-annotations-crud-jpa-spring-concursos',
      'list-vs-set-vs-map-java',
    ],
    seo: {
      title: 'Mensageria no Concurso TI: Direct, Fanout, Topic e Headers',
      description:
        'Domine mensageria AMQP e RabbitMQ para concursos de TI: Direct, Fanout, Topic, Headers e DLQ com esquema visual, macete e flashcards grátis.',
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
    title: 'Blockchain para Concurso TI: Conceitos, Consenso e Aplicações',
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
      'Se você estuda para concurso TI em editais como DATAPREV, Serpro, bancos públicos e tribunais, saiba que Blockchain deixou de ser tema de criptomoeda e virou questão técnica certa na FGV, Cebraspe e Cesgranrio. Em vez de decorar teoria longa, guarde o macete visual: Hash do bloco anterior garante imutabilidade (efeito avalanche) e o consenso distribuído (PoW, PoS ou PBFT) impede fraudes sem autoridade central — tudo explicado passo a passo no GIF animado abaixo, junto com Merkle Tree, Smart Contracts e LGPD.',
      'As bancas raramente perguntam sobre cotação de moedas: o foco real está na arquitetura de livro-razão distribuído (DLT), nas propriedades criptográficas que garantem integridade e imutabilidade, nos algoritmos de consenso (PoW, PoS, PBFT), na diferença entre redes públicas, privadas e de consórcio, nos Smart Contracts (com Oráculos) e nos desafios de aplicação com a LGPD (incluindo projetos como o Drex e a Rede Blockchain Brasil).',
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
      title: 'Blockchain para Concurso TI: Hash, Consenso e Aplicações',
      description:
        'Entenda Blockchain para concursos de TI (FGV e Cebraspe): Hash, Merkle Tree, PoW vs PoS, Smart Contracts e LGPD com macete e flashcards SRS.',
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
    updatedAt: '2026-12-26',
    title: 'IaaS, PaaS e SaaS: qual é a diferença?',
    cardMacete: 'IaaS = infra / PaaS = código / SaaS = pronto / FaaS = evento',
    articleMacete:
      'IaaS = você gerencia o SO · PaaS = você cuida só do código e dados · SaaS = você só usa · FaaS = paga só quando a função roda (e dados/acessos são SEMPRE sua responsabilidade!)',
    image: imgCloudModelosServico,
    imageAlt:
      'Ilustração flat design de nuvem conectada a três camadas de arquitetura representando IaaS, PaaS e SaaS',
    introHeading: 'Por que modelos de serviço em Cloud Computing caem em quase toda prova de TI',
    introParagraphs: [
      'IaaS, PaaS e SaaS são os três modelos clássicos de serviço em computação em nuvem. A diferença está no quanto você gerencia e no quanto o provedor gerencia: no IaaS, você controla mais a infraestrutura; no PaaS, você foca na aplicação; no SaaS, você apenas usa o software pronto. Essa divisão de responsabilidade é exatamente o que as bancas cobram.',
      'Na prática, além das cinco características essenciais do NIST (autoatendimento sob demanda, amplo acesso à rede, agrupamento de recursos, elasticidade rápida e serviço medido), a questão mais frequente apresenta cenários reais (migrar um sistema legado, acelerar o deploy de uma API interna ou adotar correio eletrônico corporativo) e pergunta qual modelo — IaaS, PaaS, SaaS, FaaS, CaaS ou DBaaS — oferece o melhor equilíbrio entre controle, custo e velocidade de entrega.',
    ],
    introTable: {
      title: 'Tabela comparativa: IaaS, PaaS e SaaS',
      headers: ['Modelo', 'Você gerencia', 'Provedor gerencia', 'Exemplo'],
      rows: [
        [
          'IaaS',
          'Sistema operacional, runtime, middleware, aplicações e dados.',
          'Hardware físico, virtualização, rede física e data center.',
          'Amazon EC2, Azure Virtual Machines, Google Compute Engine.',
        ],
        [
          'PaaS',
          'Apenas suas aplicações (código-fonte) e dados.',
          'SO, runtime, middleware, servidores, rede e armazenamento.',
          'AWS Elastic Beanstalk, Heroku, Google App Engine, Azure App Service.',
        ],
        [
          'SaaS',
          'Apenas seus dados, usuários e configurações de acesso.',
          'Aplicação pronta, runtime, SO, servidores e toda a infraestrutura.',
          'Google Workspace, Microsoft 365, Salesforce.',
        ],
      ],
      macete:
        'Quanto mais você sobe de IaaS para SaaS, menos infraestrutura você gerencia e mais você apenas consome o serviço.',
    },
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
    faqs: [
      {
        question: 'Em qual modelo o cliente precisa atualizar o sistema operacional?',
        answer:
          'No IaaS (Infraestrutura como Serviço). Como o cliente recebe máquinas virtuais provisionadas, patches do sistema operacional, runtime e aplicação ficam sob responsabilidade da equipe cliente.',
      },
      {
        question: 'No SaaS o provedor é responsável pelos dados e acessos do usuário?',
        answer:
          'Não — essa é uma das maiores pegadinhas de prova. Mesmo no SaaS, a classificação dos dados, o controle de permissões e a governança das contas de usuários continuam sendo responsabilidade do cliente.',
      },
      {
        question: 'Qual a diferença entre modelo de serviço e modelo de implantação?',
        answer:
          'Modelos de serviço (IaaS, PaaS, SaaS) definem o que você controla versus o que o provedor gerencia. Modelos de implantação (Pública, Privada, Híbrida e Comunitária) indicam onde e para quem a nuvem é disponibilizada.',
      },
    ],
    continueStudying: [
      {
        label: 'Docker Compose: comandos principais e exemplo de docker-compose.yml',
        description: 'Aprenda a subir múltiplos containers com um único YAML e revise os comandos mais cobrados em prova.',
        href: '/blog/docker-compose-yml-containers-principais-comandos/',
        slug: 'docker-compose-yml-containers-principais-comandos',
      },
      {
        label: 'Kubernetes (K8s): arquitetura, Control Plane, Pods e Services',
        description: 'Entenda como orquestrar containers em escala na nuvem e acerte questões de DevOps e Cloud.',
        href: '/blog/kubernetes-k8s-arquitetura-configuracao-funcionamento/',
        slug: 'kubernetes-k8s-arquitetura-configuracao-funcionamento',
      },
      {
        label: 'Mensageria AMQP e RabbitMQ: Direct, Fanout, Topic e Headers',
        description: 'Domine filas assíncronas, exchanges e DLQ em arquiteturas distribuídas e microsserviços.',
        href: '/blog/mensageria-tipos-de-exchange-filas/',
        slug: 'mensageria-tipos-de-exchange-filas',
      },
    ],
    relatedSlugs: [
      'cobit-2019-governanca-vs-gestao-edm',
      'itil4-cadeia-de-valor',
      'kubernetes-k8s-arquitetura-configuracao-funcionamento',
    ],
    seo: {
      title: 'IaaS, PaaS e SaaS: diferenças para concurso de TI',
      description:
        'Entenda a diferença entre IaaS, PaaS e SaaS para concurso de TI, com exemplos, responsabilidades de cada modelo e macete para não errar na prova.',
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
      'typescript-vs-javascript-tratamento-service-sanitizacao-lazy-load',
      'python-django-framework-arquitetura-tipos-de-projetos',
    ],
    seo: {
      title: 'HTML5, CSS3 e Bootstrap para Concursos de TI: Resumo',
      description:
        'Domine HTML5 semântico, CSS3 (Box Model, Flexbox e Grid) e Bootstrap para concursos de TI com tabela prática e revisão usando flashcards SRS.',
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
      'typescript-vs-javascript-tratamento-service-sanitizacao-lazy-load',
      'html5-css3-bootstrap-estilizacao-concursos',
      'python-list-dict-try-except',
    ],
    seo: {
      title: 'JavaScript para Concursos TI: DOM, Fetch, ES6 e Event Loop',
      description:
        'Domine JavaScript em concursos de TI: DOM, Fetch API, let/const, closures e Event Loop com questão comentada e revisão grátis em flashcards.',
      keywords: [
        'javascript concursos ti',
        'manipulacao dom eventos fetch api',
        'var let const hoisting closure javascript',
        'event loop microtasks macrotasks promise settimeout',
        'javascript es6 cesgranrio fgv cebraspe',
      ],
    },
  },
  {
    slug: 'java-estrutura-projeto-maven-pom-xml-camadas',
    category: 'code',
    readingTime: '8 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-26',
    title: 'pom.xml do Maven: exemplo comentado',
    cardMacete: 'pom.xml = GAV + deps · src/main/java · Controller → Service → Repository',
    articleMacete:
      'pom.xml governa build e dependências (GAV: groupId, artifactId, version) · src/main/java (código) · src/main/resources (configs) · src/test/java (testes) · target/ (compilado, fora do Git) · Fluxo: Controller → Service → Repository → Model',
    image: imgJavaMavenStructure,
    imageAlt:
      'Ilustração flat design de projeto Java Maven com arquivo pom.xml, árvore de diretórios src/main/test e blocos de arquitetura em camadas',
    introHeading: 'Por que a estrutura Maven e o pom.xml caem tanto nos concursos de TI',
    introParagraphs: [
      'O pom.xml é o arquivo central de um projeto Maven. É nele que ficam as coordenadas do projeto, como groupId, artifactId e version, além das dependências, plugins e configurações de build. Em concurso de TI, a banca costuma cobrar a leitura desse arquivo e a função de cada bloco. Veja primeiro um exemplo completo e comentado e, em seguida, a explicação de cada parte.',
      'Para tornar tudo concreto e impossível de esquecer na hora da prova, vamos usar como fio condutor um sistema real de vendas com três entidades clássicas: Cliente, Pedido e Item (onde 1 Cliente realiza N Pedidos, e 1 Pedido contém N Itens). Veja como cada arquivo e pacote desse projeto se encaixa no dia a dia de uma equipe Java.',
    ],
    introCodeBlock: {
      title: 'pom.xml — Exemplo mínimo e comentado para concurso de TI',
      content: `<project xmlns="http://maven.apache.org/POM/4.0.0">
  <!-- Versão do modelo POM (sempre 4.0.0 no Maven 2/3) -->
  <modelVersion>4.0.0</modelVersion>

  <!-- Coordenadas GAV que identificam o projeto de forma única -->
  <groupId>br.com.flashconcursoti</groupId>
  <artifactId>sistema-vendas</artifactId>
  <version>1.0.0</version>

  <!-- Propriedades reutilizáveis, como a versão do Java -->
  <properties>
    <java.version>21</java.version>
  </properties>

  <!-- Bibliotecas externas baixadas automaticamente pelo Maven -->
  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.10.2</version>
      <!-- Disponível apenas na compilação e execução dos testes -->
      <scope>test</scope>
    </dependency>
  </dependencies>

  <!-- Configuração do processo de compilação e empacotamento -->
  <build>
    <plugins>
      <!-- Plugin que define a versão do compilador Java no build -->
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-compiler-plugin</artifactId>
        <version>3.13.0</version>
        <configuration>
          <release>\${java.version}</release>
        </configuration>
      </plugin>
    </plugins>
  </build>
</project>`,
    },
    introTable: {
      title: 'Blocos essenciais do pom.xml que caem em prova',
      headers: ['Bloco', 'Função', 'O que a banca cobra'],
      rows: [
        [
          '<groupId>',
          'Identifica a organização ou domínio base do projeto (estilo pacote invertido).',
          'Diferenciar groupId (organização) de artifactId (nome do módulo/JAR).',
        ],
        [
          '<artifactId>',
          'Define o nome do artefato (projeto ou biblioteca) gerado no build.',
          'Saber que forma o nome do arquivo final (.jar/.war) junto com a versão.',
        ],
        [
          '<version>',
          'Indica a versão atual do projeto (ex.: 1.0.0 ou 1.0.0-SNAPSHOT).',
          'Significado de SNAPSHOT (versão em desenvolvimento, ainda não finalizada).',
        ],
        [
          '<dependencies>',
          'Agrupa todas as bibliotecas externas necessárias ao projeto.',
          'Resolução automática de dependências transitivas pelo Maven.',
        ],
        [
          '<dependency>',
          'Declara uma biblioteca específica por suas coordenadas GAV.',
          'Identificar que cada dependência exige groupId, artifactId e version (salvo herdada).',
        ],
        [
          '<scope>',
          'Controla em quais fases e classpaths a dependência entra.',
          'Diferença entre compile (padrão), test (só testes), provided (fornecida pelo servidor) e runtime.',
        ],
        [
          '<properties>',
          'Centraliza variáveis e versões reutilizadas com ${nome}.',
          'Uso de java.version e maven.compiler.source/target para padronizar o build.',
        ],
        [
          '<build>',
          'Configura como o projeto é compilado, testado e empacotado.',
          'Entender que a saída padrão gerada vai para a pasta target/.',
        ],
        [
          '<plugins>',
          'Lista extensões que executam tarefas nas fases do ciclo de vida Maven.',
          'Papel de plugins como maven-compiler-plugin e maven-surefire-plugin nos testes.',
        ],
      ],
    },
    sections: [
      {
        heading: 'O papel central do pom.xml (Project Object Model)',
        paragraphs: [
          'O arquivo pom.xml fica na raiz do projeto e é o "cérebro" do Maven. Em vez de baixar arquivos .jar manualmente na internet e arrastar para dentro do projeto, a equipe declara no pom.xml a identidade do sistema, suas dependências, a versão do Java e os plugins de empacotamento. O Maven resolve automaticamente inclusive as dependências transitivas (bibliotecas que suas bibliotecas precisam).',
        ],
        bullets: [
          {
            label: 'Coordenadas GAV (Identidade única do artefato)',
            text: 'Todo projeto ou biblioteca Maven é identificado pela tríade GAV: groupId (organização em domínio reverso, ex.: br.gov.loja), artifactId (nome do módulo, ex.: loja-api) e version (versão, ex.: 1.0.0-SNAPSHOT).',
          },
          {
            label: 'Bloco <parent> (Herança de configurações)',
            text: 'Em projetos Spring Boot, o <parent> aponta para spring-boot-starter-parent. Ele padroniza versões compatíveis de dezenas de bibliotecas (Jackson, Hibernate, JUnit), evitando conflito de versões (JAR Hell).',
          },
          {
            label: 'Escopos de dependência em <dependencies> (campeão de prova!)',
            text: 'compile (padrão: disponível em compilação, testes e execução/empacotamento); test (apenas na compilação e execução dos testes em src/test/java, ex.: JUnit e Mockito — NÃO entra no .jar/.war final); provided (necessário na compilação, mas fornecido pelo servidor de aplicação em produção, ex.: Jakarta Servlet API); runtime (não usado na compilação, mas necessário na execução, ex.: driver JDBC do PostgreSQL).',
          },
          {
            label: 'Ciclo de vida padrão (Default Lifecycle) e pasta target/',
            text: 'Ao rodar comandos como mvn package ou mvn install, o Maven executa fases cumulativas em ordem fixa: validate → compile → test → package → verify → install → deploy. Todos os .class compilados, relatórios de teste e o artefato final (loja-api.jar) são gerados na pasta target/, que SEMPRE entra no .gitignore e é apagada pelo comando mvn clean.',
          },
        ],
        codeBlock: {
          title: 'pom.xml (recorte essencial do projeto loja-api)',
          content: `<project>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.5</version>
  </parent>

  <!-- Coordenadas GAV do nosso projeto -->
  <groupId>br.gov.loja</groupId>
  <artifactId>loja-api</artifactId>
  <version>1.0.0</version>

  <dependencies>
    <!-- scope padrão: compile (entra no build final) -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <!-- scope runtime: driver JDBC só entra na execução -->
    <dependency>
      <groupId>org.postgresql</groupId>
      <artifactId>postgresql</artifactId>
      <scope>runtime</scope>
    </dependency>
    <!-- scope test: JUnit/Mockito NÃO vão para produção -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>`,
        },
      },
      {
        heading: 'Diagrama da árvore de pastas Maven e arquitetura em camadas (Cliente, Pedido e Item)',
        paragraphs: [
          'Dentro do padrão Maven (Standard Directory Layout), o código de produção, os arquivos de configuração e os testes ficam rigorosamente separados. Já dentro de src/main/java/br/gov/loja/, a equipe organiza as classes por camadas de responsabilidade, garantindo baixo acoplamento, alta coesão e facilidade de manutenção.',
        ],
        codeBlock: {
          title: 'Estrutura completa de diretórios · Projeto loja-api (Cliente, Pedido e Item)',
          content: `loja-api/
├── pom.xml                                  # Dependências, plugins e ciclo de build (Maven)
├── .gitignore                               # Ignora target/, .idea/, *.log
├── src/
│   ├── main/
│   │   ├── java/br/gov/loja/
│   │   │   ├── LojaApplication.java         # Classe principal (@SpringBootApplication)
│   │   │   ├── controller/                  # Camada Web / REST (recebe HTTP e retorna JSON)
│   │   │   │   ├── ClienteController.java   # GET/POST /api/clientes
│   │   │   │   └── PedidoController.java    # GET/POST/PUT/DELETE /api/pedidos
│   │   │   ├── service/                     # Camada de Regras de Negócio e Transações
│   │   │   │   ├── ClienteService.java      # Valida CPF único, regras de cadastro
│   │   │   │   └── PedidoService.java       # Calcula total dos Itens, baixa estoque
│   │   │   ├── repository/                  # Camada de Persistência (Spring Data JPA)
│   │   │   │   ├── ClienteRepository.java   # extends JpaRepository<Cliente, Long>
│   │   │   │   ├── PedidoRepository.java    # extends JpaRepository<Pedido, Long>
│   │   │   │   └── ItemRepository.java      # extends JpaRepository<Item, Long>
│   │   │   ├── model/                       # Entidades de Domínio (mapeadas às tabelas SQL)
│   │   │   │   ├── Cliente.java             # tb_cliente (1:N com Pedido)
│   │   │   │   ├── Pedido.java              # tb_pedido  (N:1 Cliente, 1:N Item)
│   │   │   │   └── Item.java                # tb_item    (N:1 Pedido)
│   │   │   ├── dto/                         # Contratos de entrada/saída (Data Transfer Object)
│   │   │   │   ├── PedidoRequestDTO.java    # Payload validado de criação de pedido
│   │   │   │   └── PedidoResponseDTO.java   # JSON limpo sem expor entidade interna
│   │   │   ├── config/                      # Configurações (CORS, Security, OpenAPI/Swagger)
│   │   │   └── exception/                   # Tratamento global de erros (@RestControllerAdvice)
│   │   └── resources/                       # Arquivos NÃO-Java incluídos no classpath
│   │       ├── application.yml              # Porta, datasource SQL, perfis dev/prod
│   │       └── db/migration/                # Scripts SQL versionados (Flyway/Liquibase)
│   └── test/
│       ├── java/br/gov/loja/                # Espelha src/main/java (JUnit 5 + Mockito)
│       │   └── service/PedidoServiceTest.java
│       └── resources/
│           └── application-test.yml         # Banco em memória (H2) para testes isolados
└── target/                                  # Gerada automaticamente pelo build (NUNCA no Git!)`,
        },
        bullets: [
          {
            label: 'controller/ (Camada de Apresentação / API)',
            text: 'Porta de entrada HTTP (PedidoController, ClienteController). Recebe requisições REST, aciona validações no DTO e delega o trabalho ao Service. Boa prática cobrada em prova: o Controller NÃO deve conter regras de negócio nem acessar o Repository diretamente.',
          },
          {
            label: 'service/ (Camada de Negócio)',
            text: 'Coração funcional do sistema. Em PedidoService, verifica se o Cliente existe, valida a quantidade de cada Item, calcula o valor total do Pedido e delimita a transação no banco. Orquestra múltiplos Repositories sem acoplar a regra ao protocolo HTTP.',
          },
          {
            label: 'repository/ (Camada de Acesso a Dados / DAO)',
            text: 'Interfaces como PedidoRepository e ClienteRepository que abstraem consultas SQL e operações CRUD via JPA/Hibernate, isolando o resto da aplicação dos detalhes do SGBD.',
          },
          {
            label: 'model/ (Entidades) vs dto/ (Transferência de Dados)',
            text: 'As entidades Cliente, Pedido e Item refletem o modelo relacional. Já os DTOs definem exatamente o que entra e sai na API, impedindo vulnerabilidades de Mass Assignment (alterar campos indevidos como status="PAGO") e evitando loops infinitos de serialização JSON entre Pedido ↔ Item.',
          },
          {
            label: 'src/main/resources/ vs src/test/java/',
            text: 'resources/ guarda arquivos estáticos, application.properties/.yml e migrations SQL que são empacotados no classpath final. Já src/test/java/ espelha os pacotes principais para executar testes unitários e de integração sem contaminar o artefato de produção.',
          },
        ],
      },
    ],
    animatedGif: {
      src: '/assets/gifs/java-estrutura-maven-camadas.gif',
      alt: 'Diagrama animado mostrando a estrutura de pastas Maven, função do pom.xml, fluxo em camadas Controller-Service-Repository e modelo Cliente, Pedido e Item',
      title: 'Diagrama ilustrativo: pom.xml, árvore Maven e fluxo em camadas',
      caption:
        'Acompanhe em 4 etapas como o pom.xml controla o build até target/, como uma requisição de Pedido percorre Controller → Service → Repository e por que model/ e dto/ ficam separados.',
      width: 840,
      height: 460,
    },
    tableTitle: 'Resumo comparativo: arquivos, pastas e camadas de um projeto Java Maven',
    tableHeaders: [
      'Arquivo / Pasta / Camada',
      'Responsabilidade principal',
      'Exemplo prático (Cliente, Pedido, Item)',
      'Pegadinha clássica de prova',
    ],
    tableRows: [
      [
        'pom.xml',
        'Define GAV, dependências, escopos, herança (<parent>) e plugins de build.',
        'Declara Spring Web, Data JPA, driver PostgreSQL (runtime) e JUnit (test).',
        'Achar que dependência com <scope>test</scope> vai empacotada no .jar final (FALSO!).',
      ],
      [
        'src/main/java/',
        'Código-fonte Java de produção organizado por pacotes em camadas.',
        'controller/, service/, repository/, model/ (Cliente, Pedido, Item), dto/.',
        'Misturar arquivos .properties ou scripts SQL aqui em vez de src/main/resources/.',
      ],
      [
        'src/main/resources/',
        'Arquivos de configuração, templates e migrations SQL colocados no classpath.',
        'application.yml (URL do banco), db/migration/V1__criar_tabelas.sql.',
        'Afirmar que arquivos em resources não são incluídos no pacote final (FALSO: entram no classpath!).',
      ],
      [
        'src/test/java/',
        'Testes unitários e de integração espelhando a estrutura de pacotes principal.',
        'PedidoServiceTest valida cálculo de total dos Itens com Mockito.',
        'Achar que src/test/java é compilado para dentro do .jar/.war de produção (FALSO!).',
      ],
      [
        'target/',
        'Saída gerada pelo Maven: bytecode .class, relatórios e artefato .jar/.war.',
        'target/loja-api-1.0.0.jar gerado após mvn package.',
        'Versionar a pasta target/ no Git — ela é artefato derivado e deve ficar no .gitignore.',
      ],
      [
        'Controller → Service → Repository',
        'Separação em camadas: HTTP/REST → Regras de negócio → Persistência SQL.',
        'PedidoController recebe PedidoRequestDTO → PedidoService valida → PedidoRepository salva.',
        'Colocar regra de negócio pesada no Controller ou expor entidade JPA direto sem DTO.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Arquitetura Java & Apache Maven',
    questionStatement:
      'Uma equipe de desenvolvimento está estruturando a API Java com Spring Boot e Apache Maven para gerenciar Cliente, Pedido e Item. O arquivo pom.xml configura o JUnit 5 com escopo "test", a API de Servlets com escopo "provided" e o Spring Data JPA sem declaração explícita de escopo. Sobre a estrutura padrão Maven e as boas práticas de camadas adotadas no projeto, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'A pasta target/ armazena o código-fonte original das classes Cliente, Pedido e Item e deve ser obrigatoriamente versionada no repositório Git para garantir o deploy em produção.',
        correta: false,
        explicacao:
          'Incorreta. O código-fonte fica em src/main/java/. A pasta target/ armazena apenas artefatos gerados pelo build (.class e .jar/.war), é limpa por mvn clean e NÃO deve ser versionada no Git.',
      },
      {
        letra: 'B',
        texto:
          'A dependência sem escopo explícito assume o escopo padrão "compile" (disponível em compilação, testes e empacotamento), enquanto a biblioteca com escopo "test" (JUnit 5) não é empacotada no artefato final e a pasta src/main/resources/ concentra arquivos de configuração como application.yml no classpath.',
        correta: true,
        explicacao:
          'Correta! No Maven, o escopo padrão é "compile"; "test" vale apenas para compilação e execução dos testes em src/test/java (não entra no .jar final); "provided" é provido pelo container em tempo de execução; e src/main/resources/ guarda configurações e migrations incorporadas ao classpath.',
      },
      {
        letra: 'C',
        texto:
          'Ao executar o comando mvn package, o Maven pula automaticamente a fase de testes unitários (test) para acelerar a geração do arquivo .jar dentro de src/main/resources/.',
        correta: false,
        explicacao:
          'Incorreta em dois pontos: no ciclo padrão do Maven (validate → compile → test → package), rodar mvn package EXECUTA todas as fases anteriores (incluindo test, salvo se passar -DskipTests), e o .jar é gerado em target/, não em src/main/resources/.',
      },
      {
        letra: 'D',
        texto:
          'Na arquitetura em camadas Java, recomenda-se eliminar o pacote dto/ e retornar diretamente a entidade JPA Pedido no PedidoController, acessando PedidoRepository sem passar pela camada service/, para reduzir o acoplamento.',
        correta: false,
        explicacao:
          'Incorreta — é justamente o oposto! Expor entidades JPA diretamente aumenta o acoplamento com o banco, abre brecha de Mass Assignment e causa loops de serialização JSON; regras de negócio devem ficar centralizadas na camada service/.',
      },
    ],
    conclusionText:
      'Dominou o pom.xml, os escopos do Maven, a árvore de diretórios e o fluxo Controller → Service → Repository para Cliente, Pedido e Item? Agora fixe o tema nos Flashcards e na Digitação de Código!',
    faqs: [
      {
        question: 'O que significa GAV no pom.xml do Maven?',
        answer:
          'GAV é a sigla para groupId, artifactId e version. Essas três tags juntas identificam de forma única qualquer projeto ou biblioteca nos repositórios Maven.',
      },
      {
        question: 'Qual a diferença entre scope test e scope provided no Maven?',
        answer:
          'O escopo test restringe a dependência à compilação e execução dos testes automatizados (como JUnit). Já provided entra na compilação, mas não é empacotada no WAR/JAR porque o servidor já a fornece.',
      },
      {
        question: 'A pasta target/ de um projeto Maven deve ir para o Git?',
        answer:
          'Não. A pasta target/ armazena apenas arquivos compilados e o pacote final gerados pelo build; ela é recriada com mvn package e deve ficar listada no .gitignore.',
      },
    ],
    continueStudying: [
      {
        label: 'Annotations em Java (JPA e Spring): impactos no CRUD',
        description: 'Avance no ecossistema Spring Boot entendendo @Entity, @Transactional, @Valid e carregamento LAZY/EAGER.',
        href: '/blog/java-annotations-crud-jpa-spring-concursos/',
        slug: 'java-annotations-crud-jpa-spring-concursos',
      },
      {
        label: 'Docker Compose: comandos principais e exemplo de docker-compose.yml',
        description: 'Veja como empacotar e subir uma aplicação Java junto com banco PostgreSQL usando Docker Compose.',
        href: '/blog/docker-compose-yml-containers-principais-comandos/',
        slug: 'docker-compose-yml-containers-principais-comandos',
      },
      {
        label: 'List vs Set vs Map em Java para concursos de TI',
        description: 'Revise as coleções Java mais cobradas em prova com tabela comparativa e macetes rápidos.',
        href: '/blog/list-vs-set-vs-map-java/',
        slug: 'list-vs-set-vs-map-java',
      },
    ],
    relatedSlugs: [
      'java-annotations-crud-jpa-spring-concursos',
      'list-vs-set-vs-map-java',
      'gof-3-padroes-fgv',
    ],
    seo: {
      title: 'pom.xml do Maven: exemplo comentado e estrutura Java',
      description:
        'Veja um pom.xml do Maven comentado, entenda groupId, artifactId, dependencies e plugins e aprenda a estrutura de um projeto Java para concurso.',
      keywords: [
        'estrutura projeto java maven pom.xml',
        'escopos dependencias maven compile test provided',
        'arquitetura em camadas java controller service repository',
        'pastas projeto spring boot concursos ti',
        'ciclo de vida maven fgv cebraspe',
      ],
    },
  },
  {
    slug: 'java-annotations-crud-jpa-spring-concursos',
    category: 'code',
    readingTime: '8 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    title: 'Annotations em Java: como JPA e Spring impactam o CRUD na prática',
    cardMacete: '@Entity/@Id = tabela · *ToOne = EAGER · *ToMany = LAZY · @Transactional = ACID',
    articleMacete:
      'JPA: @Entity/@Id/@GeneratedValue · Padrão Fetch: *ToOne = EAGER, *ToMany = LAZY · cascade + orphanRemoval controlam filhos no CRUD · @Transactional faz rollback automático só em Unchecked (RuntimeException)!',
    image: imgJavaAnnotationsCrud,
    imageAlt:
      'Ilustração flat design de símbolo @ de Annotations Java conectado a entidades de banco de dados e ciclo CRUD (Create, Read, Update, Delete)',
    introHeading: 'Por que as Annotations de JPA e Spring dominam as provas práticas de Java',
    introParagraphs: [
      'As Annotations (anotações iniciadas por @) são metadados anexados a classes, atributos, métodos ou parâmetros em Java. Processadas pelo compilador ou em tempo de execução via Reflection e Proxies dinâmicos (como faz o Spring e o Hibernate/JPA), elas substituíram centenas de linhas de configuração XML e passaram a governar o comportamento real da aplicação: desde o mapeamento de tabelas e validação de entrada até o controle transacional ACID no banco de dados.',
      'Em concursos públicos de TI (FGV, Cebraspe, Cesgranrio e FCC), as bancas não perguntam apenas "para que serve @Entity": elas mostram um trecho de código com Cliente, Pedido e Item e perguntam qual SQL é disparado no CRUD, se um registro filho será apagado automaticamente, quando ocorre LazyInitializationException ou se uma exceção dispara ROLLBACK na transação.',
    ],
    sections: [
      {
        heading: 'Annotations de Persistência (JPA/Hibernate) nas entidades Cliente, Pedido e Item',
        paragraphs: [
          'Na camada model/, as annotations da especificação Jakarta Persistence (JPA) definem como os objetos Java conversam com as tabelas relacionais e alteram diretamente o comportamento de INSERT, SELECT, UPDATE e DELETE:',
        ],
        bullets: [
          {
            label: '@Entity, @Table, @Id e @GeneratedValue (Impacto no CREATE)',
            text: '@Entity transforma a classe Java (Cliente, Pedido, Item) em entidade gerenciada pelo EntityManager. @Table(name = "tb_pedido") define o nome da tabela. @Id marca a chave primária e @GeneratedValue(strategy = GenerationType.IDENTITY) delega ao banco o autoincremento no INSERT (ou SEQUENCE, preferida em PostgreSQL/Oracle para inserções em lote).',
          },
          {
            label: '@Column(nullable = false, unique = true) (Integridade no CREATE e UPDATE)',
            text: 'Controla restrições da coluna (ex.: CPF único e obrigatório em Cliente). Tentar inserir ou atualizar um Cliente com CPF duplicado gera violação de constraint no banco, traduzida pelo Spring em DataIntegrityViolationException.',
          },
          {
            label: '@ManyToOne e @JoinColumn (Lado dono da chave estrangeira + Fetch EAGER)',
            text: 'Em Pedido, @ManyToOne @JoinColumn(name = "cliente_id", nullable = false) cria a FK apontando para Cliente. PEGADINHA CLÁSSICA: no JPA, o FetchType padrão de @ManyToOne e @OneToOne (*ToOne) é EAGER — ao buscar um Pedido (READ), o Hibernate já traz o Cliente imediatamente! Em sistemas grandes, costuma-se alterar explicitamente para FetchType.LAZY.',
          },
          {
            label: '@OneToMany(mappedBy, cascade, orphanRemoval) (Impacto total no CRUD de Pedido → Item)',
            text: 'Em Pedido, a lista de Itens usa @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true). Três efeitos cruciais em prova: (1) mappedBy indica que a FK fica na tabela tb_item (evita criar uma tabela intermediária desnecessária!); (2) o FetchType padrão de *ToMany é LAZY — os Itens só são consultados no banco se forem acessados com a sessão aberta (fora dela, ocorre LazyInitializationException!); (3) cascade = ALL propaga persist/merge/remove do Pedido para seus Itens, e orphanRemoval = true executa DELETE automático em tb_item sempre que um Item é removido da lista pedido.getItens() durante um UPDATE!',
          },
        ],
        codeBlock: {
          title: 'Entidade Pedido.java — Annotations JPA e efeitos no CRUD',
          content: `@Entity
@Table(name = "tb_pedido")
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime criadoEm = LocalDateTime.now();

    // Padrão JPA de @ManyToOne é EAGER -> boa prática: mudar para LAZY
    // NUNCA colocar CascadeType.REMOVE aqui (apagaria o Cliente!)
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cliente_id", nullable = false)
    private Cliente cliente;

    // Padrão JPA de @OneToMany é LAZY
    // cascade = ALL -> salvar/deletar Pedido salva/deleta os Itens
    // orphanRemoval = true -> remover Item da lista gera DELETE no banco!
    @OneToMany(
        mappedBy = "pedido",
        cascade = CascadeType.ALL,
        orphanRemoval = true
    )
    private List<Item> itens = new ArrayList<>();
}`,
        },
      },
      {
        heading: 'Annotations do Spring Boot nas camadas Web, Validação e Transações (CRUD completo)',
        paragraphs: [
          'Enquanto o JPA atua na persistência, as annotations do Spring Web, Bean Validation e Spring Transaction controlam o ciclo completo de uma requisição CRUD desde a chegada do JSON até o commit ou rollback no banco:',
        ],
        bullets: [
          {
            label: '@RestController, @RequestMapping e verbos HTTP (@PostMapping, @GetMapping, @PutMapping, @DeleteMapping)',
            text: '@RestController combina @Controller + @ResponseBody, serializando automaticamente objetos Java (PedidoResponseDTO) em JSON. Cada verbo mapeia uma operação do CRUD: @PostMapping (Create), @GetMapping("/{id}") (Read), @PutMapping("/{id}") (Update) e @DeleteMapping("/{id}") (Delete). @PathVariable extrai o {id} da URL, @RequestParam lê query strings (?status=PAGO) e @RequestBody desserializa o JSON do corpo da requisição.',
          },
          {
            label: '@Valid + Bean Validation (@NotNull, @NotBlank, @Positive, @Size)',
            text: 'Colocada ao lado de @RequestBody no PedidoController, a annotation @Valid aciona as restrições declaradas no DTO (ex.: quantidade do Item com @Positive, lista de itens com @NotEmpty). Impacto no CREATE e UPDATE: se os dados violarem a regra, o Spring rejeita a requisição com HTTP 400 Bad Request ANTES mesmo de executar PedidoService ou tocar no banco.',
          },
          {
            label: '@Service, @Repository e Injeção de Dependência (@Autowired / Construtor)',
            text: 'São especializações de @Component registradas no container IoC do Spring. @Service marca a camada de regras de negócio (PedidoService). @Repository marca a camada de acesso a dados e ativa automaticamente a tradução de exceções específicas do SGBD para a hierarquia unificada DataAccessException do Spring.',
          },
          {
            label: '@Transactional e @Transactional(readOnly = true) (Atomicidade ACID no CRUD)',
            text: 'Cria um proxy em torno do método do PedidoService que abre uma transação no banco antes da execução e faz COMMIT ao final. No CREATE/UPDATE, se salvar o Pedido funcionar mas um Item lançar exceção de estoque, o banco executa ROLLBACK de tudo. PEGADINHA FAVORITA DA FGV E CEBRASPE: por padrão, @Transactional só faz rollback automático para Unchecked Exceptions (RuntimeException e Error); Checked Exceptions (como IOException) NÃO disparam rollback a menos que se declare @Transactional(rollbackFor = Exception.class)! Já em consultas (READ), usar @Transactional(readOnly = true) desativa o dirty checking do Hibernate e otimiza a performance.',
          },
        ],
        codeBlock: {
          title: 'PedidoController.java e PedidoService.java — CRUD com Spring Annotations',
          content: `@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    private final PedidoService pedidoService; // Injeção via construtor (recomendada)

    @PostMapping
    public ResponseEntity<PedidoResponseDTO> criar(@Valid @RequestBody PedidoRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(pedidoService.criar(dto));
    }

    @GetMapping("/{id}")
    public PedidoResponseDTO buscar(@PathVariable Long id) {
        return pedidoService.buscarPorId(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        pedidoService.excluir(id);
    }
}

@Service
public class PedidoService {

    @Transactional // Commit se OK; Rollback automático em RuntimeException
    public PedidoResponseDTO criar(PedidoRequestDTO dto) { /* salva Pedido + Itens */ }

    @Transactional(readOnly = true) // Otimiza READ desativando dirty checking
    public PedidoResponseDTO buscarPorId(Long id) { /* busca Pedido com JOIN FETCH */ }
}`,
        },
      },
    ],
    animatedGif: {
      src: '/assets/gifs/java-annotations-crud-impacto.gif',
      alt: 'Diagrama animado mostrando o impacto das Annotations Java (Spring e JPA) em cada operação do CRUD (Create, Read, Update, Delete) sobre Cliente, Pedido e Item',
      title: 'Diagrama ilustrativo: impacto das Annotations no CRUD (Create, Read, Update, Delete)',
      caption:
        'Veja na prática quais comandos SQL e validações cada annotation dispara nas 4 operações do CRUD sobre Cliente, Pedido e Item — incluindo EAGER vs LAZY, orphanRemoval e rollback transacional.',
      width: 840,
      height: 460,
    },
    tableTitle: 'Mapa de prova: Annotations Java (JPA + Spring) e seus impactos no CRUD',
    tableHeaders: [
      'Annotation',
      'Camada / Spec',
      'Impacto direto no CRUD (Cliente, Pedido, Item)',
      'Pegadinha clássica de prova',
    ],
    tableRows: [
      [
        '@Entity / @Id / @GeneratedValue',
        'Model (JPA)',
        'Mapeia classe à tabela e gera chave primária automaticamente no CREATE (INSERT).',
        'Esquecer que toda @Entity exige um construtor padrão sem argumentos (public ou protected).',
      ],
      [
        '@ManyToOne / @JoinColumn',
        'Model (JPA)',
        'Define a chave estrangeira cliente_id em tb_pedido e carrega Cliente no READ.',
        'Padrão FetchType é EAGER! E nunca usar CascadeType.REMOVE aqui para não apagar o Cliente.',
      ],
      [
        '@OneToMany(mappedBy, cascade, orphanRemoval)',
        'Model (JPA)',
        'Carrega Itens sob demanda (LAZY), salva/remove em cascata e apaga órfãos no UPDATE.',
        'Padrão FetchType é LAZY (gera LazyInitializationException fora da sessão e risco de N+1).',
      ],
      [
        '@RestController + @Valid + @RequestBody',
        'Controller (Spring Web)',
        'Desserializa JSON, valida DTO antes do banco (HTTP 400) e serializa resposta em JSON.',
        'Confundir @Controller (retorna view/template) com @RestController (@Controller + @ResponseBody).',
      ],
      [
        '@Transactional',
        'Service (Spring TX)',
        'Garante atomicidade ACID no CREATE/UPDATE/DELETE; readOnly=true otimiza o READ.',
        'Faz rollback automático só para RuntimeException (unchecked) — Checked exige rollbackFor!',
      ],
      [
        '@Repository',
        'Repository (Spring Data)',
        'Habilita persistência CRUD e traduz exceções SQL nativas em DataAccessException.',
        'Achar que @Repository e @Service são apenas comentários sem efeito técnico no Spring.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Java Annotations, JPA e Spring Boot',
    questionStatement:
      'Em uma aplicação Java com Spring Boot e JPA que gerencia Cliente, Pedido e Item, a classe Pedido possui @ManyToOne para Cliente (sem declarar o atributo fetch) e @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true) para a lista de itens (também sem declarar fetch). O método criarPedido() em PedidoService está anotado apenas com @Transactional. Com base nas especificações JPA e Spring, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'Por padrão do JPA, o atributo cliente (@ManyToOne) utiliza carregamento LAZY e a coleção itens (@OneToMany) utiliza carregamento EAGER, carregando todos os itens automaticamente em qualquer consulta de Pedido.',
        correta: false,
        explicacao:
          'Incorreta — inversão clássica de prova! No JPA, o padrão de *ToOne (@ManyToOne, @OneToOne) é EAGER, enquanto o padrão de *ToMany (@OneToMany, @ManyToMany) é LAZY.',
      },
      {
        letra: 'B',
        texto:
          'Ao remover um Item da coleção pedido.getItens() dentro de uma transação de atualização, a configuração orphanRemoval = true faz o provedor JPA disparar um DELETE para esse registro na tabela de itens; além disso, em criarPedido(), o @Transactional padrão realiza rollback automático caso seja lançada uma RuntimeException, mas não para Checked Exceptions não declaradas em rollbackFor.',
        correta: true,
        explicacao:
          'Correta! orphanRemoval = true remove fisicamente do banco o filho desvinculado da coleção pai durante o UPDATE; e o @Transactional do Spring reverte automaticamente apenas Unchecked Exceptions (RuntimeException e Error), exigindo rollbackFor para Checked Exceptions.',
      },
      {
        letra: 'C',
        texto:
          'A anotação @RestController no PedidoController obriga que cada método de consulta retorne o nome de uma página HTML/JSP, sendo necessário adicionar @ResponseBody manualmente em cada endpoint para retornar JSON.',
        correta: false,
        explicacao:
          'Incorreta. Esse é o comportamento de @Controller; a anotação @RestController já é a composição de @Controller + @ResponseBody, serializando respostas diretamente no corpo HTTP (como JSON).',
      },
      {
        letra: 'D',
        texto:
          'Para garantir integridade ao excluir um Pedido via DELETE, deve-se configurar CascadeType.REMOVE no atributo @ManyToOne cliente da classe Pedido, garantindo que apenas os itens do pedido sejam removidos.',
        correta: false,
        explicacao:
          'Incorreta e perigosa! Configurar CascadeType.REMOVE em @ManyToOne cliente tentaria apagar o próprio registro do Cliente ao deletar um único Pedido. A cascata de remoção deve ficar no @OneToMany de Pedido para Item.',
      },
    ],
    conclusionText:
      'Fixou como @Entity, @ManyToOne, @OneToMany, cascade, orphanRemoval, @Valid e @Transactional impactam cada operação do CRUD? Agora consolide tudo nos Flashcards e na Digitação de Código!',
    relatedSlugs: [
      'java-estrutura-projeto-maven-pom-xml-camadas',
      'list-vs-set-vs-map-java',
      'mensageria-tipos-de-exchange-filas',
    ],
    seo: {
      title: 'Annotations em Java (JPA e Spring): Impactos no CRUD',
      description:
        'Domine Annotations Java (JPA e Spring) em concursos de TI: @Entity, Fetch LAZY/EAGER, @Valid e @Transactional no CRUD e estude com flashcards.',
      keywords: [
        'annotations java concursos ti',
        'jpa onetomany manytoone lazy eager cascade',
        'transactional rollback runtimeexception spring boot',
        'orphanremoval jpa crud pedido item cliente',
        'spring boot restcontroller valid fgv cebraspe',
      ],
    },
  },
  {
    slug: 'python-django-framework-arquitetura-tipos-de-projetos',
    category: 'code',
    readingTime: '11 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    title: 'Python com Django: Arquitetura MVT, Estrutura e Tipos de Projetos na Prática',
    cardMacete: 'Django = MVT + Batteries-Included: View é a lógica (Controller do MVC) e Template é a apresentação HTML.',
    articleMacete:
      'Django = "Batteries-Included" + MVT (Model = ORM/Banco · View = Lógica HTTP · Template = Apresentação HTML). Um Projeto agrupa vários Apps desacoplados e suporta de portais CMS a APIs REST, SaaS e plataformas de IA!',
    image: imgPythonDjangoProjetos,
    imageAlt: 'Ilustração sobre o framework Python Django, arquitetura MVT e tipos de projetos web',
    introHeading: 'Por que o Django virou referência para criar quase todo tipo de projeto em Python?',
    introParagraphs: [
      'No ecossistema Python, o Django ocupa um espaço singular: nascido em redações de jornalismo sob prazos apertados, ele adota a filosofia "batteries-included" (baterias inclusas). Em vez de obrigar o desenvolvedor a montar do zero ORM, painel administrativo, autenticação, migrações de banco, sistema de templates e proteções contra ataques web, o framework entrega toda essa fundação integrada e pronta para produção.',
      'Essa combinação de produtividade com rigor arquitetural faz com que o Django seja usado em projetos radicalmente diferentes entre si — desde portais públicos e intranets corporativas até APIs REST de alto tráfego (Instagram, Disqus, Pinterest), lojas virtuais, ERPs e plataformas de análise de dados e Inteligência Artificial. Em concursos públicos de TI (FGV, Cebraspe e Cesgranrio), o framework aparece cada vez mais em questões sobre arquitetura MVT, ORM, segurança web e organização de projetos Python.',
    ],
    explanationParagraphs: [
      'Neste guia completo, vamos destrinchar como o Django funciona por dentro (arquitetura MVT, diferença entre Projeto e App, ORM e Migrations), mapear os principais tipos de projetos que ele permite construir com seu ecossistema e destacar as pegadinhas mais cobradas em provas de TI.',
    ],
    sections: [
      {
        heading: '1. Arquitetura MVT vs. MVC: a pegadinha clássica das bancas',
        paragraphs: [
          'Enquanto frameworks tradicionais como Spring MVC ou Ruby on Rails falam em MVC (Model-View-Controller), o Django utiliza a nomenclatura MVT (Model-View-Template). A confusão entre os dois nomes é uma das armadilhas favoritas em concursos públicos.',
          'No Django, o próprio framework — por meio do seu roteador de URLs (URL Dispatcher em urls.py) e dos middlewares — desempenha o papel do Controller tradicional. Por isso, a camada chamada de View no Django NÃO é a tela HTML: ela é a função ou classe Python que recebe a requisição HTTP, aplica a regra de negócio, consulta o Model e devolve a resposta.',
        ],
        bullets: [
          {
            label: 'Model (models.py)',
            text: 'Camada de dados e domínio. Define as tabelas do banco de dados como classes Python e disponibiliza o ORM para consultas sem escrever SQL manual na maioria dos casos.',
          },
          {
            label: 'View (views.py)',
            text: 'Camada de lógica e controle de fluxo (equivale ao Controller do MVC clássico). Pode ser escrita como Function-Based View (FBV) ou Class-Based View (CBV) e retorna HTML renderizado ou JSON.',
          },
          {
            label: 'Template (templates/*.html)',
            text: 'Camada de apresentação (equivale à View do MVC clássico). Usa a Django Template Language (DTL) com herança de layouts ({% extends %}, {% block %}) e escape automático contra XSS.',
          },
          {
            label: 'URL Dispatcher (urls.py)',
            text: 'Mapeia padrões de URL (path/re_path) para a View correspondente, mantendo rotas limpas, legíveis e desacopladas por módulo.',
          },
        ],
      },
      {
        heading: '2. Estrutura de Pastas: a diferença entre Projeto e App',
        paragraphs: [
          'Uma decisão arquitetural marcante do Django é separar o conceito de Projeto (o sistema inteiro e suas configurações globais) do conceito de App (um módulo funcional coeso e reutilizável, como "contas", "catalogo", "pedidos" ou "pagamentos").',
          'Um único Projeto Django pode conter dezenas de Apps independentes — e um mesmo App bem desenhado pode até ser empacotado e reutilizado em outros projetos, bastando registrá-lo na lista INSTALLED_APPS do arquivo settings.py.',
        ],
        codeBlock: {
          title: 'Estrutura Padrão de um Projeto Django (startproject + startapp)',
          content: `portal_corporativo/                  # Diretório raiz do repositório
├── manage.py                        # CLI do projeto (runserver, makemigrations, migrate, test)
├── requirements.txt                 # Dependências Python (django, djangorestframework, celery...)
│
├── config/                          # Pacote principal do PROJETO (django-admin startproject config .)
│   ├── __init__.py
│   ├── settings.py                  # Configuração global: DATABASES, INSTALLED_APPS, MIDDLEWARE, SECRET_KEY
│   ├── urls.py                      # Roteamento raiz (delega rotas via include('pedidos.urls'))
│   ├── wsgi.py                      # Porta de entrada síncrona para produção (Gunicorn / uWSGI)
│   └── asgi.py                      # Porta de entrada assíncrona (Uvicorn / Daphne / WebSockets)
│
├── clientes/                        # APP 1: gestão de cadastros e perfis
│   ├── migrations/                  # Histórico versionado de alterações de schema no banco
│   ├── admin.py                     # Registro no painel /admin/ automático
│   ├── models.py                    # Classe Cliente(models.Model)
│   ├── urls.py                      # Rotas específicas de clientes
│   ├── views.py                     # Lógica das requisições de clientes
│   └── tests.py                     # Testes automatizados unitários e de integração
│
├── pedidos/                         # APP 2: regras de pedidos e faturamento
│   ├── migrations/
│   ├── models.py                    # Classes Pedido e ItemPedido (ForeignKey -> Cliente)
│   ├── serializers.py               # Serializadores JSON (quando usa Django REST Framework)
│   ├── services.py                  # Regras de negócio complexas desacopladas das views
│   └── views.py
│
├── templates/                       # Templates HTML globais (base.html, partials)
└── static/                          # Arquivos estáticos (CSS, JS, imagens -> collectstatic)`,
        },
      },
      {
        heading: '3. Tipos de Projetos que o Django possibilita construir',
        paragraphs: [
          'Muita gente associa o Django apenas a sites tradicionais com páginas HTML renderizadas no servidor. Na prática, sua arquitetura modular e o ecossistema Python permitem construir arquiteturas completamente distintas sobre a mesma base confiável:',
        ],
        bullets: [
          {
            label: '1. Portais Web, Intranets e CMS (Content Management Systems)',
            text: 'Combinação clássica de Django Templates + ORM + Django Admin (ou o CMS Wagtail construído sobre Django). Ideal para portais governamentais, jornais digitais, transparência pública e intranets editoriais com alto rigor de SEO e permissões por grupo.',
          },
          {
            label: '2. APIs REST, Backends Mobile e Microsserviços (com DRF)',
            text: 'Com o Django REST Framework (DRF) ou Django Ninja, o projeto deixa de renderizar HTML e passa a expor endpoints JSON tipados com Serializers, ViewSets, paginação, throttling (rate limiting), autenticação JWT/OAuth2 e documentação OpenAPI/Swagger para frontends React, Angular, Vue ou apps Flutter/Mobile.',
          },
          {
            label: '3. E-commerces, ERPs e Sistemas SaaS Multi-tenant',
            text: 'Sistemas de gestão empresarial, plataformas de assinatura e lojas virtuais (como Saleor e Django Oscar) aproveitam transações ACID (@transaction.atomic), controle granular de permissões/papéis e integração com Celery + RabbitMQ/Redis para tarefas pesadas em segundo plano (emissão de notas fiscais, boletos e e-mails).',
          },
          {
            label: '4. Plataformas de Ciência de Dados, Dashboards e IA',
            text: 'Como o Django é escrito em Python puro, a aplicação web conversa nativamente com Pandas, NumPy, Scikit-Learn, PyTorch e SDKs de Inteligência Artificial no mesmo processo ou em workers dedicados — sem precisar criar pontes complexas entre linguagens diferentes.',
          },
          {
            label: '5. Aplicações em Tempo Real (Django Channels + ASGI)',
            text: 'Graças ao suporte nativo a ASGI (Asynchronous Server Gateway Interface) e à extensão Django Channels, é possível construir chats corporativos, painéis de monitoramento ao vivo, leilões eletrônicos e sistemas de notificações via WebSockets.',
          },
        ],
      },
      {
        heading: '4. ORM, Migrations, Admin e Segurança Nativa na prática',
        paragraphs: [
          'O ORM do Django traduz operações orientadas a objetos em SQL parametrizado de forma preguiçosa (Lazy Evaluation): um QuerySet só executa a consulta no banco quando seus dados são efetivamente iterados ou avaliados. Para evitar o clássico problema de consultas N+1 em relacionamentos, utilizam-se select_related() (SQL JOIN para ForeignKey/OneToOne) e prefetch_related() (consulta separada otimizada para ManyToMany/relações reversas).',
          'Além disso, o Django já nasce blindado contra vulnerabilidades clássicas do OWASP Top 10: queries parametrizadas impedem SQL Injection, o middleware CsrfViewMiddleware exige tokens contra CSRF em requisições mutáveis, os templates escapam caracteres HTML por padrão bloqueando XSS, e o módulo django.contrib.auth armazena senhas com algoritmos fortes (PBKDF2-SHA256 ou Argon2) com salt automático.',
        ],
        codeBlock: {
          title: 'Exemplo Prático: models.py, ORM otimizado e fluxo de Migrations',
          content: `# pedidos/models.py
from django.db import models

class Cliente(models.Model):
    nome = models.CharField(max_length=120)
    email = models.EmailField(unique=True)

    def __str__(self):
        return self.nome

class Pedido(models.Model):
    cliente = models.ForeignKey(Cliente, on_delete=models.PROTECT, related_name="pedidos")
    criado_em = models.DateTimeField(auto_now_add=True)
    valor_total = models.DecimalField(max_digits=10, decimal_places=2)

# Consulta ORM otimizada (evita N+1 com JOIN em 1 única query SQL):
pedidos_recentes = Pedido.objects.select_related("cliente").filter(valor_total__gt=100)

# Fluxo oficial de evolução do banco de dados via CLI:
# 1) python manage.py makemigrations   -> cria arquivo Python descrevendo a mudança no schema
# 2) python manage.py migrate          -> aplica o DDL (CREATE/ALTER TABLE) no banco real
# 3) python manage.py createsuperuser  -> cria administrador para acessar /admin/`,
        },
      },
      {
        heading: '5. Django vs. Flask vs. FastAPI: quando usar cada um',
        paragraphs: [
          'Em provas discursivas e questões de arquitetura de software, as bancas costumam comparar os três principais frameworks web de Python para testar se o candidato sabe escolher a ferramenta adequada ao contexto organizacional.',
        ],
        bullets: [
          {
            label: 'Django (Full-Stack / Batteries-Included)',
            text: 'Melhor escolha quando o sistema exige rapidez com estrutura padronizada: ORM maduro, migrações, painel administrativo, autenticação, permissões e forte segurança já integrados.',
          },
          {
            label: 'Flask (Microframework WSGI)',
            text: 'Minimalista e flexível: entrega apenas roteamento e templates (Jinja2), deixando o time livre para escolher SQLAlchemy, autenticação e estrutura de pastas. Ótimo para serviços pequenos ou protótipos sob medida.',
          },
          {
            label: 'FastAPI (APIs Assíncronas ASGI)',
            text: 'Focado em altíssima performance para APIs REST modernas, validação automática via Python Type Hints + Pydantic e geração nativa de OpenAPI/Swagger, sem ORM ou painel Admin embutidos.',
          },
        ],
      },
    ],
    animatedGif: {
      src: '/assets/gifs/python-django-mvt-projetos.gif',
      alt: 'Animação didática do framework Python Django mostrando fluxo MVT, estrutura de projeto e apps, ORM com migrations e os quatro principais tipos de projetos',
      title: 'Diagrama Animado: Fluxo MVT, Estrutura de Apps, ORM e Tipos de Projetos no Django',
      caption:
        'Acompanhe nos 4 quadros como uma requisição percorre o MVT (urls → views → models/templates), como Projeto e Apps se organizam, o ciclo de Migrations/Segurança e os diferentes tipos de sistemas construídos com Django.',
      width: 840,
      height: 460,
    },
    tableTitle: 'Tabela Comparativa: Tipos de Projetos Possíveis com Python & Django',
    tableHeaders: ['Tipo de Projeto', 'Recursos / Extensões Django', 'Cenário Real de Uso', 'Diferencial Competitivo'],
    tableRows: [
      [
        'Portais Web, CMS e Intranets',
        'Django Templates (DTL), Django Admin, Wagtail CMS, Cache',
        'Portais públicos, jornais digitais, sistemas de transparência e blogs editoriais',
        'Renderização server-side com ótimo SEO, gestão editorial pronta e permissões granulares.',
      ],
      [
        'APIs REST e Backends Mobile',
        'Django REST Framework (DRF) ou Django Ninja, SimpleJWT, Swagger',
        'Backends para aplicativos móveis (iOS/Android) e SPAs (React, Angular, Vue)',
        'Serialização estruturada, validação robusta, throttling e versionamento de API.',
      ],
      [
        'E-commerce, ERP e SaaS',
        'ORM ACID (@transaction.atomic), Celery + Redis/RabbitMQ, django-tenants',
        'Lojas virtuais, faturamento, sistemas fiscais e plataformas B2B por assinatura',
        'Alta confiabilidade transacional e filas assíncronas para processos demorados.',
      ],
      [
        'Plataformas de Dados e IA',
        'Integração direta com Pandas, NumPy, Scikit-Learn e modelos de ML/LLM',
        'Dashboards analíticos, sistemas de recomendação e automação inteligente',
        'Todo o backend e o pipeline de dados compartilham a mesma linguagem (Python).',
      ],
      [
        'Sistemas em Tempo Real',
        'ASGI (asgi.py), Django Channels, Redis Channel Layer, WebSockets',
        'Chats corporativos, notificações instantâneas e painéis de telemetria ao vivo',
        'Comunicação bidirecional persistente aproveitando a autenticação nativa do Django.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV · Python e Framework Django',
    questionStatement:
      'Uma equipe de desenvolvimento governamental optou pelo framework Django (Python) para construir um sistema modular que combina portal institucional, painel administrativo interno e API REST para aplicativo móvel. Com base na arquitetura e no funcionamento oficial do Django, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'O Django segue o padrão arquitetural MVT, no qual a camada View corresponde estritamente aos arquivos HTML de interface visual, enquanto o Template concentra as regras de negócio e o acesso ao banco de dados.',
        correta: false,
        explicacao:
          'Incorreta — inversão clássica de prova! No MVT do Django, a View executa a lógica de negócio (papel equivalente ao Controller no MVC), enquanto o Template é a camada de apresentação HTML.',
      },
      {
        letra: 'B',
        texto:
          'Um Projeto Django organiza o sistema em Apps reutilizáveis registrados em settings.py (INSTALLED_APPS); o gerenciamento de alterações no esquema do banco via ORM envolve makemigrations (geração do plano versionado) e migrate (aplicação no SGBD), além de o framework oferecer proteções nativas contra SQL Injection, XSS e CSRF.',
        correta: true,
        explicacao:
          'Correta! A separação entre Projeto e Apps modulares, o fluxo de migrações em duas etapas (makemigrations + migrate) e a segurança embutida ("batteries-included") contra SQLi, XSS e CSRF são pilares oficiais do Django.',
      },
      {
        letra: 'C',
        texto:
          'Por ser baseado exclusivamente na interface WSGI, o Django impede a construção de APIs REST para aplicativos móveis ou aplicações assíncronas com WebSockets, limitando-se a páginas HTML estáticas.',
        correta: false,
        explicacao:
          'Incorreta. Além de suportar APIs REST amplamente via Django REST Framework (DRF) ou Django Ninja, o Django oferece suporte oficial a ASGI (asgi.py) e WebSockets (via Django Channels).',
      },
      {
        letra: 'D',
        texto:
          'No ORM do Django, os QuerySets executam consultas SQL imediatamente no momento da sua definição em memória (Eager Evaluation), dispensando recursos como select_related() para evitar o problema de consultas N+1.',
        correta: false,
        explicacao:
          'Incorreta. QuerySets no Django são preguiçosos (Lazy Evaluation) e, em relações ForeignKey/OneToOne, o método select_related() (JOIN) é justamente a técnica padrão para evitar o problema N+1.',
      },
    ],
    conclusionText:
      'Entendeu a arquitetura MVT, a organização em Apps e a versatilidade do Django para criar portais, APIs REST, SaaS e plataformas de IA? Pratique Python na Digitação de Código e revise as pegadinhas nos Flashcards!',
    relatedSlugs: [
      'python-list-dict-try-except',
      'html5-css3-bootstrap-estilizacao-concursos',
      'javascript-dinamizacao-sites-concursos-ti',
    ],
    seo: {
      title: 'Python com Django: Arquitetura MVT e Tipos de Projetos',
      description:
        'Entenda Python com Django em concursos de TI: arquitetura MVT vs MVC, ORM, Migrations e segurança nativa com resumo prático e flashcards SRS.',
      keywords: [
        'python django concursos ti',
        'arquitetura mvt vs mvc django',
        'tipos de projetos com django python',
        'django orm makemigrations migrate select_related',
        'django rest framework fgv cebraspe',
      ],
    },
  },
  {
    slug: 'docker-compose-yml-containers-principais-comandos',
    category: 'bd',
    readingTime: '12 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-26',
    title: 'Docker Compose: comandos principais e exemplo de YML',
    cardMacete: 'Container compartilha o Kernel do Host (Namespaces + cgroups). No Compose, "down" só apaga volumes com "-v"!',
    articleMacete:
      'Docker = Imagens imutáveis em camadas + Containers isolados no Kernel do Host (Namespaces/cgroups). No docker-compose.yml, services sobem juntos em rede DNS interna, volumes persistem dados e "docker compose down" preserva volumes sem "-v"!',
    image: imgDockerComposeComandos,
    imageAlt: 'Ilustração sobre containers Docker, arquivo docker-compose.yml e comandos CLI',
    introHeading: 'Por que o Docker eliminou o "na minha máquina funciona" e virou tema fixo de concursos?',
    introParagraphs: [
      'Docker Compose é a ferramenta que permite subir vários containers com um único arquivo docker-compose.yml. Para concurso de TI, o que mais importa é saber ler esse arquivo, reconhecer os comandos up, ps, down, logs e build e entender a diferença entre service, image, container, volume e network. Comece pelo exemplo comentado abaixo e depois veja a tabela de comandos.',
      'O Docker resolveu esse problema empacotando a aplicação e todas as suas dependências em uma unidade portável e imutável chamada Imagem, que roda de maneira isolada como um Container. Quando um projeto envolve múltiplos serviços — como uma API web, um banco PostgreSQL e um cache Redis — entra em cena o arquivo docker-compose.yml para descrever e subir toda a infraestrutura com um único comando. Tanto no dia a dia de engenharia quanto em provas de TI (FGV, Cebraspe e Cesgranrio), dominar a arquitetura Docker, o arquivo YAML do Compose e os comandos CLI é indispensável.',
    ],
    introCodeBlock: {
      title: 'docker-compose.yml — Exemplo mínimo comentado para concurso de TI',
      content: `# Define os serviços (containers) que sobem juntos no projeto
services:
  app:
    # Constrói a imagem a partir do Dockerfile da pasta atual
    build: .
    # Mapeia porta_do_host:porta_do_container
    ports:
      - "8080:8080"
    # Variáveis de ambiente injetadas no container da aplicação
    environment:
      - SPRING_PROFILES_ACTIVE=prod
    # Garante que o container do banco inicie antes da aplicação
    depends_on:
      - db
  db:
    # Baixa e usa a imagem oficial pronta do PostgreSQL 16
    image: postgres:16
    # Credenciais iniciais usadas na criação do banco
    environment:
      - POSTGRES_DB=flash
      - POSTGRES_USER=flash
      - POSTGRES_PASSWORD=flash
    # Monta volume nomeado para não perder os dados ao recriar o container
    volumes:
      - db_data:/var/lib/postgresql/data

# Declara os volumes persistentes gerenciados pelo Docker
volumes:
  db_data:`,
    },
    introTable: {
      title: 'Comandos que você precisa reconhecer',
      headers: ['Comando', 'O que faz', 'Pegadinha de prova'],
      rows: [
        [
          'docker compose up',
          'Cria e inicia os containers dos serviços.',
          'Sem -d, prende o terminal exibindo os logs em primeiro plano.',
        ],
        [
          'docker compose up -d',
          'Inicia os containers em segundo plano (detached).',
          'Não reconstrói a imagem alterada sozinho; exige --build quando o Dockerfile muda.',
        ],
        [
          'docker compose ps',
          'Lista os containers do projeto e o status atual.',
          'Mostra apenas os serviços daquele projeto Compose, não todos os containers do host.',
        ],
        [
          'docker compose logs',
          'Mostra os logs de saída dos serviços.',
          'Use -f para acompanhar em tempo real; sem nome do serviço, mistura logs de todos.',
        ],
        [
          'docker compose build',
          'Constrói ou reconstrói as imagens definidas com build:.',
          'Apenas cria/atualiza as imagens — não sobe nem inicia os containers.',
        ],
        [
          'docker compose down',
          'Para e remove containers e rede do projeto.',
          'NÃO apaga volumes nomeados; os dados persistidos em volumes continuam salvos.',
        ],
        [
          'docker compose down -v',
          'Para e remove containers, rede e também os volumes nomeados.',
          'A flag -v remove os volumes declarados e apaga os dados do banco local.',
        ],
      ],
    },
    explanationParagraphs: [
      'Abaixo, você vai entender a diferença técnica entre containers e máquinas virtuais, a estrutura do Dockerfile e do docker-compose.yml passo a passo, além de um guia direto dos principais comandos executados na rotina DevOps e suas pegadinhas em provas.',
    ],
    sections: [
      {
        heading: '1. Como o Docker funciona: Containers vs. Máquinas Virtuais',
        paragraphs: [
          'A pergunta mais recorrente em concursos públicos sobre virtualização é a diferença entre uma Máquina Virtual (VM) tradicional e um Container Docker. Enquanto cada VM exige um Hypervisor e executa um Sistema Operacional Convidado (Guest OS) completo com seu próprio kernel — consumindo gigabytes de RAM e minutos para iniciar —, os containers compartilham diretamente o Kernel do sistema operacional hospedeiro (Host OS).',
          'O isolamento seguro no Linux é garantido nativamente por dois recursos do kernel, e não por emulação de hardware:',
        ],
        bullets: [
          {
            label: 'Linux Namespaces (Isolamento)',
            text: 'Isolam o que um processo consegue enxergar: árvore de processos (PID), interfaces e portas de rede (NET), pontos de montagem de disco (MNT), hostname (UTS) e usuários (USER). Cada container acredita estar rodando sozinho na máquina.',
          },
          {
            label: 'cgroups — Control Groups (Limites de Recursos)',
            text: 'Controlam e limitam quanto de CPU, memória RAM, I/O de disco e largura de banda cada container pode consumir, evitando que um serviço sobrecarregado derrube o servidor inteiro.',
          },
          {
            label: 'Imagem (Read-Only) vs. Container (Camada R/W Efêmera)',
            text: 'Uma imagem Docker é um molde imutável composto por camadas empilhadas em cache (UnionFS/OverlayFS). Quando você executa um container, o Docker apenas adiciona uma fina camada de leitura e escrita (R/W) no topo. Se o container for removido, tudo gravado fora de um Volume é perdido!',
          },
        ],
      },
      {
        heading: '2. Do Dockerfile à Imagem: instruções e pegadinhas clássicas',
        paragraphs: [
          'O Dockerfile é a receita declarativa que instrui o Docker Engine a construir uma imagem personalizada camada por camada. A ordem das instruções importa diretamente para a velocidade do build: instruções que mudam pouco (como instalar dependências) devem vir antes da cópia do código-fonte para maximizar o reaproveitamento de cache.',
        ],
        codeBlock: {
          title: 'Exemplo de Dockerfile otimizado para cache de camadas',
          content: `# 1. Imagem base oficial e enxuta (menor superfície de ataque e tamanho)
FROM python:3.12-slim

# 2. Define o diretório de trabalho interno do container
WORKDIR /app

# 3. Copia primeiro as dependências para aproveitar o cache de camadas do build
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 4. Copia o código-fonte da aplicação (altera com mais frequência)
COPY . .

# 5. Documenta a porta interna usada pela aplicação (NÃO publica no host sozinho!)
EXPOSE 8000

# 6. Comando padrão ao iniciar o container (pode ser sobrescrito no docker run)
CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]`,
        },
        bullets: [
          {
            label: 'RUN vs. CMD vs. ENTRYPOINT',
            text: 'RUN executa durante o BUILD da imagem (cria nova camada). CMD e ENTRYPOINT executam quando o CONTAINER inicia: o CMD define argumentos/comando padrão facilmente sobrescritos no "docker run", enquanto o ENTRYPOINT fixa o executável principal (e eventuais argumentos do CMD passam a ser parâmetros dele).',
          },
          {
            label: 'COPY vs. ADD',
            text: 'COPY copia arquivos/diretórios locais de forma transparente e recomendada. ADD faz o mesmo, mas também extrai arquivos .tar locais automaticamente e baixa URLs remotas (por segurança e clareza, as boas práticas preferem COPY).',
          },
          {
            label: 'EXPOSE não abre porta no Host',
            text: 'Pegadinha clássica: EXPOSE apenas documenta qual porta o processo escuta dentro do container. Quem realmente mapeia a porta do servidor hospedeiro é a flag "-p HOST:CONTAINER" no docker run ou a seção "ports:" no docker-compose.yml.',
          },
        ],
      },
      {
        heading: '3. Anatomia completa do arquivo docker-compose.yml',
        paragraphs: [
          'Quando uma aplicação precisa rodar vários containers coordenados em um mesmo host (ex.: backend web + PostgreSQL + cache Redis), gerenciar dezenas de flags no terminal torna-se inviável. O Docker Compose resolve isso por meio de um arquivo declarativo YAML (docker-compose.yml ou compose.yaml), onde cada bloco define serviços, redes isoladas, volumes persistentes e políticas de inicialização.',
        ],
        codeBlock: {
          title: 'docker-compose.yml completo (Web + PostgreSQL + Redis + Volumes + Rede)',
          content: `services:
  web:
    build: .                           # Constrói a imagem usando o Dockerfile local
    container_name: portal_web
    restart: unless-stopped            # Reinicia em falhas, salvo se parado manualmente
    ports:
      - "8080:8000"                    # Porta 8080 do HOST -> Porta 8000 do CONTAINER
    env_file:
      - .env                           # Carrega variáveis sensíveis fora do YAML versionado
    environment:
      DATABASE_HOST: db                # Resolve pelo nome do serviço na rede interna!
      REDIS_URL: redis://cache:6379/0
    depends_on:
      db:
        condition: service_healthy     # Aguarda o healthcheck do PostgreSQL ficar saudável
      cache:
        condition: service_started
    volumes:
      - ./src:/app/src                 # Bind mount (útil em dev para live reload)
    networks:
      - app_network

  db:
    image: postgres:16-alpine          # Usa imagem pronta do Docker Hub
    restart: unless-stopped
    environment:
      POSTGRES_DB: pedidos_db
      POSTGRES_USER: app_user
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app_user -d pedidos_db"]
      interval: 10s
      timeout: 5s
      retries: 5
    volumes:
      - pg_data:/var/lib/postgresql/data   # Volume nomeado: persiste dados do banco!
    networks:
      - app_network

  cache:
    image: redis:7-alpine
    networks:
      - app_network

volumes:
  pg_data:                             # Declarado no nível raiz (gerenciado pelo Docker)

networks:
  app_network:
    driver: bridge                     # Rede bridge dedicada com DNS automático entre serviços`,
        },
        bullets: [
          {
            label: 'services:',
            text: 'Bloco principal onde cada chave (web, db, cache) representa um serviço/container. O próprio nome da chave vira hostname automático no DNS interno da rede Compose (por isso "web" acessa o banco em "db:5432", e não em localhost!).',
          },
          {
            label: 'volumes: (Named Volume vs. Bind Mount)',
            text: 'Volumes nomeados (pg_data:/var/lib/...) são gerenciados pelo Docker e são o padrão para bancos de dados em produção. Bind mounts (./src:/app/src) vinculam uma pasta real do host diretamente ao container, muito usados em desenvolvimento.',
          },
          {
            label: 'depends_on + healthcheck',
            text: 'Pegadinha frequente: colocar apenas "depends_on: [db]" garante a ordem de partida dos containers, mas NÃO espera o PostgreSQL terminar de aceitar conexões! Para esperar a prontidão real, combina-se "healthcheck" no banco com "condition: service_healthy".',
          },
          {
            label: 'Campo "version:" no Compose v2',
            text: 'No Docker Compose v2 (plugin oficial "docker compose" sem hífen), o campo "version: \'3.8\'" no topo do arquivo tornou-se obsoleto e opcional conforme a Compose Specification moderna.',
          },
        ],
      },
      {
        heading: '4. Principais Comandos do Docker CLI e do Docker Compose',
        paragraphs: [
          'Tanto na administração diária de ambientes quanto nas questões práticas de concurso, os comandos dividem-se em quatro grupos claros: gestão de imagens, ciclo de vida de containers, diagnóstico/depuração e orquestração com Compose.',
        ],
        codeBlock: {
          title: 'Guia Rápido dos Principais Comandos Docker & Docker Compose',
          content: `# --- 1. IMAGENS ---
docker build -t portal-web:1.0 .       # Constrói imagem com tag a partir do Dockerfile no diretório "."
docker pull postgres:16-alpine         # Baixa imagem do registry (Docker Hub)
docker images                          # Lista imagens armazenadas localmente
docker rmi portal-web:1.0              # Remove uma imagem local

# --- 2. CONTAINERS (CICLO DE VIDA) ---
docker run -d --name api -p 8080:8000 portal-web:1.0   # Cria e inicia em segundo plano (-d = detached)
docker ps                              # Lista apenas containers EM EXECUÇÃO
docker ps -a                           # Lista TODOS os containers (ativos e parados)
docker stop api                        # Encerra graciosamente (envia SIGTERM e depois SIGKILL)
docker start api                       # Reinicia um container já criado que estava parado
docker rm -f api                       # Remove o container (-f força remoção se estiver ativo)

# --- 3. DIAGNÓSTICO & INSPEÇÃO ---
docker logs -f --tail 100 api          # Acompanha logs em tempo real (-f) das últimas 100 linhas
docker exec -it api bash               # Abre shell interativo (-i -t) dentro de um container ATIVO
docker inspect api                     # Exibe metadados completos em JSON (IP, volumes, env, rede)
docker stats                           # Monitora uso de CPU, RAM e rede em tempo real

# --- 4. DOCKER COMPOSE (STACK MULTI-CONTAINER) ---
docker compose up -d --build           # Reconstrói imagens e sobe todos os serviços em background
docker compose ps                      # Mostra status e portas dos serviços do arquivo .yml
docker compose logs -f web             # Acompanha os logs apenas do serviço "web"
docker compose exec web python manage.py migrate   # Executa comando dentro de um serviço ativo
docker compose stop                    # Apenas pausa/para os containers sem removê-los
docker compose down                    # Para e REMOVE containers e redes (PRESERVA volumes nomeados!)
docker compose down -v                 # Para e remove containers, redes E VOLUMES (-v apaga os dados!)`,
        },
      },
    ],
    animatedGif: {
      src: '/assets/gifs/docker-compose-comandos-fluxo.gif',
      alt: 'Animação didática de Docker mostrando build de Dockerfile em camadas, isolamento via Namespaces e cgroups, anatomia do docker-compose.yml e principais comandos CLI',
      title: 'Diagrama Animado: Do Dockerfile ao docker-compose.yml e Comandos Essenciais',
      caption:
        'Visualize nas 4 etapas como o Dockerfile gera camadas em cache, como o container compartilha o Kernel do host com camada R/W + Volumes, a rede DNS interna do docker-compose.yml e os comandos mais cobrados.',
      width: 840,
      height: 460,
    },
    tableTitle: 'Tabela de Consulta Rápida: Principais Comandos Docker e Docker Compose',
    tableHeaders: ['Comando', 'Escopo', 'Função Prática', 'Pegadinha / Atenção em Prova'],
    tableRows: [
      [
        'docker build -t app:1.0 .',
        'Imagem',
        'Lê o Dockerfile no contexto (.) e constrói uma imagem versionada em camadas.',
        'Não esqueça o ponto final (.): ele define o build context enviado ao daemon.',
      ],
      [
        'docker run -d -p 8080:8000',
        'Container',
        'Cria e inicia um novo container em background (-d) publicando porta do host.',
        'Ordem das portas é sempre HOST:CONTAINER; sem -d o terminal fica preso ao processo.',
      ],
      [
        'docker ps vs. docker ps -a',
        'Container',
        'Lista containers ativos; com -a exibe também containers parados/encerrados.',
        'Um container encerrado continua ocupando espaço até ser removido com docker rm.',
      ],
      [
        'docker exec -it <nome> bash',
        'Depuração',
        'Executa um processo adicional (ex.: terminal interativo) em um container em execução.',
        'Não cria novo container; exige que o container alvo já esteja com status Up.',
      ],
      [
        'docker compose up -d --build',
        'Compose',
        'Reconstrói imagens alteradas e sobe toda a stack declarada no docker-compose.yml.',
        'Cria automaticamente rede bridge dedicada onde os serviços se resolvem pelo nome.',
      ],
      [
        'docker compose down vs. down -v',
        'Compose',
        'Para e remove containers e redes criados pelo Compose.',
        'Sem "-v", volumes nomeados são preservados! Usar "-v" apaga volumes (ex.: dados do banco).',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo Cebraspe / FGV · Docker e Docker Compose',
    questionStatement:
      'Uma equipe utiliza um arquivo docker-compose.yml para subir em conjunto um serviço "web" (Django) e um serviço "db" (PostgreSQL) conectados à mesma rede bridge customizada e com um volume nomeado "pg_data" montado no diretório de dados do banco. Acerca do funcionamento do Docker e dos comandos do Docker Compose, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'Cada container Docker inicializa seu próprio kernel de sistema operacional convidado (Guest OS) sobre um Hypervisor tipo 2, o que garante isolamento completo sem utilizar recursos do kernel do host.',
        correta: false,
        explicacao:
          'Incorreta. Essa descrição é de Máquinas Virtuais (VMs). Containers Docker compartilham o kernel do sistema operacional hospedeiro (Host OS), usando Namespaces para isolamento e cgroups para limitação de recursos.',
      },
      {
        letra: 'B',
        texto:
          'Ao executar "docker compose down" (sem a flag -v), os containers e a rede criada pelo Compose são parados e removidos, porém o volume nomeado "pg_data" é preservado; além disso, na rede bridge interna, o serviço "web" pode alcançar o PostgreSQL usando o hostname "db".',
        correta: true,
        explicacao:
          'Correta! Por padrão, "docker compose down" mantém volumes nomeados para evitar perda acidental de dados (só removendo com "-v"), e o DNS embutido da rede Compose resolve cada serviço diretamente pelo seu nome definido em services.',
      },
      {
        letra: 'C',
        texto:
          'Declarar a instrução "EXPOSE 8000" no Dockerfile publica automaticamente a porta 8000 na interface externa do servidor hospedeiro, tornando desnecessária a diretiva "ports:" no docker-compose.yml ou a flag "-p" no docker run.',
        correta: false,
        explicacao:
          'Incorreta — pegadinha clássica! EXPOSE atua apenas como metadado/documentação da porta interna do container. Para publicar a porta no host, é obrigatório usar "-p HOST:CONTAINER" ou "ports:".',
      },
      {
        letra: 'D',
        texto:
          'Para executar um comando de migração dentro do serviço "web" que já está em execução, deve-se utilizar "docker build -it web", pois o comando "docker exec" serve exclusivamente para encerrar containers travados.',
        correta: false,
        explicacao:
          'Incorreta. "docker build" constrói imagens a partir do Dockerfile. Para rodar comandos dentro de um container ativo usa-se "docker exec -it" (ou "docker compose exec"), enquanto "docker stop/kill" encerra containers.',
      },
    ],
    conclusionText:
      'Dominou o isolamento de containers, a estrutura do docker-compose.yml e os comandos essenciais do Docker? Agora avance para a orquestração em cluster com Kubernetes e fixe tudo nos Flashcards!',
    faqs: [
      {
        question: 'Qual a diferença entre docker compose down e docker compose down -v?',
        answer:
          'O comando docker compose down para e remove containers e a rede do projeto, preservando os volumes nomeados. Já docker compose down -v também remove esses volumes e apaga os dados persistidos.',
      },
      {
        question: 'O depends_on garante que o banco já está pronto para receber conexões?',
        answer:
          'Não por padrão. O depends_on garante apenas a ordem de inicialização do container; para esperar o banco ficar realmente pronto, é necessário configurar um healthcheck com condition: service_healthy.',
      },
      {
        question: 'Qual a diferença entre image e build no docker-compose.yml?',
        answer:
          'A diretiva image baixa uma imagem pronta de um registry (como postgres:16), enquanto build aponta para uma pasta com Dockerfile para construir a imagem localmente.',
      },
    ],
    continueStudying: [
      {
        label: 'Kubernetes (K8s): arquitetura, YAML, Pods e Services',
        description: 'Dê o próximo passo após o Docker Compose entendendo orquestração de containers em cluster.',
        href: '/blog/kubernetes-k8s-arquitetura-configuracao-funcionamento/',
        slug: 'kubernetes-k8s-arquitetura-configuracao-funcionamento',
      },
      {
        label: 'IaaS, PaaS e SaaS: diferenças e responsabilidades na nuvem',
        description: 'Compare os modelos de serviço em Cloud Computing e acerte questões sobre responsabilidade compartilhada.',
        href: '/blog/cloud-computing-iaas-paas-saas-modelos-servico/',
        slug: 'cloud-computing-iaas-paas-saas-modelos-servico',
      },
      {
        label: 'Mensageria no concurso TI: Direct, Fanout, Topic e Headers',
        description: 'Entenda comunicação assíncrona entre containers e serviços usando filas AMQP e RabbitMQ.',
        href: '/blog/mensageria-tipos-de-exchange-filas/',
        slug: 'mensageria-tipos-de-exchange-filas',
      },
    ],
    relatedSlugs: [
      'kubernetes-k8s-arquitetura-configuracao-funcionamento',
      'modelo-osi-vs-tcp-ip-portas-protocolos',
      'ipv4-ipv6-calculo-mascara-subredes-concursos',
    ],
    seo: {
      title: 'Docker Compose: comandos principais e exemplo de YML',
      description:
        'Aprenda Docker Compose para concurso de TI: exemplo de docker-compose.yml comentado e comandos up, ps, down, logs e build explicados sem enrolação.',
      keywords: [
        'docker compose yml concursos ti',
        'principais comandos docker run build exec ps logs',
        'docker compose down vs down -v volumes',
        'namespaces cgroups containers vs maquinas virtuais',
        'dockerfile cmd entrypoint expose fgv cebraspe',
      ],
    },
  },
  {
    slug: 'kubernetes-k8s-arquitetura-configuracao-funcionamento',
    category: 'bd',
    readingTime: '13 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    title: 'Kubernetes (K8s): Arquitetura, Configuração YAML e Funcionamento Completo',
    cardMacete: 'Control Plane (API Server + etcd + Scheduler + Controller) orquestra Worker Nodes (kubelet + kube-proxy + Pods).',
    articleMacete:
      'Kubernetes = Orquestração Declarativa! Control Plane (kube-apiserver, etcd, kube-scheduler, kube-controller-manager) reconcilia o estado desejado nos Worker Nodes (kubelet, kube-proxy, Runtime). Pod é a menor unidade; Deployment mantém réplicas; Service garante IP fixo!',
    image: imgKubernetesCluster,
    imageAlt: 'Ilustração sobre arquitetura do cluster Kubernetes, Control Plane, Worker Nodes e Pods',
    introHeading: 'Quando o Docker Compose não basta mais: o papel do Kubernetes (K8s)',
    introParagraphs: [
      'O Docker e o Docker Compose resolvem com brilhantismo a execução de containers em uma única máquina. Porém, quando um sistema crítico precisa rodar em produção com alta disponibilidade — espalhado por dezenas de servidores, escalando automaticamente em picos de acesso, substituindo containers com defeito de madrugada sem intervenção humana e atualizando versões sem tirar o site do ar —, precisamos de um orquestrador de containers distribuído.',
      'O Kubernetes (frequentemente abreviado como K8s, pelas 8 letras entre o "K" e o "s"), originalmente projetado pelo Google e mantido pela CNCF (Cloud Native Computing Foundation), tornou-se o padrão de mercado para orquestração de clusters em nuvem e on-premises. Nos concursos de TI recentes (FGV, Cebraspe, Cesgranrio e FCC), Kubernetes deixou de ser assunto periférico e virou cobrança recorrente sobre arquitetura do Control Plane, objetos YAML (Pod, Deployment, Service, Ingress) e funcionamento da reconciliação automática.',
    ],
    explanationParagraphs: [
      'Neste artigo completo, vamos detalhar toda a arquitetura do cluster Kubernetes, os objetos fundamentais, como escrever e interpretar sua configuração declarativa em YAML, como funcionam auto-cura, probes e escalonamento automático, e os principais comandos kubectl.',
    ],
    sections: [
      {
        heading: '1. O Princípio Central: Modelo Declarativo e Loop de Reconciliação',
        paragraphs: [
          'Diferente de scripts imperativos ("crie 3 servidores, instale a versão 2 e reinicie se travar"), o Kubernetes opera sobre um modelo declarativo orientado a estado desejado (Desired State). Você entrega ao cluster um manifesto YAML declarando: "eu desejo 3 réplicas saudáveis da imagem pedidos-api:2.0 expostas na porta 80".',
          'A partir desse instante, controladores em execução contínua executam o Loop de Reconciliação (Control Loop): observam o Estado Atual do cluster, comparam com o Estado Desejado gravado no banco etcd e tomam ações corretivas automáticas sempre que houver qualquer divergência — seja a queda de um container, o desligamento de um servidor inteiro ou um novo deploy.',
        ],
      },
      {
        heading: '2. Arquitetura do Cluster: Control Plane vs. Worker Nodes',
        paragraphs: [
          'Um cluster Kubernetes divide-se em dois grandes planos com responsabilidades muito bem separadas — e a função exata de cada componente é o tópico número 1 em questões de prova:',
        ],
        codeBlock: {
          title: 'Diagrama da Arquitetura de um Cluster Kubernetes (Control Plane + Worker Nodes)',
          content: `                     ┌──────────────────────────────────────────────────────────┐
                     │                CONTROL PLANE (Cérebro)                   │
  kubectl apply ───► │  [ kube-apiserver ] ◄────► [ etcd (Chave-Valor / Raft) ] │
                     │      ▲        ▲                                          │
                     │      │        └────────────► [ kube-scheduler ]          │
                     │      └─────────────────────► [ kube-controller-manager ] │
                     └────────────────────────────┬─────────────────────────────┘
                                                  │ (Comunicação HTTPS via API Server)
                 ┌────────────────────────────────┴────────────────────────────────┐
                 ▼                                                                 ▼
  ┌──────────────────────────────────────┐          ┌──────────────────────────────────────┐
  │            WORKER NODE 1             │          │            WORKER NODE 2             │
  │  [ kubelet ]       [ kube-proxy ]    │          │  [ kubelet ]       [ kube-proxy ]    │
  │  ┌──────────────┐  ┌──────────────┐  │          │  ┌──────────────┐  ┌──────────────┐  │
  │  │ Pod api-1    │  │ Pod api-2    │  │          │  │ Pod api-3    │  │ Pod worker-1 │  │
  │  │ (Container)  │  │ (Container)  │  │          │  │ (Container)  │  │ (Container)  │  │
  │  └──────────────┘  └──────────────┘  │          │  └──────────────┘  └──────────────┘  │
  │   Container Runtime (containerd/CRI) │          │   Container Runtime (containerd/CRI) │
  └──────────────────────────────────────┘          └──────────────────────────────────────┘`,
        },
        bullets: [
          {
            label: 'kube-apiserver (Control Plane)',
            text: 'É o ponto central e único de entrada REST do cluster. Valida autenticação, autorização (RBAC) e persiste os objetos. Pegadinha de prova: nenhum outro componente acessa o etcd diretamente — todos falam exclusivamente com o kube-apiserver!',
          },
          {
            label: 'etcd (Control Plane)',
            text: 'Banco de dados chave-valor distribuído, consistente e altamente disponível (baseado no algoritmo de consenso Raft) que armazena todo o estado e a configuração do cluster Kubernetes.',
          },
          {
            label: 'kube-scheduler (Control Plane)',
            text: 'Monitora Pods recém-criados ainda sem nó atribuído e decide em qual Worker Node cada Pod deve rodar, avaliando CPU/RAM disponíveis, afinidade (nodeAffinity), taints e tolerations.',
          },
          {
            label: 'kube-controller-manager (Control Plane)',
            text: 'Agrupa os controladores de reconciliação (Node Controller, ReplicaSet Controller, Job Controller etc.) que mantêm o estado atual igual ao estado desejado.',
          },
          {
            label: 'kubelet (Worker Node)',
            text: 'Agente executado em cada Worker Node. Recebe especificações de Pods (PodSpecs) do API Server e garante junto ao Container Runtime que os containers estejam rodando e saudáveis.',
          },
          {
            label: 'kube-proxy (Worker Node)',
            text: 'Mantém as regras de rede (iptables/IPVS) em cada nó para encaminhar tráfego destinado aos Services até os Pods corretos.',
          },
          {
            label: 'Container Runtime (Worker Node)',
            text: 'Software compatível com a interface CRI (Container Runtime Interface), como containerd ou CRI-O, responsável por baixar imagens e executar de fato os containers Linux.',
          },
        ],
      },
      {
        heading: '3. Objetos Fundamentais: Pod, Deployment, Service, Ingress, ConfigMap e Secret',
        paragraphs: [
          'No Kubernetes, raramente criamos containers soltos. Trabalhamos com abstrações encadeadas que desacoplam execução, escalabilidade, rede e configuração:',
        ],
        bullets: [
          {
            label: 'Pod (A menor unidade implantável)',
            text: 'Encapsula um ou mais containers (ex.: container principal + sidecar de logs) que compartilham o mesmo endereço IP interno, a mesma pilha de rede (comunicam-se via localhost) e volumes locais. Pods são efêmeros: se morrem, são recriados com um novo IP.',
          },
          {
            label: 'ReplicaSet e Deployment',
            text: 'O ReplicaSet garante que um número exato de réplicas de um Pod esteja sempre ativo. Na prática, declaramos um Deployment, que gerencia ReplicaSets automaticamente para permitir atualizações graduais sem indisponibilidade (Rolling Updates) e reversão instantânea (Rollback).',
          },
          {
            label: 'Service (ClusterIP, NodePort e LoadBalancer)',
            text: 'Como Pods nascem e morrem mudando de IP, o Service fornece um IP virtual e um nome DNS estável, balanceando tráfego para os Pods filtrados por labels (selector). ClusterIP expõe apenas dentro do cluster (padrão); NodePort abre uma porta estática (30000–32767) em cada nó; LoadBalancer provisiona um balanceador externo na nuvem.',
          },
          {
            label: 'Ingress',
            text: 'Controlador de camada 7 (HTTP/HTTPS) que centraliza o tráfego externo por domínio e caminho (ex.: api.empresa.com/pedidos → Service pedidos-svc) e realiza terminação TLS/SSL.',
          },
          {
            label: 'ConfigMap vs. Secret',
            text: 'Desacoplam configurações da imagem do container. ConfigMap guarda parâmetros não sensíveis (URLs, feature flags); Secret guarda credenciais, tokens e certificados (atenção de prova: por padrão, Secrets são codificados em Base64 — o que NÃO é criptografia! Segurança real exige Encryption at Rest no etcd e RBAC restrito).',
          },
          {
            label: 'StatefulSet e DaemonSet',
            text: 'StatefulSet é usado para cargas com estado (bancos de dados) que exigem identidade de rede fixa e volumes persistentes dedicados (PVC). DaemonSet garante que exatamente uma cópia de um Pod rode em TODOS os nós do cluster (ex.: agentes de log e monitoramento).',
          },
        ],
      },
      {
        heading: '4. Configuração na Prática: Manifestos YAML (Deployment, Service e HPA)',
        paragraphs: [
          'Todo objeto Kubernetes segue uma anatomia padronizada com quatro blocos obrigatórios no YAML: apiVersion (versão da API), kind (tipo do objeto), metadata (nome, namespace e labels) e spec (o estado desejado). Veja um exemplo integrado pronto para produção:',
        ],
        codeBlock: {
          title: 'Manifesto YAML Completo: Deployment + Probes + Service + Auto-Scaling (HPA)',
          content: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: pedidos-api
  namespace: producao
spec:
  replicas: 3                            # Estado desejado: 3 réplicas simultâneas
  strategy:
    type: RollingUpdate                  # Atualiza sem derrubar o serviço
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
  selector:
    matchLabels:
      app: pedidos-api
  template:
    metadata:
      labels:
        app: pedidos-api                 # Label usada pelo Deployment e pelo Service
    spec:
      containers:
        - name: api
          image: registro.org/pedidos-api:2.0
          ports:
            - containerPort: 8000
          envFrom:
            - configMapRef:
                name: pedidos-config     # Injeta variáveis não sensíveis
            - secretRef:
                name: pedidos-secrets    # Injeta senhas e tokens
          resources:
            requests:                    # Mínimo garantido pelo Scheduler ao alocar no Node
              cpu: "250m"
              memory: "256Mi"
            limits:                      # Teto máximo (evita consumo ilimitado; OOMKill na RAM)
              cpu: "500m"
              memory: "512Mi"
          readinessProbe:                # Se falhar: REMOVE o Pod do Service (não recebe tráfego)
            httpGet: { path: /health/ready, port: 8000 }
            initialDelaySeconds: 10
          livenessProbe:                 # Se falhar: REINICIA o container travado (deadlock)
            httpGet: { path: /health/live, port: 8000 }
            initialDelaySeconds: 20
---
apiVersion: v1
kind: Service
metadata:
  name: pedidos-svc
  namespace: producao
spec:
  type: ClusterIP                        # IP e DNS fixo interno (pedidos-svc.producao.svc)
  selector:
    app: pedidos-api                     # Roteia tráfego para todos os Pods prontos com esta label
  ports:
    - port: 80
      targetPort: 8000
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: pedidos-hpa
  namespace: producao
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: pedidos-api
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70         # Escala horizontalmente se CPU média passar de 70%`,
        },
      },
      {
        heading: '5. Funcionamento Operacional: Probes, Self-Healing e Comandos kubectl',
        paragraphs: [
          'Na operação diária, o administrador interage com o kube-apiserver usando a linha de comando oficial kubectl. Além de aplicar manifestos declarativos, é fundamental saber distinguir Liveness Probe (reinicia containers em deadlock) de Readiness Probe (remove temporariamente do balanceamento um Pod que ainda está aquecendo ou sem conexão com o banco) e Startup Probe (protege aplicações lentas para inicializar).',
        ],
        codeBlock: {
          title: 'Principais Comandos kubectl na Operação e em Provas',
          content: `kubectl apply -f manifesto.yaml               # Cria ou atualiza recursos de forma declarativa
kubectl get pods,svc,deploy -n producao       # Lista Pods, Services e Deployments no namespace
kubectl describe pod pedidos-api-7f9b -n producao   # Mostra eventos detalhados (diagnóstico de falhas)
kubectl logs -f pedidos-api-7f9b -n producao  # Acompanha os logs do container em tempo real
kubectl exec -it pedidos-api-7f9b -- sh       # Abre terminal interativo dentro do container do Pod
kubectl scale deployment pedidos-api --replicas=5   # Escala manualmente o número de réplicas
kubectl rollout status deployment/pedidos-api # Monitora progresso de um Rolling Update
kubectl rollout undo deployment/pedidos-api   # Reverte imediatamente para a revisão anterior (Rollback)`,
        },
      },
    ],
    animatedGif: {
      src: '/assets/gifs/kubernetes-arquitetura-cluster.gif',
      alt: 'Animação didática do Kubernetes mostrando Control Plane, Worker Nodes com kubelet e Pods, manifesto YAML declarativo e loop de auto-cura',
      title: 'Diagrama Animado: Control Plane, Worker Nodes, YAML Declarativo e Self-Healing',
      caption:
        'Veja nas 4 etapas como o Control Plane (API Server, etcd, Scheduler e Controller Manager) coordena os Worker Nodes, como Ingress/Service/Deployment se conectam no YAML e como o cluster se auto-recupera após a falha de um Pod.',
      width: 840,
      height: 460,
    },
    tableTitle: 'Tabela Resumo: Componentes e Objetos do Kubernetes que Mais Caem em Provas',
    tableHeaders: ['Componente / Objeto', 'Onde Atua', 'Responsabilidade Principal', 'Pegadinha Clássica de Banca'],
    tableRows: [
      [
        'kube-apiserver',
        'Control Plane',
        'Gateway REST central de autenticação, validação e comunicação do cluster.',
        'É o ÚNICO componente que lê e grava diretamente no banco etcd.',
      ],
      [
        'etcd',
        'Control Plane',
        'Banco chave-valor distribuído (consenso Raft) com todo o estado do cluster.',
        'Não armazena dados de negócio da aplicação; guarda o estado e metadados do K8s.',
      ],
      [
        'kube-scheduler',
        'Control Plane',
        'Seleciona o Worker Node mais adequado para executar novos Pods.',
        'Ele apenas decide e vincula o nó — quem realmente inicia o container é o kubelet.',
      ],
      [
        'kubelet & kube-proxy',
        'Worker Node',
        'kubelet gerencia o ciclo de vida dos Pods via CRI; kube-proxy gerencia regras de rede dos Services.',
        'As bancas frequentemente trocam a função do kubelet pela do kube-proxy.',
      ],
      [
        'Pod vs. Deployment',
        'Workload',
        'Pod é a menor unidade executável (1+ containers); Deployment controla ReplicaSets e versões.',
        'Containers no mesmo Pod compartilham IP e localhost; Deployment provê Rolling Update.',
      ],
      [
        'Service vs. Ingress',
        'Rede',
        'Service dá IP/DNS fixo (L4) a Pods efêmeros; Ingress roteia HTTP/HTTPS (L7) por host/path e TLS.',
        'ClusterIP é o tipo padrão de Service (interno ao cluster, não exposto à internet).',
      ],
      [
        'Liveness vs. Readiness Probe',
        'Saúde (Health)',
        'Liveness detecta travamento e reinicia o container; Readiness define se pode receber tráfego.',
        'Falha na Readiness Probe NÃO reinicia o Pod — apenas o retira dos endpoints do Service.',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV / Cebraspe · Arquitetura e Objetos Kubernetes',
    questionStatement:
      'Em um cluster Kubernetes em produção, um engenheiro aplica um manifesto declarativo contendo um Deployment com "replicas: 3", um Service do tipo ClusterIP e probes de saúde configuradas nos containers. Considerando a arquitetura oficial do Kubernetes, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'Cada componente do Control Plane e cada kubelet nos Worker Nodes conecta-se diretamente ao banco etcd via protocolo Raft para ler e atualizar o estado dos Pods sem passar pelo kube-apiserver.',
        correta: false,
        explicacao:
          'Incorreta — pegadinha clássica! O kube-apiserver é o único componente autorizado a se comunicar diretamente com o etcd; todos os demais componentes (scheduler, controllers, kubelet) conversam exclusivamente com o API Server.',
      },
      {
        letra: 'B',
        texto:
          'O Pod é a menor unidade implantável do Kubernetes (podendo conter um ou mais containers que compartilham o mesmo IP); quando a Readiness Probe falha, o Pod é removido temporariamente do balanceamento do Service sem ser reiniciado, enquanto a falha na Liveness Probe provoca o reinício do container pelo kubelet.',
        correta: true,
        explicacao:
          'Correta! A definição de Pod e a distinção precisa entre Readiness Probe (controle de entrada de tráfego no Service) e Liveness Probe (reinício do container travado pelo kubelet) estão integralmente alinhadas à documentação oficial.',
      },
      {
        letra: 'C',
        texto:
          'Um Service do tipo ClusterIP expõe automaticamente a aplicação diretamente para a internet pública por meio de um balanceador externo na nuvem, dispensando o uso de Ingress ou LoadBalancer.',
        correta: false,
        explicacao:
          'Incorreta. ClusterIP (tipo padrão) expõe o Service apenas internamente dentro do cluster. Para exposição externa utilizam-se NodePort, LoadBalancer ou um Ingress Controller.',
      },
      {
        letra: 'D',
        texto:
          'Os objetos do tipo Secret armazenam senhas criptografadas nativamente com AES-256 no arquivo YAML antes mesmo de serem enviados ao cluster, razão pela qual podem ser versionados abertamente em repositórios públicos.',
        correta: false,
        explicacao:
          'Incorreta! Por padrão, os valores de um Secret em YAML são apenas codificados em Base64 (reversível instantaneamente, não é criptografia). Nunca devem ser versionados em texto aberto em repositórios.',
      },
    ],
    conclusionText:
      'Entendeu a fundo o Control Plane, os Worker Nodes, os manifestos YAML e a auto-cura do Kubernetes? Consolide esse conhecimento nos Flashcards e revise também o artigo complementar sobre Docker!',
    relatedSlugs: [
      'docker-compose-yml-containers-principais-comandos',
      'ipv4-ipv6-calculo-mascara-subredes-concursos',
      'cloud-computing-iaas-paas-saas-modelos-servico',
    ],
    seo: {
      title: 'Kubernetes (K8s): Arquitetura, YAML e Pods em Concursos',
      description:
        'Domine Kubernetes (K8s) em concursos de TI: Control Plane, etcd, Pods, Deployments, Services e kubectl com guia visual e flashcards gratuitos.',
      keywords: [
        'kubernetes arquitetura control plane worker nodes',
        'kubernetes yaml deployment service ingress hpa',
        'kube-apiserver etcd kube-scheduler kubelet kube-proxy',
        'liveness probe vs readiness probe kubernetes',
        'kubernetes concursos ti fgv cebraspe kubectl',
      ],
    },
  },
  {
    slug: 'ipv4-ipv6-calculo-mascara-subredes-concursos',
    category: 'bd',
    readingTime: '13 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    title: 'Endereçamento IPv4 e IPv6: Cálculo de Máscara IP, Sub-redes e o Significado de Cada Algarismo',
    cardMacete: 'IPv4 = 4 octetos (Salto = 256 − máscara; hosts = 2^h − 2). IPv6 = 32 algarismos hex (1 hex = 4 bits; sem Broadcast!).',
    articleMacete:
      'IPv4 (32 bits) usa 4 octetos decimais com pesos 128-64-32-16-8-4-2-1 e cálculo relâmpago pelo Salto (256 − octeto da máscara). IPv6 (128 bits) usa 8 hextetos de 4 algarismos hexadecimais (cada dígito = 4 bits), "::" só entra 1 vez e NÃO existe Broadcast!',
    image: imgIpv4Ipv6Subredes,
    imageAlt: 'Ilustração sobre endereçamento IPv4 em octetos binários, IPv6 em hextetos hexadecimais e cálculo de máscaras de sub-rede',
    introHeading: 'Por que cálculo de máscara IPv4 e leitura de IPv6 decidem vagas em provas de TI?',
    introParagraphs: [
      'Cálculo de sub-redes IPv4 (CIDR e VLSM) e interpretação de endereços IPv6 estão entre os temas mais rentáveis de Redes de Computadores em concursos públicos (FGV, Cebraspe, Cesgranrio e FCC). A razão é simples: quem tenta decorar tabelas prontas erra diante de qualquer prefixo diferente, mas quem entende o que cada algarismo realmente representa em bits resolve qualquer questão em menos de um minuto.',
      'Neste guia prático, você vai compreender a anatomia exata de cada número no IPv4 (octetos decimais e pesos binários) e no IPv6 (algarismos hexadecimais de 4 bits e hextetos), aprender o método do Salto (Bloco Mágico) para calcular máscaras, endereço de rede, broadcast e hosts válidos sem sofrimento, e dominar todas as regras e pegadinhas cobradas nas provas.',
    ],
    explanationParagraphs: [
      'Antes de sair fazendo contas, vale gravar a regra de ouro: computadores não enxergam pontos (.) nem dois-pontos (:) — enxergam apenas sequências contínuas de bits (32 bits no IPv4 e 128 bits no IPv6). A notação decimal no IPv4 e a hexadecimal no IPv6 são apenas formas humanas mais legíveis de representar esses bits.',
    ],
    sections: [
      {
        heading: '1. IPv4: o que cada algarismo e cada octeto representam',
        paragraphs: [
          'Um endereço IPv4 tem exatamente 32 bits, divididos em 4 grupos de 8 bits chamados octetos, separados por pontos. Cada octeto é convertido de binário para um número decimal entre 0 (00000000) e 255 (11111111).',
          'Dentro de cada octeto, os 8 bits possuem pesos posicionais fixos em potências de 2, da esquerda para a direita: 128, 64, 32, 16, 8, 4, 2 e 1. Quando um bit está ligado (1), somamos o seu peso; quando está desligado (0), ignoramos. Veja a decomposição real de 192.168.10.75/26:',
        ],
        codeBlock: {
          title: 'Anatomia Bit-a-Bit do Endereço IPv4 (192.168.10.75 /26)',
          content: `Endereço IPv4:   192      .   168      .    10      .    75         (Notação decimal pontuada)
Binário (32b): 11000000   . 10101000   . 00001010   . 01 | 001011
               └────────────── 26 bits de REDE ─────────┘ └─ 6 bits HOST ─┘

Decomposição do 4º octeto (valor decimal 75):
  Peso do bit:   128    64    32    16     8     4     2     1
  Bit ligado:     0      1     0     0     1     0     1     1   => 64 + 8 + 2 + 1 = 75
                 └── REDE ─┘ └────────────── HOST ────────────┘

Máscara /26:   11111111   . 11111111   . 11111111   . 11000000
Decimal:         255      .   255      .   255      .   192        (128 + 64 = 192)`,
        },
        bullets: [
          {
            label: 'Porção de Rede (Bits "1" na máscara)',
            text: 'Identifica a qual rede ou sub-rede o equipamento pertence. Todos os dispositivos na mesma sub-rede possuem exatamente os mesmos bits na porção de rede.',
          },
          {
            label: 'Porção de Host (Bits "0" na máscara)',
            text: 'Identifica individualmente cada interface (computador, impressora, roteador) dentro daquela sub-rede. Com "h" bits de host, existem 2^h endereços totais e 2^h − 2 hosts utilizáveis (descontando 1 para Rede e 1 para Broadcast).',
          },
          {
            label: 'O que cada número da Máscara Decimal significa',
            text: 'Como os bits "1" da máscara são sempre contíguos à esquerda, um octeto de máscara só pode assumir 9 valores possíveis: 0 (0 bits), 128 (1 bit), 192 (2 bits), 224 (3 bits), 240 (4 bits), 248 (5 bits), 252 (6 bits), 254 (7 bits) e 255 (8 bits).',
          },
          {
            label: 'Faixas Privadas (RFC 1918) e Especiais que caem direto',
            text: 'Privados (não roteáveis na Internet pública, exigem NAT): 10.0.0.0/8, 172.16.0.0/12 (172.16.x.x até 172.31.x.x) e 192.168.0.0/16. Especiais: 127.0.0.0/8 (Loopback/localhost) e 169.254.0.0/16 (APIPA — autoconfiguração quando o DHCP falha).',
          },
        ],
      },
      {
        heading: '2. Técnicas de Cálculo da Máscara IP e Sub-redes (CIDR na Prática)',
        paragraphs: [
          'Existem duas técnicas principais para resolver qualquer questão de endereçamento IPv4: a operação lógica AND (rigorosa em binário) e o Método do Salto / Bloco Mágico (velocidade máxima para provas cronometradas).',
          'Na operação AND bit-a-bit entre o endereço IP e a máscara de sub-rede, o resultado gera sempre o Endereço de Rede (1 AND 1 = 1; qualquer outro caso = 0). Porém, no dia da prova, o Método do Salto entrega Rede, Broadcast, Primeiro Host, Último Host e quantidade de sub-redes em 4 passos rápidos:',
        ],
        codeBlock: {
          title: 'Método do Salto (Bloco Mágico) — 2 Exemplos Resolvidos Passo a Passo',
          content: `EXEMPLO A: Dado o host 192.168.10.75/26, ache Máscara, Rede, Broadcast e Hosts válidos.
  Passo 1 (Máscara): /26 = 8 + 8 + 8 + 2 bits em "1" no 4º octeto -> 128 + 64 = 192.
                     Máscara decimal = 255.255.255.192
  Passo 2 (Salto):   Salto = 256 - 192 = 64  (os blocos avançam de 64 em 64 no 4º octeto)
                     Inícios de sub-rede: .0 | .64 | .128 | .192
  Passo 3 (Bloco):   O número 75 está entre 64 e 127 (bloco que começa em .64 e antecede .128).
  Passo 4 (Resumo):  • Endereço de Rede:      192.168.10.64   (início do bloco)
                     • Endereço de Broadcast: 192.168.10.127  (próxima sub-rede 128 - 1)
                     • Faixa de Hosts:        192.168.10.65 até 192.168.10.126
                     • Total de Hosts válidos: 2^(32-26) - 2 = 2^6 - 2 = 62 hosts

EXEMPLO B: E quando o prefixo quebra no 3º octeto? Ex.: 172.16.45.200/20
  Passo 1 (Máscara): /20 = 8 + 8 + 4 bits no 3º octeto -> 128+64+32+16 = 240.
                     Máscara decimal = 255.255.240.0
  Passo 2 (Salto):   Salto no 3º octeto = 256 - 240 = 16 -> blocos: 0, 16, 32, 48, 64...
  Passo 3 (Bloco):   O 3º octeto (45) cai no bloco 32 (entre 32 e 47)!
  Passo 4 (Resumo):  • Endereço de Rede:      172.16.32.0     (4º octeto zera!)
                     • Endereço de Broadcast: 172.16.47.255   (3º octeto = 48-1; 4º = 255)
                     • Faixa de Hosts:        172.16.32.1 até 172.16.47.254
                     • Total de Hosts válidos: 2^(32-20) - 2 = 2^12 - 2 = 4.094 hosts`,
        },
        bullets: [
          {
            label: 'Cálculo reverso (quantos bits reservar para N hosts?)',
            text: 'Encontre a menor potência de 2 tal que 2^h − 2 ≥ N. Exemplo: para 50 hosts, 2^5 − 2 = 30 (não cabe), 2^6 − 2 = 62 (cabe!). Logo, reserve h = 6 bits de host → prefixo = 32 − 6 = /26.',
          },
          {
            label: 'VLSM (Variable Length Subnet Mask)',
            text: 'Permite usar máscaras diferentes dentro de uma mesma rede para evitar desperdício de IPs. Regra obrigatória de prova: sempre aloque primeiro a sub-rede com a MAIOR demanda de hosts, depois a segunda maior, e assim por diante, mantendo o alinhamento múltiplo do salto.',
          },
          {
            label: 'Exceções de prova: /31 e /32',
            text: 'Em enlaces ponto-a-ponto entre dois roteadores, o prefixo tradicional é /30 (2^2 − 2 = 2 hosts válidos), mas a RFC 3021 permite usar /31 (2 endereços utilizáveis sem rede/broadcast). Já /32 representa uma rota para um único host específico.',
          },
        ],
      },
      {
        heading: '3. IPv6: o que cada algarismo hexadecimal representa nos 128 bits',
        paragraphs: [
          'Com o esgotamento dos cerca de 4,3 bilhões de endereços do IPv4 (2^32), o IPv6 expandiu o espaço de endereçamento para 128 bits (2^128 ≈ 3,4 × 10^38 endereços). Escrever 128 bits em decimal seria impraticável; por isso, o IPv6 utiliza a base hexadecimal (algarismos 0 a 9 e letras A a F, equivalentes a 10 a 15).',
          'O ponto mais importante para entender o IPv6 de vez é a relação exata entre cada algarismo e os bits: cada único algarismo hexadecimal representa exatamente 4 bits (chamado de nibble). Como cada grupo (hexteto) reúne 4 algarismos hexadecimais, cada hexteto vale 4 × 4 = 16 bits, e os 8 hextetos totalizam 8 × 16 = 128 bits.',
        ],
        codeBlock: {
          title: 'Anatomia de Cada Algarismo e Bloco em um Endereço IPv6 (/64)',
          content: `IPv6 Completo:  2001 : 0db8 : 85a3 : 0010 : 0000 : 0000 : 0000 : 0001 /64
                ├──────────────────┤ ├────┤ ├─────────────────────────┤
                 Prefixo Global /48  Subnet      Interface ID (64 bits)
                    (3 hextetos)     (16 b)         (4 hextetos)

O que cada algarismo hexadecimal vale em binário (1 algarismo = 4 bits = 1 nibble):
  0 = 0000   4 = 0100   8 = 1000   c (12) = 1100
  1 = 0001   5 = 0101   9 = 1001   d (13) = 1101
  2 = 0010   6 = 0110   a (10)=1010 e (14) = 1110
  3 = 0011   7 = 0111   b (11)=1011 f (15) = 1111

Exemplo do 2º hexteto "0db8" (16 bits):
   0      d      b      8
  0000   1101   1011   1000   -> 4 algarismos x 4 bits = 16 bits exatos!

Cálculo de Sub-redes no IPv6 (fronteira de nibble — de 4 em 4 bits):
  • Organização recebe /48 -> restam 16 bits de Subnet ID até o padrão /64
  • Total de sub-redes /64 possíveis = 2^16 = 65.536 sub-redes (de :0000: até :ffff:)
  • Organização recebe /56 -> restam 8 bits (2 dígitos hex) -> 2^8 = 256 sub-redes /64!`,
        },
        bullets: [
          {
            label: 'Prefixo de Roteamento Global (48 bits iniciais / 3 hextetos)',
            text: 'Identifica a organização/site na Internet global (alocado por IANA → LACNIC/NIC.br → Provedores ISP).',
          },
          {
            label: 'Subnet ID (16 bits do 4º hexteto)',
            text: 'Usado internamente pela organização para criar até 65.536 sub-redes /64 sem jamais tocar nos 64 bits de host.',
          },
          {
            label: 'Interface ID (64 bits finais / 4 hextetos)',
            text: 'Identifica a interface de rede do dispositivo dentro da sub-rede /64. Pode ser configurado manualmente, via DHCPv6 ou automaticamente via SLAAC (Stateless Address Autoconfiguration, incluindo EUI-64 ou privacidade RFC 4941).',
          },
        ],
      },
      {
        heading: '4. Regras de Abreviação IPv6 (RFC 5952), Tipos de Endereço e Pegadinhas',
        paragraphs: [
          'As bancas adoram apresentar endereços IPv6 abreviados e perguntar qual representação está correta ou qual endereço é equivalente após expansão. Basta aplicar rigorosamente duas regras oficiais:',
        ],
        bullets: [
          {
            label: 'Regra 1 — Omitir zeros à esquerda em cada hexteto',
            text: 'Zeros iniciais de um bloco de 4 dígitos podem ser suprimidos (0db8 → db8; 0010 → 10; 0000 → 0). Atenção: NUNCA elimine zeros à direita (0010 vira 10, jamais 1!).',
          },
          {
            label: 'Regra 2 — Compressão com "::" (NO MÁXIMO UMA ÚNICA VEZ)',
            text: 'Uma sequência contígua de um ou mais hextetos compostos inteiramente por zeros pode ser substituída por "::". Usar "::" duas vezes no mesmo endereço torna-o INVÁLIDO por ambiguidade (não seria possível saber quantos blocos de zero existem em cada lado). Pela RFC 5952, comprime-se a maior sequência de zeros (e, em caso de empate, a primeira à esquerda) e prefere-se letras minúsculas.',
          },
          {
            label: 'Tipos de Endereço IPv6 que caem em toda prova',
            text: 'Global Unicast (2000::/3 — público na Internet); Link-Local (fe80::/10 — obrigatório em toda interface IPv6, válido só no enlace local e não roteável); Unique Local / ULA (fc00::/7, na prática fd00::/8 — equivalente corporativo privado); Multicast (ff00::/8 — envia para um grupo); Loopback (::1/128); Não especificado (::/128); Anycast (compartilha a faixa Unicast e entrega ao nó topologicamente mais próximo).',
          },
          {
            label: 'Ausência de Broadcast no IPv6',
            text: 'Pegadinha clássica: o IPv6 ELIMINOU o conceito de endereço de Broadcast! Funções antes feitas por broadcast e ARP (como descoberta de vizinhos e roteadores) passam a usar Multicast (ex.: ff02::1 para todos os nós do enlace) por meio do protocolo NDP (Neighbor Discovery Protocol sobre ICMPv6).',
          },
        ],
      },
    ],
    animatedGif: {
      src: '/assets/gifs/ipv4-ipv6-mascara-subredes.gif',
      alt: 'Animação didática sobre endereçamento IPv4 em octetos binários, método do salto para cálculo de máscaras de sub-rede, hextetos hexadecimais do IPv6 e regras de abreviação',
      title: 'Diagrama Animado: Octetos IPv4, Método do Salto, Hextetos IPv6 e Abreviação',
      caption:
        'Acompanhe nos 4 quadros o valor binário de cada bit no IPv4, o cálculo instantâneo de sub-redes pelo Salto (256 − máscara), a anatomia de 4 bits por algarismo hexadecimal no IPv6 e as regras de compressão com "::".',
      width: 840,
      height: 460,
    },
    tableTitle: 'Tabela de Referência Rápida: Máscaras CIDR IPv4 Mais Cobradas em Provas',
    tableHeaders: ['Prefixo CIDR', 'Máscara Decimal', 'Bits de Host (h)', 'Salto no Octeto', 'Hosts Válidos (2^h − 2)'],
    tableRows: [
      ['/24', '255.255.255.0', '8 bits', '256 (1 rede)', '254 hosts'],
      ['/25', '255.255.255.128', '7 bits', '128 (2 sub-redes)', '126 hosts'],
      ['/26', '255.255.255.192', '6 bits', '64 (4 sub-redes)', '62 hosts'],
      ['/27', '255.255.255.224', '5 bits', '32 (8 sub-redes)', '30 hosts'],
      ['/28', '255.255.255.240', '4 bits', '16 (16 sub-redes)', '14 hosts'],
      ['/29', '255.255.255.248', '3 bits', '8 (32 sub-redes)', '6 hosts'],
      ['/30', '255.255.255.252', '2 bits', '4 (64 sub-redes)', '2 hosts (enlaces ponto-a-ponto)'],
      ['/31 (RFC 3021) · /32', '255.255.255.254 · .255', '1 bit · 0 bits', '2 · 1', '2 hosts (p2p) · 1 rota de host'],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV / Cebraspe · Endereçamento IPv4, Máscaras e IPv6',
    questionStatement:
      'Um analista de redes configurou uma estação de trabalho com o endereço IPv4 192.168.50.140/26 e também habilitou pilha dupla (dual-stack) com o endereço IPv6 2001:0db8:0000:0000:0010:0000:0000:0005/64. Com base nas regras oficiais de endereçamento IPv4 (CIDR) e IPv6 (RFC 5952), assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'No IPv4, a máscara correspondente a /26 é 255.255.255.192 (salto 64), o que posiciona o host 192.168.50.140 na sub-rede 192.168.50.128 com broadcast 192.168.50.191 e 62 hosts válidos; já no IPv6, cada algarismo hexadecimal equivale a 4 bits e uma abreviação válida do endereço é 2001:db8::10:0:0:5/64.',
        correta: true,
        explicacao:
          'Correta! Em /26 o salto é 256 − 192 = 64 (sub-redes .0, .64, .128, .192); o IP .140 cai no bloco .128–.191 (62 hosts válidos: 2^6 − 2). No IPv6, 1 dígito hex = 4 bits (nibble), os zeros à esquerda são removidos e "::" é usado uma única vez na primeira sequência empatada de dois blocos zero.',
      },
      {
        letra: 'B',
        texto:
          'No IPv4, o endereço 192.168.50.140/26 pertence à sub-rede 192.168.50.128, possui endereço de broadcast 192.168.50.255 e permite alocar até 126 hosts válidos na sub-rede.',
        correta: false,
        explicacao:
          'Incorreta. 126 hosts válidos correspondem ao prefixo /25 (máscara .128, salto 128). No prefixo /26 (salto 64), a próxima sub-rede começa em .192, logo o broadcast é .191 e cabem 62 hosts válidos.',
      },
      {
        letra: 'C',
        texto:
          'A abreviação canônica correta do endereço IPv6 informado é 2001:db8::10::5/64, substituindo ambas as sequências de zeros consecutivos por "::" para máxima compactação.',
        correta: false,
        explicacao:
          'Incorreta — pegadinha clássica! O operador "::" só pode ser utilizado NO MÁXIMO UMA VEZ em um endereço IPv6; usá-lo duas vezes torna impossível determinar quantos hextetos zero existem em cada lacuna.',
      },
      {
        letra: 'D',
        texto:
          'No IPv6, cada algarismo hexadecimal representa 8 bits (1 byte) e o endereço reservado ff00::/8 é utilizado exclusivamente para mensagens de Broadcast na rede local.',
        correta: false,
        explicacao:
          'Incorreta por dois erros: cada algarismo hexadecimal representa 4 bits (nibble), não 8; e o IPv6 não possui Broadcast — o prefixo ff00::/8 é dedicado a endereços Multicast.',
      },
    ],
    conclusionText:
      'Aprendeu o que cada bit e algarismo representa no IPv4 e no IPv6 e como calcular qualquer máscara pelo método do salto? Fixe essas regras agora nos Flashcards de Redes de Computadores!',
    relatedSlugs: [
      'modelo-osi-vs-tcp-ip-portas-protocolos',
      'docker-compose-yml-containers-principais-comandos',
      'kubernetes-k8s-arquitetura-configuracao-funcionamento',
    ],
    seo: {
      title: 'IPv4 e IPv6: Cálculo de Máscara IP e Sub-redes em Provas',
      description:
        'Domine IPv4 e IPv6 em concursos de TI: octetos, hexadecimal, método do salto para máscara, VLSM e regras IPv6 e revise tudo com flashcards SRS.',
      keywords: [
        'calculo mascara ip ipv4 subredes cidr vlsm',
        'enderecamento ipv4 e ipv6 concursos ti',
        'metodo do salto subredes mascara 255 255 255 192',
        'o que cada algarismo representa ipv4 octeto ipv6 hexadecimal',
        'regras abreviacao ipv6 rfc 5952 multicast fe80 fgv cebraspe',
      ],
    },
  },
  {
    slug: 'typescript-vs-javascript-tratamento-service-sanitizacao-lazy-load',
    category: 'code',
    readingTime: '14 min de leitura',
    level: 'Intermediário',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-11',
    title: 'TypeScript vs JavaScript: Retorno de Services, Sanitização, Lazy Load e UX Amigável',
    cardMacete: 'TS = Superset estático com Type Erasure; Service = DTO + Type Guard + Mapper; Segurança = DOMPurify/DomSanitizer; UX = Lazy Load + Skeleton + AbortController.',
    articleMacete:
      'TypeScript protege no compile-time (os tipos somem no JS gerado — Type Erasure!). Por isso, no retorno do Service valide payloads externos, sanitize HTML/URLs contra XSS e use Lazy Load + Skeleton + Debounce para uma interface rápida e amigável.',
    image: imgTypescriptServiceUx,
    imageAlt:
      'Ilustração editorial sobre TypeScript com camadas de tipagem estática, sanitização de dados de API e carregamento sob demanda (lazy load) para interfaces web amigáveis',
    introHeading: 'Por que TypeScript domina o front-end corporativo e os editais modernos de TI?',
    introParagraphs: [
      'Quem desenvolve aplicações web modernas (Angular, React, Next.js, Vue ou Node.js) ou estuda para concursos públicos de TI (FGV, Cebraspe, Cesgranrio e FCC) percebe rapidamente que JavaScript puro deixou de ser suficiente em projetos de médio e grande porte. À medida que a aplicação cresce, erros silenciosos de tipo — como acessar propriedades de undefined no retorno de uma API — transformam pequenas alterações em bugs críticos em produção.',
      'Neste guia completo, você vai entender as diferenças arquiteturais reais entre TypeScript e JavaScript, dominar os principais tratamentos de dados no retorno da camada de Service (DTOs, Mappers, Type Guards, tratamento de erros HTTP e cancelamento de requisições), aprender como aplicar sanitização contra ataques XSS e implementar Lazy Load e recursos essenciais de UX amigável.',
    ],
    explanationParagraphs: [
      'O segredo que separa quem só escreve anotações de tipo de quem projeta front-end robusto é compreender o limite entre tempo de compilação e tempo de execução: o compilador TypeScript (tsc) elimina bugs internos antes do deploy, mas dados vindos de APIs e formulários chegam em runtime — exigindo validação, normalização, sanitização e estados de interface bem pensados.',
    ],
    sections: [
      {
        heading: '1. TypeScript vs JavaScript: o que realmente muda na arquitetura e na prova',
        paragraphs: [
          'TypeScript é um superset (superconjunto) sintático e tipado estaticamente do JavaScript desenvolvido pela Microsoft. Isso significa que todo código JavaScript válido também é TypeScript válido, mas o TypeScript adiciona um sistema avançado de tipos verificado em tempo de compilação antes de ser transpilado para JavaScript padrão executável por navegadores e Node.js.',
          'Diferente de Java ou C#, onde os tipos existem em tempo de execução (reflexão/JVM), o TypeScript aplica Type Erasure (apagamento de tipos): todas as interfaces, types, generics e modificadores de acesso (private, readonly) são removidos na transpilação e não geram sobrecarga no bundle final. Além disso, sua tipagem é estrutural (duck typing): dois objetos com a mesma estrutura de propriedades são compatíveis mesmo sem herança explícita.',
        ],
        codeBlock: {
          title: 'Diferenças Práticas: Tipagem Estática, unknown vs any e Null Safety',
          content: `// 1) JavaScript permite coerção silenciosa e erros só em runtime:
// function calcularTotal(preco, qtd) { return preco * qtd; }
// calcularTotal("100 reais", 2) -> NaN (quebra a tela sem aviso!)

// 2) TypeScript: contratos claros, Generics e Utility Types
export interface ProdutoDTO {
  readonly id: string;
  nome: string;
  precoCentavos: number | null;
  categoria?: 'curso' | 'livro' | 'assinatura';
}

// Utility Types muito cobrados: Partial, Pick, Omit, Readonly, Record
export type AtualizarProdutoPayload = Partial<Omit<ProdutoDTO, 'id'>>;

// 3) unknown (SEGURO) vs any (DESLIGA A CHECAGEM!)
function lerMensagem(payload: unknown): string {
  // payload.toUpperCase(); -> ERRO de compilação! Exige narrowing:
  if (typeof payload === 'string') {
    return payload.trim().toUpperCase();
  }
  return 'Sem mensagem';
}

// 4) Optional Chaining (?.) + Nullish Coalescing (?? vs ||)
const desconto = 0;
const comOuLogico = desconto || 10;  // 10 (BUG! 0 é falsy em JS)
const comNullish  = desconto ?? 10;  // 0  (CORRETO! só troca null/undefined)`,
        },
        bullets: [
          {
            label: 'Superset com Type Erasure (pegadinha clássica)',
            text: 'Bancas adoram afirmar que "o navegador executa TypeScript nativamente" ou que "interfaces TypeScript validam automaticamente o JSON vindo do backend em runtime". Ambos são FALSOS: o código é transpilado para JS e as interfaces deixam de existir na execução.',
          },
          {
            label: 'Tipagem Estrutural vs Nominal',
            text: 'No TypeScript, compatibilidade depende da forma (estrutura) do objeto, não do nome da classe/interface. Se um objeto possui todos os campos exigidos por interface Usuario, ele é aceito automaticamente.',
          },
          {
            label: 'any vs unknown vs never',
            text: 'any desativa o verificador de tipos (perigoso). unknown aceita qualquer valor, mas proíbe operações até você validar o tipo (type narrowing). never representa valores impossíveis (ex.: função que sempre lança exceção ou checagem exaustiva de switch).',
          },
          {
            label: 'strictNullChecks e operadores ?. / ??',
            text: 'Com strict: true no tsconfig.json, null e undefined não são atribuíveis a outros tipos por padrão. Combine optional chaining (?.) para navegar propriedades aninhadas sem lançar TypeError e nullish coalescing (??) para fallbacks que preservam 0, false e "".',
          },
        ],
      },
      {
        heading: '2. Principais tratamentos de dados no retorno do Service (API → UI)',
        paragraphs: [
          'A camada de Service é a fronteira entre o backend (API REST/GraphQL) e os componentes visuais. Um erro comum em aplicações iniciantes é passar o JSON bruto da resposta diretamente para a tela. Quando o backend muda um nome de campo, envia null em vez de lista vazia ou retorna um erro HTTP 422/500, a interface inteira quebra ou exibe mensagens técnicas como "TypeError: Cannot read properties of null".',
          'Em TypeScript profissional, o retorno do Service passa por um pipeline previsível de 4 etapas: (1) validação em runtime com Type Guard ou biblioteca de schema (como Zod); (2) normalização e mapeamento DTO → ViewModel (Adapter); (3) formatação localizada (datas e moedas com Intl); e (4) encapsulamento em Discriminated Unions (loading | success | error) com tratamento amigável de erros HTTP e suporte a cancelamento via AbortController (fetch) ou RxJS (Angular).',
        ],
        codeBlock: {
          title: 'Service Tipado: Type Guard, Adapter (DTO -> ViewModel), Intl e AbortController',
          content: `// Contrato bruto que vem do backend (DTO)
interface PedidoApiDTO {
  id: string;
  valor_centavos?: number | null;
  criado_em?: string | null;
  status?: 'PAID' | 'PENDING' | 'CANCELED' | string;
  itens?: Array<{ nome?: string; qtd?: number }> | null;
}

// Modelo limpo pronto para exibição na tela (ViewModel)
export interface PedidoViewModel {
  id: string;
  valorFormatado: string;
  dataFormatada: string;
  statusLabel: string;
  totalItens: number;
}

// 1) Type Guard em runtime (protege contra mudanças inesperadas da API)
function isPedidoApiDTO(raw: unknown): raw is PedidoApiDTO {
  return typeof raw === 'object' && raw !== null && typeof (raw as PedidoApiDTO).id === 'string';
}

// 2) Adapter / Mapper: normaliza nulos, datas ISO e moeda em pt-BR
const brlFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dateFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

const STATUS_LABELS: Record<string, string> = {
  PAID: 'Pagamento aprovado',
  PENDING: 'Aguardando confirmação',
  CANCELED: 'Cancelado',
};

function mapPedidoToViewModel(dto: PedidoApiDTO): PedidoViewModel {
  const valor = (dto.valor_centavos ?? 0) / 100;
  const dataValida = dto.criado_em ? new Date(dto.criado_em) : null;
  const itens = Array.isArray(dto.itens) ? dto.itens : [];

  return {
    id: dto.id,
    valorFormatado: brlFormatter.format(valor),
    dataFormatada:
      dataValida && !Number.isNaN(dataValida.getTime())
        ? dateFormatter.format(dataValida)
        : 'Data indisponível',
    statusLabel: STATUS_LABELS[dto.status ?? ''] ?? 'Em processamento',
    totalItens: itens.reduce((acc, item) => acc + (item.qtd ?? 0), 0),
  };
}

// 3) Discriminated Union para resposta segura do Service
export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; statusCode: number; userMessage: string };

export async function buscarPedido(
  id: string,
  signal?: AbortSignal
): Promise<ServiceResult<PedidoViewModel>> {
  try {
    const res = await fetch(\`/api/pedidos/\${encodeURIComponent(id)}\`, { signal });

    if (!res.ok) {
      const mensagensPorStatus: Record<number, string> = {
        401: 'Sua sessão expirou. Faça login novamente.',
        403: 'Você não tem permissão para consultar este pedido.',
        404: 'Pedido não encontrado.',
      };
      return {
        ok: false,
        statusCode: res.status,
        userMessage: mensagensPorStatus[res.status] ?? 'Serviço temporariamente indisponível.',
      };
    }

    const json: unknown = await res.json();
    if (!isPedidoApiDTO(json)) {
      return { ok: false, statusCode: 502, userMessage: 'Formato de resposta inesperado.' };
    }

    return { ok: true, data: mapPedidoToViewModel(json) };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { ok: false, statusCode: 0, userMessage: 'Requisição cancelada.' };
    }
    return { ok: false, statusCode: 0, userMessage: 'Sem conexão. Verifique sua internet.' };
  }
}`,
        },
        bullets: [
          {
            label: 'Separação DTO vs ViewModel (Mapper / Adapter)',
            text: 'Isola os componentes visuais de nomes em snake_case, campos nulos ou formatos de data ISO do backend. Se a API mudar "valor_centavos" para "amount_cents", você ajusta apenas 1 linha no Mapper, sem quebrar 20 telas.',
          },
          {
            label: 'Operadores RxJS em Services Angular',
            text: 'Em Angular com HttpClient, o mesmo tratamento é feito de forma declarativa no pipe(): map() para transformar DTO em ViewModel, catchError() para traduzir HttpErrorResponse em mensagem amigável, retry() com backoff para falhas transitórias, finalize() para desligar o spinner e switchMap() para cancelar requisições antigas.',
          },
          {
            label: 'Proteção contra Race Conditions',
            text: 'Sem AbortController (ou switchMap), uma busca lenta digitada antes ("java") pode chegar depois de uma busca rápida ("javascript") e sobrescrever a tela com resultados desatualizados.',
          },
          {
            label: 'Mensagens de Erro Humanizadas',
            text: 'Nunca exiba stack traces, SQL errors ou códigos internos crus ao usuário final. Mapeie status HTTP (400, 401, 403, 404, 429, 500) para orientações claras e acionáveis.',
          },
        ],
      },
      {
        heading: '3. Sanitização de dados e defesa contra XSS no Front-end',
        paragraphs: [
          'Um equívoco perigoso é achar que "usar TypeScript impede ataques de injeção". Uma string contendo <img src=x onerror="alert(document.cookie)"> ou uma URL começando com javascript:alert(1) é 100% válida para o tipo string do TypeScript! A proteção contra Cross-Site Scripting (XSS) exige sanitização e escape conscientes antes de renderizar qualquer dado dinâmico.',
          'Frameworks modernos (React, Angular, Vue) fazem escape automático quando você interpola texto comum ({usuario.bio} ou {{ usuario.bio }}), transformando <script> em texto inofensivo (&lt;script&gt;). O risco real surge quando a aplicação precisa renderizar HTML rico (editores WYSIWYG, markdown convertido, e-mails ou previews), montar links dinâmicos (<a href={url}>) ou injetar parâmetros em URLs.',
        ],
        codeBlock: {
          title: 'Sanitização Segura de HTML, URLs e Inputs em TypeScript',
          content: `import DOMPurify from 'dompurify';

// 1) Sanitizar HTML rico antes de renderizar (React: dangerouslySetInnerHTML)
export function sanitizarHtmlSeguro(htmlBruto: string): string {
  return DOMPurify.sanitize(htmlBruto, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br', 'ul', 'ol', 'li', 'a', 'code'],
    ALLOWED_ATTR: ['href', 'title', 'target', 'rel'],
    ALLOW_DATA_ATTR: false,
  });
}

// 2) Validar protocolo de URLs dinâmicas (bloqueia "javascript:" e "data:")
export function sanitizarUrl(urlBruta: string | null | undefined): string {
  if (!urlBruta) return '#';
  try {
    const parsed = new URL(urlBruta.trim(), window.location.origin);
    const protocolosPermitidos = new Set(['https:', 'http:', 'mailto:']);
    return protocolosPermitidos.has(parsed.protocol) ? parsed.href : '#';
  } catch {
    return '#';
  }
}

// 3) Normalização e sanitização de inputs antes de enviar ao Service
export function limparTextoEntrada(valor: string, maxLength = 200): string {
  return valor
    .normalize('NFC')                 // padroniza acentuação Unicode
    .replace(/[\\u0000-\\u001F\\u007F]/g, '') // remove caracteres de controle invisíveis
    .trim()
    .slice(0, maxLength);
}

// Nota Angular: use o DomSanitizer nativo (SecurityContext.HTML).
// Evite bypassSecurityTrustHtml() com dados vindos de usuários ou APIs externas!`,
        },
        bullets: [
          {
            label: 'Escape Automático vs HTML Dinâmico',
            text: 'Sempre prefira renderização de texto puro (textContent / interpolação JSX ou Angular). Só recorra a HTML dinâmico quando estritamente necessário — e sempre passe antes por DOMPurify (allowlist de tags e atributos seguros).',
          },
          {
            label: 'Pegadinha do Angular DomSanitizer',
            text: 'O Angular sanitiza [innerHTML] automaticamente. Chamar bypassSecurityTrustHtml() DESLIGA a proteção e abre brecha direta para XSS caso o conteúdo não tenha sido rigorosamente sanitizado antes.',
          },
          {
            label: 'Segurança em URLs e Parâmetros',
            text: 'Sempre valide protocolos de links vindos do banco (permitindo apenas https:, http: e mailto:) e use encodeURIComponent() ao interpolar parâmetros na query string para evitar quebra de rota ou injeção de parâmetros.',
          },
          {
            label: 'Defesa em Profundidade (CSP + Backend)',
            text: 'Sanitização no front-end melhora a segurança e a UX, mas não substitui validação no backend nem cabeçalhos HTTP como Content-Security-Policy (CSP) e cookies HttpOnly.',
          },
        ],
      },
      {
        heading: '4. Lazy Load (Carregamento Sob Demanda) e Code Splitting',
        paragraphs: [
          'Em aplicações SPA (Single Page Application), empacotar todas as páginas, gráficos pesados, editores e bibliotecas em um único arquivo bundle.js faz o usuário esperar segundos em tela branca antes de interagir. O Lazy Load (carregamento preguiçoso) resolve esse gargalo dividindo o código em blocos menores (Code Splitting) que só são baixados quando o usuário realmente precisa deles.',
          'O TypeScript suporta nativamente dynamic imports (import("./Modulo")) preservando 100% da inferência de tipos. Bundlers modernos como Vite, Webpack e ESBuild detectam automaticamente esses imports dinâmicos e geram chunks separados — reduzindo drasticamente o tempo de carregamento inicial e melhorando métricas de Core Web Vitals como LCP (Largest Contentful Paint) e INP (Interaction to Next Paint).',
        ],
        codeBlock: {
          title: 'Lazy Load em React (lazy + Suspense), Angular (loadComponent) e Mídia',
          content: `// A) React + TypeScript: Code Splitting por rota ou painel pesado
import React, { Suspense, lazy } from 'react';

const RelatorioFinanceiroPage = lazy(() => import('./pages/RelatorioFinanceiroPage'));

export function AreaRelatorios() {
  return (
    <Suspense fallback={<div role="status" aria-busy="true">Carregando relatório...</div>}>
      <RelatorioFinanceiroPage />
    </Suspense>
  );
}

// B) Angular + TypeScript: Lazy Load de rotas standalone ou módulos
// export const routes: Routes = [
//   {
//     path: 'relatorios',
//     loadComponent: () =>
//       import('./relatorios/relatorios.component').then((m) => m.RelatoriosComponent),
//   },
// ];

// C) Lazy Load de biblioteca pesada só no clique do usuário (ex.: exportar PDF)
async function exportarRelatorioPdf(dados: PedidoViewModel[]) {
  const { gerarPdf } = await import('./utils/pdfGenerator'); // chunk baixado sob demanda
  gerarPdf(dados);
}

// D) Lazy Load nativo de imagens e listas (IntersectionObserver)
// <img src={capa} alt="Capa do curso" loading="lazy" decoding="async" width={640} height={360} />`,
        },
        bullets: [
          {
            label: 'Lazy Load de Rotas e Componentes Pesados',
            text: 'Páginas administrativas, modais complexos, gráficos e exportadores de PDF/Excel são candidatos ideais para import() dinâmico, mantendo o bundle inicial enxuto.',
          },
          {
            label: 'Preload / Prefetch Inteligente',
            text: 'Você pode combinar Lazy Load com pré-carregamento no hover do menu (onMouseEnter={() => import("./Pagina")}), mantendo o início leve e deixando a navegação instantânea.',
          },
          {
            label: 'Lazy Load de Imagens e Virtualização',
            text: 'Use loading="lazy" e width/height fixos em imagens abaixo da dobra (evita Cumulative Layout Shift — CLS). Em tabelas com milhares de registros, combine paginação no backend ou virtualização de lista (renderizando apenas os itens visíveis na viewport).',
          },
        ],
      },
      {
        heading: '5. Outras features essenciais para uma exibição amigável e resiliente (UX)',
        paragraphs: [
          'Uma aplicação tecnicamente correta ainda parece "quebrada" aos olhos do usuário se piscar, travar enquanto digita ou sumir com a tela inteira diante de um erro pontual. A combinação de TypeScript estrito com padrões modernos de interface transforma chamadas assíncronas em experiências fluidas e previsíveis:',
        ],
        codeBlock: {
          title: 'Padrões de UX Amigável: Debounce + Estados Explícitos (Skeleton, Empty, Error)',
          content: `// Hook genérico tipado de Debounce para campos de busca
import { useEffect, useState } from 'react';

export function useDebounce<T>(valor: T, atrasoMs = 300): T {
  const [debounced, setDebounced] = useState<T>(valor);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(valor), atrasoMs);
    return () => window.clearTimeout(timer);
  }, [valor, atrasoMs]);

  return debounced;
}

// Máquina de estados tipada para evitar combinações impossíveis (ex.: loading=true E error!=null)
export type ViewState<T> =
  | { status: 'loading' }
  | { status: 'empty'; message: string }
  | { status: 'error'; message: string; canRetry: boolean }
  | { status: 'ready'; items: T[] };

// Renderização exaustiva com verificação do compilador TypeScript:
// - 'loading' -> Skeleton Screen (mantém a geometria dos cards sem Layout Shift)
// - 'empty'   -> Empty State orientando o próximo passo ("Nenhum item encontrado")
// - 'error'   -> Alerta claro com botão "Tentar novamente"
// - 'ready'   -> Lista formatada com paginação e feedback acessível (aria-live="polite")`,
        },
        bullets: [
          {
            label: 'Skeleton Screens em vez de tela branca',
            text: 'Esqueletos com dimensões equivalentes ao conteúdo final reduzem a percepção de espera e eliminam saltos visuais (CLS) quando o Service responde.',
          },
          {
            label: 'Debounce e Throttle em eventos frequentes',
            text: 'Debounce aguarda o usuário pausar a digitação (ex.: 300 ms) antes de chamar o Service de busca; Throttle limita a frequência máxima de execução em eventos contínuos como scroll e resize.',
          },
          {
            label: 'Error Boundaries e Retry Amigável',
            text: 'Isolam falhas inesperadas de renderização em um componente sem derrubar a aplicação inteira, exibindo um fallback educado com ação de recarregar.',
          },
          {
            label: 'Optimistic UI e Cache Inteligente (SWR / React Query)',
            text: 'Atualiza a tela imediatamente em ações comuns (como favoritar ou concluir uma tarefa) revertendo automaticamente em caso de erro no servidor, além de reaproveitar cache e revalidar dados em segundo plano.',
          },
          {
            label: 'Acessibilidade (A11y) e Feedback Semântico',
            text: 'Use regiões aria-live="polite" para anunciar resultados de busca e alertas, aria-busy="true" durante carregamentos, foco gerenciado em modais e contraste adequado para leitura confortável.',
          },
        ],
      },
    ],
    animatedGif: {
      src: '/assets/gifs/typescript-service-sanitizacao-lazy-load.gif',
      alt: 'Animação didática comparando TypeScript e JavaScript, o fluxo de tratamento de retorno de Service (DTO para ViewModel), sanitização contra XSS e técnicas de Lazy Load e UX amigável',
      title: 'Diagrama Animado: TypeScript vs JS, Fluxo do Service, Sanitização XSS e Lazy Load',
      caption:
        'Acompanhe nos 4 quadros a diferença de checagem estática e Type Erasure do TypeScript, o pipeline de validação e mapeamento do Service, as defesas contra XSS e os recursos de Lazy Load e UX resiliente.',
      width: 840,
      height: 460,
    },
    tableTitle: 'Resumo Comparativo: JavaScript vs TypeScript e Pilares de Tratamento no Front-end',
    tableHeaders: ['Dimensão / Recurso', 'JavaScript Puro', 'TypeScript + Boas Práticas de UI', 'Impacto Prático / Prova'],
    tableRows: [
      [
        'Verificação de Tipos',
        'Dinâmica (erros surgem apenas em runtime)',
        'Estática estrutural no build (tsc) com Type Erasure',
        'Captura bugs antes do deploy sem pesar no bundle final',
      ],
      [
        'Valores Nulos / Indefinidos',
        'Risco frequente de TypeError em cadeia',
        'strictNullChecks + ?. (optional chaining) + ?? (nullish)',
        'Preserva 0 e false e evita quebras por campo ausente',
      ],
      [
        'Retorno do Service (API)',
        'JSON consumido direto na tela',
        'Type Guard/Zod + Mapper (DTO → ViewModel) + AbortController',
        'Protege contra mudanças da API, nulos e race conditions',
      ],
      [
        'Segurança & Sanitização',
        'Vulnerável a XSS em innerHTML e links dinâmicos',
        'Escape padrão + DOMPurify / DomSanitizer + validação de URL',
        'Tipar como string NÃO evita XSS; sanitizar é obrigatório',
      ],
      [
        'Carregamento (Lazy Load)',
        'Bundle monolítico lento se não dividido',
        'import() dinâmico, React.lazy/Suspense, Angular loadComponent',
        'Reduz bundle inicial e acelera LCP / tempo de interação',
      ],
      [
        'Exibição Amigável (UX)',
        'Telas brancas ou erros técnicos crus',
        'Skeleton, Empty State, Debounce, Error Boundary, Intl e A11y',
        'Interface previsível, acessível e tolerante a falhas',
      ],
    ],
    questionBancaStyle: 'Questão Autoral no Estilo FGV / Cebraspe · TypeScript, Services, Sanitização e Lazy Load',
    questionStatement:
      'Uma equipe de desenvolvimento front-end migrou um portal web corporativo de JavaScript para TypeScript visando maior confiabilidade no consumo de APIs REST, segurança contra ataques XSS e melhor desempenho de carregamento inicial. Considerando o funcionamento oficial do TypeScript e as boas práticas modernas de engenharia front-end, assinale a alternativa correta:',
    questionOptions: [
      {
        letra: 'A',
        texto:
          'Por aplicar Type Erasure na transpilação para JavaScript, as interfaces TypeScript não validam automaticamente payloads externos em tempo de execução; portanto, o retorno do Service deve combinar validação em runtime (como Type Guards ou schemas), mapeamento de DTO para ViewModel e sanitização de HTML/URLs dinâmicos contra XSS, enquanto o Lazy Load via import() dinâmico reduz o bundle inicial.',
        correta: true,
        explicacao:
          'Correta! Os tipos TypeScript são apagados na compilação (Type Erasure), não protegendo contra payloads corrompidos da API nem contra strings maliciosas (XSS). Validar/mapear o retorno do Service, sanitizar HTML/URLs e dividir o bundle com import() dinâmico (Lazy Load) formam a arquitetura correta.',
      },
      {
        letra: 'B',
        texto:
          'Ao declarar uma interface TypeScript com campos do tipo string no retorno de uma função assíncrona, o navegador verifica automaticamente em tempo de execução cada campo do JSON recebido e bloqueia scripts maliciosos de XSS sem necessidade de sanitização adicional.',
        correta: false,
        explicacao:
          'Incorreta por dois erros clássicos de prova: (1) navegadores executam o JavaScript transpilado após Type Erasure (não verificam interfaces TS em runtime); e (2) uma tag <script> ou URL javascript: continua sendo uma string válida, exigindo sanitização explícita.',
      },
      {
        letra: 'C',
        texto:
          'O operador de coalescência nula (??) em TypeScript comporta-se de maneira idêntica ao operador lógico OU (||), substituindo tanto null e undefined quanto 0, false e string vazia pelo valor padrão informado à direita.',
        correta: false,
        explicacao:
          'Incorreta! Essa é a principal diferença entre ?? e ||: o operador ?? (Nullish Coalescing) aplica o fallback APENAS para null e undefined, preservando valores legítimos como 0, false e "".',
      },
      {
        letra: 'D',
        texto:
          'No TypeScript, o tipo any oferece maior segurança de tipos que o tipo unknown, pois exige obrigatoriamente narrowing (estreitamento de tipo) antes de acessar métodos ou propriedades retornados por um Service.',
        correta: false,
        explicacao:
          'Incorreta — os conceitos foram invertidos! O tipo any desativa a checagem de tipos; quem exige obrigatoriamente narrowing (typeof, instanceof ou Type Guard) antes de operar sobre o dado é o tipo unknown.',
      },
    ],
    conclusionText:
      'Dominou as diferenças entre TypeScript e JavaScript, o tratamento seguro de retornos de Service, sanitização contra XSS e Lazy Load? Consolide esses conceitos agora nos Flashcards e na Digitação de Código!',
    relatedSlugs: [
      'javascript-dinamizacao-sites-concursos-ti',
      'html5-css3-bootstrap-estilizacao-concursos',
      'java-annotations-crud-jpa-spring-concursos',
    ],
    seo: {
      title: 'TypeScript vs JavaScript: Service, XSS e Lazy Load',
      description:
        'Compare TypeScript e JavaScript em concursos de TI: retorno de Service, Type Guards, sanitização XSS e Lazy Load e estude com flashcards SRS.',
      keywords: [
        'typescript vs javascript diferencas type erasure',
        'tratamento de dados retorno service typescript dto mapper',
        'sanitizacao xss typescript dompurify domsanitizer',
        'lazy load code splitting react suspense angular loadcomponent',
        'debounce skeleton screen ux amigavel typescript concursos ti',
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

export interface BlogContinueStudyingItem {
  label: string;
  description: string;
  href: string;
  slug?: string;
}

export interface BlogCtaLabels {
  mobileHeadline: string;
  mobileCta: string;
  bottomPrimaryCta: string;
  bottomSecondaryCta: string;
}

const CATEGORY_CTA_VARIANTS: Record<BlogCategoryId, [BlogCtaLabels, BlogCtaLabels]> = {
  estrategia: [
    {
      mobileHeadline: 'Transforme o plano de estudos em prática ativa sem autocomplete',
      mobileCta: 'Praticar comandos na Digitação de TI',
      bottomPrimaryCta: 'Praticar termos e comandos na Digitação →',
      bottomSecondaryCta: 'Revisar plano e núcleo duro nos Flashcards SRS →',
    },
    {
      mobileHeadline: 'Consolide o núcleo duro da TI com escrita ativa no teclado',
      mobileCta: 'Treinar escrita técnica sem autocomplete',
      bottomPrimaryCta: 'Treinar conceitos-chave na Digitação →',
      bottomSecondaryCta: 'Agendar revisões nos Flashcards de TI →',
    },
  ],
  lgpd: [
    {
      mobileHeadline: 'Memorize termos de LGPD e Segurança escrevendo na prática',
      mobileCta: 'Praticar termos de Segurança na Digitação',
      bottomPrimaryCta: 'Fixar conceitos de Segurança na Digitação →',
      bottomSecondaryCta: 'Revisar LGPD e ISO 27002 nos Flashcards →',
    },
    {
      mobileHeadline: 'Fixe princípios, controles e criptografia com treino ativo',
      mobileCta: 'Treinar vocabulário técnico de Segurança',
      bottomPrimaryCta: 'Praticar segurança e privacidade na Digitação →',
      bottomSecondaryCta: 'Testar memória de Segurança nos Flashcards →',
    },
  ],
  bd: [
    {
      mobileHeadline: 'Pratique SQL, Redes e infraestrutura sem depender de autocomplete',
      mobileCta: 'Praticar comandos SQL e Redes na Digitação',
      bottomPrimaryCta: 'Treinar comandos de Banco e Redes na Digitação →',
      bottomSecondaryCta: 'Revisar Banco de Dados e Redes nos Flashcards →',
    },
    {
      mobileHeadline: 'Fixe sintaxe de consultas, protocolos e YAML digitando',
      mobileCta: 'Treinar sintaxe técnica na Digitação',
      bottomPrimaryCta: 'Escrever comandos e conceitos na Digitação →',
      bottomSecondaryCta: 'Consolidar infraestrutura nos Flashcards SRS →',
    },
  ],
  code: [
    {
      mobileHeadline: 'Escreva sintaxe de código na prática sem depender de IDE',
      mobileCta: 'Praticar código na Digitação sem autocomplete',
      bottomPrimaryCta: 'Treinar sintaxe de código na Digitação →',
      bottomSecondaryCta: 'Revisar programação e padrões nos Flashcards →',
    },
    {
      mobileHeadline: 'Fixe estruturas, bibliotecas e padrões digitando código real',
      mobileCta: 'Treinar programação no modo Digitação',
      bottomPrimaryCta: 'Praticar desenvolvimento na Digitação →',
      bottomSecondaryCta: 'Memorizar conceitos de código nos Flashcards →',
    },
  ],
  itil: [
    {
      mobileHeadline: 'Fixe termos de ITIL 4, COBIT 2019 e Cloud na prática',
      mobileCta: 'Praticar termos de Governança na Digitação',
      bottomPrimaryCta: 'Treinar siglas de Gestão e Cloud na Digitação →',
      bottomSecondaryCta: 'Revisar Governança de TI nos Flashcards SRS →',
    },
    {
      mobileHeadline: 'Consolide domínios de gestão e nuvem com prática ativa',
      mobileCta: 'Treinar conceitos de Gestão na Digitação',
      bottomPrimaryCta: 'Fixar frameworks de TI na Digitação →',
      bottomSecondaryCta: 'Praticar ITIL e COBIT nos Flashcards →',
    },
  ],
};

export function getCategoryCtaLabels(category: BlogCategoryId, slug: string): BlogCtaLabels {
  const variants = CATEGORY_CTA_VARIANTS[category] || CATEGORY_CTA_VARIANTS.code;
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash + slug.charCodeAt(i)) % 2;
  }
  return variants[hash] || variants[0];
}

const CURRENT_YEAR = new Date().getFullYear();

const CURATED_CONTINUE_STUDYING: Record<string, BlogContinueStudyingItem[]> = {
  'por-onde-comecar-concursos-ti': [
    {
      label: `Concursos de TI abertos e previstos em ${CURRENT_YEAR}`,
      description: 'Consulte o radar atualizado de editais federais, tribunais, controle e bancos.',
      href: 'https://flashconcursoti.com.br/concursos-abertos/',
    },
    {
      label: 'Guia da carreira de TI no setor público',
      description: 'Compare áreas de atuação, rotina dos órgãos e trilhas iniciais de estudo.',
      href: 'https://flashconcursoti.com.br/guia-carreira-ti/',
    },
    {
      label: 'Análise de provas FGV e Cebraspe em TI',
      description: 'Entenda o perfil de cobrança das principais bancas antes de fechar seu ciclo.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados comentados para concursos de TI',
      description: 'Valide seu nível inicial com baterias de questões por disciplina.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
  ],
  'nucleo-duro-ti-disciplinas-maior-peso': [
    {
      label: 'Guia de revisão para Auditor de TI do TCU',
      description: 'Veja como governança, dados e segurança compõem o núcleo cobrado no controle externo.',
      href: 'https://flashconcursoti.com.br/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/',
    },
    {
      label: 'Guia de estudo para Técnico de TIC do MPU',
      description: 'Confira a trilha de revisão para redes, banco de dados, segurança e desenvolvimento.',
      href: 'https://flashconcursoti.com.br/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/',
    },
    {
      label: 'Radar de editais de TI abertos e previstos',
      description: 'Acompanhe os concursos monitorados que compartilham o núcleo duro de TI.',
      href: 'https://flashconcursoti.com.br/concursos-abertos/',
    },
    {
      label: 'Cadernos teóricos de Segurança, LGPD e Governança',
      description: 'Aprofunde a teoria das disciplinas com maior incidência nos editais recentes.',
      href: 'https://flashconcursoti.com.br/guias/',
    },
  ],
  'revisao-caderno-de-erros-reta-final': [
    {
      label: 'Simulados de TI para treino de reta final',
      description: 'Aplique o caderno de erros em questões cronometradas no padrão FGV e Cebraspe.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Análise de provas FGV e Cebraspe',
      description: 'Mapeie pegadinhas recorrentes e direcione as últimas semanas de revisão.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: `Editais de TI abertos e previstos em ${CURRENT_YEAR}`,
      description: 'Veja quais concursos estão em andamento para alinhar sua revisão final.',
      href: 'https://flashconcursoti.com.br/concursos-abertos/',
    },
  ],
  '7-principios-da-lgpd': [
    {
      label: 'Caderno Teórico completo de LGPD (Lei 13.709/2018)',
      description: 'Estude bases legais, direitos do titular, agentes de tratamento e sanções da ANPD.',
      href: 'https://flashconcursoti.com.br/guias/lgpd-concursos/',
    },
    {
      label: 'Guia de revisão para Técnico de TIC do MPU',
      description: 'Proteção de dados e segurança da informação aparecem com peso nos editais de TIC.',
      href: 'https://flashconcursoti.com.br/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/',
    },
    {
      label: 'Caderno ISO/IEC 27002:2022',
      description: 'Conecte os princípios da LGPD aos controles organizacionais e tecnológicos de segurança.',
      href: 'https://flashconcursoti.com.br/guias/iso-27002-2022/',
    },
  ],
  'iso-27002-2022-4-temas-93-controles': [
    {
      label: 'Caderno Teórico ISO/IEC 27002:2022',
      description: 'Revise os 4 temas, os 93 controles atualizados e os atributos cobrados em prova.',
      href: 'https://flashconcursoti.com.br/guias/iso-27002-2022/',
    },
    {
      label: 'Guia de estudo TCU TI (Segurança e Governança)',
      description: 'Normas da família ISO 27000 têm alta incidência em provas de auditoria de TI.',
      href: 'https://flashconcursoti.com.br/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/',
    },
    {
      label: 'Caderno de LGPD para concursos de TI',
      description: 'Integre os controles da ISO 27002 às obrigações da Lei Geral de Proteção de Dados.',
      href: 'https://flashconcursoti.com.br/guias/lgpd-concursos/',
    },
  ],
  'criptografia-simetrica-assimetrica-assinatura-digital': [
    {
      label: 'Guia de TI para Agente da Polícia Federal',
      description: 'Criptografia, redes e segurança da informação compõem a base do bloco de Informática.',
      href: 'https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/',
    },
    {
      label: 'Caderno ISO/IEC 27002:2022 — Controles de Segurança',
      description: 'Revise gestão de chaves, integridade e controles tecnológicos cobrados nas bancas.',
      href: 'https://flashconcursoti.com.br/guias/iso-27002-2022/',
    },
    {
      label: 'Análise de provas em Segurança da Informação',
      description: 'Veja como Cebraspe e FGV diferenciam confidencialidade, autenticidade e não repúdio.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
  ],
  'blockchain-concursos-ti-conceitos-aplicacoes': [
    {
      label: 'Caderno ISO/IEC 27002:2022',
      description: 'Aprofunde integridade, criptografia e controles de segurança em sistemas distribuídos.',
      href: 'https://flashconcursoti.com.br/guias/iso-27002-2022/',
    },
    {
      label: 'Análise de provas FGV e Cebraspe',
      description: 'Confira o padrão de cobrança de temas emergentes em Segurança e Arquitetura.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados temáticos de TI',
      description: 'Consolide hash criptográfico, consenso e registros imutáveis em questões comentadas.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
  ],
  'itil4-cadeia-de-valor': [
    {
      label: 'Caderno Teórico de ITIL 4 e COBIT 2019',
      description: 'Revise SVS, 4 dimensões, práticas de gerenciamento e os domínios de governança.',
      href: 'https://flashconcursoti.com.br/guias/itil4-cobit2019/',
    },
    {
      label: 'Guia de revisão para Auditor de TI do TCU',
      description: 'Gestão de serviços e governança de TI são pilares em concursos da área de controle.',
      href: 'https://flashconcursoti.com.br/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/',
    },
    {
      label: 'Guia de estudo TJ-PE Técnico de TI',
      description: 'Veja como gestão de serviços, incidentes e suporte aparecem nos editais de tribunais.',
      href: 'https://flashconcursoti.com.br/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/',
    },
  ],
  'cobit-2019-governanca-vs-gestao-edm': [
    {
      label: 'Caderno Teórico ITIL 4 e COBIT 2019',
      description: 'Compare EDM, APO, BAI, DSS e MEA em tabelas resumidas para revisão rápida.',
      href: 'https://flashconcursoti.com.br/guias/itil4-cobit2019/',
    },
    {
      label: 'Revisão de Governança para TCU TI',
      description: 'A separação entre Governança (EDM) e Gestão é cobrança recorrente em controle externo.',
      href: 'https://flashconcursoti.com.br/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/',
    },
    {
      label: `Concursos de TI abertos e previstos em ${CURRENT_YEAR}`,
      description: 'Acompanhe editais de tribunais, ministérios e controle que cobram governança de TI.',
      href: 'https://flashconcursoti.com.br/concursos-abertos/',
    },
  ],
  'hash-vs-arvore-b-mais': [
    {
      label: 'Análise de provas em Banco de Dados',
      description: 'Veja como FGV e Cebraspe cobram índices, SGBDs e otimização de consultas.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados comentados de Banco de Dados e TI',
      description: 'Pratique questões sobre índices, transações e modelagem relacional.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Cadernos Teóricos do Flash Concurso TI',
      description: 'Combine revisão de bancos de dados com segurança, LGPD e governança.',
      href: 'https://flashconcursoti.com.br/guias/',
    },
  ],
  'normalizacao-banco-de-dados-1fn-2fn-3fn': [
    {
      label: 'Guia de TI para Agente da Polícia Federal',
      description: 'Modelagem relacional, normalização e SQL estão entre os temas centrais do edital.',
      href: 'https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/',
    },
    {
      label: 'Análise de provas FGV e Cebraspe em Banco de Dados',
      description: 'Revise pegadinhas frequentes entre dependência parcial (2FN) e transitiva (3FN).',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de Banco de Dados e SQL',
      description: 'Resolva baterias comentadas de modelagem relacional e integridade.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
  ],
  'propriedades-acid-niveis-isolamento-sql': [
    {
      label: 'Guia de estudo MPU Técnico de TIC',
      description: 'Transações SQL, propriedades ACID e concorrência aparecem com frequência em provas de TIC.',
      href: 'https://flashconcursoti.com.br/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/',
    },
    {
      label: 'Simulados comentados de Banco de Dados',
      description: 'Pratique dirty read, non-repeatable read, phantom read e níveis de isolamento.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Análise de provas FGV e Cebraspe',
      description: 'Entenda como as bancas constroem cenários práticos de transações concorrentes.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
  ],
  'modelo-osi-vs-tcp-ip-portas-protocolos': [
    {
      label: 'Guia de revisão TJ-PE Técnico de TI',
      description: 'Redes de computadores, camadas TCP/IP e protocolos são base nos editais de tribunais.',
      href: 'https://flashconcursoti.com.br/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/',
    },
    {
      label: 'Guia de Informática e TI para Polícia Federal',
      description: 'Revise redes, portas lógicas e segurança cobrados na prova de Agente.',
      href: 'https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/',
    },
    {
      label: 'Simulados de Redes e Protocolos',
      description: 'Valide a memorização das camadas OSI e portas TCP/UDP em questões de prova.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
  ],
  'ipv4-ipv6-calculo-mascara-subredes-concursos': [
    {
      label: 'Guia de estudo para Técnico de TIC do MPU',
      description: 'Endereçamento IPv4/IPv6 e sub-redes fazem parte do bloco de infraestrutura cobrado.',
      href: 'https://flashconcursoti.com.br/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/',
    },
    {
      label: 'Revisão de Redes para o TJ-PE TI',
      description: 'Consolide CIDR, máscaras e endereçamento para cargos técnicos em tribunais.',
      href: 'https://flashconcursoti.com.br/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/',
    },
    {
      label: 'Análise de provas em Redes de Computadores',
      description: 'Confira o nível de cálculo CIDR exigido por FGV e Cebraspe.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
  ],
  'kubernetes-k8s-arquitetura-configuracao-funcionamento': [
    {
      label: `Concursos de TI ${CURRENT_YEAR} com cobrança de DevOps e Cloud`,
      description: 'Acompanhe editais abertos e previstos que exigem contêineres e orquestração.',
      href: 'https://flashconcursoti.com.br/concursos-abertos/',
    },
    {
      label: 'Análise de provas em Arquitetura e Cloud',
      description: 'Veja como Control Plane, Pods, Deployments e Services aparecem nas questões.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de TI com questões comentadas',
      description: 'Teste seus conhecimentos de infraestrutura moderna e nuvem.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
  ],
  'python-list-dict-try-except': [
    {
      label: 'Guia de TI para Agente da Polícia Federal',
      description: 'Python e estruturas de dados ganharam destaque nas provas recentes da PF.',
      href: 'https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/',
    },
    {
      label: 'Análise de provas de Programação em TI',
      description: 'Veja como Cebraspe e FGV cobram leitura de código, coleções e exceções.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de Lógica e Programação',
      description: 'Pratique questões comentadas de algoritmos e estruturas de dados.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
  ],
  'mensageria-tipos-de-exchange-filas': [
    {
      label: `Editais de TI ${CURRENT_YEAR} para Desenvolvimento e Arquitetura`,
      description: 'Confira oportunidades monitoradas que cobram microsserviços e integração assíncrona.',
      href: 'https://flashconcursoti.com.br/concursos-abertos/',
    },
    {
      label: 'Análise de provas FGV e Cebraspe',
      description: 'Entenda como filas, exchanges AMQP e eventos são cobrados em arquitetura.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de Engenharia de Software e Arquitetura',
      description: 'Revise integração entre serviços com questões objetivas comentadas.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
  ],
  'list-vs-set-vs-map-java': [
    {
      label: 'Análise de provas em Desenvolvimento Java',
      description: 'Veja como as bancas exploram coleções, complexidade e contratos de igualdade.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados comentados de Programação e TI',
      description: 'Teste sua leitura de código Java em baterias por disciplina.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Guia da carreira de TI no setor público',
      description: 'Entenda quais cargos públicos cobram desenvolvimento backend com Java.',
      href: 'https://flashconcursoti.com.br/guia-carreira-ti/',
    },
  ],
  'html5-css3-bootstrap-estilizacao-concursos': [
    {
      label: 'Análise de provas de Desenvolvimento Web',
      description: 'Confira o estilo de questões sobre semântica HTML5, CSS e responsividade.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de TI com questões comentadas',
      description: 'Pratique questões de desenvolvimento web, acessibilidade e frontend.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Cadernos Teóricos do Flash Concurso TI',
      description: 'Equilibre o estudo de frontend com Segurança, LGPD e Governança de TI.',
      href: 'https://flashconcursoti.com.br/guias/',
    },
  ],
  'javascript-dinamizacao-sites-concursos-ti': [
    {
      label: 'Análise de provas em Programação Web',
      description: 'Entenda como event loop, Promises, async/await e DOM aparecem nas bancas.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de Desenvolvimento e Lógica',
      description: 'Resolva questões comentadas para fixar assincronismo e manipulação do DOM.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Caderno ISO/IEC 27002:2022',
      description: 'Conecte desenvolvimento web seguro a controles contra vulnerabilidades.',
      href: 'https://flashconcursoti.com.br/guias/iso-27002-2022/',
    },
  ],
  'java-annotations-crud-jpa-spring-concursos': [
    {
      label: 'Análise de provas em Engenharia de Software e Java',
      description: 'Veja como frameworks modernos, JPA e transações são cobrados em provas de TI.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de Desenvolvimento Backend e Banco',
      description: 'Pratique questões conectando ORM, SQL e arquitetura em camadas.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Guia da carreira de TI no setor público',
      description: 'Explore órgãos que utilizam Java e Spring em seus sistemas corporativos.',
      href: 'https://flashconcursoti.com.br/guia-carreira-ti/',
    },
  ],
  'python-django-framework-arquitetura-tipos-de-projetos': [
    {
      label: 'Análise de provas em Desenvolvimento Python',
      description: 'Confira a cobrança de arquitetura MTV, ORM e segurança web em questões de TI.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados comentados de Programação',
      description: 'Valide sua compreensão sobre Python, frameworks web e APIs REST.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Caderno de LGPD para sistemas web',
      description: 'Relacione modelagem de dados em aplicações web aos requisitos de privacidade.',
      href: 'https://flashconcursoti.com.br/guias/lgpd-concursos/',
    },
  ],
  'typescript-vs-javascript-tratamento-service-sanitizacao-lazy-load': [
    {
      label: 'Análise de provas em Desenvolvimento Frontend e Segurança',
      description: 'Revise cobrança de tipagem estática, prevenção a XSS e performance em aplicações web.',
      href: 'https://flashconcursoti.com.br/analise-provas/',
    },
    {
      label: 'Simulados de Engenharia de Software e Web',
      description: 'Pratique questões objetivas sobre arquitetura frontend e segurança de aplicações.',
      href: 'https://flashconcursoti.com.br/simulados/',
    },
    {
      label: 'Caderno ISO/IEC 27002:2022',
      description: 'Aprofunde controles de codificação segura e validação de entrada em sistemas.',
      href: 'https://flashconcursoti.com.br/guias/iso-27002-2022/',
    },
  ],
};

export function getEffectiveContinueStudying(article: BlogArticle): BlogContinueStudyingItem[] {
  if (article.continueStudying && article.continueStudying.length > 0) {
    return article.continueStudying;
  }
  return CURATED_CONTINUE_STUDYING[article.slug] || [];
}

