import { useSyncExternalStore } from "react";

const subscribeToStorage = (onChange: () => void) => {
  window.addEventListener("storage", onChange);

  return () => window.removeEventListener("storage", onChange);
};

export const useStoredValue = (key: string) => {
  const storedValue = useSyncExternalStore(subscribeToStorage, () => localStorage.getItem(key));

  const saveValue = (value: string) => {
    localStorage.setItem(key, value);
    // The browser fires "storage" only in other tabs
    window.dispatchEvent(new StorageEvent("storage", { key }));
  };

  return { storedValue, saveValue };
};
