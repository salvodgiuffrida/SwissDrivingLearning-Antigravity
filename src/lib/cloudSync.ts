import type { SyncConfig, UserProgress } from '../types';
import { mergeProgress, normalizeProgress, progressSemanticallyEqual } from './progressMerge';

export const SYNC_CONFIG_STORAGE_KEY = 'swissdrive_sync_config_v1';
export const DEFAULT_WORKER_URL: string =
  (import.meta.env?.VITE_SYNC_WORKER_URL as string | undefined)?.trim() ||
  'https://swissdrive-sync.salvod-giuffrida-a5f.workers.dev';

const PAIRING_PREFIX = 'SWISSDRIVE-SYNC:';
const REQUEST_TIMEOUT_MS = 10_000;

export function normalizeWorkerUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (!/^https?:\/\/.+/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function isValidSyncConfig(cfg: SyncConfig | null | undefined): cfg is SyncConfig {
  if (!cfg) return false;
  const url = normalizeWorkerUrl(cfg.workerUrl);
  const key = cfg.syncKey.trim();
  return /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(url) && key.length >= 16 && key.length <= 128;
}

export function loadSyncConfig(): SyncConfig | null {
  try {
    const raw = localStorage.getItem(SYNC_CONFIG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SyncConfig>;
    if (typeof parsed.workerUrl === 'string' && typeof parsed.syncKey === 'string') {
      const cfg: SyncConfig = {
        workerUrl: normalizeWorkerUrl(parsed.workerUrl),
        syncKey: parsed.syncKey.trim(),
      };
      return isValidSyncConfig(cfg) ? cfg : null;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function persistSyncConfig(cfg: SyncConfig | null): void {
  try {
    if (!cfg) {
      localStorage.removeItem(SYNC_CONFIG_STORAGE_KEY);
    } else {
      localStorage.setItem(
        SYNC_CONFIG_STORAGE_KEY,
        JSON.stringify({
          workerUrl: normalizeWorkerUrl(cfg.workerUrl),
          syncKey: cfg.syncKey.trim(),
        })
      );
    }
  } catch {
    // ignore
  }
}

/** Generate a high-entropy 120-bit Sync Key (safe for Bearer auth & human copy-paste). */
export function generateSyncKey(): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]);
  const groups = [
    chars.slice(0, 4).join(''),
    chars.slice(4, 8).join(''),
    chars.slice(8, 12).join(''),
    chars.slice(12, 16).join(''),
    chars.slice(16, 20).join(''),
    chars.slice(20, 24).join(''),
  ];
  return `sd_${groups.join('-')}`;
}

/** Encode Worker URL + Sync Key into a single 1-tap pairing code for Device 2. */
export function encodePairingCode(cfg: SyncConfig): string {
  const payload = JSON.stringify({
    u: normalizeWorkerUrl(cfg.workerUrl),
    k: cfg.syncKey.trim(),
  });
  const encoded = btoa(unescape(encodeURIComponent(payload)));
  return `${PAIRING_PREFIX}${encoded}`;
}

export function decodePairingCode(code: string): SyncConfig | null {
  const trimmed = code.trim();
  if (!trimmed.startsWith(PAIRING_PREFIX)) return null;
  try {
    const b64 = trimmed.slice(PAIRING_PREFIX.length);
    const json = decodeURIComponent(escape(atob(b64)));
    const parsed = JSON.parse(json) as { u?: string; k?: string };
    if (typeof parsed.u !== 'string' || typeof parsed.k !== 'string') return null;
    const cfg: SyncConfig = { workerUrl: normalizeWorkerUrl(parsed.u), syncKey: parsed.k.trim() };
    return isValidSyncConfig(cfg) ? cfg : null;
  } catch {
    return null;
  }
}

async function fetchWithTimeout(input: string, init: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

export async function testWorkerHealth(workerUrl: string): Promise<boolean> {
  const base = normalizeWorkerUrl(workerUrl);
  if (!base) return false;
  try {
    const res = await fetchWithTimeout(`${base}/health`, { method: 'GET' });
    if (!res.ok) return false;
    const data = (await res.json()) as { ok?: boolean };
    return Boolean(data.ok);
  } catch {
    return false;
  }
}

interface PullResponse {
  ok: boolean;
  found: boolean;
  updatedAt: string | null;
  progress: Partial<UserProgress> | null;
}

export async function pullCloudProgress(cfg: SyncConfig): Promise<PullResponse> {
  const base = normalizeWorkerUrl(cfg.workerUrl);
  const res = await fetchWithTimeout(`${base}/sync`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${cfg.syncKey.trim()}`,
    },
  });
  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    throw new Error(`Sync pull failed (${res.status}): ${errBody.slice(0, 140)}`);
  }
  return (await res.json()) as PullResponse;
}

export async function pushCloudProgress(
  cfg: SyncConfig,
  progress: UserProgress
): Promise<{ ok: boolean; updatedAt: string }> {
  const base = normalizeWorkerUrl(cfg.workerUrl);
  const res = await fetchWithTimeout(`${base}/sync`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${cfg.syncKey.trim()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ progress }),
  });
  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    throw new Error(`Sync push failed (${res.status}): ${errBody.slice(0, 140)}`);
  }
  return (await res.json()) as { ok: boolean; updatedAt: string };
}

export async function deleteCloudProgress(cfg: SyncConfig): Promise<void> {
  const base = normalizeWorkerUrl(cfg.workerUrl);
  const res = await fetchWithTimeout(`${base}/sync`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${cfg.syncKey.trim()}`,
    },
  });
  if (!res.ok) {
    throw new Error(`Cloud delete failed (${res.status})`);
  }
}

export interface SyncOutcome {
  merged: UserProgress;
  updatedAt: string;
  changedLocal: boolean;
  pushedRemote: boolean;
}

/**
 * Full offline-first bidirectional sync:
 * 1. Pull remote snapshot from Cloudflare KV
 * 2. Deterministically merge local + remote (preserving offline edits from both devices)
 * 3. Push merged snapshot back to Cloudflare KV only if remote is missing or differs
 */
export async function syncWithCloud(
  cfg: SyncConfig,
  localProgress: UserProgress
): Promise<SyncOutcome> {
  const localNorm = normalizeProgress(localProgress);
  const pulled = await pullCloudProgress(cfg);

  if (!pulled.found || !pulled.progress) {
    const pushed = await pushCloudProgress(cfg, localNorm);
    return {
      merged: localNorm,
      updatedAt: pushed.updatedAt,
      changedLocal: false,
      pushedRemote: true,
    };
  }

  const remoteNorm = normalizeProgress(pulled.progress);
  const merged = mergeProgress(localNorm, remoteNorm);

  const changedLocal = !progressSemanticallyEqual(localNorm, merged);
  const remoteNeedsUpdate = !progressSemanticallyEqual(remoteNorm, merged);

  if (remoteNeedsUpdate) {
    const pushed = await pushCloudProgress(cfg, merged);
    return {
      merged,
      updatedAt: pushed.updatedAt,
      changedLocal,
      pushedRemote: true,
    };
  }

  return {
    merged,
    updatedAt: pulled.updatedAt ?? new Date().toISOString(),
    changedLocal,
    pushedRemote: false,
  };
}
