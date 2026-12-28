import { Button, Text } from "@chakra-ui/react";
import { EXERCISES } from "@/api/constants";
import type { AnswerResult } from "@/api/types";
import { compareAnswer } from "@/utils/answers";
import { getMistakeMessage } from "./helpers";
import { renderAnswer, renderTerm } from "./renders";
import styles from "./AnswerFeedback.module.scss";

type AnswerFeedbackProps = {
  result: AnswerResult;
  isNextLoading: boolean;
  onNext: () => void;
};

export const AnswerFeedback = ({ result, isNextLoading, onNext }: AnswerFeedbackProps) => {
  const { word, answer, exercise } = result;
  const isChoice = exercise === EXERCISES.CHOICE;
  const { answerDifferences, termDifferences } = compareAnswer(answer, word.term);
  const hasWrongLetters = !isChoice && answerDifferences.some(({ isMatched }) => !isMatched);

  return (
    <div className={styles.feedback}>
      <div className={styles.text}>
        <p className={styles.verdict}>Помилка</p>
        {hasWrongLetters && (
          <p>
            Твоя відповідь:{" "}
            <span lang="en" className={styles.term}>
              {renderAnswer(answerDifferences)}
            </span>
          </p>
        )}
        <p>
          <span lang="en" className={styles.term}>
            {isChoice ? word.term : renderTerm(termDifferences)}
          </span>{" "}
          означає «{word.translation}»
        </p>
        <Text color="fg.muted">{getMistakeMessage(result)}</Text>
      </div>
      <Button type="button" size="lg" disabled={isNextLoading} autoFocus onClick={onNext}>
        Далі
      </Button>
    </div>
  );
};
