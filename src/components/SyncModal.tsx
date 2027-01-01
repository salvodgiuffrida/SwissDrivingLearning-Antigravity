import React, { useState } from 'react';
import {
  Cloud,
  CloudOff,
  RefreshCw,
  Copy,
  Check,
  KeyRound,
  Link2,
  X,
  Eye,
  EyeOff,
  Trash2,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import type { Lang, SyncConfig, SyncStatus } from '../types';
import {
  DEFAULT_WORKER_URL,
  decodePairingCode,
  encodePairingCode,
  generateSyncKey,
  normalizeWorkerUrl,
  testWorkerHealth,
} from '../lib/cloudSync';

interface SyncModalProps {
  lang: Lang;
  isOnline: boolean;
  syncConfig: SyncConfig | null;
  syncStatus: SyncStatus;
  lastSyncedAt: string | null;
  syncError: string | null;
  onClose: () => void;
  onConnect: (cfg: SyncConfig) => Promise<boolean>;
  onDisconnect: () => void;
  onSyncNow: () => Promise<boolean>;
  onWipeCloud: () => Promise<boolean>;
}

const COPY: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    tabManual: string;
    tabPair: string;
    workerUrlLabel: string;
    workerUrlPlaceholder: string;
    testBtn: string;
    testOk: string;
    testFail: string;
    syncKeyLabel: string;
    syncKeyPlaceholder: string;
    generateKey: string;
    connectBtn: string;
    connecting: string;
    pairLabel: string;
    pairPlaceholder: string;
    pairBtn: string;
    pairInvalid: string;
    connectedTitle: string;
    lastSynced: string;
    never: string;
    syncNow: string;
    syncing: string;
    disconnect: string;
    wipeCloud: string;
    wipeConfirm: string;
    wipeDone: string;
    pairingCardTitle: string;
    pairingCardDesc: string;
    copyCode: string;
    copied: string;
    showKey: string;
    hideKey: string;
    offlineNote: string;
    statusLabels: Record<SyncStatus, string>;
  }
