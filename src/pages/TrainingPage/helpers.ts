import { TRAINING_MODES } from "@/api/constants";
import type { TrainingMode, TrainingTask } from "@/api/types";
import { formatCount, WORD_FORMS } from "@/utils/formatCount";

export const getWordsCountHint = ({ wordsCount }: TrainingTask, mode: TrainingMode) =>
  mode === TRAINING_MODES.LEARN
    ? `Нових слів у наборі: ${wordsCount}.`
    : `Залишилося в тренуванні: ${formatCount(wordsCount, WORD_FORMS)}.`;
