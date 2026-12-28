import cx from "classnames";
import { Link, Outlet, ScrollRestoration } from "react-router";
import { Navigation } from "@/components/Navigation/Navigation";
import { SettingsMenu } from "@/components/SettingsMenu/SettingsMenu";
import { useGlassSetting } from "@/hooks/useGlassSetting";
import { ROUTES } from "@/routes";
import styles from "./AppLayout.module.scss";

export const AppLayout = () => {
  const { isGlass } = useGlassSetting();

  return (
    <div className={styles.layout}>
      <header className={cx(styles.header, isGlass ? styles.headerGlass : styles.headerGeneral)}>
        <Link to={ROUTES.MAIN} className={styles.logo}>
          Wordy
        </Link>
        <Navigation />
        <SettingsMenu />
      </header>
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
};
