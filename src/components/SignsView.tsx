import React, { useMemo, useState } from 'react';
import {
  Search,
  Layers,
  LayoutGrid,
  CheckCircle2,
  X,
  RotateCcw,
  Eye,
  ThumbsUp,
  Sparkles,
} from 'lucide-react';
import type { Lang, RoadSign, SignCategory, SignId } from '../types';
import { ROAD_SIGNS } from '../data/signs';
import { UI } from '../i18n/ui';
import { SwissSignSvg } from './SwissSignSvg';

interface SignsViewProps {
  lang: Lang;
  masteredSigns: SignId[];
  onSetMastered: (signId: SignId, mastered: boolean) => void;
}

const CATEGORIES: SignCategory[] = [
  'warning',
  'prohibition',
  'mandatory',
  'priority',
  'information',
  'supplementary',
];

const CAT_BADGE: Record<SignCategory, string> = {
  warning: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
  prohibition: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
  mandatory: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
  priority: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  information: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  supplementary: 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
};

export const SignsView: React.FC<SignsViewProps> = ({
  lang,
  masteredSigns,
  onSetMastered,
}) => {
  const t = UI[lang].signs;
  const [mode, setMode] = useState<'grid' | 'flashcards'>('grid');
  const [category, setCategory] = useState<SignCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [activeSign, setActiveSign] = useState<RoadSign | null>(null);

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const filteredSigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROAD_SIGNS.filter((sign) => {
      if (category !== 'all' && sign.category !== category) return false;
      if (!q) return true;
      return (
        sign.ssvCode.toLowerCase().includes(q) ||
        sign.name.en.toLowerCase().includes(q) ||
        sign.name.it.toLowerCase().includes(q) ||
        sign.name.de.toLowerCase().includes(q) ||
        sign.summary[lang].toLowerCase().includes(q)
      );
    });
  }, [category, query, lang]);

  const currentCard = filteredSigns.length > 0 ? filteredSigns[cardIdx % filteredSigns.length] : null;

  const advanceCard = () => {
    setRevealed(false);
    setCardIdx((i) => (filteredSigns.length > 0 ? (i + 1) % filteredSigns.length : 0));
  };

  return (
    <div className="space-y-5">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.title}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('grid')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === 'grid'
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {t.gridMode}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('flashcards');
              setCardIdx(0);
              setRevealed(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === 'flashcards'
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {t.flashcardMode}
          </button>
        </div>
      </div>

      {/* Search + Category Pills */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCardIdx(0);
              setRevealed(false);
            }}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setCardIdx(0);
              setRevealed(false);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              category === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
            }`}
          >
            {t.allCategories} ({ROAD_SIGNS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = ROAD_SIGNS.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setCardIdx(0);
                  setRevealed(false);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  category === cat
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
                }`}
              >
                {t.categories[cat]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Content: Grid OR Flashcards */}
      {filteredSigns.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {t.noMatches}
        </div>
      ) : mode === 'grid' ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filteredSigns.map((sign) => {
            const isMastered = masteredSigns.includes(sign.id);
            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => setActiveSign(sign)}
                className="group relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-800"
              >
                {isMastered && (
                  <CheckCircle2 className="absolute right-2.5 top-2.5 h-4 w-4 text-emerald-500" />
                )}
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-slate-50 p-2 dark:bg-slate-800/70">
                  <SwissSignSvg signId={sign.id} className="h-20 w-20" />
                </div>
                <span className={`mt-3 rounded-full px-2 py-0.5 text-[10px] font-bold ${CAT_BADGE[sign.category]}`}>
                  {sign.ssvCode}
                </span>
                <h3 className="mt-1.5 text-xs font-extrabold leading-snug text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
                  {sign.name[lang]}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {sign.summary[lang]}
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        currentCard && (
          <div className="mx-auto max-w-lg">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className={`rounded-full px-2.5 py-0.5 font-bold ${CAT_BADGE[currentCard.category]}`}>
                  {t.categories[currentCard.category]}
                </span>
                <span>
                  {(cardIdx % filteredSigns.length) + 1} / {filteredSigns.length}
                </span>
              </div>

              <div className="my-6 flex flex-col items-center">
                <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-slate-50 p-4 dark:bg-slate-800/60">
                  <SwissSignSvg signId={currentCard.id} className="h-32 w-32" />
                </div>
              </div>

              {!revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-red-700 cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  {t.revealAnswer}
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="text-center">
                    <span className="text-xs font-bold text-slate-400">{currentCard.ssvCode}</span>
                    <h2 className="mt-0.5 text-xl font-black text-slate-900 dark:text-white">
                      {currentCard.name[lang]}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {currentCard.summary[lang]}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                    <strong className="block text-slate-900 dark:text-white">{t.officialRule}</strong>
                    {currentCard.rule[lang]}
                  </div>

                  <div className="rounded-2xl bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950 dark:bg-amber-950/30 dark:text-amber-100">
                    <strong className="flex items-center gap-1 text-amber-900 dark:text-amber-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      {t.practicalTip}
                    </strong>
                    {currentCard.tip[lang]}
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onSetMastered(currentCard.id, false);
                        advanceCard();
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      {t.studyAgain}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSetMastered(currentCard.id, true);
                        advanceCard();
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      {t.knewIt}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      )}

      {/* Detail Modal */}
      {activeSign && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveSign(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${CAT_BADGE[activeSign.category]}`}>
                  {t.categories[activeSign.category]}
                </span>
                <span className="text-xs font-bold text-slate-400">{activeSign.ssvCode}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSign(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col items-center text-center">
              <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-slate-50 p-3 dark:bg-slate-800/70">
                <SwissSignSvg signId={activeSign.id} className="h-28 w-28" />
              </div>
              <h2 className="mt-3 text-xl font-black text-slate-900 dark:text-white">
                {activeSign.name[lang]}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {activeSign.summary[lang]}
              </p>
            </div>

            <div className="mt-5 space-y-3 text-xs">
              <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                <div className="font-bold text-slate-900 dark:text-white">{t.officialRule}</div>
                <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeSign.rule[lang]}
                </p>
              </div>
              <div className="rounded-2xl bg-amber-50 p-3.5 dark:bg-amber-950/30">
                <div className="font-bold text-amber-900 dark:text-amber-300">{t.practicalTip}</div>
                <p className="mt-1 leading-relaxed text-amber-950/90 dark:text-amber-100/90">
                  {activeSign.tip[lang]}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const isM = masteredSigns.includes(activeSign.id);
                  onSetMastered(activeSign.id, !isM);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                  masteredSigns.includes(activeSign.id)
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {masteredSigns.includes(activeSign.id) ? t.mastered : t.markMastered}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
