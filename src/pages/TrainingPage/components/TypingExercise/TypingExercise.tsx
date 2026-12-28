import { Button, Input } from "@chakra-ui/react";
import { type FormEvent, useState } from "react";
import styles from "./TypingExercise.module.scss";

type TypingExerciseProps = {
  isLocked: boolean;
  isMistake: boolean;
  isCorrect: boolean;
  onAnswer: (answer: string) => void;
};

export const TypingExercise = ({
  isLocked,
  isMistake,
  isCorrect,
  onAnswer,
}: TypingExerciseProps) => {
  const [answer, setAnswer] = useState("");

  const isEmpty = !answer.trim();

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!isEmpty) onAnswer(answer);
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Input
        height="84px"
        background={isCorrect ? "var(--color-marker)" : "bg.panel"}
        borderColor={isCorrect ? "colorPalette.solid" : "border"}
        fontSize="28px"
        fontWeight="600"
        textAlign="center"
        lang="en"
        aria-label="Слово англійською"
        value={answer}
        readOnly={isLocked}
        autoFocus
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        onChange={({ target }) => setAnswer(target.value)}
      />
      {!isMistake && (
        <Button type="submit" size="lg" disabled={isEmpty || isLocked}>
          Перевірити
        </Button>
      )}
    </form>
  );
};
