import { EXERCISES, WORD_STATUSES } from "@/api/constants";
import { getExercise } from "@/api/scheduler";
import type { Word } from "@/api/types";
import { getDaysUntil } from "@/utils/dates";
import { DAY_FORMS, formatCount } from "@/utils/formatCount";

const getExercisesProgress = (word: Word) =>
  `Вправи: ${getExercise(word) === EXERCISES.TYPING ? 2 : 1} з 3`;

export const getReviewMessage = (word: Word) => {
  const { status, nextReviewAt } = word;

  if (status === WORD_STATUSES.IN_PROGRESS) return getExercisesProgress(word);
  if (!nextReviewAt) return "Чекає на перше тренування";

  const daysUntilReview = getDaysUntil(nextReviewAt);

  return daysUntilReview > 0
    ? `Повтор через ${formatCount(daysUntilReview, DAY_FORMS)}`
    : "Час повторити";
};

export const getReviewDate = (word: Word) => {
  const { status, nextReviewAt } = word;

  if (status === WORD_STATUSES.IN_PROGRESS) return getExercisesProgress(word);
  if (!nextReviewAt) return "Ще не було";

  const daysUntilReview = getDaysUntil(nextReviewAt);

  return daysUntilReview > 0 ? `Через ${formatCount(daysUntilReview, DAY_FORMS)}` : "Сьогодні";
};
