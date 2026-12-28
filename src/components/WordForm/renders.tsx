import { Flex } from "@chakra-ui/react";
import type { PartOfSpeech } from "@/api/types";
import { renderPartOfSpeech } from "@/utils/renders";
import { PART_OF_SPEECH_TRANSLATIONS } from "./constants";

export const getPartOfSpeechOptions = (usedPartsOfSpeech: (PartOfSpeech | null)[]) => [
  { value: "", label: "Не вказано" },
  ...PART_OF_SPEECH_TRANSLATIONS.filter(
    ({ partOfSpeech }) => !usedPartsOfSpeech.includes(partOfSpeech),
  ).map(({ partOfSpeech, translation }) => ({
    value: partOfSpeech,
    label: `${partOfSpeech} (${translation})`,
    content: (
      <Flex as="span" alignItems="center" flexWrap="wrap" gap="4px 10px">
        {renderPartOfSpeech(partOfSpeech)}
        {translation}
      </Flex>
    ),
  })),
];