> = {
  en: {
    title: 'Cloudflare KV Multi-Device Sync',
    subtitle: 'Sync your progress automatically across phone, tablet, and laptop — offline-first, zero login required.',
    tabManual: 'Setup / New Key',
    tabPair: 'Pair Existing Device',
    workerUrlLabel: 'Cloudflare Worker URL',
    workerUrlPlaceholder: 'https://swissdrive-sync.your-subdomain.workers.dev',
    testBtn: 'Test',
    testOk: 'Worker reachable!',
    testFail: 'Could not reach /health — check URL or deploy worker first.',
    syncKeyLabel: 'Private Sync Key (min 16 chars)',
    syncKeyPlaceholder: 'sd_xxxx-xxxx-xxxx-xxxx-xxxx-xxxx',
    generateKey: 'Generate Key',
    connectBtn: 'Connect & Sync Now',
    connecting: 'Syncing...',
    pairLabel: 'Paste Pairing Code from your other device',
    pairPlaceholder: 'SWISSDRIVE-SYNC:eyJ1Ijoi...',
    pairBtn: 'Link Device & Sync',
    pairInvalid: 'Invalid pairing code — copy the full SWISSDRIVE-SYNC:... string.',
    connectedTitle: 'Cloud Sync Active',
    lastSynced: 'Last synced',
    never: 'Not yet synced',
    syncNow: 'Sync Now',
    syncing: 'Syncing...',
    disconnect: 'Disconnect',
    wipeCloud: 'Erase Cloud Copy',
    wipeConfirm: 'Delete your synced snapshot from Cloudflare KV? Local progress on this device stays intact.',
    wipeDone: 'Cloud copy erased.',
    pairingCardTitle: 'Pair Another Device in 1 Tap',
    pairingCardDesc: 'Copy this Pairing Code and paste it in «Pair Existing Device» on your phone or laptop.',
    copyCode: 'Copy Pairing Code',
    copied: 'Copied!',
    showKey: 'Show key',
    hideKey: 'Hide key',
    offlineNote: 'Offline-first: edits always save locally first and merge smartly across devices when back online.',
    statusLabels: {
      disconnected: 'Not connected',
      idle: 'Ready',
      syncing: 'Syncing...',
      synced: 'Up to date',
      offline: 'Offline (queued locally)',
      error: 'Sync error',
    },
  },
  it: {
    title: 'Sincronizzazione Cloud (Cloudflare KV)',
    subtitle: 'Sincronizza i progressi automaticamente tra telefono, tablet e computer — offline-first, senza account.',
    tabManual: 'Configura / Nuova Chiave',
    tabPair: 'Collega Dispositivo',
    workerUrlLabel: 'URL Cloudflare Worker',
    workerUrlPlaceholder: 'https://swissdrive-sync.tuo-sottodominio.workers.dev',
    testBtn: 'Test',
    testOk: 'Worker raggiungibile!',
    testFail: 'Impossibile raggiungere /health — verifica l’URL o effettua il deploy.',
    syncKeyLabel: 'Chiave Privata di Sync (min 16 caratteri)',
    syncKeyPlaceholder: 'sd_xxxx-xxxx-xxxx-xxxx-xxxx-xxxx',
    generateKey: 'Genera Chiave',
    connectBtn: 'Connetti e Sincronizza',
    connecting: 'Sincronizzazione...',
    pairLabel: 'Incolla il Codice di Abbinamento dall’altro dispositivo',
    pairPlaceholder: 'SWISSDRIVE-SYNC:eyJ1Ijoi...',
    pairBtn: 'Collega e Sincronizza',
    pairInvalid: 'Codice non valido — copia l’intera stringa SWISSDRIVE-SYNC:...',
    connectedTitle: 'Sync Cloud Attivo',
    lastSynced: 'Ultima sincronizzazione',
    never: 'Mai sincronizzato',
    syncNow: 'Sincronizza Ora',
    syncing: 'Sincronizzo...',
    disconnect: 'Disconnetti',
    wipeCloud: 'Elimina Copia Cloud',
    wipeConfirm: 'Eliminare i dati salvati su Cloudflare KV? I progressi locali su questo dispositivo restano intatti.',
    wipeDone: 'Copia cloud eliminata.',
    pairingCardTitle: 'Abbina un Altro Dispositivo in 1 Clic',
    pairingCardDesc: 'Copia questo codice e incollalo in «Collega Dispositivo» sul telefono o su un altro browser.',
    copyCode: 'Copia Codice Abbinamento',
    copied: 'Copiato!',
    showKey: 'Mostra chiave',
    hideKey: 'Nascondi chiave',
    offlineNote: 'Offline-first: i progressi vengono sempre salvati in locale e uniti automaticamente appena torni online.',
    statusLabels: {
      disconnected: 'Non connesso',
      idle: 'Pronto',
      syncing: 'Sincronizzo...',
      synced: 'Aggiornato',
      offline: 'Offline (salvato in locale)',
      error: 'Errore sync',
    },
  },
  de: {
    title: 'Cloudflare KV Geräte-Synchronisation',
    subtitle: 'Synchronisiere deinen Lernfortschritt automatisch zwischen Handy, Tablet & Laptop — offline-first, ohne Login.',
    tabManual: 'Einrichten / Neuer Schlüssel',
    tabPair: 'Gerät koppeln',
    workerUrlLabel: 'Cloudflare Worker URL',
    workerUrlPlaceholder: 'https://swissdrive-sync.dein-name.workers.dev',
    testBtn: 'Testen',
    testOk: 'Worker erreichbar!',
    testFail: 'Konnte /health nicht erreichen — URL prüfen oder Worker zuerst deployen.',
    syncKeyLabel: 'Privater Sync-Schlüssel (mind. 16 Zeichen)',
    syncKeyPlaceholder: 'sd_xxxx-xxxx-xxxx-xxxx-xxxx-xxxx',
    generateKey: 'Schlüssel erzeugen',
    connectBtn: 'Verbinden & Synchronisieren',
    connecting: 'Synchronisiere...',
    pairLabel: 'Kopplungscode vom anderen Gerät einfügen',
    pairPlaceholder: 'SWISSDRIVE-SYNC:eyJ1Ijoi...',
    pairBtn: 'Gerät koppeln & Sync',
    pairInvalid: 'Ungültiger Kopplungscode — bitte kompletten SWISSDRIVE-SYNC:... Code einfügen.',
    connectedTitle: 'Cloud-Sync aktiv',
    lastSynced: 'Zuletzt synchronisiert',
    never: 'Noch nicht synchronisiert',
    syncNow: 'Jetzt synchronisieren',
    syncing: 'Synchronisiere...',
    disconnect: 'Trennen',
    wipeCloud: 'Cloud-Kopie löschen',
    wipeConfirm: 'Gespeicherten Stand in Cloudflare KV löschen? Lokale Daten auf diesem Gerät bleiben erhalten.',
    wipeDone: 'Cloud-Kopie gelöscht.',
    pairingCardTitle: 'Weiteres Gerät mit 1 Klick koppeln',
    pairingCardDesc: 'Kopiere diesen Code und füge ihn auf deinem Handy oder Laptop unter «Gerät koppeln» ein.',
    copyCode: 'Kopplungscode kopieren',
    copied: 'Kopiert!',
    showKey: 'Schlüssel zeigen',
    hideKey: 'Schlüssel verbergen',
    offlineNote: 'Offline-first: Änderungen werden immer zuerst lokal gespeichert und online intelligent zusammengeführt.',
    statusLabels: {
      disconnected: 'Nicht verbunden',
      idle: 'Bereit',
      syncing: 'Synchronisiere...',
      synced: 'Aktuell',
      offline: 'Offline (lokal gespeichert)',
      error: 'Sync-Fehler',
    },
  },
};

