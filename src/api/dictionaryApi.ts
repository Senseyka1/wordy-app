import { API_ERRORS, DAILY_GOAL, EXERCISES } from "./constants";
import { createNewWord } from "./createNewWord";
import { readDatabase, writeDatabase } from "./database";
import { checkCollectionExists, checkTermIsUnique, runInPromise } from "./helpers";
import {
  applyAnswer,
  buildDailyWords,
  checkAnswer,
  getChoiceOptions,
  getExercise,
  getNextTrainingWord,
  getTrainingWords,
} from "./scheduler";
import type {
  AnswerResult,
  DailyPlan,
  DayActivity,
  NewWord,
  TrainingSession,
  TrainingTask,
  Word,
  WordAnswer,
  WordUpdate,
} from "./types";
import { getCurrentWeekDates, getDateKey } from "@/utils/dates";

export const getDailyPlan = (): Promise<DailyPlan> =>
  runInPromise(() => {
    const { words, collections, activity } = readDatabase();
    const today = getDateKey(new Date());
    const completedCount = activity[today] ?? 0;

    return {
      goal: DAILY_GOAL,
      completedCount,
      words: buildDailyWords(words, completedCount, today).map((word) => ({
        ...word,
        isCompleted: word.lastCompletedAt === today,
        collectionTitle: collections.find(({ id }) => id === word.collectionId)?.title ?? "",
      })),
    };
  });

export const getWeekActivity = (): Promise<DayActivity[]> =>
  runInPromise(() => {
    const { activity } = readDatabase();

    return getCurrentWeekDates(new Date()).map((weekDate) => {
      const date = getDateKey(weekDate);

      return { date, completedCount: activity[date] ?? 0 };
    });
  });

export const createWord = (newWord: NewWord): Promise<Word> =>
  runInPromise(() => {
    const database = readDatabase();
    checkCollectionExists(database.collections, newWord.collectionId);
    checkTermIsUnique(database.words, newWord.term);

    const word = createNewWord(newWord, new Date());
    writeDatabase({ ...database, words: [...database.words, word] });

    return word;
  });

export const updateWord = ({ id: wordId, ...wordFields }: WordUpdate): Promise<void> =>
  runInPromise(() => {
    const database = readDatabase();
    checkTermIsUnique(
      database.words.filter(({ id }) => id !== wordId),
      wordFields.term,
    );

    writeDatabase({
      ...database,
      words: database.words.map((word) => (word.id === wordId ? { ...word, ...wordFields } : word)),
    });
  });

export const deleteWord = (wordId: Word["id"]): Promise<void> =>
  runInPromise(() => {
    const database = readDatabase();
    writeDatabase({ ...database, words: database.words.filter(({ id }) => id !== wordId) });
  });

export const getTrainingTask = ({
  collectionId,
  mode,
}: TrainingSession): Promise<TrainingTask | null> =>
  runInPromise(() => {
    const { words } = readDatabase();
    const today = getDateKey(new Date());
    const trainingWords = getTrainingWords(words, mode, today).filter(
      (word) => word.collectionId === collectionId,
    );
    const word = getNextTrainingWord(trainingWords, today);

    if (!word) return null;

    const exercise = getExercise(word);

    return {
      id: crypto.randomUUID(),
      word,
      exercise,
      options: exercise === EXERCISES.CHOICE ? getChoiceOptions(word, words) : [],
      wordsCount: trainingWords.length,
    };
  });

export const skipWord = (wordId: Word["id"]): Promise<void> =>
  runInPromise(() => {
    const database = readDatabase();
    const lastAnsweredAt = new Date().toISOString();

    writeDatabase({
      ...database,
      words: database.words.map((word) =>
        word.id === wordId ? { ...word, lastAnsweredAt } : word,
      ),
    });
  });

export const submitAnswer = ({ wordId, answer }: WordAnswer): Promise<AnswerResult> =>
  runInPromise(() => {
    const database = readDatabase();
    const { words, activity } = database;
    const now = new Date();
    const today = getDateKey(now);
    const word = words.find(({ id }) => id === wordId);

    if (!word) {
      throw new Error(API_ERRORS.WORD_NOT_FOUND);
    }

    const isCorrect = checkAnswer(word, answer);
    const answeredWord = {
      ...applyAnswer(word, isCorrect, today),
      lastAnsweredAt: now.toISOString(),
    };
    const isFirstSuccessToday =
      word.lastCompletedAt !== today && answeredWord.lastCompletedAt === today;

    writeDatabase({
      ...database,
      words: words.map((currentWord) => (currentWord === word ? answeredWord : currentWord)),
      activity: isFirstSuccessToday
        ? { ...activity, [today]: (activity[today] ?? 0) + 1 }
        : activity,
    });

    return {
      answer,
      exercise: getExercise(word),
      isCorrect,
      previousStatus: word.status,
      word: answeredWord,
    };
  });
