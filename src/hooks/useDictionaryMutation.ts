import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/api/queryKeys";

type DictionaryMutationOptions<Variables, Result> = {
  mutationFn: (variables: Variables) => Promise<Result>;
  onSaved?: (result: Result) => void;
};

export const useDictionaryMutation = <Variables, Result>({
  mutationFn,
  onSaved,
}: DictionaryMutationOptions<Variables, Result>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (result) => {
      onSaved?.(result);

      return Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DAILY_PLAN }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.COLLECTIONS }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.WEEK_ACTIVITY }),
      ]);
    },
  });
};
