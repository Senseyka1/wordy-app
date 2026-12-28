import cx from "classnames";
import type { compareAnswer } from "@/utils/answers";
import styles from "./AnswerFeedback.module.scss";

type AnswerComparison = ReturnType<typeof compareAnswer>;

const getHighlightClassName = (text: string, className: string) =>
  cx(className, { [styles.space]: !text.trim() });

export const renderAnswer = (differences: AnswerComparison["answerDifferences"]) =>
  differences.map(({ text, isMatched }, index) =>
    isMatched ? (
      text
    ) : (
      <del key={index} className={getHighlightClassName(text, styles.wrong)}>
        {text}
      </del>
    ),
  );

export const renderTerm = (differences: AnswerComparison["termDifferences"]) =>
  differences.map(({ text, isMatched }, index) =>
    isMatched ? (
      text
    ) : (
      <mark key={index} className={getHighlightClassName(text, styles.missing)}>
        {text}
      </mark>
    ),
  );
