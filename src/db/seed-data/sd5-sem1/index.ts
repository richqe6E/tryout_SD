import { BAHASA_INDONESIA_MODULE } from "./bahasa-indonesia";
import { BAHASA_INDONESIA_EXTRA_QUESTIONS } from "./bahasa-indonesia-extra";
import { BAHASA_INGGRIS_MODULE } from "./bahasa-inggris";
import { BAHASA_INGGRIS_EXTRA_QUESTIONS } from "./bahasa-inggris-extra";
import { IPAS_MODULE } from "./ipas";
import { IPAS_EXTRA_QUESTIONS } from "./ipas-extra";
import { MATEMATIKA_MODULE } from "./matematika";
import { MATEMATIKA_EXTRA_QUESTIONS } from "./matematika-extra";
import { PANCASILA_MODULE } from "./pendidikan-pancasila";
import { PANCASILA_EXTRA_QUESTIONS } from "./pendidikan-pancasila-extra";
import { SENI_RUPA_MODULE } from "./seni-rupa";
import { SENI_RUPA_EXTRA_QUESTIONS } from "./seni-rupa-extra";
import type { SeedSubjectModule } from "./types";

export const SD5_SEM1_MODULES: SeedSubjectModule[] = [
  {
    ...BAHASA_INGGRIS_MODULE,
    questions: [...BAHASA_INGGRIS_MODULE.questions, ...BAHASA_INGGRIS_EXTRA_QUESTIONS],
  },
  {
    ...BAHASA_INDONESIA_MODULE,
    questions: [...BAHASA_INDONESIA_MODULE.questions, ...BAHASA_INDONESIA_EXTRA_QUESTIONS],
  },
  {
    ...IPAS_MODULE,
    questions: [...IPAS_MODULE.questions, ...IPAS_EXTRA_QUESTIONS],
  },
  {
    ...MATEMATIKA_MODULE,
    questions: [...MATEMATIKA_MODULE.questions, ...MATEMATIKA_EXTRA_QUESTIONS],
  },
  {
    ...PANCASILA_MODULE,
    questions: [...PANCASILA_MODULE.questions, ...PANCASILA_EXTRA_QUESTIONS],
  },
  {
    ...SENI_RUPA_MODULE,
    questions: [...SENI_RUPA_MODULE.questions, ...SENI_RUPA_EXTRA_QUESTIONS],
  },
];
