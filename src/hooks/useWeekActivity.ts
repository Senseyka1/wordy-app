import { useQuery } from "@tanstack/react-query";
import { getWeekActivity } from "@/api/dictionaryApi";
import { QUERY_KEYS } from "@/api/queryKeys";

export const useWeekActivity = () =>
  useQuery({ queryKey: QUERY_KEYS.WEEK_ACTIVITY, queryFn: getWeekActivity });
