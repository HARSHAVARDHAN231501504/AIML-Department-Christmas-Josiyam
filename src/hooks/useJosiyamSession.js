import { useCallback, useState } from "react";
import { JOSIYAM_DIALOGUES } from "../data/josiyamDialogues.js";

const HISTORY_STORAGE_KEY = "aadhi_josiyam_recent_ids_v1";
const LAST_SESSION_STORAGE_KEY = "aadhi_josiyam_last_session_v1";
export const DIALOGUES_PER_SESSION = 6;

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function readStoredIdList(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n) => Number.isInteger(n)) : [];
  } catch {
    return [];
  }
}

function writeStoredIdList(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

function isSameIdSet(aIds, bIds) {
  if (aIds.length !== bIds.length) return false;
  const setB = new Set(bIds);
  return aIds.every((id) => setB.has(id));
}

export function selectFreshTenDialogues() {
  const recentIds = readStoredIdList(HISTORY_STORAGE_KEY);
  const lastSessionIds = readStoredIdList(LAST_SESSION_STORAGE_KEY);

  const recentSet = new Set(recentIds);
  const lastSet = new Set(lastSessionIds);

  // Prefer dialogues not used recently and not in the immediately previous session
  const freshPool = JOSIYAM_DIALOGUES.filter(
    (item) => !recentSet.has(item.id) && !lastSet.has(item.id)
  );

  let selected = [];
  let updatedRecentIds = [...recentIds];

  if (freshPool.length >= DIALOGUES_PER_SESSION) {
    selected = shuffleArray(freshPool).slice(0, DIALOGUES_PER_SESSION);
    updatedRecentIds = [...recentIds, ...selected.map((d) => d.id)];
  } else {
    // Take remaining unused dialogues first, then reset usage history while avoiding last session
    const pickedIds = new Set(freshPool.map((d) => d.id));
    const resetPool = JOSIYAM_DIALOGUES.filter(
      (item) => !pickedIds.has(item.id) && !lastSet.has(item.id)
    );
    const needed = DIALOGUES_PER_SESSION - freshPool.length;
    const extra = shuffleArray(resetPool).slice(0, needed);
    selected = shuffleArray([...freshPool, ...extra]);
    updatedRecentIds = selected.map((d) => d.id);
  }

  // Safety guarantee: never repeat the exact same 6-dialogue set consecutively
  const selectedIds = selected.map((d) => d.id);
  if (isSameIdSet(selectedIds, lastSessionIds)) {
    const alternative = JOSIYAM_DIALOGUES.find((d) => !selectedIds.includes(d.id));
    if (alternative) {
      selected = shuffleArray([...selected.slice(0, DIALOGUES_PER_SESSION - 1), alternative]);
    }
  }

  const finalIds = selected.map((d) => d.id);
  writeStoredIdList(HISTORY_STORAGE_KEY, updatedRecentIds);
  writeStoredIdList(LAST_SESSION_STORAGE_KEY, finalIds);

  return selected;
}

export function useJosiyamSession() {
  const [sessionDialogues, setSessionDialogues] = useState([]);
  const [sessionNumber, setSessionNumber] = useState(0);

  const startNewSession = useCallback(() => {
    const freshTen = selectFreshTenDialogues();
    setSessionDialogues(freshTen);
    setSessionNumber((prev) => prev + 1);
    return freshTen;
  }, []);

  const clearSession = useCallback(() => {
    setSessionDialogues([]);
  }, []);

  return {
    totalDatabaseCount: JOSIYAM_DIALOGUES.length,
    dialoguesPerSession: DIALOGUES_PER_SESSION,
    sessionDialogues,
    sessionNumber,
    startNewSession,
    clearSession,
  };
}
