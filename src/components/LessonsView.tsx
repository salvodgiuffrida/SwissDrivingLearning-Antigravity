import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertOctagon,
  Film,
  BookOpen,
  Gauge,
  GitFork,
  RefreshCw,
  Route,
  Users,
  SquareParking,
  Mountain,
  ShieldAlert,
  TrafficCone,
  CloudFog,
  Play,
  X,
} from 'lucide-react';
import type { Lang, SignId, TopicId } from '../types';
import { THEORY_LESSONS, LESSON_MAP } from '../data/lessons';
import { SIGN_MAP } from '../data/signs';
import { QUIZ_QUESTIONS } from '../data/questions';
import { UI } from '../i18n/ui';
import { SwissSignSvg } from './SwissSignSvg';
import { ScenarioPlayer } from './ScenarioPlayer';

interface LessonsViewProps {
  lang: Lang;
  selectedTopic: TopicId | null;
  completedLessons: TopicId[];
  onSelectTopic: (topicId: TopicId | null) => void;
  onToggleComplete: (topicId: TopicId) => void;
  onStartTopicQuiz: (topicId: TopicId) => void;
}

const TOPIC_ICON: Record<string, React.FC<{ className?: string }>> = {
  Gauge,
  GitFork,
  RefreshCw,
  Route,
  Users,
  SquareParking,
  Mountain,
  ShieldAlert,
  TrafficCone,
  CloudFog,
};

export const LessonsView: React.FC<LessonsViewProps> = ({
  lang,
  selectedTopic,
  completedLessons,
  onSelectTopic,
  onToggleComplete,
  onStartTopicQuiz,
}) => {
  const t = UI[lang].lessons;
  const signStrings = UI[lang].signs;
  const [inspectSignId, setInspectSignId] = useState<SignId | null>(null);

  if (!selectedTopic) {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.title}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {THEORY_LESSONS.map((lesson) => {
            const Icon = TOPIC_ICON[lesson.icon] ?? BookOpen;
            const isDone = completedLessons.includes(lesson.id);
            const qCount = QUIZ_QUESTIONS.filter((q) => q.topic === lesson.id).length;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectTopic(lesson.id)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-red-300 hover:shadow-md cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-800"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {isDone && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t.completed}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <Clock className="h-3 w-3" />
                        {lesson.estimatedMinutes} {t.minutes}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-4 text-base font-extrabold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
                    {lesson.order}. {lesson.title[lang]}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {lesson.subtitle[lang]}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    {lesson.relatedSigns.slice(0, 4).map((sid) => (
                      <div key={sid} className="h-7 w-7 rounded-md bg-slate-50 p-0.5 dark:bg-slate-800">
                        <SwissSignSvg signId={sid} className="h-full w-full" />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {qCount} {UI[lang].quiz.questionsCount}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const lesson = LESSON_MAP[selectedTopic];
  const isDone = completedLessons.includes(lesson.id);
  const inspectedSign = inspectSignId ? SIGN_MAP[inspectSignId] : null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelectTopic(null)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.backToLessons}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              isDone
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isDone ? t.markedComplete : t.markComplete}
          </button>

          <button
            type="button"
            onClick={() => onStartTopicQuiz(lesson.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            {t.practiceTopic}
          </button>
        </div>
      </div>

      {/* Lesson Article Header */}
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-red-50 px-2.5 py-1 font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
            #{lesson.order}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {t.legalBasis}: <strong className="text-slate-700 dark:text-slate-200">{lesson.legalRefs.join(' · ')}</strong>
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {lesson.title[lang]}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{lesson.subtitle[lang]}</p>

        {/* Sections */}
        <div className="mt-6 space-y-6">
          {lesson.sections.map((sec, i) => (
            <section key={i} className="space-y-2.5">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {sec.heading[lang]}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {sec.body[lang]}
              </p>
              {sec.bullets && (
                <ul className="space-y-2 pl-1">
                  {sec.bullets.map((b, bi) => (
                    <li
                      key={bi}
                      className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                      <span>{b[lang]}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Swiss Watch-Out Callout */}
        <div className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800/70 dark:bg-amber-950/30">
          <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900 dark:text-amber-300">
            <AlertOctagon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            {t.swissWatchOut}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
            {lesson.swissWatchOut[lang]}
          </p>
        </div>

        {/* Related Signs */}
        <div className="mt-8">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t.relatedSigns}
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {lesson.relatedSigns.map((sid) => {
              const sign = SIGN_MAP[sid];
              return (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setInspectSignId(sid)}
                  className="flex flex-col items-center rounded-2xl border border-slate-200 p-3 text-center transition hover:border-red-400 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  <SwissSignSvg signId={sid} className="h-14 w-14" />
                  <span className="mt-2 text-xs font-bold leading-tight text-slate-800 dark:text-slate-200">
                    {sign.name[lang]}
                  </span>
                  <span className="mt-0.5 text-[10px] font-semibold text-slate-400">
                    {sign.ssvCode}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </article>

      {/* Embedded Interactive Scenario */}
      {lesson.relatedScenario && (
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t.interactiveScenario}
          </h3>
          <ScenarioPlayer scenarioId={lesson.relatedScenario} lang={lang} />
        </div>
      )}

      {/* Future v2 Video Slot */}
      <div className="flex items-start gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
        <Film className="h-5 w-5 shrink-0 text-slate-400" />
        <div>
          <div className="font-bold text-slate-800 dark:text-slate-200">{t.videoComingSoon}</div>
          <p className="mt-0.5">{lesson.videoPlanned[lang]}</p>
        </div>
      </div>

      {/* Sign Quick-Inspect Modal */}
      {inspectedSign && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setInspectSignId(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {inspectedSign.ssvCode}
              </span>
              <button
                type="button"
                onClick={() => setInspectSignId(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-2 flex flex-col items-center text-center">
              <SwissSignSvg signId={inspectedSign.id} className="h-28 w-28" />
              <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
                {inspectedSign.name[lang]}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {inspectedSign.summary[lang]}
              </p>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                <div className="font-bold text-slate-800 dark:text-slate-200">{signStrings.officialRule}</div>
                <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                  {inspectedSign.rule[lang]}
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3 dark:bg-amber-950/30">
                <div className="font-bold text-amber-900 dark:text-amber-300">{signStrings.practicalTip}</div>
                <p className="mt-1 leading-relaxed text-amber-900/90 dark:text-amber-100/90">
                  {inspectedSign.tip[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
