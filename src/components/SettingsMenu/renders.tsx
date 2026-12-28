import { Checkmark, Menu } from "@chakra-ui/react";
import type { ReactNode } from "react";

type CheckboxItemOptions = {
  value: string;
  title: string;
  icon: ReactNode;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
};

export const renderCheckboxItem = ({
  value,
  title,
  icon,
  isChecked,
  onChange,
}: CheckboxItemOptions) => (
  <Menu.CheckboxItem
    value={value}
    checked={isChecked}
    closeOnSelect={false}
    gap="10px"
    py="10px"
    pr="14px"
    fontSize="16px"
    cursor="pointer"
    onCheckedChange={onChange}
  >
    {icon}
    {title}
    <Checkmark
      checked={isChecked}
      marginLeft="auto"
      borderColor={isChecked ? "colorPalette.solid" : "border"}
    />
  </Menu.CheckboxItem>
);

export const renderSettingsIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
    <path
      d="M4 7h9M19 7h1M4 17h1M11 17h9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="16" cy="7" r="3" stroke="currentColor" strokeWidth="2" />
    <circle cx="8" cy="17" r="3" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const renderKeyboardIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
    <path
      d="M3 6h18v12H3zM7 10h.01M12 10h.01M17 10h.01M8.5 14h7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const renderSunIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <path
      d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const renderMoonIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
    <path
      d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const renderSystemIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
    <path
      d="M3 5h18v11.5H3zM8.5 20.5h7M12 16.5v4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const renderFilledMoonIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path d="M21 14.8A9.5 9.5 0 0 1 9.2 3a9.5 9.5 0 1 0 11.8 11.8z" />
  </svg>
);

export const renderGlassIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
    <path
      d="M12 3s6.5 6.6 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 9.6 12 3 12 3z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);
