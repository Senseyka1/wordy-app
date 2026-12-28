import { API_ERRORS, DAILY_GOAL, EXERCISES } from "./constants";
import { createNewWord } from "./createNewWord";
import { readDatabase, writeDatabase } from "./database";
import {
  checkCollectionExists,
  checkTermHasLetters,
  checkTermIsUnique,
  checkWordExists,
  runInPromise,
} from "./helpers";
import {
  applyAnswer,
  buildDailyWords,
  checkAnswer,
  getChoiceOptions,
  getExercise,
  getIsSameProgress,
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
    checkTermHasLetters(newWord.term);
    checkTermIsUnique(database.words, newWord.term);

    const word = createNewWord(newWord, new Date());
    writeDatabase({ ...database, words: [...database.words, word] });

    return word;
  });

export const updateWord = ({ id: wordId, ...wordFields }: WordUpdate): Promise<void> =>
  runInPromise(() => {
    const database = readDatabase();
    checkWordExists(database.words, wordId);
    checkTermHasLetters(wordFields.term);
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

export const submitAnswer = ({
  wordId,
  shownProgress,
  answer,
}: WordAnswer): Promise<AnswerResult> =>
  runInPromise(() => {
    const database = readDatabase();
    const { words, activity } = database;
    const now = new Date();
    const today = getDateKey(now);
    const word = words.find(({ id }) => id === wordId);

    if (!word) {
      throw new Error(API_ERRORS.WORD_NOT_FOUND);
    }

    const isCorrect = checkAnswer({ ...word, ...shownProgress }, answer);
    const result = {
      answer,
      exercise: getExercise(shownProgress),
      isCorrect,
      previousStatus: word.status,
    };

    // The word may have been answered in another tab after this exercise was shown
    if (!getIsSameProgress(word, shownProgress)) return { ...result, isProgressSaved: false, word };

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

    return { ...result, isProgressSaved: true, word: answeredWord };
  });
