import { PARTS_OF_SPEECH } from "@/api/constants";

export const WORD_MAX_LENGTH = 80;
export const PARTS_OF_SPEECH_LIMIT = 5;

export const PART_OF_SPEECH_TRANSLATIONS = [
  { partOfSpeech: PARTS_OF_SPEECH.NOUN, translation: "іменник" },
  { partOfSpeech: PARTS_OF_SPEECH.VERB, translation: "дієслово" },
  { partOfSpeech: PARTS_OF_SPEECH.PHRASAL_VERB, translation: "фразове дієслово" },
  { partOfSpeech: PARTS_OF_SPEECH.ADJECTIVE, translation: "прикметник" },
  { partOfSpeech: PARTS_OF_SPEECH.ADVERB, translation: "прислівник" },
  { partOfSpeech: PARTS_OF_SPEECH.PRONOUN, translation: "займенник" },
  { partOfSpeech: PARTS_OF_SPEECH.PREPOSITION, translation: "прийменник" },
  { partOfSpeech: PARTS_OF_SPEECH.CONJUNCTION, translation: "сполучник" },
  { partOfSpeech: PARTS_OF_SPEECH.PHRASE, translation: "фраза" },
  { partOfSpeech: PARTS_OF_SPEECH.IDIOM, translation: "ідіома" },
];
