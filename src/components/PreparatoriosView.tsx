import React, { useState } from 'react';
import { 
  GraduationCap, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Star, 
  BookOpen, 
  Video, 
  HelpCircle, 
  Sparkles, 
  ShieldCheck, 
  DollarSign, 
  Layers, 
  ArrowRight, 
  ArrowLeft,
  Info,
  Check,
  Award,
  Zap,
  Tag,
  Compass,
  ShoppingBag,
  FileText
} from 'lucide-react';
import { Topico } from '../types';
import { SectionBackdrop } from './SectionBackdrop';
import bgPreparatoriosShowcase from '../assets/images/bg_preparatorios_showcase_1795821323740.jpg';

export type PreparatorioCategory = 'TODOS' | 'CURSINHOS_COMPLETOS' | 'QUESTOES' | 'PRATICA_TECNICA';

export interface PlanoItem {
  nome: string;
  precoEstimado: string;
  destaque?: boolean;
  caracteristicas: string[];
}

export interface PreparatorioItem {
  id: string;
  nome: string;
  categoria: PreparatorioCategory;
  categoriaLabel: string;
  slogan: string;
  descricao: string;
  pontosFortes: string[];
  recursosPrincipais: string[];
  indicadoPara: string;
  planos: PlanoItem[];
  siteOficialUrl: string;
  corBorda: string;
  corGradiente: string;
}

