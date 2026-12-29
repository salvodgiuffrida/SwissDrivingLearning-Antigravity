import React from 'react';
import type { Lang, TopicId } from '../types';
import { SCENARIOS } from '../data/scenarios';
import { UI } from '../i18n/ui';
import { ScenarioPlayer } from './ScenarioPlayer';

interface ScenariosViewProps {
  lang: Lang;
  onPracticeTopic: (topicId: TopicId) => void;
}

export const ScenariosView: React.FC<ScenariosViewProps> = ({ lang, onPracticeTopic }) => {
  const t = UI[lang].scenarios;
  const topicLabels = UI[lang].topics;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.title}</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
      </div>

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
    </div>
  );
};
