import React from 'react';
import type { SignId } from '../types';

interface SwissSignSvgProps {
  signId: SignId;
  className?: string;
}

const RED = '#D62828';
const BLUE = '#0052A5';
const GREEN = '#008754';
const YELLOW = '#FFD100';
const INK = '#111827';
const WHITE = '#FFFFFF';

const TriangleFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <path
      d="M50 8 L93 84 Q96 90 89 90 L11 90 Q4 90 7 84 Z"
      fill={RED}
      stroke={RED}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M50 22 L82 80 L18 80 Z" fill={WHITE} strokeLinejoin="round" />
    {children}
  </>
);

const ProhibCircle: React.FC<{ children?: React.ReactNode; fill?: string }> = ({
  children,
  fill = WHITE,
}) => (
  <>
    <circle cx="50" cy="50" r="44" fill={fill} stroke={RED} strokeWidth="10" />
    {children}
  </>
);

const BlueCircle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <circle cx="50" cy="50" r="45" fill={BLUE} stroke={WHITE} strokeWidth="2.5" />
    {children}
  </>
);

const RectSign: React.FC<{
  bg: string;
  border?: string;
  children: React.ReactNode;
}> = ({ bg, border = WHITE, children }) => (
  <>
    <rect x="8" y="8" width="84" height="84" rx="8" fill={bg} stroke={border} strokeWidth="3" />
    <rect x="12" y="12" width="76" height="76" rx="5" fill="none" stroke={border} strokeWidth="1.5" opacity="0.9" />
    {children}
  </>
);