export const PREPARATORIOS_LISTA: PreparatorioItem[] = [
  {
    id: 'estrategia-concursos',
    nome: 'Estratégia Concursos',
    categoria: 'CURSINHOS_COMPLETOS',
    categoriaLabel: 'Curso Completo (Foco em PDF)',
    slogan: 'Ênfase em livros digitais (PDFs) extensos e questões comentadas',
    descricao: 'Conhecido por livros digitais (PDFs) detalhados voltados à leitura estruturada de teoria e resolução de questões por disciplina de TI.',
    corBorda: 'border-blue-500/40 hover:border-blue-500/70',
    corGradiente: 'from-blue-950/40 to-slate-900',
    pontosFortes: [
      'PDFs teóricos extensos com questões comentadas no próprio material',
      'Trilhas de estudo por área para organizar a sequência das disciplinas',
      'Materiais sintéticos voltados à revisão de pontos recorrentes',
      'Fórum de dúvidas vinculado às aulas'
    ],
    recursosPrincipais: ['Livros Digitais (PDF)', 'Videoaulas', 'Fórum de Dúvidas', 'Trilhas de Estudo'],
    indicadoPara: 'Candidatos a Tribunais, Carreiras Fiscais e Controle que preferem estudar prioritariamente por leitura de PDFs.',
    planos: [
      {
        nome: 'Assinaturas Básica, Premium e Platinum',
        precoEstimado: 'Consultar valores vigentes no site oficial',
        caracteristicas: ['Cursos em PDF e vídeo', 'Fórum de dúvidas e simulados', 'Recursos extras conforme modalidade contratada']
      }
    ],
    siteOficialUrl: 'https://www.estrategiaconcursos.com.br/'
  },
  {
    id: 'gran-cursos',
    nome: 'Gran Cursos Online',
    categoria: 'CURSINHOS_COMPLETOS',
    categoriaLabel: 'Curso Completo (Foco em Vídeo & App)',
    slogan: 'Ênfase em videoaulas, aplicativo móvel e banco de questões integrado',
    descricao: 'Plataforma com foco em videoaulas, aplicativo com modo offline e banco de questões integrado cobrindo disciplinas de Redes, Segurança, Banco de Dados e Governança de TI.',
    corBorda: 'border-red-500/40 hover:border-red-500/70',
    corGradiente: 'from-red-950/40 to-slate-900',
    pontosFortes: [
      'Videoaulas organizadas por tópico do edital de TI',
      'Banco de questões integrado na própria plataforma',
      'Ferramentas de cronograma e estudo offline em aplicativo',
      'PDFs sintéticos de apoio para acompanhamento das aulas'
    ],
    recursosPrincipais: ['Videoaulas', 'PDFs Sintéticos', 'Banco de Questões', 'App Offline'],
    indicadoPara: 'Quem prefere iniciar a base teórica por videoaulas e precisa estudar também pelo celular.',
    planos: [
      {
        nome: 'Assinatura Ilimitada (Individual / Social / Compartilhada)',
        precoEstimado: 'Consultar valores vigentes no site oficial',
        caracteristicas: ['Catálogo de cursos e videoaulas', 'Banco de questões integrado', 'Condições e elegibilidade verificadas no portal oficial']
      }
    ],
    siteOficialUrl: 'https://www.grancursosonline.com.br/'
  },
  {
    id: 'tec-concursos',
    nome: 'TEC Concursos',
    categoria: 'QUESTOES',
    categoriaLabel: 'Sistema de Questões',
    slogan: 'Sistema focado em filtros granulares de questões e comentários técnicos',
    descricao: 'Ferramenta voltada à resolução de questões anteriores com árvore detalhada de assuntos de TI e comentários de professores e estudantes.',
    corBorda: 'border-emerald-500/40 hover:border-emerald-500/70',
    corGradiente: 'from-emerald-950/40 to-slate-900',
    pontosFortes: [
      'Comentários técnicos organizados por questão de TI',
      'Filtros granulares por banca, ano, órgão e subassunto',
      'Criação de cadernos personalizados e estatísticas de acerto',
      'Material teórico sintético vinculado aos assuntos em planos avançados'
    ],
    recursosPrincipais: ['Banco de Questões', 'Filtros por Subtema', 'Cadernos de Erros', 'Estatísticas'],
    indicadoPara: 'Candidatos em fase de treino intensivo por questões e revisão reversa de bancas como Cebraspe, FGV e Cesgranrio.',
    planos: [
      {
        nome: 'Planos Padrão e Avançado',
        precoEstimado: 'Consultar valores vigentes no site oficial',
        caracteristicas: ['Resolução de questões e cadernos', 'Filtros por banca e assunto', 'Acesso a teoria integrada conforme o plano']
      }
    ],
    siteOficialUrl: 'https://www.tecconcursos.com.br/'
  },
  {
    id: 'qconcursos',
    nome: 'Qconcursos',
    categoria: 'QUESTOES',
    categoriaLabel: 'Comunidade & Banco de Questões',
    slogan: 'Banco histórico de provas com fórum colaborativo de estudantes',
    descricao: 'Plataforma com amplo acervo histórico de provas e comentários colaborativos de estudantes e professores para treino diário de questões.',
    corBorda: 'border-amber-500/40 hover:border-amber-500/70',
    corGradiente: 'from-amber-950/40 to-slate-900',
    pontosFortes: [
      'Acervo histórico amplo de provas anteriores e gabaritos',
      'Fórum de comentários da comunidade por questão',
      'Simulados cronometrados e cadernos temáticos',
      'Estatísticas de desempenho por disciplina'
    ],
    recursosPrincipais: ['Banco de Questões', 'Comentários da Comunidade', 'Simulados', 'Cadernos'],
    indicadoPara: 'Estudantes que buscam grande volume de questões e troca de resumos nos comentários da comunidade.',
    planos: [
      {
        nome: 'Planos de Questões e Assinaturas',
        precoEstimado: 'Consultar valores vigentes no site oficial',
        caracteristicas: ['Resolução de questões e filtros', 'Cadernos personalizados', 'Recursos extras conforme plano vigente']
      }
    ],
    siteOficialUrl: 'https://www.qconcursos.com.br/'
  },
  {
    id: 'direcao-concursos',
    nome: 'Direção Concursos',
    categoria: 'CURSINHOS_COMPLETOS',
    categoriaLabel: 'Curso Completo (Foco em Objetividade)',
    slogan: 'Material estruturado com integração entre leitura e vídeo',
    descricao: 'Oferece cursos preparatórios com foco em concisão e ambiente integrado que combina leitura em PDF, videoaulas e anotações.',
    corBorda: 'border-orange-500/40 hover:border-orange-500/70',
    corGradiente: 'from-orange-950/40 to-slate-900',
    pontosFortes: [
      'Ambiente de leitura integrado com videoaulas e anotações',
      'Cursos organizados por banca e carreira de TI',
      'Integração com banco de questões conforme modalidade',
      'Material enxuto voltado à objetividade'
    ],
    recursosPrincipais: ['PDF Interativo', 'Videoaulas', 'Mesa de Estudos'],
    indicadoPara: 'Concurseiros que preferem material teórico mais conciso e interface integrada.',
    planos: [
      {
        nome: 'Cursos por Edital e Assinaturas',
        precoEstimado: 'Consultar valores vigentes no site oficial',
        caracteristicas: ['Cursos em PDF e vídeo', 'Condições e pacotes verificados no site oficial']
      }
    ],
    siteOficialUrl: 'https://www.direcaoconcursos.com.br/'
  },
  {
    id: 'alura-ti',
    nome: 'Alura',
    categoria: 'PRATICA_TECNICA',
    categoriaLabel: 'Cursos Práticos & TI Aplicada',
    slogan: 'Formação prática em programação, nuvem, bancos de dados e DevOps',
    descricao: 'Embora não seja um cursinho específico para concursos, pode servir como apoio prático para candidatos que precisam reforçar código (Java, Python, SQL, TypeScript), nuvem e contêineres.',
    corBorda: 'border-indigo-500/40 hover:border-indigo-500/70',
    corGradiente: 'from-indigo-950/40 to-slate-900',
    pontosFortes: [
      'Cursos práticos de linguagens e ferramentas presentes em editais de TI',
      'Trilhas de Docker, Kubernetes, Git, bancos de dados e cloud',
      'Exercícios aplicados úteis para questões práticas e discursivas',
      'Fórum técnico para tirar dúvidas de código'
    ],
    recursosPrincipais: ['Cursos Práticos de TI', 'Projetos Aplicados', 'Fórum Técnico', 'App Mobile'],
    indicadoPara: 'Candidatos a cargos de desenvolvimento e infraestrutura que buscam prática complementar em código.',
    planos: [
      {
        nome: 'Planos Plus e Pro',
        precoEstimado: 'Consultar valores vigentes no site oficial',
        caracteristicas: ['Acesso ao catálogo de cursos práticos', 'Modalidades e valores verificados no site oficial']
      }
    ],
    siteOficialUrl: 'https://www.alura.com.br/'
  }
];

