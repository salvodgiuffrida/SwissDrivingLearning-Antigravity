export type Lang = 'en' | 'it' | 'de';

export type LocalizedText = Record<Lang, string>;

export type TopicId =
  | 'speeds'
  | 'priority'
  | 'roundabouts'
  | 'motorways'
  | 'vulnerable'
  | 'parking'
  | 'alpine'
  | 'safety'
  | 'signals'
  | 'special'
  | 'vehicle'
  | 'eco'
  | 'maneuvers';

export type SignCategory =
  | 'warning'
  | 'prohibition'
  | 'mandatory'
  | 'priority'
  | 'information'
  | 'supplementary';

export type SignId =
  // Warning (Gefahrensignale — 1.xx)
  | 'warning-intersection' // SSV 3.06 (Priority)
  | 'warning-pedestrian'
  | 'warning-children'
  | 'warning-cyclists'
  | 'warning-curve-right'
  | 'warning-curve-left'
  | 'warning-double-curve-right'
  | 'warning-slippery'
  | 'warning-steep-descent'
  | 'warning-steep-ascent'
  | 'warning-tram'
  | 'warning-animals'
  | 'warning-livestock'
  | 'warning-two-way'
  | 'warning-narrows'
  | 'warning-narrows-right'
  | 'warning-uneven'
  | 'warning-gravel'
  | 'warning-roadworks'
  | 'warning-rail-barriers'
  | 'warning-rail-no-barriers'
  | 'warning-rail-markers'
  | 'warning-traffic-lights'
  | 'warning-falling-rocks'
  | 'warning-aircraft'
  | 'warning-crosswind'
  | 'warning-other-danger'
  | 'warning-traffic-jam'
  // Prohibition & Zones (Verbote / Beschränkungen — 2.xx)
  | 'prohib-no-entry'
  | 'prohib-all-vehicles'
  | 'prohib-motor-vehicles'
  | 'prohib-cars-and-motos'
  | 'prohib-no-motorcycles'
  | 'prohib-no-mopeds'
  | 'prohib-no-bicycles'
  | 'prohib-no-trucks'
  | 'prohib-no-trailers'
  | 'prohib-water-pollutants'
  | 'prohib-no-pedestrians'
  | 'prohib-max-weight'
  | 'prohib-max-axle-weight'
  | 'prohib-max-width'
  | 'prohib-max-height'
  | 'prohib-max-length'
  | 'prohib-no-left-turn'
  | 'prohib-no-right-turn'
  | 'prohib-no-uturn'
  | 'prohib-no-overtaking'
  | 'prohib-no-overtaking-trucks'
  | 'prohib-speed-50'
  | 'prohib-end-speed-50'
  | 'prohib-speed-30-zone'
  | 'prohib-end-30-zone'
  | 'prohib-pedestrian-zone'
  | 'prohib-end-encounter-zone'
  | 'prohib-no-stopping'
  | 'prohib-no-parking'
  | 'prohib-end-all'
  // Mandatory (Gebote — 2.xx Blue)
  | 'mand-roundabout'
  | 'mand-right-only'
  | 'mand-straight-only'
  | 'mand-pass-right'
  | 'mand-straight-or-right'
  | 'mand-cycle-path'
  | 'mand-footpath'
  | 'mand-separated-cycle-foot'
  | 'mand-shared-cycle-foot'
  | 'mand-bus-lane'
  | 'mand-snow-chains'
  | 'mand-minimum-speed'
  // Priority (Vortritt — 3.xx)
  | 'prio-give-way'
  | 'prio-stop'
  | 'prio-main-road'
  | 'prio-end-main-road'
  | 'prio-subordinate-intersection'
  | 'prio-oncoming'
  | 'prio-over-oncoming'
  | 'prio-st-andrews-cross'
  | 'prio-double-st-andrews'
  // Information & Motorway (Hinweise — 4.xx)
  | 'info-autobahn'
  | 'info-end-autobahn'
  | 'info-autostrasse'
  | 'info-end-autostrasse'
  | 'info-pedestrian-crossing'
  | 'info-one-way'
  | 'info-mountain-post'
  | 'info-end-mountain-post'
  | 'info-encounter-zone'
  | 'info-tunnel'
  | 'info-hospital'
  | 'info-breakdown-bay'
  | 'info-parking'
  | 'info-blue-zone'
  | 'info-paid-parking'
  | 'info-parking-garage'
  | 'info-ev-charging'
  | 'info-motorway-exit'
  | 'info-dead-end'
  | 'info-village-main'
  | 'info-end-village-main'
  | 'info-village-secondary'
  | 'info-lane-reduction'
  // Supplementary plaques (Zusatztafeln — 5.xx)
  | 'supp-distance'
  | 'supp-length'
  | 'supp-arrows-parking'
  | 'supp-bending-priority'
  | 'supp-ice-snow'
  | 'supp-wet-road'
  | 'supp-delivery-exempt'
  | 'supp-bike-right-on-red';

