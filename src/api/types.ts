import type { ValueOf } from "type-fest";
import type { EXERCISES, PARTS_OF_SPEECH, TRAINING_MODES, WORD_STATUSES } from "./constants";

export type WordStatus = ValueOf<typeof WORD_STATUSES>;
export type PartOfSpeech = ValueOf<typeof PARTS_OF_SPEECH>;
export type Exercise = ValueOf<typeof EXERCISES>;
export type TrainingMode = ValueOf<typeof TRAINING_MODES>;

export type Collection = {
  id: string;
  title: string;
  image?: string;
};

export type Word = {
  id: string;
  term: string;
  translation: string;
  partsOfSpeech: PartOfSpeech[];
  collectionId: Collection["id"];
  createdAt: string;
  status: WordStatus;
  reviewStep: number;
  nextReviewAt: string | null;
  learnedAt: string | null;
  lastCompletedAt: string | null;
  lastAnsweredAt: string | null;
};

export type CollectionSummary = Collection & {
  wordsCount: number;
  newCount: number;
  trainingCount: number;
  inProgressCount: number;
  learnedCount: number;
};

export type CollectionDetails = Collection & {
  trainingCount: number;
  words: Word[];
};

export type NewCollection = Omit<Collection, "id">;

export type DailyPlanWord = Word & {
  isCompleted: boolean;
  collectionTitle: Collection["title"];
};

export type DailyPlan = {
  goal: number;
  completedCount: number;
  words: DailyPlanWord[];
};

export type DayActivity = {
  date: string;
  completedCount: number;
};

export type NewWord = Pick<Word, "term" | "translation" | "partsOfSpeech" | "collectionId">;

export type WordUpdate = NewWord & Pick<Word, "id">;

export type TrainingTask = {
  id: string;
  word: Word;
  exercise: Exercise;
  options: Word["translation"][];
  wordsCount: number;
};

export type TrainingSession = {
  collectionId: Collection["id"];
  mode: TrainingMode;
};

export type WordProgress = Pick<Word, "status" | "reviewStep">;

export type WordAnswer = {
  wordId: Word["id"];
  shownProgress: WordProgress;
  answer: string;
};

export type AnswerResult = {
  answer: WordAnswer["answer"];
  exercise: Exercise;
  isCorrect: boolean;
  isProgressSaved: boolean;
  previousStatus: WordStatus;
  word: Word;
};
