import { Button, Heading, Link, Text } from "@chakra-ui/react";
import { useCallback, useState } from "react";
import { Link as RouterLink, ScrollRestoration, useNavigate, useParams } from "react-router";
import type { TrainingSession } from "@/api/types";
import { useCollection } from "@/hooks/useCollection";
import { useDailyPlan } from "@/hooks/useDailyPlan";
import { useTrainingTask } from "@/hooks/useTrainingTask";
import { getCollectionPath, ROUTES } from "@/routes";
import { renderProgress } from "@/utils/renders";
import { ExitDialog } from "./components/ExitDialog/ExitDialog";
import { TrainingCard } from "./components/TrainingCard/TrainingCard";
import { EMPTY_MESSAGES } from "./constants";
import { getWordsCountHint } from "./helpers";
import { renderCloseIcon } from "./renders";
import styles from "./TrainingPage.module.scss";

type TrainingPageProps = Pick<TrainingSession, "mode">;

export const TrainingPage = ({ mode }: TrainingPageProps) => {
  const { collectionId = "" } = useParams();
  const navigate = useNavigate();
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);
  const { data: collection } = useCollection(collectionId);
  const { data: dailyPlan } = useDailyPlan();
  const { data: task, isError, isFetching, refetch } = useTrainingTask({ collectionId, mode });

  const isGoalUnfinished = Boolean(task && dailyPlan && dailyPlan.completedCount < dailyPlan.goal);

  const onNext = useCallback(() => {
    refetch();
  }, [refetch]);

  const onExit = () => navigate(getCollectionPath(collectionId));

  const onCloseClick = () => {
    if (isGoalUnfinished) {
      setIsExitDialogOpen(true);
      return;
    }

    onExit();
  };

  if (collection === null) {
    return (
      <main className={styles.page}>
        <Heading as="h1" size="3xl">
          Такого набору немає
        </Heading>
        <Link asChild variant="underline" fontWeight="600" alignSelf="start">
          <RouterLink to={ROUTES.COLLECTIONS}>Усі набори</RouterLink>
        </Link>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Heading as="h1" size="xl" className={styles.title}>
          {collection?.title}
        </Heading>
        {dailyPlan && (
          <p>
            Сьогодні {dailyPlan.completedCount} із {dailyPlan.goal}
          </p>
        )}
        <button
          type="button"
          className={styles.close}
          aria-label="Завершити тренування"
          onClick={onCloseClick}
        >
          {renderCloseIcon()}
        </button>
        {dailyPlan &&
          renderProgress({
            value: dailyPlan.completedCount,
            max: dailyPlan.goal,
            label: "Прогрес денної цілі",
            trackColor: "bg.panel",
          })}
        {task && <Text color="fg.muted">{getWordsCountHint(task, mode)}</Text>}
      </header>
      <div className={styles.stage}>
        {task && (
          <TrainingCard key={task.id} task={task} isNextLoading={isFetching} onNext={onNext} />
        )}
        {task === null && (
          <div className={styles.empty}>
            <Text fontSize="20px">{EMPTY_MESSAGES[mode]}</Text>
            <Button asChild size="lg">
              <RouterLink to={getCollectionPath(collectionId)}>До набору</RouterLink>
            </Button>
          </div>
        )}
        {isError && <Text color="fg.muted">Не вдалося завантажити слово. Онови сторінку.</Text>}
      </div>
      {dailyPlan && (
        <ExitDialog
          goal={dailyPlan.goal}
          completedCount={dailyPlan.completedCount}
          isOpen={isExitDialogOpen}
          onExit={onExit}
          onClose={() => setIsExitDialogOpen(false)}
        />
      )}
      <ScrollRestoration />
    </main>
  );
};
