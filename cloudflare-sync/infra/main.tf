terraform {
  required_version = ">= 1.6.0"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }
}

# Authentication: set CLOUDFLARE_API_TOKEN in your environment (never commit tokens!)
provider "cloudflare" {}

# 1. Cloudflare Workers KV Namespace storing SHA-256-keyed SwissDrive progress snapshots
resource "cloudflare_workers_kv_namespace" "swissdrive_kv" {
  account_id = var.cloudflare_account_id
  title      = var.kv_namespace_title
}

# 2. Cloudflare Worker Script with KV binding, CORS var, and Logs + Traces observability
resource "cloudflare_workers_script" "swissdrive_sync" {
  account_id         = var.cloudflare_account_id
  script_name        = var.worker_name
  main_module        = "worker.mjs"
  content_file       = "${path.module}/../worker.mjs"
  content_sha256     = filesha256("${path.module}/../worker.mjs")
  compatibility_date = var.compatibility_date

  bindings = [
    {
      type         = "kv_namespace"
      name         = "SWISSDRIVE_KV"
      namespace_id = cloudflare_workers_kv_namespace.swissdrive_kv.id
    },
    {
      type = "plain_text"
      name = "ALLOWED_ORIGINS"
      text = var.allowed_origins
    }
  ]

  observability = {
    enabled            = true
    head_sampling_rate = 1
    logs = {
      enabled         = true
      invocation_logs = true
      persist         = true
    }
    traces = {
      enabled            = true
      head_sampling_rate = 1
      persist            = true
    }
  }
}

# 3. Enable public *.workers.dev route for this Worker
resource "cloudflare_workers_script_subdomain" "swissdrive_sync_subdomain" {
  account_id  = var.cloudflare_account_id
  script_name = cloudflare_workers_script.swissdrive_sync.script_name
  enabled     = true
}
