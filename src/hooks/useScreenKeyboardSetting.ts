import { useStoredValue } from "./useStoredValue";

const STORAGE_KEY = "wordy.is-screen-keyboard-visible";

export const useScreenKeyboardSetting = () => {
  const { storedValue, saveValue } = useStoredValue(STORAGE_KEY);

  return {
    isKeyboardVisible: storedValue !== String(false),
    saveIsKeyboardVisible: (isVisible: boolean) => saveValue(String(isVisible)),
  };
};
