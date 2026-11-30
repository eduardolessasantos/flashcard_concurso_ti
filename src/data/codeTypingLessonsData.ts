import { LicaoCodigoDigitacao } from '../types';

export const CODE_TYPING_LESSONS: LicaoCodigoDigitacao[] = [
  {
    id: 'python-concursos-essencial',
    titulo: 'Python: List Comprehension, Slicing e Dicionários',
    linguagem: 'Python',
    banca: 'Cebraspe',
    dificuldade: 'iniciante',
    tempoEstimadoMin: 5,
    descricao:
      'Complete trechos clássicos de Python cobrados em provas de Analista e Auditor de TI: compreensão de listas, fatiamento reverso e acesso seguro a dicionários.',
    desafios: [
      {
        id: 'py-1',
        titulo: 'List Comprehension com Filtro de Pares',
        objetivo:
          'Complete a compreensão de lista para gerar o quadrado apenas dos números pares da lista original.',
        linhasAntes: [
          'numeros = [1, 2, 3, 4, 5, 6]',
        ],
        prefixoLacuna: 'quadrados_pares = [',
        lacunaResposta: 'n ** 2 for n in numeros if n % 2 == 0',
        respostasAceitas: [
          'n**2 for n in numeros if n % 2 == 0',
          'n * n for n in numeros if n % 2 == 0',
          'n ** 2 for n in numeros if n%2 == 0',
          'n ** 2 for n in numeros if n%2==0',
        ],
        sufixoLacuna: ']',
        linhasDepois: [
          'print(quadrados_pares)',
        ],
        saidaEsperada: '[4, 16, 36]',
        dicaSintaxe:
          'Use a estrutura: expressao for variavel in iteravel if condicao (ex.: n ** 2 e resto da divisão por 2 igual a 0).',
        explicacaoProfessor:
          'Em Python, a list comprehension segue a ordem [transformação for item in sequência if filtro]. Ela substitui loops verbosos com mais legibilidade e desempenho.',
        alertaBanca:
          'Cebraspe e FGV costumam inverter a posição do "if" com o "for" ou usar "if/else" sem trocar a ordem (quando há else, o condicional vem ANTES do for).',
        perguntaFixacao: {
          pergunta:
            'Em uma list comprehension sem cláusula else, a condição de filtragem (if) deve ser posicionada após a cláusula for.',
          gabarito: 'CERTO',
          explicacao:
            'Correto! Para filtrar elementos sem else, o "if" fica ao final: [x for x in lista if condicao].',
        },
      },
      {
        id: 'py-2',
        titulo: 'Inversão de String com Slicing',
        objetivo:
          'Complete o fatiamento (slicing) para inverter a palavra sem utilizar loops.',
        linhasAntes: [
          'sigla = "CEBRASPE"',
        ],
        prefixoLacuna: 'invertida = sigla[',
        lacunaResposta: '::-1',
        respostasAceitas: [':: -1'],
        sufixoLacuna: ']',
        linhasDepois: [
          'print(invertida)',
        ],
        saidaEsperada: 'EPSARBEC',
        dicaSintaxe:
          'A sintaxe de slice é [inicio:fim:passo]. Omitindo início e fim com passo negativo -1, a sequência é percorrida de trás para frente.',
        explicacaoProfessor:
          'O fatiamento sigla[::-1] define passo igual a -1, criando uma nova string invertida sem alterar a original, pois strings em Python são imutáveis.',
        alertaBanca:
          'Bancas adoram cobrar que o índice final no slicing [a:b] é EXCLUSIVO, enquanto o passo negativo inverte o sentido da varredura.',
      },
      {
        id: 'py-3',
        titulo: 'Acesso Seguro em Dicionário com get()',
        objetivo:
          'Complete a chamada para obter a chave "ti" do dicionário, retornando 0 caso ela não exista, evitando KeyError.',
        linhasAntes: [
          'vagas = {"direito": 10, "contabilidade": 5}',
        ],
        prefixoLacuna: 'total_ti = vagas.',
        lacunaResposta: 'get("ti", 0)',
        respostasAceitas: ["get('ti', 0)", 'get("ti",0)', "get('ti',0)"],
        sufixoLacuna: '',
        linhasDepois: [
          'print(total_ti)',
        ],
        saidaEsperada: '0',
        dicaSintaxe:
          'Use o método de dicionário que aceita (chave, valor_padrao) sem lançar exceção quando a chave está ausente.',
        explicacaoProfessor:
          'Diferente de vagas["ti"], que lança KeyError quando a chave não existe, o método .get(chave, padrao) devolve o valor padrão informado (ou None se omitido).',
        alertaBanca:
          'A FGV frequentemente pergunta qual exceção ocorre ao acessar uma chave inexistente com colchetes: a resposta é KeyError (e não IndexError).',
      },
    ],
  },
  {
    id: 'java-poo-streams',
    titulo: 'Java: Streams API, Collections e Polimorfismo',
    linguagem: 'Java',
    banca: 'FGV',
    dificuldade: 'intermediario',
    tempoEstimadoMin: 6,
    descricao:
      'Pratique sintaxe essencial de Java moderno (Java 8+): encadeamento com Streams, contagem com HashMap e sobrescrita polimórfica de métodos.',
    desafios: [
      {
        id: 'java-1',
        titulo: 'Filtro e Soma com Java Streams API',
        objetivo:
          'Complete a pipeline de Stream para filtrar notas maiores ou iguais a 7 e somá-las.',
        linhasAntes: [
          'List<Integer> notas = List.of(5, 8, 9, 6, 10);',
          'int somaAprovadas = notas.stream()',
        ],
        prefixoLacuna: '    .',
        lacunaResposta: 'filter(n -> n >= 7).mapToInt(Integer::intValue).sum()',
        respostasAceitas: [
          'filter(n -> n >= 7).mapToInt(n -> n).sum()',
          'filter(n -> n >= 7).reduce(0, Integer::sum)',
        ],
        sufixoLacuna: ';',
        linhasDepois: [
          'System.out.println(somaAprovadas);',
        ],
        saidaEsperada: '27',
        dicaSintaxe:
          'Encadeie filter(n -> n >= 7), converta para IntStream com mapToInt(Integer::intValue) e finalize com sum().',
        explicacaoProfessor:
          'Em Java Streams, filter() é uma operação intermediária (lazy) e sum() ou reduce() é uma operação terminal que dispara o processamento da pipeline.',
        alertaBanca:
          'FGV e Cesgranrio cobram muito a diferença entre operações intermediárias (filter, map, sorted) e terminais (collect, sum, count, forEach).',
        perguntaFixacao: {
          pergunta:
            'Na Java Streams API, uma operação intermediária como filter() executa imediatamente sobre toda a coleção mesmo sem existir uma operação terminal.',
          gabarito: 'ERRADO',
          explicacao:
            'Operações intermediárias são preguiçosas (lazy); nada é processado até que uma operação terminal seja invocada.',
        },
      },
      {
        id: 'java-2',
        titulo: 'Contagem de Frequência com HashMap',
        objetivo:
          'Complete o método do HashMap para incrementar a contagem da palavra usando valor padrão 0 se ainda não estiver no mapa.',
        linhasAntes: [
          'Map<String, Integer> freq = new HashMap<>();',
          'String termo = "LGPD";',
        ],
        prefixoLacuna: 'freq.put(termo, freq.',
        lacunaResposta: 'getOrDefault(termo, 0) + 1',
        respostasAceitas: ['getOrDefault(termo,0) + 1', 'getOrDefault(termo, 0)+1'],
        sufixoLacuna: ');',
        linhasDepois: [
          'System.out.println(freq.get("LGPD"));',
        ],
        saidaEsperada: '1',
        dicaSintaxe:
          'Utilize o método getOrDefault(chave, valorPadrao) e some 1 ao resultado.',
        explicacaoProfessor:
          'O método getOrDefault(chave, 0) evita NullPointerException ao realizar autoboxing/unboxing em contadores baseados em Map<String, Integer>.',
        alertaBanca:
          'Atenção à pegadinha clássica: HashMap permite uma chave null e múltiplos valores null, enquanto Hashtable e ConcurrentHashMap NÃO permitem chaves ou valores null.',
      },
      {
        id: 'java-3',
        titulo: 'Sobrescrita Polimórfica com @Override',
        objetivo:
          'Complete a anotação e a assinatura correta para sobrescrever o método calcularBonus da superclasse Servidor.',
        linhasAntes: [
          'class AnalistaTI extends Servidor {',
        ],
        prefixoLacuna: '    ',
        lacunaResposta: '@Override public double calcularBonus()',
        respostasAceitas: ['@Override protected double calcularBonus()'],
        sufixoLacuna: ' {',
        linhasDepois: [
          '        return super.calcularBonus() + 1200.0;',
          '    }',
          '}',
        ],
        saidaEsperada: 'Bônus polimórfico calculado com acréscimo de R$ 1.200,00',
        dicaSintaxe:
          'Inclua a anotação @Override seguida do modificador public, tipo de retorno double e nome do método calcularBonus().',
        explicacaoProfessor:
          'Na sobrescrita (overriding), a subclasse mantém a mesma assinatura e não pode reduzir a visibilidade do método herdado (ex.: de public para private).',
        alertaBanca:
          'Cebraspe e FGV trocam frequentemente sobrecarga (overloading, mesmo nome com parâmetros diferentes na mesma classe) por sobrescrita (overriding, herança e polimorfismo em tempo de execução).',
      },
    ],
  },
  {
    id: 'sql-consultas-avancadas',
    titulo: 'SQL: Agregação (HAVING), JOINs e Window Functions',
    linguagem: 'SQL',
    banca: 'Cesgranrio',
    dificuldade: 'intermediario',
    tempoEstimadoMin: 5,
    descricao:
      'Domine cláusulas SQL que decidem a nota em provas de Bancos de Dados: filtragem de grupos com HAVING, detecção de órfãos com LEFT JOIN e funções analíticas.',
    desafios: [
      {
        id: 'sql-1',
        titulo: 'Filtragem Pós-Agregação com GROUP BY e HAVING',
        objetivo:
          'Complete a consulta para listar apenas os departamentos cuja média salarial seja superior a 12000.',
        linhasAntes: [
          'SELECT departamento, AVG(salario) AS media_sal',
          'FROM servidores',
        ],
        prefixoLacuna: '',
        lacunaResposta: 'GROUP BY departamento HAVING AVG(salario) > 12000',
        respostasAceitas: [
          'group by departamento having avg(salario) > 12000',
          'GROUP BY departamento HAVING AVG(salario)>12000',
        ],
        sufixoLacuna: ';',
        linhasDepois: [
          '-- Retorna apenas departamentos com média acima de R$ 12.000',
        ],
        saidaEsperada: 'TI | 16450.00\nAuditoria | 19800.00',
        dicaSintaxe:
          'Agrupe pela coluna departamento com GROUP BY e filtre a função agregada AVG(salario) usando HAVING.',
        explicacaoProfessor:
          'WHERE filtra linhas ANTES do agrupamento e não aceita funções agregadas (SUM, AVG, COUNT). Para filtrar grupos já agregados, usa-se obrigatoriamente HAVING.',
        alertaBanca:
          'Questão campeã da Cesgranrio e FGV: colocar AVG(salario) > 12000 na cláusula WHERE gera erro de sintaxe em SQL padrão!',
        perguntaFixacao: {
          pergunta:
            'Em SQL padrão, a cláusula HAVING é avaliada após o GROUP BY, permitindo filtrar resultados com base em funções de agregação como COUNT e AVG.',
          gabarito: 'CERTO',
          explicacao:
            'Exato! Ordem lógica de execução: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.',
        },
      },
      {
        id: 'sql-2',
        titulo: 'Registros Sem Correspondência com LEFT JOIN',
        objetivo:
          'Complete a consulta para retornar apenas os projetos que ainda NÃO possuem nenhum servidor alocado.',
        linhasAntes: [
          'SELECT p.nome',
          'FROM projetos p',
          'LEFT JOIN alocacoes a ON p.id = a.projeto_id',
        ],
        prefixoLacuna: 'WHERE ',
        lacunaResposta: 'a.projeto_id IS NULL',
        respostasAceitas: ['a.projeto_id is null', 'a.id IS NULL', 'a.id is null'],
        sufixoLacuna: ';',
        linhasDepois: [
          '-- Padrão Anti-Join para encontrar registros órfãos',
        ],
        saidaEsperada: 'Migracao_Nuvem_2026',
        dicaSintaxe:
          'Em SQL, nunca compare com "= NULL". Use o operador IS NULL na coluna da tabela à direita (a.projeto_id).',
        explicacaoProfessor:
          'O LEFT JOIN preserva todas as linhas da tabela à esquerda e preenche com NULL as colunas sem correspondência à direita. Filtrar com IS NULL isola exatamente os registros sem vínculo.',
        alertaBanca:
          'Pegadinha clássica: escrever "WHERE a.projeto_id = NULL" nunca retorna linhas, pois qualquer comparação com NULL usando "=" resulta em UNKNOWN.',
      },
      {
        id: 'sql-3',
        titulo: 'Ranking por Departamento com Window Function',
        objetivo:
          'Complete a função analítica para numerar os servidores por maior salário dentro de cada departamento.',
        linhasAntes: [
          'SELECT nome, departamento, salario,',
        ],
        prefixoLacuna: '       ',
        lacunaResposta: 'ROW_NUMBER() OVER (PARTITION BY departamento ORDER BY salario DESC)',
        respostasAceitas: [
          'row_number() over (partition by departamento order by salario desc)',
          'ROW_NUMBER() OVER(PARTITION BY departamento ORDER BY salario DESC)',
        ],
        sufixoLacuna: ' AS posicao',
        linhasDepois: [
          'FROM servidores;',
        ],
        saidaEsperada: 'Ana | TI | 18500 | 1\nCarlos | TI | 16200 | 2',
        dicaSintaxe:
          'Use ROW_NUMBER() OVER (PARTITION BY coluna_grupo ORDER BY coluna_ordem DESC).',
        explicacaoProfessor:
          'Window Functions calculam rankings e acumulados sem colapsar as linhas como o GROUP BY faz. PARTITION BY reinicia a contagem para cada departamento.',
        alertaBanca:
          'A FGV costuma cobrar a diferença entre ROW_NUMBER() (sempre sequencial 1,2,3), RANK() (pula números em empate: 1,1,3) e DENSE_RANK() (não pula: 1,1,2).',
      },
    ],
  },
  {
    id: 'javascript-funcional-async',
    titulo: 'JavaScript: Reduce, Async/Await e Spread',
    linguagem: 'JavaScript',
    banca: 'FGV',
    dificuldade: 'intermediario',
    tempoEstimadoMin: 5,
    descricao:
      'Complete trechos de JavaScript moderno (ES6+) frequentemente explorados em provas de desenvolvimento web: imutabilidade, programação assíncrona e funções de alta ordem.',
    desafios: [
      {
        id: 'js-1',
        titulo: 'Soma Segura de Vetor com Array.reduce()',
        objetivo:
          'Complete a chamada de reduce() para somar todos os valores de pontos iniciando o acumulador em 0.',
        linhasAntes: [
          'const pontos = [15, 25, 10, 50];',
        ],
        prefixoLacuna: 'const total = pontos.',
        lacunaResposta: 'reduce((acc, atual) => acc + atual, 0)',
        respostasAceitas: [
          'reduce((acc, n) => acc + n, 0)',
          'reduce((a, b) => a + b, 0)',
          'reduce((acc, val) => acc + val, 0)',
        ],
        sufixoLacuna: ';',
        linhasDepois: [
          'console.log(total);',
        ],
        saidaEsperada: '100',
        dicaSintaxe:
          'Passe uma arrow function (acc, atual) => acc + atual e o segundo argumento 0 como valor inicial.',
        explicacaoProfessor:
          'Fornecer o valor inicial (0) no reduce() garante que a operação funcione com segurança mesmo se o array estiver vazio, evitando TypeError em tempo de execução.',
        alertaBanca:
          'Em provas de JS, a omissão do valor inicial em um array vazio lança TypeError! Além disso, reduce() não modifica o array original.',
      },
      {
        id: 'js-2',
        titulo: 'Consumo Assíncrono com Async/Await',
        objetivo:
          'Complete a linha que aguarda a conversão do corpo da resposta HTTP para JSON.',
        linhasAntes: [
          'async function carregarEdital(url) {',
          '  const resposta = await fetch(url);',
        ],
        prefixoLacuna: '  const dados = ',
        lacunaResposta: 'await resposta.json()',
        respostasAceitas: ['await resposta.json();'],
        sufixoLacuna: ';',
        linhasDepois: [
          '  return dados;',
          '}',
        ],
        saidaEsperada: '{ orgao: "TCU", vagas: 30 }',
        dicaSintaxe:
          'O método resposta.json() retorna uma Promise; use a palavra-chave await antes da chamada.',
        explicacaoProfessor:
          'Tanto fetch() quanto resposta.json() são assíncronos e retornam Promises. Sem o await em resposta.json(), a variável dados receberia uma Promise pendente em vez do objeto JSON.',
        alertaBanca:
          'Cebraspe e FGV testam se o candidato lembra que uma função marcada com async SEMPRE retorna uma Promise, mesmo retornando um valor primitivo.',
        perguntaFixacao: {
          pergunta:
            'Na Fetch API, uma resposta HTTP com status 404 faz com que a Promise retornada por fetch() seja automaticamente rejeitada (entrando no bloco catch).',
          gabarito: 'ERRADO',
          explicacao:
            'Pegadinha famosa! O fetch() só rejeita em falhas de rede. Para status 404 ou 500, é necessário verificar resposta.ok.',
        },
      },
      {
        id: 'js-3',
        titulo: 'Clonagem Imutável com Spread Operator',
        objetivo:
          'Complete o objeto para copiar todas as propriedades de candidato e atualizar apenas o campo aprovado para true.',
        linhasAntes: [
          'const candidato = { nome: "Marina", nota: 92, aprovado: false };',
        ],
        prefixoLacuna: 'const atualizado = { ',
        lacunaResposta: '...candidato, aprovado: true',
        respostasAceitas: ['...candidato, aprovado:true'],
        sufixoLacuna: ' };',
        linhasDepois: [
          'console.log(atualizado.aprovado);',
        ],
        saidaEsperada: 'true',
        dicaSintaxe:
          'Use o operador spread (...candidato) primeiro e depois sobrescreva a propriedade aprovado: true.',
        explicacaoProfessor:
          'A ordem importa: colocar ...candidato antes de aprovado: true garante que a nova propriedade prevaleça, mantendo o objeto original intacto (cópia rasa / shallow copy).',
        alertaBanca:
          'Se "...candidato" fosse colocado DEPOIS de "aprovado: true", o valor antigo (false) sobrescreveria o novo!',
      },
    ],
  },
  {
    id: 'c-ponteiros-algoritmos',
    titulo: 'Linguagem C: Ponteiros, Busca Binária e Memória',
    linguagem: 'C',
    banca: 'Cebraspe',
    dificuldade: 'avancado',
    tempoEstimadoMin: 6,
    descricao:
      'Enfrente o terror das provas de algoritmos e sistemas operacionais: passagem por referência com ponteiros, busca binária e alocação dinâmica na heap.',
    desafios: [
      {
        id: 'c-1',
        titulo: 'Passagem por Referência com Ponteiros',
        objetivo:
          'Complete a linha que altera diretamente o valor apontado pelo ponteiro x para o dobro do seu valor atual.',
        linhasAntes: [
          'void dobrar(int *x) {',
        ],
        prefixoLacuna: '    ',
        lacunaResposta: '*x = *x * 2;',
        respostasAceitas: ['*x *= 2;', '*x = 2 * (*x);', '*x = (*x) * 2;'],
        sufixoLacuna: '',
        linhasDepois: [
          '}',
          '// Chamada: int n = 7; dobrar(&n); -> n passa a valer 14',
        ],
        saidaEsperada: '14',
        dicaSintaxe:
          'Use o operador de desreferência (*) para ler e gravar no endereço apontado por x (ex.: *x = *x * 2; ou *x *= 2;).',
        explicacaoProfessor:
          'Em C, parâmetros são passados por valor. Para modificar a variável original do chamador, passamos seu endereço (&n) e desreferenciamos o ponteiro (*x) dentro da função.',
        alertaBanca:
          'Cebraspe frequentemente pergunta a diferença entre "&" (operador de endereço) e "*" (operador de indireção/desreferência).',
      },
      {
        id: 'c-2',
        titulo: 'Cálculo do Índice Médio na Busca Binária',
        objetivo:
          'Complete o cálculo seguro do índice central (meio) para evitar overflow de inteiro em vetores grandes.',
        linhasAntes: [
          'int inicio = 0, fim = n - 1;',
          'while (inicio <= fim) {',
        ],
        prefixoLacuna: '    int meio = ',
        lacunaResposta: 'inicio + (fim - inicio) / 2',
        respostasAceitas: [
          '(inicio + fim) / 2',
          'inicio + (fim - inicio)/2',
          '(inicio+fim)/2',
        ],
        sufixoLacuna: ';',
        linhasDepois: [
          '    if (v[meio] == alvo) return meio;',
          '    if (v[meio] < alvo) inicio = meio + 1;',
          '    else fim = meio - 1;',
          '}',
        ],
        saidaEsperada: 'Complexidade de tempo O(log n) em vetor ordenado',
        dicaSintaxe:
          'Calcule a metade do intervalo usando inicio + (fim - inicio) / 2 (ou a fórmula clássica (inicio + fim) / 2).',
        explicacaoProfessor:
          'A forma inicio + (fim - inicio) / 2 evita estouro de inteiro (integer overflow) quando inicio e fim são muito grandes, mantendo o mesmo resultado matemático.',
        alertaBanca:
          'Pré-requisito obrigatório cobrado em quase toda prova: a Busca Binária só funciona corretamente se o vetor estiver previamente ORDENADO!',
        perguntaFixacao: {
          pergunta:
            'A busca binária possui complexidade de tempo O(log n) no pior caso, exigindo que o conjunto de dados de entrada esteja ordenado.',
          gabarito: 'CERTO',
          explicacao:
            'Correto! A cada iteração, o espaço de busca é reduzido pela metade, resultando em complexidade logarítmica O(log₂ n).',
        },
      },
      {
        id: 'c-3',
        titulo: 'Alocação Dinâmica de Vetor com malloc()',
        objetivo:
          'Complete a alocação dinâmica na heap para armazenar um vetor de 10 inteiros.',
        linhasAntes: [
          '#include <stdlib.h>',
          'int n = 10;',
        ],
        prefixoLacuna: 'int *vetor = (int *) ',
        lacunaResposta: 'malloc(n * sizeof(int))',
        respostasAceitas: [
          'malloc(10 * sizeof(int))',
          'malloc(sizeof(int) * n)',
          'calloc(n, sizeof(int))',
        ],
        sufixoLacuna: ';',
        linhasDepois: [
          '// Lembre-se de liberar posteriormente com free(vetor);',
        ],
        saidaEsperada: '40 bytes alocados dinamicamente na memória Heap',
        dicaSintaxe:
          'Use malloc multiplicando a quantidade de elementos (n) pelo tamanho de um inteiro via sizeof(int).',
        explicacaoProfessor:
          'malloc() reserva um bloco contíguo de bytes na área Heap e retorna um ponteiro genérico (void *). Ao contrário de calloc(), malloc() não inicializa os bytes com zero.',
        alertaBanca:
          'Pegadinha recorrente: esquecer de chamar free(vetor) provoca vazamento de memória (memory leak); usar o ponteiro após free() causa dangling pointer (use-after-free).',
      },
    ],
  },
];
