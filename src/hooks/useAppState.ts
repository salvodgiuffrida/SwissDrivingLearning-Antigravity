import { useCallback, useEffect, useRef, useState } from 'react';
import type { ExamResult, Lang, SignId, SyncConfig, SyncStatus, TopicId, UserProgress } from '../types';
import { DEFAULT_PROGRESS, normalizeProgress } from '../lib/progressMerge';
import {
  deleteCloudProgress,
  isValidSyncConfig,
  loadSyncConfig,
  normalizeWorkerUrl,
  persistSyncConfig,
  syncWithCloud,
} from '../lib/cloudSync';

const PROGRESS_KEY = 'swissdrive_progress_v1';
const LANG_KEY = 'swissdrive_lang_v1';
const THEME_KEY = 'swissdrive_theme_v1';
const LAST_SYNCED_KEY = 'swissdrive_last_synced_v1';

function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function updateStreak(prev: UserProgress): { lastStudyDate: string; streakDays: number } {
  const today = todayIso();
  if (prev.lastStudyDate === today) {
    return { lastStudyDate: today, streakDays: Math.max(1, prev.streakDays) };
  }
  if (prev.lastStudyDate) {
    const prevDate = new Date(`${prev.lastStudyDate}T00:00:00`);
    const curDate = new Date(`${today}T00:00:00`);
    const diffDays = Math.round((curDate.getTime() - prevDate.getTime()) / 86_400_000);
    if (diffDays === 1) {
      return { lastStudyDate: today, streakDays: prev.streakDays + 1 };
    }
  }
  return { lastStudyDate: today, streakDays: 1 };
}

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return normalizeProgress(parsed);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadLastSynced(): string | null {
  try {
    return localStorage.getItem(LAST_SYNCED_KEY);
  } catch {
    return null;
  }
}

function loadLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'it' || saved === 'de') return saved;
    const nav = navigator.language.toLowerCase();
    if (nav.startsWith('it')) return 'it';
    if (nav.startsWith('de')) return 'de';
  } catch {
    // ignore
  }
  return 'en';
}

