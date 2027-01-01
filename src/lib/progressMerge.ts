import type { ExamResult, SignId, TopicId, UserProgress } from '../types';

export const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  masteredSigns: [],
  answeredCorrect: [],
  mistakes: [],
  bookmarks: [],
  examHistory: [],
  simResults: {},
  lastStudyDate: null,
  streakDays: 0,
  updatedAt: 0,
  resetAt: 0,
  simResetAt: 0,
  itemTimestamps: {},
};

export function normalizeProgress(raw: Partial<UserProgress> | null | undefined): UserProgress {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_PROGRESS, itemTimestamps: {}, simResults: {} };
  return {
    completedLessons: Array.isArray(raw.completedLessons) ? [...new Set(raw.completedLessons)] : [],
    masteredSigns: Array.isArray(raw.masteredSigns) ? [...new Set(raw.masteredSigns)] : [],
    answeredCorrect: Array.isArray(raw.answeredCorrect) ? [...new Set(raw.answeredCorrect)] : [],
    mistakes: Array.isArray(raw.mistakes) ? [...new Set(raw.mistakes)] : [],
    bookmarks: Array.isArray(raw.bookmarks) ? [...new Set(raw.bookmarks)] : [],
    examHistory: Array.isArray(raw.examHistory) ? raw.examHistory.slice(0, 15) : [],
    simResults: raw.simResults && typeof raw.simResults === 'object' ? { ...raw.simResults } : {},
    lastStudyDate: typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : null,
    streakDays: typeof raw.streakDays === 'number' && Number.isFinite(raw.streakDays) ? raw.streakDays : 0,
    updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : 0,
    resetAt: typeof raw.resetAt === 'number' ? raw.resetAt : 0,
    simResetAt: typeof raw.simResetAt === 'number' ? raw.simResetAt : 0,
    itemTimestamps:
      raw.itemTimestamps && typeof raw.itemTimestamps === 'object' ? { ...raw.itemTimestamps } : {},
  };
}

/**
 * Deterministic, offline-first merge of two UserProgress snapshots (local + remote).
 * Guarantees that offline work on two different devices never clobbers each other,
 * while respecting per-item timestamps for toggles, cleared mistakes, and intentional resets.
 */
