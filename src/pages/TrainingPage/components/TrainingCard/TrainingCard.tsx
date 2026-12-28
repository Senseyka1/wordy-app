import { Button, Heading, Text, VisuallyHidden } from "@chakra-ui/react";
import { useEffect } from "react";
import { EXERCISES } from "@/api/constants";
import { skipWord, submitAnswer } from "@/api/dictionaryApi";
import type { TrainingTask } from "@/api/types";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";
import { renderPartOfSpeech, renderWordStatus } from "@/utils/renders";
import { AnswerFeedback } from "../AnswerFeedback/AnswerFeedback";
import { ChoiceExercise } from "../ChoiceExercise/ChoiceExercise";
import { LettersExercise } from "../LettersExercise/LettersExercise";
import { TypingExercise } from "../TypingExercise/TypingExercise";
import { AUTO_NEXT_DELAY_MS, EXERCISE_INSTRUCTIONS } from "./constants";
import { renderSkipIcon } from "./renders";
import styles from "./TrainingCard.module.scss";

type TrainingCardProps = {
  task: TrainingTask;
  isNextLoading: boolean;
  onNext: () => void;
};

export const TrainingCard = ({
  task: { word, exercise, options },
  isNextLoading,
  onNext,
}: TrainingCardProps) => {
  const {
    mutate,
    data: result,
    isError,
    isPending,
  } = useDictionaryMutation({
    mutationFn: submitAnswer,
  });

  const {
    mutate: skip,
    isError: isSkipError,
    isPending: isSkipPending,
  } = useDictionaryMutation({
    mutationFn: skipWord,
    onSaved: onNext,
  });

  const isAnswered = Boolean(result);
  const isCorrect = Boolean(result?.isCorrect);
  const isMistake = isAnswered && !isCorrect;
  const isLocked = isPending || isSkipPending || isNextLoading || isAnswered;
  const isChoice = exercise === EXERCISES.CHOICE;

  useEffect(() => {
    if (!isCorrect) return;

    const timeoutId = setTimeout(onNext, AUTO_NEXT_DELAY_MS);

    return () => clearTimeout(timeoutId);
  }, [isCorrect, onNext]);

  const onAnswer = (answer: string) => {
    if (isLocked) return;

    const { id: wordId, status, reviewStep } = word;
    mutate({ wordId, shownProgress: { status, reviewStep }, answer });
  };

  return (
    <section className={styles.card} aria-labelledby="training-word">
      <div className={styles.header}>
        {renderWordStatus(word.status)}
        <p className={styles.instruction}>{EXERCISE_INSTRUCTIONS[exercise]}</p>
      </div>
      <div className={styles.title}>
        <Heading as="h2" id="training-word" lang={isChoice ? "en" : "uk"} className={styles.word}>
          {isChoice ? word.term : word.translation}
        </Heading>
        {word.partsOfSpeech.length > 0 && (
          <div className={styles.partsOfSpeech}>{word.partsOfSpeech.map(renderPartOfSpeech)}</div>
        )}
      </div>
      {isChoice && (
        <ChoiceExercise
          options={options}
          correctOption={result && word.translation}
          isLocked={isLocked}
          onAnswer={onAnswer}
        />
      )}
      {exercise === EXERCISES.LETTERS && (
        <LettersExercise
          term={word.term}
          isLocked={isLocked}
          isMistake={isMistake}
          isCorrect={isCorrect}
          onAnswer={onAnswer}
        />
      )}
      {exercise === EXERCISES.TYPING && (
        <TypingExercise
          isLocked={isLocked}
          isMistake={isMistake}
          isCorrect={isCorrect}
          onAnswer={onAnswer}
        />
      )}
      <div role="status">
        {isCorrect && <VisuallyHidden>Правильно!</VisuallyHidden>}
        {result && isMistake && (
          <AnswerFeedback result={result} isNextLoading={isNextLoading} onNext={onNext} />
        )}
        {isError && <Text color="fg.error">Не вдалося перевірити відповідь. Спробуй ще раз.</Text>}
        {isSkipError && <Text color="fg.error">Не вдалося пропустити слово. Спробуй ще раз.</Text>}
      </div>
      {!isMistake && (
        <Button
          type="button"
          variant="ghost"
          color="fg.muted"
          justifySelf="center"
          disabled={isLocked}
          onClick={() => skip(word.id)}
        >
          {renderSkipIcon()}
          Пропустити слово
        </Button>
      )}
    </section>
  );
};
