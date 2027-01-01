#!/usr/bin/env node
/**
 * Idempotent one-command bootstrap for SwissDrive Cloudflare Workers + KV Sync.
 *
 * Recreates everything from scratch (safe to re-run):
 *   1. Finds or creates the `SWISSDRIVE_KV` namespace
 *   2. Updates `wrangler.toml` with the live KV namespace ID
 *   3. Uploads & deploys the `swissdrive-sync` Worker with KV binding + observability
 *   4. Enables the `*.workers.dev` subdomain route
 *   5. Optionally writes `VITE_SYNC_WORKER_URL` into `../.env.local` (--write-env)
 *   6. Runs a live `/health` + `PUT/GET/DELETE /sync` round-trip verification
 *
 * Usage:
 *   CLOUDFLARE_API_TOKEN=xxx node scripts/bootstrap.mjs
 *   CLOUDFLARE_API_TOKEN=xxx CLOUDFLARE_ACCOUNT_ID=yyy node scripts/bootstrap.mjs --write-env
 *   node scripts/bootstrap.mjs --dry-run
 *
 * Required API Token permissions:
 *   - Account -> Workers KV Storage: Edit
 *   - Account -> Workers Scripts: Edit
 *   - Account -> Account Settings: Read (only needed if CLOUDFLARE_ACCOUNT_ID is omitted)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const APP_ROOT = path.resolve(ROOT, '..');

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has('--dry-run');
const WRITE_ENV = args.has('--write-env');
const SKIP_SMOKE = args.has('--skip-smoke');

const WORKER_NAME = process.env.SWISSDRIVE_WORKER_NAME || 'swissdrive-sync';
const KV_TITLE = process.env.SWISSDRIVE_KV_TITLE || 'SWISSDRIVE_KV';
const ALLOWED_ORIGINS = process.env.SWISSDRIVE_ALLOWED_ORIGINS || '*';
const COMPAT_DATE = process.env.SWISSDRIVE_COMPAT_DATE || '2026-09-01';
const API_BASE = 'https://api.cloudflare.com/client/v4';

const API_TOKEN = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
let ACCOUNT_ID = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim();

if (!DRY_RUN && !API_TOKEN) {
  console.error('Error: CLOUDFLARE_API_TOKEN environment variable is required.');
  console.error('Create an API token at https://dash.cloudflare.com/profile/api-tokens with:');
  console.error('  - Account / Workers KV Storage: Edit');
  console.error('  - Account / Workers Scripts: Edit');
  console.error('  - Account / Account Settings: Read');
  console.error('\nOr run with --dry-run to preview planned actions.');
  process.exit(1);
}

async function cfApi(method, apiPath, body, isMultipart = false) {
  const headers = { Authorization: `Bearer ${API_TOKEN}` };
  if (!isMultipart && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(`${API_BASE}${apiPath}`, {
    method,
    headers,
    body: body === undefined ? undefined : isMultipart ? body : JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok || data.success === false) {
    const detail = (data.errors || []).map((e) => `${e.code}: ${e.message}`).join('; ') || res.statusText;
    throw new Error(`Cloudflare API ${method} ${apiPath} failed (${res.status}): ${detail}`);
  }
  return data.result;
}

function patchWranglerToml(kvId) {
  const tomlPath = path.join(ROOT, 'wrangler.toml');
  let content = fs.readFileSync(tomlPath, 'utf8');
  content = content.replace(/^id\s*=\s*"[^"]*"/m, `id = "${kvId}"`);
  fs.writeFileSync(tomlPath, content, 'utf8');
}

function writeFrontendEnv(workerUrl) {
  const envPath = path.join(APP_ROOT, '.env.local');
  let existing = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
  const line = `VITE_SYNC_WORKER_URL=${workerUrl}`;
  if (/^VITE_SYNC_WORKER_URL=.*$/m.test(existing)) {
    existing = existing.replace(/^VITE_SYNC_WORKER_URL=.*$/m, line);
  } else {
    existing = `${existing.trimEnd()}\n${line}\n`.replace(/^\n/, '');
  }
  fs.writeFileSync(envPath, existing, 'utf8');
  console.log(`✓ Updated ${envPath}`);
}

async function runSmokeTest(workerUrl) {
  const h = await fetch(`${workerUrl}/health`);
  if (!h.ok) throw new Error(`Health check failed (${h.status})`);
  const hj = await h.json();
  if (!hj.ok) throw new Error('Health check returned ok !== true');

  const testKey = `sd_bootstrap-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const sample = {
    completedLessons: ['speeds'],
    masteredSigns: [],
    answeredCorrect: [],
    mistakes: [],
    bookmarks: [],
    examHistory: [],
    simResults: {},
    lastStudyDate: null,
    streakDays: 0,
    updatedAt: Date.now(),
  };

  const put = await fetch(`${workerUrl}/sync`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${testKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ progress: sample }),
  });
  if (!put.ok) throw new Error(`Smoke PUT failed (${put.status})`);

  const got = await (
    await fetch(`${workerUrl}/sync`, { headers: { Authorization: `Bearer ${testKey}` } })
  ).json();
  if (!got.found || got.progress?.completedLessons?.[0] !== 'speeds') {
    throw new Error('Smoke GET verification failed');
  }

  const del = await fetch(`${workerUrl}/sync`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${testKey}` },
  });
  if (!del.ok) throw new Error(`Smoke DELETE cleanup failed (${del.status})`);
  console.log('✓ Live /health + PUT/GET/DELETE /sync smoke test passed!');
}

async function main() {
  const workerFile = path.join(ROOT, 'worker.mjs');
  if (!fs.existsSync(workerFile)) {
    throw new Error(`Missing Worker source: ${workerFile}`);
  }

  if (DRY_RUN) {
    console.log('[DRY RUN] Planned Cloudflare provisioning:');
    console.log(`  1. Resolve Cloudflare account (CLOUDFLARE_ACCOUNT_ID=${ACCOUNT_ID || '<auto-detect>'})`);
    console.log(`  2. Find or create KV namespace "${KV_TITLE}"`);
    console.log(`  3. Patch cloudflare-sync/wrangler.toml with KV namespace ID`);
    console.log(`  4. Deploy Worker "${WORKER_NAME}" from worker.mjs (compatibility_date=${COMPAT_DATE}, observability=enabled)`);
    console.log(`  5. Enable workers.dev subdomain route`);
    if (WRITE_ENV) console.log(`  6. Write VITE_SYNC_WORKER_URL to ${path.join(APP_ROOT, '.env.local')}`);
    if (!SKIP_SMOKE) console.log(`  7. Run live /health & /sync smoke test`);
    return;
  }

  // 1. Resolve account ID
  if (!ACCOUNT_ID) {
    const accounts = await cfApi('GET', '/accounts');
    if (!accounts?.length) throw new Error('No Cloudflare accounts accessible with this token.');
    ACCOUNT_ID = accounts[0].id;
    console.log(`✓ Account: ${accounts[0].name} (${ACCOUNT_ID})`);
  }

  // 2. Find or create KV namespace (idempotent)
  const namespaces = await cfApi('GET', `/accounts/${ACCOUNT_ID}/storage/kv/namespaces`);
  let kv = (namespaces || []).find((n) => n.title === KV_TITLE);
  if (kv) {
    console.log(`✓ Reusing existing KV namespace "${KV_TITLE}" (${kv.id})`);
  } else {
    kv = await cfApi('POST', `/accounts/${ACCOUNT_ID}/storage/kv/namespaces`, { title: KV_TITLE });
    console.log(`✓ Created KV namespace "${KV_TITLE}" (${kv.id})`);
  }

  // 3. Patch wrangler.toml
  patchWranglerToml(kv.id);
  console.log('✓ Updated cloudflare-sync/wrangler.toml');

  // 4. Upload Worker module + bindings + observability
  const workerCode = fs.readFileSync(workerFile, 'utf8');
  const metadata = {
    main_module: 'worker.mjs',
    compatibility_date: COMPAT_DATE,
    bindings: [
      { type: 'kv_namespace', name: 'SWISSDRIVE_KV', namespace_id: kv.id },
      { type: 'plain_text', name: 'ALLOWED_ORIGINS', text: ALLOWED_ORIGINS },
    ],
    observability: {
      enabled: true,
      head_sampling_rate: 1,
      logs: { enabled: true, invocation_logs: true, persist: true },
      traces: { enabled: true, head_sampling_rate: 1, persist: true },
    },
  };

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('worker.mjs', new Blob([workerCode], { type: 'application/javascript+module' }), 'worker.mjs');

  await cfApi('PUT', `/accounts/${ACCOUNT_ID}/workers/scripts/${WORKER_NAME}`, form, true);
  console.log(`✓ Deployed Worker "${WORKER_NAME}"`);

  // 5. Enable workers.dev subdomain
  await cfApi('POST', `/accounts/${ACCOUNT_ID}/workers/scripts/${WORKER_NAME}/subdomain`, {
    enabled: true,
  });
  const sub = await cfApi('GET', `/accounts/${ACCOUNT_ID}/workers/subdomain`);
  const workerUrl = `https://${WORKER_NAME}.${sub.subdomain}.workers.dev`;
  console.log(`✓ Enabled workers.dev route: ${workerUrl}`);

  // 6. Optionally update root .env.local
  if (WRITE_ENV) {
    writeFrontendEnv(workerUrl);
  }

  // 7. Smoke test
  if (!SKIP_SMOKE) {
    await runSmokeTest(workerUrl);
  }

  console.log('\nAll done! SwissDrive Sync Worker URL:');
  console.log(`  ${workerUrl}`);
}

main().catch((err) => {
  console.error('Bootstrap failed:', err.message);
  process.exit(1);
});
