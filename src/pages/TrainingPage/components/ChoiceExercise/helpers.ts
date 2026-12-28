import cx from "classnames";
import styles from "./ChoiceExercise.module.scss";

type OptionState = {
  option: string;
  selectedOption: string | null;
  correctOption?: string;
};

export const getOptionClassName = ({ option, selectedOption, correctOption }: OptionState) => {
  const isCorrect = option === correctOption;
  const isWrong = Boolean(correctOption) && option === selectedOption && !isCorrect;

  return cx(styles.option, {
    [styles.optionGeneral]: !isCorrect && !isWrong,
    [styles.optionCorrect]: isCorrect,
    [styles.optionWrong]: isWrong,
  });
};
