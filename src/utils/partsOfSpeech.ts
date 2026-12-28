import { PARTS_OF_SPEECH } from "@/api/constants";

export const PART_OF_SPEECH_COLORS = {
  [PARTS_OF_SPEECH.NOUN]: "var(--color-noun)",
  [PARTS_OF_SPEECH.VERB]: "var(--color-verb)",
  [PARTS_OF_SPEECH.PHRASAL_VERB]: "var(--color-phrasal-verb)",
  [PARTS_OF_SPEECH.ADJECTIVE]: "var(--color-adjective)",
  [PARTS_OF_SPEECH.ADVERB]: "var(--color-adverb)",
  [PARTS_OF_SPEECH.PRONOUN]: "var(--color-pronoun)",
  [PARTS_OF_SPEECH.PREPOSITION]: "var(--color-preposition)",
  [PARTS_OF_SPEECH.CONJUNCTION]: "var(--color-conjunction)",
  [PARTS_OF_SPEECH.PHRASE]: "var(--color-phrase)",
  [PARTS_OF_SPEECH.IDIOM]: "var(--color-idiom)",
};
