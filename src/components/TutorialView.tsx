import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  HelpCircle,
  Keyboard,
  Layers,
  PlayCircle,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Topico } from '../types';
import { CURRENT_YEAR } from '../utils/currentYear';

interface TutorialViewProps {
  onNavigateHome: () => void;
  onStartFlashcards: (topic?: Topico) => void;
  onNavigateToDigitacao: () => void;
  onNavigateToBlog: (slug?: string | null) => void;
  onNavigateToGuides: () => void;
  onNavigateToConcursos: () => void;
}

const SRS_LEVELS = [
  {
    label: 'Errei',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    interval: 'Retorna na mesma sessão (minutos)',
    whenToUse:
      'Quando deu branco total, confundiu o conceito central ou caiu na pegadinha clássica da banca.',
    effect:
      'Reinicia o ciclo de consolidação e força uma nova tentativa ativa antes do fim do bloco.',
  },
  {
    label: 'Difícil',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    interval: 'Intervalo curto (1 a 2 dias)',
    whenToUse:
      'Quando você acertou no limite, hesitou demais ou lembrou apenas parte da regra/exceção.',
    effect:
      'Antecipa a revisão para transformar memória frágil em recordação rápida sob pressão de prova.',
  },
  {
    label: 'Bom',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    interval: 'Intervalo progressivo (3 a 7+ dias)',
    whenToUse:
      'Quando recordou o conceito corretamente com clareza e conseguiria justificar o gabarito.',
    effect:
      'Expande gradualmente o espaçamento, mantendo alta retenção com o menor tempo de tela.',
  },
  {
    label: 'Fácil',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    interval: 'Intervalo longo (10 a 30+ dias)',
    whenToUse:
      'Quando a resposta veio de forma instantânea, sem dúvida alguma, inclusive em pegadinhas.',
    effect:
      'Libera minutos da sua fila diária para concentrar energia nas matérias de maior peso e erro.',
  },
] as const;

const WEEKLY_CYCLE: ReadonlyArray<{
  day: string;
  focus: string;
  topic?: Topico;
  practice: string;
  goal: string;
}> = [
  {
    day: 'Segunda-feira',
    focus: 'Bancos de Dados (SQL, Normalização e ACID)',
    topic: 'Bancos de Dados',
    practice: 'Digitação de consultas SQL (JOIN, GROUP BY, Window Functions)',
    goal: 'Dominar cláusulas e pegadinhas de integridade referencial',
  },
  {
    day: 'Terça-feira',
    focus: 'Engenharia de Software (Scrum, GoF e Testes)',
    topic: 'Engenharia de Software',
    practice: 'Artigo de 5 min sobre Padrões de Projeto GoF ou Arquitetura',
    goal: 'Diferenciar papéis ágeis, artefatos e padrões criacionais/estruturais',
  },
  {
    day: 'Quarta-feira',
    focus: 'Segurança da Informação (ISO 27002 e Criptografia)',
    topic: 'Segurança da Informação',
    practice: 'Resumo rápido nos Cadernos Teóricos de Segurança',
    goal: 'Fixar os 4 temas e 93 controles da ISO/IEC 27002:2022 e hash/assinatura',
  },
  {
    day: 'Quinta-feira',
    focus: 'Linguagens (Java, Python e Estruturas de Dados)',
    topic: 'Linguagens (Java/Python)',
    practice: 'Digitação de trechos reais em Java (Collections) e Python',
    goal: 'Evitar erros bobos de sintaxe, mutabilidade e orientação a objetos',
  },
  {
    day: 'Sexta-feira',
    focus: 'Governança de TI & LGPD (ITIL 4, COBIT 2019 e Lei 13.709)',
    topic: 'Governança & Gestão de TI',
    practice: 'Revisão de bases legais, prazos e papéis (Controlador/Operador/DPO)',
    goal: 'Garantir pontos certos em normas cobradas de forma literal',
  },
  {
    day: 'Sábado',
    focus: 'Arquitetura, Cloud, Containers e BI',
    topic: 'Arquitetura de Software',
    practice: 'Digitação de Dockerfile/Docker Compose e revisão de microsserviços',
    goal: `Consolidar infraestrutura moderna exigida em editais de ${CURRENT_YEAR - 1}/${CURRENT_YEAR}`,
  },
  {
    day: 'Domingo',
    focus: 'Revisão Geral + Caderno de Erros da Semana',
    practice: 'Zerar toda a fila pendente de SRS + leitura leve no Radar de Editais',
    goal: 'Fechar a semana sem dívida acumulada e ajustar a rota da próxima semana',
  },
];

