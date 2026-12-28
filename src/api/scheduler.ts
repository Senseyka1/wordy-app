import {
  CHOICE_OPTIONS_COUNT,
  DAILY_GOAL,
  EXERCISES,
  LEARNED_DAILY_LIMIT,
  LEARNED_INTERVALS_DAYS,
  LETTERS_STEP,
  TRAINING_MODES,
  TYPING_STEP,
  WORD_STATUSES,
} from "./constants";
import type { Exercise, TrainingMode, Word, WordProgress, WordStatus } from "./types";
import { normalizeAnswer } from "@/utils/answers";
import { addDays, getDateKey, parseDateKey } from "@/utils/dates";
import { shuffle } from "@/utils/shuffle";

const shiftDate = (dateKey: string, days: number) =>
  getDateKey(addDays(parseDateKey(dateKey), days));

const compareDates = (first: string | null, second: string | null) =>
  (first ?? "").localeCompare(second ?? "");

export const getExercise = ({ status, reviewStep }: WordProgress): Exercise => {
  if (status === WORD_STATUSES.NEW) return EXERCISES.CHOICE;

  return status === WORD_STATUSES.IN_PROGRESS && reviewStep < TYPING_STEP
    ? EXERCISES.LETTERS
    : EXERCISES.TYPING;
};

export const getIsSameProgress = (first: WordProgress, second: WordProgress) =>
  first.status === second.status && first.reviewStep === second.reviewStep;

export const checkAnswer = (word: Word, answer: string) =>
  getExercise(word) === EXERCISES.CHOICE
    ? answer === word.translation
    : normalizeAnswer(answer) === normalizeAnswer(word.term);

export const getChoiceOptions = (word: Word, words: Word[]) => {
  const otherTranslations = new Map(
    words.map(({ translation }) => [normalizeAnswer(translation), translation]),
  );
  otherTranslations.delete(normalizeAnswer(word.translation));

  return shuffle([
    word.translation,
    ...shuffle([...otherTranslations.values()]).slice(0, CHOICE_OPTIONS_COUNT - 1),
  ]);
};

export const getIsDue = ({ status, nextReviewAt }: Word, today: string) =>
  status !== WORD_STATUSES.LEARNED || (nextReviewAt !== null && nextReviewAt <= today);

const getLearnedReviewDate = (reviewStep: number, today: string) => {
  const intervalIndex = Math.min(reviewStep, LEARNED_INTERVALS_DAYS.length - 1);

  return shiftDate(today, LEARNED_INTERVALS_DAYS[intervalIndex]);
};

const applyMistake = (word: Word): Word => {
  const isLearned = word.status === WORD_STATUSES.LEARNED;

  return {
    ...word,
    status: isLearned ? WORD_STATUSES.IN_PROGRESS : WORD_STATUSES.NEW,
    reviewStep: isLearned ? LETTERS_STEP : 0,
    nextReviewAt: null,
    learnedAt: null,
  };
};

export const applyAnswer = (word: Word, isCorrect: boolean, today: string): Word => {
  if (!isCorrect) return applyMistake(word);

  const exercise = getExercise(word);

  if (exercise === EXERCISES.TYPING) {
    const reviewStep = word.status === WORD_STATUSES.LEARNED ? word.reviewStep + 1 : 0;

    return {
      ...word,
      status: WORD_STATUSES.LEARNED,
      reviewStep,
      nextReviewAt: getLearnedReviewDate(reviewStep, today),
      learnedAt: word.learnedAt ?? today,
      lastCompletedAt: today,
    };
  }

  return {
    ...word,
    status: WORD_STATUSES.IN_PROGRESS,
    reviewStep: exercise === EXERCISES.CHOICE ? LETTERS_STEP : TYPING_STEP,
    nextReviewAt: null,
    lastCompletedAt: today,
  };
};

const sortDueWords = (words: Word[], today: string) => {
  const dueWords = words.filter((word) => getIsDue(word, today));
  const getWordsByStatus = (wordStatus: WordStatus) =>
    dueWords.filter(({ status }) => status === wordStatus);

  return {
    learnedWords: getWordsByStatus(WORD_STATUSES.LEARNED).sort((first, second) =>
      compareDates(first.learnedAt, second.learnedAt),
    ),
    inProgressWords: getWordsByStatus(WORD_STATUSES.IN_PROGRESS).sort((first, second) =>
      compareDates(first.lastAnsweredAt, second.lastAnsweredAt),
    ),
    newWords: getWordsByStatus(WORD_STATUSES.NEW).sort((first, second) =>
      compareDates(first.createdAt, second.createdAt),
    ),
  };
};

export const buildDailyWords = (words: Word[], completedCount: number, today: string) => {
  const completedWords = words.filter(({ lastCompletedAt }) => lastCompletedAt === today);
  const reviewedLearnedWords = completedWords.filter(
    ({ status, learnedAt }) => status === WORD_STATUSES.LEARNED && learnedAt !== today,
  );
  const learnedLimit = Math.max(LEARNED_DAILY_LIMIT - reviewedLearnedWords.length, 0);
  const { learnedWords, inProgressWords, newWords } = sortDueWords(words, today);
  const recommendedWords = [
    ...learnedWords.slice(0, learnedLimit),
    ...inProgressWords,
    ...newWords,
  ].filter(({ lastCompletedAt }) => lastCompletedAt !== today);

  return [
    ...completedWords,
    ...recommendedWords.slice(0, Math.max(DAILY_GOAL - completedCount, 0)),
  ];
};

export const getTrainingWords = (words: Word[], mode: TrainingMode, today: string) =>
  words.filter((word) =>
    mode === TRAINING_MODES.LEARN ? word.status === WORD_STATUSES.NEW : getIsDue(word, today),
  );

export const getNextTrainingWord = (words: Word[], today: string): Word | undefined => {
  const { learnedWords, inProgressWords, newWords } = sortDueWords(words, today);
  const [lastAnsweredWord] = words.toSorted((first, second) =>
    compareDates(second.lastAnsweredAt, first.lastAnsweredAt),
  );
  const isAvailable = (word: Word) =>
    words.length === 1 || !word.lastAnsweredAt || word !== lastAnsweredWord;
  const getAnswerTimeToday = ({ lastAnsweredAt }: Word) =>
    lastAnsweredAt && getDateKey(new Date(lastAnsweredAt)) === today ? lastAnsweredAt : null;

  return [...learnedWords, ...inProgressWords, ...newWords]
    .sort((first, second) => compareDates(getAnswerTimeToday(first), getAnswerTimeToday(second)))
    .find(isAvailable);
};
