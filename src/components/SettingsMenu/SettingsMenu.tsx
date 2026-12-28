import { IconButton, Menu, Portal } from "@chakra-ui/react";
import { useGlassSetting } from "@/hooks/useGlassSetting";
import { useScreenKeyboardSetting } from "@/hooks/useScreenKeyboardSetting";
import { useStoredValue } from "@/hooks/useStoredValue";
import { SYSTEM_THEME, THEME_STORAGE_KEY, THEMES } from "./constants";
import {
  renderCheckboxItem,
  renderGlassIcon,
  renderKeyboardIcon,
  renderSettingsIcon,
} from "./renders";

export const SettingsMenu = () => {
  const { storedValue: storedTheme, saveValue: saveTheme } = useStoredValue(THEME_STORAGE_KEY);
  const { isGlass, saveIsGlass } = useGlassSetting();
  const { isKeyboardVisible, saveIsKeyboardVisible } = useScreenKeyboardSetting();

  const activeTheme = THEMES.find(({ value }) => value === storedTheme) ?? SYSTEM_THEME;

  return (
    <Menu.Root positioning={{ placement: "bottom-end" }}>
      <Menu.Trigger asChild>
        <IconButton
          type="button"
          variant="ghost"
          size="sm"
          colorPalette="gray"
          color="fg.muted"
          _icon={{ boxSize: "24px" }}
          aria-label="Налаштування"
        >
          {renderSettingsIcon()}
        </IconButton>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content outline="none" borderRadius="control">
            <Menu.RadioItemGroup
              value={activeTheme.value}
              onValueChange={({ value }) => saveTheme(value)}
            >
              {THEMES.map(({ value, title, renderIcon }) => (
                <Menu.RadioItem
                  key={value}
                  value={value}
                  gap="10px"
                  py="10px"
                  pr="14px"
                  fontSize="16px"
                  cursor="pointer"
                >
                  <Menu.ItemIndicator />
                  {renderIcon()}
                  {title}
                </Menu.RadioItem>
              ))}
            </Menu.RadioItemGroup>
            <Menu.Separator borderColor="cobalt.muted" />
            {renderCheckboxItem({
              value: "glass",
              title: "Скляний вигляд",
              icon: renderGlassIcon(),
              isChecked: isGlass,
              onChange: saveIsGlass,
            })}
            {renderCheckboxItem({
              value: "keyboard",
              title: "Екранна клавіатура",
              icon: renderKeyboardIcon(),
              isChecked: isKeyboardVisible,
              onChange: saveIsKeyboardVisible,
            })}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};
