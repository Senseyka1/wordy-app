import { useStoredValue } from "./useStoredValue";

// public/theme.js reads the same key and values before the page is painted
const STORAGE_KEY = "wordy.is-glass";

export const useGlassSetting = () => {
  const { storedValue, saveValue } = useStoredValue(STORAGE_KEY);

  return {
    isGlass: storedValue === String(true),
    saveIsGlass: (isGlass: boolean) => saveValue(String(isGlass)),
  };
};
