import { importPreviousData } from "./importPreviousData";
import type { Collection, PartOfSpeech, Word } from "./types";

export type Database = {
  collections: Collection[];
  words: Word[];
  activity: Record<string, number>;
};

type StoredWord = Omit<Word, "partsOfSpeech"> & {
  partOfSpeech?: PartOfSpeech;
  partsOfSpeech?: PartOfSpeech[];
};

type StoredDatabase = Omit<Database, "words"> & {
  words: StoredWord[];
};

const STORAGE_KEY = "wordy.database";

export const writeDatabase = (database: Database) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(database));

const createDatabase = (): Database => {
  const database = importPreviousData();
  writeDatabase(database);

  return database;
};

// Words saved earlier have a single part of speech
const upgradeWord = ({ partOfSpeech, ...word }: StoredWord): Word => ({
  ...word,
  partsOfSpeech: word.partsOfSpeech ?? (partOfSpeech ? [partOfSpeech] : []),
});

const parseDatabase = (storedDatabase: string): Database => {
  const database: StoredDatabase = JSON.parse(storedDatabase);

  return { ...database, words: database.words.map(upgradeWord) };
};

export const readDatabase = (): Database => {
  const storedDatabase = localStorage.getItem(STORAGE_KEY);

  return storedDatabase ? parseDatabase(storedDatabase) : createDatabase();
};
