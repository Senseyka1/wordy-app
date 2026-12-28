import { AddWordForm } from "./components/AddWordForm/AddWordForm";
import { CollectionsOverview } from "./components/CollectionsOverview/CollectionsOverview";
import { DailyGoal } from "./components/DailyGoal/DailyGoal";
import { WeekActivity } from "./components/WeekActivity/WeekActivity";
import styles from "./MainPage.module.scss";

export const MainPage = () => (
  <div className={styles.page}>
    <DailyGoal />
    <div className={styles.row}>
      <AddWordForm />
      <WeekActivity />
    </div>
    <CollectionsOverview />
  </div>
);
