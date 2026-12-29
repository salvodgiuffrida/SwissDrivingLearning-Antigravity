import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Film } from 'lucide-react';
import type { Lang, ScenarioId } from '../types';
import { SCENARIO_MAP } from '../data/scenarios';
import { UI } from '../i18n/ui';

interface ScenarioPlayerProps {
  scenarioId: ScenarioId;
  lang: Lang;
  compact?: boolean;
}

const Car: React.FC<{
  x: number;
  y: number;
  rot?: number;
  color: string;
  label?: string;
  blinkRight?: boolean;
  highlight?: boolean;
}> = ({ x, y, rot = 0, color, label, blinkRight, highlight }) => (
  <g
    style={{
      transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`,
      transition: 'transform 950ms cubic-bezier(0.4, 0, 0.2, 1)',
    }}
  >
    {highlight && (
      <circle cx="0" cy="0" r="24" fill="none" stroke="#22C55E" strokeWidth="3" strokeDasharray="5 4" opacity="0.95" />
    )}
    {/* Car body oriented facing UP (0 deg) */}
    <rect x="-11" y="-19" width="22" height="38" rx="6" fill={color} stroke="#0F172A" strokeWidth="1.5" />
    {/* Windshield */}
    <rect x="-8.5" y="-11" width="17" height="8" rx="2" fill="#E0F2FE" opacity="0.9" />
    {/* Rear glass */}
    <rect x="-8" y="6" width="16" height="6" rx="1.5" fill="#CBD5E1" opacity="0.8" />
    {/* Headlights */}
    <rect x="-9" y="-19" width="4.5" height="2.2" rx="1" fill="#FEF08A" />
    <rect x="4.5" y="-19" width="4.5" height="2.2" rx="1" fill="#FEF08A" />
    {/* Right turn signal */}
    {blinkRight && (
      <>
        <circle cx="10.5" cy="-16" r="3.5" fill="#F59E0B" className="animate-pulse" />
        <circle cx="10.5" cy="16" r="3.5" fill="#F59E0B" className="animate-pulse" />
      </>
    )}
    {label && (
      <text
        x="0"
        y="3"
        textAnchor="middle"
        fontSize="9"
        fontWeight="800"
        fill="#FFFFFF"
        style={{ transform: `rotate(${-rot}deg)` }}
      >
        {label}
      </text>
    )}
  </g>
);

const Tram: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 90 }) => (
  <g
    style={{
      transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`,
      transition: 'transform 1000ms cubic-bezier(0.4, 0, 0.2, 1)',
    }}
  >
    <rect x="-13" y="-44" width="26" height="88" rx="6" fill="#0284C7" stroke="#0F172A" strokeWidth="1.8" />
    <rect x="-10" y="-38" width="20" height="12" rx="2" fill="#E0F2FE" />
    <rect x="-10" y="-20" width="20" height="40" rx="2" fill="#FFFFFF" opacity="0.92" />
    <rect x="-10" y="26" width="20" height="12" rx="2" fill="#E0F2FE" />
    <line x1="-10" y1="0" x2="10" y2="0" stroke="#0284C7" strokeWidth="2" />
    <text x="0" y="4" textAnchor="middle" fontSize="8" fontWeight="900" fill="#0369A1" style={{ transform: `rotate(${-rot}deg)` }}>
      TRAM
    </text>
  </g>
);

