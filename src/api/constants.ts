export const DAILY_GOAL = 30;
export const LEARNED_DAILY_LIMIT = 10;
export const LEARNED_INTERVALS_DAYS = [7, 14, 21];
export const LETTERS_STEP = 1;
export const TYPING_STEP = 2;
export const CHOICE_OPTIONS_COUNT = 4;

export const WORD_STATUSES = {
  NEW: "new",
  IN_PROGRESS: "inProgress",
  LEARNED: "learned",
} as const;

export const PARTS_OF_SPEECH = {
  NOUN: "noun",
  VERB: "verb",
  PHRASAL_VERB: "phrasal verb",
  ADJECTIVE: "adjective",
  ADVERB: "adverb",
  PRONOUN: "pronoun",
  PREPOSITION: "preposition",
  CONJUNCTION: "conjunction",
  PHRASE: "phrase",
  IDIOM: "idiom",
} as const;

export const EXERCISES = {
  CHOICE: "choice",
  LETTERS: "letters",
  TYPING: "typing",
} as const;

export const TRAINING_MODES = {
  LEARN: "learn",
  REVIEW: "review",
} as const;

export const API_ERRORS = {
  WORD_EXISTS: "WORD_EXISTS",
  WORD_NOT_FOUND: "WORD_NOT_FOUND",
  TERM_WITHOUT_LETTERS: "TERM_WITHOUT_LETTERS",
  COLLECTION_EXISTS: "COLLECTION_EXISTS",
  COLLECTION_NOT_FOUND: "COLLECTION_NOT_FOUND",
} as const;
