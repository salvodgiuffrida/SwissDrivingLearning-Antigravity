output "kv_namespace_id" {
  description = "Provisioned SWISSDRIVE_KV namespace ID (paste into wrangler.toml if also using Wrangler)."
  value       = cloudflare_workers_kv_namespace.swissdrive_kv.id
}

output "worker_name" {
  description = "Deployed Cloudflare Worker script name."
  value       = cloudflare_workers_script.swissdrive_sync.script_name
}

output "worker_url" {
  description = "Live SwissDrive Sync Worker URL (set workers_dev_subdomain to populate full URL)."
  value = var.workers_dev_subdomain != "" ? (
    "https://${cloudflare_workers_script.swissdrive_sync.script_name}.${var.workers_dev_subdomain}.workers.dev"
  ) : "https://${cloudflare_workers_script.swissdrive_sync.script_name}.<your-workers-subdomain>.workers.dev"
}
