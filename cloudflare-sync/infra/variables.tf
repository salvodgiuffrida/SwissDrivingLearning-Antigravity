variable "cloudflare_account_id" {
  description = "Your Cloudflare Account ID (found on the Workers & Pages overview sidebar)."
  type        = string
}

variable "workers_dev_subdomain" {
  description = "Optional: your Cloudflare *.workers.dev subdomain (used only to format the worker_url output)."
  type        = string
  default     = ""
}

variable "worker_name" {
  description = "Name of the deployed Cloudflare Worker."
  type        = string
  default     = "swissdrive-sync"
}

variable "kv_namespace_title" {
  description = "Title of the Cloudflare KV namespace for SwissDrive progress."
  type        = string
  default     = "SWISSDRIVE_KV"
}

variable "allowed_origins" {
  description = "CORS allowed origins ('*' for personal PWA/localhost use, or comma-separated origins)."
  type        = string
  default     = "*"
}

variable "compatibility_date" {
  description = "Cloudflare Workers runtime compatibility date."
  type        = string
  default     = "2026-09-01"
}
