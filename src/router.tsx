import { createBrowserRouter, Navigate } from "react-router";
import { TRAINING_MODES } from "@/api/constants";
import { AppLayout } from "@/components/AppLayout/AppLayout";
import { CollectionPage } from "@/pages/CollectionPage/CollectionPage";
import { CollectionsPage } from "@/pages/CollectionsPage/CollectionsPage";
import { MainPage } from "@/pages/MainPage/MainPage";
import { TrainingPage } from "@/pages/TrainingPage/TrainingPage";
import { ROUTES } from "@/routes";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: ROUTES.MAIN, element: <MainPage /> },
      { path: ROUTES.COLLECTIONS, element: <CollectionsPage /> },
      { path: ROUTES.COLLECTION, element: <CollectionPage /> },
      { path: "*", element: <Navigate to={ROUTES.MAIN} replace /> },
    ],
  },
  { path: ROUTES.LEARNING, element: <TrainingPage mode={TRAINING_MODES.LEARN} /> },
  { path: ROUTES.TRAINING, element: <TrainingPage mode={TRAINING_MODES.REVIEW} /> },
]);
