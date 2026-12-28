import cx from "classnames";
import { type MouseEvent, useState } from "react";
import type { ValueOf } from "type-fest";
import type { KEYBOARD_LAYOUTS } from "./constants";
import { renderBackspaceIcon, renderShiftIcon } from "./renders";
import styles from "./ScreenKeyboard.module.scss";

type ScreenKeyboardProps = {
  layout: ValueOf<typeof KEYBOARD_LAYOUTS>;
  onCharacterClick: (character: string) => void;
  onBackspaceClick: () => void;
};

export const ScreenKeyboard = ({
  layout,
  onCharacterClick,
  onBackspaceClick,
}: ScreenKeyboardProps) => {
  const [isUppercase, setIsUppercase] = useState(false);

  const [topRow, middleRow, bottomRow] = layout.rows;

  const onKeyClick = (character: string) => {
    onCharacterClick(character);
    setIsUppercase(false);
  };

  const keepInputFocused = (event: MouseEvent) => event.preventDefault();

  const renderKeys = (characters: string) =>
    [...(isUppercase ? characters.toUpperCase() : characters)].map((character) => (
      <button
        key={character}
        type="button"
        tabIndex={-1}
        className={cx(styles.key, styles.keyGeneral)}
        onClick={() => onKeyClick(character)}
      >
        {character}
      </button>
    ));

  return (
    <div
      role="group"
      lang={layout.lang}
      aria-label={layout.title}
      className={styles.keyboard}
      onMouseDown={keepInputFocused}
    >
      <div className={styles.row}>{renderKeys(topRow)}</div>
      <div className={styles.row}>{renderKeys(middleRow)}</div>
      <div className={styles.row}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Велика літера"
          aria-pressed={isUppercase}
          className={cx(styles.key, isUppercase ? styles.keyActive : styles.keyControl)}
          onClick={() => setIsUppercase(!isUppercase)}
        >
          {renderShiftIcon()}
        </button>
        {renderKeys(bottomRow)}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Стерти"
          className={cx(styles.key, styles.keyControl)}
          onClick={onBackspaceClick}
        >
          {renderBackspaceIcon()}
        </button>
      </div>
      <div className={styles.row}>
        {renderKeys("'-")}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Пробіл"
          className={cx(styles.key, styles.keyGeneral, styles.keySpace)}
          onClick={() => onKeyClick(" ")}
        />
        {renderKeys(",.")}
      </div>
    </div>
  );
};
