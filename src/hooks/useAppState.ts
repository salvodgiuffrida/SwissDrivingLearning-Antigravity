import { useCallback, useEffect, useState } from 'react';
import type { ExamResult, Lang, SignId, TopicId, UserProgress } from '../types';

const PROGRESS_KEY = 'swissdrive_progress_v1';
const LANG_KEY = 'swissdrive_lang_v1';
const THEME_KEY = 'swissdrive_theme_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  masteredSigns: [],
  answeredCorrect: [],
  mistakes: [],
  bookmarks: [],
  examHistory: [],
  simResults: {},
  lastStudyDate: null,
  streakDays: 0,
};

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
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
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

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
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
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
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
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(topicId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== topicId)
        : [...prev.completedLessons, topicId];
      return { ...prev, ...updateStreak(prev), completedLessons };
    });
  }, []);

  const setSignMastered = useCallback((signId: SignId, mastered: boolean) => {
    setProgress((prev) => {
      const exists = prev.masteredSigns.includes(signId);
      if (mastered && exists) return prev;
      if (!mastered && !exists) return prev;
      const masteredSigns = mastered
        ? [...prev.masteredSigns, signId]
        : prev.masteredSigns.filter((id) => id !== signId);
      return { ...prev, ...updateStreak(prev), masteredSigns };
    });
  }, []);

  const recordQuestionOutcome = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const answeredCorrect = isCorrect
        ? Array.from(new Set([...prev.answeredCorrect, questionId]))
        : prev.answeredCorrect;
      const mistakes = isCorrect
        ? prev.mistakes.filter((id) => id !== questionId)
        : Array.from(new Set([...prev.mistakes, questionId]));
      return { ...prev, ...updateStreak(prev), answeredCorrect, mistakes };
    });
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      const bookmarks = exists
        ? prev.bookmarks.filter((id) => id !== questionId)
        : [...prev.bookmarks, questionId];
      return { ...prev, bookmarks };
    });
  }, []);

  const recordExamResult = useCallback((result: ExamResult) => {
    setProgress((prev) => ({
      ...prev,
      ...updateStreak(prev),
      examHistory: [result, ...prev.examHistory].slice(0, 15),
    }));
  }, []);

  const recordSimResult = useCallback((scenarioId: string, status: 'passed' | 'failed') => {
    setProgress((prev) => ({
      ...prev,
      ...updateStreak(prev),
      simResults: { ...(prev.simResults ?? {}), [scenarioId]: status },
    }));
  }, []);

  const resetSimResults = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      simResults: {},
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(PROGRESS_KEY);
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
