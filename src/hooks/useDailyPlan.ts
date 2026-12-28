import { useQuery } from "@tanstack/react-query";
import { getDailyPlan } from "@/api/dictionaryApi";
import { QUERY_KEYS } from "@/api/queryKeys";

export const useDailyPlan = () =>
  useQuery({ queryKey: QUERY_KEYS.DAILY_PLAN, queryFn: getDailyPlan });
