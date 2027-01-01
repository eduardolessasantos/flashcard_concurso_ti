import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderInlineFooterSocialHtml } from './lib/social-channels.mjs';
import { CURRENT_YEAR_BR } from './lib/current-year.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

const SITE_URL = 'https://flashconcursoti.com.br';

function escapeAttr(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderFallbackShell({ heading, lead, bodyHtml, primaryHref, primaryLabel, activePath }) {
  const navLink = (href, label) => {
    const isActive = activePath === href;
    return `<a href="${href}" style="color:${isActive ? '#818cf8' : '#cbd5e1'};text-decoration:none;font-weight:${isActive ? '700' : '600'}">${label}</a>`;
  };

  return `<div id="root">
      <header style="border-bottom:1px solid #1e293b;background:#0f172a;padding:14px 20px;">
        <div style="max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
          <a href="/" style="display:inline-flex;align-items:center;gap:10px;color:#fff;font-weight:800;text-decoration:none;font-size:16px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;background:#4f46e5;color:#fff;font-size:12px;font-weight:900;">FC</span>
            <span>Flash Concurso TI</span>
          </a>
          <nav aria-label="Navegação principal" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:13px;">
            ${navLink('/', 'Início')}
            ${navLink('/concursos-abertos/', 'Concursos Abertos')}
            ${navLink('/blog/', 'Blog')}
            ${navLink('/guias/', 'Cadernos Teóricos')}
            ${navLink('/analise-provas/', 'Análise de Provas')}
            ${navLink('/simulados/', 'Simulados')}
            ${navLink('/guia-carreira-ti/', 'Guia de Carreira')}
            ${navLink('/digitacao', 'Digitação')}
            ${navLink('/sobre/', 'Sobre')}
          </nav>
          <a href="${primaryHref}" style="padding:8px 14px;border-radius:8px;background:#4f46e5;color:#fff;font-size:12px;font-weight:700;text-decoration:none;">${primaryLabel}</a>
        </div>
      </header>
      <main style="max-width:960px;margin:0 auto;padding:40px 20px 56px;color:#e2e8f0;font-family:system-ui,-apple-system,sans-serif;line-height:1.7;">
        <h1 style="font-size:32px;line-height:1.2;margin:0 0 16px;color:#ffffff;font-weight:800;">${heading}</h1>
        <p style="font-size:17px;color:#cbd5e1;margin:0 0 28px;">${lead}</p>
        ${bodyHtml}
      </main>
      <footer style="border-top:1px solid #1e293b;background:#0f172a;padding:24px 20px;font-size:13px;color:#94a3b8;">
        <div style="max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <span>© <span data-current-year>${CURRENT_YEAR_BR}</span> Flash Concurso TI · Plataforma educacional independente.</span>
            ${renderInlineFooterSocialHtml('footer')}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:14px;">
            <a href="/concursos-abertos/" style="color:#cbd5e1;text-decoration:none;">Concursos Abertos</a>
            <a href="/blog/" style="color:#cbd5e1;text-decoration:none;">Blog</a>
            <a href="/guias/" style="color:#cbd5e1;text-decoration:none;">Cadernos Teóricos</a>
            <a href="/analise-provas/" style="color:#cbd5e1;text-decoration:none;">Análise de Provas</a>
            <a href="/simulados/" style="color:#cbd5e1;text-decoration:none;">Simulados</a>
            <a href="/tutorial/" style="color:#cbd5e1;text-decoration:none;">Tutorial</a>
            <a href="/sobre/" style="color:#cbd5e1;text-decoration:none;">Sobre</a>
            <a href="/privacidade/" style="color:#cbd5e1;text-decoration:none;">Privacidade</a>
            <a href="/termos/" style="color:#cbd5e1;text-decoration:none;">Termos</a>
            <a href="/contato/" style="color:#cbd5e1;text-decoration:none;">Contato</a>
          </div>
        </div>
      </footer>
    </div>`;
}

const SPA_ROUTES = [
  {
    outputFile: 'flashcards.html',
    urlPath: '/flashcards',
    title: 'Flashcards de TI com Repetição Espaçada (SRS) Grátis',
    description:
      'Pratique com flashcards gratuitos de TI para concursos FGV, Cebraspe e Cesgranrio usando repetição espaçada (SRS) em LGPD, Cloud, SQL e Java.',
    keywords:
      'flashcards TI concursos, repetição espaçada SRS, flashcards FGV Cebraspe Cesgranrio, revisão ativa TI',
    robots: 'index, follow',
    stripAdSense: false,
    heading: 'Flashcards de TI com Repetição Espaçada (SRS) para Concursos',
    lead:
      'A ferramenta gratuita de revisão ativa do Flash Concurso TI organiza questões conceituais e pegadinhas recorrentes de FGV, Cebraspe e Cesgranrio em sessões curtas de repetição espaçada, sem necessidade de cadastro obrigatório.',
    primaryHref: '/concursos-abertos/',
    primaryLabel: 'Ver Concursos Abertos',
    bodyHtml: `
      <section style="margin:0 0 28px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">Como funciona a Repetição Espaçada (SRS) nesta ferramenta</h2>
        <p style="margin:0 0 12px;color:#cbd5e1;">
          Em provas de Tecnologia da Informação, o maior gargalo raramente é entender um conceito na primeira leitura: o verdadeiro desafio é lembrar detalhes normativos e técnicos semanas depois, sob pressão de tempo. Bancas como FGV, Cebraspe e Cesgranrio exploram trocas sutis entre papéis do Scrum, domínios do COBIT 2019, bases legais da LGPD, controles da ABNT NBR ISO/IEC 27002:2022 e cláusulas SQL.
        </p>
        <p style="margin:0 0 12px;color:#cbd5e1;">
          O algoritmo de Repetição Espaçada (SRS) resolve esse problema combinando recordação ativa (Active Recall) com intervalos calibrados pelo seu desempenho real em cada cartão:
        </p>
        <ul style="margin:0;padding-left:20px;color:#cbd5e1;">
          <li style="margin-bottom:8px;"><strong style="color:#fda4af;">Errei:</strong> o cartão retorna para a fila ativa na própria sessão, forçando a correção imediata do erro conceitual antes que ele se cristalize.</li>
          <li style="margin-bottom:8px;"><strong style="color:#fcd34d;">Difícil:</strong> o item é reinserido poucos cartões à frente, garantindo reforço de curto prazo sem interromper o fluxo do bloco.</li>
          <li style="margin-bottom:8px;"><strong style="color:#a5b4fc;">Bom:</strong> o cartão avança para uma posição mais distante na fila, consolidando a memória de médio prazo.</li>
          <li><strong style="color:#6ee7b7;">Fácil:</strong> o conceito é marcado como dominado na sessão atual, liberando seu tempo para os tópicos do edital com maior taxa de erro.</li>
        </ul>
      </section>

      <section style="margin:0 0 28px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">Disciplinas e baralhos disponíveis para prática imediata</h2>
        <p style="margin:0 0 14px;color:#cbd5e1;">
          Você pode filtrar os cartões por banca examinadora (FGV, Cebraspe ou Cesgranrio), por disciplina do edital ou por palavra-chave, além de criar seus próprios flashcards personalizados com sincronização opcional na nuvem:
        </p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#818cf8;margin:0 0 6px;">Engenharia &amp; Arquitetura de Software</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">Scrum Guide 2020, Kanban, XP, princípios SOLID, Padrões de Projeto GoF, microsserviços, mensageria (RabbitMQ/Kafka), REST e testes de software.</p>
          </div>
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#818cf8;margin:0 0 6px;">Bancos de Dados, SQL &amp; BI</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">Normalização (1FN a BCNF), propriedades ACID, níveis de isolamento, índices B+ e Hash, SQL analítico (JOIN, CTE, Window Functions), Data Warehouse, Star Schema e NoSQL.</p>
          </div>
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#818cf8;margin:0 0 6px;">Segurança da Informação &amp; LGPD</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">ISO/IEC 27002:2022 (4 temas e 93 controles), criptografia simétrica e assimétrica, ICP-Brasil, OWASP Top 10, Lei nº 13.709/2018 (bases legais, agentes e sanções da ANPD).</p>
          </div>
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#818cf8;margin:0 0 6px;">Governança de TI &amp; Linguagens</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">ITIL 4 (Sistema de Valor de Serviço e 4 dimensões), COBIT 2019 (EDM vs APO/BAI/DSS/MEA), Java, Python, estruturas de dados, nuvem (IaaS/PaaS/SaaS) e contêineres.</p>
          </div>
        </div>
      </section>

      <section style="margin:0 0 28px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">Protocolo prático de 20 minutos por dia</h2>
        <ol style="margin:0;padding-left:20px;color:#cbd5e1;">
          <li style="margin-bottom:10px;"><strong>Escolha apenas um eixo por sessão (5 min):</strong> em vez de misturar todo o edital no primeiro dia, filtre por uma disciplina específica (por exemplo, Segurança da Informação ou Bancos de Dados) e selecione a banca do seu concurso-alvo.</li>
          <li style="margin-bottom:10px;"><strong>Formule a resposta mentalmente antes de virar o cartão (10 min):</strong> leia o enunciado, decida se o item está certo ou errado (ou qual é a regra exata) e só então confira o gabarito comentado e o macete.</li>
          <li style="margin-bottom:10px;"><strong>Classifique com honestidade (3 min):</strong> marque &ldquo;Errei&rdquo; ou &ldquo;Difícil&rdquo; sempre que hesitar; isso garante que o conceito reapareça no momento certo.</li>
          <li><strong>Feche o ciclo com teoria e simulado (2 min):</strong> nos temas em que errar mais de dois cartões seguidos, abra o caderno teórico correspondente ou resolva o mini-simulado comentado para consolidar o raciocínio.</li>
        </ol>
      </section>

      <section style="margin:0 0 28px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">Perguntas frequentes sobre os Flashcards de TI</h2>
        <p style="margin:0 0 10px;color:#cbd5e1;"><strong>Preciso criar conta para usar?</strong> Não. O progresso fica salvo automaticamente no seu navegador (LocalStorage). Criar conta com Google é opcional e serve para sincronizar estatísticas e cartões próprios entre celular e computador.</p>
        <p style="margin:0 0 10px;color:#cbd5e1;"><strong>Os flashcards substituem questões de prova?</strong> Não. Eles atuam em conjunto: as questões de prova treinam interpretação de banca, enquanto os flashcards SRS mantêm vivas na memória as regras, exceções e sintaxes até o dia da avaliação.</p>
        <p style="margin:0;color:#cbd5e1;"><strong>Como continuar o estudo após a sessão?</strong> Combine esta revisão com o <a href="/simulados/" style="color:#818cf8;">mini-simulado comentado de TI</a>, os <a href="/guias/" style="color:#818cf8;">cadernos teóricos</a>, o <a href="/digitacao" style="color:#818cf8;">treino de digitação de código</a> e o radar de <a href="/concursos-abertos/" style="color:#818cf8;">concursos de TI abertos e previstos</a>.</p>
      </section>
    `,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Flashcards de TI com Repetição Espaçada (SRS)',
      url: `${SITE_URL}/flashcards`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      inLanguage: 'pt-BR',
      isAccessibleForFree: true,
      description:
        'Ferramenta gratuita de flashcards de TI com repetição espaçada (SRS) para concursos públicos FGV, Cebraspe e Cesgranrio.',
    },
  },
  {
    outputFile: 'digitacao.html',
    urlPath: '/digitacao',
    title: 'Treinar Digitando Código e Conceitos para Concursos TI',
    description:
      'Pratique digitação técnica em Java, Python, SQL, Linux e termos de concursos de TI para ganhar velocidade e memorizar junto com flashcards SRS.',
    keywords:
      'treino de digitação código, SQL Java Python concursos TI, memorização ativa programação, comandos Linux Docker',
    robots: 'index, follow',
    stripAdSense: false,
    heading: 'Treinar Digitando Código e Conceitos para Concursos de TI',
    lead:
      'A arena de digitação ativa do Flash Concurso TI ajuda você a fixar sintaxe de Python, Java, SQL, JavaScript, comandos Linux/Docker e definições de editais sem depender de autocomplete — exatamente como exigido em provas objetivas e discursivas.',
    primaryHref: '/flashcards',
    primaryLabel: 'Praticar Flashcards',
    bodyHtml: `
      <section style="margin:0 0 28px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">Por que digitar código sem autocomplete melhora sua nota em concursos</h2>
        <p style="margin:0 0 12px;color:#cbd5e1;">
          No trabalho diário de desenvolvimento, editores modernos completam nomes de métodos, fecham parênteses e apontam erros de compilação em tempo real. Na prova de concurso — seja em questões de múltipla escolha da FGV, itens Certo/Errado do Cebraspe ou questões discursivas do TCU e tribunais — você conta apenas com a sua leitura atenta e memória sintática.
        </p>
        <p style="margin:0;color:#cbd5e1;">
          Quando você digita conscientemente uma consulta SQL com <code>GROUP BY</code> e <code>HAVING</code>, um bloco <code>try/except</code> em Python ou anotações JPA/Spring em Java, ativa memória motora e atenção fina a detalhes que passam despercebidos na leitura passiva: ordem das cláusulas, pontuação, tipos de retorno, nomes de bibliotecas e flags de comandos.
        </p>
      </section>

      <section style="margin:0 0 28px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">O que você encontra nos modos de treino técnico</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#38bdf8;margin:0 0 6px;">SQL &amp; Modelagem Relacional</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">Pratique consultas com <code>INNER/LEFT JOIN</code>, <code>GROUP BY</code>, <code>HAVING</code>, subconsultas, CTEs (<code>WITH</code>), transações (<code>COMMIT/ROLLBACK</code>) e DDL/DML cobrados em provas de banco de dados.</p>
          </div>
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#38bdf8;margin:0 0 6px;">Python, Java &amp; JavaScript/TypeScript</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">Fixe estruturas de dados (<code>list</code>, <code>dict</code>, <code>set</code>, <code>List/Set/Map</code>), compreensão de listas, tratamento de exceções, orientação a objetos, streams e tipagem.</p>
          </div>
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#38bdf8;margin:0 0 6px;">Linux, Docker &amp; Redes</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">Memorize comandos essenciais de shell, permissões (<code>chmod</code>, <code>chown</code>), processos, Dockerfile, <code>docker compose</code>, <code>kubectl</code> e utilitários de diagnóstico de rede.</p>
          </div>
          <div style="padding:14px;border-radius:12px;background:#020617;border:1px solid #1e293b;">
            <h3 style="font-size:15px;color:#38bdf8;margin:0 0 6px;">Frases-Chave de Normas e Governança</h3>
            <p style="font-size:13px;color:#94a3b8;margin:0;">Reescreva definições literais de LGPD, ISO/IEC 27002:2022, ITIL 4 e COBIT 2019 para fixar a terminologia exata usada nos enunciados de banca.</p>
          </div>
        </div>
      </section>

      <section style="margin:0 0 28px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">Armadilhas clássicas de código em provas de concurso</h2>
        <ul style="margin:0;padding-left:20px;color:#cbd5e1;">
          <li style="margin-bottom:8px;"><strong>Ordem lógica do SQL:</strong> lembrar que <code>WHERE</code> filtra linhas antes do agrupamento, enquanto <code>HAVING</code> filtra grupos após o <code>GROUP BY</code>, e que funções de agregação não vão direto no <code>WHERE</code>.</li>
          <li style="margin-bottom:8px;"><strong>Mutabilidade e coleções em Python e Java:</strong> diferenciar tuplas (imutáveis) de listas em Python, e distinguir <code>List</code> (aceita duplicatas), <code>Set</code> (sem duplicatas) e <code>Map</code> (chave-valor) em Java.</li>
          <li style="margin-bottom:8px;"><strong>Indentação e escopo:</strong> em Python, a indentação define o bloco lógico; uma linha fora do recuo muda totalmente a saída rastreada pela questão.</li>
          <li><strong>Treino recomendado (15 minutos/dia):</strong> faça 5 minutos de digitação de código priorizando precisão acima de 95% (não apenas velocidade em PPM) e, em seguida, 15 minutos nos <a href="/flashcards" style="color:#818cf8;">flashcards SRS</a> ou no <a href="/simulados/" style="color:#818cf8;">mini-simulado comentado</a>.</li>
        </ul>
      </section>

      <section style="margin:0;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:21px;color:#ffffff;margin:0 0 12px;">Continue estudando a base teórica</h2>
        <p style="margin:0;color:#cbd5e1;">
          Aprofunde os conceitos praticados aqui nos artigos de <a href="/blog/python-list-dict-try-except/" style="color:#818cf8;">Python (list, dict e try/except)</a>, <a href="/blog/list-vs-set-vs-map-java/" style="color:#818cf8;">List vs Set vs Map em Java</a>, <a href="/blog/docker-compose-yml-containers-principais-comandos/" style="color:#818cf8;">Docker Compose e contêineres</a> e no <a href="/analise-provas/" style="color:#818cf8;">comparativo de bancas FGV, Cebraspe e Cesgranrio</a>.
        </p>
      </section>
    `,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Treino de Digitação de Código e Conceitos para Concursos TI',
      url: `${SITE_URL}/digitacao`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      inLanguage: 'pt-BR',
      isAccessibleForFree: true,
      description:
        'Arena gratuita de digitação técnica em Java, Python, SQL, Linux e termos de editais de Tecnologia da Informação.',
    },
  },
  {
    outputFile: 'preparatorios.html',
    urlPath: '/preparatorios',
    title: 'Referência de Materiais e Cursos Preparatórios de TI | Flash Concurso TI',
    description:
      'Página auxiliar de referência sobre como combinar estudo teórico (PDFs, videoaulas e bancos de questões) com revisão ativa em flashcards SRS.',
    keywords: 'cursos preparatórios TI, estudo para concursos TI, flashcards SRS',
    robots: 'noindex, follow',
    stripAdSense: true,
    heading: 'Referência de Materiais e Preparatórios para Concursos de TI',
    lead:
      'Página auxiliar informativa (fora da indexação principal enquanto passa por reformulação editorial). Use este guia apenas como referência geral de como combinar teoria base com revisão ativa diária.',
    primaryHref: '/simulados/',
    primaryLabel: 'Ir para o Simulado de TI',
    bodyHtml: `
      <section style="margin:0 0 24px;padding:22px;border-radius:16px;background:#0f172a;border:1px solid #1e293b;">
        <h2 style="font-size:20px;color:#ffffff;margin:0 0 10px;">Como combinar teoria base com revisão ativa</h2>
        <p style="margin:0 0 12px;color:#cbd5e1;">
          Independentemente do material teórico escolhido (documentação oficial das normas, bibliografia universitária, PDFs ou videoaulas), o fator decisivo em concursos de TI é revisar ativamente o conteúdo com repetição espaçada e resolver questões comentadas da banca organizadora.
        </p>
        <p style="margin:0;color:#cbd5e1;">
          Recomendamos iniciar gratuitamente pelos recursos editoriais do site: <a href="/concursos-abertos/" style="color:#818cf8;">Concursos Abertos de TI</a>, <a href="/simulados/" style="color:#818cf8;">Simulado Comentado de TI</a>, <a href="/analise-provas/" style="color:#818cf8;">Análise de Provas</a>, <a href="/guias/" style="color:#818cf8;">Cadernos Teóricos</a> e <a href="/flashcards" style="color:#818cf8;">Flashcards SRS</a>.
        </p>
      </section>
    `,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Referência de Materiais e Cursos Preparatórios de TI',
      url: `${SITE_URL}/preparatorios`,
      inLanguage: 'pt-BR',
      description:
        'Página auxiliar de referência sobre como combinar estudo teórico com revisão ativa em flashcards SRS.',
    },
  },
];