export function mergeProgress(localRaw: UserProgress, remoteRaw: UserProgress): UserProgress {
  const local = normalizeProgress(localRaw);
  const remote = normalizeProgress(remoteRaw);

  const localReset = local.resetAt ?? 0;
  const remoteReset = remote.resetAt ?? 0;
  const localUpdated = local.updatedAt ?? 0;
  const remoteUpdated = remote.updatedAt ?? 0;

  // If one side performed a full reset AFTER the other side's latest edit, honor the reset side
  if (remoteReset > 0 && remoteReset > localUpdated && remoteReset >= localReset) {
    return remote;
  }
  if (localReset > 0 && localReset > remoteUpdated && localReset >= remoteReset) {
    return local;
  }

  const floorReset = Math.max(localReset, remoteReset);
  const simFloorReset = Math.max(floorReset, local.simResetAt ?? 0, remote.simResetAt ?? 0);

  const localTsMap = local.itemTimestamps ?? {};
  const remoteTsMap = remote.itemTimestamps ?? {};
  const mergedTs: Record<string, number> = {};

  const getTs = (map: Record<string, number>, key: string): number => {
    const v = map[key] ?? 0;
    return v < floorReset ? 0 : v;
  };

  // Helper for boolean toggle sets (lessons, signs, bookmarks)
  const mergeToggleSet = <T extends string>(
    localArr: T[],
    remoteArr: T[],
    prefix: string
  ): T[] => {
    const localSet = new Set(localArr);
    const remoteSet = new Set(remoteArr);
    const allIds = new Set<T>([...localArr, ...remoteArr]);

    // Also include keys that exist in itemTimestamps (e.g. explicitly toggled off on one device)
    const keyPrefix = `${prefix}:`;
    for (const k of Object.keys(localTsMap)) {
      if (k.startsWith(keyPrefix)) allIds.add(k.slice(keyPrefix.length) as T);
    }
    for (const k of Object.keys(remoteTsMap)) {
      if (k.startsWith(keyPrefix)) allIds.add(k.slice(keyPrefix.length) as T);
    }

    const out: T[] = [];
    for (const id of allIds) {
      const k = `${keyPrefix}${id}`;
      const lTs = getTs(localTsMap, k);
      const rTs = getTs(remoteTsMap, k);
      const inLocal = localSet.has(id) && (lTs >= floorReset || floorReset === 0);
      const inRemote = remoteSet.has(id) && (rTs >= floorReset || floorReset === 0);

      let keep: boolean;
      if (lTs > rTs) {
        keep = inLocal;
      } else if (rTs > lTs) {
        keep = inRemote;
      } else {
        // Equal or legacy 0 timestamps -> safe union so offline progress is never lost
        keep = inLocal || inRemote;
      }
      if (keep) out.push(id);
      const maxTs = Math.max(lTs, rTs);
      if (maxTs > 0) mergedTs[k] = maxTs;
    }
    return out;
  };

  const completedLessons = mergeToggleSet<TopicId>(
    local.completedLessons,
    remote.completedLessons,
    'lesson'
  );
  const masteredSigns = mergeToggleSet<SignId>(
    local.masteredSigns,
    remote.masteredSigns,
    'sign'
  );
  const bookmarks = mergeToggleSet<string>(local.bookmarks, remote.bookmarks, 'bm');

  // Quiz outcomes (answeredCorrect + mistakes) tracked per question key `q:<id>`
  const localCorrect = new Set(local.answeredCorrect);
  const remoteCorrect = new Set(remote.answeredCorrect);
  const localMistakes = new Set(local.mistakes);
  const remoteMistakes = new Set(remote.mistakes);
  const allQuestionIds = new Set<string>([
    ...local.answeredCorrect,
    ...remote.answeredCorrect,
    ...local.mistakes,
    ...remote.mistakes,
  ]);
  for (const k of [...Object.keys(localTsMap), ...Object.keys(remoteTsMap)]) {
    if (k.startsWith('q:')) allQuestionIds.add(k.slice(2));
  }

  const answeredCorrect: string[] = [];
  const mistakes: string[] = [];

  for (const qid of allQuestionIds) {
    const k = `q:${qid}`;
    const lTs = getTs(localTsMap, k);
    const rTs = getTs(remoteTsMap, k);

    // Mastered once -> stays mastered (unless reset)
    const isCorrect =
      (localCorrect.has(qid) && (lTs >= floorReset || floorReset === 0)) ||
      (remoteCorrect.has(qid) && (rTs >= floorReset || floorReset === 0));
    if (isCorrect) answeredCorrect.push(qid);

    // Mistake queue follows the latest attempt timestamp (so fixing a mistake on phone clears it on laptop!)
    let isMistake: boolean;
    if (lTs > rTs) {
      isMistake = localMistakes.has(qid);
    } else if (rTs > lTs) {
      isMistake = remoteMistakes.has(qid);
    } else {
      isMistake = (localMistakes.has(qid) || remoteMistakes.has(qid)) && !isCorrect;
    }
    if (isMistake) mistakes.push(qid);

    const maxTs = Math.max(lTs, rTs);
    if (maxTs > 0) mergedTs[k] = maxTs;
  }

  // 3D Simulator results per scenario key `sim:<id>`
  const simResults: Record<string, 'passed' | 'failed'> = {};
  const localSims = local.simResults ?? {};
  const remoteSims = remote.simResults ?? {};
  const allSimIds = new Set<string>([...Object.keys(localSims), ...Object.keys(remoteSims)]);

  for (const sid of allSimIds) {
    const k = `sim:${sid}`;
    const lRawTs = localTsMap[k] ?? 0;
    const rRawTs = remoteTsMap[k] ?? 0;
    const lValid = lRawTs >= simFloorReset || simFloorReset === 0;
    const rValid = rRawTs >= simFloorReset || simFloorReset === 0;
    const lTs = lValid ? lRawTs : 0;
    const rTs = rValid ? rRawTs : 0;
    const lVal = lValid ? localSims[sid] : undefined;
    const rVal = rValid ? remoteSims[sid] : undefined;

    if (lTs > rTs && lVal) {
      simResults[sid] = lVal;
    } else if (rTs > lTs && rVal) {
      simResults[sid] = rVal;
    } else if (lVal === 'passed' || rVal === 'passed') {
      simResults[sid] = 'passed';
    } else if (lVal || rVal) {
      simResults[sid] = (lVal ?? rVal)!;
    }

    const maxTs = Math.max(lTs, rTs);
    if (maxTs > 0) mergedTs[k] = maxTs;
  }

  // Exam history: union by unique exam `id`, newest first, capped at 15
  const examMap = new Map<string, ExamResult>();
  for (const ex of [...local.examHistory, ...remote.examHistory]) {
    const exTime = Date.parse(ex.dateIso);
    if (floorReset > 0 && Number.isFinite(exTime) && exTime < floorReset) continue;
    if (!examMap.has(ex.id)) examMap.set(ex.id, ex);
  }
  const examHistory = Array.from(examMap.values())
    .sort((a, b) => b.dateIso.localeCompare(a.dateIso))
    .slice(0, 15);

  // Study streak: keep latest study date
  let lastStudyDate = local.lastStudyDate;
  let streakDays = local.streakDays;
  if (remote.lastStudyDate && (!local.lastStudyDate || remote.lastStudyDate > local.lastStudyDate)) {
    lastStudyDate = remote.lastStudyDate;
    streakDays = remote.streakDays;
  } else if (remote.lastStudyDate && local.lastStudyDate === remote.lastStudyDate) {
    streakDays = Math.max(local.streakDays, remote.streakDays);
  }

  return {
    completedLessons,
    masteredSigns,
    answeredCorrect,
    mistakes,
    bookmarks,
    examHistory,
    simResults,
    lastStudyDate,
    streakDays,
    updatedAt: Math.max(localUpdated, remoteUpdated),
    resetAt: floorReset,
    simResetAt: simFloorReset,
    itemTimestamps: mergedTs,
  };
}

