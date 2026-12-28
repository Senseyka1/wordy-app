import cx from "classnames";
import { NavLink } from "react-router";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { NAVIGATION_ITEMS } from "./constants";
import styles from "./Navigation.module.scss";

export const Navigation = () => {
  const isDesktop = useIsDesktop();

  return (
    <nav
      aria-label="Головна навігація"
      className={cx(styles.navigation, isDesktop ? styles.navigationTop : styles.navigationBottom)}
    >
      {NAVIGATION_ITEMS.map(({ path, title }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            cx(styles.link, isActive ? styles.linkActive : styles.linkGeneral)
          }
        >
          {title}
        </NavLink>
      ))}
    </nav>
  );
};
