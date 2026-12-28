import { describe, expect, it } from "vitest";
import { PARTS_OF_SPEECH } from "@/api/constants";
import { getAvailableCollectionId, getPartOfSpeechFields, type WordFormValues } from "./helpers";

const { NOUN, VERB } = PARTS_OF_SPEECH;

const countFields = (translation: string, partsOfSpeech: WordFormValues["partsOfSpeech"] = []) =>
  getPartOfSpeechFields({ term: "smirk", translation, partsOfSpeech, collectionId: "" }).length;

describe("getPartOfSpeechFields", () => {
  it("suggests a field for every translation, up to five", () => {
    expect(countFields("")).toBe(1);
    expect(countFields("ухмилка,")).toBe(1);
    expect(countFields("аварійна ситуація")).toBe(1);
    expect(countFields("ухмилка, посміхатися")).toBe(2);
    expect(countFields("ухмилка / посміхатися; крива")).toBe(3);
    expect(countFields("а, б, в, г, ґ, д")).toBe(5);
  });

  it("does not add fields beyond the number of translations", () => {
    expect(countFields("а, б", [NOUN, VERB])).toBe(2);
    expect(countFields("а", [NOUN, VERB])).toBe(1);
  });
});

describe("getAvailableCollectionId", () => {
  const collections = [
    { id: "a", title: "A" },
    { id: "b", title: "B" },
  ];

  it("keeps the selected collection while it exists", () => {
    expect(getAvailableCollectionId("b", collections)).toBe("b");
  });

  it("falls back to the first collection when the selected one is missing", () => {
    expect(getAvailableCollectionId("deleted", collections)).toBe("a");
    expect(getAvailableCollectionId("", collections)).toBe("a");
    expect(getAvailableCollectionId("deleted", [])).toBe("");
  });

  it("keeps the given collection when there is no list to choose from", () => {
    expect(getAvailableCollectionId("a")).toBe("a");
  });
});
