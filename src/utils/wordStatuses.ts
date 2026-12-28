import { WORD_STATUSES } from "@/api/constants";

export const WORD_STATUS_TITLES = {
  [WORD_STATUSES.NEW]: "Нове",
  [WORD_STATUSES.IN_PROGRESS]: "В процесі",
  [WORD_STATUSES.LEARNED]: "Вивчене",
};

export const WORD_STATUS_COLORS = {
  [WORD_STATUSES.NEW]: {
    color: "var(--color-status-new)",
    background: "var(--badge-status-background, var(--color-status-new-ground))",
  },
  [WORD_STATUSES.IN_PROGRESS]: {
    color: "var(--color-status-in-progress)",
    background: "var(--badge-status-background, var(--color-status-in-progress-ground))",
  },
  [WORD_STATUSES.LEARNED]: {
    color: "var(--color-status-learned)",
    background: "var(--badge-status-background, var(--color-status-learned-ground))",
  },
};