const BOARD_STRATEGIES: ReadonlyArray<{
  name: string;
  accentClass: string;
  badgeClass: string;
  profile: string;
  priorities: string[];
  topic: Topico;
  ctaLabel: string;
}> = [
  {
    name: 'FGV',
    accentClass: 'text-indigo-300',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    profile:
      'Enunciados longos, cenários práticos de projetos e alternativas muito parecidas que exigem distinguir conceitos finos sob pressão.',
    priorities: [
      'Engenharia de Software: Padrões GoF, Scrum 2020, Requisitos e Métricas.',
      'Governança: Cadeia de Valor do ITIL 4 e componentes do COBIT 2019.',
      'Análise de saída de código em Java, Python e consultas SQL avançadas.',
    ],
    topic: 'Engenharia de Software',
    ctaLabel: 'Treinar foco FGV',
  },
  {
    name: 'Cebraspe (Cespe)',
    accentClass: 'text-emerald-300',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    profile:
      'Itens de Certo ou Errado em que uma única palavra trocada inverte o gabarito e o erro anula um acerto na prova líquida.',
    priorities: [
      'Segurança da Informação: ISO/IEC 27002:2022, criptografia assimétrica e OWASP.',
      'Legislação: hipóteses de tratamento, sanções e papéis na LGPD.',
      'Bancos de Dados: ACID, níveis de isolamento, normalização e índices B-Tree.',
    ],
    topic: 'Segurança da Informação',
    ctaLabel: 'Treinar foco Cebraspe',
  },
  {
    name: 'Cesgranrio',
    accentClass: 'text-sky-300',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    profile:
      'Questões diretas, alta cobrança de pilha moderna de desenvolvimento, nuvem, containers e fundamentos clássicos de bancos e redes.',
    priorities: [
      'Cloud Computing (IaaS/PaaS/SaaS), Docker, Kubernetes e CI/CD.',
      'SQL (DDL/DML/DCL), modelagem relacional e desenvolvimento Web.',
      'Linguagens modernas, APIs REST, Git e Blockchain aplicado a bancos.',
    ],
    topic: 'Bancos de Dados',
    ctaLabel: 'Treinar foco Cesgranrio',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Preciso pagar ou criar conta para seguir o método do tutorial?',
    a: 'Não. Todos os flashcards com repetição espaçada (SRS), o treino de digitação de código, os artigos técnicos do blog, os cadernos teóricos e o radar de concursos abertos são 100% gratuitos. Criar uma conta gratuita é opcional e serve para sincronizar seu progresso, XP e sequência diária na nuvem entre computador e celular.',
  },
  {
    q: '20 minutos por dia realmente bastam para passar em concurso de TI?',
    a: 'Os 20 minutos diários do método são o seu núcleo blindado de revisão ativa — eles impedem que você esqueça o que estudou em PDFs, videoaulas e questões. Em 30 dias seguidos, são 10 horas de recordação ativa concentrada exatamente nos pontos em que você erra. Nos dias em que tiver mais tempo livre, basta somar resolução de questões e teoria ao seu bloco fixo de 20 minutos.',
  },
  {
    q: 'Por qual disciplina devo começar se ainda não tenho um edital específico?',
    a: 'Comece pelo núcleo duro que se repete em praticamente todos os editais de Analista e Técnico de TI (tribunais, bancos, fisco e executivo): Bancos de Dados, Engenharia de Software, Segurança da Informação (ISO 27002 e Criptografia) e LGPD. Essas quatro áreas criam a base que destrava o restante do edital.',
  },
  {
    q: 'Qual a diferença entre os Flashcards, os Cadernos Teóricos e o Blog?',
    a: 'Os Flashcards servem para testar e agendar sua memória diariamente em segundos. Os Cadernos Teóricos funcionam como material de consulta estruturada quando você precisa revisar a base completa de uma norma ou disciplina. Já o Blog reúne artigos objetivos de 5 minutos focados em pegadinhas, comparativos (como List vs Set vs Map ou ACID vs BASE) e macetes de prova.',
  },
  {
    q: 'Consigo cumprir o bloco diário pelo celular durante o deslocamento?',
    a: 'Sim. Toda a interface foi projetada para funcionar com fluidez em telas pequenas, permitindo revisar cartões em intervalos de 5 a 10 minutos no transporte, no intervalo do trabalho ou antes de dormir, mantendo sua constância mesmo nas semanas mais corridas.',
  },
] as const;

