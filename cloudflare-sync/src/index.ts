export interface Env {
  SWISSDRIVE_KV: KVNamespace;
  ALLOWED_ORIGINS?: string;
}

interface SyncEnvelope {
  version: 1;
  updatedAt: string;
  progress: Record<string, unknown>;
}

const MAX_PAYLOAD_BYTES = 262_144; // 256 KB safety cap (typical SwissDrive state is ~3–8 KB)
const MIN_KEY_LENGTH = 16;
const MAX_KEY_LENGTH = 128;

function resolveCorsOrigin(request: Request, env: Env): string {
  const configured = (env.ALLOWED_ORIGINS || '*').trim();
  if (configured === '*') return '*';
  const reqOrigin = request.headers.get('Origin') || '';
  const allowed = configured
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return allowed.includes(reqOrigin) ? reqOrigin : allowed[0] || '*';
}

function corsHeaders(request: Request, env: Env): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': resolveCorsOrigin(request, env),
    'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function jsonResponse(
  body: unknown,
  status: number,
  request: Request,
  env: Env
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(request, env),
    },
  });
}

function extractSyncKey(request: Request): string | null {
  const auth = request.headers.get('Authorization') || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const key = match[1].trim();
  if (key.length < MIN_KEY_LENGTH || key.length > MAX_KEY_LENGTH) return null;
  return key;
}

async function deriveKvKey(rawSyncKey: string): Promise<string> {
  const data = new TextEncoder().encode(`swissdrive-v1:${rawSyncKey}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `sync:${hex}`;
}

function isValidProgressObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  return (
    Array.isArray(obj.completedLessons) &&
    Array.isArray(obj.masteredSigns) &&
    Array.isArray(obj.answeredCorrect) &&
    Array.isArray(obj.mistakes) &&
    Array.isArray(obj.bookmarks) &&
    Array.isArray(obj.examHistory)
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    // Public health check for UI connection testing
    if (path === '/' || path === '/health') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: 'Method not allowed' }, 405, request, env);
      }
      return jsonResponse(
        { ok: true, service: 'swissdrive-sync', storage: 'cloudflare-kv', version: 1 },
        200,
        request,
        env
      );
    }

    if (path !== '/sync') {
      return jsonResponse({ error: 'Not found' }, 404, request, env);
    }

    const syncKey = extractSyncKey(request);
    if (!syncKey) {
      return jsonResponse(
        { error: `Missing or invalid Bearer Sync Key (min ${MIN_KEY_LENGTH} chars).` },
        401,
        request,
        env
      );
    }

    const kvKey = await deriveKvKey(syncKey);

    // GET /sync — fetch latest cloud snapshot
    if (request.method === 'GET') {
      const stored = await env.SWISSDRIVE_KV.get<SyncEnvelope>(kvKey, 'json');
      if (!stored) {
        return jsonResponse({ ok: true, found: false, updatedAt: null, progress: null }, 200, request, env);
      }
      return jsonResponse(
        {
          ok: true,
          found: true,
          updatedAt: stored.updatedAt,
          progress: stored.progress,
        },
        200,
        request,
        env
      );
    }

    // PUT /sync — save merged progress snapshot
    if (request.method === 'PUT') {
      const rawBody = await request.text();
      if (rawBody.length > MAX_PAYLOAD_BYTES) {
        return jsonResponse({ error: 'Payload too large (max 256 KB).' }, 413, request, env);
      }

      let parsed: { progress?: unknown };
      try {
        parsed = JSON.parse(rawBody) as { progress?: unknown };
      } catch {
        return jsonResponse({ error: 'Invalid JSON body.' }, 400, request, env);
      }

      if (!isValidProgressObject(parsed.progress)) {
        return jsonResponse({ error: 'Invalid UserProgress payload shape.' }, 400, request, env);
      }

      const updatedAt = new Date().toISOString();
      const envelope: SyncEnvelope = {
        version: 1,
        updatedAt,
        progress: parsed.progress,
      };

      await env.SWISSDRIVE_KV.put(kvKey, JSON.stringify(envelope));
      return jsonResponse({ ok: true, updatedAt }, 200, request, env);
    }

    // DELETE /sync — remove cloud snapshot for this sync key
    if (request.method === 'DELETE') {
      await env.SWISSDRIVE_KV.delete(kvKey);
      return jsonResponse({ ok: true, deleted: true }, 200, request, env);
    }

    return jsonResponse({ error: 'Method not allowed' }, 405, request, env);
  },
};
