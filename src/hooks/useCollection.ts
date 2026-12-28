import { useQuery } from "@tanstack/react-query";
import { getCollection } from "@/api/collectionsApi";
import { QUERY_KEYS } from "@/api/queryKeys";
import type { Collection } from "@/api/types";

export const useCollection = (collectionId: Collection["id"]) =>
  useQuery({
    queryKey: [...QUERY_KEYS.COLLECTIONS, collectionId],
    queryFn: () => getCollection(collectionId),
  });