export const TutorialView: React.FC<TutorialViewProps> = ({
  onNavigateHome,
  onStartFlashcards,
  onNavigateToDigitacao,
  onNavigateToBlog,
  onNavigateToGuides,
  onNavigateToConcursos,
}) => {
  return (
    <main className="w-full min-w-0 max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 text-slate-200">
      {/* Top Bar / Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para Início</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          <PlayCircle className="w-3.5 h-3.5 text-rose-400" />
          Guia Completo · Tutorial Oficial
        </span>
      </div>

      {/* Hero Header */}
      <header className="space-y-3">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
          Tutorial Flash Concurso TI: como estudar 20 minutos por dia e lembrar na prova
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
          Assista ao tour oficial da plataforma e siga o guia completo abaixo para combinar{' '}
          <strong className="text-white">flashcards com repetição espaçada (SRS)</strong>,{' '}
          <strong className="text-white">treino de digitação de código</strong>,{' '}
          <strong className="text-white">cadernos teóricos</strong> e{' '}
          <strong className="text-white">macetes por banca</strong> (FGV, Cebraspe e Cesgranrio) em
          uma rotina sustentável e gratuita.
        </p>
      </header>

      {/* Prominent Above-the-Fold Video Player (no lazy-loading for instant playback & crawl clarity) */}
      <section aria-label="Player do vídeo tutorial" className="space-y-3">
        <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-2.5 sm:p-4 shadow-2xl">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800">
            <iframe
              width={1280}
              height={720}
              src="https://www.youtube.com/embed/PxpO3M3OknQ?rel=0"
              title="Flash Concurso TI - Estude 20 min por dia e lembre na prova | Concurso TI"
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-3 pb-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>Tour Oficial · Rotina prática de 20 min/dia para concursos de TI</span>
            </span>
            <a
              href="https://www.youtube.com/watch?v=PxpO3M3OknQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-2"
            >
              <span>Assistir diretamente no YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Immediate Action Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onStartFlashcards()}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/25 transition-colors cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Começar Flashcards Agora</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onNavigateToDigitacao}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <Keyboard className="w-4 h-4 text-cyan-400" />
            <span>Treino de Digitação</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToBlog(null)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-orange-400" />
            <span>Artigos e Macetes (Blog)</span>
          </button>
        </div>
      </section>

      {/* Section 1: Por que a leitura passiva falha & Como o SRS funciona */}
      <article className="space-y-8 text-sm text-slate-300 leading-relaxed">
        <section className="p-5 sm:p-7 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-5">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              1. Fundamento do Método
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Por que reler PDF falha em concursos de TI e como o SRS resolve
            </h2>
          </div>

          <p>
            Quem estuda para cargos de Analista de Sistemas, Auditor de TI ou Técnico de Informática
            costuma enfrentar o mesmo gargalo: o edital mistura normas extensas (como{' '}
            <strong className="text-white">ISO/IEC 27002:2022</strong>,{' '}
            <strong className="text-white">LGPD</strong>, <strong className="text-white">ITIL 4</strong>{' '}
            e <strong className="text-white">COBIT 2019</strong>) com detalhes técnicos precisos de{' '}
            <strong className="text-white">SQL, Java, Python, Redes, Cloud e Arquitetura</strong>.
            Quando o candidato apenas relê grifos ou assiste a videoaulas em sequência, o cérebro
            confunde <em>familiaridade visual</em> com domínio real — e o branco aparece justamente
            diante das alternativas parecidas da prova.
          </p>

          <p>
            O <strong className="text-white">Flash Concurso TI</strong> combina dois princípios
            comprovados da ciência cognitiva: <strong className="text-white">Recordação Ativa (Active Recall)</strong>{' '}
            — forçar seu cérebro a puxar a resposta antes de ver o verso do cartão — e{' '}
            <strong className="text-white">Repetição Espaçada (SRS)</strong>, que calcula
            automaticamente quando você está prestes a esquecer um tópico segundo a curva do
            esquecimento de Ebbinghaus. Em vez de revisar o que você já sabe de cor, você investe
            cada minuto no que realmente gera pontos líquidos.
          </p>

          {/* 4-Level SRS Table */}
          <div className="space-y-2 pt-1">
            <h3 className="text-base font-bold text-white">
              Como calibrar os 4 botões de avaliação do SRS sem enganar o algoritmo
            </h3>
            <p className="text-xs text-slate-400">
              A precisão do seu cronograma depende da sua sinceridade ao classificar cada cartão logo
              após conferir o gabarito:
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70">
              <table className="w-full min-w-[620px] text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4 font-bold">Botão</th>
                    <th className="py-3 px-4 font-bold">Próxima revisão</th>
                    <th className="py-3 px-4 font-bold">Quando clicar</th>
                    <th className="py-3 px-4 font-bold">Impacto na memória</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {SRS_LEVELS.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-900/50 transition-colors">
                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full border font-bold text-[11px] ${row.badgeClass}`}
                        >
                          {row.label}
                        </span>
                      </td>
                      <td className="py-3 px-4 align-top font-semibold text-slate-200">
                        {row.interval}
                      </td>
                      <td className="py-3 px-4 align-top text-slate-300">{row.whenToUse}</td>
                      <td className="py-3 px-4 align-top text-slate-400">{row.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 2: Rotina Diária de 20 Minutos em 3 Blocos + Ciclo Semanal */}
        <section className="p-5 sm:p-7 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-6">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              2. Execução Prática
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              A rotina de 20 minutos por dia (em 3 blocos) e o ciclo semanal
            </h2>
            <p className="text-slate-400">
              Estruture seus 20 minutos na mesma ordem todos os dias. Isso elimina a fadiga de
              decisão e garante avanço contínuo mesmo em semanas pesadas de trabalho ou faculdade.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <li className="p-5 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  Bloco 1 · 8 minutos
                </p>
                <h3 className="text-base font-bold text-white">
                  Zere as revisões pendentes (SRS)
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Abra sempre pela fila acumulada antes de ver conteúdo novo. Leia a pergunta com
                  atenção, formule a resposta em voz baixa ou mentalmente e só então vire o cartão.
                  Se hesitou na exceção da regra, marque <em>Difícil</em> ou <em>Errei</em>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartFlashcards()}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                <span>Abrir fila de Flashcards</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </li>

            <li className="p-5 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Bloco 2 · 7 minutos
                </p>
                <h3 className="text-base font-bold text-white">
                  10 a 15 novos cartões do núcleo duro
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Filtre uma única disciplina por dia (conforme o ciclo abaixo) para evitar
                  sobrecarga. Quando errar dois cartões seguidos do mesmo subtópico, consulte o
                  resumo correspondente nos Cadernos Teóricos para corrigir a lacuna na raiz.
                </p>
              </div>
              <button
                type="button"
                onClick={onNavigateToGuides}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 cursor-pointer"
              >
                <span>Consultar Cadernos Teóricos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </li>

            <li className="p-5 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <p className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                  Bloco 3 · 5 minutos
                </p>
                <h3 className="text-base font-bold text-white">
                  Digitação de código ou artigo de macetes
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Alterne os dias finais entre o Treino de Digitação (para fixar sintaxe SQL, Java,
                  Python e comandos Linux/Docker sem autocomplete) e um artigo rápido do Blog sobre
                  pegadinhas clássicas de banca.
                </p>
              </div>
              <button
                type="button"
                onClick={onNavigateToDigitacao}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 cursor-pointer"
              >
                <span>Praticar Digitação Técnica</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </li>
          </ol>

          {/* Weekly Schedule Table */}
          <div className="space-y-2 pt-2">
            <h3 className="text-base font-bold text-white">
              Sugestão de ciclo semanal equilibrado para o núcleo duro de TI
            </h3>
            <p className="text-xs text-slate-400">
              Você pode seguir este ciclo pronto ou trocar o tema do dia conforme o peso do seu
              edital alvo:
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70">
              <table className="w-full min-w-[660px] text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4 font-bold">Dia</th>
                    <th className="py-3 px-4 font-bold">Disciplina (Bloco 2)</th>
                    <th className="py-3 px-4 font-bold">Fixação complementar (Bloco 3)</th>
                    <th className="py-3 px-4 font-bold">Objetivo de prova</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {WEEKLY_CYCLE.map((item) => (
                    <tr key={item.day} className="hover:bg-slate-900/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-white whitespace-nowrap">
                        {item.day}
                      </td>
                      <td className="py-3 px-4">
                        {item.topic ? (
                          <button
                            type="button"
                            onClick={() => onStartFlashcards(item.topic)}
                            className="text-left font-semibold text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-2 cursor-pointer"
                          >
                            {item.focus}
                          </button>
                        ) : (
                          <span className="font-semibold text-emerald-300">{item.focus}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-300">{item.practice}</td>
                      <td className="py-3 px-4 text-slate-400">{item.goal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 3: Estratégia por Banca */}
        <section className="p-5 sm:p-7 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-5">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              3. Direcionamento por Banca
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Como adaptar os flashcards para FGV, Cebraspe e Cesgranrio
            </h2>
            <p className="text-slate-400">
              Cada banca cobra a mesma ementa de TI com um estilo próprio. Use os filtros de banca e
              disciplina para treinar no formato da sua prova:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BOARD_STRATEGIES.map((board) => (
              <div
                key={board.name}
                className="p-5 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`text-base font-extrabold ${board.accentClass}`}>
                      {board.name}
                    </h3>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${board.badgeClass}`}
                    >
                      Perfil de Prova
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{board.profile}</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {board.priorities.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onStartFlashcards(board.topic)}
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <Target className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{board.ctaLabel}</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Mapa das Ferramentas da Plataforma */}
        <section className="p-5 sm:p-7 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-5">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
              4. Ecossistema Completo
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Quando usar cada módulo do Flash Concurso TI
            </h2>
            <p className="text-slate-400">
              Todos os módulos se conectam para que você saia da teoria direto para a fixação ativa
              sem perder tempo trocando de ferramenta:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => onStartFlashcards()}
              className="text-left p-4 rounded-xl bg-slate-950/75 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
                <Layers className="w-4 h-4 shrink-0" />
                <span>Flashcards SRS</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Núcleo diário de memorização ativa com filtros por banca, disciplina, barra de
                progresso, caderno de erros e criação dos seus próprios cartões.
              </p>
            </button>

            <button
              type="button"
              onClick={onNavigateToDigitacao}
              className="text-left p-4 rounded-xl bg-slate-950/75 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <Keyboard className="w-4 h-4 shrink-0" />
                <span>Treino de Digitação</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Memória muscular para código SQL, Java, Python, comandos Linux/Docker e definições
                técnicas cobradas em provas objetivas e discursivas.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigateToBlog(null)}
              className="text-left p-4 rounded-xl bg-slate-950/75 hover:bg-slate-900 border border-slate-800 hover:border-orange-500/40 transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-orange-400 font-bold text-sm">
                <FileText className="w-4 h-4 shrink-0" />
                <span>Blog de Macetes (5 min)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Artigos diretos ao ponto sobre temas campeões de erro: ACID vs BASE, Normalização,
                Docker Compose, Maven, Padrões GoF, ISO 27002 e LGPD.
              </p>
            </button>

            <button
              type="button"
              onClick={onNavigateToGuides}
              className="text-left p-4 rounded-xl bg-slate-950/75 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Cadernos Teóricos</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Resumos estruturados por disciplina para consulta rápida sempre que você perceber
                que precisa revisar a teoria antes de voltar aos cartões.
              </p>
            </button>

            <button
              type="button"
              onClick={onNavigateToConcursos}
              className="text-left p-4 rounded-xl bg-slate-950/75 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                <Briefcase className="w-4 h-4 shrink-0" />
                <span>Radar de Concursos Abertos</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Painel atualizado diariamente com editais abertos e previstos para TI, bancas,
                salários, prazos de inscrição e links diretos para revisar a matéria certa.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigateToBlog('por-onde-comecar-concursos-ti')}
              className="text-left p-4 rounded-xl bg-slate-950/75 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>Roteiro para Iniciantes</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Ainda sem edital escolhido? Leia nosso guia passo a passo de por onde começar em
                concursos de TI e quais matérias priorizar nos primeiros 90 dias.
              </p>
            </button>
          </div>
        </section>

        {/* Section 5: FAQ */}
        <section className="p-5 sm:p-7 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Perguntas frequentes sobre o tutorial e o estudo diário
            </h2>
          </div>

          <div className="divide-y divide-slate-800/80">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="py-4 first:pt-1 last:pb-1 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-white">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Coloque em prática hoje</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Faça seu primeiro bloco de 20 minutos agora mesmo
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Não espere o edital perfeito para criar o hábito da revisão ativa. Comece com 10
              cartões do núcleo duro e deixe o algoritmo organizar suas próximas revisões.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartFlashcards()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-600/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Iniciar Flashcards Grátis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </article>
    </main>
  );
};
