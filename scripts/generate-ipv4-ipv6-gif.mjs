import fs from 'node:fs';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public/assets/gifs');
const TMP_ROOT = '/tmp/flashconcursoti_ip_gif';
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
    this.text(32, 49, title, { font: SANS_BOLD, size: 16, fill: '#FFFFFF' });
    const bw = Math.max(170, badgeText.length * 8.4 + 24);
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

function drawIpFrame(c, i) {
  const stage = Math.floor(i / 12); // 0..3
  const local = i % 12;

  const badges = [
    ['1. ANATOMIA IPV4', '#2563EB'],
    ['2. CALCULO MASCARA', '#059669'],
    ['3. ANATOMIA IPV6', '#7C3AED'],
    ['4. ABREVIACAO IPV6', '#D97706'],
  ];

  c.header('Enderecamento IPv4 e IPv6: Bits, Mascaras e Sub-redes', badges[stage][0], badges[stage][1]);
  c.stageTabs(['1. Octetos IPv4', '2. Mascara & Salto', '3. Hextetos IPv6', '4. Regras & Tipos'], stage);

  if (stage === 0) {
    // IPv4: 192.168.10.75/26 -> 4 octetos + pesos binários no 4º octeto
    const octs = [
      { dec: '192', bin: '11000000', lbl: '1o Octeto (8b)', role: 'REDE', bg: '#EFF6FF', bd: '#2563EB', col: '#1D4ED8' },
      { dec: '168', bin: '10101000', lbl: '2o Octeto (8b)', role: 'REDE', bg: '#EFF6FF', bd: '#2563EB', col: '#1D4ED8' },
      { dec: '10', bin: '00001010', lbl: '3o Octeto (8b)', role: 'REDE', bg: '#EFF6FF', bd: '#2563EB', col: '#1D4ED8' },
      { dec: '75', bin: '01 | 001011', lbl: '4o Octeto (2b+6b)', role: '2b REDE + 6b HOST', bg: '#FFF7ED', bd: '#EA580C', col: '#C2410C' },
    ];
    const hlOct = Math.min(3, Math.floor(local / 3));

    octs.forEach((o, idx) => {
      const x = 34 + idx * 196;
      const act = idx === hlOct;
      c.rect(x, 126, 184, 108, { fill: o.bg, stroke: o.bd, strokeWidth: act ? 3.4 : 1.6, r: 12 });
      c.text(x + 92, 152, o.lbl, { font: SANS_BOLD, size: 11.2, fill: '#475569', align: 'center' });
      c.text(x + 92, 184, o.dec, { font: MONO_BOLD, size: 22, fill: o.col, align: 'center' });
      c.text(x + 92, 206, o.bin, { font: MONO_SEMI, size: 11.2, fill: '#0F172A', align: 'center' });
      c.text(x + 92, 224, o.role, { font: SANS_BOLD, size: 10, fill: o.col, align: 'center' });
      if (idx < 3) {
        c.text(x + 190, 182, '.', { font: MONO_BOLD, size: 22, fill: '#64748B', align: 'center' });
      }
    });

    // Pesos dos 8 bits de um octeto (75 = 64 + 8 + 2 + 1)
    c.rect(34, 248, 772, 130, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(420, 272, 'O que cada bit vale no 4o octeto (75 = 64 + 8 + 2 + 1) — Prefixo /26:', {
      font: SANS_BOLD,
      size: 12.2,
      fill: '#38BDF8',
      align: 'center',
    });

    const weights = ['128', '64', '32', '16', '8', '4', '2', '1'];
    const bits75 = ['0', '1', '0', '0', '1', '0', '1', '1'];
    weights.forEach((w, idx) => {
      const bx = 66 + idx * 89;
      const isNet = idx < 2;
      const isOne = bits75[idx] === '1';
      c.rect(bx, 286, 78, 30, {
        fill: isNet ? '#1E3A8A' : '#1E293B',
        stroke: isNet ? '#60A5FA' : '#64748B',
        strokeWidth: 1.4,
        r: 6,
      });
      c.text(bx + 39, 306, w, { font: MONO_BOLD, size: 12, fill: isNet ? '#93C5FD' : '#CBD5E1', align: 'center' });

      c.rect(bx, 322, 78, 28, {
        fill: isOne ? (isNet ? '#2563EB' : '#059669') : '#0F172A',
        stroke: isOne ? '#FFFFFF' : '#475569',
        strokeWidth: 1.3,
        r: 6,
      });
      c.text(bx + 39, 341, bits75[idx], { font: MONO_BOLD, size: 13, fill: isOne ? '#FFFFFF' : '#64748B', align: 'center' });
    });

    c.text(150, 368, '2 bits REDE (128+64=192)', { font: SANS_BOLD, size: 11, fill: '#93C5FD', align: 'center' });
    c.text(510, 368, '6 bits HOST -> 2^6 - 2 = 62 hosts validos', { font: SANS_BOLD, size: 11, fill: '#34D399', align: 'center' });

    c.footerBar('IPv4 = 32 bits em 4 octetos decimais (0 a 255). Cada bit tem peso binario: 128, 64, 32, 16, 8, 4, 2, 1', '#EFF6FF', '#93C5FD', '#1E3A8A');
  } else if (stage === 1) {
    // Técnica do Salto (Bloco Mágico) para 192.168.10.75/26
    const step = Math.min(3, Math.floor(local / 3));

    c.rect(34, 126, 370, 252, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(52, 152, 'Metodo do Salto: 192.168.10.75 /26', { font: MONO_BOLD, size: 12, fill: '#34D399' });

    const calcLines = [
      { t: '1) /26 = 8 + 8 + 8 + 2 bits em "1"', c: '#F8FAFC', s: 0 },
      { t: '   2 bits -> 128 + 64 = 192', c: '#38BDF8', s: 0 },
      { t: '   Mascara: 255.255.255.192', c: '#FDE047', s: 0 },
      { t: '2) Salto (Bloco) = 256 - 192 = 64', c: '#34D399', s: 1 },
      { t: '   Sub-redes: .0 | .64 | .128 | .192', c: '#E2E8F0', s: 1 },
      { t: '3) Onde cai o IP .75? No bloco .64!', c: '#FDBA74', s: 2 },
      { t: '   Rede:      192.168.10.64', c: '#93C5FD', s: 2 },
      { t: '   Broadcast: 192.168.10.127 (128-1)', c: '#FCA5A5', s: 2 },
      { t: '4) Hosts validos: .65 ate .126', c: '#34D399', s: 3 },
      { t: '   Total: 2^6 - 2 = 62 enderecos', c: '#FDE047', s: 3 },
    ];
    calcLines.forEach((ln, idx) => {
      const y = 178 + idx * 20;
      if (ln.s === step) c.rect(42, y - 14, 354, 19, { fill: '#1E293B', r: 4 });
      c.text(50, y, ln.t, { font: MONO, size: 10.6, fill: ln.c });
    });

    // Right visual: 4 subnet blocks of /26
    c.rect(424, 126, 382, 252, { fill: '#F8FAFC', stroke: '#CBD5E1', strokeWidth: 1.8, r: 12 });
    c.text(615, 152, 'As 4 Sub-redes de /26 (Salto = 64)', { font: SANS_BOLD, size: 13, fill: '#0F172A', align: 'center' });

    const blocks = [
      { rng: 'Sub-rede 0:  .0   a  .63', det: 'Rede .0  | Broadcast .63', active: false },
      { rng: 'Sub-rede 1:  .64  a  .127  <- .75 aqui!', det: 'Rede .64 | Hosts .65-.126 | Bcst .127', active: true },
      { rng: 'Sub-rede 2:  .128 a  .191', det: 'Rede .128 | Broadcast .191', active: false },
      { rng: 'Sub-rede 3:  .192 a  .255', det: 'Rede .192 | Broadcast .255', active: false },
    ];
    blocks.forEach((b, idx) => {
      const y = 168 + idx * 50;
      const isHl = b.active && step >= 2;
      c.rect(442, y, 346, 42, {
        fill: isHl ? '#ECFDF5' : '#FFFFFF',
        stroke: isHl ? '#059669' : '#CBD5E1',
        strokeWidth: isHl ? 2.8 : 1.3,
        r: 8,
      });
      c.text(456, y + 18, b.rng, { font: MONO_BOLD, size: 10.6, fill: isHl ? '#065F46' : '#1E293B' });
      c.text(456, y + 34, b.det, { font: SANS, size: 10.5, fill: isHl ? '#047857' : '#64748B' });
    });

    c.footerBar('Salto = 256 - octeto da mascara! Broadcast = proxima sub-rede - 1; Hosts validos = 2^(bits host) - 2', '#ECFDF5', '#6EE7B7', '#065F46');
  } else if (stage === 2) {
    // IPv6 Anatomy: 128 bits = 8 hextetos = 32 hex digits (1 hex = 4 bits)
    const activeGrp = Math.floor(local / 4); // 0=Global, 1=Subnet, 2=Interface

    c.rect(34, 126, 772, 128, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(420, 152, 'Endereco IPv6 completo: 128 bits = 8 hextetos de 16 bits (32 algarismos hex)', {
      font: SANS_BOLD,
      size: 12.2,
      fill: '#C4B5FD',
      align: 'center',
    });

    const hexs = ['2001', '0db8', '85a3', '0010', '0000', '0000', '0000', '0001'];
    hexs.forEach((hx, idx) => {
      const x = 48 + idx * 93;
      const grp = idx < 3 ? 0 : idx === 3 ? 1 : 2;
      const colors = [
        ['#1E3A8A', '#60A5FA', '#BFDBFE'],
        ['#78350F', '#F59E0B', '#FDE68A'],
        ['#064E3B', '#10B981', '#A7F3D0'],
      ][grp];
      const act = grp === activeGrp;
      c.rect(x, 168, 84, 42, { fill: colors[0], stroke: colors[1], strokeWidth: act ? 3 : 1.4, r: 8 });
      c.text(x + 42, 196, hx, { font: MONO_BOLD, size: 15, fill: '#FFFFFF', align: 'center' });
      if (idx < 7) c.text(x + 88.5, 195, ':', { font: MONO_BOLD, size: 15, fill: '#94A3B8', align: 'center' });
    });

    // Brackets labels under hextets
    c.rect(48, 218, 270, 24, { fill: '#1D4ED8', r: 6 });
    c.text(183, 234, 'Prefixo Global (/48 = 3 hextetos)', { font: SANS_BOLD, size: 10.6, fill: '#FFFFFF', align: 'center' });

    c.rect(327, 218, 84, 24, { fill: '#D97706', r: 6 });
    c.text(369, 234, 'Subnet (16b)', { font: SANS_BOLD, size: 10, fill: '#FFFFFF', align: 'center' });

    c.rect(420, 218, 363, 24, { fill: '#059669', r: 6 });
    c.text(601, 234, 'Interface ID (64 bits = 4 hextetos finais)', { font: SANS_BOLD, size: 10.6, fill: '#FFFFFF', align: 'center' });

    // Bottom explanation of 1 hex digit = 4 bits (nibble)
    c.rect(34, 268, 772, 110, { fill: '#F5F3FF', stroke: '#7C3AED', strokeWidth: 1.8, r: 12 });
    c.text(420, 294, 'O que cada algarismo hexadecimal (0-9, A-F) representa no IPv6?', {
      font: SANS_BOLD,
      size: 13.5,
      fill: '#5B21B6',
      align: 'center',
    });

    const nibs = [
      ['2', '0010 (4 bits)'],
      ['0', '0000 (4 bits)'],
      ['d (13)', '1101 (4 bits)'],
      ['b (11)', '1011 (4 bits)'],
      ['8', '1000 (4 bits)'],
    ];
    nibs.forEach((nb, idx) => {
      const x = 52 + idx * 149;
      c.rect(x, 310, 138, 54, { fill: '#FFFFFF', stroke: '#C4B5FD', strokeWidth: 1.5, r: 8 });
      c.text(x + 69, 332, nb[0], { font: MONO_BOLD, size: 13.5, fill: '#6D28D9', align: 'center' });
      c.text(x + 69, 353, nb[1], { font: MONO, size: 10.6, fill: '#334155', align: 'center' });
    });

    c.footerBar('Cada algarismo hexadecimal vale 4 bits (1 nibble) -> 4 algarismos = 16 bits (1 hexteto) -> 8 x 16 = 128 bits', '#F5F3FF', '#C4B5FD', '#5B21B6');
  } else {
    // Stage 3: IPv6 Abbreviation rules + Types
    const phase = Math.floor(local / 4); // 0, 1, 2
    c.rect(34, 126, 772, 126, { fill: '#0F172A', stroke: '#334155', strokeWidth: 2, r: 12 });
    c.text(54, 150, 'Abreviacao Oficial IPv6 (RFC 5952):', { font: SANS_BOLD, size: 12.5, fill: '#FDE047' });

    const rows = [
      { lbl: 'Original (128 bits):', val: '2001:0db8:0000:0000:0000:0000:000a:0001', col: '#CBD5E1', p: 0 },
      { lbl: 'Regra 1 (zeros esq.):', val: '2001:db8:0:0:0:0:a:1', col: '#38BDF8', p: 1 },
      { lbl: 'Regra 2 ("::" 1 vez):', val: '2001:db8::a:1   (PROIBIDO usar "::" 2 vezes!)', col: '#34D399', p: 2 },
    ];
    rows.forEach((r, idx) => {
      const y = 178 + idx * 28;
      if (r.p === phase) c.rect(46, y - 16, 748, 24, { fill: '#1E293B', r: 5 });
      c.text(56, y, r.lbl, { font: SANS_BOLD, size: 11.5, fill: '#94A3B8' });
      c.text(225, y, r.val, { font: MONO_BOLD, size: 12, fill: r.col });
    });

    const types = [
      { t: 'Global Unicast', p: '2000::/3', d: 'Roteavel na Internet', bg: '#EFF6FF', bd: '#2563EB', col: '#1D4ED8' },
      { t: 'Link-Local', p: 'fe80::/10', d: 'Rede local (nao roteia)', bg: '#ECFDF5', bd: '#10B981', col: '#047857' },
      { t: 'Multicast', p: 'ff00::/8', d: 'Substitui o Broadcast!', bg: '#FFF7ED', bd: '#EA580C', col: '#C2410C' },
      { t: 'Loopback / ULA', p: '::1 | fc00::/7', d: 'Localhost / Privado', bg: '#F5F3FF', bd: '#7C3AED', col: '#5B21B6' },
    ];
    types.forEach((tp, idx) => {
      const x = 34 + idx * 196;
      c.rect(x, 268, 184, 110, { fill: tp.bg, stroke: tp.bd, strokeWidth: 1.8, r: 12 });
      c.text(x + 92, 296, tp.t, { font: SANS_BOLD, size: 12.5, fill: tp.col, align: 'center' });
      c.text(x + 92, 326, tp.p, { font: MONO_BOLD, size: 13.5, fill: '#0F172A', align: 'center' });
      c.text(x + 92, 356, tp.d, { font: SANS, size: 11, fill: '#334155', align: 'center' });
    });

    c.footerBar('Pegadinha FGV/Cebraspe: IPv6 NAO possui Broadcast (usa Multicast ff00::/8) e "::" so pode aparecer 1 vez!', '#FEF3C7', '#FCD34D', '#92400E');
  }
}

async function main() {
  await renderGif('ipv4-ipv6-mascara-subredes', 48, 4, drawIpFrame);
  fs.rmSync(TMP_ROOT, { recursive: true, force: true });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
