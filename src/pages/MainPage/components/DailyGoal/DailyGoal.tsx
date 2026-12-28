import { Button, Heading, Text } from "@chakra-ui/react";
import { Link } from "react-router";
import { useDailyPlan } from "@/hooks/useDailyPlan";
import { ROUTES } from "@/routes";
import { DailyWords } from "./DailyWords";
import { getGoalMessage } from "./helpers";
import styles from "./DailyGoal.module.scss";

export const DailyGoal = () => {
  const { data: dailyPlan, isError } = useDailyPlan();

  return (
    <section className={styles.goal} aria-labelledby="daily-goal-title">
      <div className={styles.summary}>
        <Heading as="h1" id="daily-goal-title">
          Ціль на сьогодні
        </Heading>
        {dailyPlan && (
          <>
            <p className={styles.score}>
              <span className={styles.scoreValue}>{dailyPlan.completedCount}</span>
              <span className={styles.scoreGoal}>із {dailyPlan.goal} слів</span>
            </p>
            <p className={styles.message}>{getGoalMessage(dailyPlan)}</p>
          </>
        )}
        <Button asChild colorPalette="ink" className={styles.action}>
          <Link to={ROUTES.COLLECTIONS}>Обрати набір</Link>
        </Button>
      </div>
      <div className={styles.sheet}>
        {dailyPlan && <DailyWords {...dailyPlan} />}
        {isError && <Text color="fg.muted">Не вдалося завантажити слова. Онови сторінку.</Text>}
      </div>
    </section>
  );
};
