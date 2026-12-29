import React from 'react';
import {
  Award,
  BookOpen,
  Flame,
  AlertTriangle,
  Signpost,
  PlayCircle,
  ClipboardCheck,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import type { ActiveTab, Lang, QuizMode, TopicId, UserProgress } from '../types';
import { UI } from '../i18n/ui';
import { THEORY_LESSONS } from '../data/lessons';
import { ROAD_SIGNS } from '../data/signs';
import { QUIZ_QUESTIONS } from '../data/questions';

interface DashboardViewProps {
  lang: Lang;
  progress: UserProgress;
  onNavigate: (tab: ActiveTab) => void;
  onOpenLesson: (topicId: TopicId) => void;
  onStartQuiz: (mode: QuizMode) => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  lang,
  progress,
  onNavigate,
  onOpenLesson,
  onStartQuiz,
  onResetProgress,
}) => {
  const t = UI[lang].dashboard;
  const topicLabels = UI[lang].topics;

  const lessonRatio = progress.completedLessons.length / THEORY_LESSONS.length;
  const signRatio = progress.masteredSigns.length / ROAD_SIGNS.length;
  const questionRatio = progress.answeredCorrect.length / QUIZ_QUESTIONS.length;
  const readinessPct = Math.round((lessonRatio * 0.25 + signRatio * 0.25 + questionRatio * 0.5) * 100);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (readinessPct / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Hero Banner with Readiness Ring */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-red-500/10 blur-3xl dark:bg-red-500/15" />
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
              <span className="inline-block h-2 w-2 rounded-full bg-red-600" />
              CH · SVG / VRV / SSV · EN · IT · DE
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.welcomeTitle}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.welcomeSub}
            </p>
          </div>

          {/* Readiness Circular Gauge */}
          <div className="flex items-center gap-4 self-start rounded-2xl border border-slate-100 bg-slate-50/80 px-5 py-4 md:self-center dark:border-slate-800 dark:bg-slate-800/50">
            <div className="relative h-24 w-24 shrink-0">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="9"
                  className="text-slate-200 dark:text-slate-700"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#D62828"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black text-slate-900 dark:text-white">
                  {readinessPct}%
                </span>
              </div>
            </div>
            <div className="max-w-[155px]">
              <div className="text-sm font-bold text-slate-900 dark:text-white">{t.readiness}</div>
              <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">
                {t.readinessHint}
              </p>
            </div>
          </div>
        </div>

        {/* Stat Pills */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <BookOpen className="h-4 w-4 text-blue-600" />
              {t.lessonsDone}
            </div>
            <div className="mt-1 text-xl font-black text-slate-900 dark:text-white">
              {progress.completedLessons.length}
              <span className="text-sm font-medium text-slate-400"> / {THEORY_LESSONS.length}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Award className="h-4 w-4 text-emerald-600" />
              {t.questionsMastered}
            </div>
            <div className="mt-1 text-xl font-black text-slate-900 dark:text-white">
              {progress.answeredCorrect.length}
              <span className="text-sm font-medium text-slate-400"> / {QUIZ_QUESTIONS.length}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              {t.mistakesLeft}
            </div>
            <div className="mt-1 text-xl font-black text-slate-900 dark:text-white">
              {progress.mistakes.length}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Flame className="h-4 w-4 text-red-500" />
              {t.streak}
            </div>
            <div className="mt-1 text-xl font-black text-slate-900 dark:text-white">
              {progress.streakDays}{' '}
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.days}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start Actions */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">{t.quickActions}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onStartQuiz({ type: 'exam', questionCount: 50 })}
            className="group flex flex-col justify-between rounded-2xl border border-red-200 bg-gradient-to-br from-red-600 to-red-700 p-4 text-left text-white shadow-sm transition hover:shadow-md cursor-pointer dark:border-red-900"
          >
            <div className="flex items-center justify-between">
              <ClipboardCheck className="h-6 w-6 text-red-100" />
              <ArrowRight className="h-4 w-4 opacity-75 transition-transform group-hover:translate-x-1" />
            </div>
            <div className="mt-4">
              <div className="text-sm font-extrabold">{t.startMockExam}</div>
              <div className="mt-0.5 text-xs text-red-100">{t.startMockExamDesc}</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onStartQuiz({ type: 'mistakes' })}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-300 hover:shadow-sm cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-700"
          >
            <div className="flex items-center justify-between">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                {progress.mistakes.length}
              </span>
            </div>
            <div className="mt-4">
              <div className="text-sm font-bold text-slate-900 dark:text-white">{t.trainMistakes}</div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {progress.mistakes.length > 0 ? t.trainMistakesDesc : t.noMistakesDesc}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('signs')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-blue-300 hover:shadow-sm cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
          >
            <div className="flex items-center justify-between">
              <Signpost className="h-6 w-6 text-blue-600" />
              <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1" />
            </div>
            <div className="mt-4">
              <div className="text-sm font-bold text-slate-900 dark:text-white">{t.browseSigns}</div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.browseSignsDesc}</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('scenarios')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-emerald-300 hover:shadow-sm cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
          >
            <div className="flex items-center justify-between">
              <PlayCircle className="h-6 w-6 text-emerald-600" />
              <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1" />
            </div>
            <div className="mt-4">
              <div className="text-sm font-bold text-slate-900 dark:text-white">{t.watchScenarios}</div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.watchScenariosDesc}</div>
            </div>
          </button>
        </div>
      </section>

      {/* Topic Mastery Grid + Recent Exams */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{t.topicProgress}</h2>
          <div className="mt-4 space-y-3">
            {THEORY_LESSONS.map((lesson) => {
              const topicQs = QUIZ_QUESTIONS.filter((q) => q.topic === lesson.id);
              const solved = topicQs.filter((q) => progress.answeredCorrect.includes(q.id)).length;
              const pct = topicQs.length > 0 ? Math.round((solved / topicQs.length) * 100) : 0;
              const lessonDone = progress.completedLessons.includes(lesson.id);

              return (
                <div
                  key={lesson.id}
                  className="flex flex-col gap-2 rounded-xl border border-slate-100 p-3 transition hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:hover:border-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="flex-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {topicLabels[lesson.id]}
                      </span>
                      {lessonDone && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-red-600 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-16 text-right text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {solved}/{topicQs.length} ({pct}%)
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartQuiz({ type: 'topic', topicId: lesson.id })}
                    className="self-start rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-red-600 hover:text-white sm:self-center dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-red-600 cursor-pointer"
                  >
                    Quiz
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{t.recentExams}</h2>
            {progress.examHistory.length === 0 ? (
              <p className="mt-4 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                {t.noExamsYet}
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {progress.examHistory.slice(0, 6).map((ex) => (
                  <div
                    key={ex.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 p-3 dark:border-slate-800"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        {ex.passed ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                        <span
                          className={`text-xs font-extrabold ${
                            ex.passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                          }`}
                        >
                          {ex.passed ? t.passed : t.failed}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {new Date(ex.dateIso).toLocaleDateString()} · {ex.correctQuestions}/{ex.totalQuestions}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {ex.errorPoints} {t.errorPts}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        max {ex.maxAllowedErrors}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (window.confirm(t.resetConfirm)) {
                onResetProgress();
              }
            }}
            className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:border-red-300 hover:text-red-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-red-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.resetProgress}
          </button>
        </section>
      </div>
    </div>
  );
};
