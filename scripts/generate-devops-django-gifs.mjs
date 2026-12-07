import fs from 'node:fs';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public/assets/gifs');
const TMP_ROOT = '/tmp/flashconcursoti_devops_django_gifs';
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

  circle(cx, cy, radius, { fill = '#2563EB', stroke = 'none', strokeWidth = 1 } = {}) {
    this.cmds.push(`fill '${fill}'`);
    this.cmds.push(`stroke '${stroke}'`);
    this.cmds.push(`stroke-width ${strokeWidth}`);
    this.cmds.push(`circle ${cx.toFixed(1)},${cy.toFixed(1)} ${(cx + radius).toFixed(1)},${cy.toFixed(1)}`);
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
    this.text(32, 49, title, { font: SANS_BOLD, size: 16, fill: '#FFFFFF' });
    const bw = Math.max(166, badgeText.length * 8.4 + 24);
    this.rect(W - 30 - bw, 27, bw, 30, { fill: badgeBg, stroke: '#93C5FD', strokeWidth: 1.2, r: 10 });
    this.text(W - 30 - bw / 2, 47, badgeText, { font: MONO_BOLD, size: 11.2, fill: '#FFFFFF', align: 'center' });
  }

  stageTabs(labels, activeIdx) {
    const startX = 32;
    const gap = 10;
    const totalW = W - 64;
    const tabW = (totalW - gap * (labels.length - 1)) / labels.length;
    labels.forEach((lbl, idx) => {
      const x = startX + idx * (tabW + gap);
      const isAct = idx === activeIdx;
      this.rect(x, 82, tabW, 28, {
        fill: isAct ? '#1E3A8A' : '#F1F5F9',
        stroke: isAct ? '#1E3A8A' : '#CBD5E1',
        strokeWidth: 1.4,
        r: 8,
      });
      this.text(x + tabW / 2, 100, lbl, {
        font: isAct ? SANS_BOLD : SANS,
        size: 11.5,
        fill: isAct ? '#FFFFFF' : '#475569',
        align: 'center',
      });
    });
  }

  footerBar(text, bg = '#EFF6FF', border = '#BFDBFE', color = '#1E3A8A') {
    this.rect(30, H - 66, W - 60, 38, { fill: bg, stroke: border, strokeWidth: 1.5, r: 10 });
    this.text(W / 2, H - 42, text, { font: SANS_BOLD, size: 12.2, fill: color, align: 'center' });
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

  const concurrency = 8;
  for (let i = 0; i < jobs.length; i += concurrency) {
    const batch = jobs.slice(i, i + concurrency);
    await Promise.all(
      batch.map(({ mvg, pngPath }) =>
        execFileAsync('convert', ['-size', `${W}x${H}`, 'xc:#F8FAFC', '-draw', mvg, pngPath])
      )
    );
  }

  const delay = Math.round(100 / fps);
  const outPath = path.join(OUT_DIR, `${name}.gif`);
  execFileSync('convert', [
    '-delay',
    String(delay),
    '-loop',
    '0',
    path.join(dir, 'f_*.png'),
    '-layers',
    'Optimize',
    outPath,
  ]);
  const stat = fs.statSync(outPath);
  console.log(`Generated ${name}.gif (${(stat.size / 1024).toFixed(1)} KB, ${totalFrames} frames @ ${fps}fps)`);
}

