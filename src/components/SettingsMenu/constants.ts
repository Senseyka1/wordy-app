import { renderFilledMoonIcon, renderMoonIcon, renderSunIcon, renderSystemIcon } from "./renders";

// public/theme.js reads the same key and values before the page is painted
export const THEME_STORAGE_KEY = "wordy.theme";

export const SYSTEM_THEME = {
  value: "system",
  title: "Як у системі",
  renderIcon: renderSystemIcon,
};

export const THEMES = [
  SYSTEM_THEME,
  { value: "light", title: "Світла", renderIcon: renderSunIcon },
  { value: "dark", title: "Темна", renderIcon: renderMoonIcon },
  { value: "black", title: "Чорна", renderIcon: renderFilledMoonIcon },
];
