import type { DailyPlan, DayActivity } from "@/api/types";
import { getDateKey, parseDateKey } from "@/utils/dates";
import { formatCount, WORD_FORMS } from "@/utils/formatCount";

export const getWeekSummary = (weekActivity: DayActivity[], goal: DailyPlan["goal"]) => {
  const totalCompleted = weekActivity.reduce(
    (total, { completedCount }) => total + completedCount,
    0,
  );

  return `Пройдено ${formatCount(totalCompleted, WORD_FORMS)}. Повний стовпчик означає ${goal} за день.`;
};

export const getWeekDays = (weekActivity: DayActivity[], goal: DailyPlan["goal"]) => {
  const today = getDateKey(new Date());
  const weekdayFormat = new Intl.DateTimeFormat("uk", { weekday: "short" });

  return weekActivity.map(({ date, completedCount }) => ({
    date,
    completedCount,
    weekday: weekdayFormat.format(parseDateKey(date)),
    fillPercent: Math.min((completedCount / goal) * 100, 100),
    isToday: date === today,
    isFuture: date > today,
  }));
};
