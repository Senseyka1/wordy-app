import { useQuery } from "@tanstack/react-query";
import { getTrainingTask } from "@/api/dictionaryApi";
import { QUERY_KEYS } from "@/api/queryKeys";
import type { TrainingSession } from "@/api/types";

export const useTrainingTask = (session: TrainingSession) =>
  useQuery({
    queryKey: [...QUERY_KEYS.TRAINING_TASK, session],
    queryFn: () => getTrainingTask(session),
    staleTime: Infinity,
    gcTime: 0,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  });
