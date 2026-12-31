import React, { useState } from 'react';
import { Film, PlayCircle } from 'lucide-react';
import type { Lang, TopicId } from '../types';
import { SCENARIOS } from '../data/scenarios';
import { LESSON_VIDEOS } from '../data/videos';
import { UI } from '../i18n/ui';
import { ScenarioPlayer } from './ScenarioPlayer';
import { LessonVideoPlayer } from './LessonVideoPlayer';

interface ScenariosViewProps {
  lang: Lang;
  onPracticeTopic: (topicId: TopicId) => void;
}

const TAB_LABELS: Record<Lang, { videos: string; diagrams: string; sub: string }> = {
  en: {
    videos: 'Offline Explainer Videos (10)',
    diagrams: 'Interactive Diagrams (8)',
    sub: 'Watch offline-cached Swiss explainer MP4 videos with EN/IT/DE captions & narration, or step through animated traffic diagrams.',
  },
  it: {
    videos: 'Video Spiegazioni Offline (10)',
    diagrams: 'Diagrammi Interattivi (8)',
    sub: 'Guarda i video MP4 svizzeri salvati offline con sottotitoli e voce guida EN/IT/DE, oppure esplora i diagrammi animati.',
  },
  de: {
    videos: 'Offline-Erklärvideos (10)',
    diagrams: 'Interaktive Diagramme (8)',
    sub: 'Schau dir offline gespeicherte Schweizer MP4-Erklärvideos mit EN/IT/DE-Untertiteln & Sprecher an oder erkunde animierte Diagramme.',
  },
};

export const ScenariosView: React.FC<ScenariosViewProps> = ({ lang, onPracticeTopic }) => {
  const t = UI[lang].scenarios;
  const topicLabels = UI[lang].topics;
  const labels = TAB_LABELS[lang];
  const [subTab, setSubTab] = useState<'videos' | 'diagrams'>('videos');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.title}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{labels.sub}</p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setSubTab('videos')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              subTab === 'videos'
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            {labels.videos}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('diagrams')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              subTab === 'diagrams'
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <PlayCircle className="h-3.5 w-3.5" />
            {labels.diagrams}
          </button>
        </div>
      </div>

      {subTab === 'videos' ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {LESSON_VIDEOS.map((vid) => (
            <div key={vid.topicId} className="space-y-2">
              <LessonVideoPlayer topicId={vid.topicId} lang={lang} />
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {topicLabels[vid.topicId]}
                </span>
                <button
                  type="button"
                  onClick={() => onPracticeTopic(vid.topicId)}
                  className="text-xs font-bold text-red-600 hover:underline dark:text-red-400 cursor-pointer"
                >
                  {UI[lang].lessons.practiceTopic} →
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {SCENARIOS.map((sc) => (
            <div key={sc.id} className="space-y-2">
              <ScenarioPlayer scenarioId={sc.id} lang={lang} />
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {topicLabels[sc.topic]}
                </span>
                <button
                  type="button"
                  onClick={() => onPracticeTopic(sc.topic)}
                  className="text-xs font-bold text-red-600 hover:underline dark:text-red-400 cursor-pointer"
                >
                  {UI[lang].lessons.practiceTopic} →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