function stripAdSenseTags(html) {
  let out = html;
  out = out.replace(
    /\s*<!--\s*Google AdSense[^>]*-->\s*/gi,
    '\n    <!-- Página auxiliar sem veiculação de anúncios AdSense -->\n    '
  );
  out = out.replace(
    /\s*<meta\s+name="google-adsense-account"[^>]*>\s*/gi,
    '\n'
  );
  out = out.replace(
    /\s*<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>\s*/gi,
    '\n'
  );
  return out;
}

function buildRouteHtml(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.urlPath}`;
  const robotsValue = route.robots || 'index, follow';
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(route.title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(route.description)}" />`
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeAttr(route.keywords)}" />`
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeAttr(robotsValue)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`
  );
  html = html.replace(
    /<meta property="og:image:alt" content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
  );

  if (route.stripAdSense) {
    html = stripAdSenseTags(html);
  }

  // Substitui o JSON-LD da Home pelo JSON-LD específico da rota
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${JSON.stringify(route.jsonLd, null, 2)}\n    </script>`
  );

  // Substitui o fallback inicial dentro de <div id="root">...</div> pelo conteúdo próprio da rota
  const rootStart = html.indexOf('<div id="root">');
  if (rootStart === -1) {
    throw new Error('Não foi possível localizar <div id="root"> em dist/index.html');
  }
  const rootEndMarker = '</div> <!-- #root -->';
  const rootEndIdx = html.indexOf(rootEndMarker, rootStart);
  let tailStart = -1;
  if (rootEndIdx !== -1) {
    tailStart = rootEndIdx + rootEndMarker.length;
  } else {
    const fallbackCandidates = [
      html.indexOf('<noscript', rootStart),
      html.indexOf('<script', rootStart),
      html.indexOf('</body>', rootStart),
    ].filter((idx) => idx !== -1);
    tailStart = fallbackCandidates.length > 0 ? Math.min(...fallbackCandidates) : -1;
  }
  if (tailStart === -1) {
    throw new Error('Não foi possível localizar o fim de <div id="root"> em dist/index.html');
  }
  const routeRootHtml = renderFallbackShell({
    heading: route.heading,
    lead: route.lead,
    bodyHtml: route.bodyHtml,
    primaryHref: route.primaryHref,
    primaryLabel: route.primaryLabel,
    activePath: route.urlPath,
  });

  html = `${html.slice(0, rootStart)}${routeRootHtml} <!-- #root -->${html.slice(tailStart)}`;
  return html;
}

function main() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error('dist/index.html não encontrado. Execute vite build antes de prerenderizar rotas SPA.');
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

  for (const route of SPA_ROUTES) {
    const outPath = path.join(DIST_DIR, route.outputFile);
    const routeHtml = buildRouteHtml(baseHtml, route);
    fs.writeFileSync(outPath, routeHtml, 'utf8');
    console.log(
      `[prerender-spa-routes] Gerado ${route.outputFile} -> ${SITE_URL}${route.urlPath} (robots=${route.robots}, adSense=${route.stripAdSense ? 'removed' : 'enabled'})`
    );
  }
}

main();
