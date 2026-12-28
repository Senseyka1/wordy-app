const DAYS_IN_WEEK = 7;
const MS_IN_DAY = 86_400_000;

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const getDateKey = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
};

export const parseDateKey = (dateKey: string) => new Date(`${dateKey}T00:00:00`);

export const getCurrentWeekDates = (date: Date) => {
  const daysSinceMonday = (date.getDay() + DAYS_IN_WEEK - 1) % DAYS_IN_WEEK;

  return Array.from({ length: DAYS_IN_WEEK }, (_, index) => addDays(date, index - daysSinceMonday));
};

export const getDaysUntil = (dateKey: string) => {
  const today = parseDateKey(getDateKey(new Date()));

  return Math.round((parseDateKey(dateKey).getTime() - today.getTime()) / MS_IN_DAY);
};