export const SyncModal: React.FC<SyncModalProps> = ({
  lang,
  isOnline,
  syncConfig,
  syncStatus,
  lastSyncedAt,
  syncError,
  onClose,
  onConnect,
  onDisconnect,
  onSyncNow,
  onWipeCloud,
}) => {
  const t = COPY[lang];
  const [setupTab, setSetupTab] = useState<'manual' | 'pair'>('manual');
  const [workerUrl, setWorkerUrl] = useState(syncConfig?.workerUrl || DEFAULT_WORKER_URL);
  const [syncKey, setSyncKey] = useState(syncConfig?.syncKey || '');
  const [pairCodeInput, setPairCodeInput] = useState('');
  const [pairErr, setPairErr] = useState<string | null>(null);
  const [healthState, setHealthState] = useState<'idle' | 'checking' | 'ok' | 'fail'>('idle');
  const [copiedPair, setCopiedPair] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [revealKey, setRevealKey] = useState(false);
  const [wipeMsg, setWipeMsg] = useState<string | null>(null);

  const handleTestHealth = async () => {
    setHealthState('checking');
    const ok = await testWorkerHealth(workerUrl);
    setHealthState(ok ? 'ok' : 'fail');
  };

  const handleGenerateKey = () => {
    setSyncKey(generateSyncKey());
  };

  const handleConnectManual = async (e: React.FormEvent) => {
    e.preventDefault();
    await onConnect({ workerUrl: normalizeWorkerUrl(workerUrl), syncKey: syncKey.trim() });
  };

  const handlePairSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const decoded = decodePairingCode(pairCodeInput);
    if (!decoded) {
      setPairErr(t.pairInvalid);
      return;
    }
    setPairErr(null);
    await onConnect(decoded);
  };

  const handleCopy = async (text: string, which: 'pair' | 'key') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'pair') {
        setCopiedPair(true);
        setTimeout(() => setCopiedPair(false), 2000);
      } else {
        setCopiedKey(true);
        setTimeout(() => setCopiedKey(false), 2000);
      }
    } catch {
      // ignore clipboard errors
    }
  };

  const handleWipe = async () => {
    if (!window.confirm(t.wipeConfirm)) return;
    const ok = await onWipeCloud();
    if (ok) {
      setWipeMsg(t.wipeDone);
      setTimeout(() => setWipeMsg(null), 3000);
    }
  };

  const pairingCode = syncConfig ? encodePairingCode(syncConfig) : '';
  const formattedSynced = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleString(lang === 'de' ? 'de-CH' : lang === 'it' ? 'it-CH' : 'en-GB', {
        dateStyle: 'short',
        timeStyle: 'short',
      })
    : t.never;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-xs">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">{t.title}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] space-y-4 overflow-y-auto px-6 py-5">
          {syncConfig ? (
            <>
              {/* Active Connection Status Card */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {syncStatus === 'error' ? (
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    ) : syncStatus === 'offline' ? (
                      <CloudOff className="h-4 w-4 text-amber-500" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    )}
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {t.connectedTitle}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      syncStatus === 'synced'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : syncStatus === 'error'
                          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          : syncStatus === 'offline'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    }`}
                  >
                    {t.statusLabels[syncStatus]}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Worker:</span>
                    <code className="truncate font-mono text-[11px] text-slate-700 dark:text-slate-200">
                      {syncConfig.workerUrl}
                    </code>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">{t.lastSynced}:</span>
                    <span className="font-semibold">{formattedSynced}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-slate-400">Sync Key:</span>
                    <div className="flex items-center gap-1.5">
                      <code className="font-mono text-[11px]">
                        {revealKey ? syncConfig.syncKey : `${syncConfig.syncKey.slice(0, 7)}••••••••••••`}
                      </code>
                      <button
                        type="button"
                        onClick={() => setRevealKey((r) => !r)}
                        title={revealKey ? t.hideKey : t.showKey}
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        {revealKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(syncConfig.syncKey, 'key')}
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        {copiedKey ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {syncError && (
                  <div className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                    {syncError}
                  </div>
                )}
                {wipeMsg && (
                  <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {wipeMsg}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!isOnline || syncStatus === 'syncing'}
                    onClick={() => void onSyncNow()}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                    {syncStatus === 'syncing' ? t.syncing : t.syncNow}
                  </button>
                  <button
                    type="button"
                    onClick={onDisconnect}
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                  >
                    {t.disconnect}
                  </button>
                </div>
              </div>

              {/* 1-Tap Pairing Code Card */}
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
                <div className="flex items-center gap-2 text-xs font-extrabold text-blue-900 dark:text-blue-200">
                  <Link2 className="h-4 w-4" />
                  {t.pairingCardTitle}
                </div>
                <p className="mt-1 text-xs text-blue-700/90 dark:text-blue-300/80">{t.pairingCardDesc}</p>
                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={pairingCode}
                    className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 font-mono text-[11px] text-slate-700 dark:border-blue-900 dark:bg-slate-950 dark:text-slate-200"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(pairingCode, 'pair')}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                  >
                    {copiedPair ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedPair ? t.copied : t.copyCode}
                  </button>
                </div>
              </div>

              {/* Erase Cloud Copy */}
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!isOnline}
                  onClick={() => void handleWipe()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-red-600 disabled:opacity-40 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t.wipeCloud}
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Mode Switcher: Manual Setup vs Paste Pairing Code */}
              <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setSetupTab('manual')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                    setupTab === 'manual'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  {t.tabManual}
                </button>
                <button
                  type="button"
                  onClick={() => setSetupTab('pair')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                    setupTab === 'pair'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  <Link2 className="h-3.5 w-3.5" />
                  {t.tabPair}
                </button>
              </div>

              {setupTab === 'manual' ? (
                <form onSubmit={handleConnectManual} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t.workerUrlLabel}
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="url"
                        required
                        value={workerUrl}
                        onChange={(e) => {
                          setWorkerUrl(e.target.value);
                          setHealthState('idle');
                        }}
                        placeholder={t.workerUrlPlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-red-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                      <button
                        type="button"
                        disabled={!workerUrl.trim() || healthState === 'checking'}
                        onClick={() => void handleTestHealth()}
                        className="shrink-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                      >
                        {healthState === 'checking' ? '...' : t.testBtn}
                      </button>
                    </div>
                    {healthState === 'ok' && (
                      <p className="mt-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        ✓ {t.testOk}
                      </p>
                    )}
                    {healthState === 'fail' && (
                      <p className="mt-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                        ⚠ {t.testFail}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {t.syncKeyLabel}
                      </label>
                      <button
                        type="button"
                        onClick={handleGenerateKey}
                        className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 dark:text-red-400 cursor-pointer"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {t.generateKey}
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      minLength={16}
                      maxLength={128}
                      value={syncKey}
                      onChange={(e) => setSyncKey(e.target.value)}
                      placeholder={t.syncKeyPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-red-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  {syncError && (
                    <div className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                      {syncError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={!workerUrl.trim() || syncKey.trim().length < 16 || syncStatus === 'syncing'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-red-700 disabled:opacity-50 cursor-pointer"
                  >
                    <Cloud className="h-4 w-4" />
                    {syncStatus === 'syncing' ? t.connecting : t.connectBtn}
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePairSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t.pairLabel}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={pairCodeInput}
                      onChange={(e) => {
                        setPairCodeInput(e.target.value);
                        setPairErr(null);
                      }}
                      placeholder={t.pairPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-red-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    {pairErr && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400">
                        {pairErr}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!pairCodeInput.trim() || syncStatus === 'syncing'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-red-700 disabled:opacity-50 cursor-pointer"
                  >
                    <Link2 className="h-4 w-4" />
                    {syncStatus === 'syncing' ? t.connecting : t.pairBtn}
                  </button>
                </form>
              )}
            </>
          )}

          {/* Offline-First Guarantee Note */}
          <div className="flex items-start gap-2 rounded-2xl bg-slate-100/80 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{t.offlineNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