// ============================================================================
// 1) PYTHON DJANGO: Arquitetura MVT, ORM, Admin & Tipos de Projetos
// ============================================================================
function drawDjangoFrame(c, i) {
  const stage = Math.floor(i / 12); // 0..3
  const local = i % 12;
  const pulse = (local % 6) / 5;

  const badges = [
    ['1. ARQUITETURA MVT', '#047857'],
    ['2. PROJETO & APPS', '#2563EB'],
    ['3. ORM & MIGRATIONS', '#7C3AED'],
    ['4. TIPOS DE PROJETOS', '#D97706'],
  ];

  c.header('Python & Django: Fluxo MVT e Tipos de Projetos', badges[stage][0], badges[stage][1]);
  c.stageTabs(['1. Fluxo MVT', '2. Estrutura Apps', '3. ORM & Admin', '4. Tipos de Projetos'], stage);

  if (stage === 0) {
    // MVT Flow diagram
    const boxes = [
      { x: 34, y: 155, w: 120, h: 120, title: 'Cliente HTTP', sub: 'GET /pedidos/', bg: '#EFF6FF', bd: '#3B82F6', col: '#1D4ED8' },
      { x: 184, y: 155, w: 125, h: 120, title: 'urls.py', sub: 'URL Dispatcher', bg: '#F5F3FF', bd: '#7C3AED', col: '#5B21B6' },
      { x: 340, y: 155, w: 145, h: 120, title: 'views.py (V)', sub: 'Regra de Negocio', bg: '#ECFDF5', bd: '#10B981', col: '#047857' },
      { x: 520, y: 125, w: 135, h: 90, title: 'models.py (M)', sub: 'ORM -> Banco SQL', bg: '#FFF7ED', bd: '#EA580C', col: '#C2410C' },
      { x: 520, y: 235, w: 135, h: 90, title: 'templates/ (T)', sub: 'HTML + Jinja/DTL', bg: '#FEF3C7', bd: '#D97706', col: '#92400E' },
      { x: 685, y: 155, w: 122, h: 120, title: 'Resposta', sub: 'HTML ou JSON', bg: '#F0FDF4', bd: '#16A34A', col: '#15803D' },
    ];

    const activeStep = Math.min(5, Math.floor(local / 2));
    boxes.forEach((b, idx) => {
      const highlight = idx === activeStep;
      c.rect(b.x, b.y, b.w, b.h, {
        fill: b.bg,
        stroke: b.bd,
        strokeWidth: highlight ? 3.5 : 1.8,
        r: 12,
      });
      c.text(b.x + b.w / 2, b.y + 42, b.title, { font: MONO_BOLD, size: 12, fill: b.col, align: 'center' });
      c.text(b.x + b.w / 2, b.y + 68, b.sub, { font: SANS, size: 11, fill: '#334155', align: 'center' });
      if (highlight) {
        c.circle(b.x + b.w - 14, b.y + 14, 5.5, { fill: b.bd });
      }
    });

    c.arrow(154, 215, 182, 215, { stroke: activeStep >= 1 ? '#2563EB' : '#94A3B8', strokeWidth: 2.8 });
    c.arrow(309, 215, 338, 215, { stroke: activeStep >= 2 ? '#10B981' : '#94A3B8', strokeWidth: 2.8 });
    c.arrow(485, 195, 518, 170, { stroke: activeStep >= 3 ? '#EA580C' : '#94A3B8', strokeWidth: 2.6 });
    c.arrow(485, 235, 518, 275, { stroke: activeStep >= 4 ? '#D97706' : '#94A3B8', strokeWidth: 2.6 });
    c.arrow(655, 275, 683, 230, { stroke: activeStep >= 5 ? '#16A34A' : '#94A3B8', strokeWidth: 2.6 });
    c.arrow(655, 170, 683, 200, { stroke: activeStep >= 5 ? '#16A34A' : '#94A3B8', strokeWidth: 2.6 });

    c.rect(34, 335, 773, 44, { fill: '#F8FAFC', stroke: '#CBD5E1', strokeWidth: 1.4, r: 10 });
    c.text(420, 362, 'Pegadinha FGV/Cebraspe: No MVT, View = Controller do MVC e Template = View de apresentacao!', {
      font: SANS_BOLD,
      size: 12.2,
      fill: '#1E293B',
      align: 'center',
    });

    c.footerBar('MVT = Model (Dados/ORM) + View (Logica HTTP) + Template (HTML) · Django atua como Controller', '#ECFDF5', '#6EE7B7', '#065F46');
  } else if (stage === 1) {
    // Project structure + Apps
    c.rect(34, 126, 365, 252, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(52, 152, 'meu_portal/  (django-admin startproject)', { font: MONO_BOLD, size: 11.5, fill: '#38BDF8' });
    const lines = [
      { t: '|-- manage.py        # CLI: runserver, migrate', col: '#FDE047', hl: local < 3 },
      { t: '|-- config/          # Pacote raiz do projeto', col: '#E2E8F0', hl: false },
      { t: '|   |-- settings.py  # DB, Apps, Middleware', col: '#34D399', hl: local >= 3 && local < 6 },
      { t: '|   |-- urls.py      # Rotas principais', col: '#A5B4FC', hl: local >= 6 && local < 9 },
      { t: '|   `-- wsgi.py/asgi # Deploy sync / async', col: '#CBD5E1', hl: false },
      { t: '|-- pedidos/         # App modular (startapp)', col: '#FDBA74', hl: local >= 9 },
      { t: '|   |-- models.py    # Entidades ORM', col: '#F1F5F9', hl: local >= 9 },
      { t: '|   |-- views.py     # Endpoints / Logica', col: '#F1F5F9', hl: local >= 9 },
      { t: '|   |-- admin.py     # Painel administrativo', col: '#F1F5F9', hl: local >= 9 },
      { t: '|   `-- migrations/  # Historico de schema', col: '#94A3B8', hl: false },
    ];
    lines.forEach((ln, idx) => {
      const y = 176 + idx * 20;
      if (ln.hl) {
        c.rect(42, y - 14, 348, 19, { fill: '#1E293B', r: 4 });
      }
      c.text(50, y, ln.t, { font: MONO, size: 10.6, fill: ln.col });
    });

    // Right cards explaining Projeto vs App
    c.rect(420, 126, 386, 118, { fill: '#EFF6FF', stroke: '#3B82F6', strokeWidth: 2, r: 12 });
    c.text(438, 152, 'PROJETO (Container Global)', { font: SANS_BOLD, size: 13.5, fill: '#1D4ED8' });
    c.text(438, 178, '- Configuracoes globais em settings.py', { font: SANS, size: 12, fill: '#1E293B' });
    c.text(438, 200, '- Lista de apps em INSTALLED_APPS', { font: SANS, size: 12, fill: '#1E293B' });
    c.text(438, 222, '- Gateways WSGI (sync) e ASGI (async)', { font: SANS, size: 12, fill: '#1E293B' });

    c.rect(420, 260, 386, 118, { fill: '#FFF7ED', stroke: '#EA580C', strokeWidth: 2, r: 12 });
    c.text(438, 286, 'APP (Modulo Reutilizavel)', { font: SANS_BOLD, size: 13.5, fill: '#C2410C' });
    c.text(438, 312, '- Um projeto possui varios Apps desacoplados', { font: SANS, size: 12, fill: '#1E293B' });
    c.text(438, 334, '- Ex: contas, catalogo, pedidos, pagamentos', { font: SANS, size: 12, fill: '#1E293B' });
    c.text(438, 356, '- Criado via: python manage.py startapp', { font: MONO_SEMI, size: 11, fill: '#9A3412' });

    c.footerBar('Batteries-Included: um Projeto Django reune varios Apps independentes registrados em INSTALLED_APPS', '#EFF6FF', '#93C5FD', '#1E3A8A');
  } else if (stage === 2) {
    // ORM + Migrations + Admin
    const steps = [
      { x: 34, w: 175, title: '1. models.py', code1: 'class Pedido(Model):', code2: '  valor = DecimalField', bg: '#F5F3FF', bd: '#7C3AED', col: '#5B21B6' },
      { x: 234, w: 175, title: '2. makemigrations', code1: '0001_initial.py', code2: 'Gera plano versionado', bg: '#EFF6FF', bd: '#2563EB', col: '#1D4ED8' },
      { x: 434, w: 175, title: '3. migrate', code1: 'CREATE TABLE ...', code2: 'Aplica DDL no SQL', bg: '#ECFDF5', bd: '#059669', col: '#047857' },
      { x: 634, w: 172, title: '4. /admin/ & ORM', code1: 'Pedido.objects.filter', code2: 'CRUD + Admin pronto', bg: '#FFF7ED', bd: '#EA580C', col: '#C2410C' },
    ];
    const cur = Math.min(3, Math.floor(local / 3));
    steps.forEach((s, idx) => {
      const act = idx <= cur;
      c.rect(s.x, 140, s.w, 132, { fill: s.bg, stroke: act ? s.bd : '#CBD5E1', strokeWidth: idx === cur ? 3.5 : 1.8, r: 12 });
      c.text(s.x + s.w / 2, 168, s.title, { font: SANS_BOLD, size: 13, fill: s.col, align: 'center' });
      c.rect(s.x + 10, 184, s.w - 20, 32, { fill: '#0F172A', r: 6 });
      c.text(s.x + s.w / 2, 204, s.code1, { font: MONO, size: 10.2, fill: '#38BDF8', align: 'center' });
      c.text(s.x + s.w / 2, 245, s.code2, { font: SANS, size: 11.2, fill: '#334155', align: 'center' });
      if (idx < 3) {
        c.arrow(s.x + s.w + 2, 206, s.x + s.w + 22, 206, { stroke: idx < cur ? '#2563EB' : '#94A3B8', strokeWidth: 2.6 });
      }
    });

    // Security shields row
    const shields = [
      ['CSRF Token', 'Protege formularios POST'],
      ['ORM Parametrizado', 'Bloqueia SQL Injection'],
      ['Auto-Escape HTML', 'Previne ataques XSS'],
      ['PBKDF2 / Argon2', 'Hash seguro de senhas'],
    ];
    shields.forEach((sh, idx) => {
      const x = 34 + idx * 196;
      c.rect(x, 294, 184, 80, { fill: '#F8FAFC', stroke: '#CBD5E1', strokeWidth: 1.5, r: 10 });
      c.text(x + 92, 322, sh[0], { font: SANS_BOLD, size: 12.2, fill: '#0F172A', align: 'center' });
      c.text(x + 92, 348, sh[1], { font: SANS, size: 11, fill: '#475569', align: 'center' });
    });

    c.footerBar('ORM + Migrations + Django Admin + Seguranca nativa (CSRF, XSS, SQLi) aceleram entregas corporativas', '#F5F3FF', '#C4B5FD', '#5B21B6');
  } else {
    // 4 Types of Projects built with Django
    const cards = [
      { x: 34, y: 128, title: '1. Portais Web & CMS', sub: 'Templates HTML + Admin editorial + SEO', ex: 'Ex: Portais publicos, jornais, intranets', bg: '#EFF6FF', bd: '#2563EB', col: '#1D4ED8' },
      { x: 430, y: 128, title: '2. APIs REST & Microsservicos', sub: 'Django REST Framework (DRF) + JWT/OAuth2', ex: 'Ex: Backends para apps Mobile e React/Vue', bg: '#ECFDF5', bd: '#10B981', col: '#047857' },
      { x: 34, y: 260, title: '3. E-commerce, ERP & SaaS', sub: 'ORM transacional + Celery filas assincronas', ex: 'Ex: Lojas, faturamento, gestao de pedidos', bg: '#FFF7ED', bd: '#EA580C', col: '#C2410C' },
      { x: 430, y: 260, title: '4. Plataformas de Dados & IA', sub: 'Integracao direta com Pandas, NumPy e ML', ex: 'Ex: Paineis analiticos e sistemas de governo', bg: '#F5F3FF', bd: '#7C3AED', col: '#5B21B6' },
    ];
    const hlIdx = Math.floor(local / 3) % 4;
    cards.forEach((cd, idx) => {
      const act = idx === hlIdx;
      c.rect(cd.x, cd.y, 376, 116, {
        fill: cd.bg,
        stroke: cd.bd,
        strokeWidth: act ? 3.5 : 1.6,
        r: 12,
      });
      c.text(cd.x + 18, cd.y + 32, cd.title, { font: SANS_BOLD, size: 14, fill: cd.col });
      c.text(cd.x + 18, cd.y + 62, cd.sub, { font: SANS, size: 12, fill: '#1E293B' });
      c.text(cd.x + 18, cd.y + 90, cd.ex, { font: MONO_SEMI, size: 10.6, fill: '#475569' });
      if (act) {
        c.circle(cd.x + 356, cd.y + 20, 5.5 + pulse * 1.5, { fill: cd.bd });
      }
    });

    c.footerBar('Versatilidade do Django: do monolito server-side com Templates a APIs REST escalaveis com DRF e IA', '#FEF3C7', '#FCD34D', '#92400E');
  }
}

// ============================================================================
// 2) DOCKER & DOCKER-COMPOSE.YML: Build, Containers, Compose & Comandos
// ============================================================================
function drawDockerFrame(c, i) {
  const stage = Math.floor(i / 12);
  const local = i % 12;

  const badges = [
    ['1. DOCKERFILE -> IMAGE', '#0284C7'],
    ['2. CONTAINER RUNTIME', '#2563EB'],
    ['3. DOCKER-COMPOSE.YML', '#059669'],
    ['4. COMANDOS CLI', '#D97706'],
  ];

  c.header('Docker, docker-compose.yml e Comandos Essenciais', badges[stage][0], badges[stage][1]);
  c.stageTabs(['1. Build & Imagem', '2. Container Run', '3. Arquivo .yml', '4. Comandos CLI'], stage);

  if (stage === 0) {
    // Dockerfile -> Image layers -> Registry
    c.rect(34, 130, 235, 240, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(50, 156, 'Dockerfile', { font: MONO_BOLD, size: 12.5, fill: '#38BDF8' });
    const dfLines = [
      'FROM python:3.12-slim',
      'WORKDIR /app',
      'COPY requirements.txt .',
      'RUN pip install -r req..',
      'COPY . .',
      'EXPOSE 8000',
      'CMD ["gunicorn","app"]',
    ];
    const activeLn = Math.min(6, Math.floor(local / 1.8));
    dfLines.forEach((ln, idx) => {
      const y = 186 + idx * 24;
      if (idx === activeLn) c.rect(42, y - 15, 218, 21, { fill: '#1E293B', r: 4 });
      c.text(50, y, ln, { font: MONO, size: 10.6, fill: idx <= activeLn ? '#F8FAFC' : '#64748B' });
    });

    c.arrow(272, 245, 322, 245, { stroke: '#0284C7', strokeWidth: 3 });
    c.text(297, 230, 'build', { font: MONO_BOLD, size: 11, fill: '#0369A1', align: 'center' });

    // Image layers stack
    c.rect(328, 130, 245, 240, { fill: '#F0F9FF', stroke: '#0284C7', strokeWidth: 2, r: 12 });
    c.text(450, 156, 'Imagem (Camadas Read-Only)', { font: SANS_BOLD, size: 13, fill: '#0369A1', align: 'center' });
    const layers = [
      ['Layer 4: Codigo fonte (COPY)', '#DBEAFE', '#2563EB'],
      ['Layer 3: Dependencias (RUN)', '#E0F2FE', '#0284C7'],
      ['Layer 2: WORKDIR /app', '#F1F5F9', '#475569'],
      ['Layer 1: python:3.12-slim', '#E2E8F0', '#334155'],
    ];
    layers.forEach((ly, idx) => {
      const y = 176 + idx * 44;
      c.rect(344, y, 212, 34, { fill: ly[1], stroke: ly[2], strokeWidth: 1.5, r: 8 });
      c.text(450, y + 22, ly[0], { font: MONO_SEMI, size: 10.3, fill: '#0F172A', align: 'center' });
    });

    c.arrow(576, 245, 622, 245, { stroke: '#10B981', strokeWidth: 3 });
    c.text(599, 230, 'push', { font: MONO_BOLD, size: 11, fill: '#047857', align: 'center' });

    c.rect(628, 165, 178, 160, { fill: '#ECFDF5', stroke: '#10B981', strokeWidth: 2, r: 12 });
    c.text(717, 198, 'Registry', { font: SANS_BOLD, size: 14, fill: '#047857', align: 'center' });
    c.text(717, 226, 'Docker Hub / ECR', { font: MONO_SEMI, size: 11, fill: '#065F46', align: 'center' });
    c.text(717, 258, 'app-pedidos:1.0', { font: MONO, size: 10.8, fill: '#1E293B', align: 'center' });
    c.text(717, 286, 'Cache reutilizado!', { font: SANS_BOLD, size: 11.2, fill: '#059669', align: 'center' });

    c.footerBar('docker build -t app:1.0 . gera imagem imutavel em camadas; cada instrucao gera cache reutilizavel', '#F0F9FF', '#7DD3FC', '#0369A1');
  } else if (stage === 1) {
    // Container vs VM + R/W Layer + Volumes
    c.rect(34, 130, 376, 242, { fill: '#EFF6FF', stroke: '#2563EB', strokeWidth: 2, r: 12 });
    c.text(222, 156, 'Container Docker (Mesmo Kernel do Host)', { font: SANS_BOLD, size: 13.5, fill: '#1D4ED8', align: 'center' });
    c.rect(54, 172, 336, 44, { fill: '#FEF3C7', stroke: '#D97706', strokeWidth: 1.8, r: 8 });
    c.text(222, 199, 'Camada R/W Efemera (descartada no rm)', { font: SANS_BOLD, size: 11.5, fill: '#92400E', align: 'center' });
    c.rect(54, 226, 336, 44, { fill: '#DBEAFE', stroke: '#2563EB', strokeWidth: 1.5, r: 8 });
    c.text(222, 253, 'Camadas da Imagem (Read-Only compartilhada)', { font: SANS_BOLD, size: 11.5, fill: '#1E3A8A', align: 'center' });
    c.rect(54, 280, 336, 36, { fill: '#E2E8F0', stroke: '#64748B', strokeWidth: 1.4, r: 8 });
    c.text(222, 303, 'Namespaces (isolamento) + cgroups (CPU/RAM)', { font: MONO_SEMI, size: 10.6, fill: '#0F172A', align: 'center' });
    c.rect(54, 324, 336, 34, { fill: '#0F172A', r: 8 });
    c.text(222, 346, 'Kernel Linux do Host (sem Guest OS!)', { font: SANS_BOLD, size: 11.5, fill: '#38BDF8', align: 'center' });

    // Right: docker run anatomy + Volume persistence
    c.rect(430, 130, 376, 128, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(448, 156, '$ docker run -d --name api \\', { font: MONO_BOLD, size: 11.5, fill: '#38BDF8' });
    c.text(448, 180, '    -p 8080:8000 \\', { font: MONO, size: 11.5, fill: '#34D399' });
    c.text(448, 204, '    -v pgdata:/var/lib/data \\', { font: MONO, size: 11.5, fill: '#FDE047' });
    c.text(448, 228, '    app-pedidos:1.0', { font: MONO, size: 11.5, fill: '#F8FAFC' });

    c.rect(430, 274, 376, 98, { fill: '#ECFDF5', stroke: '#10B981', strokeWidth: 2, r: 12 });
    c.text(448, 300, 'Persistencia com Volumes (-v)', { font: SANS_BOLD, size: 13, fill: '#047857' });
    c.text(448, 325, '- -p HOST:CONTAINER mapeia portas de rede', { font: SANS, size: 11.8, fill: '#1E293B' });
    c.text(448, 349, '- Volumes sobrevivem ao docker rm / restart', { font: SANS, size: 11.8, fill: '#1E293B' });

    c.footerBar('Containers compartilham o Kernel do Host via Namespaces e cgroups (muito mais leves que VMs)', '#EFF6FF', '#93C5FD', '#1E3A8A');
  } else if (stage === 2) {
    // docker-compose.yml anatomy
    c.rect(34, 124, 390, 256, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(50, 148, 'docker-compose.yml', { font: MONO_BOLD, size: 12, fill: '#34D399' });
    const ymlLines = [
      { t: 'services:', col: '#38BDF8', blk: 0 },
      { t: '  web:', col: '#FDE047', blk: 0 },
      { t: '    build: .', col: '#F8FAFC', blk: 0 },
      { t: '    ports: ["8000:8000"]', col: '#F8FAFC', blk: 0 },
      { t: '    depends_on: [db]', col: '#A5B4FC', blk: 0 },
      { t: '    networks: [backend]', col: '#34D399', blk: 2 },
      { t: '  db:', col: '#FDE047', blk: 1 },
      { t: '    image: postgres:16', col: '#F8FAFC', blk: 1 },
      { t: '    volumes: ["pgdata:/var/lib/.."]', col: '#FDBA74', blk: 1 },
      { t: 'volumes:', col: '#FDBA74', blk: 1 },
      { t: '  pgdata:', col: '#F8FAFC', blk: 1 },
      { t: 'networks: { backend: {} }', col: '#34D399', blk: 2 },
    ];
    const activeBlk = Math.floor(local / 4); // 0, 1, 2
    ymlLines.forEach((ln, idx) => {
      const y = 170 + idx * 18.2;
      if (ln.blk === activeBlk) c.rect(42, y - 13, 374, 17, { fill: '#1E293B', r: 4 });
      c.text(50, y, ln.t, { font: MONO, size: 10.5, fill: ln.col });
    });

    // Visual architecture on right
    c.rect(444, 124, 362, 256, { fill: '#F8FAFC', stroke: '#CBD5E1', strokeWidth: 1.8, r: 12 });
    c.text(625, 148, 'Rede Interna: backend (DNS)', { font: SANS_BOLD, size: 12.8, fill: '#0F766E', align: 'center' });

    c.rect(468, 168, 130, 82, { fill: '#EFF6FF', stroke: activeBlk === 0 ? '#2563EB' : '#93C5FD', strokeWidth: activeBlk === 0 ? 3.2 : 1.6, r: 10 });
    c.text(533, 198, 'web (Django)', { font: SANS_BOLD, size: 12.5, fill: '#1D4ED8', align: 'center' });
    c.text(533, 222, 'porta 8000', { font: MONO, size: 10.5, fill: '#334155', align: 'center' });

    c.arrow(598, 209, 646, 209, { stroke: '#059669', strokeWidth: 2.8 });
    c.text(622, 196, 'db:5432', { font: MONO_BOLD, size: 9.8, fill: '#047857', align: 'center' });

    c.rect(650, 168, 134, 82, { fill: '#FFF7ED', stroke: activeBlk === 1 ? '#EA580C' : '#FDBA74', strokeWidth: activeBlk === 1 ? 3.2 : 1.6, r: 10 });
    c.text(717, 198, 'db (Postgres)', { font: SANS_BOLD, size: 12.5, fill: '#C2410C', align: 'center' });
    c.text(717, 222, 'hostname: db', { font: MONO, size: 10.5, fill: '#334155', align: 'center' });

    c.arrow(717, 250, 717, 286, { stroke: '#D97706', strokeWidth: 2.6 });
    c.rect(590, 290, 196, 68, { fill: '#FEF3C7', stroke: activeBlk === 1 ? '#D97706' : '#FCD34D', strokeWidth: activeBlk === 1 ? 3 : 1.6, r: 10 });
    c.text(688, 318, 'Volume: pgdata', { font: SANS_BOLD, size: 12.2, fill: '#92400E', align: 'center' });
    c.text(688, 342, 'Dados persistem no Host', { font: SANS, size: 11, fill: '#78350F', align: 'center' });

    c.rect(468, 290, 108, 68, { fill: '#ECFDF5', stroke: '#10B981', strokeWidth: 1.5, r: 10 });
    c.text(522, 318, 'Host :8000', { font: MONO_BOLD, size: 11, fill: '#047857', align: 'center' });
    c.text(522, 342, 'Acesso web', { font: SANS, size: 10.8, fill: '#065F46', align: 'center' });

    c.footerBar('Docker Compose orquestra multiplos containers em um unico host via arquivo declarativo YAML', '#ECFDF5', '#6EE7B7', '#065F46');
  } else {
    // CLI Commands cheat sheet
    const cmds = [
      ['docker build -t app:1.0 .', 'Constroi imagem a partir do Dockerfile local'],
      ['docker run -d -p 8080:80 nginx', 'Cria e inicia container em background (-d)'],
      ['docker ps -a', 'Lista containers em execucao e parados (-a)'],
      ['docker exec -it api bash', 'Abre terminal interativo em container ativo'],
      ['docker logs -f api', 'Acompanha saida stdout/stderr em tempo real'],
      ['docker compose up -d --build', 'Sobe toda a stack do .yml reconstruindo imagens'],
      ['docker compose down -v', 'Para e remove containers, redes e volumes (-v)'],
    ];
    const activeRow = Math.floor((local / 12) * cmds.length) % cmds.length;
    cmds.forEach((row, idx) => {
      const y = 128 + idx * 35;
      const act = idx === activeRow;
      c.rect(34, y, 772, 30, {
        fill: act ? '#EFF6FF' : idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC',
        stroke: act ? '#2563EB' : '#E2E8F0',
        strokeWidth: act ? 2 : 1,
        r: 7,
      });
      c.text(48, y + 20, row[0], { font: MONO_BOLD, size: 11.2, fill: act ? '#1D4ED8' : '#0F172A' });
      c.text(355, y + 20, row[1], { font: SANS, size: 11.8, fill: '#334155' });
    });

    c.footerBar('Atencao: "docker compose down" preserva volumes; somente com "-v" os volumes nomeados sao removidos!', '#FEF3C7', '#FCD34D', '#92400E');
  }
}

// ============================================================================
// 3) KUBERNETES: Control Plane, Worker Nodes, Manifestos YAML & Auto-Cura
// ============================================================================
function drawK8sFrame(c, i) {
  const stage = Math.floor(i / 12);
  const local = i % 12;

  const badges = [
    ['1. CONTROL PLANE', '#1D4ED8'],
    ['2. WORKER NODES & PODS', '#059669'],
    ['3. MANIFESTO YAML', '#7C3AED'],
    ['4. AUTO-CURA & SCALE', '#D97706'],
  ];

  c.header('Kubernetes (K8s): Arquitetura, YAML e Reconciliacao', badges[stage][0], badges[stage][1]);
  c.stageTabs(['1. Control Plane', '2. Worker Nodes', '3. YAML & Service', '4. Auto-Cura'], stage);

  if (stage === 0) {
    // Control Plane components
    c.rect(34, 126, 772, 250, { fill: '#EFF6FF', stroke: '#2563EB', strokeWidth: 2, r: 14 });
    c.text(54, 152, 'CONTROL PLANE (Plano de Controle do Cluster)', { font: SANS_BOLD, size: 13.5, fill: '#1E3A8A' });

    const comps = [
      { x: 54, y: 170, w: 175, h: 110, t: 'kube-apiserver', d1: 'Porta de entrada REST', d2: 'Recebe kubectl apply', bg: '#DBEAFE', bd: '#2563EB' },
      { x: 256, y: 170, w: 165, h: 110, t: 'etcd', d1: 'Banco chave-valor', d2: 'Estado unico (Raft)', bg: '#FEF3C7', bd: '#D97706' },
      { x: 448, y: 170, w: 165, h: 110, t: 'kube-scheduler', d1: 'Escolhe o Node ideal', d2: 'CPU, RAM, afinidade', bg: '#ECFDF5', bd: '#10B981' },
      { x: 636, y: 170, w: 152, h: 110, t: 'Controller Mgr', d1: 'Loop reconciliacao', d2: 'Atual == Desejado', bg: '#F5F3FF', bd: '#7C3AED' },
    ];
    const cur = Math.floor(local / 3) % 4;
    comps.forEach((cp, idx) => {
      const act = idx === cur;
      c.rect(cp.x, cp.y, cp.w, cp.h, { fill: cp.bg, stroke: cp.bd, strokeWidth: act ? 3.5 : 1.8, r: 10 });
      c.text(cp.x + cp.w / 2, cp.y + 34, cp.t, { font: MONO_BOLD, size: 11.5, fill: '#0F172A', align: 'center' });
      c.text(cp.x + cp.w / 2, cp.y + 62, cp.d1, { font: SANS, size: 11.2, fill: '#334155', align: 'center' });
      c.text(cp.x + cp.w / 2, cp.y + 84, cp.d2, { font: SANS_BOLD, size: 11, fill: '#1E293B', align: 'center' });
    });

    c.arrow(229, 225, 254, 225, { stroke: '#2563EB', strokeWidth: 2.5 });
    c.arrow(421, 225, 446, 225, { stroke: '#2563EB', strokeWidth: 2.5 });
    c.arrow(613, 225, 634, 225, { stroke: '#2563EB', strokeWidth: 2.5 });

    c.rect(54, 300, 734, 58, { fill: '#0F172A', r: 10 });
    c.text(420, 324, '$ kubectl apply -f deployment.yaml  ->  API Server valida e grava no etcd', {
      font: MONO_SEMI,
      size: 11.4,
      fill: '#38BDF8',
      align: 'center',
    });
    c.text(420, 346, 'Todos os demais componentes conversam exclusivamente com o kube-apiserver!', {
      font: SANS,
      size: 11.5,
      fill: '#E2E8F0',
      align: 'center',
    });

    c.footerBar('etcd guarda o estado desejado do cluster; API Server e o unico componente que acessa o etcd diretamente', '#EFF6FF', '#93C5FD', '#1E3A8A');
  } else if (stage === 1) {
    // Worker Nodes + kubelet + kube-proxy + Pods
    [0, 1].forEach((nodeIdx) => {
      const nx = nodeIdx === 0 ? 34 : 430;
      c.rect(nx, 126, 376, 250, { fill: '#F8FAFC', stroke: '#10B981', strokeWidth: 2, r: 14 });
      c.text(nx + 18, 152, `WORKER NODE ${nodeIdx + 1}`, { font: SANS_BOLD, size: 13.5, fill: '#047857' });

      // kubelet & kube-proxy
      c.rect(nx + 18, 166, 162, 54, { fill: '#ECFDF5', stroke: '#059669', strokeWidth: 1.6, r: 8 });
      c.text(nx + 99, 188, 'kubelet', { font: MONO_BOLD, size: 11.8, fill: '#065F46', align: 'center' });
      c.text(nx + 99, 208, 'Agente do Node', { font: SANS, size: 10.8, fill: '#334155', align: 'center' });

      c.rect(nx + 196, 166, 162, 54, { fill: '#EFF6FF', stroke: '#2563EB', strokeWidth: 1.6, r: 8 });
      c.text(nx + 277, 188, 'kube-proxy', { font: MONO_BOLD, size: 11.8, fill: '#1D4ED8', align: 'center' });
      c.text(nx + 277, 208, 'Rede / Services', { font: SANS, size: 10.8, fill: '#334155', align: 'center' });

      // Pods
      const podHl = (Math.floor(local / 3) % 2) === nodeIdx;
      [0, 1].forEach((pIdx) => {
        const px = nx + 18 + pIdx * 178;
        c.rect(px, 236, 162, 86, {
          fill: '#FFF7ED',
          stroke: podHl ? '#EA580C' : '#FDBA74',
          strokeWidth: podHl ? 3 : 1.6,
          r: 10,
        });
        c.text(px + 81, 258, `Pod api-${nodeIdx * 2 + pIdx + 1}`, { font: MONO_BOLD, size: 11.2, fill: '#9A3412', align: 'center' });
        c.rect(px + 14, 268, 134, 22, { fill: '#DBEAFE', stroke: '#3B82F6', strokeWidth: 1, r: 5 });
        c.text(px + 81, 283, 'Container (app)', { font: MONO, size: 10, fill: '#1E3A8A', align: 'center' });
        c.text(px + 81, 312, `IP: 10.244.${nodeIdx + 1}.${10 + pIdx}`, { font: MONO, size: 9.8, fill: '#475569', align: 'center' });
      });

      c.rect(nx + 18, 332, 340, 30, { fill: '#0F172A', r: 7 });
      c.text(nx + 188, 352, 'Container Runtime (containerd / CRI-O)', { font: MONO_SEMI, size: 10.6, fill: '#38BDF8', align: 'center' });
    });

    c.footerBar('Pod e a menor unidade implantavel no Kubernetes; containers no mesmo Pod compartilham IP e volumes', '#ECFDF5', '#6EE7B7', '#065F46');
  } else if (stage === 2) {
    // Declarative YAML: Deployment + Service
    c.rect(34, 124, 392, 256, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(50, 148, 'deployment-api.yaml', { font: MONO_BOLD, size: 12, fill: '#A5B4FC' });
    const kLines = [
      { t: 'apiVersion: apps/v1', col: '#38BDF8', g: 0 },
      { t: 'kind: Deployment', col: '#FDE047', g: 0 },
      { t: 'metadata:', col: '#E2E8F0', g: 0 },
      { t: '  name: pedidos-api', col: '#F8FAFC', g: 0 },
      { t: 'spec:', col: '#38BDF8', g: 1 },
      { t: '  replicas: 3', col: '#34D399', g: 1 },
      { t: '  selector:', col: '#E2E8F0', g: 1 },
      { t: '    matchLabels: { app: pedidos }', col: '#FDBA74', g: 1 },
      { t: '  template:', col: '#38BDF8', g: 2 },
      { t: '    spec:', col: '#E2E8F0', g: 2 },
      { t: '      containers:', col: '#F8FAFC', g: 2 },
      { t: '        - image: pedidos:2.0', col: '#34D399', g: 2 },
    ];
    const gAct = Math.floor(local / 4);
    kLines.forEach((ln, idx) => {
      const y = 170 + idx * 18.2;
      if (ln.g === gAct) c.rect(42, y - 13, 376, 17, { fill: '#1E293B', r: 4 });
      c.text(50, y, ln.t, { font: MONO, size: 10.5, fill: ln.col });
    });

    // Right: Object hierarchy Ingress -> Service -> Deployment -> ReplicaSet -> Pods
    const objs = [
      { y: 128, t: 'Ingress (HTTP/HTTPS)', s: 'Roteia dominio /api -> Service', bg: '#FEF3C7', bd: '#D97706' },
      { y: 190, t: 'Service (ClusterIP / LoadBalancer)', s: 'IP/DNS estavel -> selector app=pedidos', bg: '#EFF6FF', bd: '#2563EB' },
      { y: 252, t: 'Deployment -> ReplicaSet', s: 'Controla versoes e mantem replicas: 3', bg: '#F5F3FF', bd: '#7C3AED' },
      { y: 314, t: '3 Pods + ConfigMap / Secret', s: 'Configuracoes desacopladas da imagem', bg: '#ECFDF5', bd: '#10B981' },
    ];
    objs.forEach((o, idx) => {
      c.rect(448, o.y, 358, 50, { fill: o.bg, stroke: o.bd, strokeWidth: 1.8, r: 10 });
      c.text(466, o.y + 22, o.t, { font: SANS_BOLD, size: 12.2, fill: '#0F172A' });
      c.text(466, o.y + 40, o.s, { font: SANS, size: 11, fill: '#334155' });
      if (idx < 3) {
        c.arrow(627, o.y + 50, 627, o.y + 62, { stroke: '#64748B', strokeWidth: 2.2, head: 6 });
      }
    });

    c.footerBar('Configuracao declarativa: Deployment gerencia ReplicaSets; Service da IP fixo a Pods efemeros', '#F5F3FF', '#C4B5FD', '#5B21B6');
  } else {
    // Self-healing animation
    const crashed = local >= 3 && local < 7;
    const recreating = local >= 7 && local < 10;
    const recovered = local >= 10;

    c.rect(34, 128, 772, 246, { fill: '#F8FAFC', stroke: '#CBD5E1', strokeWidth: 1.8, r: 14 });
    c.text(420, 156, 'Loop de Reconciliacao: Estado Desejado (replicas: 3) vs Estado Atual', {
      font: SANS_BOLD,
      size: 13.5,
      fill: '#1E3A8A',
      align: 'center',
    });

    // 3 Pods
    [0, 1, 2].forEach((pIdx) => {
      const px = 72 + pIdx * 246;
      let fill = '#ECFDF5';
      let bd = '#10B981';
      let status = 'Running (Ready)';
      let label = `Pod api-${pIdx + 1}`;
      if (pIdx === 2 && crashed) {
        fill = '#FEF2F2';
        bd = '#DC2626';
        status = 'CrashLoop / Falha!';
      } else if (pIdx === 2 && recreating) {
        fill = '#FEF3C7';
        bd = '#D97706';
        status = 'ContainerCreating...';
        label = 'Pod api-4 (novo)';
      } else if (pIdx === 2 && recovered) {
        fill = '#ECFDF5';
        bd = '#059669';
        status = 'Running (Restaurado)';
        label = 'Pod api-4 (novo)';
      }

      c.rect(px, 180, 204, 108, { fill, stroke: bd, strokeWidth: 2.6, r: 12 });
      c.text(px + 102, 214, label, { font: MONO_BOLD, size: 12.8, fill: '#0F172A', align: 'center' });
      c.text(px + 102, 246, status, { font: SANS_BOLD, size: 12, fill: bd, align: 'center' });
      c.text(px + 102, 272, 'Liveness & Readiness OK', { font: SANS, size: 10.6, fill: '#475569', align: 'center' });
    });

    // Status message bar inside card
    const msg = crashed
      ? 'Atual = 2/3 -> Controller Manager detecta desvio e dispara criacao de novo Pod!'
      : recreating
      ? 'Scheduler aloca Pod api-4 em Node saudavel -> Kubelet inicia container...'
      : recovered
      ? 'Atual = 3/3 -> Cluster restaurado automaticamente (Self-Healing concluido)!'
      : 'Atual = 3/3 -> Service balanceia trafego entre todos os Pods saudaveis.';
    c.rect(56, 308, 728, 46, { fill: '#0F172A', r: 10 });
    c.text(420, 336, msg, { font: SANS_BOLD, size: 12.2, fill: crashed ? '#FCA5A5' : '#34D399', align: 'center' });

    c.footerBar('Self-Healing + Rolling Update + HPA garantem alta disponibilidade sem intervencao manual', '#FEF3C7', '#FCD34D', '#92400E');
  }
}

async function main() {
  await renderGif('python-django-mvt-projetos', 48, 4, drawDjangoFrame);
  await renderGif('docker-compose-comandos-fluxo', 48, 4, drawDockerFrame);
  await renderGif('kubernetes-arquitetura-cluster', 48, 4, drawK8sFrame);
  fs.rmSync(TMP_ROOT, { recursive: true, force: true });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
