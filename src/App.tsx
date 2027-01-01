import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  Signpost,
  PlayCircle,
  Car,
  ClipboardCheck,
  Sun,
  Moon,
  WifiOff,
  CheckCircle2,
  Download,
  Cloud,
  CloudOff,
  RefreshCw,
} from 'lucide-react';
import type { ActiveTab, Lang, QuizMode, TopicId } from './types';
import { UI } from './i18n/ui';
import { useAppState } from './hooks/useAppState';
import { DashboardView } from './components/DashboardView';
import { LessonsView } from './components/LessonsView';
import { SignsView } from './components/SignsView';
import { ScenariosView } from './components/ScenariosView';
import { DriveSimulatorView } from './components/DriveSimulatorView';
import { QuizView } from './components/QuizView';
import { SyncModal } from './components/SyncModal';

const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
  { code: 'de', label: 'DE' },
];

export default function App() {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    progress,
    isOnline,
    canInstall,
    triggerInstall,
    syncConfig,
    syncStatus,
    lastSyncedAt,
    syncError,
    connectSync,
    disconnectSync,
    syncNow,
    wipeCloudCopy,
    toggleLessonComplete,
    setSignMastered,
    recordQuestionOutcome,
    toggleBookmark,
    recordExamResult,
    recordSimResult,
    resetSimResults,
    resetProgress,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedLesson, setSelectedLesson] = useState<TopicId | null>(null);
  const [quizMode, setQuizMode] = useState<QuizMode>({ type: 'menu' });
  const [showSyncModal, setShowSyncModal] = useState(false);

  const t = UI[lang];

  const handleOpenLesson = (topicId: TopicId) => {
    setSelectedLesson(topicId);
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (mode: QuizMode) => {
    setQuizMode(mode);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'lessons') {
      // keep current lesson or show list if clicked again
    }
    if (tab === 'quiz' && quizMode.type !== 'menu') {
      // allow returning directly to ongoing quiz
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: Home },
    { id: 'lessons', label: t.nav.lessons, icon: BookOpen },
    { id: 'signs', label: t.nav.signs, icon: Signpost },
    { id: 'scenarios', label: t.nav.scenarios, icon: PlayCircle },
    { id: 'simulator', label: t.nav.simulator, icon: Car },
    { id: 'quiz', label: t.nav.quiz, icon: ClipboardCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 text-slate-900 transition-colors md:pb-10 dark:bg-slate-950 dark:text-slate-100">
      {/* Sticky Swiss-Precision Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          {/* Brand Emblem */}
          <button
            type="button"
            onClick={() => handleSwitchTab('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 shadow-xs">
              <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
                <rect x="13" y="5" width="6" height="22" rx="1.2" fill="#FFFFFF" />
                <rect x="5" y="13" width="22" height="6" rx="1.2" fill="#FFFFFF" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-slate-900 dark:text-white leading-none">
                {t.appName}
              </div>
              <div className="mt-0.5 hidden whitespace-nowrap text-[11px] font-medium text-slate-500 xl:block dark:text-slate-400">
                {t.appTagline}
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchTab(item.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Cloud Sync, Offline Status, Install PWA, Language, Theme */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSyncModal(true)}
              title="Multi-Device Progress Sync Setup"
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                syncStatus === 'synced'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : syncStatus === 'error'
                    ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300'
                    : syncStatus === 'offline'
                      ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {syncStatus === 'syncing' ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-600 dark:text-blue-400" />
              ) : syncStatus === 'error' || syncStatus === 'offline' ? (
                <CloudOff className="h-3.5 w-3.5" />
              ) : (
                <Cloud className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {syncStatus === 'synced'
                  ? 'Synced'
                  : syncStatus === 'syncing'
                    ? 'Sync...'
                    : 'Sync'}
              </span>
            </button>

            <span
              className={`hidden items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold xl:inline-flex ${
                isOnline
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
              }`}
            >
              {isOnline ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <WifiOff className="h-3.5 w-3.5" />
              )}
              {isOnline ? t.status.onlineMode : t.status.offlineMode}
            </span>

            {canInstall && (
              <button
                type="button"
                onClick={triggerInstall}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.status.installApp}</span>
              </button>
            )}

            {/* Trilingual EN / IT / DE Switcher */}
            <div
              className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900"
              role="group"
              aria-label="Language"
            >
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                    lang === l.code
                      ? 'bg-white text-red-600 shadow-xs dark:bg-slate-800 dark:text-red-400'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Offline Banner when disconnected */}
      {!isOnline && (
        <div className="bg-amber-500 px-4 py-1.5 text-center text-xs font-bold text-slate-950">
          {t.status.offlineMode} — {t.status.offlineReady}
        </div>
      )}

      {/* Main Content Area */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            lang={lang}
            progress={progress}
            onNavigate={handleSwitchTab}
            onOpenLesson={handleOpenLesson}
            onStartQuiz={handleStartQuiz}
            onResetProgress={resetProgress}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonsView
            lang={lang}
            selectedTopic={selectedLesson}
            completedLessons={progress.completedLessons}
            onSelectTopic={setSelectedLesson}
            onToggleComplete={toggleLessonComplete}
            onStartTopicQuiz={(topicId) => handleStartQuiz({ type: 'topic', topicId })}
          />
        )}

        {activeTab === 'signs' && (
          <SignsView
            lang={lang}
            masteredSigns={progress.masteredSigns}
            onSetMastered={setSignMastered}
          />
        )}

        {activeTab === 'scenarios' && (
          <ScenariosView
            lang={lang}
            onPracticeTopic={(topicId) => handleStartQuiz({ type: 'topic', topicId })}
          />
        )}

        {activeTab === 'simulator' && (
          <DriveSimulatorView
            lang={lang}
            simResults={progress.simResults ?? {}}
            onRecordSimResult={recordSimResult}
            onResetSimResults={resetSimResults}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            lang={lang}
            mode={quizMode}
            progress={progress}
            onChangeMode={setQuizMode}
            onRecordOutcome={recordQuestionOutcome}
            onToggleBookmark={toggleBookmark}
            onRecordExam={recordExamResult}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-950/95"
        aria-label="Mobile navigation"
      >
        <div className="mx-auto grid max-w-md grid-cols-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-bold transition cursor-pointer ${
                  active
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Cloudflare Workers + KV Sync Modal */}
      {showSyncModal && (
        <SyncModal
          lang={lang}
          isOnline={isOnline}
          syncConfig={syncConfig}
          syncStatus={syncStatus}
          lastSyncedAt={lastSyncedAt}
          syncError={syncError}
          onClose={() => setShowSyncModal(false)}
          onConnect={connectSync}
          onDisconnect={disconnectSync}
          onSyncNow={syncNow}
          onWipeCloud={wipeCloudCopy}
        />
      )}
    </div>
  );
}
