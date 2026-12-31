import React, { useEffect, useMemo, useState } from 'react';
import {
  ClipboardCheck,
  Zap,
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  Flag,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ChevronRight,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import type { ExamResult, Lang, QuizMode, QuizQuestion, TopicId, UserProgress } from '../types';
import { QUIZ_QUESTIONS } from '../data/questions';
import { THEORY_LESSONS } from '../data/lessons';
import { UI } from '../i18n/ui';
import { SwissSignSvg } from './SwissSignSvg';
import { ScenarioPlayer } from './ScenarioPlayer';

interface QuizViewProps {
  lang: Lang;
  mode: QuizMode;
  progress: UserProgress;
  onChangeMode: (mode: QuizMode) => void;
  onRecordOutcome: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onRecordExam: (result: ExamResult) => void;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setsEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setA = new Set(a);
  return b.every((item) => setA.has(item));
}

function formatSeconds(sec: number): string {
  const clamped = Math.max(0, sec);
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const QuizView: React.FC<QuizViewProps> = ({
  lang,
  mode,
  progress,
  onChangeMode,
  onRecordOutcome,
  onToggleBookmark,
  onRecordExam,
}) => {
  const t = UI[lang].quiz;
  const topicLabels = UI[lang].topics;

  // Active session state
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [remainingSec, setRemainingSec] = useState(0);
  const [startTimestamp, setStartTimestamp] = useState(Date.now());
  const [sessionSeed, setSessionSeed] = useState(0);

  const isExam = mode.type === 'exam';

  // Initialize session whenever mode or sessionSeed changes
  useEffect(() => {
    if (mode.type === 'menu') {
      setSessionQuestions([]);
      setFinished(false);
      return;
    }

    let pool: QuizQuestion[] = [];
    if (mode.type === 'topic') {
      pool =
        mode.topicId === 'all'
          ? shuffle(QUIZ_QUESTIONS)
          : shuffle(QUIZ_QUESTIONS.filter((q) => q.topic === mode.topicId));
    } else if (mode.type === 'mistakes') {
      pool = shuffle(QUIZ_QUESTIONS.filter((q) => progress.mistakes.includes(q.id)));
    } else if (mode.type === 'bookmarks') {
      pool = shuffle(QUIZ_QUESTIONS.filter((q) => progress.bookmarks.includes(q.id)));
    } else if (mode.type === 'exam') {
      pool = shuffle(QUIZ_QUESTIONS).slice(0, Math.min(mode.questionCount, QUIZ_QUESTIONS.length));
      setRemainingSec(mode.questionCount === 20 ? 18 * 60 : 45 * 60);
    }

    setSessionQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedMap({});
    setFlagged({});
    setFinished(false);
    setStartTimestamp(Date.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, sessionSeed]);

  // Countdown timer for exam mode
  useEffect(() => {
    if (!isExam || finished || sessionQuestions.length === 0) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isExam, finished, sessionQuestions.length]);

  const finishExamNow = () => {
    if (finished || sessionQuestions.length === 0) return;
    let correctQuestions = 0;
    sessionQuestions.forEach((q) => {
      const sel = answers[q.id] ?? [];
      const ok = setsEqual(sel, q.correctIds);
      if (ok) correctQuestions += 1;
      onRecordOutcome(q.id, ok);
    });

    if (isExam) {
      const maxPoints = sessionQuestions.length * 3;
      const earnedPoints = correctQuestions * 3;
      const errorPoints = maxPoints - earnedPoints;
      const maxAllowedErrors =
        sessionQuestions.length === 55 ? 17 : Math.floor(maxPoints * 0.1);
      const result: ExamResult = {
        id: `exam-${Date.now()}`,
        dateIso: new Date().toISOString(),
        totalQuestions: sessionQuestions.length,
        correctQuestions,
        earnedPoints,
        maxPoints,
        errorPoints,
        maxAllowedErrors,
        passed: errorPoints <= maxAllowedErrors,
        durationSec: Math.round((Date.now() - startTimestamp) / 1000),
      };
      onRecordExam(result);
    }
    setFinished(true);
  };

  // Auto-submit if exam timer hits 0
  useEffect(() => {
    if (isExam && !finished && sessionQuestions.length > 0 && remainingSec === 0) {
      finishExamNow();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec]);

  const summary = useMemo(() => {
    const total = sessionQuestions.length;
    let correct = 0;
    sessionQuestions.forEach((q) => {
      if (setsEqual(answers[q.id] ?? [], q.correctIds)) correct += 1;
    });
    const maxPoints = total * 3;
    const earnedPoints = correct * 3;
    const errorPoints = maxPoints - earnedPoints;
    const maxAllowedErrors = total === 55 ? 17 : Math.floor(maxPoints * 0.1);
    return {
      total,
      correct,
      maxPoints,
      earnedPoints,
      errorPoints,
      maxAllowedErrors,
      passed: errorPoints <= maxAllowedErrors,
    };
  }, [sessionQuestions, answers]);

  // === MENU HUB ===
  if (mode.type === 'menu') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.title}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
        </div>

        {/* Official 2027 55-Q Exam + Classic 50-Q Exam + Quick Exam */}
        <div className="grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onChangeMode({ type: 'exam', questionCount: 55 })}
            className="flex flex-col justify-between rounded-3xl border border-red-200 bg-gradient-to-br from-red-600 to-red-700 p-6 text-left text-white shadow-sm transition hover:shadow-md cursor-pointer dark:border-red-900"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                <ClipboardCheck className="h-4 w-4" />
                asa 2027
              </span>
              <span className="text-xs font-bold opacity-85">45 min</span>
            </div>
            <div className="mt-5">
              <h2 className="text-lg font-black">{t.officialExam}</h2>
              <p className="mt-1 text-xs leading-relaxed text-red-100">{t.officialExamDesc}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onChangeMode({ type: 'exam', questionCount: 50 })}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-xs transition hover:border-red-300 hover:shadow-md cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-800"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-950 dark:text-red-300">
                <ClipboardCheck className="h-4 w-4" />
                asa Classic
              </span>
              <span className="text-xs font-bold text-slate-400">45 min</span>
            </div>
            <div className="mt-5">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">{t.classicExam}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.classicExamDesc}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onChangeMode({ type: 'exam', questionCount: 20 })}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-xs transition hover:border-red-300 hover:shadow-md cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-800"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <Zap className="h-4 w-4" />
                Quick Check
              </span>
              <span className="text-xs font-bold text-slate-400">18 min</span>
            </div>
            <div className="mt-5">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">{t.quickExam}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.quickExamDesc}
              </p>
            </div>
          </button>
        </div>

        {/* Mistake Trainer + Bookmarks */}
        <div className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onChangeMode({ type: 'mistakes' })}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-amber-400 cursor-pointer dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {t.mistakeTrainer}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.mistakeTrainerDesc}</p>
              </div>
            </div>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              {progress.mistakes.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChangeMode({ type: 'bookmarks' })}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-blue-400 cursor-pointer dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                <Bookmark className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {t.bookmarkedMode}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.bookmarkedDesc}</p>
              </div>
            </div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-extrabold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
              {progress.bookmarks.length}
            </span>
          </button>
        </div>

        {/* Topic Practice */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t.topicPractice}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.topicPracticeDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => onChangeMode({ type: 'topic', topicId: 'all' })}
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 cursor-pointer"
            >
              {t.allTopics} ({QUIZ_QUESTIONS.length})
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {THEORY_LESSONS.map((lesson) => {
              const qs = QUIZ_QUESTIONS.filter((q) => q.topic === lesson.id);
              const mastered = qs.filter((q) => progress.answeredCorrect.includes(q.id)).length;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onChangeMode({ type: 'topic', topicId: lesson.id as TopicId })}
                  className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-left transition hover:border-red-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-red-800 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <BookOpen className="h-4 w-4 text-red-600" />
                    <span className="text-[11px] font-bold text-slate-400">
                      {mastered}/{qs.length}
                    </span>
                  </div>
                  <div className="mt-3 text-xs font-extrabold text-slate-900 dark:text-white">
                    {topicLabels[lesson.id]}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // === EMPTY STATE (Mistakes or Bookmarks) ===
  if (sessionQuestions.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <p className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
          {mode.type === 'mistakes' ? t.emptyMistakes : t.emptyBookmarks}
        </p>
        <button
          type="button"
          onClick={() => onChangeMode({ type: 'menu' })}
          className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.backToHub}
        </button>
      </div>
    );
  }

  // === RESULTS & DETAILED REVIEW ===
  if (finished) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div
          className={`rounded-3xl border p-6 text-center shadow-sm ${
            isExam
              ? summary.passed
                ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40'
                : 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/40'
              : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          <div className="flex justify-center">
            {!isExam || summary.passed ? (
              <CheckCircle2 className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="h-12 w-12 text-red-600 dark:text-red-400" />
            )}
          </div>
          <h1 className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
            {t.resultsTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {isExam
              ? summary.passed
                ? t.examPassedMsg
                : t.examFailedMsg
              : t.practiceDoneMsg}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/80 p-3 dark:bg-slate-900/80">
              <div className="text-[11px] font-semibold text-slate-500">{t.score}</div>
              <div className="mt-0.5 text-lg font-black text-slate-900 dark:text-white">
                {summary.correct}/{summary.total}
              </div>
            </div>
            <div className="rounded-2xl bg-white/80 p-3 dark:bg-slate-900/80">
              <div className="text-[11px] font-semibold text-slate-500">{t.errorPointsLabel}</div>
              <div className="mt-0.5 text-lg font-black text-slate-900 dark:text-white">
                {summary.errorPoints}
              </div>
            </div>
            <div className="rounded-2xl bg-white/80 p-3 dark:bg-slate-900/80">
              <div className="text-[11px] font-semibold text-slate-500">{t.allowedErrors}</div>
              <div className="mt-0.5 text-lg font-black text-slate-900 dark:text-white">
                ≤ {summary.maxAllowedErrors}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setSessionSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              {t.tryAgain}
            </button>
            <button
              type="button"
              onClick={() => onChangeMode({ type: 'menu' })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
            >
              {t.backToHub}
            </button>
          </div>
        </div>

        {/* Review list */}
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            {t.reviewAnswers}
          </h2>
          {sessionQuestions.map((q, idx) => {
            const sel = answers[q.id] ?? [];
            const isRight = setsEqual(sel, q.correctIds);
            return (
              <div
                key={q.id}
                className={`rounded-2xl border bg-white p-4 dark:bg-slate-900 ${
                  isRight
                    ? 'border-emerald-200 dark:border-emerald-900/60'
                    : 'border-red-200 dark:border-red-900/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {isRight ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                    )}
                    <div>
                      <div className="text-xs font-bold text-slate-400">
                        #{idx + 1} · {topicLabels[q.topic]} · {q.legalRef}
                      </div>
                      <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                        {q.prompt[lang]}
                      </p>
                    </div>
                  </div>
                  {q.signId && <SwissSignSvg signId={q.signId} className="h-12 w-12 shrink-0" />}
                </div>

                <div className="mt-3 space-y-1.5 text-xs">
                  {q.options.map((opt) => {
                    const isCorrectOpt = q.correctIds.includes(opt.id);
                    const wasSelected = sel.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        className={`rounded-xl px-3 py-2 ${
                          isCorrectOpt
                            ? 'bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : wasSelected
                              ? 'bg-red-50 font-semibold text-red-900 dark:bg-red-950/50 dark:text-red-200'
                              : 'bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400'
                        }`}
                      >
                        {isCorrectOpt ? '✓ ' : wasSelected ? '✗ ' : '· '}
                        {opt.text[lang]}
                      </div>
                    );
                  })}
                </div>

                <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                  <strong className="text-slate-800 dark:text-slate-100">{t.explanation}: </strong>
                  {q.explanation[lang]}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  // === ACTIVE QUESTION RUNNER ===
  const question = sessionQuestions[currentIdx];
  const selectedIds = answers[question.id] ?? [];
  const isChecked = Boolean(checkedMap[question.id]);
  const isCorrectNow = isChecked && setsEqual(selectedIds, question.correctIds);
  const isBookmarked = progress.bookmarks.includes(question.id);
  const isFlagged = Boolean(flagged[question.id]);

  const toggleOption = (optId: string) => {
    if (!isExam && isChecked) return;
    setAnswers((prev) => {
      const cur = prev[question.id] ?? [];
      if (!question.multiSelect) {
        return { ...prev, [question.id]: [optId] };
      }
      const next = cur.includes(optId) ? cur.filter((id) => id !== optId) : [...cur, optId];
      return { ...prev, [question.id]: next };
    });
  };

  const handleCheckPractice = () => {
    if (selectedIds.length === 0 || isChecked) return;
    const ok = setsEqual(selectedIds, question.correctIds);
    setCheckedMap((prev) => ({ ...prev, [question.id]: true }));
    onRecordOutcome(question.id, ok);
  };

  const handleNext = () => {
    if (currentIdx + 1 < sessionQuestions.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      finishExamNow();
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Top Runner Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onChangeMode({ type: 'menu' })}
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-red-600 dark:text-slate-300 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.exit}
        </button>

        <div className="text-xs font-extrabold text-slate-900 dark:text-white">
          {t.questionOf} {currentIdx + 1} / {sessionQuestions.length}
        </div>

        <div className="flex items-center gap-2">
          {isExam && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black ${
                remainingSec < 180
                  ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatSeconds(remainingSec)}
            </span>
          )}
          {isExam && (
            <button
              type="button"
              onClick={() => setFlagged((f) => ({ ...f, [question.id]: !f[question.id] }))}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                isFlagged
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {isFlagged ? t.flagged : t.flagQuestion}
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleBookmark(question.id)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
              isBookmarked
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
            {isBookmarked ? t.bookmarked : t.bookmark}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-red-600 transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / sessionQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {topicLabels[question.topic]}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 font-bold ${
              question.multiSelect
                ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
                : 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
            }`}
          >
            {question.multiSelect ? t.multiChoiceHint : t.singleChoiceHint}
          </span>
        </div>

        {/* Optional Swiss Road Sign visual */}
        {question.signId && (
          <div className="my-5 flex justify-center">
            <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-slate-50 p-3 dark:bg-slate-800/70">
              <SwissSignSvg signId={question.signId} className="h-28 w-28" />
            </div>
          </div>
        )}

        {/* Prompt */}
        <h2 className="mt-4 text-lg font-extrabold leading-snug text-slate-900 dark:text-white">
          {question.prompt[lang]}
        </h2>

        {/* Optional interactive scenario visual */}
        {question.scenarioId && !isExam && (
          <div className="mt-4">
            <ScenarioPlayer scenarioId={question.scenarioId} lang={lang} compact />
          </div>
        )}

        {/* Options */}
        <div className="mt-5 space-y-2.5">
          {question.options.map((opt) => {
            const isSel = selectedIds.includes(opt.id);
            const isOptCorrect = question.correctIds.includes(opt.id);

            let cardStyle =
              'border-slate-200 bg-white hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600';

            if (!isExam && isChecked) {
              if (isOptCorrect) {
                cardStyle =
                  'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40';
              } else if (isSel && !isOptCorrect) {
                cardStyle = 'border-red-500 bg-red-50 dark:border-red-600 dark:bg-red-950/40';
              } else {
                cardStyle = 'border-slate-200 opacity-60 dark:border-slate-800';
              }
            } else if (isSel) {
              cardStyle =
                'border-red-600 bg-red-50/70 ring-1 ring-red-600 dark:border-red-500 dark:bg-red-950/30';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleOption(opt.id)}
                className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${cardStyle}`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border text-xs font-black ${
                    question.multiSelect ? 'rounded-md' : 'rounded-full'
                  } ${
                    isSel
                      ? 'border-red-600 bg-red-600 text-white'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {isSel ? '✓' : ''}
                </span>
                <span className="text-sm font-medium leading-snug text-slate-800 dark:text-slate-100">
                  {opt.text[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback in Practice Modes */}
        {!isExam && isChecked && (
          <div
            className={`mt-5 rounded-2xl border p-4 ${
              isCorrectNow
                ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30'
                : 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                {isCorrectNow ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span className="text-emerald-800 dark:text-emerald-300">{t.correct}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-red-600" />
                    <span className="text-red-800 dark:text-red-300">{t.incorrect}</span>
                  </>
                )}
              </div>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {question.legalRef}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              {question.explanation[lang]}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          {isExam ? (
            <>
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
              >
                ←
              </button>
              <div className="flex items-center gap-2">
                {currentIdx + 1 < sessionQuestions.length && (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 cursor-pointer"
                  >
                    {t.nextQuestion}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={finishExamNow}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  {t.submitExam}
                </button>
              </div>
            </>
          ) : !isChecked ? (
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleCheckPractice}
              className="ml-auto rounded-xl bg-red-600 px-6 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 disabled:opacity-40 cursor-pointer"
            >
              {t.checkAnswer}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-6 py-3 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 cursor-pointer"
            >
              {currentIdx + 1 < sessionQuestions.length ? t.nextQuestion : t.finishQuiz}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Exam Question Navigator Palette */}
      {isExam && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
            {sessionQuestions.map((q, idx) => {
              const answered = (answers[q.id]?.length ?? 0) > 0;
              const isFl = Boolean(flagged[q.id]);
              const isCur = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-8 w-full rounded-lg text-xs font-bold transition cursor-pointer ${
                    isCur
                      ? 'bg-red-600 text-white ring-2 ring-red-300'
                      : isFl
                        ? 'bg-amber-100 text-amber-800 border border-amber-400 dark:bg-amber-950 dark:text-amber-300'
                        : answered
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
