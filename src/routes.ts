import { generatePath } from "react-router";
import type { Collection } from "@/api/types";

export const ROUTES = {
  MAIN: "/",
  COLLECTIONS: "/collections",
  COLLECTION: "/collections/:collectionId",
  LEARNING: "/collections/:collectionId/learning",
  TRAINING: "/collections/:collectionId/training",
} as const;

export const getCollectionPath = (collectionId: Collection["id"]) =>
  generatePath(ROUTES.COLLECTION, { collectionId });

export const getLearningPath = (collectionId: Collection["id"]) =>
  generatePath(ROUTES.LEARNING, { collectionId });

export const getTrainingPath = (collectionId: Collection["id"]) =>
  generatePath(ROUTES.TRAINING, { collectionId });
