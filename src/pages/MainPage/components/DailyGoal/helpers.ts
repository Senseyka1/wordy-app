import type { DailyPlan } from "@/api/types";
import { formatCount, WORD_FORMS } from "@/utils/formatCount";

export const getGoalMessage = ({ goal, completedCount, words }: DailyPlan) => {
  if (words.length === 0 && completedCount === 0)
    return "На сьогодні слів немає. Додай нові, щоб почати.";
  if (completedCount >= goal)
    return "Ціль виконано! Можеш тренуватися далі або повернутися завтра.";
  if (words.every(({ isCompleted }) => isCompleted)) {
    return `Усі слова на сьогодні пройдено. Щоб дійти до ${goal}, додай нові.`;
  }
  if (completedCount === 0) return "Обери набір і почни з першого слова.";

  return `Залишилося ${formatCount(goal - completedCount, WORD_FORMS)}.`;
};

export const getFreeSlotsCount = ({ goal, completedCount, words }: DailyPlan) => {
  const remainingWords = words.filter(({ isCompleted }) => !isCompleted);

  return Math.max(goal - completedCount - remainingWords.length, 0);
};
