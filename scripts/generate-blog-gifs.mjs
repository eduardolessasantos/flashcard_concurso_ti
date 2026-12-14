import fs from 'node:fs';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public/assets/gifs');
const TMP_ROOT = '/tmp/flashconcursoti_gifs';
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
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'");
}

function clamp(v, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

function easeInOut(t) {
  const x = clamp(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

class MvgCanvas {
  constructor() {
    this.cmds = [];
    this.cmds.push('text-antialias 1');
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

  circle(cx, cy, radius, { fill = 'none', stroke = 'none', strokeWidth = 1 } = {}) {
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

  arrow(x1, y1, x2, y2, { stroke = '#2563EB', strokeWidth = 3, head = 9 } = {}) {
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
      this.cmds.push("gravity North");
      const dx = x - W / 2;
      this.cmds.push(`text ${dx.toFixed(1)},${(y - size * 0.85).toFixed(1)} '${esc(str)}'`);
      this.cmds.push("gravity NorthWest");
    } else if (align === 'right') {
      this.cmds.push("gravity NorthEast");
      const dx = W - x;
      this.cmds.push(`text ${dx.toFixed(1)},${(y - size * 0.85).toFixed(1)} '${esc(str)}'`);
      this.cmds.push("gravity NorthWest");
    } else {
      this.cmds.push("gravity NorthWest");
      this.cmds.push(`text ${x.toFixed(1)},${(y - size * 0.85).toFixed(1)} '${esc(str)}'`);
    }
  }

  header(title, badgeText, badgeBg = '#1E3A8A') {
    this.rect(0, 0, W, H, { fill: '#F8FAFC' });
    this.rect(14, 14, W - 28, H - 28, { fill: '#FFFFFF', stroke: '#E2E8F0', strokeWidth: 2, r: 16 });
    this.rect(14, 14, W - 28, 56, { fill: '#1E3A8A', r: 16 });
    // Square off bottom corners of header strip
    this.rect(14, 52, W - 28, 18, { fill: '#1E3A8A' });
    this.text(34, 49, title, { font: SANS_BOLD, size: 17, fill: '#FFFFFF' });
    // Stage badge on right
    const bw = Math.max(150, badgeText.length * 9 + 26);
    this.rect(W - 30 - bw, 27, bw, 30, { fill: badgeBg, stroke: '#93C5FD', strokeWidth: 1.2, r: 10 });
    this.text(W - 30 - bw / 2, 47, badgeText, { font: MONO_BOLD, size: 12, fill: '#FFFFFF', align: 'center' });
  }

  footerBar(text, bg = '#EFF6FF', border = '#BFDBFE', color = '#1E3A8A') {
    this.rect(30, H - 68, W - 60, 40, { fill: bg, stroke: border, strokeWidth: 1.5, r: 10 });
    this.text(W / 2, H - 43, text, { font: SANS_BOLD, size: 13.5, fill: color, align: 'center' });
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
    const mvgPath = path.join(dir, `f_${String(i).padStart(4, '0')}.mvg`);
    const pngPath = path.join(dir, `f_${String(i).padStart(4, '0')}.png`);
    fs.writeFileSync(mvgPath, c.toString(), 'utf8');
    jobs.push({ mvgPath, pngPath });
  }

  const BATCH = 8;
  for (let i = 0; i < jobs.length; i += BATCH) {
    const slice = jobs.slice(i, i + BATCH);
    await Promise.all(
      slice.map(({ mvgPath, pngPath }) =>
        execFileAsync('convert', ['-size', `${W}x${H}`, 'xc:#F8FAFC', '-draw', `@${mvgPath}`, pngPath])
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
// 1. MENSAGERIA — DIRECT, FANOUT, TOPIC, HEADERS EXCHANGES
// =========================================================================
function drawMensageria(c, frame, total) {
  const stageLen = total / 4;
  const stage = Math.min(3, Math.floor(frame / stageLen));
  const localT = (frame - stage * stageLen) / stageLen; // 0..1

  const stages = [
    {
      badge: '1/4 DIRECT',
      badgeBg: '#2563EB',
      accent: '#2563EB',
      soft: '#EFF6FF',
      exName: 'DIRECT',
      rule: 'routing == binding',
      msgLabel: 'key: pag.pix',
      targets: [0],
      bindings: ['pag.pix', '*.pag.#', '#.erro'],
      footer: 'DIRECT: roteia SOMENTE para filas com binding key 100% idêntica à routing key.',
    },
    {
      badge: '2/4 FANOUT',
      badgeBg: '#16A34A',
      accent: '#16A34A',
      soft: '#F0FDF4',
      exName: 'FANOUT',
      rule: 'ignora routing key',
      msgLabel: 'pedido.ok',
      targets: [0, 1, 2],
      bindings: ['(todas)', '(todas)', '(todas)'],
      footer: 'FANOUT: faz broadcast e entrega cópia da mensagem para TODAS as filas vinculadas.',
    },
    {
      badge: '3/4 TOPIC',
      badgeBg: '#EA580C',
      accent: '#EA580C',
      soft: '#FFF7ED',
      exName: 'TOPIC',
      rule: '* = 1 palavra | # = 0+',
      msgLabel: 'rj.pag.erro',
      targets: [1, 2],
      bindings: ['pag.pix', '*.pag.#', '#.erro'],
      footer: 'TOPIC: usa curingas separados por ponto (* = 1 palavra, # = 0 ou mais palavras).',
    },
    {
      badge: '4/4 HEADERS',
      badgeBg: '#7C3AED',
      accent: '#7C3AED',
      soft: '#F5F3FF',
      exName: 'HEADERS',
      rule: 'x-match = all (AND)',
      msgLabel: 'pdf + alta',
      targets: [2],
      bindings: ['csv', 'pdf', 'pdf + alta'],
      footer: 'HEADERS: ignora routing key e filtra por cabeçalhos com x-match = all (AND) ou any (OR).',
    },
  ];

  const st = stages[stage];
  c.header('AMQP / RabbitMQ · Roteamento de Mensagens por Exchange', st.badge, st.badgeBg);

  const qYs = [132, 226, 320];
  const prodX = 115;
  const prodY = 226;
  const exX = 365;
  const exY = 226;
  const qX = 600;

  // Connecting paths: Producer -> Exchange
  c.arrow(195, prodY, 275, exY, { stroke: '#64748B', strokeWidth: 3 });

  // Paths: Exchange -> 3 Queues
  for (let qi = 0; qi < 3; qi++) {
    const isTarget = st.targets.includes(qi);
    const activeLine = isTarget && localT > 0.35;
    c.arrow(455, exY, qX - 8, qYs[qi], {
      stroke: activeLine ? st.accent : '#CBD5E1',
      strokeWidth: activeLine ? 3.5 : 2,
    });
    // Binding pill on line
    const bx = 528;
    const by = lerp(exY, qYs[qi], 0.56);
    c.rect(bx - 42, by - 12, 84, 22, {
      fill: isTarget ? st.soft : '#F1F5F9',
      stroke: isTarget ? st.accent : '#CBD5E1',
      strokeWidth: 1.2,
      r: 6,
    });
    c.text(bx, by + 4, st.bindings[qi], {
      font: MONO_SEMI,
      size: 10.5,
      fill: isTarget ? st.accent : '#64748B',
      align: 'center',
    });
  }

  // Producer box
  c.rect(36, 178, 158, 96, { fill: '#F8FAFC', stroke: '#1E3A8A', strokeWidth: 2, r: 12 });
  c.text(115, 206, 'PRODUTOR', { font: SANS_BOLD, size: 13, fill: '#1E3A8A', align: 'center' });
  c.text(115, 228, 'Publica no Exchange', { font: SANS, size: 11.5, fill: '#475569', align: 'center' });
  c.rect(52, 240, 126, 24, { fill: st.soft, stroke: st.accent, strokeWidth: 1.2, r: 6 });
  c.text(115, 256, st.msgLabel, { font: MONO_BOLD, size: 11, fill: st.accent, align: 'center' });

  // Central Exchange Hub
  const hubPulse = localT >= 0.32 && localT <= 0.52;
  c.rect(280, 162, 174, 128, {
    fill: hubPulse ? st.soft : '#FFFFFF',
    stroke: st.accent,
    strokeWidth: hubPulse ? 3.5 : 2.5,
    r: 14,
  });
  c.rect(280, 162, 174, 34, { fill: st.accent, r: 14 });
  c.rect(280, 182, 174, 14, { fill: st.accent });
  c.text(367, 185, `EXCHANGE: ${st.exName}`, { font: SANS_BOLD, size: 12.5, fill: '#FFFFFF', align: 'center' });
  c.text(367, 224, 'Regra de roteamento:', { font: SANS, size: 11.5, fill: '#64748B', align: 'center' });
  c.text(367, 248, st.rule, { font: MONO_BOLD, size: 10.5, fill: '#0F172A', align: 'center' });
  c.text(367, 274, 'Consulta Bindings', { font: SANS_BOLD, size: 11, fill: st.accent, align: 'center' });

  // 3 Queue cards
  const queueNames = ['Fila Pagamentos', 'Fila Eventos Pag', 'Fila Alertas / PDF'];
  for (let qi = 0; qi < 3; qi++) {
    const isTarget = st.targets.includes(qi);
    const arrived = isTarget && localT > 0.78;
    const qy = qYs[qi] - 32;
    c.rect(qX, qy, 206, 64, {
      fill: arrived ? st.soft : '#FFFFFF',
      stroke: arrived ? st.accent : isTarget ? '#94A3B8' : '#E2E8F0',
      strokeWidth: arrived ? 2.5 : 1.5,
      r: 10,
    });
    c.text(qX + 14, qy + 25, queueNames[qi], {
      font: SANS_BOLD,
      size: 13,
      fill: isTarget ? '#0F172A' : '#94A3B8',
    });
    c.text(qX + 14, qy + 46, arrived ? 'Mensagem entregue (+1)' : isTarget ? 'Aguardando pacote...' : 'Não correspondeu', {
      font: SANS,
      size: 11.5,
      fill: arrived ? st.accent : '#64748B',
    });
    if (arrived) {
      c.circle(qX + 186, qy + 32, 11, { fill: st.accent });
      c.text(qX + 186, qy + 36, 'OK', { font: MONO_BOLD, size: 9, fill: '#FFFFFF', align: 'center' });
    }
  }

  // Animated Packet 1: Producer -> Exchange (localT 0.05..0.38)
  if (localT >= 0.05 && localT <= 0.42) {
    const p = easeInOut((localT - 0.05) / 0.33);
    const px = lerp(194, 286, p);
    c.rect(px - 28, prodY - 14, 56, 28, { fill: st.accent, stroke: '#FFFFFF', strokeWidth: 2, r: 8 });
    c.text(px, prodY + 4, 'MSG', { font: MONO_BOLD, size: 11, fill: '#FFFFFF', align: 'center' });
  }

  // Animated Packet(s) 2: Exchange -> Target Queues (localT 0.42..0.80)
  if (localT >= 0.42 && localT <= 0.84) {
    const p = easeInOut((localT - 0.42) / 0.38);
    for (const qi of st.targets) {
      const px = lerp(478, qX - 24, p);
      const py = lerp(exY, qYs[qi], p);
      c.rect(px - 22, py - 12, 44, 24, { fill: st.accent, stroke: '#FFFFFF', strokeWidth: 2, r: 7 });
      c.text(px, py + 4, 'MSG', { font: MONO_BOLD, size: 10, fill: '#FFFFFF', align: 'center' });
    }
  }

  c.footerBar(st.footer, st.soft, st.accent, '#0F172A');
}

// =========================================================================
// 2. BLOCKCHAIN — HASH CHAIN, AVALANCHE EFFECT & CONSENSUS
// =========================================================================
function drawBlockchain(c, frame, total) {
  const stageLen = total / 4;
  const stage = Math.min(3, Math.floor(frame / stageLen));
  const localT = (frame - stage * stageLen) / stageLen;

  const isTamper = stage === 1;
  const isAvalanche = stage === 2;
  const isRestored = stage === 3;

  const badge =
    stage === 0
      ? '1/4 CADEIA ÍNTEGRA'
      : stage === 1
      ? '2/4 ADULTERAÇÃO!'
      : stage === 2
      ? '3/4 EFEITO AVALANCHE'
      : '4/4 CONSENSO OK';

  const badgeBg = stage === 1 || stage === 2 ? '#DC2626' : '#16A34A';
  c.header('Blockchain · Encadeamento por Hash e Imutabilidade', badge, badgeBg);

  const b2Broken = isTamper || isAvalanche;
  const b3Broken = isAvalanche;

  const blocks = [
    {
      x: 34,
      title: 'Bloco #1 (Gênesis)',
      prev: '0000...0000',
      data: 'Contrato #01',
      hash: '7A9F...E12C',
      status: 'VÁLIDO',
      broken: false,
    },
    {
      x: 318,
      title: 'Bloco #2',
      prev: '7A9F...E12C',
      data: b2Broken ? 'R$ 99.000 (FRAUDE!)' : 'R$ 50.000 (OK)',
      hash: b2Broken ? 'FF02...99AA' : '3C4E...88B1',
      status: b2Broken ? 'HASH MUDOU!' : 'VÁLIDO',
      broken: b2Broken,
    },
    {
      x: 602,
      title: 'Bloco #3',
      prev: '3C4E...88B1',
      data: 'Entrega Confirmada',
      hash: '9B1D...44F0',
      status: b3Broken ? 'LINK QUEBRADO!' : 'VÁLIDO',
      broken: b3Broken,
    },
  ];

  // Arrows between blocks (block width = 204, gaps: 238..318 and 522..602)
  const link1Color = '#16A34A';
  const link2Color = b3Broken ? '#DC2626' : isTamper ? '#F59E0B' : '#16A34A';

  c.arrow(242, 212, 312, 212, { stroke: link1Color, strokeWidth: 4 });
  c.arrow(526, 212, 596, 212, { stroke: link2Color, strokeWidth: 4 });

  // Draw the 3 Block cards
  for (let i = 0; i < 3; i++) {
    const b = blocks[i];
    const borderCol = b.broken ? '#DC2626' : '#1E3A8A';
    const headerCol = b.broken ? '#DC2626' : '#1E3A8A';
    const bgCol = b.broken ? '#FEF2F2' : '#FFFFFF';
    const pulse = (stage === 0 && Math.floor(localT * 3) === i) || (isTamper && i === 1) || (isAvalanche && i === 2);

    c.rect(b.x, 108, 204, 198, {
      fill: bgCol,
      stroke: borderCol,
      strokeWidth: pulse ? 3.5 : 2,
      r: 12,
    });
    c.rect(b.x, 108, 204, 36, { fill: headerCol, r: 12 });
    c.rect(b.x, 130, 204, 14, { fill: headerCol });
    c.text(b.x + 102, 131, b.title, { font: SANS_BOLD, size: 13.5, fill: '#FFFFFF', align: 'center' });

    // prevHash
    c.text(b.x + 12, 165, 'Prev Hash:', { font: SANS_BOLD, size: 11, fill: '#64748B' });
    c.rect(b.x + 12, 171, 180, 24, {
      fill: b3Broken && i === 2 ? '#FEE2E2' : '#F1F5F9',
      stroke: b3Broken && i === 2 ? '#DC2626' : '#CBD5E1',
      strokeWidth: 1,
      r: 6,
    });
    c.text(b.x + 20, 187, b.prev, {
      font: MONO_SEMI,
      size: 11,
      fill: b3Broken && i === 2 ? '#DC2626' : '#334155',
    });

    // Dados
    c.text(b.x + 12, 213, 'Dados (Merkle Root):', { font: SANS_BOLD, size: 11, fill: '#64748B' });
    c.text(b.x + 12, 231, b.data, {
      font: b.broken && i === 1 ? SANS_BOLD : SANS,
      size: 12,
      fill: b.broken && i === 1 ? '#DC2626' : '#0F172A',
    });

    // Current hash
    c.text(b.x + 12, 255, 'Hash SHA-256:', { font: SANS_BOLD, size: 11, fill: '#64748B' });
    c.rect(b.x + 12, 261, 180, 26, {
      fill: b.broken ? '#FEE2E2' : '#EFF6FF',
      stroke: b.broken ? '#DC2626' : '#2563EB',
      strokeWidth: 1.2,
      r: 6,
    });
    c.text(b.x + 20, 278, b.hash, {
      font: MONO_BOLD,
      size: 11.5,
      fill: b.broken ? '#DC2626' : '#1E3A8A',
    });
  }

  // Link status pills cleanly centered inside the 80px gaps
  c.rect(248, 174, 60, 24, { fill: '#DCFCE7', stroke: '#16A34A', strokeWidth: 1.2, r: 6 });
  c.text(278, 190, 'IGUAL', { font: MONO_BOLD, size: 10.5, fill: '#15803D', align: 'center' });

  if (b3Broken) {
    c.rect(531, 174, 62, 24, { fill: '#FEE2E2', stroke: '#DC2626', strokeWidth: 1.5, r: 6 });
    c.text(562, 190, 'DIF !=', { font: MONO_BOLD, size: 10.5, fill: '#DC2626', align: 'center' });
  } else if (!isTamper) {
    c.rect(532, 174, 60, 24, { fill: '#DCFCE7', stroke: '#16A34A', strokeWidth: 1.2, r: 6 });
    c.text(562, 190, 'IGUAL', { font: MONO_BOLD, size: 10.5, fill: '#15803D', align: 'center' });
  }

  // Consensus Nodes Strip (y: 324..374)
  const nodes = ['Nó Validador A', 'Nó Validador B', 'Nó Validador C'];
  for (let ni = 0; ni < 3; ni++) {
    const nx = 96 + ni * 226;
    const ok = !isAvalanche;
    const nodeText = isRestored
      ? `${nodes[ni]}: REJEITOU FRAUDE`
      : isAvalanche
      ? `${nodes[ni]}: DIVERGÊNCIA!`
      : `${nodes[ni]}: CONSENSO OK`;
    c.rect(nx, 326, 200, 40, {
      fill: ok ? '#F0FDF4' : '#FEF2F2',
      stroke: ok ? '#16A34A' : '#DC2626',
      strokeWidth: 1.5,
      r: 10,
    });
    c.text(nx + 100, 350, nodeText, {
      font: SANS_BOLD,
      size: 11.5,
      fill: ok ? '#15803D' : '#DC2626',
      align: 'center',
    });
  }

  const footers = [
    'Cada bloco guarda o Hash do bloco anterior: cadeia íntegra e verificável em O(log n) via Merkle Tree.',
    'Ao alterar 1 bit no Bloco #2, o efeito avalanche gera um Hash SHA-256 totalmente diferente (FF02...).',
    'O Bloco #3 ainda aponta para 3C4E...: o elo quebra e toda a cadeia subsequente é invalidada!',
    'Os nós de consenso rejeitam a cópia adulterada. Dica LGPD: dados pessoais off-chain + Hash on-chain.',
  ];
  c.footerBar(
    footers[stage],
    stage === 1 || stage === 2 ? '#FEF2F2' : '#F0FDF4',
    stage === 1 || stage === 2 ? '#FCA5A5' : '#86EFAC',
    stage === 1 || stage === 2 ? '#991B1B' : '#14532D'
  );
}

// =========================================================================
// 3. HTML5, CSS3 & BOOTSTRAP — 12-COLUMN RESPONSIVE GRID + BOX MODEL
// =========================================================================
function drawHtmlCssBootstrap(c, frame, total) {
  const stageLen = total / 4;
  const stage = Math.min(3, Math.floor(frame / stageLen));
  const localT = (frame - stage * stageLen) / stageLen;

  const badges = [
    '1/4 MOBILE (col-12)',
    '2/4 TABLET (col-md-6)',
    '3/4 DESKTOP (col-lg-4)',
    '4/4 CSS BOX MODEL',
  ];
  const badgeColors = ['#EA580C', '#2563EB', '#16A34A', '#7C3AED'];
  c.header('HTML5, CSS3 & Bootstrap 5 · Grid de 12 Colunas e Box Model', badges[stage], badgeColors[stage]);

  if (stage < 3) {
    // Responsive Bootstrap Grid simulation
    const targetWidths = [300, 520, 740];
    const prevW = stage === 0 ? 300 : targetWidths[stage - 1];
    const vpW = lerp(prevW, targetWidths[stage], easeInOut(clamp(localT * 2.2)));
    const vpX = (W - vpW) / 2;
    const vpY = 92;
    const vpH = 278;

    // Browser window frame
    c.rect(vpX, vpY, vpW, vpH, { fill: '#FFFFFF', stroke: '#1E3A8A', strokeWidth: 2.2, r: 12 });
    c.rect(vpX, vpY, vpW, 30, { fill: '#E2E8F0', r: 12 });
    c.rect(vpX, vpY + 18, vpW, 12, { fill: '#E2E8F0' });
    c.circle(vpX + 16, vpY + 15, 4.5, { fill: '#EF4444' });
    c.circle(vpX + 30, vpY + 15, 4.5, { fill: '#F59E0B' });
    c.circle(vpX + 44, vpY + 15, 4.5, { fill: '#16A34A' });

    const vpLabel =
      stage === 0
        ? 'Viewport: 360px (xs) · 1 card/linha'
        : stage === 1
        ? 'Viewport: 768px (md) · 2 cards/linha'
        : 'Viewport: 1140px (lg) · 3 cards/linha';
    c.text(vpX + vpW / 2, vpY + 20, vpLabel, { font: MONO_BOLD, size: 11, fill: '#1E293B', align: 'center' });

    // 12-column translucent grid background
    const innerX = vpX + 14;
    const innerW = vpW - 28;
    const colW = innerW / 12;
    for (let col = 0; col < 12; col++) {
      c.rect(innerX + col * colW + 1.5, vpY + 38, colW - 3, vpH - 48, {
        fill: '#F1F5F9',
        stroke: '#E2E8F0',
        strokeWidth: 0.7,
        r: 3,
      });
      if (stage >= 1 || col % 2 === 0) {
        c.text(innerX + col * colW + colW / 2, vpY + 52, String(col + 1), {
          font: MONO,
          size: 9,
          fill: '#94A3B8',
          align: 'center',
        });
      }
    }

    // Cards layout based on stage
    const cardColors = [
      { bg: '#EFF6FF', border: '#2563EB', text: '#1D4ED8', title: 'Card 1' },
      { bg: '#FFF7ED', border: '#EA580C', text: '#C2410C', title: 'Card 2' },
      { bg: '#F0FDF4', border: '#16A34A', text: '#15803D', title: 'Card 3' },
    ];

    const startY = vpY + 62;
    if (stage === 0) {
      // 1 card per row (col-12)
      for (let i = 0; i < 3; i++) {
        const cy = startY + i * 66;
        c.rect(innerX + 4, cy, innerW - 8, 56, {
          fill: cardColors[i].bg,
          stroke: cardColors[i].border,
          strokeWidth: 2,
          r: 8,
        });
        c.text(innerX + innerW / 2, cy + 24, `${cardColors[i].title} · .col-12`, {
          font: SANS_BOLD,
          size: 13,
          fill: cardColors[i].text,
          align: 'center',
        });
        c.text(innerX + innerW / 2, cy + 44, '12/12 colunas (100%)', {
          font: MONO,
          size: 10.5,
          fill: '#475569',
          align: 'center',
        });
      }
    } else if (stage === 1) {
      // 2 cards on row 1 (col-md-6), 3rd wraps below
      const halfW = (innerW - 14) / 2;
      const positions = [
        { x: innerX + 4, y: startY, w: halfW, h: 92 },
        { x: innerX + 10 + halfW, y: startY, w: halfW, h: 92 },
        { x: innerX + 4, y: startY + 102, w: halfW, h: 92 },
      ];
      for (let i = 0; i < 3; i++) {
        const p = positions[i];
        c.rect(p.x, p.y, p.w, p.h, {
          fill: cardColors[i].bg,
          stroke: cardColors[i].border,
          strokeWidth: 2,
          r: 9,
        });
        c.text(p.x + p.w / 2, p.y + 38, `${cardColors[i].title} · .col-md-6`, {
          font: SANS_BOLD,
          size: 13,
          fill: cardColors[i].text,
          align: 'center',
        });
        c.text(p.x + p.w / 2, p.y + 62, '6/12 colunas (50%)', {
          font: MONO_SEMI,
          size: 11,
          fill: '#475569',
          align: 'center',
        });
      }
    } else {
      // 3 cards side by side (col-lg-4)
      const thirdW = (innerW - 20) / 3;
      for (let i = 0; i < 3; i++) {
        const cx = innerX + 4 + i * (thirdW + 6);
        c.rect(cx, startY + 12, thirdW, 168, {
          fill: cardColors[i].bg,
          stroke: cardColors[i].border,
          strokeWidth: 2.2,
          r: 10,
        });
        c.text(cx + thirdW / 2, startY + 74, cardColors[i].title, {
          font: SANS_BOLD,
          size: 15,
          fill: cardColors[i].text,
          align: 'center',
        });
        c.text(cx + thirdW / 2, startY + 102, '.col-lg-4', {
          font: MONO_BOLD,
          size: 13,
          fill: '#0F172A',
          align: 'center',
        });
        c.text(cx + thirdW / 2, startY + 128, '4/12 colunas', {
          font: MONO,
          size: 11,
          fill: '#475569',
          align: 'center',
        });
        c.text(cx + thirdW / 2, startY + 150, '12 / 4 = 3 por linha', {
          font: SANS_BOLD,
          size: 11,
          fill: cardColors[i].text,
          align: 'center',
        });
      }
    }
  } else {
    // Stage 4: CSS Box Model + border-box vs content-box
    const pulseLayer = Math.floor(localT * 4) % 4;
    // Left: Concentric Box Model diagram
    c.rect(42, 94, 410, 272, {
      fill: '#FEF3C7',
      stroke: pulseLayer === 0 ? '#D97706' : '#F59E0B',
      strokeWidth: pulseLayer === 0 ? 3.5 : 2,
      r: 12,
    });
    c.text(60, 118, 'MARGIN (espaço externo)', { font: MONO_BOLD, size: 11.5, fill: '#92400E' });

    c.rect(72, 130, 350, 206, {
      fill: '#1E3A8A',
      stroke: pulseLayer === 1 ? '#60A5FA' : '#1E3A8A',
      strokeWidth: pulseLayer === 1 ? 3.5 : 2,
      r: 10,
    });
    c.text(90, 152, 'BORDER (5px)', { font: MONO_BOLD, size: 11.5, fill: '#FFFFFF' });

    c.rect(100, 164, 294, 142, {
      fill: '#DCFCE7',
      stroke: pulseLayer === 2 ? '#15803D' : '#16A34A',
      strokeWidth: pulseLayer === 2 ? 3.5 : 2,
      r: 8,
    });
    c.text(116, 186, 'PADDING (20px interno)', { font: MONO_BOLD, size: 11.5, fill: '#166534' });

    c.rect(134, 200, 226, 76, {
      fill: '#2563EB',
      stroke: pulseLayer === 3 ? '#93C5FD' : '#1D4ED8',
      strokeWidth: pulseLayer === 3 ? 3.5 : 2,
      r: 8,
    });
    c.text(247, 236, 'CONTENT', { font: SANS_BOLD, size: 15, fill: '#FFFFFF', align: 'center' });
    c.text(247, 258, 'width: 200px', { font: MONO_BOLD, size: 12, fill: '#DBEAFE', align: 'center' });

    // Right: Comparison boxes
    c.rect(476, 94, 322, 126, { fill: '#FEF2F2', stroke: '#DC2626', strokeWidth: 2, r: 12 });
    c.text(494, 122, 'box-sizing: content-box (padrão)', { font: SANS_BOLD, size: 13.5, fill: '#991B1B' });
    c.text(494, 148, 'width: 200px + padding (40px)', { font: MONO, size: 11.5, fill: '#334155' });
    c.text(494, 168, '+ border (10px) = 250px TOTAIS!', { font: MONO_BOLD, size: 12, fill: '#DC2626' });
    c.text(494, 198, 'Padding e borda SOMAM por fora.', { font: SANS, size: 12, fill: '#7F1D1D' });

    c.rect(476, 240, 322, 126, { fill: '#F0FDF4', stroke: '#16A34A', strokeWidth: 2.5, r: 12 });
    c.text(494, 268, 'box-sizing: border-box (Bootstrap)', { font: SANS_BOLD, size: 13.5, fill: '#166534' });
    c.text(494, 294, 'width: 200px JÁ INCLUI padding', { font: MONO, size: 11.5, fill: '#334155' });
    c.text(494, 314, 'e border -> Largura final = 200px', { font: MONO_BOLD, size: 12, fill: '#15803D' });
    c.text(494, 344, 'Evita quebrar o grid de 12 colunas!', { font: SANS_BOLD, size: 12, fill: '#14532D' });
  }

  const footers = [
    'Mobile-First: class="col-12 col-md-6 col-lg-4" inicia com 1 card por linha em telas pequenas.',
    'A partir de 768px (md), .col-md-6 ocupa 6 de 12 colunas -> 2 cards lado a lado.',
    'A partir de 992px (lg), .col-lg-4 ocupa 4 de 12 colunas -> 3 cards na mesma linha (12 / 4 = 3).',
    'Box Model: content-box SOMA padding + border ao width; border-box INCLUI tudo dentro do width!',
  ];
  c.footerBar(footers[stage], '#EFF6FF', '#BFDBFE', '#1E3A8A');
}

// =========================================================================
// 4. JAVASCRIPT — EVENT LOOP (CALL STACK, MICROTASKS & MACROTASKS)
// =========================================================================
function drawJavaScriptEventLoop(c, frame, total) {
  // 8 logical execution steps across total frames
  const steps = [
    {
      badge: 'PASSO 1/6 · SÍNCRONO',
      badgeBg: '#2563EB',
      line: 0,
      stack: ['console.log("A")'],
      micro: [],
      macro: [],
      out: ['> A'],
      footer: '1) Call Stack executa código síncrono imediatamente -> imprime "A".',
    },
    {
      badge: 'PASSO 2/6 · MACROTASK',
      badgeBg: '#EA580C',
      line: 1,
      stack: ['setTimeout(B, 0)'],
      micro: [],
      macro: ['cb: log("B")'],
      out: ['> A'],
      footer: '2) setTimeout(..., 0) agenda callback na fila de Macrotasks (não executa agora!).',
    },
    {
      badge: 'PASSO 3/6 · MICROTASK',
      badgeBg: '#7C3AED',
      line: 2,
      stack: ['Promise.then(C)'],
      micro: ['then: log("C")'],
      macro: ['cb: log("B")'],
      out: ['> A'],
      footer: '3) Promise resolvida agenda callback na fila de Microtasks (prioridade alta!).',
    },
    {
      badge: 'PASSO 4/6 · SÍNCRONO',
      badgeBg: '#2563EB',
      line: 3,
      stack: ['console.log("D")'],
      micro: ['then: log("C")'],
      macro: ['cb: log("B")'],
      out: ['> A', '> D'],
      footer: '4) Última linha síncrona executa na Call Stack -> imprime "D".',
    },
    {
      badge: 'PASSO 5/6 · DRENA MICRO',
      badgeBg: '#7C3AED',
      line: 2,
      stack: ['then: log("C")'],
      micro: [],
      macro: ['cb: log("B")'],
      out: ['> A', '> D', '> C'],
      footer: '5) Call Stack vazia! Event Loop executa MICROTASKS (Promise) ANTES de setTimeout -> "C".',
    },
    {
      badge: 'PASSO 6/6 · MACROTASK',
      badgeBg: '#16A34A',
      line: 1,
      stack: ['cb: log("B")'],
      micro: [],
      macro: [],
      out: ['> A', '> D', '> C', '> B'],
      footer: '6) Só após esvaziar Microtasks roda a Macrotask (setTimeout) -> Saída final: A, D, C, B!',
    },
  ];

  // Give last step slightly longer hold
  const weights = [1, 1, 1, 1, 1.2, 1.8];
  const wSum = weights.reduce((a, b) => a + b, 0);
  const progress = (frame / total) * wSum;
  let acc = 0;
  let sIdx = 0;
  for (let i = 0; i < steps.length; i++) {
    acc += weights[i];
    if (progress < acc) {
      sIdx = i;
      break;
    }
    sIdx = steps.length - 1;
  }

  const st = steps[sIdx];
  c.header('JavaScript · Event Loop: Call Stack, Microtasks e Macrotasks', st.badge, st.badgeBg);

  // Left: Code editor panel
  c.rect(34, 92, 332, 198, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
  c.text(50, 118, 'codigo-de-prova.js', { font: MONO_BOLD, size: 11.5, fill: '#94A3B8' });
  c.line(34, 128, 366, 128, { stroke: '#1E293B', strokeWidth: 1.5 });

  const codeLines = [
    '1  console.log("A");',
    '2  setTimeout(() => log("B"), 0);',
    '3  Promise.resolve().then(() => log("C"));',
    '4  console.log("D");',
  ];
  for (let li = 0; li < codeLines.length; li++) {
    const ly = 148 + li * 34;
    if (st.line === li) {
      c.rect(42, ly - 16, 316, 28, { fill: '#1E3A8A', stroke: '#60A5FA', strokeWidth: 1.2, r: 6 });
    }
    c.text(50, ly + 2, codeLines[li], {
      font: st.line === li ? MONO_BOLD : MONO,
      size: 11.2,
      fill: st.line === li ? '#FFFFFF' : '#CBD5E1',
    });
  }

  // Bottom-Left: Console Output
  c.rect(34, 304, 332, 74, { fill: '#F0FDF4', stroke: '#16A34A', strokeWidth: 2, r: 12 });
  c.text(50, 327, 'CONSOLE OUTPUT:', { font: SANS_BOLD, size: 11.5, fill: '#166534' });
  for (let oi = 0; oi < st.out.length; oi++) {
    const ox = 50 + oi * 74;
    const isLatest = oi === st.out.length - 1;
    c.rect(ox, 338, 62, 28, {
      fill: isLatest ? '#16A34A' : '#DCFCE7',
      stroke: '#16A34A',
      strokeWidth: 1.5,
      r: 7,
    });
    c.text(ox + 31, 356, st.out[oi], {
      font: MONO_BOLD,
      size: 13,
      fill: isLatest ? '#FFFFFF' : '#14532D',
      align: 'center',
    });
  }

  // Right Top: Call Stack
  c.rect(392, 92, 412, 86, { fill: '#EFF6FF', stroke: '#2563EB', strokeWidth: 2, r: 12 });
  c.text(410, 116, '1. CALL STACK (Execução Síncrona)', { font: SANS_BOLD, size: 12.5, fill: '#1E3A8A' });
  if (st.stack.length > 0) {
    c.rect(410, 128, 376, 36, { fill: '#2563EB', r: 8 });
    c.text(598, 151, st.stack[0], { font: MONO_BOLD, size: 13, fill: '#FFFFFF', align: 'center' });
  }

  // Right Middle: Microtasks (Promise)
  const microActive = st.micro.length > 0;
  c.rect(392, 192, 412, 86, {
    fill: microActive ? '#F5F3FF' : '#F8FAFC',
    stroke: microActive ? '#7C3AED' : '#CBD5E1',
    strokeWidth: microActive ? 2.5 : 1.5,
    r: 12,
  });
  c.text(410, 216, '2. MICROTASKS (Promise.then / await) · PRIORIDADE', {
    font: SANS_BOLD,
    size: 12,
    fill: microActive ? '#6D28D9' : '#64748B',
  });
  if (microActive) {
    c.rect(410, 228, 376, 36, { fill: '#7C3AED', r: 8 });
    c.text(598, 251, st.micro[0], { font: MONO_BOLD, size: 13, fill: '#FFFFFF', align: 'center' });
  } else {
    c.text(598, 252, '(fila vazia)', { font: MONO, size: 12, fill: '#94A3B8', align: 'center' });
  }

  // Right Bottom: Macrotasks (setTimeout)
  const macroActive = st.macro.length > 0;
  c.rect(392, 292, 412, 86, {
    fill: macroActive ? '#FFF7ED' : '#F8FAFC',
    stroke: macroActive ? '#EA580C' : '#CBD5E1',
    strokeWidth: macroActive ? 2.5 : 1.5,
    r: 12,
  });
  c.text(410, 316, '3. MACROTASKS (setTimeout / setInterval)', {
    font: SANS_BOLD,
    size: 12,
    fill: macroActive ? '#C2410C' : '#64748B',
  });
  if (macroActive) {
    c.rect(410, 328, 376, 36, { fill: '#EA580C', r: 8 });
    c.text(598, 351, st.macro[0], { font: MONO_BOLD, size: 13, fill: '#FFFFFF', align: 'center' });
  } else {
    c.text(598, 352, '(fila vazia)', { font: MONO, size: 12, fill: '#94A3B8', align: 'center' });
  }

  c.footerBar(st.footer, '#EFF6FF', '#BFDBFE', '#1E3A8A');
}

await renderGif('mensageria-exchanges', 80, 4, drawMensageria);
await renderGif('blockchain-cadeia', 48, 2.5, drawBlockchain);
await renderGif('html-css-bootstrap-grid', 72, 3.33, drawHtmlCssBootstrap);
await renderGif('javascript-event-loop', 48, 2.5, drawJavaScriptEventLoop);

fs.rmSync(TMP_ROOT, { recursive: true, force: true });
console.log('All 4 educational GIFs generated successfully!');
