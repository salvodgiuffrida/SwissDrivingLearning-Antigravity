import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  XCircle,
  Circle,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  CloudFog,
  AlertTriangle,
  Megaphone,
  Route,
  Target,
  PanelRight,
  Trophy,
  Gauge,
  CornerUpLeft,
  CornerUpRight,
} from 'lucide-react';
import type { Lang } from '../types';
import {
  SIM_SCENARIOS,
  SIM_SCENARIO_MAP,
  type SimScenarioId,
  type SimStatus,
} from '../simulator/simScenarios';
import { SwissDriveEngine, type SimTelemetry } from '../simulator/SwissDriveEngine';
import { SwissSignSvg } from './SwissSignSvg';

interface DriveSimulatorViewProps {
  lang: Lang;
  simResults: Record<string, 'passed' | 'failed'>;
  onRecordSimResult: (scenarioId: string, status: 'passed' | 'failed') => void;
  onResetSimResults: () => void;
}

interface ToastNotification {
  id: number;
  scenarioId: SimScenarioId;
  status: 'passed' | 'failed';
  title: string;
  message: string;
  legalRef: string;
}

const SIM_UI: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    grandTour: string;
    singleMode: string;
    restart: string;
    pause: string;
    resume: string;
    panelTitle: string;
    passed: string;
    failed: string;
    remaining: string;
    all: string;
    driveBtn: string;
    retryBtn: string;
    nextBtn: string;
    resetStats: string;
    controlsHint: string;
    brake: string;
    gas: string;
    lowBeam: string;
    rearFog: string;
    hazards: string;
    horn: string;
    cruise: string;
    reverse: string;
    mirrorLabel: string;
    tramBehindAlert: string;
    ambulanceBehindAlert: string;
    turnLeftBadge: string;
    turnRightBadge: string;
    tourComplete: string;
    tourCompleteSub: string;
    passedBadge: string;
    failedBadge: string;
    limit: string;
    controlsLegend: string;
  }
