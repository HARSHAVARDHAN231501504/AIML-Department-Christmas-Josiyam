import { useCallback, useMemo, useRef, useState } from "react";
import {
  FIXED_INTRO_GREETING,
  GREETING_CATEGORIES,
  TAMIL_GREETINGS,
} from "../data/tamilGreetings";

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function useGreetingQueue() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [deck, setDeck] = useState(() => shuffleArray(TAMIL_GREETINGS));
  const [usedCount, setUsedCount] = useState(0);
  const [currentGreeting, setCurrentGreeting] = useState(FIXED_INTRO_GREETING);
  const [cycleCount, setCycleCount] = useState(1);

  // Synchronous refs prevent stale closure reads when pickNextGreeting + peekNextGreeting run in the same tick
  const deckRef = useRef(deck);
  const deckIndexRef = useRef(0);
  const usedIdsRef = useRef(new Set());
  const selectedCategoryRef = useRef(selectedCategory);
  const prequeuedRef = useRef(null);

  const totalCount = TAMIL_GREETINGS.length;

  const updateSelectedCategory = useCallback((nextCategory) => {
    selectedCategoryRef.current = nextCategory;
    prequeuedRef.current = null;
    setSelectedCategory(nextCategory);
  }, []);

  const computeNextCandidate = useCallback((categoryOverride) => {
    const category = categoryOverride ?? selectedCategoryRef.current;

    if (category === "All Categories") {
      let nextIndex = deckIndexRef.current;
      let currentDeck = deckRef.current;
      let reshuffled = false;

      if (nextIndex >= currentDeck.length) {
        currentDeck = shuffleArray(TAMIL_GREETINGS);
        nextIndex = 0;
        reshuffled = true;
      }

      return {
        chosen: currentDeck[nextIndex],
        nextDeck: currentDeck,
        nextIndex: nextIndex + 1,
        reshuffled,
        category,
      };
    }

    const pool = TAMIL_GREETINGS.filter((g) => g.category === category);
    const unusedInCategory = pool.filter((item) => !usedIdsRef.current.has(item.id));
    const candidates = unusedInCategory.length > 0 ? unusedInCategory : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];

    return {
      chosen,
      pool,
      resetPool: unusedInCategory.length === 0,
      category,
    };
  }, []);

  const peekNextGreeting = useCallback(
    (categoryOverride) => {
      const category = categoryOverride ?? selectedCategoryRef.current;
      if (prequeuedRef.current && prequeuedRef.current.category === category) {
        return prequeuedRef.current.chosen;
      }
      const candidate = computeNextCandidate(category);
      prequeuedRef.current = candidate;
      return candidate.chosen;
    },
    [computeNextCandidate]
  );

  const clearPrequeued = useCallback(() => {
    prequeuedRef.current = null;
  }, []);

  const pickNextGreeting = useCallback(
    (categoryOverride) => {
      const category = categoryOverride ?? selectedCategoryRef.current;
      const candidate =
        prequeuedRef.current && prequeuedRef.current.category === category
          ? prequeuedRef.current
          : computeNextCandidate(category);
      prequeuedRef.current = null;

      if (category === "All Categories") {
        if (candidate.reshuffled) {
          deckRef.current = candidate.nextDeck;
          setDeck(candidate.nextDeck);
          setCycleCount((c) => c + 1);
          usedIdsRef.current = new Set([candidate.chosen.id]);
        } else {
          usedIdsRef.current.add(candidate.chosen.id);
        }
        deckIndexRef.current = candidate.nextIndex;
        setUsedCount(usedIdsRef.current.size);
        setCurrentGreeting(candidate.chosen);
        return candidate.chosen;
      }

      if (candidate.resetPool && candidate.pool) {
        candidate.pool.forEach((p) => usedIdsRef.current.delete(p.id));
      }
      usedIdsRef.current.add(candidate.chosen.id);
      setUsedCount(usedIdsRef.current.size);
      setCurrentGreeting(candidate.chosen);
      return candidate.chosen;
    },
    [computeNextCandidate]
  );

  const selectFixedIntroGreeting = useCallback(() => {
    prequeuedRef.current = null;
    setCurrentGreeting(FIXED_INTRO_GREETING);
    return FIXED_INTRO_GREETING;
  }, []);

  const currentSegments = useMemo(() => {
    if (Array.isArray(currentGreeting.segments)) {
      return currentGreeting.segments;
    }
    return [
      {
        display: currentGreeting.display,
        speech: currentGreeting.speech,
        emotion: currentGreeting.emotion || "christmas",
      },
    ];
  }, [currentGreeting]);

  return {
    categories: ["All Categories", ...GREETING_CATEGORIES],
    selectedCategory,
    setSelectedCategory: updateSelectedCategory,
    currentGreeting,
    currentSegments,
    usedCount,
    totalCount,
    cycleCount,
    peekNextGreeting,
    clearPrequeued,
    pickNextGreeting,
    selectFixedIntroGreeting,
  };
}