/** Order-independent equality check so we avoid unnecessary KV writes when nothing changed. */
export function progressSemanticallyEqual(aRaw: UserProgress, bRaw: UserProgress): boolean {
  const a = normalizeProgress(aRaw);
  const b = normalizeProgress(bRaw);

  const sameSet = (x: string[], y: string[]) => {
    if (x.length !== y.length) return false;
    const s = new Set(x);
    return y.every((v) => s.has(v));
  };

  if (!sameSet(a.completedLessons, b.completedLessons)) return false;
  if (!sameSet(a.masteredSigns, b.masteredSigns)) return false;
  if (!sameSet(a.answeredCorrect, b.answeredCorrect)) return false;
  if (!sameSet(a.mistakes, b.mistakes)) return false;
  if (!sameSet(a.bookmarks, b.bookmarks)) return false;
  if (a.lastStudyDate !== b.lastStudyDate || a.streakDays !== b.streakDays) return false;
  if ((a.resetAt ?? 0) !== (b.resetAt ?? 0) || (a.simResetAt ?? 0) !== (b.simResetAt ?? 0)) return false;

  const aSims = a.simResults ?? {};
  const bSims = b.simResults ?? {};
  const aSimKeys = Object.keys(aSims);
  const bSimKeys = Object.keys(bSims);
  if (aSimKeys.length !== bSimKeys.length) return false;
  for (const k of aSimKeys) {
    if (aSims[k] !== bSims[k]) return false;
  }

  if (a.examHistory.length !== b.examHistory.length) return false;
  for (let i = 0; i < a.examHistory.length; i++) {
    if (a.examHistory[i].id !== b.examHistory[i].id) return false;
  }

  return true;
}
