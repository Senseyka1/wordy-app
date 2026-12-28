import { Box, Heading, Text } from "@chakra-ui/react";
import { DAILY_GOAL } from "@/api/constants";
import { useWeekActivity } from "@/hooks/useWeekActivity";
import { getWeekDays, getWeekSummary } from "./helpers";
import styles from "./WeekActivity.module.scss";

export const WeekActivity = () => {
  const { data: weekActivity, isError } = useWeekActivity();

  return (
    <Box as="section" layerStyle="panel" className={styles.week} aria-labelledby="week-title">
      <Heading as="h2" id="week-title">
        Цей тиждень
      </Heading>
      {weekActivity && (
        <>
          <Text color="fg.muted">{getWeekSummary(weekActivity, DAILY_GOAL)}</Text>
          <ol className={styles.days}>
            {getWeekDays(weekActivity, DAILY_GOAL).map(
              ({ date, weekday, completedCount, fillPercent, isToday, isFuture }) => (
                <li key={date} className={styles.day} aria-current={isToday ? "date" : undefined}>
                  <span className={styles.count}>{!isFuture && completedCount}</span>
                  <span className={styles.track}>
                    <span className={styles.bar} style={{ height: `${fillPercent}%` }} />
                  </span>
                  <span className={isToday ? styles.weekdayToday : styles.weekdayGeneral}>
                    {weekday}
                  </span>
                </li>
              ),
            )}
          </ol>
        </>
      )}
      {isError && <Text color="fg.muted">Не вдалося завантажити тиждень. Онови сторінку.</Text>}
    </Box>
  );
};
