import { useState } from "react";
import type { TrainingTask } from "@/api/types";
import { getOptionClassName } from "./helpers";
import styles from "./ChoiceExercise.module.scss";

type ChoiceExerciseProps = {
  options: TrainingTask["options"];
  correctOption?: string;
  isLocked: boolean;
  onAnswer: (answer: string) => void;
};

export const ChoiceExercise = ({
  options,
  correctOption,
  isLocked,
  onAnswer,
}: ChoiceExerciseProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const onOptionClick = (option: string) => {
    setSelectedOption(option);
    onAnswer(option);
  };

  return (
    <div className={styles.options}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          disabled={isLocked}
          className={getOptionClassName({ option, selectedOption, correctOption })}
          onClick={() => onOptionClick(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};
