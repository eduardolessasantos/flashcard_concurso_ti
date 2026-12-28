/**
 * Cliente HTTP resiliente com cache em disco por TTL, timeout por fonte,
 * retry limitado apenas para falhas transitórias e User-Agent identificável.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { BOT_USER_AGENT } from './sources.mjs';

export const DEFAULT_CACHE_DIR = path.resolve(process.cwd(), '.cache', 'concursos-sources');

function getCacheFilePath(cacheDir, key) {
  const hash = crypto.createHash('sha256').update(String(key)).digest('hex');
  return path.join(cacheDir, `${hash}.json`);
}

function readFreshCache(cacheFile, ttlHours, nowMs) {
  if (!ttlHours || ttlHours <= 0 || !fs.existsSync(cacheFile)) {
    return null;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
    if (!raw || typeof raw.fetchedAtMs !== 'number' || typeof raw.body !== 'string') {
      return null;
    }
    const ageMs = nowMs - raw.fetchedAtMs;
    if (ageMs >= 0 && ageMs <= ttlHours * 3600 * 1000) {
      return raw;
    }
  } catch {
    return null;
  }
  return null;
}

function writeCacheEntry(cacheFile, payload) {
  try {
    fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
    fs.writeFileSync(cacheFile, JSON.stringify(payload), 'utf8');
  } catch {
    // Falha de gravação de cache não deve interromper a coleta
  }
}

function decodeBuffer(arrayBuffer, contentType, charsetHint) {
  const ct = String(contentType || '').toLowerCase();
  const useLatin1 =
    charsetHint === 'latin1' ||
    /charset\s*=\s*(?:iso-8859-1|latin1|windows-1252)/i.test(ct);
  const decoder = new TextDecoder(useLatin1 ? 'iso-8859-1' : 'utf-8', { fatal: false });
  return decoder.decode(arrayBuffer);
}

function isRetryableStatus(status) {
  return status === 408 || status === 500 || status === 502 || status === 503 || status === 504;
}

/**
 * Busca uma URL com cache em disco, timeout e retry limitado.
 * Nunca faz bypass de WAF/403 nem insiste em 401/403/404/429.
 */
export async function fetchWithCacheAndRetry(
  url,
  {
    cacheKey = url,
    timeoutMs = 12000,
    cacheTtlHours = 6,
    maxRetries = 1,
    accept = 'text/html,application/xhtml+xml,application/xml,application/json;q=0.9,*/*;q=0.8',
    charsetHint = 'utf-8',
    cacheDir = DEFAULT_CACHE_DIR,
    bypassCache = false,
    fetchImpl = globalThis.fetch,
    nowMs = Date.now(),
    retryDelayMs = 450,
  } = {}
) {
  const cacheFile = getCacheFilePath(cacheDir, cacheKey);

  if (!bypassCache) {
    const cached = readFreshCache(cacheFile, cacheTtlHours, nowMs);
    if (cached) {
      return {
        ok: true,
        fromCache: true,
        status: cached.status || 200,
        contentType: cached.contentType || '',
        finalUrl: cached.finalUrl || url,
        body: cached.body,
        fetchedAt: cached.fetchedAt,
      };
    }
  }

  let lastError = null;
  const attempts = Math.max(1, maxRetries + 1);

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetchImpl(url, {
        headers: {
          'User-Agent': BOT_USER_AGENT,
          Accept: accept,
          'Accept-Language': 'pt-BR,pt;q=0.9',
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
      });

      const contentType = response.headers?.get?.('content-type') || '';
      const finalUrl = response.url || url;

      if (!response.ok) {
        lastError = new Error(`HTTP ${response.status} em ${url}`);
        lastError.status = response.status;
        if (attempt < attempts && isRetryableStatus(response.status)) {
          await new Promise((resolve) => setTimeout(resolve, retryDelayMs * attempt));
          continue;
        }
        return {
          ok: false,
          fromCache: false,
          status: response.status,
          contentType,
          finalUrl,
          body: '',
          error: lastError.message,
        };
      }

      const body =
        typeof response.arrayBuffer === 'function'
          ? decodeBuffer(await response.arrayBuffer(), contentType, charsetHint)
          : await response.text();

      const fetchedAt = new Date(nowMs).toISOString();
      if (cacheTtlHours > 0 && body.length > 0) {
        writeCacheEntry(cacheFile, {
          url,
          finalUrl,
          status: response.status,
          contentType,
          body,
          fetchedAt,
          fetchedAtMs: nowMs,
        });
      }

      return {
        ok: true,
        fromCache: false,
        status: response.status,
        contentType,
        finalUrl,
        body,
        fetchedAt,
      };
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs * attempt));
        continue;
      }
    }
  }

  return {
    ok: false,
    fromCache: false,
    status: lastError?.status || 0,
    contentType: '',
    finalUrl: url,
    body: '',
    error: lastError?.message || 'Falha de rede desconhecida',
  };
}