export interface RoadSign {
  id: SignId;
  ssvCode: string;
  category: SignCategory;
  topic: TopicId;
  name: LocalizedText;
  summary: LocalizedText;
  rule: LocalizedText;
  tip: LocalizedText;
}

export type ScenarioId =
  | 'right-before-left'
  | 'roundabout'
  | 'tram-priority'
  | 'zipper-merge'
  | 'emergency-corridor'
  | 'mountain-pass'
  | 'road-markings'
  | 'traffic-lights';

export interface ScenarioPhase {
  title: LocalizedText;
  description: LocalizedText;
  ruleTag: LocalizedText;
}

export interface ScenarioDef {
  id: ScenarioId;
  topic: TopicId;
  title: LocalizedText;
  subtitle: LocalizedText;
  legalRef: string;
  phases: ScenarioPhase[];
  videoSlotNote: LocalizedText;
}

export interface LessonSection {
  heading: LocalizedText;
  body: LocalizedText;
  bullets?: LocalizedText[];
}

export interface TheoryLesson {
  id: TopicId;
  order: number;
  icon: string;
  legalRefs: string[];
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  sections: LessonSection[];
  swissWatchOut: LocalizedText;
  relatedSigns: SignId[];
  relatedScenario?: ScenarioId;
  videoPlanned: LocalizedText;
}

export interface QuizOption {
  id: string;
  text: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  topic: TopicId;
  points: 3;
  multiSelect: boolean;
  signId?: SignId;
  scenarioId?: ScenarioId;
  prompt: LocalizedText;
  options: QuizOption[];
  correctIds: string[];
  explanation: LocalizedText;
  legalRef: string;
}

export interface ExamResult {
  id: string;
  dateIso: string;
  totalQuestions: number;
  correctQuestions: number;
  earnedPoints: number;
  maxPoints: number;
  errorPoints: number;
  maxAllowedErrors: number;
  passed: boolean;
  durationSec: number;
}

export interface UserProgress {
  completedLessons: TopicId[];
  masteredSigns: SignId[];
  answeredCorrect: string[];
  mistakes: string[];
  bookmarks: string[];
  examHistory: ExamResult[];
  simResults?: Record<string, 'passed' | 'failed'>;
  lastStudyDate: string | null;
  streakDays: number;
  /** Sync metadata (optional for backward compatibility with existing localStorage data) */
  updatedAt?: number;
  resetAt?: number;
  simResetAt?: number;
  itemTimestamps?: Record<string, number>;
}

export interface SyncConfig {
  workerUrl: string;
  syncKey: string;
}

export type SyncStatus = 'disconnected' | 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

export type ActiveTab = 'dashboard' | 'lessons' | 'signs' | 'scenarios' | 'simulator' | 'quiz';

export type QuizMode =
  | { type: 'menu' }
  | { type: 'topic'; topicId: TopicId | 'all' }
  | { type: 'mistakes' }
  | { type: 'bookmarks' }
  | { type: 'exam'; questionCount: 20 | 50 | 55 };
