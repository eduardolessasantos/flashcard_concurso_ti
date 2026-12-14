import fs from 'node:fs';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public/assets/gifs');
const TMP_ROOT = '/tmp/flashconcursoti_java_gifs';
const W = 840;
const H = 460;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.rmSync(TMP_ROOT, { recursive: true, force: true });
fs.mkdirSync(TMP_ROOT, { recursive: true });

const SANS = 'Liberation-Sans';
const SANS_BOLD = 'Liberation-Sans-Bold';
const MONO = 'JetBrains-Mono-Regular';
const MONO_SEMI = 'JetBrains-Mono-SemiBold';
const MONO_BOLD = 'JetBrains-Mono-Bold';

function esc(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

class MvgCanvas {
  constructor() {
    this.cmds = ['text-antialias 1'];
  }

  rect(x, y, w, h, { fill = 'none', stroke = 'none', strokeWidth = 1, r = 0 } = {}) {
    this.cmds.push(`fill '${fill}'`);
    this.cmds.push(`stroke '${stroke}'`);
    this.cmds.push(`stroke-width ${strokeWidth}`);
    if (r > 0) {
      this.cmds.push(
        `roundrectangle ${x.toFixed(1)},${y.toFixed(1)} ${(x + w).toFixed(1)},${(y + h).toFixed(1)} ${r},${r}`
      );
    } else {
      this.cmds.push(
        `rectangle ${x.toFixed(1)},${y.toFixed(1)} ${(x + w).toFixed(1)},${(y + h).toFixed(1)}`
      );
    }
  }

  line(x1, y1, x2, y2, { stroke = '#94A3B8', strokeWidth = 2.5 } = {}) {
    this.cmds.push("fill 'none'");
    this.cmds.push(`stroke '${stroke}'`);
    this.cmds.push(`stroke-width ${strokeWidth}`);
    this.cmds.push(`line ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`);
  }

  arrow(x1, y1, x2, y2, { stroke = '#2563EB', strokeWidth = 3, head = 8 } = {}) {
    this.line(x1, y1, x2, y2, { stroke, strokeWidth });
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const ax1 = x2 - head * Math.cos(angle - Math.PI / 6);
    const ay1 = y2 - head * Math.sin(angle - Math.PI / 6);
    const ax2 = x2 - head * Math.cos(angle + Math.PI / 6);
    const ay2 = y2 - head * Math.sin(angle + Math.PI / 6);
    this.cmds.push(`fill '${stroke}'`);
    this.cmds.push("stroke 'none'");
    this.cmds.push(
      `polygon ${x2.toFixed(1)},${y2.toFixed(1)} ${ax1.toFixed(1)},${ay1.toFixed(1)} ${ax2.toFixed(1)},${ay2.toFixed(1)}`
    );
  }

  text(x, y, str, { font = SANS, size = 14, fill = '#0F172A', align = 'left' } = {}) {
    this.cmds.push(`font '${font}'`);
    this.cmds.push(`font-size ${size}`);
    this.cmds.push(`fill '${fill}'`);
    this.cmds.push("stroke 'none'");
    if (align === 'center') {
      this.cmds.push('gravity North');
      const dx = x - W / 2;
      this.cmds.push(`text ${dx.toFixed(1)},${(y - size * 0.85).toFixed(1)} '${esc(str)}'`);
      this.cmds.push('gravity NorthWest');
    } else if (align === 'right') {
      this.cmds.push('gravity NorthEast');
      const dx = W - x;
      this.cmds.push(`text ${dx.toFixed(1)},${(y - size * 0.85).toFixed(1)} '${esc(str)}'`);
      this.cmds.push('gravity NorthWest');
    } else {
      this.cmds.push('gravity NorthWest');
      this.cmds.push(`text ${x.toFixed(1)},${(y - size * 0.85).toFixed(1)} '${esc(str)}'`);
    }
  }

  header(title, badgeText, badgeBg = '#2563EB') {
    this.rect(0, 0, W, H, { fill: '#F8FAFC' });
    this.rect(14, 14, W - 28, H - 28, { fill: '#FFFFFF', stroke: '#E2E8F0', strokeWidth: 2, r: 16 });
    this.rect(14, 14, W - 28, 56, { fill: '#1E3A8A', r: 16 });
    this.rect(14, 52, W - 28, 18, { fill: '#1E3A8A' });
    this.text(34, 49, title, { font: SANS_BOLD, size: 16.5, fill: '#FFFFFF' });
    const bw = Math.max(166, badgeText.length * 8.6 + 24);
    this.rect(W - 30 - bw, 27, bw, 30, { fill: badgeBg, stroke: '#93C5FD', strokeWidth: 1.2, r: 10 });
    this.text(W - 30 - bw / 2, 47, badgeText, { font: MONO_BOLD, size: 11.5, fill: '#FFFFFF', align: 'center' });
  }

  footerBar(text, bg = '#EFF6FF', border = '#BFDBFE', color = '#1E3A8A') {
    this.rect(30, H - 68, W - 60, 40, { fill: bg, stroke: border, strokeWidth: 1.5, r: 10 });
    this.text(W / 2, H - 43, text, { font: SANS_BOLD, size: 12.8, fill: color, align: 'center' });
  }

  toString() {
    return this.cmds.join('\n');
  }
}

async function renderGif(name, totalFrames, fps, drawFrameFn) {
  const dir = path.join(TMP_ROOT, name);
  fs.mkdirSync(dir, { recursive: true });

  const jobs = [];
  for (let i = 0; i < totalFrames; i++) {
    const c = new MvgCanvas();
    drawFrameFn(c, i, totalFrames);
    const pngPath = path.join(dir, `f_${String(i).padStart(4, '0')}.png`);
    jobs.push({ mvg: c.toString(), pngPath });
  }

  const BATCH = 8;
  for (let i = 0; i < jobs.length; i += BATCH) {
    const slice = jobs.slice(i, i + BATCH);
    await Promise.all(
      slice.map(({ mvg, pngPath }) =>
        execFileAsync('convert', ['-size', `${W}x${H}`, 'xc:#F8FAFC', '-draw', mvg, pngPath])
      )
    );
  }

  const palettePath = path.join(dir, 'palette.png');
  const outGif = path.join(OUT_DIR, `${name}.gif`);
  const inputPattern = path.join(dir, 'f_%04d.png');

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-framerate',
      String(fps),
      '-i',
      inputPattern,
      '-vf',
      'palettegen=max_colors=256:stats_mode=full',
      palettePath,
    ],
    { stdio: 'ignore' }
  );

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-framerate',
      String(fps),
      '-i',
      inputPattern,
      '-i',
      palettePath,
      '-lavfi',
      'paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle',
      '-loop',
      '0',
      outGif,
    ],
    { stdio: 'ignore' }
  );

  const kb = (fs.statSync(outGif).size / 1024).toFixed(1);
  console.log(`Generated ${outGif} (${totalFrames} frames @ ${fps}fps, ${kb} KB)`);
}