export const SwissSignSvg: React.FC<SwissSignSvgProps> = ({ signId, className = 'w-20 h-20' }) => {
  const renderSign = () => {
    switch (signId) {
      // === WARNING SIGNS (Gefahrensignale) & SSV 3.06 ===
      case 'warning-intersection':
        return (
          <TriangleFrame>
            <path d="M36 48 L64 74 M64 48 L36 74" stroke={INK} strokeWidth="7" strokeLinecap="butt" />
          </TriangleFrame>
        );
      case 'warning-pedestrian':
        return (
          <TriangleFrame>
            <circle cx="51" cy="43" r="4.5" fill={INK} />
            <path
              d="M50 49 L48 61 L42 74 M50 51 L57 57 M49 52 L42 58 M50 61 L57 74"
              stroke={INK}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <g fill={INK}>
              <rect x="28" y="75" width="7" height="3" />
              <rect x="40" y="75" width="7" height="3" />
              <rect x="53" y="75" width="7" height="3" />
              <rect x="65" y="75" width="7" height="3" />
            </g>
          </TriangleFrame>
        );
      case 'warning-children':
        return (
          <TriangleFrame>
            <circle cx="43" cy="45" r="4" fill={INK} />
            <path d="M43 50 L43 63 L38 75 M43 63 L48 75 M36 56 L51 54" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="58" cy="50" r="3.5" fill={INK} />
            <path d="M58 55 L58 65 L54 75 M58 65 L63 75 M51 58 L64 60" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          </TriangleFrame>
        );
      case 'warning-cyclists':
        return (
          <TriangleFrame>
            <circle cx="38" cy="69" r="7" fill="none" stroke={INK} strokeWidth="3" />
            <circle cx="62" cy="69" r="7" fill="none" stroke={INK} strokeWidth="3" />
            <path d="M38 69 L48 58 L62 69 M48 58 L44 53 M55 56 L62 69" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <circle cx="51" cy="44" r="3.5" fill={INK} />
            <path d="M50 49 L45 58 L55 62" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
          </TriangleFrame>
        );
      case 'warning-curve-right':
        return (
          <TriangleFrame>
            <path
              d="M44 76 L44 60 Q44 52 54 46 L59 43"
              fill="none"
              stroke={INK}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <polygon points="65,40 53,38 58,49" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-slippery':
        return (
          <TriangleFrame>
            <rect x="38" y="46" width="24" height="11" rx="3" fill={INK} />
            <rect x="42" y="40" width="16" height="7" rx="2" fill={INK} />
            <path d="M40 60 C34 65 44 70 37 76" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M60 60 C66 65 56 70 63 76" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </TriangleFrame>
        );
      case 'warning-steep-descent':
        return (
          <TriangleFrame>
            <polygon points="22,55 76,77 22,77" fill={INK} />
            {/* Small Swiss car silhouette descending slope */}
            <g transform="translate(51,57) rotate(22)">
              <rect x="-8" y="-5" width="16" height="5" rx="1.5" fill={INK} />
              <rect x="-5" y="-8.5" width="10" height="4" rx="1" fill={INK} />
              <circle cx="-4.5" cy="1" r="2" fill={INK} />
              <circle cx="4.5" cy="1" r="2" fill={INK} />
            </g>
            <text x="36" y="73" fontSize="11" fontWeight="900" fill={WHITE} textAnchor="middle">
              10%
            </text>
          </TriangleFrame>
        );
      case 'warning-tram':
        return (
          <TriangleFrame>
            <rect x="39" y="47" width="22" height="23" rx="3" fill={INK} />
            <rect x="43" y="51" width="14" height="9" rx="1.5" fill={WHITE} />
            <circle cx="44" cy="65" r="2" fill={WHITE} />
            <circle cx="56" cy="65" r="2" fill={WHITE} />
            <path d="M50 47 L50 38 M44 38 L56 38 M42 75 L45 71 M58 75 L55 71" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          </TriangleFrame>
        );
      case 'warning-animals':
        return (
          <TriangleFrame>
            <path
              d="M35 67 Q44 58 55 57 L64 50 L68 46 M64 50 L67 52 M42 63 L39 75 M46 63 L49 75 M56 59 L55 75 M60 58 L64 74"
              stroke={INK}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path d="M62 46 L60 40 M64 46 L66 40" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </TriangleFrame>
        );
      case 'warning-two-way':
        return (
          <TriangleFrame>
            {/* Right-hand traffic (SSV 1.26): LEFT arrow points DOWN (oncoming), RIGHT arrow points UP (your lane) */}
            <path d="M43 46 L43 70" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="43,78 36,68 50,68" fill={INK} />
            <path d="M57 74 L57 50" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="57,42 50,52 64,52" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-steep-ascent':
        return (
          <TriangleFrame>
            <polygon points="22,77 76,55 76,77" fill={INK} />
            <g transform="translate(49,57) rotate(-22)">
              <rect x="-8" y="-5" width="16" height="5" rx="1.5" fill={INK} />
              <rect x="-5" y="-8.5" width="10" height="4" rx="1" fill={INK} />
              <circle cx="-4.5" cy="1" r="2" fill={INK} />
              <circle cx="4.5" cy="1" r="2" fill={INK} />
            </g>
            <text x="63" y="73" fontSize="11" fontWeight="900" fill={WHITE} textAnchor="middle">
              12%
            </text>
          </TriangleFrame>
        );
      case 'warning-narrows':
        return (
          <TriangleFrame>
            <path d="M35 76 L35 61 L43 52 L43 41" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M65 76 L65 61 L57 52 L57 41" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </TriangleFrame>
        );
      case 'warning-uneven':
        return (
          <TriangleFrame>
            <path d="M26 75 Q37 56 46 72 Q50 76 54 72 Q63 56 74 75 Z" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-roadworks':
        return (
          <TriangleFrame>
            {/* Worker + shovel + gravel pile */}
            <circle cx="47" cy="44" r="4" fill={INK} />
            <path d="M47 49 L43 60 L38 75 M43 60 L49 75 M44 52 L54 57 M45 53 L36 60" stroke={INK} strokeWidth="3.6" strokeLinecap="round" fill="none" />
            <path d="M55 56 L62 72" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M56 76 Q64 62 73 76 Z" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-rail-barriers':
        return (
          <TriangleFrame>
            <rect x="28" y="55" width="44" height="4" fill={INK} />
            <rect x="28" y="66" width="44" height="4" fill={INK} />
            <rect x="33" y="49" width="4" height="26" fill={INK} />
            <rect x="43" y="49" width="4" height="26" fill={INK} />
            <rect x="53" y="49" width="4" height="26" fill={INK} />
            <rect x="63" y="49" width="4" height="26" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-rail-no-barriers':
        return (
          <TriangleFrame>
            {/* Classic locomotive silhouette */}
            <rect x="30" y="58" width="40" height="12" rx="2" fill={INK} />
            <rect x="54" y="49" width="14" height="12" rx="1.5" fill={INK} />
            <rect x="34" y="50" width="6" height="9" fill={INK} />
            <circle cx="38" cy="45" r="3" fill={INK} opacity="0.7" />
            <circle cx="44" cy="42" r="2.5" fill={INK} opacity="0.55" />
            <circle cx="36" cy="73" r="3.5" fill={INK} />
            <circle cx="47" cy="73" r="3.5" fill={INK} />
            <circle cx="62" cy="73" r="4" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-traffic-lights':
        return (
          <TriangleFrame>
            <rect x="42" y="39" width="16" height="36" rx="3" fill={INK} />
            <circle cx="50" cy="46" r="4" fill={RED} />
            <circle cx="50" cy="57" r="4" fill={YELLOW} />
            <circle cx="50" cy="68" r="4" fill={GREEN} />
          </TriangleFrame>
        );
      case 'warning-falling-rocks':
        return (
          <TriangleFrame>
            <polygon points="56,42 75,76 62,76 53,56" fill={INK} />
            <circle cx="46" cy="56" r="3.5" fill={INK} />
            <circle cx="41" cy="66" r="4" fill={INK} />
            <circle cx="51" cy="69" r="3" fill={INK} />
            <circle cx="34" cy="73" r="2.8" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-other-danger':
        return (
          <TriangleFrame>
            <rect x="46.5" y="39" width="7" height="23" rx="3.5" fill={INK} />
            <circle cx="50" cy="71" r="4.5" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-traffic-jam':
        return (
          <TriangleFrame>
            <rect x="39" y="45" width="22" height="7" rx="2" fill={INK} />
            <rect x="36" y="56" width="28" height="8" rx="2" fill={INK} />
            <rect x="32" y="68" width="36" height="8" rx="2" fill={INK} />
          </TriangleFrame>
        );

      // === PROHIBITION SIGNS (Verbote / Beschränkungen) ===
      case 'prohib-no-entry':
        return (
          <>
            <circle cx="50" cy="50" r="45" fill={RED} />
            <rect x="18" y="42" width="64" height="16" rx="2" fill={WHITE} />
          </>
        );
      case 'prohib-all-vehicles':
        return <ProhibCircle />;
      case 'prohib-motor-vehicles':
        return (
          <ProhibCircle>
            {/* Car silhouette */}
            <rect x="28" y="46" width="44" height="14" rx="4" fill={INK} />
            <path d="M35 46 L40 34 L60 34 L65 46 Z" fill={INK} />
            <rect x="41" y="37" width="18" height="7" rx="1.5" fill={WHITE} />
            <circle cx="37" cy="62" r="5" fill={INK} />
            <circle cx="63" cy="62" r="5" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-cars-and-motos':
        return (
          <ProhibCircle>
            {/* Car on top */}
            <rect x="34" y="32" width="32" height="10" rx="2.5" fill={INK} />
            <path d="M39 32 L43 24 L57 24 L61 32 Z" fill={INK} />
            <circle cx="40" cy="43" r="3" fill={INK} />
            <circle cx="60" cy="43" r="3" fill={INK} />
            {/* Motorcycle below */}
            <circle cx="38" cy="69" r="6.5" fill="none" stroke={INK} strokeWidth="3.2" />
            <circle cx="62" cy="69" r="6.5" fill="none" stroke={INK} strokeWidth="3.2" />
            <path d="M38 69 L48 58 L58 58 L62 69 M46 53 L54 53" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="51" cy="52" r="3" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-no-motorcycles':
        return (
          <ProhibCircle>
            <circle cx="33" cy="62" r="9.5" fill="none" stroke={INK} strokeWidth="4" />
            <circle cx="67" cy="62" r="9.5" fill="none" stroke={INK} strokeWidth="4" />
            <path d="M33 62 L46 47 L60 47 L67 62 M43 43 L56 43 L51 58 L38 58" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="53" cy="36" r="4.5" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-no-bicycles':
        return (
          <ProhibCircle>
            <circle cx="33" cy="61" r="10.5" fill="none" stroke={INK} strokeWidth="3.5" />
            <circle cx="67" cy="61" r="10.5" fill="none" stroke={INK} strokeWidth="3.5" />
            <path d="M33 61 L46 44 L61 44 L67 61 M46 44 L51 61 L33 61 M43 39 L51 39 M58 39 L65 39" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </ProhibCircle>
        );
      case 'prohib-no-trucks':
        return (
          <ProhibCircle>
            <rect x="24" y="36" width="32" height="24" rx="2" fill={INK} />
            <path d="M58 43 L70 43 L75 51 L75 60 L58 60 Z" fill={INK} />
            <rect x="61" y="46" width="9" height="6" rx="1" fill={WHITE} />
            <circle cx="34" cy="63" r="5" fill={INK} />
            <circle cx="66" cy="63" r="5" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-no-pedestrians':
        return (
          <ProhibCircle>
            <circle cx="51" cy="30" r="5.5" fill={INK} />
            <path d="M50 38 L48 54 L39 74 M50 40 L60 51 M49 41 L39 51 M50 54 L59 74" stroke={INK} strokeWidth="5.2" strokeLinecap="round" fill="none" />
          </ProhibCircle>
        );
      case 'prohib-max-weight':
        return (
          <ProhibCircle>
            <text x="50" y="59" fontSize="26" fontWeight="900" fill={INK} textAnchor="middle">
              3.5 t
            </text>
          </ProhibCircle>
        );
      case 'prohib-max-height':
        return (
          <ProhibCircle>
            <polygon points="50,15 41,26 59,26" fill={INK} />
            <polygon points="50,85 41,74 59,74" fill={INK} />
            <text x="50" y="58" fontSize="23" fontWeight="900" fill={INK} textAnchor="middle">
              3.5 m
            </text>
          </ProhibCircle>
        );
      case 'prohib-no-left-turn':
        return (
          <ProhibCircle>
            <path d="M62 72 L62 46 Q62 38 52 38 L36 38" fill="none" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
            <polygon points="24,38 40,28 40,48" fill={INK} />
            <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="8.5" />
          </ProhibCircle>
        );
      case 'prohib-no-uturn':
        return (
          <ProhibCircle>
            <path d="M64 72 L64 42 A14 14 0 0 0 36 42 L36 58" fill="none" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
            <polygon points="36,70 26,54 46,54" fill={INK} />
            <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="8.5" />
          </ProhibCircle>
        );
      case 'prohib-no-overtaking-trucks':
        return (
          <ProhibCircle>
            {/* Left red truck */}
            <rect x="21" y="37" width="23" height="22" rx="2" fill={RED} />
            <circle cx="27" cy="61" r="3.5" fill={RED} />
            <circle cx="38" cy="61" r="3.5" fill={RED} />
            {/* Right black car */}
            <rect x="55" y="45" width="22" height="14" rx="3" fill={INK} />
            <rect x="58" y="39" width="16" height="8" rx="2" fill={INK} />
            <circle cx="60" cy="61" r="3.5" fill={INK} />
            <circle cx="72" cy="61" r="3.5" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-end-30-zone':
        return (
          <>
            <rect x="10" y="6" width="80" height="88" rx="6" fill={WHITE} stroke={INK} strokeWidth="3" />
            <text x="50" y="27" fontSize="15" fontWeight="900" fill="#64748B" textAnchor="middle" letterSpacing="1.2">
              ZONE
            </text>
            <circle cx="50" cy="61" r="23" fill={WHITE} stroke="#94A3B8" strokeWidth="5" />
            <text x="50" y="69" fontSize="22" fontWeight="800" fill="#64748B" textAnchor="middle">
              30
            </text>
            <g stroke={INK} strokeWidth="3.5" opacity="0.85">
              <line x1="16" y1="86" x2="82" y2="14" />
              <line x1="22" y1="88" x2="86" y2="20" />
              <line x1="13" y1="80" x2="76" y2="12" />
            </g>
          </>
        );
      case 'prohib-end-encounter-zone':
        return (
          <>
            <rect x="8" y="6" width="84" height="88" rx="6" fill={WHITE} stroke={INK} strokeWidth="3" />
            <text x="50" y="23" fontSize="13.5" fontWeight="900" fill="#64748B" textAnchor="middle" letterSpacing="1.2">
              ZONE
            </text>
            <rect x="14" y="28" width="72" height="60" rx="3" fill="#94A3B8" />
            <circle cx="30" cy="43" r="11" fill={WHITE} stroke="#64748B" strokeWidth="3" />
            <text x="30" y="47" fontSize="11" fontWeight="900" fill="#64748B" textAnchor="middle">
              20
            </text>
            <rect x="20" y="68" width="24" height="9" rx="2.5" fill={WHITE} opacity="0.8" />
            <circle cx="67" cy="41" r="3.8" fill={WHITE} opacity="0.8" />
            <path d="M67 46 L67 61 L62 74 M67 61 L72 74" stroke={WHITE} strokeWidth="3" opacity="0.8" />
            <g stroke={INK} strokeWidth="3.5" opacity="0.85">
              <line x1="14" y1="88" x2="84" y2="14" />
              <line x1="20" y1="89" x2="87" y2="20" />
              <line x1="11" y1="82" x2="78" y2="11" />
            </g>
          </>
        );
      case 'prohib-no-overtaking':
        return (
          <ProhibCircle>
            {/* Left red overtaking car */}
            <rect x="23" y="45" width="22" height="14" rx="3" fill={RED} />
            <rect x="26" y="39" width="16" height="8" rx="2" fill={RED} />
            <circle cx="28" cy="61" r="3.5" fill={RED} />
            <circle cx="40" cy="61" r="3.5" fill={RED} />
            {/* Right black overtaken car */}
            <rect x="55" y="45" width="22" height="14" rx="3" fill={INK} />
            <rect x="58" y="39" width="16" height="8" rx="2" fill={INK} />
            <circle cx="60" cy="61" r="3.5" fill={INK} />
            <circle cx="72" cy="61" r="3.5" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-speed-50':
        return (
          <ProhibCircle>
            <text x="50" y="63" fontSize="37" fontWeight="800" fill={INK} textAnchor="middle">
              50
            </text>
          </ProhibCircle>
        );
      case 'prohib-speed-30-zone':
        return (
          <>
            <rect x="10" y="6" width="80" height="88" rx="6" fill={WHITE} stroke={INK} strokeWidth="3" />
            {/* Official Swiss SSV 2.59.1 puts ZONE at the TOP, speed circle below */}
            <text x="50" y="27" fontSize="15" fontWeight="900" fill={INK} textAnchor="middle" letterSpacing="1.2">
              ZONE
            </text>
            <circle cx="50" cy="61" r="24" fill={WHITE} stroke={RED} strokeWidth="6" />
            <text x="50" y="69" fontSize="22" fontWeight="800" fill={INK} textAnchor="middle">
              30
            </text>
          </>
        );
      case 'prohib-no-stopping':
        return (
          <>
            <circle cx="50" cy="50" r="44" fill={BLUE} stroke={RED} strokeWidth="10" />
            <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="9" />
            <line x1="78" y1="22" x2="22" y2="78" stroke={RED} strokeWidth="9" />
          </>
        );
      case 'prohib-no-parking':
        return (
          <>
            <circle cx="50" cy="50" r="44" fill={BLUE} stroke={RED} strokeWidth="10" />
            <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="9" />
          </>
        );
      case 'prohib-end-all':
        return (
          <>
            <circle cx="50" cy="50" r="44" fill={WHITE} stroke={INK} strokeWidth="3" />
            {/* Swiss SSV 2.58: 3 bold parallel diagonal black bars */}
            <g stroke={INK} strokeWidth="5.2" opacity="0.9">
              <line x1="20" y1="72" x2="72" y2="20" />
              <line x1="24" y1="76" x2="76" y2="24" />
              <line x1="28" y1="80" x2="80" y2="28" />
            </g>
          </>
        );

      // === MANDATORY SIGNS (Gebote) ===
      case 'mand-roundabout':
        return (
          <BlueCircle>
            {/* 3 symmetrical counter-clockwise curved arrows at 0°, 120°, 240° */}
            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 50 50)`}>
                <path
                  d="M 55 24 A 26 26 0 0 0 28 38"
                  fill="none"
                  stroke={WHITE}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <polygon points="24,46 23,32 35,39" fill={WHITE} />
              </g>
            ))}
          </BlueCircle>
        );
      case 'mand-right-only':
        return (
          <BlueCircle>
            <path d="M24 50 L68 50" stroke={WHITE} strokeWidth="10" strokeLinecap="round" />
            <polygon points="80,50 58,34 58,66" fill={WHITE} />
          </BlueCircle>
        );
      case 'mand-straight-only':
        return (
          <BlueCircle>
            <path d="M50 76 L50 32" stroke={WHITE} strokeWidth="10" strokeLinecap="round" />
            <polygon points="50,18 34,40 66,40" fill={WHITE} />
          </BlueCircle>
        );
      case 'mand-pass-right':
        return (
          <BlueCircle>
            <path d="M30 30 L64 64" stroke={WHITE} strokeWidth="10" strokeLinecap="round" />
            <polygon points="73,73 68,49 49,68" fill={WHITE} />
          </BlueCircle>
        );
      case 'mand-footpath':
        return (
          <BlueCircle>
            {/* Adult & child holding hands */}
            <circle cx="43" cy="30" r="5.5" fill={WHITE} />
            <path d="M43 37 L42 54 L36 74 M42 54 L49 74 M35 47 L53 45" stroke={WHITE} strokeWidth="4.6" strokeLinecap="round" fill="none" />
            <circle cx="62" cy="44" r="4.2" fill={WHITE} />
            <path d="M62 50 L62 61 L58 74 M62 61 L67 74 M54 53 L69 54" stroke={WHITE} strokeWidth="3.8" strokeLinecap="round" fill="none" />
          </BlueCircle>
        );
      case 'mand-shared-cycle-foot':
        return (
          <BlueCircle>
            {/* Swiss SSV 2.63.1: Shared cycle & footpath (bicycle top, pedestrian bottom, no vertical bar) */}
            <circle cx="38" cy="38" r="7.5" fill="none" stroke={WHITE} strokeWidth="3" />
            <circle cx="62" cy="38" r="7.5" fill="none" stroke={WHITE} strokeWidth="3" />
            <path d="M38 38 L47 26 L58 26 L62 38 M47 26 L51 38 L38 38" fill="none" stroke={WHITE} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="50" cy="54" r="4" fill={WHITE} />
            <path d="M50 59 L49 69 L44 80 M49 69 L55 80 M42 64 L58 64" stroke={WHITE} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </BlueCircle>
        );
      case 'mand-straight-or-right':
        return (
          <BlueCircle>
            <path d="M40 76 L40 28" stroke={WHITE} strokeWidth="8.5" strokeLinecap="round" />
            <polygon points="40,18 28,34 52,34" fill={WHITE} />
            <path d="M40 54 L66 54" stroke={WHITE} strokeWidth="8.5" strokeLinecap="round" />
            <polygon points="78,54 62,42 62,66" fill={WHITE} />
          </BlueCircle>
        );
      case 'mand-cycle-path':
        return (
          <BlueCircle>
            <circle cx="33" cy="60" r="11" fill="none" stroke={WHITE} strokeWidth="4" />
            <circle cx="67" cy="60" r="11" fill="none" stroke={WHITE} strokeWidth="4" />
            <path
              d="M33 60 L47 43 L62 43 L67 60 M47 43 L52 60 L33 60 M44 37 L53 37 M59 38 L66 38"
              fill="none"
              stroke={WHITE}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </BlueCircle>
        );
      case 'mand-snow-chains':
        return (
          <BlueCircle>
            <circle cx="50" cy="50" r="24" fill="none" stroke={WHITE} strokeWidth="9" />
            <circle cx="50" cy="50" r="10" fill={WHITE} />
            <g stroke={BLUE} strokeWidth="3.5" strokeLinecap="round">
              <line x1="50" y1="22" x2="50" y2="32" />
              <line x1="50" y1="68" x2="50" y2="78" />
              <line x1="22" y1="50" x2="32" y2="50" />
              <line x1="68" y1="50" x2="78" y2="50" />
              <line x1="30" y1="30" x2="37" y2="37" />
              <line x1="63" y1="63" x2="70" y2="70" />
              <line x1="70" y1="30" x2="63" y2="37" />
              <line x1="37" y1="63" x2="30" y2="70" />
            </g>
          </BlueCircle>
        );
      case 'mand-minimum-speed':
        return (
          <BlueCircle>
            <text x="50" y="63" fontSize="36" fontWeight="800" fill={WHITE} textAnchor="middle">
              60
            </text>
          </BlueCircle>
        );

      // === PRIORITY SIGNS (Vortritt) ===
      case 'prio-give-way':
        return (
          <>
            <path
              d="M11 14 L89 14 Q96 14 93 20 L50 92 L7 20 Q4 14 11 14 Z"
              fill={RED}
              stroke={RED}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M22 24 L78 24 L50 72 Z" fill={WHITE} />
          </>
        );
      case 'prio-stop':
        return (
          <>
            <polygon
              points="32,8 68,8 92,32 92,68 68,92 32,92 8,68 8,32"
              fill={RED}
              stroke={WHITE}
              strokeWidth="3.5"
            />
            <text x="50" y="60" fontSize="26" fontWeight="900" fill={WHITE} textAnchor="middle" letterSpacing="1">
              STOP
            </text>
          </>
        );
      case 'prio-main-road':
        return (
          <>
            <polygon points="50,6 94,50 50,94 6,50" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <polygon points="50,18 82,50 50,82 18,50" fill={YELLOW} stroke={INK} strokeWidth="2" />
          </>
        );
      case 'prio-end-main-road':
        return (
          <>
            <polygon points="50,6 94,50 50,94 6,50" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <polygon points="50,18 82,50 50,82 18,50" fill={YELLOW} stroke={INK} strokeWidth="2" />
            <g stroke={INK} strokeWidth="3.2">
              <line x1="27" y1="67" x2="67" y2="27" />
              <line x1="33" y1="73" x2="73" y2="33" />
              <line x1="30" y1="70" x2="70" y2="30" />
            </g>
          </>
        );
      case 'prio-subordinate-intersection':
        return (
          <TriangleFrame>
            {/* Thick vertical priority arrow crossed by thin subordinate side road */}
            <path d="M50 76 L50 45" stroke={INK} strokeWidth="7.5" strokeLinecap="butt" />
            <polygon points="50,35 41,49 59,49" fill={INK} />
            <line x1="34" y1="60" x2="66" y2="60" stroke={INK} strokeWidth="4.2" />
          </TriangleFrame>
        );
      case 'prio-st-andrews-cross':
        return (
          <>
            {/* Official Swiss SSV 3.22: solid WHITE center cross with RED outer tips at all 4 ends */}
            <g strokeLinecap="butt">
              <line x1="14" y1="20" x2="86" y2="80" stroke={RED} strokeWidth="15" />
              <line x1="86" y1="20" x2="14" y2="80" stroke={RED} strokeWidth="15" />
              <line x1="28" y1="31.7" x2="72" y2="68.3" stroke={WHITE} strokeWidth="11.5" />
              <line x1="72" y1="31.7" x2="28" y2="68.3" stroke={WHITE} strokeWidth="11.5" />
            </g>
          </>
        );
      case 'prio-oncoming':
        return (
          <ProhibCircle>
            {/* Swiss SSV 3.09 (right-hand traffic): LEFT arrow BLACK going DOWN (oncoming priority), RIGHT arrow RED going UP (you yield) */}
            <path d="M37 28 L37 64" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="37,76 27,61 47,61" fill={INK} />
            <path d="M63 72 L63 36" stroke={RED} strokeWidth="7" strokeLinecap="round" />
            <polygon points="63,24 53,39 73,39" fill={RED} />
          </ProhibCircle>
        );
      case 'prio-over-oncoming':
        return (
          <RectSign bg={BLUE}>
            {/* Left arrow going DOWN (red - oncoming yields) */}
            <path d="M35 28 L35 62" stroke={RED} strokeWidth="7" strokeLinecap="round" />
            <polygon points="35,74 25,58 45,58" fill={RED} />
            {/* Right arrow going UP (white - you have priority) */}
            <path d="M64 74 L64 36" stroke={WHITE} strokeWidth="8" strokeLinecap="round" />
            <polygon points="64,22 52,40 76,40" fill={WHITE} />
          </RectSign>
        );

      // === INFORMATION & MOTORWAY SIGNS (Hinweise) ===
      case 'info-autobahn':
        return (
          <RectSign bg={GREEN}>
            {/* Two carriageways */}
            <polygon points="24,80 41,24 46,24 39,80" fill={WHITE} />
            <polygon points="76,80 59,24 54,24 61,80" fill={WHITE} />
            {/* Bridge overpass */}
            <rect x="20" y="42" width="60" height="8" fill={WHITE} />
            <rect x="20" y="38" width="60" height="3" fill={GREEN} />
          </RectSign>
        );
      case 'info-end-autobahn':
        return (
          <RectSign bg={GREEN}>
            <polygon points="24,80 41,24 46,24 39,80" fill={WHITE} />
            <polygon points="76,80 59,24 54,24 61,80" fill={WHITE} />
            <rect x="20" y="42" width="60" height="8" fill={WHITE} />
            <rect x="20" y="38" width="60" height="3" fill={GREEN} />
            <line x1="16" y1="84" x2="84" y2="16" stroke={RED} strokeWidth="10" />
          </RectSign>
        );
      case 'info-autostrasse':
        return (
          <RectSign bg={GREEN}>
            {/* White front-view car on Swiss green sign */}
            <rect x="26" y="45" width="48" height="20" rx="5" fill={WHITE} />
            <path d="M33 45 L38 30 L62 30 L67 45 Z" fill={WHITE} />
            <rect x="38" y="34" width="24" height="10" rx="2" fill={GREEN} />
            <circle cx="35" cy="55" r="3.5" fill={GREEN} />
            <circle cx="65" cy="55" r="3.5" fill={GREEN} />
            <rect x="31" y="65" width="8" height="8" rx="2" fill={WHITE} />
            <rect x="61" y="65" width="8" height="8" rx="2" fill={WHITE} />
          </RectSign>
        );
      case 'info-end-autostrasse':
        return (
          <RectSign bg={GREEN}>
            <rect x="26" y="45" width="48" height="20" rx="5" fill={WHITE} />
            <path d="M33 45 L38 30 L62 30 L67 45 Z" fill={WHITE} />
            <rect x="38" y="34" width="24" height="10" rx="2" fill={GREEN} />
            <circle cx="35" cy="55" r="3.5" fill={GREEN} />
            <circle cx="65" cy="55" r="3.5" fill={GREEN} />
            <rect x="31" y="65" width="8" height="8" rx="2" fill={WHITE} />
            <rect x="61" y="65" width="8" height="8" rx="2" fill={WHITE} />
            <line x1="16" y1="84" x2="84" y2="16" stroke={RED} strokeWidth="10" />
          </RectSign>
        );
      case 'info-pedestrian-crossing':
        return (
          <RectSign bg={BLUE}>
            <polygon points="50,18 82,78 18,78" fill={WHITE} />
            <circle cx="50" cy="40" r="4.5" fill={INK} />
            <path
              d="M50 46 L48 58 L42 70 M50 48 L57 54 M49 49 L42 55 M50 58 L57 70"
              stroke={INK}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <g fill={INK}>
              <rect x="27" y="72" width="7" height="3" />
              <rect x="40" y="72" width="7" height="3" />
              <rect x="53" y="72" width="7" height="3" />
              <rect x="66" y="72" width="7" height="3" />
            </g>
          </RectSign>
        );
      case 'info-one-way':
        return (
          <RectSign bg={BLUE}>
            <path d="M50 78 L50 34" stroke={WHITE} strokeWidth="12" strokeLinecap="round" />
            <polygon points="50,18 32,42 68,42" fill={WHITE} />
          </RectSign>
        );
      case 'info-mountain-post':
        return (
          <RectSign bg={BLUE}>
            {/* Swiss Yellow Post Horn */}
            <circle cx="50" cy="52" r="14" fill="none" stroke={YELLOW} strokeWidth="6" />
            <path d="M22 44 L44 44 M56 44 L76 34 L76 54 L56 44 Z" fill={YELLOW} stroke={YELLOW} strokeWidth="4" strokeLinejoin="round" />
            <circle cx="22" cy="44" r="3.5" fill={YELLOW} />
          </RectSign>
        );
      case 'info-encounter-zone':
        return (
          <>
            {/* Official Swiss SSV 2.59.5: White outer frame, ZONE at top, large BLUE inner panel with white pictograms + red-bordered 20 */}
            <rect x="8" y="6" width="84" height="88" rx="6" fill={WHITE} stroke={INK} strokeWidth="3" />
            <text x="50" y="23" fontSize="13.5" fontWeight="900" fill={INK} textAnchor="middle" letterSpacing="1.2">
              ZONE
            </text>
            <rect x="14" y="28" width="72" height="60" rx="3" fill={BLUE} />
            {/* Red-bordered 20 circle in top-left of blue panel */}
            <circle cx="30" cy="43" r="11.5" fill={WHITE} stroke={RED} strokeWidth="3.2" />
            <text x="30" y="47" fontSize="11" fontWeight="900" fill={INK} textAnchor="middle">
              20
            </text>
            {/* White pedestrian figure on right */}
            <circle cx="67" cy="41" r="3.8" fill={WHITE} />
            <path
              d="M67 46 L67 61 L62 74 M67 61 L72 74 M61 52 L73 51"
              stroke={WHITE}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* White child / ball & car silhouettes */}
            <circle cx="53" cy="57" r="2.8" fill={WHITE} />
            <path d="M53 61 L53 70 L50 76 M53 70 L56 76" stroke={WHITE} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="20" y="68" width="24" height="9" rx="2.5" fill={WHITE} />
            <rect x="24" y="62" width="16" height="6.5" rx="2" fill={WHITE} />
          </>
        );
      case 'info-tunnel':
        return (
          <RectSign bg={BLUE}>
            <rect x="20" y="22" width="60" height="56" rx="4" fill={WHITE} />
            <path d="M30 78 L30 48 A20 20 0 0 1 70 48 L70 78 Z" fill={INK} />
            <polygon points="44,78 48,54 52,54 56,78" fill={WHITE} />
          </RectSign>
        );
      case 'info-blue-zone':
        return (
          <RectSign bg={BLUE}>
            {/* Official Swiss SSV 4.18: White P + recognizable Swiss parking disc pictogram */}
            <text x="35" y="61" fontSize="42" fontWeight="900" fill={WHITE} textAnchor="middle">
              P
            </text>
            {/* Parking disc card icon on right/bottom */}
            <rect x="52" y="45" width="27" height="33" rx="3" fill={WHITE} />
            <rect x="55" y="49" width="21" height="10" rx="1.5" fill={BLUE} />
            <polygon points="65.5,58 62.5,51 68.5,51" fill={WHITE} />
            <circle cx="65.5" cy="68" r="6" fill="none" stroke={BLUE} strokeWidth="2.5" />
          </RectSign>
        );
      case 'info-dead-end':
        return (
          <RectSign bg={BLUE}>
            <rect x="44" y="34" width="12" height="46" fill={WHITE} />
            <rect x="30" y="22" width="40" height="12" rx="2" fill={RED} stroke={WHITE} strokeWidth="2" />
          </RectSign>
        );
      case 'info-breakdown-bay':
        return (
          <RectSign bg={BLUE}>
            {/* Official Swiss SSV 4.16: Blue square with prominent white P and emergency lay-by recess icon */}
            <text x="42" y="61" fontSize="42" fontWeight="900" fill={WHITE} textAnchor="middle">
              P
            </text>
            {/* Breakdown bay lay-by diagram on right */}
            <path
              d="M66 24 L66 36 L76 44 L76 62 L66 70 L66 78"
              fill="none"
              stroke={WHITE}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="24" y="69" width="32" height="5" rx="2" fill={WHITE} opacity="0.85" />
          </RectSign>
        );
      case 'info-parking':
        return (
          <RectSign bg={BLUE}>
            <text x="50" y="68" fontSize="56" fontWeight="900" fill={WHITE} textAnchor="middle">
              P
            </text>
          </RectSign>
        );
      case 'info-village-main':
        return (
          <>
            <rect x="6" y="25" width="88" height="50" rx="6" fill={BLUE} stroke={WHITE} strokeWidth="3" />
            <rect x="10" y="29" width="80" height="42" rx="4" fill="none" stroke={WHITE} strokeWidth="1.5" />
            <text x="50" y="58" fontSize="24" fontWeight="800" fill={WHITE} textAnchor="middle">
              Bern
            </text>
          </>
        );
      case 'info-village-secondary':
        return (
          <>
            <rect x="6" y="25" width="88" height="50" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <text x="50" y="57" fontSize="20" fontWeight="800" fill={INK} textAnchor="middle">
              Wengen
            </text>
          </>
        );
      case 'info-lane-reduction':
        return (
          <>
            {/* Official Swiss SSV 4.77: WHITE rectangle with BLACK border and BLACK arrows */}
            <rect x="10" y="8" width="80" height="84" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            {/* Right continuing lane arrow */}
            <path d="M62 78 L62 32" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="62,20 52,35 72,35" fill={INK} />
            {/* Left ending lane curving into right */}
            <path d="M34 78 L34 54 Q34 44 50 38" fill="none" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
            <polygon points="56,36 43,32 47,45" fill={INK} />
          </>
        );
      case 'supp-bending-priority':
        return (
          <>
            {/* Swiss SSV 5.09: Bending priority road (thick line bends right, thin lines straight & left) */}
            <rect x="10" y="10" width="80" height="80" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <line x1="50" y1="22" x2="50" y2="50" stroke={INK} strokeWidth="4.5" />
            <line x1="22" y1="50" x2="50" y2="50" stroke={INK} strokeWidth="4.5" />
            <path d="M50 80 L50 50 L80 50" fill="none" stroke={INK} strokeWidth="12" strokeLinejoin="miter" />
          </>
        );
      case 'supp-bike-right-on-red':
        return (
          <>
            {/* Swiss SSV 5.18: Black plaque with yellow bicycle and right arrow */}
            <rect x="10" y="10" width="80" height="80" rx="6" fill={INK} stroke={WHITE} strokeWidth="2.5" />
            <circle cx="34" cy="43" r="8.5" fill="none" stroke={YELLOW} strokeWidth="3.2" />
            <circle cx="64" cy="43" r="8.5" fill="none" stroke={YELLOW} strokeWidth="3.2" />
            <path d="M34 43 L46 30 L59 30 L64 43 M46 30 L49 43 L34 43" fill="none" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />
            <path d="M30 68 L64 68" stroke={YELLOW} strokeWidth="6" strokeLinecap="round" />
            <polygon points="76,68 60,58 60,78" fill={YELLOW} />
          </>
        );

      // === COMPLETE COVERAGE SIGNS (33 Official SSV Additions) ===
      case 'warning-curve-left':
        return (
          <TriangleFrame>
            <path d="M56 76 L56 60 Q56 52 46 46 L41 43" fill="none" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
            <polygon points="35,40 47,38 42,49" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-double-curve-right':
        return (
          <TriangleFrame>
            <path d="M44 76 L44 67 Q44 61 54 57 Q60 54 56 47 L52 42" fill="none" stroke={INK} strokeWidth="5.8" strokeLinecap="round" />
            <polygon points="48,37 59,41 49,49" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-narrows-right':
        return (
          <TriangleFrame>
            <path d="M41 76 L41 44" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M62 76 L62 63 L55 54 L55 44" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </TriangleFrame>
        );
      case 'warning-gravel':
        return (
          <TriangleFrame>
            {/* Car rear tilted on right + flying gravel specks to left */}
            <rect x="48" y="54" width="22" height="12" rx="3" fill={INK} />
            <rect x="52" y="48" width="14" height="7" rx="2" fill={INK} />
            <rect x="50" y="66" width="5" height="6" rx="1" fill={INK} />
            <rect x="63" y="66" width="5" height="6" rx="1" fill={INK} />
            <circle cx="42" cy="70" r="2.2" fill={INK} />
            <circle cx="37" cy="65" r="2" fill={INK} />
            <circle cx="43" cy="61" r="1.8" fill={INK} />
            <circle cx="34" cy="58" r="2" fill={INK} />
            <circle cx="40" cy="53" r="1.8" fill={INK} />
          </TriangleFrame>
        );
      case 'warning-rail-markers':
        return (
          <>
            {/* Classic right-roadside 3-bar railway approach marker (stripes slope down toward carriageway!) */}
            <rect x="30" y="8" width="40" height="84" rx="4" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <polygon points="68,18 32,34 32,44 68,28" fill={RED} />
            <polygon points="68,40 32,56 32,66 68,50" fill={RED} />
            <polygon points="68,62 32,78 32,88 68,72" fill={RED} />
          </>
        );
      case 'warning-livestock':
        return (
          <TriangleFrame>
            {/* Stylized cow silhouette (SSV 1.25) */}
            <rect x="38" y="55" width="24" height="11" rx="3" fill={INK} />
            <path d="M38 56 L32 52 L30 57 L36 61 Z" fill={INK} />
            <path d="M33 52 L31 48 M36 52 L36 48" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M40 66 L39 76 M45 66 L45 76 M55 66 L55 76 M60 66 L61 76" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M62 57 L66 64" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </TriangleFrame>
        );
      case 'warning-aircraft':
        return (
          <TriangleFrame>
            {/* Airplane banking diagonally (SSV 1.28) */}
            <g transform="translate(50,62) rotate(-25)">
              <path d="M-16 0 L15 0 M-2 -14 L3 0 L-2 14 M-13 -6 L-9 0 L-13 6" stroke={INK} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
          </TriangleFrame>
        );
      case 'warning-crosswind':
        return (
          <TriangleFrame>
            {/* Pole + striped windsock (SSV 1.29) */}
            <line x1="36" y1="42" x2="36" y2="77" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="37,44 66,49 64,57 37,56" fill={RED} stroke={INK} strokeWidth="1.5" />
            <rect x="44" y="46" width="5" height="9" fill={WHITE} />
            <rect x="54" y="48" width="5" height="8" fill={WHITE} />
          </TriangleFrame>
        );
      case 'prohib-no-mopeds':
        return (
          <ProhibCircle>
            <circle cx="34" cy="60" r="8" fill="none" stroke={INK} strokeWidth="3.5" />
            <circle cx="66" cy="60" r="8" fill="none" stroke={INK} strokeWidth="3.5" />
            <path d="M34 60 L46 47 L60 47 L66 60 M46 47 L42 39 L49 39 M55 47 L59 38" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            <rect x="43" y="54" width="12" height="6" rx="2" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-no-trailers':
        return (
          <ProhibCircle>
            {/* Single-axle trailer with drawbar (SSV 2.08) */}
            <rect x="38" y="37" width="32" height="19" rx="2" fill={INK} />
            <path d="M38 52 L24 52" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <circle cx="54" cy="60" r="6.5" fill={INK} />
            <circle cx="54" cy="60" r="2.5" fill={WHITE} />
          </ProhibCircle>
        );
      case 'prohib-water-pollutants':
        return (
          <ProhibCircle>
            {/* Orange tank truck above blue water waves (SSV 2.11) */}
            <rect x="32" y="30" width="36" height="18" rx="4" fill="#F97316" stroke={INK} strokeWidth="2.5" />
            <rect x="36" y="48" width="28" height="6" fill={INK} />
            <rect x="38" y="54" width="6" height="5" fill={INK} />
            <rect x="56" y="54" width="6" height="5" fill={INK} />
            <path d="M24 66 Q32 61 40 66 T56 66 T76 66" fill="none" stroke={BLUE} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M26 73 Q34 68 42 73 T58 73 T74 73" fill="none" stroke={BLUE} strokeWidth="3.5" strokeLinecap="round" />
          </ProhibCircle>
        );
      case 'prohib-max-axle-weight':
        return (
          <ProhibCircle>
            <text x="50" y="50" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>
              2 t
            </text>
            <line x1="30" y1="64" x2="70" y2="64" stroke={INK} strokeWidth="4" />
            <rect x="27" y="56" width="7" height="15" rx="2" fill={INK} />
            <rect x="66" y="56" width="7" height="15" rx="2" fill={INK} />
          </ProhibCircle>
        );
      case 'prohib-max-width':
        return (
          <ProhibCircle>
            <polygon points="14,50 25,42 25,58" fill={INK} />
            <polygon points="86,50 75,42 75,58" fill={INK} />
            <text x="50" y="57" textAnchor="middle" fontSize="20" fontWeight="900" fill={INK}>
              2.0 m
            </text>
          </ProhibCircle>
        );
      case 'prohib-max-length':
        return (
          <ProhibCircle>
            <rect x="24" y="34" width="38" height="16" rx="2" fill={INK} />
            <path d="M62 39 L73 39 L76 45 L76 50 L62 50 Z" fill={INK} />
            <circle cx="33" cy="52" r="4.2" fill={INK} />
            <circle cx="67" cy="52" r="4.2" fill={INK} />
            <text x="50" y="72" textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>
              10 m
            </text>
          </ProhibCircle>
        );
      case 'prohib-no-right-turn':
        return (
          <ProhibCircle>
            <path d="M38 72 L38 48 Q38 38 50 38 L62 38" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="72,38 58,29 58,47" fill={INK} />
            <line x1="20" y1="20" x2="80" y2="80" stroke={RED} strokeWidth="8" />
          </ProhibCircle>
        );
      case 'prohib-end-speed-50':
        return (
          <>
            <circle cx="50" cy="50" r="44" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <text x="50" y="61" textAnchor="middle" fontSize="34" fontWeight="900" fill="#94A3B8">
              50
            </text>
            <g stroke={INK} strokeWidth="3.2">
              <line x1="21" y1="73" x2="73" y2="21" />
              <line x1="27" y1="79" x2="79" y2="27" />
              <line x1="17" y1="67" x2="67" y2="17" />
            </g>
          </>
        );
      case 'prohib-pedestrian-zone':
        return (
          <>
            {/* Official Swiss SSV 2.59.3: White rectangle, ZONE on top, blue footpath circle inside */}
            <rect x="10" y="6" width="80" height="88" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <text x="50" y="24" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK} letterSpacing="1.2">
              ZONE
            </text>
            <circle cx="50" cy="59" r="26" fill={BLUE} />
            <circle cx="44" cy="46" r="3.6" fill={WHITE} />
            <path d="M44 51 L44 63 L39 74 M44 63 L49 74 M38 57 L52 55" stroke={WHITE} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="58" cy="52" r="2.9" fill={WHITE} />
            <path d="M58 56 L58 65 L54 74 M58 65 L62 74 M52 59 L63 60" stroke={WHITE} strokeWidth="2.6" strokeLinecap="round" />
          </>
        );
      case 'mand-separated-cycle-foot':
        return (
          <BlueCircle>
            {/* Vertical separator line = SSV 2.63 separated paths */}
            <line x1="50" y1="14" x2="50" y2="86" stroke={WHITE} strokeWidth="3.5" />
            {/* Left: Bicycle */}
            <circle cx="24" cy="58" r="6.5" fill="none" stroke={WHITE} strokeWidth="2.6" />
            <circle cx="40" cy="58" r="6.5" fill="none" stroke={WHITE} strokeWidth="2.6" />
            <path d="M24 58 L31 46 L39 46 L40 58 M31 46 L33 58" fill="none" stroke={WHITE} strokeWidth="2.5" strokeLinecap="round" />
            {/* Right: Pedestrian */}
            <circle cx="67" cy="36" r="4.5" fill={WHITE} />
            <path d="M67 42 L67 57 L60 72 M67 57 L74 72 M59 49 L75 49" stroke={WHITE} strokeWidth="3.8" strokeLinecap="round" />
          </BlueCircle>
        );
      case 'mand-bus-lane':
        return (
          <BlueCircle>
            {/* Front view of Swiss bus (SSV 2.64) */}
            <rect x="30" y="25" width="40" height="44" rx="6" fill={WHITE} />
            <rect x="34" y="31" width="32" height="17" rx="2" fill={BLUE} />
            <circle cx="38" cy="58" r="3.2" fill={BLUE} />
            <circle cx="62" cy="58" r="3.2" fill={BLUE} />
            <rect x="34" y="69" width="7" height="7" rx="1.5" fill={WHITE} />
            <rect x="59" y="69" width="7" height="7" rx="1.5" fill={WHITE} />
          </BlueCircle>
        );
      case 'prio-double-st-andrews':
        return (
          <>
            {/* Double St. Andrew's Cross (SSV 3.23) — extra chevron at bottom */}
            <path d="M18 16 L82 64 M82 16 L18 64" stroke={RED} strokeWidth="14" strokeLinecap="butt" />
            <path d="M24 20.5 L76 59.5 M76 20.5 L24 59.5" stroke={WHITE} strokeWidth="7.5" strokeLinecap="butt" />
            <path d="M18 70 L50 52 L82 70" fill="none" stroke={RED} strokeWidth="12" strokeLinejoin="miter" />
            <path d="M23 67.5 L50 52 L77 67.5" fill="none" stroke={WHITE} strokeWidth="6" strokeLinejoin="miter" />
          </>
        );
      case 'info-end-mountain-post':
        return (
          <RectSign bg={BLUE}>
            {/* Yellow Swiss Posthorn crossed by red diagonal slash (SSV 4.06) */}
            <path d="M24 52 C32 45 45 48 56 44 L73 36 L73 60 L56 54 C46 53 33 58 24 52 Z" fill={YELLOW} />
            <circle cx="48" cy="58" r="9" fill="none" stroke={YELLOW} strokeWidth="4.5" />
            <line x1="16" y1="84" x2="84" y2="16" stroke={RED} strokeWidth="8.5" />
          </RectSign>
        );
      case 'info-hospital':
        return (
          <RectSign bg={BLUE}>
            {/* Official Swiss SSV 4.14 (white H) + 5.56 small emergency red cross badge */}
            <text x="44" y="69" textAnchor="middle" fontSize="54" fontWeight="900" fill={WHITE}>
              H
            </text>
            <rect x="65" y="20" width="16" height="16" rx="2.5" fill={WHITE} />
            <rect x="71" y="22.5" width="4" height="11" fill={RED} />
            <rect x="67.5" y="26" width="11" height="4" fill={RED} />
          </RectSign>
        );
      case 'info-paid-parking':
        return (
          <RectSign bg={BLUE}>
            <text x="42" y="64" textAnchor="middle" fontSize="48" fontWeight="900" fill={WHITE}>
              P
            </text>
            {/* Parking meter silhouette on right */}
            <rect x="65" y="34" width="11" height="16" rx="5" fill={WHITE} />
            <rect x="68" y="38" width="5" height="5" rx="1" fill={BLUE} />
            <rect x="69" y="50" width="3.5" height="22" fill={WHITE} />
          </RectSign>
        );
      case 'info-parking-garage':
        return (
          <RectSign bg={BLUE}>
            {/* Roof over white P (SSV 4.21) */}
            <path d="M22 35 L50 20 L78 35" fill="none" stroke={WHITE} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="50" y="76" textAnchor="middle" fontSize="46" fontWeight="900" fill={WHITE}>
              P
            </text>
          </RectSign>
        );
      case 'info-ev-charging':
        return (
          <RectSign bg={BLUE}>
            <text x="34" y="57" textAnchor="middle" fontSize="38" fontWeight="900" fill={WHITE}>
              P
            </text>
            {/* Official Swiss SSV 5.42 style charging station + plug cable */}
            <rect x="52" y="35" width="22" height="38" rx="3.5" fill={GREEN} stroke={WHITE} strokeWidth="2" />
            <rect x="56" y="40" width="14" height="10" rx="1.5" fill={WHITE} />
            <path d="M74 48 Q81 48 81 58 Q81 67 74 67" fill="none" stroke={WHITE} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="78" y="43" width="5" height="6" rx="1" fill={WHITE} />
            <polygon points="64,54 59,62 63,62 61,69 68,60 64,60" fill={WHITE} />
          </RectSign>
        );
      case 'info-motorway-exit':
        return (
          <>
            {/* Official Swiss GREEN motorway exit directional sign (SSV 4.62) */}
            <path d="M8 24 L74 24 L92 50 L74 76 L8 76 Z" fill={GREEN} stroke={WHITE} strokeWidth="3.5" strokeLinejoin="round" />
            <text x="45" y="47" textAnchor="middle" fontSize="14" fontWeight="900" fill={WHITE}>
              AUSFAHRT
            </text>
            <path d="M24 62 L62 62" stroke={WHITE} strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="73,62 60,55 60,69" fill={WHITE} />
          </>
        );
      case 'info-end-village-main':
        return (
          <>
            {/* Blue Swiss main-road village name crossed out with red diagonal (SSV 4.28) */}
            <rect x="6" y="24" width="88" height="52" rx="6" fill={BLUE} stroke={WHITE} strokeWidth="3.5" />
            <text x="50" y="56" textAnchor="middle" fontSize="18" fontWeight="900" fill={WHITE}>
              Luzern
            </text>
            <line x1="12" y1="74" x2="88" y2="26" stroke={RED} strokeWidth="7.5" />
          </>
        );
      case 'supp-distance':
        return (
          <>
            <rect x="10" y="24" width="80" height="52" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <text x="50" y="58" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>
              200 m
            </text>
          </>
        );
      case 'supp-length':
        return (
          <>
            <rect x="8" y="24" width="84" height="52" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <path d="M18 64 L18 38 M82 64 L82 38" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <polygon points="18,31 13,41 23,41" fill={INK} />
            <polygon points="82,31 77,41 87,41" fill={INK} />
            <text x="50" y="57" textAnchor="middle" fontSize="19" fontWeight="900" fill={INK}>
              2 km
            </text>
          </>
        );
      case 'supp-arrows-parking':
        return (
          <>
            <rect x="10" y="24" width="80" height="52" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <path d="M24 50 L76 50" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            <polygon points="15,50 28,41 28,59" fill={INK} />
            <polygon points="85,50 72,41 72,59" fill={INK} />
          </>
        );
      case 'supp-ice-snow':
        return (
          <>
            <rect x="14" y="14" width="72" height="72" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            {/* Crisp snowflake / ice crystal (SSV 5.13) */}
            <g stroke={INK} strokeWidth="4" strokeLinecap="round">
              <line x1="50" y1="24" x2="50" y2="76" />
              <line x1="27" y1="37" x2="73" y2="63" />
              <line x1="73" y1="37" x2="27" y2="63" />
            </g>
            <g stroke={INK} strokeWidth="2.8" strokeLinecap="round">
              <path d="M44 30 L50 35 L56 30 M44 70 L50 65 L56 70" fill="none" />
              <path d="M32 34 L36 41 L29 44 M68 66 L64 59 L71 56" fill="none" />
              <path d="M68 34 L64 41 L71 44 M32 66 L36 59 L29 56" fill="none" />
            </g>
          </>
        );
      case 'supp-wet-road':
        return (
          <>
            <rect x="8" y="22" width="84" height="56" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <text x="50" y="47" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>
              Bei Nässe
            </text>
            <text x="50" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
              Su bagnato
            </text>
          </>
        );
      case 'supp-delivery-exempt':
        return (
          <>
            <rect x="8" y="20" width="84" height="60" rx="6" fill={WHITE} stroke={INK} strokeWidth="3.5" />
            <text x="50" y="45" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>
              Zubringerdienst
            </text>
            <text x="50" y="63" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>
              gestattet
            </text>
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={signId}
    >
      {renderSign()}
    </svg>
  );
};
