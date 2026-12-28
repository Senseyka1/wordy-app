import type { DailyPlan } from "@/api/types";
import { formatCount, WORD_FORMS } from "@/utils/formatCount";

export const getGoalMessage = (
  goal: DailyPlan["goal"],
  completedCount: DailyPlan["completedCount"],
) =>
  `Твоя ціль на день ${formatCount(goal, WORD_FORMS)}. Залишилося ще ${formatCount(goal - completedCount, WORD_FORMS)}.`;