// =========================================================================
// 1. JAVA MAVEN STRUCTURE, POM.XML & LAYERED ARCHITECTURE (Cliente, Item, Pedido)
// =========================================================================
function drawJavaMavenStructure(c, frame, total) {
  const stageLen = total / 4;
  const stage = Math.min(3, Math.floor(frame / stageLen));
  const localT = (frame - stage * stageLen) / stageLen;

  const badges = [
    '1/4 POM.XML & BUILD',
    '2/4 FLUXO EM CAMADAS',
    '3/4 MODELO & DTO',
    '4/4 CONFIG & TESTES',
  ];
  const badgeColors = ['#EA580C', '#2563EB', '#16A34A', '#7C3AED'];
  c.header('Java + Maven · Estrutura de Pastas, pom.xml e Camadas', badges[stage], badgeColors[stage]);

  // Left Panel: Maven Directory Tree (x: 30..340, y: 84..376)
  c.rect(30, 84, 306, 292, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
  c.text(46, 107, 'loja-api/ (Estrutura Padrão Maven)', { font: MONO_BOLD, size: 11.2, fill: '#93C5FD' });
  c.line(30, 117, 336, 117, { stroke: '#1E293B', strokeWidth: 1.5 });

  const treeLines = [
    { text: '|-- pom.xml (GAV + deps)', group: 0 },
    { text: '|-- src/main/java/br/gov/loja/', group: -1 },
    { text: '|   |-- controller/ (REST)', group: 1 },
    { text: '|   |-- service/    (Regras)', group: 1 },
    { text: '|   |-- repository/ (JPA)', group: 1 },
    { text: '|   |-- model/ (Cliente,Pedido,Item)', group: 2 },
    { text: '|   |-- dto/   (Request/Response)', group: 2 },
    { text: '|-- src/main/resources/', group: 3 },
    { text: '|   |-- application.yml', group: 3 },
    { text: '|-- src/test/java/ (JUnit)', group: 3 },
    { text: '|-- target/ (build .jar)', group: 0 },
  ];

  for (let i = 0; i < treeLines.length; i++) {
    const item = treeLines[i];
    const y = 136 + i * 22;
    const isHi = item.group === stage;
    if (isHi) {
      c.rect(38, y - 14, 290, 20, { fill: badgeColors[stage], r: 5 });
    }
    c.text(44, y + 1, item.text, {
      font: isHi ? MONO_BOLD : MONO,
      size: 10.3,
      fill: isHi ? '#FFFFFF' : '#CBD5E1',
    });
  }

  // Right Panel (x: 354..810, y: 84..376)
  const rx = 354;
  const rw = 456;
  c.rect(rx, 84, rw, 292, { fill: '#F8FAFC', stroke: '#CBD5E1', strokeWidth: 1.8, r: 12 });

  if (stage === 0) {
    // Stage 1: pom.xml + Maven Build Lifecycle
    c.text(rx + 18, 110, 'Função do pom.xml (Project Object Model)', { font: SANS_BOLD, size: 14, fill: '#EA580C' });

    const boxes = [
      { title: 'Coordenadas GAV', body: 'groupId · artifactId · version', bg: '#FFF7ED', border: '#EA580C' },
      { title: '<dependencies> + Scopes', body: 'compile · test · provided · runtime', bg: '#EFF6FF', border: '#2563EB' },
      { title: '<parent> e <build>', body: 'Herança Spring Boot + plugins', bg: '#F0FDF4', border: '#16A34A' },
    ];
    for (let i = 0; i < boxes.length; i++) {
      const by = 124 + i * 52;
      c.rect(rx + 18, by, rw - 36, 44, { fill: boxes[i].bg, stroke: boxes[i].border, strokeWidth: 1.6, r: 8 });
      c.text(rx + 32, by + 19, boxes[i].title, { font: SANS_BOLD, size: 12, fill: '#0F172A' });
      c.text(rx + 32, by + 36, boxes[i].body, { font: MONO_SEMI, size: 10.8, fill: '#334155' });
    }

    // Lifecycle strip
    c.text(rx + 18, 299, 'Ciclo de Vida Padrão Maven (mvn package):', { font: SANS_BOLD, size: 11.5, fill: '#1E3A8A' });
    const phases = ['validate', 'compile', 'test', 'package', 'install'];
    const activePhase = Math.min(4, Math.floor(localT * 5));
    for (let pi = 0; pi < phases.length; pi++) {
      const px = rx + 18 + pi * 86;
      const on = pi <= activePhase;
      c.rect(px, 312, 76, 30, {
        fill: on ? '#EA580C' : '#FFFFFF',
        stroke: '#EA580C',
        strokeWidth: 1.5,
        r: 7,
      });
      c.text(px + 38, 331, phases[pi], {
        font: MONO_BOLD,
        size: 10,
        fill: on ? '#FFFFFF' : '#9A3412',
        align: 'center',
      });
      if (pi < phases.length - 1) {
        c.arrow(px + 77, 327, px + 85, 327, { stroke: '#EA580C', strokeWidth: 2, head: 5 });
      }
    }
    c.text(rx + 18, 362, 'Resultado: artefato compilado salvo em target/ (nunca sobe no Git!)', {
      font: SANS_BOLD,
      size: 10.8,
      fill: '#9A3412',
    });
  } else if (stage === 1) {
    // Stage 2: Layered flow for POST /api/pedidos
    c.text(rx + 18, 110, 'Fluxo em Camadas · POST /api/pedidos', { font: SANS_BOLD, size: 14, fill: '#1E3A8A' });

    const activeLayer = Math.min(3, Math.floor(localT * 4));
    const layers = [
      {
        name: '1. PedidoController (controller/)',
        desc: 'Recebe JSON (PedidoRequestDTO) e valida entrada',
        col: '#2563EB',
        bg: '#EFF6FF',
      },
      {
        name: '2. PedidoService (service/)',
        desc: 'Regra de negócio: valida Cliente + calcula total dos Itens',
        col: '#7C3AED',
        bg: '#F5F3FF',
      },
      {
        name: '3. PedidoRepository (repository/)',
        desc: 'Persiste entidade Pedido e Itens via Spring Data JPA',
        col: '#16A34A',
        bg: '#F0FDF4',
      },
      {
        name: '4. Banco de Dados Relacional (SQL)',
        desc: 'Grava tb_cliente, tb_pedido e tb_item com FK íntegra',
        col: '#0F172A',
        bg: '#F1F5F9',
      },
    ];

    for (let i = 0; i < layers.length; i++) {
      const ly = 124 + i * 62;
      const hi = i === activeLayer;
      c.rect(rx + 18, ly, rw - 36, 48, {
        fill: hi ? layers[i].col : layers[i].bg,
        stroke: layers[i].col,
        strokeWidth: hi ? 2.5 : 1.5,
        r: 9,
      });
      c.text(rx + 32, ly + 20, layers[i].name, {
        font: SANS_BOLD,
        size: 12.2,
        fill: hi ? '#FFFFFF' : layers[i].col,
      });
      c.text(rx + 32, ly + 39, layers[i].desc, {
        font: SANS,
        size: 11,
        fill: hi ? '#E2E8F0' : '#334155',
      });
      if (i < layers.length - 1) {
        c.arrow(rx + rw / 2, ly + 49, rx + rw / 2, ly + 60, { stroke: '#2563EB', strokeWidth: 2.5, head: 6 });
      }
    }
  } else if (stage === 2) {
    // Stage 3: Domain model Cliente -> Pedido -> Item + DTO isolation
    c.text(rx + 18, 110, 'Pacote model/ (Entidades) vs dto/ (Contratos)', { font: SANS_BOLD, size: 14, fill: '#15803D' });

    const ents = [
      { x: rx + 18, name: 'Cliente', fields: ['id (PK)', 'nome', 'cpf (unique)'], col: '#1E3A8A', bg: '#EFF6FF' },
      { x: rx + 166, name: 'Pedido', fields: ['id (PK)', 'data, status', 'cliente_id (FK)'], col: '#16A34A', bg: '#F0FDF4' },
      { x: rx + 314, name: 'Item', fields: ['id (PK)', 'produto, qtd', 'pedido_id (FK)'], col: '#EA580C', bg: '#FFF7ED' },
    ];

    for (let i = 0; i < ents.length; i++) {
      const e = ents[i];
      c.rect(e.x, 128, 124, 112, { fill: e.bg, stroke: e.col, strokeWidth: 2, r: 9 });
      c.rect(e.x, 128, 124, 28, { fill: e.col, r: 9 });
      c.rect(e.x, 146, 124, 10, { fill: e.col });
      c.text(e.x + 62, 147, e.name, { font: SANS_BOLD, size: 12.5, fill: '#FFFFFF', align: 'center' });
      for (let fi = 0; fi < e.fields.length; fi++) {
        c.text(e.x + 10, 178 + fi * 20, e.fields[fi], { font: MONO_SEMI, size: 10, fill: '#1E293B' });
      }
    }

    // Cardinality arrows 1:N
    c.arrow(rx + 143, 184, rx + 164, 184, { stroke: '#1E3A8A', strokeWidth: 2.5, head: 6 });
    c.text(rx + 153, 175, '1:N', { font: MONO_BOLD, size: 9.5, fill: '#1E3A8A', align: 'center' });
    c.arrow(rx + 291, 184, rx + 312, 184, { stroke: '#16A34A', strokeWidth: 2.5, head: 6 });
    c.text(rx + 301, 175, '1:N', { font: MONO_BOLD, size: 9.5, fill: '#16A34A', align: 'center' });

    // DTO isolation callout
    c.rect(rx + 18, 258, rw - 36, 102, { fill: '#FFFFFF', stroke: '#16A34A', strokeWidth: 1.8, r: 10 });
    c.text(rx + 32, 281, 'Por que separar model/ de dto/?', { font: SANS_BOLD, size: 12.5, fill: '#166534' });
    c.text(rx + 32, 304, '• model/ representa tabelas do banco (Cliente, Pedido, Item).', { font: SANS, size: 11.2, fill: '#334155' });
    c.text(rx + 32, 325, '• dto/ define o JSON trafegado na API (evita expor senha/CPF', { font: SANS, size: 11.2, fill: '#334155' });
    c.text(rx + 32, 345, '  e evita loop infinito na serialização bidirecional!).', { font: SANS, size: 11.2, fill: '#334155' });
  } else {
    // Stage 4: resources/ + test/ + exception/
    c.text(rx + 18, 110, 'Recursos, Testes Automatizados e Qualidade', { font: SANS_BOLD, size: 14, fill: '#6D28D9' });

    const cards = [
      {
        title: 'src/main/resources/application.yml',
        desc: 'Configurações externas (porta, URL do banco, perfis dev/prod) e scripts SQL Flyway/Liquibase.',
        bg: '#F5F3FF',
        border: '#7C3AED',
      },
      {
        title: 'src/test/java/ (JUnit 5 + Mockito)',
        desc: 'Espelha os pacotes de src/main/java para testar PedidoService e ClienteController (scope: test).',
        bg: '#EFF6FF',
        border: '#2563EB',
      },
      {
        title: 'config/ e exception/ (@ControllerAdvice)',
        desc: 'Centraliza segurança (CORS/JWT) e converte erros de negócio em respostas HTTP 400/404 padronizadas.',
        bg: '#FEF3C7',
        border: '#D97706',
      },
    ];

    for (let i = 0; i < cards.length; i++) {
      const cy = 128 + i * 80;
      c.rect(rx + 18, cy, rw - 36, 68, { fill: cards[i].bg, stroke: cards[i].border, strokeWidth: 1.8, r: 10 });
      c.text(rx + 32, cy + 23, cards[i].title, { font: MONO_BOLD, size: 11.2, fill: '#0F172A' });
      const words = cards[i].desc;
      // Split into 2 crisp lines
      const cut = words.lastIndexOf(' ', 56);
      c.text(rx + 32, cy + 43, words.slice(0, cut), { font: SANS, size: 11, fill: '#334155' });
      c.text(rx + 32, cy + 58, words.slice(cut + 1), { font: SANS, size: 11, fill: '#334155' });
    }
  }

  const footers = [
    'pom.xml centraliza dependências e build; o Maven baixa JARs e empacota tudo na pasta target/.',
    'Separação de responsabilidades: Controller recebe HTTP, Service aplica regras, Repository fala com o banco.',
    'Domínio Cliente → Pedido → Item fica em model/; contratos de API ficam em dto/ para segurança e desacoplamento.',
    'src/main/resources guarda configs (application.yml); src/test/java guarda testes (nunca vão no .jar final!).',
  ];
  c.footerBar(footers[stage], '#EFF6FF', '#BFDBFE', '#1E3A8A');
}

// =========================================================================
// 2. JAVA ANNOTATIONS & CRUD IMPACTS (Cliente, Item, Pedido)
// =========================================================================
function drawJavaAnnotationsCrud(c, frame, total) {
  const stageLen = total / 4;
  const stage = Math.min(3, Math.floor(frame / stageLen));

  const stages = [
    {
      badge: '1/4 CREATE (INSERT)',
      badgeBg: '#16A34A',
      accent: '#16A34A',
      soft: '#F0FDF4',
      http: 'POST /api/pedidos',
      annotations: [
        '@RestController + @PostMapping',
        '@Valid (@NotNull, @Positive no DTO)',
        '@Transactional (garante atomicidade)',
        '@Entity + @GeneratedValue(IDENTITY)',
        '@OneToMany(cascade = CascadeType.ALL)',
      ],
      sqlTitle: 'Impacto no Banco (SQL gerado pelo JPA):',
      sqlLines: [
        'BEGIN TRANSACTION;',
        'INSERT INTO tb_pedido (cliente_id, total) VALUES (7, 450.00);',
        'INSERT INTO tb_item (pedido_id, produto, qtd) VALUES (10, "SSD", 2);',
        'COMMIT;  -- Salva Pedido + Itens de uma vez!',
      ],
      alert: 'Se @Valid falhar no DTO -> retorna HTTP 400 ANTES de abrir transação no banco!',
      footer: 'CREATE: @Valid barra dados inválidos; @OneToMany(cascade=ALL) persiste Pedido e Itens juntos.',
    },
    {
      badge: '2/4 READ (SELECT)',
      badgeBg: '#2563EB',
      accent: '#2563EB',
      soft: '#EFF6FF',
      http: 'GET /api/pedidos/10',
      annotations: [
        '@GetMapping("/{id}") + @PathVariable',
        '@Transactional(readOnly = true)',
        '@ManyToOne -> padrão EAGER (carrega Cliente)',
        '@OneToMany -> padrão LAZY (Itens sob demanda)',
        '@Query("... JOIN FETCH p.itens")',
      ],
      sqlTitle: 'Impacto no Banco (EAGER vs LAZY):',
      sqlLines: [
        '-- 1) Busca Pedido + Cliente (EAGER automático):',
        'SELECT p.*, c.* FROM tb_pedido p JOIN tb_cliente c ON ...;',
        '-- 2) Itens só vêm se acessados na sessão (LAZY):',
        'SELECT * FROM tb_item WHERE pedido_id = 10; -- Evita N+1!',
      ],
      alert: 'Pegadinha de prova: acessar coleção LAZY fora da sessão dispara LazyInitializationException!',
      footer: 'READ: *ToOne tem padrão EAGER e *ToMany tem padrão LAZY — campeã de pegadinhas em FGV e Cebraspe!',
    },
    {
      badge: '3/4 UPDATE & ROLLBACK',
      badgeBg: '#EA580C',
      accent: '#EA580C',
      soft: '#FFF7ED',
      http: 'PUT /api/pedidos/10',
      annotations: [
        '@PutMapping("/{id}") + @RequestBody',
        '@Transactional (dirty checking automático)',
        'orphanRemoval = true (em Pedido -> itens)',
        'RuntimeException (Unchecked) -> ROLLBACK!',
        'Checked Exception -> NÃO faz rollback padrão!',
      ],
      sqlTitle: 'Impacto no Banco (Dirty Checking + Rollback):',
      sqlLines: [
        'UPDATE tb_pedido SET status = "PAGO" WHERE id = 10;',
        'DELETE FROM tb_item WHERE id = 99; -- orphanRemoval=true!',
        '-- Se faltar estoque e lançar RuntimeException:',
        'ROLLBACK; -- Desfaz UPDATE e DELETE atomicamente!',
      ],
      alert: 'Para rollback em Checked Exception (ex.: IOException), use @Transactional(rollbackFor = Exception.class).',
      footer: 'UPDATE: orphanRemoval=true apaga Item removido da lista; @Transactional reverte tudo em RuntimeException.',
    },
    {
      badge: '4/4 DELETE (CASCADE)',
      badgeBg: '#DC2626',
      accent: '#DC2626',
      soft: '#FEF2F2',
      http: 'DELETE /api/pedidos/10',
      annotations: [
        '@DeleteMapping("/{id}") -> HTTP 204',
        '@Transactional (exclusão atômica)',
        'Pedido -> @OneToMany(cascade = REMOVE / ALL)',
        'Pedido -> @ManyToOne (SEM cascade para Cliente!)',
        '@Column(nullable = false) preserva integridade FK',
      ],
      sqlTitle: 'Impacto no Banco (Exclusão em Cascata Segura):',
      sqlLines: [
        'BEGIN TRANSACTION;',
        'DELETE FROM tb_item WHERE pedido_id = 10;  -- Cascade REMOVE',
        'DELETE FROM tb_pedido WHERE id = 10;',
        'COMMIT; -- Cliente #7 permanece intacto na tb_cliente!',
      ],
      alert: 'ERRO GRAVE em prova: colocar CascadeType.REMOVE no @ManyToOne apagaria o Cliente ao deletar 1 Pedido!',
      footer: 'DELETE: cascade em Pedido→Item apaga filhos órfãos; nunca coloque CascadeType.REMOVE apontando para Cliente!',
    },
  ];

  const st = stages[stage];
  c.header('Java · Annotations (Spring + JPA) e Impactos no CRUD', st.badge, st.badgeBg);

  // Top Operation Strip (x: 30..810, y: 82..120)
  c.rect(30, 82, 780, 38, { fill: st.soft, stroke: st.accent, strokeWidth: 1.8, r: 10 });
  c.text(48, 106, `Operação: ${st.http}`, { font: MONO_BOLD, size: 12.8, fill: st.accent });
  c.text(792, 106, 'Domínio: Cliente (1) → Pedido (N) → Item (N)', {
    font: SANS_BOLD,
    size: 11.8,
    fill: '#1E3A8A',
    align: 'right',
  });

  // Left Card: Active Annotations (x: 30..366, y: 132..376)
  c.rect(30, 132, 336, 244, { fill: '#FFFFFF', stroke: '#CBD5E1', strokeWidth: 1.8, r: 12 });
  c.rect(30, 132, 336, 32, { fill: st.accent, r: 12 });
  c.rect(30, 152, 336, 12, { fill: st.accent });
  c.text(198, 153, 'Annotations Atuando na Requisição', {
    font: SANS_BOLD,
    size: 12,
    fill: '#FFFFFF',
    align: 'center',
  });

  for (let i = 0; i < st.annotations.length; i++) {
    const ay = 174 + i * 38;
    c.rect(42, ay, 312, 30, { fill: st.soft, stroke: st.accent, strokeWidth: 1.2, r: 7 });
    c.text(52, ay + 19, st.annotations[i], { font: MONO_SEMI, size: 10.2, fill: '#0F172A' });
  }

  // Arrow from Annotations -> SQL Impact
  c.arrow(368, 250, 390, 250, { stroke: st.accent, strokeWidth: 3.5, head: 8 });

  // Right Top: Dark SQL Console (x: 394..810, y: 132..294)
  c.rect(394, 132, 416, 162, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
  c.text(410, 156, st.sqlTitle, { font: SANS_BOLD, size: 11.8, fill: '#93C5FD' });
  c.line(394, 166, 810, 166, { stroke: '#1E293B', strokeWidth: 1.5 });

  for (let i = 0; i < st.sqlLines.length; i++) {
    const sy = 188 + i * 26;
    const isComment = st.sqlLines[i].startsWith('--');
    c.text(408, sy, st.sqlLines[i], {
      font: isComment ? MONO : MONO_BOLD,
      size: 9.7,
      fill: isComment ? '#94A3B8' : '#E2E8F0',
    });
  }

  // Right Bottom: Exam Warning Box (x: 394..810, y: 306..376)
  c.rect(394, 306, 416, 70, { fill: '#FEF9C3', stroke: '#FACC15', strokeWidth: 2, r: 12 });
  c.text(410, 326, 'ATENÇÃO DE PROVA (FGV / CEBRASPE):', { font: SANS_BOLD, size: 10.5, fill: '#92400E' });
  const aText = st.alert;
  const cut = aText.lastIndexOf(' ', 56);
  if (aText.length > 56 && cut > 0) {
    c.text(410, 346, aText.slice(0, cut), { font: SANS_BOLD, size: 11.2, fill: '#713F12' });
    c.text(410, 364, aText.slice(cut + 1), { font: SANS_BOLD, size: 11.2, fill: '#713F12' });
  } else {
    c.text(410, 352, aText, { font: SANS_BOLD, size: 11.2, fill: '#713F12' });
  }

  c.footerBar(st.footer, st.soft, st.accent, '#0F172A');
}

await renderGif('java-estrutura-maven-camadas', 64, 2.5, drawJavaMavenStructure);
await renderGif('java-annotations-crud-impacto', 48, 2, drawJavaAnnotationsCrud);

fs.rmSync(TMP_ROOT, { recursive: true, force: true });
console.log('Java educational diagram GIFs generated successfully!');
