import { WORD_STATUS_TITLES } from "@/utils/wordStatuses";

export const STATUS_OPTIONS = [
  { value: "", label: "Усі статуси" },
  ...Object.entries(WORD_STATUS_TITLES).map(([value, label]) => ({ value, label })),
];