> = {
  en: {
    title: 'First-Person Swiss 3D Driving Simulator',
    subtitle:
      'Drive from the cockpit with realistic turning, live Rear-View Mirror & Cruise Control (C) through 22 Swiss traffic rules — single scenario or continuous Grand Tour.',
    grandTour: 'Continuous Grand Tour (All 22)',
    singleMode: 'Single Scenario',
    restart: 'Restart',
    pause: 'Pause',
    resume: 'Resume',
    panelTitle: 'Rules & Scenarios Checklist',
    passed: 'Passed',
    failed: 'Failed',
    remaining: 'Remaining',
    all: 'All',
    driveBtn: 'Drive',
    retryBtn: 'Retry',
    nextBtn: 'Next Scenario',
    resetStats: 'Reset checklist',
    controlsHint: 'W/↑ Gas · S/↓ Brake · A/D Steer (Turn) · C Cruise Control · Q/E Blinkers · L Low Beam · F Rear Fog · H Hazards · R Reverse · Space Horn',
    brake: 'BRAKE',
    gas: 'GAS',
    lowBeam: 'Low Beam',
    rearFog: 'Rear Fog',
    hazards: 'Hazards',
    horn: 'Horn',
    cruise: 'Cruise',
    reverse: 'REV',
    mirrorLabel: 'REAR-VIEW MIRROR',
    tramBehindAlert: 'TRAM BEHIND!',
    ambulanceBehindAlert: 'AMBULANCE BEHIND!',
    turnLeftBadge: 'TURN LEFT 90°',
    turnRightBadge: 'TURN RIGHT 90°',
    tourComplete: 'Swiss Grand Tour Complete!',
    tourCompleteSub: 'Check your side panel to retry any failed scenarios or run the full drive again.',
    passedBadge: 'SCENARIO PASSED',
    failedBadge: 'RULE VIOLATION',
    limit: 'Limit',
    controlsLegend: 'Drive with Keyboard or Touch/Mouse Pedals',
  },
  it: {
    title: 'Simulatore di Guida 3D Svizzero (Visuale Conducente)',
    subtitle:
      'Guida dall’abitacolo con svolte reali, specchietto retrovisore live e Cruise Control (C) attraverso 22 regole svizzere — scenario singolo o Gran Tour continuo.',
    grandTour: 'Gran Tour Continuo (Tutti i 22)',
    singleMode: 'Scenario Singolo',
    restart: 'Ricomincia',
    pause: 'Pausa',
    resume: 'Riprendi',
    panelTitle: 'Lista Regole e Scenari',
    passed: 'Superati',
    failed: 'Falliti',
    remaining: 'Rimasti',
    all: 'Tutti',
    driveBtn: 'Guida',
    retryBtn: 'Riprova',
    nextBtn: 'Prossimo',
    resetStats: 'Azzera lista',
    controlsHint: 'W/↑ Gas · S/↓ Freno · A/D Sterzo/Svolta · C Cruise Control · Q/E Frecce · L Anabbaglianti · F Retronebbia · H 4 Frecce · R Retro · Spazio Clacson',
    brake: 'FRENO',
    gas: 'GAS',
    lowBeam: 'Anabbagl.',
    rearFog: 'Retronebbia',
    hazards: '4 Frecce',
    horn: 'Clacson',
    cruise: 'Cruise',
    reverse: 'RETRO',
    mirrorLabel: 'SPECCHIETTO',
    tramBehindAlert: 'TRAM DIETRO!',
    ambulanceBehindAlert: 'AMBULANZA DIETRO!',
    turnLeftBadge: 'SVOLTA SINISTRA 90°',
    turnRightBadge: 'SVOLTA DESTRA 90°',
    tourComplete: 'Gran Tour Svizzero Completato!',
    tourCompleteSub: 'Usa il pannello laterale per ripetere gli scenari falliti o ripartire.',
    passedBadge: 'SCENARIO SUPERATO',
    failedBadge: 'INFRAZIONE REGOLA',
    limit: 'Limite',
    controlsLegend: 'Guida con Tastiera o Pedali Touch/Mouse',
  },
  de: {
    title: 'Schweizer 3D-Fahrsimulator (Cockpit-Perspektive)',
    subtitle:
      'Fahre mit echtem Abbiegen, Live-Rückspiegel & Tempomat (C) durch 22 Schweizer Verkehrsregeln — Einzelszenario oder durchgehende Grand Tour.',
    grandTour: 'Durchgehende Grand Tour (Alle 22)',
    singleMode: 'Einzelszenario',
    restart: 'Neu starten',
    pause: 'Pause',
    resume: 'Weiter',
    panelTitle: 'Regeln & Szenarien Checkliste',
    passed: 'Bestanden',
    failed: 'Fehlgeschlagen',
    remaining: 'Offen',
    all: 'Alle',
    driveBtn: 'Fahren',
    retryBtn: 'Nochmal',
    nextBtn: 'Nächstes',
    resetStats: 'Liste zurücksetzen',
    controlsHint: 'W/↑ Gas · S/↓ Bremse · A/D Lenken/Abbiegen · C Tempomat · Q/E Blinker · L Abblendlicht · F Nebelschluss. · H Warnblinker · R Rückwärts · Leertaste Hupe',
    brake: 'BREMSE',
    gas: 'GAS',
    lowBeam: 'Abblendlicht',
    rearFog: 'Nebelschluss.',
    hazards: 'Warnblinker',
    horn: 'Hupe',
    cruise: 'Tempomat',
    reverse: 'RÜCK',
    mirrorLabel: 'RÜCKSPIEGEL',
    tramBehindAlert: 'TRAM HINTEN!',
    ambulanceBehindAlert: 'RETTUNG HINTEN!',
    turnLeftBadge: '90° LINKS ABBIEGEN',
    turnRightBadge: '90° RECHTS ABBIEGEN',
    tourComplete: 'Schweizer Grand Tour abgeschlossen!',
    tourCompleteSub: 'Im Seitenpanel kannst du fehlgeschlagene Szenarien direkt wiederholen.',
    passedBadge: 'SZENARIO BESTANDEN',
    failedBadge: 'REGELVERSTÖSS',
    limit: 'Limit',
    controlsLegend: 'Steuerung per Tastatur oder Touch-/Maus-Pedale',
  },
};