interface PreparatoriosViewProps {
  onSelectTopicForStudy?: (topic: Topico) => void;
  onNavigateHome: () => void;
}

export const PreparatoriosView: React.FC<PreparatoriosViewProps> = ({
  onSelectTopicForStudy,
  onNavigateHome
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PreparatorioCategory>('TODOS');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPreparatorios = PREPARATORIOS_LISTA.filter((item) => {
    const matchesCat = selectedCategory === 'TODOS' || item.categoria === selectedCategory;
    const matchesSearch = 
      item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.pontosFortes.some(pf => pf.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.recursosPrincipais.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="relative flex-1 bg-slate-950 text-slate-100 min-h-[calc(100vh-140px)] overflow-hidden">
      {/* Smooth Hero Atmospheric Backdrop for Vitrine de Preparatórios */}
      <div className="relative overflow-hidden border-b border-slate-800/80 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <SectionBackdrop
          imageSrc={bgPreparatoriosShowcase}
          alt="Estudante de TI assistindo videoaula preparatória com monitor amplo, fones e caderno de planejamento"
          intensity="hero"
          position="top"
          priority
        />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-2">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-white transition-colors mb-2 bg-slate-900/70 backdrop-blur-sm border border-slate-700/70 px-3 py-1.5 rounded-lg"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar para o Início</span>
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-semibold text-indigo-300">Guia Independente</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="flex items-center gap-1 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Dados Públicos Consolidados
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-indigo-400 shrink-0" />
              <span>Vitrine de Cursos Preparatórios & Assinaturas de TI</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-200/90 max-w-3xl leading-relaxed">
              Compare as principais plataformas, planos de assinatura, metodologias (PDFs vs Videoaulas vs Questões) e escolha a ferramenta certa para organizar sua preparação em cargos de TI.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#comparativo"
              className="px-4 py-2.5 rounded-xl bg-slate-900/85 hover:bg-slate-800 backdrop-blur-sm border border-slate-700 text-xs sm:text-sm font-semibold text-slate-100 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Ver Tabela Comparativa</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'TODOS', label: 'Todos os Preparatórios' },
              { id: 'CURSINHOS_COMPLETOS', label: 'Cursinhos Completos (Vídeo + PDF)' },
              { id: 'QUESTOES', label: 'Sistemas de Questões' },
              { id: 'PRATICA_TECNICA', label: 'Prática & TI Aplicada' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as PreparatorioCategory)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por curso, recurso ou plano..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Showcase Grid of Preparatorios */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredPreparatorios.map((prep) => (
            <div
              key={prep.id}
              className={`rounded-2xl border bg-gradient-to-b ${prep.corGradiente} ${prep.corBorda} p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl relative overflow-hidden`}
            >

              <div className="space-y-5">
                {/* Header do Card */}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {prep.categoriaLabel}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                    {prep.nome}
                  </h3>
                  <p className="text-xs sm:text-sm text-indigo-300/90 font-medium mt-1">
                    {prep.slogan}
                  </p>
                </div>

                {/* Descrição */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {prep.descricao}
                </p>

                {/* Pontos Fortes em Destaque */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Por que vale a pena para Concursos de TI:
                  </span>
                  <ul className="grid grid-cols-1 gap-1.5">
                    {prep.pontosFortes.map((ponto, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span>{ponto}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recursos Principais (Badges) */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Recursos Inclusos:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {prep.recursosPrincipais.map((rec, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-900/80 border border-slate-700/60 text-slate-300"
                      >
                        {rec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Perfil Indicado */}
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                  <span className="font-bold text-amber-300">💡 Indicado para: </span>
                  {prep.indicadoPara}
                </div>

                {/* Planos & Faixa de Preço */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-amber-400" />
                      Planos e Valores Estimados:
                    </span>
                    <span className="text-[10px] text-slate-500 font-normal">Valores públicos</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {prep.planos.map((plano, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl border text-xs flex flex-col justify-between ${
                          plano.destaque
                            ? 'bg-indigo-950/30 border-indigo-500/40 text-slate-200'
                            : 'bg-slate-950/50 border-slate-800/80 text-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between font-bold">
                            <span className="text-white">{plano.nome}</span>
                            {plano.destaque && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/30 text-indigo-300 font-semibold uppercase">
                                Popular
                              </span>
                            )}
                          </div>
                          <div className="text-amber-400 font-mono font-bold mt-1 text-xs">
                            {plano.precoEstimado}
                          </div>
                        </div>
                        <ul className="mt-2 space-y-1">
                          {plano.caracteristicas.map((carac, cIdx) => (
                            <li key={cIdx} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                              <Check className="w-3 h-3 text-indigo-400 shrink-0 mt-0.5" />
                              <span>{carac}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ação / Link Oficial */}
              <div className="pt-6 mt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>Consulte ofertas vigentes no site da instituição</span>
                </div>
                <a
                  href={prep.siteOficialUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/40 group"
                >
                  <span>Acessar Site Oficial</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ================= PLATAFORMAS MODULARES, APOSTILAS & LIVRARIAS ================= */}
        <div className="pt-2 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 text-[11px] font-semibold mb-1">
                <ShoppingBag className="w-3 h-3 text-amber-400" />
                <span>Formatos Complementares & Específicos</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Cursos Modulares Avulsos, Livrarias & Apostilas de TI
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
                Alternativas para quem não deseja assinar pacotes ilimitados caros e prefere adquirir apenas uma disciplina isolada de TI ou apostilas pontuais para o edital.
              </p>
            </div>
            <span className="text-[11px] text-slate-500 font-mono">4 opções sob demanda</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* 1. Provas de TI */}
            <div className="bg-slate-900/50 hover:bg-slate-900 border border-slate-800/90 hover:border-indigo-500/50 rounded-xl p-4 flex flex-col justify-between transition-all group shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Cursos Avulsos de TI
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold font-mono">100% TI</span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                  Provas de TI (Prof. Walter Cunha)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Pioneira plataforma dedicada exclusivamente a concursos de TI. Permite adquirir matérias e simulados isolados em vídeo (Engenharia de Software, ITIL, Redes e Bancos de Dados) ministrados por peritos e auditores.
                </p>
                <div className="pt-1 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-300">💡 Indicado para: </span>
                  Reforço pontual sem precisar assinar planos anuais caros.
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 font-semibold">Disciplinas Avulsas</span>
                <a
                  href="https://www.provasdeti.com.br/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 group-hover:underline"
                >
                  <span>Conhecer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* 2. Apostilas Opção & Nova Concursos */}
            <div className="bg-slate-900/50 hover:bg-slate-900 border border-slate-800/90 hover:border-amber-500/50 rounded-xl p-4 flex flex-col justify-between transition-all group shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Apostilas Digitais & Físicas
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">PDF / Impresso</span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                  Apostilas Opção & Nova Concursos
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Lojas virtuais consolidadas com apostilas organizadas estritamente na ordem do edital recém-publicado para cargos de TI (ex: Dataprev, Correios TI, Caixa Econômica e BB Tecnologia).
                </p>
                <div className="pt-1 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-300">💡 Indicado para: </span>
                  Reta final de tiro curto e leitura direta do edital.
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 font-semibold">Consultar site oficial</span>
                <a
                  href="https://www.apostilasopcao.com.br/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 group-hover:underline"
                >
                  <span>Conhecer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* 3. Editora Juspodivm & Método */}
            <div className="bg-slate-900/50 hover:bg-slate-900 border border-slate-800/90 hover:border-sky-500/50 rounded-xl p-4 flex flex-col justify-between transition-all group shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                    Livros Doutrinários
                  </span>
                  <span className="text-[10px] text-sky-400 font-mono font-semibold">Perícia & Fisco</span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                  Editora Juspodivm & Método
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Livrarias especializadas em doutrina para concursos. Destacam-se os manuais de Informática e TI para Perito Criminal da Polícia Federal e questões comentadas por artigo.
                </p>
                <div className="pt-1 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-300">💡 Indicado para: </span>
                  Candidatos a Perito de TI e provas discursivas avançadas.
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 font-semibold">Livros Físicos / E-books</span>
                <a
                  href="https://www.editorajuspodivm.com.br/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-sky-300 group-hover:underline"
                >
                  <span>Conhecer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* 4. Bibliografia Clássica das Bancas */}
            <div className="bg-slate-900/50 hover:bg-slate-900 border border-slate-800/90 hover:border-emerald-500/50 rounded-xl p-4 flex flex-col justify-between transition-all group shadow-sm">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Bíblias Universitárias
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono font-semibold">Fonte das Bancas</span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Livros Clássicos de TI (Amazon)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  As bancas (Cebraspe e FGV) extraem conceitos textuais literais das obras canônicas: Tanenbaum (Redes e SO), Pressman/Sommerville (Software) e Navathe (Bancos de Dados).
                </p>
                <div className="pt-1 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-300">💡 Indicado para: </span>
                  Fundamentar recursos e dominar a literalidade cobrada.
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 font-semibold">Obras Acadêmicas</span>
                <a
                  href="https://www.amazon.com.br/s?k=tanenbaum+redes+de+computadores"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 group-hover:underline"
                >
                  <span>Ver Obras</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Tabela Comparativa de Recursos */}
        <div id="comparativo" className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
              Comparativo Lado a Lado
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Qual preparatório de TI combina com o seu momento de estudos?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Guia rápido para saber qual ferramenta atende melhor suas necessidades imediatas.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <thead className="bg-slate-950/80 text-slate-400 text-xs uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">Plataforma</th>
                  <th className="py-3.5 px-4">Formato Central</th>
                  <th className="py-3.5 px-4">Ponto Forte em TI</th>
                  <th className="py-3.5 px-4">Melhor Perfil de Concurseiro</th>
                  <th className="py-3.5 px-4 text-right">Site</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    Estratégia Concursos
                  </td>
                  <td className="py-4 px-4 text-slate-300">Livros Digitais (PDFs aprofundados)</td>
                  <td className="py-4 px-4 text-slate-300">Cobertura exaustiva e Trilhas Estratégicas</td>
                  <td className="py-4 px-4 text-slate-300">Tribunais Federais, Fisco e Órgãos de Controle</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://www.estrategiaconcursos.com.br/" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1">
                      Acessar <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    Gran Cursos Online
                  </td>
                  <td className="py-4 px-4 text-slate-300">Videoaulas dinâmicas e App Mobile</td>
                  <td className="py-4 px-4 text-slate-300">Didática em vídeo e Gran Questões embutido</td>
                  <td className="py-4 px-4 text-slate-300">Candidatos que aprendem melhor ouvindo e assistindo</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://www.grancursosonline.com.br/" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1">
                      Acessar <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    TEC Concursos
                  </td>
                  <td className="py-4 px-4 text-slate-300">Resolução de Questões com Teoria</td>
                  <td className="py-4 px-4 text-slate-300">Comentários de professores especialistas de alto nível</td>
                  <td className="py-4 px-4 text-slate-300">Concurseiros em reta final e estudo reverso</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://www.tecconcursos.com.br/" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1">
                      Acessar <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    Qconcursos
                  </td>
                  <td className="py-4 px-4 text-slate-300">Banco de Questões e Fórum Colaborativo</td>
                  <td className="py-4 px-4 text-slate-300">Volume de questões e macetes da comunidade</td>
                  <td className="py-4 px-4 text-slate-300">Todos os níveis com ótimo custo-benefício</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://www.qconcursos.com.br/" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1">
                      Acessar <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                    Direção Concursos
                  </td>
                  <td className="py-4 px-4 text-slate-300">PDF 2.0 (Vídeo + Leitura integrados)</td>
                  <td className="py-4 px-4 text-slate-300">Objetividade e integração com Qconcursos</td>
                  <td className="py-4 px-4 text-slate-300">Candidatos que querem material conciso e focado</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://www.direcaoconcursos.com.br/" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1">
                      Acessar <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    Alura
                  </td>
                  <td className="py-4 px-4 text-slate-300">Cursos Práticos de Programação e DevOps</td>
                  <td className="py-4 px-4 text-slate-300">Projetos práticos hands-on (Java, Cloud, Docker)</td>
                  <td className="py-4 px-4 text-slate-300">Candidatos a Desenvolvimento com prova prática/discursiva</td>
                  <td className="py-4 px-4 text-right">
                    <a href="https://www.alura.com.br/" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1">
                      Acessar <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Guia Pedagógico de Complementaridade */}
        <div className="bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-950 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Como combinar o Flash Concurso TI com o seu Preparatório?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                O estudo de alta retenção não substitui o cursinho — ele potencializa o seu rendimento.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-indigo-300 uppercase">1. Teoria Base no Cursinho</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Assista à videoaula ou leia o PDF do seu preparatório (Estratégia, Gran ou Direção) para entender o conceito pela primeira vez.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-emerald-300 uppercase">2. Fixação Ativa no Flash TI</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Utilize nossos flashcards diários com algoritmo de repetição espaçada (SRS) para não esquecer prazos, siglas, portas e conceitos da ISO/ITIL.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-amber-300 uppercase">3. Treino Exaustivo de Questões</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Finalize com baterias diárias no TEC ou Qconcursos para pegar as pegadinhas e o padrão de cobrança da sua banca examinadora.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer Jurídico & Transparência Obrigatória */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 text-xs text-slate-500 space-y-2">
          <div className="flex items-center gap-2 font-bold text-slate-400">
            <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Aviso Legal de Isenção de Responsabilidade & Uso Informativo de Marcas</span>
          </div>
          <p className="leading-relaxed">
            O <strong>Flash Concurso TI</strong> é uma plataforma pedagógica de estudo ativo completamente independente. As marcas registradas, nomes comerciais e logotipos pertencem com exclusividade aos seus respectivos proprietários. A citação e o comparativo têm finalidade estritamente informativa, pedagógica e de orientação vocacional para estudantes, amparados pelo <strong>Art. 132, inciso IV, da Lei nº 9.279/1996 (Lei de Propriedade Industrial)</strong> e pelo direito básico à informação do consumidor.
          </p>
          <p className="leading-relaxed">
            Os valores, nomes de planos e recursos apresentados são de conhecimento público e podem sofrer reajustes, alterações ou promoções relâmpago a qualquer momento pelas instituições mantenedoras sem aviso prévio. Recomendamos verificar os termos atualizados diretamente nas páginas oficiais antes de contratar qualquer serviço.
          </p>
        </div>

      </div>
    </div>
  );
};
