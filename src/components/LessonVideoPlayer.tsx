import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Subtitles, Film, Play, RotateCcw } from 'lucide-react';
import type { Lang, TopicId } from '../types';
import { LESSON_VIDEO_MAP } from '../data/videos';

interface LessonVideoPlayerProps {
  topicId: TopicId;
  lang: Lang;
}

const SPEECH_LANG: Record<Lang, string> = {
  en: 'en-GB',
  it: 'it-CH',
  de: 'de-CH',
};

const LABELS: Record<
  Lang,
  {
    title: string;
    offlineBadge: string;
    captionsOn: string;
    captionsOff: string;
    voiceOn: string;
    voiceOff: string;
    replay: string;
    phase: string;
  }
> = {
  en: {
    title: 'Swiss Rule Explainer Video',
    offlineBadge: 'Offline MP4',
    captionsOn: 'Captions ON',
    captionsOff: 'Captions OFF',
    voiceOn: 'Narrator ON',
    voiceOff: 'Narrator OFF',
    replay: 'Replay',
    phase: 'Chapter',
  },
  it: {
    title: 'Video Spiegazione Regola Svizzera',
    offlineBadge: 'MP4 Offline',
    captionsOn: 'Sottotitoli ON',
    captionsOff: 'Sottotitoli OFF',
    voiceOn: 'Voce Guida ON',
    voiceOff: 'Voce Guida OFF',
    replay: 'Ripeti',
    phase: 'Capitolo',
  },
  de: {
    title: 'Schweizer Regel-Erklärvideo',
    offlineBadge: 'Offline-MP4',
    captionsOn: 'Untertitel EIN',
    captionsOff: 'Untertitel AUS',
    voiceOn: 'Sprecher EIN',
    voiceOff: 'Sprecher AUS',
    replay: 'Nochmal',
    phase: 'Kapitel',
  },
};

export const LessonVideoPlayer: React.FC<LessonVideoPlayerProps> = ({ topicId, lang }) => {
  const videoInfo = LESSON_VIDEO_MAP[topicId];
  const t = LABELS[lang];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastSpokenIdxRef = useRef<number>(-1);

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const activeCueIdx = Math.max(
    0,
    videoInfo.cues.findIndex((c) => currentTime >= c.start && currentTime < c.end)
  );
  const safeCueIdx = currentTime >= videoInfo.durationSec ? videoInfo.cues.length - 1 : activeCueIdx;
  const activeCue = videoInfo.cues[safeCueIdx] ?? videoInfo.cues[0];

  const speakCue = (idx: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const cue = videoInfo.cues[idx];
    if (!cue) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cue.narration[lang]);
    utter.lang = SPEECH_LANG[lang];
    utter.rate = 1.04;
    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    setCurrentTime(0);
    setIsPlaying(false);
    lastSpokenIdxRef.current = -1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [topicId]);

  useEffect(() => {
    if (!voiceEnabled || !isPlaying) return;
    if (lastSpokenIdxRef.current !== safeCueIdx) {
      lastSpokenIdxRef.current = safeCueIdx;
      speakCue(safeCueIdx);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeCueIdx, voiceEnabled, isPlaying, lang]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleJumpToCue = (idx: number) => {
    const el = videoRef.current;
    if (!el) return;
    const cue = videoInfo.cues[idx];
    el.currentTime = cue.start + 0.05;
    setCurrentTime(cue.start + 0.05);
    lastSpokenIdxRef.current = -1;
    void el.play();
  };

  const handleToggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      lastSpokenIdxRef.current = -1;
    } else if (next && isPlaying) {
      lastSpokenIdxRef.current = safeCueIdx;
      speakCue(safeCueIdx);
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white">
            <Film className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">{t.title}</div>
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {videoInfo.legalTag}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            {t.offlineBadge}
          </span>
          <button
            type="button"
            onClick={() => setShowCaptions((s) => !s)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
              showCaptions
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            <Subtitles className="h-3.5 w-3.5" />
            {showCaptions ? t.captionsOn : t.captionsOff}
          </button>
          <button
            type="button"
            onClick={handleToggleVoice}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
              voiceEnabled
                ? 'bg-red-600 text-white'
                : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            {voiceEnabled ? t.voiceOn : t.voiceOff}
          </button>
        </div>
      </div>

      {/* Video Canvas */}
      <div className="relative aspect-video w-full bg-slate-950">
        <video
          ref={videoRef}
          key={videoInfo.src}
          src={videoInfo.src}
          poster={videoInfo.poster}
          controls
          playsInline
          preload="none"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => {
            setIsPlaying(false);
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
            }
          }}
          onEnded={() => {
            setIsPlaying(false);
            lastSpokenIdxRef.current = -1;
          }}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Synchronized EN/IT/DE Subtitle Strip (cleanly below video — zero overlap!) */}
      {showCaptions && (
        <div className="border-t border-slate-200 bg-slate-950 px-4 py-2.5 text-center text-xs font-semibold leading-relaxed text-white sm:text-sm dark:border-slate-800">
          <span className="mr-2 inline-block rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-white">
            {activeCue.badge}
          </span>
          {activeCue.narration[lang]}
        </div>
      )}

      {/* Chapter Jump Strip */}
      <div className="grid gap-2 border-t border-slate-200 p-3 sm:grid-cols-3 dark:border-slate-800">
        {videoInfo.cues.map((cue, idx) => {
          const active = idx === safeCueIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleJumpToCue(idx)}
              className={`flex items-start gap-2 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                active
                  ? 'border-red-500 bg-red-50/70 dark:border-red-600 dark:bg-red-950/30'
                  : 'border-slate-100 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${
                  active
                    ? 'bg-red-600 text-white'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {active && isPlaying ? <Play className="h-2.5 w-2.5 fill-current" /> : idx + 1}
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                  {cue.headline[lang]}
                </div>
                <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {t.phase} {idx + 1} · {cue.start}s–{cue.end}s
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Replay Bar */}
      <div className="flex items-center justify-end border-t border-slate-100 px-3 py-2 dark:border-slate-800/70">
        <button
          type="button"
          onClick={() => handleJumpToCue(0)}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-red-600 dark:text-slate-400 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.replay}
        </button>
      </div>
    </div>
  );
};
