/**
 * Testes automatizados offline (fixtures, sem dependência de rede)
 * para o pipeline de 3 camadas (Descoberta -> Confirmação -> Publicação)
 * do Flash Concurso TI.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  PUBLIC_SOURCES,
  TARGET_ORGANS,
  classifySourceUrlTier,
  getActiveSources,
} from '../sources.mjs';
import { fetchWithCacheAndRetry } from '../http-cache.mjs';
import {
  parsePciInformaticaHtml,
  parseRssItems,
  parseAcheConcursosHtml,
  parseQueridoDiarioJson,
  parseFgvConcursosHtml,
  parseFccConcursosHtml,
  parseCebraspeConcursosHtml,
  parseDouOpenData,
  collectLayeredSignals,
} from '../adapters.mjs';
import {
  parseDeadlineToIso,
  isDeadlineExpired,
  isHollowPlaceholderItem,
  reconcileConcursoItem,
  reconcileConcursosList,
  selectSafePublishPayload,
} from '../reconcile.mjs';

// ============================================================================
// 1. CATÁLOGO DE FONTES E GOVERNANÇA
// ============================================================================

test('PUBLIC_SOURCES possui metadados completos e governança de trust por camada', () => {
  assert.ok(PUBLIC_SOURCES.length >= 15);
  assert.ok(TARGET_ORGANS.length >= 20);

  for (const src of PUBLIC_SOURCES) {
    assert.ok(src.id && src.name && src.url && src.type);
    assert.ok(['discover', 'confirm', 'both'].includes(src.role), `role inválido em ${src.id}`);
    assert.ok(typeof src.trust === 'number' && src.trust >= 0 && src.trust <= 100);
    assert.ok(typeof src.enabled === 'boolean');
    assert.ok(typeof src.timeoutMs === 'number' && src.timeoutMs > 0);
    assert.ok(typeof src.cacheTtlHours === 'number' && src.cacheTtlHours > 0);
    assert.ok(typeof src.maxItems === 'number' && src.maxItems > 0);
    assert.ok(typeof src.notes === 'string' && src.notes.length > 10);

    if (src.role === 'discover') {
      assert.ok(src.trust <= 60, `fonte discover ${src.id} não pode ter trust > 60`);
    } else {
      assert.ok(src.trust >= 85, `fonte oficial/banca ${src.id} deve ter trust >= 85`);
    }
  }

  // DOU Opção A: desativado por padrão sem env, ativado quando DOU_OPEN_DATA_DIR é definido
  const activeDefault = getActiveSources(PUBLIC_SOURCES, {});
  assert.equal(
    activeDefault.some((s) => s.id === 'dou-imprensa-nacional'),
    false
  );
  const activeWithDouDir = getActiveSources(PUBLIC_SOURCES, {
    DOU_OPEN_DATA_DIR: '/tmp/dou-xml',
  });
  assert.equal(
    activeWithDouDir.some((s) => s.id === 'dou-imprensa-nacional'),
    true
  );

  // Classificação de URLs
  assert.equal(classifySourceUrlTier('https://www.in.gov.br/web/dou/-/edital-123').tier, 'official');
  assert.equal(classifySourceUrlTier('https://conhecimento.fgv.br/concursos/bcb26').tier, 'banca');
  assert.equal(classifySourceUrlTier('https://www.pciconcursos.com.br/noticias/concurso-ti').tier, 'secondary');
});

// ============================================================================
// 2. PARSERS DE DESCOBERTA E CONFIRMAÇÃO OFICIAL COM FIXTURES
// ============================================================================

test('Parsers de descoberta (PCI, RSS, Ache Concursos) extraem apenas editais relevantes de TI', () => {
  const pciHtml = `
    <div class="ca">
      <div class="cd"><a href="https://www.pciconcursos.com.br/noticias/concurso-serpro-2026-analista-ti">SERPRO — Analista de TI</a></div>
      <div class="ce">50 vagas | Até R$ 11.400,00 | Inscrições até 20/05/2026</div>
    </div></div>
    <div class="ca">
      <div class="cd"><a href="https://www.pciconcursos.com.br/noticias/concursos-abertos-2026">Concursos abertos em todo o país</a></div>
      <div class="ce">Lista geral</div>
    </div></div>
    <li><a href="https://www.pciconcursos.com.br/noticias/agsus-medicos" title="500 vagas para médicos">AgSUS abre 500 vagas para médicos</a></li>
    <li><a href="https://www.pciconcursos.com.br/noticias/pm-sp-soldado" title="2.000 vagas para Soldado">PM-SP abre concurso para Soldado</a></li>
  `;
  const pciItems = parsePciInformaticaHtml(pciHtml, {
    id: 'pci-informatica',
    name: 'PCI Concursos',
    role: 'discover',
    trust: 55,
    maxItems: 10,
  });
  assert.equal(pciItems.length, 1);
  assert.equal(pciItems[0].deadlineHint, '20/05/2026');
  assert.equal(pciItems[0].verificationTier, 'unconfirmed');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss><channel>
      <item>
        <title>Concurso TCU TI 2026: edital publicado para Auditor de Tecnologia da Informação</title>
        <link>https://blog.grancursosonline.com.br/concurso-tcu-ti-2026/</link>
        <pubDate>Mon, 20 Dec 2026 10:00:00 GMT</pubDate>
        <description>Inscrições abertas até 15/06/2026 para Tecnologia da Informação.</description>
      </item>
      <item>
        <title>Gabarito preliminar do concurso TCU TI divulgado</title>
        <link>https://blog.grancursosonline.com.br/gabarito-tcu-ti/</link>
        <description>Confira o gabarito da prova.</description>
      </item>
      <item>
        <title>Concurso PM-SP 2026 abre vagas para Soldado</title>
        <link>https://blog.grancursosonline.com.br/concurso-pm-sp/</link>
        <description>Edital para Soldado da Polícia Militar.</description>
      </item>
    </channel></rss>
  `;
  const rssItems = parseRssItems(rssXml, {
    id: 'gran-cursos-rss',
    name: 'Gran Cursos Blog',
    type: 'rss',
    role: 'discover',
    trust: 50,
    maxItems: 10,
  });
  assert.equal(rssItems.length, 1);
  assert.equal(rssItems[0].orgaoHint, 'TCU');
  assert.equal(rssItems[0].deadlineHint, '15/06/2026');

  const acheHtml = `
    <a href="/concursos-sao-paulo/concurso-prodesp-2026-analista-de-sistemas-9991">Prodesp-SP 2026: Edital para Analista de Sistemas e TI</a>
    <a href="/concursos-sao-paulo/concurso-pmsp-2026-soldado-9992">PM-SP 2026: Edital abre 2.000 vagas para Soldado</a>
  `;
  const acheItems = parseAcheConcursosHtml(acheHtml, {
    id: 'ache-concursos-abertos',
    name: 'Ache Concursos',
    role: 'discover',
    trust: 50,
    maxItems: 10,
  });
  assert.equal(acheItems.length, 1);
  assert.equal(acheItems[0].orgaoHint, 'Prodesp');
});

test('Parsers oficiais (Querido Diário, FGV, FCC, Cebraspe, DOU XML) extraem evidências verificadas', () => {
  const qdPayload = {
    total_gazettes: 1,
    gazettes: [
      {
        territory_name: 'Contagem',
        state_code: 'MG',
        date: '2026-12-20',
        url: 'https://data.queridodiario.ok.org.br/3118601/2026-12-20/edital.pdf',
        excerpts: [
          'EDITAL DE CONCURSO PÚBLICO Nº 01/2026 — Cargo de Analista de Tecnologia da Informação. Inscrições prorrogadas até 30/06/2027.',
        ],
      },
    ],
  };
  const qdItems = parseQueridoDiarioJson(qdPayload, {
    id: 'querido-diario-api',
    name: 'Querido Diário (OKBR)',
    role: 'confirm',
    trust: 95,
    maxItems: 10,
  });
  assert.equal(qdItems.length, 1);
  assert.equal(qdItems[0].verificationTier, 'confirmed_official');
  assert.equal(qdItems[0].ufHint, 'MG');
  assert.equal(qdItems[0].deadlineHint, '30/06/2027');
  assert.equal(qdItems[0].isRectification, true);

  const fgvHtml = `
    <a href="/concursos/bcb26">Concurso Público para o Banco Central do Brasil</a>
    <a href="/concursos#tabs">Para candidatos</a>
  `;
  const fgvItems = parseFgvConcursosHtml(fgvHtml, {
    id: 'banca-fgv',
    name: 'FGV Conhecimento',
    role: 'confirm',
    trust: 90,
    maxItems: 10,
  });
  assert.equal(fgvItems.length, 1);
  assert.equal(fgvItems[0].bancaHint, 'FGV');
  assert.equal(fgvItems[0].verificationTier, 'confirmed_banca');
  assert.equal(fgvItems[0].hasExplicitTiEvidence, false);
  assert.equal(fgvItems[0].officialUrl, 'https://conhecimento.fgv.br/concursos/bcb26');

  const fccHtml = `
    <a href="https://www.concursosfcc.com.br/concursos/tjpe126/index.html">TJ-PE - Tribunal de Justiça de Pernambuco</a>
    <a href="https://www.concursosfcc.com.br/portal_candidato/#/">Portal do Candidato</a>
  `;
  const fccItems = parseFccConcursosHtml(fccHtml, {
    id: 'banca-fcc',
    name: 'FCC',
    role: 'confirm',
    trust: 90,
    maxItems: 10,
  });
  assert.equal(fccItems.length, 1);
  assert.equal(fccItems[0].bancaHint, 'FCC');
  assert.equal(fccItems[0].orgaoHint, 'TJ-PE');
  assert.equal(fccItems[0].hasExplicitTiEvidence, false);

  const cebraspeJson = JSON.stringify({
    concursos: [
      {
        titulo: 'Concurso Público Polícia Federal — Tecnologia da Informação',
        url: '/concursos/PF_26_TI',
        situacao: 'Inscrições abertas até 25/05/2027',
      },
    ],
  });
  const cebItems = parseCebraspeConcursosHtml(cebraspeJson, {
    id: 'banca-cebraspe',
    name: 'Cebraspe',
    role: 'confirm',
    trust: 90,
    maxItems: 10,
  });
  assert.equal(cebItems.length, 1);
  assert.equal(cebItems[0].officialUrl, 'https://www.cebraspe.org.br/concursos/PF_26_TI');

  const douXml = `
    <xml>
      <article pubDate="27/12/2026" pdfPage="https://www.in.gov.br/web/dou/-/edital-serpro-2026" artCategory="Ministério da Fazenda/SERPRO">
        <body>
          <Identifica>EDITAL Nº 1/2026 — SERPRO</Identifica>
          <Texto>Concurso público para provimento de vagas de Analista de Tecnologia da Informação. Inscrições abertas até 18/05/2027.</Texto>
        </body>
      </article>
    </xml>
  `;
  const douItems = parseDouOpenData(douXml, {
    id: 'dou-imprensa-nacional',
    name: 'DOU — Imprensa Nacional',
    url: 'https://www.in.gov.br/',
    role: 'confirm',
    trust: 100,
    maxItems: 10,
  });
  assert.equal(douItems.length, 1);
  assert.equal(douItems[0].orgaoHint, 'SERPRO');
  assert.equal(douItems[0].verificationTier, 'confirmed_official');
  assert.equal(douItems[0].deadlineHint, '18/05/2027');
});

// ============================================================================
// 3. REGRA DE NÃO PROMOÇÃO SEM CONFIRMAÇÃO OFICIAL + CONFLITO OFICIAL > SECUNDÁRIA
// ============================================================================

test('Item apenas em fonte secundária NUNCA é publicado como Inscrições Abertas ou Edital Publicado', () => {
  const { item } = reconcileConcursoItem(
    {
      id: 'dpdf-2026-ti',
      orgao: 'DPDF',
      cargo: 'Analista de Apoio — Tecnologia da Informação',
      banca: 'Instituto Access',
      uf: 'DF',
      salario: 'R$ 6.322,64',
      vagas: '10 + CR',
      status: 'Inscrições Abertas',
      prazoInscricao: '28/01/2027',
      linkEdital: 'https://blog.grancursosonline.com.br/concurso-dpdf/',
      fonteNome: 'Portal Oficial', // simula bug antigo de rótulo enganoso
      resumoEditorial: 'Análise editorial do concurso DPDF para a área de Tecnologia da Informação.',
      topicoRecomendado: 'Engenharia de Software',
      materiasDestaque: ['Engenharia de Software', 'Segurança da Informação'],
    },
    {
      confirmationSignals: [],
      referenceIsoDate: '2026-12-28',
      checkedAtIso: '2026-12-28T06:00:00.000Z',
    }
  );

  assert.equal(item.status, 'Previsto');
  assert.equal(item.verificationStatus, 'unconfirmed');
  assert.equal(item.officialUrl, undefined);
  assert.equal(item.sourceUrl, 'https://blog.grancursosonline.com.br/concurso-dpdf/');
  assert.equal(item.fonteNome, 'Gran Cursos Blog');
  assert.ok(
    item.dataQualityWarnings.some((w) => /rebaixado automaticamente para "Previsto"/i.test(w))
  );
});

test('Conflito entre fonte secundária e fonte oficial resolve com precedência oficial e registra aviso', () => {
  const officialSignals = [
    {
      sourceId: 'querido-diario-api',
      source: 'Querido Diário (OKBR)',
      sourceTrust: 95,
      title: 'Diário Oficial de Contagem/MG — Retificação/Prorrogação',
      link: 'https://data.queridodiario.ok.org.br/3118601/2026-12-26/retificacao.pdf',
      officialUrl: 'https://data.queridodiario.ok.org.br/3118601/2026-12-26/retificacao.pdf',
      evidenceUrl: 'https://data.queridodiario.ok.org.br/3118601/2026-12-26/retificacao.pdf',
      pubDate: '2026-12-26',
      snippet: 'Prorrogação das inscrições para Analista de TI até 15/03/2027.',
      orgaoHint: 'Prefeitura de Contagem (MG)',
      bancaHint: 'FGV',
      ufHint: 'MG',
      deadlineHint: '15/03/2027',
      isRectification: true,
      verificationTier: 'confirmed_official',
    },
  ];

  const { item } = reconcileConcursoItem(
    {
      id: 'contagem-ti',
      orgao: 'Prefeitura de Contagem',
      cargo: 'Analista de TI',
      banca: 'IBGP',
      uf: 'MG',
      salario: 'R$ 5.800,00',
      vagas: '6 vagas',
      status: 'Inscrições Abertas',
      prazoInscricao: '20/02/2027',
      linkEdital: 'https://www.pciconcursos.com.br/noticias/contagem-ti',
      fonteNome: 'PCI Concursos',
      resumoEditorial: 'Concurso da Prefeitura de Contagem para Analista de Tecnologia da Informação.',
      topicoRecomendado: 'Bancos de Dados',
      materiasDestaque: ['Bancos de Dados'],
    },
    {
      confirmationSignals: officialSignals,
      referenceIsoDate: '2026-12-28',
      checkedAtIso: '2026-12-28T06:00:00.000Z',
    }
  );

  assert.equal(item.status, 'Inscrições Abertas');
  assert.equal(item.verificationStatus, 'confirmed_official');
  assert.equal(item.officialUrl, 'https://data.queridodiario.ok.org.br/3118601/2026-12-26/retificacao.pdf');
  assert.equal(item.linkEdital, item.officialUrl);
  assert.equal(item.sourceUrl, 'https://www.pciconcursos.com.br/noticias/contagem-ti');
  assert.equal(item.banca, 'FGV');
  assert.equal(item.prazoInscricao, 'Prorrogado até 15/03/2027');
  assert.ok(item.dataQualityWarnings.some((w) => /Divergência de banca/i.test(w)));
  assert.ok(item.dataQualityWarnings.some((w) => /Divergência de prazo/i.test(w)));
});

// ============================================================================
// 4. DATAS VENCIDAS, PRAZO AUSENTE, CARGO NÃO EXCLUSIVO E DEDUPLICAÇÃO
// ============================================================================

test('Datas vencidas são removidas automaticamente e prazo ausente nunca é inventado', () => {
  assert.equal(parseDeadlineToIso('Inscrições de 01/02/2026 até 15/03/2026'), '2026-03-15');
  assert.equal(isDeadlineExpired('15/03/2026', '2026-12-28'), true);
  assert.equal(isDeadlineExpired('15/03/2027', '2026-12-28'), false);

  const result = reconcileConcursosList(
    [
      {
        id: 'vencido-1',
        orgao: 'Prefeitura de Teste',
        cargo: 'Analista de TI',
        banca: 'FGV',
        uf: 'SP',
        salario: 'R$ 9.000,00',
        vagas: '5',
        status: 'Inscrições Abertas',
        prazoInscricao: '10/11/2026',
        linkEdital: 'https://conhecimento.fgv.br/concursos/teste26',
        fonteNome: 'FGV',
        resumoEditorial: 'Concurso com prazo já encerrado para testar expiração automática.',
        topicoRecomendado: 'Engenharia de Software',
        materiasDestaque: ['Engenharia de Software'],
      },
      {
        id: 'sem-prazo-1',
        orgao: 'Banco Central (BCB)',
        cargo: 'Analista — Tecnologia da Informação',
        banca: 'FGV',
        uf: 'Nacional',
        salario: 'Conforme edital',
        vagas: 'A definir',
        status: 'Edital Publicado',
        prazoInscricao: 'A definir',
        linkEdital: 'https://conhecimento.fgv.br/concursos/bcb26',
        fonteNome: 'FGV',
        resumoEditorial: 'Edital publicado sem data exata de encerramento informada no resumo.',
        topicoRecomendado: 'Segurança da Informação',
        materiasDestaque: ['Segurança da Informação'],
      },
      {
        id: 'nao-exclusivo-1',
        orgao: 'ISS Sorocaba',
        cargo: 'Auditor Fiscal',
        banca: 'FCC',
        uf: 'SP',
        salario: 'R$ 15.000,00',
        vagas: '10',
        status: 'Edital Publicado',
        prazoInscricao: '20/04/2027',
        linkEdital: 'https://www.concursosfcc.com.br/concursos/sorocaba26/index.html',
        fonteNome: 'FCC',
        resumoEditorial: 'Concurso fiscal com disciplina de Tecnologia da Informação na prova.',
        topicoRecomendado: 'Bancos de Dados',
        materiasDestaque: ['Bancos de Dados'],
      },
      {
        id: 'bcb-cargo-2',
        orgao: 'Banco Central (BCB)',
        cargo: 'Técnico em Segurança da Informação',
        banca: 'FGV',
        uf: 'Nacional',
        salario: 'R$ 12.000,00',
        vagas: '15',
        status: 'Edital Publicado',
        prazoInscricao: '25/04/2027',
        linkEdital: 'https://conhecimento.fgv.br/concursos/bcb26-seg',
        fonteNome: 'FGV',
        resumoEditorial: 'Segundo cargo distinto do mesmo órgão deve ser preservado sem colisão.',
        topicoRecomendado: 'Segurança da Informação',
        materiasDestaque: ['Segurança da Informação'],
      },
    ],
    {
      referenceIsoDate: '2026-12-28',
      checkedAtIso: '2026-12-28T06:00:00.000Z',
      dropExpired: true,
    }
  );

  // Vencido foi removido
  assert.equal(result.droppedExpired.length, 1);
  assert.equal(result.droppedExpired[0].id, 'vencido-1');
  // Dois cargos distintos do BCB preservados + ISS Sorocaba = 3
  assert.equal(result.concursos.length, 3);

  const semPrazo = result.concursos.find((c) => c.id === 'sem-prazo-1');
  assert.equal(semPrazo.prazoInscricao, 'A confirmar no edital');
  assert.ok(semPrazo.dataQualityWarnings.some((w) => /Prazo exato de inscrição/i.test(w)));

  const fiscal = result.concursos.find((c) => c.id === 'nao-exclusivo-1');
  assert.ok(fiscal.dataQualityWarnings.some((w) => /Cargo não exclusivo de TI/i.test(w)));
});

// ============================================================================
// 5. RESILIÊNCIA A FALHA DE FONTES, CACHE EM DISCO E FALLBACK SEGURO
// ============================================================================

test('Falha/403/timeout em fontes individuais não interrompe a coleta e cache em disco evita refetch', async () => {
  const tempCacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fcti-cache-test-'));
  let fgvCalls = 0;

  const mockFetch = async (url) => {
    if (String(url).includes('falha-500')) {
      return { ok: false, status: 500, headers: new Headers(), arrayBuffer: async () => new ArrayBuffer(0) };
    }
    if (String(url).includes('bloqueio-403')) {
      return { ok: false, status: 403, headers: new Headers(), arrayBuffer: async () => new ArrayBuffer(0) };
    }
    if (String(url).includes('conhecimento.fgv.br')) {
      fgvCalls++;
      const html = '<a href="/concursos/bcb26">Concurso Público para o Banco Central do Brasil</a>';
      const buf = new TextEncoder().encode(html).buffer;
      return {
        ok: true,
        status: 200,
        url,
        headers: new Headers({ 'content-type': 'text/html; charset=utf-8' }),
        arrayBuffer: async () => buf,
      };
    }
    throw new Error('ECONNRESET simulado');
  };

  const testSources = [
    {
      id: 'ok-fgv',
      name: 'FGV Teste',
      url: 'https://conhecimento.fgv.br/concursos',
      type: 'html-fgv',
      role: 'both',
      trust: 90,
      scope: 'banca-oficial',
      enabled: true,
      timeoutMs: 3000,
      cacheTtlHours: 12,
      maxItems: 10,
      notes: 'ok',
    },
    {
      id: 'err-403',
      name: 'Banca 403',
      url: 'https://bloqueio-403.example.test/',
      type: 'html-fgv',
      role: 'confirm',
      trust: 85,
      scope: 'banca-oficial',
      enabled: true,
      timeoutMs: 3000,
      cacheTtlHours: 12,
      maxItems: 10,
      notes: '403',
    },
    {
      id: 'err-500',
      name: 'Fonte 500',
      url: 'https://falha-500.example.test/',
      type: 'html-pci',
      role: 'discover',
      trust: 50,
      scope: 'nacional',
      enabled: true,
      timeoutMs: 3000,
      cacheTtlHours: 6,
      maxItems: 10,
      notes: '500',
    },
  ];

  const silentLogger = { log() {}, warn() {} };
  const run1 = await collectLayeredSignals({
    sources: testSources,
    cacheDir: tempCacheDir,
    fetchImpl: mockFetch,
    logger: silentLogger,
  });
  assert.equal(run1.confirmationSignals.length, 1);
  assert.equal(run1.sourceStats.filter((s) => s.ok).length, 1);
  assert.equal(run1.sourceStats.filter((s) => !s.ok).length, 2);
  assert.equal(fgvCalls, 1);

  // Segunda chamada dentro do TTL usa cache em disco sem chamar rede novamente
  const cachedRes = await fetchWithCacheAndRetry('https://conhecimento.fgv.br/concursos', {
    cacheDir: tempCacheDir,
    cacheTtlHours: 12,
    fetchImpl: mockFetch,
  });
  assert.equal(cachedRes.ok, true);
  assert.equal(cachedRes.fromCache, true);
  assert.equal(fgvCalls, 1);

  fs.rmSync(tempCacheDir, { recursive: true, force: true });
});

test('selectSafePublishPayload preserva último JSON íntegro se nova coleta ficar abaixo do mínimo', () => {
  const previousPayload = {
    updatedAt: '2026-12-27',
    updatedAtLabel: '27/12/2026',
    fonteResumo: 'Anterior',
    panoramaEditorial: ['P1', 'P2'],
    concursos: [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }],
  };

  const decision = selectSafePublishPayload({
    candidatePayload: { concursos: [{ id: '1' }] },
    previousPayload,
    minItems: 4,
  });

  assert.equal(decision.preservedPrevious, true);
  assert.equal(decision.payload.concursos.length, 4);
  assert.equal(decision.payload.updatedAt, '2026-12-27');
});

test('Descarta cards ocos sem evidência de TI na fonte e impede regressão para placeholders', () => {
  const genericFgvSignal = {
    sourceId: 'banca-fgv',
    source: 'FGV Conhecimento',
    sourceTrust: 90,
    title: 'Concurso Público para Prefeitura Municipal de Parintins',
    link: 'https://conhecimento.fgv.br/concursos/prefparintins',
    officialUrl: 'https://conhecimento.fgv.br/concursos/prefparintins',
    snippet: 'Portal oficial da banca FGV Conhecimento: Concurso Público para Prefeitura Municipal de Parintins.',
    orgaoHint: 'Prefeitura Municipal de Parintins',
    bancaHint: 'FGV',
    hasExplicitTiEvidence: false,
    verificationTier: 'confirmed_banca',
  };
  const tiDiscoverySignal = {
    sourceId: 'pci-informatica',
    source: 'PCI Concursos',
    sourceTrust: 55,
    title: 'SERPRO abre concurso para Analista de Tecnologia da Informação',
    link: 'https://www.pciconcursos.com.br/noticias/serpro-ti-2026',
    snippet: 'Salário de R$ 11.400,00 e 50 vagas para Analista de TI.',
    orgaoHint: 'SERPRO',
    hasExplicitTiEvidence: true,
    verificationTier: 'unconfirmed',
  };

  assert.equal(
    isHollowPlaceholderItem({
      salario: 'Conforme edital',
      vagas: 'Cadastro de Reserva e Vagas',
      prazoInscricao: 'A confirmar no edital',
    }),
    true
  );

  const reconciled = reconcileConcursosList(
    [
      {
        id: 'parintins-alucinado',
        orgao: 'Prefeitura Municipal de Parintins',
        cargo: 'Analista de Tecnologia da Informação',
        banca: 'FGV',
        uf: 'AM',
        salario: 'Conforme edital',
        vagas: 'Cadastro de Reserva e Vagas',
        status: 'Edital Publicado',
        prazoInscricao: 'A confirmar no edital',
        linkEdital: 'https://conhecimento.fgv.br/concursos/prefparintins',
        fonteNome: 'FGV Conhecimento',
        resumoEditorial: 'Texto genérico sem evidência real de vaga de TI.',
        topicoRecomendado: 'Engenharia de Software',
        materiasDestaque: ['Engenharia de Software'],
      },
      {
        id: 'serpro-ti',
        orgao: 'SERPRO',
        cargo: 'Analista de Tecnologia da Informação',
        banca: 'Cebraspe',
        uf: 'Nacional',
        salario: 'R$ 11.400,00',
        vagas: '50 vagas',
        status: 'Previsto',
        prazoInscricao: '20/05/2027',
        linkEdital: 'https://www.pciconcursos.com.br/noticias/serpro-ti-2026',
        fonteNome: 'PCI Concursos',
        resumoEditorial: 'Concurso de TI com dados concretos coletados na fonte.',
        topicoRecomendado: 'Engenharia de Software',
        materiasDestaque: ['Engenharia de Software'],
      },
    ],
    {
      confirmationSignals: [genericFgvSignal],
      sourceSignals: [genericFgvSignal, tiDiscoverySignal],
      referenceIsoDate: '2026-12-28',
      checkedAtIso: '2026-12-28T06:00:00.000Z',
      dropExpired: true,
      dropHollowWithoutTiSignal: true,
    }
  );

  assert.equal(reconciled.droppedHollow.length, 1);
  assert.equal(reconciled.droppedHollow[0].id, 'parintins-alucinado');
  assert.equal(reconciled.concursos.length, 1);
  assert.equal(reconciled.concursos[0].id, 'serpro-ti');

  const hollowCandidate = {
    updatedAt: '2026-12-28',
    concursos: Array.from({ length: 4 }, (_, i) => ({
      id: `h-${i}`,
      salario: 'Conforme edital',
      vagas: 'A confirmar no edital',
      prazoInscricao: 'A definir',
    })),
  };
  const healthyPrevious = {
    updatedAt: '2026-12-27',
    concursos: Array.from({ length: 4 }, (_, i) => ({
      id: `ok-${i}`,
      salario: 'R$ 10.500,00',
      vagas: '20 vagas',
      prazoInscricao: '30/05/2027',
    })),
  };
  const safeGuard = selectSafePublishPayload({
    candidatePayload: hollowCandidate,
    previousPayload: healthyPrevious,
    minItems: 4,
  });
  assert.equal(safeGuard.preservedPrevious, true);
  assert.equal(safeGuard.payload.updatedAt, '2026-12-27');
});