const PostAuto: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 180 }) => (
  <g
    style={{
      transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`,
      transition: 'transform 1000ms cubic-bezier(0.4, 0, 0.2, 1)',
    }}
  >
    <rect x="-14" y="-34" width="28" height="68" rx="6" fill="#FFD100" stroke="#0F172A" strokeWidth="1.8" />
    <rect x="-11" y="-29" width="22" height="10" rx="2" fill="#1E293B" />
    <rect x="-14" y="-6" width="28" height="12" fill="#D62828" />
    <text x="0" y="3" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#FFFFFF" style={{ transform: `rotate(${-rot}deg)` }}>
      POST
    </text>
  </g>
);

const Ambulance: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g
    style={{
      transform: `translate(${x}px, ${y}px)`,
      transition: 'transform 1000ms cubic-bezier(0.4, 0, 0.2, 1)',
    }}
  >
    <rect x="-12" y="-23" width="24" height="46" rx="5" fill="#FFFFFF" stroke="#D62828" strokeWidth="2" />
    <rect x="-3" y="-7" width="6" height="16" fill="#D62828" />
    <rect x="-8" y="-2" width="16" height="6" fill="#D62828" />
    <circle cx="-6" cy="-16" r="3.5" fill="#2563EB" className="animate-pulse" />
    <circle cx="6" cy="-16" r="3.5" fill="#2563EB" className="animate-pulse" />
  </g>
);

export const ScenarioPlayer: React.FC<ScenarioPlayerProps> = ({ scenarioId, lang, compact = false }) => {
  const scenario = SCENARIO_MAP[scenarioId];
  const t = UI[lang].scenarios;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const total = scenario.phases.length;

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [scenarioId]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev + 1 >= total) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing, total]);

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
    } else {
      if (step >= total - 1) setStep(0);
      setPlaying(true);
    }
  };

  const renderSvgScene = () => {
    switch (scenarioId) {
      case 'right-before-left': {
        // Step 0: all waiting, Green highlighted; Step 1: Green moved through, Red highlighted; Step 2: Red moved, Blue moving
        const greenPos = step === 0 ? { x: 180, y: 58 } : { x: 180, y: 215 };
        const redPos = step <= 1 ? { x: 278, y: 112 } : { x: 105, y: 112 };
        const bluePos = step <= 1 ? { x: 220, y: 192 } : { x: 220, y: 98 };
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#E2E8F0" className="dark:fill-slate-800" />
            {/* Grass quadrants */}
            <rect x="0" y="0" width="155" height="82" rx="0" fill="#BBF7D0" opacity="0.55" />
            <rect x="245" y="0" width="155" height="82" fill="#BBF7D0" opacity="0.55" />
            <rect x="0" y="162" width="155" height="78" fill="#BBF7D0" opacity="0.55" />
            <rect x="245" y="162" width="155" height="78" fill="#BBF7D0" opacity="0.55" />
            {/* Roads */}
            <rect x="155" y="0" width="90" height="240" fill="#334155" />
            <rect x="0" y="82" width="400" height="80" fill="#334155" />
            {/* Dashed centerlines */}
            <line x1="200" y1="0" x2="200" y2="82" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
            <line x1="200" y1="162" x2="200" y2="240" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
            <line x1="0" y1="122" x2="155" y2="122" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
            <line x1="245" y1="122" x2="400" y2="122" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
            {/* Right-before-left mini sign */}
            <polygon points="262,175 276,200 248,200" fill="#FFFFFF" stroke="#D62828" strokeWidth="3.5" />
            <path d="M258,187 L266,195 M266,187 L258,195" stroke="#111827" strokeWidth="2.2" />
            {/* Cars */}
            <Car x={greenPos.x} y={greenPos.y} rot={180} color="#16A34A" label="1" highlight={step === 0} />
            <Car x={redPos.x} y={redPos.y} rot={270} color="#DC2626" label="2" highlight={step === 1} />
            <Car x={bluePos.x} y={bluePos.y} rot={0} color="#2563EB" label="3" highlight={step === 2} />
          </svg>
        );
      }

      case 'roundabout': {
        const redCoords =
          step === 0
            ? { x: 162, y: 145, rot: 140 }
            : step === 1
              ? { x: 255, y: 108, rot: 85 }
              : { x: 345, y: 105, rot: 90 };
        const blueCoords =
          step === 0
            ? { x: 218, y: 208, rot: 0, blink: false }
            : step === 1
              ? { x: 245, y: 142, rot: 330, blink: false }
              : { x: 218, y: 42, rot: 0, blink: true };
        const bikeCoords =
          step === 0
            ? { x: 238, y: 92 }
            : step === 1
              ? { x: 185, y: 74 }
              : { x: 152, y: 118 };

        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#DCFCE7" className="dark:fill-slate-800" />
            {/* Roads */}
            <rect x="172" y="0" width="56" height="240" fill="#334155" />
            <rect x="0" y="92" width="400" height="56" fill="#334155" />
            {/* Roundabout outer ring */}
            <circle cx="200" cy="120" r="68" fill="#334155" stroke="#F8FAFC" strokeWidth="2.5" />
            {/* Central island */}
            <circle cx="200" cy="120" r="32" fill="#16A34A" stroke="#CBD5E1" strokeWidth="5" />
            {/* Yellow Swiss pedestrian crossing at top exit */}
            <g fill="#FACC15">
              <rect x="176" y="18" width="6" height="14" />
              <rect x="186" y="18" width="6" height="14" />
              <rect x="196" y="18" width="6" height="14" />
              <rect x="206" y="18" width="6" height="14" />
              <rect x="216" y="18" width="6" height="14" />
            </g>
            {/* Give-way triangles on bottom entry */}
            <polygon points="204,192 212,192 208,184" fill="#FFFFFF" />
            <polygon points="216,192 224,192 220,184" fill="#FFFFFF" />
            {/* Counter-clockwise arrows */}
            <path d="M188 120 A12 12 0 1 0 212 120" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
            {/* Cyclist in lane center */}
            <g
              style={{
                transform: `translate(${bikeCoords.x}px, ${bikeCoords.y}px)`,
                transition: 'transform 950ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <circle cx="0" cy="0" r="10" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.5" />
              <text x="0" y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0F172A">
                🚲
              </text>
            </g>
            <Car x={redCoords.x} y={redCoords.y} rot={redCoords.rot} color="#DC2626" highlight={step === 0} />
            <Car
              x={blueCoords.x}
              y={blueCoords.y}
              rot={blueCoords.rot}
              color="#2563EB"
              blinkRight={blueCoords.blink}
              highlight={step >= 1}
            />
          </svg>
        );
      }

      case 'tram-priority': {
        const tramX = step === 0 ? 92 : step === 1 ? 215 : 295;
        const carCoords =
          step <= 1
            ? { x: 222, y: 185, rot: 0 }
            : { x: 222, y: 74, rot: 0 };
        const passingCar =
          step === 0
            ? { x: 65, y: 145, rot: 90 }
            : step === 1
              ? { x: 140, y: 145, rot: 90 }
              : { x: 345, y: 145, rot: 90 };

        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#E2E8F0" className="dark:fill-slate-800" />
            {/* Vertical road & horizontal tram avenue */}
            <rect x="165" y="0" width="76" height="240" fill="#334155" />
            <rect x="0" y="84" width="400" height="82" fill="#334155" />
            {/* Tram rails */}
            <line x1="0" y1="104" x2="400" y2="104" stroke="#94A3B8" strokeWidth="2.5" />
            <line x1="0" y1="122" x2="400" y2="122" stroke="#94A3B8" strokeWidth="2.5" />
            {/* Right-side road lane dashed line */}
            <line x1="0" y1="130" x2="165" y2="130" stroke="#F8FAFC" strokeWidth="1.5" strokeDasharray="6 6" />
            <line x1="241" y1="130" x2="400" y2="130" stroke="#F8FAFC" strokeWidth="1.5" strokeDasharray="6 6" />
            {/* Stop clearance line */}
            <line x1="205" y1="168" x2="238" y2="168" stroke="#FACC15" strokeWidth="3" />
            {/* Tram */}
            <Tram x={tramX} y={113} rot={90} />
            {/* Waiting car at intersection */}
            <Car x={carCoords.x} y={carCoords.y} rot={carCoords.rot} color="#DC2626" highlight={step === 2} />
            {/* Car overtaking tram on the right */}
            <Car x={passingCar.x} y={passingCar.y} rot={passingCar.rot} color="#16A34A" highlight={step === 2} />
          </svg>
        );
      }

      case 'zipper-merge': {
        // Horizontal Autobahn going right, top lane ends at x=260
        const red1X = step === 0 ? 220 : step === 1 ? 305 : 360;
        const red2X = step === 0 ? 130 : step === 1 ? 190 : 265;
        const bluePos = step === 0 ? { x: 165, y: 92, rot: 90 } : step === 1 ? { x: 252, y: 112, rot: 112 } : { x: 315, y: 138, rot: 90 };
        const yellowPos = step === 0 ? { x: 78, y: 92, rot: 90 } : step === 1 ? { x: 168, y: 92, rot: 90 } : { x: 222, y: 132, rot: 105 };
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#065F46" opacity="0.22" />
            {/* Autobahn asphalt */}
            <rect x="0" y="64" width="400" height="104" fill="#334155" />
            {/* Closed top lane construction zone */}
            <polygon points="245,64 400,64 400,114 275,114" fill="#F97316" opacity="0.88" />
            <path d="M260,68 L280,110 M295,68 L315,110 M330,68 L350,110 M365,68 L385,110" stroke="#FFFFFF" strokeWidth="5" opacity="0.7" />
            {/* Lane divider */}
            <line x1="0" y1="115" x2="255" y2="115" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="12 10" />
            {/* Outer white borders */}
            <line x1="0" y1="68" x2="248" y2="68" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="0" y1="164" x2="400" y2="164" stroke="#FFFFFF" strokeWidth="3" />
            {/* Merge arrows */}
            <text x="230" y="96" fill="#FACC15" fontSize="14" fontWeight="900">
              ↘
            </text>
            {/* Cars */}
            <Car x={red1X} y={138} rot={90} color="#DC2626" label="A" />
            <Car x={red2X} y={138} rot={90} color="#DC2626" label="B" />
            <Car x={bluePos.x} y={bluePos.y} rot={bluePos.rot} color="#2563EB" label="1" blinkRight={step >= 1} highlight={step === 1} />
            <Car x={yellowPos.x} y={yellowPos.y} rot={yellowPos.rot} color="#EAB308" label="2" blinkRight={step === 2} highlight={step === 2} />
          </svg>
        );
      }

      case 'emergency-corridor': {
        // 3 vertical lanes going UP
        const leftX = step === 0 ? 122 : 98;
        const midX = step === 0 ? 200 : 226;
        const rightX = step === 0 ? 278 : 302;
        const ambY = step === 0 ? 265 : step === 1 ? 215 : 42;
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#065F46" opacity="0.2" />
            {/* 3-lane Autobahn + hard shoulder */}
            <rect x="74" y="0" width="268" height="240" fill="#334155" />
            {/* Hard shoulder border */}
            <line x1="316" y1="0" x2="316" y2="240" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="80" y1="0" x2="80" y2="240" stroke="#FFFFFF" strokeWidth="3" />
            {/* Lane dashes */}
            <line x1="160" y1="0" x2="160" y2="240" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="12 10" />
            <line x1="238" y1="0" x2="238" y2="240" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="12 10" />
            {/* Highlighted Rettungsgasse corridor */}
            {step >= 1 && (
              <rect x="132" y="0" width="60" height="240" fill="#22C55E" opacity="0.22" />
            )}
            {/* Left lane cars */}
            <Car x={leftX} y={62} rot={0} color="#2563EB" />
            <Car x={leftX} y={142} rot={0} color="#475569" />
            {/* Middle lane cars */}
            <Car x={midX} y={76} rot={0} color="#DC2626" />
            <Car x={midX} y={156} rot={0} color="#0EA5E9" />
            {/* Right lane cars */}
            <Car x={rightX} y={54} rot={0} color="#EAB308" />
            <Car x={rightX} y={138} rot={0} color="#64748B" />
            {/* Ambulance */}
            <Ambulance x={162} y={ambY} />
          </svg>
        );
      }

      case 'mountain-pass': {
        // Vertical steep alpine road with passing bay on right side
        const postY = step === 0 ? -45 : step === 1 ? 62 : 196;
        const bluePos =
          step === 0
            ? { x: 185, y: 175, rot: 0 }
            : step === 1
              ? { x: 248, y: 132, rot: 20 }
              : { x: 254, y: 122, rot: 0 };
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            {/* Alpine rock left, valley right */}
            <rect width="400" height="240" fill="#CBD5E1" className="dark:fill-slate-800" />
            <polygon points="0,0 140,0 120,240 0,240" fill="#64748B" opacity="0.65" />
            <polygon points="270,0 400,0 400,240 270,240" fill="#86EFAC" opacity="0.45" />
            {/* Narrow single-track mountain road */}
            <rect x="155" y="0" width="70" height="240" fill="#334155" />
            {/* Passing bay (Ausweichstelle) on right */}
            <path d="M225,84 L276,98 L276,154 L225,168 Z" fill="#334155" />
            <line x1="225" y1="84" x2="274" y2="98" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="225" y1="168" x2="274" y2="154" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* Uphill / Downhill indicators */}
            <text x="58" y="34" fontSize="11" fontWeight="800" fill="#F8FAFC">
              ▲ UPHILL
            </text>
            <text x="295" y="130" fontSize="10" fontWeight="700" fill="#0F172A">
              Bay
            </text>
            {/* Mountain postal road mini sign */}
            <rect x="292" y="20" width="28" height="28" rx="4" fill="#0052A5" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="306" cy="34" r="5" fill="none" stroke="#FFD100" strokeWidth="2.5" />
            {/* Vehicles */}
            <PostAuto x={188} y={postY} rot={180} />
            <Car x={bluePos.x} y={bluePos.y} rot={bluePos.rot} color="#2563EB" highlight={step >= 1} />
          </svg>
        );
      }

      case 'road-markings': {
        // Horizontal road going right; top lane oncoming, bottom lane ours; Sperrfläche in middle-right; shark teeth junction on far right
        const bluePos =
          step === 0
            ? { x: 130, y: 95, rot: 90 }
            : step === 1
              ? { x: 245, y: 145, rot: 90 }
              : { x: 288, y: 145, rot: 90 };
        const truckX = step === 0 ? 115 : step === 1 ? 165 : 210;
        const crossRedY = step <= 1 ? 30 : 125;
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#E2E8F0" className="dark:fill-slate-800" />
            {/* Main horizontal road */}
            <rect x="0" y="68" width="330" height="104" fill="#334155" />
            {/* Intersecting vertical priority road on right */}
            <rect x="315" y="0" width="76" height="240" fill="#334155" />
            {/* Double line on left half: SOLID top (oncoming), DASHED bottom (ours) */}
            <line x1="0" y1="116" x2="175" y2="116" stroke="#FFFFFF" strokeWidth="2.8" />
            <line x1="0" y1="123" x2="175" y2="123" stroke="#FFFFFF" strokeWidth="2.8" strokeDasharray="10 8" />
            {/* Sperrfläche (hatched zone) in center-right */}
            <polygon points="175,112 285,104 285,134 175,126" fill="#334155" stroke="#FFFFFF" strokeWidth="2.5" />
            <path
              d="M188,113 L198,127 M206,111 L218,129 M226,109 L240,131 M248,107 L262,132 M268,106 L280,133"
              stroke="#FFFFFF"
              strokeWidth="2.8"
            />
            {/* Shark teeth (Haifischzähne 6.13) before vertical priority road */}
            <polygon points="313,136 303,141 313,146" fill="#FFFFFF" />
            <polygon points="313,149 303,154 313,159" fill="#FFFFFF" />
            <polygon points="313,162 303,167 313,172" fill="#FFFFFF" />
            {/* Labels */}
            <text x="86" y="60" fontSize="9.5" fontWeight="800" fill="#334155" textAnchor="middle">
              Doppellinie (6.04)
            </text>
            <text x="230" y="60" fontSize="9.5" fontWeight="800" fill="#334155" textAnchor="middle">
              Sperrfläche (6.24)
            </text>
            {/* Slow truck on bottom lane */}
            <g
              style={{
                transform: `translate(${truckX}px, 147px)`,
                transition: 'transform 950ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <rect x="-26" y="-12" width="52" height="24" rx="4" fill="#64748B" stroke="#0F172A" strokeWidth="1.5" />
              <rect x="14" y="-10" width="10" height="20" rx="2" fill="#CBD5E1" />
            </g>
            {/* Blue overtaking car */}
            <Car x={bluePos.x} y={bluePos.y} rot={bluePos.rot} color="#2563EB" highlight={step === 0} />
            {/* Red priority cross car */}
            <Car x={352} y={crossRedY} rot={180} color="#DC2626" highlight={step === 2} />
          </svg>
        );
      }

      case 'traffic-lights': {
        // Vertical + horizontal intersection with traffic light & police officer in step 2
        const bluePos =
          step === 0
            ? { x: 222, y: 192, rot: 0 }
            : step === 1
              ? { x: 215, y: 138, rot: -25 }
              : { x: 112, y: 100, rot: -90 };
        const redPos =
          step === 0
            ? { x: 178, y: 50, rot: 180 }
            : step === 1
              ? { x: 178, y: 182, rot: 180 }
              : { x: 178, y: 52, rot: 180 };
        const horizGreenCar =
          step <= 1
            ? { x: 64, y: 142, rot: 90 }
            : { x: 300, y: 142, rot: 90 };
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#E2E8F0" className="dark:fill-slate-800" />
            {/* Roads */}
            <rect x="155" y="0" width="90" height="240" fill="#334155" />
            <rect x="0" y="80" width="400" height="80" fill="#334155" />
            {/* Stop line (Haltelinie 6.10) */}
            <line x1="202" y1="164" x2="243" y2="164" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="157" y1="76" x2="198" y2="76" stroke="#FFFFFF" strokeWidth="4" />
            {/* Yellow pedestrian crossing on left arm */}
            <g fill="#FACC15">
              <rect x="132" y="86" width="14" height="6" />
              <rect x="132" y="98" width="14" height="6" />
              <rect x="132" y="110" width="14" height="6" />
              <rect x="132" y="122" width="14" height="6" />
              <rect x="132" y="134" width="14" height="6" />
              <rect x="132" y="146" width="14" height="6" />
            </g>
            {/* Traffic light box on bottom-right corner */}
            <rect x="260" y="170" width="24" height="58" rx="5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="272" cy="183" r="6" fill={step === 0 ? '#EF4444' : '#334155'} />
            <circle cx="272" cy="199" r="6" fill={step === 0 ? '#F59E0B' : '#334155'} />
            <circle cx="272" cy="215" r="6" fill={step === 1 ? '#22C55E' : '#334155'} />
            {/* Police Officer in center on Step 2 (arms horizontal = parallel horizontal traffic GO!) */}
            {step === 2 && (
              <g transform="translate(200,120)">
                <circle cx="0" cy="0" r="14" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
                <line x1="-26" y1="0" x2="26" y2="0" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
                <circle cx="0" cy="0" r="5" fill="#FFFFFF" />
              </g>
            )}
            {/* Cars */}
            <Car x={bluePos.x} y={bluePos.y} rot={bluePos.rot} color="#2563EB" highlight={step === 1} />
            <Car x={redPos.x} y={redPos.y} rot={redPos.rot} color="#DC2626" highlight={step === 1} />
            <Car x={horizGreenCar.x} y={horizGreenCar.y} rot={horizGreenCar.rot} color="#16A34A" highlight={step === 2} />
          </svg>
        );
      }
    }
  };

  const activePhase = scenario.phases[step];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{scenario.title[lang]}</h3>
          {!compact && (
            <p className="text-xs text-slate-500 dark:text-slate-400">{scenario.subtitle[lang]}</p>
          )}
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {scenario.legalRef}
        </span>
      </div>

      {/* Animated SVG Canvas */}
      <div className="relative aspect-[5/3] w-full bg-slate-100 dark:bg-slate-950">
        {renderSvgScene()}
        <div className="absolute top-3 left-3 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
          {activePhase.ruleTag[lang]}
        </div>
        <div className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-xs dark:bg-slate-900/90 dark:text-slate-200">
          {t.step} {step + 1} {t.of} {total}
        </div>
      </div>

      {/* Controls & Phase Description */}
      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-red-700 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? t.pause : t.play}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(0);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.restart}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setPlaying(false);
                setStep((s) => Math.max(0, s - 1));
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              {t.prevStep}
            </button>
            <button
              type="button"
              disabled={step === total - 1}
              onClick={() => {
                setPlaying(false);
                setStep((s) => Math.min(total - 1, s + 1));
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              {t.nextStep}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step dots */}
        <div className="flex gap-1.5">
          {scenario.phases.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(idx);
              }}
              aria-label={`${t.step} ${idx + 1}`}
              className={`h-1.5 flex-1 rounded-full transition-all cursor-pointer ${
                idx === step
                  ? 'bg-red-600'
                  : idx < step
                    ? 'bg-red-300 dark:bg-red-900'
                    : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Active phase caption */}
        <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
          <p className="text-sm font-bold text-slate-900 dark:text-white">{activePhase.title[lang]}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {activePhase.description[lang]}
          </p>
        </div>

        {/* Clean v2 video slot hook */}
        {!compact && (
          <div className="flex items-start gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-3 py-2 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/30 dark:text-slate-400">
            <Film className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
            <div>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {t.videoPlaceholderBadge}:{' '}
              </span>
              {scenario.videoSlotNote[lang]}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