function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // ignore
  }
  return 'light';
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function useAppState() {
  const [lang, setLangState] = useState<Lang>(loadLang);
  const [theme, setThemeState] = useState<'light' | 'dark'>(loadTheme);
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(display-mode: standalone)').matches
      : false
  );

  // Cloudflare Workers + KV Sync state
  const [syncConfig, setSyncConfig] = useState<SyncConfig | null>(loadSyncConfig);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => {
    const cfg = loadSyncConfig();
    if (!cfg) return 'disconnected';
    if (typeof navigator !== 'undefined' && !navigator.onLine) return 'offline';
    return 'idle';
  });
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(loadLastSynced);
  const [syncError, setSyncError] = useState<string | null>(null);

  const progressRef = useRef<UserProgress>(progress);
  progressRef.current = progress;
  const syncConfigRef = useRef<SyncConfig | null>(syncConfig);
  syncConfigRef.current = syncConfig;
  const syncInFlightRef = useRef(false);
  const suppressNextAutoSyncRef = useRef(false);

  // Persist progress locally immediately (always offline-first!)
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const performSync = useCallback(async (overrideConfig?: SyncConfig): Promise<boolean> => {
    const cfg = overrideConfig ?? syncConfigRef.current;
    if (!isValidSyncConfig(cfg)) {
      setSyncStatus('disconnected');
      return false;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline');
      return false;
    }
    if (syncInFlightRef.current) return false;

    syncInFlightRef.current = true;
    setSyncStatus('syncing');
    setSyncError(null);

    try {
      const outcome = await syncWithCloud(cfg, progressRef.current);
      if (outcome.changedLocal) {
        suppressNextAutoSyncRef.current = true;
        setProgress(outcome.merged);
      }
      setLastSyncedAt(outcome.updatedAt);
      try {
        localStorage.setItem(LAST_SYNCED_KEY, outcome.updatedAt);
      } catch {
        // ignore
      }
      setSyncStatus('synced');
      return true;
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Cloud sync failed');
      setSyncStatus('error');
      return false;
    } finally {
      syncInFlightRef.current = false;
    }
  }, []);

  // Online/offline + PWA install + tab focus auto-sync
  useEffect(() => {
    const onOnline = () => {
      setIsOnline(true);
      if (syncConfigRef.current) {
        void performSync();
      }
    };
    const onOffline = () => {
      setIsOnline(false);
      if (syncConfigRef.current) {
        setSyncStatus('offline');
      }
    };
    const onFocus = () => {
      if (syncConfigRef.current && navigator.onLine) {
        void performSync();
      }
    };
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('focus', onFocus);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [performSync]);

  // Initial sync on app startup if configured
  useEffect(() => {
    if (syncConfig && isOnline) {
      void performSync(syncConfig);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced auto-sync (1.8s) whenever progress changes while connected
  useEffect(() => {
    if (!syncConfig) return;
    if (suppressNextAutoSyncRef.current) {
      suppressNextAutoSyncRef.current = false;
      return;
    }
    if (!isOnline) {
      setSyncStatus('offline');
      return;
    }
    const timer = window.setTimeout(() => {
      void performSync();
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [progress, syncConfig, isOnline, performSync]);

  const connectSync = useCallback(
    async (rawCfg: SyncConfig): Promise<boolean> => {
      const cleaned: SyncConfig = {
        workerUrl: normalizeWorkerUrl(rawCfg.workerUrl),
        syncKey: rawCfg.syncKey.trim(),
      };
      if (!isValidSyncConfig(cleaned)) {
        setSyncError('Invalid Worker URL or Sync Key (min 16 characters).');
        setSyncStatus('error');
        return false;
      }
      setSyncConfig(cleaned);
      syncConfigRef.current = cleaned;
      persistSyncConfig(cleaned);
      return performSync(cleaned);
    },
    [performSync]
  );

  const disconnectSync = useCallback(() => {
    setSyncConfig(null);
    syncConfigRef.current = null;
    persistSyncConfig(null);
    setSyncStatus('disconnected');
    setSyncError(null);
    setLastSyncedAt(null);
    try {
      localStorage.removeItem(LAST_SYNCED_KEY);
    } catch {
      // ignore
    }
  }, []);

  const wipeCloudCopy = useCallback(async (): Promise<boolean> => {
    const cfg = syncConfigRef.current;
    if (!isValidSyncConfig(cfg)) return false;
    try {
      await deleteCloudProgress(cfg);
      setLastSyncedAt(null);
      return true;
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Failed to erase cloud data');
      setSyncStatus('error');
      return false;
    }
  }, []);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleTheme = useCallback(
    () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark')),
    []
  );

  const triggerInstall = useCallback(async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setIsInstalled(true);
      setInstallPrompt(null);
    }
  }, [installPrompt]);

  const toggleLessonComplete = useCallback((topicId: TopicId) => {
    const now = Date.now();
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(topicId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== topicId)
        : [...prev.completedLessons, topicId];
      return {
        ...prev,
        ...updateStreak(prev),
        completedLessons,
        updatedAt: now,
        itemTimestamps: { ...(prev.itemTimestamps ?? {}), [`lesson:${topicId}`]: now },
      };
    });
  }, []);

  const setSignMastered = useCallback((signId: SignId, mastered: boolean) => {
    const now = Date.now();
    setProgress((prev) => {
      const exists = prev.masteredSigns.includes(signId);
      if (mastered && exists) return prev;
      if (!mastered && !exists) return prev;
      const masteredSigns = mastered
        ? [...prev.masteredSigns, signId]
        : prev.masteredSigns.filter((id) => id !== signId);
      return {
        ...prev,
        ...updateStreak(prev),
        masteredSigns,
        updatedAt: now,
        itemTimestamps: { ...(prev.itemTimestamps ?? {}), [`sign:${signId}`]: now },
      };
    });
  }, []);

  const recordQuestionOutcome = useCallback((questionId: string, isCorrect: boolean) => {
    const now = Date.now();
    setProgress((prev) => {
      const answeredCorrect = isCorrect
        ? Array.from(new Set([...prev.answeredCorrect, questionId]))
        : prev.answeredCorrect;
      const mistakes = isCorrect
        ? prev.mistakes.filter((id) => id !== questionId)
        : Array.from(new Set([...prev.mistakes, questionId]));
      return {
        ...prev,
        ...updateStreak(prev),
        answeredCorrect,
        mistakes,
        updatedAt: now,
        itemTimestamps: { ...(prev.itemTimestamps ?? {}), [`q:${questionId}`]: now },
      };
    });
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    const now = Date.now();
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      const bookmarks = exists
        ? prev.bookmarks.filter((id) => id !== questionId)
        : [...prev.bookmarks, questionId];
      return {
        ...prev,
        bookmarks,
        updatedAt: now,
        itemTimestamps: { ...(prev.itemTimestamps ?? {}), [`bm:${questionId}`]: now },
      };
    });
  }, []);

  const recordExamResult = useCallback((result: ExamResult) => {
    const now = Date.now();
    setProgress((prev) => ({
      ...prev,
      ...updateStreak(prev),
      examHistory: [result, ...prev.examHistory].slice(0, 15),
      updatedAt: now,
    }));
  }, []);

  const recordSimResult = useCallback((scenarioId: string, status: 'passed' | 'failed') => {
    const now = Date.now();
    setProgress((prev) => ({
      ...prev,
      ...updateStreak(prev),
      simResults: { ...(prev.simResults ?? {}), [scenarioId]: status },
      updatedAt: now,
      itemTimestamps: { ...(prev.itemTimestamps ?? {}), [`sim:${scenarioId}`]: now },
    }));
  }, []);

  const resetSimResults = useCallback(() => {
    const now = Date.now();
    setProgress((prev) => ({
      ...prev,
      simResults: {},
      updatedAt: now,
      simResetAt: now,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    const now = Date.now();
    const fresh: UserProgress = {
      ...DEFAULT_PROGRESS,
      simResults: {},
      itemTimestamps: {},
      updatedAt: now,
      resetAt: now,
      simResetAt: now,
    };
    setProgress(fresh);
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }, []);

  return {
    lang,
    setLang,
    theme,
    toggleTheme,
    progress,
    isOnline,
    canInstall: Boolean(installPrompt) && !isInstalled,
    isInstalled,
    triggerInstall,
    syncConfig,
    syncStatus,
    lastSyncedAt,
    syncError,
    connectSync,
    disconnectSync,
    syncNow: performSync,
    wipeCloudCopy,
    toggleLessonComplete,
    setSignMastered,
    recordQuestionOutcome,
    toggleBookmark,
    recordExamResult,
    recordSimResult,
    resetSimResults,
    resetProgress,
  };
}