export const DriveSimulatorView: React.FC<DriveSimulatorViewProps> = ({
  lang,
  simResults,
  onRecordSimResult,
  onResetSimResults,
}) => {
  const t = SIM_UI[lang];
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<SwissDriveEngine | null>(null);

  const [driveMode, setDriveMode] = useState<'tour' | 'single'>('tour');
  const [selectedSingleId, setSelectedSingleId] = useState<SimScenarioId>('speed-50-town');
  const [muted, setMuted] = useState(false);
  const [filter, setFilter] = useState<'all' | SimStatus>('all');
  const [showMobilePanel, setShowMobilePanel] = useState(false);
  const [toast, setToast] = useState<ToastNotification | null>(null);

  const [telemetry, setTelemetry] = useState<SimTelemetry>({
    speedKmh: 38,
    steerAngle: 0,
    headingDeg: 0,
    carX: 2.25,
    carZ: -8,
    activeScenarioId: 'speed-50-town',
    activeScenarioIndex: 0,
    distanceRemainingM: 292,
    grandTourPct: 0,
    blinkLeft: false,
    blinkRight: false,
    lowBeam: false,
    rearFog: false,
    hazards: false,
    reverseGear: false,
    cruiseEnabled: false,
    cruiseTargetKmh: 0,
    rearAlert: null,
    turnHint: null,
    trafficLightPhase: null,
    paused: false,
    finishedTour: false,
  });

  // Mount Three.js engine once
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const engine = new SwissDriveEngine(el, lang, {
      onTelemetry: (next) => setTelemetry(next),
      onOutcome: (scenarioId, status, message) => {
        onRecordSimResult(scenarioId, status);
        const sc = SIM_SCENARIO_MAP[scenarioId];
        setToast({
          id: Date.now(),
          scenarioId,
          status,
          title: sc.title[lang],
          message,
          legalRef: sc.legalRef,
        });
      },
    });
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep engine language & mute synchronized
  useEffect(() => {
    engineRef.current?.setLang(lang);
  }, [lang]);

  useEffect(() => {
    engineRef.current?.setMuted(muted);
  }, [muted]);

  // Auto-dismiss toast after 6.5s (unless single mode finished)
  useEffect(() => {
    if (!toast || driveMode === 'single') return;
    const timer = window.setTimeout(() => {
      setToast((cur) => (cur?.id === toast.id ? null : cur));
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [toast, driveMode]);

  // Keyboard bindings (WASD, Arrows, Q/E, L, F, H, Space, P)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const eng = engineRef.current;
      if (!eng) return;

      const key = e.key.toLowerCase();
      if (key === 'w' || e.key === 'ArrowUp') {
        e.preventDefault();
        eng.controls.gas = true;
      } else if (key === 's' || e.key === 'ArrowDown') {
        e.preventDefault();
        eng.controls.brake = true;
      } else if (key === 'a' || e.key === 'ArrowLeft') {
        e.preventDefault();
        eng.controls.left = true;
      } else if (key === 'd' || e.key === 'ArrowRight') {
        e.preventDefault();
        eng.controls.right = true;
      } else if (key === 'q' && !e.repeat) {
        eng.toggleLeftBlinker();
      } else if (key === 'e' && !e.repeat) {
        eng.toggleRightBlinker();
      } else if (key === 'l' && !e.repeat) {
        eng.toggleLowBeam();
      } else if (key === 'f' && !e.repeat) {
        eng.toggleRearFog();
      } else if (key === 'h' && !e.repeat) {
        eng.toggleHazards();
      } else if (key === 'c' && !e.repeat) {
        eng.toggleCruiseControl();
      } else if (key === 'r' && !e.repeat) {
        eng.toggleReverse();
      } else if (e.key === ' ' && !e.repeat) {
        e.preventDefault();
        eng.honk();
      } else if (key === 'p' && !e.repeat) {
        eng.setPaused(!telemetry.paused);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const eng = engineRef.current;
      if (!eng) return;
      const key = e.key.toLowerCase();
      if (key === 'w' || e.key === 'ArrowUp') eng.controls.gas = false;
      else if (key === 's' || e.key === 'ArrowDown') eng.controls.brake = false;
      else if (key === 'a' || e.key === 'ArrowLeft') eng.controls.left = false;
      else if (key === 'd' || e.key === 'ArrowRight') eng.controls.right = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [telemetry.paused]);

  const handleStartGrandTour = () => {
    setDriveMode('tour');
    setToast(null);
    engineRef.current?.startGrandTour();
  };

  const handleLaunchScenario = (id: SimScenarioId) => {
    setDriveMode('single');
    setSelectedSingleId(id);
    setToast(null);
    setShowMobilePanel(false);
    engineRef.current?.startSingleScenario(id);
  };

  const handleRestartCurrent = () => {
    setToast(null);
    if (driveMode === 'tour') {
      engineRef.current?.startGrandTour();
    } else {
      engineRef.current?.startSingleScenario(selectedSingleId);
    }
  };

  const handleNextSingle = () => {
    const curIdx = SIM_SCENARIO_MAP[telemetry.activeScenarioId].index;
    const nextSc = SIM_SCENARIOS[(curIdx + 1) % SIM_SCENARIOS.length];
    handleLaunchScenario(nextSc.id);
  };

  const setControlHold = (key: 'gas' | 'brake' | 'left' | 'right', active: boolean) => {
    if (!engineRef.current) return;
    engineRef.current.controls[key] = active;
  };

  // Status counts for Side Panel
  const counts = useMemo(() => {
    let passed = 0;
    let failed = 0;
    SIM_SCENARIOS.forEach((s) => {
      const st = simResults[s.id];
      if (st === 'passed') passed += 1;
      else if (st === 'failed') failed += 1;
    });
    return { passed, failed, remaining: SIM_SCENARIOS.length - passed - failed };
  }, [simResults]);

  const filteredScenarios = useMemo(() => {
    return SIM_SCENARIOS.filter((sc) => {
      const st: SimStatus = simResults[sc.id] ?? 'remaining';
      return filter === 'all' || st === filter;
    });
  }, [filter, simResults]);

  const activeScenario = SIM_SCENARIO_MAP[telemetry.activeScenarioId];
  const isSpeeding = telemetry.speedKmh > activeScenario.speedLimit + 3;

  return (
    <div className="space-y-4">
      {/* Header & Mode Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.title}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={handleStartGrandTour}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                driveMode === 'tour'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <Route className="h-3.5 w-3.5" />
              {t.grandTour}
            </button>
            <button
              type="button"
              onClick={() => handleLaunchScenario(telemetry.activeScenarioId)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                driveMode === 'single'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <Target className="h-3.5 w-3.5" />
              {t.singleMode}
            </button>
          </div>

          <button
            type="button"
            onClick={handleRestartCurrent}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.restart}
          </button>

          <button
            type="button"
            onClick={() => engineRef.current?.setPaused(!telemetry.paused)}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold cursor-pointer ${
              telemetry.paused
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {telemetry.paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {telemetry.paused ? t.resume : t.pause}
          </button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label="Toggle sound"
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setShowMobilePanel((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white md:hidden dark:bg-white dark:text-slate-900 cursor-pointer"
          >
            <PanelRight className="h-4 w-4" />
            {counts.passed}/{SIM_SCENARIOS.length}
          </button>
        </div>
      </div>

      {/* Main Grid: 3D Driver's Cockpit (Left) + Checklist Side Panel (Right) */}
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_285px] xl:grid-cols-[minmax(0,1fr)_330px]">
        {/* === LEFT: 3D FIRST-PERSON COCKPIT === */}
        <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-lg dark:border-slate-800">
          {/* Clean Objective Header Strip ABOVE the Windshield (keeps Rear-View Mirror 100% unobstructed!) */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-3.5 py-2.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1">
                <SwissSignSvg signId={activeScenario.signId} className="h-8 w-8" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="truncate text-xs font-black text-white">
                    {activeScenario.title[lang]}
                  </span>
                  <span className="shrink-0 rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-slate-200">
                    {telemetry.distanceRemainingM} m
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                  {activeScenario.objective[lang]}
                </p>
              </div>
            </div>

            <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-[3.5px] border-red-600 bg-white text-slate-950 shadow-md">
              <span className="text-[7px] font-extrabold uppercase leading-none text-slate-500">
                {t.limit}
              </span>
              <span className="text-sm font-black leading-none">{activeScenario.speedLimit}</span>
            </div>
          </div>

          {/* 3D Windshield Container */}
          <div className="relative h-[360px] w-full select-none sm:h-[430px]">
            <div ref={mountRef} className="h-full w-full" />

            {/* Subtle Cockpit Windshield A-Pillars & Hood Frame */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-slate-950/90 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-slate-950/90 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            {/* Live Rear-View Mirror Label (sits cleanly at top-center above/on mirror bezel!) */}
            <div className="pointer-events-none absolute top-1 left-1/2 flex -translate-x-1/2 flex-col items-center">
              <div
                className={`rounded-full border px-2.5 py-0.5 text-[9px] font-black tracking-widest shadow-md ${
                  telemetry.rearAlert
                    ? 'border-amber-400 bg-amber-500 text-slate-950 animate-pulse'
                    : 'border-slate-700 bg-slate-950/85 text-slate-300'
                }`}
              >
                {telemetry.rearAlert === 'tram-behind'
                  ? `🚊 ${t.tramBehindAlert}`
                  : telemetry.rearAlert === 'ambulance-behind'
                    ? `🚑 ${t.ambulanceBehindAlert}`
                    : t.mirrorLabel}
              </div>
            </div>

            {/* Minimal Unobtrusive Turn & Traffic Light Badges in Windshield Corners */}
            <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
              <div>
                {telemetry.turnHint && (
                  <div className="inline-flex items-center gap-1 rounded-2xl border border-sky-400/60 bg-sky-950/90 px-2.5 py-1.5 text-[11px] font-black text-sky-200 shadow-lg backdrop-blur-md">
                    {telemetry.turnHint === 'left' ? (
                      <CornerUpLeft className="h-4 w-4 text-sky-300" />
                    ) : (
                      <CornerUpRight className="h-4 w-4 text-sky-300" />
                    )}
                    {telemetry.turnHint === 'left' ? t.turnLeftBadge : t.turnRightBadge}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {telemetry.trafficLightPhase && (
                  <div className="flex items-center gap-1.5 rounded-2xl border border-white/15 bg-slate-950/85 px-3 py-2 text-xs font-black text-white shadow-lg backdrop-blur-md">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        telemetry.trafficLightPhase === 'red' || telemetry.trafficLightPhase === 'red-amber'
                          ? 'bg-red-500 shadow-[0_0_8px_#ef4444]'
                          : 'bg-slate-700'
                      }`}
                    />
                    <span
                      className={`h-3 w-3 rounded-full ${
                        telemetry.trafficLightPhase === 'red-amber'
                          ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
                          : 'bg-slate-700'
                      }`}
                    />
                    <span
                      className={`h-3 w-3 rounded-full ${
                        telemetry.trafficLightPhase === 'green'
                          ? 'bg-emerald-500 shadow-[0_0_8px_#22c55e]'
                          : 'bg-slate-700'
                      }`}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Pass / Fail Live Toast Notification */}
            {toast && (
              <div className="absolute inset-x-4 top-24 z-20 flex justify-center sm:top-22">
                <div
                  className={`flex w-full max-w-lg items-start justify-between gap-3 rounded-2xl border p-4 text-white shadow-2xl backdrop-blur-md ${
                    toast.status === 'passed'
                      ? 'border-emerald-400/60 bg-emerald-950/92'
                      : 'border-red-400/60 bg-red-950/92'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {toast.status === 'passed' ? (
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-red-400" />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-black tracking-wide ${
                            toast.status === 'passed'
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-red-500 text-white'
                          }`}
                        >
                          {toast.status === 'passed' ? t.passedBadge : t.failedBadge}
                        </span>
                        <span className="text-[11px] font-bold text-white/75">{toast.legalRef}</span>
                      </div>
                      <p className="mt-1 text-xs font-extrabold text-white">{toast.title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-white/90">{toast.message}</p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleLaunchScenario(toast.scenarioId)}
                      className="rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/25 cursor-pointer"
                    >
                      {t.retryBtn}
                    </button>
                    {driveMode === 'single' && (
                      <button
                        type="button"
                        onClick={handleNextSingle}
                        className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-extrabold text-slate-900 hover:bg-slate-200 cursor-pointer"
                      >
                        {t.nextBtn} →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Grand Tour Completed Overlay */}
            {telemetry.finishedTour && driveMode === 'tour' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
                <div className="w-full max-w-md rounded-3xl border border-emerald-400/40 bg-slate-900 p-6 text-center text-white shadow-2xl">
                  <Trophy className="mx-auto h-12 w-12 text-amber-400" />
                  <h2 className="mt-3 text-xl font-black">{t.tourComplete}</h2>
                  <p className="mt-1 text-xs text-slate-300">{t.tourCompleteSub}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-xl bg-emerald-950/70 p-2.5">
                      <div className="text-emerald-400 font-black text-lg">{counts.passed}</div>
                      <div className="text-emerald-200">{t.passed}</div>
                    </div>
                    <div className="rounded-xl bg-red-950/70 p-2.5">
                      <div className="text-red-400 font-black text-lg">{counts.failed}</div>
                      <div className="text-red-200">{t.failed}</div>
                    </div>
                    <div className="rounded-xl bg-slate-800 p-2.5">
                      <div className="text-slate-200 font-black text-lg">{counts.remaining}</div>
                      <div className="text-slate-400">{t.remaining}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartGrandTour}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-red-700 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {t.restart}
                  </button>
                </div>
              </div>
            )}

            {/* Grand Tour Progress Ribbon at Bottom of Windshield */}
            {driveMode === 'tour' && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-slate-800">
                <div
                  className="h-full bg-red-600 transition-all duration-150"
                  style={{ width: `${telemetry.grandTourPct}%` }}
                />
              </div>
            )}
          </div>

          {/* === DRIVER'S COCKPIT DASHBOARD & TOUCH/KEYBOARD CONTROLS === */}
          <div className="border-t border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 px-3 py-3 text-white">
            {/* Row 1: Steer Left/Wheel/Right · Speedometer+Blinkers · Brake/Gas Pedals (zero clipping!) */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Left: Steering Wheel + Touch Steer Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onPointerDown={() => setControlHold('left', true)}
                  onPointerUp={() => setControlHold('left', false)}
                  onPointerLeave={() => setControlHold('left', false)}
                  onPointerCancel={() => setControlHold('left', false)}
                  aria-label="Steer Left"
                  className="flex h-11 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-white active:bg-red-600 select-none touch-none cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="relative flex h-14 w-14 items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-14 w-14 transition-transform duration-75"
                    style={{ transform: `rotate(${telemetry.steerAngle * 95}deg)` }}
                  >
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#CBD5E1" strokeWidth="9" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#334155" strokeWidth="4" />
                    <rect x="47" y="4" width="6" height="10" rx="2" fill="#EF4444" />
                    <line x1="12" y1="50" x2="88" y2="50" stroke="#64748B" strokeWidth="8" />
                    <line x1="50" y1="50" x2="50" y2="88" stroke="#64748B" strokeWidth="9" />
                    <circle cx="50" cy="50" r="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
                    <rect x="48" y="44" width="4" height="12" fill="#EF4444" />
                    <rect x="44" y="48" width="12" height="4" fill="#EF4444" />
                  </svg>
                </div>

                <button
                  type="button"
                  onPointerDown={() => setControlHold('right', true)}
                  onPointerUp={() => setControlHold('right', false)}
                  onPointerLeave={() => setControlHold('right', false)}
                  onPointerCancel={() => setControlHold('right', false)}
                  aria-label="Steer Right"
                  className="flex h-11 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-white active:bg-red-600 select-none touch-none cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Center: Blinkers + Digital Speedometer */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => engineRef.current?.toggleLeftBlinker()}
                  title="Left Blinker (Q)"
                  className={`flex h-9 items-center gap-1 rounded-xl border px-2 text-xs font-black transition cursor-pointer ${
                    telemetry.blinkLeft || telemetry.hazards
                      ? 'border-emerald-400 bg-emerald-500/25 text-emerald-300 animate-pulse'
                      : 'border-slate-700 bg-slate-800/80 text-slate-400 hover:text-white'
                  }`}
                >
                  ← <span className="text-[10px] opacity-75">Q</span>
                </button>

                <div
                  className={`flex min-w-[96px] flex-col items-center rounded-2xl border px-2.5 py-1.5 ${
                    isSpeeding
                      ? 'border-red-500 bg-red-950/60 text-red-300'
                      : telemetry.cruiseEnabled
                        ? 'border-cyan-400 bg-cyan-950/50 text-cyan-200'
                        : 'border-slate-700 bg-slate-950 text-white'
                  }`}
                >
                  <span className="text-xl font-black leading-none tabular-nums">
                    {telemetry.speedKmh}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    {telemetry.reverseGear
                      ? 'REV km/h'
                      : telemetry.cruiseEnabled
                        ? `CRUISE ${telemetry.cruiseTargetKmh}`
                        : 'km/h'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => engineRef.current?.toggleRightBlinker()}
                  title="Right Blinker (E)"
                  className={`flex h-9 items-center gap-1 rounded-xl border px-2 text-xs font-black transition cursor-pointer ${
                    telemetry.blinkRight || telemetry.hazards
                      ? 'border-emerald-400 bg-emerald-500/25 text-emerald-300 animate-pulse'
                      : 'border-slate-700 bg-slate-800/80 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="text-[10px] opacity-75">E</span> →
                </button>
              </div>

              {/* Right: Touch/Mouse BRAKE & GAS Pedals */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onPointerDown={() => setControlHold('brake', true)}
                  onPointerUp={() => setControlHold('brake', false)}
                  onPointerLeave={() => setControlHold('brake', false)}
                  onPointerCancel={() => setControlHold('brake', false)}
                  className="flex h-12 w-14 flex-col items-center justify-center rounded-xl border border-red-500/50 bg-red-950/70 text-[10px] font-black text-red-200 active:bg-red-600 active:text-white select-none touch-none cursor-pointer"
                >
                  <span>{t.brake}</span>
                  <span className="mt-0.5 text-[9px] opacity-70">S / ↓</span>
                </button>

                <button
                  type="button"
                  onPointerDown={() => setControlHold('gas', true)}
                  onPointerUp={() => setControlHold('gas', false)}
                  onPointerLeave={() => setControlHold('gas', false)}
                  onPointerCancel={() => setControlHold('gas', false)}
                  className="flex h-13 w-14 flex-col items-center justify-center rounded-xl border border-emerald-500/50 bg-emerald-950/70 text-[10px] font-black text-emerald-200 active:bg-emerald-600 active:text-white select-none touch-none cursor-pointer"
                >
                  <span>{t.gas}</span>
                  <span className="mt-0.5 text-[9px] opacity-70">W / ↑</span>
                </button>
              </div>
            </div>

            {/* Row 2: Instrument Switch Bank (Cruise / Low Beam / Rear Fog / Hazards / REV / Horn) */}
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 border-t border-slate-800/80 pt-2.5">
              <button
                type="button"
                onClick={() => engineRef.current?.toggleCruiseControl()}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  telemetry.cruiseEnabled
                    ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500'
                }`}
              >
                <Gauge className="h-3.5 w-3.5" />
                {t.cruise} <kbd className="rounded bg-black/30 px-1 text-[10px]">C</kbd>
              </button>

              <button
                type="button"
                onClick={() => engineRef.current?.toggleLowBeam()}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  telemetry.lowBeam
                    ? 'border-emerald-400 bg-emerald-500/25 text-emerald-300'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {t.lowBeam} <kbd className="rounded bg-black/30 px-1 text-[10px]">L</kbd>
              </button>

              <button
                type="button"
                onClick={() => engineRef.current?.toggleRearFog()}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  telemetry.rearFog
                    ? 'border-amber-400 bg-amber-500/25 text-amber-300'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500'
                }`}
              >
                <CloudFog className="h-3.5 w-3.5" />
                {t.rearFog} <kbd className="rounded bg-black/30 px-1 text-[10px]">F</kbd>
              </button>

              <button
                type="button"
                onClick={() => engineRef.current?.toggleHazards()}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  telemetry.hazards
                    ? 'border-red-400 bg-red-500/30 text-red-200 animate-pulse'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500'
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                {t.hazards} <kbd className="rounded bg-black/30 px-1 text-[10px]">H</kbd>
              </button>

              <button
                type="button"
                onClick={() => engineRef.current?.toggleReverse()}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                  telemetry.reverseGear
                    ? 'border-purple-400 bg-purple-500/25 text-purple-200'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500'
                }`}
              >
                {t.reverse} <kbd className="rounded bg-black/30 px-1 text-[10px]">R</kbd>
              </button>

              <button
                type="button"
                onClick={() => engineRef.current?.honk()}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-300 hover:border-slate-500 active:bg-slate-700 cursor-pointer"
              >
                <Megaphone className="h-3.5 w-3.5" />
                {t.horn}
              </button>
            </div>

            <p className="mt-2 hidden text-center text-[10px] text-slate-400 sm:block">
              {t.controlsHint}
            </p>
          </div>
        </div>

        {/* === RIGHT: PERSISTENT SCENARIO CHECKLIST SIDE PANEL === */}
        <aside
          className={`${
            showMobilePanel ? 'flex' : 'hidden'
          } flex-col rounded-3xl border border-slate-200 bg-white p-4 shadow-xs md:flex dark:border-slate-800 dark:bg-slate-900`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {t.panelTitle}
            </h2>
            <button
              type="button"
              onClick={onResetSimResults}
              className="text-[11px] font-bold text-slate-400 hover:text-red-600 cursor-pointer"
            >
              {t.resetStats}
            </button>
          </div>

          {/* 3-State Summary Pills */}
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-emerald-50 p-2 dark:bg-emerald-950/40">
              <div className="text-base font-black text-emerald-700 dark:text-emerald-400">
                {counts.passed}
              </div>
              <div className="text-[10px] font-bold text-emerald-700/80 dark:text-emerald-300">
                {t.passed}
              </div>
            </div>
            <div className="rounded-xl bg-red-50 p-2 dark:bg-red-950/40">
              <div className="text-base font-black text-red-600 dark:text-red-400">
                {counts.failed}
              </div>
              <div className="text-[10px] font-bold text-red-600/80 dark:text-red-300">
                {t.failed}
              </div>
            </div>
            <div className="rounded-xl bg-slate-100 p-2 dark:bg-slate-800">
              <div className="text-base font-black text-slate-700 dark:text-slate-200">
                {counts.remaining}
              </div>
              <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                {t.remaining}
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-3 flex flex-wrap gap-1">
            {(
              [
                ['all', t.all],
                ['passed', t.passed],
                ['failed', t.failed],
                ['remaining', t.remaining],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
                  filter === key
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Scrollable List of All 15 Scenarios */}
          <div className="mt-3 max-h-[470px] space-y-2 overflow-y-auto pr-1">
            {filteredScenarios.map((sc) => {
              const status: SimStatus = simResults[sc.id] ?? 'remaining';
              const isCurrent = telemetry.activeScenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleLaunchScenario(sc.id)}
                  className={`flex w-full items-center gap-2.5 rounded-2xl border p-2.5 text-left transition cursor-pointer ${
                    isCurrent
                      ? 'border-red-500 bg-red-50/70 ring-1 ring-red-500/40 dark:border-red-500 dark:bg-red-950/30'
                      : 'border-slate-100 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white p-0.5 shadow-2xs dark:bg-slate-900">
                    <SwissSignSvg signId={sc.signId} className="h-8 w-8" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                      {sc.title[lang]}
                    </div>
                    <div className="truncate text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {sc.legalRef}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {status === 'passed' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : status === 'failed' ? (
                      <XCircle className="h-5 w-5 text-red-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
