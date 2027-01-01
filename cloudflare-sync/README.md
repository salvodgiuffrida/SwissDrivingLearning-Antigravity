# SwissDrive Cloudflare Workers + KV Sync Backend

A lightweight, zero-login Cloudflare Worker backed by **Cloudflare KV** that synchronizes SwissDrive progress across your devices while keeping the PWA 100% offline-first.

## Security Model
- Each user/device pair shares a high-entropy **Sync Key** (minimum 16 characters; SwissDrive generates a 24-char cryptographically random key via `crypto.getRandomValues`).
- The Sync Key is sent only in the `Authorization: Bearer <key>` header (never in query parameters).
- The Worker hashes the Sync Key with **SHA-256** (`sync:<sha256>`) before reading or writing to Cloudflare KV.

## Deploy in 3 Commands (Free Tier)

```bash
cd cloudflare-sync
npm install
npx wrangler login
npm run kv:create
```

1. Copy the `id` returned by `npm run kv:create` into `wrangler.toml` under `[[kv_namespaces]]`.
2. Deploy the Worker:

```bash
npm run deploy
```

3. Copy your deployed Worker URL (e.g. `https://swissdrive-sync.<your-subdomain>.workers.dev`) into SwissDrive's **Cloud Sync** modal (top bar) — or bake it into your frontend build via `.env.local`:

```bash
VITE_SYNC_WORKER_URL=https://swissdrive-sync.<your-subdomain>.workers.dev
```

## Endpoints
- `GET /health` — Connectivity check (`{ ok: true }`)
- `GET /sync` — Fetch cloud progress snapshot (`Authorization: Bearer <syncKey>`)
- `PUT /sync` — Store merged `UserProgress` snapshot (`Authorization: Bearer <syncKey>`)
- `DELETE /sync` — Erase cloud snapshot for that Sync Key
