import { data as english } from '../data/prompts/english';
import { data as hindi } from '../data/prompts/hindi';
import { LANGUAGES } from '../config/constants';
import type { TPrompt, TLanguage, TPromptType } from '../config/types';

export const getLangData = (language: TLanguage) => {
  switch (language) {
    case LANGUAGES.HINDI:
      return hindi;
    case LANGUAGES.ENGLISH:
    default:
      return english;
  }
};


export const getPrompts = (
  lang: TLanguage,
  moods: string[],
  promptTypes: TPromptType[]
): TPrompt[] => {
  const data = getLangData(lang);
  return data.filter(
    (p) =>
      p.tags?.some((tag) => moods.includes(tag))
  ).filter((p) => promptTypes.includes(p.type));
};