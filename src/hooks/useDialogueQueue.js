import { useCallback, useRef, useState } from "react";
import {
  FINAL_BLESSING_DIALOGUE,
  PALM_SCANNING_DIALOGUES,
} from "../data/josiyamDialogues.js";

/**
 * Coordinates sequential Santa-voice playback across:
 *   scanning (3 lines) -> reading (6 unique Josiyam dialogues) -> blessing (final blessing)
 */
export function useDialogueQueue({ speech, onReadingFinished }) {
  const [phase, setPhase] = useState("idle"); // idle | welcome | scanning | reading | blessing | done
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [readingIndex, setReadingIndex] = useState(0); // 0..9
  const [activeDialogue, setActiveDialogue] = useState(null);

  const dialoguesRef = useRef([]);
  const readingIndexRef = useRef(0);
  const scanStepRef = useRef(0);
  const phaseRef = useRef("idle");
  const onReadingFinishedRef = useRef(onReadingFinished);
  onReadingFinishedRef.current = onReadingFinished;

  const setPhaseSync = useCallback((nextPhase) => {
    phaseRef.current = nextPhase;
    setPhase(nextPhase);
  }, []);

  const speakReadingAt = useCallback(
    (index) => {
      const list = dialoguesRef.current;
      if (index >= list.length) {
        setPhaseSync("blessing");
        setActiveDialogue(FINAL_BLESSING_DIALOGUE);
        speech.speakSegments([FINAL_BLESSING_DIALOGUE], {
          onAllDone: () => {
            setPhaseSync("done");
            onReadingFinishedRef.current?.();
          },
        });
        return;
      }

      readingIndexRef.current = index;
      setReadingIndex(index);
      setPhaseSync("reading");

      const current = list[index];
      setActiveDialogue(current);

      if (index + 1 < list.length) {
        speech.prewarmSegment(list[index + 1]);
      } else {
        speech.prewarmSegment(FINAL_BLESSING_DIALOGUE);
      }

      speech.speakSegments([current], {
        onAllDone: () => {
          speakReadingAt(index + 1);
        },
      });
    },
    [setPhaseSync, speech]
  );

  const speakScanStepAt = useCallback(
    (stepIdx) => {
      if (stepIdx >= PALM_SCANNING_DIALOGUES.length) {
        speakReadingAt(0);
        return;
      }

      scanStepRef.current = stepIdx;
      setScanStepIndex(stepIdx);
      setPhaseSync("scanning");

      const scanLine = PALM_SCANNING_DIALOGUES[stepIdx];
      setActiveDialogue(scanLine);

      if (stepIdx + 1 < PALM_SCANNING_DIALOGUES.length) {
        speech.prewarmSegment(PALM_SCANNING_DIALOGUES[stepIdx + 1]);
      } else if (dialoguesRef.current.length > 0) {
        speech.prewarmSegment(dialoguesRef.current[0]);
      }

      speech.speakSegments([scanLine], {
        onAllDone: () => {
          speakScanStepAt(stepIdx + 1);
        },
      });
    },
    [setPhaseSync, speakReadingAt, speech]
  );

  const playWelcome = useCallback(
    (welcomeDialogue) => {
      setPhaseSync("welcome");
      setActiveDialogue(welcomeDialogue);
      speech.prewarmSegment(PALM_SCANNING_DIALOGUES[0]);
      speech.speakSegments([welcomeDialogue], {
        onAllDone: () => {
          // Stay in welcome/camera ready state waiting for palm detection
        },
      });
    },
    [setPhaseSync, speech]
  );

  const startScanningAndReading = useCallback(
    (tenDialogues) => {
      dialoguesRef.current = tenDialogues;
      readingIndexRef.current = 0;
      setReadingIndex(0);
      speakScanStepAt(0);
    },
    [speakScanStepAt]
  );

  const nextDialogue = useCallback(() => {
    if (phaseRef.current === "scanning") {
      speakScanStepAt(scanStepRef.current + 1);
    } else if (phaseRef.current === "reading") {
      speakReadingAt(readingIndexRef.current + 1);
    } else if (phaseRef.current === "blessing") {
      speech.stop();
      setPhaseSync("done");
      onReadingFinishedRef.current?.();
    }
  }, [setPhaseSync, speakReadingAt, speakScanStepAt, speech]);

  const replayCurrent = useCallback(() => {
    if (phaseRef.current === "scanning") {
      speakScanStepAt(scanStepRef.current);
    } else if (phaseRef.current === "reading") {
      speakReadingAt(readingIndexRef.current);
    } else if (phaseRef.current === "blessing" || phaseRef.current === "done") {
      setPhaseSync("blessing");
      setActiveDialogue(FINAL_BLESSING_DIALOGUE);
      speech.speakSegments([FINAL_BLESSING_DIALOGUE], {
        onAllDone: () => {
          setPhaseSync("done");
          onReadingFinishedRef.current?.();
        },
      });
    } else if (activeDialogue) {
      speech.speakSegments([activeDialogue]);
    }
  }, [activeDialogue, setPhaseSync, speakReadingAt, speakScanStepAt, speech]);

  const stopAll = useCallback(() => {
    speech.stop();
    setPhaseSync("idle");
    setActiveDialogue(null);
    setScanStepIndex(0);
    setReadingIndex(0);
  }, [setPhaseSync, speech]);

  return {
    phase,
    scanStepIndex,
    readingIndex,
    activeDialogue,
    playWelcome,
    startScanningAndReading,
    nextDialogue,
    replayCurrent,
    stopAll,
  };
}
