# SwissDrive Cloudflare Workers + KV Sync Infrastructure

A lightweight, zero-login Cloudflare Worker backed by **Cloudflare KV** that synchronizes SwissDrive progress across your devices while keeping the PWA 100% offline-first.

## Security Model
- Each device shares a high-entropy **Sync Key** (minimum 16 characters; SwissDrive generates a 120-bit key via `crypto.getRandomValues`).
- The Sync Key is sent only in `Authorization: Bearer <key>` (never in URL query parameters).
- The Worker hashes the Sync Key with **SHA-256** (`sync:<sha256>`) before reading or writing to Cloudflare KV.

---

## Recreate From Scratch (3 Options)

### Option A: One-Command Idempotent Bootstrap Script (Zero Dependencies)
Works with plain Node.js 18+ (no `npm install` or Terraform required!). Safe to re-run anytime.

1. Create a scoped Cloudflare API Token (`https://dash.cloudflare.com/profile/api-tokens`) with:
   - **Account → Workers KV Storage → Edit**
   - **Account → Workers Scripts → Edit**
   - **Account → Account Settings → Read**
2. Run:

```bash
cd cloudflare-sync
CLOUDFLARE_API_TOKEN="your-token" node scripts/bootstrap.mjs --write-env
```

This automatically finds or creates `SWISSDRIVE_KV`, patches `wrangler.toml`, deploys `swissdrive-sync` with logs & traces enabled, enables `*.workers.dev`, writes `VITE_SYNC_WORKER_URL` to `../.env.local`, and runs a live `/health` + `/sync` round-trip test.

Preview without making changes:
```bash
node scripts/bootstrap.mjs --dry-run
```

---

### Option B: Infrastructure as Code (Terraform / OpenTofu)
Full declarative IaC using the official **Cloudflare Terraform Provider v5** in [`infra/`](./infra/).

```bash
cd cloudflare-sync/infra
cp terraform.tfvars.example terraform.tfvars   # fill in your account_id & subdomain
export CLOUDFLARE_API_TOKEN="your-token"

terraform init    # or: tofu init
terraform plan    # or: tofu plan
terraform apply   # or: tofu apply
```

To tear down everything cleanly later:
```bash
terraform destroy
```

---

### Option C: Manual Wrangler CLI
```bash
cd cloudflare-sync
npm install
npx wrangler login
npm run kv:create   # paste returned ID into wrangler.toml
npm run deploy
```

---

## Endpoints
- `GET /health` — Connectivity check (`{ ok: true }`)
- `GET /sync` — Fetch cloud progress snapshot (`Authorization: Bearer <syncKey>`)
- `PUT /sync` — Store merged `UserProgress` snapshot (`Authorization: Bearer <syncKey>`)
- `DELETE /sync` — Erase cloud snapshot for that Sync Key
