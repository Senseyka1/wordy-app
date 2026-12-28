import { useQuery } from "@tanstack/react-query";
import { getCollections } from "@/api/collectionsApi";
import { QUERY_KEYS } from "@/api/queryKeys";

export const useCollections = () =>
  useQuery({ queryKey: QUERY_KEYS.COLLECTIONS, queryFn: getCollections });
