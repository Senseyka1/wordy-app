import { useSyncExternalStore } from "react";

const DESKTOP_QUERY = "(min-width: 768px)";

const subscribeToViewport = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(DESKTOP_QUERY);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
};

const getIsDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

export const useIsDesktop = () => useSyncExternalStore(subscribeToViewport, getIsDesktop);
